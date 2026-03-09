import { db } from "./db";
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
      return defaultStats;
    }
  }

  async getTrends(): Promise<TrendResponse[]> {
    try {
      return await db.select().from(trends).orderBy(desc(trends.score));
    } catch (error) {
      return [];
    }
  }

  async createTrend(trend: InsertTrend): Promise<TrendResponse> {
    const [created] = await db.insert(trends).values(trend).returning();
    return created;
  }

  async seed(): Promise<void> {
    try {
      // Safety Guard: Check if the trends table exists before querying
      const tableCheck = await db.execute(sql`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'trends'
        );
      `);
      
      const tableExists = tableCheck.rows[0]?.exists;

      if (!tableExists) {
        console.warn("[SEED] ⚠️ Table 'trends' does not exist yet. Skipping seed. Please run 'pnpm db:push' to create tables.");
        return;
      }

      const existingTrends = await this.getTrends();
      if (existingTrends.length === 0) {
        console.log("[SEED] seeding default trends...");
        await db.insert(trends).values([
          { hook: "talking cats", puzzleStyle: "logic", captionFormat: "bold", score: 95 },
          { hook: "funny cat reaction", puzzleStyle: "reaction", captionFormat: "clean", score: 92 },
          { hook: "cat mystery puzzle", puzzleStyle: "mystery", captionFormat: "dynamic", score: 90 }
        ]);
        console.log("[SEED] trends seeded");
      } else {
        console.log("[SEED] trends already exist, skipping seed");
      }
    } catch (error) {
      console.warn("[SEED] ⚠️ seeding failed:", (error as Error).message);
    }
  }
}

export const storage = new DatabaseStorage();