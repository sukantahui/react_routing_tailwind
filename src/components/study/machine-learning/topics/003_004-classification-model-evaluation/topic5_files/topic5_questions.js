/**
 * Topic 5: False Positive
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t5-q1",
    "question": "Define False Positive (FP) with an everyday example.",
    "shortAnswer": "Ground truth is Negative (`0`) while model predicts Positive (`1`), e.g., sending a valid job letter to Spam.",
    "explanation": "False alarm (Type I Error).",
    "hint": "Actual=0, Pred=1!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q2",
    "question": "Differentiate `FPR` (False Positive Rate) from `FDR` (False Discovery Rate).",
    "shortAnswer": "`FPR = FP / (TN + FP)` divides by Actual Negatives; `FDR = FP / (TP + FP) = 1 − Precision` divides by Predicted Positives.",
    "explanation": "Completely different denominators!",
    "hint": "Check Actual 0 row vs Predicted 1 col!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q3",
    "question": "Why is `FPR = 1%` still catastrophic in `0.1%`-prevalence fraud?",
    "shortAnswer": "1% of 9,990 negatives creates `100` false alarms swamping only `10` frauds (`Precision < 10%`).",
    "explanation": "Base-rate scaling amplifies tiny FPR into huge FP counts.",
    "hint": "Multiply small FPR by giant N_neg!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q4",
    "question": "What is Type I Error in statistics vs Confusion Matrix?",
    "shortAnswer": "Type I Error equals False Positive (`FP`).",
    "explanation": "Falsely rejecting harmless baseline `0`.",
    "hint": "I = False Alarm.",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q5",
    "question": "How does raising threshold `τ` (from 0.50 to 0.85) affect `FP` and `Precision`?",
    "shortAnswer": "Filters out uncertain guesses cleanly, decreasing `FP` and usually raising `Precision`.",
    "explanation": "Trades off Recall as TP may also slip.",
    "hint": "Stricter alarm cuts false discoveries!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q6",
    "question": "Identify a real application where minimizing `FP` outweighs catching every positive.",
    "shortAnswer": "Corporate email Spam blocking, automated bank account freezes, criminal sentencing.",
    "explanation": "Harm of wrong accusation/block dominates.",
    "hint": "Where false blocking wrecks trust!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q7",
    "question": "Compute `FP` if `Actual_Negatives = 300` and `Specificity = 0.90`.",
    "shortAnswer": "`FP = (1 − 0.90) × 300 = 30` (`TN = 270`).",
    "explanation": "Row 0 adds to 300.",
    "hint": "FPR = 0.10 -> 0.10 × 300 = 30.",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q8",
    "question": "Compute `FP` if `TP = 45` and `Precision = 0.75`.",
    "shortAnswer": "`45 / (45 + FP) = 0.75 => 45 + FP = 60 => FP = 15`.",
    "explanation": "Predicted Positives = 60; 45 TP + 15 FP.",
    "hint": "TP is 75% of alarms -> total alarms = 60!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q9",
    "question": "What does `Alert Fatigue` mean in hospital ICU or cybersecurity dashboards?",
    "shortAnswer": "Clinicians or engineers begin ignoring alarms after constantly facing false-positive beeps.",
    "explanation": "Directly increases real misses later.",
    "hint": "Excess FP desensitizes humans!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q10",
    "question": "Does decreasing `FP` by tightening threshold `τ` ALWAYS increase `TP`?",
    "shortAnswer": "No — tighter thresholds almost always decrease `TP` simultaneously (raising `FN`) unless model features improve!",
    "explanation": "Threshold shifts move BOTH TP and FP in same direction.",
    "hint": "FP vs FN trade-off curve!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q11",
    "question": "Where sits `FP` inside default sklearn `[[TN, FP], [FN, TP]]`?",
    "shortAnswer": "`cm[0, 1]` (top-right entry).",
    "explanation": "Row 0 (Actual 0), Col 1 (Pred 1).",
    "hint": "Top-right corner!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q12",
    "question": "Which coordinate of the ROC Curve plots False Positive behavior?",
    "shortAnswer": "The X-axis plots `FPR = FP / (TN + FP)`.",
    "explanation": "Shows false alarm percentage across thresholds.",
    "hint": "ROC X = FPR; Y = TPR.",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q13",
    "question": "What F-beta score specifically prioritizes low `FP` / high Precision?",
    "shortAnswer": "`F_{0.5}` (beta = 0.5 < 1).",
    "explanation": "Weights Precision twice as heavily as Recall.",
    "hint": "beta < 1 favors Precision / low FP!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q14",
    "question": "What happens if someone writes `(y_true == 1) & (y_pred == 0)` thinking it computes FP?",
    "shortAnswer": "That actually computes `FN` (False Negative), NOT `FP`! FP requires `(y_true == 0) & (y_pred == 1)`.",
    "explanation": "Check condition strictly: 'Predicted' tells what you say (`Pred=1`), 'False' tells it's wrong (`Actual=0`).",
    "hint": "'False Positive' = Falsely Predicted Positive!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q15",
    "question": "Share Sukanta Hui's verbal trick so students NEVER mix up FP and FN.",
    "shortAnswer": "Read the SECOND word (`Positive`/`Negative`) as WHAT THE MODEL PREDICTED; read the FIRST word (`True`/`False`) as WHETHER IT WAS RIGHT!",
    "explanation": "'False Positive' = Model predicted POSITIVE (`1`), and it was FALSE (`Actual=0`)!",
    "hint": "Second word = Predicted; First word = Right/Wrong!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q16",
    "question": "If a Spam classifier puts `18` valid college receipts in Junk (`FP=18`) out of `90` total Spam alerts, compute `FDR` and `Precision`.",
    "shortAnswer": "Precision = `(90−18)/90 = 72/90 = 80.0%`; `FDR = 18/90 = 20.0%`.",
    "explanation": "One in five flags was wrong.",
    "hint": "18/90 wasted.",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q17",
    "question": "Why does `FPR` drop to `0.0` at threshold `τ = 1.0`?",
    "shortAnswer": "Zero predictions cross `τ`, making `FP = 0`, so `0 / (TN + 0) = 0.0`.",
    "explanation": "Origin `(0, 0)` on the ROC plot!",
    "hint": "Zero predictions -> zero false alarms!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q18",
    "question": "When can improving model features reduce BOTH `FP` AND `FN` simultaneously?",
    "shortAnswer": "Whenever stronger features separate classes cleaner instead of merely sliding a fixed threshold along overlapping distributions!",
    "explanation": "Only better separation (higher AUC) lowers both errors together.",
    "hint": "Better model shifts curve toward top-left!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q19",
    "question": "In a 3-class matrix (`Ham, Promo, Spam`, rows=Actual), how do you calculate `FP` for Class `'Spam'`?",
    "shortAnswer": "Sum the `'Spam'` Predicted COLUMN excluding diagonal `CM[Spam, Spam]`: `CM[Ham, Spam] + CM[Promo, Spam]`.",
    "explanation": "Non-Spam items mispredicted as Spam.",
    "hint": "Predicted column minus diagonal!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q20",
    "question": "Why do credit card networks run gentle OTP verification instead of instant hard decline on medium `FP` risk scores?",
    "shortAnswer": "Lowers customer humiliation cost of False Positives (`₹20 SMS` vs `₹5,000 lost sale`).",
    "explanation": "Reduces per-FP unit cost cleanly.",
    "hint": "Design UX to shrink Cost(FP)!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q21",
    "question": "Can `FP` ever exceed `Actual Negatives` (`TN + FP`)?",
    "shortAnswer": "Impossible — `FP <= N_neg` always.",
    "explanation": "Sum check.",
    "hint": "Bounded by Actual 0 count.",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q22",
    "question": "What happens to `Cost(Total)` if `FP = 50, Cost_FP = ₹500` vs `FN = 2, Cost_FN = ₹10,000`?",
    "shortAnswer": "FP cost = ₹25,000, FN cost = ₹20,000 (Total ₹45,000)—here FP actually hurts MORE in total Rupees!",
    "explanation": "Multiply frequency × unit cost always!",
    "hint": "Unit cost × Error count!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q23",
    "question": "How does `CalibratedClassifierCV` help reduce surprising threshold-based `FP` spikes?",
    "shortAnswer": "Prevents overconfident `0.95` scores on weak inputs in Naive Bayes/Trees, making threshold τ cutoffs behave reliably.",
    "explanation": "Improves reliability of `p >= τ`!",
    "hint": "Honest probabilities improve threshold precision!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q24",
    "question": "Why do imbalanced precision-recall curves replace ROC curves when evaluating rare-class `FP` impact?",
    "shortAnswer": "ROC X-axis divides `FP` by huge `N_neg` hiding false alarms, while Precision directly compares `FP` against `TP`!",
    "explanation": "PR curves expose False Positives mercilessly on imbalanced data!",
    "hint": "PR-AUC exposes FP overload cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "eval-t5-q25",
    "question": "Contrast Topic 5 (FP) against Topic 6 (FN) symmetrically.",
    "shortAnswer": "FP = False Alarm (`Actual 0 -> Pred 1`, Type I, kills Precision); FN = Missed Event (`Actual 1 -> Pred 0`, Type II, kills Recall).",
    "explanation": "Twin error axes creating Precision–Recall trade-off.",
    "hint": "Alarm vs Miss!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  }
];

export default questions;
