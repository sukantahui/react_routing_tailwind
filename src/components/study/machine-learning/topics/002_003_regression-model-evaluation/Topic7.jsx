import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic7_files/training_error_and_testing_error_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Training error and testing error",
  "badgeCategory": "Generalization • Underfitting vs Overfitting U-Curve",
  "heroSummary": "Training error measures how tightly a model memorizes seen records; testing error measures how accurately it predicts brand-new unseen data. While adding features or polynomial degrees always drives training error downward, testing error traces a classic U-shaped curve diagnosing Underfitting vs Overfitting.",
  "kpis": [
    {
      "label": "Training Error",
      "value": "Monotonic Down",
      "sub": "Never trusts alone!"
    },
    {
      "label": "Testing Error",
      "value": "U-Shaped Curve",
      "sub": "True generalization judge"
    },
    {
      "label": "Underfit Zone",
      "value": "Both High",
      "sub": "High Bias (too simple)"
    },
    {
      "label": "Overfit Zone",
      "value": "Train << Test",
      "sub": "High Variance (memorized)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Differentiates Training Error From Testing Error?",
      "body": "Training error evaluates (y_i - ŷ_i) on the exact same observations used to solve parameters β̂. Testing error freezes β̂ cleanly and measures errors on a separate held-out evaluation split kept locked away during training and preprocessing."
    },
    {
      "heading": "Why Does Training Error ALWAYS Favor Over-Complex Models?",
      "body": "Every extra feature or polynomial degree X^k gives OLS additional freedom to chase random quirks in the training sample — guaranteed never to increase training SSE! By degree d = n - 1, training error hits literally 0.00 while test error explodes!"
    },
    {
      "heading": "How Do Underfitting and Overfitting Look Numerically?",
      "body": "Underfitting (High Bias): BOTH Train RMSE and Test RMSE remain unacceptably large. Overfitting (High Variance): Train RMSE plunges near zero while Test RMSE climbs far above Train RMSE (`Test >> Train`). Sweet spot balances low Test RMSE close to Train RMSE."
    },
    {
      "heading": "When Do You Need Validation Split / K-Fold CV Separate From Final Test?",
      "body": "Whenever comparing candidate polynomial degrees, feature sets, or Ridge penalties λ! Pick complexity on Validation / K-Fold CV, then score the ONE locked winner once on the untouched Test Set."
    }
  ],
  "metaphors": [
    {
      "icon": "📖",
      "title": "Memorizing Mock Answers vs Solving Unseen Exam Papers",
      "text": "Training error is scoring 100% by memorizing last night's 10 solved homework problems verbatim; testing error is tomorrow's unseen board exam testing genuine understanding."
    },
    {
      "icon": "🎢",
      "title": "Roller-Coaster Polynomial Wiggles (Runge Curve)",
      "text": "Threading a rigid degree-9 ribbon cleanly through 10 noisy points nails every dot (0 train error) while looping wildly into space between points!"
    },
    {
      "icon": "🔒",
      "title": "Bank Vault Separation (3-Way Split)",
      "text": "Train builds skills, Validation tunes model knobs, and Test sits locked inside a vault until final certification day."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Regime",
      "Train RMSE",
      "Test RMSE",
      "Root Cause & Remedy"
    ],
    "rows": [
      [
        "Underfitting (Too Rigid)",
        "High",
        "High (≈ Train)",
        "Model too simple -> add relevant predictors or quadratic X²"
      ],
      [
        "Sweet Spot (Well-Matched)",
        "Low",
        "Lowest on U-curve (slightly > Train)",
        "Balanced capacity -> retain & verify residuals"
      ],
      [
        "Overfitting (Too Flexible)",
        "Near Zero",
        "Very High (Test >> Train!)",
        "Chasing noise -> drop junk features, add data, or apply Ridge/Lasso"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Generalization Gap",
      "definition": "Margin between Test Error and Train Error (`RMSE_test - RMSE_train`).",
      "relevance": "Wide positive gap flags overfitting / data leakage immediately."
    },
    {
      "term": "3-Way Split (Train / Val / Test)",
      "definition": "Separating data cleanly into fitting, hyperparameter selection, and final unbiased scoring partitions.",
      "relevance": "Prevents test-set overfitting when tuning many models."
    },
    {
      "term": "K-Fold Cross-Validation",
      "definition": "Rotating K equal splits (e.g., 5-Fold or 10-Fold) so every point serves once in validation while remaining K-1 train.",
      "relevance": "Gold standard for stable generalization estimation on moderate datasets."
    },
    {
      "term": "Time-Series Forward Split",
      "definition": "Training strictly on earlier timestamps `[1..t]` and testing on later `[t+1..T]`.",
      "relevance": "Prevents future-to-past temporal leakage forbidden by random shuffling!"
    }
  ],
  "studioMode": "train_test_overfit",
  "formulas": [
    {
      "name": "Expected In-Sample Optimism Gap (Linear OLS)",
      "equation": "E[Test_MSE] - E[Train_MSE]  ≈  2 · ( (p + 1) / n ) · σ²",
      "notes": "Proves why shrinking n or piling up parameters p linearly widens the optimism gap!"
    },
    {
      "name": "K-Fold Cross-Validation Aggregate Score",
      "equation": "CV_MSE = (1 / K) · Σ_{k=1..K} MSE_{val, fold_k}",
      "notes": "Prefer checking mean ± SD across folds before finalizing degree or feature count."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Study Marks Curve Fit",
      "title": "Watching Degree-1 vs Degree-2 vs Degree-7 On Unseen Students",
      "detail": "Trained on 8 clean students, Degree-2 captured slight study saturation cleanly (`Train=1.1, Test=1.4`). Pushing up to Degree-7 hit `Train=0.00` yet blew up `Test=29.5` marks on held-out peers!"
    },
    {
      "location": "Kolkata Monthly Sales Time Series",
      "title": "Why Random Train-Test Split Cheated on Temporal Forecasting",
      "detail": "Randomly picking November as a test point flanked by October & December training points interpolated seasonality smoothly; proper chronological split exposed true forward forecasting RMSE."
    }
  ],
  "pitfalls": [
    "Celebrating `Train RMSE = 0.00` without ever computing `Test RMSE`.",
    "Picking model hyperparameters by minimizing Test RMSE over 50 trials (turning Test Set into an overfit Validation Set!).",
    "Using random `train_test_split` on autocorrelated stock, sales, or weather time series instead of chronological forward splits."
  ],
  "bestPractices": [
    "Always inspect Train Error and Validation/Test Error side-by-side to diagnose Underfitting vs Overfitting accurately.",
    "Keep all preprocessing (imputation, standardization, feature selection) strictly inside training folds.",
    "Use 5- or 10-Fold CV on tabular datasets and `TimeSeriesSplit` on sequential temporal series."
  ],
  "hintPrompt": "Suppose adding 5 extra features drops Training RMSE from 4.0 to 3.2, yet Testing RMSE ticks UP from 4.2 to 4.9. Which model belongs in production — and why?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A polynomial model achieves Train RMSE = 0.25 marks and Test RMSE = 18.4 marks (while a simple linear fit gets Train = 3.2, Test = 3.5). Diagnose:",
      "options": [
        {
          "label": "A",
          "text": "Severe Overfitting — the flexible curve memorized training noise and failed to generalize"
        },
        {
          "label": "B",
          "text": "Underfitting — model needs higher polynomial degree"
        },
        {
          "label": "C",
          "text": "Perfect generalization"
        },
        {
          "label": "D",
          "text": "Scaler leakage improved test set"
        }
      ],
      "correct": "A",
      "explanation": "Near-zero training error paired with huge test error explosion is the exact signature of high-variance overfitting."
    },
    {
      "id": 2,
      "scenario": "Both Train RMSE (14.5L) and Test RMSE (15.1L) stay unacceptably high across repeated folds. What is happening?",
      "options": [
        {
          "label": "A",
          "text": "Underfitting (High Bias) — model lacks sufficient predictive complexity or informative features"
        },
        {
          "label": "B",
          "text": "Overfitting — apply heavy Ridge regularization immediately"
        },
        {
          "label": "C",
          "text": "Outliers in test set alone"
        },
        {
          "label": "D",
          "text": "Duplicate test rows"
        }
      ],
      "correct": "A",
      "explanation": "When training fit itself remains poor alongside high test error, model bias dominates; add informative features or non-linear basis terms."
    }
  ],
  "labFileName": "training_error_and_testing_error_lab.py",
  "teacherNote": "Show students both curves plotted live in `EvalVisualizers` (`train_test_overfit` mode): seeing the blue training line drop straight down while the red test curve bends upward visually locks in the Bias-Variance sweet spot."
};

export default function Topic7() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
