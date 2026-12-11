import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic0_files/need_for_model_evaluation_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Need for model evaluation",
  "badgeCategory": "Foundations • Baseline vs Validated Performance",
  "heroSummary": "Fitting a regression equation does not prove it works reliably. Model evaluation quantifies how closely forecasts track ground truth in real business units (₹, marks), verifies improvement over naive mean/median baselines, and prevents silent deployment failures.",
  "kpis": [
    {
      "label": "Core Question",
      "value": "How Wrong?",
      "sub": "Quantifies forecast miss size"
    },
    {
      "label": "Dummy Baseline",
      "value": "Predict ȳ",
      "sub": "Minimum hurdle to beat"
    },
    {
      "label": "Wrong Metric Trap",
      "value": "No Accuracy!",
      "sub": "Exact float matches = 0%"
    },
    {
      "label": "Outcome Goal",
      "value": "Safe Generalization",
      "sub": "Unseen real-world readiness"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Regression Model Evaluation?",
      "body": "Evaluation measures the discrepancy between actual target values y_i and predicted values ŷ_i across training and held-out test observations, checking magnitude, distribution shape, and business cost."
    },
    {
      "heading": "Why Can't Classification Accuracy Measure Regression?",
      "body": "In continuous price prediction, guessing ₹49.85L on a ₹50.00L flat is great — yet exact equality (49.85 == 50.00) registers 0% accuracy! Continuous outputs demand distance metrics (MAE, MSE, RMSE) and explained variance (R²)."
    },
    {
      "heading": "How Do Benchmarks Anchor Evaluation?",
      "body": "Compare every candidate model against a Zero-Intelligence Dummy Regressor predicting constant mean ȳ (for MSE/RMSE) or sample median (for MAE). A complex ML pipeline scoring worse than ȳ failed completely."
    },
    {
      "heading": "When Must Evaluation Occur?",
      "body": "Before model selection (establishing baseline hurdle), during cross-validation (choosing features/algorithms), before production launch (held-out test gate), and post-launch (monitoring drift)."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Cricket Run-Rate vs Win Margin",
      "text": "Training fit tells you practice net shots looked neat; evaluation on unseen match pitches tells you actual runs scored against real bowling."
    },
    {
      "icon": "🪜",
      "title": "Minimum Rung on the Ladder (Dummy Baseline)",
      "text": "Anyone can guess today's temperature by quoting last year's average! Evaluation proves your regression model actually climbs cleanly above that lazy baseline."
    },
    {
      "icon": "🧾",
      "title": "Hospital Lab Report (Multiple Vital Signs)",
      "text": "Doctors never read blood pressure alone — they read pulse, sugar, and temperature together. Regression needs BOTH unit error (RMSE/MAE) AND diagnostic residual checks."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Method",
      "What It Answers",
      "Blind Spot If Used Alone"
    ],
    "rows": [
      [
        "Dummy Baseline Comparison",
        "Does the model beat guessing constant ȳ?",
        "Does not reveal outlier skew"
      ],
      [
        "MAE / RMSE",
        "Average miss in target units (₹, marks)",
        "Hides whether model is curved or biased"
      ],
      [
        "R² (Explained Variance)",
        "Fraction of variance reduced over ȳ",
        "Blind to exact rupee error scale & fake training noise lift"
      ],
      [
        "Residual Scatter Plot",
        "Are errors random or patterned (U-shape/fan)?",
        "Visual, needs paired numeric RMSE"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dummy Regressor Baseline",
      "definition": "Naive benchmark predicting sample mean ȳ (minimizes SSE/MSE) or median (minimizes MAE) identically for all inputs.",
      "relevance": "Sets R² = 0 floor; every useful model must decisively beat this error."
    },
    {
      "term": "Out-of-Sample Generalization",
      "definition": "Accuracy of frozen model parameters on unseen data points excluded during training.",
      "relevance": "The sole true measure of real-world usefulness."
    },
    {
      "term": "Loss Function vs Evaluation Metric",
      "definition": "Loss (e.g., MSE) drives optimization smoothly during training; Evaluation Metrics (e.g., MAE, Business Profit ₹) communicate final quality.",
      "relevance": "They can match or intentionally differ depending on stakeholder goals."
    },
    {
      "term": "Model Drift",
      "definition": "Gradual rise in live prediction error over time as real estate rates or salaries shift away from training era.",
      "relevance": "Requires continuous post-deployment error tracking."
    }
  ],
  "studioMode": "error_fundamentals",
  "formulas": [
    {
      "name": "Relative Improvement Over Naive Mean Baseline",
      "equation": "Skill Score = 1 - ( Model_MSE / Baseline_Mean_MSE ) = R²",
      "notes": "Proves why R² literally measures % MSE reduction relative to always guessing ȳ!"
    },
    {
      "name": "Dummy Median Baseline Benchmark (for MAE)",
      "equation": "MAE_dummy = (1 / n) · Σ |y_i - median(y)|",
      "notes": "Fair constant benchmark whenever MAE serves as primary KPI."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Flat Price Portal",
      "title": "Exposing a Model Worse Than Guessing Average Price",
      "detail": "Trained carelessly on mismatched sq ft units, an initial prototype scored Test RMSE = ₹19.4L whereas simply guessing mean price ₹65L scored ₹16.2L — immediate dummy baseline check blocked a broken launch!"
    },
    {
      "location": "Barrackpore Tuition Performance Tracker",
      "title": "Pairing Numeric RMSE With Domain Expectations",
      "detail": "Sukanta Hui showed Mamata and Debangshu that reducing RMSE from 14 marks (mean guess) down to 2.1 marks gave genuine guidance for individual student mentoring."
    }
  ],
  "pitfalls": [
    "Deploying a regression model solely because `.fit()` finished without Python errors.",
    "Evaluating continuous target forecasts using classification `accuracy_score()`.",
    "Reporting only training R² without comparing against a held-out test split and dummy baseline."
  ],
  "bestPractices": [
    "Always compute the naive Mean/Median Dummy Regressor score BEFORE building complex pipelines.",
    "Report at least TWO complementary numbers: one scale-aware unit error (MAE or RMSE in ₹/marks) and one normalized skill score (Test R²).",
    "Establish automated evaluation alerts before pushing model updates."
  ],
  "hintPrompt": "Suppose an algorithm achieves Train R² = 0.99 on predicting house prices, yet Test RMSE = ₹22L while guessing the constant training average price yields Test RMSE = ₹15L. Would you deploy this model? Why?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why is standard classification Accuracy inappropriate for evaluating a house-price predictor?",
      "options": [
        {
          "label": "A",
          "text": "Predicting ₹59.98L on a ₹60.00L flat is practically spot-on, yet exact binary equality scores 0% accuracy"
        },
        {
          "label": "B",
          "text": "Accuracy cannot run on NumPy arrays"
        },
        {
          "label": "C",
          "text": "Prices lack numerical ordering"
        },
        {
          "label": "D",
          "text": "Regression predictions are always integers"
        }
      ],
      "correct": "A",
      "explanation": "Continuous targets need magnitude-sensitive distance metrics rather than exact categorical match checks."
    },
    {
      "id": 2,
      "scenario": "Which minimum baseline must a regression model ALWAYS beat to prove predictive skill?",
      "options": [
        {
          "label": "A",
          "text": "A Dummy Regressor always predicting the constant training mean ȳ (or median for MAE)"
        },
        {
          "label": "B",
          "text": "Always predicting 0"
        },
        {
          "label": "C",
          "text": "A random coin flip"
        },
        {
          "label": "D",
          "text": "Predicting the feature X itself"
        }
      ],
      "correct": "A",
      "explanation": "Constant mean/median prediction represents the best zero-feature baseline; failing to beat it indicates negative predictive value."
    }
  ],
  "labFileName": "need_for_model_evaluation_lab.py",
  "teacherNote": "Make 'Baseline First!' an unwavering engineering habit: run a 3-line Dummy Mean/Median check before celebrating any regression RMSE."
};

export default function Topic0() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
