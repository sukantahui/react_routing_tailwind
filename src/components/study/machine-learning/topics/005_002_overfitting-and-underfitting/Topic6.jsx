import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic6_files/causes_of_overfitting_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Causes of overfitting",
  "badgeCategory": "Root Cause Forensics • Why Models Memorize Training Noise",
  "heroSummary": "Overfitting rarely has a single cause—it arises when excessive model flexibility meets finite noisy data: unconstrained tree depths, small sample sizes `N`, bloated noise/ID columns (`high p/N`), label noise/outliers, collinear features, over-training iterations, and unguarded leakage!",
  "kpis": [
    {
      "label": "Cause 1",
      "value": "Excess Capacity",
      "sub": "max_depth=None, huge Deg"
    },
    {
      "label": "Cause 2",
      "value": "Small N / High p",
      "sub": "Wide feature bloat (`p~N`)"
    },
    {
      "label": "Cause 3",
      "value": "Noise & IDs",
      "sub": "Dirty labels & unique keys"
    },
    {
      "label": "Cause 4",
      "value": "Over-Training",
      "sub": "No Early Stopping / penalty"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the 6 Primary Root Causes Behind Model Overfitting?",
      "body": "1) Unbounded hypothesis flexibility (`max_depth=None, k=1, Deg=10`); 2) Too few training samples `N` relative to parameter count `p`; 3) Irrelevant / unique-identifier noise columns (`CustomerID`, random IDs); 4) Noisy corrupted target labels / extreme outliers; 5) Unpenalized multicollinearity; 6) Too many boosting/neural iterations without early stopping!"
    },
    {
      "heading": "Why Does High Dimensionality (`Too Many Columns Relative to N`) Cause Overfitting Even in Simple Linear Models?",
      "body": "Whenever predictor count `p` approaches or exceeds training row count `N`, ANY linear hyperplane gains enough dimensions to pass cleanly through every noisy training target identically (`0` training residual yet wild chaos on new vectors!)."
    },
    {
      "heading": "How Do Label Corruptions & Unique Keys Magnify Overfitting Exponentially?",
      "body": "Decision Trees eagerly allocate private 1-row branches around unique `InvoiceNo` or `Timestamp` strings, AND bend boundaries desperately trying to match flipped human typo labels (`label noise`)."
    },
    {
      "heading": "When Do Multiple Causes Compound Simultaneously?",
      "body": "A small `150`-row hospital CSV with `80` uncleaned lab features, `10%` noisy mislabels, `PatientID` left in `X`, and default `DecisionTreeClassifier()` hits `100%` Train / `54%` Test immediately!"
    }
  ],
  "metaphors": [
    {
      "icon": "🗝️",
      "title": "Memorizing Student Names Instead of Exam Concepts (`Unique Keys`)",
      "text": "If `RollNumber` stays inside training data, a greedy tree simply learns `'IF RollNumber == 104 THEN Pass'`—memorizing students effortlessly without learning Mathematics!"
    },
    {
      "icon": "🕸️",
      "title": "Excess Nets Catch Driftwood Alongside Fish",
      "text": "Setting `p = 200` columns across just `N = 100` rows gives spurious accidental correlations across random driftwood columns!"
    },
    {
      "icon": "🎛️",
      "title": "Zero Brakes on Gradient Loops",
      "text": "Running `GradientBoosting` for 2,000 trees or Neural Nets for 500 epochs without validation stopping pushes weights smoothly from true structure right into random outlier fitting."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Root Cause of Overfit",
      "Mechanism Driving Memorization",
      "Signature Clue Found in Inspection"
    ],
    "rows": [
      [
        "Excess Structural Capacity",
        "`2^D` micro-leaves / high poly powers trace individual noise dots",
        "Deep `get_depth()` / tiny `N_train / get_n_leaves()`"
      ],
      [
        "Small Sample Volume (`Low N`)",
        "Insufficient sample density to cancel stochastic outliers cleanly",
        "Wide fold `± Std`; large gaps on `learning_curve`"
      ],
      [
        "Curse of Dimensionality (`High p / N`)",
        "Dozens of dead/random features spawn accidental spurious correlations",
        "`coef_` nonzero on meaningless noise/date columns; high Permutation drops at Train only"
      ],
      [
        "Label Noise & Surrogate IDs",
        "Mislabeled points & unique IDs isolate singleton regions cleanly",
        "Drop in CV when 10% label noise added; ID column tops biased MDI"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Curse of Dimensionality (`p >> N`)",
      "definition": "In sparse high-dimensional feature spaces, training points sit far apart cleanly separated by trivial random hyperplanes.",
      "relevance": "Requires aggressive regularization (`L1/L2`) or dimensionality screening inside Pipeline."
    },
    {
      "term": "Label Noise Memorization",
      "definition": "Flexible estimators twisting decision boundaries to isolate mislabeled/ambiguous minority examples.",
      "relevance": "Major culprit in medical/financial tabular overfitting."
    },
    {
      "term": "Over-Parameterized Unpenalized Optimization",
      "definition": "Unconstrained optimizers pushing margin weights (`||w|| -> inf`) cleanly trying to separate overlapping noisy points.",
      "relevance": "Cured via L2 penalty `C` / `alpha` and Early Stopping."
    },
    {
      "term": "Surrogate Identifier Leakage",
      "definition": "Admin keys (`RowID, TransactionUUID, AdmissionMinute`) memorizing row identities instead of general rules.",
      "relevance": "Must be explicitly dropped before feature construction."
    }
  ],
  "studioMode": "biasvar",
  "formulas": [
    {
      "name": "Overfitting Risk Index (`Linear Rule-of-Thumb`)",
      "equation": "Risk ~ p / N_train   (Danger high whenever N_train < 10 * p without penalty!)",
      "notes": "Harrell's Events-Per-Variable (`EPV >= 10`) guideline in clinical logistic modeling!"
    },
    {
      "name": "Zero-Residual Interpolation Threshold",
      "equation": "If p >= N_train  =>  Exact linear fit X w = y produces Train_Error = 0.0 ALWAYS!",
      "notes": "Even on completely random noise targets!"
    },
    {
      "name": "Expected Noise Leaf Fraction",
      "equation": "Under max_depth=None, min_samples_leaf=1  =>  E[n_leaves] scales linearly with noise fraction * N",
      "notes": "Every noisy flip spawns extra purifying twigs around it."
    },
    {
      "name": "Multicollinearity Variance Inflation",
      "equation": "Var(w_hat) = sigma^2 * (X^T X)^(-1)   ->   explodes when det(X^T X) -> 0!",
      "notes": "Highly correlated duplicate predictors explode OLS variance exponentially!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Telecom Churn Team",
      "title": "Leaving `Subscriber_Account_Number` Inside `X`",
      "detail": "Tree assigned 40 splits strictly on numeric account ranges (`AccountNo <= 402190`), scoring `96%` Train vs `62%` unseen batch—dropping ID solved half the overfit instantaneously!"
    },
    {
      "location": "Pune Bio-Assay (`N = 65 Patients, p = 300 Genes`)",
      "title": "`p > N` Linear Overfit Resolved With ElasticNet",
      "detail": "Plain OLS fitted 65 patients to 0.00 error with completely scrambled test predictions; introducing L1+L2 ElasticNet recovered clean gene markers (`Test AUC 0.84`)."
    },
    {
      "location": "Bengaluru Price Model",
      "title": "Duplicate Collinear Area (`SqFt` AND `SqMeters`) Blew Up OLS Variance",
      "detail": "Two near-identical columns caused weights `+18,000` and `-19,600` (`rounding jitter exploded predictions!`)"
    },
    {
      "location": "Chennai Manual Tagging Audit",
      "title": "12% Crowdsourced Mislabels Destroyed Unpruned CART",
      "detail": "Cleanly pruning noisy leaves via `min_samples_leaf=15` ignored the 12% random label mistakes smoothly (`lifting Test Acc +14%`)."
    }
  ],
  "pitfalls": [
    "Blaming the algorithm (`Trees always fail!`) when real cause was `PatientID` + `60 noisy date features` left uncleaned in `X`!",
    "Ignoring `Multicollinearity` (`SqFt` & `SqMeters` & `Rooms_Approx_SqFt`) in unpenalized linear/logistic models.",
    "Training `GradientBoosting` for `1,500` iterations without `validation_fraction` early stopping.",
    "Using tiny `N = 80` datasets with zero cross-validation and unconstrained non-linear flexibility."
  ],
  "bestPractices": [
    "Audit every schema upfront: **Drop IDs, Timestamps, Free-form keys, and Redundant collinear clones**.",
    "Follow `N_train >= 10 * effective_df` (`or regularize heavily via L1/L2 when p is wide!`).",
    "Always inspect **Permutation Importance on `X_val`** (`not biased Train MDI`) to catch & prune noise features.",
    "Run clean outlier/label-noise checks (`or switch to robust Huber / constrained min_samples_leaf`) cleanly."
  ],
  "hintPrompt": "Inside the Target Studio below, select `Low Bias + High Variance (Overfit)`: observe how extreme complexity without restraints sprays predictions wildly across training draws (`Variance = 58 units` vs `Bias² = 6`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit unregularized OLS Linear Regression (`fit_intercept=True`) on `N = 45` training houses described by `50` correlated attributes. What happens to `Train R2` vs `Test R2`?",
      "options": [
        {
          "label": "A",
          "text": "`p (51) >= N (45)` forms an underdetermined interpolation system -> **`Train R2 = 1.00`** while **`Test R2` craters wildly negative (`severe p > N overfitting!`)**."
        },
        {
          "label": "B",
          "text": "`Train R2` stalls at `0.40` (`underfitting`)."
        },
        {
          "label": "C",
          "text": "`Test R2` automatically matches `1.00` identically."
        },
        {
          "label": "D",
          "text": "NumPy skips all 50 features automatically."
        }
      ],
      "correct": "A",
      "explanation": "When parameter count equals or exceeds `N_train`, linear solvers fit arbitrary noise perfectly (`zero residual, explosive variance`)."
    },
    {
      "id": 2,
      "scenario": "Notice why **Collinear Predictors** (`e.g. MonthlyIncome_INR` alongside `AnnualIncome_INR = 12 * Monthly + minor bonus`) cause high-variance overfitting in unpenalized linear models:",
      "options": [
        {
          "label": "A",
          "text": "`det(X^T X) ≈ 0` drives `(X^T X)^(-1)` huge—letting tiny noise perturbations explode weights oppositely (`+5000` and `-4999`)!"
        },
        {
          "label": "B",
          "text": "Because `12 * x` exceeds 64-bit integer limits."
        },
        {
          "label": "C",
          "text": "Because Decision Trees crash cleanly on correlated predictors."
        },
        {
          "label": "D",
          "text": "Because variance drops automatically to zero when features duplicate."
        }
      ],
      "correct": "A",
      "explanation": "Near-singular `X^T X` amplifies sample estimation variance dramatically without Ridge shrinkage or column deduplication."
    }
  ],
  "labFileName": "causes_of_overfitting_lab.py",
  "teacherNote": "Before immediately swapping algorithms, inspect *why* your model overfit: 9 out of 10 times it's an obvious structural culprit—leftover ID keys, `p` bloated relative to `N`, unclipped outliers, collinear clones, or missing `min_samples_leaf` / `L2` restraints!"
};

export default function Topic6() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
