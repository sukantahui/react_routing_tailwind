import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic15_files/worked_example_2_calculating_accuracy_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Worked Example 2: Calculating accuracy",
  "badgeCategory": "Worked Derivation • Hand Arithmetic, Balanced Accuracy & Multi-Class Trace",
  "heroSummary": "Compute overall Accuracy, Zero-One Error Rate, and Balanced Accuracy step-by-step on three realistic worked scenarios: (A) standard `100`-student matrix (`[[45, 10], [5, 40]]`), (B) 3-class multi-class trace (`N=60`), and (C) an imbalanced 99:1 fraud benchmark proving why Balanced Accuracy corrects the Accuracy Paradox.",
  "kpis": [
    {
      "label": "Standard Matrix (N=100)",
      "value": "[[45, 10], [5, 40]]",
      "sub": "TN=45, FP=10, FN=5, TP=40"
    },
    {
      "label": "Derived Accuracy",
      "value": "85 / 100 = 85.0%",
      "sub": "Error Rate = 15.0%"
    },
    {
      "label": "Balanced Accuracy",
      "value": "85.35% (0.5·[88.9+81.8])",
      "sub": "Avg of TPR & TNR"
    },
    {
      "label": "Multi-Class Trace",
      "value": "48 / 60 = 80.0%",
      "sub": "3×3 diagonal sum"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Solved in Worked Example 2?",
      "body": "We calculate exact fractional & percentage Accuracy across three exam scenarios: a clean 2×2 matrix (`TN=45, FP=10, FN=5, TP=40`), a 3×3 matrix trace (`N=60`), and an imbalanced 1,000-swipe audit comparing Dummy vs Real model."
    },
    {
      "heading": "Why Walk Through Balanced Accuracy Side-by-Side With Plain Accuracy?",
      "body": "Notice how on `(45, 10, 5, 40)` (`45` Pos, `55` Neg), Plain Accuracy prints `85.00%` while Balanced Accuracy `0.5 × (40/45 + 45/55)` prints `85.35%`. Then when Pos drops to 2% (`980 Neg, 20 Pos`), Plain Accuracy flips dangerously in favor of dummy predictions while Balanced Accuracy exposes the dummy instantly!"
    },
    {
      "heading": "How Do You Execute Worked Example 2 Step-by-Step?",
      "body": "1) Identify diagonal hits `(TP + TN)` carefully. 2) Sum all cells (`TP + TN + FP + FN = N`). 3) Divide diagonal / N for Accuracy (`85/100 = 85%`) and compute `1 - Accuracy` for Error Rate (`15%`). 4) Compute `0.5*(TP/(TP+FN) + TN/(TN+FP))` whenever classes differ in size!"
    },
    {
      "heading": "When Is Reporting Just 85% Insufficient?",
      "body": "On the `990 Neg, 10 Pos` fraud split, reporting `'Dummy scored 99% vs Fraud Shield 97%'` misleads leadership unless Balanced Accuracy (`50% vs 94%`) and Confusion matrices appear alongside it."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Adding the Bullseye Diagonal Only",
      "text": "Inside `[[45, 10], [5, 40]]`, circle top-left `45` and bottom-right `40`: `45 + 40 = 85` hits out of `100` shots!"
    },
    {
      "icon": "⚖️",
      "title": "Equal Weight vs Popularity Contest",
      "text": "Accuracy lets 55 Negatives outweigh 45 Positives slightly (55 vs 45); Balanced Accuracy restores 50/50 equality cleanly (`85.35%`)."
    },
    {
      "icon": "🧩",
      "title": "Multi-Class Trace Rule",
      "text": "Even on a 5×5 matrix, ONLY the 5 diagonal entries count toward Accuracy—sum them and divide by N!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Scenario",
      "Counts / Matrix",
      "Plain Accuracy",
      "Balanced Accuracy"
    ],
    "rows": [
      [
        "Case A (Student Standard)",
        "TN=45, FP=10, FN=5, TP=40 (N=100)",
        "85 / 100 = 85.00%",
        "(88.89% + 81.82%)/2 = 85.35%"
      ],
      [
        "Case B (3-Class Exam Grades)",
        "Diagonal [18, 16, 14] out of N=60",
        "48 / 60 = 80.00%",
        "Average of [18/20, 16/22, 14/18] = 80.17%"
      ],
      [
        "Case C1 (Dummy All-0, 2% Pos)",
        "TN=980, FP=0, FN=20, TP=0 (N=1000)",
        "980 / 1000 = 98.00%",
        "(0% + 100%)/2 = 50.00%!"
      ],
      [
        "Case C2 (Real Fraud Model)",
        "TN=950, FP=30, FN=2, TP=18 (N=1000)",
        "968 / 1000 = 96.80%",
        "(90.0% + 96.9%)/2 = 93.47%!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Diagonal Trace",
      "definition": "Sum `TP + TN` (or `Σ CM[i, i]`).",
      "relevance": "Numerator of Accuracy."
    },
    {
      "term": "Support Unbalance",
      "definition": "Difference `45 Pos vs 55 Neg` nudging Raw (`85.0%`) slightly away from Balanced (`85.35%`).",
      "relevance": "Shows subtle weighting difference even on mild imbalance."
    },
    {
      "term": "Error Count",
      "definition": "`FP + FN = 10 + 5 = 15` out of 100 -> `15.0%` Zero-One Error Rate.",
      "relevance": "Immediate complement check (`85% + 15% = 100%`)."
    },
    {
      "term": "Zero-Intelligence Majority Floor",
      "definition": "`max(45, 55) / 100 = 55.0%` baseline floor.",
      "relevance": "Model A's `85%` beats baseline nicely by `+30%` lift."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Case A Binary Accuracy",
      "equation": "Accuracy = (40 + 45) / (40 + 45 + 10 + 5) = 85 / 100 = 0.85 (85.0%)",
      "notes": "Error Rate = (10 + 5) / 100 = 15.0%."
    },
    {
      "name": "Case A Balanced Accuracy",
      "equation": "BalAcc = 0.5 × [ 40/(40+5) + 45/(45+10) ] = 0.5 × [ 0.8889 + 0.8182 ] = 85.35%",
      "notes": "Uses TPR=88.89% and TNR=81.82%."
    },
    {
      "name": "Case B 3-Class Trace Accuracy",
      "equation": "Accuracy = (18 + 16 + 14) / 60 = 48 / 60 = 0.80 (80.0%)",
      "notes": "Matches Micro-F1 identically across all 3 grades."
    },
    {
      "name": "Case C Paradox Lift Comparison",
      "equation": "Dummy Acc=98.0% (BalAcc=50.0%)  vs  Real Acc=96.8% (BalAcc=93.5%)",
      "notes": "Real model crushes dummy by +43.5% Balanced Accuracy despite -1.2% raw Acc!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Exam Answer Sheet",
      "title": "Full-Marks Case A Presentation",
      "detail": "Writing `(TP+TN)/(TP+TN+FP+FN) = (40+45)/100 = 85%` AND noting Majority Floor `55%` (+30% lift) earns top rubric marks."
    },
    {
      "location": "Kolkata FinTech Leadership Deck",
      "title": "Presenting Case C1 vs C2 Clearly",
      "detail": "Showing Balanced Accuracy (`50%` vs `93.5%`) alongside raw Accuracy stopped executives from accidentally shipping the broken dummy model."
    },
    {
      "location": "Jadavpur 3-Tier Grade Portal",
      "title": "Case B Diagonal Trace Verification",
      "detail": "Adding `[18, 16, 14] = 48` out of `60` students confirmed exact `80.0%` accuracy matching sklearn."
    },
    {
      "location": "Shyamnagar Prevalence Weighted Proof",
      "title": "Verifying `0.45×(40/45) + 0.55×(45/55) = 0.850`",
      "detail": "Demonstrating numerically that weighting TPR & TNR by Actual class shares (`0.45, 0.55`) recovers `85.0%` exactly!"
    }
  ],
  "pitfalls": [
    "Summing the WRONG diagonal (`FP + FN = 15` instead of `TP + TN = 85`)!",
    "Forgetting to check whether positive prevalence already sits near `95–98%` before praising `96%` Accuracy.",
    "Adding Precision and Recall divided by 2 and calling it Balanced Accuracy (`Balanced Accuracy averages TPR and TNR`!).",
    "Dividing by `90` instead of `100` due to miscounting total N."
  ],
  "bestPractices": [
    "Circle both diagonal cells (`TP` and `TN`) explicitly before adding.",
    "Verify `Accuracy + ErrorRate = 100.0%` automatically after dividing.",
    "Compute Balanced Accuracy alongside plain Accuracy whenever class ratios deviate from 50/50.",
    "Check Majority Baseline (`max_class / N`) so true Accuracy lift (`+30%`) is visible!"
  ],
  "hintPrompt": "Notice the algebraic check on Case A: `0.45 × (40/45) + 0.55 × (45/55)` cancels `45` and `55` directly back to `0.40 + 0.45 = 0.8500`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Matrix (`[0,1]` sklearn layout): `[[45, 10], [5, 40]]`. Compute `Accuracy` and `Zero-One Error Rate`.",
      "options": [
        {
          "label": "A",
          "text": "Accuracy = 85.0% (`85/100`), Error Rate = 15.0% (`15/100`)"
        },
        {
          "label": "B",
          "text": "Accuracy = 15.0%, Error Rate = 85.0%"
        },
        {
          "label": "C",
          "text": "Accuracy = 80.0%"
        },
        {
          "label": "D",
          "text": "Accuracy = 88.9%"
        }
      ],
      "correct": "A",
      "explanation": "Main diagonal `45 + 40 = 85` correct out of `100` -> `85.0%` Accuracy, `15.0%` Error Rate."
    },
    {
      "id": 2,
      "scenario": "In Case B 3-class grades `[Pass, Merit, Distinction]`, total N=60 and diagonal hits are `18, 16, 14` (row totals `20, 22, 18`). Compute Accuracy.",
      "options": [
        {
          "label": "A",
          "text": "(18 + 16 + 14) / 60 = 48 / 60 = 80.0%"
        },
        {
          "label": "B",
          "text": "12 / 60 = 20.0%"
        },
        {
          "label": "C",
          "text": "18 / 20 = 90.0%"
        },
        {
          "label": "D",
          "text": "48 / 100 = 48.0%"
        }
      ],
      "correct": "A",
      "explanation": "Trace = 48 divided by total N = 60 -> `80.0%`."
    }
  ],
  "labFileName": "worked_example_2_calculating_accuracy_lab.py",
  "teacherNote": "Compare `[[45, 10], [5, 40]]` vs `[[50, 5], [10, 35]]` right on the board—BOTH give identical `85.0% Accuracy`, proving instantaneously why we MUST compute Precision & Recall next!"
};

export default function Topic15() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
