import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic17_files/worked_example_4_calculating_recall_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Worked Example 4: Calculating recall",
  "badgeCategory": "Worked Derivation • Horizontal Actual Row Fractions & Sensitivity/Specificity",
  "heroSummary": "Compute Recall (`TP / (TP + FN)`), Miss Rate (`FNR`), and Negative-Class Specificity (`TN / (TN + FP)`) step by step on our shared worked matrix `[[TN=45, FP=10], [FN=5, TP=40]]`, plus multi-class Macro-Recall (`Balanced Accuracy`) and raw-array filtering.",
  "kpis": [
    {
      "label": "Standard Matrix",
      "value": "TP = 40, FN = 5",
      "sub": "45 Actual Positives"
    },
    {
      "label": "Positive Recall (TPR)",
      "value": "40 / 45 = 88.89%",
      "sub": "Miss Rate (FNR) = 11.11%"
    },
    {
      "label": "Specificity (Class-0 Rec)",
      "value": "45 / 55 = 81.82%",
      "sub": "FPR = 18.18%"
    },
    {
      "label": "Balanced Accuracy",
      "value": "(88.89 + 81.82)/2 = 85.35%",
      "sub": "Macro-Recall exact match"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Computed in Worked Example 4?",
      "body": "Isolating Row 1 (`Actual = 1`) of `[[45, 10], [5, 40]]` (`FN=5, TP=40`, sum `45`) yields `Recall = 40/45 = 8/9 ≈ 88.89%` (`FNR = 11.11%`). Simultaneously, Row 0 (`Actual = 0`, `TN=45, FP=10`, sum `55`) yields `Specificity = 45/55 = 9/11 ≈ 81.82%` (`FPR = 18.18%`)!"
    },
    {
      "heading": "Why Rotate From Vertical Column (Topic 16) to Horizontal Row (Topic 17)?",
      "body": "In sklearn's `[Actual Rows × Predicted Cols]` layout, Precision reads **vertically** down `Pred=1` (`40/50 = 80%`) while Recall reads **horizontally** across `Actual=1` (`40/45 = 88.89%`). Mixing up row vs column is the single most common evaluation mistake on exams!"
    },
    {
      "heading": "How Do We Verify Multi-Class Recall Quickly?",
      "body": "Divide each diagonal cell `CM[i, i]` by its own horizontal **Row `i` Sum**. Taking their unweighted average yields `Macro-Recall`, which equals **Balanced Accuracy** identically!"
    },
    {
      "heading": "When Does Recall Change Under Threshold Lowering?",
      "body": "In our `[[45, 10], [5, 40]]` cohort, shifting cutoff `τ` downward recovers `3` borderline missed positives (`FN: 5 -> 2`, `TP: 40 -> 43`), boosting Recall from `88.9%` up to `43/45 = 95.56%` while letting extra FPs lower Precision slightly!"
    }
  ],
  "metaphors": [
    {
      "icon": "👉",
      "title": "Always Read HORIZONTALLY Across the Actual Row!",
      "text": "Cover Row 0 completely with your hand! Divide right-side `40` by Row 1 total `(5 + 40 = 45)` -> `88.89%`!"
    },
    {
      "icon": "🩺",
      "title": "Out of 45 Truly Positive Students/Patients",
      "text": "Model caught 40 (`TP`), missed 5 (`FN`) -> caught `40/45 = 88.89%` (missing `11.11%`)."
    },
    {
      "icon": "🔀",
      "title": "Row 0 Horizontal = Specificity!",
      "text": "Reading horizontally across Row 0 (`TN=45, FP=10`) gives `45 / 55 = 81.82%`—literally Negative-Class Recall = Specificity!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Ratio",
      "Row Slice Used",
      "Exact Fraction",
      "Percentage & Meaning"
    ],
    "rows": [
      [
        "Positive Recall (Sensitivity)",
        "Actual = 1 Row (`FN=5, TP=40`)",
        "40 / 45 = 8 / 9",
        "88.89% of real positives detected"
      ],
      [
        "Miss Rate (FNR)",
        "Actual = 1 Row (`FN=5, TP=40`)",
        "5 / 45 = 1 / 9",
        "11.11% of real positives missed"
      ],
      [
        "Specificity (Class-0 Recall)",
        "Actual = 0 Row (`TN=45, FP=10`)",
        "45 / 55 = 9 / 11",
        "81.82% of real negatives cleared"
      ],
      [
        "Fall-Out (FPR)",
        "Actual = 0 Row (`TN=45, FP=10`)",
        "10 / 55 = 2 / 11",
        "18.18% of real negatives false-alarmed"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Row-Wise Ratio",
      "definition": "Reading horizontally across `Actual = i` to divide diagonal cell by row support.",
      "relevance": "Universal rule for binary & K×K Recall."
    },
    {
      "term": "Macro-Recall == Balanced Accuracy",
      "definition": "Unweighted mean of row-wise recalls across all classes.",
      "relevance": "Confirmed identically in `classification_report`!"
    },
    {
      "term": "Inverse Recovery Trick",
      "definition": "Given `Recall = 40/45` and `FN = 5`, total actual positives = `5 / (1 - 8/9) = 45`.",
      "relevance": "Handy backward check on word problems."
    },
    {
      "term": "Threshold Recovery",
      "definition": "Lowering cutoff recovers missed `FN` cases straight into `TP` along Row 1.",
      "relevance": "Row 1 sum stays constant at `45`!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Positive Recall (`Actual = 1` Row)",
      "equation": "Recall = TP / (TP + FN) = 40 / (40 + 5) = 40 / 45 = 0.8889 (88.89%)",
      "notes": "Miss Rate FNR = 5 / 45 = 11.11%."
    },
    {
      "name": "Specificity (`Actual = 0` Row)",
      "equation": "Specificity = TN / (TN + FP) = 45 / (45 + 10) = 45 / 55 = 0.8182 (81.82%)",
      "notes": "Fall-Out FPR = 10 / 55 = 18.18%."
    },
    {
      "name": "3×3 Row Recalls (`CM[i,i] / Row_i_Sum`)",
      "equation": "R_Ham=20/23 (86.96%), R_Promo=12/15 (80.00%), R_Spam=18/22 (81.82%)",
      "notes": "Macro-Recall = Balanced Accuracy = 82.93%; Weighted Recall = Accuracy = 83.33%!"
    },
    {
      "name": "Weighted Recall Identity",
      "equation": "Weighted Recall = Σ (RowSum_i / N) · (CM[i,i] / RowSum_i) = Σ CM[i,i] / N ≡ Accuracy!",
      "notes": "Weighted Recall ALWAYS equals Overall Accuracy identically!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Mock Placement Audit",
      "title": "Why 88.89% Recall Beats 80% Precision on Early Coaching",
      "detail": "Missing only 5 out of 45 deserving placement candidates (`Recall = 88.9%`) keeps talent pipelines full, feeding straight into Topic 18's harmonic F1 calculation."
    },
    {
      "location": "Kolkata University Multi-Class Check",
      "title": "Proving Weighted Recall == Accuracy",
      "detail": "Students verified in Python that `recall_score(y, p, average='weighted') == accuracy_score(y, p)` strictly across every multi-class dataset (`83.33%`)!"
    },
    {
      "location": "Jadavpur Hospital Triage Slide",
      "title": "Lowering Cutoff Raises Sensitivity 88.9% -> 95.6%",
      "detail": "Recovering 3 of 5 FN patients left only `2` misses (`43/45 = 95.56%`) prior to specialist review."
    },
    {
      "location": "Ichapur Lab Array Inspection",
      "title": "Filtering Only `y_true == 1` Positions",
      "detail": "Computing Recall on raw lists simply extracts indices where `y_true == 1` (`count == 1` in `y_pred`)!"
    }
  ],
  "pitfalls": [
    "Dividing vertically down `40/50 = 80%` (Precision!) instead of horizontally across `40/45 = 88.89%` (Recall).",
    "Forgetting that **Weighted Recall (`average='weighted'`) ALWAYS equals Overall Accuracy (`micro`)** in single-label multi-class tasks—don't mistake Weighted Recall for Macro-Recall!",
    "Reporting `Recall = 100%` without checking how high `FP` climbed simultaneously.",
    "Passing `(y_pred, y_true)` reversed into `recall_score()`, silently getting Precision."
  ],
  "bestPractices": [
    "Put a visual arrow horizontally across `Actual = 1` row when solving Recall by hand (`TP / (TP + FN)`).",
    "Verify `Recall + FNR = 100.0%` (`88.89% + 11.11% = 100.0%`) immediately.",
    "Also calculate Row 0 (`TN / (TN + FP)`) so Specificity and Balanced Accuracy are both verified.",
    "Pair Recall directly with Topic 16 Precision via **Topic 18 Harmonic F1**!"
  ],
  "hintPrompt": "Check this surprising algebra identity in multi-class sklearn: why MUST `Weighted Recall` (`Σ (Support_i/N)·Recall_i`) ALWAYS equal `Overall Accuracy` identically?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using our shared matrix `[[TN=45, FP=10], [FN=5, TP=40]]`, compute `Recall`, `FNR (Miss Rate)`, and `Specificity`.",
      "options": [
        {
          "label": "A",
          "text": "Recall = 40/45 = 88.89%, FNR = 11.11%, Specificity = 45/55 = 81.82%"
        },
        {
          "label": "B",
          "text": "Recall = 40/50 = 80.0%, Specificity = 45/50 = 90.0%"
        },
        {
          "label": "C",
          "text": "Recall = 85.0%"
        },
        {
          "label": "D",
          "text": "FNR = 18.18%"
        }
      ],
      "correct": "A",
      "explanation": "Actual 1 Row = 5+40 = 45 -> 40/45 = 88.89%; Actual 0 Row = 45+10 = 55 -> 45/55 = 81.82%."
    },
    {
      "id": 2,
      "scenario": "If you fix `FP` & `TN` untouched and recover 3 missed positives (`FN: 5 -> 2`, `TP: 40 -> 43`), compute the new Recall.",
      "options": [
        {
          "label": "A",
          "text": "43 / 45 = 95.56% (FNR drops cleanly from 11.11% to 4.44%)"
        },
        {
          "label": "B",
          "text": "43 / 48 = 89.58%"
        },
        {
          "label": "C",
          "text": "40 / 45 = 88.89%"
        },
        {
          "label": "D",
          "text": "43 / 100 = 43.0%"
        }
      ],
      "correct": "A",
      "explanation": "Row 1 total remains 45; catching 43 out of 45 gives 95.56%!"
    }
  ],
  "labFileName": "worked_example_4_calculating_recall_lab.py",
  "teacherNote": "Write the two directional tricks right next to each other for Tuhina: **Precision reads DOWN Column 1 (`40/50 = 80%`)**; **Recall reads ACROSS Row 1 (`40/45 = 88.89%`)**!"
};

export default function Topic17() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
