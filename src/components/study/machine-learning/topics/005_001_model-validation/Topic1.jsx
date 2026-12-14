import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic1_files/generalization_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Generalization",
  "badgeCategory": "Core Theory • Out-of-Sample Predictive Capacity & Bias-Variance",
  "heroSummary": "Generalization is a trained model's ability to make accurate, consistent predictions on previously unseen examples drawn from the same underlying data-generating distribution—balancing Underfitting (excess Bias from rigid hypotheses) against Overfitting (excess Variance from memorizing training noise).",
  "kpis": [
    {
      "label": "Definition",
      "value": "Seen -> Unseen Skill",
      "sub": "Performance on new draws"
    },
    {
      "label": "Underfit Pole",
      "value": "High Bias",
      "sub": "Misses real signal curve"
    },
    {
      "label": "Overfit Pole",
      "value": "High Variance",
      "sub": "Fits transient sample noise"
    },
    {
      "label": "Best Indicator",
      "value": "Small Val-Train Gap",
      "sub": "At peak validation score"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Generalization Actually Mean Mathematically?",
      "body": "Suppose reality generates samples (X, y) ~ D(X, y). Generalization means our hypothesis f_hat learned strictly from a finite training sample S achieves low expected error E_{(X,y)~D}[L(y, f_hat(X))] on fresh draws outside S."
    },
    {
      "heading": "Why Do Simple vs Complex Models Fail Differently?",
      "body": "Ultra-simple models (high bias) underfit because they cannot bend toward genuine non-linear trends—causing equally high error on Train and Val. Ultra-flexible models (high variance) wiggle around noisy sample fluctuations—driving Train error to 0 while Test error jumps!"
    },
    {
      "heading": "How Do Regularization & More Data Improve Generalization?",
      "body": "Regularization (L2 ridge, max_depth, min_samples_leaf) shrinks hypothesis variance smoothly. Gathering larger clean training samples reduces variance as well, narrowing the Train-Test generalization gap—provided the model isn't bias-bound."
    },
    {
      "heading": "When Can Generalization Break Despite Perfect Validation Inside D?",
      "body": "When deployment data comes from a shifted distribution D_new != D_train (Covariate Shift, Concept Drift, or Domain Shift such as summer data predicting winter demand)."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Dartboard Bias vs Variance",
      "text": "High Bias = tightly clustered darts missing the bullseye; High Variance = scattered darts sprayed widely around it; Great Generalization = tight cluster dead center!"
    },
    {
      "icon": "🧥",
      "title": "Tailored Suit vs Shrink-Wrap",
      "text": "Shrink-wrap molds around every temporary wrinkle on Day 1 and tears if you breathe (Overfit); a crisp tailored cut fits comfortably across movements (Generalizes)."
    },
    {
      "icon": "📈",
      "title": "Signal-vs-Noise Separation",
      "text": "A valid hypothesis traces the smooth seasonal demand curve (Signal) while ignoring one random rainy Tuesday dip (Noise)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Regime",
      "Train Error",
      "Unseen Test Error",
      "Visual Cause & Remediation"
    ],
    "rows": [
      [
        "Underfitting (High Bias)",
        "High",
        "High (Tight Parity)",
        "Model too simple -> Raise depth/degree, add engineered features, cut regularization"
      ],
      [
        "Sweet Spot (Good Generalization)",
        "Low",
        "Low (Tight Gap)",
        "Matches true complexity -> Keep tuned regularization, deploy cleanly"
      ],
      [
        "Overfitting (High Variance)",
        "Near Zero",
        "Much Higher (Wide Gap)",
        "Memorizes sample noise -> Prune/regularize, gather more rows, simplify features"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Generalization Error (Gap)",
      "definition": "Difference between out-of-sample expected loss and empirical training loss.",
      "relevance": "Direct quantitative measure of how much performance survives unseen exposure."
    },
    {
      "term": "Inductive Bias",
      "definition": "Assumptions built into a learning algorithm (linearity in Logistic Regression, axis boxes in CART) favoring certain solutions.",
      "relevance": "Explains why matching algorithm family to problem geometry unlocks strong generalization."
    },
    {
      "term": "Bias-Variance Tradeoff",
      "definition": "MSE decomposes cleanly into Bias^2 + Variance + Irreducible Noise sigma^2.",
      "relevance": "Guides tuning model flexibility without chasing irreducible randomness."
    },
    {
      "term": "Occam's Razor Principle",
      "definition": "Among competing hypotheses explaining observations comparably well, prefer the simpler hypothesis.",
      "relevance": "Simpler tuned models carry tighter statistical generalization bounds."
    }
  ],
  "studioMode": "generalization",
  "formulas": [
    {
      "name": "Expected Squared Error Decomposition",
      "equation": "E[(y - f_hat(x))^2] = Bias[f_hat(x)]^2 + Var[f_hat(x)] + sigma_noise^2",
      "notes": "Irreducible noise sigma^2 sets the absolute floor no ML model can cross without better sensors."
    },
    {
      "name": "Generalization Gap",
      "equation": "GenGap(f_hat) = E_test[Loss] - E_train[Loss]",
      "notes": "Shrinks cleanly as training size N grows or excess capacity is regularized."
    },
    {
      "name": "Sample Complexity Scaling Trend",
      "equation": "Variance_estimation ~ O( capacity / N_train )",
      "notes": "Doubling training sample diversity stabilizes high-variance estimators roughly linearly."
    },
    {
      "name": "Effective Capacity Control",
      "equation": "Minimize_theta [ L_train(theta) + lambda * Complexity(theta) ]",
      "notes": "Penalizing complexity prevents fitting isolated training jitter."
    }
  ],
  "caseStudies": [
    {
      "location": "Durgapur Steel Furnace Control",
      "title": "Degree-12 Polynomial Curve Crashed Between Sensors",
      "detail": "Polynomial degree 12 interpolated 15 calibration points to 0.0 error yet oscillated wildly by +/-40C between readings; switching to Degree 2 cut test RMSE by 78%."
    },
    {
      "location": "Bengaluru E-Commerce Recommendations",
      "title": "High-Bias Linear Baseline Improved via Interactions",
      "detail": "Plain linear predictor plateaued identically at 72% Train & 71% Val; unlocking nonlinear GBDT interactions lifted unseen generalization smoothly to 86%."
    },
    {
      "location": "Siliguri Tea Harvest Forecaster",
      "title": "Adding 4 Years of Diverse Monsoon Records",
      "detail": "Expanding N_train from 1 year (drought year only) to 5 varied seasons stabilized variance and dropped cross-year error gap by half."
    },
    {
      "location": "Financial Quant Backtesting",
      "title": "Chasing Backtest Noise Across 1,000 Strategies",
      "detail": "Testing 1,000 rules without out-of-sample walk-forward check selected pure lucky coincidences whose live Sharpe collapsed to zero."
    }
  ],
  "pitfalls": [
    "Assuming lowering training error toward zero automatically improves test performance.",
    "Deploying ultra-complex degrees/depths on small datasets (N < 200).",
    "Assuming extra training rows will fix a rigid High-Bias linear fit on nonlinear data.",
    "Evaluating generalization solely under clean artificial conditions omitting domain drift."
  ],
  "bestPractices": [
    "Plot complexity/validation curves comparing Train vs CV score across capacity settings.",
    "Regularize aggressively (`L2`, `ccp_alpha`, `min_samples_leaf`, `dropout`) until validation peaks.",
    "Verify data diversity matches real deployment target demographics/seasons (`D_train ≈ D_prod`).",
    "Enforce Occam's razor when two models tie within CV fold standard error."
  ],
  "hintPrompt": "Drag the Model Complexity slider in the simulator below from Level 1 to Level 10—watch Training Accuracy hit 100% while Validation peaks at Level 5 and crashes past Level 7!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A linear house-price regressor achieves Train R2 = 0.61 and Test R2 = 0.60 across 50,000 homes. Will collecting 500,000 more identical rows cure the 0.60 plateau?",
      "options": [
        {
          "label": "A",
          "text": "No—identical Train & Test plateaus indicate High Bias (underfitting); add richer features or a non-linear model instead."
        },
        {
          "label": "B",
          "text": "Yes—collecting 10x rows always pushes every linear model above R2 = 0.95."
        },
        {
          "label": "C",
          "text": "Reduce training sample count to 50 rows so variance increases."
        },
        {
          "label": "D",
          "text": "Increase L2 ridge penalty lambda to 10,000."
        }
      ],
      "correct": "A",
      "explanation": "Additional data cures High Variance, not High Bias where Train & Val already converged together at low performance."
    },
    {
      "id": 2,
      "scenario": "Which MSE component cannot be reduced by switching algorithms or training longer on fixed observed features?",
      "options": [
        {
          "label": "A",
          "text": "Squared Bias"
        },
        {
          "label": "B",
          "text": "Estimator Variance"
        },
        {
          "label": "C",
          "text": "Irreducible Error (Bayes noise sigma^2)"
        },
        {
          "label": "D",
          "text": "Generalization Gap"
        }
      ],
      "correct": "C",
      "explanation": "Irreducible randomness reflects unmeasured variables/label noise inherent in D(X, y)."
    }
  ],
  "labFileName": "generalization_lab.py",
  "teacherNote": "Generalization IS the ultimate goal of Machine Learning—not memorizing yesterday's CSV! Always ask whether a change improves unseen predictions or merely bends closer to training noise."
};

export default function Topic1() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
