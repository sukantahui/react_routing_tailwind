/**
 * Topic 11: Loan approval prediction
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is a 0.50 default probability threshold fatal in bank lending?",
    "shortAnswer": "One unpaid principal loss wipes out interest earned from ~8–10 repaid loans; break-even PD* is ~10–18%.",
    "explanation": "One unpaid principal loss wipes out interest earned from ~8–10 repaid loans; break-even PD* is ~10–18%.",
    "hint": "Use Margin/(Margin+LGD).",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"PD* = Margin/(Margin+LGD)\""
  },
  {
    "id": 2,
    "question": "What are Adverse-Action Reason Codes?",
    "shortAnswer": "Mandatory legal notice listing specific negative applicant factors driving credit decline.",
    "explanation": "Mandatory legal notice listing specific negative applicant factors driving credit decline.",
    "hint": "Top negative SHAP/linear log-odds terms.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"top_k_contributors\""
  },
  {
    "id": 3,
    "question": "Why must origination credit models enforce Monotonicity?",
    "shortAnswer": "Borrowers & regulators expect higher DTI or late payments never to improve approval odds due to noisy overfitting.",
    "explanation": "Borrowers & regulators expect higher DTI or late payments never to improve approval odds due to noisy overfitting.",
    "hint": "Linear weights > 0 or monotonic GBDT.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"monotone_constraints\""
  },
  {
    "id": 4,
    "question": "What is Reject Inference in loan modeling?",
    "shortAnswer": "Banks never observe repayment outcomes for past declined borrowers, skewing naive retraining toward previously approved tiers.",
    "explanation": "Banks never observe repayment outcomes for past declined borrowers, skewing naive retraining toward previously approved tiers.",
    "hint": "Audit selection shift / use bureau proxies.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"selection_bias_approved\""
  },
  {
    "id": 5,
    "question": "Why check `is_thin_file` explicitly instead of global mean bureau score imputation?",
    "shortAnswer": "Zero bureau score (`no credit card yet`) differs fundamentally from bad late-payment `450` scores!",
    "explanation": "Zero bureau score (`no credit card yet`) differs fundamentally from bad late-payment `450` scores!",
    "hint": "Isolate thin-files for payroll/docs review.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"thin_file_route\""
  },
  {
    "id": 6,
    "question": "What does the KS (`Kolmogorov-Smirnov`) statistic measure in banking?",
    "shortAnswer": "Maximum cumulative separation between Good vs Bad score distributions (`>0.35` healthy discrimination).",
    "explanation": "Maximum cumulative separation between Good vs Bad score distributions (`>0.35` healthy discrimination).",
    "hint": "Industry standard credit validation KPI.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"max|CDF_bad - CDF_good|\""
  },
  {
    "id": 7,
    "question": "Why calibrate credit scores (`Brier / Reliability Curve`) before deployment?",
    "shortAnswer": "Mis-calibrated probabilities underprice risk premiums and misplace PD* loan pricing.",
    "explanation": "Mis-calibrated probabilities underprice risk premiums and misplace PD* loan pricing.",
    "hint": "Check calibration slope ≈ 1.0.",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"brier_score\""
  },
  {
    "id": 8,
    "question": "What triggers PSI drift warnings in monthly consumer credit?",
    "shortAnswer": "Macro inflation, sudden salaried vs gig-economy shifts, or loosening marketing acquisition funnels.",
    "explanation": "Macro inflation, sudden salaried vs gig-economy shifts, or loosening marketing acquisition funnels.",
    "hint": "Audit monthly PSI (<0.10 safe).",
    "level": "Basic",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"monthly_psi_monitor\""
  },
  {
    "id": 9,
    "question": "Why implement 3 decision tiers (`Approve / Manual Docs / Decline`)?",
    "shortAnswer": "Borderline cases near `PD*` benefit cheaply from bank statement verification rather than binary guessing.",
    "explanation": "Borderline cases near `PD*` benefit cheaply from bank statement verification rather than binary guessing.",
    "hint": "Optimizes profit + safety.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"tier_bands\""
  },
  {
    "id": 10,
    "question": "What is Four-Fifths (`80%`) Disparate Impact compliance?",
    "shortAnswer": "Approval rate of protected/minority cohort should remain >= 80% of privileged cohort approval rate.",
    "explanation": "Approval rate of protected/minority cohort should remain >= 80% of privileged cohort approval rate.",
    "hint": "Checks adverse structural exclusion.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"P_B / P_A >= 0.80\""
  },
  {
    "id": 11,
    "question": "How can residential PIN/ZIP encode illegal lending discrimination (`Redlining`)?",
    "shortAnswer": "Geographic segregation makes PIN a strong proxy for ethnicity/caste/income history.",
    "explanation": "Geographic segregation makes PIN a strong proxy for ethnicity/caste/income history.",
    "hint": "Drop segregated geo proxies & audit.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"audit_geo_proxies\""
  },
  {
    "id": 12,
    "question": "Why exclude `approved_loan_interest_rate` from origination default modeling if used as score input?",
    "shortAnswer": "Risky borrowers were ALREADY charged higher APR (`circular feedback`), confusing model causality!",
    "explanation": "Risky borrowers were ALREADY charged higher APR (`circular feedback`), confusing model causality!",
    "hint": "Model base risk net of pricing feedback.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"avoid_policy_feedback\""
  },
  {
    "id": 13,
    "question": "Why allow 90+ days post-origination before scoring fresh default labels?",
    "shortAnswer": "Early 1-week accounts haven't even reached their first EMI bill date (`Immature Vintage`).",
    "explanation": "Early 1-week accounts haven't even reached their first EMI bill date (`Immature Vintage`).",
    "hint": "Wait full performance observation window.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"mature_vintages_only\""
  },
  {
    "id": 14,
    "question": "Why prefer Logistic Regression / WoE Scorecards vs opaque Deep Nets in regulated banks?",
    "shortAnswer": "Transparent additive log-odds points pass regulatory validation committees 10x faster.",
    "explanation": "Transparent additive log-odds points pass regulatory validation committees 10x faster.",
    "hint": "Complexity must earn huge OOT gain.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"woe_scorecard\""
  },
  {
    "id": 15,
    "question": "What is `Weight of Evidence (WoE)` binning?",
    "shortAnswer": "Monotonic binning converting numeric/categorical attributes into clean log-odds tables.",
    "explanation": "Monotonic binning converting numeric/categorical attributes into clean log-odds tables.",
    "hint": "Stabilizes outliers & handles nulls explicitly.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"ln(%Good / %Bad)\""
  },
  {
    "id": 16,
    "question": "How does `Information Value (IV)` rank credit variables?",
    "shortAnswer": "Summarizes single-variable separation (`IV 0.1–0.3` medium, `>0.5` suspicious—check for leakage!).",
    "explanation": "Summarizes single-variable separation (`IV 0.1–0.3` medium, `>0.5` suspicious—check for leakage!).",
    "hint": "Quick leak/signal triage.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"sum((%G-%B)*WoE)\""
  },
  {
    "id": 17,
    "question": "Why verify portfolio profit across stressed recession years if available?",
    "shortAnswer": "Models fitted solely on low-interest boom years collapse during macro downturns.",
    "explanation": "Models fitted solely on low-interest boom years collapse during macro downturns.",
    "hint": "Test across cycle downturn slices.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"through_the_cycle_val\""
  },
  {
    "id": 18,
    "question": "What post-origination features represent zero-tolerance data leakage?",
    "shortAnswer": "Any collection activity, EMI bounce count, restructuring flag, or post-grant credit score change.",
    "explanation": "Any collection activity, EMI bounce count, restructuring flag, or post-grant credit score change.",
    "hint": "Snap strictly at Apply timestamp.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"snapshot_before_grant\""
  },
  {
    "id": 19,
    "question": "Why scale DTI & Income properly in Ridge/Logistic while guarding extreme income outliers?",
    "shortAnswer": "One ultra-wealthy outlier with ₹10Cr income distorts linear slopes without log1p / winsorization.",
    "explanation": "One ultra-wealthy outlier with ₹10Cr income distorts linear slopes without log1p / winsorization.",
    "hint": "Use `log1p(income)` or cap percentiles.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"clip_and_log1p\""
  },
  {
    "id": 20,
    "question": "How do NBFCs safely expand credit to 'New-to-Credit' segments?",
    "shortAnswer": "Graduated starter credit limits + verified utility/UPI cash-flow behavior + A/B controlled tracking.",
    "explanation": "Graduated starter credit limits + verified utility/UPI cash-flow behavior + A/B controlled tracking.",
    "hint": "Gather unbiased ground-truth labels safely.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"starter_limits\""
  },
  {
    "id": 21,
    "question": "Why monitor Subgroup False Positive Rates (`Good borrowers denied`)?",
    "shortAnswer": "Ensures credit access errors don't systematically lock qualified minority applicants out.",
    "explanation": "Ensures credit access errors don't systematically lock qualified minority applicants out.",
    "hint": "Audit Equal Opportunity parity.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"subgroup_fpr_tpr\""
  },
  {
    "id": 22,
    "question": "What SLA governs digital instant-loan checkout widgets?",
    "shortAnswer": "Sub-second API decision (`< 200ms` total including bureau lookup & Pipeline scoring).",
    "explanation": "Sub-second API decision (`< 200ms` total including bureau lookup & Pipeline scoring).",
    "hint": "Fast compact Pipeline.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"api_p99 < 200ms\""
  },
  {
    "id": 23,
    "question": "Why separate Fraud scoring from Credit Default scoring?",
    "shortAnswer": "Identity-theft fraud defaults on Month 1 deliberately (`zero intent to pay`); credit PD models genuine cash-flow strain.",
    "explanation": "Identity-theft fraud defaults on Month 1 deliberately (`zero intent to pay`); credit PD models genuine cash-flow strain.",
    "hint": "Two specialized defense layers.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"fraud_gate -> pd_score\""
  },
  {
    "id": 24,
    "question": "What happens if human overrides frequently overrule model declines safely?",
    "shortAnswer": "Log human override codes and audit post-12-month repayment to improve missing signals.",
    "explanation": "Log human override codes and audit post-12-month repayment to improve missing signals.",
    "hint": "Closes institutional feedback loop.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"audit_human_overrides\""
  },
  {
    "id": 25,
    "question": "Summarize Credit Underwriting discipline:",
    "shortAnswer": "Calibrated PD* = Margin/(Margin+LGD) + Monotonic Transparency + Zero Post-Grant Leak + DI >= 0.80 Fairness.",
    "explanation": "Calibrated PD* = Margin/(Margin+LGD) + Monotonic Transparency + Zero Post-Grant Leak + DI >= 0.80 Fairness.",
    "hint": "Profitable and lawful.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Loan approval prediction\n# Key Takeaway Check\nrule_check = \"PD* + ReasonCodes + DI\""
  }
];

export default questions;
