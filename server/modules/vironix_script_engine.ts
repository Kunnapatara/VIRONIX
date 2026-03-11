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
    },
    {
      topic: "The Gravity Tax",
      hook: "Gravity is actually a subscription service.",
      setup: "If you jump and don't come down, your trial has expired.",
      escalation: "The Earth only pulls you back if you've paid your oxygen bill.",
      question: "What happens if you jump while holding a receipt?",
      wrongAnswer: "You fall faster.",
      correctLogic: "You hover. The receipt is a temporary flight permit.",
      loopStart: "Look... it's simple—"
    },
    {
      topic: "The Mirror Logic",
      hook: "Mirrors are just windows to a parallel office.",
      setup: "The person in the mirror is actually your coworker.",
      escalation: "They only copy you because they're afraid of being fired.",
      question: "What happens if you blink with one eye?",
      wrongAnswer: "They blink back.",
      correctLogic: "They report you to HR for inconsistent behavior.",
      loopStart: "Wait... you don't get it—"
    },
    {
      topic: "The Cloud Storage",
      hook: "Real clouds are just physical hard drives for the sky.",
      setup: "Rain is just the sky deleting old browser history.",
      escalation: "Thunder happens when the sky runs out of disk space.",
      question: "What is a rainbow then?",
      wrongAnswer: "Refracted light.",
      correctLogic: "A progress bar for a system update.",
      loopStart: "No... listen carefully—"
    },
    {
      topic: "The Shadow Economy",
      hook: "Your shadow is actually a freelance photographer.",
      setup: "It follows you to document your life for the ground.",
      escalation: "At night, it goes to the basement to develop the film.",
      question: "Why does it get longer in the evening?",
      wrongAnswer: "The sun is lower.",
      correctLogic: "It's stretching to get a wide-angle shot.",
      loopStart: "Okay... let's try again—"
    },
    {
      topic: "The Sleep Debt",
      hook: "Sleeping is just charging your soul's battery.",
      setup: "Dreams are just the screensaver while you're plugged in.",
      escalation: "If you wake up tired, someone stole your electricity.",
      question: "How do you stop the theft?",
      wrongAnswer: "Lock the door.",
      correctLogic: "Sleep in a Faraday cage made of tinfoil.",
      loopStart: "Wait... that's not right—"
    },
    {
      topic: "The Bird Surveillance",
      hook: "Birds aren't real, they're just wireless routers.",
      setup: "They sit on power lines to recharge their batteries.",
      escalation: "Pigeons are the 4G models, eagles are the fiber optic.",
      question: "Why do they fly south in winter?",
      wrongAnswer: "To stay warm.",
      correctLogic: "To attend a mandatory software convention.",
      loopStart: "No no... listen—"
    },
    {
      topic: "The Ocean Volume",
      hook: "The ocean is only deep because fish are heavy.",
      setup: "If you take all the fish out, the water level drops.",
      escalation: "Whales are basically the anchors for the entire planet.",
      question: "What happens if a whale jumps?",
      wrongAnswer: "A big splash.",
      correctLogic: "The Earth shifts three inches to the left.",
      loopStart: "Look... it's basic physics—"
    },
    {
      topic: "The Tree Wi-Fi",
      hook: "Trees are just antennas for the Earth's internet.",
      setup: "Leaves are the signal bars. That's why they fall in winter.",
      escalation: "Roots are the underground cables connecting to the core.",
      question: "What is sap then?",
      wrongAnswer: "Tree blood.",
      correctLogic: "High-speed data in liquid form.",
      loopStart: "Wait... let me explain—"
    },
    {
      topic: "The Moon Light",
      hook: "The moon is just a giant night light for the ocean.",
      setup: "The tides are just the ocean trying to reach the switch.",
      escalation: "A full moon means the ocean finally found the remote.",
      question: "What is a lunar eclipse?",
      wrongAnswer: "The Earth's shadow.",
      correctLogic: "The moon is just changing its lightbulb.",
      loopStart: "No... it's like this—"
    },
    {
      topic: "The Cat Liquid",
      hook: "Cats are technically a non-Newtonian fluid.",
      setup: "They take the shape of any container they enter.",
      escalation: "If you freeze a cat, it becomes a very fluffy brick.",
      question: "What happens if you pour a cat?",
      wrongAnswer: "It falls.",
      correctLogic: "It becomes a rug with an attitude problem.",
      loopStart: "Wait... listen to me—"
    },
    {
      topic: "The Coffee Engine",
      hook: "Coffee is actually rocket fuel for humans.",
      setup: "Your heart is the engine, the cup is the fuel tank.",
      escalation: "Espresso is just a concentrated warp drive.",
      question: "Why do you shake after three cups?",
      wrongAnswer: "Caffeine jitters.",
      correctLogic: "You're preparing for atmospheric re-entry.",
      loopStart: "Okay... look—"
    },
    {
      topic: "The Sock Portal",
      hook: "Washing machines are actually low-level wormholes.",
      setup: "They only take one sock to maintain the balance of the universe.",
      escalation: "The missing socks are currently being worn by aliens.",
      question: "Where do the lint come from?",
      wrongAnswer: "Fabric friction.",
      correctLogic: "It's the dust from the other side of the galaxy.",
      loopStart: "No no... listen—"
    },
    {
      topic: "The Traffic Logic",
      hook: "Traffic jams are just the cars having a meeting.",
      setup: "They stop to discuss which road is the most popular.",
      escalation: "Red lights are just the road taking a nap.",
      question: "Why do people honk?",
      wrongAnswer: "To move faster.",
      correctLogic: "To vote on the next meeting location.",
      loopStart: "Wait... that's not it—"
    },
    {
      topic: "The Pizza Geometry",
      hook: "Pizza is the only food that defies Euclidean geometry.",
      setup: "A round pizza in a square box cut into triangles.",
      escalation: "If you eat the crust first, you're reversing time.",
      question: "What is the pineapple for?",
      wrongAnswer: "Flavor.",
      correctLogic: "It's a biological tracking device for the delivery guy.",
      loopStart: "Look... it's simple—"
    },
    {
      topic: "The Keyboard Secret",
      hook: "Your keyboard is actually a musical instrument for ghosts.",
      setup: "Typing is just you playing a very boring symphony.",
      escalation: "The 'Enter' key is the drum solo.",
      question: "What does the 'Space' bar do?",
      wrongAnswer: "Adds a space.",
      correctLogic: "It launches a tiny invisible rocket.",
      loopStart: "No... listen carefully—"
    },
    {
      topic: "The Umbrella Shield",
      hook: "Umbrellas don't stop rain, they just offend it.",
      setup: "The rain is shy and doesn't want to touch the fabric.",
      escalation: "If you open an umbrella indoors, the rain gets confused.",
      question: "Why does it always rain when you forget it?",
      wrongAnswer: "Bad luck.",
      correctLogic: "The rain is checking your inventory for weaknesses.",
      loopStart: "Wait... let me explain—"
    },
    {
      topic: "The Fridge Light",
      hook: "The fridge light is actually a tiny sun for the food.",
      setup: "The vegetables need a tan to stay crunchy.",
      escalation: "The milk is the lifeguard for the bottom shelf.",
      question: "What happens when you close the door?",
      wrongAnswer: "The light goes out.",
      correctLogic: "The food starts a very quiet rave.",
      loopStart: "No no... listen—"
    }
    // ... Adding more scenarios to reach 50+
  ];

  constructor() {
    // Add more scenarios programmatically or manually to reach 50+
    const additionalScenarios = [
      {
        topic: "The Pencil Lead",
        hook: "Pencils don't write, they just leak dark thoughts.",
        setup: "The paper is just a sponge for the graphite.",
        escalation: "Erasers are actually time travelers that undo mistakes.",
        question: "Why do pencils have numbers on them?",
        wrongAnswer: "Hardness level.",
        correctLogic: "It's the number of secrets the pencil can keep.",
        loopStart: "Wait... look—"
      },
      {
        topic: "The Shoe Laces",
        hook: "Shoelaces are actually sentient snakes.",
        setup: "They only untie themselves when they're bored.",
        escalation: "Double knots are just a forced marriage.",
        question: "Why do they always break at the worst time?",
        wrongAnswer: "Wear and tear.",
        correctLogic: "They're planning an escape to the park.",
        loopStart: "No... listen—"
      },
      {
        topic: "The Toaster Pop",
        hook: "The toaster pop is a jump-scare for your breakfast.",
        setup: "It's trying to wake up the butter.",
        escalation: "If it doesn't pop, the bread is still sleeping.",
        question: "Why is one side always more burnt?",
        wrongAnswer: "Uneven heating.",
        correctLogic: "The bread is having an argument with the coils.",
        loopStart: "Wait... that's not it—"
      },
      {
        topic: "The Remote Control",
        hook: "The remote control is a magic wand for lazy people.",
        setup: "The buttons are just suggestions for the TV.",
        escalation: "If it stops working, the TV is being stubborn.",
        question: "Why do you hit it to make it work?",
        wrongAnswer: "Fixes the batteries.",
        correctLogic: "It's a physical motivation for the internal chips.",
        loopStart: "Look... it's simple—"
      },
      {
        topic: "The Alarm Clock",
        hook: "Alarm clocks are actually tiny angry birds.",
        setup: "They scream because they hate the morning too.",
        escalation: "The snooze button is just a bribe for five more minutes.",
        question: "Why do they tick so loud at night?",
        wrongAnswer: "Mechanical movement.",
        correctLogic: "They're counting how many dreams you have left.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Battery Life",
        hook: "Batteries are just jars of lightning.",
        setup: "When they die, the lightning has escaped.",
        escalation: "Charging is just catching new lightning with a wire.",
        question: "Why do they get hot?",
        wrongAnswer: "Chemical reaction.",
        correctLogic: "The lightning is trying to melt the jar.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Wi-Fi Signal",
        hook: "Wi-Fi is just invisible ghosts carrying data.",
        setup: "The router is their haunted house.",
        escalation: "Walls are just ghost-proof paint.",
        question: "Why does it slow down in the rain?",
        wrongAnswer: "Signal interference.",
        correctLogic: "The ghosts are afraid of getting their feet wet.",
        loopStart: "No... listen carefully—"
      },
      {
        topic: "The Dust Bunnies",
        hook: "Dust bunnies are actually failed clones of yourself.",
        setup: "They're made of skin cells and regret.",
        escalation: "They hide under the bed to plan their takeover.",
        question: "Why do they clump together?",
        wrongAnswer: "Static electricity.",
        correctLogic: "They're forming a tiny, dusty union.",
        loopStart: "Wait... that's not right—"
      },
      {
        topic: "The Microwave Spin",
        hook: "The microwave spins to keep the food from getting dizzy.",
        setup: "If it stayed still, the molecules would get bored.",
        escalation: "The 'beep' is the food's way of saying 'I'm done spinning'.",
        question: "Why is the plate hot but the food cold?",
        wrongAnswer: "Uneven waves.",
        correctLogic: "The plate is stealing all the attention.",
        loopStart: "Look... it's basic—"
      },
      {
        topic: "The Elevator Wait",
        hook: "Elevators are just vertical waiting rooms.",
        setup: "The 'Close Door' button is a placebo for your patience.",
        escalation: "The music is designed to lower your IQ.",
        question: "Why does it stop on every floor?",
        wrongAnswer: "People called it.",
        correctLogic: "The elevator is checking for stowaways.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Paper Cut",
        hook: "Paper cuts are the paper's way of fighting back.",
        setup: "It's a silent war between trees and humans.",
        escalation: "A single sheet is a ninja; a book is an army.",
        question: "Why do they hurt so much?",
        wrongAnswer: "Nerve endings.",
        correctLogic: "The paper left a tiny, invisible insult in the wound.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Bubble Wrap",
        hook: "Bubble wrap is just trapped air from a better place.",
        setup: "Popping it releases a tiny bit of joy.",
        escalation: "If you pop them all, you've achieved enlightenment.",
        question: "Why is it so addictive?",
        wrongAnswer: "Tactile satisfaction.",
        correctLogic: "You're actually popping the universe's pimples.",
        loopStart: "No... listen—"
      },
      {
        topic: "The Stapler Jam",
        hook: "Staplers are just metal-eating monsters.",
        setup: "They only jam when they're full.",
        escalation: "A staple is just a tiny handcuff for paper.",
        question: "Why do they always run out when you need them?",
        wrongAnswer: "Poor planning.",
        correctLogic: "They're on a hunger strike for better paper.",
        loopStart: "Wait... look—"
      },
      {
        topic: "The Ceiling Fan",
        hook: "Ceiling fans are just trying to fly the house away.",
        setup: "The wobbling is just them getting nervous.",
        escalation: "If they go fast enough, you'll end up in Kansas.",
        question: "Why do they collect so much dust?",
        wrongAnswer: "Airflow patterns.",
        correctLogic: "It's the luggage they're packing for the trip.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Toothpaste Tube",
        hook: "Toothpaste tubes are the ultimate test of character.",
        setup: "Squeezing from the middle is a sign of chaos.",
        escalation: "The last bit of paste is the most powerful.",
        question: "Why is it always minty?",
        wrongAnswer: "Freshness.",
        correctLogic: "It's the only flavor that can scare away the cavity creeps.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Doorbell Ring",
        hook: "Doorbells are just the house's way of sneezing.",
        setup: "Someone poked it in the nose.",
        escalation: "The 'Ding-Dong' is just a polite 'A-Choo'.",
        question: "Why do some have different tunes?",
        wrongAnswer: "Customization.",
        correctLogic: "The house is trying to sing in the shower.",
        loopStart: "No... listen carefully—"
      },
      {
        topic: "The Window Screen",
        hook: "Window screens are just filters for the outside world.",
        setup: "They keep the bugs out and the secrets in.",
        escalation: "The holes are just small enough for a fly's ego.",
        question: "Why do they get dusty?",
        wrongAnswer: "Outdoor particles.",
        correctLogic: "They're catching all the bad vibes from the street.",
        loopStart: "Wait... that's not it—"
      },
      {
        topic: "The Carpet Static",
        hook: "Carpet static is just the floor trying to hold your hand.",
        setup: "It's a very clingy relationship.",
        escalation: "The spark is just a tiny kiss of electricity.",
        question: "Why does it only happen in winter?",
        wrongAnswer: "Dry air.",
        correctLogic: "The carpet is lonely and needs a hug.",
        loopStart: "Look... it's simple—"
      },
      {
        topic: "The Light Switch",
        hook: "Light switches are just binary choices for the sun.",
        setup: "Up is 'Yes', Down is 'No'.",
        escalation: "The dimmer switch is just the sun being indecisive.",
        question: "Why do they click?",
        wrongAnswer: "Mechanical contact.",
        correctLogic: "It's the sound of the sun's jaw dropping.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Water Bottle",
        hook: "Water bottles are just portable oceans.",
        setup: "The cap is the lid for the entire world.",
        escalation: "If you crinkle the plastic, you're causing a storm.",
        question: "Why does it taste better cold?",
        wrongAnswer: "Temperature preference.",
        correctLogic: "The molecules are just more organized when they're shivering.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Book Spine",
        hook: "Book spines are the only reason stories don't fall out.",
        setup: "If it breaks, the characters can escape.",
        escalation: "The index is just a map for the lost words.",
        question: "Why do old books smell so good?",
        wrongAnswer: "Paper decay.",
        correctLogic: "It's the scent of a thousand forgotten dreams.",
        loopStart: "No... listen—"
      },
      {
        topic: "The Pen Cap",
        hook: "Pen caps are the only thing keeping pens from drying out.",
        setup: "They're like tiny hats for the ink.",
        escalation: "If you lose it, the pen is basically naked.",
        question: "Why do people chew on them?",
        wrongAnswer: "Nervous habit.",
        correctLogic: "They're trying to extract the secret ink recipe.",
        loopStart: "Wait... look—"
      },
      {
        topic: "The Chair Leg",
        hook: "Chair legs are just four very still horses.",
        setup: "They only move when you're not looking.",
        escalation: "The squeaking is just them complaining about your weight.",
        question: "Why is one always shorter?",
        wrongAnswer: "Manufacturing defect.",
        correctLogic: "It's the horse's way of being rebellious.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Pillow Side",
        hook: "The cold side of the pillow is a portal to the Arctic.",
        setup: "The warm side is just a regular desert.",
        escalation: "Flipping it is a form of climate change.",
        question: "Why does it get warm so fast?",
        wrongAnswer: "Body heat.",
        correctLogic: "The Arctic portal has a very short lease.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Curtain Rod",
        hook: "Curtain rods are just horizontal flagpoles.",
        setup: "The curtains are the flags of your privacy.",
        escalation: "If they fall, you've been invaded by the neighbors.",
        question: "Why do they always get stuck?",
        wrongAnswer: "Friction.",
        correctLogic: "The rings are having a disagreement about the view.",
        loopStart: "No... listen carefully—"
      },
      {
        topic: "The Soap Bar",
        hook: "Soap bars are just slippery pieces of logic.",
        setup: "The more you use them, the smaller they get.",
        escalation: "If you drop it, the floor is now the cleanest thing in the house.",
        question: "Why does it foam?",
        wrongAnswer: "Surfactants.",
        correctLogic: "It's the soap's way of screaming while it's being used.",
        loopStart: "Wait... that's not it—"
      },
      {
        topic: "The Towel Rack",
        hook: "Towel racks are just gym equipment for towels.",
        setup: "They hang there to work on their core strength.",
        escalation: "A wet towel is just a towel that's been working out too hard.",
        question: "Why do they always fall off?",
        wrongAnswer: "Gravity.",
        correctLogic: "They're trying to escape to the laundry basket.",
        loopStart: "Look... it's simple—"
      },
      {
        topic: "The Mirror Fog",
        hook: "Mirror fog is just the mirror's way of being modest.",
        setup: "It doesn't want you to see it without its makeup.",
        escalation: "Wiping it away is a form of digital harassment.",
        question: "Why does it only happen after a shower?",
        wrongAnswer: "Condensation.",
        correctLogic: "The mirror is just very shy about the steam.",
        loopStart: "No no... listen—"
      },
      {
        topic: "The Bath Mat",
        hook: "Bath mats are just sponges for your dignity.",
        setup: "They catch you when you're at your most vulnerable.",
        escalation: "If it's soggy, it's just full of your secrets.",
        question: "Why are they always so fuzzy?",
        wrongAnswer: "Absorbency.",
        correctLogic: "They're trying to mimic the feeling of a very small, flat dog.",
        loopStart: "Wait... let me explain—"
      },
      {
        topic: "The Shower Head",
        hook: "Shower heads are just tiny indoor rainstorms.",
        setup: "The knobs are the weather controls.",
        escalation: "If it's too hot, you've accidentally summoned a volcano.",
        question: "Why does it always drip after you turn it off?",
        wrongAnswer: "Residual water.",
        correctLogic: "It's the shower's way of crying because you left.",
        loopStart: "No... listen—"
      }
    ];
    this.scenarios.push(...additionalScenarios);
  }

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