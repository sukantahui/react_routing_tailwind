/**
 * Topic 11: Worked Example 2: Loan approval prediction
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t11-q1",
    "question": "Why encode Safe_Repayment = 1 and evaluate strict τ >= 0.65 in loan underwriting?",
    "shortAnswer": "Because approving a risky borrower (False Positive when Positive=Approve) risks losing large loan principal compared to smaller lost interest.",
    "explanation": "Raising threshold protects capital reserves cleanly.",
    "hint": "Principal risk >> interest fee!",
    "level": "Basic",
    "codeExample": "decision = 'APPROVE' if p_repay >= 0.65 else 'HOLD'"
  },
  {
    "id": "logreg-t11-q2",
    "question": "Verify arithmetic for Applicant C (Income ₹80k, CIBIL 780).",
    "shortAnswer": "z = 0.045(80) + 0.08(78) - 8.20 = 3.60 + 6.24 - 8.20 = +1.64 -> P ≈ 83.8%.",
    "explanation": "Clears strict τ = 0.65 comfortably.",
    "hint": "Check 3.60 + 6.24 = 9.84.",
    "level": "Basic",
    "codeExample": "z = 0.045*80 + 0.08*78 - 8.20"
  },
  {
    "id": "logreg-t11-q3",
    "question": "What happens if an engineer feeds Income = 80000 (rupees) instead of 80 (₹k)?",
    "shortAnswer": "0.045 × 80000 = +3600, saturating Sigmoid to 1.0000 and approving EVERY applicant!",
    "explanation": "Unit consistency checks prevent silent production disasters.",
    "hint": "Validate realistic min/max bounds per field!",
    "level": "Intermediate",
    "codeExample": "assert 10 <= income_k <= 500, 'Income must be in Rs thousands!'"
  },
  {
    "id": "logreg-t11-q4",
    "question": "Compute exact CIBIL needed for 50% odds if Income = ₹60k/month.",
    "shortAnswer": "0.045(60) + 0.08·X₂ - 8.20 = 0 -> X₂ = 5.50 / 0.08 = 68.75 -> CIBIL 688!",
    "explanation": "Clear minimum score guidance for rejected customers.",
    "hint": "Linear boundary solution for X₂.",
    "level": "Intermediate",
    "codeExample": "min_cibil = ((8.20 - 0.045*60) / 0.08) * 10"
  },
  {
    "id": "logreg-t11-q5",
    "question": "Compare expected profit at p = 0.70 if Good Loan earns ₹15,000 profit and Bad Loan loses ₹60,000.",
    "shortAnswer": "E[Profit] = 0.70(15,000) - 0.30(60,000) = 10,500 - 18,000 = -₹7,500 LOSS!",
    "explanation": "Proves starkly why a 70% confident applicant STILL loses money when default loss is 4× loan profit!",
    "hint": "Expected value math beats arbitrary 50% cutoffs!",
    "level": "Advanced",
    "codeExample": "exp_profit = p * 15000 - (1 - p) * 60000"
  },
  {
    "id": "logreg-t11-q6",
    "question": "What break-even probability p* makes E[Profit] = 0 for ₹15k gain vs ₹60k loss?",
    "shortAnswer": "p* = 60000 / (60000 + 15000) = 0.80 (80%)!",
    "explanation": "Only approve loans above 80% repayment probability!",
    "hint": "Same Cost(FP) / (Cost(FP)+Cost(FN)) principle!",
    "level": "Advanced",
    "codeExample": "p_breakeven = 60000 / (60000 + 15000)"
  },
  {
    "id": "logreg-t11-q7",
    "question": "How can Logistic Regression output human-friendly Rejection Reasons cleanly?",
    "shortAnswer": "Compute contribution `w_j * (x_j - ref_j)` per feature and surface the largest negative deficit.",
    "explanation": "White-box transparency satisfies compliance audits cleanly.",
    "hint": "Negative feature contribution shows weak pillar.",
    "level": "Intermediate",
    "codeExample": "# Identify whether Income or CIBIL dragged z below cutoff"
  },
  {
    "id": "logreg-t11-q8",
    "question": "Why is CIBIL divided by 10 here before feeding into the linear score?",
    "shortAnswer": "Aligns numeric magnitude (~50–90) closely with Income in ₹k (~20–150) for clean readability.",
    "explanation": "In automated sklearn pipelines, `StandardScaler` automates scaling uniformly.",
    "hint": "Comparable scales stabilize weights & readability.",
    "level": "Basic",
    "codeExample": "x2 = cibil_score / 10.0"
  },
  {
    "id": "logreg-t11-q9",
    "question": "Suppose an applicant earns ₹100k/mo yet has weak CIBIL 520 (X₂=52). Predict.",
    "shortAnswer": "z = 4.50 + 4.16 - 8.20 = +0.46 -> P = 61.3% (still under τ=0.65 auto-approve!).",
    "explanation": "Notice strong salary alone didn't mask bad repayment history under strict τ=0.65.",
    "hint": "Triggers helpful manual check.",
    "level": "Intermediate",
    "codeExample": "# z = 4.5 + 4.16 - 8.2 = +0.46 -> p = 0.613"
  },
  {
    "id": "logreg-t11-q10",
    "question": "What is Rejection Inference Bias in banking ML?",
    "shortAnswer": "Historical records show repayment outcomes ONLY for applicants previously approved, skewing model distribution away from denied applicants.",
    "explanation": "Production banks mitigate this using controlled exploration or bureau follow-ups.",
    "hint": "Missing ground truth on historically rejected apps.",
    "level": "Advanced",
    "codeExample": "# Train labels cover historical approvals, not rejected leads"
  },
  {
    "id": "logreg-t11-q11",
    "question": "What does `exp(0.08) = 1.0833` say about every +10 CIBIL points?",
    "shortAnswer": "Every +10 point rise in CIBIL increases repayment Odds by +8.33% cleanly.",
    "explanation": "Compounding over +100 points: (1.0833)^10 ≈ 2.23× higher odds!",
    "hint": "Exponentiating 10*0.08 = exp(0.80) = 2.226x!",
    "level": "Intermediate",
    "codeExample": "round(math.exp(0.08 * 10), 3)"
  },
  {
    "id": "logreg-t11-q12",
    "question": "Compare Logistic Regression against a deep black-box MLP on 3,000 branch loan applications.",
    "shortAnswer": "Logistic Regression generalizes better with minimal overfitting and gives clear regulator weight explanations.",
    "explanation": "Tabular financial data with small N favors clean generalized linear baselines.",
    "hint": "Simpler model wins on small regulated tables.",
    "level": "Basic",
    "codeExample": "# Low variance + transparent compliance"
  },
  {
    "id": "logreg-t11-q13",
    "question": "Why might Age or Gender be intentionally excluded as features in credit underwriting?",
    "shortAnswer": "Fairness regulations prohibit discriminatory credit scoring on protected demographic traits.",
    "explanation": "Audit remaining correlated proxy features like pin-code carefully too.",
    "hint": "Ethical & legal ML constraint!",
    "level": "Intermediate",
    "codeExample": "# Remove protected attributes and test fairness disparities"
  },
  {
    "id": "logreg-t11-q14",
    "question": "If two co-applicants apply jointly, should you sum incomes into X₁ and average CIBIL carefully?",
    "shortAnswer": "Match exact feature engineering rule used during model training — never invent new formulas at serving time!",
    "explanation": "Train-serve feature parity stays critical.",
    "hint": "Same feature definition in train and serve.",
    "level": "Basic",
    "codeExample": "# Define joint-income rule before model training"
  },
  {
    "id": "logreg-t11-q15",
    "question": "What if loan requested amount increases 5x while Income stays fixed?",
    "shortAnswer": "Missing `Debt_to_Income (DTI)` or `EMI / Income` ratio leaves model blind to unaffordable loans!",
    "explanation": "Crucial feature engineering insight: Ratios like `Loan / Annual_Income` dominate real underwriting.",
    "hint": "Ratio features capture leverage directly!",
    "level": "Intermediate",
    "codeExample": "dti = monthly_emi / monthly_income"
  },
  {
    "id": "logreg-t11-q16",
    "question": "Check: At Applicant B (P = 56.5%, z = +0.26), what are the exact repayment Odds?",
    "shortAnswer": "Odds = exp(+0.26) = 1.297 (roughly 1.3 : 1).",
    "explanation": "Quick verification: 0.565 / 0.435 = 1.299.",
    "hint": "exp(z) gives Odds instantly!",
    "level": "Basic",
    "codeExample": "round(math.exp(0.26), 3)"
  },
  {
    "id": "logreg-t11-q17",
    "question": "Why set two thresholds (Auto-Reject < 0.50, Review 0.50–0.65, Auto-Approve >= 0.65)?",
    "shortAnswer": "Saves human underwriters from wasting time on obvious 95% prime or 15% weak profiles while guarding gray middle cases.",
    "explanation": "Optimal human-AI collaboration workflow.",
    "hint": "Automate extremes, verify uncertainty.",
    "level": "Intermediate",
    "codeExample": "# 3-band credit risk workflow"
  },
  {
    "id": "logreg-t11-q18",
    "question": "If an applicant improves CIBIL from 700 to 760 (+6 in X₂), how much does Logit z rise?",
    "shortAnswer": "+6 × 0.08 = +0.48 logit gain (raising Odds 1.616×).",
    "explanation": "Helps banks provide actionable re-application milestones!",
    "hint": "Δz = w₂ · ΔX₂.",
    "level": "Basic",
    "codeExample": "dz = 0.08 * ((760 - 700) / 10.0)"
  },
  {
    "id": "logreg-t11-q19",
    "question": "Can missing CIBIL history ('New-to-Credit') simply be imputed as 0?",
    "shortAnswer": "NEVER impute 0! Zero implies catastrophically worse score than 300; create a separate indicator flag `is_new_to_credit = 1` + median!",
    "explanation": "Zero imputation creates massive boundary spikes!",
    "hint": "Indicator column + median protects missing semantics!",
    "level": "Intermediate",
    "codeExample": "# Missing != 0; use indicator flag + median"
  },
  {
    "id": "logreg-t11-q20",
    "question": "Verify Log Loss on Applicant D (Approved=1, P=96.2%).",
    "shortAnswer": "-ln(0.962) = 0.0387 (tiny error!).",
    "explanation": "Confident accurate forecast contributes almost zero loss.",
    "hint": "Rewarded for sharp correct confidence.",
    "level": "Basic",
    "codeExample": "round(-math.log(0.962), 4)"
  },
  {
    "id": "logreg-t11-q21",
    "question": "What if inflation doubles salaries across Kolkata over 5 years (`₹50k` becomes `₹100k` nominally)?",
    "shortAnswer": "Unadjusted fixed `₹k` weight suffers Data Drift, inflating approvals unfairly unless income inputs adjust for inflation or DTI ratio!",
    "explanation": "Use real inflation-adjusted income or Loan-to-Income ratios!",
    "hint": "Ratios resist pure currency inflation drift!",
    "level": "Advanced",
    "codeExample": "# Use EMI / Income ratio to resist rupee inflation drift"
  },
  {
    "id": "logreg-t11-q22",
    "question": "Check boundary: At Income = ₹80k, what CIBIL puts an applicant exactly at `p = 0.50`?",
    "shortAnswer": "0.045(80) + 0.08·X₂ - 8.20 = 0 -> X₂ = 4.60 / 0.08 = 57.5 -> CIBIL = 575.",
    "explanation": "High income compensates partially down to 575 for 50% mark.",
    "hint": "Boundary algebra check.",
    "level": "Intermediate",
    "codeExample": "((8.20 - 3.60) / 0.08) * 10"
  },
  {
    "id": "logreg-t11-q23",
    "question": "Why inspect AUC-ROC AND Calibration Curve before deploying this loan model?",
    "shortAnswer": "AUC checks applicant risk ranking; Calibration ensures predicted 70% safe truly repays ~70% of the time for interest pricing!",
    "explanation": "Banks price interest rates directly from calibrated default probabilities.",
    "hint": "Ranking + real probability accuracy both matter.",
    "level": "Intermediate",
    "codeExample": "# Calibration enables accurate risk-based interest pricing"
  },
  {
    "id": "logreg-t11-q24",
    "question": "Does L2 regularization bias large salary applicants slightly closer toward average?",
    "shortAnswer": "Yes, shrinking weights slightly moderates extreme tail predictions from jumping too sharply to 0.9999.",
    "explanation": "Improves out-of-sample reliability on outlier salaries.",
    "hint": "Mild shrinkage limits overconfidence.",
    "level": "Advanced",
    "codeExample": "# L2 guards tail probability calibration"
  },
  {
    "id": "logreg-t11-q25",
    "question": "Recap check: Write the decision rule when P(Approve) = 0.62 and Gray Zone is [0.50, 0.65).",
    "shortAnswer": "Route to MANUAL UNDERWRITING REVIEW (neither instant reject nor instant approve).",
    "explanation": "Avoids blind auto-default while keeping eligible borrowers in pipeline.",
    "hint": "Check strict `< 0.65` boundary cleanly!",
    "level": "Basic",
    "codeExample": "# 0.62 sits strictly inside [0.50, 0.65) -> Review"
  }
];

export default questions;
