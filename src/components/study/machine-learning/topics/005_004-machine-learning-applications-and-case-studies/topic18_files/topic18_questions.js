/**
 * Topic 18: Worked Example 2: Customer churn case study
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why did Policy 3 (LTV-ROI) beat Flat 0.50 in Worked Example 2?",
    "shortAnswer": "Contacting high-value VIPs at `0.30` risk earns net profit, while contacting low-LTV accounts at `0.60` risk loses offer cost!",
    "explanation": "Contacting high-value VIPs at `0.30` risk earns net profit, while contacting low-LTV accounts at `0.60` risk loses offer cost!",
    "hint": "Weight probability by expected value.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"P*Save*LTV - Cost\""
  },
  {
    "id": 2,
    "question": "Why did Blanket Calling ALL subscribers fare worst?",
    "shortAnswer": "Wastes ₹450 discounts & call time on ~75%+ stable subscribers who weren't leaving!",
    "explanation": "Wastes ₹450 discounts & call time on ~75%+ stable subscribers who weren't leaving!",
    "hint": "Target selectivity saves margin.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"avoid_blanket_offers\""
  },
  {
    "id": 3,
    "question": "Why check `usage_slope < 0` negative correlation weight sanity?",
    "shortAnswer": "Confirms declining recent usage relative to past baseline cleanly pushes churn risk UP (`w_slope < 0`).",
    "explanation": "Confirms declining recent usage relative to past baseline cleanly pushes churn risk UP (`w_slope < 0`).",
    "hint": "Domain polarity audit.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"w_slope < 0\""
  },
  {
    "id": 4,
    "question": "How is Top-20% Decile Lift computed?",
    "shortAnswer": "Fraction of churners inside top-20% highest predicted risks divided by global churn prevalence.",
    "explanation": "Fraction of churners inside top-20% highest predicted risks divided by global churn prevalence.",
    "hint": "Measures concentration efficiency.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"rate_top20 / base_rate\""
  },
  {
    "id": 5,
    "question": "Why reserve a Future Month Holdout instead of random splits across monthly logs?",
    "shortAnswer": "Prevents seasonal macro effects or overlapping customer contracts from bleeding across train/validation.",
    "explanation": "Prevents seasonal macro effects or overlapping customer contracts from bleeding across train/validation.",
    "hint": "Chronological entity isolation.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"month_train < month_test\""
  },
  {
    "id": 6,
    "question": "What breaks `Usage Slope` on brand-new Day-5 users?",
    "shortAnswer": "Zero prior 60-day history creates noisy ratios—add `+1` Laplace smoothing plus an `is_new_user` flag.",
    "explanation": "Zero prior 60-day history creates noisy ratios—add `+1` Laplace smoothing plus an `is_new_user` flag.",
    "hint": "Safe zero handling + onboarding tier.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"smooth_ratio + is_new\""
  },
  {
    "id": 7,
    "question": "Why isolate Involuntary billing failures cleanly BEFORE Worked Example 2?",
    "shortAnswer": "Expired cards require automated UPI/card update SMS (`free`), not costly ₹450 retention coupons!",
    "explanation": "Expired cards require automated UPI/card update SMS (`free`), not costly ₹450 retention coupons!",
    "hint": "Segment cause before intervening.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"split_involuntary\""
  },
  {
    "id": 8,
    "question": "How do Retention Agents use model feature attributions cleanly?",
    "shortAnswer": "Calls open directly with root-cause help (`'Noticed 3 open speed tickets'`) rather than awkward `'Computer says you'll quit'`!",
    "explanation": "Calls open directly with root-cause help (`'Noticed 3 open speed tickets'`) rather than awkward `'Computer says you'll quit'`!",
    "hint": "Guides helpful human script.",
    "level": "Basic",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"top_risk_driver\""
  },
  {
    "id": 9,
    "question": "Why monitor calibrated Brier/Log-Loss on churn scores?",
    "shortAnswer": "Decision `P * Save_Rate * LTV > Cost` fails if probabilities drift overconfident near 0.9/0.1.",
    "explanation": "Decision `P * Save_Rate * LTV > Cost` fails if probabilities drift overconfident near 0.9/0.1.",
    "hint": "Calibrated probabilities govern ROI math.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"brier_score\""
  },
  {
    "id": 10,
    "question": "Why verify whether top risk decile correlates with `Low Tenure`?",
    "shortAnswer": "Early Month-2 cancellations often stem from poor onboarding rather than pricing—pointing Product toward better Day-1 guides.",
    "explanation": "Early Month-2 cancellations often stem from poor onboarding rather than pricing—pointing Product toward better Day-1 guides.",
    "hint": "Diagnostic cohort insights.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"churn_by_tenure\""
  },
  {
    "id": 11,
    "question": "When should Churn scores trigger Product UX changes instead of coupons?",
    "shortAnswer": "When 60% of high-risk drivers trace to `'App Crash Rate'` or `'Confusing Billing UI'`!",
    "explanation": "When 60% of high-risk drivers trace to `'App Crash Rate'` or `'Confusing Billing UI'`!",
    "hint": "Treat cause over symptom.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"fix_root_friction\""
  },
  {
    "id": 12,
    "question": "How do Random Forests / GBDT compare vs Logistic in Churn?",
    "shortAnswer": "GBDT often catches crisp interaction cliffs (`High Tickets * Monthly Plan`); keep Logistic if CV ties within 1 SE.",
    "explanation": "GBDT often catches crisp interaction cliffs (`High Tickets * Monthly Plan`); keep Logistic if CV ties within 1 SE.",
    "hint": "Compare apples-to-apples CV PR-AUC.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"1_se_compare\""
  },
  {
    "id": 13,
    "question": "What prevents a user from exploiting retention discounts repeatedly?",
    "shortAnswer": "Enforce cooldown rules (`max 1 discount / 12 months`) inside CRM campaign logic.",
    "explanation": "Enforce cooldown rules (`max 1 discount / 12 months`) inside CRM campaign logic.",
    "hint": "Prevents moral-hazard gaming.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"discount_cooldown\""
  },
  {
    "id": 14,
    "question": "Why test campaign Uplift with an A/B uncontacted control even on top-scoring VIPs?",
    "shortAnswer": "Confirms calls genuinely increase retention (`Save_Rate = 0.40`) rather than purely paying Sure-Stay users.",
    "explanation": "Confirms calls genuinely increase retention (`Save_Rate = 0.40`) rather than purely paying Sure-Stay users.",
    "hint": "Closes causal feedback loop.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"ab_retention_control\""
  },
  {
    "id": 15,
    "question": "How should missing `last_support_csat` scores be handled cleanly?",
    "shortAnswer": "Customers who NEVER contacted support have `NaN CSAT` (`no complaint!` != dissatisfied `1.0`). Create `contacted_support` flag!",
    "explanation": "Customers who NEVER contacted support have `NaN CSAT` (`no complaint!` != dissatisfied `1.0`). Create `contacted_support` flag!",
    "hint": "Domain-aware null encoding.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"had_support_flag\""
  },
  {
    "id": 16,
    "question": "Why store `LTV` net of historical refunds/chargebacks?",
    "shortAnswer": "Inflated gross billing makes habitual returners appear falsely worth pricey winback vouchers.",
    "explanation": "Inflated gross billing makes habitual returners appear falsely worth pricey winback vouchers.",
    "hint": "Compute net margin LTV.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"net_margin_ltv\""
  },
  {
    "id": 17,
    "question": "How does `Cost_FN` vs `Cost_FP` map back to `tau*` for uniform LTV?",
    "shortAnswer": "Set `tau* = Offer_Cost / (Offer_Cost + (Save_Rate*LTV - Offer_Cost))` -> directly recovers profit cutoff!",
    "explanation": "Set `tau* = Offer_Cost / (Offer_Cost + (Save_Rate*LTV - Offer_Cost))` -> directly recovers profit cutoff!",
    "hint": "Exact decision-theoretic threshold.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"bayes_ltv_cutoff\""
  },
  {
    "id": 18,
    "question": "Why monitor weekly Score PSI on active subscribers?",
    "shortAnswer": "New viral promo signups or competitor price cuts shift score histograms abruptly before 30-day cancel labels finalize.",
    "explanation": "New viral promo signups or competitor price cuts shift score histograms abruptly before 30-day cancel labels finalize.",
    "hint": "Early warning monitoring.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"weekly_score_psi\""
  },
  {
    "id": 19,
    "question": "How do multi-month recurrent features avoid label lookahead?",
    "shortAnswer": "Strictly compute windows `[t - 60d, t]` with `7-day action buffer` prior to churn label `[t+7d, t+37d]`.",
    "explanation": "Strictly compute windows `[t - 60d, t]` with `7-day action buffer` prior to churn label `[t+7d, t+37d]`.",
    "hint": "Zero cutoff overlap.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"t_feat <= t < t_label\""
  },
  {
    "id": 20,
    "question": "Why compare ML lift against a simple CRM trigger (`>= 2 tickets OR zero logins 14d`)?",
    "shortAnswer": "Validates incremental rupee gain beyond free database alerts.",
    "explanation": "Validates incremental rupee gain beyond free database alerts.",
    "hint": "Rule baseline comparison.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"delta_over_crm_rule\""
  },
  {
    "id": 21,
    "question": "What API/batch cadence suits Worked Example 2?",
    "shortAnswer": "Nightly batch scoring (`50k accounts in <1s`) feeding morning CRM agent queues cleanly.",
    "explanation": "Nightly batch scoring (`50k accounts in <1s`) feeding morning CRM agent queues cleanly.",
    "hint": "Batch efficiency + reliability.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"nightly_crm_batch\""
  },
  {
    "id": 22,
    "question": "Why log both Model Score and Agent Call Outcome (`Saved / Refused / No Answer`)?",
    "shortAnswer": "Feeds ground-truth Save_Rate calibration (`0.40 -> empirical segment rate`) for v2 uplift tuning.",
    "explanation": "Feeds ground-truth Save_Rate calibration (`0.40 -> empirical segment rate`) for v2 uplift tuning.",
    "hint": "Enables v2 Uplift learning.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"log_call_outcome\""
  },
  {
    "id": 23,
    "question": "Why avoid hard-coding `LTV` inside predictive risk features?",
    "shortAnswer": "Occasionally high-LTV accounts receive white-glove VIP support lowering churn artificially—audit correlation carefully.",
    "explanation": "Occasionally high-LTV accounts receive white-glove VIP support lowering churn artificially—audit correlation carefully.",
    "hint": "Audit policy feedback leaks.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"audit_vip_treatment\""
  },
  {
    "id": 24,
    "question": "What fairness check ensures retention offers don't discriminate?",
    "shortAnswer": "Check Disparate Impact across regions/tiers so high-risk loyal regional cohorts aren't ignored cleanly.",
    "explanation": "Check Disparate Impact across regions/tiers so high-risk loyal regional cohorts aren't ignored cleanly.",
    "hint": "Subgroup recall + contact parity.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"slice_audit\""
  },
  {
    "id": 25,
    "question": "Summarize Worked Example 2 cleanly:",
    "shortAnswer": "Velocity Slope + Leakage-Proof Holdout -> Compare Baseline vs Scaled LogReg -> Optimize LTV-ROI Cutoff + Lift@20%.",
    "explanation": "Velocity Slope + Leakage-Proof Holdout -> Compare Baseline vs Scaled LogReg -> Optimize LTV-ROI Cutoff + Lift@20%.",
    "hint": "Profitable proactive retention.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Worked Example 2: Customer churn case study\n# Key Takeaway Check\nrule_check = \"velocity + ltv_roi\""
  }
];

export default questions;
