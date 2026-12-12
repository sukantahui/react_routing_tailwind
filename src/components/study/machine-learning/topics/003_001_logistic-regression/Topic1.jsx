import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic1_files/binary_classification_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Binary classification",
  "badgeCategory": "Problem Structure • Two Mutually Exclusive Outcomes",
  "heroSummary": "Binary classification narrows prediction down to exactly two mutually exclusive outcomes encoded as {0, 1}. Master Bernoulli probability semantics, positive-vs-negative class conventions, base rates, and why encoding the minority risk class as 1 simplifies Precision, Recall, and threshold alerts.",
  "kpis": [
    {
      "label": "Class Cardinality",
      "value": "K = 2",
      "sub": "Positive (1) vs Negative (0)"
    },
    {
      "label": "Probability Law",
      "value": "p + (1 - p) = 1",
      "sub": "Single output defines both classes"
    },
    {
      "label": "Distribution",
      "value": "Bernoulli(p)",
      "sub": "P(Y=y) = p^y (1-p)^(1-y)"
    },
    {
      "label": "Convention",
      "value": "Event = 1",
      "sub": "Encode target condition as Positive"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Binary Classification?",
      "body": "Binary classification predicts a dichotomous outcome y ∈ {0, 1}: Fraud vs Legitimate, Pass vs Fail, Malignant vs Benign, Churn vs Retained. Because probabilities sum to 1, knowing P(Y=1|X) automatically determines P(Y=0|X) = 1 - P(Y=1|X)."
    },
    {
      "heading": "Why Only One Sigmoid Output Neuron Is Needed",
      "body": "Unlike 3+ classes, binary tasks require only one score z and one probability p = σ(z). Predicting the negative complement follows trivially via subtraction from 1.0."
    },
    {
      "heading": "How Class Encoding Choices Affect Metrics",
      "body": "Precision, Recall, and F1 are evaluated specifically for Positive Class (1). Therefore, always encode the critical event you want to detect (Fraud, Disease, Churn) as 1."
    },
    {
      "heading": "When Binary Decomposition Appears Elsewhere",
      "body": "Even complex multiclass and multi-label pipelines often decompose problems into combinations of binary classifiers (One-vs-Rest or hierarchical binary trees)."
    }
  ],
  "metaphors": [
    {
      "icon": "🪙",
      "title": "Loaded Coin Flip (Bernoulli)",
      "text": "Every binary prediction estimates the bias p of a single coin weighted by evidence X: Heads (1) with chance p, Tails (0) with chance 1-p."
    },
    {
      "icon": "🚨",
      "title": "Fire Alarm Binary Sensor",
      "text": "Normal air = Class 0 (Negative). Smoke detected = Class 1 (Positive). You tune alarm metrics around catching the Class-1 emergency."
    },
    {
      "icon": "⚖️",
      "title": "See-Saw Sum to 1.0",
      "text": "When P(Pass) rises from 0.65 to 0.85, P(Fail) automatically drops from 0.35 to 0.15 — only one degree of freedom exists."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Binary Scenario",
      "Negative Class (0)",
      "Positive Class (1)",
      "Costliest Mistake"
    ],
    "rows": [
      [
        "Spam Filtering",
        "Ham / Normal Mail",
        "Spam Mail",
        "False Positive (blocking job offer email)"
      ],
      [
        "Medical Screening",
        "Healthy",
        "Disease Present",
        "False Negative (missing sick patient)"
      ],
      [
        "Bank Loan Underwriting",
        "Defaulter / High Risk",
        "Safe Repayer (or Default=1)",
        "False Approval of bad borrower"
      ],
      [
        "Student Pass/Fail",
        "Fail",
        "Pass (or At-Risk=1)",
        "Missing an At-Risk student before finals"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Positive Class (Y = 1)",
      "definition": "The primary event of interest or anomaly being flagged by a binary classifier.",
      "relevance": "Precision and Recall are measured directly on Class 1."
    },
    {
      "term": "Negative Class (Y = 0)",
      "definition": "The baseline, absence, or normal alternative state in a binary problem.",
      "relevance": "Probabilities always equal 1 - P(Y=1|X)."
    },
    {
      "term": "Bernoulli Distribution",
      "definition": "Discrete distribution over {0, 1} with single parameter p = P(Y=1).",
      "relevance": "Provides the exact likelihood formula underlying Log Loss."
    },
    {
      "term": "Class Base Rate (Prevalence)",
      "definition": "Proportion of true Class-1 instances present in the population before looking at features.",
      "relevance": "Severe skew (e.g., 2% positives) dictates sampling and threshold strategy."
    }
  ],
  "studioMode": "classification_vs_regression",
  "formulas": [
    {
      "name": "Bernoulli Probability Mass Function",
      "equation": "P(Y = y | x) = p^y · (1 - p)^(1 - y),   y ∈ {0, 1}",
      "notes": "Compactly evaluates to p when y=1 and (1-p) when y=0."
    },
    {
      "name": "Complementary Probability Law",
      "equation": "P(Y = 0 | x) = 1 - P(Y = 1 | x)",
      "notes": "Only one parameter set w is needed for binary logistic regression."
    }
  ],
  "caseStudies": [
    {
      "location": "Naihati Co-operative Bank",
      "title": "Encoding Loan Default vs Approval Cleanly",
      "detail": "Abhronila compared flipping Positive=Default vs Positive=Approved and discovered Recall changed completely unless alerts matched the encoded Class-1 event consistently."
    },
    {
      "location": "Ichapur Diagnostics Lab",
      "title": "Binary Dengue NS1 Rapid Screening",
      "detail": "Mahima analyzed skewed screening records (8% positive) and adjusted Positive=Dengue so Recall tracked true infected patients accurately."
    }
  ],
  "pitfalls": [
    "Encoding Yes/No randomly (sometimes No=1, Yes=0 across datasets), inverting model explanations.",
    "Using two Softmax outputs unnecessarily for K=2 when one weight vector w suffices cleanly.",
    "Ignoring missing target mappings such as 'pass', 'Pass', 'PASS ' creating 3+ accidental classes."
  ],
  "bestPractices": [
    "Standardize string labels (`.str.strip().str.lower().map({'no':0, 'yes':1})`) before splitting.",
    "Explicitly document what `1` represents at the top of your modeling notebook and API response.",
    "Inspect class counts with `value_counts(normalize=True)` before any training."
  ],
  "hintPrompt": "If a spam detector reports P(Spam | email) = 0.22, you don't need a second neural output for Ham. What is P(Ham | email) immediately, and why?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In an airport baggage threat detector, threats occur in 0.4% of bags. Which label should be encoded as Positive Class (1)?",
      "options": [
        {
          "label": "A",
          "text": "Threat Present = 1 so Precision/Recall monitor threat detection"
        },
        {
          "label": "B",
          "text": "Safe Bag = 1 because it happens 99.6% of the time"
        },
        {
          "label": "C",
          "text": "Encode both as 0"
        },
        {
          "label": "D",
          "text": "Encoding order has zero impact on Recall"
        }
      ],
      "correct": "A",
      "explanation": "Metrics like Recall track sensitivity toward Class 1; encode the target event of interest as 1."
    },
    {
      "id": 2,
      "scenario": "In Bernoulli notation P(Y=y) = p^y (1-p)^(1-y), what does it simplify to when y = 0?",
      "options": [
        {
          "label": "A",
          "text": "1 - p"
        },
        {
          "label": "B",
          "text": "p"
        },
        {
          "label": "C",
          "text": "0"
        },
        {
          "label": "D",
          "text": "p^2"
        }
      ],
      "correct": "A",
      "explanation": "When y = 0, p^0 = 1 and (1-p)^1 = 1-p."
    }
  ],
  "labFileName": "binary_classification_lab.py",
  "teacherNote": "Always decide upfront what 'Class 1' means in human terms and write it right beside your dataset schema. Confusion between 0 and 1 inversions causes more real-world ML bugs than math errors!"
};

export default function Topic1() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
