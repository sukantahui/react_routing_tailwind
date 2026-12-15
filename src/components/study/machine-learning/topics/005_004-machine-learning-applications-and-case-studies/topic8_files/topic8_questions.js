/**
 * Topic 8: House price prediction
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why train housing regression on log1p(y) instead of raw y?",
    "shortAnswer": "Stabilizes extreme right-tail luxury prices so percentage errors weigh evenly across suburbs and mansions.",
    "explanation": "Stabilizes extreme right-tail luxury prices so percentage errors weigh evenly across suburbs and mansions.",
    "hint": "Transform y then invert expm1.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"log1p(y) -> expm1\""
  },
  {
    "id": 2,
    "question": "Why is `Price_per_Sqft` fatal target leakage?",
    "shortAnswer": "Calculated directly as `Sale_Price / Area`, unavailable prior to actual sale.",
    "explanation": "Calculated directly as `Sale_Price / Area`, unavailable prior to actual sale.",
    "hint": "Strip immediately from inputs.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"no_derived_price_cols\""
  },
  {
    "id": 3,
    "question": "What does Median APE (`MdAPE`) tell homeowners better than RMSE?",
    "shortAnswer": "Typical percentage miss (e.g. `±7.5%`) untouched by single extreme villa errors.",
    "explanation": "Typical percentage miss (e.g. `±7.5%`) untouched by single extreme villa errors.",
    "hint": "Evaluate alongside MAE & RMSE.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"median(|e|/y)\""
  },
  {
    "id": 4,
    "question": "Why split real estate sales chronologically (`past years -> recent quarter`)?",
    "shortAnswer": "Interest rates, inflation, and new transit lines drift baseline price levels over time.",
    "explanation": "Interest rates, inflation, and new transit lines drift baseline price levels over time.",
    "hint": "Avoid random cross-year leakage.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"date_train < date_test\""
  },
  {
    "id": 5,
    "question": "What goes wrong if neighborhood target encoding runs on full CSV?",
    "shortAnswer": "Test home's own closing price leaks into its neighborhood mean column (`Target Leak!`).",
    "explanation": "Test home's own closing price leaks into its neighborhood mean column (`Target Leak!`).",
    "hint": "Fit TargetEncoder strictly inside CV Pipeline.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"Pipeline(TargetEncoder)\""
  },
  {
    "id": 6,
    "question": "Why check residual Bias separately across price quartiles (`affordable vs luxury`)?",
    "shortAnswer": "Note minor bias when `exp(E[log y])` slightly under-predicts raw arithmetic mean (`Jensen's inequality`)!",
    "explanation": "Note minor bias when `exp(E[log y])` slightly under-predicts raw arithmetic mean (`Jensen's inequality`)!",
    "hint": "Check raw residual mean per tier.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"duan_smearing / gbm_log\""
  },
  {
    "id": 7,
    "question": "What is Spatial Autocorrelation in property data?",
    "shortAnswer": "Nearby homes share latent street charm, school quality, and noise levels.",
    "explanation": "Nearby homes share latent street charm, school quality, and noise levels.",
    "hint": "Include lat/lon KNN spatial lag comps.",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"oof_neighbor_comps\""
  },
  {
    "id": 8,
    "question": "How can spatial neighbor features leak if built naively?",
    "shortAnswer": "Averaging the nearest 5 sales across train+test includes future or test-home labels directly.",
    "explanation": "Averaging the nearest 5 sales across train+test includes future or test-home labels directly.",
    "hint": "Compute neighbor comps strictly from prior past closed sales!",
    "level": "Basic",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"past_sales_only\""
  },
  {
    "id": 9,
    "question": "Why prefer Tree Ensembles or Feature Interactions over naive additive OLS?",
    "shortAnswer": "Sqft value depends heavily on Zone (`1000 sqft South Kolkata >> 1000 sqft outskirts`: `Area * Location`).",
    "explanation": "Sqft value depends heavily on Zone (`1000 sqft South Kolkata >> 1000 sqft outskirts`: `Area * Location`).",
    "hint": "Model location interactions.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"area * zone_premium\""
  },
  {
    "id": 10,
    "question": "What is Hit-Rate@10% (`PPE10`) in AVMs?",
    "shortAnswer": "Percentage of all test homes appraised cleanly within `±10%` of closing price.",
    "explanation": "Percentage of all test homes appraised cleanly within `±10%` of closing price.",
    "hint": "Direct intuitive underwriting KPI.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"mean(|e|/y <= 0.10)\""
  },
  {
    "id": 11,
    "question": "Why clean structural missingness vs true nulls (`Garage_Area = NaN`)?",
    "shortAnswer": "Missing Garage_Area on a city apartment means `0 sqft garage + has_garage=0`, not average house garage!",
    "explanation": "Missing Garage_Area on a city apartment means `0 sqft garage + has_garage=0`, not average house garage!",
    "hint": "Separate domain zero + missing flag.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"has_garage=0\""
  },
  {
    "id": 12,
    "question": "Why avoid feeding `Asking_List_Price` unless modeling bid discount?",
    "shortAnswer": "In an appraisal tool (`before homeowner picks list price`), asking price does not exist yet (`or leaks agent estimate`).",
    "explanation": "In an appraisal tool (`before homeowner picks list price`), asking price does not exist yet (`or leaks agent estimate`).",
    "hint": "Define exact product moment upfront.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"pre_listing_features\""
  },
  {
    "id": 13,
    "question": "What happens to OLS extrapolation on unusual 12,000 sqft mansions?",
    "shortAnswer": "Unregularized polynomials blow up wildly outside training area domain (`use Ridge/Tree clipping`).",
    "explanation": "Unregularized polynomials blow up wildly outside training area domain (`use Ridge/Tree clipping`).",
    "hint": "Inspect tail prediction sanity.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"check_outliers\""
  },
  {
    "id": 14,
    "question": "How does temporal inflation index normalization help linear models?",
    "shortAnswer": "Deflating historic sales to current CPI/index or including `Sale_Quarter` lets linear slopes track inflation.",
    "explanation": "Deflating historic sales to current CPI/index or including `Sale_Quarter` lets linear slopes track inflation.",
    "hint": "Model time trend explicitly.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"quarter_index\""
  },
  {
    "id": 15,
    "question": "Why prefer MAE/Huber loss when dataset contains suspicious noisy distressed family transfers?",
    "shortAnswer": "Squared MSE chases erroneous ₹1 nominal family deeds; Huber/L1 stays robust.",
    "explanation": "Squared MSE chases erroneous ₹1 nominal family deeds; Huber/L1 stays robust.",
    "hint": "Audit extreme residual drops.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"huber_loss\""
  },
  {
    "id": 16,
    "question": "What does permutation importance reveal in real estate AVMs?",
    "shortAnswer": "`SqFt`, `Locality Comps`, `Metro_km`, & `Floor/Age` dominate—sanity checks against ID/Zip quirks.",
    "explanation": "`SqFt`, `Locality Comps`, `Metro_km`, & `Floor/Age` dominate—sanity checks against ID/Zip quirks.",
    "hint": "Verify domain plausibility.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"perm_importance\""
  },
  {
    "id": 17,
    "question": "How should unseen brand-new housing societies encode cleanly?",
    "shortAnswer": "Smooth rare pin codes/complexes hierarchically back toward Zone/City median (`Hierarchical Shrinkage`).",
    "explanation": "Smooth rare pin codes/complexes hierarchically back toward Zone/City median (`Hierarchical Shrinkage`).",
    "hint": "Avoid 1-sample variance spikes.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"empirical_bayes_smooth\""
  },
  {
    "id": 18,
    "question": "Why monitor AVM live error drift every quarter?",
    "shortAnswer": "Sudden RBI repo rate hikes or metro inaugurations shift market clearing levels quickly.",
    "explanation": "Sudden RBI repo rate hikes or metro inaugurations shift market clearing levels quickly.",
    "hint": "Monitor quarterly MdAPE & Bias.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"quarterly_recalibrate\""
  },
  {
    "id": 19,
    "question": "What latency does an interactive home-estimate webpage need?",
    "shortAnswer": "`< 50ms` single-row inference cleanly satisfied by compact Ridge or serialized LightGBM.",
    "explanation": "`< 50ms` single-row inference cleanly satisfied by compact Ridge or serialized LightGBM.",
    "hint": "Benchmark single-row API latency.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"p99_ms < 50\""
  },
  {
    "id": 20,
    "question": "Why check `y_hat > 0` post-conditions on raw linear OLS?",
    "shortAnswer": "Uncapped raw linear fits occasionally output negative house prices for tiny plots—log1p+exp guarantees strict positivity!",
    "explanation": "Uncapped raw linear fits occasionally output negative house prices for tiny plots—log1p+exp guarantees strict positivity!",
    "hint": "Log-scale enforces positive prices.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"exp(pred) > 0\""
  },
  {
    "id": 21,
    "question": "What causes overfitting in high-degree polynomial spatial coordinates (`lat^5 * lon^5`)?",
    "shortAnswer": "Memorizes isolated historic street noise failing across adjacent blocks.",
    "explanation": "Memorizes isolated historic street noise failing across adjacent blocks.",
    "hint": "Validate spatial generalization by zip-block holdout!",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"GroupKFold(Locality)\""
  },
  {
    "id": 22,
    "question": "How do bank mortgage appraisers combine AVM with human review?",
    "shortAnswer": "Low-confidence wide-variance properties (`unusual heritage villas`) route to physical field valuers.",
    "explanation": "Low-confidence wide-variance properties (`unusual heritage villas`) route to physical field valuers.",
    "hint": "Predict point + variance interval.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"prediction_interval\""
  },
  {
    "id": 23,
    "question": "Why inspect Top-10 worst valuation errors manually?",
    "shortAnswer": "Uncovers dirty unit errors (`sqft entered as sqm` or commercial shop mislabeled residential!).",
    "explanation": "Uncovers dirty unit errors (`sqft entered as sqm` or commercial shop mislabeled residential!).",
    "hint": "Catches data ingestion bugs cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"inspect_worst_oof\""
  },
  {
    "id": 24,
    "question": "What simple baseline should an AVM beat clearly?",
    "shortAnswer": "Pin-Code median price-per-sqft × Area (`simple comp rule`).",
    "explanation": "Pin-Code median price-per-sqft × Area (`simple comp rule`).",
    "hint": "Justifies ML modeling lift.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"baseline_pin_psf\""
  },
  {
    "id": 25,
    "question": "Summarize House Price Prediction rigor:",
    "shortAnswer": "Log1p target -> Expm1 raw currency eval (`MAE/MdAPE`) -> Time-ordered comps -> Zero price/tax leaks.",
    "explanation": "Log1p target -> Expm1 raw currency eval (`MAE/MdAPE`) -> Time-ordered comps -> Zero price/tax leaks.",
    "hint": "Clean valuation pipeline.",
    "level": "Advanced",
    "codeExample": "# Topic 8: House price prediction\n# Key Takeaway Check\nrule_check = \"log1p + expm1 + TimeSplit\""
  }
];

export default questions;
