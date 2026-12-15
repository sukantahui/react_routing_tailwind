import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic8_files/house_price_prediction_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "House price prediction",
  "badgeCategory": "Case Study • Right-Skewed Regression, Log-Target, Geospatial Split & Error Bands",
  "heroSummary": "House Price Prediction tackles classic **right-skewed tabular valuation**: handling ₹40L flats beside ₹12Cr bungalows via **`log1p(y)` target transforms**, preventing **post-sale price-per-sqft leakage**, enforcing **time/zone splits**, and certifying strictly on **raw rupee MAE & Median APE**.",
  "kpis": [
    {
      "label": "Target Shape",
      "value": "log1p(Price)",
      "sub": "Handles 10x price skew cleanly"
    },
    {
      "label": "Trap #1",
      "value": "Price_per_Sqft",
      "sub": "100% Target Leakage!"
    },
    {
      "label": "Error Guard",
      "value": "expm1 -> MAE/RMSE",
      "sub": "Never score in log units!"
    },
    {
      "label": "Split Rule",
      "value": "Chronological + Zone",
      "sub": "Inflation & locality shifts"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Makes Real-Estate Valuation Challenging for Naive Linear Models?",
      "body": "Housing exhibits steep exponential **location premiums (`neighborhood × carpet_area`)**, **right-skewed luxury outliers**, **age/renovation steps**, and strict inflation trends across years.",
      "bulletPoints": [
        "Neighborhood median comps & metro proximity drive non-linear curves",
        "Luxury villas pull raw OLS slopes unless predicting log1p(Price)",
        "Time-of-sale macro rates shift market clearing levels continuously"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Features & Random Splits Produce Fake Real-Estate Accuracy",
      "body": "Including `Price_per_sqft` or `Stamp_Duty_Paid` leaks the exact answer! And training via Random K-Fold across 2022–2025 lets 2024 neighbor comps predict 2023 sales backwards.",
      "bulletPoints": [
        "`Price_per_sqft` = Price / Area (`direct target algebra leak!`)",
        "Comparing Ridge `log1p(RMSE) = 0.21` vs Raw GBDT `RMSE = ₹12L` compares apples to logs!",
        "Reporting solely `RMSE` exaggerates rare penthouse errors over typical ₹60L flats (`add Median APE`)"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How TransformedTargetRegressor, Geospatial Neighbors & OOF MAE Align",
      "body": "Fit linear/tree pipelines on `log1p(Price)`, invert strictly via `expm1()` before computing rupee **MAE**, **RMSE**, and **MdAPE (`Median Absolute Percentage Error <= 10%`)**, split chronologically."
    },
    {
      "tag": "WHEN",
      "heading": "When Domain Comps (`K-Nearest Comparable Sales`) Rival Complex Ensembles",
      "body": "In dense urban apartments (`identical 2BHK floorplans inside same tower`), spatial proximity + recency-weighted comparable sales (`KNN on lat/lon + sqft`) provides crystal-clear appraisal justifications."
    }
  ],
  "metaphors": [
    {
      "title": "Percentage Markup Thinking vs Fixed Flat Rupees",
      "text": "Adding an extra bedroom adds **~18% value** whether in ₹40L suburbs or ₹4Cr city center—which is multiplicative (`log-scale linear`), NOT a fixed +₹8L everywhere!"
    },
    {
      "title": "Never Appraise Using Stamp Duty Tax",
      "text": "Stamp duty and brokerage fees derive directly AFTER sale price agreement—using them inside appraisal models is mathematical circular cheating."
    }
  ],
  "comparisonTable": {
    "title": "Real Estate Regression Comparison & Valuation Rules",
    "headers": [
      "Design Decision",
      "Flawed Practice",
      "Production AVM Standard"
    ],
    "rows": [
      [
        "Target Transform",
        "Predict raw ₹ directly (skew blown up)",
        "`log1p(Price)` -> invert via `expm1()` to score ₹"
      ],
      [
        "Metrics",
        "`R²` + uninverted log RMSE",
        "Raw Rupee **MAE**, **RMSE**, & **Median APE (%)**"
      ],
      [
        "Validation Split",
        "Random 80/20 ignoring sale year",
        "Chronological (`Train 2022-24 -> Test 2025`)"
      ],
      [
        "Out-of-Fold Comps",
        "Global `neighborhood_mean_price` on CSV",
        "Pipeline Out-of-Fold smoothed Target Encoder"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "log1p / expm1 Pairing",
      "definition": "Transforming y -> ln(1+y) during training so proportional % errors stabilize, then applying e^y - 1 for prediction.",
      "relevance": "Stabilizes heavy luxury price tails."
    },
    {
      "term": "Median APE (MdAPE)",
      "definition": "Median of |y - yhat| / y across all test homes—immune to single mansion outliers.",
      "relevance": "Standard automated valuation KPI (`Zillow-style`)."
    },
    {
      "term": "AVM (Automated Valuation)",
      "definition": "Software model estimating market property clearing prices cleanly from property specs & spatial comps.",
      "relevance": "Powers bank mortgage collateral checks."
    },
    {
      "term": "Proportional Error Heteroscedasticity",
      "definition": "Error spread widening linearly with home price (`±10%` of ₹50L = ₹5L vs ±10% of ₹5Cr = ₹50L).",
      "relevance": "Directly cured by log-target modeling."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Multiplicative Log-Price Valuation",
      "equation": "ln(Price) = b0 + b1*ln(SqFt) + b_loc + b2*Age  =>  Price_hat = exp(y_hat_log)",
      "note": "Converts additive weights cleanly into % location/area multipliers."
    },
    {
      "name": "Median Absolute Percentage Error (MdAPE)",
      "equation": "MdAPE = median_i ( |Price_i - Price_hat_i| / Price_i )",
      "note": "Tells homebuyers: 'Half of our appraisals land within ±7.8% of true closing price!'"
    }
  ],
  "caseStudies": [
    {
      "domain": "Kolkata & Salt Lake Residential Appraisal",
      "title": "Removing Stamp-Duty & Uninverted Log Bugs in Mortgage Underwriting",
      "detail": "Fixed legacy Ridge pipeline predicting `log(price)` alongside metro-distance interactions (`area * metro_walk_min`).",
      "outcome": "Cut 2025 out-of-time Median APE cleanly from 14.2% down to 7.6%."
    },
    {
      "domain": "Suburban Plot Pricing Platform",
      "title": "Out-of-Fold Smoothed Pin-Code Encoding Prevented Rare-Pin Overfit",
      "detail": "Direct one-hot on 180 rural pin codes overfit single-sale towns cleanly.",
      "outcome": "Empirical-Bayes smoothed target encoding inside CV reduced validation RMSE 19%."
    }
  ],
  "pitfalls": [
    "Leaving `Price_per_Sqft`, `Tax_Paid`, or `Agent_Commission` inside predictor matrix X.",
    "Evaluating `RMSE(log y)` against another candidate's `RMSE(raw Rupees)` directly.",
    "Encoding locality mean prices across the full CSV before Cross-Validation splitting."
  ],
  "bestPractices": [
    "Wrap `log1p/expm1` via `TransformedTargetRegressor` so scorers evaluate raw currency identically.",
    "Split chronologically so macro price inflation never leaks backward.",
    "Report **MAE**, **RMSE**, **MdAPE**, and **`% within ±10%`** together."
  ],
  "hintPrompt": "Check the Live Metrics Studio on `House Valuation` (`Topic 3/8`) to see why Log-Scale + Median APE + MAE protect against mansion outlier distortion!",
  "diagnosticQuestions": [
    {
      "id": "t8_d1",
      "scenario": "A housing regression team keeps `Listing_Tax_INR = 0.06 * Sale_Price` and achieves 99.7% R². What happened?",
      "options": [
        {
          "label": "A",
          "text": "Target Leakage! Listing/stamp tax is computed directly from final sale price"
        },
        {
          "label": "B",
          "text": "Linear Regression discovered true spatial geometry"
        },
        {
          "label": "C",
          "text": "Gradient descent converged too slowly"
        },
        {
          "label": "D",
          "text": "OneHotEncoder scaled taxes logarithmically"
        }
      ],
      "correct": "A",
      "explanation": "Any derived fee/tax proportional to final sale value leaks the exact answer."
    },
    {
      "id": "t8_d2",
      "scenario": "With Ridge trained on `y_log = np.log1p(price)`, what error occurs if you score `np.sqrt(mean((y_log - pred_log)**2))` against GBDT trained on raw `price`?",
      "options": [
        {
          "label": "A",
          "text": "Scale mismatch (`~0.2 log units vs ~800,000 INR`); must invert `expm1(pred_log)` before scoring raw rupee MAE/RMSE"
        },
        {
          "label": "B",
          "text": "No error—log RMSE equals INR RMSE"
        },
        {
          "label": "C",
          "text": "Expm1 increases overfitting"
        },
        {
          "label": "D",
          "text": "R-squared becomes negative only on GBDT"
        }
      ],
      "correct": "A",
      "explanation": "Competing models must strictly be compared in identical raw currency units via expm1 inversion."
    }
  ],
  "labFileName": "house_price_prediction_lab.py",
  "teacherNote": "Real-estate values scale multiplicatively across neighborhoods (`log1p(y)`), shrink-test strictly forward in time, and report errors back in real rupee **MAE**, **RMSE**, and **Median APE (%)**!"
};

export default function Topic8() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
