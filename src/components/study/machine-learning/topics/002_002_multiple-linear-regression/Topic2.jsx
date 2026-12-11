import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic2_files/multiple_regression_equation_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Multiple regression equation",
  "badgeCategory": "Algebra & Matrix Form • Population vs Sample",
  "heroSummary": "The multiple regression equation scales cleanly from scalar summation ŷ = b0 + b1·x₁ + ... + bp·x_p to the compact vectorized form y = Xβ + ε, where one matrix line captures any number of features simultaneously.",
  "kpis": [
    {
      "label": "Population Form",
      "value": "Y = β0 + Σβ_j X_j + ε",
      "sub": "Vectorized: y = Xβ + ε"
    },
    {
      "label": "Fitted Equation",
      "value": "ŷ = b0 + Σb_j x_j",
      "sub": "Vectorized: ŷ = X·b"
    },
    {
      "label": "Vector Size",
      "value": "b ∈ ℝ^{p+1}",
      "sub": "One parameter column"
    },
    {
      "label": "Hyperplane Pivot",
      "value": "(x̄₁..x̄_p, ȳ)",
      "sub": "Passes through sample centroid"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Multiple Regression Equation?",
      "body": "Written algebraically as ŷ = b0 + b1·x₁ + b2·x₂ + ... + bp·x_p, and in matrix notation as ŷ = X·b (with y = Xβ + ε for the true population data-generating rule)."
    },
    {
      "heading": "Why Learn Vectorized Matrix Form y = Xβ + ε?",
      "body": "Scalar formulas expand quadratically as p increases: 2 variables give 3 normal equations, 10 variables give 11 ugly coupled equations! Matrix algebra compresses ALL p variables into two clean lines: X^T X b = X^T y."
    },
    {
      "heading": "How Does the Centroid Property Generalize?",
      "body": "Just as SLR passes through (x̄, ȳ), every fitted MLR hyperplane with an intercept passes directly through the multi-dimensional sample center (x̄₁, x̄₂, ..., x̄_p, ȳ): plug in every feature mean and you recover ȳ exactly!"
    },
    {
      "heading": "When Must Every Equation State Feature Domains?",
      "body": "State both the algebraic equation AND the multidimensional feature ranges over which training points were sampled (e.g., 850–1750 sq ft and 2–4 BHK) so users do not evaluate invalid corners."
    }
  ],
  "metaphors": [
    {
      "icon": "🧾",
      "title": "Multi-Line Itemized Invoice",
      "text": "Total Rent = Fixed Maintenance (b0) + Carpet Charge (b1 · SqFt) + Extra Bedroom Wing (b2 · BHK) — one additive itemized equation combining separate factors cleanly."
    },
    {
      "icon": "📦",
      "title": "Matrix Packing Container (X·b)",
      "text": "Writing X·b packs 50 predictors as tightly into a shipping container as 2 predictors, keeping code and math identical for p = 2 or p = 200."
    },
    {
      "icon": "🎯",
      "title": "Center-of-Gravity Plane Pin",
      "text": "The multi-dimensional plane tilts cleanly across (x̄₁, x̄₂, ..., x̄_p, ȳ) so average errors cancel to zero and every feature column stays orthogonal to residuals."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Component",
      "Scalar Notation",
      "Matrix Notation (n rows, p features)"
    ],
    "rows": [
      [
        "Population Target Vector",
        "y_i = β0 + Σ_{j=1..p} β_j x_{ij} + ε_i",
        "y = X·β + ε   (y ∈ ℝ^n, X ∈ ℝ^{n×(p+1)})"
      ],
      [
        "Parameter Vector",
        "(b0, b1, ..., bp)",
        "b  (or β̂) ∈ ℝ^{(p+1)×1}"
      ],
      [
        "Fitted Predictions",
        "ŷ_i = b0 + b1·x_{i1} + ... + bp·x_{ip}",
        "ŷ = X·b"
      ],
      [
        "Residual Vector",
        "e_i = y_i - ŷ_i",
        "e = y - X·b"
      ],
      [
        "Normal Equations System",
        "p + 1 coupled scalar equations",
        "X^T X · b = X^T y"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Vectorized Dot Product (w^T x + b0)",
      "definition": "Inner product summing each weight times its feature coordinate plus bias b0.",
      "relevance": "Core linear neural-layer building block identical to MLR's prediction rule."
    },
    {
      "term": "Orthogonality Condition (X^T e = 0)",
      "definition": "Every column of X (the constant 1 vector AND every feature X_j) has zero inner product with residual vector e.",
      "relevance": "Guarantees Σe_i = 0 AND Σx_{ij}·e_i = 0 simultaneously for all predictors j = 1..p."
    },
    {
      "term": "Gram Matrix (X^T X)",
      "definition": "Symmetric square (p+1)×(p+1) matrix holding sums of squares and cross-products across all predictors.",
      "relevance": "Invertibility of X^T X decides immediately whether OLS weights are unique."
    },
    {
      "term": "Residual Degrees of Freedom",
      "definition": "n - (p + 1) remaining independent dimensions after fitting all p+1 weights.",
      "relevance": "Shrinks as features are added."
    }
  ],
  "studioMode": "hyperplane_intro",
  "formulas": [
    {
      "name": "Vectorized Normal Equations & Closed-Form Solution",
      "equation": "X^T X · β̂ = X^T y   ==>   β̂ = (X^T X)^{-1} X^T y",
      "notes": "Valid whenever predictors have full column rank (no exact collinearity / Dummy Trap)."
    },
    {
      "name": "Multi-Dimensional Centroid Identity",
      "equation": "ȳ = b0 + b1·x̄₁ + b2·x̄₂ + ... + bp·x̄_p",
      "notes": "Instant verification check: plug sample feature means into your fitted equation and check output equals ȳ!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Analytics",
      "title": "Verifying Orthogonality Across 3 Columns Simultaneously",
      "detail": "Fitting Marks = b0 + b1·Hours + b2·Attendance yielded Σe_i = 0, Σ(Hours·e_i) = 0, AND Σ(Attendance·e_i) = 0 simultaneously to floating-point machine precision 10⁻¹⁴."
    },
    {
      "location": "Salt Lake IT Compensation Grid",
      "title": "Compressing 4 Predictors Into One Vector Form",
      "detail": "Modeling CTC from Experience, Projects, Algo_Score, and Is_Masters reduced seamlessly to `X @ beta` in vectorized array notation."
    }
  ],
  "pitfalls": [
    "Writing matrix dimensions backwards (multiplying (p+1)×n by (p+1)×1 instead of X(n×(p+1)) · β((p+1)×1)).",
    "Forgetting the leading column of 1s inside X when deriving `X^T X` in code, accidentally forcing b0 = 0!",
    "Assuming Σ(X_j · e) = 0 means X_j doesn't matter — orthogonality only means zero *leftover* correlation remained unexplained after fitting!"
  ],
  "bestPractices": [
    "Always prepend `1.0` explicitly as column 0 of X (or handle centering via `ȳ - b^T x̄`) when coding solvers.",
    "Audit fitted weights with TWO fast checks: (1) plug feature means to recover ȳ, and (2) verify `max|X^T e| < 1e-9`.",
    "Double-check dimensions on every matrix product: `(n × k) @ (k × m) -> (n × m)`."
  ],
  "hintPrompt": "If ŷ = 10 + 2x₁ + 5x₂ fits a dataset whose feature means are x̄₁ = 4 and x̄₂ = 3, what MUST sample mean ȳ equal?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In vectorized OLS regression y = X·β + ε with n = 50 observations and p = 4 features (plus intercept), what are the exact dimensions of matrix (X^T X)?",
      "options": [
        {
          "label": "A",
          "text": "5 × 5 symmetric square matrix"
        },
        {
          "label": "B",
          "text": "50 × 50 matrix"
        },
        {
          "label": "C",
          "text": "4 × 4 matrix"
        },
        {
          "label": "D",
          "text": "50 × 5 matrix"
        }
      ],
      "correct": "A",
      "explanation": "X is 50 × 5 (p+1 columns), so X^T X has shape (5 × 50) × (50 × 5) = 5 × 5."
    },
    {
      "id": 2,
      "scenario": "Which algebraic identity always holds true when fitting OLS with an intercept across p predictors?",
      "options": [
        {
          "label": "A",
          "text": "Residual vector e satisfies Σe_i = 0 AND Σx_{ij}·e_i = 0 for every predictor j = 1..p"
        },
        {
          "label": "B",
          "text": "Every residual e_i equals zero"
        },
        {
          "label": "C",
          "text": "All coefficients b_j sum to 1"
        },
        {
          "label": "D",
          "text": "b0 equals ȳ regardless of slopes"
        }
      ],
      "correct": "A",
      "explanation": "First-order condition X^T(y - Xb) = 0 sets inner product of residuals against 1 and every X_j column to 0."
    }
  ],
  "labFileName": "multiple_regression_equation_lab.py",
  "teacherNote": "Have students trace matrix dimensions `(50×5)^T (50×5) -> (5×5)` aloud together: matrix dimension fluency removes half the intimidation of multi-feature regression."
};

export default function Topic2() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
