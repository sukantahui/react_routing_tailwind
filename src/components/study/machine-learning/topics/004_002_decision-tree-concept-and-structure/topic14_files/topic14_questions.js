const questions = [
  {
    "id": "dt-t14-q1",
    "question": "Why didn't `MonthlyIncome (18,000–95,000)` drown out `Collateral (0/1)` inside CART?",
    "shortAnswer": "Because CART picks thresholds per-column independently using Gini reduction (`scale invariant!`), NOT summed Euclidean coordinate distances!",
    "explanation": "Huge contrast vs unscaled K-Means/KNN!",
    "hint": "Rank invariance per column.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q2",
    "question": "How does binary `0/1` feature `Collateral` get split by numeric CART?",
    "shortAnswer": "Places cutoff cleanly at midpoint `0.5` (`<= 0.5` means `0/No`, `> 0.5` means `1/Yes`).",
    "explanation": "Standard numeric encoding for booleans.",
    "hint": "Midpoint 0.5.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q3",
    "question": "Trace why Applicant `[CIBIL=660, Income=₹42,000, Collateral=1]` still wins `APPROVE` cleanly.",
    "shortAnswer": "Left off Root (`CIBIL <= 692.5`), then Right off Internal Node (`Collateral > 0.5`), landing inside Secured Rescue Leaf!",
    "explanation": "Captures collateral risk mitigation cleanly.",
    "hint": "Alternative winning branch.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q4",
    "question": "Why generate Adverse Action Reason Paths straight from active branches?",
    "shortAnswer": "Provides transparent, verifiable rejection factors compliant with banking regulations.",
    "explanation": "Glass-box explainability.",
    "hint": "Audit log from edges.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q5",
    "question": "What flaw occurs if `'New-to-Credit (zero history)'` borrowers are stored as `-1` inside numeric CIBIL?",
    "shortAnswer": "`-1 <= 692.5` quietly lumps zero-history youth with serious `500-score` defaulters!",
    "explanation": "Separate via dedicated binary `Has_History` flag + median/group handling.",
    "hint": "Watch numeric sentinels.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q6",
    "question": "When is `class_weight` or `predict_proba` threshold tuning critical in banking?",
    "shortAnswer": "Whenever false-approval principal loss vastly outweighs false-rejection lost interest.",
    "explanation": "Expected-value optimization beats blind 0.50 accuracy.",
    "hint": "Asymmetric credit cost.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q7",
    "question": "Why engineer `EMI / MonthlyIncome` ratio beforehand for retail loans?",
    "shortAnswer": "Axis-aligned splits cannot cleanly test tilted diagonals `EMI <= 0.4 * Income` in 1 cut unless ratio exists explicitly!",
    "explanation": "Feature engineering makes shallow trees dramatically sharper.",
    "hint": "Diagonal ratio shortcut.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q8",
    "question": "Why strip customer name, phone, and pincode before credit fitting?",
    "shortAnswer": "Removes high-cardinality identifiers & protects fair lending compliance cleanly.",
    "explanation": "Ethical + variance control.",
    "hint": "Drop PII/keys.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q9",
    "question": "If a bank adds a 3rd category `Employment = {Salaried, Business, Contract}`, how do we encode safely for `sklearn`?",
    "shortAnswer": "Use `OneHotEncoder` (`3 binary columns`) rather than integer `{1, 2, 3}` so CART doesn't invent false numeric ordering!",
    "explanation": "Nominal categories need one-hot or target awareness.",
    "hint": "Avoid artificial 1<2<3 rank.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q10",
    "question": "Compare `Gini` vs `Entropy` on our Loan dataset.",
    "shortAnswer": "Both uncover `CIBIL` -> `Income / Collateral` identically cleanly.",
    "explanation": "Strong unambiguous pattern.",
    "hint": "Clear splits agree.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q11",
    "question": "What depth was required in Topic 14 to classify ALL 13 loan patterns 100% cleanly?",
    "shortAnswer": "`Max Depth = 2` (`Root CIBIL` -> `2 Internal nodes: Collateral & Income`) -> `4` exact Leaves!",
    "explanation": "Remarkably concise policy table.",
    "hint": "Only 2 edges deep!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q12",
    "question": "Verify graph identities on our Loan tree (`1` Root + `2` Internal -> `4` Leaves):",
    "shortAnswer": "`Splits = 3`, `Leaves = 3 + 1 = 4`, `Total Nodes = 7`, `Branches = 6`!",
    "explanation": "Balanced binary depth 2 tree (`2^2 = 4 leaves`).",
    "hint": "Full depth-2 binary tree.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q13",
    "question": "In real noisy bank portfolios (`N = 50,000`), should you fit with `max_depth=None, min_samples_leaf=1`?",
    "shortAnswer": "NEVER—memorizes noisy idiosyncratic applications; always tune `max_depth`, `min_samples_leaf >= 50`, or `ccp_alpha` on CV!",
    "explanation": "Protects generalization across quarters.",
    "hint": "Constrain large banks.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q14",
    "question": "Why avoid trusting `accuracy` alone on historical loan data where `95%` repaid and `5%` defaulted?",
    "shortAnswer": "Predicting ALL `APPROVE` scores `95%` accuracy while losing bank capital via `0%` default recall!",
    "explanation": "Inspect ROC-AUC, Recall on Defaults, & Expected Value.",
    "hint": "Class imbalance alarm.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q15",
    "question": "What happens at `CIBIL == 700` if training learned threshold `<= 692.5` (`midpoint between 670 and 715`)?",
    "shortAnswer": "Since `700 > 692.5`, routes cleanly down `Right (Prime)` branch!",
    "explanation": "Midpoints cleanly place intermediate unseen values.",
    "hint": "Midpoint sits safely between samples.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q16",
    "question": "Could adding `YearsAtCurrentJob` improve Path 2 (`Low Income Prime`) decisions cleanly?",
    "shortAnswer": "Yes—separating steady tenured staff from brand-new probation hires resolves marginal EMI capacity!",
    "explanation": "Rich domain covariates refine border leaves.",
    "hint": "Extra stability axis.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q17",
    "question": "How does `RandomForestClassifier` behave compared to this single Loan Tree?",
    "shortAnswer": "Higher default detection AUC out-of-sample, though loses 1-page printable single-policy simplicity!",
    "explanation": "SHAP/LIME recovers per-applicant reason codes for ensembles.",
    "hint": "Ensemble AUC vs single rule clarity.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q18",
    "question": "What if an applicant earns `₹50,00,000/month` (`far past training max ₹95,000`) with `CIBIL 760`?",
    "shortAnswer": "Routes cleanly down `CIBIL > 692.5 -> Income > 33,500 -> APPROVE` without numeric overflow!",
    "explanation": "Threshold clamping handles extreme upper values gracefully (`contrast linear instability if polynomial!`).",
    "hint": "Safe upper clamping.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q19",
    "question": "Does multiplying Income (`Rs -> USD`) alter who gets approved?",
    "shortAnswer": "Not at all (`splits merely rescale thresholds equivalently`).",
    "explanation": "Currency-scale invariant.",
    "hint": "Threshold scales trivially.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q20",
    "question": "If historical training data contained unfair bias rejecting one locality systematically, will CART copy it?",
    "shortAnswer": "Yes—supervised trees learn whatever biases exist in `y_true` & `X` unless audited and scrubbed beforehand!",
    "explanation": "Garbage/bias in -> bias out.",
    "hint": "Audit training fairness.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q21",
    "question": "How many leaves predict `APPROVE` vs `DECLINE` in our Depth-2 Loan tree?",
    "shortAnswer": "`2` APPROVE leaves (`Prime+Income`, `Sub-prime+Collateral`) and `2` DECLINE leaves!",
    "explanation": "Balanced 2-vs-2 outcome map.",
    "hint": "Symmetrical paths.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q22",
    "question": "Why track default drift quarterly after shipping a Loan tree?",
    "shortAnswer": "Macroeconomic shifts (`inflation, interest hikes`) alter real default rates inside fixed leaves (`Calibration drift!`).",
    "explanation": "Monitor real realized leaf default % continuously.",
    "hint": "Re-calibrate leaf odds.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q23",
    "question": "Check Gini of `13` loan apps (`7 REPAID, 6 DEFAULT`): exact binary value?",
    "shortAnswer": "`1 - ((7/13)^2 + (6/13)^2) = 1 - (49+36)/169 = 84/169 ≈ 0.497` (`almost max 0.50!`).",
    "explanation": "Near even balance makes Root choice crucial.",
    "hint": "`~0.50` start.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q24",
    "question": "In compliance audits, why print leaf denominator `(e.g. 4/4 safe vs 3/3 secured)` alongside `APPROVE`?",
    "shortAnswer": "Demonstrates exact empirical proof volume behind each rule tier.",
    "explanation": "Shows evidence weight.",
    "hint": "Count backing decision.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  },
  {
    "id": "dt-t14-q25",
    "question": "One-line takeaway from Worked Example 2?",
    "shortAnswer": "Mixed-scale bank underwriting (`CIBIL, ₹ Income, Collateral`) becomes transparent, cost-tunable, and regulator-ready in 2 clean splits!",
    "explanation": "Industry flagship use case for trees.",
    "hint": "Scale-free + explainable.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Loan Approval Tree"
  }
];

export default questions;
