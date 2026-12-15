import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic8_files/worked_example_1_222_mlp_forward_lab.py?raw";
import noteText from "./topic8_files/topic8_notes.txt?raw";
import questions from "./topic8_files/topic8_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Worked Example 1: MLP forward pass",
  "badgeCategory": "Complete Hand Calculation • 2-2-2 Multi-Class ReLU -> Softmax Trace + CE Loss",
  "heroSummary": "**Full Multi-Layer Numerical Walkthrough**: Trace input **`x = [1.0, -1.0]`** cleanly through a **2 -> 2 (ReLU) -> 2 (Softmax)** MLP (`12` parameters)—computing exact hidden sums **`z^(1) = [+2.00, 0.00]`**, ReLU gate **`a^(1) = [2.00, 0.00]`**, output logits **`z^(2) = [+2.00, 0.00]`**, **Softmax `[0.8808, 0.1192]`**, and exact **Cross-Entropy Loss `0.1269`**!",
  "kpis": [
    {
      "label": "MLP Architecture",
      "value": "2 -> 2 (ReLU) -> 2 (SM)",
      "sub": "Depth = 2 | Total Params = 6 + 6 = 12"
    },
    {
      "label": "Hidden Sum & ReLU",
      "value": "z1=[2, 0] -> a1=[2, 0]",
      "sub": "Unit 1 excites +2.0; Unit 2 lands at boundary 0.0"
    },
    {
      "label": "Output Logits z^(2)",
      "value": "[+2.00, 0.00]",
      "sub": "Active a1_1=2 drives logit difference +2.00!"
    },
    {
      "label": "Softmax & Loss (y=0)",
      "value": "[0.8808, 0.1192] | 0.1269",
      "sub": "Predicts Class 0 cleanly at 88.1% confidence!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Weight Matrices, Bias Vectors & Input for Our `2-2-2` Multi-Class MLP",
      "body": "Input sample **`x = [1.0, -1.0]`** enters a 2-Class MLP classifier (**true class `y = 0`**). **Hidden Layer 1 (`2 -> 2 ReLU`)**: Hidden Unit 1 holds weights **`[1.0, -1.0]`**, bias `0.0`; Hidden Unit 2 holds weights **`[0.5, 1.0]`**, bias `+0.5` (`giving NumPy row-batch matrix W^(1)_row = [[1.0, 0.5], [-1.0, 1.0]], b^(1) = [0.0, 0.5]`!). **Output Layer 2 (`2 -> 2 Softmax`)**: Class 0 weights `[1.0, 2.0]`, bias `0.0`; Class 1 weights `[-0.5, 1.0]`, bias `+1.0` (`W^(2)_row = [[1.0, -0.5], [2.0, 1.0]], b^(2) = [0.0, 1.0]`!).",
      "bulletPoints": [
        "Exact Parameter Count: Layer 1 `(2*2 + 2) = 6` + Layer 2 `(2*2 + 2) = 6` = **`12` parameters**.",
        "Notice **`b^(2) = [0.0, +1.0]`** actually starts with Class 1 biased `+1.0` higher than Class 0—until active Hidden Unit 1 (`2.0`) overrides it cleanly!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Watching Active Hidden Units (`+2.0`) Override Output Prior Bias (`+1.0` on Class 1!)",
      "body": "Look at what would happen if Hidden Unit 1 were dead/silent (`a^(1) = [0.0, 0.0]`): Output logits would default straight to `b^(2) = [0.0, +1.0]`, predicting **Class 1 (`73.1%`)**! Instead, because input `[1.0, -1.0]` activates Hidden Unit 1 cleanly to `+2.00`, Class 0 weight `+1.0` adds `+2.0` while Class 1 weight `-0.5` subtracts `-1.0` (`cancelling +1.0 bias straight to 0.0!` )—flipping prediction decisively to **Class 0 (`88.08%`)**!",
      "bulletPoints": [
        "Exact arithmetic identity: `Softmax([2.0, 0.0]) == [e^2 / (e^2 + 1), 1 / (e^2 + 1)] == [7.389056 / 8.389056, 1 / 8.389056] = [0.8808, 0.1192]`!",
        "Because truth is `y = 0`, Cross-Entropy loss `-ln(0.880797) == 0.126928` (`very small!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Complete 4-Step Arithmetic Walkthrough (`ReLU -> Logits -> Softmax -> Cross-Entropy -> Grad`)",
      "body": "**Step 1 (Hidden Sums `z^(1)`)**: `z_1^(1) = 1.0*(1.0) + (-1.0)*(-1.0) + 0.0 = 1.0 + 1.0 = +2.00`; `z_2^(1) = 0.5*(1.0) + 1.0*(-1.0) + 0.5 = 0.5 - 1.0 + 0.5 = 0.00`. **Step 2 (Hidden ReLU `a^(1)`)**: `a^(1) = [max(0, 2.00), max(0, 0.00)] = [2.00, 0.00]`. **Step 3 (Output Logits `z^(2)`)**: `z_0^(2) = 1.0*(2.00) + 2.0*(0.00) + 0.0 = +2.00`; `z_1^(2) = -0.5*(2.00) + 1.0*(0.00) + 1.0 = -1.0 + 1.0 = 0.00`. **Step 4 (Softmax & CE)**: `p_hat = [0.8808, 0.1192]` -> **`argmax = Class 0`!** Loss `(y=0)`: `-ln(0.8808) = 0.1269`; Output Error Gradient **`dL/dz^(2) = p_hat - [1, 0] = [-0.1192, +0.1192]`**!",
      "bulletPoints": [
        "Notice ALL `4` stage buttons inside our interactive **`Forward` Studio** above step through these EXACT calculations live!",
        "Notice **`e^2 ~ 7.389`** -> `7.389 / 8.389 = 0.8808` (`exact match`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Spotting Opposite-Sign Hidden Multiplication Mistakes Immediately During Tracing",
      "body": "Watch out for the `#1` numerical trace error in `Step 1`: multiplying `(-1.0) * (-1.0)` MUST equal **`+1.0` (`NOT -1.0`!)**, making `z_1^(1) = +2.0` (`instead of 0.0`)! Always evaluate signed products explicitly inside parentheses before summing terms across columns.",
      "bulletPoints": [
        "Verify `sum(p_hat) == 1.0000` (`0.8808 + 0.1192 = 1.0000`) as automatic sanity check.",
        "Verify output gradients **`dL/dz^(2) = [-0.1192, +0.1192]`** ALWAYS sum cleanly to **`0.0000`** (`characteristic of Softmax-CE conservation!` )."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two-Stage Courtroom Trial (`Evidence ReLU [2.0, 0.0]` Overcomes Default Prior Bias `b=[0, +1]`)",
      "text": "Class 1 starts ahead `+1.0` (`bias`) before hearing evidence. Hidden Witness 1 presents `[+2.0]` positive signal (`doubling signs (-1)*(-1)=+1!`), shifting Class 0 up `+2.0` and Class 1 down `-1.0` so jury votes **`88.1% Class 0`**!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Complete Numerical Trace Ledger (`x = [1.0, -1.0], True y = 0`)",
    "headers": [
      "Stage",
      "Exact Formula",
      "Numeric Values",
      "Sanity Audit"
    ],
    "rows": [
      [
        "**Input `x`**",
        "Input vector",
        "`[1.00, -1.00]`",
        "Width `2`, `0` params"
      ],
      [
        "**Hidden Logits `z^(1)`**",
        "`[1(1)+(-1)(-1)+0, 0.5(1)+1(-1)+0.5]`",
        "**`[+2.00, 0.00]`**",
        "Double negative gives `+1.0`!"
      ],
      [
        "**Hidden ReLU `a^(1)`**",
        "`max(0, z^(1))`",
        "**`[2.00, 0.00]`**",
        "Unit 1 active; Unit 2 zero boundary"
      ],
      [
        "**Output Logits `z^(2)`**",
        "`[1(2)+2(0)+0, -0.5(2)+1(0)+1]`",
        "**`[+2.00, 0.00]`**",
        "Overrides `+1.0` prior bias cleanly"
      ],
      [
        "**Softmax `p_hat`**",
        "`exp(z^(2)) / sum exp(z^(2))`",
        "**`[0.8808, 0.1192]`**",
        "Sum = `1.0000` -> Class `0`!"
      ],
      [
        "**Loss & Output Grad**",
        "`-ln(p_0)` & `p_hat - [1, 0]`",
        "`CE = 0.1269` | `[-0.1192, +0.1192]`",
        "Output grads sum strictly to `0.0`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multi-Class Forward Pass",
      "definition": "Computing hidden weighted sums, hidden ReLU gates, K output logits, and Softmax probabilities end-to-end.",
      "relevance": "Maps feature inputs cleanly onto calibrated probability simplex."
    },
    {
      "term": "Softmax Probability Conservation",
      "definition": "Output probabilities sum identically to 1.0, forcing Softmax-CE output gradients (p - y_onehot) to sum identically to 0.0.",
      "relevance": "Zero-sum property provides clean algebraic gradient self-check."
    },
    {
      "term": "Euler Squared Anchor (e^2 ~ 7.389)",
      "definition": "Ratio e^2 / (e^2 + 1) = 0.8808 (~88.1%) for exact logit gap +2.0 between 2 classes.",
      "relevance": "Canonical benchmark pairing with e^1 (0.7311) for rapid hand checks."
    },
    {
      "term": "Boundary Pre-Activation (z=0.0)",
      "definition": "Exact hinge corner where ReLU outputs 0.0 and framework subgradient picks 0.0.",
      "relevance": "Appears explicitly at Unit 2 of Worked Example 1."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "Exact Matrix Trace Verification of Worked Example 1",
      "equation": "x @ W1 + b1 = [2, 0]  ->  ReLU = [2, 0]  ->  a1 @ W2 + b2 = [2, 0]  ->  Softmax = [0.8808, 0.1192]  |  CE = 0.1269",
      "note": "Remember **`Softmax([2, 0]) == [sigma(2.0), 1 - sigma(2.0)]`**! Two-class Softmax reduces identically to Sigmoid of the logit difference `(z_0 - z_1) = 2.0`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Machine-Precision Audit of Worked Example 1 + Batch Comparison (`[1, -1]` vs `[-1, 1]`)",
      "title": "Verifying `[2.0, 0.0] -> [0.8808, 0.1192] -> CE=0.1269` AND Opposite-Corner Flip `[-1, 1] -> Class 1`!",
      "detail": "Executing `Topic 8 Lab` asserts every intermediate step on `x = [1.0, -1.0]` (`z1=[2,0], a1=[2,0], z2=[2,0], p=[0.8808, 0.1192], CE=0.1269`, zero-sum output grad `diff < 1e-12`), PLUS passes opposite corner **`x_neg = [-1.0, +1.0]`** (`Unit 1=-2 -> 0, Unit 2=+1.0 -> z^(2)=[2.0, 2.0] -> exact 50/50 tie [0.50, 0.50]`!).",
      "outcome": "Links manual matrix calculations with dynamic MLP decision flips."
    }
  ],
  "pitfalls": [
    "Multiplying **`(-1.0) * (-1.0) = -1.0`** inside Unit 1 (`gives wrong z1_1 = 0.0` instead of `+2.0`!).",
    "Forgetting to add Output bias **`+ 1.0`** onto Class 1 logit `z_1^(2)` (`makes z^(2) = [2.0, -1.0]` instead of `[2.0, 0.0]`!).",
    "Thinking `Softmax([2, 0])` gives `[1.0, 0.0]` (`no, exp(0) == 1.0, NEVER 0.0!!`)."
  ],
  "bestPractices": [
    "Always write **`exp(0) = 1.0` explicitly** (`never mistake e^0 for 0!` ) when tracing Softmax by hand.",
    "Double check `sum(p_hat) == 1.0` and `sum(p_hat - y_onehot) == 0.0` as instant arithmetic guards.",
    "Recall exact identity: **`2-Class Softmax([a, b]) == [sigma(a - b), 1 - sigma(a - b)]`**!"
  ],
  "hintPrompt": "Using the EXACT same `2-2-2` MLP weights (`W1_row=[[1, 0.5], [-1, 1]], b1=[0, 0.5], W2_row=[[1, -0.5], [2, 1]], b2=[0, 1]`), run **opposite corner `x_neg = [-1.0, +1.0]`** cleanly by hand! Check why both output logits tie identically at `[+2.00, +2.00] -> [0.50, 0.50]`!",
  "diagnosticQuestions": [
    {
      "id": "mlp8_q1",
      "scenario": "In Worked Example 1 (`x = [1, -1]`, Hidden weights `[1, -1]` bias `0` and `[0.5, 1]` bias `+0.5`), what are `z^(1)` and `a^(1) = ReLU(z^(1))`?",
      "options": [
        {
          "label": "A",
          "text": "z^(1) = [0.0, 0.0], a^(1) = [0.0, 0.0]"
        },
        {
          "label": "B",
          "text": "z^(1) = [+2.00, 0.00], a^(1) = [+2.00, 0.00]!"
        },
        {
          "label": "C",
          "text": "z^(1) = [+2.00, -1.00], a^(1) = [+2.00, 0.00]"
        },
        {
          "label": "D",
          "text": "z^(1) = [-2.00, +1.00], a^(1) = [0.00, +1.00]"
        }
      ],
      "correct": "B",
      "explanation": "Unit 1: 1(1) + (-1)(-1) + 0 = +2.00; Unit 2: 0.5(1) + 1(-1) + 0.5 = 0.00."
    },
    {
      "id": "mlp8_q2",
      "scenario": "Given Output Logits z^(2) = [+2.00, 0.00] in Worked Example 1, what equals exact Softmax probability vector AND Cross-Entropy Loss (`y = 0`)?",
      "options": [
        {
          "label": "A",
          "text": "[1.000, 0.000], Loss = 0.00"
        },
        {
          "label": "B",
          "text": "[0.8808, 0.1192], Loss = -ln(0.8808) = 0.1269!"
        },
        {
          "label": "C",
          "text": "[0.7311, 0.2689], Loss = 0.3133"
        },
        {
          "label": "D",
          "text": "[0.5000, 0.5000], Loss = 0.6931"
        }
      ],
      "correct": "B",
      "explanation": "e^2 / (e^2 + e^0) = 7.3891 / 8.3891 = 0.8808; -ln(0.8808) = 0.1269."
    }
  ],
  "teacherNote": "Execute EVERY checkpoint of **Worked Example 1 (`2-2-2` trace on `x=[1,-1]`, Softmax `[0.8808, 0.1192]`, CE `0.1269`, conservation `sum grad=0`, AND opposite-corner `[ -1, +1 ]` 50/50 tie check)** cleanly in `Topic 8 Lab`!"
};

export default function Topic8() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="worked_example_1_222_mlp_forward_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
