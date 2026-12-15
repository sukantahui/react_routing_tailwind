import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic9_files/worked_example1_activation_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "Worked Example 1: Calculating activation output",
  "badgeCategory": "Step-by-Step Numerical Trace • Z -> Step, Sigmoid, Tanh, ReLU & Softmax",
  "heroSummary": "Execute a complete **pen-and-paper numerical pass through every activation function**: starting cleanly from **`x = [1.5, -2.0]`**, weights **`w = [0.8, -0.6]`**, and bias **`b = -0.4`**, compute **`z`**, **`Step`**, **`Sigmoid` (`+ slope`)**, **`Tanh` (`+ slope`)**, **`ReLU` (`+ Leaky 0.1`)**, AND a full **`3`-class shifted Softmax logit vector `[2.0, 1.0, 0.1]`**!",
  "kpis": [
    {
      "label": "Part A Logit z",
      "value": "z = +2.000",
      "sub": "0.8(1.5) + (-0.6)(-2.0) - 0.4"
    },
    {
      "label": "Sigmoid / Tanh",
      "value": "0.8808 / +0.9640",
      "sub": "Slopes 0.1050 vs 0.0707"
    },
    {
      "label": "ReLU / Neg Case",
      "value": "+2.000 / 0.0 (z=-2)",
      "sub": "Leaky(0.1) at -2.0 gives -0.20"
    },
    {
      "label": "Part B Softmax",
      "value": "[65.9%, 24.2%, 9.9%]",
      "sub": "Matches shifted [102, 101, 100.1]"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PART A1",
      "heading": "Step 1: Evaluating Raw Pre-Activation Logit `z = w^T x + b` Cleanly",
      "body": "Given input vector **`x = [1.5, -2.0]^T`**, neuron weights **`w = [0.8, -0.6]^T`**, and scalar bias **`b = -0.4`**: multiply elementwise **`0.8 * 1.5 = +1.20`**, plus **`(-0.6) * (-2.0) = +1.20`** (`watch double negative!` ), then add bias **`-0.40`**: total pre-activation equals **`z = 1.20 + 1.20 - 0.40 = +2.000`**! Also let's trace an opposing negative neuron **`z_neg = -2.000`** alongside it!",
      "bulletPoints": [
        "Dot product double check: `(0.8)(1.5) + (-0.6)(-2.0) = 1.2 + 1.2 = 2.4`; `2.4 - 0.4 = +2.000`.",
        "Notice **`z_pos = +2.0`** and **`z_neg = -2.0`** cleanly reveal symmetry properties across every function!",
        "Keep **`e^-2 ≈ 0.135335`** and **`e^2 ≈ 7.389056`** handy mentally for rapid exam math."
      ]
    },
    {
      "tag": "PART A2",
      "heading": "Step 2: Computing Scalar Outputs & Exact Slopes at `z = +2.0` vs `z = -2.0`",
      "body": "Plug **`z = +2.0`** (`and z = -2.0`) through all scalar gates cleanly: **(1) `Step`**: `H(+2.0) = 1` vs `H(-2.0) = 0` (`slope = 0` both!). **(2) `Sigmoid`**: `1 / (1 + e^-2) = 1 / 1.135335 = 0.8808` (`slope = 0.8808 * 0.1192 = 0.1050`); at `-2.0` by symmetry `sigma(-2) = 1 - 0.8808 = 0.1192` (`identical slope 0.1050!` ). **(3) `Tanh`**: `(e^2 - e^-2)/(e^2 + e^-2) = 7.2537 / 7.5244 = +0.9640` (`slope = 1 - 0.9640^2 = 0.0707`); at `-2.0` odd symmetry gives `-0.9640`! **(4) `ReLU`**: `max(0, +2.0) = +2.0` (`slope = 1.0`) vs `max(0, -2.0) = 0.0` (`slope = 0.0`, while **`Leaky ReLU (0.1)`** returns `-0.20` with live slope `0.10`!).",
      "bulletPoints": [
        "Verify **Tanh-Sigmoid bridge cleanly**: `2 * sigma(2 * 1.0) - 1 = 2 * 0.8808 - 1 = +0.7616 == tanh(+1.0)` exact!",
        "Verify **Slope check**: notice **`ReLU'(+2) = 1.000`** stays **nearly `10x` stronger than Sigmoid (`0.1050`) and `14x` stronger than Tanh (`0.0707`)** already at just `z = +2.0`!"
      ]
    },
    {
      "tag": "PART B1",
      "heading": "Step 3: Full 3-Class Shifted Softmax Output & Cross-Entropy Gradient Check",
      "body": "Now pass a final 3-class logit vector **`z = [2.0, 1.0, 0.1]`** (`e.g. [Cat, Dog, Fox]`): subtract **`max(z) = 2.0`** first (`even though numbers are mild, build the safe habit!` ) -> **`z_shift = [0.0, -1.0, -1.9]`**. Compute exponentials cleanly: `e^0 = 1.0000`, `e^-1 = 0.3679`, `e^-1.9 = 0.1496`. Sum denominator = **`1.0000 + 0.3679 + 0.1496 = 1.5175`**. Divide each by `1.5175`: **`P = [0.6590, 0.2424, 0.0986]`** (`sum = 1.0000` exact!).",
      "bulletPoints": [
        "What if true label is **Dog (`y = [0, 1, 0]`)**? Cross-Entropy loss = `-ln(0.2424) = 1.4171`.",
        "What is **Exact Backprop Loss Gradient `dL/dz = P - y`**? **`[+0.6590, -0.7576, +0.0986]`** (`pushes Dog UP strongly, pulls Cat & Fox DOWN`!).",
        "Notice **`sum(P - y) = +0.6590 - 0.7576 + 0.0986 = 0.0000`** cleanly!"
      ]
    },
    {
      "tag": "PART B2",
      "heading": "Step 4: Verification Against `z + 100` (`Shift Invariance`) & Temperature `T = 2.0`",
      "body": "Test `z_big = [102.0, 101.0, 100.1]`: subtracting **`max = 102.0`** recovers the EXACT same **`[0.0, -1.0, -1.9]`** -> identical `[0.6590, 0.2424, 0.0986]`! Now divide raw `[2.0, 1.0, 0.1]` by **`Temperature T = 2.0`** (`logits [1.0, 0.5, 0.05]`, max-shifted `[0.0, -0.5, -0.95]`): `e^0 = 1.0000`, `e^-0.5 = 0.6065`, `e^-0.95 = 0.3867`, sum = `1.9932` -> **`P_{T=2} = [0.5017, 0.3043, 0.1940]`** (`softened yet Cat still #1`!).",
      "bulletPoints": [
        "Top logit confidence eased smoothly from `65.9% -> 50.2%` cleanly without losing predicted ranking!",
        "Always verify **Softmax output sum = `1.000`** to spot arithmetic division slips on exams immediately."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "One Pre-Activation Score `z = +2.0`, Five Totally Different Lenses",
      "text": "Think of **`z = +2.0`** as raw exam evidence: **Step** slams down a binary stamp (`PASS`). **Sigmoid** prints a crisp probability (`88.1%`). **Tanh** dials a symmetric meter (`+96.4% full positive deflection`). **ReLU** simply forwards exact strength **`+2.0`** undimmed without losing its gradient `1.0`!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Complete Numerical Reference Sheet (`z = +2.0` vs `z = -2.0`)",
    "headers": [
      "Activation Function",
      "Output at `z = +2.0`",
      "Slope `f'(+2.0)`",
      "Output at `z = -2.0`",
      "Slope `f'(-2.0)`"
    ],
    "rows": [
      [
        "**Step (`z >= 0`)**",
        "`1.0000`",
        "`0.0000`",
        "`0.0000`",
        "`0.0000`"
      ],
      [
        "**Sigmoid `sigma(z)`**",
        "**`0.8808`**",
        "**`0.1050`**",
        "**`0.1192`**",
        "**`0.1050`** (equal!)"
      ],
      [
        "**Tanh `tanh(z)`**",
        "**`+0.9640`**",
        "**`0.0707`**",
        "**`-0.9640`**",
        "**`0.0707`** (equal!)"
      ],
      [
        "**ReLU `max(0, z)`**",
        "**`+2.0000`**",
        "**`1.0000`** (`10x` stronger!)",
        "`0.0000`",
        "`0.0000` (dead)"
      ],
      [
        "**Leaky ReLU (`0.1`)**",
        "`+2.0000`",
        "`1.0000`",
        "**`-0.2000`**",
        "**`0.1000`** (alive!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pre-Activation Linear Score (z)",
      "definition": "Dot product w^T x + b before entering any non-linear squashing or hinge gate.",
      "relevance": "Shared input evaluated across all scalar activations."
    },
    {
      "term": "Even Derivative Symmetry",
      "definition": "Property f'(-z) == f'(+z) held cleanly by Sigmoid and Tanh around z = 0.",
      "relevance": "Doubles verification speed cleanly at symmetric +-2.0 inputs."
    },
    {
      "term": "Gradient Conservation Sum (sum (p - y) = 0)",
      "definition": "Zero-sum property across K Softmax Cross-Entropy logit gradients ensuring upward/downward updates balance.",
      "relevance": "Instant algebra check during backprop hand calculation."
    },
    {
      "term": "Softmax Denominator (Z = sum exp)",
      "definition": "Partition sum scaling exponentiated logits cleanly to unit sum 1.0.",
      "relevance": "Equals 1.5175 on Worked Example [2.0, 1.0, 0.1]."
    }
  ],
  "studioMode": "softmax",
  "formulas": [
    {
      "name": "Hand-Calculated Dot Product & Scalar Trace (`z = +2.0`)",
      "equation": "z = (0.8)(1.5) + (-0.6)(-2.0) - 0.4 = 1.2 + 1.2 - 0.4 = +2.0\nsigma(2) = 1/(1+0.1353) = 0.8808   |   tanh(2) = 0.9640   |   ReLU(2) = 2.0",
      "note": "Notice **Sigmoid's derivative at `+2` (`0.1050`) exceeds Tanh's (`0.0707`)** slightly because `tanh(2)` expands as `2*2 = 4` inside `sigma(2z)`!"
    },
    {
      "name": "Hand-Calculated 3-Class Softmax & Gradient Trace (`z = [2.0, 1.0, 0.1]`)",
      "equation": "Shift by max(2.0): [0, -1, -1.9] -> exp = [1.0000, 0.3679, 0.1496] (Sum = 1.5175)\nP = [0.6590, 0.2424, 0.0986]   |   If True = Dog [0,1,0]: grad = P - y = [+0.6590, -0.7576, +0.0986]",
      "note": "Verify quickly: `0.6590 + 0.2424 + 0.0986 = 1.0000` and `+0.6590 - 0.7576 + 0.0986 = 0.0000`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Checking Symmetries Without A Calculator (`sigma(-2) & tanh(-2)`)",
      "title": "Recovering Both Negative Point Outputs & Slopes in 2 Seconds",
      "detail": "Suppose you already calculated **`sigma(+2.0) = 0.8808`** and **`tanh(+2.0) = +0.9640`**. Never recompute exponentials for `z = -2.0`! Simply apply **`sigma(-z) = 1 - sigma(z) = 0.1192`** and **`tanh(-z) = -tanh(z) = -0.9640`**, and remember BOTH hold identical symmetrical derivatives (`0.1050` and `0.0707`)!",
      "outcome": "Cuts exam computation time cleanly in half while avoiding exponent mistakes."
    }
  ],
  "pitfalls": [
    "Forgetting the **double negative `(-0.6) * (-2.0) = +1.20`** when computing `z = w^T x + b` (`turning +2.0 falsely into -0.4!`).",
    "Forgetting **`exp(0) = 1.0`** (`writing 0` for the shifted max class cleanly destroys Softmax sums!).",
    "Forgetting **`p_k * (1 - p_k)`** vs **`1 - t^2`** when swapping between Sigmoid and Tanh derivatives!"
  ],
  "bestPractices": [
    "Always compute **`max(z)`-shifted Softmax**, verify `sum(P) = 1.0000`, and verify `sum(P - y) = 0.0000` on Cross-Entropy gradients.",
    "Double-check symmetric points `(-z)` directly via `1 - sigma(z)` and `-tanh(z)`.",
    "Cross-check ALL Worked Example 1 digits programmatically using `worked_example1_activation_lab.py`!"
  ],
  "hintPrompt": "At **`z = +2.0`**, why is **`ReLU'(+2.0) = 1.000`** almost `10x` larger than **`Sigmoid'(+2.0) = 0.1050`**, while at **`z = -2.0`** **`Leaky ReLU(alpha=0.1)`** still beats plain `ReLU` for gradient flow?",
  "diagnosticQuestions": [
    {
      "id": "ac9_q1",
      "scenario": "Given x = [1.5, -2.0], w = [0.8, -0.6], b = -0.4 (so z = +2.0), what is exact Sigmoid output and derivative sigma'(2.0)?",
      "options": [
        {
          "label": "A",
          "text": "sigma(2.0) = 0.8808 and sigma'(2.0) = 0.8808 * 0.1192 = 0.1050"
        },
        {
          "label": "B",
          "text": "sigma(2.0) = 0.5000 and sigma'(2.0) = 0.2500"
        },
        {
          "label": "C",
          "text": "sigma(2.0) = 0.9640 and sigma'(2.0) = 0.0707"
        },
        {
          "label": "D",
          "text": "sigma(2.0) = 2.0000 and sigma'(2.0) = 1.0000"
        }
      ],
      "correct": "A",
      "explanation": "1 / (1 + e^-2) = 0.8808, and s*(1-s) = 0.8808 * 0.1192 = 0.1050."
    },
    {
      "id": "ac9_q2",
      "scenario": "For 3-class logits z = [2.0, 1.0, 0.1] and true one-hot label y = [0, 1, 0] (Dog), what is Softmax P and Cross-Entropy logit gradient (P - y)?",
      "options": [
        {
          "label": "A",
          "text": "P = [0.6590, 0.2424, 0.0986] and dL/dz = [+0.6590, -0.7576, +0.0986]"
        },
        {
          "label": "B",
          "text": "P = [0.5000, 0.3000, 0.2000] and dL/dz = [+0.5, +0.3, +0.2]"
        },
        {
          "label": "C",
          "text": "P = [1.0, 0.0, 0.0] and dL/dz = [0, 0, 0]"
        },
        {
          "label": "D",
          "text": "P = [0.6590, 0.2424, 0.0986] and dL/dz = [0, +1.417, 0]"
        }
      ],
      "correct": "A",
      "explanation": "Dividing [1.0, 0.3679, 0.1496] by sum 1.5175 yields [0.6590, 0.2424, 0.0986]; subtracting [0, 1, 0] returns exact gradient."
    }
  ],
  "teacherNote": "Execute `Topic 9 Lab` (`worked_example1_activation_lab.py`) directly to assert EVERY hand calculation from Worked Example 1 (`z=+2.0`, `Sigmoid 0.8808/0.1050`, `Tanh 0.9640/0.0707`, `ReLU/Leaky`, `Softmax [0.6590, 0.2424, 0.0986]`, `T=2.0`, and `CE gradient [0.6590, -0.7576, 0.0986]`)!"
};

export default function Topic9() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="worked_example1_activation_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
