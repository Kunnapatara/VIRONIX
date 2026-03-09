import { randomInt } from "crypto";

/**
 * PSYCHOLOGICAL SCRIPT GENERATOR
 * Creates 10-25 second scripts optimized for dopamine triggers
 * Structure: Hook → Curiosity Build → Reveal → Emotional Moment
 */

const PSYCHOLOGICAL_HOOKS = [
  "WAIT... THIS CAT IS LYING", // Pattern interrupt
  "99% WILL FAIL THIS TEST", // Exclusivity + challenge
  "YOU WON'T BELIEVE WHAT HAPPENS NEXT", // Curiosity gap
  "THIS CAT JUST BROKE THE INTERNET", // Social proof
  "STOP AND GUESS WHAT'S NEXT", // Pattern interrupt + engagement
  "ONLY GENIUSES GET THIS RIGHT", // Flattery + challenge
  "THIS IS IMPOSSIBLE (BUT REAL)", // Awe + shock
  "CAN YOUR BRAIN PROCESS THIS?", // Challenge + cognitive load
  "NOBODY SAW THIS COMING", // Surprise element
  "THIS WILL BLOW YOUR MIND", // Emotional promise
];

const CURIOSITY_BUILDERS = [
  "The cat looked directly at the camera.",
  "Something unexpected is about to happen.",
  "[Pause for effect]",
  "Watch carefully - most people miss this.",
  "Here's where it gets interesting...",
  "The twist nobody expected.",
  "This is where it changes everything.",
  "One simple question...",
  "The answer will shock you.",
  "This changes everything you know.",
];

const PUZZLES = [
  "How many cats are actually in this image?",
  "What color is the cat's real eye?",
  "Can you spot the hidden object?",
  "What's the cat trying to tell you?",
  "How many times does this repeat?",
  "What's wrong with this picture?",
  "Can you solve this logic puzzle?",
  "What do you see first?",
  "Is this even possible?",
  "What will the cat do next?",
];

const EMOTIONAL_MOMENTS = [
  "The cat smiled. Yes, it actually smiled.",
  "[Music drops] This is the moment that changed everything.",
  "And then something magical happened.",
  "The cat did something nobody expected.",
  "That's when everything clicked.",
  "The moment that got 10 million views.",
  "This is the viral moment right here.",
  "And the internet went absolutely crazy.",
  "That one moment changed it all.",
  "And that's how it all started.",
];

const COMMENT_BAITS = [
  "COMMENT YOUR ANSWER!",
  "TYPE YOUR GUESS BELOW!",
  "ONLY 1% GET THIS RIGHT!",
  "REPLY WITH WHAT YOU SAW!",
  "TAG SOMEONE WHO WOULD LOVE THIS!",
  "CAN YOU SOLVE IT?",
  "WHAT DO YOU THINK HAPPENS NEXT?",
  "SHARE IF YOU GOT IT RIGHT!",
  "LET ME KNOW IN THE COMMENTS!",
  "CHALLENGE YOUR FRIENDS TO GET THIS!",
];

export interface PsychologicalScript {
  hook: string;
  curiosityBuilder: string;
  puzzle: string;
  emotionalMoment: string;
  commentBait: string;
  fullScript: string;
}

/**
 * Generate psychologically optimized script
 * Structure: Hook (0-2s) → Build (2-7s) → Reveal (7-15s) → Emotional (15-20s)
 */
export function generatePsychologicalScript(): PsychologicalScript {
  const hook = PSYCHOLOGICAL_HOOKS[randomInt(0, PSYCHOLOGICAL_HOOKS.length)];
  const builder = CURIOSITY_BUILDERS[randomInt(0, CURIOSITY_BUILDERS.length)];
  const puzzle = PUZZLES[randomInt(0, PUZZLES.length)];
  const emotional = EMOTIONAL_MOMENTS[randomInt(0, EMOTIONAL_MOMENTS.length)];
  const bait = COMMENT_BAITS[randomInt(0, COMMENT_BAITS.length)];

  const fullScript = `${hook}

${builder}

${puzzle}

${emotional}

${bait}

${hook}`;

  return {
    hook,
    curiosityBuilder: builder,
    puzzle,
    emotionalMoment: emotional,
    commentBait: bait,
    fullScript,
  };
}

/**
 * Regenerate specific component if viral score is low
 */
export function regenerateHook(currentHook: string): string {
  const filtered = PSYCHOLOGICAL_HOOKS.filter(h => h !== currentHook);
  return filtered[randomInt(0, filtered.length)];
}

export function regeneratePuzzle(currentPuzzle: string): string {
  const filtered = PUZZLES.filter(p => p !== currentPuzzle);
  return filtered[randomInt(0, filtered.length)];
}

export function regenerateEmotionalMoment(current: string): string {
  const filtered = EMOTIONAL_MOMENTS.filter(m => m !== current);
  return filtered[randomInt(0, filtered.length)];
}

export function regenerateCommentBait(current: string): string {
  const filtered = COMMENT_BAITS.filter(c => c !== current);
  return filtered[randomInt(0, filtered.length)];
}
