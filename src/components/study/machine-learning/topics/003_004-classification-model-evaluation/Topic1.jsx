import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic1_files/confusion_matrix_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Confusion matrix",
  "badgeCategory": "Core Table • 2×2 Error Anatomy & Multi-Class Heatmaps",
  "heroSummary": "The Confusion Matrix is the master score-grid of classification evaluation: cross-tabulating every Actual ground-truth label against every Predicted label so you can read correct diagonal hits (TP, TN) and directional errors (FP, FN) at a single glance.",
  "kpis": [
    {
      "label": "Correct Diagonal",
      "value": "TP + TN",
      "sub": "Main diagonal cells"
    },
    {
      "label": "Error Off-Diagonal",
      "value": "FP + FN",
      "sub": "Where model got confused"
    },
    {
      "label": "Table Dimensions",
      "value": "K × K Grid",
      "sub": "2×2 binary, K×K multi-class"
    },
    {
      "label": "Total Constraint",
      "value": "TP+TN+FP+FN = N",
      "sub": "All test queries accounted"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Confusion Matrix?",
      "body": "A Confusion Matrix (error matrix) is a K×K contingency table comparing true labels `y_true` along one axis against predicted labels `y_pred` along the other axis—revealing exactly how many instances of Class `i` were predicted as Class `j`."
    },
    {
      "heading": "Why Do Different Textbooks Flip Axes & Where Does Sklearn Place Them?",
      "body": "Crucial convention note: Scikit-learn's `confusion_matrix(y_true, y_pred)` places **Actual rows vertically** (`row 0 = Neg, row 1 = Pos`) and **Predicted columns horizontally**, so `[[TN, FP], [FN, TP]]`. Some statistics textbooks flip Positive first `[[TP, FN], [FP, TN]]` or put Predicted on rows—ALWAYS read cell axis labels carefully!"
    },
    {
      "heading": "How Do All Major Classification Metrics Derive From It?",
      "body": "Accuracy takes main diagonal `(TP+TN)/N`. Precision looks down Predicted Positive column `TP/(TP+FP)`. Recall looks across Actual Positive row `TP/(TP+FN)`. Specificity looks across Actual Negative row `TN/(TN+FP)`. Every single scalar rate reads straight off the grid!"
    },
    {
      "heading": "When Should You Inspect Normalized vs Raw Count Matrices?",
      "body": "Inspect raw counts to judge exact headcounts (`12 false alerts / day`); inspect row-normalized percentages (`normalize='true'`) on imbalanced or multi-class problems to spot per-class recall percentages clearly."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Diagonal Bullseye Highway",
      "text": "A flawless classifier lights up strictly along its top-left-to-bottom-right diagonal (`[TP, TN]` or `[C0->C0, C1->C1, C2->C2]`) with pure ZEROS off-diagonal!"
    },
    {
      "icon": "🧭",
      "title": "Always Read Axis Labels Before Dividing!",
      "text": "Like a compass on a map, never assume where `0` vs `1` or `Actual` vs `Predicted` sits—check row/column headers first so you never swap FP and FN!"
    },
    {
      "icon": "🔀",
      "title": "Row Sums = Reality, Column Sums = Forecasts",
      "text": "Adding across Row 1 (`TP + FN`) tells how many Positives REALLY existed; adding down Column 1 (`TP + FP`) tells how many alarms the model sounded!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Convention Layout",
      "Top-Left Cell",
      "Top-Right Cell",
      "Bottom-Left Cell",
      "Bottom-Right Cell"
    ],
    "rows": [
      [
        "Sklearn (`labels=[0, 1]`, Actual=Row)",
        "TN (0->0)",
        "FP (0->1)",
        "FN (1->0)",
        "TP (1->1)"
      ],
      [
        "Textbook Pos-First (Actual=Row, Pos=Row 0)",
        "TP (1->1)",
        "FN (1->0)",
        "FP (0->1)",
        "TN (0->0)"
      ],
      [
        "Swapped Axes (Predicted=Row, Actual=Col, Pos First)",
        "TP (1->1)",
        "FP (0->1)",
        "FN (1->0)",
        "TN (0->0)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Main Diagonal",
      "definition": "Cells where Predicted Class equals Actual Class (`i == j`).",
      "relevance": "Sum divided by N equals overall Accuracy."
    },
    {
      "term": "Off-Diagonal Cells",
      "definition": "Misclassification counts (`i != j`) highlighting specific class pairs confused.",
      "relevance": "Shows e.g. 'Cat' confused mostly with 'Fox', rarely with 'Car'."
    },
    {
      "term": "Row Support",
      "definition": "Sum across one Actual class row (`TP + FN` for Pos; `TN + FP` for Neg).",
      "relevance": "Matches `support` column in sklearn classification_report."
    },
    {
      "term": "Sklearn `.ravel()` Order",
      "definition": "`tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()` for default `[0, 1]` sorting.",
      "relevance": "CRITICAL Python interview & exam snippet!"
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Sklearn Binary Confusion Matrix `[labels=[0, 1]]`",
      "equation": "CM = [ [TN, FP],\n       [FN, TP] ]   ⇒   tn, fp, fn, tp = cm.ravel()",
      "notes": "Row 0 = Actual Negative; Row 1 = Actual Positive (ascending label sort)."
    },
    {
      "name": "Row Marginal Constraint (Ground Truth)",
      "equation": "Actual Positives P = TP + FN   |   Actual Negatives N_neg = TN + FP",
      "notes": "Row sums NEVER change when you tune model threshold τ—reality stays fixed!"
    },
    {
      "name": "Column Marginal Constraint (Predictions)",
      "equation": "Predicted Positives = TP + FP   |   Predicted Negatives = TN + FN",
      "notes": "Shifting threshold τ moves cases horizontally between Predicted Positive and Negative columns!"
    },
    {
      "name": "Multi-Class Generalization (K Classes)",
      "equation": "CM_{i,j} = count( Actual == i  AND  Predicted == j ) ,   Acc = Σ_i CM_{i,i} / N",
      "notes": "Per-class Recall_i = CM_{i,i} / Σ_j CM_{i,j}; Per-class Precision_j = CM_{j,j} / Σ_i CM_{i,j}."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Optical Character Reader",
      "title": "10×10 Digit Matrix Exposing `'3'` vs `'8'`",
      "detail": "Accuracy was 94%, yet the 10×10 Confusion Matrix pinpointed that 38% of all mistakes came strictly from handwritten `'3'` misclassified as `'8'`—fixing pen-stroke thinning solved it immediately."
    },
    {
      "location": "Kolkata Library Book Genre Classifier",
      "title": "Sklearn `.ravel()` Unpack Bug Prevented",
      "detail": "Mahima passed `labels=[1, 0]` to flip TP top-left while still unpacking `tn, fp, fn, tp = cm.ravel()`, inverting every metric until checking labeled heatmap axes!"
    },
    {
      "location": "Naihati Plant Disease Detector",
      "title": "Row-Normalized Heatmap Across Uneven Crops",
      "detail": "Normalizing rows revealed `'Leaf Spot'` had 95% recall while rare `'Mosaic Virus'` dropped to 40% recall."
    },
    {
      "location": "Ichapur Clinic COVID/Flu Triage",
      "title": "Fixing Multi-Class False Reassurance",
      "detail": "Inspecting off-diagonals verified risky cases never confused `'Pneumonia'` for `'Healthy'`."
    }
  ],
  "pitfalls": [
    "Blindly assuming top-left is ALWAYS `TP` without checking whether `0` comes before `1` or which axis is Actual!",
    "Unpacking `tn, fp, fn, tp = confusion_matrix(y, pred).ravel()` AFTER manually overriding `labels=[1, 0]` (`ravel` returns `[tp, fn, fp, tn]` when flipped!).",
    "Forgetting `confusion_matrix(y_true, y_pred)` argument order (`y_true` FIRST, `y_pred` SECOND—swapping transposes FP and FN!).",
    "Looking only at raw matrix colors on imbalanced data where massive TN visually hides awful FN."
  ],
  "bestPractices": [
    "Always render labeled axes via `ConfusionMatrixDisplay.from_predictions(y_test, y_pred, display_labels=[...])`.",
    "Double-check argument order strictly: `(y_true, y_pred)` first actual, second predicted!",
    "Sum `row_0 + row_1` to confirm total test count N matches `len(y_test)`.",
    "Keep default sorting (`[0, 1]`) when calling `tn, fp, fn, tp = cm.ravel()` in Python."
  ],
  "hintPrompt": "Why must `Actual Positives = TP + FN` stay completely constant regardless of which classifier you evaluate on the exact same test dataset?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You run default `cm = confusion_matrix(y_true, y_pred)` in scikit-learn (`classes [0, 1]`) and get `[[45, 5], [10, 40]]`. What is `FP` and what is `FN`?",
      "options": [
        {
          "label": "A",
          "text": "TN=45, FP=5 (Actual 0 predicted 1), FN=10 (Actual 1 predicted 0), TP=40"
        },
        {
          "label": "B",
          "text": "TP=45, FN=5, FP=10, TN=40"
        },
        {
          "label": "C",
          "text": "TN=45, FN=5, FP=10, TP=40"
        },
        {
          "label": "D",
          "text": "TP=40, FP=10, FN=5, TN=45"
        }
      ],
      "correct": "A",
      "explanation": "Default sklearn matrix orders `[0, 1]` on rows=Actual, cols=Predicted: `[[TN, FP], [FN, TP]]`."
    },
    {
      "id": 2,
      "scenario": "If you pass `confusion_matrix(y_pred, y_true)` by accidentally swapping arguments, what happens to `FP` and `FN`?",
      "options": [
        {
          "label": "A",
          "text": "The matrix transposes cleanly, silently swapping FP and FN (Precision and Recall trade places!)"
        },
        {
          "label": "B",
          "text": "Python throws TypeError"
        },
        {
          "label": "C",
          "text": "TP swaps with TN"
        },
        {
          "label": "D",
          "text": "Accuracy changes"
        }
      ],
      "correct": "A",
      "explanation": "Diagonal `(TN, TP)` stays same (Accuracy unchanged), while off-diagonals transpose—swapping Precision and Recall!"
    }
  ],
  "labFileName": "confusion_matrix_lab.py",
  "teacherNote": "Drill this habit in Barrackpore lab: ALWAYS check `Actual` vs `Predicted` axis orientation FIRST before reading a Confusion Matrix—half of exam mix-ups happen when textbooks flip `[Pos, Neg]` vs sklearn's `[0, 1]`!"
};

export default function Topic1() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
