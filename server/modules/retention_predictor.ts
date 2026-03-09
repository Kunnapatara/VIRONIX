export interface RetentionMetrics {
  watch_probability: number;
  completion_rate: number;
  loop_probability: number;
}

export class RetentionPredictor {
  predictRetention(script: string, hook: string): RetentionMetrics {
    const scriptLower = script.toLowerCase();
    const hookLower = hook.toLowerCase();

    // 1. Hook Curiosity Strength (0-100)
    let hookStrength = 50;
    if (hookLower.includes("wait") || hookLower.includes("stop")) hookStrength += 20;
    if (hookLower.includes("?")) hookStrength += 15;
    if (hookLower.length > 20 && hookLower.length < 60) hookStrength += 15;

    // 2. Open Loops (Questions/Unresolved thoughts)
    const openLoops = (scriptLower.match(/\?/g) || []).length;
    
    // 3. Narrative Pacing (Sentence length variety)
    const sentences = script.split(/[.!?]+/).filter(s => s.trim());
    const avgLength = script.length / (sentences.length || 1);
    let pacingScore = 70;
    if (avgLength > 100) pacingScore -= 20; // Too wordy
    if (sentences.length < 3) pacingScore -= 30; // Too short

    // 4. Emotional Trigger Words
    const triggers = ["insane", "shocking", "believe", "secret", "hidden", "fail", "win"];
    let emotionalScore = 40;
    triggers.forEach(word => {
      if (scriptLower.includes(word)) emotionalScore += 10;
    });

    const watch_probability = Math.min(100, (hookStrength * 0.6 + emotionalScore * 0.4));
    const completion_rate = Math.min(100, (pacingScore * 0.7 + (openLoops * 10)));
    const loop_probability = Math.min(100, (openLoops * 15 + (100 - pacingScore) * 0.5));

    return {
      watch_probability: Math.round(watch_probability),
      completion_rate: Math.round(completion_rate),
      loop_probability: Math.round(loop_probability)
    };
  }
}

export const retentionPredictor = new RetentionPredictor();