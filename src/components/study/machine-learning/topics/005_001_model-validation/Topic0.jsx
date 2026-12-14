import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic0_files/meaning_of_model_validation_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Meaning of model validation",
  "badgeCategory": "Core Discipline • Objective Evaluation Before Deployment",
  "heroSummary": "Model Validation is the disciplined scientific process of measuring how accurately a trained Machine Learning model performs on genuinely unseen out-of-sample data—verifying that learned patterns represent real underlying structure rather than memorized training quirks or data leakage.",
  "kpis": [
    {
      "label": "Core Goal",
      "value": "Estimate Unseen Risk",
      "sub": "Beyond memorized train fit"
    },
    {
      "label": "Golden Rule",
      "value": "Lock X_test",
      "sub": "Zero tuning on final test"
    },
    {
      "label": "Primary Enemies",
      "value": "Overfitting & Leakage",
      "sub": "Two causes of fake scores"
    },
    {
      "label": "Output",
      "value": "Trustworthy Metrics",
      "sub": "CV Mean ± Std + Test"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Model Validation in Machine Learning?",
      "body": "Training fits parameters theta to minimize empirical loss on seen examples (X_train, y_train). Model validation uses clean unseen partitions (Validation set / Cross-Validation folds + untouched Test set) to measure true predictive behavior prior to production release."
    },
    {
      "heading": "Why Can't We Trust Training Loss Alone?",
      "body": "Any flexible estimator (deep Decision Tree, k=1 KNN, wide polynomial fit, or neural network) can drive training error toward 0% simply by memorizing row labels and noise jitter—crashing catastrophically on new customer arrivals Monday morning."
    },
    {
      "heading": "How Do Validation, Model Selection, and Final Testing Differ?",
      "body": "Use Training data to learn parameters, Validation / K-Fold CV to select hyperparameters and compare algorithms, and the locked Test set strictly ONCE at the end as an unbiased real-world final exam."
    },
    {
      "heading": "When Is Validation Mandatory in an ML Project?",
      "body": "At every single modeling stage: comparing baseline Dummy vs Linear vs Tree models, selecting regularization penalties (alpha, max_depth, C), verifying preprocessing inside Pipelines, and monitoring post-launch drift."
    }
  ],
  "metaphors": [
    {
      "icon": "📝",
      "title": "Textbook Questions vs Unseen Board Exam",
      "text": "Memorizing 100 solved textbook problems scores 100% at home (Training Accuracy) yet proves nothing about passing an unseen board exam (Test Validation)."
    },
    {
      "icon": "🧪",
      "title": "Mock Prelims Before Final Championship",
      "text": "Mock practice tests (Validation / CV) let coaches adjust strategy cleanly; touching the sealed Board Paper early invalidates the score."
    },
    {
      "icon": "🛡️",
      "title": "Zero-Leakage Airlock",
      "text": "Preprocessing statistics (medians, scalers, encoders) must never cross backwards from Validation/Test rows into X_train preprocessing."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Habit",
      "Naive Script",
      "Validated ML Pipeline"
    ],
    "rows": [
      [
        "Split Strategy",
        "Train & score on 100% of X",
        "Stratified Train / Val / Test (or CV + locked Test)"
      ],
      [
        "Scaling & Imputing",
        "fit_transform(X_all) before splitting",
        "Fit Scaler/Imputer inside Pipeline strictly on train folds"
      ],
      [
        "Model Selection",
        "Tune max_depth directly on X_test accuracy",
        "Select hyperparameters on Val / CV; report Test once"
      ],
      [
        "Reporting",
        "Single optimistic point score",
        "Train vs CV Mean ± Std + held-out Test + confusion matrix"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Out-of-Sample Evaluation",
      "definition": "Evaluating predictions solely on examples excluded from parameter fitting.",
      "relevance": "Defines genuine predictive skill instead of memorization."
    },
    {
      "term": "Empirical Risk vs Expected Risk",
      "definition": "Empirical risk is loss averaged over training points; expected risk is true loss across future population draws.",
      "relevance": "Validation approximates expected risk safely before deployment."
    },
    {
      "term": "Data Leakage",
      "definition": "Accidental flow of validation/test distributions or future target clues into training features or preprocessing.",
      "relevance": "Produces mirage 99% lab accuracy that collapses in production."
    },
    {
      "term": "Hyperparameter Selection",
      "definition": "Choosing structural controls (max_depth, K, C, alpha) using validation feedback rather than training loss.",
      "relevance": "Balances model complexity against dataset noise."
    }
  ],
  "studioMode": "split3",
  "formulas": [
    {
      "name": "Empirical vs True Risk Decomposition",
      "equation": "R_true(f) ≈ L_val(f; X_val, y_val)   where (X_val, y_val) ∩ Train = ∅",
      "notes": "Holdout independence guarantees unbiased expectation of generalization error."
    },
    {
      "name": "Optimism / Generalization Gap",
      "equation": "Gap = Score_train - Score_val   (or L_val - L_train)",
      "notes": "Tight parity (< 3%–5%) suggests stable generalization; wide gap flags overfitting or leakage."
    },
    {
      "name": "Stratified Partition Constraint",
      "equation": "P(y = c | Train) ≈ P(y = c | Val) ≈ P(y = c | Test)",
      "notes": "Preserves rare positive rates uniformly across validation splits."
    },
    {
      "name": "Leak-Free Pipeline Transform Rule",
      "equation": "T_train.fit(X_train)  ->  Z_train = T.transform(X_train),  Z_val = T.transform(X_val)",
      "notes": "Never call fit or fit_transform on validation or test inputs."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore EdTech Analytics",
      "title": "98% Memorized Quiz Predictor Collapsed to 61%",
      "detail": "An unvalidated KNN (k=1) script scored 100% on training attendance data; once evaluated properly with a 25% holdout test split, accuracy fell to 61%, triggering immediate regularization."
    },
    {
      "location": "Kolkata Credit Scoring API",
      "title": "Catching StandardScaler Leakage Before Launch",
      "detail": "Audit revealed global Z-scoring ran before train_test_split; wrapping scaling inside a CV Pipeline dropped validation inflation by 4% and stabilized live underwriting."
    },
    {
      "location": "Howrah Manufacturing QA",
      "title": "Stratification Prevented Zero-Defect Test Split",
      "detail": "With 3% defective parts across 400 castings, naive random splits occasionally placed zero defects in validation; stratify=y restored reliable recall benchmarking."
    },
    {
      "location": "Hospital ICU Triage Prototype",
      "title": "Baseline Comparison Against Dummy Majority",
      "detail": "Validation compared tuned logistic regression (ROC-AUC 0.87) cleanly against DummyClassifier baseline (0.50), proving true clinical signal before pilot testing."
    }
  ],
  "pitfalls": [
    "Measuring final success using training set accuracy (`model.score(X_train, y_train)`).",
    "Fitting `StandardScaler`, `SimpleImputer`, or PCA on `X_all` before calling `train_test_split`.",
    "Running 40 manual experiments changing hyperparameters against `X_test` directly.",
    "Omitting `random_state` or `stratify=y` when benchmarking two competing algorithms."
  ],
  "bestPractices": [
    "Always split first (`Train / Val / Test` or `CV + locked Test`) before ANY statistical transform.",
    "Benchmark a trivial `DummyClassifier` / mean baseline right alongside your validated candidate.",
    "Inspect BOTH mean validation score AND variance/gap against training performance.",
    "Touch final held-out `X_test` once at the end—or freeze a completely fresh future evaluation window."
  ],
  "hintPrompt": "Inside the simulator below, switch from 'Strict Train / Val / Locked Test Split' to 'Tuning Repeatedly on X_test (Leaky)' and notice how Selection Optimism Bias spikes immediately!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why can a model scoring 99.6% accuracy on training data still score 58% on new Monday morning production data?",
      "options": [
        {
          "label": "A",
          "text": "Training accuracy measures memorization of seen rows; unseen validation alone detects overfitting and target/preprocessing leakage."
        },
        {
          "label": "B",
          "text": "Production CPUs compute floating-point dot products with opposite sign."
        },
        {
          "label": "C",
          "text": "Every valid ML model drops at least 40% outside training regardless of regularization."
        },
        {
          "label": "D",
          "text": "Because test accuracy only works on unsupervised clustering."
        }
      ],
      "correct": "A",
      "explanation": "Flexible models easily memorize training noise unless checked cleanly against held-out validation splits."
    },
    {
      "id": 2,
      "scenario": "When must `StandardScaler().fit(...)` run inside a properly validated workflow?",
      "options": [
        {
          "label": "A",
          "text": "On X_all before train_test_split so both sets share identical scale."
        },
        {
          "label": "B",
          "text": "Strictly inside X_train (or inside each CV training fold) and only `.transform()` called on Val/Test."
        },
        {
          "label": "C",
          "text": "Strictly on X_test first so test variance is zero."
        },
        {
          "label": "D",
          "text": "After obtaining final confusion matrix counts."
        }
      ],
      "correct": "B",
      "explanation": "Fitting transforms strictly inside training folds prevents test-distribution leakage."
    }
  ],
  "labFileName": "meaning_of_model_validation_lab.py",
  "teacherNote": "Never judge any ML model by how comfortably it recites data it already saw! Validation is your scientific microscope separating genuine learned rules from fragile memorization."
};

export default function Topic0() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
