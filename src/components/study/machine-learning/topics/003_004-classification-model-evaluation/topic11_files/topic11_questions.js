/**
 * Topic 11: Sensitivity and specificity (basic idea)
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t11-q1",
    "question": "Define Sensitivity and Specificity side by side.",
    "shortAnswer": "Sensitivity = `TP/(TP+FN)` (detecting true positives); Specificity = `TN/(TN+FP)` (clearing true negatives).",
    "explanation": "Row-wise ground-truth rates.",
    "hint": "TPR and TNR!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q2",
    "question": "In scikit-learn's `classification_report()`, where do Sensitivity and Specificity appear automatically?",
    "shortAnswer": "Row `'1'` recall = Sensitivity; Row `'0'` recall = Specificity!",
    "explanation": "Recall evaluated on Negative class equals Specificity.",
    "hint": "Recall of class 1 & class 0!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q3",
    "question": "State exact coordinates plotted by ROC curves.",
    "shortAnswer": "Y-axis = Sensitivity (`TPR`); X-axis = `1 − Specificity` (`FPR`).",
    "explanation": "Top-left corner `(0, 1)` = 100% both.",
    "hint": "TPR vs FPR!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q4",
    "question": "Calculate Youden's J if `Sensitivity = 0.88` and `Specificity = 0.82`.",
    "shortAnswer": "`J = 0.88 + 0.82 − 1 = 0.70`.",
    "explanation": "Measures vertical margin above chance diagonal.",
    "hint": "Sens + Spec - 1!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q5",
    "question": "What is `Youden's J` for a completely random 50/50 coin-flip classifier?",
    "shortAnswer": "`0.5 + 0.5 − 1 = 0.0` (or `0.0 + 1.0 − 1 = 0.0` for constant always-0 dummy!).",
    "explanation": "Zero diagnostic lift above diagonal.",
    "hint": "Random diagonal -> J = 0!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q6",
    "question": "Contrast biometric `FAR` and `FRR` with `Sensitivity` and `Specificity`.",
    "shortAnswer": "`FAR (False Accept Rate) = 1 − Specificity = FPR`; `FRR (False Reject Rate) = 1 − Sensitivity = FNR`.",
    "explanation": "Security naming of error complements.",
    "hint": "FRR misses true user; FAR admits impostor!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q7",
    "question": "Why are Sensitivity & Specificity invariant across regions with different infection rates?",
    "shortAnswer": "Each divides strictly inside its own fixed Actual population (`Sick` vs `Healthy`), cancelling base-rate ratio `P(Sick)`!",
    "explanation": "Unlike PPV/Precision, which depends sharply on prevalence.",
    "hint": "Conditions on Actual truth!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q8",
    "question": "How does Likelihood Ratio (`LR+`) bridge Topic 11 back to Naive Bayes (`Topic 0`)?",
    "shortAnswer": "`LR+ = Sensitivity / (1 − Specificity)` multiplies Prior Odds directly to yield Posterior Odds!",
    "explanation": "Unified probabilistic interpretation.",
    "hint": "Sens / FPR!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q9",
    "question": "Explain clinical mnemonics `SnNOut` vs `SpPIn`.",
    "shortAnswer": "`SnNOut`: high **Sn** (Sensitivity) -> **N**egative result rules **Out** disease; `SpPIn`: high **Sp** (Specificity) -> **P**ositive rules **In** disease.",
    "explanation": "Widely used hospital screening logic.",
    "hint": "High Sens checks safety; high Spec confirms positive!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q10",
    "question": "Compute `Specificity` if `FPR = 0.07`.",
    "shortAnswer": "`1 − 0.07 = 0.93 (93.0%)`.",
    "explanation": "Always sum to 1 along healthy row.",
    "hint": "1 - FPR.",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q11",
    "question": "Can raising threshold `τ` increase BOTH Sensitivity AND Specificity simultaneously?",
    "shortAnswer": "No — on a fixed classifier, raising `τ` increases Specificity while dropping (or keeping equal) Sensitivity!",
    "explanation": "Strict trade-off along ROC curve.",
    "hint": "Opposite directions under fixed model!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q12",
    "question": "What ROC-AUC value indicates completely random ranking, and what indicates 100% perfect separation?",
    "shortAnswer": "`0.50` = random guessing; `1.00` = perfect separation across all thresholds.",
    "explanation": "Probabilistic interpretation: probability random positive outscores random negative.",
    "hint": "0.5 random -> 1.0 ideal!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q13",
    "question": "Why should students NEVER look only at `Specificity = 99%` on `0.1%` fraud data?",
    "shortAnswer": "`1%` FPR across 99,900 negatives triggers 999 false alarms against ~100 frauds (`Precision = 9%`)!",
    "explanation": "Inspect PR curves alongside Specificity.",
    "hint": "Check Precision/FP count too!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q14",
    "question": "Verify `Balanced Accuracy = (Sens + Spec) / 2` when `Sens = 0.94, Spec = 0.76`.",
    "shortAnswer": "`(0.94 + 0.76)/2 = 0.85 (85.0%)`.",
    "explanation": "Notice `J = 0.70`, and `BalAcc = (J + 1)/2 = 0.85`!",
    "hint": "Midpoint = 0.85.",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q15",
    "question": "If `Sensitivity = 0.80`, `TP = 64`, find `FN`.",
    "shortAnswer": "`64 / 0.80 = 80` total Positives -> `FN = 80 - 64 = 16`.",
    "explanation": "Clean row check.",
    "hint": "16 missed.",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q16",
    "question": "If `Specificity = 0.95`, `FP = 10`, find `TN`.",
    "shortAnswer": "`FPR = 0.05 = 10 / N_neg => N_neg = 200 => TN = 190`.",
    "explanation": "190/200 = 0.95.",
    "hint": "FP is 5% -> total Neg = 200.",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q17",
    "question": "When is a two-step Screen (`High Sens`) -> Confirm (`High Spec`) medical pipeline deployed?",
    "shortAnswer": "When screening tools are cheap/fast and confirmatory tests are expensive/invasive (e.g. rapid test -> PCR/biopsy).",
    "explanation": "Cuts both FN misses AND unnecessary surgeries.",
    "hint": "Cheap net first, strict filter second!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q18",
    "question": "Does swapping Positive (`1`) and Negative (`0`) labels swap `Sensitivity` and `Specificity` identically?",
    "shortAnswer": "Yes! Class 1 Recall becomes Class 0 Recall (`Specificity`) and vice-versa.",
    "explanation": "Symmetric pair across the two rows!",
    "hint": "Swap 0<->1 swaps Sens <-> Spec!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q19",
    "question": "Wait — does `Balanced Accuracy` change when swapping `0` and `1`?",
    "shortAnswer": "No! Because `(Sens + Spec)/2 == (Spec + Sens)/2`!",
    "explanation": "Fully symmetric!",
    "hint": "Balanced Accuracy stays unchanged!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q20",
    "question": "What geometric area represents `ROC-AUC` if plotted from `X = FPR` (`0..1`) vs `Y = Sensitivity` (`0..1`)?",
    "shortAnswer": "Total area beneath the ROC curve (integral `∫_0^1 TPR d(FPR)`).",
    "explanation": "Measures ranking power across every threshold τ.",
    "hint": "Area under Sensitivity vs FPR curve!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q21",
    "question": "How do you compute `Specificity` cleanly in sklearn `make_scorer`?",
    "shortAnswer": "`make_scorer(recall_score, pos_label=0)`!",
    "explanation": "Zero custom code needed!",
    "hint": "Specificity == recall_score(pos_label=0)!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q22",
    "question": "What triggers `ROC-AUC < 0.50` (e.g., `0.15`) cleanly?",
    "shortAnswer": "Inverted class probabilities (`1 - p` was scored instead of `p`)—flipping predictions jumps AUC from `0.15` straight to `0.85`!",
    "explanation": "Classic sign-inversion debugging sign.",
    "hint": "Sub-0.5 AUC means inverted probabilities!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q23",
    "question": "Why does `Youden's J` fail if `FN` costs 20× more than `FP`?",
    "shortAnswer": "Youden's J weights +1 Sensitivity and +1 Specificity identically; weighted J uses cost ratios instead.",
    "explanation": "Match threshold rule to real cost matrix.",
    "hint": "Youden assumes equal cost weighting!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q24",
    "question": "Check: `(Actual=1: 40 TP, 10 FN)` & `(Actual=0: 40 TN, 10 FP)`. Compare `Accuracy, Precision, Recall, Specificity, F1`.",
    "shortAnswer": "All five equal `80.0%` identically (`40/50`) because both classes AND both error cells balance!",
    "explanation": "Symmetric reference case.",
    "hint": "Symmetric counts unify all five at 80%!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "eval-t11-q25",
    "question": "Link Topic 11 smoothly into Topic 12 (Class Imbalance).",
    "shortAnswer": "Topic 12 reveals why Precision & Accuracy break sharply under 1:99 skew while Sensitivity, Specificity, PR-AUC, F1, and resampling guide honest imbalanced modeling.",
    "explanation": "Applies full metric taxonomy to skewed worlds.",
    "hint": "Imbalanced data breaks naive metrics!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  }
];

export default questions;
