/**
 * Topic 6: Customer churn prediction
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What is an Observation vs Prediction Window in churn?",
    "shortAnswer": "Observation collects past activity (`t-90..t`); Prediction checks cancellation in `t+7..t+37`.",
    "explanation": "Observation collects past activity (`t-90..t`); Prediction checks cancellation in `t+7..t+37`.",
    "hint": "Strict temporal boundary prevents leakage.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"obs <= t < label\""
  },
  {
    "id": 2,
    "question": "Why is usage drop slope stronger than raw cumulative usage?",
    "shortAnswer": "Long-time loyal customers still hold high lifetime totals even after vanishing over the last 2 weeks.",
    "explanation": "Long-time loyal customers still hold high lifetime totals even after vanishing over the last 2 weeks.",
    "hint": "Use ratio recent / prior baseline.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"use_14d / use_60d\""
  },
  {
    "id": 3,
    "question": "What defines Involuntary Churn?",
    "shortAnswer": "Account termination caused by expired cards or failed UPI mandates rather than unhappiness.",
    "explanation": "Account termination caused by expired cards or failed UPI mandates rather than unhappiness.",
    "hint": "Fix via billing retries, not discounts.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"payment_fail_churn\""
  },
  {
    "id": 4,
    "question": "Why must multi-month customer snapshots split via GroupKFold or Cutoff Time?",
    "shortAnswer": "Same subscriber appearing in Jan Train and Feb Validation leaks static contract metadata.",
    "explanation": "Same subscriber appearing in Jan Train and Feb Validation leaks static contract metadata.",
    "hint": "Group by Customer_ID + Future Test.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"GroupKFold\""
  },
  {
    "id": 5,
    "question": "What does Top-Decile Lift@10% tell CRM leads?",
    "shortAnswer": "Ratio of churn prevalence in highest-risk 10% vs global churn base rate.",
    "explanation": "Ratio of churn prevalence in highest-risk 10% vs global churn base rate.",
    "hint": "Measures triage ranking concentration.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"rate_top10 / base_rate\""
  },
  {
    "id": 6,
    "question": "Why multiply P(Churn) by Customer LTV before offering discounts?",
    "shortAnswer": "Paying ₹500 to retain a ₹300 LTV bargain-hunter loses net money.",
    "explanation": "Paying ₹500 to retain a ₹300 LTV bargain-hunter loses net money.",
    "hint": "Rank calls by expected net value.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"P*Uplift*LTV - Cost\""
  },
  {
    "id": 7,
    "question": "Why include an Action Buffer Gap (e.g., 7 days)?",
    "shortAnswer": "Alerts must fire before user already clicked Cancel so agents can call proactively.",
    "explanation": "Alerts must fire before user already clicked Cancel so agents can call proactively.",
    "hint": "Verify operational lead time.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"t_buffer = 7d\""
  },
  {
    "id": 8,
    "question": "What happens if `account_closed_reason` enters features?",
    "shortAnswer": "100% target leakage: reason strings populate strictly at/after cancel.",
    "explanation": "100% target leakage: reason strings populate strictly at/after cancel.",
    "hint": "Audit snapshot column timestamps.",
    "level": "Basic",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"no_post_cancel_cols\""
  },
  {
    "id": 9,
    "question": "Why avoid sending discounts automatically to borderline repeat threateners?",
    "shortAnswer": "Moral hazard trains savvy users to simulate cancel behavior for recurring promos.",
    "explanation": "Moral hazard trains savvy users to simulate cancel behavior for recurring promos.",
    "hint": "Rotate non-price value perks.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"feature_support\""
  },
  {
    "id": 10,
    "question": "How is Non-Contractual (`e-commerce/retail`) churn framed differently?",
    "shortAnswer": "Buyers never formally 'cancel'; frame risk via hazard/probability of zero repeat purchase within 90 days.",
    "explanation": "Buyers never formally 'cancel'; frame risk via hazard/probability of zero repeat purchase within 90 days.",
    "hint": "Define explicit inactivity threshold.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"no_order_90d\""
  },
  {
    "id": 11,
    "question": "Why log both voluntary churn F1 and probability calibration?",
    "shortAnswer": "Decision cutoffs shift dynamically with promo budgets, requiring honest probabilities.",
    "explanation": "Decision cutoffs shift dynamically with promo budgets, requiring honest probabilities.",
    "hint": "Audit Brier Score alongside PR-AUC.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"brier + pr_auc\""
  },
  {
    "id": 12,
    "question": "What causes Seasonal Churn spikes in education/fitness apps?",
    "shortAnswer": "New-Year resolution signups drop together each February regardless of app changes.",
    "explanation": "New-Year resolution signups drop together each February regardless of app changes.",
    "hint": "Include tenure & calendar month features.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"calendar_month\""
  },
  {
    "id": 13,
    "question": "Why inspect top churn drivers (`contract, support lag`) for product fixes?",
    "shortAnswer": "Churn ML isn't solely triage—fixing top friction features (`billing UX`) cures root causes!",
    "explanation": "Churn ML isn't solely triage—fixing top friction features (`billing UX`) cures root causes!",
    "hint": "Share feature attribution with Product.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"shap_product_review\""
  },
  {
    "id": 14,
    "question": "Why should Dummy Majority (`92% stay`) never fool teams?",
    "shortAnswer": "8% minority churn requires PR-AUC, F2/F1, or Decile Lift rather than overall accuracy.",
    "explanation": "8% minority churn requires PR-AUC, F2/F1, or Decile Lift rather than overall accuracy.",
    "hint": "Check PR-AUC & Lift cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"pr_auc + lift\""
  },
  {
    "id": 15,
    "question": "How should churn pipelines treat Missing Tenure on brand-new day-1 users?",
    "shortAnswer": "New users carry different early-onboarding failure risks (`Day-7 activation`).",
    "explanation": "New users carry different early-onboarding failure risks (`Day-7 activation`).",
    "hint": "Include tenure buckets or onboarding flags.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"is_new_30d\""
  },
  {
    "id": 16,
    "question": "Why avoid global Mean Imputation on `days_since_last_login` if `NaN = never logged in`?",
    "shortAnswer": "Never-logged-in users are HIGHEST risk (`set large sentinel + missing indicator`).",
    "explanation": "Never-logged-in users are HIGHEST risk (`set large sentinel + missing indicator`).",
    "hint": "Domain-aware sentinel + MissingIndicator.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"missing_login_flag\""
  },
  {
    "id": 17,
    "question": "How do Random Forests / GBDT capture churn interactions better than basic Logistic?",
    "shortAnswer": "E.g., `Price Hike` hurts specifically `Month-to-Month` users, not locked annual tiers.",
    "explanation": "E.g., `Price Hike` hurts specifically `Month-to-Month` users, not locked annual tiers.",
    "hint": "Test Logistic vs Pipeline GBDT cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"interaction_capture\""
  },
  {
    "id": 18,
    "question": "Why keep a randomized Holdout Control on retention campaigns?",
    "shortAnswer": "Verifies callers actually prevent cancels rather than contacting users who planned to stay anyway.",
    "explanation": "Verifies callers actually prevent cancels rather than contacting users who planned to stay anyway.",
    "hint": "Measure saved vs uncontacted cohorts.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"net_save_lift\""
  },
  {
    "id": 19,
    "question": "What causes Churn Model Concept Drift?",
    "shortAnswer": "Competitor launches half-price unlimited plans overnight, invalidating last year's thresholds.",
    "explanation": "Competitor launches half-price unlimited plans overnight, invalidating last year's thresholds.",
    "hint": "Track PSI & monthly churn residual shift.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"psi + rolling_auc\""
  },
  {
    "id": 20,
    "question": "Why encode `Contract Type` carefully with `handle_unknown='ignore'`?",
    "shortAnswer": "Marketing launches new tier bundles (`Student Quarterly`) after model training.",
    "explanation": "Marketing launches new tier bundles (`Student Quarterly`) after model training.",
    "hint": "Protects production API stability.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"OHE_handle_unknown\""
  },
  {
    "id": 21,
    "question": "How do Survival / Cox models extend binary churn classification?",
    "shortAnswer": "Predict time-until-churn curves smoothly handling active subscribers whose future quit date hasn't arrived (`right-censoring`).",
    "explanation": "Predict time-until-churn curves smoothly handling active subscribers whose future quit date hasn't arrived (`right-censoring`).",
    "hint": "Handles varying tenures cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"time_to_event\""
  },
  {
    "id": 22,
    "question": "Why benchmark against Simple Heuristic (`zero logins 14d OR 3 open tickets`)?",
    "shortAnswer": "Complex pipelines must clearly surpass easy CRM database triggers to justify maintenance.",
    "explanation": "Complex pipelines must clearly surpass easy CRM database triggers to justify maintenance.",
    "hint": "Report Lift above CRM rule.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"delta_over_rule\""
  },
  {
    "id": 23,
    "question": "What latency does batch daily vs live support-page churn scoring require?",
    "shortAnswer": "Nightly CRM scoring handles 5ms tree ensembles cleanly; live cancel-page intervention wants `<20ms` API.",
    "explanation": "Nightly CRM scoring handles 5ms tree ensembles cleanly; live cancel-page intervention wants `<20ms` API.",
    "hint": "Match candidate speed to route.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"sla_match\""
  },
  {
    "id": 24,
    "question": "Why avoid optimizing AUC alone on imbalanced churn without business cost checks?",
    "shortAnswer": "AUC ignores threshold calibration and unequal customer LTV values completely.",
    "explanation": "AUC ignores threshold calibration and unequal customer LTV values completely.",
    "hint": "Optimize Expected Net Retention Value.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"net_saved_rupees\""
  },
  {
    "id": 25,
    "question": "Summarize Churn ML best practice:",
    "shortAnswer": "Leak-free observation windows + Usage velocity slopes + Decile Lift + LTV-aware Uplift outreach.",
    "explanation": "Leak-free observation windows + Usage velocity slopes + Decile Lift + LTV-aware Uplift outreach.",
    "hint": "Prevent profitable exits early.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Customer churn prediction\n# Key Takeaway Check\nrule_check = \"velocity + LTV + uplift\""
  }
];

export default questions;
