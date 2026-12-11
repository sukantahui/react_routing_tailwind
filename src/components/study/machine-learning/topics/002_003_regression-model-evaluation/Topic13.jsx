import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic13_files/worked_example_4_comparing_two_regression_models_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 4: Comparing two regression models",
  "badgeCategory": "Worked Case Study 4 • Model Bake-Off & Audit",
  "heroSummary": "A complete multi-metric bake-off comparing two candidate housing valuation models (Linear Baseline Model A vs Polynomial/Complex Model B) across Training and Held-Out Test splits using MAE, MSE, RMSE, Adjusted R², Mean Bias Error, and the Metric-Disagreement Audit.",
  "kpis": [
    {
      "label": "Split Design",
      "value": "Train + Test",
      "sub": "Never compare on train alone"
    },
    {
      "label": "Metrics Audited",
      "value": "5 Signals",
      "sub": "MAE, RMSE, Test R², Adj R², MBE"
    },
    {
      "label": "Complexity Trap",
      "value": "Caught Overfit",
      "sub": "Train win vs Test loss"
    },
    {
      "label": "Winner Rule",
      "value": "Best Test KPI",
      "sub": "Lowest Test RMSE/MAE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Worked Example 4 Compare?",
      "body": "We evaluate Candidate Model A (parsimonious 2-feature linear model) against Candidate Model B (bloated higher-complexity model) on both Training rows AND 6 Held-Out Test rows — seeing Model B win Training metrics while losing on Held-Out Test RMSE and Test R²!"
    },
    {
      "heading": "Why Is Comparing Models on Training Scores Alone a Classic Trap?",
      "body": "Extra parameters always boost Training R² and shrink Training MSE/RMSE! Without an unseen validation or test benchmark, automated comparison crowns the most overfitted memorizer every single time."
    },
    {
      "heading": "How Do You Resolve Cases Where One Model Wins Test MAE and Another Wins Test RMSE?",
      "body": "Inspect the error distribution! Model B nailed 5 normal flats cleanly yet missed 1 unusual house wildly (hurting RMSE severely). Decide whether average typical precision (MAE) or catastrophic error ceiling (RMSE) governs business SLA — or inspect WHY Row 6 failed!"
    },
    {
      "heading": "When Is a Model Comparison Statistically Conclusive vs a Tie?",
      "body": "On tiny 5-row test sets, a 0.1 difference can be sampling luck; use Paired Differences / Diebold-Mariano or K-Fold CV across >= 5 folds checking whether Model A beats Model B consistently across folds."
    }
  ],
  "metaphors": [
    {
      "icon": "🏁",
      "title": "Practice Track Time vs Real Race Lap Time",
      "text": "A tuned car might set flashy practice laps only on one home corner (Training error); real championship points go purely to road race performance (Test error)."
    },
    {
      "icon": "🔬",
      "title": "Inspecting Where Model B Stumbled",
      "text": "Comparing residuals row-by-row rather than stopping at summary tables often shows Model B failed solely on one extreme outlier edge -> motivating an improved Hybrid C!"
    },
    {
      "icon": "📊",
      "title": "Five-Gauge Comparison Scorecard",
      "text": "Train RMSE -> Test RMSE -> Test MAE -> Test R² -> Generalization Gap."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Metric",
      "Model A (Lean Linear)",
      "Model B (Over-Complex)",
      "Audit Verdict"
    ],
    "rows": [
      [
        "Train RMSE (₹L)",
        "1.45 L",
        "0.35 L (looks great!)",
        "Model B fits seen training tighter"
      ],
      [
        "Held-Out Test RMSE (₹L)",
        "1.62 L",
        "4.85 L (explodes!)",
        "Model A WINS decisively on unseen data!"
      ],
      [
        "Held-Out Test MAE (₹L)",
        "1.30 L",
        "3.10 L",
        "Model A also wins Test MAE cleanly"
      ],
      [
        "Held-Out Test R²",
        "0.978",
        "0.805",
        "Model A retains generalization cleanly"
      ],
      [
        "Generalization Gap (Test - Train)",
        "+0.17 L (healthy)",
        "+4.50 L (severe overfit)",
        "Reject Model B!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Generalization Gap Audit",
      "definition": "Test_RMSE - Train_RMSE across candidate models.",
      "relevance": "Tiny gaps prove learned trend stability; huge jumps expose memorization."
    },
    {
      "term": "Parsimony Tie-Breaker (Occam's Razor)",
      "definition": "Whenever two models score virtually tied on Test RMSE, pick the simpler lower-parameter model.",
      "relevance": "Simpler models break less often under subtle production data drift."
    },
    {
      "term": "Paired Residual Audit",
      "definition": "Checking row-by-row difference `|e_A| - |e_B|` across test cases.",
      "relevance": "Exposes whether Model B failed across all test cases OR solely on 1–2 anomalous extrapolation corners."
    },
    {
      "term": "Diebold-Mariano / Paired t-Test on Squared Errors",
      "definition": "Formal paired test on error loss differences d_i = e_{A,i}² - e_{B,i}² to verify whether improvement beats random chance.",
      "relevance": "Prevents switching architectures over negligible noise jitter."
    }
  ],
  "studioMode": "worked_eval_cases",
  "formulas": [
    {
      "name": "Paired Loss Differential Audit",
      "equation": "d_i = L(y_i, ŷ_{A,i}) - L(y_i, ŷ_{B,i})   (check mean d̄ ± SE(d̄))",
      "notes": "Paired evaluation on identical test rows cancels shared row difficulty variation!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata & Howrah Valuation Bake-Off",
      "title": "Why Simpler 2-Feature Model Beat 6-Feature Bloated Fit",
      "detail": "Swadeep compared a clean `Area + Bedrooms` fit against a bloated 6-feature polynomial. Although the 6-feature polynomial scored 4× lower Train RMSE, Test RMSE jumped 3× higher — confirming lean Model A cleanly."
    }
  ],
  "pitfalls": [
    "Declaring Model B winner using Training RMSE or Training R².",
    "Comparing Model A's Test Split 1 against Model B's DIFFERENT Test Split 2 (always evaluate both on the EXACT SAME frozen test rows!).",
    "Ignoring Occam's Razor when a 20-feature model improves Test RMSE by a meaningless ₹0.01L over a crisp 3-feature model."
  ],
  "bestPractices": [
    "Evaluate ALL candidate models on identical locked Test / CV folds.",
    "Build a side-by-side scorecard showing Train RMSE, Test RMSE, Test MAE, Test R², and signed Test MBE.",
    "Perform row-by-row paired error comparison before crowning final production winners."
  ],
  "hintPrompt": "Suppose Model X uses 2 features (Test RMSE = ₹1.60L) while Model Y uses 18 features (Test RMSE = ₹1.58L). Why do pragmatic teams often pick Model X in production?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Model 1 gets Train RMSE = 2.0, Test RMSE = 2.2. Model 2 gets Train RMSE = 0.4, Test RMSE = 6.5. Which model should be deployed?",
      "options": [
        {
          "label": "A",
          "text": "Model 1 — its Test RMSE (2.2) is far superior and its small gap (+0.2) proves genuine generalization"
        },
        {
          "label": "B",
          "text": "Model 2 — lower Training RMSE wins always"
        },
        {
          "label": "C",
          "text": "Average their training scores first"
        },
        {
          "label": "D",
          "text": "Neither can be compared"
        }
      ],
      "correct": "A",
      "explanation": "Model 2 overfitted training noise dramatically; deployment accuracy depends on Test error."
    },
    {
      "id": 2,
      "scenario": "Why MUST Model A and Model B be evaluated on the exact SAME held-out test records?",
      "options": [
        {
          "label": "A",
          "text": "Evaluating on identical test rows removes random difficulty bias across separate sample draws"
        },
        {
          "label": "B",
          "text": "Python rejects differing list lengths"
        },
        {
          "label": "C",
          "text": "Because Mean Bias only cancels across equal splits"
        },
        {
          "label": "D",
          "text": "Test R² requires identical predictions"
        }
      ],
      "correct": "A",
      "explanation": "Paired comparison on identical held-out records isolates true model skill cleanly."
    }
  ],
  "labFileName": "worked_example_4_comparing_two_regression_models_lab.py",
  "teacherNote": "Have students run `worked_example_4_comparing_two_regression_models_lab.py` showing BOTH the Train-vs-Test Overfit Bake-Off AND the Paired MAE-vs-RMSE Row Audit!"
};

export default function Topic13() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
