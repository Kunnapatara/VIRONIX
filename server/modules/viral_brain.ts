/**
 * VIRAL BRAIN SCORING SYSTEM
 * Advanced multi-factor scoring for viral potential.
 */
export class ViralBrain {
  scoreTopicAdvanced(topic: string): number {
    let score = 0;
    const lower = topic.toLowerCase();

    // 1. Curiosity Gap (+25)
    const curiosityWords = ["why", "how", "what", "secret", "truth", "nobody", "realize"];
    if (curiosityWords.some(w => lower.includes(w))) score += 25;

    // 2. Paradox / Contradiction (+20)
    const paradoxWords = ["if", "paradox", "impossible", "opposite", "lie", "glitch"];
    if (paradoxWords.some(w => lower.includes(w))) score += 20;

    // 3. Debate Potential (+20)
    const debateWords = ["illegal", "possible", "can", "is it", "should"];
    if (debateWords.some(w => lower.includes(w))) score += 20;

    // 4. Confusion Factor (+20)
    if (lower.includes("?") || lower.includes("wait")) score += 20;

    // 5. Loop Replay Potential (+15)
    if (topic.length < 60) score += 15;

    return Math.min(100, score);
  }
}

export const viralBrain = new ViralBrain();