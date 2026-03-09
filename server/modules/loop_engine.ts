import { randomInt } from "crypto";

export interface LoopResult {
  loop_trigger: string;
  loop_strength: number;
}

export class LoopEngine {
  generateLoopEnding(script: string, hook: string): LoopResult {
    const scriptLower = script.toLowerCase();
    const hookLower = hook.toLowerCase();

    // Heuristic for loop strength
    let strength = 60; // baseline

    if (scriptLower.includes("?")) strength += 10; // Unresolved question
    if (scriptLower.includes("wait") || scriptLower.includes("stop")) strength += 10; // Curiosity gap
    
    // Check for visual callback potential (mentions of specific objects)
    const words = scriptLower.split(/\s+/);
    const uniqueWords = new Set(words);
    if (uniqueWords.size < words.length * 0.8) strength += 5; // Repetition helps loops

    // Generate a trigger that leads back to the hook
    const triggers = [
      `...which is why ${hookLower.substring(0, 1).toLowerCase() + hookLower.substring(1)}`,
      `Watch again carefully to see how ${hookLower.substring(0, 1).toLowerCase() + hookLower.substring(1)}`,
      `But the real secret is that ${hookLower.substring(0, 1).toLowerCase() + hookLower.substring(1)}`,
      `And that's exactly why ${hookLower.substring(0, 1).toLowerCase() + hookLower.substring(1)}`
    ];

    const loop_trigger = triggers[randomInt(0, triggers.length)];
    
    // If the trigger perfectly matches the hook start, max strength
    if (loop_trigger.includes(hookLower.substring(0, 10))) strength += 15;

    return {
      loop_trigger,
      loop_strength: Math.min(100, strength)
    };
  }
}

export const loopEngine = new LoopEngine();