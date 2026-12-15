/**
 * Topic 0: Problem definition
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What 4 ingredients define a complete ML Problem Definition?",
    "shortAnswer": "Target/Entity grain, Observation Point Cutoff timestamp, Cost-aligned Evaluation Metric, and Simple Heuristic Baseline.",
    "explanation": "Target/Entity grain, Observation Point Cutoff timestamp, Cost-aligned Evaluation Metric, and Simple Heuristic Baseline.",
    "hint": "Scope contract before coding.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"grain_cutoff_metric_base\""
  },
  {
    "id": 2,
    "question": "Why is freezing the Observation Point Cutoff Stage 1's biggest anti-leak shield?",
    "shortAnswer": "Clarifies unambiguously which database columns exist legally prior to prediction time vs future outcome attributes.",
    "explanation": "Clarifies unambiguously which database columns exist legally prior to prediction time vs future outcome attributes.",
    "hint": "Blocks accidental leakage upfront.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"t_feature <= t_obs\""
  },
  {
    "id": 3,
    "question": "What does Prediction Grain mean?",
    "shortAnswer": "Exact real-world unit represented by one training row (`1 Loan Application`, `1 House Sale`, `1 Student`).",
    "explanation": "Exact real-world unit represented by one training row (`1 Loan Application`, `1 House Sale`, `1 Student`).",
    "hint": "Must match inference API payload.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"entity_grain\""
  },
  {
    "id": 4,
    "question": "Why separate Goal Metrics (`Profit / F2`) from Guardrail Metrics (`Latency / Fairness`)?",
    "shortAnswer": "Chasing one scalar blindly destroys operational constraints (`e.g. heavy slow KNN` or `DI = 0.62`).",
    "explanation": "Chasing one scalar blindly destroys operational constraints (`e.g. heavy slow KNN` or `DI = 0.62`).",
    "hint": "Balanced multi-gate framing.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"goal + guardrails\""
  },
  {
    "id": 5,
    "question": "Why define a Naive Baseline Heuristic during Problem Definition?",
    "shortAnswer": "Quantifies trivial performance (`Majority Dummy` or `Att < 75%`) so ML must clearly earn engineering effort.",
    "explanation": "Quantifies trivial performance (`Majority Dummy` or `Att < 75%`) so ML must clearly earn engineering effort.",
    "hint": "Prevents useless over-engineering.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"heuristic_floor\""
  },
  {
    "id": 6,
    "question": "How do Regression vs Classification choices depend on downstream action?",
    "shortAnswer": "Ranking top-K risks cleanly suits Classification (`Recall@K`); pricing monetary buffers (`rupee exposure`) fits Regression MAE/RMSE.",
    "explanation": "Ranking top-K risks cleanly suits Classification (`Recall@K`); pricing monetary buffers (`rupee exposure`) fits Regression MAE/RMSE.",
    "hint": "Work backward from action.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"action -> framing\""
  },
  {
    "id": 7,
    "question": "Why write explicit Non-Goals into a Mini Project Charter?",
    "shortAnswer": "Stops scope creep (`e.g. 'Forecast 12-month macro stocks'` vs `'Score 30-day churn'`) and prevents unethical off-label promises.",
    "explanation": "Stops scope creep (`e.g. 'Forecast 12-month macro stocks'` vs `'Score 30-day churn'`) and prevents unethical off-label promises.",
    "hint": "Protects clarity and safety.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"explicit_non_goals\""
  },
  {
    "id": 8,
    "question": "What converts a vague `'Analyze Sales'` idea into an actionable target?",
    "shortAnswer": "Predicting exact Day+7 SKU demand quantile `q*` feeding warehouse reorder alerts (`with TimeSeriesSplit`).",
    "explanation": "Predicting exact Day+7 SKU demand quantile `q*` feeding warehouse reorder alerts (`with TimeSeriesSplit`).",
    "hint": "Specific action + horizon + unit.",
    "level": "Basic",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"horizon_target\""
  },
  {
    "id": 9,
    "question": "Why check ground-truth label delay (`90+ days for defaults`) during Stage 1?",
    "shortAnswer": "Determines how much recent history sits too fresh (`unmatured outcomes`) to include in Training cleanly.",
    "explanation": "Determines how much recent history sits too fresh (`unmatured outcomes`) to include in Training cleanly.",
    "hint": "Exclude immature cohort tail.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"label_maturity_lag\""
  },
  {
    "id": 10,
    "question": "What happens if multi-line order items aren't rolled up to Customer/Invoice grain prior to splitting?",
    "shortAnswer": "Random splits leak parts of the same order across Train & Test identically (`pseudo-replication leak`).",
    "explanation": "Random splits leak parts of the same order across Train & Test identically (`pseudo-replication leak`).",
    "hint": "Aggregate or GroupKFold strictly.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"rollup_to_grain\""
  },
  {
    "id": 11,
    "question": "How does Error Cost Ratio dictate initial threshold policy?",
    "shortAnswer": "Bayes optimal `tau* = C_FP / (C_FP + C_FN)` replaces arbitrary `0.50` guesses upfront.",
    "explanation": "Bayes optimal `tau* = C_FP / (C_FP + C_FN)` replaces arbitrary `0.50` guesses upfront.",
    "hint": "Align threshold with business loss.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"C_FP/(C_FP+C_FN)\""
  },
  {
    "id": 12,
    "question": "When should an Unsupervised project switch cleanly to Supervised?",
    "shortAnswer": "Whenever reliable historical labels (`churned=1, approved=1`) genuinely exist and an explicit KPI target matters.",
    "explanation": "Whenever reliable historical labels (`churned=1, approved=1`) genuinely exist and an explicit KPI target matters.",
    "hint": "Prefer supervised when clean y exists.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"supervised_if_y\""
  },
  {
    "id": 13,
    "question": "Why ask who the human end-user of the output is (`doctor, advisor, fraud analyst`)?",
    "shortAnswer": "Determines mandatory explanation granularity (`SHAP/Reason Codes vs batch CSV score`) and latency budget.",
    "explanation": "Determines mandatory explanation granularity (`SHAP/Reason Codes vs batch CSV score`) and latency budget.",
    "hint": "User persona shapes architecture.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"user_persona\""
  },
  {
    "id": 14,
    "question": "Why verify label provenance (`objective physical pay vs subjective manager grade`) at Stage 1?",
    "shortAnswer": "Avoids locking biased historical human judgments cleanly inside project goals.",
    "explanation": "Avoids locking biased historical human judgments cleanly inside project goals.",
    "hint": "Audit target validity upfront.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"label_objectivity\""
  },
  {
    "id": 15,
    "question": "What is the danger of evaluating purely by R-squared on housing/financial targets?",
    "shortAnswer": "One outlier scales variance denominator hugely, masking big typical rupee errors (`report MAE & MdAPE too`).",
    "explanation": "One outlier scales variance denominator hugely, masking big typical rupee errors (`report MAE & MdAPE too`).",
    "hint": "Multi-metric regression charter.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"mae + rmse + mdape\""
  },
  {
    "id": 16,
    "question": "How should Multi-Class vs Binary framing choose?",
    "shortAnswer": "Only split into K fine classes (`Low/Med/High/Crit`) if distinct downstream workflows exist per tier (`otherwise score calibrated Risk P`).",
    "explanation": "Only split into K fine classes (`Low/Med/High/Crit`) if distinct downstream workflows exist per tier (`otherwise score calibrated Risk P`).",
    "hint": "Keep classes action-aligned.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"distinct_actions\""
  },
  {
    "id": 17,
    "question": "Why document assumed Latency & Hardware RAM caps upfront?",
    "shortAnswer": "Stops picking 2GB unindexed KNN or slow nested transformer stacks for a 20ms REST microservice.",
    "explanation": "Stops picking 2GB unindexed KNN or slow nested transformer stacks for a 20ms REST microservice.",
    "hint": "Architectural fit upfront.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"latency_ram_sla\""
  },
  {
    "id": 18,
    "question": "What makes `'Cold-Start Day 1'` behavior crucial in scoping?",
    "shortAnswer": "Must define fallback rules cleanly for brand-new users/products lacking past 60-day telemetry.",
    "explanation": "Must define fallback rules cleanly for brand-new users/products lacking past 60-day telemetry.",
    "hint": "Plan Day-0 behavior explicitly.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"cold_start_policy\""
  },
  {
    "id": 19,
    "question": "Why check Legal / Privacy permission (`DPDP / consent`) at Stage 1?",
    "shortAnswer": "Discovering illegal/unconsented PII usage in Week 4 invalidates weeks of pipeline work!",
    "explanation": "Discovering illegal/unconsented PII usage in Week 4 invalidates weeks of pipeline work!",
    "hint": "Approve legal inputs early.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"privacy_clearance\""
  },
  {
    "id": 20,
    "question": "How do Counterfactual Cost Estimates validate ML feasibility early?",
    "shortAnswer": "Compute `Upper-Bound Perfect Oracle Savings` before writing code—if 100% accuracy saves ₹500/mo, skip ML!",
    "explanation": "Compute `Upper-Bound Perfect Oracle Savings` before writing code—if 100% accuracy saves ₹500/mo, skip ML!",
    "hint": "ROI upper-bound sanity test.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"oracle_value_check\""
  },
  {
    "id": 21,
    "question": "Why distinguish Predictive Tasks from Causal/Uplift Tasks early?",
    "shortAnswer": "`Predicting churn` != `knowing who discounts persuade` (`Sure Things` waste offers without A/B uplift framing).",
    "explanation": "`Predicting churn` != `knowing who discounts persuade` (`Sure Things` waste offers without A/B uplift framing).",
    "hint": "Clarify causal vs correlational need.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"predict_vs_uplift\""
  },
  {
    "id": 22,
    "question": "What happens when target labels come strictly from one past bias policy (`only previously approved loans`)?",
    "shortAnswer": "Recognize `Selection Bias / Reject Inference` limitation upfront in your charter.",
    "explanation": "Recognize `Selection Bias / Reject Inference` limitation upfront in your charter.",
    "hint": "Note cohort boundaries explicitly.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"scope_boundary\""
  },
  {
    "id": 23,
    "question": "Why confirm target class prevalence before finalizing metrics?",
    "shortAnswer": "Prevalence < 5% automatically disqualifies plain Accuracy in favor of PR-AUC / F_beta.",
    "explanation": "Prevalence < 5% automatically disqualifies plain Accuracy in favor of PR-AUC / F_beta.",
    "hint": "Adjust metric for imbalance.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"check_base_rate\""
  },
  {
    "id": 24,
    "question": "Why keep project scope tight for a Mini Project?",
    "shortAnswer": "One leak-free, tested, honest pipeline across 2,000 rows beats 5 half-baked unverified models!",
    "explanation": "One leak-free, tested, honest pipeline across 2,000 rows beats 5 half-baked unverified models!",
    "hint": "Depth over fragile breadth.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"clean_end_to_end\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 1 Problem Definition cleanly:",
    "shortAnswer": "Entity Grain + Observation Cutoff + Cost-Aligned Metric + Baseline Floor + Guardrails.",
    "explanation": "Entity Grain + Observation Cutoff + Cost-Aligned Metric + Baseline Floor + Guardrails.",
    "hint": "Measured clarity before code.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Problem definition\n# Key Takeaway Check\nrule_check = \"stage1_charter\""
  }
];

export default questions;
