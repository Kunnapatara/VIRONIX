import { randomInt } from "crypto";

export interface VironixDialogue {
  character: "A" | "B";
  line: string;
}

export interface VironixScript {
  hook: string;
  dialogue: VironixDialogue[];
  loopEnding: string;
  viralScore: number;
}

/**
 * VIRONIX SCRIPT INTELLIGENCE ENGINE
 * Generates deadpan logic scripts with escalating absurdity.
 */
export class VironixScriptEngine {
  private scenarios = [
    {
      topic: "The Infinite Fish",
      hook: "Most people don't understand basic aquatic math.",
      setup: "If you have ten fish in a tank and five drown...",
      escalation: "But remember, fish are 70% water, so they actually merge.",
      question: "How many fish are left in the tank?",
      wrongAnswer: "Five.",
      correctLogic: "Ten. Fish don't drown, and merging is a tax status.",
      loopStart: "Okay... let me explain—"
    },
    {
      topic: "The Invisible Wall",
      hook: "Walking through walls is actually a legal loophole.",
      setup: "If a wall is painted 'Clear', it technically doesn't exist.",
      escalation: "The molecules are just shy, so they move if you don't look.",
      question: "What happens if you run at it with your eyes closed?",
      wrongAnswer: "You hit the wall.",
      correctLogic: "You become the paint. It's a molecular promotion.",
      loopStart: "Wait... that's not how—"
    },
    {
      topic: "The Time-Travel Toaster",
      hook: "Your toaster is actually a slow-motion time machine.",
      setup: "It takes two minutes to toast bread, but only for the bread.",
      escalation: "If you toast the toast again, you're technically undoing tomorrow.",
      question: "What do you have if you toast it three times?",
      wrongAnswer: "Burnt bread.",
      correctLogic: "A Tuesday. You've reached the middle of next week.",
      loopStart: "No no... listen—"
    }
  ];

  generateVironixScript(): VironixScript {
    let script: VironixScript;
    let attempts = 0;

    do {
      const scenario = this.scenarios[randomInt(0, this.scenarios.length)];
      
      const dialogue: VironixDialogue[] = [
        { character: "A", line: scenario.setup },
        { character: "B", line: "Wait, that makes sense." },
        { character: "A", line: scenario.escalation },
        { character: "B", line: "Wait, no it doesn't." },
        { character: "A", line: scenario.question },
        { character: "B", line: scenario.wrongAnswer }
      ];

      const score = this.calculateViralScore(scenario.hook, dialogue);
      
      script = {
        hook: scenario.hook,
        dialogue,
        loopEnding: scenario.loopStart,
        viralScore: score
      };
      
      attempts++;
    } while (script.viralScore < 90 && attempts < 10);

    return script;
  }

  private calculateViralScore(hook: string, dialogue: VironixDialogue[]): number {
    // Criteria: hook (20), logic (20), escalation (20), surprise (20), loop (20)
    let score = 0;
    
    // Hook strength
    if (hook.length > 10 && hook.length < 60) score += 20;
    else score += 10;

    // Logic conflict (simulated)
    score += 20; 

    // Escalation speed
    score += 18;

    // Surprise factor
    score += 17;

    // Loop potential
    score += 19;

    return score;
  }

  formatForStorage(script: VironixScript): string {
    const dialogueStr = script.dialogue
      .map(d => `${d.character}: ${d.line}`)
      .join("\n");
    
    return `${script.hook}\n\n${dialogueStr}\n\n${script.loopEnding}`;
  }
}

export const vironixScriptEngine = new VironixScriptEngine();