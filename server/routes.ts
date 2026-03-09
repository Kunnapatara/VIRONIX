import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { generateScript } from "./script_generator";
import { calculateViralScore } from "./viral_score_engine";
import { renderVideoFFmpeg, getVideoPath } from "./video_renderer";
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
      
      // Prevent multiple simultaneous generations
      if (generationInProgress) {
        return res.status(400).json({ message: "Generation already in progress" });
      }

      generationInProgress = true;
      generationCancelled = false;
      const target = input.count;

      res.status(200).json({ message: `Starting generation of ${target} videos` });

      // Run generation in background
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
    
    // Simulate uploading in background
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
  
  // Seed the DB if it's empty
  await seedDatabase();

  return httpServer;
}

/**
 * Main pipeline: Generate scripts, score them, and render videos
 * Retry until we have 100 videos with score >= 90
 */
async function startGenerationPipeline(targetCount: number) {
  const existingVideos = await storage.getVideos();
  let generated = existingVideos.length;
  let nextVideoId = existingVideos.length > 0 
    ? Math.max(...existingVideos.map(v => v.id!)) + 1 
    : 1;

  console.log(`[Pipeline] Starting generation. Current: ${generated}/${targetCount}`);

  while (generated < targetCount && !generationCancelled) {
    try {
      // Step 1: Generate script
      const scriptData = generateScript();
      
      // Step 2: Calculate viral score
      const scoreResult = calculateViralScore(
        scriptData.script,
        scriptData.hook,
        scriptData.puzzle,
        scriptData.commentBait
      );

      // Step 3: If score < 90, discard and retry
      if (scoreResult.score < 90) {
        console.log(`[Pipeline] Score too low (${scoreResult.score}), retrying...`);
        continue;
      }

      // Step 4: Save to database with pending status
      const video = await storage.createVideo({
        title: `Viral Cat Puzzle #${nextVideoId}`,
        script: scriptData.script,
        viralScore: scoreResult.score,
        status: "rendering",
        hookUsed: scriptData.hook,
        puzzleUsed: scriptData.puzzle,
        commentBaitUsed: scriptData.commentBait,
      });

      console.log(`[Pipeline] Rendering video ${video.id}: score=${scoreResult.score}`);

      // Step 5: Render video with FFmpeg
      try {
        const videoPath = await renderVideoFFmpeg(
          {
            title: video.title,
            script: scriptData.script,
            hook: scriptData.hook,
            puzzle: scriptData.puzzle,
            commentBait: scriptData.commentBait,
          },
          video.id!
        );

        // Validate file exists and is valid
        if (existsSync(videoPath)) {
          const stat = statSync(videoPath);
          if (stat.size > 100000) { // At least 100KB
            // Step 6: Update status to ready
            await storage.updateVideoStatus(video.id!, "ready", videoPath);
            generated++;
            nextVideoId++;
            console.log(`[Pipeline] Video ${video.id} ready. Progress: ${generated}/${targetCount}`);
          } else {
            console.log(`[Pipeline] Video ${video.id} too small, retrying...`);
          }
        }
      } catch (renderError) {
        console.error(`[Pipeline] Render error for video ${video.id}:`, renderError);
        // Continue to next iteration
      }

      // Small delay between renders to avoid overwhelming system
      await new Promise(r => setTimeout(r, 500));
    } catch (err) {
      console.error("[Pipeline] Error:", err);
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  generationInProgress = false;
  if (!generationCancelled) {
    console.log(`[Pipeline] Completed! Generated ${generated} videos.`);
  }
}

async function simulateUploading() {
  const processNext = async () => {
    if (generationCancelled) return;
    const videosList = await storage.getVideos();
    const uploading = videosList.find(v => v.status === "uploading");
    
    if (uploading) {
      await storage.updateVideoStatus(uploading.id, "uploaded");
      setTimeout(processNext, 1000); // 1 sec to upload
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
