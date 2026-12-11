import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic10_files/fitting_a_regression_line_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Fitting a regression line",
  "badgeCategory": "Workflow • Analytical & Iterative Fitting",
  "heroSummary": "Fitting a regression line is the end-to-end engineering workflow: inspect & clean data, compute centered sums (S_xx, S_xy) or run Gradient Descent, solve (b0, b1), validate via residuals and held-out test metrics, and record the final model.",
  "kpis": [
    {
      "label": "S_xx Sum",
      "value": "Σ(x_i - x̄)²",
      "sub": "Predictor spread"
    },
    {
      "label": "S_xy Sum",
      "value": "Σ(x_i - x̄)(y_i - ȳ)",
      "sub": "Cross-deviation"
    },
    {
      "label": "Closed Complexity",
      "value": "O(n)",
      "sub": "Single-pass SLR calculation"
    },
    {
      "label": "Alternative",
      "value": "Gradient Descent",
      "sub": "Iterative update rule"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does 'Fitting' Mean?",
      "body": "Fitting solves for optimal numerical parameters (b0, b1) from observed training pairs {(x_i, y_i)}, turning an abstract equation Y = β0 + β1·X + ε into a concrete predictor ŷ = b0 + b1·X."
    },
    {
      "heading": "Why Learn Both Closed-Form and Gradient Descent Fitting?",
      "body": "Closed-form S_xy / S_xx gives exact O(n) precision in one step for Simple Linear Regression, while Gradient Descent generalizes cleanly to huge streaming datasets and deep architectures where Normal Equations grow costly."
    },
    {
      "heading": "How Do You Execute Step-by-Step Pen-and-Paper Fitting?",
      "body": "1) Compute x̄ and ȳ. 2) Form columns (x - x̄), (y - ȳ), (x - x̄)², and (x - x̄)(y - ȳ). 3) Sum columns to get S_xx and S_xy. 4) Divide b1 = S_xy / S_xx. 5) Solve b0 = ȳ - b1·x̄. 6) Verify at centroid."
    },
    {
      "heading": "When Must Fitting Happen Strictly on Training Data Only?",
      "body": "Always fit (b0, b1) exclusively using training rows; never let validation/test targets influence slope calculation, or test metrics become artificially optimistic."
    }
  ],
  "metaphors": [
    {
      "icon": "🛠️",
      "title": "Tailoring Before Wearing",
      "text": "Training/fitting measures the customer (training rows) and cuts the pattern (b0, b1). Test evaluation checks how well that finished suit fits a new occasion."
    },
    {
      "icon": "⛰️",
      "title": "Helicopter Drop vs Hiking Downhill",
      "text": "Closed-form OLS lands by helicopter straight onto the valley floor (b0*, b1*); Gradient Descent hikes step-by-step down the steepest slope until flat."
    },
    {
      "icon": "🧮",
      "title": "Five-Column Exam Ledger",
      "text": "In college exams, computing x̄ and ȳ first keeps deviation numbers small and clean, slashing arithmetic mistakes compared to giant raw x² sums."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Fitting Method",
      "Runtime / Behavior",
      "Feature Scaling Needed?",
      "Best When"
    ],
    "rows": [
      [
        "Centered Analytical OLS (S_xy/S_xx)",
        "Exact in 1 pass O(n)",
        "No — scale invariant",
        "Always preferred for SLR!"
      ],
      [
        "Raw Normal Sums (Σxy, Σx²)",
        "Exact in 1 pass O(n)",
        "Sensitive if large offsets",
        "Pen-and-paper when means aren't round"
      ],
      [
        "Batch Gradient Descent",
        "Iterative O(k·n)",
        "Yes — standardize X for fast convergence",
        "Streaming / huge high-dim datasets"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Centered Sums (S_xx, S_xy, S_yy)",
      "definition": "Sums of squares and cross-products around sample means (x̄, ȳ).",
      "relevance": "Yields slope b1 = S_xy / S_xx, R² = S_xy² / (S_xx · S_yy), and SSE = S_yy - b1·S_xy."
    },
    {
      "term": "Gradient Descent Update",
      "definition": "Iterative adjustment b ← b - α·∇MSE stepping downhill along loss surface.",
      "relevance": "Foundational optimization engine connecting SLR directly to Neural Networks."
    },
    {
      "term": "Learning Rate (α)",
      "definition": "Step-size multiplier in Gradient Descent.",
      "relevance": "Too small creeps slowly; too large overshoots the bowl walls and diverges!"
    },
    {
      "term": "Train/Test Split Discipline",
      "definition": "Separating data into fit set (learn b0, b1) and hold-out test set (score error honestly).",
      "relevance": "Prevents memorization bias and confirms true generalization."
    }
  ],
  "studioMode": "slope_intercept_ols",
  "formulas": [
    {
      "name": "Five-Line Complete SLR Fitting Recipe",
      "equation": "x̄=Σx/n, ȳ=Σy/n  |  b1 = S_xy / S_xx  |  b0 = ȳ - b1·x̄",
      "notes": "Single-pass Welford/two-pass deviation implementation takes microseconds even on 100,000 rows."
    },
    {
      "name": "Gradient Descent Partial Updates (MSE)",
      "equation": "b0 ← b0 + α·(2/n)Σ(y_i - ŷ_i)  |  b1 ← b1 + α·(2/n)Σx_i(y_i - ŷ_i)",
      "notes": "Notice signs: subtracting negative gradient adds +α·(2/n)Σx_i·e_i."
    }
  ],
  "caseStudies": [
    {
      "location": "Howrah Engineering Lab",
      "title": "Reconciling Gradient Descent with Exact Normal Solution",
      "detail": "Swadeep standardized predictors (z = (x - x̄)/s_x) before running Gradient Descent for 300 epochs and observed (b0, b1) converge to 6 decimal places of the exact closed-form S_xy/S_xx answer."
    },
    {
      "location": "Barrackpore Tuition Center",
      "title": "Train/Test Verification on Monthly Fees & Study Hours",
      "detail": "Fitting on 12 cohorts and evaluating on 4 held-out students kept RMSE within 0.4 marks between train (3.1) and test (3.5), proving zero overfitting."
    }
  ],
  "pitfalls": [
    "Using raw Gradient Descent on unstandardized X ∈ [1000, 2000] with α = 0.01, causing immediate numerical overflow (NaN)!",
    "Computing S_xx wrongly as (Σ(x - x̄))² (which is ALWAYS 0!) instead of Σ((x - x̄)²).",
    "Fitting parameters across the combined dataset before splitting out test data."
  ],
  "bestPractices": [
    "Use S_xy / S_xx centered analytical OLS as your default SLR fitter in Python/NumPy.",
    "If implementing Gradient Descent for learning or huge multi-feature scale, ALWAYS z-standardize X first.",
    "Double-check intermediate exam arithmetic using Σ(x - x̄) = 0 and Σ(y - ȳ) = 0 before computing products."
  ],
  "hintPrompt": "A student writes `sxx = sum(x - mx for x in xs) ** 2` in Python instead of `sum((x - mx) ** 2 for x in xs)`. What value does `sxx` return, and why does Python immediately throw ZeroDivisionError?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You are fitting ŷ = b0 + b1·x by hand for 5 points whose means are exact integers: x̄ = 4, ȳ = 20. Which tabular approach reduces arithmetic mistakes most?",
      "options": [
        {
          "label": "A",
          "text": "Compute deviations (x - 4) and (y - 20) first, verifying both deviation columns sum to 0 before squaring"
        },
        {
          "label": "B",
          "text": "Multiply raw x² and xy directly without checking sums"
        },
        {
          "label": "C",
          "text": "Guess slope arbitrarily and skip calculating x̄"
        },
        {
          "label": "D",
          "text": "Drop two points to get 3 points"
        }
      ],
      "correct": "A",
      "explanation": "Deviation-centered tables yield tiny integers and include built-in checksums Σ(x - x̄) = 0 and Σ(y - ȳ) = 0."
    },
    {
      "id": 2,
      "scenario": "Why did Batch Gradient Descent explode to NaN on X = [1500, 1800, 2200] when learning rate α = 0.001?",
      "options": [
        {
          "label": "A",
          "text": "Large unscaled x_i² makes gradient steps proportional to x² (~4,000,000), overshooting stability bounds"
        },
        {
          "label": "B",
          "text": "Gradient Descent cannot fit positive slopes"
        },
        {
          "label": "C",
          "text": "Intercept b0 must be frozen at zero"
        },
        {
          "label": "D",
          "text": "3 data points cannot run gradient updates"
        }
      ],
      "correct": "A",
      "explanation": "Standardizing X so Var(X)=1 keeps Hessian curvature well-conditioned so moderate α like 0.05 converges smoothly."
    }
  ],
  "labFileName": "fitting_a_regression_line_lab.py",
  "teacherNote": "Comparing closed-form OLS against standardized Gradient Descent in Python lets students appreciate both classical statistics AND deep-learning optimization inside a single 40-line script."
};

export default function Topic10() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
