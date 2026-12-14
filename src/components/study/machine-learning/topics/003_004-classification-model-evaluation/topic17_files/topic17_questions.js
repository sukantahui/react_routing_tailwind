/**
 * Topic 17: Worked Example 4: Calculating recall
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t17-q1",
    "question": "Calculate Positive Recall and Miss Rate (`FNR`) for `[[TN=45, FP=10], [FN=5, TP=40]]`.",
    "shortAnswer": "Recall = `40/(40+5) = 88.89%`; `FNR = 5/45 = 11.11%`.",
    "explanation": "Read horizontally across Row 1 (`Actual = 1`).",
    "hint": "40 / 45!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q2",
    "question": "Compute `Specificity` (`Class 0 Recall`) and `FPR` for that same matrix.",
    "shortAnswer": "Specificity = `45/(45+10) = 81.82%`; `FPR = 10/55 = 18.18%`.",
    "explanation": "Read horizontally across Row 0 (`Actual = 0`).",
    "hint": "45 / 55!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q3",
    "question": "Prove in 1 line why `Weighted Recall` ALWAYS equals `Overall Accuracy` in single-label multi-class classification.",
    "shortAnswer": "`Σ_i (RowSum_i / N) × (CM[i,i] / RowSum_i)` cancels `RowSum_i` leaving `Σ_i CM[i,i] / N = Accuracy`!",
    "explanation": "Exact algebraic cancellation.",
    "hint": "RowSum_i cancels cleanly!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q4",
    "question": "In the 3×3 matrix with row recalls `[20/23, 12/15, 18/22]`, compute `Macro-Recall`.",
    "shortAnswer": "`(0.8696 + 0.8000 + 0.8182) / 3 = 82.93%` (`= Balanced Accuracy`).",
    "explanation": "Unweighted average across rows.",
    "hint": "Macro-Recall == Balanced Accuracy!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q5",
    "question": "Compare Recall (`88.89%`) vs Precision (`80.0%`) on `[[45, 10], [5, 40]]`. Which error count (`FP` vs `FN`) is larger?",
    "shortAnswer": "`FP = 10 > FN = 5`, so False Alarms pull Precision (`80%`) lower than Recall (`88.89%`)!",
    "explanation": "Larger error count pulls down its metric.",
    "hint": "Compare FP vs FN directly!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q6",
    "question": "Notice: whenever `FP < FN`, is Precision higher than Recall or vice-versa?",
    "shortAnswer": "`TP/(TP+FP) > TP/(TP+FN)` -> **Precision is HIGHER than Recall**!",
    "explanation": "Smaller denominator makes larger fraction!",
    "hint": "Smaller error -> higher metric!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q7",
    "question": "On raw arrays `yt = [1, 1, 0, 1, 0, 1]`, `yp = [1, 0, 1, 1, 0, 0]`, compute Recall cleanly.",
    "shortAnswer": "Look strictly at indices where `yt == 1` (`idx 0, 1, 3, 5` -> 4 total): `yp` caught `2` (`idx 0, 3`), so `Recall = 2/4 = 50.0%`.",
    "explanation": "Ignore indices where `yt == 0`.",
    "hint": "Filter on `yt == 1`!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q8",
    "question": "In that same raw array, compute Precision cleanly and compare!",
    "shortAnswer": "`yp == 1` occurs 3 times (`idx 0, 2, 3`), 2 right -> `Precision = 2/3 = 66.7%` vs `Recall = 50.0%` (`FP=1 < FN=2`)!",
    "explanation": "Matches smaller FP rule cleanly.",
    "hint": "Filter on `yp == 1` for Prec!",
    "level": "Basic",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q9",
    "question": "What happens if `Recall = 0.0%` (`TP = 0, FN = 12`) while `FP = 0, TN = 88`?",
    "shortAnswer": "Model missed 100% of real positives (dummy negative predictor).",
    "explanation": "88% Accuracy masks total 0% Recall failure.",
    "hint": "Check TP = 0!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q10",
    "question": "Calculate `TP` and `FN` given `Recall = 0.85` and `Actual_Pos = 120`.",
    "shortAnswer": "`TP = 0.85 × 120 = 102`; `FN = 120 − 102 = 18`.",
    "explanation": "Quick percentage recovery.",
    "hint": "102 + 18 = 120.",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q11",
    "question": "In Pos-First layout `[[TP=40, FN=5], [FP=10, TN=45]]` (`Actual=Row`), which row computes Recall?",
    "shortAnswer": "Top Row (`Actual = Pos`): `40 / (40 + 5) = 88.89%`!",
    "explanation": "Always read along `Actual = Pos` slice.",
    "hint": "Follow `Actual = Pos`!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q12",
    "question": "What does `recall_score(yt, yp, average=None)` output?",
    "shortAnswer": "NumPy array `[Specificity (Recall of 0), Sensitivity (Recall of 1)]`!",
    "explanation": "Both row recalls side-by-side.",
    "hint": "Array `[TNR, TPR]`!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q13",
    "question": "How does lowering cutoff `τ` affect Row 1 vs Row 0?",
    "shortAnswer": "Moves entries rightwards in BOTH rows (`FN -> TP` raises Recall; `TN -> FP` lowers Specificity).",
    "explanation": "Simultaneous shift across thresholds.",
    "hint": "Both Predicted=1 counts rise!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q14",
    "question": "If a screening model wants `FNR <= 5%`, what minimum `Recall` MUST it achieve?",
    "shortAnswer": "`Recall >= 95.0%` (`1 - 0.05`).",
    "explanation": "Target safety floor.",
    "hint": "1 - 5% = 95%.",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q15",
    "question": "Verify `Specificity = 81.82%` implies `FPR = ?`.",
    "shortAnswer": "`100% − 81.82% = 18.18%` (`10 / 55`).",
    "explanation": "Row 0 complement.",
    "hint": "1 - Spec.",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q16",
    "question": "Can increasing `Actual Negatives` (`TN: 45 -> 4500`, `FP: 10 -> 1000`, constant `18.18% FPR`) change `Recall`?",
    "shortAnswer": "No! Recall stays `40 / 45 = 88.89%` cleanly while Precision collapses (`40/1040 = 3.8%`)!",
    "explanation": "Shows Recall invariance to negative growth.",
    "hint": "Recall depends only on Row 1!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q17",
    "question": "In search ranking (`Top 20`), there are `50` relevant docs in total and Top 20 includes `15` relevant ones. Compute `Precision@20` and `Recall@20`.",
    "shortAnswer": "`Precision@20 = 15/20 = 75.0%`; `Recall@20 = 15/50 = 30.0%`.",
    "explanation": "Clean ranking comparison.",
    "hint": "15/20 vs 15/50.",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q18",
    "question": "What happens if someone writes `Recall = TP / (TP + FP)` on an exam sheet?",
    "shortAnswer": "They wrote **Precision** instead of Recall—costing full metric marks!",
    "explanation": "Remember: **R**ecall = **R**eal positives (`TP+FN`)!",
    "hint": "P->Pred, R->Real!",
    "level": "Intermediate",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q19",
    "question": "Verify `Balanced Accuracy` on Case A (`TPR = 88.89%, TNR = 81.82%`).",
    "shortAnswer": "`(88.89 + 81.82) / 2 = 85.35%`.",
    "explanation": "Matches Topic 15 value identically!",
    "hint": "Midpoint = 85.35%.",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q20",
    "question": "When is `FPR` called `'Fall-Out'` cleanly in text retrieval?",
    "shortAnswer": "Fraction of non-relevant documents mistakenly retrieved (`FP / (TN + FP)`).",
    "explanation": "Classic IR synonym for `1 - Specificity`.",
    "hint": "Fall-Out = FPR.",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q21",
    "question": "Compute `FN` if `Recall = 75%` and `TP = 45`.",
    "shortAnswer": "`45 / 0.75 = 60` total actual positives -> `FN = 60 − 45 = 15`.",
    "explanation": "TP is 3 quarters -> FN is 1 quarter (`15`).",
    "hint": "45 + 15 = 60.",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q22",
    "question": "Why does `StratifiedKFold` prevent distorted Recall variance across tiny validation folds?",
    "shortAnswer": "Guarantees constant `TP + FN` denominator across every fold instead of varying from 2 to 9 randomly.",
    "explanation": "Stabilizes Recall SD across CV splits.",
    "hint": "Stable Actual-Pos count per fold!",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q23",
    "question": "Does `Recall` care whether probabilities were `0.51` or `0.99` once predicted `1`?",
    "shortAnswer": "No — Recall only checks binary side of threshold `τ` (`0` vs `1`).",
    "explanation": "Check Log-Loss / AUC for confidence quality.",
    "hint": "Thresholded metric.",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q24",
    "question": "Wait — if `Precision = 80.0%` (Topic 16) and `Recall = 88.89%` (Topic 17), why can't their average be `(80 + 88.89)/2 = 84.44%`?",
    "shortAnswer": "Rates sharing a numerator (`TP`) combine via **Harmonic Mean (`F1 = 84.21%`)**, NOT Arithmetic Mean (`84.44%`)—calculated directly in Topic 18!",
    "explanation": "Always `HM <= AM` (`84.21% < 84.44%`).",
    "hint": "Enter Topic 18 Harmonic F1!",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  },
  {
    "id": "eval-t17-q25",
    "question": "Bridge Topic 17 cleanly to Topic 18 (Worked F1-Score).",
    "shortAnswer": "Topic 18 unifies Topic 16 (`Precision = 80.0%`) and Topic 17 (`Recall = 88.89%`) via `2·P·R / (P+R)` AND verifies exact equality with `2·TP / (2·TP + FP + FN) = 80/95 = 84.21%`!",
    "explanation": "Completes the single-matrix worked quartet (Topics 14–18).",
    "hint": "Prec + Rec -> F1!",
    "level": "Advanced",
    "codeExample": "# Topic 17"
  }
];

export default questions;
