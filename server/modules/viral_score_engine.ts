import { calculateAdvancedViralScore, calculateFinalViralScore } from "../viral_ai_brain";

export interface ViralScoreResult {
  score: number;
  breakdown: {
    hookStrength: number;
    curiosityGap: number;
    emotionalImpact: number;
    shareability: number;
    loopability: number;
    trendRelevance: number;
    retentionPrediction: number;
  };
}

export class ViralScoreEngine {
  calculateScore(script: string, hook: string, puzzle: string, bait: string, trendRelevance: number): ViralScoreResult {
    const analysis = calculateAdvancedViralScore(script, hook, puzzle, bait, trendRelevance);
    
    // Calculate Loopability Score (0-100)
    const loopability = this.calculateLoopability(script, hook);
    
    // New Formula: 
    // 0.22*Hook + 0.18*Curiosity + 0.18*Emotional + 0.15*Share + 0.12*Loopability + 0.10*Trend + 0.05*Retention
    const score = Math.round(
      0.22 * analysis.hookStrength +
      0.18 * analysis.curiosityGap +
      0.18 * analysis.emotionalImpact +
      0.15 * analysis.shareability +
      0.12 * loopability +
      0.10 * analysis.trendRelevance +
      0.05 * analysis.retentionPrediction
    );

    return {
      score: Math.min(100, Math.max(0, score)),
      breakdown: {
        hookStrength: analysis.hookStrength,
        curiosityGap: analysis.curiosityGap,
        emotionalImpact: analysis.emotionalImpact,
        shareability: analysis.shareability,
        loopability: loopability,
        trendRelevance: analysis.trendRelevance,
        retentionPrediction: analysis.retentionPrediction
      }
    };
  }

  private calculateLoopability(script: string, hook: string): number {
    const scriptLower = script.toLowerCase();
    const hookLower = hook.toLowerCase();
    
    // Check if the end of the script contains the start of the hook
    const lastSentence = scriptLower.split('\n').filter(s => s.trim()).pop() || "";
    
    let score = 50; // baseline
    
    if (lastSentence.includes(hookLower.substring(0, 10))) {
      score += 40; // Strong loop connection
    } else if (lastSentence.includes("why") || lastSentence.includes("because")) {
      score += 20; // Logical lead-in
    }
    
    return Math.min(100, score);
  }
}

export const viralScoreEngine = new ViralScoreEngine();