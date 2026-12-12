import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic8_files/training_logistic_regression_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Training Logistic Regression",
  "badgeCategory": "Optimization • Log Loss, MLE & Gradient Descent",
  "heroSummary": "Logistic Regression cannot use closed-form OLS equations — instead it minimizes convex Binary Cross-Entropy (Log Loss) derived from Maximum Likelihood Estimation (MLE). Master why MSE creates non-convex traps with Sigmoid, why Log Loss cancels Sigmoid's vanishing derivative cleanly, and how Gradient Descent & L-BFGS update weights.",
  "kpis": [
    {
      "label": "Loss Function",
      "value": "Binary Log-Loss",
      "sub": "-[y ln(p) + (1-y) ln(1-p)]"
    },
    {
      "label": "Loss Surface",
      "value": "Strictly Convex",
      "sub": "Single global minimum guaranteed"
    },
    {
      "label": "Clean Gradient",
      "value": "(1/N) Xᵀ (p - y)",
      "sub": "Matches linear residual form!"
    },
    {
      "label": "Opt Method",
      "value": "GD / L-BFGS",
      "sub": "Iterative convergence (no Normal Eq)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens When You Train Logistic Regression?",
      "body": "Training searches for optimal weights w and bias b minimizing average Binary Cross-Entropy (Log Loss) across all N training examples, optionally adding L2/L1 regularization penalties."
    },
    {
      "heading": "Why Can't We Train Sigmoid With Mean Squared Error (MSE)?",
      "body": "Squaring σ(w·x + b) produces a non-convex wavy surface with flat plateaus and local wrinkles where gradient descent gets stuck when confident errors saturate σ'(z) -> 0."
    },
    {
      "heading": "How Does MLE Derive Binary Cross-Entropy & Its Gradient?",
      "body": "Maximizing product likelihood Π p_i^y_i (1-p_i)^(1-y_i) and taking negative log yields Log-Loss J(w) = -(1/N) Σ [y_i ln(p_i) + (1-y_i) ln(1-p_i)]. Differentiating cancels σ'(z) magically, yielding crisp gradient ∂J/∂w = (1/N) Σ (p_i - y_i) x_i!"
    },
    {
      "heading": "When Should You Tune Learning Rate, `max_iter`, or Solvers?",
      "body": "In custom Gradient Descent, scale features first and pick stable learning rate η (0.05–0.5). In scikit-learn, `lbfgs` converges smoothly on small/medium datasets while `saga` handles huge datasets and L1 penalties."
    }
  ],
  "metaphors": [
    {
      "icon": "🥣",
      "title": "Single Smooth Marble Bowl (Convexity)",
      "text": "Because Log Loss forms one smooth bowl with zero fake dips, a marble rolled from ANY starting weight ends cleanly at the exact same lowest point."
    },
    {
      "icon": "⚠️",
      "title": "Exponentially Loud Mistake Siren",
      "text": "MSE taps your shoulder softly when confident errors occur; -ln(p) blasts an infinitely loud siren as wrong confidence approaches 0%, forcing huge immediate correction!"
    },
    {
      "icon": "📉",
      "title": "Identical Error Form as Linear Regression",
      "text": "Look at `(p_i - y_i) * x_i` vs OLS `(ŷ_i - y_i) * x_i`! The gradient looks almost identical — except `p_i` passed through Sigmoid first."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Criterion",
      "MSE + Sigmoid (Broken)",
      "Binary Log-Loss + Sigmoid (Standard)"
    ],
    "rows": [
      [
        "Surface Geometry",
        "Non-convex (flat traps / local bumps)",
        "Strictly convex single global minimum"
      ],
      [
        "Penalty on Confident Mistake (y=1, p=0.01)",
        "Bounded max (1 - 0.01)² = 0.98",
        "-ln(0.01) = 4.61 -> grows -> ∞ as p->0"
      ],
      [
        "Gradient wrt z",
        "2(p - y) · p(1-p) (vanishes at tails!)",
        "Simply (p - y) cleanly! Never vanishes on big error!"
      ],
      [
        "Statistical Foundation",
        "Gaussian error heuristic (wrong for {0,1})",
        "Exact Bernoulli Maximum Likelihood Estimation (MLE)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Binary Cross-Entropy (Log Loss)",
      "definition": "Convex loss J = -(1/N) Σ [y ln(p) + (1-y) ln(1-p)] punishing wrong confidence logarithmically.",
      "relevance": "Primary objective optimized during Logistic Regression training."
    },
    {
      "term": "Maximum Likelihood Estimation (MLE)",
      "definition": "Statistical principle picking parameters w maximizing the probability of having observed actual dataset labels y.",
      "relevance": "Minimizing negative log-likelihood equals Log Loss identically."
    },
    {
      "term": "L-BFGS Solver",
      "definition": "Quasi-Newton second-order optimizer estimating curvature automatically to converge far faster than plain Gradient Descent.",
      "relevance": "Default scikit-learn solver for Logistic Regression."
    },
    {
      "term": "L2 Regularized Cost",
      "definition": "Adds (λ/2)||w||² to Log Loss (do NOT penalize intercept b!) preventing weight blowup on separable features.",
      "relevance": "Standard safeguard in real sklearn training."
    }
  ],
  "studioMode": "log_loss_gd",
  "formulas": [
    {
      "name": "Binary Cross-Entropy (Log Loss) Objective",
      "equation": "J(w, b) = -(1/N) Σ_{i=1}^N [ y_i ln(p_i) + (1 - y_i) ln(1 - p_i) ]  +  (λ/2N)||w||²",
      "notes": "Notice bias b is conventionally excluded from ||w||² regularization penalty."
    },
    {
      "name": "Vectorized Gradient Descent Update Rule",
      "equation": "w ← w - η · ( (1/N) X^T (p - y) + (λ/N) w )   |   b ← b - η · (1/N) Σ (p - y)",
      "notes": "Clean cancellation leaves error (p - y) scaled directly by features X!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Compute Lab",
      "title": "10x Faster Convergence via StandardScaler + GD",
      "detail": "When Tuhina trained gradient descent on raw Income (`₹40,000`) and Hours (`5`), unscaled weights bounced wildly at `η=0.01`. Standardizing both inputs dropped Log Loss from `0.69` to `0.18` in 80 steps."
    },
    {
      "location": "Kolkata Telecom Churn Team",
      "title": "Solving Separable Infinite Weight Drift With L2",
      "detail": "Swadeep noticed pure gradient descent ran 5,000 steps without shrinking loss difference because two classes separated cleanly. Adding `λ = 0.05` anchored finite weights cleanly."
    }
  ],
  "pitfalls": [
    "Penalizing bias intercept `b` inside L2 regularization — breaks prior calibration!",
    "Leaving unscaled features in Gradient Descent -> oscillating zig-zag or NaN overflow.",
    "Using too large a learning rate `η` causing loss to climb or `math.log(0)` crash without epsilon probability clipping."
  ],
  "bestPractices": [
    "Initialize weights `w = 0, b = 0` cleanly (since Log Loss is convex, zero init starts cleanly at p = 0.5 -> Loss = ln(2) ≈ 0.693).",
    "Clamp predicted `p` inside `[1e-15, 1 - 1e-15]` strictly before evaluating `math.log(p)`.",
    "Track training loss at every epoch to verify strict monotonic decay under small learning rate."
  ],
  "hintPrompt": "Starting Gradient Descent with all weights w = 0 and bias b = 0 predicts p = 0.50 on every row. What is the exact starting Binary Cross-Entropy loss at p = 0.50 (regardless of whether y=0 or y=1)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For an observation with actual label y = 1, your classifier predicts probability p = 0.99 vs another sample with y = 1, p = 0.01. How does Binary Log-Loss behave?",
      "options": [
        {
          "label": "A",
          "text": "p=0.99 pays tiny loss ~0.01; p=0.01 pays huge loss ~4.61 forcing strong weight correction"
        },
        {
          "label": "B",
          "text": "Both pay equal MSE ~0.5"
        },
        {
          "label": "C",
          "text": "p=0.01 pays zero loss"
        },
        {
          "label": "D",
          "text": "Log Loss flips negative"
        }
      ],
      "correct": "A",
      "explanation": "-ln(0.99) = 0.010, whereas -ln(0.01) = 4.605!"
    },
    {
      "id": 2,
      "scenario": "Why do we NEVER compute MSE `(y - sigmoid(z))^2` to train Logistic Regression via gradient descent?",
      "options": [
        {
          "label": "A",
          "text": "Composing squaring with Sigmoid produces a non-convex surface where saturation slows learning"
        },
        {
          "label": "B",
          "text": "MSE cannot handle floating-point numbers"
        },
        {
          "label": "C",
          "text": "MSE only works for multiclass labels"
        },
        {
          "label": "D",
          "text": "Log-loss executes fewer loops"
        }
      ],
      "correct": "A",
      "explanation": "Non-convexity + Sigmoid derivative vanishing causes MSE training to stall."
    }
  ],
  "labFileName": "training_logistic_regression_lab.py",
  "teacherNote": "Check your starting Log Loss first! With weights at zero predicting p=0.50, initial loss MUST equal ~0.6931 on any binary cohort. If it fails to descend smoothly below 0.693, check learning rate sign and probability clamping."
};

export default function Topic8() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
