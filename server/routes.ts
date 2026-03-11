import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { renderQueue } from "./modules/render_queue";
import { videoPipeline } from "./modules/video_pipeline";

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
      const input = api.videos.generate.input?.parse(req.body) || { count: 1 };
      
      // 1. Create database records immediately
      const videoIds: number[] = [];
      for (let i = 0; i < input.count; i++) {
        const videoId = await videoPipeline.createInitialRecord(i + 1);
        videoIds.push(videoId);
      }

      // 2. Push each video ID into the render queue
      for (const id of videoIds) {
        renderQueue.add(id);
      }

      // 3. Return success immediately
      res.status(200).json({ message: `Started batch generation of ${input.count} videos` });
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

  app.get("/api/videos/progress", async (req, res) => {
    const videosList = await storage.getVideos();
    const progress = videosList.map(v => ({
      videoId: v.id,
      status: v.status,
      renderProgress: v.renderProgress,
      videoUrl: v.videoUrl
    }));
    res.json(progress);
  });

  app.post(api.videos.uploadQueue.path, async (req, res) => {
    const queue = await storage.getUploadQueue();
    for (const v of queue) {
      await storage.updateVideoStatus(v.id, "uploading");
    }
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

  app.get(api.analytics.viralAnalysis.path, async (req, res) => {
    const analysis = await storage.getViralTrendAnalysis();
    res.json(analysis);
  });

  app.get(api.analytics.opportunities.path, async (req, res) => {
    const opportunities = await storage.getViralOpportunities();
    res.json(opportunities);
  });

  app.get(api.trends.list.path, async (req, res) => {
    const trendsList = await storage.getTrends();
    res.json(trendsList);
  });

  return httpServer;
}