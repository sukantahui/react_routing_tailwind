import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic10_files/worked_example_1_manual_mae_calculation_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 1: Manual MAE calculation",
  "badgeCategory": "Worked Calculation 1 • Step-by-Step L1 Table",
  "heroSummary": "Step-by-step pen-and-paper Mean Absolute Error calculation on 5 Barrackpore student mark predictions (Susmita, Debangshu, Mamata, Abhronila, Tuhina): computing signed errors, dropping minus signs via |e_i|, summing cleanly, dividing by n = 5, and verifying against Python.",
  "kpis": [
    {
      "label": "Sample Size",
      "value": "n = 5 students",
      "sub": "Actual vs Forecast"
    },
    {
      "label": "Signed Sum",
      "value": "Σe_i = 0",
      "sub": "Shows why abs() needed"
    },
    {
      "label": "Abs Sum",
      "value": "Σ|e_i| = 14",
      "sub": "Total unsigned marks"
    },
    {
      "label": "Final MAE",
      "value": "2.80 marks",
      "sub": "14 / 5 = 2.80 exact"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Worked Example 1 Compute?",
      "body": "Given 5 actual exam scores [62, 74, 68, 85, 91] and predicted marks [60, 77, 65, 89, 89], we construct the exact 4-column exam ledger (`Actual y`, `Predicted ŷ`, `Error e = y - ŷ`, `|e|`) to obtain MAE = 14 / 5 = 2.80 marks."
    },
    {
      "heading": "Why Include Both Signed e and Unsigned |e| Columns?",
      "body": "Notice here the signed errors [+2, -3, +3, -4, +2] sum cleanly to ZERO (`2 - 3 + 3 - 4 + 2 = 0`)! Writing the signed column first lets students double-check zero bias before taking positive absolute values."
    },
    {
      "heading": "How Do Exam Graders Award Full Marks on Manual MAE?",
      "body": "Write out the formula clearly (`MAE = (1/n)Σ|y_i - ŷ_i|`), draw a clean vertical table keeping signs aligned, show the intermediate total Σ|e_i| explicitly, divide by exact n (never n - 2!), and state physical units (`marks`)."
    },
    {
      "heading": "When Might MAE Use a Denominator Different From n?",
      "body": "NEVER! Unlike residual variance s_e² (`÷ n - p - 1`), MAE ALWAYS divides cleanly by exact evaluated observation count `n` on both training and test batches."
    }
  ],
  "metaphors": [
    {
      "icon": "📋",
      "title": "Bank Teller Absolute Audit Column",
      "text": "Shortages (-₹3) and overages (+₹3) never cancel a teller's total error magnitude — both discrepancies enter the Absolute Error column cleanly positive."
    },
    {
      "icon": "➕",
      "title": "Four Tidy Arithmetic Steps",
      "text": "Subtract -> Strip Negative Signs -> Sum Column -> Divide by Count n."
    },
    {
      "icon": "🔍",
      "title": "Zero-Cancellation Sanity Check",
      "text": "Checking Σe_i = 0 proves balanced forecasts while immediately showing why |e_i| cannot be skipped."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student",
      "Actual (y)",
      "Predicted (ŷ)",
      "Signed Error (e = y - ŷ)",
      "Absolute Error |e|"
    ],
    "rows": [
      [
        "Susmita",
        "62",
        "60",
        "+2",
        "2"
      ],
      [
        "Debangshu",
        "74",
        "77",
        "-3",
        "3"
      ],
      [
        "Mamata",
        "68",
        "65",
        "+3",
        "3"
      ],
      [
        "Abhronila",
        "85",
        "89",
        "-4",
        "4"
      ],
      [
        "Tuhina",
        "91",
        "89",
        "+2",
        "2"
      ],
      [
        "TOTAL / MEAN",
        "ȳ = 76.0",
        "ŷ_bar = 76.0",
        "Σe = 0",
        "Σ|e| = 14  =>  MAE = 2.80"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Absolute Error Column (|e_i|)",
      "definition": "Non-negative magnitude distance ignoring sign.",
      "relevance": "Core column driving L1 MAE ledger calculation."
    },
    {
      "term": "Denominator n (Never n-2!)",
      "definition": "MAE strictly divides by sample count n.",
      "relevance": "Frequent exam trap: never subtract degrees of freedom inside MAE."
    },
    {
      "term": "Unit Preservation",
      "definition": "MAE stays directly in marks (not marks²).",
      "relevance": "Always state units in your final exam box."
    },
    {
      "term": "Dummy Median Comparison",
      "definition": "Comparing MAE = 2.80 against constant median guess MAE = 10.6 marks confirms huge skill improvement.",
      "relevance": "Verifies real predictive utility beyond simple constant guess."
    }
  ],
  "studioMode": "worked_eval_cases",
  "formulas": [
    {
      "name": "Manual 5-Row MAE Calculation",
      "equation": "MAE = (|2| + |-3| + |3| + |-4| + |2|) / 5 = 14 / 5 = 2.80 marks",
      "notes": "Always box final numeric result WITH exact target units!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Exam Audit",
      "title": "Verifying Zero Bias Alongside MAE = 2.80 Marks",
      "detail": "Notice Σe_i = 0 proves predictions sit unbiased overall while MAE = 2.80 informs teachers typical error is slightly under 3 marks per student."
    }
  ],
  "pitfalls": [
    "Forgetting to drop negative signs on Debangshu (-3) and Abhronila (-4), erroneously summing to 0 / 5 = 0!",
    "Dividing Σ|e_i| by (n - 2) = 3 instead of n = 5.",
    "Omitting target units (`marks`) from the final answer."
  ],
  "bestPractices": [
    "Write both `e = y - ŷ` AND `|e|` columns separately on paper so markers never think a sign slip occurred.",
    "Double-check every |e_i| row is >= 0 before summing.",
    "Compare model MAE against constant median MAE to verify clear gain."
  ],
  "hintPrompt": "Suppose Tuhina actually scored 99 instead of 91 (+8 higher -> |e_5| rises from 2 to 10). Without recomputing all 5 rows from scratch, what is the new MAE cleanly (`2.80 + 8/5`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If actual prices (₹L) are [30, 42, 55, 63] and predictions are [33, 40, 51, 67], compute MAE:",
      "options": [
        {
          "label": "A",
          "text": "₹3.25 Lakhs"
        },
        {
          "label": "B",
          "text": "₹0.00 Lakhs"
        },
        {
          "label": "C",
          "text": "₹13.00 Lakhs"
        },
        {
          "label": "D",
          "text": "₹4.33 Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "(|-3| + |2| + |4| + |-4|) / 4 = (3 + 2 + 4 + 4) / 4 = 13 / 4 = ₹3.25 Lakhs."
    },
    {
      "id": 2,
      "scenario": "Why did Σe_i equal 0 while MAE equaled 2.80 marks in our 5-student cohort table?",
      "options": [
        {
          "label": "A",
          "text": "Positive under-predictions (+7) cancelled negative over-predictions (-7) in Σe_i, whereas MAE sums magnitudes (+14)"
        },
        {
          "label": "B",
          "text": "Arithmetic bug in abs()"
        },
        {
          "label": "C",
          "text": "n was too small"
        },
        {
          "label": "D",
          "text": "Because MAE subtracted median"
        }
      ],
      "correct": "A",
      "explanation": "Signed balance reflects zero bias while unsigned sum reflects total prediction spread."
    }
  ],
  "labFileName": "worked_example_1_manual_mae_calculation_lab.py",
  "teacherNote": "Remind exam students: writing `e_i` AND `|e_i|` as two separate columns cuts arithmetic sign errors by nearly 100%!"
};

export default function Topic10() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
