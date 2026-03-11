/**
 * TOPIC TRANSFORMER
 * Converts raw Reddit-style topics into viral question formats.
 */
export class TopicTransformer {
  private questionTemplates = [
    "Is it actually possible to {topic}?",
    "Why does nobody talk about {topic}?",
    "What happens if you {topic} for 24 hours?",
    "Can you really {topic} without anyone knowing?",
    "Is it illegal to {topic} in public?"
  ];

  private paradoxTemplates = [
    "If you {topic}, are you actually doing the opposite?",
    "The paradox of {topic} explained.",
    "Why {topic} is a logical impossibility.",
    "Can something be {topic} if it doesn't exist?"
  ];

  private absurdTemplates = [
    "Most people don't realize {topic} is a lie.",
    "The secret logic behind {topic}.",
    "Why your brain can't process {topic}.",
    "Is {topic} just a glitch in the matrix?"
  ];

  transformTopic(topic: string): string[] {
    const cleaned = topic.replace(/[?.!]$/, "").trim();
    const variations: string[] = [];

    // Generate 3-5 variations
    const templates = [...this.questionTemplates, ...this.paradoxTemplates, ...this.absurdTemplates];
    const selected = templates.sort(() => 0.5 - Math.random()).slice(0, 5);

    selected.forEach(template => {
      const transformed = template.replace("{topic}", cleaned);
      if (transformed.split(" ").length >= 6 && transformed.split(" ").length <= 14) {
        variations.push(transformed);
      }
    });

    return variations;
  }
}

export const topicTransformer = new TopicTransformer();