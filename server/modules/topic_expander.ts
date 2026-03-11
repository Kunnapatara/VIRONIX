/**
 * TOPIC EXPANSION ENGINE
 * Expands one topic into multiple variants to support high-volume generation.
 */
export class TopicExpander {
  private expansionTemplates = [
    "Why can't {topic}?",
    "How long can {topic} survive?",
    "What happens if {topic}?",
    "Can {topic} happen in reverse?",
    "The truth about {topic} revealed.",
    "Is {topic} actually a choice?"
  ];

  expandTopic(topic: string): string[] {
    const cleaned = topic.replace(/[?.!]$/, "").trim();
    const variations: string[] = [];

    this.expansionTemplates.forEach(template => {
      variations.push(template.replace("{topic}", cleaned));
    });

    return variations;
  }
}

export const topicExpander = new TopicExpander();