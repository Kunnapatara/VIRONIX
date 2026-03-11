import { db } from "../db";
import { viralTopics, ViralTopic, NewViralTopic } from "@shared/schema";
import { eq, desc, lt, sql } from "drizzle-orm";
import { topicScraper } from "./topic_scraper";
import { topicScoring } from "./topic_scoring";
import { topicCache } from "./topic_cache";
import { log } from "../index";

export class ViralTopicEngine {
  private readonly THRESHOLD = 85;

  async refreshTopics(): Promise<void> {
    log("[TopicEngine] Starting refresh cycle");
    const startTime = Date.now();

    // 1. Scrape
    const rawTopics = await topicScraper.scrapeReddit();
    log(`[TopicEngine] Scraping Reddit: ${rawTopics.length} topics found`);

    let processedCount = 0;
    let storedCount = 0;

    for (const raw of rawTopics) {
      // 2. Clean
      const cleaned = topicScraper.cleanTopic(raw.topic);
      if (!cleaned) continue;
      processedCount++;

      // 3. Score
      const score = topicScoring.scoreTopic(cleaned);
      
      // 4. Store if threshold met
      if (score >= this.THRESHOLD) {
        try {
          const keywords = topicScraper.extractKeywords(cleaned);
          await db.insert(viralTopics).values({
            topic: cleaned,
            keywords,
            source: raw.source,
            viralScore: score,
            status: 'new'
          }).onConflictDoNothing();
          storedCount++;
        } catch (error) {
          // Ignore duplicates or DB errors
        }
      }
    }

    log(`[TopicEngine] After cleaning: ${processedCount} topics remain`);
    log(`[TopicEngine] After scoring: ${storedCount} topics ≥ ${this.THRESHOLD}`);

    // 5. Update Cache
    await this.refreshCache();
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    log(`[TopicEngine] Refresh completed in ${duration} seconds`);
  }

  async getBestTopic(): Promise<string | null> {
    try {
      // Try DB first
      const [best] = await db.select()
        .from(viralTopics)
        .where(lt(viralTopics.usedCount, 3))
        .orderBy(desc(viralTopics.viralScore))
        .limit(1);

      if (best) {
        await db.update(viralTopics)
          .set({ usedCount: (best.usedCount || 0) + 1 })
          .where(eq(viralTopics.id, best.id));
        return best.topic;
      }

      // Fallback to cache
      return topicCache.getRandom();
    } catch (error) {
      log(`[TopicEngine] Error getting best topic: ${error}`);
      return topicCache.getRandom();
    }
  }

  private async refreshCache(): Promise<void> {
    try {
      const topics = await db.select()
        .from(viralTopics)
        .orderBy(desc(viralTopics.viralScore))
        .limit(100);
      
      topicCache.update(topics);
      log(`[TopicEngine] Cache updated with ${topicCache.size} topics`);
    } catch (error) {
      log(`[TopicEngine] Error refreshing cache: ${error}`);
    }
  }
}

export const viralTopicEngine = new ViralTopicEngine();