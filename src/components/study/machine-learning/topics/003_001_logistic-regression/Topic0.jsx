import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic0_files/classification_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Classification concept",
  "badgeCategory": "Foundations • Discrete Categorization",
  "heroSummary": "Classification is the supervised learning task of mapping input feature vectors to discrete, finite category labels rather than continuous numbers. Understand why fitting a straight Linear Regression line breaks down on categorical targets and how probabilistic classifiers partition feature space cleanly.",
  "kpis": [
    {
      "label": "Output Type",
      "value": "Discrete Label",
      "sub": "Finite category y ∈ {0, 1, ..., K-1}"
    },
    {
      "label": "Regression Failure",
      "value": "Outlier Shift",
      "sub": "OLS line tilts & leaves [0, 1]"
    },
    {
      "label": "Core Mechanism",
      "value": "Score + Boundary",
      "sub": "Estimate class likelihood & split"
    },
    {
      "label": "Typical Goal",
      "value": "Decision Rule",
      "sub": "Low misclassification / risk cost"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Classification in Machine Learning?",
      "body": "Classification learns a decision function f(X) -> C from labeled examples (x_i, y_i) where each target y_i belongs to a finite set of unordered or discrete classes such as Pass/Fail, Spam/Ham, or Approved/Rejected."
    },
    {
      "heading": "Why Can't Linear Regression Solve Classification?",
      "body": "Ordinary Least Squares (OLS) outputs unbounded real numbers (-∞ to +∞), violating valid probability bounds [0, 1]. Adding one extreme positive example drags the regression slope down and breaks the 0.5 cutoff for borderline points."
    },
    {
      "heading": "How Do Classifiers Partition Feature Space?",
      "body": "Most classifiers compute either a direct rule (decision boundaries/hyperplanes) or posterior class probabilities P(Y=c | X) followed by a threshold decision rule."
    },
    {
      "heading": "When Should You Frame a Task as Classification?",
      "body": "Use classification whenever the stakeholder wants a categorical action or label decision (approve loan, flag UPI fraud, admit patient) instead of predicting an exact currency amount or continuous physical measurement."
    }
  ],
  "metaphors": [
    {
      "icon": "🛂",
      "title": "Howrah Station Ticket Gate",
      "text": "A ticket gate does not compute '72% allowed'; after inspecting QR validity, it snaps cleanly into one discrete gate state: OPEN (Class 1) or BLOCKED (Class 0)."
    },
    {
      "icon": "🌡️",
      "title": "Fever Screening vs Thermometer",
      "text": "Measuring 101.4°F is Regression (continuous scale). Triaging the patient as Normal vs Dengue Suspect vs Critical Admission is Classification."
    },
    {
      "icon": "📏",
      "title": "Stretchy Elastic vs Fixed Hurdle",
      "text": "Fitting a rigid straight OLS line to 0/1 flags stretches wildly when one extreme outlier enters; a probabilistic S-curve holds the boundary steady."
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
        "Target Domain",
        "Continuous ℝ (e.g., Flat Price ₹48.5L)",
        "Discrete Finite Set (e.g., Approved / Rejected)"
      ],
      [
        "Output Interpretation",
        "Expected numeric value E[Y|X]",
        "Class probability P(Y=c|X) + Predicted Class"
      ],
      [
        "Primary Loss Function",
        "MSE / MAE / RMSE",
        "Binary or Categorical Cross-Entropy (Log Loss)"
      ],
      [
        "Linear Extrapolation Effect",
        "Predicts higher continuous amounts",
        "Must saturate softly in [0, 1] without unbounded drift"
      ],
      [
        "Evaluation Metrics",
        "MAE, RMSE, R²",
        "Accuracy, Precision, Recall, F1, ROC-AUC"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Discrete Target Variable",
      "definition": "Target encoding finite distinct groups ({0, 1} or {'Ham', 'Spam'}) where intermediate fractions have no direct physical meaning.",
      "relevance": "Distinguishes classification from continuous regression."
    },
    {
      "term": "Discriminative Classifier",
      "definition": "Model (like Logistic Regression or SVM) that directly learns the boundary or P(Y|X) without modeling P(X|Y).",
      "relevance": "Needs fewer distribution assumptions than generative models."
    },
    {
      "term": "Generative Classifier",
      "definition": "Model (like Naive Bayes) that learns class feature distributions P(X|Y) and applies Bayes theorem.",
      "relevance": "Contrast point for Logistic Regression in BCAC701B."
    },
    {
      "term": "Outlier Leverage on OLS",
      "definition": "Phenomenon where a single far-right Class-1 sample forces an OLS straight line flatter, misclassifying true moderate positives.",
      "relevance": "Direct mathematical reason Sigmoid replaces OLS."
    }
  ],
  "studioMode": "classification_vs_regression",
  "formulas": [
    {
      "name": "Supervised Classification Mapping",
      "equation": "f : ℝ^d  ->  {C_0, C_1, ..., C_{K-1}}",
      "notes": "Maps a d-dimensional feature vector x into a finite discrete label space rather than ℝ."
    },
    {
      "name": "OLS Linear Cutoff Failure Condition",
      "equation": "y_hat = w·x + b   ∉ [0, 1]  for large |x|",
      "notes": "Unbounded outputs prevent treating OLS output as calibrated probability P(Y=1|X)."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax, Barrackpore",
      "title": "Predicting Lab Exam Clearance Instead of Exact Marks",
      "detail": "Sukanta Hui helped Swadeep convert mock test tracking from predicting raw marks (regression) into Early-Intervention Risk Classification (At-Risk vs Safe) so weak students receive extra mentoring early."
    },
    {
      "location": "Kolkata Cyber Cell Prototype",
      "title": "UPI Scam Alert Categorization",
      "detail": "Debangshu showed how one ₹9,50,000 fraud outlier tilted an OLS regression line by 18%, dropping scam detection accuracy until replaced by Logistic Regression."
    }
  ],
  "pitfalls": [
    "Using integer encodings like Arts=1, Commerce=2, Science=3 in Linear Regression, falsely implying Science is 3x Arts.",
    "Ignoring class imbalance (99% safe vs 1% fraud) where predicting 'all safe' gets 99% accuracy while missing every fraud.",
    "Confusing ordered continuous quantities (house price ₹) with discrete action categories."
  ],
  "bestPractices": [
    "Verify target cardinality (`df[target].value_counts()`) before picking Regression vs Classification.",
    "Always output calibrated probability estimates before committing to a hard class label.",
    "Benchmark every classifier against a Stratified/Most-Frequent Dummy Classifier baseline."
  ],
  "hintPrompt": "Suppose you add a student who studied 22 hours/week and passed (y = 1) to a Pass/Fail dataset ranging from 1–9 hours. Why does Linear Regression suddenly misclassify a student who studied 5 hours and passed, while Logistic Regression barely moves?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You need to build an ML pipeline predicting whether an electric bill payment in Salt Lake will be On-Time or Late. Which problem family fits best?",
      "options": [
        {
          "label": "A",
          "text": "Binary Classification with discrete target {0, 1}"
        },
        {
          "label": "B",
          "text": "Simple Linear Regression predicting continuous rupees"
        },
        {
          "label": "C",
          "text": "K-Means Clustering with no labels"
        },
        {
          "label": "D",
          "text": "Principal Component Regression"
        }
      ],
      "correct": "A",
      "explanation": "On-Time vs Late is a supervised task with two mutually exclusive discrete categories."
    },
    {
      "id": 2,
      "scenario": "Why is an OLS regression output y_hat = 1.42 unusable directly as a probability estimate?",
      "options": [
        {
          "label": "A",
          "text": "Probabilities must lie strictly within [0, 1]"
        },
        {
          "label": "B",
          "text": "1.42 means 142% certainty in ML"
        },
        {
          "label": "C",
          "text": "OLS only accepts categorical inputs"
        },
        {
          "label": "D",
          "text": "Probability ignores feature scaling"
        }
      ],
      "correct": "A",
      "explanation": "Valid probability measures satisfy 0 <= P(E) <= 1."
    }
  ],
  "labFileName": "classification_concept_lab.py",
  "teacherNote": "Start every problem by asking: 'Does the business need a measured number or a concrete category decision?' Whenever linear regression yields nonsense probabilities like -0.25 or 1.38, you know you need classification."
};

export default function Topic0() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
