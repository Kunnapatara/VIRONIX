import { db } from "../db";
import { viralTopics, ViralTopic } from "@shared/schema";
import { eq, desc, lt, sql } from "drizzle-orm";
import { topicScraper } from "./topic_scraper";
import { topicTransformer } from "./topic_transformer";
import { topicExpander } from "./topic_expander";
import { topicClassifier, TopicCategory } from "./topic_classifier";
import { viralBrain } from "./viral_brain";
import { topicCache } from "./topic_cache";
import { log } from "../index";

export class ViralTopicEngine {
  private readonly THRESHOLD = 85;

  async refreshTopics(): Promise<void> {
    log("[TopicEngine] Starting intelligence refresh cycle");
    const startTime = Date.now();

    const rawTopics = await topicScraper.scrapeReddit();
    let storedCount = 0;

    for (const raw of rawTopics) {
      const cleaned = topicScraper.cleanTopic(raw.topic);
      if (!cleaned) continue;

      // Transform
      const transformed = topicTransformer.transformTopic(cleaned);
      
      for (const t of transformed) {
        // Expand
        const expanded = topicExpander.expandTopic(t);
        
        for (const e of expanded) {
          // Classify & Score
          const category = topicClassifier.classifyTopic(e);
          const score = viralBrain.scoreTopicAdvanced(e);

          if (score >= this.THRESHOLD) {
            try {
              await db.insert(viralTopics).values({
                topic: e,
                viralScore: score,
                source: raw.source,
                status: 'new',
                keywords: topicScraper.extractKeywords(e)
              }).onConflictDoNothing();
              storedCount++;
            } catch (e) {}
          }
        }
      }
    }

    await this.refreshCache();
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    log(`[TopicEngine] Intelligence refresh completed: ${storedCount} new topics in ${duration}s`);
  }

  async generateTopicBatch(count: number): Promise<string[]> {
    const topics = await db.select()
      .from(viralTopics)
      .where(lt(viralTopics.usedCount, 3))
      .orderBy(desc(viralTopics.viralScore))
      .limit(count * 2);

    const selected: string[] = [];
    const categoryCounts: Record<string, number> = {};
    const usedKeywords = new Set<string>();

    for (const t of topics) {
      if (selected.length >= count) break;

      const category = topicClassifier.classifyTopic(t.topic);
      const keywords = t.keywords || [];

      // Diversity Filter
      if ((categoryCounts[category] || 0) >= 3) continue;
      if (keywords.some(k => usedKeywords.has(k))) continue;

      selected.push(t.topic);
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
      keywords.forEach(k => usedKeywords.add(k));

      // Mark as used
      await db.update(viralTopics)
        .set({ usedCount: (t.usedCount || 0) + 1 })
        .where(eq(viralTopics.id, t.id));
    }

    return selected;
  }

  async getBestTopic(): Promise<string | null> {
    const batch = await this.generateTopicBatch(1);
    return batch[0] || topicCache.getRandom();
  }

  private async refreshCache(): Promise<void> {
    const topics = await db.select()
      .from(viralTopics)
      .orderBy(desc(viralTopics.viralScore))
      .limit(100);
    topicCache.update(topics);
  }
}

export const viralTopicEngine = new ViralTopicEngine();