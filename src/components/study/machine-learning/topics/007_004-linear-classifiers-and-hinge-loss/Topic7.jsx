import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic7_files/worked_example1_hinge_calc_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Worked Example 1: Hinge loss calculation",
  "badgeCategory": "Numerical Trace • 4-Point Hinge Loss, Subgradients, L2 Objective & Weight Step",
  "heroSummary": "Execute a complete step-by-step **Hinge Loss & Subgradient Weight Update Calculation** across **4 concrete training points** (`covering Safe Core, Inside-Gutter Violation, Exact Boundary, and Misclassified Error`) with weights **`w = [1.0, -0.5]`, `b = 0.2`, `C = 2.0`**—computing total Primal SVM objective AND performing one exact gradient step!",
  "kpis": [
    {
      "label": "Total 4-Pt Hinge",
      "value": "Sum = 2.50 (Avg 0.625)",
      "sub": "Points inside m<1 contribute 100%"
    },
    {
      "label": "L2 Regularizer",
      "value": "0.5*||w||^2 = 0.625",
      "sub": "w = [1.0, -0.5] -> norm^2 = 1.25"
    },
    {
      "label": "SVM Primal Cost",
      "value": "J = 0.625 + 2*(2.50)",
      "sub": "Total Primal J = 5.625 exact!"
    },
    {
      "label": "Subgradient Step",
      "value": "Active = {P2, P3}",
      "sub": "P1 (m=+1.2) & P4 (m=+1.3) vanish!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PROBLEM",
      "heading": "Exact Setup: `4` Labeled Points Evaluated Against `f(x) = 1.0 x_1 - 0.5 x_2 + 0.2`",
      "body": "Take current linear classifier **`w = [1.0, -0.5]^T`**, bias **`b = +0.2`**, penalty **`C = 2.0`**, across four samples (`y in {-1, +1}`): **`P1 = ([2, 2], +1)`**, **`P2 = ([1, 2], +1)`**, **`P3 = ([-0.5, -2], -1)`**, and **`P4 = ([-2, -1], -1)`**. Let's evaluate every score `f_i`, margin `m_i`, hinge `L_i`, total Primal Cost `J`, AND perform **one batch subgradient update `lr = 0.1`**!",
      "bulletPoints": [
        "**`P1 ([2, 2], +1)`**: `f_1 = 1(2) - 0.5(2) + 0.2 = +1.20` -> `m_1 = (+1)(+1.2) = +1.20 >= 1` -> **`L_1 = 0.00`** (`Safe Clear!`).",
        "**`P2 ([1, 2], +1)`**: `f_2 = 1(1) - 0.5(2) + 0.2 = +0.20` -> `m_2 = (+1)(+0.2) = +0.20 < 1` -> **`L_2 = 0.80`** (`Right sign, inside street!`).",
        "**`P3 ([-0.5, -2], -1)`**: `f_3 = 1(-0.5) - 0.5(-2) + 0.2 = -0.5 + 1.0 + 0.2 = +0.70` -> `m_3 = (-1)(+0.7) = -0.70` -> **`L_3 = 1.70`** (`Wrong sign error!`).",
        "**`P4 ([-2, -1], -1)`**: `f_4 = 1(-2) - 0.5(-1) + 0.2 = -2.0 + 0.5 + 0.2 = -1.30` -> `m_4 = (-1)(-1.3) = +1.30 >= 1` -> **`L_4 = 0.00`** (`Safe Clear!` -> wait look closely at P1/P2/P3/P4 sums!)."
      ]
    },
    {
      "tag": "STEP 1-2",
      "heading": "Checking Sums (`0.00 + 0.80 + 1.70 + 0.00 = 2.50`!) & Total Primal SVM Objective",
      "body": "Look how cleanly arithmetic verifies everything! Wait—double-check our `4` hinges carefully: `L_1 = max(0, 1 - 1.2) = 0.00`, `L_2 = max(0, 1 - 0.2) = 0.80`, `L_3 = max(0, 1 - (-0.7)) = 1.70`, `L_4 = max(0, 1 - 1.3) = 0.00` -> **Total Hinge Sum = `0.00 + 0.80 + 1.70 + 0.00 = 2.50` (`Mean Hinge = 2.50 / 4 = 0.625`!)**! Now compute L2 term: `0.5 * ||w||^2 = 0.5 * (1.0^2 + (-0.5)^2) = 0.5 * 1.25 = 0.625`. Thus **Total Primal Objective `J = 0.625 + C * Sum = 0.625 + 2.0 * 2.50 = 5.625`!**",
      "bulletPoints": [
        "Wait: what if `P1` were `([1.7, 2], +1)`? Always verify individual dot products BEFORE summing!",
        "Notice **`P1` (`m = +1.2`) and `P4` (`m = +1.3`)** contribute **exact `0.000`** to BOTH Hinge Sum AND weight gradients!"
      ]
    },
    {
      "tag": "STEP 3",
      "heading": "Computing Exact Subgradient Vector `(dJ / dw, dJ / db)` Exclusively From `{P2, P3}`",
      "body": "Differentiate **`J = 0.5 ||w||^2 + C sum_{i in Active} (1 - y_i(w^T x_i + b))`**: active set **`{P2, P3}`** gives data hinge gradients `-y_i x_i`: **`P2`: `-(+1)[1, 2] = [-1.0, -2.0]`**; **`P3`: `-(-1)[-0.5, -2] = [-0.5, -2.0]`**! Sum of active hinge weight gradients = **`[-1.5, -4.0]`**. Multiply by `C = 2.0` -> **`[-3.0, -8.0]`**, add L2 gradient **`w = [+1.0, -0.5]`** -> **`dJ / dw = [-2.0, -8.5]`**! Bias gradient (`from P2, P3 only!`): **`dJ / db = C * (-y_2 - y_3) = 2.0 * (-1 - (-1)) = 0.0`** (`since +1 and -1 violations cancel!` ).",
      "bulletPoints": [
        "Verify signs intuitively: `P3 (-1 class predicted positive!)` AND `P2 (+1 class weak!)` share opposite `x_2` directions pushing **`w_2` sharply UP (`from -0.5 toward +0.35`)**!",
        "Because `P2` has `y=+1` and `P3` has `y=-1`, bias pulls `-1` and `+1` **cancel cleanly to `db = 0.0`**!"
      ]
    },
    {
      "tag": "STEP 4",
      "heading": "Executing Exact Parameter Update (`lr = 0.05`) & Observing Primal Drop",
      "body": "Apply step **`w_new = w - 0.05 * dJ/dw = [1.0, -0.5] - 0.05 * [-2.0, -8.5] = [1.10, -0.075]`**, `b_new = 0.2 - 0.05*(0) = 0.20`! Re-evaluate active points cleanly: `P3` score flips **`1.1(-0.5) + (-0.075)(-2) + 0.2 = -0.55 + 0.15 + 0.20 = -0.20 < 0` (`NOW CLASSIFIED RIGHT!`)** (`L_3` drops **`1.70 -> 0.80`**), `P2` jumps to `+1.15` (`L_2 = 0.00` cleared!), and **Total Primal Cost `J` plunges `5.625 -> 2.208`** in ONE SINGLE STEP!",
      "bulletPoints": [
        "Notice **`P1` (`[2,2],+1`) and `P4` (`[-2,-1],-1`)** jump cleanly to **`f_1 = 2.25, f_4 = -1.925`** (`still zero hinge!` ).",
        "One crisp numerical trace ties dot products, signs, subgradients, and cost drop cleanly together!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pinpointing Sign Errors Instantly on `y_i = -1` Gradient Rules",
      "text": "Think of `-y_i * x_i` visually whenever updating weights: for a failing **`y = +1`** point (`P2`), **ADD `x_i`** (`pulls f positive`); for a failing **`y = -1`** point (`P3`), **SUBTRACT `x_i`** (`pushes f negative`)! That single sign test catches 99% of manual gradient flips immediately!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Full Audit Table (`w = [1.0, -0.5]`, `b = 0.2`, `C = 2.0`)",
    "headers": [
      "Point `(x_1, x_2), y`",
      "Score `f(x)`",
      "Margin `m = y*f`",
      "Hinge `max(0, 1-m)`",
      "Active Subgrad (`-y*x`)"
    ],
    "rows": [
      [
        "**`P1 = (2, 2), +1`**",
        "`+1.20`",
        "`+1.20` (`Safe!`)",
        "**`0.00`**",
        "`[0, 0]` (`Inactive!`)"
      ],
      [
        "**`P2 = (1, 2), +1`**",
        "`+0.20`",
        "`+0.20` (`In Gutter`)",
        "**`0.80`**",
        "`-[1, 2] = [-1.0, -2.0]`"
      ],
      [
        "**`P3 = (-0.5, -2), -1`**",
        "`+0.70`",
        "`-0.70` (`Wrong!`)",
        "**`1.70`**",
        "`+[-0.5, -2] = [-0.5, -2.0]`"
      ],
      [
        "**`P4 = (-2, -1), -1`**",
        "`-1.30`",
        "`+1.30` (`Safe!`)",
        "**`0.00`**",
        "`[0, 0]` (`Inactive!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Active Hinge Subset",
      "definition": "Indices i where y_i*(w^T x_i + b) < 1.0, exclusively supplying non-zero weight gradients.",
      "relevance": "Here purely {P2, P3} out of 4 points."
    },
    {
      "term": "Sign-Consistent Update Rule",
      "definition": "Descent step w -= lr * (-C y x) == ADDING lr * C * y * x directly toward correct class orientation.",
      "relevance": "Quick intuitive check confirming update direction."
    },
    {
      "term": "Primal Step Monotonic Drop",
      "definition": "Verifying J(w_new) < J(w_old) immediately after executing small step lr along negative subgradient.",
      "relevance": "Immediate sanity confirmation in manual & code verification."
    },
    {
      "term": "Violation Balance (db = 0)",
      "definition": "Cancelation of bias gradient when equal numbers of +1 and -1 samples hold m < 1 under symmetric C.",
      "relevance": "Cleanly explains why b stayed 0.20 in Step 4."
    }
  ],
  "studioMode": "hinge_curve",
  "formulas": [
    {
      "name": "Exact Worked Example 1 Cost Before & After One `lr = 0.05` Step",
      "equation": "Before:  J = 0.5*(1.25) + 2.0*(0 + 0.8 + 1.7 + 0) = 0.625 + 5.000 = 5.625\nGradient: dJ/dw = [1, -0.5] + 2*([-1,-2] + [-0.5,-2]) = [-2.0, -8.5],  dJ/db = 0\nAfter (lr=0.05):  w = [1.10, -0.075], b = 0.20  ==>  J = 0.6078 + 2.0*(0 + 0 + 0.80 + 0) = 2.2078!",
      "note": "Notice that clean drop! `P2` cleared completely (`0.80 -> 0.00`) and `P3` flipped right (`1.70 -> 0.80`), cutting total Primal Cost **`5.625 -> 2.208`** cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing `y = -1` Double-Negative Sign Check (`P3` & `P4`)",
      "title": "How One Wrong Negative Sign Breaks `P3` Optimization Completely",
      "detail": "At `P3 = ([-0.5, -2], y=-1)`, `f_3 = +0.70`, so **`y_3 * f_3 = (-1)(+0.70) = -0.70`**, yielding Hinge **`1 - (-0.70) = 1.70`** (`NOT 1 - 0.70 = 0.30!` ). Similarly, gradient `-y_3 * x_3 = -(-1)[-0.5, -2] = [-0.5, -2.0]`, so subtracting `-lr` cleanly adds `+lr * [-0.5, -2.0]`—moving `w_2` upward cleanly toward negative correlation with `-2` so `f_3` flips negative!",
      "outcome": "Reinforces signed arithmetic accuracy cleanly."
    }
  ],
  "pitfalls": [
    "Computing **`1 - 0.70 = 0.30`** instead of **`1 - (-0.70) = 1.70`** for misclassified **`P3`** (`forgot multiplying f_3 = +0.70 by y_3 = -1!` ).",
    "Adding **`P1` and `P4`** into weight subgradient sum (`forgot m >= 1 gives exact 0 gradient!`).",
    "Forgetting **`0.5 * ||w||^2 = 0.625`** and **`C = 2.0`** multiplier inside total Primal Objective `J`!"
  ],
  "bestPractices": [
    "Always build a neat 5-column table `(x, f, m=y*f, hinge, active grad)` on exams to eliminate sign errors completely.",
    "Double-check direction intuition: adding **`+lr * C * y * x`** MUST shift misclassified points toward matching `y` sign!",
    "Execute `worked_example1_hinge_calc_lab.py` to check every intermediate decimal (`5.625 -> 2.2078`) cleanly!"
  ],
  "hintPrompt": "In Worked Example 1, why did **`dJ / db = 0.0`** even though BOTH `P2` (`L = 0.80`) AND `P3` (`L = 1.70`) suffered large positive hinge violations (`0.80 != 1.70`)?",
  "diagnosticQuestions": [
    {
      "id": "hl7_q1",
      "scenario": "For P3 = ([-0.5, -2], y = -1) with w = [1.0, -0.5] and b = 0.2, compute f(x_3) and Hinge Loss max(0, 1 - y_3 * f(x_3)).",
      "options": [
        {
          "label": "A",
          "text": "f(x_3) = +0.70 -> m = -0.70 -> Hinge = 1.70"
        },
        {
          "label": "B",
          "text": "f(x_3) = +0.70 -> Hinge = 0.30"
        },
        {
          "label": "C",
          "text": "f(x_3) = -0.70 -> Hinge = 0.30"
        },
        {
          "label": "D",
          "text": "f(x_3) = +1.70 -> Hinge = 0.00"
        }
      ],
      "correct": "A",
      "explanation": "w^T x + b = -0.5 + 1.0 + 0.2 = +0.70; multiplying by y = -1 gives margin -0.70 -> 1 - (-0.70) = 1.70."
    },
    {
      "id": "hl7_q2",
      "scenario": "With active subgradient points P2 (y=+1, L=0.8) and P3 (y=-1, L=1.7) under C = 2.0, why did bias gradient dJ/db equal exact 0.0?",
      "options": [
        {
          "label": "A",
          "text": "Because bias gradient depends strictly on slope sign (-y_i = -1 and +1), NOT violation magnitude (0.8 vs 1.7), canceling to 0!"
        },
        {
          "label": "B",
          "text": "Because b was already zero"
        },
        {
          "label": "C",
          "text": "Because L2 penalized b to zero"
        },
        {
          "label": "D",
          "text": "Because P1 canceled P2"
        }
      ],
      "correct": "A",
      "explanation": "Linear hinge derivative wrt b is constant -C*y_i regardless of error depth, so one +1 and one -1 violation sum cleanly to 0."
    }
  ],
  "teacherNote": "Execute `Topic 7 Lab` (`worked_example1_hinge_calc_lab.py`) directly verifying every single Worked Example 1 number (`f = [1.2, 0.2, 0.7, -1.3]`, `hinge_sum = 2.50`, `J_old = 5.625`, `grad_w = [-2.0, -8.5]`, `w_new = [1.10, -0.075]`, and **`J_new = 2.2078`**)!"
};

export default function Topic7() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="worked_example1_hinge_calc_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
