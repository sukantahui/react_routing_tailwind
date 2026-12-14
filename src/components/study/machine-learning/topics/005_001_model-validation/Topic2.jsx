import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic2_files/training_performance_vs_testing_performance_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Training performance vs testing performance",
  "badgeCategory": "Diagnostic Telemetry • Comparing In-Sample vs Out-of-Sample Scores",
  "heroSummary": "Comparing Training Performance side-by-side against Testing Performance forms ML's fastest operational health stethoscope: tight high parity signals clean signal learning, wide optimistic training leads diagnose High Variance Overfitting, and matching low plateaus expose High Bias Underfitting.",
  "kpis": [
    {
      "label": "Healthy Fit",
      "value": "Train ~ Test (High)",
      "sub": "Tight 1%–4% gap"
    },
    {
      "label": "Overfit Flag",
      "value": "Train >> Test",
      "sub": "Gap widening quickly"
    },
    {
      "label": "Underfit Flag",
      "value": "Train ~ Test (Low)",
      "sub": "Insufficient capacity"
    },
    {
      "label": "Anomaly Flag",
      "value": "Test >> Train",
      "sub": "Audit split size / leak!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Do Training Score and Testing Score Each Measure?",
      "body": "Training Performance computes accuracy/RMSE across examples the optimizer explicitly minimized against. Testing Performance computes the identical metric strictly on locked unseen holdout rows never exposed during fitting."
    },
    {
      "heading": "Why Compare Them Together Rather Than Inspecting One Number?",
      "body": "Looking at Test Accuracy = 76% alone cannot tell you whether your model lacks features/depth (Train 77% / Test 76% -> Underfit) or is catastrophically memorizing noise (Train 99.8% / Test 76% -> Overfit) requiring opposite fixes!"
    },
    {
      "heading": "How Do Fixes Differ Based on the Train-vs-Test Gap?",
      "body": "When Train >> Test (Overfit): constrain depth, boost regularization penalty, drop noisy predictors, or gather more samples. When Train ~ Test low (Underfit): unlock nonlinearity, raise depth/degree, engineer domain features, or cut excessive penalties."
    },
    {
      "heading": "When Should You Suspiciously Audit When Test > Train?",
      "body": "Slightly higher Test score by ~1% on tiny splits (`N_test = 40`) happens from easy random draws; large gaps (`Test 98% vs Train 82%`) warn of test leakage, wrong scoring polarity, or dropout accidentally left disabled/enabled asymmetrically."
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Resting vs Stress-Test Heart Rate",
      "text": "Training score is resting heart rate in calm conditions; Testing score is treadmill stress performance—comparing BOTH tells the doctor if fitness holds under load."
    },
    {
      "icon": "⚖️",
      "title": "Dual-Dial Control Panel",
      "text": "Two gauges side-by-side: Gauge 1 alone might misdiagnose fuel shortage vs engine drag, whereas Train vs Test dials instantly pinpoint exact remedy."
    },
    {
      "icon": "🪞",
      "title": "Practice Rehearsal vs Opening Night",
      "text": "Memorizing lines with prompt cards open (Train) vs cold stage lights without cues (Test)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Diagnostic Scenario",
      "Typical Numbers",
      "Root Cause",
      "Correct Engineering Action"
    ],
    "rows": [
      [
        "Healthy Balanced Fit",
        "Train 90%, Test 88%",
        "Captures true pattern smoothly",
        "Validate stability across folds & prepare deployment"
      ],
      [
        "Severe Overfitting",
        "Train 100%, Test 71%",
        "Memorized sample outliers / excess capacity",
        "Regularize (`ccp_alpha`, L2, lower depth), prune noise cols"
      ],
      [
        "Severe Underfitting",
        "Train 62%, Test 61%",
        "Model too weak / dropped key features",
        "Increase complexity, add polynomial/interaction features"
      ],
      [
        "Leaky / Lucky Anomaly",
        "Train 84%, Test 99%",
        "Tiny unstratified easy test draw or target leak",
        "Audit pipeline splits & repeat with 5-Fold CV"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "In-Sample Error",
      "definition": "Loss measured directly over rows used inside `.fit()`.",
      "relevance": "Tracks optimization convergence and bias ceiling only—never deployment readiness."
    },
    {
      "term": "Out-of-Sample Error",
      "definition": "Loss measured strictly on held-out unseen records excluded from parameter updates.",
      "relevance": "Honest proxy for real-world user inference."
    },
    {
      "term": "Optimism Gap",
      "definition": "`Train Score - Test Score` (`for accuracy/F1`) measuring apparent memorization overhead.",
      "relevance": "Quantifies variance leakage at a glance."
    },
    {
      "term": "Baseline Comparison Gap",
      "definition": "Lift of Test Score above trivial `DummyClassifier` majority prediction.",
      "relevance": "Essential when positive labels sit below 10%."
    }
  ],
  "studioMode": "split3",
  "formulas": [
    {
      "name": "Accuracy Optimism Gap",
      "equation": "Delta_acc = Acc_train - Acc_test",
      "notes": "Rising Delta_acc past ~5%–8% signals variance trouble on clean tabular data."
    },
    {
      "name": "RMSE Inflation Ratio",
      "equation": "Inflation = RMSE_test / RMSE_train",
      "notes": "Ratio ~1.05–1.15 healthy; ratio > 1.50 highlights fragile regression overfitting."
    },
    {
      "name": "Holdout Standard Error Margin",
      "equation": "SE(Acc_test) ≈ sqrt( p * (1 - p) / N_test )",
      "notes": "Small N_test=50 carries +/-6% uncertainty per single split!"
    },
    {
      "name": "Cross-Validated Gap Audit",
      "equation": "Gap_CV = Mean(Score_train_folds) - Mean(Score_val_folds)",
      "notes": "`cross_validate(..., return_train_score=True)` reports both automatically!"
    }
  ],
  "caseStudies": [
    {
      "location": "Siliguri Retail Demand Forecaster",
      "title": "Test RMSE Double Train RMSE Fixed via Alpha Tuning",
      "detail": "Polynomial demand predictor recorded Train RMSE Rs 410 vs Test RMSE Rs 1,290 (`3.1x` ratio); tuning Ridge penalty aligned Train Rs 620 vs Test Rs 670."
    },
    {
      "location": "Chennai SaaS Churn Alerting",
      "title": "74% Test Stalemate Diagnosed as Missing Tenure Feature",
      "detail": "Checking BOTH dials revealed Train 75% / Test 74% (`1% gap`); team immediately stopped futile pruning and added Usage-Drop trend features reaching 89% Test!"
    },
    {
      "location": "Noida Fraud Filter Audit",
      "title": "Test > Train Mystery Exposed Tiny Unstratified Split",
      "detail": "Only 8 frauds sat in `X_test`, creating volatile 98% luck; 5-Fold Stratified CV immediately revealed true 86% ± 4% recall."
    },
    {
      "location": "CI Automated Training Gate",
      "title": "Blocking Overfit Commits with Gap Threshold Assertion",
      "detail": "Automated CI job asserted `(train_auc - test_auc) < 0.06` and `test_auc >= 0.85` before tagging production weights."
    }
  ],
  "pitfalls": [
    "Celebrating `Train Acc = 99.9%` without placing `Test Acc` right beside it.",
    "Applying regularization (`stronger pruning`) when `Train Acc = 64%` already signals Underfitting!",
    "Measuring Train vs Test on a tiny `N_test = 25` split and overreacting to 4% noise fluctuations.",
    "Comparing Train Accuracy (`metric A`) directly against Test F1 (`metric B`) carelessly."
  ],
  "bestPractices": [
    "Always log `{Train, CV/Val, Test}` under the exact SAME metric (`F1`, `RMSE`, or `ROC-AUC`).",
    "Use `cross_validate(..., return_train_score=True)` so BOTH train & validation scores print every fold.",
    "Look at BOTH metric gap AND Test Standard Error `sqrt(p(1-p)/N_test)` before declaring winners.",
    "Diagnose first (`Gap big -> cut variance`, `Both low -> add capacity/signal`) before tuning."
  ],
  "hintPrompt": "Inside the sandbox below, toggle between clean and leaky modes to see why Reported Score diverges from True Monday Production Score whenever Test purity is violated!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Model X yields Train F1 = 0.99 and Test F1 = 0.64. Which prescription addresses the diagnosis directly?",
      "options": [
        {
          "label": "A",
          "text": "Overfitting diagnosed! Apply stronger regularization (`lower max_depth / higher alpha / min_samples_leaf`) and trim noisy features."
        },
        {
          "label": "B",
          "text": "Underfitting diagnosed! Increase tree max_depth from 10 to 30 immediately."
        },
        {
          "label": "C",
          "text": "Deploy immediately because 0.99 Train proves all rules converged."
        },
        {
          "label": "D",
          "text": "Remove Test evaluation entirely from the repository."
        }
      ],
      "correct": "A",
      "explanation": "A massive 0.35 train-over-test margin is textbook High-Variance overfitting."
    },
    {
      "id": 2,
      "scenario": "Which scikit-learn function automatically collects BOTH training scores and validation scores across every CV fold cleanly?",
      "options": [
        {
          "label": "A",
          "text": "`cross_validate(est, X, y, cv=5, return_train_score=True)`"
        },
        {
          "label": "B",
          "text": "`accuracy_score(y_true, y_pred)`"
        },
        {
          "label": "C",
          "text": "`StandardScaler(with_std=True)`"
        },
        {
          "label": "D",
          "text": "`train_test_split(shuffle=False)`"
        }
      ],
      "correct": "A",
      "explanation": "`cross_validate` returns both `'train_score'` and `'test_score'` keys when `return_train_score=True`."
    }
  ],
  "labFileName": "training_performance_vs_testing_performance_lab.py",
  "teacherNote": "Never examine Train accuracy alone or Test accuracy alone! Always inspect BOTH numbers together like two eyes—depth perception vanishes if you close either one."
};

export default function Topic2() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
