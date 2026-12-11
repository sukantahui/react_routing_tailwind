import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic11_files/worked_example_2_manual_mse_calculation_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 2: Manual MSE calculation",
  "badgeCategory": "Worked Calculation 2 • Squared Ledger (e_i²)",
  "heroSummary": "Step-by-step manual Mean Squared Error calculation on the exact same 5 Barrackpore students AND on a spike-modified row — demonstrating how squaring errors turns [+2, -3, +3, -4, +2] into SSE = 42, MSE = 8.40 (marks²), and exposes why one single bad miss dominates SSE.",
  "kpis": [
    {
      "label": "Error Vector",
      "value": "[+2, -3, +3, -4, +2]",
      "sub": "Same cohort as Example 1"
    },
    {
      "label": "Squared Terms",
      "value": "[4, 9, 9, 16, 4]",
      "sub": "All strictly positive"
    },
    {
      "label": "Total SSE",
      "value": "Σe_i² = 42",
      "sub": "Sum of Squared Errors"
    },
    {
      "label": "Final MSE",
      "value": "8.40 marks²",
      "sub": "42 / 5 (squared units!)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Worked Example 2 Compute?",
      "body": "Reusing the exact 5 observations from Example 1 (`actual = [62, 74, 68, 85, 91]`, `pred = [60, 77, 65, 89, 89]`), we add an `e_i²` column: `[4, 9, 9, 16, 4]`. Summing yields SSE = 42, and dividing by n = 5 gives MSE = 8.40 marks²."
    },
    {
      "heading": "Why Compare Example 2 Directly Against Example 1 on Identical Rows?",
      "body": "Notice Row 4 (e = -4, twice as big as Row 1's e = +2) contributed `4×` more to SSE (`16` vs `4`) despite being only `2×` wider! Seeing both MAE (2.80) and MSE (8.40) on matching numbers makes quadratic weighting crystal clear."
    },
    {
      "heading": "How Do Exam Graders Spot Squared-Unit Mistakes Immediately?",
      "body": "Leaving off `²` — writing `MSE = 8.40 marks` instead of `8.40 marks²` (or taking square root prematurely) — loses easy marks! Always label squared units explicitly."
    },
    {
      "heading": "When Does `SSE / (n - 2)` Differ From Evaluation `MSE = SSE / n`?",
      "body": "Evaluation MSE strictly divides SSE by `n` (here 42 / 5 = 8.40). Only when computing unbiased population noise variance `s_e²` for t-tests/SEs on fitted SLR training data do we divide by `n - 2` (42 / 3 = 14.00)."
    }
  ],
  "metaphors": [
    {
      "icon": "🟦",
      "title": "Adding Literal Square Areas (4 + 9 + 9 + 16 + 4 = 42)",
      "text": "Row 4 draws a 4×4 = 16-square carpet while Row 1 draws a 2×2 = 4-square mat; MSE averages those 5 square areas to 8.40!"
    },
    {
      "icon": "🚨",
      "title": "80/20 Concentration Trap Under Squaring",
      "text": "When one row misses by 10 while four miss by 1, that single outlier accounts for 100 / 104 = 96.2% of total MSE!"
    },
    {
      "icon": "🏷️",
      "title": "Keep the Exponent Tag (marks²)",
      "text": "Think of MSE like square feet vs feet — never drop the tiny superscript `²` until Topic 12 takes the square root!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student",
      "Actual (y)",
      "Predicted (ŷ)",
      "Error (e = y - ŷ)",
      "Squared Error (e²)"
    ],
    "rows": [
      [
        "Susmita",
        "62",
        "60",
        "+2",
        "4"
      ],
      [
        "Debangshu",
        "74",
        "77",
        "-3",
        "9"
      ],
      [
        "Mamata",
        "68",
        "65",
        "+3",
        "9"
      ],
      [
        "Abhronila",
        "85",
        "89",
        "-4",
        "16"
      ],
      [
        "Tuhina",
        "91",
        "89",
        "+2",
        "4"
      ],
      [
        "TOTAL / MEAN",
        "ȳ = 76.0",
        "ŷ_bar = 76.0",
        "Σe = 0",
        "SSE = 42  =>  MSE = 8.40 marks²"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "SSE (Sum of Squared Errors)",
      "definition": "Total Σe_i² prior to dividing by n (here 42 marks²).",
      "relevance": "Numerator shared by MSE, RMSE, s_e², and R²."
    },
    {
      "term": "Squared Unit Preservation (Y²)",
      "definition": "Squaring residuals squares their unit scale (₹ -> ₹², marks -> marks²).",
      "relevance": "Explains why raw MSE requires RMSE conversion for intuitive interpretation."
    },
    {
      "term": "Share of SSE Concentration",
      "definition": "Fraction e_k² / Σe_i² revealing which single observation dominates MSE.",
      "relevance": "Quick forensic audit check when MSE suddenly jumps."
    },
    {
      "term": "MSE vs Unbiased Residual Variance s_e²",
      "definition": "MSE = SSE/n = 8.40 vs s_e² = SSE/(n - 2) = 14.00.",
      "relevance": "Know cleanly which formula an exam question requests!"
    }
  ],
  "studioMode": "worked_eval_cases",
  "formulas": [
    {
      "name": "Manual 5-Row MSE Calculation",
      "equation": "MSE = [2² + (-3)² + 3² + (-4)² + 2²] / 5 = (4 + 9 + 9 + 16 + 4) / 5 = 42 / 5 = 8.40 marks²",
      "notes": "Notice negative errors (-3)² = +9 and (-4)² = +16 turn strictly positive cleanly."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Ledger",
      "title": "Computing Unbiased Variance vs Evaluation MSE Correctly",
      "detail": "Evaluating unseen 5 test rows gives Test MSE = 42 / 5 = 8.40 marks²; had those 5 rows come from fitting an SLR line (2 parameters), training error variance estimate would divide by 5 - 2 = 3 -> s_e² = 14.00 marks²."
    }
  ],
  "pitfalls": [
    "Leaving negative signs after squaring (e.g. writing `(-3)² = -9` -> arithmetic fatal error!).",
    "Forgetting to square errors before averaging: `(2 + 3 + 3 + 4 + 2)/5 = 2.80` (that's MAE, not MSE!).",
    "Adding total `(Σe_i)²` = 0² = 0 instead of `Σ(e_i²)` = 42!"
  ],
  "bestPractices": [
    "Square EACH residual inside its own column BEFORE summing down to SSE.",
    "Double-check that every entry in the `e²` column is >= 0.",
    "Label final result explicitly with squared units (`marks²` or `(₹L)²`)."
  ],
  "hintPrompt": "Notice Abhronila's error (-4) contributed 16 out of SSE = 42 (38.1%!). What happens to MSE if Abhronila's error triples to -12 while the other 4 students stay unchanged (`4+9+9+144+4 = 170`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Given errors [+1, -4, +2, -1], compute SSE and MSE carefully:",
      "options": [
        {
          "label": "A",
          "text": "SSE = 22, MSE = 5.50 units²"
        },
        {
          "label": "B",
          "text": "SSE = 8, MSE = 2.00 units"
        },
        {
          "label": "C",
          "text": "SSE = -14, MSE = -3.50"
        },
        {
          "label": "D",
          "text": "SSE = 22, MSE = 11.00 units²"
        }
      ],
      "correct": "A",
      "explanation": "1² + (-4)² + 2² + (-1)² = 1 + 16 + 4 + 1 = 22; MSE = 22 / 4 = 5.50 units²."
    },
    {
      "id": 2,
      "scenario": "A student writes `MSE = (Σe_i)² / n` on an exam sheet. Why does that break completely?",
      "options": [
        {
          "label": "A",
          "text": "Positive and negative errors cancel inside Σe_i BEFORE squaring (often giving 0² = 0!), instead of squaring each residual individually first"
        },
        {
          "label": "B",
          "text": "Because division by n should be division by 2"
        },
        {
          "label": "C",
          "text": "It produces MAE instead"
        },
        {
          "label": "D",
          "text": "It multiplies by standard deviation"
        }
      ],
      "correct": "A",
      "explanation": "Sum of squares Σ(e_i²) strictly differs from square of sum (Σe_i)²."
    }
  ],
  "labFileName": "worked_example_2_manual_mse_calculation_lab.py",
  "teacherNote": "Drill `Σ(e_i²) != (Σe_i)²` forcefully in class — confusing sum of squares with square of sums is a top manual-calculation mistake!"
};

export default function Topic11() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
