import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic0_files/building_a_decision_tree_model_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Building a decision tree model",
  "badgeCategory": "Lifecycle Blueprint • End-to-End Supervised Workflow",
  "heroSummary": "Building a production Decision Tree follows a strict 5-stage pipeline: clean & encode tabular features (keeping human INR/% scales readable!), perform stratified train/test splitting, fit a constrained CART model, inspect visual rules + permutation importance, and verify unseen generalization.",
  "kpis": [
    {
      "label": "Stage 1",
      "value": "Drop IDs & Encode",
      "sub": "One-hot categories cleanly"
    },
    {
      "label": "Stage 2",
      "value": "Stratified Split",
      "sub": "Hold out X_test untouched"
    },
    {
      "label": "Stage 3",
      "value": "Constrained Fit",
      "sub": "Set depth & min_samples_leaf"
    },
    {
      "label": "Stage 4",
      "value": "Audit & Predict",
      "sub": "Check test metrics + rules"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does the End-to-End Decision Tree Blueprint Look Like?",
      "body": "Frame problem -> assemble `(X, y)` dropping unique IDs & leaked future columns -> split `(X_train, X_test)` (`stratify=y`) -> impute missing values & one-hot categories inside `ColumnTransformer` -> fit constrained tree -> tune hyperparameters via K-Fold CV -> audit rules & test score!"
    },
    {
      "heading": "Why Use `sklearn.pipeline.Pipeline` Even Without `StandardScaler`?",
      "body": "Even though trees skip Z-scoring, production models still rely on `SimpleImputer` (filling missing age/salary medians) and `OneHotEncoder(handle_unknown='ignore')`—a `Pipeline` freezes learned training medians/categories safely against future leakage!"
    },
    {
      "heading": "How Do We Prevent Accidental Memorization From Day One?",
      "body": "NEVER deploy bare `DecisionTreeClassifier()` defaults (`max_depth=None, min_samples_leaf=1`)! Start cleanly with sensible guardrails (`max_depth=3..6, min_samples_leaf=5..20`) and tune via Cross-Validation."
    },
    {
      "heading": "When Should Single Trees Upgrade to Ensembles?",
      "body": "Keep a tuned single tree when auditors require 1-page printable IF-THEN policy diagrams; upgrade to Random Forest / Gradient Boosting (`sklearn` `HistGradientBoostingClassifier`) when raw unseen predictive accuracy dominates."
    }
  ],
  "metaphors": [
    {
      "icon": "🏗️",
      "title": "Building Inspection Blueprint",
      "text": "You don't paint walls before laying foundation! Encoding -> Stratified Splitting -> Constrained Fitting -> Rule Inspection prevents data leakage & silent crashes."
    },
    {
      "icon": "🛡️",
      "title": "Locked Vault Around `X_test`",
      "text": "Keep `X_test` locked inside a safe until final evaluation—peeking at test scores while picking `max_depth` turns test accuracy into optimistic illusion."
    },
    {
      "icon": "📦",
      "title": "Self-Contained Shipping Pipeline",
      "text": "Bundling `Imputer + Encoder + Tree` together guarantees unseen Monday morning applications score identically to development tests."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Workflow Step",
      "Amateur Mistake",
      "Production Best Practice"
    ],
    "rows": [
      [
        "Data Cleanup",
        "Pass `CustomerID` & `FutureGrade` straight to `.fit()`",
        "Strip keys & future leaks; one-hot nominal strings safely"
      ],
      [
        "Splitting",
        "Compute imputer medians BEFORE `train_test_split`",
        "Fit imputers/encoders strictly inside `X_train` via `Pipeline`"
      ],
      [
        "Model Init",
        "`DecisionTreeClassifier()` (`unbounded max_depth=None`)",
        "`DecisionTreeClassifier(max_depth=4, min_samples_leaf=8, random_state=42)`"
      ],
      [
        "Validation",
        "Report `dt.score(X_train, y_train) == 1.0`",
        "Report CV & held-out `X_test` F1 / ROC-AUC + check `get_n_leaves()`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "ColumnTransformer + Pipeline",
      "definition": "Pairs feature preprocessing (`SimpleImputer`, `OneHotEncoder`) directly ahead of `DecisionTreeClassifier` cleanly.",
      "relevance": "Guarantees zero test leakage and identical inference transforms."
    },
    {
      "term": "Stratified Split (`stratify=y`)",
      "definition": "Ensures train and test partitions keep identical target class ratios.",
      "relevance": "Crucial whenever classes are skewed (`e.g. 15% defaults`)."
    },
    {
      "term": "Constrained Baseline (`max_depth=4`)",
      "definition": "Sensible initial depth limit stopping singleton noise memorization right from run #1.",
      "relevance": "Immediate high-signal reference baseline."
    },
    {
      "term": "Artifact Export (`joblib`)",
      "definition": "Serializes fitted Python Pipeline for instant live API scoring without retraining.",
      "relevance": "Production deployment standard."
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Pipeline Inference Contract",
      "equation": "ŷ_new = Tree.predict( Encoder.transform( Imputer.transform( X_new ) ) )",
      "notes": "Never call `.fit_transform` on unseen incoming test batches!"
    },
    {
      "name": "Healthy Leaf Density Check",
      "equation": "N_train / dt.get_n_leaves() ≥ 10  (guideline on noisy tabular data)",
      "notes": "Catches extreme micro-leaf overfitting automatically in CI tests!"
    },
    {
      "name": "Stratified Ratio Preservation",
      "equation": "P_train(y = 1) == P_test(y = 1) == P_all(y = 1)",
      "notes": "Maintains identical fraud/pass prevalence in both partitions."
    },
    {
      "name": "Seed Reproducibility Lock",
      "equation": "random_state = 42  (on BOTH train_test_split AND DecisionTreeClassifier)",
      "notes": "Stabilizes random tie-breaks cleanly across runs."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Institute",
      "title": "Fixing Leaky Preprocessing in Pass Predictor",
      "detail": "Student computed global mean attendance (`fit_transform(X_all)`) before `train_test_split`; wrapping imputer inside `Pipeline` dropped CV leakage completely."
    },
    {
      "location": "Kolkata FinTech Loan API",
      "title": "Live Unseen Category Crash Solved",
      "detail": "Live user submitted new `Employment = 'Freelancer'` missing from train set; `OneHotEncoder(handle_unknown='ignore')` prevented `500 Internal Server Error` smoothly!"
    },
    {
      "location": "Shyamnagar Retail Tagging",
      "title": "Unscaled Rupees Preserved Readable Tree Nodes",
      "detail": "Skipping `StandardScaler` kept split thresholds reading `UnitPrice_INR <= 1,250.0` cleanly on exported stakeholder charts."
    },
    {
      "location": "CI Deployment Gate",
      "title": "Blocking Tiny-Leaf Overfit Models Before Release",
      "detail": "Automated model test verified `dt.get_n_leaves() <= 25` and `Train - Test Acc gap < 5%` before shipping."
    }
  ],
  "pitfalls": [
    "Using default `DecisionTreeClassifier()` (`unbounded max_depth=None`) without regularization.",
    "Passing raw strings directly without One-Hot / Ordinal encoding (`ValueError: could not convert string to float`).",
    "Calling `.fit_transform()` instead of `.transform()` on `X_test` or production rows!",
    "Scaling features with `StandardScaler` unnecessarily when stakeholders want readable INR/Age splits."
  ],
  "bestPractices": [
    "Always build inside `Pipeline([('prep', prep), ('clf', DecisionTreeClassifier(...))])`.",
    "Split `(X_train, X_test)` with `stratify=y` FIRST before ANY fitting or imputation.",
    "Pin `random_state=42` consistently on splitters and trees.",
    "Inspect BOTH metrics (`Precision/Recall/ROC-AUC on test`) AND structure (`get_depth(), get_n_leaves(), export_text`)."
  ],
  "hintPrompt": "Click all 4 stages inside `Live Model Building & Interpretation Simulator` (`Prepare -> Split -> Fit -> Predict`) and test shifting CIBIL & Income sliders—watch how `predict_proba` updates cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why should `SimpleImputer(strategy='median')` sit INSIDE a `Pipeline` fitted strictly AFTER `train_test_split` rather than running `.fit_transform(X_all)` beforehand?",
      "options": [
        {
          "label": "A",
          "text": "Fitting median on `X_all` leaks `X_test` distribution information into training preprocessing (`Data Leakage`)!"
        },
        {
          "label": "B",
          "text": "Decision Trees crash unless median equals 0"
        },
        {
          "label": "C",
          "text": "`Pipeline` runs faster without train_test_split"
        },
        {
          "label": "D",
          "text": "Medians change to Gini internally"
        }
      ],
      "correct": "A",
      "explanation": "Strict train-only statistic fitting keeps validation evaluations honest."
    },
    {
      "id": 2,
      "scenario": "What flag inside `OneHotEncoder` stops live API crashes if a brand-new unseen city string (`e.g. 'Siliguri'`) arrives during `.predict()`?",
      "options": [
        {
          "label": "A",
          "text": "`handle_unknown='ignore'` (emits all-zero binary flags safely cleanly!)"
        },
        {
          "label": "B",
          "text": "`drop='first'`"
        },
        {
          "label": "C",
          "text": "`max_depth=3`"
        },
        {
          "label": "D",
          "text": "`sparse_output=False`"
        }
      ],
      "correct": "A",
      "explanation": "Without `handle_unknown='ignore'`, unseen categorical strings raise `ValueError` at runtime."
    }
  ],
  "labFileName": "building_a_decision_tree_model_lab.py"
};

export default function Topic0() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
