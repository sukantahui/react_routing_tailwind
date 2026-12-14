import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic11_files/sensitivity_and_specificity_basic_idea_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Sensitivity and specificity (basic idea)",
  "badgeCategory": "Biostatistics Pair • Row-Wise Detection vs Healthy Clearance & ROC Curves",
  "heroSummary": "Sensitivity (`TP / (TP + FN)`) and Specificity (`TN / (TN + FP)`) evaluate a classifier along the two horizontal ground-truth rows—measuring how reliably it detects Positive cases AND clears Negative controls without false alarms, forming the exact coordinate axes of ROC Curves.",
  "kpis": [
    {
      "label": "Sensitivity (TPR)",
      "value": "TP / (TP + FN)",
      "sub": "Identical to Recall!"
    },
    {
      "label": "Specificity (TNR)",
      "value": "TN / (TN + FP)",
      "sub": "1 − False Positive Rate"
    },
    {
      "label": "ROC Axes Link",
      "value": "Y = Sens, X = 1−Spec",
      "sub": "Threshold trade-off curve"
    },
    {
      "label": "Youden's J Cutoff",
      "value": "max(Sens + Spec − 1)",
      "sub": "Balanced threshold rule"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Sensitivity and Specificity?",
      "body": "Sensitivity (True Positive Rate = Recall) looks exclusively inside Actual Positives (`TP / (TP+FN)`)—asking 'if sick, what chance does the test flag positive?'. Specificity (True Negative Rate) looks exclusively inside Actual Negatives (`TN / (TN+FP)`)—asking 'if healthy, what chance does it clear negative?'."
    },
    {
      "heading": "Why Do Doctors Prefer Sensitivity & Specificity While Search Teams Prefer Precision & Recall?",
      "body": "Sensitivity and Specificity are **intrinsic test properties independent of disease prevalence**, allowing a test validated in a 50/50 Kolkata hospital cohort to carry the same Sensitivity/Specificity into a 1%-prevalence Barrackpore camp (unlike Precision/PPV, which drops with prevalence!)."
    },
    {
      "heading": "How Do Sensitivity and Specificity Trace the ROC Curve?",
      "body": "Sweeping cutoff threshold `τ` traces `(FPR = 1 − Specificity)` on the horizontal X-axis against `(TPR = Sensitivity)` on the vertical Y-axis. Optimal cutoffs often maximize **Youden's J statistic (`Sensitivity + Specificity − 1`)** or target safety floors!"
    },
    {
      "heading": "When Must Both Sensitivity and Specificity Be Reported Together?",
      "body": "In medical diagnostics, biometric security (False Reject vs False Accept), industrial NDT testing, and any problem comparing threshold sensitivity across populations with differing base rates."
    }
  ],
  "metaphors": [
    {
      "icon": "🚪",
      "title": "Two Separate Rooms Audit",
      "text": "Send 100 truly sick patients into Room A -> % flagged Positive = **Sensitivity**. Send 100 truly healthy controls into Room B -> % cleared Safe = **Specificity**!"
    },
    {
      "icon": "🐕",
      "title": "Sensitive Smoke Alarm vs Specific Sniffer",
      "text": "A hyper-sensitive alarm screams at steam too (High Sensitivity, Low Specificity). A well-calibrated detector screams ONLY on smoke while sleeping quietly during cooking!"
    },
    {
      "icon": "📈",
      "title": "Spotting Fake 100% Sensitivity via Specificity = 0%",
      "text": "Just as Recall needs Precision, Sensitivity MUST always pair with Specificity—otherwise flagging everyone Positive prints `Sens=100%` alongside `Spec=0%`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric",
      "Row / Scope",
      "Formula",
      "Synonym in ML"
    ],
    "rows": [
      [
        "Sensitivity",
        "Actual = 1 Row",
        "TP / (TP + FN)",
        "Recall / True Positive Rate (TPR)"
      ],
      [
        "Specificity",
        "Actual = 0 Row",
        "TN / (TN + FP)",
        "True Negative Rate (TNR) / Class-0 Recall"
      ],
      [
        "Fall-Out (FPR)",
        "Actual = 0 Row",
        "FP / (TN + FP) = 1 − Spec",
        "ROC Curve X-Axis"
      ],
      [
        "Youden's J",
        "Combined Gap",
        "Sensitivity + Specificity − 1",
        "2 × Balanced Accuracy − 1"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "SnNOut Rule (Clinical)",
      "definition": "'Sensitive Negative rules Out': high Sensitivity -> negative result yields tiny FN miss chance (high NPV).",
      "relevance": "Classic rule-out diagnostic intuition."
    },
    {
      "term": "SpPIn Rule (Clinical)",
      "definition": "'Specific Positive rules In': high Specificity -> positive result implies tiny FP noise (confirmatory).",
      "relevance": "Used in Stage-2 specialist confirmations."
    },
    {
      "term": "Youden's J Index",
      "definition": "`Sensitivity + Specificity − 1 ∈ [−1, +1]` measuring vertical height above ROC diagonal chance line.",
      "relevance": "Selects single balanced threshold τ cleanly."
    },
    {
      "term": "Likelihood Ratio LR+",
      "definition": "`Sensitivity / (1 − Specificity)` — Bayes multiplier when test flags Positive.",
      "relevance": "Connects Topic 11 directly back to Bayes Theorem (Topic 0)!"
    }
  ],
  "studioMode": "sensitivity",
  "formulas": [
    {
      "name": "Sensitivity & Specificity",
      "equation": "Sensitivity = TP / (TP + FN)   |   Specificity = TN / (TN + FP)",
      "notes": "Sum of horizontal proportions inside their respective Actual class rows."
    },
    {
      "name": "Balanced Accuracy Connection",
      "equation": "Balanced Accuracy = (Sensitivity + Specificity) / 2",
      "notes": "Unweighted midpoint of the pair!"
    },
    {
      "name": "ROC Coordinate Mapping",
      "equation": "X = 1 − Specificity = FPR   |   Y = Sensitivity = TPR",
      "notes": "Ideal perfection corner `(0, 1)` gives Specificity = 1.0 and Sensitivity = 1.0."
    },
    {
      "name": "Youden's Optimal Threshold",
      "equation": "J(τ) = Sensitivity(τ) + Specificity(τ) − 1   ⇒   τ* = argmax_τ J(τ)",
      "notes": "Zero J means random coin-flip diagonal."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Medical Screening Camp",
      "title": "Two-Stage Rapid (`SnNOut`) -> ELISA (`SpPIn`)",
      "detail": "Stage 1 uses 97%-Sensitive screening (`Sensitivity=97%, Spec=82%`) so nobody sick slips away; positives take 99%-Specific ELISA (`Spec=99%`) confirming diagnosis cleanly!"
    },
    {
      "location": "Kolkata Biometric Gate (Aadhaar/Office)",
      "title": "FRR (`1 - Sens`) vs FAR (`1 - Spec`)",
      "detail": "Biometric engineers rename `1 − Sensitivity` as False Reject Rate (locking out true staff) and `1 − Specificity` as False Accept Rate (letting strangers unlock gates!)."
    },
    {
      "location": "Jadavpur ECG Anomaly Classifier",
      "title": "Reading Sensitivity & Specificity in `classification_report`",
      "detail": "Without custom functions, reading row `'1'` recall gives `Sensitivity` and row `'0'` recall gives `Specificity` immediately!"
    },
    {
      "location": "Ichapur Clinic Youden Sweep",
      "title": "Selecting τ* = 0.34 Maximizing `Sens + Spec − 1`",
      "detail": "Balanced cutoff pushed J from 0.58 (`τ=0.50`) up to 0.76 (`τ=0.34`)."
    }
  ],
  "pitfalls": [
    "Thinking Specificity equals Precision (`Specificity = TN/(TN+FP)` checks healthy patients; `Precision = TP/(TP+FP)` checks flagged alarms!).",
    "Calling high Sensitivity + high Specificity a guarantee of high Precision on ultra-rare 0.1% diseases (recall Base-Rate Fallacy!).",
    "Forgetting ROC X-axis plots `1 − Specificity` (FPR), NOT `Specificity` itself (so Specificity = 1 sits on the LEFT edge X = 0!).",
    "Quoting only Sensitivity without mentioning Specificity (predict-all-Pos trap)."
  ],
  "bestPractices": [
    "Always pair **Sensitivity** and **Specificity** together on medical/biometric evaluations.",
    "Read both directly from `classification_report` (`row 1 recall` = Sensitivity, `row 0 recall` = Specificity).",
    "Check both ROC `(Sens vs 1-Spec)` AND **PPV / Precision** whenever deploying across different prevalence clinics.",
    "Use Youden's `J = Sens + Spec - 1` (or clinical cost weighting) rather than defaulting blindly to `τ = 0.50`."
  ],
  "hintPrompt": "Spot the sneaky ROC X-axis label: if a model hits **Specificity = 95%**, what number sits on the horizontal X-axis of its ROC curve (`0.95` or `0.05`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Diagnostic matrix (`Actual=0` has `90 TN, 10 FP`; `Actual=1` has `45 TP, 5 FN`). State `Sensitivity` and `Specificity`.",
      "options": [
        {
          "label": "A",
          "text": "Sensitivity = 45/50 = 90.0%, Specificity = 90/100 = 90.0% (and FPR = 10.0%)"
        },
        {
          "label": "B",
          "text": "Sensitivity = 45/55 = 81.8%, Specificity = 90/95 = 94.7%"
        },
        {
          "label": "C",
          "text": "Specificity = 10/100 = 10.0%"
        },
        {
          "label": "D",
          "text": "Sensitivity = 5/50 = 10.0%"
        }
      ],
      "correct": "A",
      "explanation": "Sensitivity = TP/(TP+FN) = 45/50 = 90%; Specificity = TN/(TN+FP) = 90/100 = 90%."
    },
    {
      "id": 2,
      "scenario": "Why do ROC Curves plot `1 − Specificity` on X rather than `Specificity` directly?",
      "options": [
        {
          "label": "A",
          "text": "Putting FPR (`1 − Spec`) on X puts perfection (`0` errors, `100%` detection) cleanly in the top-left corner `(0, 1)` starting from origin `(0, 0)`!"
        },
        {
          "label": "B",
          "text": "Specificity cannot be calculated cleanly"
        },
        {
          "label": "C",
          "text": "To make AUC always exceed 1.0"
        },
        {
          "label": "D",
          "text": "Because Precision equals 1 - Specificity"
        }
      ],
      "correct": "A",
      "explanation": "Both axes climb from `(0, 0)` at `τ=1` up to `(1, 1)` at `τ=0`, with ideal `FPR=0, TPR=1` at `(0, 1)`."
    }
  ],
  "labFileName": "sensitivity_and_specificity_basic_idea_lab.py",
  "teacherNote": "Show Mahima how effortlessly `Specificity = recall_score(y_true, y_pred, pos_label=0)` works in Python—never waste time writing custom loops inside `GridSearchCV`!"
};

export default function Topic11() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
