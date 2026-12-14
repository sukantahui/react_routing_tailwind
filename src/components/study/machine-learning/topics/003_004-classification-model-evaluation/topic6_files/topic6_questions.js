/**
 * Topic 6: False Negative
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t6-q1",
    "question": "Define False Negative (FN) clearly.",
    "shortAnswer": "Reality is Positive (`Actual = 1`) yet the classifier predicts Negative (`Predicted = 0`), missing the target event.",
    "explanation": "Type II Error / Silent Miss.",
    "hint": "Actual=1 & Pred=0!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q2",
    "question": "Using Sukanta Hui's decoder trick, parse the phrase `'False Negative'`.",
    "shortAnswer": "Second word (`Negative`) = model predicted `0`; first word (`False`) = that prediction was wrong (`Actual=1`)!",
    "explanation": "Works identically for all four quadrants.",
    "hint": "Predicted Negative, wrongly!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q3",
    "question": "Compute `Miss Rate (FNR)` if `Recall = 0.87`.",
    "shortAnswer": "`FNR = 1 − 0.87 = 0.13 (13.0%)`.",
    "explanation": "Recall + FNR = 100% along Row 1.",
    "hint": "1 - Recall!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q4",
    "question": "Where sits `FN` inside default sklearn `confusion_matrix` `[[TN, FP], [FN, TP]]`?",
    "shortAnswer": "`cm[1, 0]` (bottom-left cell).",
    "explanation": "Actual=1 row, Pred=0 column.",
    "hint": "Bottom-left `[1,0]`!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q5",
    "question": "Why are False Negatives more dangerous than False Positives in Oncology screening?",
    "shortAnswer": "Missing an active tumor denies urgent early therapy, risking patient survival.",
    "explanation": "Asymmetric life-safety cost.",
    "hint": "Delayed diagnosis risk!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q6",
    "question": "Compare `FNR` with `FOR` (False Omission Rate).",
    "shortAnswer": "`FNR = FN / (TP + FN)` (missed share of ALL sick people); `FOR = FN / (TN + FN)` (sick share among people told `'Healthy'`).",
    "explanation": "Row 1 ratio vs Column 0 ratio.",
    "hint": "1 - Recall vs 1 - NPV!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q7",
    "question": "Which F-beta metric weights eliminating `FN` twice as heavily as eliminating `FP`?",
    "shortAnswer": "`F2` score (`beta = 2`).",
    "explanation": "`F2 = 5·P·R / (4·P + R)`.",
    "hint": "beta > 1 prioritizes Recall (cutting FN)!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q8",
    "question": "Suppose a 300-row validation set has `40` Actual frauds and `Recall = 0.75`. Find exact `TP` and `FN` counts.",
    "shortAnswer": "`TP = 0.75 × 40 = 30`; `FN = 40 − 30 = 10`.",
    "explanation": "TP + FN = 40.",
    "hint": "25% missed of 40 = 10.",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q9",
    "question": "How does `class_weight='balanced'` in `LogisticRegression` shrink `FN` on 5%-positive data?",
    "shortAnswer": "Multiplies gradient penalty of missing rare `1` examples ~19× upward compared to missing `0`.",
    "explanation": "Shifts boundary aggressively away from positive cluster.",
    "hint": "Higher penalty for rare class mistakes!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q10",
    "question": "Does lowering threshold `τ` to `0.01` always lower `FN` down near `0`—and why don't we always do that?",
    "shortAnswer": "Yes `FN -> 0`, yet `FP` skyrockets toward 100% of negatives, destroying Precision and triggering severe alert fatigue!",
    "explanation": "Every threshold choice trades FN against FP.",
    "hint": "Extreme threshold kills Precision!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q11",
    "question": "What triggers `FN` overload when training an uncalibrated classifier on imbalanced data with default `τ = 0.50`?",
    "shortAnswer": "Raw `P(1|x)` rarely exceeds `0.50` when base prior `P(1) = 0.02`, causing model to predict `0` almost everywhere!",
    "explanation": "Lowering τ restores sensitivity without touching model structure.",
    "hint": "Base prior pulls predictions under 0.50!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q12",
    "question": "Why are False Negatives often discovered slowly during live ML monitoring?",
    "shortAnswer": "Predictions labeled `'0'` are normally waived through automatically without human audit, hiding misses until fraud disputes or hospital readmissions occur.",
    "explanation": "Silent errors escape user friction queues.",
    "hint": "Passed-through failures draw zero immediate alerts!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q13",
    "question": "In a 3×3 matrix (`Ham, Promo, Spam`, rows=Actual), how do you calculate `FN` for Class `'Spam'`?",
    "shortAnswer": "Sum the `'Spam'` Actual ROW excluding diagonal `CM[Spam, Spam]`: `CM[Spam, Ham] + CM[Spam, Promo]`.",
    "explanation": "Real Spam items misrouted elsewhere.",
    "hint": "Actual row minus diagonal!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q14",
    "question": "Check `NumPy` boolean expression counting False Negatives.",
    "shortAnswer": "`int(np.sum((y_true == 1) & (y_pred == 0)))`.",
    "explanation": "Matches Actual 1 predicted 0.",
    "hint": "Actual=1 & Pred=0!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q15",
    "question": "If `FN = 0` and `TP = 50`, compute `Recall`, `FNR`, and can we already conclude Precision is `100%`?",
    "shortAnswer": "`Recall = 100%`, `FNR = 0%`—WAIT: we CANNOT know Precision without checking `FP`!",
    "explanation": "Zero FN says nothing about FP count.",
    "hint": "Need FP to know Precision!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q16",
    "question": "Why should teams audit the lowest-probability False Negatives (`min(probs[y_true==1])`)?",
    "shortAnswer": "Pinpoints blind spots where confident predictions (`p=0.04`) completely missed genuine positives (`y_true=1`).",
    "explanation": "Guides targeted new feature discovery.",
    "hint": "Confident misses expose missing features!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q17",
    "question": "When can `SMOTE` oversampling in training help reduce `FN`?",
    "shortAnswer": "Generates synthetic minority examples inside training folds so decision boundaries don't shrink away from sparse positive regions (fit strictly inside CV!).",
    "explanation": "Always pair with pipeline leak protection.",
    "hint": "Fit SMOTE strictly on train fold ONLY!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q18",
    "question": "Notice: `TP = 20, FN = 5, FP = 15, TN = 160`. Check `Actual Positives` and `Miss Rate`.",
    "shortAnswer": "Actual Positives = `25`; `Miss Rate = 5 / 25 = 20.0%`.",
    "explanation": "Clean row 1 split.",
    "hint": "5 / 25.",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q19",
    "question": "If a medical rapid screen misses 10% of cases (`FNR=0.10`), what happens when two independent tests run and flag if EITHER is positive?",
    "shortAnswer": "Joint miss rate plunges to `0.10 × 0.10 = 0.01 (1.0%)`—boosting combined Sensitivity to `99%`!",
    "explanation": "OR-gate pairing slashes False Negatives drastically!",
    "hint": "Missing both independent screens = 0.1 × 0.1!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q20",
    "question": "Why does `AND`-gating two tests instead increase `FN` while slashing `FP`?",
    "shortAnswer": "Requiring both tests positive cuts false alarms (`FPR × FPR`), yet missing EITHER test creates a False Negative (`Recall` drops).",
    "explanation": "Classic engineering OR-gate (cut FN) vs AND-gate (cut FP).",
    "hint": "OR cuts FN; AND cuts FP!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q21",
    "question": "Can `Cost(Total)` still favor tolerating a few `FN` if `FP` check costs ₹10,000 and `FN` costs ₹200?",
    "shortAnswer": "Yes! Always compute `FP×Cost_FP + FN×Cost_FN` objectively from domain economics rather than dogmatically always fearing FN.",
    "explanation": "Spam filtering & luxury concierge blocking put FP cost above FN cost.",
    "hint": "Let real domain costs decide!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q22",
    "question": "In sklearn, what parameter to `make_scorer` creates an F2 cross-validation optimizer?",
    "shortAnswer": "`make_scorer(fbeta_score, beta=2)` passed to `GridSearchCV(..., scoring=...)`.",
    "explanation": "Automates tuning directly toward cutting False Negatives.",
    "hint": "`fbeta_score` with `beta=2`!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q23",
    "question": "If `NPV = 0.96`, what is the `False Omission Rate (FOR)`?",
    "shortAnswer": "`1 − 0.96 = 0.04 (4.0%)`.",
    "explanation": "4% of negatively cleared instances were actually Positive.",
    "hint": "FOR = 1 - NPV!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q24",
    "question": "How does Topic 6 wrap up the four matrix quadrants before Topic 7+ derived ratios?",
    "shortAnswer": "Mastering `TP, TN, FP, FN` locks down exact numerator/denominator intuition for Accuracy (Topic 7), Precision (Topic 8), Recall (Topic 9), F1 (Topic 10), and Sensitivity/Specificity (Topic 11).",
    "explanation": "All derived ratios assemble cleanly from these 4 atoms.",
    "hint": "4 Atoms -> All Classification Metrics!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "eval-t6-q25",
    "question": "Spot one fatal error when copying matrix numbers in exams: `[[40, 12], [8, 40]]` (`rows=Actual [0,1]`). State FP and FN.",
    "shortAnswer": "`FP = 12` (Actual 0 predicted 1), `FN = 8` (Actual 1 predicted 0)—never confuse row `[0,1]` with `[1,0]`!",
    "explanation": "Double-check layout every single time.",
    "hint": "cm[0,1]=FP; cm[1,0]=FN.",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  }
];

export default questions;
