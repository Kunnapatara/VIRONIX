/**
 * TOPIC CATEGORY CLASSIFIER
 * Categorizes topics to ensure diversity in video batches.
 */
export type TopicCategory = "logic_paradox" | "science_confusion" | "everyday_paradox" | "philosophy_bait" | "math_illusion";

export class TopicClassifier {
  private mappings: Record<TopicCategory, string[]> = {
    logic_paradox: ["if", "paradox", "impossible", "opposite", "logic", "lie"],
    science_confusion: ["fish", "water", "space", "gravity", "physics", "molecule", "breathe"],
    everyday_paradox: ["illegal", "public", "exist", "sleep", "mirror", "box", "straw"],
    philosophy_bait: ["why", "secret", "truth", "matrix", "glitch", "choice", "real"],
    math_illusion: ["how many", "holes", "count", "math", "geometry", "triangle"]
  };

  classifyTopic(topic: string): TopicCategory {
    const lower = topic.toLowerCase();
    
    for (const [category, keywords] of Object.entries(this.mappings)) {
      if (keywords.some(k => lower.includes(k))) {
        return category as TopicCategory;
      }
    }

    return "everyday_paradox"; // Default
  }
}

export const topicClassifier = new TopicClassifier();