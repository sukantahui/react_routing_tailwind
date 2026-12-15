/**
 * Topic 2: ML applications in finance
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What does EL = PD × LGD × EAD stand for?",
    "shortAnswer": "Probability of Default × Loss Given Default × Exposure At Default.",
    "explanation": "Probability of Default × Loss Given Default × Exposure At Default.",
    "hint": "Core credit expected-loss pricing formula.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"EL = PD*LGD*EAD\""
  },
  {
    "id": 2,
    "question": "Why does 0.50 fail credit underwriting cutoffs?",
    "shortAnswer": "Losing principal (LGD) far outweighs interest earned on one loan (`break-even PD* often 5%–20%`).",
    "explanation": "Losing principal (LGD) far outweighs interest earned on one loan (`break-even PD* often 5%–20%`).",
    "hint": "Compute exact Bayes break-even PD*.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"Margin/(Margin+LGD)\""
  },
  {
    "id": 3,
    "question": "What is Reject Inference bias?",
    "shortAnswer": "Banks never observe whether declined applicants would have repaid (`missing outcomes`).",
    "explanation": "Banks never observe whether declined applicants would have repaid (`missing outcomes`).",
    "hint": "Creates sample selection distortion.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"observed_only_approved\""
  },
  {
    "id": 4,
    "question": "Why inspect Brier Score & Log-Loss in credit models?",
    "shortAnswer": "Mis-calibrated probabilities underprice tail losses even when ROC-AUC ranks cleanly.",
    "explanation": "Mis-calibrated probabilities underprice tail losses even when ROC-AUC ranks cleanly.",
    "hint": "Verify calibration curves.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"brier_score_loss\""
  },
  {
    "id": 5,
    "question": "Why is PR-AUC superior to ROC-AUC on 0.2% fraud?",
    "shortAnswer": "Large True Negatives keep False Positive Rate small on ROC while precision collapses.",
    "explanation": "Large True Negatives keep False Positive Rate small on ROC while precision collapses.",
    "hint": "Focuses on True Frauds per Alert.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"precision_recall_auc\""
  },
  {
    "id": 6,
    "question": "What are Adverse-Action Reason Codes?",
    "shortAnswer": "Customer-facing legal notice naming top factors causing loan denial or higher APR.",
    "explanation": "Customer-facing legal notice naming top factors causing loan denial or higher APR.",
    "hint": "Bars opaque neural/ensemble denials.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"top_negative_drivers\""
  },
  {
    "id": 7,
    "question": "Why apply Monotonic Constraints in credit scoring?",
    "shortAnswer": "Guarantees higher Debt-to-Income or recent delinquencies never accidentally lower risk.",
    "explanation": "Guarantees higher Debt-to-Income or recent delinquencies never accidentally lower risk.",
    "hint": "Protects audit consistency.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"monotone_constraints\""
  },
  {
    "id": 8,
    "question": "Why does random K-Fold leak in algorithmic trading?",
    "shortAnswer": "Markets exhibit volatility regimes; tomorrow's shocks leak backward into train folds.",
    "explanation": "Markets exhibit volatility regimes; tomorrow's shocks leak backward into train folds.",
    "hint": "Use purged walk-forward CV.",
    "level": "Basic",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"TimeSeriesSplit\""
  },
  {
    "id": 9,
    "question": "What is a Velocity Feature in card fraud?",
    "shortAnswer": "Backward transaction frequency/amount within sliding 10-min or 1-hour windows.",
    "explanation": "Backward transaction frequency/amount within sliding 10-min or 1-hour windows.",
    "hint": "Detects automated card testing bursts.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"cnt_last_10m\""
  },
  {
    "id": 10,
    "question": "Why include Step-Up Authentication (OTP/3DS) between auto-approve and block?",
    "shortAnswer": "Borderline risk receives quick friction rather than losing genuine revenue.",
    "explanation": "Borderline risk receives quick friction rather than losing genuine revenue.",
    "hint": "Three-tier decision zones.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"pass / otp / decline\""
  },
  {
    "id": 11,
    "question": "How should credit models handle thin-file young applicants?",
    "shortAnswer": "Avoid harsh penalties; use verified cash-flow/utility signals or human underwriting.",
    "explanation": "Avoid harsh penalties; use verified cash-flow/utility signals or human underwriting.",
    "hint": "Prevents unfair exclusion.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"human_review_tier\""
  },
  {
    "id": 12,
    "question": "Why track Vintage Bad-Rate Curves?",
    "shortAnswer": "Monitors default trajectory at 3, 6, and 12 months per origination cohort.",
    "explanation": "Monitors default trajectory at 3, 6, and 12 months per origination cohort.",
    "hint": "Detects underwriting drift early.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"vintage_dpd_90\""
  },
  {
    "id": 13,
    "question": "What latency budget governs real-time UPI/Card fraud?",
    "shortAnswer": "Usually 5–20 milliseconds p99 inside payment authorization gateway.",
    "explanation": "Usually 5–20 milliseconds p99 inside payment authorization gateway.",
    "hint": "Disqualifies heavy brute-force KNN.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"p99_ms < 20\""
  },
  {
    "id": 14,
    "question": "What is Population Stability Index (PSI) used for in banking?",
    "shortAnswer": "Monthly regulatory monitor comparing live applicant feature quantiles against dev baseline.",
    "explanation": "Monthly regulatory monitor comparing live applicant feature quantiles against dev baseline.",
    "hint": "Standard validation sign-off metric.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"psi < 0.10\""
  },
  {
    "id": 15,
    "question": "Why avoid training fraud models purely on confirmed chargebacks alone?",
    "shortAnswer": "Chargebacks take 30–60 days to file (`label delay`); incorporate investigator queues cleanly.",
    "explanation": "Chargebacks take 30–60 days to file (`label delay`); incorporate investigator queues cleanly.",
    "hint": "Prevents stale retraining lag.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"confirmed + manual_review\""
  },
  {
    "id": 16,
    "question": "How does Target Encoding leak in merchant fraud?",
    "shortAnswer": "Encoding Merchant_ID fraud rate across full CSV leaks held-out fraud rate.",
    "explanation": "Encoding Merchant_ID fraud rate across full CSV leaks held-out fraud rate.",
    "hint": "Fit out-of-fold inside Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"TargetEncoder_in_Pipeline\""
  },
  {
    "id": 17,
    "question": "Why cap extreme income outliers or use log1p in credit regression?",
    "shortAnswer": "Extreme billionaire incomes distort linear weights unless transformed.",
    "explanation": "Extreme billionaire incomes distort linear weights unless transformed.",
    "hint": "Apply winsorization or log1p.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"np.log1p(income)\""
  },
  {
    "id": 18,
    "question": "Why keep human fraud ops loops?",
    "shortAnswer": "Adversarial scammers adapt tactics overnight faster than monthly model retrains.",
    "explanation": "Adversarial scammers adapt tactics overnight faster than monthly model retrains.",
    "hint": "Rule + ML hybrid defense.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"ops_feedback_loop\""
  },
  {
    "id": 19,
    "question": "How is Fair Lending Four-Fifths Rule tested?",
    "shortAnswer": "Unprivileged approval rate divided by privileged approval rate should be >= 0.80.",
    "explanation": "Unprivileged approval rate divided by privileged approval rate should be >= 0.80.",
    "hint": "Minimum Disparate Impact check.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"P_B / P_A >= 0.80\""
  },
  {
    "id": 20,
    "question": "Why avoid ZIP/PIN code blindly in credit risk?",
    "shortAnswer": "High correlation with historical redlining & demographic segregation (`proxy bias`).",
    "explanation": "High correlation with historical redlining & demographic segregation (`proxy bias`).",
    "hint": "Audit proxy correlation strongly.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"drop_segregated_geo\""
  },
  {
    "id": 21,
    "question": "What happens if collection-call timestamps stay in X?",
    "shortAnswer": "Leak! Collection calls happen AFTER a borrower misses payments.",
    "explanation": "Leak! Collection calls happen AFTER a borrower misses payments.",
    "hint": "Exclude all post-origination logs.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"origination_snapshot_only\""
  },
  {
    "id": 22,
    "question": "Why monitor Net Monetary Value Saved rather than count of frauds caught?",
    "shortAnswer": "Catching one ₹2,00,000 wire fraud outweighs catching twenty ₹100 test pings.",
    "explanation": "Catching one ₹2,00,000 wire fraud outweighs catching twenty ₹100 test pings.",
    "hint": "Weight evaluation by transaction value.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"value_recall\""
  },
  {
    "id": 23,
    "question": "How should credit limits adapt dynamically (`Line Management`)?",
    "shortAnswer": "Combine Risk PD tier with spend utility cleanly (`continuous LTV optimization`).",
    "explanation": "Combine Risk PD tier with spend utility cleanly (`continuous LTV optimization`).",
    "hint": "Joint risk + reward decision.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"risk_adjusted_limit\""
  },
  {
    "id": 24,
    "question": "Why maintain Champion-Challenger tests in production?",
    "shortAnswer": "Safely benchmark refreshed models on 5–10% live volume against incumbent Champion.",
    "explanation": "Safely benchmark refreshed models on 5–10% live volume against incumbent Champion.",
    "hint": "Empirical profit verification.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"ab_champion_challenger\""
  },
  {
    "id": 25,
    "question": "Summarize Financial ML's golden rule:",
    "shortAnswer": "Calibrated risk × Rupee impact + Strict Time/Leakage audit + Clear Legal Reason Codes.",
    "explanation": "Calibrated risk × Rupee impact + Strict Time/Leakage audit + Clear Legal Reason Codes.",
    "hint": "Profitable and compliant.",
    "level": "Advanced",
    "codeExample": "# Topic 2: ML applications in finance\n# Key Takeaway Check\nrule_check = \"PD * LGD * EAD\""
  }
];

export default questions;
