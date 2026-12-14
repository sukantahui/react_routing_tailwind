/**
 * Topic 9: Recall
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t9-q1",
    "question": "State the exact formula for Recall and two common synonyms.",
    "shortAnswer": "`TP / (TP + FN)`; synonyms include **Sensitivity** and **True Positive Rate (TPR)**.",
    "explanation": "Measures positive detection coverage.",
    "hint": "Divides by Real Actual Positives!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q2",
    "question": "Compute Miss Rate (`FNR`) if a diagnostic test has `Recall = 0.93`.",
    "shortAnswer": "`1 − 0.93 = 0.07 (7.0%)`.",
    "explanation": "7% of actual sick cases missed.",
    "hint": "1 - Recall.",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q3",
    "question": "Why does `Recall` stay completely unchanged if 20,000 extra negative controls (`y_true=0`) are added to testing?",
    "shortAnswer": "`Recall = TP / (TP + FN)` uses ONLY Actual Positive (`y_true=1`) counts and ignores `TN` & `FP` completely!",
    "explanation": "Prevalence invariance of Sensitivity.",
    "hint": "Look strictly at Row 1 (`Actual=1`)!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q4",
    "question": "How do you trivialize `100% Recall` with zero ML intelligence?",
    "shortAnswer": "Predict `1` for every single sample (`FN = 0`), collapsing Precision straight down to rare base prevalence.",
    "explanation": "Explains why Recall must pair with Precision or Specificity.",
    "hint": "Predict everyone Positive!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q5",
    "question": "In sklearn `[[TN, FP], [FN, TP]]`, which cells sum to the denominator of Recall?",
    "shortAnswer": "Bottom row (`cm[1, 0] + cm[1, 1] = FN + TP`), i.e., all Actual Positives.",
    "explanation": "Horizontal Row 1 fraction!",
    "hint": "Bottom row sum!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q6",
    "question": "Does lowering threshold `τ` (`0.60 -> 0.25`) ever reduce Recall?",
    "shortAnswer": "Never! Lowering `τ` can only maintain or convert `0 -> 1` predictions, so `TP` never shrinks (`Recall(τ)` is monotonic).",
    "explanation": "Useful code invariant during sweeps.",
    "hint": "Smaller τ => same or higher Recall!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q7",
    "question": "Name two applications where optimizing Recall dominates Precision.",
    "shortAnswer": "Malignant cancer screening, structural/aviation safety monitoring, and major wire-fraud detection.",
    "explanation": "Silent misses carry huge human or rupee loss.",
    "hint": "Safety-critical & costly FN tasks!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q8",
    "question": "Notice: `Precision = 0.50, Recall = 0.80, TP = 40`. Calculate `FP` and `FN`.",
    "shortAnswer": "`40/(40+FP)=0.5 => FP=40`; `40/(40+FN)=0.8 => 40+FN=50 => FN=10`.",
    "explanation": "Recovers entire positive/false part of matrix!",
    "hint": "Solve each denominator equation!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q9",
    "question": "Wait — how do you recover `Recall` inside `classification_report()` for Class `'0'`?",
    "shortAnswer": "Recall printed on Row `'0'` is `TN / (TN + FP)` = **Specificity**!",
    "explanation": "Negative class Recall = Specificity!",
    "hint": "Row 0 recall = Specificity!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q10",
    "question": "Define `Macro-Recall` vs `Micro-Recall` in multi-class classification.",
    "shortAnswer": "Macro-Recall equals **Balanced Accuracy** (`(1/K) Σ Recall_k`); Micro-Recall equals **Overall Accuracy**.",
    "explanation": "Clean identity worth remembering.",
    "hint": "Macro=BalAcc; Micro=Acc!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q11",
    "question": "What happens to `Recall` if you duplicate every training negative row 5× (`TN` increases, no algorithm tuning)?",
    "shortAnswer": "Wait: at test time `TN` ignores Recall; in TRAINING, duplicating negatives lowers prior/threshold, potentially hurting test Recall unless balanced!",
    "explanation": "Distinguish test invariance from training weight skew!",
    "hint": "Training skew shifts model boundary; test TN leaves formula untouched.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q12",
    "question": "In RAG / search retrieval, define `Recall@10`.",
    "shortAnswer": "Out of ALL true relevant documents in the database, what fraction landed inside the Top 10 retrieved hits.",
    "explanation": "Pairs directly with Precision@10.",
    "hint": "Retrieved relevant / Total relevant in DB!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q13",
    "question": "Compute `Recall` when `TP = 27, FN = 3, FP = 15, TN = 55`.",
    "shortAnswer": "`27 / (27 + 3) = 27 / 30 = 90.0%`.",
    "explanation": "FP=15 lowers Precision (`27/42=64.3%`) without touching Recall!",
    "hint": "27 / 30 = 0.90.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q14",
    "question": "How does `class_weight={0: 1, 1: 5}` affect `LogisticRegression` Recall?",
    "shortAnswer": "Penalizes False Negatives 5× harder during training gradient updates, expanding positive boundary and boosting Recall.",
    "explanation": "Trades slight Precision dip for stronger coverage.",
    "hint": "Penalizes missed Class 1 errors 5×!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q15",
    "question": "Why is `F2` score preferred over `F1` when grading a Recall-prioritized screener?",
    "shortAnswer": "`F2 = 5·P·R / (4·P + R)` places 4× variance/weight emphasis on Recall squared relative to Precision.",
    "explanation": "Penalizes low Recall harshly while preventing `Precision -> 0`.",
    "hint": "F2 weights Recall 2×!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q16",
    "question": "If a medical screening test misses `1` out of every `25` actual positives, report its `Sensitivity (Recall)`.",
    "shortAnswer": "`24 / 25 = 96.0%` (`FNR = 4.0%`).",
    "explanation": "Caught 24 of 25.",
    "hint": "24 / 25 = 0.96.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q17",
    "question": "Can Recall ever exceed `1.0` (`100%`)?",
    "shortAnswer": "Never — `FN >= 0` guarantees `TP <= TP + FN`, keeping `0 <= Recall <= 1`.",
    "explanation": "Upper bound is 1.0.",
    "hint": "TP cannot exceed Actual Positives!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q18",
    "question": "What sklearn argument prevents warnings when `TP + FN == 0` in a bad tiny slice?",
    "shortAnswer": "`recall_score(y_true, y_pred, zero_division=0)`.",
    "explanation": "Returns clean 0.0 without noisy console alerts.",
    "hint": "`zero_division=0`.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q19",
    "question": "Contrast **Precision-Recall Trade-off** intuitively.",
    "shortAnswer": "Lowering threshold catches more targets (Recall up), yet also pulls borderline negatives across the fence (Precision down).",
    "explanation": "Moving cutoff slides along overlapping distributions.",
    "hint": "Tighter net catches more fish AND more weeds!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q20",
    "question": "Suppose Model A has `(P=90%, R=30%)` and Model B has `(P=75%, R=75%)`. Compare F1 to see why Recall collapse destroys Model A!",
    "shortAnswer": "Model A F1 = `2(0.9)(0.3)/1.2 = 45.0%`; Model B F1 = `75.0%`!",
    "explanation": "Leads directly into Topic 10 Harmonic F1!",
    "hint": "Low Recall drags harmonic F1 down!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q21",
    "question": "On ROC plots, which axis represents `Recall`?",
    "shortAnswer": "The vertical **Y-axis** (`True Positive Rate = TPR = Recall`).",
    "explanation": "Plots Recall gained per unit of FPR along X.",
    "hint": "Y-axis = TPR / Recall!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q22",
    "question": "On Precision-Recall (PR) plots, which axis normally carries `Recall`?",
    "shortAnswer": "The horizontal **X-axis** (`Recall`), with `Precision` on the **Y-axis**.",
    "explanation": "Shows Precision retained as Recall expands from 0 to 1.",
    "hint": "PR plot: X=Recall, Y=Precision!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q23",
    "question": "Why does PR plot's horizontal baseline change per dataset (`= Prevalence`), while ROC's diagonal baseline stays fixed (`AUC=0.5`)?",
    "shortAnswer": "Because random guessing achieves `Precision = P(Pos)` across all Recall levels!",
    "explanation": "Wait: random Precision equals positive prevalence (`0.02` on 2% fraud)!",
    "hint": "Random PR baseline = Positive Prevalence!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q24",
    "question": "Check `NumPy` one-liner calculating Recall directly without sklearn.",
    "shortAnswer": "`tp = np.sum((yt==1)&(yp==1)); rec = tp / np.sum(yt==1)`.",
    "explanation": "Denominator equals total actual positives.",
    "hint": "Divide by `np.sum(yt == 1)`!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "eval-t9-q25",
    "question": "How does Topic 10 unite Precision (Topic 8) and Recall (Topic 9) into one balanced score?",
    "shortAnswer": "Topic 10 uses the **Harmonic Mean (`F1-score`)** so neither Precision nor Recall can cheat the metric alone!",
    "explanation": "Harmonic blend pulls steeply toward whichever metric is weaker.",
    "hint": "Harmonic Mean = F1!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  }
];

export default questions;
