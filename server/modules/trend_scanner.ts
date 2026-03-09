import { storage } from "../storage";

export interface TrendTopic {
  topic: string;
  relevance: number;
  platform: "tiktok" | "shorts" | "reels";
}

export class TrendScanner {
  async getTrendingTopics(): Promise<TrendTopic[]> {
    // In a real app, this would fetch from TikTok/YouTube APIs
    // For now, we use our database trends and mock data
    const dbTrends = await storage.getTrends();
    
    const mockTrends: TrendTopic[] = [
      { topic: "Talking Cats", relevance: 95, platform: "tiktok" },
      { topic: "AI Puzzles", relevance: 92, platform: "shorts" },
      { topic: "Optical Illusions", relevance: 88, platform: "tiktok" },
      { topic: "Logic Challenges", relevance: 85, platform: "shorts" }
    ];

    return [...mockTrends, ...dbTrends.map(t => ({
      topic: t.hook,
      relevance: t.score,
      platform: "tiktok" as const
    }))];
  }
}

export const trendScanner = new TrendScanner();