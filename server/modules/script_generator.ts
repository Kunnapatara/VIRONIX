import { generatePsychologicalScript, PsychologicalScript } from "../script_generator_v2";

export class ScriptGenerator {
  generateScript(hook: string, topic: string): PsychologicalScript {
    // We leverage the existing psychological script logic
    const script = generatePsychologicalScript();
    
    // Override hook with the one from hook generator
    script.hook = hook;
    
    // Create a seamless loop trigger
    // The final sentence must naturally lead back to the hook
    const loopTrigger = `...and that's exactly why ${hook.toLowerCase()}`;
    
    script.fullScript = `${script.hook}\n\n${script.curiosityBuilder}\n\n${script.puzzle}\n\n${script.emotionalMoment}\n\n${loopTrigger}`;
    
    return script;
  }
}

export const scriptGenerator = new ScriptGenerator();