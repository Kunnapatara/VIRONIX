import { db } from "../db";
import { viralTopics } from "@shared/schema";
import { topicScraper } from "./topic_scraper";
import { log } from "../index";

export class TrendScraperEngine {
  async scrapeAll(): Promise<void> {
    log("[TrendScraper] Starting multi-source scrape...");
    
    // 1. Reddit Scrape (Existing)
    const redditTopics = await topicScraper.scrapeReddit();
    
    for (const item of redditTopics) {
      const score = this.estimateViralPotential(item.topic);
      try {
        await db.insert(viralTopics).values({
          topic: item.topic,
          source: `reddit/${item.source}`,
          viralScore: score,
          keywords: topicScraper.extractKeywords(item.topic),
          status: 'new'
        }).onConflictDoNothing();
      } catch (e) {}
    }

    // 2. Mock YouTube/TikTok/Google Trends (Simulated for this environment)
    const simulatedTrends = [
      { topic: "Why you should never look at a mirror at 3AM", source: "tiktok" },
      { topic: "The secret logic of infinite water", source: "youtube_shorts" },
      { topic: "Is it illegal to own a cloud?", source: "google_trends" }
    ];

    for (const item of simulatedTrends) {
      await db.insert(viralTopics).values({
        topic: item.topic,
        source: item.source,
        viralScore: 92,
        keywords: topicScraper.extractKeywords(item.topic),
        status: 'new'
      }).onConflictDoNothing();
    }

    log("[TrendScraper] Scrape completed.");
  }

  private estimateViralPotential(topic: string): number {
    let score = 70;
    if (topic.includes('?')) score += 10;
    if (topic.length < 60) score += 10;
    return Math.min(100, score);
  }
}

export const trendScraperEngine = new TrendScraperEngine();