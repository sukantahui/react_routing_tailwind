import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic1_files/regression_vs_classification_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Regression vs classification",
  "badgeCategory": "Problem Formulation • Task Selection",
  "heroSummary": "Choosing between regression and classification defines your loss function, output representation, and evaluation metrics: regression predicts continuous magnitudes on a number line, whereas classification assigns discrete class labels or probabilities.",
  "kpis": [
    {
      "label": "Regression Y",
      "value": "Continuous ℝ",
      "sub": "E.g., ₹4,85,000 salary"
    },
    {
      "label": "Classification Y",
      "value": "Discrete {0,1..K}",
      "sub": "E.g., Placed / Not Placed"
    },
    {
      "label": "Error Measure",
      "value": "MSE / RMSE / MAE",
      "sub": "vs Accuracy / F1 / LogLoss"
    },
    {
      "label": "Geometry",
      "value": "Best-Fit Line",
      "sub": "vs Decision Boundary"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Separates Them?",
      "body": "Regression fits a surface passing near data points to output real numbers; classification draws separating boundaries between groups so new inputs land in discrete buckets."
    },
    {
      "heading": "Why Is Task Framing Critical?",
      "body": "Using Accuracy on a price predictor or MSE on uncalibrated multi-class integer codes {0:'Arts', 1:'Science', 2:'Commerce'} produces mathematical nonsense because categories have no arithmetic average."
    },
    {
      "heading": "How Do Outputs and Losses Differ?",
      "body": "Regression outputs ŷ ∈ ℝ evaluated via distance (y - ŷ)² or |y - ŷ|. Classification outputs discrete labels or probability vectors evaluated by Cross-Entropy, Precision, Recall, and Confusion Matrices."
    },
    {
      "heading": "When Can One Problem Become the Other?",
      "body": "You can convert regression to classification by binning (e.g., predicting exact marks → regression; predicting Grade A/B/C → classification), though binning discards granular numerical precision."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Thermometer vs Fever Alert",
      "text": "A thermometer gives a continuous reading like 101.4°F (regression); a triage nurse stamping 'Fever / Normal' performs binary classification."
    },
    {
      "icon": "🛣️",
      "title": "Highway Road vs Toll Gates",
      "text": "Regression models the smooth elevation along the road; classification places toll gates that split traffic into distinct lanes."
    },
    {
      "icon": "⚖️",
      "title": "Weighing Scale vs Parcel Tier",
      "text": "Post offices weigh parcels in grams continuously (regression), then apply threshold buckets like Under-500g vs Over-500g (classification)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Regression",
      "Classification"
    ],
    "rows": [
      [
        "Target Variable Y",
        "Continuous / Real-valued (height, price in ₹, CGPA)",
        "Discrete / Nominal / Ordinal classes (Pass/Fail, Spam/Ham)"
      ],
      [
        "Geometric Role of Model",
        "Curve passing through cloud of points",
        "Hyperplane / boundary dividing feature space"
      ],
      [
        "Common Loss Function",
        "Squared Error (MSE), Absolute Error (MAE)",
        "Binary / Categorical Cross-Entropy, Hinge Loss"
      ],
      [
        "Evaluation Metrics",
        "RMSE, MAE, R², MAPE",
        "Accuracy, Precision, Recall, F1, ROC-AUC"
      ],
      [
        "Ordering of Targets",
        "Meaningful distance (₹80k - ₹60k = ₹20k)",
        "Often unordered ({Dog, Cat, Bird})"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Boundary",
      "definition": "The dividing surface in feature space where a classifier switches its predicted category.",
      "relevance": "Visualizes classification vs regression's 'trend line through points'."
    },
    {
      "term": "Thresholding / Discretization",
      "definition": "Converting continuous values (like 72.5 marks) into discrete labels (like 'First Division' >= 60).",
      "relevance": "Explains how regression predictions can power rule-based decisions without losing training detail."
    },
    {
      "term": "MSE vs Cross-Entropy",
      "definition": "Squared distance loss for real targets vs information-theoretic divergence for probability labels.",
      "relevance": "Using the wrong loss harms gradient signals and statistical interpretation."
    },
    {
      "term": "Ordinal Target",
      "definition": "Discrete ordered levels like Low / Medium / High.",
      "relevance": "Sits on the borderline between pure nominal classification and continuous regression."
    }
  ],
  "studioMode": "reg_vs_class",
  "formulas": [
    {
      "name": "Regression Residual Loss (Squared Error)",
      "equation": "MSE = (1/n) · Σ (y_i - ŷ_i)²",
      "notes": "Penalizes larger numerical gaps quadratically in squared target units."
    },
    {
      "name": "Classification Error Rate",
      "equation": "Err = (1/n) · Σ I(y_i ≠ ŷ_i)",
      "notes": "Counts exact label mismatches; ignores how close a continuous magnitude was."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Placement Cell",
      "title": "Dual View: Package Amount vs Placement Status",
      "detail": "For graduating BCA students, predicting 'Placed vs Unplaced' is binary classification, whereas predicting expected CTC in ₹ Lakhs (e.g. ₹4.8 LPA) for placed offers is Simple/Multiple Linear Regression."
    },
    {
      "location": "Kolkata Loan Desk",
      "title": "Default Risk vs Approved Credit Limit",
      "detail": "A bank first classifies whether an applicant will 'Default vs Repay', then uses regression to decide the exact rupee credit limit (₹50,000 to ₹5,00,000)."
    }
  ],
  "pitfalls": [
    "Using Linear Regression directly for binary {0, 1} labels without bounding, yielding predictions like 1.45 or -0.3.",
    "Calculating 'Accuracy' on a continuous price model (almost no real-valued prediction matches to the exact paisa!).",
    "Prematurely turning continuous marks into Pass/Fail before exploratory analysis, throwing away rich information."
  ],
  "bestPractices": [
    "Keep targets continuous during training whenever possible — you can always threshold predicted numbers afterward.",
    "Inspect target unique values and units on day one to pick either regression or classification cleanly.",
    "Use RMSE/R² solely for regression and Confusion Matrix/F1 solely for classification."
  ],
  "hintPrompt": "If Logistic Regression predicts a probability p between 0 and 1, why is it still grouped under Classification algorithms rather than Regression?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You are building two models for a Durgapur hospital: Model 1 predicts 'Length of stay in days (2.5, 4.0, 9.5)'; Model 2 predicts 'Readmitted within 30 days (Yes/No)'. Which pairing is correct?",
      "options": [
        {
          "label": "A",
          "text": "Model 1 = Regression; Model 2 = Classification"
        },
        {
          "label": "B",
          "text": "Model 1 = Classification; Model 2 = Regression"
        },
        {
          "label": "C",
          "text": "Both are Regression"
        },
        {
          "label": "D",
          "text": "Both are Classification"
        }
      ],
      "correct": "A",
      "explanation": "Days of stay is continuous numerical magnitude (Regression), while Yes/No readmission is a binary discrete label (Classification)."
    },
    {
      "id": 2,
      "scenario": "A student encodes departments as {0: 'Physics', 1: 'Chemistry', 2: 'History'} and fits Simple Linear Regression predicting Department from Attendance. Why is this flawed?",
      "options": [
        {
          "label": "A",
          "text": "Department integers represent unordered categories, so predicting '1.35' has no meaning"
        },
        {
          "label": "B",
          "text": "Linear Regression cannot run with fewer than 5 classes"
        },
        {
          "label": "C",
          "text": "Attendance is continuous"
        },
        {
          "label": "D",
          "text": "Python rejects integer targets"
        }
      ],
      "correct": "A",
      "explanation": "Nominal class codes lack quantitative order or spacing; Chemistry is not the midpoint between Physics and History."
    }
  ],
  "labFileName": "regression_vs_classification_lab.py",
  "teacherNote": "Remind students of a golden exam rule: 'Logistic Regression has Regression in its name because it computes a linear log-odds score, yet its task is Classification!'"
};

export default function Topic1() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
