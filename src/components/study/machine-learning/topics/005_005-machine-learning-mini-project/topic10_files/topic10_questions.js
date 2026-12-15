/**
 * Topic 10: Model evaluation
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why must final `X_test` evaluation occur strictly ONCE?",
    "shortAnswer": "Iteratively refining thresholds or depths after viewing test scores leaks X_test directly into model selection.",
    "explanation": "Iteratively refining thresholds or depths after viewing test scores leaks X_test directly into model selection.",
    "hint": "Preserve single-shot final integrity.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"eval_test_once\""
  },
  {
    "id": 2,
    "question": "What does checking **CV-to-Test Parity** confirm?",
    "shortAnswer": "If Test sits inside `CV ± 2 SE`, offline pipelines cleanly capture unseen generalization; giant drops warn of leaks or time drift!",
    "explanation": "If Test sits inside `CV ± 2 SE`, offline pipelines cleanly capture unseen generalization; giant drops warn of leaks or time drift!",
    "hint": "Validates experimental honesty.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"cv_vs_test_gap\""
  },
  {
    "id": 3,
    "question": "Why compute **Brier Score** alongside **ROC-AUC**?",
    "shortAnswer": "AUC ignores calibration scale (`scores multiplied by 0.1 leave AUC unchanged yet wreck threshold tau* & expected loss math!`).",
    "explanation": "AUC ignores calibration scale (`scores multiplied by 0.1 leave AUC unchanged yet wreck threshold tau* & expected loss math!`).",
    "hint": "Verify probability reliability.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"brier_score\""
  },
  {
    "id": 4,
    "question": "When reporting Test Accuracy on `N_test = 200`, why include `± 1.96 * SE`?",
    "shortAnswer": "Communicates realistic statistical sampling precision (`e.g. ±5.5%`), stopping hype over noisy 1% bumps.",
    "explanation": "Communicates realistic statistical sampling precision (`e.g. ±5.5%`), stopping hype over noisy 1% bumps.",
    "hint": "Honest statistical rigor.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"ci_95_bar\""
  },
  {
    "id": 5,
    "question": "What danger hides when passing `.predict()` `0/1` integers directly into `roc_auc_score`?",
    "shortAnswer": "Flattens ROC curve into one brittle corner, hiding ranking power across thresholds (`always pass predict_proba[:, 1]`).",
    "explanation": "Flattens ROC curve into one brittle corner, hiding ranking power across thresholds (`always pass predict_proba[:, 1]`).",
    "hint": "Use continuous probabilities for AUC.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"pass_predict_proba\""
  },
  {
    "id": 6,
    "question": "Why compute Regression Errors strictly in **Raw Units (`MAE, RMSE, MdAPE`)** after `expm1()`?",
    "shortAnswer": "Log-scale losses (`0.22`) mean little to property buyers or business finance and cannot compare directly against raw baselines.",
    "explanation": "Log-scale losses (`0.22`) mean little to property buyers or business finance and cannot compare directly against raw baselines.",
    "hint": "Evaluate unified domain currency.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"eval_raw_inr\""
  },
  {
    "id": 7,
    "question": "Why audit Subgroup Slices (`Metro vs Rural`, `Age buckets`) even when overall Test AUC hits `0.90`?",
    "shortAnswer": "Strong majority subgroups can disguise broken random-guessing (`0.54`) in underserved cohorts!",
    "explanation": "Strong majority subgroups can disguise broken random-guessing (`0.54`) in underserved cohorts!",
    "hint": "Check minority slice metrics.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"slice_evaluation\""
  },
  {
    "id": 8,
    "question": "What insight do **Reliability / Calibration Curves** plot across probability deciles?",
    "shortAnswer": "X-axis predicted probability bins vs Y-axis empirical actual positive frequency (`diagonal y=x = well-calibrated`).",
    "explanation": "X-axis predicted probability bins vs Y-axis empirical actual positive frequency (`diagonal y=x = well-calibrated`).",
    "hint": "Visual probability honesty check.",
    "level": "Basic",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"calibration_display\""
  },
  {
    "id": 9,
    "question": "Why evaluate **Expected Rupee Profit / Net Savings** explicitly at `tau*`?",
    "shortAnswer": "Connects precision/recall confusion numbers cleanly to monetary P&L impact.",
    "explanation": "Connects precision/recall confusion numbers cleanly to monetary P&L impact.",
    "hint": "Direct business justification.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"rupee_profit_eval\""
  },
  {
    "id": 10,
    "question": "What warns that `Test Set Prevalence` shifted dramatically vs `Train Pool`?",
    "shortAnswer": "Prior drift shifts accuracy & precision mechanically (`audit calibration and PR curve relative to shifted base rate!`).",
    "explanation": "Prior drift shifts accuracy & precision mechanically (`audit calibration and PR curve relative to shifted base rate!`).",
    "hint": "Log test base rate clearly.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"check_test_prevalence\""
  },
  {
    "id": 11,
    "question": "How should K-Means segmentation models evaluate cleanly without target `y`?",
    "shortAnswer": "Geometric Silhouette (`>0.35`), Seed/Bootstrap Stability (`ARI > 0.80`), Raw Median Profiles, & A/B Campaign Lift!",
    "explanation": "Geometric Silhouette (`>0.35`), Seed/Bootstrap Stability (`ARI > 0.80`), Raw Median Profiles, & A/B Campaign Lift!",
    "hint": "Multi-angle unsupervised checks.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"sil_ari_ab_lift\""
  },
  {
    "id": 12,
    "question": "Why report **Median APE (`MdAPE`)** beside **RMSE** in skewed financial/price regression?",
    "shortAnswer": "Single rare extreme errors dominate squared RMSE while MdAPE highlights typical everyday appraisal accuracy.",
    "explanation": "Single rare extreme errors dominate squared RMSE while MdAPE highlights typical everyday appraisal accuracy.",
    "hint": "Balanced typical + tail reporting.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"mae_rmse_mdape\""
  },
  {
    "id": 13,
    "question": "Why run **Signed Residual Bias Check (`mean(yhat - y)`)** on final Test predictions?",
    "shortAnswer": "Flags systematic +8% over-estimation or -8% under-estimation missed cleanly by absolute-value MAE alone.",
    "explanation": "Flags systematic +8% over-estimation or -8% under-estimation missed cleanly by absolute-value MAE alone.",
    "hint": "Detect systematic offset drift.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"signed_bias\""
  },
  {
    "id": 14,
    "question": "What should you inspect immediately if Test Latency violates your SLA during evaluation?",
    "shortAnswer": "Measure per-step timing (`OHE vs Classifier vs Feature Lookups`) to eliminate bottlenecks before launch.",
    "explanation": "Measure per-step timing (`OHE vs Classifier vs Feature Lookups`) to eliminate bottlenecks before launch.",
    "hint": "Profile single-row bottlenecks.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"profile_latency\""
  },
  {
    "id": 15,
    "question": "Why avoid selectively dropping `'hard ugly outlier test points'` right before exporting your final report?",
    "shortAnswer": "Editing `X_test` rows post-hoc to beautify RMSE constitutes scientific data falsification—inspect them transparently instead!",
    "explanation": "Editing `X_test` rows post-hoc to beautify RMSE constitutes scientific data falsification—inspect them transparently instead!",
    "hint": "Keep Test 100% honest.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"never_prune_test\""
  },
  {
    "id": 16,
    "question": "How do **Confusion Matrix Normalized Rates (`Row %` vs `Count`)** clarify multi-class errors?",
    "shortAnswer": "Shows exact recall per class cleanly even when class counts differ 10:1 (`reveals which pair gets confused most`).",
    "explanation": "Shows exact recall per class cleanly even when class counts differ 10:1 (`reveals which pair gets confused most`).",
    "hint": "Display normalized + raw counts.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"cm_normalized\""
  },
  {
    "id": 17,
    "question": "What benchmark sanity line belongs directly next to **PR-AUC** in reports?",
    "shortAnswer": "Horizontal baseline equal to **Minority Test Prevalence** (`e.g. 0.05` random baseline vs `0.42` model = `8.4x` lift!).",
    "explanation": "Horizontal baseline equal to **Minority Test Prevalence** (`e.g. 0.05` random baseline vs `0.42` model = `8.4x` lift!).",
    "hint": "Anchor PR-AUC vs base rate.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"pr_vs_prevalence\""
  },
  {
    "id": 18,
    "question": "How should Multi-Horizon forecasts (`Day+1 .. Day+7`) report accuracy cleanly?",
    "shortAnswer": "Report WAPE & Bias step-by-step across each horizon rather than averaging easy Day+1 with hard Day+7!",
    "explanation": "Report WAPE & Bias step-by-step across each horizon rather than averaging easy Day+1 with hard Day+7!",
    "hint": "Plot error vs horizon step.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"wape_by_horizon\""
  },
  {
    "id": 19,
    "question": "Why include a simple **Decision Threshold Sensitivity Table** (`tau = 0.15, 0.25, 0.50`)?",
    "shortAnswer": "Lets stakeholders visualize exact FP alarm volume vs FN catches trade-offs at alternative budgets.",
    "explanation": "Lets stakeholders visualize exact FP alarm volume vs FN catches trade-offs at alternative budgets.",
    "hint": "Empower capacity planning.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"threshold_tradeoff_table\""
  },
  {
    "id": 20,
    "question": "Why inspect Top-10 Worst Individual Test Predictions post-evaluation?",
    "shortAnswer": "Catches subtle real bugs (`weird sensor overflow, unit typos, missing edge categories`) guiding v2 improvements.",
    "explanation": "Catches subtle real bugs (`weird sensor overflow, unit typos, missing edge categories`) guiding v2 improvements.",
    "hint": "Concrete qualitative feedback.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"worst_10_error_audit\""
  },
  {
    "id": 21,
    "question": "What checks validate final model Fairness alongside Performance?",
    "shortAnswer": "Disparate Impact `DI >= 0.80` + Equal Opportunity `|TPR_A - TPR_B|` + Equal FPR checks on Sealed Test.",
    "explanation": "Disparate Impact `DI >= 0.80` + Equal Opportunity `|TPR_A - TPR_B|` + Equal FPR checks on Sealed Test.",
    "hint": "Unified quality + ethics scorecard.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"di_and_tpr_audit\""
  },
  {
    "id": 22,
    "question": "Why verify inference predictions identically between Python Script and Serialized API Endpoint?",
    "shortAnswer": "End-to-end integration parity ensures zero serialization bug slipped into serving code.",
    "explanation": "End-to-end integration parity ensures zero serialization bug slipped into serving code.",
    "hint": "Test golden parity vectors.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"api_vs_notebook_parity\""
  },
  {
    "id": 23,
    "question": "What does `F_beta` sweep highlight cleanly across precision vs recall?",
    "shortAnswer": "Sets `beta = 0.5` when FPs dominate (`Spam`), `beta = 1` balanced, and `beta = 2` when FNs dominate (`Sepsis/Student Risk`).",
    "explanation": "Sets `beta = 0.5` when FPs dominate (`Spam`), `beta = 1` balanced, and `beta = 2` when FNs dominate (`Sepsis/Student Risk`).",
    "hint": "Match beta to real cost.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"match_f_beta\""
  },
  {
    "id": 24,
    "question": "Why document exact `Test Cutoffs & Seeds` cleanly alongside evaluation results?",
    "shortAnswer": "Guarantees reproducibility across grading reviews & future regression benchmarks.",
    "explanation": "Guarantees reproducibility across grading reviews & future regression benchmarks.",
    "hint": "Full reproducible provenance.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"log_seeds_cutoffs\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 11 Model Evaluation excellence:",
    "shortAnswer": "Single-shot Sealed Test -> Cost + Primary + Calibration + Latency + Slice Fairness + Worst-Error Review.",
    "explanation": "Single-shot Sealed Test -> Cost + Primary + Calibration + Latency + Slice Fairness + Worst-Error Review.",
    "hint": "Complete production audit.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Model evaluation\n# Key Takeaway Check\nrule_check = \"holistic_test_audit\""
  }
];

export default questions;
