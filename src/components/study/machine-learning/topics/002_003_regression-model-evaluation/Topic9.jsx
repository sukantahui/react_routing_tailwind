import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic9_files/choosing_an_appropriate_regression_metric_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Choosing an appropriate regression metric",
  "badgeCategory": "Decision Framework • Aligning Error With Domain Cost",
  "heroSummary": "There is zero single 'best' metric for all problems. Choosing right means aligning mathematical error behavior (MAE, RMSE, R², Adjusted R², MAPE/RMSLE, Pinball Quantile Loss) with data properties (outliers, zero targets, multi-scale volume) and asymmetric business consequences.",
  "kpis": [
    {
      "label": "Outlier Noise",
      "value": "MAE / MedAE",
      "sub": "Protects median trend"
    },
    {
      "label": "Costly Spikes",
      "value": "RMSE / MSE",
      "sub": "Penalizes big misses"
    },
    {
      "label": "Relative %",
      "value": "MAPE / RMSLE",
      "sub": "Watch zero-target traps!"
    },
    {
      "label": "Feature Compare",
      "value": "Adj R² / CV RMSE",
      "sub": "Avoids noise inflation"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Questions Decide the Ideal Evaluation Metric?",
      "body": "Ask four crisp questions before scoring any model: (1) Are there severe outlier rows we want ignored vs punished? (2) Do stakeholders understand original ₹ units better than % variance? (3) Do targets span orders of magnitude (₹100 vs ₹10,00,000)? (4) Are under-prediction and over-prediction equally costly?"
    },
    {
      "heading": "Why Is Blindly Picking One Default Metric Dangerous?",
      "body": "Using MAPE on daily product demand crashes into infinity on 0-sale days! Using MSE on raw uncleaned house data distorts model choice toward fitting one typo mansion! Using raw R² crowns bloated noise-heavy feature sets!"
    },
    {
      "heading": "How Do Specialized Metrics (RMSLE, WAPE, Pinball) Fill Gaps?",
      "body": "RMSLE evaluates proportional fold-errors cleanly even near zeros (`ln(1+y)`). WAPE (`Σ|e| / Σ|y|`) stabilizes aggregate relative error without exploding on single zero days. Pinball loss handles asymmetric buffering (e.g. 90th-percentile inventory safety stock)."
    },
    {
      "heading": "When Should You Combine a Metric Suite?",
      "body": "In serious ML dashboards, track ONE primary selection KPI (e.g. CV Test RMSE or MAE matching business risk) paired with TWO sanity companions (Adjusted/Test R² and signed Mean Bias Error)."
    }
  ],
  "metaphors": [
    {
      "icon": "🧰",
      "title": "Right Tool for the Terrain",
      "text": "A caliper measures watch gears (MAE precision), a radar gun catches dangerous overspeed spikes (RMSE), and a fuel gauge reports % efficiency (WAPE/R²)."
    },
    {
      "icon": "💥",
      "title": "Zero-Division Landmine in MAPE",
      "text": "Dividing `|0 - 5| / 0` turns a trivial 5-unit forecast miss on a zero-order SKU into INFINITY% — wiping out averages cleanly fixed by WAPE or RMSLE."
    },
    {
      "icon": "⚖️",
      "title": "Asymmetric Inventory Scale (Pinball Quantile)",
      "text": "Running out of blood-bank supplies (under-predicting) costs far more than keeping slight extra stock (over-predicting) — shifting the target from median 50% up toward 90% quantile."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Domain Situation",
      "Recommended Metric",
      "Why Others Struggle"
    ],
    "rows": [
      [
        "Clean normal errors, big misses costly",
        "RMSE (+ Test R²)",
        "MAE under-weights rare large errors"
      ],
      [
        "Frequent outliers / heavy target skew",
        "MAE or MedAE (+ Huber loss)",
        "MSE/RMSE hijacked quadratically by extreme tails"
      ],
      [
        "Comparing models with different feature counts p",
        "Adjusted R² / Test CV RMSE",
        "Plain R² rises falsely on noise columns"
      ],
      [
        "Multi-scale stores (₹500 kiosk to ₹50L mall)",
        "WAPE or RMSLE (or MAPE if y > 0 strictly)",
        "Raw MAE/RMSE dominated purely by giant malls"
      ],
      [
        "Zero values common + proportional scale",
        "RMSLE or WAPE",
        "MAPE explodes dividing by actual y = 0!"
      ],
      [
        "Asymmetric stockout vs holding cost",
        "Quantile (Pinball) Loss τ",
        "Symmetric MAE/RMSE treats +e and -e equally"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "MAPE (Mean Absolute Percentage Error)",
      "definition": "(100/n) · Σ |y_i - ŷ_i| / |y_i| expressing relative percentage error.",
      "relevance": "Explodes on y_i = 0 and penalizes over-prediction asymmetrically harder than under-prediction (predicting 100 for 50 = 100%, predicting 50 for 100 = 50%!)."
    },
    {
      "term": "WAPE (Weighted Absolute Percentage Error)",
      "definition": "Σ |y_i - ŷ_i| / Σ |y_i| weighting each miss by true volume share.",
      "relevance": "Fixes both MAPE zero-division AND tiny-item percentage explosions!"
    },
    {
      "term": "RMSLE (Root Mean Squared Log Error)",
      "definition": "sqrt( (1/n) · Σ [ln(1 + ŷ_i) - ln(1 + y_i)]² ).",
      "relevance": "Measures multiplicative ratio error symmetrically cleanly for positive targets including 0."
    },
    {
      "term": "Metric Alignment Rule",
      "definition": "Matching training optimization objective (e.g., L2 vs L1 vs Huber) with downstream evaluation KPI.",
      "relevance": "Training on MSE while judging purely on MAE leaves performance on the table (especially under skewed targets!)."
    }
  ],
  "studioMode": "r2_and_metric_selector",
  "formulas": [
    {
      "name": "WAPE vs MAPE Safe Aggregate Ratio",
      "equation": "MAPE = (1/n)·Σ |e_i / y_i|   vs   WAPE = Σ|e_i| / Σ|y_i|",
      "notes": "Always prefer WAPE over row-wise MAPE across retail SKUs with quiet zero-order days!"
    },
    {
      "name": "RMSLE Safe Non-Negative Form",
      "equation": "RMSLE = sqrt( (1/n) · Σ [ ln(1 + max(0, ŷ_i)) - ln(1 + y_i) ]² )",
      "notes": "Handles y_i = 0 cleanly via `ln(1 + y)` while evaluating relative growth ratios."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Grocery Warehouse SKUs",
      "title": "Why MAPE Broke on Low-Volume Items While WAPE Worked",
      "detail": "Slow-moving spices sold 1 pack/day and sometimes 0 packs/day; predicting 1 pack on a 0-sale day triggered infinite MAPE across the dashboard! Switching to WAPE cleanly scored aggregate warehouse error at 6.4%."
    },
    {
      "location": "Bengal Weather & Cyclone Forecast Desk",
      "title": "RMSE & Pinball Loss for Extreme Peak Preparedness",
      "detail": "Standard MAE understated peak wind spikes; pairing RMSE with 90th-percentile quantile forecasting kept disaster alerts properly calibrated."
    }
  ],
  "pitfalls": [
    "Choosing MAPE automatically without checking whether actual Y contains 0 or near-zero numbers (e.g. 0.01!).",
    "Comparing models across differing target transforms using raw metrics (`RMSE of ln(y)` vs `RMSE of y`).",
    "Selecting models via Test Set scores across dozens of metric variations rather than fixing ONE primary business KPI pre-experiment."
  ],
  "bestPractices": [
    "Document primary metric choice and justification BEFORE running hyperparameter search.",
    "Always pair a primary scale-metric (RMSE/MAE/WAPE) with residual plot audit and signed MBE bias check.",
    "Avoid row-wise MAPE on intermittent zero-heavy data; choose WAPE or RMSLE cleanly."
  ],
  "hintPrompt": "Suppose SKU A actually sold 1 unit and you predicted 3 units (error = 2, APE = 200%!). SKU B sold 1,000 units and you predicted 950 (error = 50, APE = 5%!). Notice how row-wise MAPE averages to (200+5)/2 = 102.5%! What does WAPE report instead (`(2+50)/(1+1000)`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "An e-commerce demand dataset contains 1,000 products where 15% of SKUs record actual sales = 0 on normal weekdays. Which relative error metric avoids zero-division crashes cleanly?",
      "options": [
        {
          "label": "A",
          "text": "WAPE (Σ|e_i| / Σ|y_i|) or RMSLE"
        },
        {
          "label": "B",
          "text": "Standard row-wise MAPE"
        },
        {
          "label": "C",
          "text": "Pure Mean Signed Error"
        },
        {
          "label": "D",
          "text": "Zero-baseline MSE"
        }
      ],
      "correct": "A",
      "explanation": "Row-wise MAPE divides by zero on y_i = 0; WAPE aggregates total absolute error over total positive demand volume."
    },
    {
      "id": 2,
      "scenario": "Two models compare 2 predictors vs 8 predictors on n = 30 houses. Which metric correctly guards against useless noise variables?",
      "options": [
        {
          "label": "A",
          "text": "Held-out K-Fold Test RMSE or Adjusted R²"
        },
        {
          "label": "B",
          "text": "Plain training R²"
        },
        {
          "label": "C",
          "text": "Training SSE alone"
        },
        {
          "label": "D",
          "text": "Training Mean Bias Error"
        }
      ],
      "correct": "A",
      "explanation": "Out-of-sample CV RMSE and parameter-penalized Adjusted R² prevent random columns from winning falsely."
    }
  ],
  "labFileName": "choosing_an_appropriate_regression_metric_lab.py",
  "teacherNote": "Have students contrast MAPE vs WAPE on `[1 vs 3]` and `[1000 vs 950]` inside `choosing_an_appropriate_regression_metric_lab.py` — that 2-row arithmetic shocks everyone into valuing WAPE immediately!"
};

export default function Topic9() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
