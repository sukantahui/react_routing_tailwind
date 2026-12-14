/**
 * Topic 15: Worked Example 2: Calculating accuracy
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t15-q1",
    "question": "Calculate Accuracy and Error Rate for `TN=45, FP=10, FN=5, TP=40`.",
    "shortAnswer": "Accuracy = `(40+45)/100 = 85.0%`; Error Rate = `15.0%`.",
    "explanation": "Diagonal divided by total 100.",
    "hint": "85/100.",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q2",
    "question": "In that exact matrix, calculate Balanced Accuracy.",
    "shortAnswer": "`0.5 × (40/45 + 45/55) = 0.5 × (0.8889 + 0.8182) = 85.35%`.",
    "explanation": "Equal 50/50 weighting across Positive & Negative classes.",
    "hint": "(TPR + TNR)/2!",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q3",
    "question": "What is the Dummy Majority Baseline Accuracy of `TN=45, FP=10, FN=5, TP=40`?",
    "shortAnswer": "`Actual Neg = 55`, `Actual Pos = 45` -> Dummy predicting `0` gets `55 / 100 = 55.0%`.",
    "explanation": "Model adds +30.0% true predictive lift above majority floor.",
    "hint": "max(55, 45) / 100.",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q4",
    "question": "Compute 3-class Accuracy for diagonal `[18, 16, 14]` out of `N = 60` total items.",
    "shortAnswer": "`(18 + 16 + 14) / 60 = 48 / 60 = 80.0%`.",
    "explanation": "Sum main diagonal strictly.",
    "hint": "48 / 60 = 0.80.",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q5",
    "question": "Verify `Accuracy = Prevalence·TPR + (1 - Prevalence)·TNR` on Case A (`0.45 Pos, 0.55 Neg`).",
    "shortAnswer": "`0.45 × (40/45) + 0.55 × (45/55) = 0.40 + 0.45 = 0.8500` exact!",
    "explanation": "Confirms algebraic consistency cleanly.",
    "hint": "45 and 55 cancel!",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q6",
    "question": "Why does `Case C1` dummy get `98.0%` Accuracy while `Case C2` real fraud catcher gets `96.8%`?",
    "shortAnswer": "Case C2 makes 30 mild FPs to catch 18/20 real frauds, dipping raw Accuracy by 1.2% while boosting Balanced Accuracy from `50.0%` up to `93.5%`!",
    "explanation": "Shows danger of blind raw-Accuracy selection.",
    "hint": "Check Balanced Accuracy (`50%` vs `93.5%`)!",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q7",
    "question": "If `Accuracy = 92%` across `N = 250` items, how many total hits `(TP + TN)` and errors `(FP + FN)` occurred?",
    "shortAnswer": "Hits = `0.92 × 250 = 230`; Errors = `250 − 230 = 20`.",
    "explanation": "Exact headcounts.",
    "hint": "230 right, 20 wrong.",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q8",
    "question": "Can `Error Rate` ever exceed `1.0`?",
    "shortAnswer": "Never — bounded cleanly in `[0, 1]` because `(FP + FN) <= N`.",
    "explanation": "Fraction of total N.",
    "hint": "0 <= Err <= 1.",
    "level": "Basic",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q9",
    "question": "Suppose a Pos-first textbook displays `[[40, 5], [10, 45]]`. Does Accuracy change?",
    "shortAnswer": "No! Diagonal `(40 + 45 = 85)` remains unchanged as long as Predicted matches Actual on the main diagonal.",
    "explanation": "Assuming same axes swap/Pos-first alignment.",
    "hint": "85/100 stays 85%!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q10",
    "question": "Check: What if Predicted was columns Pos-first while Actual was Neg-first (`anti-diagonal` holds correct hits)?",
    "shortAnswer": "Rarely done, yet ALWAYS read headers before blindly summing main diagonal—correct predictions always satisfy `Actual_label == Pred_label`!",
    "explanation": "Header alignment check saves mistakes.",
    "hint": "Add ONLY cells where Actual == Predicted!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q11",
    "question": "If `N = 120`, `TP = 50`, `FP = 12`, `FN = 8`, find `TN` first then Accuracy.",
    "shortAnswer": "`TN = 120 − (50+12+8) = 50`; `Accuracy = (50+50)/120 = 100/120 = 83.33%`.",
    "explanation": "Solve missing fourth cell from total N.",
    "hint": "120 - 70 = 50.",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q12",
    "question": "Notice when `TP = TN = 50`, `FP = 12`, `FN = 8`, why does Balanced Accuracy (`83.4%`) sit virtually equal to Raw Accuracy (`83.33%`)?",
    "shortAnswer": "Because `Actual Pos = 58` and `Actual Neg = 62` are nearly balanced (`48/52` split)!",
    "explanation": "Balanced Accuracy matches Raw Accuracy on nearly even classes.",
    "hint": "58 vs 62 nearly equal!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q13",
    "question": "Verify Micro-F1 for a 3-class matrix with trace `48` out of `60`.",
    "shortAnswer": "Micro-F1 = `48 / 60 = 80.0%` (identical to Accuracy!).",
    "explanation": "Every single error is 1 FP and 1 FN simultaneously.",
    "hint": "Micro-F1 == Accuracy!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q14",
    "question": "What triggers `Accuracy < Majority Baseline` (`e.g. 42%` when majority is `60%`)?",
    "shortAnswer": "Inverted predictions (`1 - p`), broken preprocessing scaling at test time (`unscaled test vs scaled train!`), or severe data leakage corruption.",
    "explanation": "Worse than predicting constant majority signals a pipeline bug!",
    "hint": "Check test scaling & probability labels!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q15",
    "question": "In binary `y_true = [1,0,1,0,1], y_pred = [1,1,1,0,0]`, compute exact Accuracy.",
    "shortAnswer": "3 matches (`idx 0, 2, 3`) out of 5 -> `3/5 = 60.0%`.",
    "explanation": "Count index agreements directly.",
    "hint": "3/5 = 60%.",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q16",
    "question": "How many additional correct predictions raise `16 / 25` (`64%`) Accuracy up to `80%`?",
    "shortAnswer": "`0.80 × 25 = 20` hits needed -> need `4` more correct predictions (`20 - 16 = 4`).",
    "explanation": "Each flip counts `4%` on N=25.",
    "hint": "20 - 16 = 4.",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q17",
    "question": "If a 5-fold CV prints `[0.82, 0.86, 0.84, 0.88, 0.85]`, report mean CV Accuracy neatly.",
    "shortAnswer": "`(0.82+0.86+0.84+0.88+0.85)/5 = 4.25/5 = 85.0%` (±2.2% SD).",
    "explanation": "Standard multi-fold summary.",
    "hint": "Average of 5 splits!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q18",
    "question": "Why does `accuracy_score(y, pred, normalize=False)` exist in sklearn?",
    "shortAnswer": "Returns integer count of hits (`85`) instead of ratio (`0.85`) cleanly.",
    "explanation": "Useful when summing hits across batches.",
    "hint": "`normalize=False` returns count!",
    "level": "Intermediate",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q19",
    "question": "True or False: Accuracy is sensitive to threshold `τ` whenever `.predict_proba()` outputs aren't binary `0.5` cutoffs.",
    "shortAnswer": "True — changing `τ` alters `(TP, TN, FP, FN)` and moves Accuracy.",
    "explanation": "Maximum Accuracy occurs near calibrated `τ = 0.50`.",
    "hint": "Threshold alters quadrant counts!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q20",
    "question": "Compare Accuracy of Two Models on Case A (`[[45,10],[5,40]]` = 85%) vs (`[[50,5],[10,35]]` = 85%). Explain why we STILL need Precision & Recall!",
    "shortAnswer": "Both score `85.0%` Accuracy, yet Model 1 has stronger Recall (`88.9%` vs `77.8%`) while Model 2 has stronger Precision (`87.5%` vs `80.0%`)!",
    "explanation": "Motivates Topics 16 and 17 directly!",
    "hint": "Identical Accuracy hides Prec vs Rec tilt!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q21",
    "question": "If Error Rate = `0.125` on `N = 80`, how many hits occurred?",
    "shortAnswer": "`0.125 × 80 = 10` errors -> `80 - 10 = 70` hits (`87.5%`).",
    "explanation": "1/8 wrong -> 7/8 right.",
    "hint": "70 hits.",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q22",
    "question": "Check `Balanced Accuracy` on a 3-class matrix with row totals `[20, 22, 18]` and diagonals `[18, 16, 14]`.",
    "shortAnswer": "`(18/20 + 16/22 + 14/18) / 3 = (0.9000 + 0.7273 + 0.7778)/3 = 80.17%`.",
    "explanation": "Mean of 3 row-wise recalls.",
    "hint": "Average of 3 ratios!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q23",
    "question": "Why does sklearn warn `'y_pred contains classes not in y_true'` occasionally on multi-class balanced accuracy?",
    "shortAnswer": "Happens on tiny splits missing one rare target label completely—fix via `StratifiedKFold`!",
    "explanation": "Ensure every fold sees all classes.",
    "hint": "Stratify multi-class splits!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q24",
    "question": "Verify one-line Python Accuracy without sklearn: `sum(a == b for a, b in zip(yt, yp)) / len(yt)`.",
    "shortAnswer": "Works cleanly for ANY label type (ints, strings, booleans)!",
    "explanation": "Equality test requires zero encoding.",
    "hint": "Simple zip equality!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  },
  {
    "id": "eval-t15-q25",
    "question": "Connect Topic 15 cleanly forward to Topic 16 (Worked Precision).",
    "shortAnswer": "On the exact same `[[45, 10], [5, 40]]` matrix scoring `85.0%` Accuracy, Topic 16 isolates the Predicted Positive column to solve Precision (`40/50 = 80.0%`)!",
    "explanation": "Carries shared matrix forward cleanly.",
    "hint": "Same matrix -> Column 1 = Precision!",
    "level": "Advanced",
    "codeExample": "# Topic 15"
  }
];

export default questions;
