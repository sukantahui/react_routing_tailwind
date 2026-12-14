import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic18_files/worked_example_5_calculating_f1_score_lab.py?raw";
import noteText from "./topic18_files/topic18_note.txt?raw";
import questions from "./topic18_files/topic18_questions.js";

const TOPIC_DATA = {
  "topicIndex": 18,
  "title": "Worked Example 5: Calculating F1-score",
  "badgeCategory": "Worked Derivation • Rates vs Count Shortcut, Macro-F1 & Imbalance Contrast",
  "heroSummary": "Calculate exact F1-Score BOTH from Topic 16–17 rates (`2·0.80·0.8889 / (0.80 + 0.8889)`) AND from the crisp integer count shortcut (`2·40 / (80 + 10 + 5) = 80/95 = 84.21%`), extend to `F0.5` / `F2`, and audit Macro-F1 vs Weighted-F1 on a skewed 3-class matrix.",
  "kpis": [
    {
      "label": "Inputs (Topics 16–17)",
      "value": "P = 80.0%, R = 88.89%",
      "sub": "TP=40, FP=10, FN=5, TN=45"
    },
    {
      "label": "Rates Calculation",
      "value": "1.4222 / 1.6889 = 84.21%",
      "sub": "Harmonic (< 84.44% AM)"
    },
    {
      "label": "Integer Shortcut",
      "value": "80 / 95 = 16 / 19 = 84.21%",
      "sub": "Zero rounding error!"
    },
    {
      "label": "F0.5 vs F2 Span",
      "value": "81.63% vs 86.96%",
      "sub": "Precision vs Recall bias"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Computed in Worked Example 5?",
      "body": "We prove step-by-step on `[[45, 10], [5, 40]]` that both `2·P·R/(P+R)` (`84.21%`) and direct matrix formula `2·TP/(2·TP + FP + FN)` (`80/95 = 84.21%`) converge identically—and sit strictly below Arithmetic Mean (`84.44%`). We also evaluate `F0.5`, `F2`, and 3-class `Macro` vs `Weighted` F1."
    },
    {
      "heading": "Why Use `2·TP / (2·TP + FP + FN)` Inside Written Exams?",
      "body": "When Precision (`0.80`) or Recall (`0.8888...`) is a repeating decimal (`8/9`), rounding early (`0.89`) introduces error! Using exact integer counts `2(40)/(80+10+5) = 80/95 = 16/19 = 84.2105%` finishes in 10 seconds with 100% precision!"
    },
    {
      "heading": "How Do We Verify Worked Multi-Class Macro vs Weighted F1?",
      "body": "Compute `F1_k = 2·P_k·R_k/(P_k+R_k)` cleanly for EVERY row/class (`k=0,1,2`), then compute unweighted average for `Macro-F1` and `Support_k`-weighted average for `Weighted-F1`."
    },
    {
      "heading": "When Do `F0.5` and `F2` Divergence Matter Most?",
      "body": "When `P=80%` and `R=88.89%`, shifting `β` to `0.5` pulls score down toward Precision (`81.63%`) whereas shifting `β` to `2.0` pulls score up toward strong Recall (`86.96%`)."
    }
  ],
  "metaphors": [
    {
      "icon": "⚡",
      "title": "Skipping Repeating Decimals (`0.8888...`)",
      "text": "Keep `TP=40, FP=10, FN=5` as crisp integers inside `2TP / (2TP + FP + FN) = 80 / 95 = 16 / 19`—zero calculator rounding drift!"
    },
    {
      "icon": "🧲",
      "title": "Harmonic Pull Below Arithmetic Mean",
      "text": "Even here (`80% vs 88.89%`), Harmonic Mean (`84.21%`) pulls slightly lower than Arithmetic (`84.44%`); on asymmetric `(98% vs 10%)`, it drops way down to `18.2%`!"
    },
    {
      "icon": "⚖️",
      "title": "F0.5 Leans P, F1 Centers, F2 Leans R",
      "text": "Think of β as a magnetic slider between Precision (`β -> 0`) and Recall (`β -> ∞`)!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric Variant",
      "Formula / Weights",
      "Exact Result on (TP=40,FP=10,FN=5)",
      "Use Case"
    ],
    "rows": [
      [
        "Arithmetic Mean (Wrong!)",
        "(0.80 + 0.8889) / 2",
        "84.44% (Over-optimistic!)",
        "Do NOT use to score imbalanced classifiers!"
      ],
      [
        "F1-Score (Count Shortcut)",
        "2(40) / (80 + 10 + 5)",
        "80 / 95 = 84.21%",
        "Equal balance of Precision & Recall"
      ],
      [
        "F0.5-Score (Precision 2×)",
        "1.25·P·R / (0.25·P + R)",
        "81.63% (Closer to P=80%)",
        "Spam filtering / zero-false-alarm workflows"
      ],
      [
        "F2-Score (Recall 2×)",
        "5·P·R / (4·P + R)",
        "86.96% (Closer to R=88.9%)",
        "Medical / fraud FN prevention"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Integer Shortcut `16/19`",
      "definition": "Simplifying `2(40)/(80+10+5) = 80/95` by dividing numerator & denominator by 5.",
      "relevance": "Fastest exam verification path."
    },
    {
      "term": "Support-Weighted F1",
      "definition": "Multiplying each class's `F1_k` by `RowSupport_k / N`.",
      "relevance": "Contrast cleanly against unweighted `Macro-F1`."
    },
    {
      "term": "Beta Sensitivity Spectrum",
      "definition": "`P (β->0) -> F0.5 -> F1 -> F2 -> R (β->∞)` across increasing Recall emphasis.",
      "relevance": "Smooth parametric family connecting Precision and Recall."
    },
    {
      "term": "TN Invariance Verification",
      "definition": "Verify changing `TN=45` to `TN=4500` leaves `F1 = 84.21%` completely untouched.",
      "relevance": "Anchor defense against imbalanced inflation."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Rates Derivation",
      "equation": "F1 = 2 × 0.8000 × (8/9) / (0.8000 + 8/9) = 1.42222 / 1.68889 = 0.8421 (84.21%)",
      "notes": "Verify repeating fraction `8/9 = 0.8888...` cleanly."
    },
    {
      "name": "Count Shortcut Proof",
      "equation": "F1 = (2 × 40) / (2×40 + 10 + 5) = 80 / 95 = 16 / 19 = 0.842105 (84.21%)",
      "notes": "Both derivations yield exact `16/19`!"
    },
    {
      "name": "Worked F0.5 and F2 Derivations",
      "equation": "F0.5 = 1.25×(4/5)×(8/9) / (0.25×0.8 + 8/9) = 0.8163  |  F2 = 5×(4/5)×(8/9) / (3.2 + 8/9) = 0.8696",
      "notes": "Notice `80% < 81.63% < 84.21% < 86.96% < 88.89%` strictly ordered!"
    },
    {
      "name": "3×3 Matrix F1 Audit (`Topics 16–17`)",
      "equation": "F1_Ham=85.11% (sup 23), F1_Promo=77.42% (sup 15), F1_Spam=85.71% (sup 22) => Macro=82.75%, Weighted=83.41%",
      "notes": "Notice Weighted-F1 differs slightly from Micro-F1 (`83.33% = Acc`)."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Workshop",
      "title": "Proving `80/95` Beats Rounded Decimals",
      "detail": "Two students plugged rounded `P=0.80, R=0.89` (`84.26%` slightly off) vs exact `80/95` (`84.21%`)—earning full precision via integer counts."
    },
    {
      "location": "Kolkata Fraud & Spam Twin Audit",
      "title": "Choosing `F0.5` (`81.6%`) vs `F2` (`87.0%`) on Same Matrix",
      "detail": "Same classifier scored `81.6%` when graded by Spam rules vs `87.0%` when graded by Clinical rules—metric matches mission!"
    },
    {
      "location": "Jadavpur Multi-Class Newspaper Tagging",
      "title": "Inspecting Macro `82.75%` vs Weighted `83.41%` vs Micro `83.33%`",
      "detail": "Confirming all three multi-class F1 averages on one 3×3 matrix table removes sklearn confusion permanently."
    },
    {
      "location": "Shyamnagar Skewed Class 3 Zero Alert",
      "title": "What Happens When 1 Rare Tag Gets `TP=0`",
      "detail": "Demonstrating numerically how `F1 = [0.95, 0.90, 0.00]` pulls `Macro-F1` straight down to `0.617`!"
    }
  ],
  "pitfalls": [
    "Writing `(2*40) / (40 + 10 + 5) = 80/55 = 1.45` (`> 100%`!) by forgetting the `2` before `TP` inside the denominator!",
    "Computing `(0.80 + 0.8889) / 2 = 84.44%` and calling it F1-score.",
    "Rounding `Recall = 40/45` to `0.89` BEFORE multiplying, causing `0.05%` exam drift.",
    "Using `TN=45` inside F1 calculation (`TN` does NOT appear anywhere in F1!)."
  ],
  "bestPractices": [
    "Always verify `min(P, R) <= F1 <= (P+R)/2` (`80.0% <= 84.21% <= 84.44%`) immediately!",
    "Memorize `2·TP / (2·TP + FP + FN)` cleanly—it NEVER needs intermediate decimal divisions.",
    "Note if `F1 > 1.0`, you definitely dropped the `2` in denominator `2·TP + FP + FN`!",
    "Proceed cleanly to Topic 19 where F1 + Cost Matrix settles a real Logistic Regression vs KNN comparison!"
  ],
  "hintPrompt": "Check the instant typo-detector: if your hand F1 calculation prints `1.45` (> 1.00), what exact integer did you forget inside the denominator?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Verify exact F1-Score for our worked matrix `[[TN=45, FP=10], [FN=5, TP=40]]`.",
      "options": [
        {
          "label": "A",
          "text": "80 / 95 = 16 / 19 ≈ 84.21%"
        },
        {
          "label": "B",
          "text": "(80 + 88.89) / 2 = 84.44%"
        },
        {
          "label": "C",
          "text": "80 / 55 = 145.5%"
        },
        {
          "label": "D",
          "text": "85 / 100 = 85.00%"
        }
      ],
      "correct": "A",
      "explanation": "`2×40 / (2×40 + 10 + 5) = 80 / 95 = 84.21%`."
    },
    {
      "id": 2,
      "scenario": "If you assign `Precision = 0.80` and `Recall = 0.8889`, how MUST `F0.5`, `F1`, and `F2` rank numerically?",
      "options": [
        {
          "label": "A",
          "text": "F0.5 (81.63%) < F1 (84.21%) < F2 (86.96%), pulling smoothly from Precision toward higher Recall"
        },
        {
          "label": "B",
          "text": "F2 < F1 < F0.5"
        },
        {
          "label": "C",
          "text": "All three tie at 84.21%"
        },
        {
          "label": "D",
          "text": "F1 > F2 > F0.5"
        }
      ],
      "correct": "A",
      "explanation": "Because `R (88.89%) > P (80.0%)`, placing more weight on Recall (higher `β`) pulls the score upward from 80% toward 88.89%!"
    }
  ],
  "labFileName": "worked_example_5_calculating_f1_score_lab.py",
  "teacherNote": "Show Mahima those two magical F-beta count shortcuts (`F2 = 5TP / (5TP + 4FN + FP)` and `F0.5 = 5TP / (5TP + FN + 4FP)`)—zero messy fraction decimals on written exams!"
};

export default function Topic18() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
