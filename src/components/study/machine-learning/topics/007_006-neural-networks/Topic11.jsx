import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic11_files/worked_example_1_single_neuron_lab.py?raw";
import noteText from "./topic11_files/topic11_notes.txt?raw";
import questions from "./topic11_files/topic11_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 1: Forward pass through a neuron",
  "badgeCategory": "Hand-Trace Numerical Walkthrough • x=[2, 3], w=[0.5, -0.4], b=0.7 Across ReLU, Sigmoid & Tanh",
  "heroSummary": "**Step-by-Step Single-Neuron Hand Calculation**: Pass input vector **`x = [2.0, 3.0]`** cleanly through weights **`w = [0.5, -0.4]`** and bias **`b = +0.7`**—computing weighted products **`1.00 - 1.20`**, shifted pre-activation **`z = +0.5000`**, and evaluating **4 exact activations (`Linear = 0.5000`, `ReLU = 0.5000`, `Sigmoid = 0.6225`, `Tanh = 0.4621`)** verified to `10^-14`!",
  "kpis": [
    {
      "label": "Inputs & Weights",
      "value": "x=[2, 3], w=[0.5, -0.4]",
      "sub": "Plus threshold offset b = +0.7"
    },
    {
      "label": "Dot Product w^T x",
      "value": "1.00 - 1.20 = -0.20",
      "sub": "Negative inhibitory w_2 beats w_1 before bias!"
    },
    {
      "label": "Pre-Activation z",
      "value": "-0.20 + 0.70 = +0.50",
      "sub": "Bias +0.7 lifts net excitation above zero!"
    },
    {
      "label": "Final Outputs a",
      "value": "ReLU=0.50 | Sig=0.6225",
      "sub": "Plus Tanh(0.5)=0.4621; without bias z=-0.20!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Setup & Complete Arithmetic Breakdown of One Artificial Neuron Forward Pass",
      "body": "Given numerical vector **`x = [x_1, x_2] = [2.0, 3.0]`**, learned synaptic weights **`w = [w_1, w_2] = [0.5, -0.4]`**, and scalar bias **`b = +0.7`**, trace the complete forward pass step-by-step from weighted terms up through **Linear, ReLU, Sigmoid, and Tanh** activations! Watch closely how excitatory `w_1 = +0.5` and inhibitory `w_2 = -0.4` compete before bias `+0.7` flips the neuron's final decision!",
      "bulletPoints": [
        "Term 1 (`Excitatory`): `w_1 * x_1 = 0.5 * 2.0 = +1.00`.",
        "Term 2 (`Inhibitory`): `w_2 * x_2 = (-0.4) * 3.0 = -1.20`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Notice Why Removing Bias `b = 0.7` Flips ReLU Output From Active `+0.50` to Dead `0.00`!",
      "body": "Look carefully at intermediate weighted dot product **`w^T x = +1.00 - 1.20 = -0.20`**! Without bias (`b = 0.0`), negative `z = -0.20` drops cleanly below ReLU's threshold (**`ReLU(-0.20) = 0.00` — neuron stays silent!**) and puts Sigmoid below `0.50` (`0.4502`). Adding positive threshold bias **`+ 0.70`** rescues excitation to **`z = +0.50`**—proving numerically how a single bias parameter toggles gating decisions!",
      "bulletPoints": [
        "Notice **`Sigmoid(0.50) = 1 / (1 + e^-0.5) = 1 / (1 + 0.60653) = 0.622459...`** (`>= 0.50 -> Class 1!`).",
        "Notice **`Tanh(0.50) = (e^0.5 - e^-0.5)/(e^0.5 + e^-0.5) = 0.462117...`**."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Clean 4-Step Audit Trail Matching Whiteboard & Python Identically",
      "body": "**Step 1 (Weighted Products)**: multiply `0.5 * 2.0 = 1.00` and `-0.4 * 3.0 = -1.20`. **Step 2 (Sum & Bias)**: `z = 1.00 - 1.20 + 0.70 = +0.5000`. **Step 3 (Compare Activations)**: Linear Identity `0.5000`, `ReLU(0.50) = max(0, 0.50) = 0.5000`, `Sigmoid(0.50) = 0.6225`, `Tanh(0.50) = 0.4621`. **Step 4 (Check Gradient Readiness)**: Since `z = +0.50 > 0`, ReLU local derivative equals exact **`1.0`**, Sigmoid slope equals **`0.6225*(1 - 0.6225) = 0.2350`**, and Tanh slope equals **`1 - 0.4621^2 = 0.7864`**!",
      "bulletPoints": [
        "Every single decimal (`0.5000, 0.622459, 0.462117, 0.235004, 0.786448`) verifies identically in `Topic 11 Lab`!",
        "Switching to second input `x_alt = [1.0, 4.0]` gives `0.5 - 1.6 + 0.7 = -0.40` -> ReLU cleanly zeroes `0.00`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Fast Mental Arithmetic Checks for Exam Calculations (`exp(-0.5) ~ 0.607`)",
      "body": "On closed-book exams without calculators, remember these **4 ultra-handy Sigmoid benchmarks**: **`sigma(0) = 0.50`**, **`sigma(+/-1) = 0.731 / 0.269`**, **`sigma(+/-0.5) ~ 0.622 / 0.378`**, **`sigma(+/-2) = 0.881 / 0.119`**! Immediately cross-checking `z = +0.5 -> ~0.62` confirms your decimal sits cleanly in bounds!",
      "bulletPoints": [
        "Notice symmetry identity **`sigma(-z) == 1 - sigma(z)`**: knowing `sigma(0.5) = 0.6225` instantaneously gives `sigma(-0.5) = 0.3775`!",
        "Always verify units & signs before pressing ahead into multi-neuron layers (`Worked Example 2`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tug-of-War Inside One Neuron (`+1.00 Pull Left, -1.20 Pull Right, +0.70 Home-Field Boost`)",
      "text": "Without home bias boost, opposing `w_2*x_2 = -1.20` narrowly wins `-0.20` (`gate stays shut!`). Adding bias `+0.70` tips net total cleanly positive (`+0.50`), opening the ReLU valve smoothly!"
    }
  ],
  "comparisonTable": {
    "title": "Complete Numerical Output Table: Worked Example 1 (`x=[2, 3], w=[0.5, -0.4], b=0.7`)",
    "headers": [
      "Quantity / Activation Choice",
      "Exact Formula",
      "With `b = +0.7` (`z = +0.50`)",
      "If `b = 0.0` (`z = -0.20`)"
    ],
    "rows": [
      [
        "**Pre-Activation `z`**",
        "`w_1 x_1 + w_2 x_2 + b`",
        "**`+0.5000`** (`> 0` fires!)",
        "`-0.2000` (`< 0` inhibited!)"
      ],
      [
        "**Linear Identity**",
        "`f(z) = z`",
        "`+0.5000`",
        "`-0.2000`"
      ],
      [
        "**ReLU `max(0, z)`**",
        "`max(0, z)` (deriv `1` or `0`)",
        "**`+0.5000`** (`deriv = 1.0`)",
        "**`0.0000`** (`clamped! deriv = 0.0`)"
      ],
      [
        "**Sigmoid `sigma(z)`**",
        "`1 / (1 + exp(-z))`",
        "**`0.6225`** (`Class 1`, deriv `0.2350`)",
        "`0.4502` (`Class 0`, deriv `0.2475`)"
      ],
      [
        "**Tanh `tanh(z)`**",
        "`(e^z - e^-z)/(e^z + e^-z)`",
        "**`+0.4621`** (deriv `0.7864`)",
        "`-0.1974` (deriv `0.9610`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Weighted Contribution (w_i * x_i)",
      "definition": "Individual signed input impact prior to bias offset.",
      "relevance": "Reveals excitatory (+w*x) vs inhibitory (-w*x) balance."
    },
    {
      "term": "Bias Flip Threshold",
      "definition": "Minimum bias magnitude needed to flip net pre-activation z across the zero threshold.",
      "relevance": "Here b > +0.20 flips z = -0.20 + b cleanly positive."
    },
    {
      "term": "Sigmoid Symmetry (1 - sigma(z))",
      "definition": "Identity linking positive and negative logit probabilities via reflection around 0.5.",
      "relevance": "Speeds hand estimation and mental verification cleanly."
    },
    {
      "term": "Forward-Backward Deriv Pair",
      "definition": "Computing activation value a alongside local slope f'(z) at the current pre-activation z.",
      "relevance": "Reuses z directly for chain-rule updates."
    }
  ],
  "studioMode": "neuron",
  "formulas": [
    {
      "name": "Exact Arithmetic Audit of Worked Example 1",
      "equation": "z = (0.5)*(2.0) + (-0.4)*(3.0) + 0.7 = 1.0 - 1.2 + 0.7 = +0.50   |   sigma(0.5) = 1 / (1 + e^-0.5) = 0.622459",
      "note": "Try toggling interactive Studio above cleanly to **`Worked Example 1`** to verify exact numbers live!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Machine-Precision Verification (`x=[2, 3]`, `b=+0.7` vs `b=0.0` vs `x_alt=[1, 4]`)",
      "title": "Confirming Every Table Entry (`z=+0.50, ReLU=0.50, Sig=0.6225, Tanh=0.4621`) to `10^-12`!",
      "detail": "Executing `Topic 11 Lab` validates dot product `-0.20`, bias lift `+0.50`, all 4 activation readouts, exact local slopes (`1.0, 0.2350, 0.7864`), AND verifies that flipping input to `[1.0, 4.0]` drops `z = -0.40` and silences ReLU cleanly!",
      "outcome": "100% agreement between hand notes and Python verification."
    }
  ],
  "pitfalls": [
    "Subtracting **bias** instead of adding (`1.0 - 1.2 - 0.7 = -0.9` — wrong sign!).",
    "Evaluating `Sigmoid(0.5)` using **`1 / (1 + e^{+0.5})` (`gives 0.3775 = sigma(-0.5)` instead of `+0.6225`!)** — NEVER drop the minus sign in `e^{-z}`!",
    "Thinking **ReLU(0.5) outputs `1.0` (`binary step error!` )** instead of **`0.50`** (`ReLU preserves positive values unchanged!`)."
  ],
  "bestPractices": [
    "Write each weighted term separately (`+1.00` and `-1.20`) before summing `+ 0.70` so negative signs never slip.",
    "Double check sanity sign: positive `z > 0` MUST yield **`Sigmoid(z) > 0.50`** and **`Tanh(z) > 0`**!",
    "Keep quick reference anchors `sigma(0)=0.5, sigma(0.5)~0.622, sigma(1)~0.731` sharp for fast estimation."
  ],
  "hintPrompt": "Using the exact same neuron weights `w = [0.5, -0.4]` and bias `b = +0.7`, suppose a new sample **`x_new = [4.0, 5.0]`** arrives (`doubling both positive features? Wait: x=[4,5] wasn't doubled from [2,3] cleanly, [4, 6] is! Wait: calculate for x_new = [4.0, 5.0]`!). Compute `z_new` and `ReLU(z_new)` carefully!",
  "diagnosticQuestions": [
    {
      "id": "nn11_q1",
      "scenario": "With x = [2.0, 3.0], w = [0.5, -0.4], b = +0.7, what is exact pre-activation z = w^T x + b?",
      "options": [
        {
          "label": "A",
          "text": "-0.20"
        },
        {
          "label": "B",
          "text": "+0.50 (1.00 - 1.20 + 0.70)"
        },
        {
          "label": "C",
          "text": "+2.90"
        },
        {
          "label": "D",
          "text": "-0.90"
        }
      ],
      "correct": "B",
      "explanation": "w_1*x_1 = +1.00, w_2*x_2 = -1.20 -> dot = -0.20 -> add bias +0.70 = +0.50."
    },
    {
      "id": "nn11_q2",
      "scenario": "At z = +0.50, what are ReLU(0.50) AND Sigmoid(0.50) respectively?",
      "options": [
        {
          "label": "A",
          "text": "ReLU = 1.00, Sigmoid = 0.3775"
        },
        {
          "label": "B",
          "text": "ReLU = 0.50, Sigmoid = 0.6225 (1 / (1 + e^-0.5)!)"
        },
        {
          "label": "C",
          "text": "ReLU = 0.00, Sigmoid = 0.5000"
        },
        {
          "label": "D",
          "text": "ReLU = 0.50, Sigmoid = 0.7311"
        }
      ],
      "correct": "B",
      "explanation": "ReLU leaves positive z=+0.50 unchanged; Sigmoid(0.5) > 0.5 evaluates cleanly to 0.622459."
    }
  ],
  "teacherNote": "Execute ALL calculations from **Worked Example 1 (`x=[2,3]`, `b=+0.7` vs `b=0`, 4 activations + derivatives, plus `x_new=[4,5]` check)** down to `1e-12` in `Topic 11 Lab`!"
};

export default function Topic11() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="worked_example_1_single_neuron_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
