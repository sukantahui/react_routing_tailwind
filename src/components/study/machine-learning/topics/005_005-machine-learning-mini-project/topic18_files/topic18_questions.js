/**
 * Topic 18: Example Project 4: Loan Approval Prediction
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why did flat `0.50` produce negative profit in Project 4 while `PD* = 0.12` turned sharply positive?",
    "shortAnswer": "Default loss ₹88k vs ₹12k interest makes approving `0.12..0.49` expected-negative (`Bayes PD* blocks bad write-offs`).",
    "explanation": "Default loss ₹88k vs ₹12k interest makes approving `0.12..0.49` expected-negative (`Bayes PD* blocks bad write-offs`).",
    "hint": "Unit economics governs credit cutoffs.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"Margin/(Margin+LGD)\""
  },
  {
    "id": 2,
    "question": "Why verify `assert np.all(w > 0)` after fitting Logistic Regression in Project 4?",
    "shortAnswer": "Guarantees higher Debt-to-Income, late history, & card utilization monotonically push risk probability UP.",
    "explanation": "Guarantees higher Debt-to-Income, late history, & card utilization monotonically push risk probability UP.",
    "hint": "Monotonic compliance check.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"all(w > 0)\""
  },
  {
    "id": 3,
    "question": "How are Adverse-Action Reason Codes generated cleanly for denied applicant #i?",
    "shortAnswer": "Sort positive standardized driver terms `(Z[i] * w)` descending and map top 2–3 human labels.",
    "explanation": "Sort positive standardized driver terms `(Z[i] * w)` descending and map top 2–3 human labels.",
    "hint": "Exact additive explanation.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"top_k(Z_i * w)\""
  },
  {
    "id": 4,
    "question": "Why audit Disparate Impact (`DI >= 0.80`) explicitly AT `PD* = 0.12` (`not 0.50`)?",
    "shortAnswer": "Fairness proportions shift along probability thresholds—compliance must certify AT real live cutoff.",
    "explanation": "Fairness proportions shift along probability thresholds—compliance must certify AT real live cutoff.",
    "hint": "Audit at live operating threshold.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"di_at_pd_star\""
  },
  {
    "id": 5,
    "question": "What does Score `PSI = 0.04` between Train Pool and Future Holdout confirm?",
    "shortAnswer": "Originating borrower score quantiles stayed steady prior to launch (`healthy Day-0 baseline`).",
    "explanation": "Originating borrower score quantiles stayed steady prior to launch (`healthy Day-0 baseline`).",
    "hint": "Confirms distribution continuity.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"psi < 0.10\""
  },
  {
    "id": 6,
    "question": "What two origination columns represent instant target leaks if left in Project 4?",
    "shortAnswer": "`first_month_emi_bounced` and `approved_interest_rate_tier` (`unavailable/biased at apply time`).",
    "explanation": "`first_month_emi_bounced` and `approved_interest_rate_tier` (`unavailable/biased at apply time`).",
    "hint": "Audit origination timestamp.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"apply_time_only\""
  },
  {
    "id": 7,
    "question": "How would you expand Project 4 cleanly to **3-Tier Automated Decisions (`Approve / Verify / Decline`)**?",
    "shortAnswer": "Auto-approve `< 0.08`, trigger payslip/bank-statement verification inside `[0.08, 0.16)`, decline `>= 0.16`.",
    "explanation": "Auto-approve `< 0.08`, trigger payslip/bank-statement verification inside `[0.08, 0.16)`, decline `>= 0.16`.",
    "hint": "Converts borderline uncertainty into verified revenue.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"three_tier_pd\""
  },
  {
    "id": 8,
    "question": "What key limitation (`Reject Inference`) MUST appear in Project 4's limitations slide?",
    "shortAnswer": "`Past repayment labels exist strictly on previously approved loans; rejected cohorts remain unobserved blind spots.`",
    "explanation": "`Past repayment labels exist strictly on previously approved loans; rejected cohorts remain unobserved blind spots.`",
    "hint": "Candid banking provenance limit.",
    "level": "Basic",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"reject_inference_note\""
  },
  {
    "id": 9,
    "question": "Why normalize features with `StandardScaler` inside 5-Fold CV even when `DTI` sits `[0..1]` and `late` `[0..3]`?",
    "shortAnswer": "Uniform L2 penalty fairness and smooth gradient convergence across differing spreads.",
    "explanation": "Uniform L2 penalty fairness and smooth gradient convergence across differing spreads.",
    "hint": "Standardize inside Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"scale_inside_cv\""
  },
  {
    "id": 10,
    "question": "How should missing Bureau Score on a young `'New-to-Credit'` applicant route safely?",
    "shortAnswer": "Flag `is_thin_file = 1` toward income/utility verification rather than imputing bad-credit averages.",
    "explanation": "Flag `is_thin_file = 1` toward income/utility verification rather than imputing bad-credit averages.",
    "hint": "Domain-smart thin-file handling.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"thin_file_flag\""
  },
  {
    "id": 11,
    "question": "Why prefer **Regularized Logistic / WoE Scorecard** over a 500-Tree black box when profit sits within `1 SE`?",
    "shortAnswer": "Lightning latency (`<0.1ms`), exact linear Reason Codes, and effortless bank risk-committee sign-off.",
    "explanation": "Lightning latency (`<0.1ms`), exact linear Reason Codes, and effortless bank risk-committee sign-off.",
    "hint": "Transparency + compliance win.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"woe_logreg_clarity\""
  },
  {
    "id": 12,
    "question": "What checks validate probability calibration (`Reliability / Brier`) before trusting `PD* = 0.12`?",
    "shortAnswer": "Verify Brier Score and confirm empirical default rate inside `[0.08..0.16]` decile hovers cleanly near `~12%`!",
    "explanation": "Verify Brier Score and confirm empirical default rate inside `[0.08..0.16]` decile hovers cleanly near `~12%`!",
    "hint": "Confirm PD calibration near cutoff.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"brier_near_pd_star\""
  },
  {
    "id": 13,
    "question": "Why keep `Loan_Principal` / `Margin` tied cleanly to cutoff decisions if loan sizes range from ₹25k to ₹25L?",
    "shortAnswer": "Dynamic expected value `(1-PD)*Margin_i - PD*LGD_i > 0` adapts automatically per loan size!",
    "explanation": "Dynamic expected value `(1-PD)*Margin_i - PD*LGD_i > 0` adapts automatically per loan size!",
    "hint": "Size-aware expected utility.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"per_loan_expected_profit\""
  },
  {
    "id": 14,
    "question": "Why wait for 90+ days vintage maturity before adding fresh closed loans to v2 training?",
    "shortAnswer": "Young 15-day loans haven't hit missed-payment cycles yet (`immature clean bias`).",
    "explanation": "Young 15-day loans haven't hit missed-payment cycles yet (`immature clean bias`).",
    "hint": "Wait mature performance window.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"vintage_90_dpd\""
  },
  {
    "id": 15,
    "question": "How does removing residential PIN/ZIP prevent unintentional redlining bias?",
    "shortAnswer": "Eliminates geographic proxy reconstruction of demographics even after explicit protected traits drop.",
    "explanation": "Eliminates geographic proxy reconstruction of demographics even after explicit protected traits drop.",
    "hint": "Audit geo proxies proactively.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"drop_redline_pin\""
  },
  {
    "id": 16,
    "question": "What fallback Kill-Switch rule protects instant loan gateways during PSI shocks (`>0.25`)?",
    "shortAnswer": "Temporarily lock conservative deterministic credit rules (`DTI < 0.38 AND Late == 0`) plus route borderline cases to manual review.",
    "explanation": "Temporarily lock conservative deterministic credit rules (`DTI < 0.38 AND Late == 0`) plus route borderline cases to manual review.",
    "hint": "Circuit-breaker underwriting safety.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"fallback_credit_rule\""
  },
  {
    "id": 17,
    "question": "Why compute **`KS Statistic`** alongside `ROC-AUC` & `PR-AUC` for banking panels?",
    "shortAnswer": "KS (`max |CDF_bad - CDF_good|`) directly matches classic banking validation review language.",
    "explanation": "KS (`max |CDF_bad - CDF_good|`) directly matches classic banking validation review language.",
    "hint": "Standard credit risk metric.",
    "level": "Intermediate",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"ks_stat\""
  },
  {
    "id": 18,
    "question": "How can **Deregulated Interest-Rate Policy (`Pricing`)** confound `Approved_APR` if used as a feature?",
    "shortAnswer": "Historically risky borrowers got assigned higher interest rates, creating circular feedback (`exclude policy outputs from base risk scoring!`).",
    "explanation": "Historically risky borrowers got assigned higher interest rates, creating circular feedback (`exclude policy outputs from base risk scoring!`).",
    "hint": "Separate policy pricing from base risk.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"no_apr_feedback\""
  },
  {
    "id": 19,
    "question": "What happens if human credit underwriters override `25%` of automated model declines (`Override Audit`)?",
    "shortAnswer": "Track override cohorts' 12-month repayment rates to uncover valuable soft signals model lacked!",
    "explanation": "Track override cohorts' 12-month repayment rates to uncover valuable soft signals model lacked!",
    "hint": "Close feedback loop cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"audit_overrides\""
  },
  {
    "id": 20,
    "question": "Why verify single-row inference (`dti=0.35, late=0, util=0.22`) before packaging Project 4?",
    "shortAnswer": "Guarantees zero batch-scaling crash or shape bugs inside real loan checkout endpoints.",
    "explanation": "Guarantees zero batch-scaling crash or shape bugs inside real loan checkout endpoints.",
    "hint": "N=1 integration unit test.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"test_n1_loan_api\""
  },
  {
    "id": 21,
    "question": "How do you defend Project 4 cleanly against `'What if inflation doubles next quarter?'` in Viva?",
    "shortAnswer": "`Weekly Feature/Score PSI alerts trigger Amber watch at 0.10 and Circuit-Breaker manual buffer + temporal retrain past 0.25!`",
    "explanation": "`Weekly Feature/Score PSI alerts trigger Amber watch at 0.10 and Circuit-Breaker manual buffer + temporal retrain past 0.25!`",
    "hint": "Operational drift resilience.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"psi_drift_defense\""
  },
  {
    "id": 22,
    "question": "Why ensure `group_B` (`protected trait`) NEVER silently enters `X_pool` training matrix?",
    "shortAnswer": "Anti-classification fairness forbids penalizing protected demographics as decision predictors while still checking post-hoc parity!",
    "explanation": "Anti-classification fairness forbids penalizing protected demographics as decision predictors while still checking post-hoc parity!",
    "hint": "Exclude from X; keep in audit table.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"exclude_fit_keep_audit\""
  },
  {
    "id": 23,
    "question": "Why track **Vintage Default Rate** separately across `Approved` tiers post-launch?",
    "shortAnswer": "Monitors whether realized losses in production match `PD* = 0.12` budget forecasts.",
    "explanation": "Monitors whether realized losses in production match `PD* = 0.12` budget forecasts.",
    "hint": "Continuous realized P&L feedback.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"monitor_vintage_bad_rate\""
  },
  {
    "id": 24,
    "question": "Can Counterfactual Explanations help denied borrowers in Project 4?",
    "shortAnswer": "Yes—e.g., `'Reducing Credit Utilization below 40% & lowering DTI under 36% shifts risk below 0.12 cleanly.'`",
    "explanation": "Yes—e.g., `'Reducing Credit Utilization below 40% & lowering DTI under 36% shifts risk below 0.12 cleanly.'`",
    "hint": "Actionable borrower recourse.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"counterfactual_recourse\""
  },
  {
    "id": 25,
    "question": "Summarize Example Project 4 cleanly:",
    "shortAnswer": "Origination Cutoff -> Sealed Future Cohort -> Bayes PD* Profit Beats 0.50 -> Monotonic Reasons + Four-Fifths DI >= 0.80 + PSI.",
    "explanation": "Origination Cutoff -> Sealed Future Cohort -> Bayes PD* Profit Beats 0.50 -> Monotonic Reasons + Four-Fifths DI >= 0.80 + PSI.",
    "hint": "Production-ready fair credit ML.",
    "level": "Advanced",
    "codeExample": "# Topic 18: Example Project 4: Loan Approval Prediction\n# Key Takeaway Check\nrule_check = \"pd_star_monotone_di_psi\""
  }
];

export default questions;
