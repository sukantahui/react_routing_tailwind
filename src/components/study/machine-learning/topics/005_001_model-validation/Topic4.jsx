import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic4_files/cross_validation_concept_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Cross-validation concept",
  "badgeCategory": "Resampling Strategy • Turning Every Row Into Both Trainer & Judge",
  "heroSummary": "Cross-Validation (CV) solves the core dilemma of fixed holdout validation—instead of freezing one lucky/unlucky 20% slice forever, CV rotates validation roles cleanly across K disjoint partitions, utilizing 100% of available non-test data for BOTH learning and validation while delivering Mean ± Std uncertainty bounds!",
  "kpis": [
    {
      "label": "Core Idea",
      "value": "Rotate Validation",
      "sub": "No single lucky split bias"
    },
    {
      "label": "Data Usage",
      "value": "100% Evaluated",
      "sub": "Every row tested out-of-fold"
    },
    {
      "label": "Uncertainty",
      "value": "Mean ± Std",
      "sub": "Fold-to-fold stability interval"
    },
    {
      "label": "Golden Pair",
      "value": "Pipeline + CV",
      "sub": "Zero leakage inside folds"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Cross-Validation Conceptually?",
      "body": "Cross-Validation is a resampling evaluation protocol that trains and validates a model Pipeline across multiple rotated train/validation partitions of your non-test pool (`X_train_full`), aggregating individual validation scores into a low-variance summary distribution."
    },
    {
      "heading": "Why Is One Fixed Validation Holdout Unreliable on Moderate Datasets?",
      "body": "With `N = 400` rows and one 20% holdout (`80` rows), swapping the random seed changes validation accuracy by `+/- 5%`! Picking `alpha` or `max_depth` on a noisy 80-row slice often crowns an inferior lucky model."
    },
    {
      "heading": "How Does Cross-Validation Fix Variance Without Peeking at Test?",
      "body": "First lock away a final `X_test` (`or use Nested CV`). Then partition the remaining `80%` pool cleanly across `K` rotating evaluations—fitting `Pipeline` fresh on each `(K-1)` training complement and evaluating the held-out `1/K` fold strictly out-of-sample."
    },
    {
      "heading": "When Is Cross-Validation Essential vs Skippable?",
      "body": "Essential whenever `N < 50,000` on tabular ML, comparing algorithms cleanly, generating Out-Of-Fold (`OOF`) predictions for stacking/calibration, or needing std confidence bars. Skippable on multi-million-row deep neural training where single large holdout variance vanishes."
    }
  ],
  "metaphors": [
    {
      "icon": "🔄",
      "title": "Round-Robin Tournament Schedule",
      "text": "Instead of crowning a team after 1 lucky sudden-death coin-toss match, every contender plays across all stadiums (`K` folds), measuring average skill AND consistency!"
    },
    {
      "icon": "🪑",
      "title": "Musical Chairs Role Swap",
      "text": "At each round, 1 group sits in the Auditor booth while K-1 train on stage—by the end, 100% of the data has served honestly as an unseen Auditor once!"
    },
    {
      "icon": "🧱",
      "title": "Fresh Sandbox Per Fold",
      "text": "Between folds you completely wipe the model & scaler memory clean—zero leftover knowledge carries from Fold 1 into Fold 2!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Method",
      "Effective Sample Evaluated",
      "Fit Compute Cost",
      "Vulnerability"
    ],
    "rows": [
      [
        "Single 80/20 Holdout",
        "Only 20% validation tested",
        "1x fit",
        "High variance to split seed luck; wastes 20% from training"
      ],
      [
        "K-Fold Cross-Validation (`K=5`)",
        "100% of data tested out-of-fold",
        "5x fits",
        "Can skew imbalanced targets unless stratified; respects no time order alone"
      ],
      [
        "Stratified K-Fold (`K=5/10`)",
        "100% evaluated with locked class ratios",
        "5x–10x fits",
        "Unsafe on grouped entities or time-series unless Group/Time variant chosen"
      ],
      [
        "Leave-One-Out (LOOCV, `K=N`)",
        "Every point tested against `N-1` rows",
        "N fits (huge!)",
        "High variance (`highly correlated folds`) & huge runtime"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Out-Of-Fold (OOF) Prediction",
      "definition": "Prediction made for sample `i` strictly by the fold model that EXCLUDED sample `i` from its training fold.",
      "relevance": "Provides leak-free full-dataset predictions ideal for threshold calibration & stacking ensembles."
    },
    {
      "term": "Mean ± Std Across Folds",
      "definition": "Sample average and fold standard deviation across the `K` validation evaluations.",
      "relevance": "Distinguishes stable consistent models (`88% ± 1%`) from brittle volatile ones (`88% ± 9%`)."
    },
    {
      "term": "Fold Isolation Requirement",
      "definition": "Zero parameter, imputer median, feature selector rank, or scaler stat fitted outside the active training fold.",
      "relevance": "Core safeguard preserving CV statistical honesty."
    },
    {
      "term": "Nested Cross-Validation",
      "definition": "Inner CV loop picks winning hyperparameters inside each Outer CV fold evaluating honest generalization.",
      "relevance": "Eliminates subtle hyperparameter selection optimism cleanly on small samples."
    }
  ],
  "studioMode": "kfold",
  "formulas": [
    {
      "name": "Cross-Validation Mean Estimate",
      "equation": "CV_K(f) = (1 / K) * Sum_{k=1..K} Metric(y_fold_k, f_hat^(-k)(X_fold_k))",
      "notes": "`f_hat^(-k)` denotes an independent model trained strictly WITHOUT fold `k`."
    },
    {
      "name": "Fold Spread / Standard Deviation",
      "equation": "Std_CV = sqrt( (1 / K) * Sum_{k=1..K} (Score_k - CV_K)^2 )",
      "notes": "Large Std_CV indicates dataset outliers, small splits, or high-variance unregularized estimators."
    },
    {
      "name": "Compute Cost Scaling",
      "equation": "Total_Fits = K_folds * N_grid_candidates   (+ 1 final refit on all X_train_full)",
      "notes": "GridSearchCV multiplies combinations by `K` automatically!"
    },
    {
      "name": "1-Standard-Error Rule (Hastie-Tibshirani)",
      "equation": "Pick simplest model inside:  Best_Score - SE_CV   where SE = Std_CV / sqrt(K)",
      "notes": "Guards against over-complex models winning solely via tiny fold noise."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Diagnostics Lab (N=260)",
      "title": "Holdout Volatility Tamed by 5-Fold Stratified CV",
      "detail": "Changing `random_state` swung a 52-patient holdout between 75% and 89%; switching to 5-Fold Stratified CV revealed true steady `82.3% ± 2.8%` performance cleanly."
    },
    {
      "location": "Bengaluru Fintech Credit Model",
      "title": "Out-Of-Fold (`cross_val_predict`) Tuned Profit Cutoff",
      "detail": "Collecting 100% OOF predicted probabilities safely enabled optimal profit cutoff calculation (`p >= 0.31`) across 15,000 borrowers without overfit leakage."
    },
    {
      "location": "Drug Discovery Assay Benchmark",
      "title": "Pipeline Inside CV Prevented Feature Selection Mirage",
      "detail": "Pre-selecting top 20 genes globally on all 120 patients inflated CV to 95%; moving `SelectKBest` INSIDE `Pipeline` revealed honest 68% truth!"
    },
    {
      "location": "Competition Ensemble Stacking",
      "title": "Level-2 Meta-Model Trained Strictly on Level-1 OOF Scores",
      "detail": "Blending Logistic + Tree + MLP cleanly required exact out-of-fold predictions so the Meta-Learner didn't reward whichever base learner memorized X_train!"
    }
  ],
  "pitfalls": [
    "Re-using the SAME estimator instance without resetting weights between CV folds (`weights carry over!`).",
    "Running `SMOTE`, `PCA`, `SelectKBest`, or `StandardScaler` BEFORE calling `cross_val_score`.",
    "Reporting ONLY `max(fold_scores)` instead of honest `mean ± std` across all K folds!",
    "Forgetting `cross_validate` does NOT produce a ready deployment model (`must refit final pipeline separately on full train pool!`)."
  ],
  "bestPractices": [
    "Always wrap preprocessing (`Imputer`, `Encoder`, `Scaler`, `SMOTE`, `FeatureSelector`) INSIDE `Pipeline` passed into CV.",
    "Report BOTH `Mean CV` AND `± Std` (`e.g. 0.874 ± 0.021`).",
    "Remember CV evaluates an **algorithm + hyperparameter recipe**, not one single persisted weight artifact—refit cleanly once on `X_train_full` after choosing recipe.",
    "Inspect per-fold confusion/scores whenever `Std_CV` jumps unexpectedly (`exposes outlier fold!`)."
  ],
  "hintPrompt": "Inside the interactive rotator below, step through Fold 1 -> Fold 5 (`or switch K=3, 5, 10`)—watch how EVERY sample gets tested out-of-fold while Mean ± Std stabilizes!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why does `cross_val_score(dt, SelectKBest(k=10).fit_transform(X, y), y, cv=5)` drastically overestimate true validation accuracy?",
      "options": [
        {
          "label": "A",
          "text": "`SelectKBest` already peeked at ALL `y` targets including validation folds before splitting—severe selection leakage! Put `SelectKBest` INSIDE `Pipeline`."
        },
        {
          "label": "B",
          "text": "Because `cross_val_score` deletes column names automatically."
        },
        {
          "label": "C",
          "text": "Because `cv=5` should never use more than 2 features."
        },
        {
          "label": "D",
          "text": "Because `fit_transform` raises `max_depth` globally."
        }
      ],
      "correct": "A",
      "explanation": "Every supervised or distributional transform MUST execute inside each training fold separately via `Pipeline`."
    },
    {
      "id": 2,
      "scenario": "What does Cross-Validation fundamentally measure: one frozen weight vector `w*` OR the entire training-plus-preprocessing procedure?",
      "options": [
        {
          "label": "A",
          "text": "Strictly a single frozen weight vector shared identically across all K folds."
        },
        {
          "label": "B",
          "text": "The expected generalization quality of the *training algorithm + preprocessing recipe* across K fresh fits."
        },
        {
          "label": "C",
          "text": "Strictly minimum runtime complexity of NumPy sorting."
        },
        {
          "label": "D",
          "text": "Exact test-set feature importance correlations."
        }
      ],
      "correct": "B",
      "explanation": "CV averages performance over K independently trained models to benchmark the modeling recipe itself."
    }
  ],
  "labFileName": "cross_validation_concept_lab.py",
  "teacherNote": "Cross-Validation is like grading a student on FIVE completely fresh rotating exams rather than betting the whole year on one lucky question sheet—AND zero study notes carry across exams!"
};

export default function Topic4() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
