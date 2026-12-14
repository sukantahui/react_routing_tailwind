import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic7_files/limitations_of_cross_validation_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Limitations of cross-validation",
  "badgeCategory": "Pitfalls & Constraints • Compute Cost, Time-Series, Group Leaks & Drift",
  "heroSummary": "Cross-Validation is NOT universally safe out-of-the-box: naive random K-Fold breaks down catastrophically on chronological Time-Series (future leakage!), multi-row Entities/Patients (identity leakage!), massive datasets (`K`-times GPU cost), tiny noisy folds (`High Variance`), and shifting live production domains!",
  "kpis": [
    {
      "label": "Cost Multiplier",
      "value": "K × Fits",
      "sub": "Expensive on giant models"
    },
    {
      "label": "Time-Series Hazard",
      "value": "Future Leakage",
      "sub": "Use TimeSeriesSplit instead"
    },
    {
      "label": "Entity Hazard",
      "value": "Group Leakage",
      "sub": "Use GroupKFold instead"
    },
    {
      "label": "Blind Spot",
      "value": "No Pre-Column Leak Guard",
      "sub": "Dataset bugs fool CV too!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the Top Practical Limitations of Standard K-Fold CV?",
      "body": "1) **Compute Overhead**: running 10-Fold × 50 grid points = 500 fits! 2) **i.i.d. Assumption**: random folds violate temporal ordering in Time-Series AND group independence in repeated User/Patient rows! 3) **Blind to Upstream Leaks**: columns already leaking future info in CSV fool every CV fold equally!"
    },
    {
      "heading": "Why Does Standard K-Fold Fail Catastrophically on Time Series?",
      "body": "Shuffling daily stock/sales rows places Wednesday's peak into Train and Tuesday's dip into Validation—letting the model cheat from future macro trends (`Look-Ahead Leakage`) that never exist in live forecasting!"
    },
    {
      "heading": "How Do Dependent Groups (`Patients, Sensors, Documents`) Break Plain CV?",
      "body": "If Customer #88 has 12 monthly credit snapshots split across Folds 1..5, the tree learns Customer #88's static metadata instead of creditworthiness—inflating CV far above real scores on brand-new Customer #89!"
    },
    {
      "heading": "When Should Engineers Skip or Adapt K-Fold CV?",
      "body": "Skip multi-fold loops on multi-million-row Deep Learning GPU runs (`use 98/1/1 Holdout`); adapt plain KFold strictly to `TimeSeriesSplit` for sequences, `GroupKFold` for entities, and Nested CV / outer locked `X_test` when hyperparameter tuning loops grow large."
    }
  ],
  "metaphors": [
    {
      "icon": "⏳",
      "title": "Stock Newspaper From Tomorrow",
      "text": "Training on Thursday & Saturday to guess Friday's stock price is trading with tomorrow's newspaper—strictly impossible in real time (`TimeSeriesSplit fixes this!`)."
    },
    {
      "icon": "🪪",
      "title": "Open-Book Cloned Cousins",
      "text": "Putting 5 photos of the same twin into 5 folds tests facial recognition memory rather than generalizing to strangers (`GroupKFold fixes this!`)."
    },
    {
      "icon": "💸",
      "title": "10-Hour GPU Multiplier",
      "text": "Running 10-Fold CV on a model needing 12 hours per run consumes 5 full GPU days for ONE evaluation bar!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dataset / Regime",
      "What Goes Wrong in Plain K-Fold",
      "Correct Engineering Replacement"
    ],
    "rows": [
      [
        "Time-Series / Sequential Logs",
        "Future timestamps leak backwards into earlier validation folds",
        "`TimeSeriesSplit` / Walk-Forward Expanding Window"
      ],
      [
        "Repeated Entities (Patients / Users)",
        "Same entity appears in Train AND Val simultaneously -> identity memorization",
        "`GroupKFold` / `StratifiedGroupKFold(groups=id)`"
      ],
      [
        "Giant Big Data (5M+ rows / Transformers)",
        "5x–10x GPU runtime explodes cost with tiny accuracy benefit over 1% val",
        "Clean Single Stratified Holdout (`e.g. 98% / 1% / 1%`)"
      ],
      [
        "Upstream CSV Leakage (`PostOutcome` col)",
        "All K folds memorize leaked target proxy -> yields bogus 99% CV Mean!",
        "Domain timestamp audit + drop post-decision attributes first"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "i.i.d. Assumption (Independent & Identically Distributed)",
      "definition": "Core statistical assumption behind standard random K-Fold: observations arrive independent of row ordering and group clusters.",
      "relevance": "Violating i.i.d. requires structural splitters (`TimeSeriesSplit`, `GroupKFold`)."
    },
    {
      "term": "Look-Ahead Temporal Leakage",
      "definition": "Using future-dated trends/observations to fit models scored on chronologically earlier timestamps.",
      "relevance": "Cause #1 of failed live quantitative & demand forecasters."
    },
    {
      "term": "CV Overfitting (Multiple-Search Bias)",
      "definition": "Tuning hundreds of architectures iteratively against one fixed 5-Fold partition until random fold noise gets memorized.",
      "relevance": "Solved by Nested CV or keeping a completely locked outer `X_test`."
    },
    {
      "term": "Covariate / Domain Shift",
      "definition": "Real post-launch user demographics differ from the historical CV pool.",
      "relevance": "Cross-validation measures *in-domain* performance only, NOT future distribution robustness."
    }
  ],
  "studioMode": "tradeoffs",
  "formulas": [
    {
      "name": "Wall-Clock Compute Explosion",
      "equation": "T_total ≈ ( K_folds * N_grid_points * T_fit ) / N_workers",
      "notes": "With 100 grid configs × 10 folds = 1,000 full fits!"
    },
    {
      "name": "Temporal Causality Rule",
      "equation": "max(timestamp(Train_k))  <  min(timestamp(Val_k))   for all folds k",
      "notes": "Must hold strictly across every time-series validation split!"
    },
    {
      "name": "Group Disjointness Condition",
      "equation": "Groups(Train_k) ∩ Groups(Val_k) = ∅   for all folds k",
      "notes": "Enforced automatically by `GroupKFold` / `StratifiedGroupKFold`."
    },
    {
      "name": "Correlated Fold Variance Bound (Nadeau-Bengio)",
      "equation": "Var(CV_mean) ≈ (1/K + n_val/n_train) * sigma_fold^2",
      "notes": "Because training folds overlap (`~75%–89%`), standard `Std/sqrt(K)` slightly underestimates true variance!"
    }
  ],
  "caseStudies": [
    {
      "location": "Mumbai Energy Demand Forecasting",
      "title": "96% Random KFold Collapsed to 71% Walk-Forward",
      "detail": "Hourly power grids auto-correlate strongly minute-by-minute; random KFold predicted 2:00 PM linearly between 1:00 PM & 3:00 PM! `TimeSeriesSplit` uncovered true 71% forecast error."
    },
    {
      "location": "Kolkata Voice Biometrics (`40 Speakers, 600 Clips`)",
      "title": "Random CV Tested Speaker Voice Instead of Stress",
      "detail": "Model passed 94% on plain 5-Fold by memorizing 40 speakers' timbre; switching to `GroupKFold(speaker_id)` exposed true 63% unseen-speaker score."
    },
    {
      "location": "Cloud LLM Fine-Tuning Budget",
      "title": "Single Held-Out Dev Replaced Unaffordable 5-Fold",
      "detail": "Training a 7B parameter model 5x for CV cost Rs 1,80,000 in GPU rent; at 800,000 samples, a single clean 3,000-row Dev slice evaluated in minutes cleanly."
    },
    {
      "location": "Hospital Discharge Leakage Postmortem",
      "title": "Every CV Fold Fooled Equally by `HospitalBillingTotal`",
      "detail": "Lengthy complicated stays produced higher bills AFTER complication onset; K-Fold CV stayed 95% confident everywhere because billing leaked inside CSV upstream!"
    }
  ],
  "pitfalls": [
    "Assuming 'Cross-Validation Passed = Zero Leakage Guaranteed' (`false against upstream target columns & time-series!`).",
    "Running `GridSearchCV(K=10)` over 500 combos on slow RBF SVMs or large Boosted ensembles without Randomized/Halving search.",
    "Underestimating CV confidence width by dividing `Std` by `sqrt(K)` ignoring `(K-1)` fold correlation.",
    "Forgetting spatial/group dependencies in geographic/satellite tiles (`neighboring pixels overlap!`)."
  ],
  "bestPractices": [
    "Match CV protocol strictly to data-generation topology (`Time -> TimeSeriesSplit`, `Repeated Entities -> GroupKFold`, `Spatial Tiles -> Spatial Block CV`).",
    "Swap slow exhaustive `GridSearchCV` for `RandomizedSearchCV` / `HalvingGridSearchCV` (`or K=3/5`) on heavy learners.",
    "Keep an outer sealed **Final Test Holdout** (`or chronological out-of-time test quarter`) AFTER finishing CV tuning.",
    "Check domain timestamp alignment & target-proxy columns manually BEFORE trusting ANY CV number!"
  ],
  "hintPrompt": "Inside the Scenario Inspector below, test all 4 tricky production settings (`Time-Series`, `Patient Groups`, `10M Rows`, `2% Fraud`) to verify why naive random K-Fold breaks!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why does 5-Fold CV (`shuffle=True`) score 96% predicting tomorrow's hourly rainfall using sensor time series, yet live deployment drops to 69%?",
      "options": [
        {
          "label": "A",
          "text": "Shuffled folds leak adjacent future hours (`t+1`) directly into training folds predicting `t` (`Look-Ahead Leakage`)! Use `TimeSeriesSplit` instead."
        },
        {
          "label": "B",
          "text": "Because 5 folds is too small; switching to 20 shuffled folds fixes live forecasting."
        },
        {
          "label": "C",
          "text": "Because rain sensors only run inside `StratifiedKFold`."
        },
        {
          "label": "D",
          "text": "Because random forests cannot handle float temperatures."
        }
      ],
      "correct": "A",
      "explanation": "Adjacent timestamps correlate strongly—random splitting lets models interpolate between future and past instead of forecasting ahead."
    },
    {
      "id": 2,
      "scenario": "If a dataset already contains a future-leaking column (`Total_Late_Fees_Charged` predicting Loan Default), what will 10-Fold Stratified CV report?",
      "options": [
        {
          "label": "A",
          "text": "10-Fold CV will catch the leaky column automatically and drop it."
        },
        {
          "label": "B",
          "text": "Every fold sits inside the same corrupted CSV—so all 10 folds report deceptively high 98% accuracy cleanly!"
        },
        {
          "label": "C",
          "text": "Accuracy collapses to 0% inside Fold 10 only."
        },
        {
          "label": "D",
          "text": "`GridSearchCV` raises a `TargetLeakageError`."
        }
      ],
      "correct": "B",
      "explanation": "CV tests split generalization within existing columns; auditing column validity at decision time remains human responsibility."
    }
  ],
  "labFileName": "limitations_of_cross_validation_lab.py",
  "teacherNote": "Cross-Validation is a precision power tool, NOT magic autopilot! Before running `cross_val_score`, always check three traps: Time order, Repeated IDs, and Upstream Target Leaks."
};

export default function Topic7() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
