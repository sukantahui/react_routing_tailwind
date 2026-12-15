import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic13_files/worked_example_1_single_update_lab.py?raw";
import noteText from "./topic13_files/topic13_notes.txt?raw";
import questions from "./topic13_files/topic13_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 1: One gradient descent update",
  "badgeCategory": "Hand-Trace Walkthrough • 2-Sample Linear Regression Full Forward, Derivative & Weight Shift",
  "heroSummary": "**Step-by-Step Hand Calculation**: Starting from **`w^(0) = 0.0, b^(0) = 0.0`** on two data points **`(x=1, y=3)`** and **`(x=3, y=7)`** with learning rate **`eta = 0.1`** under **`J(w, b) = (1/2N) sum (w*x_i + b - y_i)^2`**, we trace **EVERY exact rational number**: predictions, residuals, initial `J^(0)`, partial gradients `dJ/dw` and `dJ/db`, **updated `w^(1) = 1.2000, b^(1) = 0.5000`**, and verified **loss drop `14.50 -> 2.5250` (`-82.6%` on Step 1!)**!",
  "kpis": [
    {
      "label": "Initial State",
      "value": "w=0, b=0 -> J=14.50",
      "sub": "Data: (1, 3) & (3, 7); exact answer w*=2, b*=1"
    },
    {
      "label": "Exact Gradients",
      "value": "gw = -12.0, gb = -5.0",
      "sub": "gw = (-3 - 21)/2 = -12; gb = (-3 - 7)/2 = -5"
    },
    {
      "label": "1 Update (eta=0.1)",
      "value": "w1 = 1.20, b1 = 0.50",
      "sub": "Simultaneous jump straight toward (w*=2, b*=1)!"
    },
    {
      "label": "New Cost J(w1, b1)",
      "value": "14.50 -> 2.5250 (-82.6%!)",
      "sub": "Exact hand arithmetic matches NumPy to 10^-15!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Data, Objective Formula & Initial Parameters Written Clearly",
      "body": "Problem Setup: Fit 1D linear model `y_hat = w*x + b` minimizing mean half-squared error **`J(w, b) = (1 / 2N) * sum_{i=1}^2 (w*x_i + b - y_i)^2`** (`N = 2`). Notice why true solution is cleanly `w* = 2, b* = 1` (`2*1+1=3, 2*3+1=7` gives `J* = 0`). Given initial parameters **`w^(0) = 0.0, b^(0) = 0.0`** and **`eta = 0.1`**, perform ONE complete simultaneous Gradient Descent update and evaluate new loss `J^(1)`!",
      "bulletPoints": [
        "Sample 1: `x_1 = 1, y_1 = 3`.",
        "Sample 2: `x_2 = 3, y_2 = 7` (`N = 2` -> `1 / (2N) = 1 / 4`, gradients simplify cleanly by dividing by `N = 2`!)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Hand Tracing ONE Update Builds Permanent Intuition Against Framework Black-Boxes",
      "body": "Tracing exact numbers cleanly once reveals every hidden bug engineers hit later: forgetting `1/N` (`multiplying gradients by N = 2`!), missing residual sign `(y_hat - y)` vs `(y - y_hat)` (`flipping descent into ascent!` ), or accidentally substituting already-updated `w^(1)` while evaluating `dJ/db`!",
      "bulletPoints": [
        "Hand check confirms **`dJ/dw = (1/N) sum (y_hat_i - y_i) * x_i`** weights Sample 2 (`x_2 = 3`) `3x` heavier than Sample 1 (`x_1 = 1`)!",
        "Watch loss plunge **`14.50 -> 2.5250`** in literally a single clean step!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Full 5-Line Hand Derivation: Forward -> Loss -> Gradients -> Update -> Verify",
      "body": "**Step 1 (Forward at `w=0, b=0`)**: `y_hat_1 = 0(1)+0 = 0`, `y_hat_2 = 0(3)+0 = 0` -> Errors `e_1 = 0 - 3 = -3`, `e_2 = 0 - 7 = -7`. **Step 2 (Loss `J^(0)`)**: `J^(0) = (1/4) * ((-3)^2 + (-7)^2) = (9 + 49) / 4 = 58 / 4 = 14.50`! **Step 3 (Gradients)**: `dJ/dw = (e_1*x_1 + e_2*x_2) / 2 = ((-3)(1) + (-7)(3)) / 2 = (-3 - 21) / 2 = -12.0`! `dJ/db = (e_1 + e_2) / 2 = (-3 - 7) / 2 = -5.0`! **Step 4 (Simultaneous Update `eta = 0.1`)**: **`w^(1) = 0 - 0.1*(-12.0) = +1.20`** and **`b^(1) = 0 - 0.1*(-5.0) = +0.50`**!",
      "bulletPoints": [
        "**Step 5 (Verify Loss Drop)**: New preds `y_hat_1 = 1.2(1)+0.5 = 1.7` (`e_1 = 1.7 - 3 = -1.3`), `y_hat_2 = 1.2(3)+0.5 = 4.1` (`e_2 = 4.1 - 7 = -2.9`)!",
        "**New Cost `J^(1)`**: `(1/4) * ((-1.3)^2 + (-2.9)^2) = (1.69 + 8.41) / 4 = 10.10 / 4 = 2.5250` (`-82.59%` reduction in ONE step!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Always Double-Checking Every Manual Step Before Coding Optimizers",
      "body": "Use tiny `2`-sample toy problems (`N = 2`) exactly like this whenever deriving custom loss functions (`Huber, Focal, Custom Ranking`). Compute Step 1 by hand, run `1` iteration of NumPy/PyTorch, and assert `abs(J_code - J_hand) < 1e-12`—guarantees zero derivation or matrix-transpose errors!",
      "bulletPoints": [
        "**Exact Ratio Check**: `1.69 + 8.41 = 10.10`, and `10.10 / 4 = 2.5250` (down from `14.50` -> `82.59%` drop!).",
        "Continuing Step 2 from `(1.20, 0.50)` yields `e = [-1.3, -2.9]` -> `gw = (-1.3*1 - 2.9*3)/2 = -5.0`, `gb = -2.1` -> `w^(2) = 1.70, b^(2) = 0.71`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Calculator-Proof Audit Trail (`Every Fraction Checked Twice`)",
      "text": "Even tiny arithmetic slips like `10.10 / 4 = 2.725 vs 2.525` vanish immediately when you write `(1.69 + 8.41) / 4` step-by-step and assert it programmatically in Python!"
    },
    {
      "title": "First Giant Leap Closing 82% of Total Error in Step 1 (`14.50 -> 2.525`)",
      "text": "Sitting far up the steep quadratic slope at `(0, 0)`, Gradient `[ -12, -5 ]` points almost dead-center toward target `(w*=2, b*=1)`, slicing off `82.6%` of cost immediately!"
    }
  ],
  "comparisonTable": {
    "title": "Exact Step-by-Step Numerical Trace (`N = 2`: `(1, 3)` and `(3, 7)`, `eta = 0.1`)",
    "headers": [
      "Quantity",
      "Formula",
      "Step `t = 0` (`w=0, b=0`)",
      "Step `t = 1` (`w=1.20, b=0.50`)"
    ],
    "rows": [
      [
        "**Pred `y_hat_1 (x=1)`**",
        "`w*(1) + b`",
        "`0.00`",
        "**`1.70`** (`1.20 + 0.50`)"
      ],
      [
        "**Pred `y_hat_2 (x=3)`**",
        "`w*(3) + b`",
        "`0.00`",
        "**`4.10`** (`3.60 + 0.50`)"
      ],
      [
        "**Errors `[e_1, e_2]`**",
        "`y_hat - y`",
        "`[-3.0, -7.0]`",
        "**`[-1.3, -2.9]`**"
      ],
      [
        "**Loss `J(w, b)`**",
        "`(e_1^2 + e_2^2) / 4`",
        "`58 / 4 = 14.5000`",
        "**`10.10 / 4 = 2.5250`** (`-82.6%`!)"
      ],
      [
        "**Gradients `[gw, gb]`**",
        "`[mean(e*x), mean(e)]`",
        "**`[-12.00, -5.00]`**",
        "**`[-5.00, -2.10]`**"
      ],
      [
        "**Updated `[w, b]`**",
        "`old - 0.1 * grad`",
        "`-> [1.2000, 0.5000]`",
        "`-> [1.7000, 0.7100]`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Half-MSE Factor (1/(2N))",
      "definition": "Dividing mean squared error by 2 so the quadratic exponent 2 cancels cleanly in the derivative.",
      "relevance": "Keeps textbook hand gradients neat integers/clean decimals."
    },
    {
      "term": "Prediction Residual (e_i)",
      "definition": "Signed difference (y_hat_i - y_i) measuring how high or low the prediction sits relative to truth.",
      "relevance": "Determines both gradient sign and step magnitude."
    },
    {
      "term": "Step-1 Verification",
      "definition": "Validating exact manual numerical arithmetic for iteration 1 against Python/framework outputs.",
      "relevance": "Gold-standard debugging ritual catching 95% of math bugs."
    },
    {
      "term": "Multi-Step Contraction",
      "definition": "Subsequent updates progressively shrinking gradients ([-12, -5] -> [-5.0, -2.1]) as weights near exact optimum (2, 1).",
      "relevance": "Illustrates natural gradient damping near valley floor."
    }
  ],
  "studioMode": "descent",
  "formulas": [
    {
      "name": "Exact Worked Example Update Equations (`J = (1/(2N)) sum (w*x_i + b - y_i)^2`)",
      "equation": "gw = (1/2) * (e_1*1 + e_2*3) = (-3 - 21)/2 = -12   |   gb = (1/2) * (e_1 + e_2) = (-3 - 7)/2 = -5",
      "note": "With `eta = 0.1`: `w^(1) = 0 - 0.1(-12) = 1.20`, `b^(1) = 0 - 0.1(-5) = 0.50`, dropping cost cleanly **`14.50 -> 2.5250`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Arithmetic Audit (`Step 0 -> Step 1 -> Step 2` Verified in Python)",
      "title": "Confirming `[w1=1.20, b1=0.50]`, `J1=2.5250`, and `[w2=1.70, b2=0.71]` to `10^-15`",
      "detail": "Notice how `KPI / Case` double-check caught `10.10 / 4 == 2.5250` cleanly! Running Python over Steps 1 & 2 reproduces exact rational decimals `1.2, 0.5, 2.525, -5.0, -2.1, 1.7, 0.71` and slides cleanly onto exact solution `(2.0, 1.0)` over further iterations (`J -> 0`)!",
      "outcome": "Complete end-to-end algebraic verification."
    }
  ],
  "pitfalls": [
    "Accidentally computing **`(y_i - y_hat_i)` without flipping sign** (`pushes w^(1) = -1.20, raising loss 14.50 -> 39.22!` ).",
    "Forgetting **`1/N` division (`using sum instead of mean`)** (`makes gw = -24, w^(1) = +2.40 — overshoots past w*=2 immediately!`).",
    "Using **`w^(1) = 1.20` inside `dJ/db` instead of frozen `w^(0) = 0.0`** (`gives corrupted b^(1) instead of exact 0.50!`)."
  ],
  "bestPractices": [
    "Write residuals `e = y_hat - y` into an explicit table column first BEFORE evaluating partial derivatives.",
    "Double check `J^(1) < J^(0)` cleanly after completing your hand update (`14.50 -> 2.5250` proves correct sign!).",
    "Cross-check every hand step cleanly inside a 10-line NumPy assertion block."
  ],
  "hintPrompt": "Notice above Step `t = 1` sits at `w^(1) = 1.20, b^(1) = 0.50` with residuals `e_1 = -1.3, e_2 = -2.9`. Compute **Step 2 (`w^(2), b^(2)`)** with the same `eta = 0.1` cleanly by hand (`check: gw^(1) = -5.0, gb^(1) = -2.1`)!",
  "diagnosticQuestions": [
    {
      "id": "gd13_q1",
      "scenario": "For N = 2 points (x=1, y=3) and (x=3, y=7) starting at w=0, b=0 with J = (1/(2N)) sum (w*x+b-y)^2, what is exact dJ/dw?",
      "options": [
        {
          "label": "A",
          "text": "-12.0"
        },
        {
          "label": "B",
          "text": "-24.0"
        },
        {
          "label": "C",
          "text": "+12.0"
        },
        {
          "label": "D",
          "text": "-5.0"
        }
      ],
      "correct": "A",
      "explanation": "Errors are e_1 = -3, e_2 = -7. Gradient dJ/dw = ((-3)*1 + (-7)*3) / 2 = -24 / 2 = -12.0!"
    },
    {
      "id": "gd13_q2",
      "scenario": "With w^(1) = 1.20, b^(1) = 0.50 on those same points (1, 3) and (3, 7), what is new cost J^(1) = (e_1^2 + e_2^2) / 4?",
      "options": [
        {
          "label": "A",
          "text": "14.50"
        },
        {
          "label": "B",
          "text": "2.5250"
        },
        {
          "label": "C",
          "text": "10.10"
        },
        {
          "label": "D",
          "text": "0.00"
        }
      ],
      "correct": "B",
      "explanation": "y_hat = [1.7, 4.1], e = [-1.3, -2.9]. Sum squares = 1.69 + 8.41 = 10.10 -> divide by 4 -> J^(1) = 2.5250!"
    }
  ],
  "teacherNote": "Execute ALL exact numerical checkpoints from **Worked Example 1 (`Steps 0, 1, 2` + exact `14.50 -> 2.5250` + eventual convergence to `[2.0, 1.0]`)** verified to `1e-12` in `Topic 13 Lab`!"
};

export default function Topic13() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="worked_example_1_single_update_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
