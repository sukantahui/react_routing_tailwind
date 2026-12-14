/**
 * Topic 2: Actual and predicted classes
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t2-q1",
    "question": "Distinguish `y_true` from `y_pred` cleanly.",
    "shortAnswer": "`y_true` holds verified ground-truth labels; `y_pred` holds discrete outputs predicted by the model (usually via threshold τ).",
    "explanation": "Comparison builds all confusion metrics.",
    "hint": "Reality vs Model output.",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q2",
    "question": "Why is Disease/Fraud conventionally coded Positive (`1`) even though medically/financially bad?",
    "shortAnswer": "In classification, 'Positive' strictly labels the rare target event/condition the detector aims to identify.",
    "explanation": "Matches clinical positive test terminology.",
    "hint": "Target event = 1!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q3",
    "question": "How does shifting threshold `τ` alter `y_pred` vs `y_true`?",
    "shortAnswer": "`y_pred` flips borderlines between 0 and 1 dynamically, whereas `y_true` never moves.",
    "explanation": "Changes predicted columns without touching ground truth.",
    "hint": "Threshold transforms `.predict_proba()` -> `y_pred`.",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q4",
    "question": "Explain why swapping `precision_score(y_pred, y_true)` outputs Recall silently.",
    "shortAnswer": "Swapping arguments transposes TP-denominator from Predicted Positives `(TP+FP)` to Actual Positives `(TP+FN)`.",
    "explanation": "No runtime error occurs—so verify parameter names!",
    "hint": "Transpose swaps Precision & Recall!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q5",
    "question": "If a dataset uses strings `['Legit', 'Fraud']`, why does bare `f1_score(y_true, y_pred)` raise an error?",
    "shortAnswer": "Sklearn expects integer `1` unless you explicitly specify `pos_label='Fraud'` (or `average=...`).",
    "explanation": "Explicit `pos_label` removes ambiguity.",
    "hint": "Pass `pos_label='Fraud'`!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q6",
    "question": "Does swapping Positive (`1`) and Negative (`0`) change Overall Accuracy?",
    "shortAnswer": "No! `(TP + TN) / N` adds both diagonals symmetrically and stays identical.",
    "explanation": "Accuracy and Balanced Accuracy are label-symmetric; Precision/Recall/F1 are NOT.",
    "hint": "Both diagonals count toward Accuracy!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q7",
    "question": "What happens if `Pred_Positive_Rate = (TP+FP)/N` is 35% when true `Positive_Prevalence = 5%`?",
    "shortAnswer": "Model is aggressively over-predicting alarms (`FP` inflation) because decision threshold τ is too low or probabilities are miscalibrated.",
    "explanation": "Quick production calibration sanity alert.",
    "hint": "Compare predicted % vs actual %.",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q8",
    "question": "Can two classifiers produce identical `y_pred` decisions at `τ=0.50` while differing in `.predict_proba()` quality?",
    "shortAnswer": "Yes! Model A might output clean calibrated `0.55` vs `0.95` while Model B crowds everything near `0.51`—check Log-Loss and ROC-AUC.",
    "explanation": "Probabilities carry ranking richness lost by hard thresholding.",
    "hint": "Thresholding erases confidence distance!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q9",
    "question": "What is Delayed Ground Truth in fraud/loan default evaluation?",
    "shortAnswer": "Actual defaults or card chargebacks may take 30–90 days to arrive—scoring models on immature recent days mislabels future defaults as `0`!",
    "explanation": "Wait full outcome window before building `y_true`.",
    "hint": "Avoid premature `y_true=0` labeling!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q10",
    "question": "How do multi-class models (`K >= 3`) convert `.predict_proba()` into `y_pred`?",
    "shortAnswer": "Usually via `argmax_k P(C_k | x)` picking the single highest-probability class.",
    "explanation": "Unless custom cost matrix weights classes differently.",
    "hint": "Argmax picks single winning class.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q11",
    "question": "Why should string labels be normalized (`.strip().lower()`) before metric calls?",
    "shortAnswer": "Prevents `'Spam'` and `'spam '` from splitting into fake extra classes inside Confusion Matrices.",
    "explanation": "Always verify `np.unique(y_true)` cleanly.",
    "hint": "Clean target text first!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q12",
    "question": "When `.predict()` outputs `1` on binary classification, what exact inequality held?",
    "shortAnswer": "For balanced standard classifiers, `P(y=1 | x) >= 0.50` (equivalently log-odds >= 0).",
    "explanation": "Default threshold is fixed at 0.50.",
    "hint": "p >= 0.5 -> 1.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q13",
    "question": "Give an example where `y_true` contains unavoidable Inter-Annotator Disagreement.",
    "shortAnswer": "Medical X-ray grading or sarcastic product review sentiment where two doctors/human raters disagree on 8% of tricky borderlines.",
    "explanation": "Sets theoretical Bayes human-level ceiling around 92%.",
    "hint": "Bayes error ceiling from label ambiguity.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q14",
    "question": "What happens if `test_size` accidentally omits any Actual `1` instances (`y_test` is all `0`)?",
    "shortAnswer": "Recall (`0/0`) becomes undefined (`ZeroDivisionError` / `0.0` warning); fix via `train_test_split(..., stratify=y)`.",
    "explanation": "Stratification guarantees representative Pos/Neg presence.",
    "hint": "Always pass `stratify=y`!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q15",
    "question": "In scikit-learn `DummyClassifier`, which strategy ignores X and predicts `y_pred` always equal to the most common `y_true`?",
    "shortAnswer": "`DummyClassifier(strategy='most_frequent')`.",
    "explanation": "Useful zero-intelligence benchmark.",
    "hint": "Compare against majority baseline!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q16",
    "question": "How do you derive Predicted Negative Count (`TN + FN`) from `y_pred` directly?",
    "shortAnswer": "`sum(1 for yp in y_pred if yp == 0)` (`N - sum(y_pred)`).",
    "explanation": "Vertical column sum of Predicted=0.",
    "hint": "Count zeros in `y_pred`!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q17",
    "question": "If `len(y_true) == 100` and `sum(y_true) == 25`, what do you know immediately without running any model?",
    "shortAnswer": "There are `25` Actual Positives (`TP+FN=25`) and `75` Actual Negatives (`TN+FP=75`)!",
    "explanation": "Total row supports are fixed upfront.",
    "hint": "P=25, N_neg=75.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q18",
    "question": "Why might a bank show probability scores (`82% risk`) instead of binary `Accept/Reject` on analyst screens?",
    "shortAnswer": "Human investigators treat gray-zone scores (40%–75%) differently from clear hits (>90%) or clear negatives (<10%).",
    "explanation": "Supports tiered review workflows.",
    "hint": "Triage tiers beat binary cutoffs.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q19",
    "question": "What happens to Precision vs Recall when `τ = 1.01` (impossible threshold)?",
    "shortAnswer": "`y_pred` becomes all `0` (`TP=0, FP=0`): Recall is `0.0`, Accuracy equals `TN/N`, Precision is undefined (`0/0`).",
    "explanation": "Matches zero-alarm dummy limit.",
    "hint": "No alerts sounded -> TP=FP=0.",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q20",
    "question": "What happens when `τ = 0.0` (predict everything `1`)?",
    "shortAnswer": "`TP = All Actual Positives`, so Recall = `100%` while `FP = All Actual Negatives` crushing Precision to baseline prevalence!",
    "explanation": "100% Recall alone is trivial without checking Precision!",
    "hint": "Calling everyone sick catches 100% sick + 100% healthy alarms!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q21",
    "question": "How does `Ordinal` mislabeling differ from `Nominal` misclassification?",
    "shortAnswer": "Predicting `Mild` when Actual=`Severe` vs `Normal` vs `Severe` differs in severity—ordinary Confusion Matrices treat both equally unless weighted via QWK/cost.",
    "explanation": "Watch ordinal tiers (Stages 1–4).",
    "hint": "Severity gap in ordered labels!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q22",
    "question": "When checking `y_true` vs `y_pred` visually row-by-row on errors, what should analysts log?",
    "shortAnswer": "Save Top False Positives (highest `p` where `y_true=0`) and Top False Negatives (lowest `p` where `y_true=1`) to discover label mistakes!",
    "explanation": "Fastest debugging technique in real ML teams.",
    "hint": "Audit confident mistakes first!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q23",
    "question": "True or False: Confident False Positives (`p=0.98, y_true=0`) often expose mislabeled `y_true` rows inside your dataset!",
    "shortAnswer": "True — frequently reveals human ground-truth typos worth cleaning.",
    "explanation": "Error analysis cleans datasets iteratively.",
    "hint": "Audit high-confidence errors!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q24",
    "question": "Can one model's `y_pred` outperform another in Accuracy while still having worse Precision and Recall on Class 1?",
    "shortAnswer": "Wait — if both N and P are fixed, usually not on BOTH if TN changes differently; wait: actually increasing TN (`FP` drops) raises BOTH Accuracy and Precision, while Recall can dip slightly!",
    "explanation": "Check actual numbers via Confusion Matrix always.",
    "hint": "Compare all 4 cells jointly.",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "eval-t2-q25",
    "question": "How do Topics 3–6 zoom into each quadrant formed by Actual & Predicted axes?",
    "shortAnswer": "Topic 3 studies `(Actual=1, Pred=1) TP`; Topic 4 studies `(0,0) TN`; Topic 5 studies `(0,1) FP`; Topic 6 studies `(1,0) FN`.",
    "explanation": "Maps all four matrix corners cleanly.",
    "hint": "Four cells, four dedicated topics!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  }
];

export default questions;
