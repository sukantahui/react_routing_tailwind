export const questions = [
  {
    "id": "dtp-t10-q1",
    "question": "Why did Worked Example 2 add `Loan_to_Annual_Income` (`LTI`) instead of relying solely on raw `MonthlyIncome` and `LoanAmt`?",
    "shortAnswer": "Converts a tilted diagonal debt capacity cliff (`Loan <= 1.35 * AnnualIncome`) into ONE sharp orthogonal threshold!",
    "explanation": "Prevents shallow trees missing dangerous over-leveraged applications.",
    "hint": "Diagonal ratio shortcut.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q2",
    "question": "How does raising approval cutoff `tau` from `0.50` up to `0.70` affect **Safe-Approval Precision**?",
    "shortAnswer": "Strictly filters out marginal `50–69%` borderline pockets, raising Safe Precision among funded loans!",
    "explanation": "Cost-sensitive banking policy.",
    "hint": "Higher certainty threshold.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q3",
    "question": "Did changing `tau = 0.50 -> 0.70` require re-running `.fit()` on `X_train`?",
    "shortAnswer": "ZERO retraining! Applies cleanly straight onto existing `predict_proba` outputs.",
    "explanation": "Post-fit policy threshold tuning.",
    "hint": "No refit needed.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q4",
    "question": "Why preserve native Rupee currency (`MonthlyIncome_INR`) unscaled inside credit trees?",
    "shortAnswer": "Compliance notices print plain thresholds (`<= ₹30,000`) immediately auditable without inverting Z-scores!",
    "explanation": "Glass-box readability.",
    "hint": "Direct INR thresholds.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q5",
    "question": "Why encode `EmploymentType` (`Salaried / Business`) with One-Hot (`without drop='first'`) instead of integers?",
    "shortAnswer": "Avoids artificial numeric ordering across nominal employment sectors while keeping branch labels intuitive (`Emp_Salaried > 0.5`).",
    "explanation": "Readable explicit flags.",
    "hint": "No fake ordering.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q6",
    "question": "Define **Safe-Approval Precision** inside credit portfolios cleanly.",
    "shortAnswer": "`Repaid_Among_Approved / Total_Approved` (`= 1 - Default_Rate_of_Approved_Portfolio`).",
    "explanation": "Directly measures realized portfolio quality.",
    "hint": "Accuracy of Approve votes.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q7",
    "question": "What happens if we check ONLY raw `Accuracy` when `85%` of historical applicants repaid?",
    "shortAnswer": "Blindly approving all risky loans still hits high accuracy while losing massive loan principal!",
    "explanation": "Focus on Precision(Approve), Recall(Default), & Expected Value.",
    "hint": "Look beyond accuracy.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q8",
    "question": "How does a bank legally generate an **Adverse Action Notice** from a declined tree prediction?",
    "shortAnswer": "Print the traversed Root-to-Leaf edge checks explaining exact unmet thresholds cleanly (`CIBIL <= 695 AND LTI > 1.35`).",
    "explanation": "Direct local audit log.",
    "hint": "Active failed edges.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q9",
    "question": "If an applicant has `No CIBIL History (-1 sentinel)` cleanly converted to `[Has_History=0, CIBIL=median]`, what benefit arises?",
    "shortAnswer": "Model isolates new-to-credit applicants directly onto dedicated evaluation paths (`Collateral + Income`) instead of defaulting them blindly!",
    "explanation": "Clean sentinel separation.",
    "hint": "Separate `-1` cleanly.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q10",
    "question": "Why enforce `min_samples_leaf >= 6` (or `>= 50` on large 50k banks) during credit fitting?",
    "shortAnswer": "Guarantees leaf default/repay odds reflect genuine statistical groups rather than `1-applicant` coincidences.",
    "explanation": "Smooth reliable leaf risk odds.",
    "hint": "Minimum leaf support.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q11",
    "question": "Notice in `Topic 10` Python lab (`High-Leverage Check [CIBIL=750, Inc=75k, Loan=20L -> LTI=2.22]`): why was this prime-CIBIL earner flagged?",
    "shortAnswer": "`LTI = 2.22 > ~1.35` triggered immediate decline branch despite `CIBIL=750`!",
    "explanation": "Proves ratio split stops dangerous over-leveraged prime borrowers!",
    "hint": "Leverage cap caught prime trap.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q12",
    "question": "What regulatory compliance problem occurs if `Pincode` leaks into the credit tree?",
    "shortAnswer": "May reconstruct geographic/socioeconomic redlining bias unlawfully (`Disparate Impact`—always scrub & audit protected proxies!).",
    "explanation": "Fair lending compliance.",
    "hint": "Audit & strip geographic proxies.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q13",
    "question": "Can `class_weight` achieve something similar to raising `tau` during `.fit()`?",
    "shortAnswer": "Yes—weighting Default (`0`) errors `3x` heavier shifts CART split cutoffs proactively toward higher Safe Precision even before post-tuning `tau`!",
    "explanation": "Split-time vs inference-time cost alignment.",
    "hint": "Heavier default weights alter splits too.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q14",
    "question": "Compare a Depth-4 Loan Tree (`~8 leaves`) vs Logistic Regression for credit scoring.",
    "shortAnswer": "Tree captures non-linear Secured Rescue (`CIBIL < 695 + Collateral`) natively without manual crosses; Logistic produces smoother continuous scorecards (`WOE/scorecards`).",
    "explanation": "Complementary strengths.",
    "hint": "Tree shines on rule pockets.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q15",
    "question": "What happens if an applicant requests a loan during macro recession when actual defaults rise `2x` inside fixed leaves?",
    "shortAnswer": "**Concept / Calibration Drift**—retrain/re-calibrate `predict_proba` and tighten `tau` upward based on live delinquency feedback!",
    "explanation": "Continuous credit monitoring.",
    "hint": "Monitor live realized default rates.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q16",
    "question": "Does multiplying all INR fields (`Income` and `Loan`) by `100` (`Paise`) alter `LTI` or tree approvals?",
    "shortAnswer": "`100 / 100` cancels inside `LTI` completely AND CART splits scale cleanly `100x` -> **0% change**!",
    "explanation": "Complete unit invariance.",
    "hint": "Currency scale cancels cleanly.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q17",
    "question": "Why print `n` (`samples`) inside every leaf when approving credit rulebooks?",
    "shortAnswer": "Credit committees reject rules grounded in fewer than `N_min` historical observations cleanly.",
    "explanation": "Governance accountability.",
    "hint": "Support count transparency.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q18",
    "question": "If a single applicant has missing `MonthlyIncome` (`NaN`), what fails if raw Python evaluates `NaN <= 30000`?",
    "shortAnswer": "Silently returns `False` (`implying > 30000 high income!!`)—NEVER score raw `NaN`s without imputation!",
    "explanation": "Critical safety guard against silent pass-through.",
    "hint": "Impute before inference.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q19",
    "question": "How many features are strictly necessary to check for a borrower who fails `CIBIL <= 695` and `Collateral <= 0.5` early?",
    "shortAnswer": "Just those 2 checks (`no extra bureau fee pulls needed downstream!`).",
    "explanation": "Short-circuit cost savings in underwriting funnels.",
    "hint": "Save bureau API pulls early.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q20",
    "question": "Can you swap `DecisionTree` for `RandomForest` inside a bank underwriting API while keeping Reason Codes?",
    "shortAnswer": "Yes—pair `RandomForest` (`or XGBoost`) cleanly with **SHAP (`TreeExplainer`)** ranking top 3 local negative drivers per declined applicant!",
    "explanation": "Standard modern fintech solution.",
    "hint": "XGBoost + SHAP reason codes.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q21",
    "question": "Check `Approval Precision` vs `Approval Volume`: as `tau` rises from `0.50 -> 0.70 -> 0.90`, what tradeoff occurs?",
    "shortAnswer": "Safe Precision rises cleanly while **Total Approved Volume (`Recall of Safe`) shrinks** (`fewer risky approvals yet rejects some creditworthy borrowers cleanly!`).",
    "explanation": "Exact Precision-Recall tradeoff curve!",
    "hint": "Stricter safety shrinks volume.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q22",
    "question": "Why track **Profit-Weighted Expected Return** alongside ROC-AUC?",
    "shortAnswer": "Captures actual rupee P&L rather than abstract symmetric classification errors.",
    "explanation": "Aligns ML metrics directly to balance sheet.",
    "hint": "Optimize expected ₹ profit.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q23",
    "question": "Verify what happens if `RequestedLoan = ₹1,00,000` vs `₹5,00,000` has exact same `CIBIL, Income`:",
    "shortAnswer": "`LTI` shifts `5x`, moving applicant accurately across leverage cutoffs cleanly!",
    "explanation": "Responsive credit sizing.",
    "hint": "Tests loan amount sensitivity.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q24",
    "question": "Why check permutation importance on credit trees before quarterly sign-off?",
    "shortAnswer": "Confirms creditworthiness drivers (`CIBIL, LTI, Collateral`) genuinely carry positive test drops ahead of incidental flags.",
    "explanation": "Model risk validation standard.",
    "hint": "Validate drivers out-of-sample.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  },
  {
    "id": "dtp-t10-q25",
    "question": "Summary of Worked Example 2?",
    "shortAnswer": "Combine native INR + One-Hot categories + `LTI` leverage ratio, constrain leaves, tune `tau` cleanly for capital safety, and output clear Adverse Reasons!",
    "explanation": "Full fintech underwriting blueprint.",
    "hint": "LTI ratio + tau + Adverse logs.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Model"
  }
];
