import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic12_files/numerical_exercises_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Numerical Exercises",
  "badgeCategory": "Exam & Coding Drills • Distance, Scaling & Voting",
  "heroSummary": "Master all BCAC701B KNN examination calculations through curated step-by-step numerical drills: 2D/3D Euclidean & Manhattan evaluations, Z-score and Min-Max feature scaling arithmetic, distance-weighted probability fractions, tie-breaking cases, and K-sweep CV accuracy checks.",
  "kpis": [
    {
      "label": "Drill Categories",
      "value": "5 Exam Archetypes",
      "sub": "Distances, Scale, K, 1/d, Big-O"
    },
    {
      "label": "Metric Check",
      "value": "L∞ <= L₂ <= L₁",
      "sub": "Instant self-check invariant"
    },
    {
      "label": "Scale Rule",
      "value": "Scale Before √",
      "sub": "Z-score & Min-Max verified"
    },
    {
      "label": "Python Lab",
      "value": "Full Auto-Verifier",
      "sub": "Run script to check hand math"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Numerical Skills Does Every KNN Exam Test?",
      "body": "Standard papers require smooth hand computation of (1) Euclidean, Manhattan, and Chebyshev distances, (2) Min-Max / Z-Score normalization before distance ranking, (3) Top-K sorting & Uniform vs `1/d` voting, (4) Identifying `K=1 -> K=3 -> K=5` flips, and (5) Estimating query time/memory operations `O(N·d)`."
    },
    {
      "heading": "Why Verify Arithmetic With Quick Sanity Invariants?",
      "body": "Checking `L∞ <= L₂ <= L₁`, verifying `P(classes)` sum strictly to `1.000`, and recognizing Pythagorean triples (`3-4-5`, `5-12-13`, `2-3-6-7`) eliminates 90% of careless arithmetic slips!"
    },
    {
      "heading": "How to Structure Written Exam Answers Cleanly",
      "body": "Step 1: Write formula explicitly. Step 2: Show scaled coordinates in a neat table if ranges differ. Step 3: Compute `d²` then `√d²`. Step 4: Rank `1..K` explicitly, tally votes/weights, and state predicted label + probability!"
    },
    {
      "heading": "When Are You Ready for Topic 13 Master Quiz?",
      "body": "When all 5 drill archetypes run smoothly without formula peeking and your score on the Diagnostic Check hits 2/2!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧮",
      "title": "Clean Tabular Paper Layout",
      "text": "Writing columns `[ID | Scaled X | Δ² | d=√Δ² | Rank]` prevents skipped rows and arithmetic mix-ups under exam time pressure."
    },
    {
      "icon": "🧭",
      "title": "Sandwich Inequality Check (L∞ ≤ L₂ ≤ L₁)",
      "text": "If your calculated Euclidean L₂ ever prints LARGER than Manhattan L₁ or SMALLER than Chebyshev L∞, catch the typo instantly!"
    },
    {
      "icon": "🔍",
      "title": "Triple Sanity Anchors",
      "text": "3-4-5, 6-8-10, 5-12-13, and 2-3-6-7 let you evaluate clean roots accurately even without a scientific calculator."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Drill Type",
      "Core Equation",
      "Common Exam Slip",
      "Quick Verification Check"
    ],
    "rows": [
      [
        "1. Euclidean / Manhattan",
        "d₂=√ΣΔ², d₁=Σ|Δ|, d∞=max|Δ|",
        "Squaring AFTER summing `(ΣΔ)²`",
        "Ensure `d∞ <= d₂ <= d₁` holds!"
      ],
      [
        "2. Min-Max Scaling",
        "(x - min) / (max - min)",
        "Scaling query using NEW max/min",
        "Train features sit strictly in [0, 1]"
      ],
      [
        "3. Z-Score Scaling",
        "(x - μ_train) / σ_train",
        "Forgetting to scale query `q` too!",
        "Subtract same mean μ_train as train rows"
      ],
      [
        "4. 1/d Weighted Prob",
        "w_i = 1/d_i; P(c) = Σw_c / Σw_all",
        "Using `1/d` without checking `d=0`",
        "Probabilities across all classes sum to 1.00"
      ],
      [
        "5. Complexity / Edge",
        "Edge l = f^(1/d); Ops = M·N·d",
        "Confusing `fit O(1)` with `predict O(N·d)`",
        "Verify `K <= N` and units match"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Distance Rank Table",
      "definition": "Ordered table pairing each candidate training ID with computed distance, rank 1..N, and class label.",
      "relevance": "Standard exam presentation format maximizing clarity."
    },
    {
      "term": "Invariant Sanity Bound",
      "definition": "Exact mathematical inequality `L∞ <= L₂ <= L₁` and `0 <= P(c) <= 1` catching calculation bugs early.",
      "relevance": "Self-checking exam safety net."
    },
    {
      "term": "Pythagorean Quadruple (2,3,6,7)",
      "definition": "3D integer distance identity √(2² + 3² + 6²) = √49 = 7.0 appearing cleanly in multi-feature exercises.",
      "relevance": "Clean mental square-root check."
    },
    {
      "term": "Leave-One-Out Error Check",
      "definition": "Testing each training point against the remaining `N-1` points (excluding itself at `d=0`).",
      "relevance": "Produces honest training error for `K=1` instead of fake `0%`!"
    }
  ],
  "studioMode": "knn_worked_numericals",
  "formulas": [
    {
      "name": "All-in-One Metric Comparison Check",
      "equation": "d∞ = max|Δ|  ≤  d₂ = √ΣΔ²  ≤  d₁ = Σ|Δ|",
      "notes": "Always verify all three values obey this exact ordering."
    },
    {
      "name": "Weighted Class Probability Normalization",
      "equation": "P(Y = c | q) = [ Σ_{i∈N_K, y_i=c} (1/d_i) ]  /  [ Σ_{i∈N_K} (1/d_i) ]",
      "notes": "Verify sum across all unique classes equals exact 1.000."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Pre-Board Practice",
      "title": "Zero-Calculator Drill Accuracy Boost",
      "detail": "Practicing `L∞ <= L₂ <= L₁` checks plus ranked distance tables helped Tuhina and Swadeep solve complete 10-mark BCAC701B KNN numericals accurately in 6 minutes cleanly."
    },
    {
      "location": "Jadavpur Lab Verification Audit",
      "title": "Checking `ddof=0` StandardScaler Alignment",
      "detail": "Verified hand-computed `σ = √(Σ(x-μ)² / N)` matched scikit-learn's `StandardScaler().transform()` to 12 decimal places cleanly."
    }
  ],
  "pitfalls": [
    "Forgetting to subtract negative coordinates cleanly: `(-2) - (-5) = +3`, NOT `-7`!",
    "Sorting candidate distances DESCENDING by mistake — picking the 3 FARTHEST strangers instead of 3 NEAREST peers!",
    "Including the unseen query point when computing training `min`, `max`, `mean`, and `std`!"
  ],
  "bestPractices": [
    "Use `(a - b) ** 2` carefully on paper; double-check negative signs become positive squares.",
    "Double-check ascending sort order (`smallest d = rank #1`).",
    "Run `numerical_exercises_lab.py` to audit your solutions across all 5 drills!"
  ],
  "hintPrompt": "Quick self-check without calculator: Point Q=(3, 4) vs A=(0, 0) and B=(3, 8). Compute L₁ and L₂ to both A and B, and verify which is closer under BOTH metrics!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Drill 1: For A=(2, -1, 5) and B=(-2, 2, 5), compute Manhattan (L₁), Euclidean (L₂), and Chebyshev (L∞).",
      "options": [
        {
          "label": "A",
          "text": "L∞ = 4, L₂ = 5, L₁ = 7"
        },
        {
          "label": "B",
          "text": "L∞ = 7, L₂ = 5, L₁ = 4"
        },
        {
          "label": "C",
          "text": "L∞ = 3, L₂ = 4, L₁ = 5"
        },
        {
          "label": "D",
          "text": "L∞ = 4, L₂ = 7, L₁ = 7"
        }
      ],
      "correct": "A",
      "explanation": "|Δ| = (|4|, |-3|, |0|) -> L∞ = 4, L₂ = √(16+9+0) = 5, L₁ = 4+3+0 = 7."
    },
    {
      "id": 2,
      "scenario": "Drill 2: Using Min-Max train bounds [10, 50] -> [0, 1], what is scaled value for x = 34, and what if an unseen test x = 58 arrives?",
      "options": [
        {
          "label": "A",
          "text": "x=34 -> 0.60; x=58 -> 1.20 cleanly using frozen train bounds"
        },
        {
          "label": "B",
          "text": "x=34 -> 0.60; x=58 -> refit max to 58 forcing 1.00"
        },
        {
          "label": "C",
          "text": "x=34 -> 0.85; x=58 -> 1.20"
        },
        {
          "label": "D",
          "text": "x=58 raises ZeroDivisionError"
        }
      ],
      "correct": "A",
      "explanation": "(34-10)/40 = 24/40 = 0.60; (58-10)/40 = 48/40 = 1.20 (never refit train scaler!)."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Run `numerical_exercises_lab.py` while practicing on paper! If your handwritten answer matches the invariants (`L∞ <= L₂ <= L₁`, probabilities sum to 1.0, and positive squares), you are ready for Topic 13's Master Quiz!"
};

export default function Topic12() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
