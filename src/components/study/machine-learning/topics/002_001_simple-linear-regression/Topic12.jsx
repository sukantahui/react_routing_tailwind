import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic12_files/worked_example_1_salary_prediction_from_experience_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 1: Salary prediction from experience",
  "badgeCategory": "Worked Case Study 1 • HR Analytics (₹)",
  "heroSummary": "End-to-end worked numerical solution predicting annual IT CTC (in ₹ Lakhs) from years of software engineering experience across a Salt Lake Sector V cohort: step-by-step arithmetic tables, residual audit, R² check, and safe offer-band projection.",
  "kpis": [
    {
      "label": "Predictor X",
      "value": "Experience (Yrs)",
      "sub": "Range: 1 to 10 years"
    },
    {
      "label": "Target Y",
      "value": "Annual CTC (₹L)",
      "sub": "Fresher to Principal span"
    },
    {
      "label": "Fitted Rule",
      "value": "b0 + b1 · Exp",
      "sub": "Base fresher + annual step"
    },
    {
      "label": "Diagnostics",
      "value": "RMSE & R²",
      "sub": "Zero residual sum check"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Case 1 Solve?",
      "body": "HR teams need consistent offer benchmarking when hiring developers across 1–10 years of experience. Simple Linear Regression converts messy past offer letters into a transparent base salary plus annual increment benchmark."
    },
    {
      "heading": "Why Is Experience vs Salary Ideal for SLR?",
      "body": "Early-to-mid career IT pay grows approximately linearly per year of experience before stock grants and leadership tiers introduce non-linear jumps later."
    },
    {
      "heading": "How Do We Execute the Complete Hand Calculation?",
      "body": "Start with 8 Sector V developers (Exp: [1, 2, 3, 4, 5, 6, 8, 10], CTC: [3.4, 4.1, 4.9, 5.8, 6.4, 7.2, 8.9, 10.5] ₹L). Compute x̄, ȳ, deviation products S_xx and S_xy, solve b1 and b0, check all 8 residuals, and evaluate R²."
    },
    {
      "heading": "When Does Single-Predictor Salary Modeling Break Down?",
      "body": "Beyond ~10–12 years, tech stack specialization, domain (AI vs legacy support), and management scope create widening pay dispersion (heteroscedasticity), signaling the move to Multiple Regression."
    }
  ],
  "metaphors": [
    {
      "icon": "💼",
      "title": "Fresher Offer Floor + Annual Appraisal Ladder",
      "text": "Think of b0 + b1·0 = fresher floor baseline (adjusted by 1 year) and b1 as the steady yearly market appraisal increment across roles."
    },
    {
      "icon": "🧮",
      "title": "Transparent Audit Ledger",
      "text": "Showing every deviation (x_i - x̄) and (y_i - ȳ) side by side removes black-box mystery from how Python arrives at b0 and b1."
    },
    {
      "icon": "⚠️",
      "title": "Senior Executive Ceiling Caution",
      "text": "Extrapolating a fresher-to-10-year line out to 25 years ignores VP equity packages and hits diminishing or divergent error zones."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Experience (X)",
      "Actual CTC (Y, ₹L)",
      "Predicted ŷ (₹L)",
      "Residual e = Y - ŷ"
    ],
    "rows": [
      [
        "1 year",
        "₹3.40 L",
        "₹3.34 L",
        "+₹0.064 L"
      ],
      [
        "3 years",
        "₹4.90 L",
        "₹4.92 L",
        "-₹0.017 L"
      ],
      [
        "5 years (x̄ = 4.875)",
        "₹6.40 L",
        "₹6.50 L",
        "-₹0.099 L"
      ],
      [
        "8 years",
        "₹8.90 L",
        "₹8.87 L",
        "+₹0.029 L"
      ],
      [
        "10 years",
        "₹10.50 L",
        "₹10.45 L",
        "+₹0.047 L"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Increment Slope (b1)",
      "definition": "Expected annual CTC raise in ₹ Lakhs per additional year of experience (₹0.7908 Lakhs/year here).",
      "relevance": "Benchmark rate HR compares against annual inflation and skill premiums."
    },
    {
      "term": "Extrapolated Zero-Year Intercept (b0)",
      "definition": "Theoretical Y-value at Exp = 0 (₹2.5451 Lakhs here).",
      "relevance": "Approximates trainee/entry stipend near the 1-year boundary."
    },
    {
      "term": "Pay Dispersion (Residual Spread)",
      "definition": "Vertical difference ±₹0.15L–₹0.40L separating engineers with identical years of experience.",
      "relevance": "Captures project quality, coding rounds, and college/skill tier left outside X."
    },
    {
      "term": "Cohort Centroid (x̄, ȳ)",
      "definition": "Average experience (~4.88 yrs) and average CTC (~₹6.40 Lakhs) of the sample.",
      "relevance": "Guarantees anchor point for hand verification."
    }
  ],
  "studioMode": "worked_case_slr",
  "formulas": [
    {
      "name": "Closed-Form Sector V Salary Fit",
      "equation": "CTC_hat (₹L) = b0 + b1 · Experience(yrs)",
      "notes": "Always write units (₹ Lakhs and Years) explicitly inside final business reports."
    },
    {
      "name": "Appraisal Premium / Residual Diagnostic",
      "equation": "Offer Gap_i = Actual_i - Predicted_i",
      "notes": "Positive residual identifies high-performing / scarce-skill engineers paid above benchmark; negative signals underpaid retention risk."
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Sector V Software Hub",
      "title": "Retention Audit via Positive vs Negative Residuals",
      "detail": "Swadeep reviewed a 4-year engineer earning ₹4.6L when the cohort benchmark predicted ₹5.7L (residual -₹1.1L) — flagging immediate attrition risk and triggering a market correction."
    },
    {
      "location": "New Town Fintech Startup",
      "title": "Why Unscaled Monthly ₹ vs Annual ₹ Lakhs Matters",
      "detail": "Switching target Y from ₹ Lakhs/year (b1 = 0.78) to Monthly ₹ (b1 = 6,500 ₹/month) leaves correlation r and R² completely untouched."
    }
  ],
  "pitfalls": [
    "Extrapolating the 1–10 year salary line out to 25 years experience or negative experience.",
    "Mixing CTC (Lakhs per annum) and In-Hand Monthly (Thousands) inside the same Y column!",
    "Assuming years of experience alone dictates salary while ignoring skill stack and negotiation."
  ],
  "bestPractices": [
    "Standardize every salary row to identical base units (e.g., Annual CTC in ₹ Lakhs) before computing S_xy.",
    "Use residuals (Actual - Benchmark) actively to detect underpaid talent or outlier senior perks.",
    "Re-fit annually because IT hiring markets shift intercepts and slopes over time."
  ],
  "hintPrompt": "If HR adds a flat ₹0.50 Lakh joining bonus to every candidate regardless of experience, which coefficient changes — the annual increment slope b1 or the baseline intercept b0?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If CTC(₹L) = 2.60 + 0.78 × Exp(yrs), what salary is predicted for a candidate with 7 years of experience (interpolation)?",
      "options": [
        {
          "label": "A",
          "text": "₹8.06 Lakhs"
        },
        {
          "label": "B",
          "text": "₹7.80 Lakhs"
        },
        {
          "label": "C",
          "text": "₹5.46 Lakhs"
        },
        {
          "label": "D",
          "text": "₹10.38 Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "2.60 + 0.78 × 7 = 2.60 + 5.46 = ₹8.06 Lakhs."
    },
    {
      "id": 2,
      "scenario": "One 5-year developer receives ₹7.90L when the model predicts ₹6.50L. What does residual +₹1.40L mean?",
      "options": [
        {
          "label": "A",
          "text": "They earn ₹1.40L above the typical linear benchmark for 5 years experience"
        },
        {
          "label": "B",
          "text": "The model over-predicted their salary by ₹1.40L"
        },
        {
          "label": "C",
          "text": "Their slope must be negative"
        },
        {
          "label": "D",
          "text": "They have 1.4 years extra experience"
        }
      ],
      "correct": "A",
      "explanation": "Residual e = Actual - Predicted = 7.90 - 6.50 = +₹1.40L (actual pay exceeds benchmark)."
    }
  ],
  "labFileName": "worked_example_1_salary_prediction_from_experience_lab.py",
  "teacherNote": "Ask students to trace every column in the Python printout row-by-row on paper once; doing one worked example by hand cements S_xx, S_xy, b1, b0, and SSE permanently."
};

export default function Topic12() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
