import { calculateAdvancedViralScore, calculateFinalViralScore } from "../viral_ai_brain";

export interface ViralScoreResult {
  score: number;
  breakdown: {
    hookStrength: number;
    curiosityGap: number;
    emotionalImpact: number;
    shareability: number;
    trendRelevance: number;
    retentionPrediction: number;
  };
}

export class ViralScoreEngine {
  calculateScore(script: string, hook: string, puzzle: string, bait: string, trendRelevance: number): ViralScoreResult {
    const analysis = calculateAdvancedViralScore(script, hook, puzzle, bait, trendRelevance);
    
    // Formula: 0.25*Hook + 0.20*Curiosity + 0.20*Emotional + 0.15*Share + 0.10*Trend + 0.10*Retention
    const score = Math.round(
      0.25 * analysis.hookStrength +
      0.20 * analysis.curiosityGap +
      0.20 * analysis.emotionalImpact +
      0.15 * analysis.shareability +
      0.10 * analysis.trendRelevance +
      0.10 * analysis.retentionPrediction
    );

    return {
      score: Math.min(100, Math.max(0, score)),
      breakdown: {
        hookStrength: analysis.hookStrength,
        curiosityGap: analysis.curiosityGap,
        emotionalImpact: analysis.emotionalImpact,
        shareability: analysis.shareability,
        trendRelevance: analysis.trendRelevance,
        retentionPrediction: analysis.retentionPrediction
      }
    };
  }
}

export const viralScoreEngine = new ViralScoreEngine();