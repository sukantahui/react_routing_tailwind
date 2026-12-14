import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic3_files/true_positive_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "True Positive",
  "badgeCategory": "Matrix Quadrant 1 • Correct Positive Detection (Hit)",
  "heroSummary": "A True Positive (TP) occurs when reality is Positive (`Actual = 1`) AND the model correctly predicts Positive (`Predicted = 1`). Maximizing True Positives is the central goal of fraud shields, disease screeners, and spam catchers—forming the shared numerator of Precision, Recall, and F1.",
  "kpis": [
    {
      "label": "Condition",
      "value": "Actual=1 & Pred=1",
      "sub": "Correct positive alarm"
    },
    {
      "label": "Sklearn Position",
      "value": "cm[1, 1]",
      "sub": "Bottom-right `[0,1]` matrix"
    },
    {
      "label": "Numerator Role",
      "value": "Shared by Prec/Rec/F1",
      "sub": "Core numerator across all 3"
    },
    {
      "label": "Upper Bound",
      "value": "TP ≤ Actual Positives",
      "sub": "Bounded by P = TP + FN"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a True Positive (TP)?",
      "body": "TP counts every sample where the target condition truly existed (`y_true = 1`) AND the classifier successfully raised the positive flag (`y_pred = 1`)—for instance, a phishing email caught cleanly in Spam or a defective PCB rejected at inspection."
    },
    {
      "heading": "Why Is TP the Numerator of Precision, Recall & F1?",
      "body": "Precision asks 'Out of my flags, how many were TP?', Recall asks 'Out of real cases, how many were TP?', and F1 blends both. If `TP = 0`, Precision, Recall, and F1 ALL immediately collapse to `0.000` regardless of how huge TN is!"
    },
    {
      "heading": "How Can You Raise True Positives & Notice the Catch?",
      "body": "You can boost TP either genuinely (better features, richer algorithm) OR artificially by simply lowering threshold `τ`. However, lowering `τ` alone almost always lets `FP` (False Positives) climb alongside `TP`—requiring Precision-Recall balancing!"
    },
    {
      "heading": "When Is TP Maximized Value Worth Slight Extra Noise?",
      "body": "Whenever missing a true event triggers severe loss or safety risk (cancer screening, bridge crack alerts, ₹1,00,000 card fraud), business ROI favors catching high TP even alongside tolerable extra manual checks."
    }
  ],
  "metaphors": [
    {
      "icon": "🚒",
      "title": "Real Smoke, Real Fire Alarm",
      "text": "A fire truly broke out in the kitchen AND the detector rang promptly—that is a True Positive saving the building!"
    },
    {
      "icon": "🎣",
      "title": "Fish Caught Inside the Net",
      "text": "Think of TP as target fish captured in your net (`Precision` checks purity vs trash; `Recall` checks share of total pond fish caught)."
    },
    {
      "icon": "🔑",
      "title": "Zero TP Collapses Precision, Recall & F1 Together",
      "text": "Having 995 True Negatives cannot hide `TP = 0`: every single positive metric multiplies/divides through `TP`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Domain Example",
      "Actual = 1",
      "Predicted = 1",
      "Real-World Benefit of TP"
    ],
    "rows": [
      [
        "Dengue Diagnosis",
        "Patient infected",
        "Lab flagged Positive",
        "Early treatment initiated promptly"
      ],
      [
        "UPI Fraud Engine",
        "Fraudster swipe",
        "Transaction blocked",
        "Stops ₹50,000 theft immediately"
      ],
      [
        "Spam Filter",
        "Promotional scam",
        "Sent to Junk",
        "Keeps user's inbox clean"
      ],
      [
        "Placement Model",
        "High-ready student",
        "Shortlisted for interview",
        "Candidate earns top job offer cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hit / True Detection",
      "definition": "Classic signal-detection synonym for True Positive (TP).",
      "relevance": "Matched ground-truth alert."
    },
    {
      "term": "TP Numerator Invariant",
      "definition": "`TP` sits alone in numerator of `Precision`, `Recall`, and `Sensitivity`.",
      "relevance": "Guarantees `TP = 0 => F1 = 0`."
    },
    {
      "term": "True Positive Rate (TPR)",
      "definition": "`TP / (TP + FN)` — synonym for Recall and Sensitivity.",
      "relevance": "Vertical axis of the classic ROC Curve!"
    },
    {
      "term": "Upper Ceiling `P`",
      "definition": "`TP <= TP + FN`; you cannot achieve more True Positives than true positives existing in data.",
      "relevance": "Catches arithmetic overflows instantly."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Counting Formula",
      "equation": "TP = Σ_{i=1..N} I(y_true[i] == 1  AND  y_pred[i] == 1)",
      "notes": "In Python/NumPy: `np.sum((y_true == 1) & (y_pred == 1))`."
    },
    {
      "name": "True Positive Rate (Recall)",
      "equation": "TPR = TP / Actual_Positives = TP / (TP + FN)",
      "notes": "Plotted on the Y-axis of ROC Curves."
    },
    {
      "name": "Positive Predictive Value (Precision)",
      "equation": "PPV = TP / Predicted_Positives = TP / (TP + FP)",
      "notes": "Conditional probability `P(Actual=1 | Pred=1)`."
    },
    {
      "name": "Conservation Law",
      "equation": "TP + FN = Actual_Positives (Constant across all models on same test set)",
      "notes": "Every gain of +1 TP automatically reduces FN by -1!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Fraud Operations Center",
      "title": "Calculating Value Saved Per True Positive",
      "detail": "At ₹18,500 average attempted UPI theft per case, catching 42 True Positives/week directly protects ₹7,77,000 in customer balances."
    },
    {
      "location": "Barrackpore Diagnostic Clinic",
      "title": "Tracing TP vs FN Conservation",
      "detail": "Among 50 verified positive dengue slides, upgrading the classifier lifted TP from 38 to 47—simultaneously dropping missed FN cases from 12 down to 3!"
    },
    {
      "location": "Shyamnagar Factory Quality Line",
      "title": "High-TP Automated Defect Rejection",
      "detail": "Camera CNN flags hairline cracks on 98/100 real faulty bottles (`TP=98`), blocking warranty failures before shipping."
    },
    {
      "location": "Jadavpur EdTech Churn Retention",
      "title": "Targeted Intervention From TP Signals",
      "detail": "Flagging 30 truly at-risk students (`TP=30`) lets faculty mentor them early before exam dropouts happen."
    }
  ],
  "pitfalls": [
    "Celebrating high TP count alone without checking how many False Positives (`FP`) tagged along (predicting everyone Positive gets max TP!).",
    "Allowing `TP > Actual_Positives` due to swapped axis/cell reading errors.",
    "Confusing True Positive COUNT (`TP = 42` integers) with True Positive RATE (`TPR = 0.84` ratio).",
    "Forgetting that `TP` depends directly on which class was chosen as `pos_label=1`."
  ],
  "bestPractices": [
    "Always pair TP counts against BOTH `FP` (false alarms added) and `FN` (positives missed).",
    "Confirm `0 <= TP <= sum(y_true == 1)` as an instant invariant check.",
    "Log exact Rupee savings (`TP × avg_fraud_value`) when presenting business ROI to stakeholders.",
    "Audit borderline TP probabilities near threshold `0.50` to understand decision margins."
  ],
  "hintPrompt": "Why can't ANY classifier ever raise `TP` without automatically reducing `FN` by the exact same number on a fixed test set?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Among 60 Actual fraud swipes (`y_true=1`), a detector catches `48` correctly while missing `12`. How many True Positives (`TP`) did it score, and what happens to `FN` if an improvement catches `5` more?",
      "options": [
        {
          "label": "A",
          "text": "TP = 48 initially; catching 5 more raises TP to 53 and drops FN from 12 down to 7"
        },
        {
          "label": "B",
          "text": "TP = 48 initially; FN remains 12"
        },
        {
          "label": "C",
          "text": "TP = 60"
        },
        {
          "label": "D",
          "text": "TP = 12"
        }
      ],
      "correct": "A",
      "explanation": "Since `TP + FN = 60` stays conserved, gaining +5 TP subtracts 5 from FN directly."
    },
    {
      "id": 2,
      "scenario": "If a classifier achieves `TP = 0` alongside `TN = 990` and `FN = 10`, what are its Precision, Recall, and F1-Score?",
      "options": [
        {
          "label": "A",
          "text": "Recall = 0.0, Precision = 0.0 (or undefined if FP=0), F1 = 0.0 despite 99% accuracy"
        },
        {
          "label": "B",
          "text": "F1 = 0.99"
        },
        {
          "label": "C",
          "text": "Recall = 1.0"
        },
        {
          "label": "D",
          "text": "Precision = 0.99"
        }
      ],
      "correct": "A",
      "explanation": "TP sits in the numerator of Precision, Recall, and F1—zero TP zeroes positive performance completely."
    }
  ],
  "labFileName": "true_positive_lab.py",
  "teacherNote": "Have Sachin verify `TP + FN = Total Positives` on every handwritten Confusion Matrix—if that sum drifts by even 1 from `y_true == 1` count, stop and re-check!"
};

export default function Topic3() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
