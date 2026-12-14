import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic20_files/numerical_exercises_lab.py?raw";
import noteText from "./topic20_files/topic20_note.txt?raw";
import questions from "./topic20_files/topic20_questions.js";

const TOPIC_DATA = {
  "topicIndex": 20,
  "title": "Numerical Exercises",
  "badgeCategory": "Exam & Coding Bootcamp • 5 Core Matrix & Metric Drills Verified",
  "heroSummary": "Master every BCAC701B / university classification evaluation calculation through 5 complete numerical archetypes with exact integer fractions and automated Python checks: Confusion Matrix construction, Complete 5-Metric extraction, Reverse Matrix Recovery from Accuracy/Precision/Recall, Imbalanced 1,000-Sample Paradox & PPV shift, and McNemar + Rupee Cost Model Selection.",
  "kpis": [
    {
      "label": "Drill Blueprints",
      "value": "5 Exam Archetypes",
      "sub": "Build, Compute, Recover, Skew, Cost"
    },
    {
      "label": "Check Invariant 1",
      "value": "TP+TN+FP+FN = N",
      "sub": "Every row accounted"
    },
    {
      "label": "Check Invariant 2",
      "value": "min(P,R) ≤ F1 ≤ AM",
      "sub": "Catch arithmetic slips"
    },
    {
      "label": "Python Suite",
      "value": "Auto-Assertion Checked",
      "sub": "Zero rounding ambiguity"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Numerical Drills Must You Execute Smoothly by Hand?",
      "body": "1) Build `[[TN, FP], [FN, TP]]` from raw lists. 2) Extract `Accuracy`, `Precision`, `Recall`, `Specificity`, and `F1 = 2TP/(2TP+FP+FN)`. 3) Recover missing `TP, FP, FN, TN` cells backwards when given `N`, `Recall`, and `Precision`! 4) Compute PPV/Precision drop on 1%-imbalance data. 5) Compare Rupee cost & McNemar `χ²`."
    },
    {
      "heading": "Why Practice Reverse-Recovery Problems (`Given N, Pos, Prec, Rec -> Find Matrix`)?",
      "body": "Standard competitive & semester exams love giving `N = 200, Actual Pos = 50, Recall = 80%, Precision = 50%` and asking 'Find FP, FN, TN, Accuracy, and Specificity!' Practicing reverse steps guarantees easy full marks."
    },
    {
      "heading": "How Do You Guarantee 100% Error-Free Arithmetic on Paper?",
      "body": "Always draw the labeled 2×2 grid FIRST, place known row/column sums outside the borders, verify `Precision + FDR = 1`, `Recall + FNR = 1`, `min(P,R) <= F1 <= (P+R)/2`, and grand cell sum `== N`!"
    },
    {
      "heading": "When Are You Ready for Topic 21 Master Certification?",
      "body": "When all 5 archetypes inside `numerical_exercises_lab.py` click cleanly without peeking at hints and both diagnostic problems score 2/2!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧩",
      "title": "Sudoku-Style Missing Cell Recovery",
      "text": "Write `Actual Pos = TP + FN` outside Row 1 and `Predicted Pos = TP + FP` below Col 1—knowing `TP` fills every single remaining corner cleanly by subtraction!"
    },
    {
      "icon": "📏",
      "title": "Three Instant Mental Bounds",
      "text": "Check immediately: (1) `F1` sits between `Precision` and `Recall`; (2) `Specificity + FPR = 1`; (3) `Precision = TP / (TP+FP)` uses `P`redicted column!"
    },
    {
      "icon": "💸",
      "title": "Always Convert % Into Headcounts on 1,000 Cases",
      "text": "On 1%-prevalence base-rate tricks (`Sens=90%, Spec=95%`), write `10 Sick` & `990 Healthy` immediately -> `9 TP, 50 FP` makes `Precision = 9/59 = 15.3%` obvious!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Drill Type",
      "Inputs Provided",
      "Key Identity Applied",
      "Expected Pitfall Avoided"
    ],
    "rows": [
      [
        "1. Raw Array -> Matrix",
        "`y_true`, `y_pred` (len N)",
        "Count `cm[yt][yp] += 1`",
        "Don't swap FP (`0->1`) & FN (`1->0`)"
      ],
      [
        "2. Forward 5-Metrics",
        "`TN, FP, FN, TP`",
        "`F1 = 2TP/(2TP+FP+FN)`",
        "Using Arithmetic `(P+R)/2` instead of F1"
      ],
      [
        "3. Backward Recovery",
        "`N, Pos, Precision, Recall`",
        "`TP = Rec×Pos`; `PredPos = TP/Prec`",
        "Dividing by `Pos` instead of `Prec` for `FP`"
      ],
      [
        "4. Skewed Clinical PPV",
        "`Prev, Sens, Spec, N=1000`",
        "`TP = Prev·N·Sens`; `FP = (1-Prev)·N·(1-Spec)`",
        "Reporting `Sensitivity` as `Precision`!"
      ],
      [
        "5. Model Cost & McNemar",
        "`(FP,FN)` costs + `(n01, n10)`",
        "`Cost = FP·c_fp + FN·c_fn`; `(|n01-n10|-1)²/(n01+n10)`",
        "Forgetting `-1` continuity correction in McNemar"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Reverse Matrix Recovery",
      "definition": "Solving all 4 counts `(TP, FP, FN, TN)` from `N`, `Pos`, `Recall`, and `Precision`.",
      "relevance": "Classic university paper problem."
    },
    {
      "term": "Continuity Correction (`- 1`)",
      "definition": "Yates' correction inside exact McNemar statistic `(|b - c| - 1)² / (b + c)`.",
      "relevance": "Improves small-sample chi-square accuracy."
    },
    {
      "term": "F1 Sandwich Check",
      "definition": "Verifying `min(P, R) <= F1 <= (P+R)/2` holds strictly.",
      "relevance": "Instant catch for denominator/decimal mistakes."
    },
    {
      "term": "1,000-Unit Frequency Anchor",
      "definition": "Translating decimals `Prev=0.02, Sens=0.90, Spec=0.95` into concrete counts out of 1,000.",
      "relevance": "Eliminates clinical PPV confusion."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Drill 2 Exact F1 Check",
      "equation": "Given TP=36, FP=4, FN=14, TN=46: Acc=82%, Prec=36/40=90%, Rec=36/50=72%, F1=72/90=80.0%",
      "notes": "Notice how clean `36/40=90%`, `36/50=72%`, `2*36/(72+4+14)=72/90=80%` work mentally!"
    },
    {
      "name": "Drill 3 Reverse Matrix Solver",
      "equation": "N=200, Pos=50, Rec=80%, Prec=50% ⇒ TP=0.8×50=40, FN=10, PredPos=40/0.5=80 ⇒ FP=40, TN=110",
      "notes": "Then Accuracy = (40+110)/200 = 75.0%, Specificity = 110/150 = 73.3%!"
    },
    {
      "name": "Drill 4 Clinical Imbalance Check",
      "equation": "N=1000, Prev=2% (20 Pos, 980 Neg), Sens=90% (TP=18), Spec=95% (FP=49) ⇒ Prec = 18/67 = 26.87%",
      "notes": "Whereas Dummy gets Acc=98% & Rec=0%, Real gets Acc=94.9%, BalAcc=92.5%, Prec=26.9%!"
    },
    {
      "name": "Drill 5 McNemar Threshold Rule",
      "equation": "n_01=15, n_10=3 ⇒ χ² = (|15 - 3| - 1)² / (15 + 3) = 121 / 18 = 6.72 (> 3.84 Significant!)",
      "notes": "Verifies statistical significance at 95% confidence."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore University Exam Prep",
      "title": "Solving Drill 3 Sudoku Matrix in 45 Seconds",
      "detail": "Starting from `N=200, Pos=50, Rec=80%, Prec=50%`, Sachin solved `TP=40 -> FN=10 -> FP=40 -> TN=110` cleanly without hesitation."
    },
    {
      "location": "Kolkata FinTech Interview Board",
      "title": "Drill 2 Clean Integer Benchmark `(36, 4, 14, 46)`",
      "detail": "Mental calculation gave `Prec=90%`, `Rec=72%`, `F1=80%` identically (`72/90 = 0.80`) live on whiteboard!"
    },
    {
      "location": "Ichapur Diagnostic Outreach",
      "title": "Drill 4 Prevalence Drop Shock",
      "detail": "Seeing `Sens=90%, Spec=95%` produce `Precision = 26.9%` at 2% prevalence prepared students for any epidemiology evaluation question."
    },
    {
      "location": "Jadavpur Research Methods Quiz",
      "title": "Drill 5 Exact McNemar Calculation",
      "detail": "Applying `(|b-c|-1)^2 / (b+c)` cleanly verified paired model gains."
    }
  ],
  "pitfalls": [
    "During Drill 3 backward recovery, setting `FP = (1 - Prec) × Pos` instead of using `TP / Prec = TP + FP`!",
    "Forgetting `TN = N - (TP + FP + FN)` when N is given at the start.",
    "Using raw `FPR` as `FP / N` instead of `FP / (TN + FP)` (`Actual Negatives`).",
    "Forgetting `-1` continuity correction inside McNemar's test formula."
  ],
  "bestPractices": [
    "Run all 5 drills with `numerical_exercises_lab.py` to double-check your paper work.",
    "Always write explicit Row & Column marginals around any partial puzzle matrix.",
    "Verify `0 <= Metric <= 1` and `F1 <= (P+R)/2` on every answer.",
    "You're ready for **Topic 21: Master Quiz & Self-Assessment (220 Questions)**!"
  ],
  "hintPrompt": "Watch out inside Drill 3: if `Precision = 50%` and `TP = 40`, NEVER take 50% of `Actual Pos = 50`—set `40 / (40 + FP) = 0.50`, giving `40 + FP = 80` (`FP = 40`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Puzzle Recovery: Total `N = 200`, `Actual Positives = 50`, `Recall = 80%`, `Precision = 50%`. Solve for `FP` and `TN`.",
      "options": [
        {
          "label": "A",
          "text": "TP = 40, FN = 10 -> Pred Pos = 40/0.50 = 80 -> FP = 40, TN = 110 (Accuracy = 75.0%)"
        },
        {
          "label": "B",
          "text": "FP = 25, TN = 125"
        },
        {
          "label": "C",
          "text": "FP = 10, TN = 140"
        },
        {
          "label": "D",
          "text": "TP = 25, FP = 40, TN = 125"
        }
      ],
      "correct": "A",
      "explanation": "TP = 0.80×50 = 40; FN = 10. Precision = 40/(40+FP) = 0.50 -> 40+FP = 80 -> FP = 40. Remaining TN = 200 - 40 - 10 - 40 = 110."
    },
    {
      "id": 2,
      "scenario": "Quick F1 Drill: `TP = 36, FP = 4, FN = 14, TN = 46`. Compute `Precision`, `Recall`, and exact `F1-Score`.",
      "options": [
        {
          "label": "A",
          "text": "Prec = 90.0%, Rec = 72.0%, F1 = 72 / 90 = 80.0%"
        },
        {
          "label": "B",
          "text": "Prec = 72.0%, Rec = 90.0%, F1 = 81.0%"
        },
        {
          "label": "C",
          "text": "Prec = 90.0%, Rec = 72.0%, F1 = 81.0%"
        },
        {
          "label": "D",
          "text": "F1 = 82.0%"
        }
      ],
      "correct": "A",
      "explanation": "Prec = 36/40 = 90%; Rec = 36/50 = 72%; F1 = 2(36)/(72+4+14) = 72/90 = 80.0% (note wrong AM = 81%)."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Have every student master **Drill 3 (Reverse Sudoku Matrix Recovery from N, P, Prec, Rec)** before sitting for finals—once you can recover all four quadrants backward in 30 seconds, no Classification Evaluation problem can surprise you!"
};

export default function Topic20() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
