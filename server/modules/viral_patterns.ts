export interface ViralPattern {
  name: string;
  hook_template: string;
  story_structure: string;
  loop_trigger_template: string;
}

export const VIRAL_PATTERNS: ViralPattern[] = [
  {
    name: "Puzzle Loop",
    hook_template: "99% of people fail to solve this {topic} puzzle...",
    story_structure: "Present a visual or logic puzzle related to {topic}.",
    loop_trigger_template: "Did you get it? Watch again to be sure."
  },
  {
    name: "Hidden Detail Loop",
    hook_template: "Wait... did you see what happened to the {topic}?",
    story_structure: "Show a scene where a small detail changes or moves.",
    loop_trigger_template: "Look closely at the corner... see it now?"
  },
  {
    name: "Before / After Loop",
    hook_template: "The transformation of this {topic} is insane.",
    story_structure: "Quick cuts between a starting state and a final result.",
    loop_trigger_template: "Want to see the start again?"
  },
  {
    name: "Unexpected Reveal Loop",
    hook_template: "You won't believe what's inside this {topic}.",
    story_structure: "Slow build up to a surprising reveal.",
    loop_trigger_template: "The reveal happens so fast, watch it again."
  },
  {
    name: "Reaction Loop",
    hook_template: "This {topic} reaction is everything.",
    story_structure: "Show a funny or shocking reaction to an event.",
    loop_trigger_template: "Wait for the face at the start..."
  },
  {
    name: "Fail Loop",
    hook_template: "This {topic} fail was so close!",
    story_structure: "Show a near-miss or a funny mistake.",
    loop_trigger_template: "How did they miss that? Look again."
  },
  {
    name: "Challenge Loop",
    hook_template: "Can you beat this {topic} challenge?",
    story_structure: "A fast-paced task or game.",
    loop_trigger_template: "Try to keep up this time."
  },
  {
    name: "Countdown Loop",
    hook_template: "Top 3 {topic} secrets you never knew.",
    story_structure: "Rapid fire facts counting down to #1.",
    loop_trigger_template: "Missed #3? Here it is."
  },
  {
    name: "Wait for it Loop",
    hook_template: "Wait for the {topic} to change...",
    story_structure: "Static or slow-moving scene with a sudden jump.",
    loop_trigger_template: "It happens right at the beginning."
  },
  {
    name: "Visual Trick Loop",
    hook_template: "Your brain can't process this {topic}.",
    story_structure: "An optical illusion or perspective trick.",
    loop_trigger_template: "Still confused? Watch the edges."
  },
  {
    name: "Satisfying Loop",
    hook_template: "The most satisfying {topic} video ever.",
    story_structure: "Perfectly timed or smooth movements.",
    loop_trigger_template: "So smooth you have to see it twice."
  },
  {
    name: "Optical Illusion Loop",
    hook_template: "Is this {topic} moving or still?",
    story_structure: "A classic optical illusion pattern.",
    loop_trigger_template: "Blink and look again."
  },
  {
    name: "Transformation Loop",
    hook_template: "Watch this {topic} turn into something else.",
    story_structure: "Morphing or building sequence.",
    loop_trigger_template: "The transition is seamless, watch."
  },
  {
    name: "Mini Story Loop",
    hook_template: "A short story about a {topic}.",
    story_structure: "Beginning, middle, and a twist ending.",
    loop_trigger_template: "The twist changes the whole start."
  },
  {
    name: "Did You Notice Loop",
    hook_template: "Did you notice the {topic} in the background?",
    story_structure: "Focus on a main subject while something else happens.",
    loop_trigger_template: "Go back and look at the left side."
  },
  {
    name: "Mystery Loop",
    hook_template: "The mystery of the {topic} remains unsolved.",
    story_structure: "Present an unexplained phenomenon.",
    loop_trigger_template: "The clue is in the first second."
  },
  {
    name: "Prediction Loop",
    hook_template: "I bet you can't predict the {topic} ending.",
    story_structure: "Set up a scenario with multiple possible outcomes.",
    loop_trigger_template: "Were you right? Check again."
  },
  {
    name: "Spot The Difference Loop",
    hook_template: "Spot the difference in this {topic} scene.",
    story_structure: "Two similar scenes with one subtle change.",
    loop_trigger_template: "Found it? Look at the start to confirm."
  },
  {
    name: "Reverse Logic Loop",
    hook_template: "This {topic} logic is backwards.",
    story_structure: "Show something happening in reverse or counter-intuitively.",
    loop_trigger_template: "Watch how it starts to understand."
  },
  {
    name: "Secret Ending Loop",
    hook_template: "Stay for the secret {topic} ending.",
    story_structure: "Normal video with a post-credits style reveal.",
    loop_trigger_template: "The secret is actually at the very start."
  }
];