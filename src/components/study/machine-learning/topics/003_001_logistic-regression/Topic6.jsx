import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic6_files/classification_threshold_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Classification threshold",
  "badgeCategory": "Decision Engineering • Cutoff & Risk Tradeoffs",
  "heroSummary": "Logistic Regression emits probabilities, NOT rigid decisions until you specify a classification threshold τ. Understand why default τ = 0.50 fits symmetric costs poorly in Fraud, Healthcare, and Credit Underwriting, and learn how tuning τ dynamically shifts TP/FP/TN/FN tradeoffs between Precision and Recall.",
  "kpis": [
    {
      "label": "Default Cutoff",
      "value": "τ = 0.50",
      "sub": "Corresponds to logit z = 0"
    },
    {
      "label": "Lower τ (e.g. 0.30)",
      "value": "Higher Recall",
      "sub": "Catches more positives; more FPs"
    },
    {
      "label": "Higher τ (e.g. 0.75)",
      "value": "Higher Precision",
      "sub": "Stricter alerts; risks missing FN"
    },
    {
      "label": "Rule Formula",
      "value": "ŷ = 1 if p ≥ τ",
      "sub": "Tunable post-training without re-fit!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Classification Threshold (τ)?",
      "body": "The classification threshold τ ∈ (0, 1) is the decision cutoff converting continuous predicted probabilities p = P(Y=1|X) into hard binary class labels ŷ = 1 when p >= τ and ŷ = 0 otherwise."
    },
    {
      "heading": "Why Is Default τ = 0.50 Frequently Suboptimal?",
      "body": "Setting τ = 0.50 assumes False Positives (false alarms) and False Negatives (missed detections) carry equal cost and that classes are balanced. In rare disease screening or UPI fraud, missing one true positive costs 50x more than checking one false alarm."
    },
    {
      "heading": "How Does Tuning τ Control the Precision–Recall Tradeoff?",
      "body": "Lowering τ (e.g., 0.50 -> 0.30) flags more borderline samples as Positive, driving Recall up (fewer FN) while lowering Precision (more FP). Raising τ (0.50 -> 0.75) demands extreme certainty, boosting Precision while dropping Recall."
    },
    {
      "heading": "When Should Threshold Selection Happen?",
      "body": "After training Logistic Regression cleanly once on training data, optimize τ specifically on a held-out Validation set against business cost or target Recall/F1 before locking τ for final Testing."
    }
  ],
  "metaphors": [
    {
      "icon": "✈️",
      "title": "Airport Security Scanner Sensitivity",
      "text": "High sensitivity (low threshold τ=0.25) beeps at belt buckles too (False Positives) yet almost never misses real metal threats (High Recall)."
    },
    {
      "icon": "📧",
      "title": "Spam Folder Gatekeeper",
      "text": "Because blocking an authentic interview email (FP) hurts terribly, email filters raise threshold τ=0.85 so only obvious junk vanishes silently."
    },
    {
      "icon": "🎚️",
      "title": "Volume Knob After Recording",
      "text": "You do NOT need to re-record the music (re-train Logistic Regression!) to move threshold τ — threshold adjustment happens purely at post-processing decision time."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Domain Scenario",
      "Target Risk to Avoid",
      "Recommended Threshold Shift",
      "Metric Priority"
    ],
    "rows": [
      [
        "Dengue / Cancer Screening",
        "Missing a truly sick patient (FN)",
        "Lower τ (e.g., 0.25 – 0.35)",
        "Maximize Recall"
      ],
      [
        "Email Spam Quarantine",
        "Hiding real bank/job emails (FP)",
        "Raise τ (e.g., 0.75 – 0.85)",
        "Maximize Precision"
      ],
      [
        "Premium Unsecured Loans",
        "Approving likely defaulters (FP)",
        "Raise τ (e.g., 0.65 – 0.75)",
        "High Approval Precision"
      ],
      [
        "Balanced Tuition Attendance Alert",
        "Symmetric inconvenience cost",
        "Keep standard τ ≈ 0.50",
        "Balance Accuracy & F1"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Cutoff (τ)",
      "definition": "Probability barrier separating Class 0 vs Class 1 hard outputs without altering trained model weights (w, b).",
      "relevance": "Separates statistical modeling from business cost policy."
    },
    {
      "term": "Precision–Recall Tradeoff",
      "definition": "Inverse push-pull between alert purity (Precision = TP/(TP+FP)) and coverage (Recall = TP/(TP+FN)) as τ varies.",
      "relevance": "Core insight driving threshold selection."
    },
    {
      "term": "Cost-Sensitive Thresholding",
      "definition": "Setting τ* = Cost(FP) / (Cost(FP) + Cost(FN)) derived directly from expected business loss.",
      "relevance": "Provides an exact Bayesian optimal threshold rule!"
    },
    {
      "term": "ROC & PR Curves",
      "definition": "Plots evaluating TPR vs FPR (ROC) or Precision vs Recall (PR) across every threshold τ from 0 to 1.",
      "relevance": "Visual roadmap for selecting the exact deployment τ."
    }
  ],
  "studioMode": "threshold_confusion",
  "formulas": [
    {
      "name": "Threshold Decision Rule & Equivalent Logit Cutoff",
      "equation": "ŷ = 1  ⟺  σ(z) ≥ τ  ⟺  z ≥ ln(τ / (1 - τ))",
      "notes": "Changing τ = 0.75 simply shifts required linear score cutoff from 0 to +1.099 without changing slope weights w!"
    },
    {
      "name": "Bayesian Cost-Optimal Threshold Formula",
      "equation": "τ* = Cost(FP) / ( Cost(FP) + Cost(FN) )",
      "notes": "If missing Fraud (FN) costs ₹10,000 while verifying an alert (FP) costs ₹200 -> τ* = 200 / 10200 ≈ 0.02!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Urgent Care Clinic",
      "title": "Lowering τ From 0.50 to 0.30 Eliminated Missed Fever Cases",
      "detail": "Susmita noticed two early dengue patients scored p = 0.38 and 0.44 and slipped past default τ=0.50. Dropping τ to 0.30 lifted Recall from 67% to 100% cleanly."
    },
    {
      "location": "Salt Lake UPI Gateway",
      "title": "Cost-Optimal Fraud Gate via Expected Loss",
      "detail": "Debangshu plugged manual OTP call cost ₹25 (FP) vs fraud loss ₹4,975 (FN) into τ* = 25/(25+4975) = 0.005 to block suspicious overnight transfers."
    }
  ],
  "pitfalls": [
    "Calling `model.predict(X)` directly inside imbalanced fraud/medical pipelines without verifying whether τ=0.50 catches minority positives.",
    "Tuning threshold τ on the final Test set — leaks test ground truth! Always tune τ on Validation split.",
    "Retraining Logistic Regression 10 times just to change threshold τ — `.predict_proba(X)` gives all probabilities in ONE fit!"
  ],
  "bestPractices": [
    "Compute `(model.predict_proba(X_val)[:, 1] >= tau).astype(int)` across candidate τ values `[0.2, 0.3, ..., 0.8]`.",
    "Compare F1-score, Precision, and Recall across thresholds explicitly in a clean table.",
    "Keep business cost ratio C_FP vs C_FN documented alongside chosen deployment threshold τ*."
  ],
  "hintPrompt": "Suppose `.predict_proba()` outputs p = 0.42 for a patient. At τ = 0.50, predicted label is 0. If the hospital lowers τ to 0.35, does the model's weight vector w change, or only the decision cutoff?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Lowering classification threshold τ from 0.50 down to 0.25 will predictably do what across test samples?",
      "options": [
        {
          "label": "A",
          "text": "Predict more positives -> Recall rises or stays same; False Positives likely rise"
        },
        {
          "label": "B",
          "text": "Recall drops to zero"
        },
        {
          "label": "C",
          "text": "Model weights w get retrained automatically"
        },
        {
          "label": "D",
          "text": "Precision strictly improves to 100%"
        }
      ],
      "correct": "A",
      "explanation": "A lower bar allows more rows to clear Positive cutoff, boosting coverage (Recall) at the expense of Precision."
    },
    {
      "id": 2,
      "scenario": "An alert verification check costs ₹100 (FP), whereas missing a genuine fraud costs ₹900 (FN). Using τ* = C_FP/(C_FP+C_FN), what threshold minimizes expected Rupee cost?",
      "options": [
        {
          "label": "A",
          "text": "τ* = 0.10"
        },
        {
          "label": "B",
          "text": "τ* = 0.50"
        },
        {
          "label": "C",
          "text": "τ* = 0.90"
        },
        {
          "label": "D",
          "text": "τ* = 0.25"
        }
      ],
      "correct": "A",
      "explanation": "τ* = 100 / (100 + 900) = 100 / 1000 = 0.10."
    }
  ],
  "labFileName": "classification_threshold_lab.py",
  "teacherNote": "Always ask: 'Which mistake hurts worse here — a False Alarm or a Missed Emergency?' Once you answer that in Rupees or Lives, the right threshold τ jumps off the page immediately!"
};

export default function Topic6() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
