import { randomInt } from "crypto";

export interface ViralScoreMetrics {
  hookStrength: number;
  curiosityFactor: number;
  commentBait: number;
  loopStructure: number;
  visualCuteness: number;
  captionImpact: number;
}

export interface ViralScoreResult {
  score: number;
  metrics: ViralScoreMetrics;
}

/**
 * Calculate a comprehensive viral score from multiple metrics
 * Each metric is 0-100, and they're weighted to produce a final score 0-100
 */
export function calculateViralScore(script: string, hook: string, puzzle: string, commentBait: string): ViralScoreResult {
  const metrics: ViralScoreMetrics = {
    hookStrength: calculateHookStrength(hook),
    curiosityFactor: calculateCuriosityFactor(script, puzzle),
    commentBait: calculateCommentBaitScore(commentBait),
    loopStructure: calculateLoopStructure(script),
    visualCuteness: calculateVisualCuteness(),
    captionImpact: calculateCaptionImpact(script),
  };

  // Weighted average
  const weights = {
    hookStrength: 0.20,
    curiosityFactor: 0.20,
    commentBait: 0.15,
    loopStructure: 0.15,
    visualCuteness: 0.15,
    captionImpact: 0.15,
  };

  const score = Math.round(
    metrics.hookStrength * weights.hookStrength +
    metrics.curiosityFactor * weights.curiosityFactor +
    metrics.commentBait * weights.commentBait +
    metrics.loopStructure * weights.loopStructure +
    metrics.visualCuteness * weights.visualCuteness +
    metrics.captionImpact * weights.captionImpact
  );

  return {
    score: Math.min(100, Math.max(0, score)),
    metrics,
  };
}

function calculateHookStrength(hook: string): number {
  const strongHooks = [
    "WAIT",
    "THIS CAT IS LYING",
    "99% WILL FAIL",
    "COMMENT YOUR ANSWER",
    "ONLY 1% GET THIS RIGHT",
    "CAN YOUR BRAIN PROCESS THIS",
  ];

  let score = 50; // base

  if (hook.length < 10) score -= 10;
  if (hook.length > 80) score -= 15;
  
  // Check for strong hook keywords
  const hookLower = hook.toLowerCase();
  for (const strongHook of strongHooks) {
    if (hookLower.includes(strongHook.toLowerCase())) {
      score += 15;
    }
  }

  // All caps increases strength
  if (hook === hook.toUpperCase() && hook.length > 5) {
    score += 10;
  }

  return Math.min(100, Math.max(0, score));
}

function calculateCuriosityFactor(script: string, puzzle: string): number {
  let score = 50; // base

  // Puzzle complexity
  if (puzzle.includes("illusion") || puzzle.includes("hidden")) {
    score += 20;
  }
  if (puzzle.includes("logic") || puzzle.includes("math")) {
    score += 15;
  }

  // Script has question mark = engagement
  const questionMarks = (script.match(/\?/g) || []).length;
  score += Math.min(15, questionMarks * 3);

  // Avoid being too long or short
  if (script.length < 50) score -= 20;
  if (script.length > 500) score -= 10;

  return Math.min(100, Math.max(0, score));
}

function calculateCommentBaitScore(commentBait: string): number {
  const commentBaitKeywords = [
    "COMMENT",
    "ANSWER",
    "GUESS",
    "REPLY",
    "TYPE",
    "TELL",
    "RATE",
    "RESPOND",
  ];

  let score = 40; // base

  const baitLower = commentBait.toLowerCase();
  for (const keyword of commentBaitKeywords) {
    if (baitLower.includes(keyword.toLowerCase())) {
      score += 10;
    }
  }

  // All caps effectiveness
  if (commentBait === commentBait.toUpperCase() && commentBait.length > 3) {
    score += 15;
  }

  // Multiple calls to action
  if (commentBait.length > 30) {
    score += 10;
  }

  return Math.min(100, Math.max(0, score));
}

function calculateLoopStructure(script: string): number {
  let score = 50; // base

  // Check if script mentions the hook at beginning and end (loop closing)
  const lines = script.split("\n");
  const firstLine = lines[0]?.toLowerCase() || "";
  const lastLine = lines[lines.length - 1]?.toLowerCase() || "";

  // If hook appears at start and end, that's good loop structure
  if (firstLine.includes("wait") && lastLine.includes("wait")) {
    score += 25;
  }

  // Repeating patterns = better loops
  const repetitionCount = (script.match(/wait/gi) || []).length;
  score += Math.min(10, repetitionCount * 2);

  // Good pacing = multiple sections
  if (lines.length >= 4) {
    score += 15;
  }

  return Math.min(100, Math.max(0, score));
}

function calculateVisualCuteness(): number {
  // For now, random between 60-90 since we don't have image analysis
  // In a real system, this would analyze the cat image
  return randomInt(60, 91);
}

function calculateCaptionImpact(script: string): number {
  let score = 50; // base

  // Variety of text = better captions
  const words = script.split(/\s+/).length;
  if (words >= 20 && words <= 100) {
    score += 20;
  }

  // Use of numbers = more specific
  const hasNumbers = /\d/.test(script);
  if (hasNumbers) {
    score += 10;
  }

  // Exclamation marks = urgency
  const exclamations = (script.match(/!/g) || []).length;
  score += Math.min(10, exclamations * 3);

  // Avoid ALL CAPS (too aggressive)
  if (script === script.toUpperCase() && script.length > 20) {
    score -= 15;
  }

  return Math.min(100, Math.max(0, score));
}
