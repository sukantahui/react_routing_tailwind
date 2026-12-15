import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic15_files/example_project_1_house_price_prediction_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import { questions } from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Example Project 1: House Price Prediction",
  "badgeCategory": "Complete Capstone 1 • End-to-End Log1p-Ridge AVM, Leak Purge, Expm1 INR Eval & Residual Audit",
  "heroSummary": "Walk through Complete Capstone Project 1 (**House Price Prediction**) from Stage 1 to Final Certification: purging `Price_per_SqFt` & `Stamp_Duty` leaks, sealing chronological `2025` sales upfront, benchmarking Naive Pin-Median vs Scaled Raw-OLS vs **`log1p + Ridge + expm1`**, and inspecting Worst-OOF errors!",
  "kpis": [
    {
      "label": "Target Fix",
      "value": "log1p -> expm1()",
      "sub": "Solves tail price skew cleanly"
    },
    {
      "label": "Leak Scrub",
      "value": "Zero Derived Price",
      "sub": "No Price/SqFt or Stamp Duty"
    },
    {
      "label": "Holdout",
      "value": "Future Year 2025",
      "sub": "Strict chronological seal"
    },
    {
      "label": "Primary KPI",
      "value": "MAE + MdAPE (INR)",
      "sub": "Beats Pin-Median Rule cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete End-to-End Workflow Executes in Example Project 1?",
      "body": "Charter: Estimate pre-listing residential apartment closing prices (`₹ Lakhs`) strictly using physical & spatial specs (`SqFt, Walk_Metro_Km, Age, Bedrooms`). Hold out future sales cleanly -> Compare **Pin-Code Median × SqFt Baseline** vs **Raw OLS** vs **`log1p` Ridge Regression** -> Certify solely in raw **Rupee MAE, RMSE, & Median APE (%)**!",
      "bulletPoints": [
        "Explicitly strips `Price_per_SqFt` & `Stamp_Duty` discovered in EDA leak check",
        "Enforces positive predictions automatically via `expm1(y_log)`",
        "Audits Top-3 worst test residuals cleanly (`checking luxury extreme errors`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Log1p-Ridge Dramatically Outperforms Raw Linear OLS on Real Estate",
      "body": "Raw OLS squares extreme villa errors quadratically and outputs absurd weights when location scales multiplicatively (`±12% per km`), whereas `log1p(y)` equalizes proportional errors across budget flats and city penthouses!"
    },
    {
      "tag": "HOW",
      "heading": "How Temporal Sealing, 5-Fold Ridge Tuning & Expm1 Scoring Combine",
      "body": "1) Sort by sale period & lock last 25% (`2025`) sealed; 2) Fit `Pin_Median_PSF` baseline + 5-Fold CV scaled Ridge `L2` grid on `log1p(y)` inside folds (inverting fold validation via `expm1` directly to Rupee MAE!); 3) Refit winning Ridge across full Train Pool -> Score **ONCE** on 2025!"
    },
    {
      "tag": "WHEN",
      "heading": "When Example Project 1 Upgrades From Linear Log-Ridge to Tree Ensembles",
      "body": "When heterogeneous zone rules (`Metro walk matters 5x more in high-density Core vs Suburbs`) push GBDT CV MAE strictly **> 1 SE** better cleanly over additive log-linear slopes."
    }
  ],
  "metaphors": [
    {
      "title": "Proportional Appraisal Ruler (`Percentage Scaling`)",
      "text": "Measuring home accuracy cleanly in **Median % Error (`MdAPE`)** treats `±₹4L` on a ₹40L flat equivalently to `±₹40L` on a ₹4Cr bungalow—precisely what `log1p -> expm1` optimizes!"
    },
    {
      "title": "Never Appraising Today Using Tomorrow's Registration Tax Stamp",
      "text": "Scrubbing tax & price-per-sqft columns ensures predictions run cleanly BEFORE any buyer makes an offer."
    }
  ],
  "comparisonTable": {
    "title": "Example Project 1 Benchmark Table (Chronological 2025 Holdout)",
    "headers": [
      "Pipeline Candidate",
      "Raw Target Units",
      "Test MAE (Lakhs)",
      "Test MdAPE (%)"
    ],
    "rows": [
      [
        "Baseline Rule (`Avg_PSF * SqFt`)",
        "Rupees (INR)",
        "Higher (`misses metro & age`)",
        "~14%–17%"
      ],
      [
        "Un-transformed Raw-OLS",
        "Rupees (`outlier skew!`)",
        "Distorted by top villas",
        "~10%–13%"
      ],
      [
        "**Scaled `log1p` Ridge (`expm1` Inv)**",
        "**Rupees (`strictly > 0`)**",
        "**Lowest MAE cleanly!**",
        "**Lowest MdAPE (<9%)!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pre-Listing Observation Cutoff",
      "definition": "Freezing inputs strictly prior to price agreement (`excluding stamp duty, commission, sale tax`).",
      "relevance": "Eliminates fake 99% R² target leaks."
    },
    {
      "term": "Expm1 Unit Restoration",
      "definition": "Inverting `np.log1p(Price)` outputs cleanly via `np.expm1(y_log)` strictly BEFORE metric evaluation.",
      "relevance": "Keeps comparisons in real INR."
    },
    {
      "term": "Median APE (`MdAPE`)",
      "definition": "Median relative percentage miss `|y - yhat| / y` immune to extreme mansion tail variance.",
      "relevance": "Gold-standard buyer AVM KPI."
    },
    {
      "term": "Chronological Holdout",
      "definition": "Evaluating future sale quarters purely on models fitted over earlier sales.",
      "relevance": "Captures macro market inflation cleanly."
    }
  ],
  "studioMode": "showcase",
  "formulas": [
    {
      "name": "Log-Additive Appraisal Model",
      "equation": "log1p(Price) = b0 + w1*z_sqft + w2*z_metro_km + w3*z_age   =>   Price_hat = expm1(log_hat)",
      "note": "Regularized inside 5-Fold CV and scored strictly after expm1 inversion in raw Rupees."
    },
    {
      "name": "Hit-Rate Within ±15% (`PPE15`)",
      "equation": "PPE15 = mean( |Price_i - Price_hat_i| / Price_i <= 0.15 )",
      "note": "Direct customer KPI: '% of home estimates within 15% of true closing deal!'"
    }
  ],
  "caseStudies": [
    {
      "domain": "Project 1 Showcase Walkthrough",
      "title": "Pure-NumPy Log1p-Ridge Outperformed Both PSF Heuristic & Raw OLS",
      "detail": "Trained over 260 historic sales with L2 CV tuning, sealing 90 future sales (`zero stamp-duty leaks, exact expm1 conversion`).",
      "outcome": "Cut raw INR MAE and MdAPE cleanly while keeping every predicted home value strictly positive."
    },
    {
      "domain": "Qualitative Error Check",
      "title": "Top-3 Largest Test Errors Revealed Unmodeled Penthouse Premium",
      "detail": "Largest residual sits at `Top-Decile Luxury Villa` where private pool/heritage features weren't logged in CSV.",
      "outcome": "Documented honestly inside Section 6 Limitations -> suggested `'Floor_Plan_Amenity'` for v2!"
    }
  ],
  "pitfalls": [
    "Comparing `RMSE(log_y) = 0.19` directly against raw `Baseline RMSE = ₹14L` (`unit bug!`).",
    "Leaving `Price_per_SqFt` or `Tax` columns inside `X`.",
    "Encoding neighborhood mean prices across full CSV prior to CV/Test split."
  ],
  "bestPractices": [
    "Always invert `expm1()` INSIDE CV validation loops so tuning optimizes genuine **Raw INR MAE**!",
    "Pair **MAE**, **RMSE**, **MdAPE (%)**, and **PPE15** together cleanly.",
    "Report signed Bias (`mean(yhat - y)`) confirming zero systematic drift."
  ],
  "hintPrompt": "Inspect Project 1 inside Example Showcase Studio below and run `example_project_1_house_price_prediction_lab.py` watching PSF Rule vs Raw OLS vs Log1p-Ridge+Expm1 on sealed future sales!",
  "diagnosticQuestions": [
    {
      "id": "mp15_d1",
      "scenario": "Why MUST `expm1()` inversion occur BEFORE scoring 5-Fold CV validation loss in Example Project 1?",
      "options": [
        {
          "label": "A",
          "text": "Guarantees hyperparameter `L2` selection optimizes true raw **Rupee MAE/RMSE** apples-to-apples against untransformed baselines!"
        },
        {
          "label": "B",
          "text": "Because NumPy disallows negative logs"
        },
        {
          "label": "C",
          "text": "Because StandardScaler expects Rupees as targets"
        },
        {
          "label": "D",
          "text": "To reduce sample count per fold"
        }
      ],
      "correct": "A",
      "explanation": "Scoring all models identically in raw domain currency enables fair apples-to-apples tuning and selection."
    },
    {
      "id": "mp15_d2",
      "scenario": "What immediate defect warns you if Raw OLS prints `-₹4.2 Lakhs` for a small 400 sqft studio flat?",
      "options": [
        {
          "label": "A",
          "text": "Unbounded additive linear extrapolation went negative—cured structurally cleanly by **`log1p(y) -> expm1()`** positivity guarantee!"
        },
        {
          "label": "B",
          "text": "Must increase `random_state` seed"
        },
        {
          "label": "C",
          "text": "Too few CV folds used"
        },
        {
          "label": "D",
          "text": "Metro distance caused classification leakage"
        }
      ],
      "correct": "A",
      "explanation": "Exponential inverse transformation guarantees strictly positive real-world valuations."
    }
  ],
  "labFileName": "example_project_1_house_price_prediction_lab.py",
  "teacherNote": "Example Project 1 shows every clean AVM habit in 60 lines: zero derived-price leaks, strict future holdout, 5-Fold Scaled Ridge inside `log1p -> expm1`, and raw Rupee `MAE / MdAPE / PPE15` reporting!"
};

export default function Topic15() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
