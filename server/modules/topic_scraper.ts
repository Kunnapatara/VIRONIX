import { log } from "../index";

export class TopicScraper {
  private readonly REDDIT_SOURCES = [
    "https://www.reddit.com/r/AskReddit/top/.json?t=day&limit=10",
    "https://www.reddit.com/r/Showerthoughts/top/.json?t=day&limit=10",
    "https://www.reddit.com/r/NoStupidQuestions/top/.json?t=day&limit=10"
  ];

  async scrapeReddit(): Promise<{ topic: string; source: string }[]> {
    const results: { topic: string; source: string }[] = [];
    
    for (const url of this.REDDIT_SOURCES) {
      try {
        log(`[TopicScraper] Scraping Reddit: ${url}`);
        const response = await fetch(url, {
          headers: { 'User-Agent': 'VironixBot/1.0' }
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        const posts = data.data.children;
        
        posts.forEach((post: any) => {
          results.push({
            topic: post.data.title,
            source: url.split('/r/')[1].split('/')[0]
          });
        });

        // Rate limiting: 1 second delay between requests
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        log(`[TopicScraper] Error scraping ${url}: ${error instanceof Error ? error.message : error}`);
      }
    }
    
    return results;
  }

  cleanTopic(raw: string): string | null {
    // Remove emojis and URLs
    let cleaned = raw.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
    cleaned = cleaned.replace(/https?:\/\/\S+/g, '');
    
    // Normalize
    cleaned = cleaned.toLowerCase().trim();
    
    // Reject if too short or contains sensitive content
    if (cleaned.length < 6) return null;
    
    const sensitiveWords = ['politics', 'violence', 'explicit', 'death', 'kill', 'war'];
    if (sensitiveWords.some(word => cleaned.includes(word))) return null;
    
    return cleaned;
  }

  extractKeywords(topic: string): string[] {
    const stopWords = new Set(['a', 'an', 'the', 'is', 'are', 'can', 'do', 'does', 'why', 'how', 'what', 'if', 'you', 'have', 'in', 'on', 'at', 'to', 'for', 'with']);
    return topic
      .split(/\W+/)
      .filter(word => word.length > 2 && !stopWords.has(word))
      .slice(0, 5);
  }
}

export const topicScraper = new TopicScraper();