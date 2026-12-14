/**
 * Topic 10: F1-score
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t10-q1",
    "question": "Write BOTH forms of the F1-Score formula.",
    "shortAnswer": "`2·P·R / (P + R)` (rates form) and `2·TP / (2·TP + FP + FN)` (confusion count form).",
    "explanation": "Algebraically identical.",
    "hint": "Harmonic blend & direct count shortcut!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q2",
    "question": "Why does F1 use the Harmonic Mean rather than simple `(P + R)/2`?",
    "shortAnswer": "Harmonic Mean penalizes extreme mismatch sharply—so `(P=1.0, R=0.02)` gets `3.9%` F1 instead of misleading `51%` Arithmetic Mean!",
    "explanation": "Forces BOTH Precision and Recall to be respectable.",
    "hint": "Prevents 1-sided threshold cheating!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q3",
    "question": "Compute `F1` via the direct shortcut when `TP = 40, FP = 10, FN = 5, TN = 45`.",
    "shortAnswer": "`2(40) / (2(40) + 10 + 5) = 80 / 95 = 84.21%`.",
    "explanation": "Matches `P=0.80, R=0.8889 -> 0.8421` without rounding error.",
    "hint": "80 / 95!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q4",
    "question": "When can Arithmetic Mean equal Harmonic F1 identically?",
    "shortAnswer": "Only when `Precision == Recall` exactly (then `AM == GM == HM == P`).",
    "explanation": "Otherwise `F1 < AM` strictly.",
    "hint": "P == R equality case!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q5",
    "question": "In general `F1 = 2TP / (2TP + FP + FN)`, does `TN` appear anywhere?",
    "shortAnswer": "No — intentionally excluded so imbalanced TN mass cannot mask poor positive detection.",
    "explanation": "Identical TN-invariance to Precision & Recall.",
    "hint": "Zero TN!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q6",
    "question": "Can `F1` distinguish between `(Prec=0.95, Rec=0.65)` and `(Prec=0.65, Rec=0.95)`?",
    "shortAnswer": "No! Both yield identical `F1 = 77.2%`—which is why reporting `Precision` and `Recall` alongside `F1` remains essential!",
    "explanation": "F1 is symmetric between P and R.",
    "hint": "Symmetric metric loses error direction!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q7",
    "question": "What is the general `F_β` formula and when do you set `β = 2` vs `β = 0.5`?",
    "shortAnswer": "`(1 + β²)PR / (β²P + R)`: set `β = 2` to emphasize Recall (`F2`, safety/medical), or `β = 0.5` to emphasize Precision (`F0.5`, spam).",
    "explanation": "`β` controls relative Recall-to-Precision importance.",
    "hint": "β>1 -> Recall; β<1 -> Precision.",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q8",
    "question": "Compute `F1` if `Precision = 0.60` and `Recall = 0.40`.",
    "shortAnswer": "`2 × 0.60 × 0.40 / (0.60 + 0.40) = 0.48 / 1.00 = 0.48 (48.0%)`.",
    "explanation": "Notice AM=0.50 > F1=0.48 cleanly.",
    "hint": "Denominator conveniently sums to 1.00!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q9",
    "question": "Contrast `Macro-F1`, `Micro-F1`, and `Weighted-F1` in multi-class reports.",
    "shortAnswer": "Macro averages per-class F1s unweighted; Weighted weights by true class count; Micro pools all global TP/FP/FN (`== Accuracy`).",
    "explanation": "Choose Macro when every minority class deserves equal importance.",
    "hint": "Macro=equal per class; Micro=Accuracy!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q10",
    "question": "Suppose a 3-class text model has `F1 = [0.95, 0.90, 0.00]` with class counts `[900, 80, 20]`. Compute `Macro-F1` vs `Weighted-F1`.",
    "shortAnswer": "Macro-F1 = `(0.95+0.90+0.00)/3 = 0.617`; Weighted-F1 = `0.90(0.95)+0.08(0.90)+0.02(0) = 0.927`!",
    "explanation": "Shows dramatically how Weighted-F1 masks rare class total failure!",
    "hint": "0.617 vs 0.927!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q11",
    "question": "What triggers `f1_score` returning `0.0` even with high Accuracy?",
    "shortAnswer": "`TP = 0` (`Precision=0` and/or `Recall=0`).",
    "explanation": "Every dummy majority classifier prints `F1 = 0.0` cleanly on minority positive class.",
    "hint": "TP=0 => F1=0!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q12",
    "question": "Notice: `F1` is ALWAYS bounded between which two numbers?",
    "shortAnswer": "Strictly `min(P, R) <= F1 <= (P + R)/2` whenever `P, R > 0` (more tightly `<= GM = √(PR)`).",
    "explanation": "Great mental sanity check for exam arithmetic!",
    "hint": "Between min(P,R) and Arithmetic Mean!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q13",
    "question": "Prove in one step why `F1` equals `TP / [TP + (FP + FN)/2]`.",
    "shortAnswer": "Divide numerator & denominator of `2TP / (2TP + FP + FN)` by 2!",
    "explanation": "Shows F1 charges half-weight average to `(FP + FN)` errors.",
    "hint": "Divide top and bottom by 2!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q14",
    "question": "Wait — what classic computer vision metric matches F1 identically?",
    "shortAnswer": "The **Sørensen–Dice Coefficient** (`2|A∩B| / (|A|+|B|)`) used in image segmentation!",
    "explanation": "Same set-overlap math as `2TP/(2TP+FP+FN)`.",
    "hint": "Dice Coefficient == binary F1!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q15",
    "question": "Why is optimizing threshold `τ` directly to maximize `F1` on Validation CV often worthwhile?",
    "shortAnswer": "Default `τ = 0.50` is suboptimal for F1 on imbalanced data; sweeping `τ` on validation probabilities often lifts F1 by +5 to +15 points!",
    "explanation": "Compute optimal `τ*` on val fold, apply fixed `τ*` to test!",
    "hint": "Sweep threshold τ on validation PR curve!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q16",
    "question": "Can `F1` ever evaluate probability sharpness WITHOUT thresholding (like Log-Loss)?",
    "shortAnswer": "No — `F1` operates strictly on discrete hard predictions `y_pred` (requiring a threshold `τ`).",
    "explanation": "Use PR-AUC / Average Precision for threshold-free summarization.",
    "hint": "Threshold-dependent metric!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q17",
    "question": "If `TP = 20, FP = 5, FN = 5`, verify `Precision`, `Recall`, and `F1` mentally.",
    "shortAnswer": "P = 20/25 = `0.80`; R = 20/25 = `0.80` -> `F1 = 0.80 (80.0%)`.",
    "explanation": "Symmetric equality check.",
    "hint": "All three equal 80%!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q18",
    "question": "Suppose a student changes `pos_label=0` instead of `pos_label=1` on skewed 95%-`0` data. Why does `F1(pos=0)` print huge (`0.97`) while `F1(pos=1)` is `0.10`?",
    "shortAnswer": "Because `TN` becomes the new `'TP'` when `0` is chosen as positive!",
    "explanation": "Always double-check F1 specifically on the **Minority Positive (`1`)** class!",
    "hint": "Verify `pos_label=1`!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q19",
    "question": "In `GridSearchCV(..., scoring='f1')`, which label does sklearn evaluate automatically?",
    "shortAnswer": "Positive class `1` (or `scoring='f1_macro'` for multi-class!).",
    "explanation": "Great tuning objective on skewed binary tasks.",
    "hint": "`scoring='f1'` vs `'f1_macro'`.",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q20",
    "question": "If `Precision` rises +10% while `Recall` drops -30% at a higher threshold, will `F1` usually rise or fall?",
    "shortAnswer": "Likely **falls**, because Harmonic Mean drops faster toward severe low-Recall decay.",
    "explanation": "Check actual numerical `2PR/(P+R)`.",
    "hint": "Steep drop in weak leg pulls HM down!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q21",
    "question": "What happens if `Precision = 0` AND `Recall = 0` (`TP=0, FP=5, FN=5`)?",
    "shortAnswer": "Numerator `2(0)` is zero while denominator `10 > 0` in count form -> `F1 = 0.0` cleanly.",
    "explanation": "Pass `zero_division=0` when both `FP=0` too.",
    "hint": "F1 = 0 cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q22",
    "question": "What is `MCC` vs `F1` when BOTH Negative accuracy AND Positive accuracy matter evenly under imbalance?",
    "shortAnswer": "Unlike F1 (which ignores `TN`), **Matthews Correlation Coefficient (MCC)** scores all 4 matrix entries evenly in `[-1, +1]`.",
    "explanation": "Often favored when negative rejections carry equal weight on skewed datasets.",
    "hint": "MCC considers TN symmetrically!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q23",
    "question": "Check `Jaccard Index (IoU)` vs `F1`: write Jaccard using TP, FP, FN.",
    "shortAnswer": "`IoU = TP / (TP + FP + FN)` (note missing factor of 2 compared to `F1 = 2TP / (2TP + FP + FN)`!).",
    "explanation": "Related monotonically: `IoU = F1 / (2 − F1)`.",
    "hint": "Intersection over Union lacks the `2`!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q24",
    "question": "Verify `F1 = 2/3` implies `IoU = ?`.",
    "shortAnswer": "`(2/3) / (2 - 2/3) = (2/3) / (4/3) = 0.50`.",
    "explanation": "Clean identity check.",
    "hint": "F1/(2-F1).",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "eval-t10-q25",
    "question": "Link Topic 10 (F1) forward to Topic 11 (Sensitivity & Specificity).",
    "shortAnswer": "While Precision & F1 focus on Positive predictions, medical & signal sciences pair **Sensitivity (TPR)** alongside **Specificity (TNR)**—Topic 11 connects both metric traditions cleanly!",
    "explanation": "Unites CS/NLP Precision-Recall with Biostatistics Sensitivity-Specificity.",
    "hint": "Positive triad -> Clinical pair!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  }
];

export default questions;
