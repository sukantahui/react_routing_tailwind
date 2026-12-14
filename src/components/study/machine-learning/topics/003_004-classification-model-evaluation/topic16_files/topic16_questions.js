/**
 * Topic 16: Worked Example 3: Calculating precision
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t16-q1",
    "question": "Calculate Precision and FDR for `[[TN=45, FP=10], [FN=5, TP=40]]`.",
    "shortAnswer": "Precision = `40/(40+10) = 80.0%`; `FDR = 10/50 = 20.0%`.",
    "explanation": "Read down Predicted Positive column.",
    "hint": "40/50.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q2",
    "question": "In that same matrix, compute `NPV` (`Class 0 Precision`).",
    "shortAnswer": "`45 / (45 + 5) = 45 / 50 = 90.0%`.",
    "explanation": "Read down Predicted Negative column.",
    "hint": "45/50.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q3",
    "question": "Why do `Precision = 80%` and `NPV = 90%` add up to `170%` cleanly without any paradox?",
    "shortAnswer": "They condition on TWO disjoint columns (`Pred=1` vs `Pred=0`), each independently normalized to 100%.",
    "explanation": "Two separate column slices!",
    "hint": "Check column sums independently!",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q4",
    "question": "In the 3×3 matrix (`Ham Col=24, diag=20`, `Promo Col=16, diag=12`, `Spam Col=20, diag=18`), compute Macro-Precision.",
    "shortAnswer": "`(20/24 + 12/16 + 18/20) / 3 = (0.8333 + 0.7500 + 0.9000)/3 = 82.78%`.",
    "explanation": "Equal average across all three classes.",
    "hint": "Unweighted column average.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q5",
    "question": "If raising cutoff `τ` drops `TP` from `40` to `36` while slicing `FP` from `10` down to `2`, compute new Precision.",
    "shortAnswer": "`36 / (36 + 2) = 36 / 38 = 94.74%` (`+14.74%` Precision jump!).",
    "explanation": "Standard high-precision filtering trade-off.",
    "hint": "36 / 38.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q6",
    "question": "What happens if `Pred Positive` column has `TP = 0, FP = 12`?",
    "shortAnswer": "Precision = `0 / 12 = 0.0%`; `FDR = 100.0%`.",
    "explanation": "Every single alarm was false!",
    "hint": "Zero true hits among 12 alarms.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q7",
    "question": "Explain why adding `TN` from 45 to 450 does NOT alter Precision.",
    "shortAnswer": "TN sits inside Column 0 (`Predicted=0`), completely outside Column 1 (`Predicted=1`).",
    "explanation": "Column 1 denominator uses strictly `TP+FP`.",
    "hint": "TN sits in other column!",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q8",
    "question": "If `Precision = 0.75` and `TP + FP = 80`, find `TP` and `FP`.",
    "shortAnswer": "`TP = 0.75 × 80 = 60`; `FP = 80 − 60 = 20`.",
    "explanation": "Clean reverse recovery.",
    "hint": "60 TP + 20 FP = 80.",
    "level": "Basic",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q9",
    "question": "If `Precision = 0.80` and `TP = 32`, find `FP`.",
    "shortAnswer": "`32 / (32 + FP) = 0.80 => 32 + FP = 40 => FP = 8`.",
    "explanation": "Total alarms = 40 -> 8 false alarms.",
    "hint": "32/0.8 = 40.",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q10",
    "question": "In Pos-First matrix `[[TP=40, FN=5], [FP=10, TN=45]]` (`Actual=Row, Pred=Col`), which column computes Precision?",
    "shortAnswer": "The LEFT column (`Col 0 = Predicted Pos`): `40 / (40 + 10) = 80.0%`!",
    "explanation": "Read axis labels—never memorize right vs left blindly!",
    "hint": "Always follow Predicted=Pos!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q11",
    "question": "Now flip axes: `rows=Predicted [Pos, Neg], cols=Actual [Pos, Neg]`, matrix `[[40, 10], [5, 45]]`. Which line computes Precision?",
    "shortAnswer": "Wait — if `Predicted=Pos` sits horizontally along ROW 0 (`[40, 10]`), Precision reads horizontally along `Predicted=Pos` Row: `40/(40+10) = 80%`!",
    "explanation": "Proves why checking WHICH AXIS is `Predicted` solves ALL textbook conventions effortlessly!",
    "hint": "Always condition on `Predicted=1`!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q12",
    "question": "Compute `Micro Precision` for the 3×3 matrix with diagonals `[20, 12, 18]` out of `N = 60`.",
    "shortAnswer": "`(20 + 12 + 18) / (24 + 16 + 20) = 50 / 60 = 83.33%` (= Accuracy!).",
    "explanation": "Global sum of TPs over total predictions N.",
    "hint": "50 / 60 = Accuracy!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q13",
    "question": "Wait — why did `Macro Precision` (`82.78%`) differ slightly from `Micro Precision` (`83.33%`) above?",
    "shortAnswer": "Because `Promo` had lower precision (`75%`) and fewer actual instances (`15/60=25%`) compared to larger classes (`Ham` 23, `Spam` 22).",
    "explanation": "Macro treats classes evenly; Micro weights by predictions.",
    "hint": "Class size difference.",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q14",
    "question": "What triggers `Precision = 1.0` (100%) on ANY Confusion Matrix?",
    "shortAnswer": "`FP = 0` (`and TP >= 1`)—zero false positive alerts!",
    "explanation": "Top-right cell `cm[0, 1]` must be 0.",
    "hint": "Zero False Positives!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q15",
    "question": "Notice: Can `FP = 0` (`100% Precision`) STILL have horrible model usefulness?",
    "shortAnswer": "Yes if `FN` is huge (`TP=2, FN=98 -> Recall=2%`)!",
    "explanation": "Always verify Topic 17 (Recall) alongside Precision.",
    "hint": "Check FN / Recall!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q16",
    "question": "Verify `Precision` on raw arrays `yt = [1, 1, 0, 0, 1, 0]`, `yp = [1, 0, 1, 0, 1, 0]`.",
    "shortAnswer": "Predicted 1 at idx 0 (`1->TP`), idx 2 (`0->FP`), idx 4 (`1->TP`) -> `TP=2, FP=1` -> `Precision = 2/3 = 66.7%`.",
    "explanation": "Look only at positions where `yp == 1`!",
    "hint": "Filter indices where `yp == 1`!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q17",
    "question": "How does `average_precision_score` relate to Worked Example 3?",
    "shortAnswer": "Computes weighted Precision across ALL thresholds `τ` cleanly (`PR-AUC`), avoiding reliance on one single cutoff!",
    "explanation": "Summarizes entire Precision-Recall curve.",
    "hint": "Threshold-free Precision summary.",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q18",
    "question": "Why should customer-facing dashboards show `Precision = 80%` cleanly as `'4 out of 5 alerts are accurate'`?",
    "shortAnswer": "Frequency phrasing makes conditional `P(Actual=1 | Pred=1)` intuitive to non-technical stakeholders.",
    "explanation": "Great communication habit.",
    "hint": "Natural frequency phrasing!",
    "level": "Intermediate",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q19",
    "question": "If a search engine returns Top 10 matches where 7 are relevant (`Precision@10 = 70%`), did we compute Recall@10 yet?",
    "shortAnswer": "No — we still wouldn't know how many total relevant documents existed unseen beyond Rank 10!",
    "explanation": "Precision@K never needs total DB size; Recall@K does.",
    "hint": "Precision ignores unseen FN!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q20",
    "question": "Check `precision_score(yt, yp, average=None)` in Python.",
    "shortAnswer": "Returns an array `[NPV, Precision_Pos]` (per-class precisions for every label in ascending order).",
    "explanation": "Prints both Class 0 and Class 1 purities together.",
    "hint": "`average=None` emits per-class array!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q21",
    "question": "What happens to `Weighted Precision` if all three classes have identical row support `20, 20, 20`?",
    "shortAnswer": "Weighted Precision equals `Macro Precision` identically (`(1/3)·(P1+P2+P3)`).",
    "explanation": "Equal weights `20/60 = 1/3` simplify to Macro!",
    "hint": "Equal class counts unify Weighted & Macro!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q22",
    "question": "Check: `(TP=40, FP=10)` yields `FDR = 20%`. How much expected waste occurs if 1 manual review costs `₹300` across `500` alerts?",
    "shortAnswer": "`20% × 500 = 100` false alerts × `₹300 = ₹30,000` wasted monthly!",
    "explanation": "Turns FDR cleanly into monthly budget impact.",
    "hint": "Alerts × FDR × Unit Review Cost!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q23",
    "question": "Can `Precision` ever equal `Recall`?",
    "shortAnswer": "Yes — whenever `FP == FN` exactly (`TP/(TP+FP) == TP/(TP+FN)` -> e.g. Topic 14's `[[5,1],[1,5]]` where `FP=FN=1` gave BOTH `83.33%`!).",
    "explanation": "Off-diagonal equality makes Precision == Recall == F1!",
    "hint": "FP == FN => P == R == F1!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q24",
    "question": "Wait — verify that! In `[[5, 1], [1, 5]]`, check Precision, Recall, AND Accuracy!",
    "shortAnswer": "Precision=`5/6=83.33%`, Recall=`5/6=83.33%`, F1=`83.33%`, AND since `TP=TN=5, FP=FN=1`, Accuracy = `10/12 = 83.33%` too!",
    "explanation": "Total matrix symmetry.",
    "hint": "Total symmetry unifies all four metrics!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  },
  {
    "id": "eval-t16-q25",
    "question": "Connect Topic 16 cleanly forward to Topic 17 (Worked Recall).",
    "shortAnswer": "Keeping the exact same matrix `[[45, 10], [5, 40]]`, Topic 17 rotates horizontally along the `Actual = 1` row to compute Recall (`40/45 = 88.89%`) and Specificity (`45/55 = 81.82%`)!",
    "explanation": "Paired Worked Example progression.",
    "hint": "Column 1 -> Row 1!",
    "level": "Advanced",
    "codeExample": "# Topic 16"
  }
];

export default questions;
