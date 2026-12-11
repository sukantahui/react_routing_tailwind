import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic14_files/numerical_exercises_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Numerical Exercises",
  "badgeCategory": "Exam Drills • Complete Metric & R² Workbooks",
  "heroSummary": "Targeted university numerical drills covering hand calculations of MAE, MSE, RMSE, R², Adjusted R², WAPE, and Test-split R² edge cases — equipping students with mental checksums and pure Python automated verification before entering Topic 15's Master Quiz.",
  "kpis": [
    {
      "label": "Drill Sets",
      "value": "5 Exam Problems",
      "sub": "MAE / MSE / RMSE / R² / Adj R²"
    },
    {
      "label": "Fast Mental Check",
      "value": "MAE ≤ RMSE",
      "sub": "Immediate error catch"
    },
    {
      "label": "Variance Link",
      "value": "RMSE² - MAE²",
      "sub": "Equals Var(|e_i|) >= 0"
    },
    {
      "label": "Adj R² Audit",
      "value": "Check |t| > 1",
      "sub": "Drops if junk added"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Exam Calculation Traps Do Numerical Exercises Target?",
      "body": "1) Converting raw error lists straight into MAE, MSE, RMSE, and R² accurately. 2) Computing Test R² cleanly including negative results when SSE_test > TSS_test. 3) Computing Adjusted R² for competing feature counts p. 4) Combining separate batch MSEs weighted by sample counts `n₁, n₂`."
    },
    {
      "heading": "Why Do Weighted Batch Averages Trip Up Students?",
      "body": "If Batch 1 has 10 points (`MSE₁ = 4`) and Batch 2 has 30 points (`MSE₂ = 12`), overall MSE is `(10×4 + 30×12)/40 = 400/40 = 10` — NEVER unweighted `(4 + 12)/2 = 8`! Similarly, overall RMSE = `sqrt(10) ≈ 3.16`, NEVER unweighted average of `2` and `3.46`!"
    },
    {
      "heading": "How Do Mental Checksums Eliminate Silliest Exam Slips?",
      "body": "Verify 4 rules on every answer: (1) `0 <= MAE <= RMSE <= max|e_i|`; (2) `RMSE² ≈ MSE`; (3) `(RMSE - MAE)` small for uniform errors, wider for spikes; (4) `Adjusted R² <= R²` strictly whenever `p >= 1`!"
    },
    {
      "heading": "When Must Denominators Use `n` vs `n - p - 1`?",
      "body": "MAE, MSE, and RMSE ALWAYS divide by `n`. Only Residual Standard Error `s_e`, `s_e²`, and `Adjusted R²` adjust by `(n - p - 1)`!"
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Weighted Batch Scale (Pool First, Root Last)",
      "text": "You cannot average two cities' square-rooted errors directly — always multiply MSE × n back to total SSE first, add SSE₁ + SSE₂, divide by n₁ + n₂, and root once at the end!"
    },
    {
      "icon": "🛡️",
      "title": "Four-Point Numeric Fence",
      "text": "`MAE <= RMSE <= max|e_i|` and `Adj R² <= R²` act like bumper rails keeping pen-and-paper math cleanly inside valid physical ranges."
    },
    {
      "icon": "⏱️",
      "title": "60-Second R² Recovery From MSE",
      "text": "Given Model MSE = 9 and Sample Var(Y) = 45, no sums needed: `R² = 1 - 9 / 45 = 0.80` immediately!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exercise Type",
      "Given Information",
      "Direct Formula Used"
    ],
    "rows": [
      [
        "Exercise A (Direct Batch)",
        "Errors [-3, +1, +5, -3]",
        "MAE=12/4=3.0 | MSE=44/4=11.0 | RMSE=√11≈3.32"
      ],
      [
        "Exercise B (Test R² Check)",
        "Test TSS=400, Test SSE=480",
        "R² = 1 - 480/400 = -0.20 (Negative!)"
      ],
      [
        "Exercise C (Adjusted R²)",
        "n=21, p=4, R²=0.84",
        "Adj R² = 1 - (0.16 × 20)/(21-4-1) = 1 - 3.2/16 = 0.80"
      ],
      [
        "Exercise D (Pooling Batches)",
        "Batch1: n=10, RMSE=2; Batch2: n=30, RMSE=4",
        "Pooled MSE = (10·4 + 30·16)/40 = 520/40 = 13 -> RMSE=√13≈3.61"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pooled Batch RMSE",
      "definition": "sqrt( [n₁·RMSE₁² + n₂·RMSE₂²] / (n₁ + n₂) ).",
      "relevance": "Correct way to aggregate evaluation metrics across unequal fold sizes."
    },
    {
      "term": "Residual Variance Ratio for Adj R²",
      "definition": "Adjusted R² = 1 - MSE_unbiased / Var_unbiased(Y).",
      "relevance": "Notice numerator uses `n - p - 1` and denominator uses `n - 1`."
    },
    {
      "term": "WAPE Shortcut",
      "definition": "(n · MAE) / (n · ȳ) = MAE / ȳ for strictly positive targets y_i > 0.",
      "relevance": "Handy check connecting MAE directly to aggregate percentage error!"
    },
    {
      "term": "Max-Min Inequality Check",
      "definition": "MAE <= RMSE <= max|e_i|.",
      "relevance": "Catches forgot-to-divide-by-n and wrong-root mistakes immediately."
    }
  ],
  "studioMode": "worked_eval_cases",
  "formulas": [
    {
      "name": "Pooling K Test Folds / Batches Accurately",
      "equation": "RMSE_total = sqrt( Σ_{k=1..K} n_k · RMSE_k² / Σ n_k )",
      "notes": "Always square RMSE back to SSE/n before weighting by sample counts n_k!"
    },
    {
      "name": "Fast R² From MSE and Target Variance",
      "equation": "R² = 1 - MSE / Var_pop(Y)",
      "notes": "Works seamlessly whenever sample target population variance (TSS/n) is given."
    }
  ],
  "caseStudies": [
    {
      "location": "MAKAUT / University Practical Drills",
      "title": "Verifying All 4 Numerical Patterns in One Python Suite",
      "detail": "Students work Exercises A–D manually with pen and paper first, then run `numerical_exercises_lab.py` to confirm exact floating-point answers down to 4 decimal places."
    }
  ],
  "pitfalls": [
    "Taking simple average `(RMSE₁ + RMSE₂)/2` across batches of size 10 and 30 instead of pooling SSE first.",
    "Writing Adjusted R² > plain R² on positive p >= 1 fits (impossible since `(n-1)/(n-p-1) > 1` always scales residual ratio larger!).",
    "Forgetting minus sign on negative Test R² when `SSE_test > TSS_test`."
  ],
  "bestPractices": [
    "Always square RMSE back into SSE (`n · RMSE²`) whenever combining test batches.",
    "Verify `Adj_R² <= R²` whenever `p >= 1` as an automatic exam checksum.",
    "Check `MAE <= RMSE <= max|e_i|` on every raw table calculation."
  ],
  "hintPrompt": "Suppose n = 15, p = 2, and R² = 0.86. Before picking up a calculator: can Adjusted R² possibly equal 0.89? Why not?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Batch 1 (n = 10 flats) has RMSE = ₹2.0L; Batch 2 (n = 30 flats) has RMSE = ₹4.0L. Compute exact combined RMSE across all 40 flats:",
      "options": [
        {
          "label": "A",
          "text": "sqrt(13) ≈ ₹3.61 Lakhs"
        },
        {
          "label": "B",
          "text": "₹3.00 Lakhs"
        },
        {
          "label": "C",
          "text": "₹3.50 Lakhs"
        },
        {
          "label": "D",
          "text": "sqrt(10) ≈ ₹3.16 Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "SSE₁ = 10 × 2² = 40; SSE₂ = 30 × 4² = 480; Total MSE = (40 + 480)/40 = 520/40 = 13 -> RMSE = sqrt(13) ≈ ₹3.61L."
    },
    {
      "id": 2,
      "scenario": "Given n = 21 observations, p = 4 predictors, and plain R² = 0.84, compute Adjusted R²:",
      "options": [
        {
          "label": "A",
          "text": "0.800"
        },
        {
          "label": "B",
          "text": "0.864"
        },
        {
          "label": "C",
          "text": "0.840"
        },
        {
          "label": "D",
          "text": "0.760"
        }
      ],
      "correct": "A",
      "explanation": "1 - [(1 - 0.84) × (21 - 1) / (21 - 4 - 1)] = 1 - [0.16 × 20 / 16] = 1 - 0.20 = 0.800."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Pooling `n_k · RMSE_k²` is tested heavily in real engineering interviews too — let students verify all 4 drill problems manually before running `numerical_exercises_lab.py`."
};

export default function Topic14() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
