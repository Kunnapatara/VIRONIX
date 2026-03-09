import { randomInt } from "crypto";

const VIRAL_HOOK_TEMPLATES = [
  "WAIT... THIS {subject} IS LYING",
  "99% WILL FAIL THIS {type} TEST",
  "YOU WON'T BELIEVE WHAT {subject} DOES NEXT",
  "THIS {subject} JUST BROKE THE INTERNET",
  "STOP AND GUESS WHAT'S NEXT",
  "ONLY GENIUSES GET THIS {type} RIGHT",
  "THIS IS IMPOSSIBLE (BUT REAL)",
  "CAN YOUR BRAIN PROCESS THIS {subject}?",
  "NOBODY SAW THIS {event} COMING",
  "THIS WILL BLOW YOUR MIND"
];

export class HookGenerator {
  generateHook(topic: string): string {
    const template = VIRAL_HOOK_TEMPLATES[randomInt(0, VIRAL_HOOK_TEMPLATES.length)];
    return template
      .replace("{subject}", topic)
      .replace("{type}", "logic")
      .replace("{event}", "twist");
  }
}

export const hookGenerator = new HookGenerator();