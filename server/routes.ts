import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { generatePsychologicalScript, regenerateHook, regeneratePuzzle, regenerateEmotionalMoment, regenerateCommentBait } from "./script_generator_v2";
import { calculateAdvancedViralScore, calculateFinalViralScore } from "./viral_ai_brain";
import { renderVideoFFmpeg } from "./video_renderer";
import { generateSubtitles } from "./subtitle_engine";
import { existsSync, statSync } from "fs";

// Track ongoing generation tasks
let generationInProgress = false;
let generationCancelled = false;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.videos.list.path, async (req, res) => {
    const videosList = await storage.getVideos();
    res.json(videosList);
  });

  app.post(api.videos.generate.path, async (req, res) => {
    try {
      const input = api.videos.generate.input?.parse(req.body) || { count: 100 };
      
      if (generationInProgress) {
        return res.status(400).json({ message: "Generation already in progress" });
      }

      generationInProgress = true;
      generationCancelled = false;
      const target = input.count;

      res.status(200).json({ message: `Starting generation of ${target} videos` });
      startGenerationPipeline(target);
    } catch (err) {
      generationInProgress = false;
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.videos.uploadQueue.path, async (req, res) => {
    const queue = await storage.getUploadQueue();
    for (const v of queue) {
      await storage.updateVideoStatus(v.id, "uploading");
    }
    simulateUploading();
    res.status(200).json({ message: `Started uploading ${queue.length} videos` });
  });

  app.get(api.videos.getQueue.path, async (req, res) => {
    const queue = await storage.getUploadQueue();
    res.json(queue);
  });

  app.get(api.analytics.get.path, async (req, res) => {
    const stats = await storage.getAnalytics();
    res.json(stats);
  });

  app.get(api.trends.list.path, async (req, res) => {
    const trendsList = await storage.getTrends();
    res.json(trendsList);
  });
  
  // Seed the DB if it's empty, but don't crash if it fails
  try {
    await seedDatabase();
  } catch (error) {
    console.warn("⚠️ Database seeding skipped or failed:", error instanceof Error ? error.message : error);
  }

  return httpServer;
}

async function startGenerationPipeline(targetCount: number) {
  const existingVideos = await storage.getVideos();
  let generated = existingVideos.length;
  let nextVideoId = existingVideos.length > 0 
    ? Math.max(...existingVideos.map(v => v.id!)) + 1 
    : 1;

  while (generated < targetCount && !generationCancelled) {
    try {
      let attempts = 0;
      const maxAttempts = 15;
      let viralScore = 0;
      let scriptData: any = null;

      while (attempts < maxAttempts && viralScore < 90) {
        scriptData = generatePsychologicalScript();
        const brainAnalysis = calculateAdvancedViralScore(
          scriptData.fullScript,
          scriptData.hook,
          scriptData.puzzle,
          scriptData.commentBait,
          75
        );
        viralScore = calculateFinalViralScore(brainAnalysis);
        attempts++;

        if (viralScore < 90) {
          const componentToRegenerate = attempts % 4;
          if (componentToRegenerate === 0) scriptData.hook = regenerateHook(scriptData.hook);
          else if (componentToRegenerate === 1) scriptData.puzzle = regeneratePuzzle(scriptData.puzzle);
          else if (componentToRegenerate === 2) scriptData.emotionalMoment = regenerateEmotionalMoment(scriptData.emotionalMoment);
          else scriptData.commentBait = regenerateCommentBait(scriptData.commentBait);

          scriptData.fullScript = `${scriptData.hook}\n\n${scriptData.curiosityBuilder}\n\n${scriptData.puzzle}\n\n${scriptData.emotionalMoment}\n\n${scriptData.commentBait}\n\n${scriptData.hook}`;
          await new Promise(r => setTimeout(r, 100));
        }
      }

      if (viralScore < 90) continue;

      const video = await storage.createVideo({
        title: `Viral Cat Puzzle #${nextVideoId}`,
        script: scriptData.fullScript,
        viralScore: Math.min(100, viralScore),
        status: "rendering",
        hookUsed: scriptData.hook,
        puzzleUsed: scriptData.puzzle,
        commentBaitUsed: scriptData.commentBait,
      });

      try {
        generateSubtitles(scriptData.fullScript, video.id!);
      } catch (err) {
        console.error(`[Viral Factory] Subtitle generation error:`, err);
      }

      try {
        const videoPath = await renderVideoFFmpeg(
          {
            title: video.title,
            script: scriptData.fullScript,
            hook: scriptData.hook,
            puzzle: scriptData.puzzle,
            commentBait: scriptData.commentBait,
          },
          video.id!
        );

        if (existsSync(videoPath)) {
          const stat = statSync(videoPath);
          if (stat.size > 100000) {
            await storage.updateVideoStatus(video.id!, "ready", videoPath);
            generated++;
            nextVideoId++;
          }
        }
      } catch (renderError) {
        console.error(`[Viral Factory] Render error for video ${video.id}:`, renderError);
      }

      await new Promise(r => setTimeout(r, 500));
    } catch (err) {
      console.error("[Viral Factory] Error:", err);
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  generationInProgress = false;
}

async function simulateUploading() {
  const processNext = async () => {
    if (generationCancelled) return;
    const videosList = await storage.getVideos();
    const uploading = videosList.find(v => v.status === "uploading");
    
    if (uploading) {
      await storage.updateVideoStatus(uploading.id, "uploaded");
      setTimeout(processNext, 1000);
    }
  };
  processNext();
}

async function seedDatabase() {
  const existingTrends = await storage.getTrends();
  if (existingTrends.length === 0) {
    await storage.createTrend({
      hook: "WAIT... THIS CAT IS LYING",
      puzzleStyle: "Math logic puzzle",
      captionFormat: "Neon bold + emojis",
      score: 98,
    });
    await storage.createTrend({
      hook: "99% WILL FAIL THIS",
      puzzleStyle: "Optical illusion",
      captionFormat: "Yellow highlight text",
      score: 94,
    });
    await storage.createTrend({
      hook: "CAN YOUR BRAIN PROCESS THIS?",
      puzzleStyle: "Find the hidden object",
      captionFormat: "Typewriter effect",
      score: 91,
    });
  }
}