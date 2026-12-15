import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic4_files/hinge_loss_vs_mse_trap_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Hinge loss",
  "badgeCategory": "Max-Margin Surrogate • L = max(0, 1 - y*f(x)), Subgradient & Squared Hinge",
  "heroSummary": "**Hinge Loss `L_hinge(y, f(x)) = max(0, 1 - y * f(x))`** transforms discrete non-convex **`0-1` classification error** into a **convex piecewise-linear margin penalty**—staying strictly **`0.0` cleanly whenever `y * f(x) >= 1`**, descending linearly with **`-y`** slope inside `y * f(x) < 1`, and acting directly as the optimization engine behind **Support Vector Machines**!",
  "kpis": [
    {
      "label": "Equation",
      "value": "max(0, 1 - y * f)",
      "sub": "Requires signed y in {-1, +1}!"
    },
    {
      "label": "Exact Zero Zone",
      "value": "y * f(x) >= +1.0",
      "sub": "Safe points incur 0 loss & 0 grad!"
    },
    {
      "label": "Subgradient",
      "value": "-y*x (m<1) | 0 (m>1)",
      "sub": "Linear slope resists far outliers"
    },
    {
      "label": "Smooth Cousin",
      "value": "Squared Hinge ^2",
      "sub": "Differentiable right at m = 1 elbow!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Convex Piecewise-Linear Surrogate Bounding `0-1` Misclassification Loss",
      "body": "True misclassification error counts **`1[y * f(x) < 0]`**—a flat discontinuous staircase whose gradient is **zero almost everywhere (`NP-hard to optimize directly!`)**. **Hinge Loss `max(0, 1 - y * f(x))`** bends diagonally upward at exact slope **`-1`** starting at elbow **`m = +1`**, staying **`>= 0-1` Loss everywhere** (`tight convex upper bound!`) so minimizing Hinge cleanly drives classification errors toward zero!",
      "bulletPoints": [
        "**Elbow Hinge (`m = 1.0`)**: kink point giving Hinge its name (`literally looks like a door hinge!`).",
        "**Margin `m < 0` (`Wrong Class`)**: `Loss = 1 + |m| > 1.0` (`strictly upper-bounds exact 0-1 unit penalty!` ).",
        "**Margin `0 <= m < 1` (`Corridor Slack`)**: `Loss = 1 - m in (0, 1]` (`nudges borderline calls outward!` ).",
        "**Margin `m >= 1` (`Clear Safe`)**: **`Loss = 0.000`** identically!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Comparing Convex Margin Surrogates: Hinge vs. Logistic vs. MSE vs. Perceptron",
      "body": "Compare all four loss shapes over `m = y * f(x)`: **(1) `Perceptron Loss max(0, -m)`** puts elbow at `0` instead of `1` (`admits trivial w = 0 solution & zero safety buffer!` ); **(2) `Logistic Log-Loss ln(1 + e^-m)`** stays strictly `> 0` even at `m = +5` (`every sample pulls gently -> dense models, zero sparsity`!); **(3) `Squared/MSE Loss (1 - m)^2`** blows up quadratically on BOTH extreme outliers AND **over-confident `m = +6` true points (`loss = 25`!)**; **(4) `Hinge Loss`** zeroes safe points cleanly while growing only **linearly (`robust slope 1`!)** on errors!",
      "bulletPoints": [
        "**Hinge vs MSE**: Hinge NEVER punishes well-classified safe points (`m = +6 -> loss = 0`), while MSE wrecks boundaries chasing `y = +-1`!",
        "**Hinge vs Logistic**: Hinge achieves exact **sparse Support Vector gradients (`m >= 1 -> 0`)**, whereas Logistic retains gentle tails everywhere.",
        "**Bounded Linear Outlier Slope (`-1`)**: severe outliers pull weights steadily rather than quadratically exploding!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Subgradient Optimization & Smooth Squared-Hinge Alternatives",
      "body": "Because Hinge has a sharp hinge kink at `m = 1` (`left slope -1, right slope 0`), optimization uses smooth **Subgradient Descent (`Pegasos`)** picking **`grad = 0`** whenever `y_i f_i >= 1` and **`grad = -y_i x_i`** whenever `y_i f_i < 1` (`plus L2 term lambda*w`!). Need clean **L-BFGS / Newton second-order smoothness**? Swap straight to **Squared Hinge `max(0, 1 - m)^2` (`L2-SVM`)** or smooth Huberized Hinge!",
      "bulletPoints": [
        "**Exact Batch Hinge Step**: `active = (y * (X @ w + b)) < 1.0`; `dw = -(X[active].T @ y[active]) / N + lam * w`.",
        "**Squared Hinge `max(0, 1 - m)^2`**: continuous `1st` derivative `-2 * max(0, 1 - m) * y * x` everywhere cleanly (`default loss='squared_hinge' in sklearn LinearSVC`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Standard Hinge Wins vs. Smooth Logistic or Squared Hinge",
      "body": "Deploy **Standard Linear Hinge (`L1-SVM` / `SGDClassifier(loss='hinge')`)** when seeking **sparse margin anchors (`SVs`)**, robustness against moderate label outliers (`bounded linear penalty`), and blazing `Pegasos` primal convergence on big datasets. Pick **Squared Hinge** for fast L-BFGS / dual-coordinate convergence when extreme outliers are absent; pick **Logistic Log-Loss** whenever **calibrated continuous posterior probabilities (`p in (0, 1)`)** are required downstream!",
      "bulletPoints": [
        "Never expect calibrated probabilities directly from raw Hinge models (`must pair with Platt scaling if feeding Bayes Decision Risk!`).",
        "Multi-class extension (**Weston-Watkins / Crammer-Singer Hinge**): `max(0, 1 + max_{k != y} f_k(x) - f_y(x))`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Parking Garage Height Bar (`Zero Trouble Above Clearance, Steady Fine Below`) ",
      "text": "Think of **`1.0`** as safe bridge clearance: any truck clearing `m >= 1.0` inches drives past silently (`Loss = $0`, zero adjustment!). Any car scraping inside **`0 < m < 1.0`** or crashing wrong-way **`m < 0`** pays proportional repair toll **`(1 - m)`** pushing designers to lift clearance cleanly past `1.0`!"
    }
  ],
  "comparisonTable": {
    "title": "Loss Behavior Comparison Across Margin Scores `m = y * f(x)`",
    "headers": [
      "Loss Function",
      "Formula on `m = y*f`",
      "`m = +4.0` (Very Safe)",
      "`m = +0.5` (Inside Gutter)",
      "`m = -3.0` (Bad Outlier)"
    ],
    "rows": [
      [
        "**`0-1` Step Loss**",
        "`1` if `m < 0` else `0`",
        "`0.00` (grad `0`)",
        "`0.00` (`ignores slack!`)",
        "`1.00` (`non-convex!`)"
      ],
      [
        "**Hinge Loss (`L1`)**",
        "`max(0, 1 - m)`",
        "**`0.000` (Sparse `0` grad!)**",
        "`0.500` (pushes out!)",
        "**`4.00`** (`linear robust!`)"
      ],
      [
        "**Squared Hinge (`L2`)**",
        "`max(0, 1 - m)^2`",
        "**`0.000`** (`smooth kink!`)",
        "`0.250`",
        "**`16.00`** (`outlier pull!`)"
      ],
      [
        "**Logistic Log-Loss**",
        "`ln(1 + exp(-m))`",
        "`0.018` (`dense > 0!`)",
        "`0.474`",
        "`3.049` (`linear tail`)"
      ],
      [
        "**MSE / Squared Err**",
        "`(1 - m)^2`",
        "**`9.000` (PUNISHES SAFE!)**",
        "`0.250`",
        "`16.00`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hinge Loss",
      "definition": "Convex upper-bound surrogate max(0, 1 - y * f(x)) zeroed cleanly past margin +1.0 and sloping -1 below +1.0.",
      "relevance": "Defines sparse margin optimization in Linear & Kernel SVMs."
    },
    {
      "term": "Convex Upper Bound",
      "definition": "Smooth/piecewise-linear convex curve sitting >= 0-1 error everywhere, letting gradient optimization safely reduce 0-1 mistakes.",
      "relevance": "Solves computational NP-hardness of discrete 0-1 step loss."
    },
    {
      "term": "Subgradient",
      "definition": "Generalized slope set lying smoothly beneath convex non-differentiable kinks like m = 1 (`valid in [-1, 0]` at exact kink).",
      "relevance": "Powers exact convergence of Pegasos SVM SGD."
    },
    {
      "term": "Squared Hinge Loss",
      "definition": "Smooth L2 margin loss max(0, 1 - m)^2 continuous in first derivative at elbow m = 1.",
      "relevance": "Used as default inside scikit-learn LinearSVC."
    }
  ],
  "studioMode": "hinge_curve",
  "formulas": [
    {
      "name": "Hinge Loss & Subgradient Vector Formula (`y in {-1, +1}`)",
      "equation": "L_hinge(y, f(x)) = max(0, 1 - y * f(x))\ndL / dw = { 0  if y*(w^T x+b) > 1,   -y * x  if y*(w^T x+b) < 1 }",
      "note": "Notice: **ONLY samples with `y*f(x) <= 1` (`Support Vectors!`) appear inside gradient sums**—all safe `m > 1` samples vanish!"
    },
    {
      "name": "Multiclass Crammer-Singer Hinge Generalization (`K >= 3`)",
      "equation": "L_CS(y, f(x)) = max( 0,  1 + max_{k != y} f_k(x) - f_y(x) )",
      "note": "Demands the true class score `f_y(x)` exceed the **strongest runner-up competitor** by at least `+1.0`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Outlier Fragility Test (`MSE vs Hinge Loss` on Confident Points & Outliers)",
      "title": "Why Linear MSE Boundary Collapses Right Into Safe Points While Hinge Stays Centered",
      "detail": "Take cleanly separated points with ONE extra super-confident positive sample at **`x = +25`** (`f = +24`!). MSE computes `(1 - 24)^2 = 529` catastrophic penalty ON A COMPLETELY CORRECT SAMPLE—dragging the regression hyperplane crazily rightward until real borderline points flip wrong! **Hinge Loss scores `max(0, 1 - 24) = 0.000`** cleanly, leaving the optimal corridor completely unmoved!",
      "outcome": "Visually decisive comparison proving why linear regression (`MSE`) shouldn't replace Hinge/Logistic on classification."
    }
  ],
  "pitfalls": [
    "Expecting **Hinge Loss `== 0`** strictly on `0%`-error splits (`inside-margin points with 0 < m < 1 STILL hold positive Hinge Loss up to 1.0!` ).",
    "Using **MSE `(y - f)^2`** for linear classification (`catastrophically punishes far super-confident m = +10 samples!` ).",
    "Forgetting to scale **`y in {0, 1}` -> `{-1, +1}`** cleanly before evaluating `max(0, 1 - y * f)`."
  ],
  "bestPractices": [
    "Pair **Hinge Loss with L2 `lambda ||w||^2`** cleanly—without L2, Hinge still shrinks `w` poorly or fails to pull safe margin outward cleanly (`explained deeply in Topic 5–6!`).",
    "Use **Subgradient Descent (`Pegasos 1/(lambda*t)`)** or `LinearSVC` for `100k+`-row tabular linear training.",
    "Prefer **Logistic Loss** instead of Hinge whenever exact calibrated probability risk matters most."
  ],
  "hintPrompt": "Check sample `x = +20` labeled `y = +1` scoring **`f(x) = +19.0`**: why does **MSE `(y - f)^2`** scream **`324.0` loss** and yank the boundary wrong, whereas **Hinge `max(0, 1 - y*f)`** stays peacefully **`0.000`**?",
  "diagnosticQuestions": [
    {
      "id": "hl4_q1",
      "scenario": "If a binary sample with label y = +1 evaluates raw score f(x) = +0.6, what is its exact Hinge Loss value and classification correctness?",
      "options": [
        {
          "label": "A",
          "text": "Wrong classification; Hinge Loss = 1.6"
        },
        {
          "label": "B",
          "text": "Classified CORRECTLY (+0.6 > 0), yet Hinge Loss = max(0, 1 - 0.6) = 0.40 because it lies inside the +1.0 margin corridor!"
        },
        {
          "label": "C",
          "text": "Classified correctly with zero Hinge Loss"
        },
        {
          "label": "D",
          "text": "Hinge Loss = -0.40"
        }
      ],
      "correct": "B",
      "explanation": "Hinge penalizes every margin under +1.0 even after passing the 0.0 prediction sign."
    },
    {
      "id": "hl4_q2",
      "scenario": "What distinguishes Squared Hinge Loss max(0, 1 - m)^2 from standard Hinge Loss max(0, 1 - m)?",
      "options": [
        {
          "label": "A",
          "text": "Squared Hinge is continuously differentiable at the m = 1 elbow kink yet penalizes severe wrong errors quadratically"
        },
        {
          "label": "B",
          "text": "Squared Hinge never hits zero past m = 1"
        },
        {
          "label": "C",
          "text": "Standard Hinge ignores negative classes"
        },
        {
          "label": "D",
          "text": "Squared Hinge outputs probabilities in (0, 1)"
        }
      ],
      "correct": "A",
      "explanation": "Squaring smooths slope `-2(1 - m)` nicely across m = 1 to 0, while sacrificing linear outlier robustness."
    }
  ],
  "teacherNote": "Demonstrate **Super-Confident Outlier Trap (`MSE boundary wrecking at x=+25` vs `Hinge Loss unmoved 100% accuracy!`)** AND compare **`Hinge`, `Logistic`, `Squared Hinge`, `0-1 Step`** across margins cleanly inside `Topic 4 Lab`!"
};

export default function Topic4() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="hinge_loss_vs_mse_trap_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
