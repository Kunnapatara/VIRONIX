import { db, pool } from "./db";
import {
  videos,
  trends,
  type InsertVideo,
  type VideoResponse,
  type InsertTrend,
  type TrendResponse,
} from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getVideos(): Promise<VideoResponse[]>;
  createVideo(video: InsertVideo): Promise<VideoResponse>;
  updateVideoStatus(id: number, status: string, videoUrl?: string): Promise<VideoResponse>;
  getUploadQueue(): Promise<VideoResponse[]>;
  getAnalytics(): Promise<{ totalVideos: number; bestViralScore: number; videosReady: number; videosUploaded: number; uploadQueue: number; averageScore: number }>;
  getTrends(): Promise<TrendResponse[]>;
  createTrend(trend: InsertTrend): Promise<TrendResponse>;
  seed(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getVideos(): Promise<VideoResponse[]> {
    try {
      return await db.select().from(videos).orderBy(desc(videos.createdAt));
    } catch (error) {
      console.error("Error fetching videos:", error);
      return [];
    }
  }

  async createVideo(video: InsertVideo): Promise<VideoResponse> {
    const [created] = await db.insert(videos).values(video).returning();
    return created;
  }

  async updateVideoStatus(id: number, status: string, videoUrl?: string): Promise<VideoResponse> {
    const updateData: any = { status };
    if (videoUrl) updateData.videoUrl = videoUrl;
    const [updated] = await db.update(videos).set(updateData).where(eq(videos.id, id)).returning();
    return updated;
  }

  async getUploadQueue(): Promise<VideoResponse[]> {
    try {
      return await db.select().from(videos).where(eq(videos.status, "ready")).orderBy(desc(videos.createdAt));
    } catch (error) {
      console.error("Error fetching upload queue:", error);
      return [];
    }
  }

  async getAnalytics() {
    const defaultStats = {
      totalVideos: 0,
      bestViralScore: 0,
      videosReady: 0,
      videosUploaded: 0,
      uploadQueue: 0,
      averageScore: 0
    };

    try {
      const allVideos = await db.select().from(videos);
      if (allVideos.length === 0) return defaultStats;

      let bestViralScore = 0;
      let videosReady = 0;
      let videosUploaded = 0;
      let totalScore = 0;

      for (const v of allVideos) {
        if (v.viralScore > bestViralScore) bestViralScore = v.viralScore;
        if (v.status === 'ready') videosReady++;
        if (v.status === 'uploaded') videosUploaded++;
        totalScore += v.viralScore;
      }
      
      const averageScore = Math.round(totalScore / allVideos.length);
      
      return {
        totalVideos: allVideos.length,
        bestViralScore,
        videosReady,
        videosUploaded,
        uploadQueue: videosReady,
        averageScore,
      };
    } catch (error) {
      console.error("Error fetching analytics:", error);
      return defaultStats;
    }
  }

  async getTrends(): Promise<TrendResponse[]> {
    try {
      return await db.select().from(trends).orderBy(desc(trends.score));
    } catch (error) {
      console.error("Error fetching trends:", error);
      return [];
    }
  }

  async createTrend(trend: InsertTrend): Promise<TrendResponse> {
    const [created] = await db.insert(trends).values(trend).returning();
    return created;
  }

  async seed(): Promise<void> {
    try {
      // Check if trends table exists by running a raw count query
      // This prevents the seed from crashing if the table hasn't been created yet
      await db.execute(sql`SELECT count(*) FROM trends`);
      
      const existingTrends = await this.getTrends();
      if (existingTrends.length === 0) {
        console.log("🌱 Seeding default trends...");
        await db.insert(trends).values([
          { hook: "talking cats", puzzleStyle: "logic", captionFormat: "bold", score: 95 },
          { hook: "funny cat reaction", puzzleStyle: "reaction", captionFormat: "clean", score: 92 },
          { hook: "cat mystery puzzle", puzzleStyle: "mystery", captionFormat: "dynamic", score: 90 }
        ]);
        console.log("✅ Trends seeded successfully.");
      }
    } catch (error) {
      const err = error as any;
      if (err.code === '42P01') {
        console.warn("⚠️ Database tables do not exist yet. Please run 'npm run db:push' or click Rebuild.");
      } else {
        console.warn("⚠️ Seeding failed:", err.message);
      }
    }
  }
}

export const storage = new DatabaseStorage();