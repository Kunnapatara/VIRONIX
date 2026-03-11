import { ViralTopic } from "@shared/schema";

export class TopicCache {
  private cache: ViralTopic[] = [];
  private readonly MAX_SIZE = 100;

  update(topics: ViralTopic[]) {
    this.cache = topics.slice(0, this.MAX_SIZE);
  }

  getRandom(): string | null {
    if (this.cache.length === 0) return null;
    const index = Math.floor(Math.random() * this.cache.length);
    return this.cache[index].topic;
  }

  get size() {
    return this.cache.length;
  }
}

export const topicCache = new TopicCache();