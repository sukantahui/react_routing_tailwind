import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic1_files/prediction_error_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Prediction error",
  "badgeCategory": "Core Signal • Signed Error vs Magnitude",
  "heroSummary": "Every regression metric builds from one elementary atom: prediction error e_i = y_i - ŷ_i. Understanding signed bias vs unsigned magnitude, error cancellation traps, and irreducible vs reducible error variance lays the bedrock for MAE, MSE, RMSE, and R².",
  "kpis": [
    {
      "label": "Signed Error",
      "value": "e_i = y_i - ŷ_i",
      "sub": "Actual minus Predicted"
    },
    {
      "label": "Positive e_i",
      "value": "Under-predicted",
      "sub": "Actual sits ABOVE forecast"
    },
    {
      "label": "Negative e_i",
      "value": "Over-predicted",
      "sub": "Actual sits BELOW forecast"
    },
    {
      "label": "Risk Split",
      "value": "Bias² + Var + σ²",
      "sub": "Irreducible noise floor"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Prediction Error?",
      "body": "For any instance i, prediction error is the difference e_i = y_i - ŷ_i between true outcome y_i and model output ŷ_i. On unseen test points it is often called forecast error; on training rows fitted by OLS it is the sample residual."
    },
    {
      "heading": "Why Does Error Cancellation Destroy Mean Error (ME)?",
      "body": "Suppose Day 1 misses by +₹10,000 and Day 2 misses by -₹10,000. Simple Mean Error = (+10,000 - 10,000) / 2 = ₹0! Mean Error reveals average directional bias, NOT error size — forcing us to wrap errors in |e_i| or e_i²."
    },
    {
      "heading": "How Does Bias-Variance Decomposition Split Expected Squared Error?",
      "body": "Expected test squared error splits cleanly into three parts: E[(Y - ŷ)²] = Bias(ŷ)² + Var(ŷ) + σ²_irreducible. Underfitting inflates Bias²; overfitting inflates Variance; raw measurement randomness fixes floor σ²."
    },
    {
      "heading": "When Is Signed Mean Error Still Useful Alongside MAE/RMSE?",
      "body": "Signed Mean Bias Error (MBE = (1/n)Σe_i) stays useful on UNSEEN test data to check whether a deployed model systematically undershoots or overshoots (zero bias fails on shifted test sets!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Archery Target Arrows (Bias vs Variance)",
      "text": "Arrows clustered tight off-center = Low Variance, High Bias; arrows scattered widely around bullseye = Low Bias, High Variance; tiny tight bullseye cluster = Ideal Model."
    },
    {
      "icon": "⚖️",
      "title": "Tug-of-War Zero Cancellation Trap",
      "text": "Two giant mistakes in opposite directions (+₹50k and -₹50k) average neatly to ₹0 signed error, hiding catastrophic misses until squared or turned positive with abs()."
    },
    {
      "icon": "🌫️",
      "title": "Irreducible Fog Ceiling (σ²)",
      "text": "Even the universe's perfect oracle equation cannot guess random exam-day luck ε — establishing a strict non-zero noise floor."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Error Expression",
      "Formula",
      "Captures Magnitude?",
      "Key Property"
    ],
    "rows": [
      [
        "Signed Error (e_i)",
        "y_i - ŷ_i",
        "Directional only",
        "e > 0 means actual > pred (under-predicted)"
      ],
      [
        "Mean Bias Error (MBE)",
        "(1/n) · Σ(y_i - ŷ_i)",
        "No (cancels + and -)",
        "Always 0 on OLS train set; detects systematic drift on test set!"
      ],
      [
        "Absolute Error (|e_i|)",
        "|y_i - ŷ_i|",
        "Yes (L1 norm)",
        "Preserves linear rupee/mark scale without amplifying outliers"
      ],
      [
        "Squared Error (e_i²)",
        "(y_i - ŷ_i)²",
        "Yes (L2 squared)",
        "Amplifies large blunders quadratically; smooth derivative"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Under-Prediction vs Over-Prediction",
      "definition": "Under-prediction (y > ŷ, e > 0) guesses too low; Over-prediction (y < ŷ, e < 0) guesses too high.",
      "relevance": "Business impact frequently differs: under-predicting flood level is far deadlier than over-predicting slightly."
    },
    {
      "term": "Mean Bias Error (MBE)",
      "definition": "Average signed error (1/n)Σ(y_i - ŷ_i).",
      "relevance": "Equals 0 by mathematical construction on training OLS with intercept, yet acts as a vital drift alarm on test sets."
    },
    {
      "term": "Irreducible Error (σ² = Var(ε))",
      "definition": "Inherent noise floor in target Y unpredictable from features X.",
      "relevance": "Explains why chasing 0.00 test error on real human data is impossible and signals overfitting."
    },
    {
      "term": "Percentage Error (PE_i)",
      "definition": "(y_i - ŷ_i) / y_i × 100% measuring relative error vs actual target scale.",
      "relevance": "Fails (divides by zero) whenever actual target y_i equals 0!"
    }
  ],
  "studioMode": "error_fundamentals",
  "formulas": [
    {
      "name": "Signed Prediction Error & Percentage Form",
      "equation": "e_i = y_i - ŷ_i   |   APE_i = |y_i - ŷ_i| / |y_i| × 100%",
      "notes": "Always keep y_i ≠ 0 checked before evaluating percentage ratios."
    },
    {
      "name": "Theoretical Bias-Variance Error Decomposition",
      "equation": "E[(Y - ŷ(x))²] = [E[ŷ(x)] - f(x)]²  +  Var(ŷ(x))  +  Var(ε)",
      "notes": "Total Test MSE = Bias² + Estimator Variance + Irreducible Noise Floor."
    }
  ],
  "caseStudies": [
    {
      "location": "Howrah Inventory Supply Chain",
      "title": "Zero Mean Error Masking Giant ±500 Unit Stockouts",
      "detail": "Mondays under-forecasted demand by +500 units (stockout loss) and Tuesdays over-forecasted by -500 units (spoilage). Raw Mean Bias reported '0.0 units' while absolute MAE stood at 500 units!"
    },
    {
      "location": "Kolkata Power Load Forecast",
      "title": "Monitoring Test MBE for Summer Concept Drift",
      "detail": "Wait — when April heat arrived early, test Mean Bias Error jumped to +140 MW consistently across 10 days, triggering prompt retraining even before seasonal quarterly audit."
    }
  ],
  "pitfalls": [
    "Judging model accuracy solely via Mean Signed Error `sum(y - yhat) / n` (always 0 on training OLS!).",
    "Mixing up sign direction: reading `e = y - ŷ = -5` as 'predicted too low' instead of 'actual was 5 BELOW prediction (over-predicted!)'.",
    "Dividing by `y_i` for MAPE on sparse datasets containing zero sales/rain days."
  ],
  "bestPractices": [
    "Inspect BOTH Mean Bias Error on test splits (for directional shift) AND unsigned metrics MAE/RMSE (for typical error width).",
    "Examine histograms/boxplots of signed errors to confirm symmetry around 0.",
    "Clarify explicitly with stakeholders whether under-prediction or over-prediction hurts the business more."
  ],
  "hintPrompt": "If a linear model with an intercept ALWAYS gives training Mean Bias Error = 0, why do data scientists STILL compute `(1/n)Σ(y_test - ŷ_test)` on unseen test sets?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Actual house price was ₹54 Lakhs and the model predicted ₹61 Lakhs. Compute prediction error e_i and classify the mistake:",
      "options": [
        {
          "label": "A",
          "text": "e_i = -₹7 Lakhs (model over-predicted by ₹7 Lakhs)"
        },
        {
          "label": "B",
          "text": "e_i = +₹7 Lakhs (model over-predicted)"
        },
        {
          "label": "C",
          "text": "e_i = -₹7 Lakhs (model under-predicted)"
        },
        {
          "label": "D",
          "text": "e_i = ₹0"
        }
      ],
      "correct": "A",
      "explanation": "e_i = Actual - Predicted = 54 - 61 = -7; predicted price exceeded actual closing price."
    },
    {
      "id": 2,
      "scenario": "Why can't Mean Signed Error (1/n)Σe_i measure overall model accuracy on a test set?",
      "options": [
        {
          "label": "A",
          "text": "Large positive and negative mistakes cancel toward zero, hiding terrible inaccuracy"
        },
        {
          "label": "B",
          "text": "Signed error ignores intercept"
        },
        {
          "label": "C",
          "text": "It scales quadratically with outliers"
        },
        {
          "label": "D",
          "text": "It requires dividing by n - 2"
        }
      ],
      "correct": "A",
      "explanation": "Opposite-sign errors cancel cleanly to zero unless wrapped in |·| or squared (·)²."
    }
  ],
  "labFileName": "prediction_error_lab.py",
  "teacherNote": "Have students practice stating signed errors aloud in plain English (`actual = 70, pred = 75 -> e = -5 -> model over-predicted`) until sign inversion mistakes disappear completely."
};

export default function Topic1() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
