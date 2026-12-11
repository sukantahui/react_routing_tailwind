import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic8_files/r_squared_basic_idea_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "R-squared (basic idea)",
  "badgeCategory": "Explained Variance • Coefficient of Determination",
  "heroSummary": "R-squared (R² = 1 - SSE / TSS) measures the fraction of total target variation explained by a regression model compared to blindly guessing the average ȳ. While intuitively scaled near [0, 1], R² hides absolute rupee error magnitude, climbs falsely on random noise columns, and can drop NEGATIVE on unseen test splits!",
  "kpis": [
    {
      "label": "Definition",
      "value": "1 - SSE / TSS",
      "sub": "Equals SSR / TSS (train OLS)"
    },
    {
      "label": "Ideal Fit",
      "value": "R² → 1.00",
      "sub": "100% variance captured"
    },
    {
      "label": "Baseline Score",
      "value": "R² = 0.00",
      "sub": "No better than predicting ȳ"
    },
    {
      "label": "Test Set Alert",
      "value": "Can Be < 0!",
      "sub": "Worse than test mean ȳ"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is R-Squared (R²)?",
      "body": "R², the Coefficient of Determination, expresses what percentage of target Y's total variance around its mean (TSS) was successfully eliminated down to residual error (SSE) by your regression model."
    },
    {
      "heading": "Why Does R² Communicate Skill Faster Than Raw SSE?",
      "body": "Saying SSE = 14,500 means nothing without knowing how big Y varies overall! R² divides out total variation TSS, summarizing relative improvement on a clean scale where 0% equals naive average ȳ and 100% equals zero error."
    },
    {
      "heading": "How Can R² Turn Negative Out of Sample?",
      "body": "On training OLS (with intercept), R² stays strictly inside [0, 1]. On an unseen TEST set (or poor no-intercept lines), if your forecasts err worse than simply guessing test average ȳ_test, SSE_test > TSS_test pushes R² = 1 - SSE_test / TSS_test cleanly below zero!"
    },
    {
      "heading": "When Is High R² Still Dangerous or Misleading?",
      "body": "1) Curved relationships (parabola fitting a straight line still gets R² = 0.85!). 2) Adding garbage noise features inflates training R². 3) Giant target span TSS hides wide ±₹15L rupee RMSE behind an impressive R² = 0.94!"
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Pie Chart of Uncertainty Shrinkage",
      "text": "Total uncertainty pie TSS splits into two slices: SSR (explained by your model) + SSE (leftover error). R² tells how big the explained slice is!"
    },
    {
      "icon": "🪜",
      "title": "Pass/Fail Hurdle vs Constant Average (R² = 0)",
      "text": "Scoring R² = 0 means your fancy ML pipeline tied a constant guess of ȳ; scoring R² = -0.30 means guessing ȳ blindly would actually have beaten your model!"
    },
    {
      "icon": "🎭",
      "title": "Wide-Span Illusion",
      "text": "Predicting anything from huts (₹5L) to palaces (₹5 Cr) inflates TSS hugely so even sloppy ±₹25L misses brag R² = 0.92!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "R² Regime",
      "Meaning",
      "Action Needed"
    ],
    "rows": [
      [
        "R² = 1.00",
        "Zero residual error (SSE = 0)",
        "Check for target leakage or p ≈ n overfitting!"
      ],
      [
        "0.70 ≤ R² < 0.99",
        "Strong variance explanation",
        "Pair with Test RMSE + Residual scatter check"
      ],
      [
        "0.15 ≤ R² ≤ 0.50",
        "Modest explained share (common in social/human data)",
        "Valid if slope t-stat strong; do not promise sharp point forecasts"
      ],
      [
        "R² = 0.00",
        "Matches guessing constant mean ȳ",
        "Predictors carry zero linear lift"
      ],
      [
        "R² < 0.00 (Test / No-Int)",
        "Strictly worse than guessing mean ȳ",
        "Broken extrapolation, drift, or missing intercept!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Total Sum of Squares (TSS)",
      "definition": "Σ(y_i - ȳ)² measuring overall baseline squared variance around the sample mean.",
      "relevance": "Denominator of R² representing zero-feature error."
    },
    {
      "term": "Explained Sum of Squares (SSR / ESS)",
      "definition": "Σ(ŷ_i - ȳ)² capturing variation accounted for by the regression plane.",
      "relevance": "Equals TSS - SSE whenever intercept orthogonality holds."
    },
    {
      "term": "Adjusted R²",
      "definition": "1 - [(1 - R²)(n - 1) / (n - p - 1)] penalizing useless parameter count p.",
      "relevance": "Essential partner to R² in Multiple Linear Regression."
    },
    {
      "term": "Uncentered R² Trap",
      "definition": "Formula 1 - SSE/Σy_i² (using Σy² instead of Σ(y - ȳ)²) printed by some software when intercept is omitted.",
      "relevance": "Artificially bloats R² toward 0.99 when ȳ is far from zero — avoid comparing uncentered against standard R²!"
    }
  ],
  "studioMode": "r2_and_metric_selector",
  "formulas": [
    {
      "name": "Universal Coefficient of Determination",
      "equation": "R² = 1 - [ Σ(y_i - ŷ_i)² / Σ(y_i - ȳ)² ] = 1 - SSE / TSS",
      "notes": "Always prefer 1 - SSE/TSS on unseen test splits so negative R² exposes bad out-of-sample fits cleanly!"
    },
    {
      "name": "SLR Identity (Simple Linear Regression with Intercept ONLY)",
      "equation": "R² = r² = [ Cor(X, Y) ]²",
      "notes": "In Multiple Regression, R² equals [Cor(Y, ŷ)]² on training OLS."
    }
  ],
  "caseStudies": [
    {
      "location": "Haldia Port Logistics",
      "title": "Negative Test R² From Bad Extrapolation",
      "detail": "Trained purely on small 1–3 tonne vans, a model tested on 25-tonne heavy container trucks extrapolated wildly, yielding Test SSE = 4,800 against Test TSS = 2,000 -> Test R² = 1 - 4800/2000 = -1.40!"
    },
    {
      "location": "Kolkata Stock / Wage Behavior Study",
      "title": "Why R² = 0.28 Can Still Be Scientifically Valuable",
      "detail": "Predicting individual worker bonus variance leaves much noise inside human luck (R² = 0.28), yet still identifies an indisputable ₹45k/yr skill premium with t = 8.4."
    }
  ],
  "pitfalls": [
    "Thinking R² can NEVER be negative (false — Test R² turns negative whenever predictions perform worse than ȳ!).",
    "Claiming 'R² = 0.90 proves our model is linear and unbiased' (curves like y = x² fit cleanly with R² ≈ 0.93 yet terrible edges!).",
    "Comparing R² of `Y ~ X` directly against R² of `ln(Y) ~ X` (their TSS denominators live on incompatible scales!)."
  ],
  "bestPractices": [
    "Report BOTH Test R² AND Test RMSE/MAE side by side.",
    "Always inspect Residuals vs Fitted even when R² exceeds 0.95.",
    "Switch cleanly to Adjusted R² whenever comparing models with differing feature counts p."
  ],
  "hintPrompt": "Suppose an interviewer asks: 'Your test set predictions gave R² = -0.25! Is that a mathematical bug or does it carry clear meaning?' What do you answer?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "On a held-out test set of 10 flats, TSS = 500 and your model's SSE = 625. Calculate Test R²:",
      "options": [
        {
          "label": "A",
          "text": "-0.25 (model predicted worse than blindly guessing the test average ȳ!)"
        },
        {
          "label": "B",
          "text": "+0.25"
        },
        {
          "label": "C",
          "text": "+0.80"
        },
        {
          "label": "D",
          "text": "Undefined"
        }
      ],
      "correct": "A",
      "explanation": "R² = 1 - SSE / TSS = 1 - 625 / 500 = 1 - 1.25 = -0.25."
    },
    {
      "id": 2,
      "scenario": "Why can you NOT simply say 'Model B (ln Y ~ X, R² = 0.88) predicts rupees better than Model A (Y ~ X, R² = 0.85)' from R² alone?",
      "options": [
        {
          "label": "A",
          "text": "Their TSS denominators measure variance in incompatible scales (ln(₹) vs ₹); compare RMSE on back-transformed ₹ instead!"
        },
        {
          "label": "B",
          "text": "Because log R² cannot exceed 0.50"
        },
        {
          "label": "C",
          "text": "Model A always wins"
        },
        {
          "label": "D",
          "text": "R² applies only to classification"
        }
      ],
      "correct": "A",
      "explanation": "Goodness-of-fit R² is only directly comparable across models predicting the exact same target variable Y."
    }
  ],
  "labFileName": "r_squared_basic_idea_lab.py",
  "teacherNote": "Highlight negative Test R² as one of the clearest diagnostic bells in scikit-learn's `r2_score(y_test, y_pred)` — students remember `1 - SSE/TSS < 0` when they calculate one concrete failure example."
};

export default function Topic8() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
