/**
 * Topic 15: Example Project 1: House Price Prediction
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why did Project 1 invert predictions via `expm1()` INSIDE the CV loop before computing fold MAE?",
    "shortAnswer": "Guarantees tuning L2 optimizes exact Rupee errors cleanly comparable against raw baselines.",
    "explanation": "Guarantees tuning L2 optimizes exact Rupee errors cleanly comparable against raw baselines.",
    "hint": "Optimize raw target metric directly.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"expm1_inside_cv\""
  },
  {
    "id": 2,
    "question": "Why benchmark `Median_PSF * Area` baseline alongside Raw OLS and Log1p-Ridge?",
    "shortAnswer": "Proves genuine ML gain past quick neighborhood spreadsheet valuation rules.",
    "explanation": "Proves genuine ML gain past quick neighborhood spreadsheet valuation rules.",
    "hint": "Benchmark domain rule floor.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"psf_rule_floor\""
  },
  {
    "id": 3,
    "question": "What causes Raw OLS to underperform Log1p-Ridge sharply on skewed housing prices?",
    "shortAnswer": "Squared loss chases top luxury mansions disproportionally while failing proportional `±%` accuracy on normal apartments.",
    "explanation": "Squared loss chases top luxury mansions disproportionally while failing proportional `±%` accuracy on normal apartments.",
    "hint": "Log1p balances proportional error.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"log1p_proportional\""
  },
  {
    "id": 4,
    "question": "Which housing CSV fields MUST fail Stage 1/4 Leakage Audit immediately?",
    "shortAnswer": "`Price_per_SqFt`, `Registration_Tax`, `Loan_Disbursed_Amount`, & `Brokerage_Fee`.",
    "explanation": "`Price_per_SqFt`, `Registration_Tax`, `Loan_Disbursed_Amount`, & `Brokerage_Fee`.",
    "hint": "Computed directly from target sale price.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"strip_derived_price\""
  },
  {
    "id": 5,
    "question": "What does `PPE15 = 78%` tell buyers or bank mortgage underwriters?",
    "shortAnswer": "78% of automated appraisals land cleanly within ±15% of actual transaction closing deals.",
    "explanation": "78% of automated appraisals land cleanly within ±15% of actual transaction closing deals.",
    "hint": "Intuitive underwriting KPI.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"abs_pct_err <= 0.15\""
  },
  {
    "id": 6,
    "question": "Why seal recent 2025 sales chronologically instead of taking a random 25% slice across 2022–2025?",
    "shortAnswer": "Captures inflation, RBI interest-rate hikes, and urban infrastructure shifts honestly.",
    "explanation": "Captures inflation, RBI interest-rate hikes, and urban infrastructure shifts honestly.",
    "hint": "Chronological market validation.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"future_year_holdout\""
  },
  {
    "id": 7,
    "question": "How should missing `Parking_Count` / `Basement_SqFt` on high-rise apartments be coded?",
    "shortAnswer": "Set `0.0` + `has_parking = 0` explicit flag (`never impute house averages onto flats`).",
    "explanation": "Set `0.0` + `has_parking = 0` explicit flag (`never impute house averages onto flats`).",
    "hint": "Structural zero semantics.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"domain_zero_flag\""
  },
  {
    "id": 8,
    "question": "What guarantees `pred_log_fut = np.expm1(...)` never produces bizarre negative house prices?",
    "shortAnswer": "Exponential `e^z - 1` stays strictly positive for any realistic real-estate log score.",
    "explanation": "Exponential `e^z - 1` stays strictly positive for any realistic real-estate log score.",
    "hint": "Structural positivity enforcement.",
    "level": "Basic",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"expm1_positive\""
  },
  {
    "id": 9,
    "question": "How does Project 1 prevent locality target-encoding leakage if adding neighborhood names?",
    "shortAnswer": "Compute empirical-Bayes smoothed zone averages strictly out-of-fold inside `Train_Pool` Pipelines.",
    "explanation": "Compute empirical-Bayes smoothed zone averages strictly out-of-fold inside `Train_Pool` Pipelines.",
    "hint": "Fit target encoder per CV fold.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"oof_zone_smoothing\""
  },
  {
    "id": 10,
    "question": "Why inspect Top-3 worst 2025 residual houses qualitatively cleanly (`Report Section 5`)?",
    "shortAnswer": "Reveals unlogged renovations, distorted distress sales, or rare unit typos (`800 sqm vs 8000 sqft`).",
    "explanation": "Reveals unlogged renovations, distorted distress sales, or rare unit typos (`800 sqm vs 8000 sqft`).",
    "hint": "Qualitative residual audit.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"inspect_top3_residuals\""
  },
  {
    "id": 11,
    "question": "Wait: why do `exp(E[log y])` predictions occasionally carry slight `-1%` downward Jensen Bias on arithmetic means?",
    "shortAnswer": "Because `E[exp(Z)] > exp(E[Z])` cleanly for noisy residuals (`check signed Bias = mean(yhat - y)` on CV & calibrate via Duan smearing if material!).",
    "explanation": "Because `E[exp(Z)] > exp(E[Z])` cleanly for noisy residuals (`check signed Bias = mean(yhat - y)` on CV & calibrate via Duan smearing if material!).",
    "hint": "Check signed INR bias cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"duan_smearing_check\""
  },
  {
    "id": 12,
    "question": "When should Project 1 switch target from `MAE` to `Pinball/Upper-Quantile`?",
    "shortAnswer": "When conservative bank mortgage risk underwriters prioritize bounding **over-appraisals** (`collateral protection`).",
    "explanation": "When conservative bank mortgage risk underwriters prioritize bounding **over-appraisals** (`collateral protection`).",
    "hint": "Align loss function to risk bias.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"conservative_quantile\""
  },
  {
    "id": 13,
    "question": "What confirms feature sign sanity in Project 1 (`w_sqft > 0, w_metro < 0, w_age < 0`)?",
    "shortAnswer": "Larger carpet area adds value while longer metro walk and older building age deduct value.",
    "explanation": "Larger carpet area adds value while longer metro walk and older building age deduct value.",
    "hint": "Domain coefficient polarity check.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"check_house_signs\""
  },
  {
    "id": 14,
    "question": "Why standardize `[sqft, metro_km, age]` even in Ridge when `sqft ~ 2000` vs `metro ~ 4`?",
    "shortAnswer": "Unscaled L2 shrinks tiny `w_sqft` negligibly while crushing `w_metro` wildly unless standardized cleanly.",
    "explanation": "Unscaled L2 shrinks tiny `w_sqft` negligibly while crushing `w_metro` wildly unless standardized cleanly.",
    "hint": "Scale prior to Ridge L2.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"scale_before_ridge\""
  },
  {
    "id": 15,
    "question": "How can spatial neighbor comps (`K=5 nearest past sales`) boost accuracy safely without leakage?",
    "shortAnswer": "Query ONLY past closed sales dated strictly BEFORE the subject home's appraisal date!",
    "explanation": "Query ONLY past closed sales dated strictly BEFORE the subject home's appraisal date!",
    "hint": "Causal historical nearest comps.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"past_neighbor_comps\""
  },
  {
    "id": 16,
    "question": "Why report **MdAPE** right next to **RMSE** cleanly?",
    "shortAnswer": "One unmodeled luxury heritage bungalow blows up squared RMSE while MdAPE truthfully tracks everyday home errors.",
    "explanation": "One unmodeled luxury heritage bungalow blows up squared RMSE while MdAPE truthfully tracks everyday home errors.",
    "hint": "Paired tail + median summary.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"rmse_plus_mdape\""
  },
  {
    "id": 17,
    "question": "What happens if a buyer portal sends raw JSON `{sqft: 1200, metro_km: None}` cleanly at inference?",
    "shortAnswer": "Pipeline imputes `metro_km` from frozen Training median (plus flags missingness) instead of crashing HTTP 500!",
    "explanation": "Pipeline imputes `metro_km` from frozen Training median (plus flags missingness) instead of crashing HTTP 500!",
    "hint": "Test N=1 missing payload.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"test_n1_house_nan\""
  },
  {
    "id": 18,
    "question": "How would you monitor Project 1 drift 6 months after launch?",
    "shortAnswer": "Watch monthly `sqft / metro_km` PSI AND quarterly backfilled MdAPE + Signed Price Inflation Bias!",
    "explanation": "Watch monthly `sqft / metro_km` PSI AND quarterly backfilled MdAPE + Signed Price Inflation Bias!",
    "hint": "PSI + inflation bias watch.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"monthly_psi_and_bias\""
  },
  {
    "id": 19,
    "question": "Why verify whether `Train_Pool` residuals exhibit U-curve against `Age_Yr` (`vintage character`)?",
    "shortAnswer": "Historic heritage villas vs brand-new towers sometimes dip in mid-life (`suggesting polynomial/spline Age or Tree`).",
    "explanation": "Historic heritage villas vs brand-new towers sometimes dip in mid-life (`suggesting polynomial/spline Age or Tree`).",
    "hint": "Check residuals vs Age.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"check_age_u_curve\""
  },
  {
    "id": 20,
    "question": "Why include exact INR sample range (`₹24L .. ₹195L`) when stating `MAE = ₹6.9L`?",
    "shortAnswer": "`₹6.9L` means totally different precision relative to a `₹45L` city vs `₹5Cr` luxury portfolio!",
    "explanation": "`₹6.9L` means totally different precision relative to a `₹45L` city vs `₹5Cr` luxury portfolio!",
    "hint": "Contextualize MAE against target range.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"mae_with_price_range\""
  },
  {
    "id": 21,
    "question": "What fails if an analyst strips extreme luxury homes directly out of `y_fut` test metrics?",
    "shortAnswer": "Inflates fake reported accuracy (`cherry-picking test rows`); keep all valid sales cleanly inside Sealed Test!",
    "explanation": "Inflates fake reported accuracy (`cherry-picking test rows`); keep all valid sales cleanly inside Sealed Test!",
    "hint": "Never filter valid test extremes.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"preserve_all_test_sales\""
  },
  {
    "id": 22,
    "question": "Can Random Forest capture `Area * Premium_Zone` interactions better than linear Ridge?",
    "shortAnswer": "Yes when datasets grow large enough (`>1,500 sales`); verify via paired CV against `1-SE` rule!",
    "explanation": "Yes when datasets grow large enough (`>1,500 sales`); verify via paired CV against `1-SE` rule!",
    "hint": "Test Ridge vs RF cleanly on CV.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"ridge_vs_rf_cv\""
  },
  {
    "id": 23,
    "question": "Why present Project 1's error bars (`± 1 SE` across folds) on Slide 4?",
    "shortAnswer": "Demonstrates disciplined comparison before claiming Champion status.",
    "explanation": "Demonstrates disciplined comparison before claiming Champion status.",
    "hint": "Show statistical parity clearly.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"cv_fold_se\""
  },
  {
    "id": 24,
    "question": "What brief Model Card limitation belongs in Project 1's close?",
    "shortAnswer": "`Valid strictly for residential flats (500–3,500 sqft) in covered zones; excludes commercial shops & distressed auctions.`",
    "explanation": "`Valid strictly for residential flats (500–3,500 sqft) in covered zones; excludes commercial shops & distressed auctions.`",
    "hint": "Clear property scope boundary.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"residential_scope_limit\""
  },
  {
    "id": 25,
    "question": "Summarize Example Project 1 cleanly:",
    "shortAnswer": "Scrub price leaks -> Chronological Holdout -> Beat PSF Rule + Raw OLS via Scaled Log1p-Ridge (`expm1`) -> Certify INR MAE/MdAPE.",
    "explanation": "Scrub price leaks -> Chronological Holdout -> Beat PSF Rule + Raw OLS via Scaled Log1p-Ridge (`expm1`) -> Certify INR MAE/MdAPE.",
    "hint": "Clean AVM capstone blueprint.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Example Project 1: House Price Prediction\n# Key Takeaway Check\nrule_check = \"log1p_expm1_avm\""
  }
];

export default questions;
