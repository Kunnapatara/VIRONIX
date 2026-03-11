import { log } from "../index";

export interface ViralScoreBreakdown {
  hookStrength: number;
  curiosityGap: number;
  trendScore: number;
  loopStrength: number;
  commentBait: number;
}

export class ViralScoreEngine {
  /**
   * ViralScore = (hookStrength * 0.30) + (curiosityGap * 0.25) + (trendScore * 0.20) + (loopStrength * 0.15) + (commentBait * 0.10)
   */
  calculateScore(script: string, topicTrendScore: number = 80): { score: number; breakdown: ViralScoreBreakdown } {
    const breakdown: ViralScoreBreakdown = {
      hookStrength: this.analyzeHook(script),
      curiosityGap: this.analyzeCuriosity(script),
      trendScore: topicTrendScore,
      loopStrength: this.analyzeLoop(script),
      commentBait: this.analyzeBait(script)
    };

    const score = Math.round(
      (breakdown.hookStrength * 0.30) +
      (breakdown.curiosityGap * 0.25) +
      (breakdown.trendScore * 0.20) +
      (breakdown.loopStrength * 0.15) +
      (breakdown.commentBait * 0.10)
    );

    return { score: Math.min(100, score), breakdown };
  }

  private analyzeHook(script: string): number {
    const hook = script.split('\n')[0].toLowerCase();
    let score = 50;
    const triggers = ["wait", "stop", "99%", "only 1%", "secret", "lying", "illegal", "nobody"];
    triggers.forEach(t => { if (hook.includes(t)) score += 10; });
    if (hook.includes('?')) score += 5;
    return Math.min(100, score);
  }

  private analyzeCuriosity(script: string): number {
    let score = 40;
    const questions = (script.match(/\?/g) || []).length;
    score += questions * 15;
    if (script.toLowerCase().includes("reveal") || script.toLowerCase().includes("truth")) score += 20;
    return Math.min(100, score);
  }

  private analyzeLoop(script: string): number {
    const lines = script.split('\n').filter(l => l.trim());
    const first = lines[0]?.toLowerCase() || "";
    const last = lines[lines.length - 1]?.toLowerCase() || "";
    // Check if last line leads back to first line
    if (last.includes(first.substring(0, 10))) return 95;
    return 60;
  }

  private analyzeBait(script: string): number {
    let score = 30;
    const baitWords = ["comment", "guess", "answer", "type", "reply", "tag"];
    baitWords.forEach(w => { if (script.toLowerCase().includes(w)) score += 20; });
    return Math.min(100, score);
  }
}

export const viralScoreEngine = new ViralScoreEngine();