import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic4_files/true_negative_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "True Negative",
  "badgeCategory": "Matrix Quadrant 2 • Correct Rejection & Specificity Anchor",
  "heroSummary": "A True Negative (TN) occurs when the ground-truth condition is absent (`Actual = 0`) AND the model correctly predicts Negative (`Predicted = 0`). While TN protects users from unnecessary alarms and powers Specificity, huge TN counts in imbalanced data often inflate Accuracy deceptively.",
  "kpis": [
    {
      "label": "Condition",
      "value": "Actual=0 & Pred=0",
      "sub": "Correct negative clearance"
    },
    {
      "label": "Sklearn Position",
      "value": "cm[0, 0]",
      "sub": "Top-left `[0,1]` matrix"
    },
    {
      "label": "Metric Driven",
      "value": "Specificity = TN/(TN+FP)",
      "sub": "True Negative Rate (TNR)"
    },
    {
      "label": "Caution Note",
      "value": "Precision/F1 Ignore TN",
      "sub": "Imbalance shield"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a True Negative (TN)?",
      "body": "TN counts every observation lacking the target event (`Actual = 0`) that the classifier cleanly leaves unflagged (`Predicted = 0`)—such as healthy patients cleared at screening, legitimate UPI payments approved seamlessly, or normal emails arriving in Inbox."
    },
    {
      "heading": "Why Do Precision, Recall & F1 Intentionally Ignore TN?",
      "body": "When 99.5% of internet traffic is benign Ham or safe UPI clicks, millions of easy True Negatives swamp Accuracy! Precision, Recall, and F1 intentionally exclude TN so massive negative background volume cannot mask failure to detect rare Positives!"
    },
    {
      "heading": "How Does TN Power Specificity & NPV?",
      "body": "Specificity (`TN / (TN + FP)`) evaluates what fraction of truly negative records avoid false alarms. Negative Predictive Value (`NPV = TN / (TN + FN)`) evaluates trust when a test clears a patient as 'Healthy'."
    },
    {
      "heading": "When Is True Negative Accuracy Mission-Critical?",
      "body": "In medical discharge clearance (`NPV` must approach 99.9% so sick people aren't sent home), airport baggage clearance, and customer UX where blocking legitimate ₹10,000 UPI buyers (`FP`) drives customers away!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏡",
      "title": "Peaceful Night, Quiet Burglar Alarm",
      "text": "Zero intruders entered the Chandan Pukur home AND the security system stayed peacefully silent—a smooth True Negative!"
    },
    {
      "icon": "🌊",
      "title": "Ocean Volume Hiding Missing Needles",
      "text": "Having 99,000 True Negatives out of 100,000 harmless clicks looks flashy in Accuracy (99%), yet tells you NOTHING about whether the 1,000 needles were found—which is why F1 omits TN!"
    },
    {
      "icon": "🛫",
      "title": "Green Fast-Track Gate Clearance",
      "text": "High Specificity (`TN/(TN+FP)`) keeps normal honest shoppers gliding smoothly through UPI checkout with zero awkward OTP freezes."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric",
      "Uses TN?",
      "Formula",
      "Behavior Under 99% Negative Skew"
    ],
    "rows": [
      [
        "Accuracy",
        "YES (Numerator & Denom)",
        "(TP + TN) / N",
        "Inflated artificially toward 99%!"
      ],
      [
        "Specificity (TNR)",
        "YES (Numerator & Denom)",
        "TN / (TN + FP)",
        "Measures false-alarm control on negatives cleanly"
      ],
      [
        "NPV",
        "YES (Numerator & Denom)",
        "TN / (TN + FN)",
        "Tracks safety of negative clearances"
      ],
      [
        "Precision / Recall / F1",
        "NO (Completely omitted!)",
        "All built strictly from TP, FP, FN",
        "Immune to TN ocean flooding!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "True Negative Rate (Specificity)",
      "definition": "`TN / (TN + FP)` — fraction of actual negative instances cleared accurately.",
      "relevance": "Equals `1 − False Positive Rate`."
    },
    {
      "term": "Negative Predictive Value (NPV)",
      "definition": "`TN / (TN + FN)` — probability that a `Predicted = 0` clearance is truly safe.",
      "relevance": "Critical clinical safety check before sending screened patients home."
    },
    {
      "term": "TN Inflation Bias",
      "definition": "Distortion caused when vast TN background volume drives Accuracy upward regardless of positive performance.",
      "relevance": "Motivated wide adoption of F1 and PR-AUC over Accuracy."
    },
    {
      "term": "Conservative Rejection",
      "definition": "Model tendency to predict Negative frequently (raising TN & FN simultaneously).",
      "relevance": "Occurs when decision threshold τ sits high."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Counting Formula",
      "equation": "TN = Σ_{i=1..N} I(y_true[i] == 0  AND  y_pred[i] == 0)",
      "notes": "In Python/NumPy: `np.sum((y_true == 0) & (y_pred == 0))`."
    },
    {
      "name": "Specificity (True Negative Rate)",
      "equation": "TNR = TN / (TN + FP) = 1 − FPR",
      "notes": "Complement of False Positive Rate along Actual=0 row."
    },
    {
      "name": "Negative Predictive Value (NPV)",
      "equation": "NPV = TN / (TN + FN)",
      "notes": "Companion ratio to Precision (PPV) for the Negative column."
    },
    {
      "name": "Negative Conservation Law",
      "equation": "TN + FP = Actual_Negatives (Constant across all models on fixed test set)",
      "notes": "Reducing 1 False Positive converts directly into +1 True Negative!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Checkout",
      "title": "Customer Friction From Dropping Specificity",
      "detail": "Tightening fraud rules cut TN from 9,850 to 9,100 (`FP` surged from 150 to 900!), locking 750 legitimate buyers out of festival checkouts—proving TN convenience matters too."
    },
    {
      "location": "Barrackpore Blood Bank Screening",
      "title": "High NPV Before Transfusion",
      "detail": "Doctors verify NPV > 99.95% (`TN / (TN + FN)`) so cleared donor bags carry minimal FN infectious risk."
    },
    {
      "location": "Ichapur Spam Inbox Reliability",
      "title": "Why F1 Ignores 10,000 Ham Emails",
      "detail": "Because TN stays completely outside F1, shifting a user's quiet inbox archive from 1,000 Ham to 50,000 Ham barely affects spam F1!"
    },
    {
      "location": "Jadavpur Multi-Class One-vs-Rest Audit",
      "title": "Calculating TN Per Digit Class",
      "detail": "For Digit `'7'`, TN counts all non-7 digits correctly predicted as any non-7 digit (`TN = 890/900`)."
    }
  ],
  "pitfalls": [
    "Thinking high TN automatically means a great classifier (a broken constant-zero model maximizes TN = 100% of negatives!).",
    "Trying to compute F1-score using TN (`F1` does NOT depend on TN at all!).",
    "Assuming NPV matches Specificity—NPV divides by Predicted Negatives `(TN+FN)`, Specificity divides by Actual Negatives `(TN+FP)`.",
    "Forgetting that on balanced datasets (`50/50`), TN IS vital because `Specificity` prevents false-alarm chaos."
  ],
  "bestPractices": [
    "Audit TN via **Specificity (`TN/(TN+FP)`)** rather than letting raw TN bloat Accuracy.",
    "Always pair `Sensitivity` alongside `Specificity` in medical/diagnostic evaluations.",
    "Check `NPV` whenever negative predictions send patients home without further treatment.",
    "Confirm `TN + FP == sum(y_true == 0)` on every matrix table."
  ],
  "hintPrompt": "Why can Precision, Recall, AND F1-Score stay 100% UNCHANGED even if you add 10,000 new True Negative (`TN`) records to a test dataset?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You duplicate 5,000 legitimate Ham emails cleanly classified as Ham (`TN += 5000`, zero added `FP`). Which metric changes while `Precision`, `Recall`, and `F1` remain strictly identical?",
      "options": [
        {
          "label": "A",
          "text": "Accuracy and Specificity rise toward 100%, while Precision, Recall, and F1 ignore TN completely and stay unchanged!"
        },
        {
          "label": "B",
          "text": "Recall collapses toward 0"
        },
        {
          "label": "C",
          "text": "Precision doubles"
        },
        {
          "label": "D",
          "text": "F1 rises toward 1.0"
        }
      ],
      "correct": "A",
      "explanation": "Precision, Recall, and F1 use strictly TP, FP, and FN—completely unaffected by extra True Negatives!"
    },
    {
      "id": 2,
      "scenario": "Among 200 healthy controls (`Actual = 0`), a test clears 184 as Healthy (`TN=184`) and raises 16 false alarms (`FP=16`). What is Specificity?",
      "options": [
        {
          "label": "A",
          "text": "184 / 200 = 92.0% (and FPR = 8.0%)"
        },
        {
          "label": "B",
          "text": "16 / 200 = 8.0%"
        },
        {
          "label": "C",
          "text": "184 / 16"
        },
        {
          "label": "D",
          "text": "Cannot know without TP"
        }
      ],
      "correct": "A",
      "explanation": "Specificity = TN / (TN + FP) = 184 / 200 = 0.92 (92.0%)."
    }
  ],
  "labFileName": "true_negative_lab.py",
  "teacherNote": "Show Swadeep this brilliant `classification_report()` trick: Row `0`'s `recall` IS `Specificity`, and Row `0`'s `precision` IS `NPV`—zero extra code needed in live exams!"
};

export default function Topic4() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
