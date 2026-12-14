import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic2_files/actual_and_predicted_classes_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Actual and predicted classes",
  "badgeCategory": "Ground Truth & Inference • Positive Class Convention, Probabilities & Cutoffs",
  "heroSummary": "Every evaluation metric hinges cleanly on distinguishing Actual ground-truth reality (`y_true`) from a model's predicted decisions (`y_pred`)—including choosing which class represents 'Positive (1)', threshold tuning `τ`, and preserving `y_true` ordering.",
  "kpis": [
    {
      "label": "Actual Class (y)",
      "value": "Ground Truth Labels",
      "sub": "Human / verified reality"
    },
    {
      "label": "Predicted Class (ŷ)",
      "value": "1 if p(x) ≥ τ else 0",
      "sub": "Thresholded output"
    },
    {
      "label": "Pos Label Role",
      "value": "Event of Interest (1)",
      "sub": "Fraud, Disease, Spam, Pass"
    },
    {
      "label": "Threshold Default",
      "value": "τ = 0.50",
      "sub": "Often needs cost tuning"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Actual and Predicted Classes?",
      "body": "Actual Class (`y_true`) represents objective verified ground truth (did the patient actually carry dengue? did the student actually pass?), whereas Predicted Class (`y_pred`) is the model's discrete label forecast generated from probabilities `p(x) >= τ` or argmax votes."
    },
    {
      "heading": "Why Does Selecting Which Class Is 'Positive (1)' Matter?",
      "body": "Precision, Recall, and F1 are NOT symmetric when you swap Positive (`1`) and Negative (`0`)! Calling 'Fraud=1' measures Fraud Precision/Recall; flipping 'Valid=1' computes completely different numbers. By convention, the rare/target event to detect is encoded `1` (`pos_label`)."
    },
    {
      "heading": "How Do Continuous Probabilities Convert Into Predicted Classes?",
      "body": "Models like Logistic Regression and Naive Bayes output continuous probabilities `p ∈ [0, 1]`. Calling `.predict()` simply applies a default threshold `τ = 0.50`, whereas `.predict_proba()[:, 1] >= τ` allows shifting `y_pred` dynamically without retraining."
    },
    {
      "heading": "When Do Ground-Truth (`y_true`) Labels Themselves Need Auditing?",
      "body": "Before blaming a model for poor metrics, verify Actual labels are free from annotation noise, delayed outcomes (e.g. a fraud chargeback takes 30 days to be labeled `1`), or string whitespace typos (`'Spam '` vs `'Spam'`)."
    }
  ],
  "metaphors": [
    {
      "icon": "⛈️",
      "title": "Weather Forecast vs Window Reality",
      "text": "Actual Class is whether rain actually falls over Chandan Pukur tonight; Predicted Class is the morning app forecast icon. The Confusion Matrix matches forecast against sky!"
    },
    {
      "icon": "🚨",
      "title": "Positive Means Target Alarm—Not 'Emotionally Good'!",
      "text": "Students get confused calling Cancer or Spam 'Positive'—remember 'Positive (1)' simply means the **Target Event Being Detected** (just like a 'COVID Positive' medical test!)."
    },
    {
      "icon": "🎚️",
      "title": "One Probability Stream, Many Predicted Outcomes",
      "text": "Lowering the alarm dial τ from 0.80 down to 0.30 flips borderlines from Predicted `0` to Predicted `1` immediately—without changing a single Actual label!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Actual Class (y_true)",
      "Predicted Class (y_pred)"
    ],
    "rows": [
      [
        "Origin",
        "Verified outcome / audit / lab test",
        "Model decision boundary (`p >= τ`)"
      ],
      [
        "Fixed Under Model Swap?",
        "Yes — invariant across Logistic, KNN, NB",
        "Changes per model and per threshold τ"
      ],
      [
        "Role in `metrics(a, b)`",
        "FIRST argument (`y_true`)",
        "SECOND argument (`y_pred`)"
      ],
      [
        "Common Bug",
        "Delayed chargeback labels / noisy tags",
        "Blinding accepting default `τ = 0.50` cutoff"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ground Truth (`y_true`)",
      "definition": "Objective reference labels verified outside the model being tested.",
      "relevance": "Always passed as argument #1 to sklearn metric functions."
    },
    {
      "term": "Positive Class (`pos_label=1`)",
      "definition": "Target event class of primary detection interest (Disease, Fraud, Churn, Spam).",
      "relevance": "Precision/Recall/F1 depend strictly on which class is designated Positive!"
    },
    {
      "term": "Negative Class (`0`)",
      "definition": "Baseline non-event background state (Healthy, Valid Transaction, Ham).",
      "relevance": "Specificity measures detection rate of this baseline class."
    },
    {
      "term": "Label Noise",
      "definition": "Human mislabeling or delayed outcomes corrupting `y_true` ceiling accuracy.",
      "relevance": "No classifier can cleanly beat irreducible label noise cleanly."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Hard Threshold Mapping",
      "equation": "ŷ_i = 1  if  P(y=1 | x_i) ≥ τ   else  0",
      "notes": "Sweeping τ ∈ (0, 1) traces both ROC and Precision-Recall trade-off curves."
    },
    {
      "name": "Predicted vs Actual Agreement Rate",
      "equation": "Accuracy = (1/N) Σ_{i=1..N} I(y_i == ŷ_i)",
      "notes": "Indicator I equals 1 whenever Actual and Predicted classes agree."
    },
    {
      "name": "Positive Label Alignment Check",
      "equation": "Precision(pos=1) = P(y=1 | ŷ=1)   ≠   Precision(pos=0) = P(y=0 | ŷ=0)",
      "notes": "Flipping which class is positive produces an entirely distinct score!"
    },
    {
      "name": "Marginal Prediction Drift Check",
      "equation": "Pred_Rate = (TP + FP) / N   vs   True_Prevalence = (TP + FN) / N",
      "notes": "Comparing predicted vs actual base rates spots threshold calibration skew instantly."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Bank Credit Card Desk",
      "title": "30-Day Delayed Ground Truth Bias",
      "detail": "Last week's swipes hadn't filed chargeback disputes yet, falsely tagging real thefts as Actual=`0` until an aging window (`>= 30 days`) cleaned `y_true`."
    },
    {
      "location": "Barrackpore Coding Entrance Exam",
      "title": "Wait — Positive Class Clarification!",
      "detail": "Tuhina wondered why `precision_score(y_true, y_pred, pos_label='Pass')` differed from `pos_label='Fail'`; seeing `P(Actual=Pass|Pred=Pass)` vs `P(Actual=Fail|Pred=Fail)` cleared it permanently!"
    },
    {
      "location": "Jadavpur Hospital Triage",
      "title": "One Model, Three Threshold Cutoffs",
      "detail": "Keep probabilities intact and emit Green (`p < 0.25`), Amber Review (`0.25–0.70`), and Red Immediate (`p >= 0.70`) predicted workflows."
    },
    {
      "location": "Shyamnagar Ticket Triage",
      "title": "Catching String Case Sensitivity Bugs",
      "detail": "`'Urgent'` vs `'urgent'` silently added phantom classes until standardized cleanly via `.str.strip().str.lower()`."
    }
  ],
  "pitfalls": [
    "Thinking 'Positive Class' means 'good/healthy outcome'—in diagnostics, 'Disease Present' is Positive (`1`)!",
    "Swapping `precision_score(y_pred, y_true)` instead of `(y_true, y_pred)`—silently returning Recall when asking for Precision!",
    "Forgetting `pos_label='Spam'` when evaluating string labels (`y_true = ['Ham', 'Spam']`), triggering `ValueError` in sklearn.",
    "Evaluating probability calibration shifts without keeping raw `predict_proba` separate from thresholded `y_pred`."
  ],
  "bestPractices": [
    "Standardize integer `1` for the target/rare event of interest and `0` for background negative.",
    "Store raw continuous probability scores `.predict_proba(X_test)[:, 1]` so you can evaluate ANY threshold τ instantly.",
    "Inspect `pos_label` explicitly when calling `precision_score`, `recall_score`, and `f1_score` on string/multi-class targets.",
    "Check predicted rate `(TP+FP)/N` alongside true positive rate `(TP+FN)/N` to verify balanced calibration."
  ],
  "hintPrompt": "Why does calling `precision_score(y_pred, y_true)` in Python NOT crash and instead silently print your model's RECALL?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In a cancer detection task (`Healthy` vs `Malignant`), which label should normally be assigned Positive Class (`1`)?",
      "options": [
        {
          "label": "A",
          "text": "`Malignant` (the clinical condition/anomaly being detected), even though it's medically bad news!"
        },
        {
          "label": "B",
          "text": "`Healthy` because healthy is positive emotionally"
        },
        {
          "label": "C",
          "text": "Either choice gives exact same Precision and Recall"
        },
        {
          "label": "D",
          "text": "Whichever class has larger training sample count"
        }
      ],
      "correct": "A",
      "explanation": "By universal convention, Positive (`1`) denotes the target anomaly/condition being screened."
    },
    {
      "id": 2,
      "scenario": "Lowering classification probability cutoff `τ` from `0.50` down to `0.25` causes which direct shift between `y_true` and `y_pred`?",
      "options": [
        {
          "label": "A",
          "text": "More instances get assigned `Predicted = 1` (TP and FP both stay steady or rise), while `Actual` counts stay identical"
        },
        {
          "label": "B",
          "text": "Actual positive labels inside `y_true` increase"
        },
        {
          "label": "C",
          "text": "Predicted Positives shrink"
        },
        {
          "label": "D",
          "text": "Model retrains automatically"
        }
      ],
      "correct": "A",
      "explanation": "`y_true` never changes; lowering `τ` strictly moves cases into the `Predicted = 1` column."
    }
  ],
  "labFileName": "actual_and_predicted_classes_lab.py",
  "teacherNote": "Clear up this confusion on Day 1 for Swadeep and Susmita: 'Positive' in ML evaluation means 'the target event our detector looks for' (Spam, Fraud, Disease)—never confuse it with 'pleasant outcome'!"
};

export default function Topic2() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
