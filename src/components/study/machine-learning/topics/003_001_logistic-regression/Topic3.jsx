import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic3_files/logistic_regression_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Logistic Regression",
  "badgeCategory": "Core Model • Generalized Linear Classifier",
  "heroSummary": "Despite having 'Regression' in its name, Logistic Regression is a foundational supervised classification algorithm. It operates as a two-stage Generalized Linear Model: first computing an unbounded linear combination z = w^T x + b (log-odds), then passing z through the non-linear Logistic Sigmoid function.",
  "kpis": [
    {
      "label": "Model Type",
      "value": "Linear Classifier",
      "sub": "Produces flat decision boundary"
    },
    {
      "label": "Two-Stage Flow",
      "value": "z = w·x+b → σ(z)",
      "sub": "Linear logit + Sigmoid squash"
    },
    {
      "label": "Why 'Regression'?",
      "value": "Fits Log-Odds",
      "sub": "Regresses linearly on ln(p/(1-p))"
    },
    {
      "label": "Interpretability",
      "value": "High (Weights)",
      "sub": "Sign & magnitude reveal direction"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Logistic Regression?",
      "body": "Logistic Regression is a parametric probabilistic classifier that models the log-odds of a binary outcome as a linear function of input features and maps that linear score into a bounded probability p ∈ (0, 1) using the Logistic Sigmoid function."
    },
    {
      "heading": "Why Is It Named 'Regression' If It Classifies?",
      "body": "At its mathematical heart, it performs linear regression on a continuous transformed target: the Log-Odds (logit) ln(p / (1 - p)), which spans (-∞, +∞) just like ordinary continuous targets!"
    },
    {
      "heading": "How Does Information Flow Inside Logistic Regression?",
      "body": "Step 1 multiplies features by weights and adds bias: z = w_1 x_1 + ... + w_d x_d + b. Step 2 passes z through σ(z) = 1 / (1 + e^(-z)). Step 3 compares probability p against cutoff τ."
    },
    {
      "heading": "When Should Logistic Regression Be Your First Baseline?",
      "body": "Always start classification projects with Logistic Regression when you need fast training, calibrated probabilities, low variance on tabular datasets, and regulator-friendly feature explanations (banking, healthcare, admissions)."
    }
  ],
  "metaphors": [
    {
      "icon": "🧮",
      "title": "Two-Stage Juicer + Filter",
      "text": "Stage 1 mixes weighted ingredients into raw score z (sweet minus sour); Stage 2 squeezes z cleanly through a 0%–100% probability gauge."
    },
    {
      "icon": "🏛️",
      "title": "Credit Committee Scoreboard",
      "text": "Salary adds +points, Debt subtracts -points (linear stage), then a bank curve converts net points into exact Repayment Probability."
    },
    {
      "icon": "⚖️",
      "title": "White-Box Auditable Judge",
      "text": "Unlike black-box deep networks, banks in Kolkata can point directly to positive w_cibil or negative w_debt weights to explain every decision legally."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Aspect",
      "Linear Regression",
      "Logistic Regression"
    ],
    "rows": [
      [
        "Task",
        "Continuous Value Prediction",
        "Discrete Category Classification"
      ],
      [
        "Core Equation",
        "y_hat = w·x + b",
        "p = 1 / (1 + e^(-(w·x + b)))"
      ],
      [
        "Output Range",
        "(-∞, +∞)",
        "(0, 1) Probability -> {0, 1}"
      ],
      [
        "Loss Function",
        "MSE (Closed-form OLS / GD)",
        "Binary Cross-Entropy (Log Loss — iterative GD/L-BFGS)"
      ],
      [
        "Boundary / Fit",
        "Best-fit line through scatter points",
        "Hyperplane separating classes cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Generalized Linear Model (GLM)",
      "definition": "Statistical framework linking a linear predictor z = w^T x + b to non-Gaussian targets via a smooth link function (here logit).",
      "relevance": "Places Linear & Logistic Regression inside one unified theory."
    },
    {
      "term": "Logit Link Function",
      "definition": "Function mapping probability p in (0, 1) cleanly to unbounded linear score z = ln(p / (1-p)).",
      "relevance": "Inverse of the Sigmoid response function."
    },
    {
      "term": "Parametric Classifier",
      "definition": "Model summarizing training data into a fixed vector of d+1 learned parameters (w, b) regardless of future N.",
      "relevance": "Gives O(d) lightning-fast inference compared to KNN's O(N·d)."
    },
    {
      "term": "Regularization (L1 / L2)",
      "definition": "Penalty added to Log Loss (controlled in sklearn by inverse strength C) shrinking extreme weights when features are sparse or separable.",
      "relevance": "Prevents weights shooting toward infinity on separable data."
    }
  ],
  "studioMode": "sigmoid_curve",
  "formulas": [
    {
      "name": "Logistic Regression Hypothesis Function",
      "equation": "h_w(x) = P(Y = 1 | x; w, b) = 1 / (1 + e^(-(w^T x + b)))",
      "notes": "Combines linear dot product w^T x + b directly with sigmoid squashing."
    },
    {
      "name": "Linear Log-Odds Identity",
      "equation": "ln( P(Y=1|x) / (1 - P(Y=1|x)) ) = w^T x + b",
      "notes": "Reveals why it is literally 'linear regression on log-odds'."
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Fintech Hub",
      "title": "Auditable Micro-Loan Underwriting",
      "detail": "Debangshu deployed regularized Logistic Regression with 6 scaled financial features so RBI compliance officers could trace every single approval/rejection weight openly."
    },
    {
      "location": "Jadavpur Hospital Triage",
      "title": "Interpretable Diabetes Risk Calculator",
      "detail": "Abhronila built an outpatient checklist where glucose (+0.045/mg) and BMI (+0.09/unit) combined cleanly into calibrated 10-year risk probabilities."
    }
  ],
  "pitfalls": [
    "Forgetting feature scaling (`StandardScaler`) — L2 regularization unfairly shrinks weights of small-scale features if units differ wildly.",
    "Calling `LogisticRegression` a regressor during viva exams! Remember: it is strictly a classifier.",
    "Ignoring non-linear interactions (e.g., circular class patterns) without adding polynomial/domain features."
  ],
  "bestPractices": [
    "Standardize continuous inputs (`StandardScaler`) inside a pipeline before fitting `LogisticRegression`.",
    "Inspect learned coefficients `coef_` and intercepts `intercept_` to verify domain sanity (e.g., higher income shouldn't decrease safe score unexpectedly).",
    "Tune inverse regularization parameter `C` via cross-validation (`C=0.1, 1, 10`)."
  ],
  "hintPrompt": "Why do regularized Logistic Regression weights stay finite even when two classes are 100% linearly separable, whereas unregularized Log-Loss tries to push weights toward infinity?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "During an internship interview in Kolkata, an engineer asks: 'If Logistic Regression computes w^T x + b, why does it create a linear decision boundary even though Sigmoid is curved?'",
      "options": [
        {
          "label": "A",
          "text": "Setting σ(z) = 0.5 implies w^T x + b = 0, which is strictly a straight hyperplane"
        },
        {
          "label": "B",
          "text": "Because scikit-learn drops the exponential function during testing"
        },
        {
          "label": "C",
          "text": "Sigmoid is actually piecewise linear"
        },
        {
          "label": "D",
          "text": "Only deep nets have boundaries"
        }
      ],
      "correct": "A",
      "explanation": "Monotonic σ(z) >= 0.5 corresponds exactly to linear inequality w^T x + b >= 0."
    },
    {
      "id": 2,
      "scenario": "In scikit-learn, setting smaller C (e.g., C = 0.05 instead of C = 10.0) in LogisticRegression does what?",
      "options": [
        {
          "label": "A",
          "text": "Applies STRONGER regularization (smaller penalty inverse), shrinking weights closer to 0"
        },
        {
          "label": "B",
          "text": "Disables regularization completely"
        },
        {
          "label": "C",
          "text": "Turns Logistic Regression into Linear Regression"
        },
        {
          "label": "D",
          "text": "Doubles learning rate"
        }
      ],
      "correct": "A",
      "explanation": "C is inverse regularization strength (C = 1/lambda); smaller C = stronger penalty."
    }
  ],
  "labFileName": "logistic_regression_lab.py",
  "teacherNote": "Remember the golden identity: Logistic Regression is literally a single sigmoid neuron! Understanding its weights, scaling sensitivity, and intercept puts 70% of deep neural networks in clear focus immediately."
};

export default function Topic3() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
