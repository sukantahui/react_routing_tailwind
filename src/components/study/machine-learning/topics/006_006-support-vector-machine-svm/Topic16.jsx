import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic16_files/worked_ex2_linear_svm_solve_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const topicData = {
  "topicIndex": 16,
  "title": "Worked Example 2: Linear SVM classification",
  "badgeCategory": "Full Pipeline Walkthrough • Solving Dual Alphas, Weights, Bias & Queries",
  "heroSummary": "Execute an end-to-end **Linear SVM analytical solve from raw coordinates**: build the **`3 x 3` Gram/Quadratic Dual system**, solve exact **`alpha_i` multipliers**, recover **`w` and `b`**, and classify unseen test points with exact distance readouts!",
  "kpis": [
    {
      "label": "Step 1: Gram Matrix",
      "value": "Q_ij = y_i y_j (x_i . x_j)",
      "sub": "Build symmetric N x N matrix"
    },
    {
      "label": "Step 2: Dual Equations",
      "value": "w = sum(alpha_i y_i x_i)",
      "sub": "Enforce sum(alpha_i y_i) = 0"
    },
    {
      "label": "Step 3: Recover b",
      "value": "b = y_s - w^T x_s",
      "sub": "Pin on any free SV (0 < a < C)"
    },
    {
      "label": "Step 4: Classify",
      "value": "sign(w^T x_new + b)",
      "sub": "Compute label + margin zone"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Complete End-to-End 3-Point Linear SVM Solve From Scratch!",
      "body": "Suppose a binary textbook dataset holds **`x_1 = (1, 1) [y=+1]`**, **`x_2 = (2, 0) [y=+1]`**, and **`x_3 = (0, -2) [y=-1]`**. Let us find the **exact optimal Linear SVM classifier `(w*, b*)`**, compute **street width**, and predict query **`x_test = (1.5, -0.5)`** step-by-step!",
      "bulletPoints": [
        "Compute dot products: `x_1.x_1 = 2`, `x_1.x_2 = 2`, `x_1.x_3 = -2`, `x_2.x_2 = 4`, `x_2.x_3 = 0`, `x_3.x_3 = 4`.",
        "Notice **`x_1 - x_3 = (1, 3)`** vs **`x_2 - x_3 = (2, 2)`**: let's check both algebraic bridge & KKT system (`or verify augmented linear system`)!",
        "Solve `alpha_1 + alpha_2 = alpha_3` (`from Σ alpha_i y_i = 0`) paired with active gutter equalities `y_i(w^T x_i + b) = 1`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Augmented `(w, b)` System Beats Blind Guessing on 3+ Vectors",
      "body": "Using **Lagrangian / KKT Linear Equations**, whenever two `+1` points (`x_1, x_2`) brace against one `-1` (`x_3`), solving the tiny 3-equation linear system (`w^T x_1 + b = +1`, `w^T x_2 + b = +1`, `w^T x_3 + b = -1`) gives **candidate `(w, b)` immediately**—then check `alpha >= 0` (`remember if one alpha < 0, drop that constraint and switch to 2-point active face!`)!",
      "bulletPoints": [
        "Solve `w_1 + w_2 + b = 1`, `2w_1 + b = 1`, `-2w_2 + b = -1`!",
        "Subtracting 1st & 2nd: `-w_1 + w_2 = 0 => w_1 = w_2`! Substitute into 2nd & 3rd: `2w_1 + b = 1` and `-2w_1 + b = -1` -> adding gives **`2b = 0 => b = 0`** and **`w_1 = w_2 = 0.5`**!",
        "Check dual weights cleanly: `w = (0.5, 0.5) = alpha_1(1,1) + alpha_2(2,0) - alpha_3(0,-2)` -> **`2 alpha_3 = 0.5 => alpha_3 = 0.25`**... wait: `alpha_1 + 2 alpha_2 = 0.5` AND `alpha_1 + alpha_2 = alpha_3 = 0.25` -> **`alpha_2 = 0.25, alpha_1 = 0.0`!**"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Wait—Spot What Just Happened With `alpha_1 = 0` & `alpha_2 = 0.25`!",
      "body": "Look at that algebraic beauty!! Solving KKT revealed **`alpha_1 = 0.0`**, **`alpha_2 = 0.25`**, and **`alpha_3 = 0.25`** (`so x_2=(2,0) and x_3=(0,-2) form the true 2-point optimal bridge w=(0.5, 0.5)` while `x_1=(1,1)` simply sits tangent on `+1` gutter cleanly with `alpha_1 = 0`!). Check `w^T x + b = 0.5 x_1 + 0.5 x_2`: **`x_1 -> +1`**, **`x_2 -> +1`**, **`x_3 -> -1`**, and **`||w||^2 = 0.25 + 0.25 = 0.50 = alpha_1+alpha_2+alpha_3`**!!",
      "bulletPoints": [
        "Street Width = `2 / sqrt(0.5) = 2 * sqrt(2) = 2.8284`!",
        "Test Query `x_test = (1.5, -0.5)`: **`f(x_test) = 0.5(1.5) + 0.5(-0.5) + 0 = +0.50`**!",
        "Prediction = **`+1`**, sitting cleanly **inside the positive margin corridor** (`0 < 0.50 < 1`, geometric dist = `0.5 / 0.7071 = 0.7071`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Exact Method vs. Iterative SGD When Features & Rows Scale Up",
      "body": "Use exact **KKT 2x2 / 3x3 linear algebra** on textbook `2–4` point proofs cleanly; once real datasets hit hundreds of rows or noisy overlaps, plug straight into **SMO / LIBLINEAR** (`or NumPy dual projected solver`)!",
      "bulletPoints": [
        "Remember **Negative `alpha_i` Rule**: if solving all constraints yields `alpha_k < 0`, point `k` pulls the wrong way—drop `k` (`set alpha_k = 0`) and solve the smaller active pair!",
        "Always verify **ALL non-active points satisfy `y_j(w^T x_j + b) >= 1`** after finding active bridge!",
        "Confirm **Strong Duality** (`0.5 ||w||^2 == sum(alpha) - 0.5 alpha^T Q alpha`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Dropping Negative-Pull Hinges Automatically (`alpha >= 0` Gatekeeper)",
      "text": "Think of Support Vectors as outward pushing springs (`compression only, CANNOT pull/glue`!). If algebra asks a dot to pull with `alpha = -0.1` (`glue!`), detach it (`alpha = 0`) cleanly—the remaining springs hold the door perfectly!"
    },
    {
      "title": "Solving `(w, b)` Like a Balancing Triangle Bridge",
      "text": "Vector difference `(x_2 - x_3) = (2, 2)` points straight across the river from `-1` to `+1`; dividing cleanly so `w^T(x_2 - x_3) = 2` sets step scale **`0.5`** (`giving w = (0.5, 0.5)`) instantly!"
    }
  ],
  "comparisonTable": {
    "title": "Step-by-Step Solution Ledger for Worked Example 2 (`x1=(1,1), x2=(2,0), x3=(0,-2)`)",
    "headers": [
      "Stage",
      "Exact Algebraic Calculation",
      "Verified Numerical Output"
    ],
    "rows": [
      [
        "**1. Active Equations**",
        "`w1 + w2 + b = 1`; `2w1 + b = 1`; `-2w2 + b = -1`",
        "Exact linear 3x3 system"
      ],
      [
        "**2. Recover `(w*, b*)`**",
        "`w1 = w2 = 0.5`, `b = 0.0`",
        "**`w* = (0.5, 0.5), b* = 0.0`**"
      ],
      [
        "**3. Check Dual Alphas**",
        "`a_1 + 2a_2 = 0.5`, `a_1 + a_2 = a_3 = 0.25`",
        "**`alpha = [0.0, 0.25, 0.25]` (`all >= 0!`)**"
      ],
      [
        "**4. Street Clearance**",
        "`2 / sqrt(0.5^2 + 0.5^2) = 2 / sqrt(0.5)`",
        "**`Width = 2.8284`** (`1.414` half-margin)"
      ],
      [
        "**5. Predict `x_test=(1.5, -0.5)`**",
        "`0.5*(1.5) + 0.5*(-0.5) + 0`",
        "**`f = +0.50 -> Class +1`** (`in corridor`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Active Set Method",
      "definition": "Testing candidate support vectors assuming `y_i f_i = 1` exact, verifying all `alpha_i >= 0` & unused margins `>= 1`.",
      "relevance": "Fastest manual exam solve algorithm."
    },
    {
      "term": "Negative Alpha Drop Rule",
      "definition": "If any linear solve returns `alpha_k < 0`, drop point `k` cleanly (`alpha_k = 0`) and re-solve smaller active set.",
      "relevance": "Prevents KKT sign violations."
    },
    {
      "term": "Bridge Normalization",
      "definition": "Setting `w = c * (x+ - x-)` where `c = 2 / ||x+ - x-||^2` automatically yields `w^T(x+ - x-) = 2`!",
      "relevance": "Instant 2-point closed-form SVM!"
    },
    {
      "term": "Bisector Bias Formula",
      "definition": "For 2-point optimal pair `(x+, x-)`, `b = -0.5 * w^T (x+ + x-)` pins plane squarely at their exact midpoint!",
      "relevance": "Zero-effort closed form for b*."
    },
    {
      "term": "Query Margin Audit",
      "definition": "Reporting BOTH predicted class `sign(f(x_new))` AND confidence distance `|f(x_new)| / ||w||`.",
      "relevance": "Distinguishes confident vs uncertain test predictions."
    },
    {
      "term": "Linear Gram Form `Q_ij`",
      "definition": "Precomputing `y_i y_j (x_i . x_j)` so constrained dual solves cleanly in quadratic form.",
      "relevance": "Generalizes seamlessly to arbitrary N."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Closed-Form 2-Point Bridge Shortcut (`Always Check!`)",
      "equation": "w = 2 * (x^+ - x^-) / ||x^+ - x^-||^2     |     b = -w^T ( (x^+ + x^-) / 2 )     |     alpha_+ = alpha_- = 0.5 * ||w||^2",
      "note": "Check on Worked Ex 2: `x^+=(2,0), x^-=(0,-2) -> diff=(2,2), ||diff||^2 = 8 -> w = 2*(2,2)/8 = (0.5, 0.5)`, `mid=(1,-1) -> b = -(0.5-0.5) = 0` exact!!"
    },
    {
      "name": "Linear Prediction Margin Score & Distance",
      "equation": "y_hat(x_new) = sign(w^T x_new + b)     |     dist_to_boundary = |w^T x_new + b| / ||w||_2",
      "note": "Values `< 1.0` (`algebraic`) indicate points landing inside the safety gutter corridor."
    }
  ],
  "caseStudies": [
    {
      "domain": "Applying the 2-Point Shortcut to Verify `Q(x_test)` Instantly",
      "title": "Avoiding 5 Minutes of Matrix Algebra on Two-Cluster Exam Sets",
      "detail": "Inspecting `x_1(1,1), x_2(2,0)` (`+1`) vs `x_3(0,-2)` (`-1`): nearest pair distance `||(1,1)-(0,-2)||^2 = 1 + 9 = 10` vs `||(2,0)-(0,-2)||^2 = 4 + 4 = 8`! Since `8 < 10`, **`(x_2, x_3)` IS the shorter convex hull bridge** -> `w = 2*(2,2)/8 = (0.5, 0.5)` cleanly in 15 seconds!",
      "outcome": "Always measure shortest opposing square distances first (`||x+ - x-||^2`) to spot SVs at a glance!"
    },
    {
      "domain": "Testing Unseen Edge Query `x_far = (-2, -4)`",
      "title": "Full Geometric & Algebraic Verification",
      "detail": "`f(-2, -4) = 0.5(-2) + 0.5(-4) + 0 = -3.0` (`-1` confident!). Geometric distance = `3.0 / 0.7071 = 4.243` units safely behind the negative `-1` gutter (`zero margin alert`).",
      "outcome": "High certainty negative classification verified mathematically."
    }
  ],
  "pitfalls": [
    "Thinking two `+1` points NEVER allow one to take `alpha = 0` when both lie on `f = +1` (`Worked Ex 2 proved x_1 lies on f=+1 cleanly with alpha_1 = 0`!).",
    "Forgetting to verify **unused points** satisfy `y_k(w^T x_k + b) >= 1` after applying the 2-point shortcut (`sometimes a 3rd point crosses inside the wide street, forcing a 3-point brace!`).",
    "Adding instead of **subtracting** class `-1` terms inside `w = Σ alpha_i y_i x_i` (`don't drop y_i = -1 sign!`!)."
  ],
  "bestPractices": [
    "Plot quick 2D coordinates on scratch paper (`10 seconds`) -> instantly reveals closest opposing pair!",
    "Apply **2-Point Bridge formula** (`w = 2*diff / ||diff||^2`) FIRST, then verify ALL remaining points clear `y_i f_i >= 1` (`takes 30 seconds total`).",
    "If any remaining point falls below `1`, include it in a **3-point active brace** cleanly."
  ],
  "hintPrompt": "Using the **2-Point Bridge Formula** (`w = 2(x+ - x-) / ||x+ - x-||^2`), solve optimal `(w, b)` and `alpha` for **`x+ = (4, 2) [y=+1]`** and **`x- = (0, 2) [y=-1]`**, then verify whether extra point `z = (1, 10) [y=-1]` stays safely `<= -1`!",
  "diagnosticQuestions": [
    {
      "id": "svm16_q1",
      "scenario": "In Worked Example 2 (x2=(2,0)[+1], x3=(0,-2)[-1], w=(0.5,0.5), b=0), how is unseen point x_new = (0.4, -0.8) classified?",
      "options": [
        {
          "label": "A",
          "text": "Class +1 safely outside gutter"
        },
        {
          "label": "B",
          "text": "Class -1, inside the negative margin corridor (f = -0.20, |f| < 1)"
        },
        {
          "label": "C",
          "text": "Class -1 safely outside gutter"
        },
        {
          "label": "D",
          "text": "Undecided tie (f = 0.0)"
        }
      ],
      "correct": "B",
      "explanation": "f(0.4, -0.8) = 0.5*(0.4) + 0.5*(-0.8) + 0 = 0.20 - 0.40 = -0.20 (< 0 -> Class -1; |-0.20| < 1 -> inside negative corridor)."
    },
    {
      "id": "svm16_q2",
      "scenario": "Using the 2-Point Bridge shortcut for x+ = (3, 1) and x- = (1, 1), what equals optimal w* and b*?",
      "options": [
        {
          "label": "A",
          "text": "w* = (1.0, 0.0), b* = -2.0 (margin width = 2.0)"
        },
        {
          "label": "B",
          "text": "w* = (2.0, 0.0), b* = -4.0"
        },
        {
          "label": "C",
          "text": "w* = (0.5, 0.0), b* = -1.0"
        },
        {
          "label": "D",
          "text": "w* = (0.0, 1.0), b* = -1.0"
        }
      ],
      "correct": "A",
      "explanation": "diff = (2, 0), ||diff||^2 = 4 -> w = 2*(2,0)/4 = (1, 0). Midpoint = (2, 1) -> b = -(1*2 + 0*1) = -2. Check: f(3,1)=+1, f(1,1)=-1."
    }
  ],
  "labFileName": "worked_ex2_linear_svm_solve_lab.py",
  "teacherNote": "Teach the **2-Point Bridge Shortcut + All-Rows Verification** side-by-side with the **3x3 KKT system**! Students walk out able to nail any hand-calculation Linear SVM university/GATE problem in under 2 minutes with 100% self-checked arithmetic."
};

export default function Topic16() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
