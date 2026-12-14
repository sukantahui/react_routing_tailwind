/**
 * Topic 18: Worked Example 5: Calculating F1-score
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t18-q1",
    "question": "Compute exact F1-Score cleanly for `[[45, 10], [5, 40]]` via count shortcut.",
    "shortAnswer": "`(2×40) / (2×40 + 10 + 5) = 80 / 95 = 16 / 19 ≈ 84.21%`.",
    "explanation": "Avoids rounding `40/45 = 0.8888...` early.",
    "hint": "80 / 95.",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q2",
    "question": "Compute F1 from `P = 0.80` and `R = 0.8889` and check why it must stay under `84.44%`.",
    "shortAnswer": "`1.4222 / 1.6889 = 84.21% < 84.44%` because Harmonic Mean <= Arithmetic Mean strictly whenever `P != R`.",
    "explanation": "Sanity check on AM >= HM.",
    "hint": "HM <= AM!",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q3",
    "question": "What triggers `F1 = 1.45` mistake when calculating `2TP / ...`?",
    "shortAnswer": "Forgetting `2` inside denominator (`writing 2*40 / (40 + 10 + 5) = 80/55`)!",
    "explanation": "F1 must NEVER exceed `1.00`!",
    "hint": "Check 2*TP in BOTH top and bottom!",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q4",
    "question": "Verify `F0.5` and `F2` ranking when `Recall (88.9%) > Precision (80.0%)`.",
    "shortAnswer": "`F0.5 (81.63%) < F1 (84.21%) < F2 (86.96%)`.",
    "explanation": "Larger beta pulls score toward Recall.",
    "hint": "Higher beta leans toward Recall!",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q5",
    "question": "In the 3×3 matrix `[Ham, Promo, Spam]` (`F1s = 85.11%, 77.42%, 85.71%`, supports `23, 15, 22`), compute `Macro-F1` vs `Weighted-F1`.",
    "shortAnswer": "Macro = `82.75%`; Weighted = `83.41%`; Micro (`Accuracy`) = `83.33%`.",
    "explanation": "Weighted favors stronger large classes (`Ham` & `Spam`).",
    "hint": "Macro unweighted; Weighted by support.",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q6",
    "question": "If `F1 = 0.75` and `FP = FN`, compute `Precision` and `Recall` immediately!",
    "shortAnswer": "When `FP == FN`, `Precision == Recall == F1 = 0.75 (75.0%)`!",
    "explanation": "Harmonic Mean of equal terms equals the shared term.",
    "hint": "Equal P & R => both equal F1!",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q7",
    "question": "Suppose `F1 = 0.80` and `TP = 40`. Compute exact `FP + FN` error sum!",
    "shortAnswer": "`80 / (80 + E) = 0.80 => 80 + E = 100 => FP + FN = 20`.",
    "explanation": "Direct error sum extraction from F1!",
    "hint": "80 / 0.8 = 100 -> E = 20.",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q8",
    "question": "If `Precision = 0.90` and `Recall = 0.10`, compute Arithmetic Mean vs Harmonic `F1`.",
    "shortAnswer": "`AM = 50.0%` vs `F1 = 2(0.09)/1.00 = 18.0%`.",
    "explanation": "Clean denominator `0.9+0.1=1.0` highlights `32%` penalty gap!",
    "hint": "0.18 / 1.00 = 18%!",
    "level": "Basic",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q9",
    "question": "What happens if `TN` doubles (`45 -> 90`) inside `[[45, 10], [5, 40]]`?",
    "shortAnswer": "Accuracy changes (`85% -> 89.7%`), while `Precision (80%), Recall (88.9%), F1 (84.21%)` stay strictly unchanged!",
    "explanation": "Positive triad excludes TN.",
    "hint": "Zero change to P, R, F1!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q10",
    "question": "Notice: `F1` equals `Dice Coefficient` on sets. Express `Jaccard (IoU)` when `TP=40, FP=10, FN=5`.",
    "shortAnswer": "`IoU = 40 / (40 + 10 + 5) = 40 / 55 = 72.73%` (matches `F1/(2-F1)`!).",
    "explanation": "IoU is slightly stricter than F1.",
    "hint": "40 / 55.",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q11",
    "question": "If `TP = 25, FP = 0, FN = 25`, compute `Precision, Recall, F1`.",
    "shortAnswer": "`Precision = 100%`, `Recall = 50%`, `F1 = 50 / (50 + 0 + 25) = 2/3 = 66.67%`.",
    "explanation": "Notice `66.7%` vs wrong `75%` Arithmetic Mean!",
    "hint": "2*1*0.5 / 1.5 = 2/3.",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q12",
    "question": "How do you express `F1 = 2TP/(2TP+FP+FN)` as `TP` over errors?",
    "shortAnswer": "`TP / (TP + 0.5*(FP + FN))`.",
    "explanation": "Charges average half-unit weight to total positive-side mistakes `(FP + FN)`.",
    "hint": "Divide top and bottom by 2.",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q13",
    "question": "Verify whether `F1` can ever be strictly BELOW `min(Precision, Recall)`.",
    "shortAnswer": "Never! Harmonic Mean ALWAYS lies cleanly between `min(P, R)` and `max(P, R)` (inclusive).",
    "explanation": "Useful check against calculator typos!",
    "hint": "Always `>= min(P, R)`!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q14",
    "question": "Compute `F2` cleanly when `TP=40, FP=10, FN=5` using the direct count formula `(5·TP) / (5·TP + 4·FN + FP)`!",
    "shortAnswer": "`200 / (200 + 20 + 10) = 200 / 230 = 20 / 23 ≈ 86.96%` exact!",
    "explanation": "Handy integer formula putting `4×` penalty on FN vs `1×` on FP!",
    "hint": "4× penalty on FN vs 1× on FP!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q15",
    "question": "Check the matching count formula for `F0.5`: `(5·TP) / (5·TP + FN + 4·FP)`!",
    "shortAnswer": "`200 / (200 + 5 + 40) = 200 / 245 = 40 / 49 ≈ 81.63%` exact!",
    "explanation": "Puts `4×` penalty directly onto FP vs `1×` onto FN!",
    "hint": "4× penalty on FP!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q16",
    "question": "In Python `f1_score(yt, yp, average='macro')`, what if 1 of 4 classes has `TP=0, FP=0, FN=10`?",
    "shortAnswer": "That class gets `F1 = 0.0` (with `zero_division=0`), pulling Macro-F1 down sharply by `-25%` max share.",
    "explanation": "Highlights broken minority class cleanly.",
    "hint": "0.0 contributes with full 1/K weight!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q17",
    "question": "Can `F1-score` ever replace the Confusion Matrix completely?",
    "shortAnswer": "No — identical `F1` (`84.2%`) hides whether errors come from FP (`80% P / 89% R`) or FN (`89% P / 80% R`).",
    "explanation": "Inspect matrix or `(P, R)` pair too.",
    "hint": "F1 hides error direction!",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q18",
    "question": "On raw lists `yt = [1,0,1,0,1], yp = [1,1,1,0,0]`, compute exact F1.",
    "shortAnswer": "`TP=2, FP=1, FN=1 -> 2(2)/(4+1+1) = 4/6 = 66.67%`.",
    "explanation": "Symmetric off-diagonals `FP=FN=1`.",
    "hint": "2(2)/6 = 2/3.",
    "level": "Intermediate",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q19",
    "question": "What threshold property makes optimizing `F1` on validation probabilities non-trivial?",
    "shortAnswer": "Changing threshold `τ` shifts both Precision and Recall asymmetrically, so you sweep candidate `τ` values along `precision_recall_curve` to find peak `τ*`!",
    "explanation": "Clean 3-line Python sweep.",
    "hint": "Use `precision_recall_curve()`!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q20",
    "question": "Notice: Given `TP=10, FP=10, FN=10, TN=10`, what are Accuracy, Precision, Recall, Specificity, and F1?",
    "shortAnswer": "All five equal `50.0%` identically (`1/2`)!",
    "explanation": "Balanced random-guessing symmetric square.",
    "hint": "All counts equal 10 -> 50%!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q21",
    "question": "Does swapping Positive (`1`) and Negative (`0`) leave binary `F1` unchanged?",
    "shortAnswer": "NO! Swapping `1 <-> 0` turns `F1(pos=1) = 2TP/(2TP+FP+FN)` into `F1(pos=0) = 2TN/(2TN+FP+FN)`!",
    "explanation": "Unlike Accuracy & MCC, binary F1 depends heavily on which class is Positive!",
    "hint": "Verify `pos_label` always!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q22",
    "question": "Verify `F1(pos=0)` on `[[TN=45, FP=10], [FN=5, TP=40]]`!",
    "shortAnswer": "`2(45) / (90 + 10 + 5) = 90 / 105 ≈ 85.71%` (vs `84.21%` for Class 1!).",
    "explanation": "Different from Positive F1 (`84.21%`).",
    "hint": "2*TN / (2*TN + FP + FN).",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q23",
    "question": "Wait — compute `(F1_pos + F1_neg) / 2` above!",
    "shortAnswer": "`(84.21% + 85.71%) / 2 = 84.96%` — which IS `Macro-F1` for binary classification!",
    "explanation": "Binary `Macro-F1` averages Class 1 F1 and Class 0 F1!",
    "hint": "Macro-F1 averages both classes!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q24",
    "question": "Check `Weighted-F1` (`0.45*84.21% + 0.55*85.71%`) cleanly on `[[45,10],[5,40]]`.",
    "shortAnswer": "`37.89 + 47.14 = 85.04%` (close to Accuracy `85.0%`).",
    "explanation": "Supports `[45, 55]`.",
    "hint": "Weighted by row counts!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  },
  {
    "id": "eval-t18-q25",
    "question": "Connect Topic 18 cleanly forward to Topic 19 (`Comparing Logistic Regression and KNN`).",
    "shortAnswer": "Topic 19 applies Accuracy, Precision, Recall, F1, Specificity, Business Rupee Cost, and Latency on two real competing classifiers tying at `86.0%` Accuracy!",
    "explanation": "Brings Topics 14–18 straight into model selection.",
    "hint": "Tie-break LogReg vs KNN cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 18"
  }
];

export default questions;
