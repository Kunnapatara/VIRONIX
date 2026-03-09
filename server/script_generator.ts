import { randomInt } from "crypto";

const HOOKS = [
  "WAIT... THIS CAT IS LYING",
  "99% WILL FAIL THIS",
  "CAN YOUR BRAIN PROCESS THIS?",
  "ONLY 1% GET THIS RIGHT",
  "THIS CAT JUST BROKE THE INTERNET",
  "PAUSE AND GUESS",
];

const PUZZLES = [
  "How many cats are in this image?",
  "What color is the cat really?",
  "Can you spot the hidden object?",
  "What's wrong with this picture?",
  "How many times does the cat blink?",
  "What's the cat trying to tell you?",
];

const COMMENT_BAITS = [
  "COMMENT YOUR ANSWER!",
  "TYPE YOUR GUESS BELOW!",
  "ONLY 1% GET THIS RIGHT!",
  "REPLY WITH YOUR ANSWER!",
  "CAN YOU SOLVE THIS?",
  "LET ME KNOW WHAT YOU THINK!",
];

export interface GeneratedScript {
  hook: string;
  puzzle: string;
  commentBait: string;
  script: string;
}

export function generateScript(): GeneratedScript {
  const hook = HOOKS[randomInt(0, HOOKS.length)];
  const puzzle = PUZZLES[randomInt(0, PUZZLES.length)];
  const commentBait = COMMENT_BAITS[randomInt(0, COMMENT_BAITS.length)];

  const script = `${hook}

[Cat appears and looks directly at camera]

${puzzle}

[Pause for 3 seconds]

${commentBait}

${hook}`;

  return {
    hook,
    puzzle,
    commentBait,
    script,
  };
}
