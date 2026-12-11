import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic3_files/mean_squared_error_mse_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Mean Squared Error (MSE)",
  "badgeCategory": "L2 Metric • Smooth Convexity & Big-Error Penalty",
  "heroSummary": "Mean Squared Error (MSE = (1/n)Σ(y_i - ŷ_i)²) averages squared prediction errors. Squaring yields smooth everywhere-differentiable convexity powering OLS Normal Equations and Gradient Descent, while aggressively punishing large blunders — at the cost of squared output units and heavy outlier sensitivity.",
  "kpis": [
    {
      "label": "Formula",
      "value": "(1/n) · Σ(y_i - ŷ_i)²",
      "sub": "Average squared error"
    },
    {
      "label": "Units Hazard",
      "value": "Squared (₹², marks²)",
      "sub": "Hard to read directly"
    },
    {
      "label": "Outlier Effect",
      "value": "Quadratic (k²)",
      "sub": "10× miss = 100× weight"
    },
    {
      "label": "Optimal Constant",
      "value": "Sample Mean ȳ",
      "sub": "Minimizes Σ(y - c)²"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Mean Squared Error (MSE)?",
      "body": "MSE computes (y_i - ŷ_i)² for every point, punishing larger deviations disproportionately more than tiny ones, and averages across n observations."
    },
    {
      "heading": "Why Do Almost All Linear Optimization Engines Train on MSE?",
      "body": "Because f(e) = e² is smooth, continuously differentiable everywhere (derivative 2e), and strictly convex in parameters β — unlocking exact Normal Equations and smooth Gradient Descent convergence!"
    },
    {
      "heading": "How Do Squared Units Confuse Business Listeners?",
      "body": "If flat prices are in ₹ Lakhs, an MSE of `16.0` is actually `16.0 (₹ Lakhs)²` — NOT ₹16 Lakhs error! Taking sqrt(16) = ₹4 Lakhs (RMSE) restores natural readable units."
    },
    {
      "heading": "When Is MSE Dangerous Without Cleaning?",
      "body": "A single typo (₹500L instead of ₹50L -> e = 450) creates e² = 202,500, hijacking MSE completely over thousands of clean observations."
    }
  ],
  "metaphors": [
    {
      "icon": "💥",
      "title": "Quadratic Speeding Fine System",
      "text": "Under MSE, going 2× over speed pays 4× fine; going 10× over pays 100× fine — fiercely discouraging reckless outlier misses."
    },
    {
      "icon": "🥣",
      "title": "Frictionless Marble Bowl",
      "text": "Unlike MAE's sharp V-trough bottom, MSE creates a smooth parabolic bowl with zero corners so gradients glide smoothly down to optimal β̂."
    },
    {
      "icon": "📐",
      "title": "Area vs Side Length",
      "text": "Quoting room carpet area in sq ft (MSE) works great for math formulas, while buyers visualize room width in feet (RMSE)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Aspect",
      "MSE Behavior",
      "Practical Takeaway"
    ],
    "rows": [
      [
        "Units",
        "Target Units SQUARED (e.g., ₹²)",
        "Do NOT quote raw MSE as ₹ error in executive slides"
      ],
      [
        "Derivative at e = 0",
        "Smooth: d(e²)/de = 2e → 0 cleanly",
        "Preferred training loss for OLS & Neural Regressors"
      ],
      [
        "Relative Error Weight",
        "e = 10 weighs 100× more than e = 1",
        "Punishes variance spikes strongly over uniform tiny errors"
      ],
      [
        "Optimal Constant Guess",
        "Sample Mean ȳ",
        "Directly connects MSE to Variance & R²"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Squared Units Distortion",
      "definition": "Dimension mismatch where MSE outputs (₹ Lakhs)² or (Marks)² rather than ₹ Lakhs or Marks.",
      "relevance": "Primary reason RMSE takes the square root immediately afterward for reporting."
    },
    {
      "term": "MSE Variance Identity (Residual Variance)",
      "definition": "When unbiased (MBE = 0), MSE equals error variance + bias².",
      "relevance": "Bridges ML error evaluation directly to classical mathematical statistics."
    },
    {
      "term": "Gaussian MLE Equivalence",
      "definition": "Minimizing MSE corresponds strictly to Maximum Likelihood Estimation under Normal noise N(0, σ²).",
      "relevance": "Explains deep theoretical ubiquity of L2 squared loss."
    },
    {
      "term": "SSE vs MSE vs s_e²",
      "definition": "SSE = Σe²; MSE = SSE/n (prediction metric); Residual Variance s_e² = SSE/(n - p - 1) (unbiased noise estimator).",
      "relevance": "Watch denominators `n` vs `n - p - 1` carefully in exams and code!"
    }
  ],
  "studioMode": "metric_comparison",
  "formulas": [
    {
      "name": "Mean Squared Error (Evaluation Definition)",
      "equation": "MSE = (1 / n) · Σ_{i=1..n} (y_i - ŷ_i)²",
      "notes": "Divides SSE cleanly by sample count n (on test splits, ALWAYS divide by test count n_test)."
    },
    {
      "name": "MSE = Bias² + Error Variance Identity",
      "equation": "MSE = (MBE)² + (1/n)·Σ(e_i - ē)²",
      "notes": "Proves MSE simultaneously penalizes BOTH systematic drift (MBE²) AND random scatter spread!"
    }
  ],
  "caseStudies": [
    {
      "location": "Durgapur Power Plant Load Monitoring",
      "title": "Why Grid Operators Prefer L2 Quadratic Penalties",
      "detail": "Missing peak electricity load by +400 MW causes substation blackouts, far worse than four mild ±100 MW ripples. Squaring errors cleanly penalizes (400)² = 160,000 vs 4×(100)² = 40,000."
    },
    {
      "location": "Howrah Student Lab Mistake",
      "title": "Mistaking MSE = 25 (marks²) for 25 Marks Miss",
      "detail": "Swadeep saw MSE = 25 on his marks model and panicked thinking errors averaged 25 marks; Sukanta Hui reminded him MSE is squared — actual RMSE was only sqrt(25) = 5 marks!"
    }
  ],
  "pitfalls": [
    "Reporting 'Mean Squared Error = ₹9.0 Lakhs' instead of '9.0 (₹ Lakhs)²' (always fix units via RMSE!).",
    "Letting uncleaned data-entry zeros/typos stay in datasets evaluated by MSE without outlier checks.",
    "Confusing evaluation MSE (`SSE / n`) with unbiased ANOVA noise MSE (`SSE / (n - p - 1)`)."
  ],
  "bestPractices": [
    "Use MSE internally for optimization gradients, hyperparameter loss curves, and Bias-Variance theory — then convert to RMSE for human reporting.",
    "Verify `MSE_model < Var(Y)` cleanly (which guarantees R² > 0).",
    "Inspect top 3 individual `(y_i - ŷ_i)²` rows if MSE surges unexpectedly — often a single corrupted row accounts for 90% of MSE!"
  ],
  "hintPrompt": "Suppose 4 rows give errors [2, 2, 2, 2] (`MSE = 4`) while another model gets [0, 0, 0, 8]. Both have identical MAE = 2! What is MSE of the second model, and why did MSE flip by 4×?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Residuals for 5 test homes (in ₹ Lakhs) are [1, -2, 3, -1, 4]. Compute test MSE accurately with units:",
      "options": [
        {
          "label": "A",
          "text": "6.2 (₹ Lakhs)²"
        },
        {
          "label": "B",
          "text": "2.2 ₹ Lakhs"
        },
        {
          "label": "C",
          "text": "31.0 (₹ Lakhs)²"
        },
        {
          "label": "D",
          "text": "1.0 ₹ Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "(1² + (-2)² + 3² + (-1)² + 4²) / 5 = (1 + 4 + 9 + 1 + 16) / 5 = 31 / 5 = 6.2 (₹ Lakhs)²."
    },
    {
      "id": 2,
      "scenario": "Why is MSE used far more often as a training loss function than MAE inside closed-form and neural regressors?",
      "options": [
        {
          "label": "A",
          "text": "MSE is strictly convex and smoothly differentiable everywhere (gradient 2e) with closed-form Normal Equations"
        },
        {
          "label": "B",
          "text": "MSE ignores outliers completely"
        },
        {
          "label": "C",
          "text": "MSE stays in linear target units"
        },
        {
          "label": "D",
          "text": "MAE cannot be computed on floats"
        }
      ],
      "correct": "A",
      "explanation": "Smooth continuous first and second derivatives make L2 loss exceptionally fast and stable to minimize."
    }
  ],
  "labFileName": "mean_squared_error_mse_lab.py",
  "teacherNote": "Always catch students if anyone reads `MSE = 9` as '9 rupees off' — drilling `(units)²` avoids one of the most frequent interview blunders in regression!"
};

export default function Topic3() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
