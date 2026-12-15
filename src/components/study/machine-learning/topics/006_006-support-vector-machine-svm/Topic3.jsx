import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic3_files/functional_vs_geometric_margin_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Margin",
  "badgeCategory": "Core Metric • Functional vs. Geometric Street Width",
  "heroSummary": "The **Margin** is the empty perpendicular safety buffer guarding the decision boundary—critical to distinguish **Functional Margin (`y_i(w^T x_i + b)`)** which grows artificially if `w` doubles, from true **Geometric Margin (`y_i(w^T x_i + b) / ||w||`)** yielding total street width **`2 / ||w||`**!",
  "kpis": [
    {
      "label": "Total Street Width",
      "value": "2 / ||w||_2",
      "sub": "Gap between -1 & +1 curbs"
    },
    {
      "label": "Geometric Margin",
      "value": "y_i(w^T x_i + b)/||w||",
      "sub": "True physical Euclidean distance"
    },
    {
      "label": "Functional Margin",
      "value": "y_i(w^T x_i + b)",
      "sub": "Unnormalized algebraic score (>= 1)"
    },
    {
      "label": "Canonical Anchor",
      "value": "gamma_hat = 1",
      "sub": "Nearest SVs pinned strictly at +-1"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Functional Margin vs. True Geometric Margin (`Division by ||w||`)",
      "body": "Suppose `(w, b)` predicts `y_i(w^T x_i + b) = +2`. Doubling `(2w, 2b)` makes Functional Margin jump artificially from `+2 -> +4` even though the dividing wall didn't move one millimeter! Dividing cleanly by **`||w||_2`** restores the true scale-invariant **Geometric Margin**!",
      "bulletPoints": [
        "**Functional Margin** `gamma_hat_i = y_i(w^T x_i + b)` -> sensitive to weight scale; positive iff correctly classified.",
        "**Geometric Margin** `gamma_i = gamma_hat_i / ||w||_2` -> true Euclidean ruler distance from `x_i` to hyperplane.",
        "**Half-Margin (`M / 2`)**: shortest geometric margin across ALL training rows `min_i gamma_i`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Deriving Exact Street Width `M = 2 / ||w||` in 3 Lines!",
      "body": "Pin canonical scale so closest positive SV `x^+` sits at `w^T x^+ + b = +1` and negative SV `x^-` sits at `w^T x^- + b = -1`. Subtracting them gives **`w^T(x^+ - x^-) = 2`**. Projecting `(x^+ - x^-)` onto unit normal **`w / ||w||`** instantly proves **`Width = (w / ||w||)^T (x^+ - x^-) = 2 / ||w||`**!",
      "bulletPoints": [
        "Left half-street (`f=0` to `f=-1`): thickness **`1 / ||w||`**.",
        "Right half-street (`f=0` to `f=+1`): thickness **`1 / ||w||`**.",
        "Combined empty highway width: **`1/||w|| + 1/||w|| = 2 / ||w||`**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Converting Max `2 / ||w||` Into Convex Min `0.5 ||w||^2`",
      "body": "Maximizing fraction `2 / ||w||` directly is mathematically ugly/non-convex. Taking its reciprocal and squaring (`minimizing 0.5 ||w||^2` subject to `y_i(w^T x_i + b) >= 1`) converts geometry into a smooth **convex quadratic bowl** solvable reliably anywhere!",
      "bulletPoints": [
        "Minimizing `0.5 ||w||^2` yields the EXACT same argmin as maximizing `2 / ||w||` (`since ||w|| > 0`).",
        "Factor `0.5` cancels cleanly with power `2` upon differentiating gradient -> `∇(0.5 ||w||^2) = w`!",
        "In Soft-Margin SVM, Hinge slack measures normalized encroachment inside the street (`1 - gamma_hat_i`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Interpreting Large vs. Collapsed Margins in Diagnostics",
      "body": "Track both **`2 / ||w||`** AND fraction of points violating `y_i(w^T x_i + b) < 1`: healthy generalization shows comfortably wide normalized street (`under scaled X`) without crowding > 50% of training rows into the gutter.",
      "bulletPoints": [
        "Tiny `2 / ||w||` (`giant ||w||`) under huge `C`: model squeezed brutally between close outliers -> Overfitting!",
        "Wide `2 / ||w||` (`tiny ||w||`) under tiny `C`: model ignores borderline classes -> High-Bias Underfitting!",
        "Cross-validated `C` balances empty street width against genuine margin errors."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Zooming a Paper Ruler (`Functional`) vs. Real Centimeters (`Geometric`)",
      "text": "Printing the same map at 2x magnification doubles the numeric coordinate ticks (`Functional Margin`), yet the real-world highway width stays identical in meters (`Geometric Margin`)!"
    },
    {
      "title": "Two Equal Curbs Flanking the Center Line",
      "text": "Think of symmetric highway gutters: `1 / ||w||` clearance to the east curb + `1 / ||w||` clearance to the west curb = exact total safe width `2 / ||w||`."
    }
  ],
  "comparisonTable": {
    "title": "Functional vs. Geometric Margin Side-by-Side",
    "headers": [
      "Property",
      "Functional Margin `y_i(w^T x_i + b)`",
      "Geometric Margin `y_i(w^T x_i + b) / ||w||_2`"
    ],
    "rows": [
      [
        "Formula",
        "`y_i (w^T x_i + b)`",
        "**`y_i (w^T x_i + b) / ||w||_2`**"
      ],
      [
        "Scale Invariance `(k*w, k*b)`",
        "**Scales artificially by `k`!**",
        "**100% Scale-Invariant** (`k` cancels!)"
      ],
      [
        "Canonical Value on Tightest SV",
        "Pinned arbitrarily to **`+1.0`**",
        "True Euclidean half-width **`1 / ||w||_2`**"
      ],
      [
        "Negative Value Meaning",
        "Misclassified (`opposite side of f=0`)",
        "Exact physical distance INSIDE wrong territory"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Functional Margin",
      "definition": "Unnormalized product `y_i(w^T x_i + b)` measuring correct sign + confidence scaling with `||w||`.",
      "relevance": "Must equal `>= 1` outside street."
    },
    {
      "term": "Geometric Margin",
      "definition": "Scale-invariant Euclidean distance `y_i(w^T x_i + b) / ||w||_2` from point to plane.",
      "relevance": "True physical clearance."
    },
    {
      "term": "Total Street Width (`2 / ||w||`)",
      "definition": "Distance separating positive gutter `f = +1` from negative gutter `f = -1`.",
      "relevance": "The exact quantity SVM maximizes."
    },
    {
      "term": "Margin Violation",
      "definition": "Condition `0 <= y_i(w^T x_i + b) < 1` (`inside street`) or `< 0` (`wrong side`).",
      "relevance": "Incurs non-zero Hinge slack penalty."
    },
    {
      "term": "Half-Margin (`1 / ||w||`)",
      "definition": "Geometric distance from dividing plane `f=0` to either gutter curb `f = ±1`.",
      "relevance": "Often denoted `gamma` in textbooks."
    },
    {
      "term": "Margin Bounds (VC)",
      "definition": "Theorem proving test error improves inversely with squared normalized margin `(R / gamma)^2`.",
      "relevance": "Explains SVM immunity to curse of dim."
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Three-Line Margin Width Derivation",
      "equation": "w^T x^+ + b = +1,  w^T x^- + b = -1  ==>  w^T (x^+ - x^-) = 2  ==>  Width = (w / ||w||)^T (x^+ - x^-) = 2 / ||w||",
      "note": "Classic derivation requested verbatim in university ML & GATE exams!"
    },
    {
      "name": "Equivalent Smooth Convex Primal Minimization",
      "equation": "max (2 / ||w||)   <===>   min (1/2) ||w||_2^2",
      "note": "Subject to canonical separation constraints `y_i (w^T x_i + b) >= 1`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing Two Valid Separators Numerically",
      "title": "Model A `(||w||=2)` vs. Model B `(||w||=0.5)` on Same Canonical Points",
      "detail": "Both classifiers achieve 100% accuracy and pin their closest training dots cleanly to `|w^T x + b| = 1`. Model A spans street width `2 / 2 = 1.0` unit; Model B spans `2 / 0.5 = 4.0` units!",
      "outcome": "Model B survives 4x stronger test noise perturbations before misclassifying."
    },
    {
      "domain": "Functional vs. Geometric Trap Under Rescaling",
      "title": "Why Naive Hinge Minimizers Can't Just Shrink `||w|| -> 0` Unchecked",
      "detail": "If Hinge had no `>= 1` canonical target (just `y_i(w^T x_i + b) >= 0`), `w` could collapse or explode without meaning. Pinning gutter height strictly at `±1` locks `2/||w||` directly to `||w||`.",
      "outcome": "Scale `1` establishes meaningful physical clearance calibration."
    }
  ],
  "pitfalls": [
    "Quoting `1 / ||w||` when asked for **Total Margin Width** between opposite curbs (`that's HALF-margin! Total width is 2 / ||w||`).",
    "Comparing Functional Margin values (`e.g. f=12 vs f=3`) across models trained with different `||w||` without dividing by `||w||` first!",
    "Measuring margin across unscaled raw units (`e.g. meters vs millimeters` distorts Euclidean norm completely)."
  ],
  "bestPractices": [
    "State clearly in answers whether `gamma` means **Half-Margin (`1 / ||w||`)** or **Full Street Width (`2 / ||w||`)**.",
    "Standardize inputs (`zero mean, unit variance`) before optimizing Euclidean margin `||w||_2`.",
    "Inspect geometric margin distribution histogram (`y_i(w^T x_i + b)/||w||`) on validation sets to detect outlier cramping."
  ],
  "hintPrompt": "Suppose Model A has `w = (3, 4), b = -5` and hits closest SV at `(2, 2)` (`y=+1`), while Model B multiplies everything by 3 (`w=(9,12), b=-15`). Calculate both Functional and Geometric margins at `(2, 2)`!",
  "diagnosticQuestions": [
    {
      "id": "svm3_q1",
      "scenario": "If canonical SVM weights are w = (0.6, 0.8), what is the exact total margin street width between f = +1 and f = -1?",
      "options": [
        {
          "label": "A",
          "text": "1.0 unit"
        },
        {
          "label": "B",
          "text": "2.0 units (since ||w|| = 1.0 and width = 2 / ||w||)"
        },
        {
          "label": "C",
          "text": "0.5 units"
        },
        {
          "label": "D",
          "text": "1.4 units"
        }
      ],
      "correct": "B",
      "explanation": "||w|| = sqrt(0.6^2 + 0.8^2) = 1.0; total street width between +1 and -1 gutters = 2 / 1.0 = 2.0."
    },
    {
      "id": "svm3_q2",
      "scenario": "You multiply w and b by positive constant k = 5 cleanly. What happens to Functional Margin vs Geometric Margin?",
      "options": [
        {
          "label": "A",
          "text": "Functional Margin jumps 5x; Geometric Margin remains 100% invariant"
        },
        {
          "label": "B",
          "text": "Both increase 5x"
        },
        {
          "label": "C",
          "text": "Both stay invariant"
        },
        {
          "label": "D",
          "text": "Geometric Margin shrinks 5x"
        }
      ],
      "correct": "A",
      "explanation": "Functional y(kw^T x + kb) multiplies by k, whereas Geometric divides by ||kw|| = k||w||, cancelling k cleanly."
    }
  ],
  "labFileName": "functional_vs_geometric_margin_lab.py",
  "teacherNote": "Have students compute **`||w|| = sqrt(w_1^2 + w_2^2)`** and **`2 / ||w||`** numerically from raw weights! Remember the classic exam trick: doubling `(w, b)` multiplies Functional Margin by `2` while leaving Geometric Margin unchanged."
};

export default function Topic3() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
