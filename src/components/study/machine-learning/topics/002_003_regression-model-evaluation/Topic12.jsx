import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic12_files/worked_example_3_manual_rmse_calculation_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 3: Manual RMSE calculation",
  "badgeCategory": "Worked Calculation 3 • Root Recovery Back to Target Units",
  "heroSummary": "Completing the manual arithmetic chain from Example 1 & 2 (`MAE = 2.80 marks`, `MSE = 8.40 marks²`): taking the square root of MSE restores exact target units (`RMSE = sqrt(8.40) ≈ 2.90 marks`), verifying `MAE <= RMSE`, estimating ±2·RMSE bands, and computing RMSE/MAE outlier diagnostics.",
  "kpis": [
    {
      "label": "MSE Input",
      "value": "8.40 marks²",
      "sub": "From Example 2 (42/5)"
    },
    {
      "label": "Square Root",
      "value": "sqrt(8.40)",
      "sub": "Exact evaluation step"
    },
    {
      "label": "Final RMSE",
      "value": "2.90 marks",
      "sub": "Units restored to marks!"
    },
    {
      "label": "Sanity Check",
      "value": "2.90 >= 2.80",
      "sub": "RMSE >= MAE verified!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Worked Example 3 Complete?",
      "body": "Taking MSE = 42 / 5 = 8.40 marks² from Worked Example 2 and applying one final step — `RMSE = sqrt(8.40) ≈ 2.898 ≈ 2.90 marks` — restores natural human-readable marks while keeping L2 quadratic sensitivity."
    },
    {
      "heading": "Why Must You Always Check `RMSE >= MAE` After Solving?",
      "body": "Here `MAE = 2.80` and `RMSE = 2.90` cleanly satisfy `MAE <= RMSE`! Had an arithmetic error output `2.40`, comparing immediately against Example 1's MAE (`2.80`) would have flagged the mistake instantaneously."
    },
    {
      "heading": "How Do You Estimate `sqrt(8.40)` Quickly Without a Calculator in Exams?",
      "body": "Spot nearby squares: `2.8² = 7.84` and `2.9² = 8.41`! Since 8.40 sits one hundredth shy of 8.41 (`2.9²`), `sqrt(8.40)` sits immediately at `~2.898 ≈ 2.90`!"
    },
    {
      "heading": "When Does `RMSE / MAE ≈ 1.035` Tell You About Error Consistency?",
      "body": "Because `2.90 / 2.80 = 1.035` sits very close to `1.00`, we immediately conclude all 5 students' prediction errors are remarkably consistent (`[2, 3, 3, 4, 2]`) with zero extreme runaway spikes."
    }
  ],
  "metaphors": [
    {
      "icon": "🔄",
      "title": "Full Round-Trip Back to Marks",
      "text": "MSE squared marks into marks² so errors wouldn't cancel and big errors stood out; RMSE takes the square root to hand stakeholders back plain marks!"
    },
    {
      "icon": "🧭",
      "title": "Mental Anchor Squares (2.9² = 8.41)",
      "text": "Knowing 29² = 841 tells you instantly inside an exam hall that sqrt(8.40) = 2.898!"
    },
    {
      "icon": "🔔",
      "title": "±2·RMSE Typical Safety Range (±5.8 Marks)",
      "text": "Gives teachers an instant practical confidence margin around individual forecasts."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Step",
      "Exact Arithmetic",
      "Result & Units"
    ],
    "rows": [
      [
        "Step 1: Residuals (e = y - ŷ)",
        "62-60, 74-77, 68-65, 85-89, 91-89",
        "[+2, -3, +3, -4, +2] marks"
      ],
      [
        "Step 2: Square Each Error (e²)",
        "4, 9, 9, 16, 4",
        "All >= 0 marks²"
      ],
      [
        "Step 3: Mean Squared Error",
        "SSE / n = 42 / 5",
        "8.40 marks²"
      ],
      [
        "Step 4: Square Root (RMSE)",
        "sqrt(8.40) ≈ 2.89827",
        "2.90 marks (units restored!)"
      ],
      [
        "Step 5: Sanity Checks",
        "RMSE (2.90) >= MAE (2.80); Ratio 1.035",
        "Consistent spread, valid calculation!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Mental Square Bracket Verification",
      "definition": "Using nearby perfect squares (e.g. 2.8² = 7.84, 2.9² = 8.41) to confirm √MSE digits.",
      "relevance": "Prevents silly decimal-shift errors like writing sqrt(8.40) = 0.29 or 29.0!"
    },
    {
      "term": "Empirical 95% Forecast Span (±2·RMSE)",
      "definition": "Rough rule estimating ~95% prediction spread when residuals are unbiased and bell-shaped.",
      "relevance": "Here ±2(2.90) = ±5.80 marks around predicted scores."
    },
    {
      "term": "Residual SE Comparison (s_e)",
      "definition": "sqrt(42 / 3) = sqrt(14) ≈ 3.74 marks if those 5 rows had been SLR training points.",
      "relevance": "Shows how small-sample df adjustment stretches uncertainty slightly."
    },
    {
      "term": "Precision vs Rounding Hygiene",
      "definition": "Never round MSE to 8 before taking sqrt(8) = 2.83! Keep full exact fraction 42/5 = 8.40 inside sqrt.",
      "relevance": "Preserves exact rounding to 2.90 marks."
    }
  ],
  "studioMode": "worked_eval_cases",
  "formulas": [
    {
      "name": "Manual Chain Summary (Examples 1 -> 2 -> 3)",
      "equation": "RMSE = sqrt( SSE / n ) = sqrt( 42 / 5 ) = sqrt(8.40) = 2.898 ≈ 2.90 marks",
      "notes": "Check: RMSE² - MAE² = 8.40 - 2.80² = 8.40 - 7.84 = 0.56 == Var(|e|)!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Performance Report",
      "title": "Translating MSE = 8.40 Back to Actionable Parent Report",
      "detail": "Reporting 'typical mark deviation ±2.90 marks (roughly ±5.8 marks for 95% confidence)' gave parents clear reassurance backed by exact arithmetic."
    }
  ],
  "pitfalls": [
    "Writing `sqrt(e_i²)` per row and averaging (`2.80` -> accidentally computes MAE instead of RMSE!).",
    "Taking square root of SSE directly (`sqrt(42) = 6.48`) while forgetting to divide by n first!",
    "Leaving units as `marks²` even after taking the square root."
  ],
  "bestPractices": [
    "Divide SSE by n FIRST, THEN take the square root last.",
    "Always cross-verify `RMSE >= MAE` and mentally square your answer (`2.90² = 8.41 ≈ 8.40`).",
    "Report RMSE alongside MAE and R² in clean units."
  ],
  "hintPrompt": "A student divides 42 by 5 to get 8.40, then accidentally multiplies `sqrt(42) / 5 = 1.30`. Notice immediately how comparing against `MAE = 2.80` catches `1.30 < 2.80` as impossible!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If SSE = 72 across n = 8 houses (prices in ₹ Lakhs), compute MSE and RMSE accurately:",
      "options": [
        {
          "label": "A",
          "text": "MSE = 9.00 (₹L)², RMSE = ₹3.00 Lakhs"
        },
        {
          "label": "B",
          "text": "MSE = 9.00 ₹L, RMSE = ₹8.49 Lakhs"
        },
        {
          "label": "C",
          "text": "MSE = 12.00 (₹L)², RMSE = ₹3.46 Lakhs"
        },
        {
          "label": "D",
          "text": "MSE = 3.00 (₹L)², RMSE = ₹9.00 Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "72 / 8 = 9.00 (₹L)² -> sqrt(9.00) = ₹3.00 Lakhs."
    },
    {
      "id": 2,
      "scenario": "Which mistake makes an incorrect student calculation drop strictly BELOW MAE (`1.30 < 2.80`)?",
      "options": [
        {
          "label": "A",
          "text": "Taking sqrt(SSE) first and dividing by n instead of dividing by n BEFORE taking the square root"
        },
        {
          "label": "B",
          "text": "Squaring negative residuals properly"
        },
        {
          "label": "C",
          "text": "Computing absolute values first"
        },
        {
          "label": "D",
          "text": "Adding an intercept"
        }
      ],
      "correct": "A",
      "explanation": "sqrt(SSE) / n shrinks erroneously by extra factor 1/sqrt(n) compared to true sqrt(SSE / n)!"
    }
  ],
  "labFileName": "worked_example_3_manual_rmse_calculation_lab.py",
  "teacherNote": "Catching the `sqrt(SSE) / n` blunder via the simple `RMSE >= MAE` inequality check is an instant lifesaver for pen-and-paper engineering exams!"
};

export default function Topic12() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
