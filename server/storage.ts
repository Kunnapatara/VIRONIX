import { db } from "./db";
import {
  videos,
  trends,
  analytics,
  type InsertVideo,
  type VideoResponse,
  type InsertTrend,
  type TrendResponse,
  type InsertAnalytics,
} from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getVideos(): Promise<VideoResponse[]>;
  createVideo(video: InsertVideo): Promise<VideoResponse>;
  updateVideoStatus(id: number, status: string, videoUrl?: string): Promise<VideoResponse>;
  updateVideoProgress(id: number, progress: number): Promise<VideoResponse>;
  updateVideoMetadata(id: number, metadata: Partial<VideoResponse>): Promise<VideoResponse>;
  getUploadQueue(): Promise<VideoResponse[]>;
  getAnalytics(): Promise<{ totalVideos: number; bestViralScore: number; videosReady: number; videosUploaded: number; uploadQueue: number; averageScore: number }>;
  getViralTrendAnalysis(): Promise<any>;
  getViralOpportunities(): Promise<any>;
  getTrends(): Promise<TrendResponse[]>;
  createTrend(trend: InsertTrend): Promise<TrendResponse>;
  createAnalytics(data: InsertAnalytics): Promise<any>;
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
    if (status === 'ready') updateData.renderProgress = 100;
    const [updated] = await db.update(videos).set(updateData).where(eq(videos.id, id)).returning();
    return updated;
  }

  async updateVideoProgress(id: number, progress: number): Promise<VideoResponse> {
    const [updated] = await db.update(videos).set({ renderProgress: progress }).where(eq(videos.id, id)).returning();
    return updated;
  }

  async updateVideoMetadata(id: number, metadata: Partial<VideoResponse>): Promise<VideoResponse> {
    const [updated] = await db.update(videos).set(metadata).where(eq(videos.id, id)).returning();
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

  async getViralTrendAnalysis() {
    try {
      const results = await db
        .select({
          trendTopic: videos.trendTopic,
          views: sql<number>`COALESCE(SUM(${analytics.views}), 0)`,
          likes: sql<number>`COALESCE(SUM(${analytics.likes}), 0)`,
          shares: sql<number>`COALESCE(SUM(${analytics.shares}), 0)`,
          videoCount: sql<number>`COUNT(${videos.id})`,
        })
        .from(videos)
        .leftJoin(analytics, eq(videos.id, analytics.videoId))
        .groupBy(videos.trendTopic);

      const analyzedTrends = results.map(r => {
        const views = Number(r.views);
        const likes = Number(r.likes);
        const shares = Number(r.shares);
        const engagementRatio = views > 0 ? (likes + shares) / views : 0;
        const viralScore = (views * 0.5) + (likes * 0.3) + (engagementRatio * 0.2);

        return {
          name: r.trendTopic || "Unknown",
          viralScore: Math.round(viralScore * 100) / 100,
          views,
          likes,
          engagementRatio: Math.round(engagementRatio * 1000) / 1000,
        };
      });

      const topTrends = [...analyzedTrends]
        .sort((a, b) => b.viralScore - a.viralScore)
        .slice(0, 5);

      const totalViews = analyzedTrends.reduce((sum, t) => sum + t.views, 0);
      const totalLikes = analyzedTrends.reduce((sum, t) => sum + t.likes, 0);
      const avgEngagement = analyzedTrends.length > 0 
        ? analyzedTrends.reduce((sum, t) => sum + t.engagementRatio, 0) / analyzedTrends.length 
        : 0;

      return {
        topTrends,
        insights: {
          avgViews: analyzedTrends.length > 0 ? Math.round(totalViews / analyzedTrends.length) : 0,
          avgLikes: analyzedTrends.length > 0 ? Math.round(totalLikes / analyzedTrends.length) : 0,
          avgEngagementRatio: Math.round(avgEngagement * 1000) / 1000,
        }
      };
    } catch (error) {
      console.error("Viral analysis failed:", error);
      return { topTrends: [], insights: { avgViews: 0, avgLikes: 0, avgEngagementRatio: 0 } };
    }
  }

  async getViralOpportunities() {
    try {
      const results = await db
        .select({
          trendTopic: videos.trendTopic,
          views: sql<number>`COALESCE(SUM(${analytics.views}), 0)`,
          likes: sql<number>`COALESCE(SUM(${analytics.likes}), 0)`,
          shares: sql<number>`COALESCE(SUM(${analytics.shares}), 0)`,
          videoCount: sql<number>`COUNT(${videos.id})`,
        })
        .from(videos)
        .leftJoin(analytics, eq(videos.id, analytics.videoId))
        .groupBy(videos.trendTopic);

      const opportunities = results.map(r => {
        const views = Number(r.views);
        const likes = Number(r.likes);
        const shares = Number(r.shares);
        const videoCount = Number(r.videoCount);
        
        const engagementRatio = views > 0 ? (likes + shares) / views : 0;
        // Heuristic for growth: views per video
        const viewsGrowth = videoCount > 0 ? views / videoCount : 0;
        
        // opportunity_score = (trend_views_growth * 0.5) + (engagement_ratio * 0.3) + (1 / total_videos_for_trend * 0.2)
        // We normalize growth and video count for the score
        const normalizedGrowth = Math.min(100, viewsGrowth / 10);
        const normalizedEngagement = Math.min(100, engagementRatio * 100);
        const scarcityBonus = videoCount > 0 ? (1 / videoCount) * 100 : 0;
        
        const opportunityScore = Math.round(
          (normalizedGrowth * 0.5) + 
          (normalizedEngagement * 0.3) + 
          (scarcityBonus * 0.2)
        );

        let competition: "LOW" | "MEDIUM" | "HIGH" = "LOW";
        if (videoCount > 10) competition = "HIGH";
        else if (videoCount > 3) competition = "MEDIUM";

        return {
          name: r.trendTopic || "Unknown",
          opportunityScore,
          viewsGrowth: Math.round(viewsGrowth),
          videoCount,
          competition,
        };
      });

      return opportunities
        .sort((a, b) => b.opportunityScore - a.opportunityScore)
        .slice(0, 5);
    } catch (error) {
      console.error("Opportunity detection failed:", error);
      return [];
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

  async createAnalytics(data: InsertAnalytics): Promise<any> {
    const [created] = await db.insert(analytics).values(data).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();