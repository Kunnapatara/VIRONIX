import { calculateAdvancedViralScore } from "../viral_ai_brain";

export interface ViralScoreResult {
  score: number;
  breakdown: {
    hookStrength: number;
    curiosityGap: number;
    emotionalImpact: number;
    shareability: number;
    loopStrength: number;
    trendRelevance: number;
    retentionPrediction: number;
  };
}

export class ViralScoreEngine {
  calculateScore(
    script: string, 
    hook: string, 
    puzzle: string, 
    bait: string, 
    trendRelevance: number,
    loopStrength: number,
    retentionPrediction: number
  ): ViralScoreResult {
    const analysis = calculateAdvancedViralScore(script, hook, puzzle, bait, trendRelevance);
    
    // New Formula: 0.25*Hook + 0.20*Curiosity + 0.20*Retention + 0.20*Loop + 0.15*Trend
    const score = Math.round(
      0.25 * analysis.hookStrength +
      0.20 * analysis.curiosityGap +
      0.20 * retentionPrediction +
      0.20 * loopStrength +
      0.15 * trendRelevance
    );

    return {
      score: Math.min(100, Math.max(0, score)),
      breakdown: {
        hookStrength: analysis.hookStrength,
        curiosityGap: analysis.curiosityGap,
        emotionalImpact: analysis.emotionalImpact,
        shareability: analysis.shareability,
        loopStrength: loopStrength,
        trendRelevance: trendRelevance,
        retentionPrediction: retentionPrediction
      }
    };
  }
}

export const viralScoreEngine = new ViralScoreEngine();