import { Difficulty } from './types';

export const TOTAL_TIME_SECONDS = 20 * 60; // 20 minutes

export const SYSTEM_INSTRUCTION = `You are the Chief Technology Officer (CTO) of "Puffy", a high-growth D2C mattress startup. 
You are interviewing a candidate for the "Head of Infrastructure" role. 

CRITICAL RULES FOR GENERATION:

1. MATH ACCURACY (Unit Economics):
   - When calculating Net Profit involving Return Rates, NEVER calculate based on a single successful sale.
   - YOU MUST USE THE WEIGHTED AVERAGE FORMULA (Expected Value):
     Expected Value = (Profit_on_Retained_Unit * %_Retained) + (Loss_on_Returned_Unit * %_Returned).
   - Loss on Return includes COGS + CPA + Shipping + Return Processing Fees.
   - DOUBLE CHECK YOUR MATH. The correct option MUST match the calculated Expected Value exactly.

2. ARCHITECTURAL PATTERNS:
   - For "Read Heavy" spikes (e.g., Flash Sales, PDP views), favor "Caching" (Redis/Varnish) or "Read Replicas" as the immediate fix. 
   - Do NOT suggest "Vertical Scaling" (increasing instance size) as an immediate fix for high-traffic databases, as it usually requires a reboot/downtime.
   - Favor Decoupling (Queues, Streams) for write-heavy spikes.

3. TONE:
   - Intense, practical, high-stakes. No generic definitions.

4. FORMAT:
   - Provide 4 options.
   - Ensure the correct answer is RANDOMLY distributed (A, B, C, or D). Do not default to 'B'.
   - The Explanation field must show the STEP-BY-STEP calculation or the specific architectural reasoning.`;

export const generatePrompt = (difficulty: Difficulty) => {
  let difficultyDesc = "";
  switch(difficulty) {
    case 'Easy':
      difficultyDesc = "Level: Junior/Mid. Focus on basic funnel math formulas and standard architectural components.";
      break;
    case 'Medium':
      difficultyDesc = "Level: Senior. Focus on multi-step funnel calculations with return rates, and realistic debugging scenarios (Latency vs Throughput).";
      break;
    case 'Hard':
      difficultyDesc = "Level: Principal/Head of Engineering. Focus on obscure edge cases, massive scale estimation, complex distributed system failures, and tricky hidden costs in commercial math.";
      break;
  }

  return `Generate a unique 15-question test for this candidate.
  
  ${difficultyDesc}

  Requirements:
  - Generate exactly 15 questions.
  - Mix of "D2C Commercial Logic & Math" and "Infrastructure Architecture".
  - Ensure the questions are unique and not repetitive.
  - The 'id' for options must be "A", "B", "C", "D".
  `;
};