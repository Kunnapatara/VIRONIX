/**
 * VIRAL AI BRAIN
 * Analyzes human psychology, dopamine triggers, curiosity gaps
 * Optimizes for: attention, retention, shareability, emotional impact
 */

export interface ViralBrainAnalysis {
  hookStrength: number;
  curiosityGap: number;
  emotionalImpact: number;
  shareability: number;
  trendRelevance: number;
  retentionPrediction: number;
}

/**
 * Advanced Viral Score Formula (Production-Grade)
 * ViralScore = 0.25*Hook + 0.20*Curiosity + 0.20*Emotional + 0.15*Share + 0.10*Trend + 0.10*Retention
 */
export function calculateAdvancedViralScore(
  script: string,
  hook: string,
  puzzle: string,
  commentBait: string,
  trendScore: number = 75
): ViralBrainAnalysis {
  const metrics = {
    hookStrength: analyzeHookStrength(hook),
    curiosityGap: analyzeCuriosityGap(script, puzzle),
    emotionalImpact: analyzeEmotionalImpact(script),
    shareability: analyzeShareability(script, commentBait),
    trendRelevance: trendScore,
    retentionPrediction: predictRetention(script),
  };

  return metrics;
}

/**
 * HOOK STRENGTH (0-100)
 * Psychological trigger: First 2 seconds must stop scrolling
 * Strong hooks use: pattern interrupts, curiosity, social proof, urgency
 */
function analyzeHookStrength(hook: string): number {
  let score = 40; // baseline

  // Pattern interrupt triggers
  const interruptWords = [
    "WAIT", "STOP", "OMG", "NO WAY", "IMPOSSIBLE",
    "NEVER", "ALWAYS", "SHOCKING", "VIRAL", "TRENDING"
  ];

  const urgencyWords = [
    "BEFORE", "AFTER", "SECONDS", "MINUTES", "NOW",
    "IMMEDIATELY", "INSTANT", "QUICK", "FAST"
  ];

  const socialProof = [
    "EVERYONE", "MILLIONS", "TRENDING", "VIRAL", "NOBODY",
    "ONLY", "1%", "99%", "RARE", "EXCLUSIVE"
  ];

  const curiosityGaps = [
    "THIS", "THAT", "WHAT", "WHY", "HOW", "CAN YOU",
    "BELIEVE", "GUESS", "TRY", "WATCH"
  ];

  const hookLower = hook.toLowerCase();
  const hookUpper = hook.toUpperCase();

  // Check pattern interrupts
  for (const word of interruptWords) {
    if (hookLower.includes(word.toLowerCase())) score += 8;
  }

  // Check urgency
  for (const word of urgencyWords) {
    if (hookLower.includes(word.toLowerCase())) score += 6;
  }

  // Check social proof
  for (const word of socialProof) {
    if (hookLower.includes(word.toLowerCase())) score += 7;
  }

  // Check curiosity gap
  for (const word of curiosityGaps) {
    if (hookLower.includes(word.toLowerCase())) score += 5;
  }

  // All caps = emphasis
  if (hookUpper === hook && hook.length > 5) score += 12;

  // Length penalty (too short or too long)
  if (hook.length < 8) score -= 20;
  if (hook.length > 100) score -= 15;

  return Math.min(100, Math.max(0, score));
}

/**
 * CURIOSITY GAP (0-100)
 * Psychological principle: Loyd gap theory
 * The difference between what viewer knows and wants to know
 */
function analyzeCuriosityGap(script: string, puzzle: string): number {
  let score = 50;

  // Question marks create curiosity
  const questionCount = (script.match(/\?/g) || []).length;
  score += Math.min(25, questionCount * 4);

  // Puzzle presence
  if (puzzle.includes("hidden")) score += 15;
  if (puzzle.includes("illusion")) score += 12;
  if (puzzle.includes("trick")) score += 10;
  if (puzzle.includes("mystery")) score += 10;

  // Incomplete thoughts trigger curiosity
  if (script.includes("[") && script.includes("]")) {
    score += 10; // Placeholder brackets suggest reveal
  }

  // Reveal structure increases curiosity gap
  const lines = script.split("\n").filter(l => l.trim());
  if (lines.length >= 4) score += 15; // Multi-step reveal

  // Avoid script that's too long (kills pacing)
  if (script.length > 400) score -= 15;
  if (script.length < 40) score -= 20;

  return Math.min(100, Math.max(0, score));
}

/**
 * EMOTIONAL IMPACT (0-100)
 * Psychological triggers: joy, surprise, awe, amusement, fear (safe), inspiration
 */
function analyzeEmotionalImpact(script: string): number {
  let score = 50;

  // Emotional keywords
  const joyWords = ["happy", "love", "cute", "adorable", "amazing"];
  const surpriseWords = ["wow", "wait", "omg", "shocking", "reveal"];
  const awesomeWords = ["incredible", "unbelievable", "viral", "trending"];
  const funWords = ["funny", "lol", "hilarious", "laugh"];

  const scriptLower = script.toLowerCase();

  for (const word of joyWords) {
    if (scriptLower.includes(word)) score += 6;
  }
  for (const word of surpriseWords) {
    if (scriptLower.includes(word)) score += 8;
  }
  for (const word of awesomeWords) {
    if (scriptLower.includes(word)) score += 7;
  }
  for (const word of funWords) {
    if (scriptLower.includes(word)) score += 6;
  }

  // Exclamation marks = emotional intensity
  const exclamations = (script.match(/!/g) || []).length;
  score += Math.min(15, exclamations * 2);

  // ALL CAPS passages indicate emphasis
  if (script.includes("!") && script.includes("?")) {
    score += 10; // Mix of emotions
  }

  // Variety prevents emotional fatigue
  const hasNumbers = /\d/.test(script);
  if (hasNumbers) score += 5;

  return Math.min(100, Math.max(0, score));
}

/**
 * SHAREABILITY (0-100)
 * What makes people want to share? Relatability, humor, wow-factor, tag friends
 */
function analyzeShareability(script: string, commentBait: string): number {
  let score = 50;

  // Call-to-action strength
  const ctaWords = [
    "COMMENT", "TAG", "SHARE", "SEND", "TELL", "ASK",
    "REPLY", "ANSWER", "GUESS", "CHALLENGE"
  ];

  const ctaLower = commentBait.toLowerCase();
  for (const word of ctaWords) {
    if (ctaLower.includes(word.toLowerCase())) score += 8;
  }

  // Multiple CTAs increase shareability
  const ctas = (commentBait.match(/!/g) || []).length;
  score += Math.min(15, ctas * 3);

  // Friend-tagging triggers
  if (ctaLower.includes("tag") || ctaLower.includes("send to")) score += 15;
  if (ctaLower.includes("friend")) score += 10;
  if (ctaLower.includes("bet")) score += 8; // competitive element

  // Challenge/competition element (highly shareable)
  if (script.toLowerCase().includes("challenge")) score += 12;
  if (script.toLowerCase().includes("try") || script.toLowerCase().includes("can you")) {
    score += 10;
  }

  // Emoji-friendly language
  if (script.includes(":") || script.includes("(") && script.includes(")")) {
    score += 5; // Emoticon-able content
  }

  return Math.min(100, Math.max(0, score));
}

/**
 * RETENTION PREDICTION (0-100)
 * Will viewers watch to the end?
 */
function predictRetention(script: string): number {
  let score = 60; // baseline

  // Pacing: multi-part structure keeps viewers engaged
  const lines = script.split("\n").filter(l => l.trim().length > 0);
  if (lines.length >= 5) score += 15;
  if (lines.length >= 8) score += 10;

  // Loop structure (end connects to beginning)
  const firstLine = lines[0]?.toLowerCase() || "";
  const lastLine = lines[lines.length - 1]?.toLowerCase() || "";
  if (firstLine && lastLine && firstLine.substring(0, 10) === lastLine.substring(0, 10)) {
    score += 20; // Strong loop = rewatch
  }

  // Pacing words (implies movement/change)
  const pacingWords = ["then", "next", "suddenly", "wait", "but"];
  const scriptLower = script.toLowerCase();
  for (const word of pacingWords) {
    if (scriptLower.includes(word)) score += 4;
  }

  // Dynamic elements (prevents boredom)
  if (script.includes("[") && script.includes("]")) {
    score += 8; // Visual cues
  }

  // Avoid too-short or too-long scripts (kills retention)
  if (script.length < 50) score -= 20;
  if (script.length > 500) score -= 15;

  return Math.min(100, Math.max(0, score));
}

/**
 * Calculate final viral score using production formula
 */
export function calculateFinalViralScore(analysis: ViralBrainAnalysis): number {
  const score = Math.round(
    0.25 * analysis.hookStrength +
    0.20 * analysis.curiosityGap +
    0.20 * analysis.emotionalImpact +
    0.15 * analysis.shareability +
    0.10 * analysis.trendRelevance +
    0.10 * analysis.retentionPrediction
  );

  return Math.min(100, Math.max(0, score));
}
