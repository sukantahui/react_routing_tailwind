/**
 * Topic 8: Precision
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t8-q1",
    "question": "Write the exact mathematical formula for Precision.",
    "shortAnswer": "`TP / (TP + FP)`.",
    "explanation": "Fraction of positive predictions that are truly positive.",
    "hint": "Precision = TP / Predicted Positives.",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q2",
    "question": "Give Sukanta Hui's `'P'` vs `'R'` denominator memory trick.",
    "shortAnswer": "**P**recision divides by **P**redicted positives (`TP+FP`); **R**ecall divides by **R**eal positives (`TP+FN`).",
    "explanation": "Eliminates formula swaps permanently.",
    "hint": "P -> Predicted; R -> Real!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q3",
    "question": "State the clinical/epidemiology synonym for Precision.",
    "shortAnswer": "Positive Predictive Value (`PPV = P(Sick | Test+)`).",
    "explanation": "Exact identical ratio.",
    "hint": "PPV!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q4",
    "question": "How does False Discovery Rate (`FDR`) relate to Precision?",
    "shortAnswer": "`FDR = FP / (TP + FP) = 1 − Precision`.",
    "explanation": "Proportion of alerts that were false alarms.",
    "hint": "Complement of Precision.",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q5",
    "question": "How can Precision print `100%` while the classifier misses `95%` of real targets?",
    "shortAnswer": "Raising threshold `τ` extremely high yields `TP = 5, FP = 0` (100% Precision) alongside `FN = 95` (5% Recall).",
    "explanation": "Proves why Precision needs Recall alongside it.",
    "hint": "Only flag top 5 guaranteed hits!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q6",
    "question": "Does adding 10,000 cleanly rejected True Negatives (`TN += 10000, FP unchanged`) alter Precision?",
    "shortAnswer": "No! Precision formula `TP / (TP + FP)` contains neither `TN` nor `FN`.",
    "explanation": "Immune to extra true negatives.",
    "hint": "TN sits outside Precision!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q7",
    "question": "WAIT — what happens to Precision if adding 10,000 new negative examples causes realistic `5% FPR` (`FP += 500`)?",
    "shortAnswer": "Then `FP` surges by +500, slashing Precision sharply (`TP / (TP + FP)` shrinks)!",
    "explanation": "Shows why rare-prevalence lowers PPV when FPR > 0.",
    "hint": "Constant FPR * larger N_neg => bigger FP!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q8",
    "question": "What triggers `UndefinedMetricWarning` inside scikit-learn's `precision_score`?",
    "shortAnswer": "When the model outputs zero positive predictions (`TP + FP = 0`, `0/0`); fix with `zero_division=0`.",
    "explanation": "Clean handling during threshold loops.",
    "hint": "Pass `zero_division=0`!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q9",
    "question": "Name two industries prioritizing high Precision above Recall.",
    "shortAnswer": "Email Spam Filtering (don't block valid bills/interviews) and Search Engine Page-1 Rankings (`Precision@10`).",
    "explanation": "User sees only positive recommendations—junk kills trust.",
    "hint": "Customer-facing positive feeds!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q10",
    "question": "Define `Precision@K` in recommendation systems.",
    "shortAnswer": "Fraction of relevant items among the top K highest-scoring recommendations shown to a user.",
    "explanation": "Example: 4 relevant products out of Top 5 shown -> `Precision@5 = 80%`.",
    "hint": "Hits in Top K / K!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q11",
    "question": "Suppose a model has `Precision = 0.60` and `TP = 30`. Find `FP`.",
    "shortAnswer": "`30 / (30 + FP) = 0.60 => 30 + FP = 50 => FP = 20`.",
    "explanation": "50 predicted alerts total: 30 TP + 20 FP.",
    "hint": "30 / 0.6 = 50 -> 50 - 30 = 20.",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q12",
    "question": "How is `Precision` read directly from a default `2×2` Confusion Matrix `[[TN, FP], [FN, TP]]`?",
    "shortAnswer": "Take bottom-right `TP` divided by right-column sum `FP + TP`.",
    "explanation": "Vertical column ratio!",
    "hint": "Read down Column 1!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q13",
    "question": "What is Macro-Precision vs Micro-Precision in 3-class evaluation?",
    "shortAnswer": "Macro averages `(P_1 + P_2 + P_3)/3` equally; Micro sums `Σ TP_k / Σ (TP_k + FP_k)` which equals overall Accuracy.",
    "explanation": "Macro spotlight tiny classes; Micro follows global traffic.",
    "hint": "Unweighted vs pooled counts.",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q14",
    "question": "Does `Precision` increase or decrease generally as decision cutoff `τ` increases from `0.5` -> `0.9`?",
    "shortAnswer": "Usually **increases** (or stays level) because only confident candidates survive threshold filtering, cutting `FP` faster than `TP`.",
    "explanation": "Standard PR trade-off.",
    "hint": "Stricter cut -> purer alerts!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q15",
    "question": "Can increasing threshold `τ` EVER accidentally *decrease* Precision slightly near noisy upper-score tail?",
    "shortAnswer": "Slightly yes on finite empirical samples if the final 1–2 extreme samples happened to include one strange outlier `FP`!",
    "explanation": "Why precision-recall curves look slightly jagged/sawtooth unlike monotonic ROC.",
    "hint": "PR curve isn't guaranteed strictly monotonic!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q16",
    "question": "Why is `PR-AUC` (Average Precision) preferred over `ROC-AUC` on 1% imbalanced fraud?",
    "shortAnswer": "PR curve places Precision on Y-axis, immediately exposing FP-flooding on rare positives.",
    "explanation": "Far stricter judge on imbalanced anomalies.",
    "hint": "Precision notices FP spikes immediately!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q17",
    "question": "If a spam classifier reports `Precision = 0.96`, interpret that percentage cleanly in plain English.",
    "shortAnswer": "'Out of every 100 emails sent to Junk by our classifier, 96 truly were Spam and 4 were mistakenly blocked valid emails.'",
    "explanation": "Crystal-clear executive explanation.",
    "hint": "Trust rate of positive alerts!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q18",
    "question": "Compare `Precision` vs `Specificity` — both care about avoiding FP, yet how do their denominators differ?",
    "shortAnswer": "`Precision = TP / (TP + FP)` (among Predicted Positives); `Specificity = TN / (TN + FP)` (among Actual Negatives).",
    "explanation": "Notice how massive `TN` hides FP inside Specificity (`99%`) while Precision crashes (`9%`)!",
    "hint": "Pred Pos vs Actual Neg!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q19",
    "question": "In `classification_report()`, which column displays `Negative Predictive Value (NPV)`?",
    "shortAnswer": "Row `'0'` under column `precision`!",
    "explanation": "Precision calculated with `'0'` as target class equals NPV.",
    "hint": "Row 0 precision = NPV!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q20",
    "question": "What F-beta value weights Precision 2× more heavily than Recall?",
    "shortAnswer": "`beta = 0.5` (`F0.5`).",
    "explanation": "Suppresses noisy False Positives.",
    "hint": "beta < 1 favors Precision!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q21",
    "question": "Calculate `Precision` when `TP = 42, FP = 8, FN = 18, TN = 132`.",
    "shortAnswer": "`42 / (42 + 8) = 42 / 50 = 0.84 (84.0%)`.",
    "explanation": "Ignores FN=18 and TN=132 cleanly.",
    "hint": "42 / 50.",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q22",
    "question": "Why should students verify `Precision <= 1.0` and `>= 0.0`?",
    "shortAnswer": "Since `FP >= 0`, `TP <= TP + FP`, bounding Precision cleanly within `[0, 1]`.",
    "explanation": "Basic sanity bound.",
    "hint": "Check numerator <= denominator!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q23",
    "question": "How do ensemble voters (`VotingClassifier(voting='soft')`) typically raise Precision without dropping Recall sharply?",
    "shortAnswer": "Averaging uncorrelated model probabilities cancels erratic individual outlier FPs smoothly.",
    "explanation": "Better separation lifts entire PR curve!",
    "hint": "Ensembles shift the whole PR curve outward!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q24",
    "question": "What happens if `Positive = 'Ham'` and `Negative = 'Spam'` accidentally swaps in your metric config?",
    "shortAnswer": "`precision_score` returns Ham Purity (NPV!) around 99%, hiding poor Spam precision (`60%`) completely!",
    "explanation": "Verify `pos_label` always!",
    "hint": "Watch `pos_label` carefully!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "eval-t8-q25",
    "question": "Link Topic 8 (Precision) straight to Topic 9 (Recall).",
    "shortAnswer": "Precision checks column `TP + FP` (alarm trustworthiness), while Recall checks row `TP + FN` (completeness of detection)—two opposing halves of the classification trade-off.",
    "explanation": "Cannot optimize threshold without balancing both.",
    "hint": "Purity vs Completeness!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  }
];

export default questions;
