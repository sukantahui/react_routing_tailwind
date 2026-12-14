import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic16_files/worked_example_3_calculating_precision_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Worked Example 3: Calculating precision",
  "badgeCategory": "Worked Derivation • Predicted Column Fractions, NPV & Multi-Class Precision",
  "heroSummary": "Calculate Precision (`TP / (TP + FP)`), False Discovery Rate (`1 − Precision`), Negative Predictive Value (`NPV`), and Macro vs Weighted Multi-Class Precision step-by-step on our shared matrix `[[TN=45, FP=10], [FN=5, TP=40]]` and a 3-class `[Ham, Promo, Spam]` case.",
  "kpis": [
    {
      "label": "Standard Matrix",
      "value": "TP = 40, FP = 10",
      "sub": "50 Predicted Positives"
    },
    {
      "label": "Positive Precision",
      "value": "40 / 50 = 80.0%",
      "sub": "FDR (Wasted Alerts) = 20%"
    },
    {
      "label": "Negative Precision (NPV)",
      "value": "45 / 50 = 90.0%",
      "sub": "45 TN / (45 TN + 5 FN)"
    },
    {
      "label": "Multi-Class Span",
      "value": "Macro vs Weighted",
      "sub": "Column-wise trace ratios"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Computed in Worked Example 3?",
      "body": "Isolating Column 1 (`Predicted = 1`) of `[[45, 10], [5, 40]]` (`TP=40, FP=10`) yields `Precision = 40/50 = 80.0%` (`FDR = 20%`). We also extract Column 0 (`Predicted = 0`) giving `NPV = 45/(45+5) = 90.0%`, plus a 3×3 multi-class column calculation!"
    },
    {
      "heading": "Why Keep `FN` and `TN` Completely Outside Positive Precision?",
      "body": "Precision evaluates strictly what happens AFTER your model cries `'Wolf!'`: out of the 50 alarms sounded (`40 TP + 10 FP`), `40/50 = 80%` were genuine. The `5` silent misses (`FN`) and `45` silent clearances (`TN`) sit in the OTHER column (`Predicted = 0`)!"
    },
    {
      "heading": "How Do We Compute Precision Quickly Across Binary & 3×3 Tables?",
      "body": "Rule: Look **DOWN** each Predicted column `j`! For binary Class `1`, take `TP / Column_1_Sum`. For 3×3 Class `Spam`, take `CM[Spam, Spam] / Column_Spam_Sum`. Verify every column sum first!"
    },
    {
      "heading": "When Do We Compare Threshold Shifts for Higher Precision?",
      "body": "In our worked Spam table, raising threshold `τ` cuts `FP` from `10` down to `2` (`TP` slips slightly `40 -> 36`), jumping Precision cleanly from `80.0%` to `36/38 = 94.7%`!"
    }
  ],
  "metaphors": [
    {
      "icon": "👇",
      "title": "Always Read VERTICALLY Down the Predicted Column!",
      "text": "Cover the `Predicted = 0` column completely with your hand! Divide bottom `40` by column sum `(10 + 40 = 50)` -> `80.0%`!"
    },
    {
      "icon": "📧",
      "title": "Out of 50 Emails Moved to Junk",
      "text": "40 truly were Scam (`TP`), 10 were real receipts (`FP`) -> Spam folder Precision = `80%` (20% innocent rescue rate)."
    },
    {
      "icon": "📊",
      "title": "Macro vs Weighted Column Averaging",
      "text": "In 3×3 tables, compute Precision down EACH of the 3 columns separately before averaging equally (Macro) or by true class weight (Weighted)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Case",
      "Formula Applied",
      "Exact Ratio",
      "Interpretation"
    ],
    "rows": [
      [
        "Pos Precision (Class 1)",
        "TP / (TP + FP)",
        "40 / (40 + 10) = 80.0%",
        "4 out of 5 positive alerts are genuine"
      ],
      [
        "FDR (Error Complement)",
        "FP / (TP + FP) = 1 − Prec",
        "10 / 50 = 20.0%",
        "1 out of 5 alerts is a false alarm"
      ],
      [
        "Neg Precision (NPV, Class 0)",
        "TN / (TN + FN)",
        "45 / (45 + 5) = 90.0%",
        "9 out of 10 clearances are genuinely safe"
      ],
      [
        "Raised Cutoff τ Spam",
        "TP'=36, FP'=2",
        "36 / (36 + 2) = 94.7%",
        "+14.7% Precision jump by filtering borderline FPs!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Column-Wise Ratio",
      "definition": "Reading vertically down a fixed `Predicted` column to divide diagonal cell by column sum.",
      "relevance": "Applies universally to binary and K×K Precision!"
    },
    {
      "term": "Support-Weighted Precision",
      "definition": "`Σ (Actual_Support_k / N) · Precision_k` — notice weights use **Actual row supports**, even though each `Precision_k` divides down its Predicted column!",
      "relevance": "Important multi-class detail matching sklearn!"
    },
    {
      "term": "Threshold Purity Trade-Off",
      "definition": "Raising `τ` lifts Precision toward 95–99% while trading off Recall.",
      "relevance": "Core lever for Spam & Legal screening."
    },
    {
      "term": "Zero-Predicted Precision (`0/0`)",
      "definition": "Occurs when Column 1 sums to `0` (`TP=0, FP=0`).",
      "relevance": "Set `zero_division=0` carefully."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Positive Precision (`Class 1`)",
      "equation": "Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0.80 (80.0%)",
      "notes": "Column 1 vertical ratio on `[[45, 10], [5, 40]]`."
    },
    {
      "name": "Negative Predictive Value (`Class 0` Precision)",
      "equation": "NPV = TN / (TN + FN) = 45 / (45 + 5) = 45 / 50 = 0.90 (90.0%)",
      "notes": "Column 0 vertical ratio on `[[45, 10], [5, 40]]`."
    },
    {
      "name": "3×3 Multi-Class Precision (`CM[j,j] / Col_j_Sum`)",
      "equation": "P_Ham=20/24 (83.3%), P_Promo=12/16 (75.0%), P_Spam=18/20 (90.0%)",
      "notes": "Macro-Precision = (0.8333 + 0.7500 + 0.9000) / 3 = 82.78%."
    },
    {
      "name": "Check Weighted vs Micro Precision",
      "equation": "Weighted = Σ (RowSum_k / N) · P_k   |   Micro = (20+12+18)/60 = 83.33% (= Accuracy!)",
      "notes": "Sum of Column diagonals / N equals overall Accuracy."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Exam Desk",
      "title": "Step-by-Step Binary & NPV Derivation",
      "detail": "Reading vertical Column 1 (`10+40=50`) gave `80%` Precision and vertical Column 0 (`45+5=50`) gave `90%` NPV cleanly in 2 lines."
    },
    {
      "location": "Kolkata Corporate Mail Filter",
      "title": "3-Class `[Ham, Promo, Spam]` Precision Audit",
      "detail": "Inspecting Promo Precision (`75%`) showed 4 real Ham newsletters sneaking into Promotions (`Col 1`), guiding rule whitelist improvements."
    },
    {
      "location": "Jadavpur Loan Approval Desk",
      "title": "Reading Column Precision From Confusion Heatmap",
      "detail": "Teaching students to put a ruler vertically down Predicted columns stops Recall-vs-Precision swaps permanently."
    },
    {
      "location": "Ichapur Clinic Confirmatory Test",
      "title": "How Raising Cutoff Lifts Precision 80% -> 94.7%",
      "detail": "Demonstrating exact numeric trade-off (`FP: 10->2`, `TP: 40->36`) on borderline score lists."
    }
  ],
  "pitfalls": [
    "Dividing horizontally across `TP + FN = 45` (`40/45 = 88.9%`)—that computes RECALL, not Precision!",
    "Thinking `Precision + Recall = 1.0`! Never—Precision (`80%`) and Recall (`88.9%`) do NOT sum to 100% (`Precision + FDR = 100%`)!",
    "Thinking `Precision_Pos + Precision_Neg = 1.0`! Look cleanly above: `80% + 90% = 170%` because they have different denominators!",
    "Using Column Sums as weights inside Weighted-Precision (`sklearn` weights by Actual row supports!)."
  ],
  "bestPractices": [
    "Always trace vertically down the `Predicted` column to verify Precision numerator & denominator.",
    "Double-check `Precision + FDR = 1.000` (`80% + 20% = 100%`).",
    "Verify `0/0` safety (`zero_division=0`) whenever thresholds climb high.",
    "Keep `Recall` printed beside Precision so high-threshold tricks (`TP=1, FP=0`) can't hide!"
  ],
  "hintPrompt": "Watch out for the common student illusion: why can BOTH Positive Precision (`80%`) AND Negative Precision/NPV (`90%`) sit well above `50%` (summing to `170%`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using `[[TN=45, FP=10], [FN=5, TP=40]]`, compute Positive `Precision`, `FDR`, and Negative `NPV`.",
      "options": [
        {
          "label": "A",
          "text": "Precision = 40/50 = 80.0%, FDR = 20.0%, NPV = 45/50 = 90.0%"
        },
        {
          "label": "B",
          "text": "Precision = 40/45 = 88.9%, NPV = 45/55 = 81.8%"
        },
        {
          "label": "C",
          "text": "Precision = 10/50 = 20.0%"
        },
        {
          "label": "D",
          "text": "Precision = 85.0%"
        }
      ],
      "correct": "A",
      "explanation": "Predicted Pos Col = `10 + 40 = 50` -> `40/50 = 80%`. Predicted Neg Col = `45 + 5 = 50` -> `45/50 = 90%`."
    },
    {
      "id": 2,
      "scenario": "In a 3×3 matrix (`rows=Actual, cols=Pred`), `Col 2 (Pred Spam)` contains `[Ham=2, Promo=3, Spam=15]`. What is `Spam Precision`?",
      "options": [
        {
          "label": "A",
          "text": "15 / (2 + 3 + 15) = 15 / 20 = 75.0%"
        },
        {
          "label": "B",
          "text": "15 / 60 = 25.0%"
        },
        {
          "label": "C",
          "text": "5 / 20 = 25.0%"
        },
        {
          "label": "D",
          "text": "Need Row 2 sum instead"
        }
      ],
      "correct": "A",
      "explanation": "Vertical sum down Predicted Spam column = 20 -> `15/20 = 75.0%`."
    }
  ],
  "labFileName": "worked_example_3_calculating_precision_lab.py",
  "teacherNote": "Have Abhronila check why `[[5, 1], [1, 5]]` produces identical `83.33%` across Precision, Recall, F1, AND Accuracy—then contrast it immediately with `[[45, 10], [5, 40]]` where `FP ≠ FN` breaks Precision (`80%`) and Recall (`88.9%`) apart!"
};

export default function Topic16() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
