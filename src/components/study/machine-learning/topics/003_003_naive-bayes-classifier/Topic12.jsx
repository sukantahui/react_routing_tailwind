import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic12_files/numerical_exercises_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Numerical Exercises",
  "badgeCategory": "Exam & Coding Bootcamp • Exact Formula Drills & Self-Check Invariants",
  "heroSummary": "Master all BCAC701B / university examination numericals on Naive Bayes through 5 complete exam archetypes with exact hand derivations and Python auto-verifiers: Binary Bayes Base-Rate Updating, Multi-Column Categorical Tables, Laplace Word Smoothing, Gaussian PDF Evaluations, and Log-Sum-Exp Posteriors.",
  "kpis": [
    {
      "label": "Drill Archetypes",
      "value": "5 Exam Blueprints",
      "sub": "Bayes, Cat, Text, Gauss, Log"
    },
    {
      "label": "Posterior Check",
      "value": "Σ P(C_k|X) = 1.000",
      "sub": "Mandatory normalization step"
    },
    {
      "label": "Column Checksum",
      "value": "Σ P(x_i=v|C) = 1.0",
      "sub": "Catch count mistakes fast"
    },
    {
      "label": "Log Guard",
      "value": "Underflow Proof",
      "sub": "Never trust raw 0.0 products"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Numerical Archetypes Appear on Naive Bayes Exams?",
      "body": "1) Binary Bayes Inversion (sensitivity, false-positive rate, base prevalence). 2) Categorical Multi-Column Inference (Play Cricket / Buy Computer with optional zero smoothing). 3) Multinomial Text Classification (Word counts, global `|V|`, Laplace `α=1`). 4) Gaussian Naive Bayes (compute `μ_k, σ²_k`, bell PDF, multiply & normalize). 5) Log-Posterior & Log-Sum-Exp normalization."
    },
    {
      "heading": "Why Rely on Invariant Sanity Checks Under Exam Pressure?",
      "body": "Checking three rapid invariants—(a) Priors sum to 1, (b) Conditional distributions inside each class sum to 1, and (c) Normalized posteriors stay between 0 and 1 and sum to 1—eliminates 90% of careless arithmetic slips!"
    },
    {
      "heading": "How Should Written Exam Solutions Be Structured?",
      "body": "Step 1: State exact class priors explicitly. Step 2: Tabulate per-class likelihood counts clearly (showing smoothing numerator & denominator `N_c + K_i` or `N_w_c + V`). Step 3: Compute unnormalized scores keeping 4–5 decimals. Step 4: Normalize by dividing by total evidence `U_1 + U_2` and box the winning class!"
    },
    {
      "heading": "When Are You Ready for Topic 13 Master Quiz Certification?",
      "body": "When all 5 archetypes verify cleanly against `numerical_exercises_lab.py` without looking up denominators and both Diagnostic Checks below score 2/2!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧾",
      "title": "Bank Ledger Checksums",
      "text": "Never multiply a single likelihood row before summing all values of that attribute inside Class C to confirm it totals 1.000!"
    },
    {
      "icon": "⚖️",
      "title": "Watch the Three Denominators Carefully",
      "text": "Prior divides by `N_docs`. Categorical divides by `count(C) + K_i`. Text Multinomial divides by `TotalWords(C) + |V|`. Keep the three denominators visually separated!"
    },
    {
      "icon": "🧮",
      "title": "Keep Fractions Unrounded Until Step 3",
      "text": "Cancelling `(9/14) × (2/9)` into `1/7` avoids 20% rounding errors before multiplying!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exam Drill Type",
      "Exact Denominator",
      "Classic Mistake",
      "Instant Sanity Check"
    ],
    "rows": [
      [
        "1. Exact Bayes Disease/Fraud",
        "P(E|H)P(H) + P(E|¬H)P(¬H)",
        "Reporting Sensitivity P(+|D) directly",
        "Rare Prior (<5%) rarely exceeds 50% after 1 noisy test"
      ],
      [
        "2. Categorical Table (α=1)",
        "N_c + K_i (col categories)",
        "Using N_total=14 instead of N_c",
        "Sum attribute probabilities within Class = 1.000"
      ],
      [
        "3. Text Bag-of-Words (α=1)",
        "TotalWords_c + |V| (global vocab)",
        "Using Doc Count instead of Word Count",
        "Sum all |V| word probs in Class = 1.000"
      ],
      [
        "4. GaussianNB Continuous",
        "σ²_k = Σ(x−μ_k)² / N_k",
        "Computing global μ/σ² across classes",
        "Closer to Class Mean -> higher density (if σ equal)"
      ],
      [
        "5. Log-Sum-Exp Probabilities",
        "Σ_j exp(L_j − max(L))",
        "Comparing `-15 > -12` backwards!",
        "Higher (less negative) log score always wins!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Three-Denominator Discipline",
      "definition": "Keeping Prior (`N`), Categorical (`N_c + K_i`), and Multinomial Text (`N_words_c + |V|`) denominators distinct.",
      "relevance": "Eliminates #1 exam point deduction."
    },
    {
      "term": "Cancellation Shortcut",
      "definition": "Keeping priors & likelihoods in symbolic fraction form (`(9/14)×(2/9)`) until final reduction.",
      "relevance": "Boosts mental accuracy without heavy decimals."
    },
    {
      "term": "Signed Log Comparison",
      "definition": "Evaluating negative natural logs (`-4.2 > -6.8`) accurately.",
      "relevance": "Less negative log score represents higher probability!"
    },
    {
      "term": "Normalization Audit",
      "definition": "Dividing raw `U_k` by `Σ U_j` so final answer reads cleanly as calibrated percentages summing to 100%.",
      "relevance": "Mandatory final step on quantitative rubrics."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Drill 1: 1,000-Sample Bayes Check",
      "equation": "TP = 1000·P(H)·P(+|H) ,  FP = 1000·(1−P(H))·P(+|¬H) ,  P(H|+) = TP / (TP + FP)",
      "notes": "Fastest error-proof mental check for binary Bayes problems."
    },
    {
      "name": "Drill 2 & 3: Smoothing Denominators Side-by-Side",
      "equation": "Categorical: (c + α)/(N_c + α·K_i)   |   Multinomial Text: (c + α)/(N_words_c + α·|V|)",
      "notes": "Verify `K_i` (column levels) vs `|V|` (entire vocabulary)."
    },
    {
      "name": "Drill 4: Gaussian Peak Ratio (Equal Variances)",
      "equation": "f(x|μ_1,σ²) / f(x|μ_0,σ²) = exp( [−(x−μ_1)² + (x−μ_0)²] / (2σ²) )",
      "notes": "`1/√(2πσ²)` cancels cleanly whenever variances match!"
    },
    {
      "name": "Drill 5: Binary Probability From Log Difference ΔL",
      "equation": "ΔL = L_1 − L_0  ⇒  P(C_1 | X) = 1 / (1 + e^{−ΔL})",
      "notes": "If ΔL = +2.197 ≈ ln(9), P(C_1|X) = 9/10 = 90.0% immediately!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Mock Test 1",
      "title": "Buy Computer = Yes/No Categorical Derivation",
      "detail": "Age, Income, Student, Credit columns solved in 4 lines using exact fraction cancellation."
    },
    {
      "location": "Kolkata University Past Paper Drill",
      "title": "Spam Corpus Zero-Trap With α=1 Smoothing",
      "detail": "Prevents zero collapse on unseen keywords while matching scikit-learn `MultinomialNB(alpha=1.0)` down to 6 decimal places."
    },
    {
      "location": "Jadavpur Lab Numerical Audit",
      "title": "Height/Weight Gender GaussianNB Drill",
      "detail": "Classic Gender classification (`Height=6ft, Weight=130lbs`) demonstrates Gaussian PDF calculation clearly."
    },
    {
      "location": "Naihati Calibration Check",
      "title": "Converting Deep Negative Log Scores (`-104.2` vs `-106.5`)",
      "detail": "Practicing Log-Sum-Exp recovers exact 90.9% vs 9.1% without calculator overflow."
    }
  ],
  "pitfalls": [
    "Reversing negative inequalities (`thinking -18 is larger than -12`).",
    "Forgetting `α·|V|` on BOTH classes—using `N_c + |V|` on Class 1 and unsmoothed `N_c` on Class 0!",
    "Reporting `1/√(2π)` wrong or plugging `σ` instead of `σ²` inside Gaussian formulas.",
    "Omitting normalization and leaving raw `0.0053` vs `0.0206` unnormalized."
  ],
  "bestPractices": [
    "Re-verify every hand calculation using the 5 automated self-checking routines in `numerical_exercises_lab.py`.",
    "Draw neat lined likelihood tables before plugging numbers into products.",
    "Always box final percentage posteriors AND winning class label clearly.",
    "Verify `0 <= P(C_k | X) <= 1` and `Σ P(C_k | X) = 1.000` on every answer."
  ],
  "hintPrompt": "Notice the handy rule of thumb for Log-Sum-Exp: if Winner's log-score beats Runner-Up by `+ln(9) ≈ +2.20`, its posterior share is automatically `9 / 10 = 90.0%`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You computed log-posteriors `L(Yes) = -42.0` and `L(No) = -44.2` (`ΔL = +2.2`). Approximately what is `P(Yes | X)`?",
      "options": [
        {
          "label": "A",
          "text": "1 / (1 + e^-2.2) ≈ 90.0% (Yes wins!)"
        },
        {
          "label": "B",
          "text": "No wins because 44.2 > 42.0"
        },
        {
          "label": "C",
          "text": "50.0% because both logs are negative"
        },
        {
          "label": "D",
          "text": "42 / (42 + 44.2) = 48.7%"
        }
      ],
      "correct": "A",
      "explanation": "-42.0 > -44.2 by +2.2 nats; e^2.2 ≈ 9.025, giving 9.025 / 10.025 ≈ 90.0% for Yes!"
    },
    {
      "id": 2,
      "scenario": "Which denominator pair is correct when applying Laplace smoothing (`α = 1`)?",
      "options": [
        {
          "label": "A",
          "text": "Categorical feature i: `count(C) + K_i`; Multinomial Text word: `total_words(C) + |V|`"
        },
        {
          "label": "B",
          "text": "Both always divide by total dataset rows N"
        },
        {
          "label": "C",
          "text": "Text divides by document count `count(C) + |V|` while Categorical divides by N"
        },
        {
          "label": "D",
          "text": "Neither needs α inside the denominator"
        }
      ],
      "correct": "A",
      "explanation": "Keeping Categorical `count(C)+K_i` vs Text `total_words(C)+|V|` distinct preserves exact distribution sums!"
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Write the Three Denominators (`N_docs` vs `N_c + K_i` vs `N_words_c + |V|`) across the top of your rough sheet before solving any Naive Bayes exam numerical!"
};

export default function Topic12() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
