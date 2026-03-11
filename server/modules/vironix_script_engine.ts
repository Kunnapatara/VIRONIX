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
      hook: "Wait... can fish actually drown?",
      setup: "If you have ten fish in a tank and five drown...",
      escalation: "But remember, fish are 70% water, so they actually merge.",
      question: "How many fish are left in the tank?",
      wrongAnswer: "Five.",
      correctLogic: "Ten. Fish don't drown, and merging is a tax status.",
      loopStart: "Okay... let me explain—"
    },
    {
      topic: "The Invisible Wall",
      hook: "Wait... is walking through walls actually a legal loophole?",
      setup: "If a wall is painted 'Clear', it technically doesn't exist.",
      escalation: "The molecules are just shy, so they move if you don't look.",
      question: "What happens if you run at it with your eyes closed?",
      wrongAnswer: "You hit the wall.",
      correctLogic: "You become the paint. It's a molecular promotion.",
      loopStart: "Wait... that's not how—"
    }
    // ... (rest of scenarios)
  ];

  constructor() {
    // Scenarios are initialized in the constructor or defined above
  }

  generateVironixScript(topic?: string): VironixScript {
    let script: VironixScript;
    let attempts = 0;

    do {
      const scenario = this.scenarios[randomInt(0, this.scenarios.length)];
      
      // Use provided topic to override hook if available
      const hook = topic ? `Wait... ${topic.toLowerCase().replace(/[?.!]$/, "")}?` : scenario.hook;

      const dialogue: VironixDialogue[] = [
        { character: "A", line: scenario.setup },
        { character: "B", line: "Wait, that makes sense." },
        { character: "A", line: scenario.escalation },
        { character: "B", line: "Wait, no it doesn't." },
        { character: "A", line: scenario.question },
        { character: "B", line: scenario.wrongAnswer }
      ];

      const score = this.calculateViralScore(hook, dialogue);
      
      script = {
        hook,
        dialogue,
        loopEnding: scenario.loopStart,
        viralScore: score
      };
      
      attempts++;
    } while (script.viralScore < 90 && attempts < 10);

    return script;
  }

  private calculateViralScore(hook: string, dialogue: VironixDialogue[]): number {
    let score = 0;
    if (hook.length > 10 && hook.length < 60) score += 20;
    else score += 10;
    score += 20; 
    score += 18;
    score += 17;
    score += 19;
    return score;
  }

  formatForStorage(script: VironixScript): string {
    return `${script.hook}\n\n${script.loopEnding}`;
  }
}

export const vironixScriptEngine = new VironixScriptEngine();