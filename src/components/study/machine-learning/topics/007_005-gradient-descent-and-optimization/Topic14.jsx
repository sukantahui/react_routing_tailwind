import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic14_files/worked_example_2_lr_comparison_lab.py?raw";
import noteText from "./topic14_files/topic14_notes.txt?raw";
import questions from "./topic14_files/topic14_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 2: Learning rate comparison",
  "badgeCategory": "Side-by-Side Hand Trace • Comparing eta = 0.1 vs 0.9 vs 1.1 Across 4 Iterations",
  "heroSummary": "**Side-by-Side 4-Iteration Comparison**: Track exact numbers starting at **`w^(0) = 4.0`** on convex quadratic **`J(w) = (w - 1)^2` (`gradient g = 2*(w - 1)`, curvature `L = 2`, critical cutoff `2/L = 1.0`, exact optimal `1/L = 0.5`!)** across three exact learning rates: **`eta = 0.1` (`Slow Smooth`)**, **`eta = 0.9` (`Overshoot Ringing`)**, and **`eta = 1.1` (`Exploding Divergence!`)**!",
  "kpis": [
    {
      "label": "Cost & Curvature",
      "value": "J=(w-1)^2  (L = 2)",
      "sub": "Exact minimum w* = 1.0; g(w) = 2*(w - 1)"
    },
    {
      "label": "eta = 0.1 (Multiplier +0.8)",
      "value": "w^(4) = 2.2288",
      "sub": "Smooth 0.8^t steady drift — J falls 9.0 -> 1.51"
    },
    {
      "label": "eta = 0.9 (Multiplier -0.8)",
      "value": "w^(4) = +2.2288?!",
      "sub": "Flips side EVERY step (-1.4, +2.92, -0.536, +2.2288)!"
    },
    {
      "label": "eta = 1.1 (Multiplier -1.2)",
      "value": "w^(4) = +7.2208!",
      "sub": "Exceeds 2/L=1.0 -> J rockets 9.0 -> 38.70!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Learning Rates, Identical Starting State `w^(0) = 4.0` (`Distance +3.0` from `w* = 1`)",
      "body": "Look how beautifully **`J(w) = (w - 1)^2`** isolates every mathematical nuance without messy matrices! Here gradient equals **`g(w) = 2 * (w - 1)`**, curvature `d^2J/dw^2 = 2` (`so L = 2`!), **exact 1-step optimum is `eta* = 1/L = 0.50`**, and **exact critical cliff sits at `eta_crit = 2/L = 1.00`**! Every update obeys **`(w^(t+1) - 1) = (1 - 2*eta) * (w^(t) - 1)`**!",
      "bulletPoints": [
        "Initial offset `d_0 = w^(0) - 1 = +3.0` -> Initial loss **`J^(0) = 3.0^2 = 9.00`** across all 3 trajectories.",
        "Notice **`eta = 0.1`** (`1 - 0.2 = +0.8`) and **`eta = 0.9`** (`1 - 1.8 = -0.8`) shrink error magnitude **IDENTICALLY by `0.8^t`**, yet look completely opposite geometrically!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Identical Error Magnitudes (`0.8^t`) at `eta = 0.1` vs `0.9` Behave Differently on Complex Losses",
      "body": "Remarkable insight: on pure 1D `J = (w-1)^2`, `eta = 0.1` (`gamma = +0.8`) slides calmly from right side `4.0 -> 3.4 -> 2.92 -> 2.536 -> 2.2288`, whereas `eta = 0.9` (`gamma = -0.8`) **catapults cleanly PAST `w* = 1.0` back and forth across opposite cliffs `4.0 -> -1.4 -> +2.92 -> -0.536 -> +2.2288`!** On real high-D coupled landscapes (`not symmetric bowls`), violent `-0.8` sign-flipping collides into neighboring steeper directions and destabilizes training!",
      "bulletPoints": [
        "Notice **`eta = 0.50`** gives `1 - 2*(0.5) = 0.0`, jumping `4.0 -> 1.0` in **ONE step** (`J^(1) = 0.0000`!).",
        "Crossing `1.00` to **`eta = 1.10`** (`gamma = -1.2`) explodes **`3.0 -> -3.6 -> +4.32 -> -5.184 -> +6.2208`** (`w^(4) = 7.2208, J^(4) = 38.70 > 4x worse than start!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Exact 4-Step Arithmetic Ledger Computed Term-by-Term",
      "body": "**Case A (`eta = 0.1, d_{t+1} = +0.8 d_t`)**: `w = 4.000 -> 3.400 -> 2.920 -> 2.536 -> 2.2288`; Loss `J = 9.000 -> 5.760 -> 3.686 -> 2.359 -> 1.510`. **Case B (`eta = 0.9, d_{t+1} = -0.8 d_t`)**: `w = 4.000 -> -1.400 -> +2.920 -> -0.536 -> +2.2288`; Loss matches **`J = 9.000 -> 5.760 -> 3.686 -> 2.359 -> 1.510`**! **Case C (`eta = 1.1, d_{t+1} = -1.2 d_t`)**: `w = 4.000 -> -2.600 -> +5.320 -> -4.184 -> +7.2208`; Loss **`9.000 -> 12.960 -> 18.662 -> 26.874 -> 38.698` (`exploding!`)**!",
      "bulletPoints": [
        "At `eta = 1.0` (`exact 2/L`), `w` bounces eternally **`4.0 -> -2.0 -> +4.0 -> -2.0 -> +4.0`** (`J = 9.00 forever!`).",
        "Every single entry in this table verifies identically to `10^-14` in `Topic 14 Lab`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Reading Symmetric Sign-Flips Immediately in Real Experiment Logs",
      "body": "Whenever debugging custom loops and watching predictions flip positive/negative around target across epochs while loss creeps down slowly (`Case B: +2.92 -> -0.536 -> +2.23`), suspect **Excessive LR (`eta` between `1/L` and `2/L`)**—halving `eta` once (`0.9 -> 0.45`, just left of `0.50`!) instantly eliminates oscillation and solves it in ~2 steps!",
      "bulletPoints": [
        "Halving `0.9 -> 0.45` converts `gamma = -0.8` straight into `gamma = +0.1` (`20x` fewer iterations!).",
        "Never increase epochs blindly when seeing Case C upward jumps (`more epochs only guarantee faster Overflow!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Mirrored Siblings `eta = 0.1` vs `0.9` Walking Tightrope (`Smooth vs Seesaw`)",
      "text": "Both end Step 4 at the exact same spot `w = 2.2288` (`J = 1.510`)! Yet `0.1` walks calmly downhill from the right side while `0.9` vaults violently over the center valley on EVERY single step (`4.0 -> -1.4 -> +2.92 -> -0.54`)."
    },
    {
      "title": "Crossing `eta = 1.0` Cliff Turns Damping Into Trampoline Acceleration",
      "text": "At `eta = 1.1`, bouncing back `1.2x` higher across the valley every jump launches `J` upward (`9 -> 13 -> 19 -> 27 -> 39`)—exact mathematical explosion!"
    }
  ],
  "comparisonTable": {
    "title": "Complete 4-Step Side-by-Side Table: `J(w) = (w - 1)^2` from `w^(0) = 4.0`",
    "headers": [
      "Step `t`",
      "`eta = 0.1` (`w_t`, `J_t`)",
      "`eta = 0.9` (`w_t`, `J_t`)",
      "`eta = 1.1` (`w_t`, `J_t`)"
    ],
    "rows": [
      [
        "**`t = 0`**",
        "`4.0000` (`J = 9.0000`)",
        "`4.0000` (`J = 9.0000`)",
        "`4.0000` (`J = 9.0000`)"
      ],
      [
        "**`t = 1`**",
        "`3.4000` (`J = 5.7600`)",
        "**`-1.4000`** (`J = 5.7600`)",
        "**`-2.6000`** (`J = 12.9600` UP!)"
      ],
      [
        "**`t = 2`**",
        "`2.9200` (`J = 3.6864`)",
        "**`+2.9200`** (`J = 3.6864`)",
        "**`+5.3200`** (`J = 18.6624` UP!)"
      ],
      [
        "**`t = 3`**",
        "`2.5360` (`J = 2.3593`)",
        "**`-0.5360`** (`J = 2.3593`)",
        "**`-4.1840`** (`J = 26.8739` UP!)"
      ],
      [
        "**`t = 4`**",
        "`2.2288` (`J = 1.5099`)",
        "**`+2.2288`** (`J = 1.5099`)",
        "**`+7.2208`** (`J = 38.6984` BLOW!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Error Contraction Factor (1 - 2*eta)",
      "definition": "Exact scalar multiplying distance (w_t - w*) each gradient step on J = (w - w*)^2.",
      "relevance": "Reveals smoothness, overshoot sign flip, and divergence at a glance."
    },
    {
      "term": "Symmetrical Pair (eta vs 2/L - eta)",
      "definition": "Two distinct learning rates sharing identical step-magnitude convergence |1 - eta*L| yet opposite signs (smooth vs oscillating).",
      "relevance": "Explains why eta = 0.9 oscillates wildly even though its loss equals smooth eta = 0.1 on 1D quadratics."
    },
    {
      "term": "Critical Cutoff (eta = 2/L)",
      "definition": "Exact boundary eta = 1.0 for J = (w - 1)^2 where |1 - 2*eta| = 1 traps iterates in infinite oscillation.",
      "relevance": "Separates convergent and divergent parameter regimes cleanly."
    },
    {
      "term": "Quadratic 1-Step Optimum (1/L)",
      "definition": "Exact eta = 0.5 making multiplier (1 - 2*eta) = 0, hitting exact minimum w* = 1.0 in 1 step.",
      "relevance": "Equivalent to exact 1D Newton step since Hessian H = 2 -> H^-1 = 1/2."
    }
  ],
  "studioMode": "lr_sweep",
  "formulas": [
    {
      "name": "Exact Trajectory Map Across `eta` for `J(w) = (w - 1)^2`",
      "equation": "w^(t) = 1 + (1 - 2 * eta)^t * (w^(0) - 1)     |     J^(t) = (1 - 2 * eta)^(2t) * J^(0)",
      "note": "Notice **`eta = 0.1` gives `(1 - 0.2) = +0.8`**, **`eta = 0.9` gives `-0.8`** (`same 0.8^2 = 0.64 loss decay!`), **`eta = 1.1` gives `-1.2`** (`1.44^t` blowup!)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Verification (`0.1 vs 0.45 vs 0.50 vs 0.9 vs 1.0 vs 1.1`) in Python",
      "title": "Halving `eta = 0.9 -> 0.45` Collapses Step-4 Error `1.5099 -> 0.00000009` Instantly!",
      "detail": "While naive `eta = 0.9` oscillates to `J^(4) = 1.5099` and `eta = 0.1` drifts slowly to `1.5099`, cutting `0.9` in half (`eta = 0.45`) hits **`gamma = +0.1`**, reducing `J` cleanly from `9.0 -> 0.09 -> 0.0009 -> 9e-6 -> 9e-8` in 4 steps!",
      "outcome": "Visually demonstrates why halving an oscillating LR rescues convergence dramatically."
    }
  ],
  "pitfalls": [
    "Thinking **`J^(t)` on `eta = 0.9` looks larger than `eta = 0.1` (`no! Notice on pure 1D quadratic J^(4) = 1.5099 identically, though w oscillates +2.92 -> -0.54!` ).",
    "Forgetting factor **`2`** inside **`d/dw (w - 1)^2 = 2*(w - 1)`** (`wrongly claiming L = 1 and critical eta = 2.0 instead of actual 1.0!`).",
    "Assuming **negative `w^(1)` proves the code broke** (`at eta = 0.9, overshooting past w* = +1 cleanly hits -1.4 before converging back to +1.0!`)."
  ],
  "bestPractices": [
    "Always inspect **BOTH parameter oscillation (`w_t` flipping sign!) AND loss value (`J_t`)** when comparing step sizes.",
    "Whenever oscillations appear (`Case B: 1/L < eta < 2/L`), **halve `eta`** to jump right back near optimal `1/L`!",
    "Include factor `0.5` explicitly when comparing textbook formulas (`L = 1` vs `L = 2`)."
  ],
  "hintPrompt": "At **`eta = 0.9`**, notice `w^(1) = -1.40` jumped cleanly below target `w* = 1.0`. If you suddenly cut `eta` in half (`0.9 -> 0.45`) right at `t = 1` (`not 0`), what happens to `w^(2)` starting from `w^(1) = -1.40`?",
  "diagnosticQuestions": [
    {
      "id": "gd14_q1",
      "scenario": "For J(w) = (w - 1)^2 starting at w^(0) = 4.0, which learning rate produces exact 4-step values [4.0, -1.4, +2.92, -0.536, +2.2288]?",
      "options": [
        {
          "label": "A",
          "text": "eta = 0.1"
        },
        {
          "label": "B",
          "text": "eta = 0.9 (damped overshoot oscillation with multiplier -0.8!)"
        },
        {
          "label": "C",
          "text": "eta = 0.5"
        },
        {
          "label": "D",
          "text": "eta = 1.1"
        }
      ],
      "correct": "B",
      "explanation": "Multiplier (1 - 2*0.9) = -0.8 flips signs across w*=1 every step: d = [+3.0, -2.4, +1.92, -1.536, +1.2288] -> w = 1 + d."
    },
    {
      "id": "gd14_q2",
      "scenario": "On that same objective J(w) = (w - 1)^2, why does eta = 1.1 diverge monotonically upward in loss (9.00 -> 12.96 -> 18.66 -> ...)?",
      "options": [
        {
          "label": "A",
          "text": "Because curvature L = 2 sets stability cliff 2/L = 1.0, so eta = 1.1 makes multiplier |1 - 2*1.1| = 1.2 > 1!"
        },
        {
          "label": "B",
          "text": "Because w* = 1 is a local maximum"
        },
        {
          "label": "C",
          "text": "Because 1.1 is an odd decimal"
        },
        {
          "label": "D",
          "text": "Because initial w^(0) = 4 was too close to 1"
        }
      ],
      "correct": "A",
      "explanation": "Every step multiplies distance from optimum by -1.2, growing loss by 1.2^2 = 1.44x per iteration!"
    }
  ],
  "teacherNote": "Verify **EVERY single entry of Worked Example 2's 4-Iteration Comparison Table (`eta = 0.1, 0.5, 0.9, 1.0, 1.1` on `J=(w-1)^2`)** to `1e-12` in `Topic 14 Lab`!"
};

export default function Topic14() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="worked_example_2_lr_comparison_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
