/**
 * Topic 14: Worked Example 1: Constructing a confusion matrix
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t14-q1",
    "question": "State the 3-step manual workflow to build a Confusion Matrix from lists `y_true` and `y_pred`.",
    "shortAnswer": "1) Draw labeled grid (`Actual` rows, `Pred` cols); 2) Tally every `(y_true[i], y_pred[i])` pair; 3) Verify Row/Col/Grand totals match exact N.",
    "explanation": "Prevents skipped or transposed items.",
    "hint": "Grid -> Tally -> Checksum!",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q2",
    "question": "In Worked Example 1 (`N = 12`), verify the counts of `TP, TN, FP, FN`.",
    "shortAnswer": "`TP = 5, FN = 1, FP = 1, TN = 5` (`[[5, 1], [1, 5]]`).",
    "explanation": "Student #5 was FN `(1,0)` and Student #7 was FP `(0,1)`.",
    "hint": "5+1+1+5 = 12.",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q3",
    "question": "What happens if your raw arrays have `len(y_true) != len(y_pred)`?",
    "shortAnswer": "Comparison is invalid—check slicing or dropped indices before matrix tallying.",
    "explanation": "1-to-1 sample alignment mandatory.",
    "hint": "Equal lengths required!",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q4",
    "question": "Compute `[[TN, FP], [FN, TP]]` for `yt=[0,0,1,1,1], yp=[0,1,1,0,1]`.",
    "shortAnswer": "`TN=1, FP=1, FN=1, TP=2` -> `[[1, 1], [1, 2]]`.",
    "explanation": "Row0=2, Row1=3, Sum=5.",
    "hint": "Check index-by-index!",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q5",
    "question": "When building a 3×3 matrix `[Fail, Pass, Merit]`, how many off-diagonal error bins exist?",
    "shortAnswer": "`9 − 3 = 6` distinct misclassification cells.",
    "explanation": "K² − K = 3(2) = 6.",
    "hint": "K² minus K diagonal.",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q6",
    "question": "Why check Row sums equal Actual counts AND Column sums equal Predicted counts?",
    "shortAnswer": "Guarantees neither rows nor columns transposed accidentally.",
    "explanation": "Two-way cross-check.",
    "hint": "Row = Actual; Col = Predicted.",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q7",
    "question": "What Python helper builds arbitrary K×K confusion matrices cleanly without external imports?",
    "shortAnswer": "`cm[label_to_idx[yt]][label_to_idx[yp]] += 1` inside a loop over `zip(y_true, y_pred)`.",
    "explanation": "Pure O(N) list indexing.",
    "hint": "Index map dictionary + nested list!",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q8",
    "question": "If `labels=['Cat', 'Dog', 'Fox']` appears in `confusion_matrix` WITHOUT `labels=` argument, how does sklearn order axes?",
    "shortAnswer": "Sorted lexicographically alphabetically (`['Cat', 'Dog', 'Fox']`)—be careful when strings don't sort intuitively (`'High', 'Low', 'Med'`)!",
    "explanation": "'High', 'Low', 'Medium' sorts alphabetically backwards!",
    "hint": "Alphabetical default ordering!",
    "level": "Basic",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q9",
    "question": "Notice that `'High', 'Low', 'Medium'` sorts alphabetically into `'High' (0), 'Low' (1), 'Medium' (2)`. How do you keep natural ordinal order?",
    "shortAnswer": "Pass `labels=['Low', 'Medium', 'High']` explicitly into `confusion_matrix(..., labels=...)`!",
    "explanation": "Essential cleanup for ordinal multi-class matrices.",
    "hint": "Pass `labels=[...]` explicitly!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q10",
    "question": "In Worked Example 1, what single change converts `Student #5 (1,0)` into `TP`?",
    "shortAnswer": "Lowering threshold slightly so Student #5 predicts `1` shifts Row 1 from `[1, 5]` to `[0, 6]`!",
    "explanation": "Total Row 1 stays 6 cleanly.",
    "hint": "FN becomes TP!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q11",
    "question": "How many correct predictions lie on the diagonal of Worked Example 1 (`[[5,1],[1,5]]`)?",
    "shortAnswer": "`5 + 5 = 10` correct out of `12` (`83.33%` Accuracy).",
    "explanation": "Off-diagonals `1 + 1 = 2` errors.",
    "hint": "Sum main diagonal!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q12",
    "question": "What if all 12 test predictions were `0` on `[1,1,1,1,1,1,0,0,0,0,0,0]`?",
    "shortAnswer": "`[[6, 0], [6, 0]]`: Column 1 (Predicted 1) stays `[0, 0]` (`Precision=0/0, Recall=0%`)!",
    "explanation": "Empty column signals constant negative dummy.",
    "hint": "Column 1 sums to zero!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q13",
    "question": "Why is `ConfusionMatrixDisplay` in sklearn preferred over printing raw unlabelled NumPy arrays in notebooks?",
    "shortAnswer": "Draws color heatmap WITH clear class names on both True & Predicted axes automatically.",
    "explanation": "Eliminates manual reading slips.",
    "hint": "Visual labels prevent axis flips!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q14",
    "question": "Suppose a 4×4 matrix has trace `36` and grand total `45`. Find overall Accuracy.",
    "shortAnswer": "`36 / 45 = 4 / 5 = 80.0%`.",
    "explanation": "Trace / Grand total.",
    "hint": "36 / 45 = 0.80.",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q15",
    "question": "If Row `'Spam'` (`Actual`) contains `[Ham=2, Promo=3, Spam=15]`, compute `'Spam'` Recall immediately.",
    "shortAnswer": "`15 / (2 + 3 + 15) = 15 / 20 = 75.0%`.",
    "explanation": "Row diagonal divided by Row sum.",
    "hint": "15 / 20!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q16",
    "question": "If Column `'Spam'` (`Pred`) contains `[Ham=1, Promo=4, Spam=15]`, compute `'Spam'` Precision immediately.",
    "shortAnswer": "`15 / (1 + 4 + 15) = 15 / 20 = 75.0%`.",
    "explanation": "Col diagonal divided by Col sum.",
    "hint": "15 / 20!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q17",
    "question": "Verify what `normalize='pred'` vs `normalize='true'` does in sklearn `confusion_matrix()`.",
    "shortAnswer": "`'true'` divides every row by its sum (diagonal = Recall!); `'pred'` divides every column by its sum (diagonal = Precision!).",
    "explanation": "Handy built-in option!",
    "hint": "true->Row(Recall); pred->Col(Precision)!",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q18",
    "question": "What does `normalize='all'` divide every cell by?",
    "shortAnswer": "Divides every cell by grand total `N` so matrix cells represent joint probabilities summing to `1.000`.",
    "explanation": "Diagonal sums cleanly to Accuracy.",
    "hint": "Cell / N.",
    "level": "Intermediate",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q19",
    "question": "When checking multi-label data (`1` movie can be BOTH `Action` and `Comedy`), why does standard `confusion_matrix` fail?",
    "shortAnswer": "Standard `confusion_matrix` assumes single label per sample; use `multilabel_confusion_matrix(y_true, y_pred)` to emit one `2×2` grid per tag!",
    "explanation": "Per-tag binary matrices.",
    "hint": "`multilabel_confusion_matrix`!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q20",
    "question": "If `TP=8, FN=2, FP=3, TN=7`, write both Sklearn layout and Pos-First layout cleanly.",
    "shortAnswer": "Sklearn `[0,1]`: `[[7, 3], [2, 8]]`; Pos-First `[1,0]`: `[[8, 2], [3, 7]]`.",
    "explanation": "Both convey identical data once rows/cols are labeled clearly.",
    "hint": "Label axes explicitly!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q21",
    "question": "Verify `row0_sum + row1_sum` vs `col0_sum + col1_sum` in `[[7,3],[2,8]]`.",
    "shortAnswer": "Rows: `10 + 10 = 20`; Cols: `(7+2) + (3+8) = 9 + 11 = 20`.",
    "explanation": "Both grand sums equal 20.",
    "hint": "Grand sum invariant!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q22",
    "question": "Why should raw string arrays never carry trailing spaces before building a Confusion Matrix?",
    "shortAnswer": "`'Spam'` vs `'Spam '` makes a 2×2 matrix blow up into 3×3 unexpectedly!",
    "explanation": "Strip whitespace upfront.",
    "hint": "Clean strings first!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q23",
    "question": "Suppose `y_pred` came as floats `[0.82, 0.41, 0.67]`. What step MUST happen BEFORE `confusion_matrix(y_true, ...)`?",
    "shortAnswer": "Convert probabilities to discrete classes using threshold `τ`: `(probs >= 0.5).astype(int)`!",
    "explanation": "Passing continuous floats throws `'Classification metrics can't handle a mix of binary and continuous targets'`!",
    "hint": "Threshold floats to 0/1 first!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q24",
    "question": "What sklearn error triggers if you pass `.predict_proba()` into `confusion_matrix()` directly?",
    "shortAnswer": "`ValueError: Classification metrics can't handle a mix of binary and continuous targets`.",
    "explanation": "Remember: Confusion Matrix needs hard discrete labels; ROC/PR need continuous scores!",
    "hint": "Hard predictions for CM; probabilities for AUC!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  },
  {
    "id": "eval-t14-q25",
    "question": "Connect Topic 14 straight into Topics 15–18.",
    "shortAnswer": "Now that we know how to construct a verified Confusion Matrix cleanly from raw forecasts, Topics 15–18 compute Accuracy, Precision, Recall, and F1 step by step from `[TN, FP, FN, TP]`!",
    "explanation": "Matrix first -> ratios next.",
    "hint": "Next: Accuracy, Precision, Recall, F1 worked math!",
    "level": "Advanced",
    "codeExample": "# Topic 14"
  }
];

export default questions;
