export class TopicScoring {
  scoreTopic(topic: string): number {
    let score = 0;
    const topicLower = topic.toLowerCase();

    // 1. Curiosity trigger (+25)
    const curiosityWords = ['why', 'how', 'what', 'can', 'is', 'do', 'does'];
    if (curiosityWords.some(word => topicLower.includes(word))) {
      score += 25;
    }

    // 2. Question format (+20)
    if (topicLower.endsWith('?') || curiosityWords.some(word => topicLower.startsWith(word))) {
      score += 20;
    }

    // 3. Absurd potential (+20)
    const absurdWords = ['fish', 'mirror', 'straw', 'cereal', 'cat', 'box', 'invisible', 'time', 'gravity', 'shadow'];
    if (absurdWords.some(word => topicLower.includes(word))) {
      score += 20;
    }

    // 4. Debate potential (+20)
    const debateWords = ['soup', 'sandwich', 'hotdog', 'water', 'drown', 'see', 'fit', 'left', 'right'];
    if (debateWords.some(word => topicLower.includes(word))) {
      score += 20;
    }

    // 5. Comment bait (+15)
    if (topicLower.length > 15 && topicLower.length < 80) {
      score += 15;
    }

    return Math.min(100, score);
  }
}

export const topicScoring = new TopicScoring();