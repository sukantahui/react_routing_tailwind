import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic8_files/ordinary_least_squares_basic_intuition_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Ordinary Least Squares (basic intuition)",
  "badgeCategory": "Optimization Objective • Error Squaring",
  "heroSummary": "Ordinary Least Squares (OLS) chooses the exact slope and intercept that minimize the sum of squared vertical residuals SSE = Σ(y_i - ŷ_i)². Squaring errors avoids cancellation, magnifies big mistakes quadratically, and unlocks smooth calculus closed-form solutions.",
  "kpis": [
    {
      "label": "Loss Function",
      "value": "SSE = Σ(y_i - ŷ_i)²",
      "sub": "Sum of Squared Errors"
    },
    {
      "label": "Why Squared?",
      "value": "Sign-free + Convex",
      "sub": "Unique global minimum"
    },
    {
      "label": "Optimality Proof",
      "value": "BLUE",
      "sub": "Gauss-Markov Best Linear Unbiased"
    },
    {
      "label": "Outlier Effect",
      "value": "Quadratic Pull",
      "sub": "2× error → 4× penalty"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Ordinary Least Squares (OLS)?",
      "body": "Discovered independently by Legendre (1805) and Gauss (1809) to track celestial orbits, OLS finds the line making the total area of squared vertical boxes drawn between points and the line as small as possible."
    },
    {
      "heading": "Why Minimize Squares Instead of Raw Errors or Absolute Values?",
      "body": "Raw sum Σe_i cancels positives against negatives so terrible lines score zero! Absolute error Σ|e_i| has a sharp kink at zero lacking smooth derivatives. Squaring e_i² removes signs, penalizes big blunders heavily, and forms a smooth convex bowl."
    },
    {
      "heading": "How Does Convexity Guarantee the Best Answer?",
      "body": "Viewed in 3D space (b0, b1, SSE), SSE forms an upward parabola bowl with a single lowest basin — zero local minima traps exist, unlike neural networks."
    },
    {
      "heading": "When Can OLS Be Misled?",
      "body": "Because errors are squared, doubling a mistake quadruples its penalty (and 10× error = 100× penalty!). Single extreme anomalies yank the OLS line aggressively unless inspected or handled."
    }
  ],
  "metaphors": [
    {
      "icon": "🟦",
      "title": "Tightest Total Square Carpet",
      "text": "Attach a literal geometric square whose side is the vertical error |y_i - ŷ_i| at every point. OLS rotates and slides the line until the combined area of all squares hits its minimum."
    },
    {
      "icon": "🥣",
      "title": "Smooth Soup Bowl Minimum",
      "text": "Drop a marble anywhere inside the SSE(b0, b1) bowl — it rolls straight to one unique bottom point without getting stuck on bumps."
    },
    {
      "icon": "🔔",
      "title": "Zero-Tolerance for Big Misses",
      "text": "Two moderate errors of 3 (3² + 3² = 18) beat one zero error paired with one big miss of 6 (0² + 6² = 36) — OLS prefers steady small errors over giant spikes."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Criterion",
      "Sum of Errors Σe_i",
      "Least Absolute Σ|e_i| (L1)",
      "Ordinary Least Squares Σe_i² (L2)"
    ],
    "rows": [
      [
        "Handles + and - Cancellation?",
        "No — cancels to 0!",
        "Yes (via |·|)",
        "Yes (via squaring)"
      ],
      [
        "Differentiable Everywhere?",
        "Yes (linear)",
        "No — sharp cusp at e_i = 0",
        "Yes — smooth C^∞ bowl"
      ],
      [
        "Closed-Form SLR Formula?",
        "No unique line",
        "No — requires iterative LP",
        "Yes — exact algebraic formula"
      ],
      [
        "Sensitivity to Outliers",
        "Unbounded",
        "Robust (linear penalty)",
        "High (quadratic penalty)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Residual Sum of Squares (SSE / RSS)",
      "definition": "Total squared vertical error Σ(y_i - ŷ_i)² minimized by OLS.",
      "relevance": "Minimizing SSE minimizes Mean Squared Error (MSE = SSE/n) identically since n is constant."
    },
    {
      "term": "Convexity",
      "definition": "Bowl-shaped property ensuring any local minimum of SSE is automatically the unique global minimum.",
      "relevance": "Guarantees both Calculus Normal Equations and Gradient Descent reach the exact same solution."
    },
    {
      "term": "BLUE (Best Linear Unbiased Estimator)",
      "definition": "Gauss-Markov guarantee that OLS has minimum sampling variance among unbiased linear estimators.",
      "relevance": "Theoretical pillar defending OLS across statistics, engineering, and econometrics."
    },
    {
      "term": "Quadratic Outlier Penalty",
      "definition": "Fact that an error 5× larger contributes 25× weight to SSE.",
      "relevance": "Explains both why OLS aligns smoothly with normal noise and why bad typos distort it severely."
    }
  ],
  "studioMode": "slope_intercept_ols",
  "formulas": [
    {
      "name": "OLS Minimization Objective",
      "equation": "(b0, b1) = argmin_{b0, b1}  Σ_{i=1..n} (y_i - b0 - b1·x_i)²",
      "notes": "Dividing by n or 2n gives MSE without changing the minimizing (b0, b1)."
    },
    {
      "name": "Equivalence of Calculus Minimum & Gradient Descent Equilibrium",
      "equation": "∂SSE/∂b0 = -2Σe_i = 0   |   ∂SSE/∂b1 = -2Σx_i·e_i = 0",
      "notes": "Both derivatives vanish precisely where residual balance and torque balance hold."
    }
  ],
  "caseStudies": [
    {
      "location": "Haldia Delivery Cost Study",
      "title": "Why (0, 6) Error Loses to (3, 3) Under OLS",
      "detail": "Comparing two candidate lines on test deliveries: Line A achieves errors [0, 6] (SSE = 36), whereas Line B achieves [3, 3] (SSE = 18). OLS decisively favors Line B's balanced consistency."
    },
    {
      "location": "Barrackpore Tuition Typo Experiment",
      "title": "What One Extra Zero Does to OLS",
      "detail": "Tuhina accidentally typed ₹55,000 instead of ₹5,500 on one student fee row; SSE penalty jumped 100×, tilting the OLS line noticeably until the typo was corrected."
    }
  ],
  "pitfalls": [
    "Thinking OLS minimizes perpendicular (shortest Euclidean) distance to the line — OLS strictly minimizes VERTICAL distance along Y!",
    "Confusing L1 (Least Absolute Deviations) with OLS (L2 Squared Deviations).",
    "Running Gradient Descent with too big a learning rate on unscaled OLS and assuming OLS itself diverged (exact closed form never diverges!)."
  ],
  "bestPractices": [
    "Visualize vertical residual squares conceptually to understand why large gaps dominate.",
    "Compare OLS against median/MAE error if severe outliers exist and cannot be cleaned.",
    "Use closed-form Normal Equations for SLR whenever n fits comfortably in memory, as it requires zero hyperparameter tuning (no learning rate)."
  ],
  "hintPrompt": "Suppose an error vector for Line P is [-2, +2] and for Line Q is [-100, +100]. Both give Σe_i = 0! What are their SSE values, and why does squaring solve the cancellation illusion immediately?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why does OLS minimize vertical squared distance (y_i - ŷ_i)² rather than shortest perpendicular distance?",
      "options": [
        {
          "label": "A",
          "text": "Because the goal is minimizing prediction error in dependent target Y given known X"
        },
        {
          "label": "B",
          "text": "Because perpendicular distance has no formula"
        },
        {
          "label": "C",
          "text": "Because perpendicular distance ignores negative slopes"
        },
        {
          "label": "D",
          "text": "Because OLS always rotates axes by 45 degrees"
        }
      ],
      "correct": "A",
      "explanation": "Perpendicular distance treats X and Y symmetrically (PCA/TLS), whereas regression specifically predicts Y from known X."
    },
    {
      "id": 2,
      "scenario": "Why does OLS square residuals instead of taking Σ|y_i - ŷ_i|?",
      "options": [
        {
          "label": "A",
          "text": "Squaring yields smooth differentiability, unique closed-form Normal Equations, and stronger penalty on big mistakes"
        },
        {
          "label": "B",
          "text": "Squaring makes errors smaller than 1 become bigger"
        },
        {
          "label": "C",
          "text": "Absolute values still cancel positives with negatives"
        },
        {
          "label": "D",
          "text": "Python lacks an abs() function"
        }
      ],
      "correct": "A",
      "explanation": "Squaring removes signs smoothly with continuous derivatives, producing a strictly convex objective with closed-form solution."
    }
  ],
  "labFileName": "ordinary_least_squares_basic_intuition_lab.py",
  "teacherNote": "Show the classic 'Squares of Residuals' geometric animation inside SlrVisualizers (`slope_intercept_ols` mode) and slide b1 manually away from OLS — students see total square area expand visually in real time."
};

export default function Topic8() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
