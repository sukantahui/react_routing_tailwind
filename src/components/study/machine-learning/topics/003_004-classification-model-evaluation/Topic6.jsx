import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic6_files/false_negative_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "False Negative",
  "badgeCategory": "Type II Error • Missed Detection & Clinical/Fraud Danger",
  "heroSummary": "A False Negative (FN)—a Type II Error or Missed Detection—happens when reality is Positive (`Actual = 1`) yet the model wrongly clears it as Negative (`Predicted = 0`). False Negatives directly crush Recall (`TP/(TP+FN)`) and represent silent failure in cancer screening, fraud prevention, and structural defect sensors.",
  "kpis": [
    {
      "label": "Condition",
      "value": "Actual=1 & Pred=0",
      "sub": "Missed target (Type II)"
    },
    {
      "label": "Sklearn Position",
      "value": "cm[1, 0]",
      "sub": "Bottom-left `[0,1]` matrix"
    },
    {
      "label": "Directly Punishes",
      "value": "Recall = TP/(TP+FN)",
      "sub": "FN rises -> Recall drops"
    },
    {
      "label": "Miss Rate",
      "value": "FNR = FN / (TP + FN)",
      "sub": "1 − Recall (Sensitivity)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a False Negative (FN)?",
      "body": "FN occurs whenever a real positive event exists (`Actual = 1`), yet the classifier fails to detect it and outputs Negative (`Predicted = 0`)—like a malignant tumor scanned 'Healthy', a ₹75,000 card theft cleared as valid, or a crack passing assembly inspection."
    },
    {
      "heading": "Why Are False Negatives Often Called 'Silent Catastrophes'?",
      "body": "False Positives announce themselves visibly (annoyed callers or alert queues), whereas False Negatives slip silently through the system unseen until severe damage—medical crisis, unpaid fraud chargebacks, or student exam failure—surfaces weeks later!"
    },
    {
      "heading": "How Do We Minimize False Negatives?",
      "body": "Lower threshold `τ` (e.g. `0.50 -> 0.25`), increase minority class weight (`class_weight='balanced'`), tune hyperparameters maximizing `Recall` or `F2`, and add discriminative positive indicators during feature engineering."
    },
    {
      "heading": "When Is Zero/Low FN the #1 Priority Over Precision?",
      "body": "Whenever missing a single true event carries critical safety, medical, or high-value financial harm: oncology screening, ICU sepsis alerts, railway bridge crack detection, malware triage, and student at-risk early warning."
    }
  ],
  "metaphors": [
    {
      "icon": "🕵️",
      "title": "Thief Walks Right Past Silent Guard",
      "text": "A genuine thief leaves through the gate while the detector displays green (`Actual=Thief, Pred=Safe`)—zero noisy sirens, total silent loss!"
    },
    {
      "icon": "🩺",
      "title": "False Reassurance Medical Report",
      "text": "Sending an infected dengue patient home with an `'All Clear'` report stops them from getting urgent platelet checks."
    },
    {
      "icon": "📉",
      "title": "The Stealth Cost Inside Dummy 99% Models",
      "text": "Predicting `'Safe'` 100% of the time has `FP = 0`, huge Accuracy, and looks quiet—yet hides 100% `FN` disaster!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Application",
      "Concrete False Negative",
      "Real Harm",
      "Remedy"
    ],
    "rows": [
      [
        "Medical Cancer/Dengue Screen",
        "Sick patient cleared Healthy",
        "Delayed life-saving care",
        "Lower threshold τ; optimize Recall/F2"
      ],
      [
        "Bank Card Theft",
        "₹90,000 stolen transaction approved",
        "Direct financial write-off",
        "Lower τ for high-₹ swipes; class_weight"
      ],
      [
        "Aviation Turbine Sensor",
        "Fractured blade passed safe",
        "Severe safety accident",
        "Fail-safe threshold + double check"
      ],
      [
        "Student Dropout Alert",
        "At-risk student missed by tracker",
        "Zero timely coaching support",
        "Monitor Recall of risk alerts strictly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Type II Error (β Error)",
      "definition": "Statistical term for False Negative (`FN`).",
      "relevance": "Complement of statistical Power (`1 - β = Recall`)."
    },
    {
      "term": "False Negative Rate (FNR)",
      "definition": "`FN / (TP + FN) = 1 − Recall` — fraction of true positives missed.",
      "relevance": "Also known as the Miss Rate."
    },
    {
      "term": "Fail-Safe / Sensitivity Bias",
      "definition": "System engineering preference accepting minor extra alarms rather than risking silent FNs.",
      "relevance": "Common across clinical & industrial safety."
    },
    {
      "term": "`class_weight='balanced'`",
      "definition": "Sklearn weight penalty multiplying loss of rare positive errors upward to slash FN counts.",
      "relevance": "Instant Logistic/Tree fix for imbalanced FN overload!"
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Counting Formula",
      "equation": "FN = Σ_{i=1..N} I(y_true[i] == 1  AND  y_pred[i] == 0)",
      "notes": "In Python/NumPy: `np.sum((y_true == 1) & (y_pred == 0))`."
    },
    {
      "name": "False Negative Rate (Miss Rate)",
      "equation": "FNR = FN / (TP + FN) = 1 − Recall (Sensitivity)",
      "notes": "Fraction of actual positives missed."
    },
    {
      "name": "Negative Predictive Risk",
      "equation": "False Omission Rate (FOR) = FN / (TN + FN) = 1 − NPV",
      "notes": "Probability that a cleared Negative case was actually a missed Positive!"
    },
    {
      "name": "F2 Score (Penalizes FN Heavily)",
      "equation": "F_2 = (5 · Precision · Recall) / (4 · Precision + Recall)",
      "notes": "Weights Recall (cutting FN) twice as strongly as Precision!"
    }
  ],
  "caseStudies": [
    {
      "location": "Jadavpur Hospital Emergency",
      "title": "Why FNR Matters More Than Accuracy",
      "detail": "Model A got 94% Accuracy (`FN=8` critical sepsis misses); tuning cutoff τ=0.22 dropped accuracy slightly to 88% yet cut silent `FN` misses from 8 down to 1!"
    },
    {
      "location": "Barrackpore Coding Early-Warning System",
      "title": "Catching Struggling Freshers Before Finals",
      "detail": "Tuhina tuned Logistic Regression with `class_weight='balanced'`, dropping missed struggling-student FNs from 14 to 3 so extra mock workshops saved them."
    },
    {
      "location": "Kolkata Metro Escalator Safety",
      "title": "Vibration Fault Misses Cut via Lower τ",
      "detail": "Maintenance cost of one unscheduled check (`FP = ₹1,200`) vs one snapped belt (`FN = ₹2,50,000`) sets cutoff τ near `0.05` cleanly."
    },
    {
      "location": "Shyamnagar Credit Risk Audit",
      "title": "Auditing False Omission Rate (FOR)",
      "detail": "Measuring `FN/(TN+FN)` showed 6% of `'Approved'` loans were actually bad risks—triggering stricter credit thresholds."
    }
  ],
  "pitfalls": [
    "Ignoring FNs simply because they generate zero immediate support complaints (the 'silent error' blind spot!).",
    "Assuming lowering `τ = 0.1` fixes everything—without better features, lowering τ too far causes explosive FP alert fatigue.",
    "Evaluating `class_weight='balanced'` on training data without re-calibrating probabilities if exact risk percentages are needed.",
    "Confusing `(y_true == 0) & (y_pred == 1)` (FP) with `(y_true == 1) & (y_pred == 0)` (FN)."
  ],
  "bestPractices": [
    "Report **Miss Rate (`FNR = 1 - Recall`)** directly beside Recall on clinical/fraud reports (`'Model misses 12% of sick patients'`).",
    "Audit worst False Negatives (`min(probs[y_true==1])`) to find which missing features blinded your model.",
    "Use `F2` score or recall-constrained optimization (`Recall >= 95%` target) whenever FN cost dominates.",
    "Apply `class_weight='balanced'` or threshold tuning cleanly on validation splits."
  ],
  "hintPrompt": "Why are False Negatives often harder for operations teams to notice quickly in live production compared to False Positives?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Out of 50 actually malignant patients (`Actual = 1`), a model flags 42 and sends 8 home with `'Healthy'` clearances. State `FN`, `Recall`, and `Miss Rate (FNR)`.",
      "options": [
        {
          "label": "A",
          "text": "FN = 8, Recall = 42/50 = 84.0%, Miss Rate (FNR) = 8/50 = 16.0%"
        },
        {
          "label": "B",
          "text": "FN = 42, Recall = 16%, FNR = 84%"
        },
        {
          "label": "C",
          "text": "FP = 8, Recall = 84%"
        },
        {
          "label": "D",
          "text": "Cannot determine Recall without TN"
        }
      ],
      "correct": "A",
      "explanation": "Recall = TP/(TP+FN) = 42/50 = 84%, leaving FNR = 1 - 0.84 = 16% missed."
    },
    {
      "id": 2,
      "scenario": "Which sklearn parameter or post-processing knob reduces False Negatives cleanly when training on imbalanced medical data?",
      "options": [
        {
          "label": "A",
          "text": "Pass `class_weight='balanced'` during training and/or lower classification threshold `τ` below 0.50"
        },
        {
          "label": "B",
          "text": "Raise threshold `τ` from 0.50 up to 0.90"
        },
        {
          "label": "C",
          "text": "Evaluate only Accuracy"
        },
        {
          "label": "D",
          "text": "Duplicate negative samples 10×"
        }
      ],
      "correct": "A",
      "explanation": "Upweighting minority mistakes and lowering τ both push borderline positives into Predicted = 1."
    }
  ],
  "labFileName": "false_negative_lab.py",
  "teacherNote": "Have Abhronila remember why OR-gating two doctors or models cuts False Negatives (`10% -> 1%`), while AND-gating cuts False Positives—that single engineering insight wins senior interviews!"
};

export default function Topic6() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
