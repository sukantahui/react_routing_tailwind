/**
 * Topic 20: Mini Project
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "List the 5 mandatory release gates in the Module 5 Capstone Mini Project.",
    "shortAnswer": "1) Temporal Seal & Leak Audit; 2) Baseline vs 5-Fold CV Pipeline (`1-SE`); 3) Bayes Profit Cutoff; 4) Fairness Slice `DI >= 0.80`; 5) PSI Drift + Model Card + Fallback.",
    "explanation": "1) Temporal Seal & Leak Audit; 2) Baseline vs 5-Fold CV Pipeline (`1-SE`); 3) Bayes Profit Cutoff; 4) Fairness Slice `DI >= 0.80`; 5) PSI Drift + Model Card + Fallback.",
    "hint": "Complete release blueprint.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"5_release_gates\""
  },
  {
    "id": 2,
    "question": "Why must Gate 1 seal `X_test` BEFORE plotting distributions or scaling?",
    "shortAnswer": "Prevents human hyperparameter peeking and feature statistics leakage.",
    "explanation": "Prevents human hyperparameter peeking and feature statistics leakage.",
    "hint": "Zero test contamination.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"seal_x_test_first\""
  },
  {
    "id": 3,
    "question": "Why verify Gate 2 beats a naive rule heuristic (`e.g. DTI >= 0.48`)?",
    "shortAnswer": "Complex ML pipelines must prove clear ROI/metric gains over maintainable 1-line rules.",
    "explanation": "Complex ML pipelines must prove clear ROI/metric gains over maintainable 1-line rules.",
    "hint": "Earn engineering complexity.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"beat_naive_rule\""
  },
  {
    "id": 4,
    "question": "What proves Gate 3's Bayes Cutoff (`tau*`) beat default `0.50` financially?",
    "shortAnswer": "Direct Net Rupee Profit calculation shows massive write-off prevention over `0.50` default acceptance.",
    "explanation": "Direct Net Rupee Profit calculation shows massive write-off prevention over `0.50` default acceptance.",
    "hint": "Decision-aligned profitability.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"net_profit_tau_star\""
  },
  {
    "id": 5,
    "question": "Why test Gate 4 (`Disparate Impact >= 0.80`) on Sealed Test after threshold selection?",
    "shortAnswer": "Changing cutoff `tau*` alters subgroup approval proportions—always verify fairness AT the final operating threshold!",
    "explanation": "Changing cutoff `tau*` alters subgroup approval proportions—always verify fairness AT the final operating threshold!",
    "hint": "Audit fairness at actual deployment threshold.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"audit_at_tau_star\""
  },
  {
    "id": 6,
    "question": "How does Gate 5 (`PSI < 0.10`) check stability between Train Pool and Future Holdout?",
    "shortAnswer": "Measures distribution alignment of predicted probabilities & top drivers cleanly before going live.",
    "explanation": "Measures distribution alignment of predicted probabilities & top drivers cleanly before going live.",
    "hint": "Establishes Day-0 monitor baseline.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"psi_baseline\""
  },
  {
    "id": 7,
    "question": "What 4 components belong in your serialized production artifact?",
    "shortAnswer": "Imputer/Encoders + Scaler + Fitted Estimator + Exact Threshold `tau*` + Baseline Quantiles for PSI.",
    "explanation": "Imputer/Encoders + Scaler + Fitted Estimator + Exact Threshold `tau*` + Baseline Quantiles for PSI.",
    "hint": "One atomic deployment package.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"atomic_bundle\""
  },
  {
    "id": 8,
    "question": "How should you defend selecting Logistic over Random Forest in a design review?",
    "shortAnswer": "Compare `Mean CV ± Std` via `1-SE` Rule alongside latency milliseconds and exact regulatory explainability.",
    "explanation": "Compare `Mean CV ± Std` via `1-SE` Rule alongside latency milliseconds and exact regulatory explainability.",
    "hint": "Balanced Pareto reasoning.",
    "level": "Basic",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"1_se_defense\""
  },
  {
    "id": 9,
    "question": "What happens if Disparate Impact lands at `0.68` during Capstone Gate 4?",
    "shortAnswer": "HOLD release immediately! Inspect proxy variables (`PIN, college`), balance weights, or review calibrated thresholds.",
    "explanation": "HOLD release immediately! Inspect proxy variables (`PIN, college`), balance weights, or review calibrated thresholds.",
    "hint": "Never knowingly ship < 0.80 disparity.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"hold_and_remediate\""
  },
  {
    "id": 10,
    "question": "Why test upstream `NaN`/unexpected string edge cases in unit tests?",
    "shortAnswer": "Live API payloads drop optional keys or pass bad formats—Pipeline must impute/fallback without HTTP 500 crashes.",
    "explanation": "Live API payloads drop optional keys or pass bad formats—Pipeline must impute/fallback without HTTP 500 crashes.",
    "hint": "Defensive inference engineering.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"test_nan_payloads\""
  },
  {
    "id": 11,
    "question": "Why pair Quantitative Metrics with Inspecting Worst-5 OOF Errors?",
    "shortAnswer": "Often highlights dirty negative outliers or unit scale errors invisible inside summary means.",
    "explanation": "Often highlights dirty negative outliers or unit scale errors invisible inside summary means.",
    "hint": "Qualitative error sanity.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"inspect_worst_5\""
  },
  {
    "id": 12,
    "question": "What role does your Model Card play in Git/Repo documentation?",
    "shortAnswer": "Prevents another team 6 months later from misusing your model on out-of-scope cohorts.",
    "explanation": "Prevents another team 6 months later from misusing your model on out-of-scope cohorts.",
    "hint": "Living safety manual.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"model_card.md\""
  },
  {
    "id": 13,
    "question": "Why keep your Fallback Kill-Switch tested?",
    "shortAnswer": "Instant fail-safe during unexpected concept shocks or schema disruptions.",
    "explanation": "Instant fail-safe during unexpected concept shocks or schema disruptions.",
    "hint": "Operational reliability.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"kill_switch_rule\""
  },
  {
    "id": 14,
    "question": "Can unsupervised RFM segmentation feed upstream features into supervised Churn?",
    "shortAnswer": "Only if K-Means centers fit strictly INSIDE Train folds (`else future cluster labels leak test!`).",
    "explanation": "Only if K-Means centers fit strictly INSIDE Train folds (`else future cluster labels leak test!`).",
    "hint": "Wrap clustering strictly inside Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"cluster_inside_pipeline\""
  },
  {
    "id": 15,
    "question": "How should multiple related metrics be presented on an executive slide?",
    "shortAnswer": "One clear Primary KPI (`Rupee Profit / F2`) + Calibration check + Fairness DI + Latency ms.",
    "explanation": "One clear Primary KPI (`Rupee Profit / F2`) + Calibration check + Fairness DI + Latency ms.",
    "hint": "Concise multi-objective scorecard.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"exec_scorecard\""
  },
  {
    "id": 16,
    "question": "What differentiates Junior vs Senior Capstone framing?",
    "shortAnswer": "Juniors obsess over squeezing +0.2% Train AUC; Seniors validate leaks, cost cutoffs, bias slices, & PSI drift!",
    "explanation": "Juniors obsess over squeezing +0.2% Train AUC; Seniors validate leaks, cost cutoffs, bias slices, & PSI drift!",
    "hint": "Systems maturity mindset.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"systems_thinking\""
  },
  {
    "id": 17,
    "question": "How do you prevent data drift surprises when scaling from pilot city to national launch?",
    "shortAnswer": "Pilot Multi-Site External Validation before uniform rollout (`never assume Kolkata metrics fit Delhi blind!`).",
    "explanation": "Pilot Multi-Site External Validation before uniform rollout (`never assume Kolkata metrics fit Delhi blind!`).",
    "hint": "External site test.",
    "level": "Intermediate",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"multi_city_val\""
  },
  {
    "id": 18,
    "question": "Why verify Sign Sanity of top features cleanly (`w_dti > 0`, `w_income < 0`)?",
    "shortAnswer": "Unexpected flipped signs flag serious hidden collinearity or target leakage bugs immediately.",
    "explanation": "Unexpected flipped signs flag serious hidden collinearity or target leakage bugs immediately.",
    "hint": "Domain intuition checkpoint.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"sign_check\""
  },
  {
    "id": 19,
    "question": "What latency benchmark proves real-time API suitability?",
    "shortAnswer": "Measure single-row p95/p99 latency including JSON parsing & Pipeline transforms (`<< SLA budget`).",
    "explanation": "Measure single-row p95/p99 latency including JSON parsing & Pipeline transforms (`<< SLA budget`).",
    "hint": "Benchmark end-to-end row call.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"p99_single_row_ms\""
  },
  {
    "id": 20,
    "question": "Why check `ROC-AUC`, `PR-AUC`, and `Brier` together?",
    "shortAnswer": "AUC validates rank separation, PR-AUC tracks skewed precision, and Brier ensures reliable cost-cutoff probabilities!",
    "explanation": "AUC validates rank separation, PR-AUC tracks skewed precision, and Brier ensures reliable cost-cutoff probabilities!",
    "hint": "Trio covers rank + skew + calibration.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"auc_prauc_brier\""
  },
  {
    "id": 21,
    "question": "Why log input scores silently in Shadow Mode first before flipping real buttons?",
    "shortAnswer": "Proves exact production runtime stability cleanly with 0 user harm.",
    "explanation": "Proves exact production runtime stability cleanly with 0 user harm.",
    "hint": "Safe final launch bridge.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"shadow_launch\""
  },
  {
    "id": 22,
    "question": "How do delayed ground-truth labels guide post-launch schedules?",
    "shortAnswer": "Weekly PSI catches input drift now; 90-day cohort backfills refresh Brier calibration & model weights later.",
    "explanation": "Weekly PSI catches input drift now; 90-day cohort backfills refresh Brier calibration & model weights later.",
    "hint": "Dual-cadence monitoring.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"psi_weekly + brier_90d\""
  },
  {
    "id": 23,
    "question": "Why keep your Python Pipeline scripts deterministic (`fixed random seeds + version pins`)?",
    "shortAnswer": "Guarantees teammates & auditors reproduce identical test metrics reliably.",
    "explanation": "Guarantees teammates & auditors reproduce identical test metrics reliably.",
    "hint": "Reproducible science.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"seed + requirements\""
  },
  {
    "id": 24,
    "question": "What if a simpler rule matches ML inside `1 SE` throughout your whole Capstone?",
    "shortAnswer": "Document honestly and deploy the clean rule—knowing when NOT to force complex ML shows true engineering wisdom!",
    "explanation": "Document honestly and deploy the clean rule—knowing when NOT to force complex ML shows true engineering wisdom!",
    "hint": "Occam's Razor honesty.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"ship_rule_if_tied\""
  },
  {
    "id": 25,
    "question": "Summarize the complete Module 5 Engineering Philosophy:",
    "shortAnswer": "Leak-Free Validation + Controlled Complexity + Principled Selection + Ethical Cost-Aligned Deployment.",
    "explanation": "Leak-Free Validation + Controlled Complexity + Principled Selection + Ethical Cost-Aligned Deployment.",
    "hint": "End-to-end production mastery.",
    "level": "Advanced",
    "codeExample": "# Topic 20: Mini Project\n# Key Takeaway Check\nrule_check = \"segment5_complete\""
  }
];

export default questions;
