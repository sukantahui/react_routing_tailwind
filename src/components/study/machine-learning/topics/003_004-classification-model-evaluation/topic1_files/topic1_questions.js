/**
 * Topic 1: Confusion matrix
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t1-q1",
    "question": "Define a Confusion Matrix in one clear sentence.",
    "shortAnswer": "A K×K table cross-tabulating Actual true labels against Model Predicted labels to count correct hits and exact confusion errors.",
    "explanation": "Decomposes errors far deeper than Accuracy.",
    "hint": "Actual vs Predicted table!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q2",
    "question": "State exact cell layout returned by `sklearn.metrics.confusion_matrix(y_true, y_pred)` for binary `[0, 1]`.",
    "shortAnswer": "Row 0: `[TN, FP]`; Row 1: `[FN, TP]`.",
    "explanation": "Rows = Actual sorted `[0,1]`; Cols = Predicted sorted `[0,1]`.",
    "hint": "[[TN, FP], [FN, TP]]!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q3",
    "question": "What happens if someone calls `confusion_matrix(y_pred, y_true)` backwards?",
    "shortAnswer": "Matrix transposes, swapping `FP` and `FN` while keeping `TN` and `TP` intact.",
    "explanation": "Swaps Precision and Recall silently without raising an error.",
    "hint": "Always pass `y_true` FIRST!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q4",
    "question": "Write the single Python unpacking line for scikit-learn's 2×2 matrix.",
    "shortAnswer": "`tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()`.",
    "explanation": "Works cleanly whenever classes are sorted `[0, 1]`.",
    "hint": "Reads row-major top-left to bottom-right.",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q5",
    "question": "What do main-diagonal cells represent in ANY K×K Confusion Matrix?",
    "shortAnswer": "Instances where Predicted Class equals Actual Class (`Accuracy = sum(diagonal) / N`).",
    "explanation": "Higher diagonal concentration means better model accuracy.",
    "hint": "Trace / N = Accuracy!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q6",
    "question": "How do you compute Recall for Class `Spam` directly from a 3×3 matrix `[[Ham], [Promo], [Spam]]` (rows=Actual)?",
    "shortAnswer": "Divide diagonal cell `CM[Spam, Spam]` by the sum of the ENTIRE `Spam` row.",
    "explanation": "Row sum equals total true Spam messages.",
    "hint": "Recall reads horizontally along Actual row!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q7",
    "question": "How do you compute Precision for Class `Spam` from that same 3×3 matrix?",
    "shortAnswer": "Divide diagonal cell `CM[Spam, Spam]` by the sum of the ENTIRE Predicted `Spam` column.",
    "explanation": "Column sum equals all predictions flagged as Spam.",
    "hint": "Precision reads vertically down Predicted column!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q8",
    "question": "What constant invariant checks whether you counted every test query in a Confusion Matrix?",
    "shortAnswer": "Sum of ALL cells in the matrix MUST equal `len(y_test)` (`TP+TN+FP+FN == N`).",
    "explanation": "Instant sanity check on handwritten matrices.",
    "hint": "Total cells == dataset count N!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q9",
    "question": "Why do row sums remain fixed across two different classifiers on the same test set?",
    "shortAnswer": "Because row sums equal ground-truth `Actual` class counts (`P = TP+FN`, `N_neg = TN+FP`), which depend only on test labels.",
    "explanation": "Models shift column sums (Predicted), never row sums (Actual).",
    "hint": "Reality doesn't change when you swap models!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q10",
    "question": "When is `normalize='true'` useful in `ConfusionMatrixDisplay`?",
    "shortAnswer": "Displays percentages along every Actual row so minority class Recall stays visually visible next to huge majority counts.",
    "explanation": "Prevents color saturation from hiding poor minority recall.",
    "hint": "Normalizes each Actual class to 100%.",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q11",
    "question": "What triggers `confusion_matrix(..., labels=[1, 0])` danger with `.ravel()`?",
    "shortAnswer": "Reordering `labels=[1, 0]` flips cell layout to `[[TP, FN], [FP, TN]]`, breaking `tn, fp, fn, tp = cm.ravel()` order!",
    "explanation": "Verify label order before unpacking tuples.",
    "hint": "Default ascending order vs explicit Pos-first.",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q12",
    "question": "How many cells appear inside a 5-class classification Confusion Matrix?",
    "shortAnswer": "`5 × 5 = 25` cells (`5` correct diagonal + `20` off-diagonal error types).",
    "explanation": "Scales as K².",
    "hint": "K × K grid.",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q13",
    "question": "Why does `TP + FP` change whenever decision threshold `τ` drops from 0.7 to 0.3?",
    "shortAnswer": "More samples cross `p >= τ`, moving predictions horizontally into the Predicted Positive column.",
    "explanation": "Both TP and FP typically rise together as τ falls.",
    "hint": "Threshold shifts Predicted column boundaries!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q14",
    "question": "Contrast Error Matrix vs Contingency Table.",
    "shortAnswer": "A Confusion Matrix is specifically a square contingency table sharing identical domain labels (`Classes`) on both axes.",
    "explanation": "Allows diagonal correctness alignment.",
    "hint": "Same categories on rows and columns.",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q15",
    "question": "In an optical digit matrix, `CM['5', '3'] = 18` while `CM['3', '5'] = 2` (`rows=Actual`). What asymmetric confusion exists?",
    "shortAnswer": "18 true `'5'` digits were misread as `'3'`, whereas `'3'` was rarely misread as `'5'`.",
    "explanation": "Directs data augmentation strictly toward tricky `'5'` loops.",
    "hint": "Asymmetric off-diagonal spike!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q16",
    "question": "If a 2×2 matrix equals `[[50, 0], [0, 50]]`, compute Accuracy, Precision, Recall, Specificity, and F1.",
    "shortAnswer": "All five equal `100.0%` (`1.00`)!",
    "explanation": "Zero off-diagonal errors represent ideal separation.",
    "hint": "FP = 0 and FN = 0 -> 1.00 across everything!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q17",
    "question": "Can two matrices with identical diagonals `TN=40, TP=40` have different Precision and Recall?",
    "shortAnswer": "Yes! `FP=15, FN=5` gives lower Precision (`72.7%`) & higher Recall (`88.9%`), whereas `FP=5, FN=15` flips them cleanly.",
    "explanation": "Demonstrates why off-diagonals must be inspected individually.",
    "hint": "Compare [[40,15],[5,40]] vs [[40,5],[15,40]].",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q18",
    "question": "What happens in sklearn if `y_test` has only 1 sample class present locally during a bad split?",
    "shortAnswer": "Passing explicit `labels=[0, 1]` guarantees consistent 2×2 matrix shape instead of collapsing to a 1×1 array.",
    "explanation": "Prevents unpacking `ValueError` in CV loops.",
    "hint": "Always pass `labels=[0, 1]` inside `.ravel()` pipelines!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q19",
    "question": "How does string ordering affect `confusion_matrix(['Spam', 'Ham'], ...)` without `labels=`?",
    "shortAnswer": "Alphabetical sort puts `'Ham'` first (`0`) and `'Spam'` second (`1`), matching `0/1` convention cleanly unless positive comes alphabetically first (`'Abnormal'`, `'Normal'`)!",
    "explanation": "Passing explicit `labels=['Neg', 'Pos']` avoids surprises.",
    "hint": "Beware alphabetical sorting of string classes!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q20",
    "question": "In medical literature where rows=Predicted and cols=Actual (Pos top-left), where sits False Positive?",
    "shortAnswer": "Top-right cell (`Predicted = Pos` row intersecting `Actual = Neg` column).",
    "explanation": "Always read axis text (`Predicted` vs `Actual`)—never memorize blind corners!",
    "hint": "Read both cell headers!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q21",
    "question": "Write `Precision` and `Recall` using only cell indices `CM[r, c]` on `[[TN, FP], [FN, TP]]`.",
    "shortAnswer": "Precision = `CM[1,1] / (CM[0,1] + CM[1,1])`; Recall = `CM[1,1] / (CM[1,0] + CM[1,1])`.",
    "explanation": "Col 1 denominator vs Row 1 denominator.",
    "hint": "Remember indices `[row, col]`!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q22",
    "question": "What is Type I vs Type II Error inside the Confusion Matrix?",
    "shortAnswer": "Type I Error = `FP` (False Alarm); Type II Error = `FN` (Missed Detection).",
    "explanation": "Direct parallel with statistical hypothesis testing.",
    "hint": "FP = Type I; FN = Type II.",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q23",
    "question": "How do you compute Macro-F1 across a 4×4 matrix cleanly?",
    "shortAnswer": "Compute F1 separately for each of the 4 classes and take their unweighted arithmetic average.",
    "explanation": "Every class gets equal weight regardless of class count.",
    "hint": "Unweighted mean of per-class F1s.",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q24",
    "question": "Why should a report show BOTH raw count matrix and normalized matrix?",
    "shortAnswer": "Raw counts show operational volume (e.g. 400 manual reviews/day); normalized percentages reveal per-class error rates cleanly.",
    "explanation": "Complete engineering transparency.",
    "hint": "Counts give workload; percentages give rate!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "eval-t1-q25",
    "question": "How do Topics 2–6 build directly out of the Confusion Matrix cells?",
    "shortAnswer": "Topic 2 defines the two axes (`Actual` vs `Predicted`), and Topics 3–6 zoom into each individual quadrant (`TP`, `TN`, `FP`, `FN`) with real consequences.",
    "explanation": "Deep mastery of every cell before ratios.",
    "hint": "Axes -> 4 Quadrants -> Ratios.",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  }
];

export default questions;
