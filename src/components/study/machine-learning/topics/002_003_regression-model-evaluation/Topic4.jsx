import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic4_files/root_mean_squared_error_rmse_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Root Mean Squared Error (RMSE)",
  "badgeCategory": "L2 Scale-Restored • Standard Error Metric",
  "heroSummary": "Root Mean Squared Error (RMSE = sqrt(MSE)) takes the square root of Mean Squared Error so predictions regain exact target units (₹ Lakhs, marks, °C) while preserving MSE's heavy sensitivity to large errors and acting as the sample standard deviation of prediction errors.",
  "kpis": [
    {
      "label": "Formula",
      "value": "sqrt( (1/n)Σe_i² )",
      "sub": "Square root of MSE"
    },
    {
      "label": "Units",
      "value": "Original Y Units",
      "sub": "Fixes MSE squared units!"
    },
    {
      "label": "Bounds vs MAE",
      "value": "MAE ≤ RMSE",
      "sub": "Never smaller than MAE"
    },
    {
      "label": "Gaussian Rule",
      "value": "~68% inside ±RMSE",
      "sub": "~95% within ±2·RMSE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Root Mean Squared Error (RMSE)?",
      "body": "RMSE equals the square root of the average squared residual: sqrt((1/n)Σ(y_i - ŷ_i)²). It restores the exact physical unit of target Y while retaining quadratic weighting of big mistakes before taking the final root."
    },
    {
      "heading": "Why Is RMSE Often Called the 'Standard Deviation of Residuals'?",
      "body": "When predictions are unbiased (ē = 0), sqrt((1/n)Σe_i²) literally equals the sample standard deviation of forecast errors — meaning for approximately Normal errors, ~68% of unseen outcomes lie within ±1 RMSE and ~95% within ±2 RMSE!"
    },
    {
      "heading": "How Does RMSE Always Compare Against MAE?",
      "body": "Mathematically MAE <= RMSE <= sqrt(n) · MAE holds for every dataset! Equal errors give RMSE = MAE; spreading error variance pushes RMSE upward above MAE in direct proportion to spread/outliers."
    },
    {
      "heading": "When Should You Report RMSE?",
      "body": "RMSE is the standard flagship headline error metric across regression papers, Kaggle regression leaderboards, and financial/operational forecasting whenever big errors matter more than tiny ones and target units need clarity."
    }
  ],
  "metaphors": [
    {
      "icon": "📏",
      "title": "Taking the Square Root of Room Area Back to Width",
      "text": "MSE measured square area (₹²); RMSE takes the square root straight back to side length (₹), letting buyers grasp typical error immediately."
    },
    {
      "icon": "🔔",
      "title": "Bell-Curve Empirical Band (±2 RMSE)",
      "text": "When RMSE = ₹2.0 Lakhs on normal pricing noise, roughly 95 out of 100 comparable Kolkata flats clear within ±₹4.0 Lakhs of your model's line!"
    },
    {
      "icon": "⚖️",
      "title": "RMSE ≥ MAE Always (Spread Detector)",
      "text": "Think of RMSE as MAE plus a spread penalty: `RMSE² = MAE² + Var(|e|)`. Greater variance among error sizes stretches RMSE further above MAE!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Comparison",
      "RMSE",
      "Residual Standard Error (RSE / s_e)"
    ],
    "rows": [
      [
        "Denominator",
        "Divides SSE by  n  (total evaluated points)",
        "Divides SSE by  n - p - 1  (degrees of freedom)"
      ],
      [
        "Role",
        "Out-of-sample / general prediction metric",
        "Unbiased noise σ estimate on training data for t-tests"
      ],
      [
        "As n grows large",
        "Converges identically to s_e",
        "Converges identically to RMSE"
      ],
      [
        "Test Set Rule",
        "ALWAYS divide by n_test (RMSE)!",
        "Never divide test SSE by n_test - p - 1!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RMSE vs RSE Denominator Difference",
      "definition": "RMSE uses n; Residual Standard Error (s_e) uses (n - p - 1) on training data.",
      "relevance": "Key distinction frequently checked in exams and Python statsmodels vs sklearn outputs."
    },
    {
      "term": "Error Dispersion Identity",
      "definition": "RMSE² = MAE² + Var(|e_i|) directly showing why uniform errors give RMSE = MAE while spiky errors widen the gap.",
      "relevance": "Inspecting RMSE / MAE ratio immediately exposes whether a few big blunders exist."
    },
    {
      "term": "Normalized RMSE (NRMSE)",
      "definition": "RMSE / ȳ  or  RMSE / (y_max - y_min).",
      "relevance": "Allows unitless benchmarking across models forecasting vastly different scale targets."
    },
    {
      "term": "RMSLE (Root Mean Squared Log Error)",
      "definition": "sqrt((1/n)Σ[ln(1 + ŷ_i) - ln(1 + y_i)]²) measuring relative percentage scale error cleanly without breaking on zeros.",
      "relevance": "Popular variant for skewed positive counts and exponential pricing tiers."
    }
  ],
  "studioMode": "metric_comparison",
  "formulas": [
    {
      "name": "Root Mean Squared Error Formula",
      "equation": "RMSE = sqrt( (1 / n) · Σ_{i=1..n} (y_i - ŷ_i)² )",
      "notes": "Carries original units of Y; minimizes identically where MSE minimizes because sqrt(·) is strictly monotone."
    },
    {
      "name": "Exact Gap Identity Connecting RMSE & MAE",
      "equation": "RMSE² - MAE² = (1/n) · Σ ( |e_i| - MAE )²  ≥  0",
      "notes": "Proves rigorously both RMSE >= MAE everywhere AND equality holds strictly iff every |e_i| is identical!"
    }
  ],
  "caseStudies": [
    {
      "location": "New Town Realty Desk",
      "title": "Turning RMSE = ₹1.8L Into Buyer ±2·RMSE Bands",
      "detail": "Checking residuals confirmed near-Normal spread with RMSE = ₹1.8L; agents reliably framed normal 1,200 sq ft quotes as '₹62.0L ± ₹3.6L (~95% range)' cleanly."
    },
    {
      "location": "Barrackpore Exam Batch",
      "title": "Spotting One Absentee Outlier via RMSE / MAE Ratio",
      "detail": "Routine Cohort A scored MAE = 1.9, RMSE = 2.2 (ratio 1.16× normal); Cohort B scored MAE = 1.9, RMSE = 6.8 (ratio 3.58× -> flagged one missing exam sheet immediately!)."
    }
  ],
  "pitfalls": [
    "Thinking RMSE = (1/n)Σ sqrt(e_i²) — wait: sqrt(e_i²) = |e_i|, which would just revert to MAE! You MUST average FIRST, THEN take the square root!",
    "Computing Residual Standard Error (`n - p - 1`) on a held-out TEST set instead of dividing test SSE by `n_test`!",
    "Assuming 100% of observations stay inside ±1 RMSE (only ~68% sit within ±1 SD for Normal errors)."
  ],
  "bestPractices": [
    "Remember the exact order: Subtract -> Square -> Mean -> Root (RMSE).",
    "Always compute BOTH RMSE and MAE: under Normal noise, RMSE / MAE hovers near sqrt(π/2) ≈ 1.253! Ratios > 1.6 warn of heavy outlier tails.",
    "On held-out test splits, use `root_mean_squared_error(y_test, y_pred)` cleanly (dividing by n_test)."
  ],
  "hintPrompt": "For standard Normal errors ε ~ N(0, σ²), E[|ε|] = σ·sqrt(2/π) ≈ 0.798·σ while E[RMSE] ≈ σ. What steady theoretical ratio RMSE / MAE (~1.25) indicates clean bell-shaped residuals?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "What is the exact sequence of steps to compute RMSE from actuals and predictions?",
      "options": [
        {
          "label": "A",
          "text": "Find errors -> Square each error -> Take Mean (divide by n) -> Take Square Root at the very end"
        },
        {
          "label": "B",
          "text": "Find errors -> Take Square Root of each -> Average them"
        },
        {
          "label": "C",
          "text": "Sum raw errors -> Square total -> Divide by n"
        },
        {
          "label": "D",
          "text": "Divide by n - 2 after taking square root"
        }
      ],
      "correct": "A",
      "explanation": "Averaging squares BEFORE taking the final square root preserves L2 sensitivity while restoring original units."
    },
    {
      "id": 2,
      "scenario": "A student reports `MAE = 6.5` and `RMSE = 5.2` on the exact same test batch. Spot the arithmetic bug immediately:",
      "options": [
        {
          "label": "A",
          "text": "Mathematically impossible! RMSE MUST ALWAYS be greater than or equal to MAE"
        },
        {
          "label": "B",
          "text": "Only possible when R² is negative"
        },
        {
          "label": "C",
          "text": "Means errors are all zero"
        },
        {
          "label": "D",
          "text": "Valid whenever outliers are absent"
        }
      ],
      "correct": "A",
      "explanation": "Because RMSE² - MAE² = Var(|e_i|) >= 0, RMSE can never drop strictly below MAE."
    }
  ],
  "labFileName": "root_mean_squared_error_rmse_lab.py",
  "teacherNote": "Share the Normal-noise rule of thumb `RMSE / MAE ≈ 1.253` (`sqrt(pi/2)`): checking that single ratio in Python lets students diagnose heavy-tailed outliers without even opening a plot!"
};

export default function Topic4() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
