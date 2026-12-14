import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic14_files/worked_example_1_constructing_a_confusion_matrix_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 1: Constructing a confusion matrix",
  "badgeCategory": "Worked Derivation • Tallying Raw Predictions Into 2×2 & 3×3 Matrices",
  "heroSummary": "Walk line-by-line from raw `(y_true, y_pred)` prediction pairs on 12 Barrackpore placement mock students to a verified scikit-learn 2×2 Confusion Matrix (`[[TN, FP], [FN, TP]]`) plus a 3-class `[Distinction, Merit, Pass]` matrix—checking every row marginal and total count checksum cleanly.",
  "kpis": [
    {
      "label": "Sample Cohort",
      "value": "N = 12 Students",
      "sub": "6 Actual Pass, 6 Fail"
    },
    {
      "label": "2×2 Result",
      "value": "TN=5, FP=1, FN=1, TP=5",
      "sub": "[[5, 1], [1, 5]]"
    },
    {
      "label": "Checksum Verify",
      "value": "5+1+1+5 = 12",
      "sub": "Row sums match actuals"
    },
    {
      "label": "Multi-Class Bonus",
      "value": "3×3 Matrix Built",
      "sub": "9-sample grade tally"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Input Data Starts Confusion Matrix Construction?",
      "body": "You begin with two parallel arrays of equal length N: ground-truth `y_true` and model forecast `y_pred` (here 12 students: 6 Actual `1` and 6 Actual `0`)."
    },
    {
      "heading": "Why Use Systematic Tally Marks Before Counting Ratios?",
      "body": "Scanning 12 or 20 pairs mentally without tally marks causes skipped rows or transposed FP/FN cells. Pairing index-by-index (`i=1..12`) and checking `Row0 + Row1 = N` eliminates human slip-ups."
    },
    {
      "heading": "How Do We Construct Both Binary & Multi-Class Matrices Step-by-Step?",
      "body": "Step 1: Draw blank labeled grid (Actual on rows `[0, 1]`, Predicted on columns `[0, 1]`). Step 2: Walk `i = 1..12` incrementing `matrix[y_true[i]][y_pred[i]]`. Step 3: Verify row sums match Actual counts (`6` and `6`) and total equals `N=12`."
    },
    {
      "heading": "When Must Axis Labels Be Explicitly Printed Alongside Numbers?",
      "body": "Always write `Actual (Rows) \\ Pred (Cols)` right on exam sheets so graders immediately verify `[0, 1]` sklearn ordering vs Pos-first conventions."
    }
  ],
  "metaphors": [
    {
      "icon": "📥",
      "title": "Four Sorting Bins on a Desk",
      "text": "Drop each student envelope into one of 4 trays: `(0,0)->TN`, `(0,1)->FP`, `(1,0)->FN`, `(1,1)->TP` until the 12-card stack is empty!"
    },
    {
      "icon": "☑️",
      "title": "Double-Entry Ledger Checksum",
      "text": "Like tallying cash in AccoTax accounting—Row sums MUST equal Actual counts (`6+6=12`) and Column sums MUST equal Predicted counts (`6+6=12`)."
    },
    {
      "icon": "🧮",
      "title": "Extending Trays From 2×2 to 3×3",
      "text": "With 3 classes `[Distinction, Merit, Pass]`, place 9 bins cleanly: diagonal bins hold exact matches while 6 off-diagonal bins reveal grade shifts!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Index Batch",
      "Paired `(y_true, y_pred)`",
      "Assigned Cell",
      "Running Tallies"
    ],
    "rows": [
      [
        "Students #1–#4",
        "(1,1), (1,1), (1,1), (1,1)",
        "TP (+4)",
        "TP = 4"
      ],
      [
        "Students #5–#6",
        "(1,0), (1,1)",
        "FN (+1), TP (+1)",
        "TP = 5, FN = 1 (Row 1 = 6)"
      ],
      [
        "Student #7",
        "(0,1)",
        "FP (+1)",
        "FP = 1"
      ],
      [
        "Students #8–#12",
        "(0,0)×5",
        "TN (+5)",
        "TN = 5 (Row 0 = 6, Total N = 12)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Index-Pair Tallying",
      "definition": "Reading `(y_true[i], y_pred[i])` sequentially to accumulate matrix bin counts.",
      "relevance": "Prevents double-counting or skipped items."
    },
    {
      "term": "Row Support Checksum",
      "definition": "Verifying each Actual row adds strictly to the class frequency in `y_true`.",
      "relevance": "Catches transposition or counting errors."
    },
    {
      "term": "Multi-Class Matrix Trace",
      "definition": "Sum of diagonal `CM[k, k]` across all `K` grades.",
      "relevance": "Divided by N gives overall multi-class Accuracy."
    },
    {
      "term": "Label Ordering Contract",
      "definition": "Consistent ascending index map `{0: 0, 1: 1}` vs `{'Pass': 2, 'Fail': 0}`.",
      "relevance": "Explicit `labels=[...]` prevents alphabetical surprises."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Matrix Cell Accumulator Rule",
      "equation": "CM[y_true[i], y_pred[i]]  +=  1   for i = 0 .. N-1",
      "notes": "Direct O(N) single-pass algorithm."
    },
    {
      "name": "Constructed Binary Result (`[0, 1]`)",
      "equation": "CM = [ [TN=5, FP=1],\n       [FN=1, TP=5] ]",
      "notes": "Row 0 sum = 6, Row 1 sum = 6, Total = 12."
    },
    {
      "name": "Immediate Derived Checksum",
      "equation": "Acc = (5+5)/12 = 83.33%  |  Prec = 5/6 = 83.33%  |  Rec = 5/6 = 83.33%",
      "notes": "Clean starting base feeding Worked Examples 2–5!"
    },
    {
      "name": "Zero-Error Checksum",
      "equation": "Σ_r Σ_c CM[r, c]  ==  len(y_true)  ==  len(y_pred)",
      "notes": "Verify before writing final exam summary!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Mock Placement Test",
      "title": "Tallying 12 Student Forecasts From Scratch",
      "detail": "Sachin walked 12 actual vs predicted labels onto paper cleanly, spotting Student #5 `(1,0) FN` and Student #7 `(0,1) FP` immediately."
    },
    {
      "location": "Kolkata University Grade Sheet",
      "title": "3×3 Matrix for Distinction / Merit / Pass",
      "detail": "Tracking 9 students showed 7 diagonal hits (77.8% Accuracy) and zero 2-tier jumps (`Distinction` never confused with `Pass`!)."
    },
    {
      "location": "Chandan Pukur Lab Audit",
      "title": "Catching Transposed Excel Columns",
      "detail": "When Mahima's Excel pivot put `Predicted` on rows instead of columns, her row totals matched predicted counts instead of actuals—catching the flip cleanly!"
    },
    {
      "location": "Shyamnagar String Class Bug Fix",
      "title": "Passing `labels=['Fail', 'Pass']` Explicitly",
      "detail": "Avoided silent alphabetical sorting surprises when multi-class strings entered Python."
    }
  ],
  "pitfalls": [
    "Reversing rows and columns halfway through tallying (`putting (0,1) into bottom-left instead of top-right`).",
    "Forgetting to sum all four cells (`5+1+1+5=12`) to ensure none of the N items were skipped.",
    "Constructing a 3×3 matrix using alphabetical order instead of natural ordered grade tiers `[Pass, Merit, Distinction]`.",
    "Passing mismatched-length arrays into zip/counting loops."
  ],
  "bestPractices": [
    "Draw explicit axis words `ACTUAL` (vertical left) and `PREDICTED` (horizontal top) BEFORE filling any number.",
    "Tally items in groups of 4–5 with a checkmark so you don't lose place on 20-item lists.",
    "Run BOTH row-sum checks (`TN+FP == sum(Actual 0)`, `FN+TP == sum(Actual 1)`) and grand total `== N`.",
    "Move cleanly into Topics 15–18 using your verified grid!"
  ],
  "hintPrompt": "Why should you ALWAYS check `Row0_sum == count(y_true == 0)` AND `Col0_sum == count(y_pred == 0)` right after building a Confusion Matrix by hand?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Build the sklearn `[0, 1]` matrix for `y_true = [1, 0, 1, 0, 1, 0, 0, 1]` and `y_pred = [1, 1, 1, 0, 0, 0, 0, 1]`.",
      "options": [
        {
          "label": "A",
          "text": "TN=3, FP=1, FN=1, TP=3 -> [[3, 1], [1, 3]]"
        },
        {
          "label": "B",
          "text": "TN=3, FP=0, FN=2, TP=3"
        },
        {
          "label": "C",
          "text": "TN=4, FP=1, FN=0, TP=3"
        },
        {
          "label": "D",
          "text": "TN=1, FP=3, FN=3, TP=1"
        }
      ],
      "correct": "A",
      "explanation": "Pos pairs: (1,1),(1,1),(0->FN? index4 is (1,0)),(1,1) => 3 TP, 1 FN. Neg pairs: (0,1)->FP, (0,0)×3 => 3 TN, 1 FP!"
    },
    {
      "id": 2,
      "scenario": "In a 3×3 Confusion Matrix built on `N = 30` test items (`rows=Actual`), Row 0 sums to 12, Row 1 sums to 10, and Row 2 sums to 7 (`total = 29`). What happened?",
      "options": [
        {
          "label": "A",
          "text": "One item from the 30-sample list was accidentally skipped or miscounted (`checksum 29 != 30`!)"
        },
        {
          "label": "B",
          "text": "Nothing wrong—rounding difference"
        },
        {
          "label": "C",
          "text": "Multi-class matrices ignore 1 class"
        },
        {
          "label": "D",
          "text": "Missing diagonal reduces sum by 1"
        }
      ],
      "correct": "A",
      "explanation": "Grand sum MUST equal exact N (`30`); checksum discrepancy catches counting omissions instantly!"
    }
  ],
  "labFileName": "worked_example_1_constructing_a_confusion_matrix_lab.py",
  "teacherNote": "Tell Debangshu: NEVER pass `.predict_proba()` directly into `confusion_matrix()`—threshold probabilities to `0/1` first! Conversely, pass `.predict_proba()[:, 1]` into `roc_auc_score()`!"
};

export default function Topic14() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
