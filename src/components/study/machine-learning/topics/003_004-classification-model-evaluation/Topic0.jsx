import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic0_files/need_for_classification_evaluation_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Need for classification evaluation",
  "badgeCategory": "Foundations • Cost Asymmetry & Beyond Raw Accuracy",
  "heroSummary": "Why can a classifier scoring 99% accuracy still fail catastrophically in hospitals, banking fraud desks, or spam filters? Evaluating classifiers goes far beyond checking correct percentages—measuring error directions, asymmetric business costs (₹), calibration, and minority recall.",
  "kpis": [
    {
      "label": "Dummy Trap",
      "value": "99% Acc -> 0% Recall",
      "sub": "On 1% minority fraud/disease"
    },
    {
      "label": "Regression vs Class",
      "value": "RMSE ≠ Confusion",
      "sub": "Discrete error quadrants matter"
    },
    {
      "label": "Cost Ratio",
      "value": "FN Cost ≠ FP Cost",
      "sub": "Asymmetric real impact (₹)"
    },
    {
      "label": "Diagnostic Core",
      "value": "Confusion Matrix",
      "sub": "Separates TP, FP, FN, TN"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Classification Model Evaluation?",
      "body": "Classification evaluation systematically measures how well discrete categorical predictions ŷ match true ground-truth classes y on unseen held-out test records—auditing both overall hits and the specific kinds of mistakes made."
    },
    {
      "heading": "Why Are Regression Metrics and Bare Accuracy Insufficient?",
      "body": "RMSE/MAE measure smooth distance on continuous prices, which fails on discrete classes (`Spam vs Ham`). Worse, plain Accuracy treats False Alarms (₹500) identically to Missed Cancer or Fraud (₹50,000) and lets a trivial zero-effort classifier brag '99% accurate' on rare 1% positives!"
    },
    {
      "heading": "How Should Classification Models Be Evaluated?",
      "body": "Always start from an out-of-sample 2×2 (or K×K) Confusion Matrix separating TP, FP, FN, and TN. Pair Accuracy with Precision, Recall, F1-score, Specificity, and business Rupee cost weighting before selecting a model or threshold τ."
    },
    {
      "heading": "When Do Evaluation Needs Change Between Domains?",
      "body": "In Jadavpur cancer screening, missed illness (FN) dominates -> evaluate Recall tightly. In Kolkata spam filtering, blocked bills (FP) dominate -> guard Precision strictly. On balanced handwritten digits -> Accuracy + Macro-F1 suffice."
    }
  ],
  "metaphors": [
    {
      "icon": "⚽",
      "title": "Empty-Goal Goalkeeper Illusion",
      "text": "If 99 fans sit in the stands and 1 striker attacks, ignoring every ball still leaves 99% of people untouched—yet your goalkeeper stopped ZERO shots!"
    },
    {
      "icon": "💸",
      "title": "Asymmetric Rupee Error Scale",
      "text": "Calling a valid ₹200 chai swipe 'fraud' costs ₹50 SMS inconvenience (FP); missing an ₹80,000 card theft costs ₹80,000 (FN)—a 1,600× imbalance!"
    },
    {
      "icon": "🩺",
      "title": "Test Score vs Diagnostic Breakdown",
      "text": "Saying a student got '80%' doesn't reveal whether they missed easy topics or tricky proofs. The Confusion Matrix shows EXACTLY which errors occurred."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Scenario",
      "Dominant Risk",
      "Metric Needed",
      "Why Bare Accuracy Fails"
    ],
    "rows": [
      [
        "UPI Fraud Detection (0.5% Fraud)",
        "Missed high-value thefts (FN)",
        "Recall & PR-AUC",
        "Predicting 'Valid' blindly scores 99.5%!"
      ],
      [
        "Corporate Spam Filter",
        "Blocking real job offers/GST bills (FP)",
        "Precision & F0.5",
        "Accuracy ignores whether mistakes blocked real Ham"
      ],
      [
        "Medical Rare Screening",
        "Undiagnosed patient (FN)",
        "Sensitivity & NPV",
        "High TN count hides missed positive patients"
      ],
      [
        "Balanced Handwritten Digits (0–9)",
        "Equal misclassifications",
        "Accuracy & Macro-F1",
        "Works reasonably only here because classes balance!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Accuracy Paradox",
      "definition": "Situation where a completely useless majority-class dummy model achieves huge Accuracy (>95%) on skewed data.",
      "relevance": "Primary reason we learn Precision, Recall, and F1."
    },
    {
      "term": "Cost Asymmetry",
      "definition": "False Positives and False Negatives carrying dramatically unequal financial or human costs.",
      "relevance": "Drives metric selection and probability threshold τ."
    },
    {
      "term": "Out-of-Sample Generalization",
      "definition": "Measuring metrics strictly on unseen test/CV folds rather than memorized training points.",
      "relevance": "1-NN achieves 100% training accuracy trivially while generalizing poorly."
    },
    {
      "term": "Decision Threshold τ",
      "definition": "Probability cutoff converting continuous `.predict_proba()` into discrete `0/1` classes.",
      "relevance": "Metric balance changes dramatically as τ shifts from 0.50."
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Expected Classification Cost (₹)",
      "equation": "Total Cost = (FP × Cost_FP) + (FN × Cost_FN)",
      "notes": "Minimizing error count (`FP + FN`) assumes `Cost_FP == Cost_FN`, which almost never holds in production!"
    },
    {
      "name": "Dummy Majority Baseline Floor",
      "equation": "Baseline Accuracy = max_k (N_k / N)",
      "notes": "Any real model MUST meaningfully beat baseline prevalence AND catch positive class recall!"
    },
    {
      "name": "Zero-One Loss Expectation",
      "equation": "L_{0-1}(y, ŷ) = 1 if y ≠ ŷ else 0   ⇒   Error Rate = 1 − Accuracy",
      "notes": "Standard symmetric penalty hidden behind plain Accuracy."
    },
    {
      "name": "Bayes Optimal Cost Threshold",
      "equation": "τ* = Cost_FP / (Cost_FP + Cost_FN)",
      "notes": "Example: if FN costs 9× FP, lower alarm threshold τ* = 1/(1+9) = 0.10!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech UPI Operations",
      "title": "99.2% Accuracy Trap Caught by Debangshu",
      "detail": "A vendor boasted 99.2% Accuracy on 10,000 Barrackpore transactions; checking the Confusion Matrix exposed 0 True Positives out of 80 real frauds (₹14,00,000 loss!)."
    },
    {
      "location": "Barrackpore Coaching Admission CRM",
      "title": "Equal Errors ≠ Equal Revenue Loss",
      "detail": "Missing a ready admission inquiry (FN) costs ₹12,000 tuition, whereas calling one casual visitor (FP) costs ₹20—shifting focus strictly to Recall."
    },
    {
      "location": "Jadavpur Exam Paper Checker",
      "title": "Why Training Metrics Lie on KNN K=1",
      "detail": "Sachin got 100% accuracy evaluating K=1 on `X_train`; held-out test split revealed 74% accuracy—proving evaluation MUST run out-of-sample."
    },
    {
      "location": "Shyamnagar Diagnostic Wing",
      "title": "Calibrating Screening Thresholds",
      "detail": "Lowering decision threshold τ from 0.50 to 0.22 boosted early detection recall from 64% to 93% before secondary doctor confirmation."
    }
  ],
  "pitfalls": [
    "Judging a rare-disease or fraud model solely by `accuracy_score(y_test, y_pred)`.",
    "Reporting metrics computed on `X_train` (`fit` memory) instead of unseen test or cross-validation splits.",
    "Assuming scikit-learn's default cutoff `0.50` maximizes business value across asymmetric Rupee cost ratios.",
    "Applying Regression metrics (`MSE`, `R²`) to multi-class labels `{0, 1, 2}`."
  ],
  "bestPractices": [
    "Always print a full Confusion Matrix alongside Accuracy, Precision, Recall, and F1 on unseen test sets.",
    "Compute the Dummy Baseline (`max_class / N`) first so you know what 'doing nothing' already achieves.",
    "Translate FP and FN into concrete domain costs (₹, clinical time, safety) before picking winning models.",
    "Use `StratifiedKFold` cross-validation when test sample counts are modest or skewed."
  ],
  "hintPrompt": "Wait: if a Barrackpore fraud detector scores 99.4% accuracy on 10,000 UPI swipes, can you declare it production-ready without knowing TP and FN?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Among 1,000 medical samples in Ichapur, 20 are positive (2%) and 980 negative. Model A scores 98.0% Accuracy by predicting Negative for everyone. Should you deploy Model A?",
      "options": [
        {
          "label": "A",
          "text": "No — Model A has 0% Recall (`TP = 0`), missing all 20 positive patients despite 98% accuracy!"
        },
        {
          "label": "B",
          "text": "Yes — 98% is outstanding performance"
        },
        {
          "label": "C",
          "text": "Yes — Precision is 100%"
        },
        {
          "label": "D",
          "text": "Only after computing R²"
        }
      ],
      "correct": "A",
      "explanation": "Classic Accuracy Paradox: predicting majority class gets `980/1000 = 98%` while catching zero sick patients."
    },
    {
      "id": 2,
      "scenario": "Model X makes 5 False Positives and 20 False Negatives; Model Y makes 20 False Positives and 2 False Negatives. If 1 FN costs ₹5,000 and 1 FP costs ₹200, which model wins?",
      "options": [
        {
          "label": "A",
          "text": "Model Y (`20×₹200 + 2×₹5,000 = ₹14,000`) beats Model X (`₹1,01,000`) easily despite more total errors!"
        },
        {
          "label": "B",
          "text": "Model X wins because 25 total errors > 22"
        },
        {
          "label": "C",
          "text": "Wait — Model X had fewer mistakes (`25 > 22`?) Still check costs!"
        },
        {
          "label": "D",
          "text": "Both tie at equal accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Model Y's total business cost is ₹14,000 vs Model X's ₹1,01,000—showing why cost-aware metrics beat raw error counts!"
    }
  ],
  "labFileName": "need_for_classification_evaluation_lab.py",
  "teacherNote": "Tell Debangshu and Sachin: whenever someone brags 'My model got 98% accuracy!' without showing TP, FP, and FN—your very first question should always be 'What percentage of your dataset was Class 1?'"
};

export default function Topic0() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
