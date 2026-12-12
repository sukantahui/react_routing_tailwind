import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic9_files/prediction_of_class_labels_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Prediction of class labels",
  "badgeCategory": "Production Inference • End-to-End Pipeline",
  "heroSummary": "Inference converts raw incoming records into final hard class labels cleanly and consistently. Master the exact test-time sequence — applying frozen training scalers (WITHOUT re-fitting!), computing raw logit z = w·x + b, mapping Sigmoid probabilities, applying policy threshold τ, and emitting structured decisions.",
  "kpis": [
    {
      "label": "Time Complexity",
      "value": "O(d) Operations",
      "sub": "Single dot product + sigmoid"
    },
    {
      "label": "Golden Rule",
      "value": "No Test Re-Fit!",
      "sub": "Use frozen train mean & std"
    },
    {
      "label": "Outputs Available",
      "value": "z, p, ŷ Label",
      "sub": "Logit, Probability, Hard Class"
    },
    {
      "label": "Pipeline Wrapper",
      "value": "Scaler + Clf",
      "sub": "Zero train-serve skew bugs"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens During Class Label Prediction?",
      "body": "Once weights (w, b) and preprocessing statistics (μ_train, σ_train) are frozen after training, unseen records pass deterministically through scaling -> dot product z -> Sigmoid probability p -> threshold cutoff τ -> final category label."
    },
    {
      "heading": "Why Is Freezing Preprocessing Parameters Mandatory at Inference?",
      "body": "If you accidentally call `.fit_transform()` on test/production batches instead of `.transform()`, a single incoming applicant has zero variance or gets shifted by new batch means, breaking trained weights completely!"
    },
    {
      "heading": "How Do Logit, Probability, and Hard Prediction Connect in APIs?",
      "body": "In scikit-learn: `.decision_function(X)` emits z, `.predict_proba(X)` emits [1-p, p], and `.predict(X)` compares p >= 0.50 (equivalently z >= 0) to return discrete class label names from `model.classes_`."
    },
    {
      "heading": "When Should Inference Emit Probability Bands Instead of Binary Flags Only?",
      "body": "Whenever downstream humans or risk rules act differently on borderline confidence (p = 0.52 -> Manual Check) vs extreme confidence (p = 0.96 -> Instant Auto-Approve)."
    }
  ],
  "metaphors": [
    {
      "icon": "🏭",
      "title": "Frozen Cookie Cutter Assembly Line",
      "text": "You calibrate the oven thermometer once during training; at customer serving time, every fresh cookie follows those exact frozen settings without recalibrating per cookie!"
    },
    {
      "icon": "🛂",
      "title": "Passport Stamp After Score Check",
      "text": "Compute score z, convert to % likelihood p, check against immigration threshold τ, and finally stamp APPROVED (1) or HELD (0) along with exact confidence."
    },
    {
      "icon": "⚡",
      "title": "Pocket Calculator Speed",
      "text": "Even if trained on 5 million Kolkata bank rows, predicting one new loan costs literally 5 multiplications and 1 exponential — microseconds per applicant!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "API Method / Step",
      "Output Returned",
      "Data Shape (N rows)",
      "Best Use Case"
    ],
    "rows": [
      [
        "scaler.transform(X_new)",
        "Scaled numeric features",
        "(N, d)",
        "Mandatory before dot product on scaled models"
      ],
      [
        ".decision_function(X)",
        "Raw linear log-odds z",
        "(N,) binary / (N, K) multi",
        "Margin ranking without exp() overhead"
      ],
      [
        ".predict_proba(X)[:, 1]",
        "Calibrated probabilities p",
        "(N,)",
        "Custom thresholds τ, risk tiering, ROC/PR"
      ],
      [
        ".predict(X)",
        "Hard class labels (0/1 or names)",
        "(N,)",
        "Only when default τ=0.50 suits business costs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Train–Serve Skew",
      "definition": "Silent production bug caused when inference transforms features differently (e.g., forgetting scaler or differing encoding order) from training.",
      "relevance": "Prevented cleanly by bundling steps in `Pipeline`."
    },
    {
      "term": "Singleton Inference",
      "definition": "Predicting for a single live customer (`X_new` reshaped to `(1, d)` 2D matrix, NOT 1D array).",
      "relevance": "Common scikit-learn `ValueError: Expected 2D array` fix."
    },
    {
      "term": "`model.classes_` Mapping",
      "definition": "Ordered array mapping internal probability column indices `[0, 1, ...]` back to original string labels (`['Fail', 'Pass']`).",
      "relevance": "Ensures column 1 truly matches the intended Positive label!"
    },
    {
      "term": "Inference Latency",
      "definition": "Wall-clock microseconds elapsed turning one incoming feature dictionary into predicted label.",
      "relevance": "Logistic Regression excels cleanly under 0.1 ms."
    }
  ],
  "studioMode": "log_loss_gd",
  "formulas": [
    {
      "name": "Exact Inference Transformation Chain",
      "equation": "x_s = (x - μ_train) / σ_train  ->  z = w·x_s + b  ->  p = σ(z)  ->  ŷ = [p ≥ τ]",
      "notes": "Notice μ_train and σ_train NEVER come from the incoming test row!"
    },
    {
      "name": "Monotonic Threshold Shortcut (Zero Exp Needed)",
      "equation": "p ≥ τ   ⟺   z ≥ ln(τ / (1 - τ))",
      "notes": "Embedded microcontrollers in Ichapur IoT devices can compare z directly against precomputed z_cutoff without calling exp()!"
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Credit API Service",
      "title": "Eliminating Single-Row StandardScaler Crash",
      "detail": "Debangshu saw a web backend compute `.fit_transform()` on each single JSON applicant — yielding all-zero features `(x - x)/std` and identical predictions! Freezing training `(mean, std)` solved production instantly."
    },
    {
      "location": "Barrackpore Embedded Exam Terminal",
      "title": "Branching Fast Without Floating-Point `exp()`",
      "detail": "Swadeep deployed an offline exam risk checker comparing raw dot-product `z >= 0.405` (corresponding to `τ = 0.60`) in microseconds."
    }
  ],
  "pitfalls": [
    "Calling `scaler.fit_transform(X_test)` instead of `scaler.transform(X_test)` — catastrophic leakage & single-row zeroing!",
    "Passing a 1D list `[6.5, 82]` instead of 2D `[[6.5, 82]]` into scikit-learn `.predict()`, crashing live APIs.",
    "Misaligning dictionary column order at serving time compared to training DataFrame column order."
  ],
  "bestPractices": [
    "Package preprocessing + `LogisticRegression` into a single `sklearn.pipeline.Pipeline` artifact.",
    "Validate exact input column order & missing-value imputation before dot product.",
    "Return JSON payload with BOTH `predicted_class` and `probability_pct` alongside `threshold_used`."
  ],
  "hintPrompt": "Why does an Arduino or tiny IoT sensor not even need to compute `1 / (1 + exp(-z))` just to assign a hard 0/1 alarm label at threshold τ = 0.75?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In production, a FastAPI server loads saved `LogisticRegression` and `StandardScaler` to score ONE new applicant row `x = [7.0, 82.0]`. Which scaler call is strictly correct?",
      "options": [
        {
          "label": "A",
          "text": "scaler.transform([[7.0, 82.0]]) using saved training mean and std"
        },
        {
          "label": "B",
          "text": "scaler.fit_transform([[7.0, 82.0]])"
        },
        {
          "label": "C",
          "text": "Skip scaling completely during inference"
        },
        {
          "label": "D",
          "text": "Subtract 0.5 from both values"
        }
      ],
      "correct": "A",
      "explanation": "Calling fit_transform on one row outputs zeros! Always call transform() using frozen training parameters."
    },
    {
      "id": 2,
      "scenario": "For trained model `model.classes_ == ['Default', 'Safe']`, which column of `.predict_proba(X)` gives P(Safe | X)?",
      "options": [
        {
          "label": "A",
          "text": "Column index 1 (`[:, 1]`)"
        },
        {
          "label": "B",
          "text": "Column index 0 (`[:, 0]`)"
        },
        {
          "label": "C",
          "text": "Sum of both columns"
        },
        {
          "label": "D",
          "text": "Column index 2"
        }
      ],
      "correct": "A",
      "explanation": "Scikit-learn orders probability columns identically to `model.classes_` alphabetically: index 0='Default', index 1='Safe'."
    }
  ],
  "labFileName": "prediction_of_class_labels_lab.py",
  "teacherNote": "Two production bugs ruin half of student deployments: (1) calling `.fit_transform()` on test/live rows, and (2) pulling `.values()` from unsorted JSON dictionaries! Bundle feature names + frozen scaler stats cleanly every time."
};

export default function Topic9() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
