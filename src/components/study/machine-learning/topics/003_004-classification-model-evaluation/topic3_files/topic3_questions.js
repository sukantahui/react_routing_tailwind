/**
 * Topic 3: True Positive
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t3-q1",
    "question": "State the exact condition defining a True Positive (TP).",
    "shortAnswer": "Both ground-truth Actual label and Predicted label equal Positive (`y_true == 1` and `y_pred == 1`).",
    "explanation": "Correct positive detection.",
    "hint": "Actual=1 & Pred=1!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q2",
    "question": "Give a concrete medical example and an e-commerce example of TP.",
    "shortAnswer": "Medical: sick patient diagnosed positive. E-commerce: genuine fraud attempt successfully blocked.",
    "explanation": "Target anomaly accurately detected.",
    "hint": "Target present AND caught!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q3",
    "question": "In sklearn `confusion_matrix` `[[TN, FP], [FN, TP]]`, which array index holds TP?",
    "shortAnswer": "`cm[1, 1]` (bottom-right entry when sorted `[0, 1]`).",
    "explanation": "Row 1 (Actual 1), Col 1 (Pred 1).",
    "hint": "Bottom-right `[1,1]`!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q4",
    "question": "What happens to Precision, Recall, and F1 whenever `TP = 0`?",
    "shortAnswer": "All three become `0.0` (Precision undefined `0/0` if `FP=0`).",
    "explanation": "Zero true hits yields zero positive detection utility.",
    "hint": "TP sits in every numerator!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q5",
    "question": "How does `TP` relate mathematically to `FN` on any fixed test set?",
    "shortAnswer": "`TP + FN = Total Actual Positives`, so +1 TP always implies −1 FN.",
    "explanation": "Conservation across fixed ground truth.",
    "hint": "Sum equals Actual Positive count!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q6",
    "question": "Distinguish TP (Count) from TPR (Rate).",
    "shortAnswer": "TP is raw integer hit count (`48`); TPR is normalized fraction `TP / (TP + FN)` (`0.80`).",
    "explanation": "Rate stays comparable across different test set sizes.",
    "hint": "Integer count vs proportion!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q7",
    "question": "Why isn't maximizing `TP` alone (`predict all 1`) a smart strategy?",
    "shortAnswer": "Predicting all `1` guarantees max TP (`Recall = 100%`) while flooding system with False Positives (`FP = All Negatives`).",
    "explanation": "Must balance TP against FP cost.",
    "hint": "Alarming everyone catches everything AND breaks everything!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q8",
    "question": "If a fraud dataset has 35 Actual frauds and 965 valid swipes, what is the theoretical maximum `TP`?",
    "shortAnswer": "`35` (you cannot detect more frauds than actually exist!).",
    "explanation": "`TP <= P = 35` strictly.",
    "hint": "Upper bounded by Actual Positives!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q9",
    "question": "How do you count `TP` in pure Python given lists `yt` and `yp`?",
    "shortAnswer": "`sum(a == 1 and b == 1 for a, b in zip(yt, yp))`.",
    "explanation": "One-line generator comprehension.",
    "hint": "Check both equal 1!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q10",
    "question": "In `NumPy`, write a fast vectorized expression for `TP`.",
    "shortAnswer": "`int(np.sum((y_true == 1) & (y_pred == 1)))`.",
    "explanation": "Bitwise `&` on boolean masks.",
    "hint": "Notice `&` instead of `and` in NumPy!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q11",
    "question": "Why does TP appear in the Y-axis of ROC curves?",
    "shortAnswer": "ROC Y-axis plots `True Positive Rate = TP / (TP + FN)` across thresholds.",
    "explanation": "Measures positive gain as FPR rises along X.",
    "hint": "ROC Y = TPR (Recall)!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q12",
    "question": "Suppose raising threshold τ from 0.4 to 0.7 cuts `TP` from 40 to 32. Where did those 8 instances go?",
    "shortAnswer": "They moved from `TP` into `FN` (Actual=1, now Predicted=0)!",
    "explanation": "Conservation along Actual=1 row.",
    "hint": "TP -> FN shift!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q13",
    "question": "If `Accuracy = 90%`, `TN = 85`, `FP = 5`, `N = 100`, find `TP` and `FN`.",
    "shortAnswer": "`TP + TN = 90 => TP = 5`; remaining `FN = 100 - 85 - 5 - 5 = 5`.",
    "explanation": "Simple 4-quadrant arithmetic.",
    "hint": "Diagonal = Acc × N!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q14",
    "question": "In multi-class confusion matrices (e.g. Cat/Dog/Fox), what is `TP` for Class `'Dog'`?",
    "shortAnswer": "The single diagonal cell `CM['Dog', 'Dog']` (everything else is FN/FP/TN relative to `'Dog'`).",
    "explanation": "One-vs-Rest diagonal value.",
    "hint": "Diagonal cell of target class!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q15",
    "question": "Wait — in that Cat/Dog/Fox matrix, how does One-vs-Rest define `'Dog'` True Positive vs True Negative?",
    "shortAnswer": "`TP_Dog = CM[Dog, Dog]`; `TN_Dog` equals sum of ALL cells excluding Dog's row AND Dog's column!",
    "explanation": "Standard OvR decomposition.",
    "hint": "Exclude Dog row & col for TN_Dog!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q16",
    "question": "Does doubling the number of true negative (`0`) records in a test set change `TP`?",
    "shortAnswer": "No — assuming predictions on existing positives stay intact, `TP` depends solely on Actual=`1` samples.",
    "explanation": "TPR (`Recall`) stays imbalance-invariant while Precision drops if FP climbs!",
    "hint": "Notice Recall stays invariant to added negatives!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q17",
    "question": "Which metric pairs TP directly with FP?",
    "shortAnswer": "Precision (`TP / (TP + FP)`).",
    "explanation": "Measures alarm trustworthiness.",
    "hint": "Precision denominator = TP + FP.",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q18",
    "question": "Which metric pairs TP directly with FN?",
    "shortAnswer": "Recall / Sensitivity (`TP / (TP + FN)`).",
    "explanation": "Measures detection completeness.",
    "hint": "Recall denominator = TP + FN.",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q19",
    "question": "Can `TP` ever be negative?",
    "shortAnswer": "Never — confusion counts are always non-negative integers `>= 0`.",
    "explanation": "Lower bound is 0.",
    "hint": "Counts >= 0.",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q20",
    "question": "Why does `Macro Precision` penalize low TP on a tiny rare class heavily?",
    "shortAnswer": "A single rare class with `TP = 0` contributes `0.0` equally alongside large majority classes in unweighted Macro averaging.",
    "explanation": "Exposes rare-class collapse clearly.",
    "hint": "Unweighted average across classes.",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q21",
    "question": "What is `Micro Recall` summed across all K mutually exclusive classes?",
    "shortAnswer": "Sum of all diagonal TPs divided by N—which mathematically equals plain Accuracy!",
    "explanation": "Famous multi-class equivalence: Micro-Precision = Micro-Recall = Micro-F1 = Accuracy.",
    "hint": "Single-label multi-class Micro-F1 == Accuracy!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q22",
    "question": "Why might a Barrackpore placement predictor prefer high TP even with slightly lower Precision?",
    "shortAnswer": "Missing a strong student from interview prep (`FN`) loses a career opportunity, whereas inviting an extra borderline student (`FP`) simply costs practice review.",
    "explanation": "Cost-driven TP prioritization.",
    "hint": "Opportunity cost of FN!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q23",
    "question": "When checking ROC Curves, what point represents `(TPR = 1.0, FPR = 0.0)`?",
    "shortAnswer": "Top-left ideal corner: 100% True Positives caught with ZERO False Positives.",
    "explanation": "Benchmark ideal perfection point.",
    "hint": "Top-left (0, 1)!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q24",
    "question": "If `Recall = 0.80` and `FN = 15`, calculate `TP`.",
    "shortAnswer": "`TP / (TP + 15) = 0.80 => TP = 0.80·TP + 12 => 0.20·TP = 12 => TP = 60`.",
    "explanation": "Algebraic check: 60 / 75 = 0.80!",
    "hint": "Since FN is 20% (=15), total P = 75 -> TP = 60!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "eval-t3-q25",
    "question": "Contrast Topic 3 (TP) cleanly with Topic 4 (True Negative).",
    "shortAnswer": "TP validates positive detections (`1 -> 1`); TN validates safe background rejections (`0 -> 0`). Both form the correct Accuracy diagonal.",
    "explanation": "Together TP + TN measure total correct decisions.",
    "hint": "Two halves of the correct diagonal!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  }
];

export default questions;
