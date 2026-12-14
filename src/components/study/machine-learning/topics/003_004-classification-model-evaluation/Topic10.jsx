import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic10_files/f1_score_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "F1-score",
  "badgeCategory": "Balanced Score • Harmonic Mean of Precision & Recall",
  "heroSummary": "The F1-score combines Precision and Recall into a single metric via their Harmonic Mean (`2 · Precision · Recall / (Precision + Recall)`). Unlike ordinary arithmetic averaging, a Harmonic Mean punishes extreme imbalance harshly—forcing a classifier to perform well on BOTH Precision and Recall simultaneously.",
  "kpis": [
    {
      "label": "F1 Formula",
      "value": "2·P·R / (P + R)",
      "sub": "Harmonic mean of P & R"
    },
    {
      "label": "Counts Form",
      "value": "2TP / (2TP + FP + FN)",
      "sub": "Zero TN involvement!"
    },
    {
      "label": "Dummy Prevention",
      "value": "(1.0 + 0.02) -> F1 = 3.9%",
      "sub": "AM was 51% fake high!"
    },
    {
      "label": "General Family",
      "value": "F_β = (1+β²)PR/(β²P+R)",
      "sub": "F0.5 (Prec) | F1 | F2 (Rec)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the F1-Score?",
      "body": "F1-score is the **Harmonic Mean** of Precision and Recall (`2 / (1/P + 1/R) = 2·P·R / (P + R)`), sitting cleanly in `[0, 1]` and equaling `1.0` only when BOTH Precision and Recall reach perfection (`FP = 0` and `FN = 0`)."
    },
    {
      "heading": "Why Use Harmonic Mean Instead of Simple Arithmetic Average `(P + R)/2`?",
      "body": "Suppose a useless dummy predicts Everyone Positive on 2%-fraud data (`Precision = 0.02`, `Recall = 1.00`). Arithmetic Mean gives a deceiving **`51.0%`**! Harmonic Mean `2(0.02)(1.00)/1.02` plunges down to **`3.9%`**, instantly exposing the cheat!"
    },
    {
      "heading": "How Does F1 Relate Directly to TP, FP & FN Counts (No Intermediate Divisions Needed)?",
      "body": "Substitute `P = TP/(TP+FP)` and `R = TP/(TP+FN)` algebraically: `F1 = 2·TP / (2·TP + FP + FN)`. That shortcut computes F1 directly from a Confusion Matrix in ONE fraction with zero intermediate rounding error!"
    },
    {
      "heading": "When Should You Pick Macro-F1 vs Weighted-F1 vs F-Beta?",
      "body": "Use binary `F1` when Precision & Recall matter equally on imbalanced data. Use `Macro-F1` on multi-class tasks where rare minority classes must not be ignored (`weighted-F1` when prioritizing large traffic classes). Switch to `F0.5` or `F2` when FP vs FN costs diverge sharply."
    }
  ],
  "metaphors": [
    {
      "icon": "🔗",
      "title": "Chain Only as Strong as Its Weakest Link",
      "text": "Arithmetic Mean lets 100% Recall disguise 2% Precision cleanly (51%). Harmonic Mean acts like electrical parallel resistors—pulled down tightly toward `min(Precision, Recall)`!"
    },
    {
      "icon": "🚗",
      "title": "Why Average Speed Across Equal Distance Uses Harmonic Mean!",
      "text": "Drive 100 km/h out and crawl back 10 km/h: your average speed over equal distance is Harmonic Mean `18.2 km/h` (NOT `(100+10)/2 = 55 km/h`)! Same reason rates (`TP/Pred` vs `TP/Real` sharing numerator TP) blend harmonically!"
    },
    {
      "icon": "🧮",
      "title": "Direct Matrix Shortcut `2TP / (2TP + FP + FN)`",
      "text": "Skip computing rounded decimals for P and R inside timed exams—plug integers straight into `2TP / (2TP + FP + FN)` cleanly!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Precision (P)",
      "Recall (R)",
      "Arithmetic Mean (P+R)/2",
      "Harmonic F1 = 2PR/(P+R)",
      "Insight"
    ],
    "rows": [
      [
        "100%",
        "2% (Extreme shy model)",
        "51.0% (Deceptive!)",
        "3.9% (Exposes failure!)",
        "Punishes collapsed Recall"
      ],
      [
        "2% (Predict all Pos)",
        "100%",
        "51.0% (Deceptive!)",
        "3.9% (Exposes failure!)",
        "Punishes collapsed Precision"
      ],
      [
        "80%",
        "80%",
        "80.0%",
        "80.0% (Equal when P==R)",
        "Harmonic == Arithmetic iff P == R"
      ],
      [
        "90%",
        "60%",
        "75.0%",
        "72.0% (<= AM always!)",
        "Harmonic Mean <= Arithmetic Mean always!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Harmonic Mean",
      "definition": "Reciprocal of the average of reciprocals: `2 / (1/a + 1/b)`.",
      "relevance": "Always `<=` Geometric Mean `<=` Arithmetic Mean (`AM >= GM >= HM`)."
    },
    {
      "term": "Direct Matrix F1 Formula",
      "definition": "`2·TP / (2·TP + FP + FN)` derived cleanly without dividing Precision/Recall separately.",
      "relevance": "Fastest error-free hand calculation shortcut."
    },
    {
      "term": "Macro vs Micro vs Weighted F1",
      "definition": "Macro averages class F1s equally; Micro pools all global TP/FP/FN (`== Accuracy`); Weighted weights each class F1 by true row support.",
      "relevance": "Required choice via `average=` in multi-class sklearn."
    },
    {
      "term": "F_β Score",
      "definition": "`(1 + β²)·P·R / (β²·P + R)` generalizing F1 (`β=1`) to Precision-focus (`β=0.5`) or Recall-focus (`β=2`).",
      "relevance": "Connects F-measure directly to domain cost asymmetry."
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Standard F1-Score (Rates Form)",
      "equation": "F1 = 2 · (Precision · Recall) / (Precision + Recall) = 2 / (1/P + 1/R)",
      "notes": "Defined as 0.0 cleanly whenever `Precision + Recall == 0`."
    },
    {
      "name": "Direct Confusion-Matrix Shortcut",
      "equation": "F1 = 2·TP / (2·TP + FP + FN) = TP / [ TP + 0.5·(FP + FN) ]",
      "notes": "Shows clearly how F1 averages FP and FN errors equally while completely excluding TN!"
    },
    {
      "name": "AM ≥ HM Inequality",
      "equation": "(P + R) / 2  ≥  2·P·R / (P + R)   (with equality iff P == R)",
      "notes": "F1 is ALWAYS strictly smaller than Arithmetic Mean whenever Precision and Recall diverge."
    },
    {
      "name": "General F_β Formulation",
      "equation": "F_β = (1 + β²) · Precision · Recall / (β² · Precision + Recall)",
      "notes": "`β = 1` -> equal weight; `β = 2` -> Recall 2× weight; `β = 0.5` -> Precision 2× weight."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Evaluation Contest",
      "title": "Why Tuhina Switched From Arithmetic Mean to F1",
      "detail": "Student A submitted a trick predicting everyone Pass (`P=0.50, R=1.00`, AM=75%) while Student B built a real classifier (`P=0.72, R=0.72`, F1=72% vs A's F1=66.7%)—F1 ranked the real classifier #1 fairly!"
    },
    {
      "location": "Kolkata NLP Multi-Class Review Audit",
      "title": "Macro-F1 Exposes Neglected Rare Tag",
      "detail": "Dataset had 85% `'Positive'`, 10% `'Neutral'`, 5% `'Refund'`. Weighted-F1 printed `0.87` hiding `0.00` F1 on `'Refund'`; Macro-F1 dropped straight to `0.58` alerting engineers!"
    },
    {
      "location": "Jadavpur Automated Fact Checker",
      "title": "Comparing Precision-Focused `F0.5` vs `F1`",
      "detail": "Because false censorship hurt credibility more than missing mild rumors, optimizing `F0.5` tuned threshold τ upward cleanly."
    },
    {
      "location": "Ichapur Fraud Pipeline",
      "title": "Shortcut Exam Math Check",
      "detail": "Given `TP=40, FP=10, FN=5`, plugging directly into `2(40)/(80+10+5) = 80/95 = 84.21%` eliminates decimal drift completely."
    }
  ],
  "pitfalls": [
    "Thinking `F1 = (Precision + Recall) / 2` (Arithmetic Mean!)—almost every beginner forgets Harmonic Mean!",
    "Dividing by `2·TP + FP + FN` wrongly by writing `2TP / (TP + FP + FN)` (forgetting factor of 2 in denominator!).",
    "Assuming `F1 = 0.85` tells you whether errors are mostly `FP` or `FN` (`(P=0.95, R=0.77)` and `(P=0.77, R=0.95)` share the exact same F1!).",
    "Using `average='weighted'` on multi-class imbalanced data expecting minority protection—use `average='macro'` to protect rare classes!"
  ],
  "bestPractices": [
    "Compute hand F1 via exact fraction `2·TP / (2·TP + FP + FN)` first, then double-check against `2PR/(P+R)`.",
    "Never hide `(Precision, Recall)` behind F1 alone—always show all three (`Prec`, `Rec`, `F1`) side-by-side!",
    "Use **Macro-F1** in multi-class classification when rare classes matter equally, **Weighted-F1** when prioritizing sample volume.",
    "Pass `zero_division=0` inside `f1_score(..., zero_division=0)` inside CV / sweeps."
  ],
  "hintPrompt": "Spot the beautiful shortcut: why does `2·Precision·Recall / (Precision + Recall)` simplify algebraically to exact integer fraction `2·TP / (2·TP + FP + FN)`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A model achieves `Precision = 1.00` (`100%`) and `Recall = 0.20` (`20%`). Compare its Arithmetic Mean vs Harmonic F1-Score.",
      "options": [
        {
          "label": "A",
          "text": "Arithmetic Mean = 60.0%; Harmonic F1 = 2(1.0)(0.2)/(1.2) = 33.3% (harshly penalizes weak Recall!)"
        },
        {
          "label": "B",
          "text": "Both equal 60.0%"
        },
        {
          "label": "C",
          "text": "F1 = 44.7% (Geometric Mean)"
        },
        {
          "label": "D",
          "text": "F1 = 100.0%"
        }
      ],
      "correct": "A",
      "explanation": "Harmonic F1 plunges to `0.4 / 1.2 = 33.3%`, exposing the severe 20% Recall bottleneck."
    },
    {
      "id": 2,
      "scenario": "Given Confusion Matrix counts `TP = 30, FP = 10, FN = 20, TN = 140`, compute exact `F1-Score` using the count shortcut.",
      "options": [
        {
          "label": "A",
          "text": "2(30) / (2(30) + 10 + 20) = 60 / 90 = 66.7%"
        },
        {
          "label": "B",
          "text": "30 / (30 + 10 + 20) = 50.0%"
        },
        {
          "label": "C",
          "text": "(30 + 140) / 200 = 85.0%"
        },
        {
          "label": "D",
          "text": "60 / (60 + 140) = 30.0%"
        }
      ],
      "correct": "A",
      "explanation": "`2·TP / (2·TP + FP + FN) = 60 / 90 = 0.6667 (66.7%)`, verified identically via P=0.75, R=0.60!"
    }
  ],
  "labFileName": "f1_score_lab.py",
  "teacherNote": "Have Debangshu derive `F1 = 2TP / (2TP + FP + FN)` from `2PR/(P+R)` on the board once—once you see it, you'll never waste minutes rounding decimals before computing F1 on exams!"
};

export default function Topic10() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
