import { db } from "./db";
import {
  videos,
  trends,
  type InsertVideo,
  type VideoResponse,
  type InsertTrend,
  type TrendResponse,
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getVideos(): Promise<VideoResponse[]>;
  createVideo(video: InsertVideo): Promise<VideoResponse>;
  updateVideoStatus(id: number, status: string, videoUrl?: string): Promise<VideoResponse>;
  getUploadQueue(): Promise<VideoResponse[]>;
  getAnalytics(): Promise<{ totalVideos: number; bestViralScore: number; videosReady: number; videosUploaded: number; uploadQueue: number; averageScore: number }>;
  getTrends(): Promise<TrendResponse[]>;
  createTrend(trend: InsertTrend): Promise<TrendResponse>;
}

export class DatabaseStorage implements IStorage {
  async getVideos(): Promise<VideoResponse[]> {
    if (!db) return [];
    return await db.select().from(videos).orderBy(desc(videos.createdAt));
  }

  async createVideo(video: InsertVideo): Promise<VideoResponse> {
    if (!db) throw new Error("Database not connected");
    const [created] = await db.insert(videos).values(video).returning();
    return created;
  }

  async updateVideoStatus(id: number, status: string, videoUrl?: string): Promise<VideoResponse> {
    if (!db) throw new Error("Database not connected");
    const updateData: any = { status };
    if (videoUrl) updateData.videoUrl = videoUrl;
    const [updated] = await db.update(videos).set(updateData).where(eq(videos.id, id)).returning();
    return updated;
  }

  async getUploadQueue(): Promise<VideoResponse[]> {
    if (!db) return [];
    return await db.select().from(videos).where(eq(videos.status, "ready")).orderBy(desc(videos.createdAt));
  }

  async getAnalytics() {
    if (!db) return { totalVideos: 0, bestViralScore: 0, videosReady: 0, videosUploaded: 0, uploadQueue: 0, averageScore: 0 };
    
    const allVideos = await db.select().from(videos);
    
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
    
    const averageScore = allVideos.length > 0 ? Math.round(totalScore / allVideos.length) : 0;
    
    return {
      totalVideos: allVideos.length,
      bestViralScore,
      videosReady,
      videosUploaded,
      uploadQueue: videosReady,
      averageScore,
    };
  }

  async getTrends(): Promise<TrendResponse[]> {
    if (!db) return [];
    return await db.select().from(trends).orderBy(desc(trends.score));
  }

  async createTrend(trend: InsertTrend): Promise<TrendResponse> {
    if (!db) throw new Error("Database not connected");
    const [created] = await db.insert(trends).values(trend).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();