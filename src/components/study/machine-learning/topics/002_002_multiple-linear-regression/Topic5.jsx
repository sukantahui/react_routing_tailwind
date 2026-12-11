import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic5_files/training_a_multiple_regression_model_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Training a multiple regression model",
  "badgeCategory": "Estimation • Exact Solvers vs Gradient Descent",
  "heroSummary": "Training an MLR model estimates vector β̂ across p features from training rows using either direct linear-algebra solvers (Normal Equations / QR / SVD in O(np² + p³)) or iterative Batch/SGD Gradient Descent (O(k·np)) paired with feature scaling and strict train/test leakage guards.",
  "kpis": [
    {
      "label": "Direct Complexity",
      "value": "O(np² + p³)",
      "sub": "Closed-form QR / Cholesky"
    },
    {
      "label": "GD Complexity",
      "value": "O(k · n · p)",
      "sub": "Scales well when p > 10,000"
    },
    {
      "label": "Scaling Rule",
      "value": "Fit Scaler on Train",
      "sub": "Never fit on test data!"
    },
    {
      "label": "NumPy / Sklearn",
      "value": "SVD (`lstsq`)",
      "sub": "Handles near-collinear X safely"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens During Multiple Regression Training?",
      "body": "Training takes cleaned matrix X_train and target y_train, computes optimal parameters (b0, b1..bp) minimizing MSE_train, and freezes those parameters without touching X_test or y_test."
    },
    {
      "heading": "Why Does Direct Solving Beat Gradient Descent for Small p, Yet Lose for Massive p?",
      "body": "Solving (X^T X)^{-1} costs O(p³) operations. For p = 10 features, 10³ = 1,000 ops takes microseconds exactly. For p = 50,000 text features, 50,000³ = 1.25×10¹⁴ flops crashes RAM — where Gradient Descent O(k·np) wins effortlessly!"
    },
    {
      "heading": "How Does Feature Standardization Supercharge Gradient Descent?",
      "body": "Without scaling, X₁ ∈ [500..2000] vs X₂ ∈ [1..5] stretches the MSE cost surface into an ultra-narrow trench causing zig-zagging divergence. Z-scaling (`z_j = (x_j - μ_j) / σ_j`) makes contour lines round so GD drops straight to minimum!"
    },
    {
      "heading": "When Do Pipeline Guards Stop Data Leakage?",
      "body": "Wrap imputation, one-hot encoding, standardization, and LinearRegression inside one training pipeline: fit statistics ONLY on `train` fold, then `transform()` validation/test folds."
    }
  ],
  "metaphors": [
    {
      "icon": "🏔️",
      "title": "Round Bowl vs Narrow Canyon (Feature Scaling)",
      "text": "Think of walking down into a smooth circular crater (scaled features) vs descending a mile-wide canyon 1 foot across (unscaled SqFt vs Bedrooms) — scaling turns endless zig-zagging into a straight downhill stroll."
    },
    {
      "icon": "🚁",
      "title": "Precision Helicopter (SVD) vs Trail Runner (SGD)",
      "text": "Exact SVD drops directly onto the unique solution in 1 step when features are under a few thousand; Gradient Descent scales to millions of features."
    },
    {
      "icon": "🔒",
      "title": "Sealed Exam Envelope (Train/Test Separation)",
      "text": "Computing feature means across the whole dataset BEFORE splitting peeks into test exam questions; scaler parameters must belong strictly to training records."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Solver Method",
      "Exactness & Runtime",
      "Requires Feature Scaling?",
      "Best Choice When"
    ],
    "rows": [
      [
        "Normal Eqns (X^T X)^{-1} X^T y",
        "Exact, O(np² + p³)",
        "No mathematically, yes numerically for extreme scales",
        "Small/medium p (< 2,000), invertible columns"
      ],
      [
        "QR / SVD (`np.linalg.lstsq`)",
        "Exact & numerically superior, O(np²)",
        "Optional (very stable)",
        "Default sklearn/SciPy production OLS"
      ],
      [
        "Batch / Mini-batch Gradient Descent",
        "Approximate (converges arbitrarily close), O(k·np)",
        "Yes — essential for fast convergence!",
        "Huge n and huge p (> 10,000 features)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Condition Number κ(X)",
      "definition": "Ratio of largest to smallest singular value measuring column stretch and near-collinearity.",
      "relevance": "High κ slows Gradient Descent drastically and forces SVD/QR over naive X^T X inversion."
    },
    {
      "term": "Z-Score Pipeline (`StandardScaler`)",
      "definition": "Computing training μ_j and σ_j per predictor column and mapping z = (x - μ_j) / σ_j.",
      "relevance": "Unifies gradient magnitudes across mixed-scale predictors like SqFt and BHK."
    },
    {
      "term": "Vectorized Gradient Update",
      "definition": "β ← β + (2α/n) · X^T (y - Xβ) simultaneously updating ALL p+1 parameters in one loop step.",
      "relevance": "Clean vectorized rule bridging classical statistics to neural net training loops."
    },
    {
      "term": "Zero Test Leakage",
      "definition": "Strictly keeping X_test / y_test unseen during imputation, dummy dictionary creation, scaling, and OLS fitting.",
      "relevance": "Maintains honest out-of-sample RMSE benchmarking."
    }
  ],
  "studioMode": "training_prediction_matrix",
  "formulas": [
    {
      "name": "Vectorized MSE Gradient wrt Parameter Vector β",
      "equation": "∇_β MSE(β) = -(2 / n) · X^T (y - X·β)",
      "notes": "Updating β ← β - α·∇_β MSE steps directly down the convex hyperplane error surface."
    },
    {
      "name": "Scaling Recovery Back to Raw Units",
      "equation": "b_j = w_j / σ_j   |   b0 = w0 - Σ_{j=1..p} (w_j · μ_j / σ_j)",
      "notes": "Lets you train fast on scaled z_j columns and publish user-friendly raw-unit equations!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata PropTech Model Pipeline",
      "title": "Preventing Divergence on Unscaled SqFt + BHK + Age",
      "detail": "Debangshu observed raw Gradient Descent overflow on unscaled `[1250 sqft, 3 BHK, 5 yrs]` at α = 0.01. Adding training-only z-scaling allowed α = 0.1 to match exact Gaussian-elimination coefficients cleanly in 120 epochs."
    },
    {
      "location": "Durgapur Industrial Sensor Forecast",
      "title": "Chasing Down Subtle Scaler Data Leakage",
      "detail": "Computing mean/SD before train-test split subtly understated test error on volatile sensor peaks; fitting scaler solely on 80% training splits produced true deployable RMSE."
    }
  ],
  "pitfalls": [
    "Calling `scaler.fit_transform(X_all)` BEFORE `train_test_split` — classic data leakage.",
    "Passing unscaled raw features `[Area=1500, BHK=3]` to `Gradient Descent` with standard learning rates like 0.01.",
    "Inverting `X^T X` directly via naive formulas when duplicate columns exist instead of rank-safe SVD / QR."
  ],
  "bestPractices": [
    "Fit all preprocessors (`Imputer`, `OneHotEncoder`, `StandardScaler`) exclusively inside `X_train`.",
    "Use `LinearRegression()` (LAPACK `dgelsd` SVD) whenever n, p fit cleanly in RAM; move to `SGDRegressor` for massive streaming scale.",
    "Log both Train RMSE and Held-out Test RMSE (or K-fold CV RMSE) after every fit."
  ],
  "hintPrompt": "Notice direct Normal Equations cost O(np² + p³). If you double dataset rows n (10k -> 20k) at fixed p=5 vs double features p (5k -> 10k) at fixed n=10k, which explodes runtime far faster?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why does `sklearn.linear_model.LinearRegression` solve OLS via SVD (`scipy.linalg.lstsq`) under the hood instead of literally inverting (X^T X)^{-1}?",
      "options": [
        {
          "label": "A",
          "text": "SVD avoids squaring condition number κ → κ² and degrades gracefully when columns correlate closely"
        },
        {
          "label": "B",
          "text": "SVD ignores intercept terms"
        },
        {
          "label": "C",
          "text": "Because Normal Equations require tuning learning rate α"
        },
        {
          "label": "D",
          "text": "Inverting X^T X yields L1 regression"
        }
      ],
      "correct": "A",
      "explanation": "Forming X^T X squares ill-conditioning and blows up precision loss on near-collinear columns; SVD stays stable at κ."
    },
    {
      "id": 2,
      "scenario": "Which workflow order prevents feature-scaling data leakage properly?",
      "options": [
        {
          "label": "A",
          "text": "Split Train/Test first -> fit Scaler on Train -> transform Train & Test -> fit MLR on Train -> score Test"
        },
        {
          "label": "B",
          "text": "Scale entire dataset -> Split Train/Test -> fit MLR -> score Test"
        },
        {
          "label": "C",
          "text": "Fit MLR on all data -> check RMSE on Test slice"
        },
        {
          "label": "D",
          "text": "Scale only Test features"
        }
      ],
      "correct": "A",
      "explanation": "Every statistic (mean, SD, dummies, weights) must originate strictly from training splits."
    }
  ],
  "labFileName": "training_a_multiple_regression_model_lab.py",
  "teacherNote": "Have students run `training_a_multiple_regression_model_lab.py` watching vectorized Gradient Descent converge epoch-by-epoch straight onto the exact Gaussian-elimination parameter vector!"
};

export default function Topic5() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
