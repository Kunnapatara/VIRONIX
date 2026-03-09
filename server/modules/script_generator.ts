import { generatePsychologicalScript, PsychologicalScript } from "../script_generator_v2";

export class ScriptGenerator {
  generateScript(hook: string, topic: string): PsychologicalScript {
    // We leverage the existing psychological script logic but can customize it here
    const script = generatePsychologicalScript();
    // Override hook with the one from hook generator if needed
    script.hook = hook;
    script.fullScript = `${script.hook}\n\n${script.curiosityBuilder}\n\n${script.puzzle}\n\n${script.emotionalMoment}\n\n${script.commentBait}\n\n${script.hook}`;
    return script;
  }
}

export const scriptGenerator = new ScriptGenerator();