import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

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
      const target = input.count;
      
      let count = 0;
      for (let i = 0; i < target; i++) {
        const score = Math.floor(Math.random() * 11) + 90; // 90 to 100
        
        await storage.createVideo({
          title: `Viral Cat Puzzle #${Math.floor(Math.random() * 10000)}`,
          script: `WAIT... THIS CAT IS LYING! \n\nOnly 1% of people can solve this puzzle. \n\n[Cat says: I have 3 fish. I ate 1. How many are left?]\n\nCOMMENT YOUR ANSWER! \n\nWAIT... THIS CAT IS LYING!`,
          viralScore: score,
          status: "pending",
          hookUsed: "WAIT... THIS CAT IS LYING",
          puzzleUsed: "Math logic puzzle",
          commentBaitUsed: "COMMENT YOUR ANSWER",
        });
        count++;
      }
      
      // Start background rendering simulation
      simulateRendering();

      res.status(200).json({ message: `Started generating ${count} videos` });
    } catch (err) {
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
    
    // Simulate uploading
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

// Background simulation workers
async function simulateRendering() {
  const processNext = async () => {
    const videosList = await storage.getVideos();
    const pending = videosList.find(v => v.status === "pending" || v.status === "rendering");
    
    if (pending) {
      if (pending.status === "pending") {
        await storage.updateVideoStatus(pending.id, "rendering");
        setTimeout(processNext, 2000); // 2 seconds to "render"
      } else if (pending.status === "rendering") {
        await storage.updateVideoStatus(pending.id, "ready", `https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4`); // sample url
        setTimeout(processNext, 500); // go to next immediately
      }
    }
  };
  processNext();
}

async function simulateUploading() {
  const processNext = async () => {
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
