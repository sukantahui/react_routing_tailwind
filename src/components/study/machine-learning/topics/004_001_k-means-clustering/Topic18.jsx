import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic18_files/numerical_exercises_lab.py?raw";
import noteText from "./topic18_files/topic18_note.txt?raw";
import questions from "./topic18_files/topic18_questions.js";

const TOPIC_DATA = {
  "topicIndex": 18,
  "title": "Numerical Exercises",
  "badgeCategory": "Assessment Prep • 4 Complete Solved Numerical Drills",
  "heroSummary": "Master every numeric formula tested in GATE, university exams, and data-science interviews: Euclidean vs Manhattan assignment, multi-point centroid update, exact ANOVA WCSS/BCSS decomposition, and exact Silhouette `s(i)` computation.",
  "kpis": [
    {
      "label": "Drill 1: Assignment",
      "value": "d² Euclidean vs L1",
      "sub": "Tie & winner math"
    },
    {
      "label": "Drill 2: Centroid",
      "value": "(4.0, 4.0) Balance",
      "sub": "2D coordinate mean"
    },
    {
      "label": "Drill 3: Variance Split",
      "value": "TSS = WCSS + BCSS",
      "sub": "Exact inertia audit"
    },
    {
      "label": "Drill 4: Silhouette",
      "value": "s(i) = +0.750",
      "sub": "Exact (b - a) / max(a,b)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Numerical Calculations Appear Most Often in K-Means Exams?",
      "body": "Four core calculations recur across university and GATE papers: (1) Assigning point `P` to candidate centroids, (2) Computing updated cluster mean, (3) Auditing WCSS & ANOVA `TSS = WCSS + BCSS`, and (4) Evaluating `s(i)` from intra `a(i)` vs neighbor `b(i)`."
    },
    {
      "heading": "Why Verify By Hand Alongside Scikit-Learn?",
      "body": "Hand mastery catches subtle bugs—such as accidentally taking square roots inside WCSS or forgetting `K`-squared vs sample count denominators!"
    },
    {
      "heading": "How Do We Verify Every Number Cleanly?",
      "body": "Use exact arithmetic identities: `Σ(x - μ) = 0` checks centroids, `TSS = WCSS + BCSS` checks variance partitioning, and `s(i) ∈ [-1, +1]` sanity-checks Silhouette bounds."
    },
    {
      "heading": "When Should You Run `numerical_exercises_lab.py`?",
      "body": "Work the 4 drills on paper first, then run the Python lab to check every decimal step-by-step!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧮",
      "title": "Four Accounting Ledgers That Always Balance",
      "text": "Just like Tally GST debits must equal credits, `WCSS + BCSS` MUST equal `TSS` to the last decimal digit!"
    },
    {
      "icon": "🎯",
      "title": "The Silhouette Tug-of-War Meter",
      "text": "`a(i) = 1.5` (close home) vs `b(i) = 6.0` (distant rival) pulls `s(i) = (6 - 1.5) / 6 = +0.75` strongly positive."
    },
    {
      "icon": "🧭",
      "title": "Zero-Error Centroid Proof",
      "text": "Deviations around `(4, 4)` sum cleanly to `(0, 0)`—proving no arithmetic slip crept in."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exercise Drill",
      "Inputs Given",
      "Formula Applied",
      "Verified Exact Result"
    ],
    "rows": [
      [
        "Drill 1: Assign P(2,3)",
        "μ1(1,1), μ2(5,4)",
        "Euclidean d² vs Manhattan L1",
        "μ1 wins Eucl (5 < 10) AND L1 (3 <= 4)"
      ],
      [
        "Drill 2: Centroid Update",
        "(2,4), (4,2), (6,4), (4,6)",
        "μ = (mean x, mean y)",
        "Exactly (4.0, 4.0) — diamond center!"
      ],
      [
        "Drill 3: TSS = WCSS + BCSS",
        "C1={(1,1),(1,3)}, C2={(5,1),(5,3)}",
        "Within + n_k ||μ_k − μ_all||²",
        "WCSS=4, BCSS=16 -> TSS=20 exactly!"
      ],
      [
        "Drill 4: Silhouette s(i)",
        "Intra a(i)=1.5, Nearest b(i)=6.0",
        "(b(i) − a(i)) / max(a(i), b(i))",
        "Exactly +0.750 (strong cluster fit!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Euclidean vs L1 Decision Flip",
      "definition": "Some points near corners win under squared Euclidean (`L2`) while tying or flipping under Manhattan (`L1`).",
      "relevance": "Watch out on diagonal diamond points!"
    },
    {
      "term": "TSS (Total Sum of Squares)",
      "definition": "Total `Σ ||x_i − μ_global||²` before ANY clustering.",
      "relevance": "Equals `K=1` inertia directly!"
    },
    {
      "term": "BCSS (Between-Cluster Sum of Squares)",
      "definition": "`Σ_k |C_k| ||μ_k − μ_global||²` weighted by cluster cardinality.",
      "relevance": "Don't forget multiplying by cluster size `|C_k|`!"
    },
    {
      "term": "Symmetric Pair Quick Inertia",
      "definition": "Two points spaced `d` apart around midpoint `μ` contribute `2 × (d/2)² = d²/2` to WCSS.",
      "relevance": "Instant shortcut on clean integer grids!"
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Drill 1: Assignment Comparison",
      "equation": "d²(P, μ_1) = (2−1)² + (3−1)² = 5   vs   d²(P, μ_2) = (2−5)² + (3−4)² = 10",
      "notes": "5 < 10 -> μ_1 wins cleanly!"
    },
    {
      "name": "Drill 2: 4-Point Mean",
      "equation": "μ = ((2+4+6+4)/4, (4+2+4+6)/4) = (16/4, 16/4) = (4.0, 4.0)",
      "notes": "Symmetric diamond centered at (4,4)."
    },
    {
      "name": "Drill 3: Variance Partition Identity",
      "equation": "WCSS (2+2=4) + BCSS (2·2² + 2·2² = 16) = TSS (20.0)",
      "notes": "K=2 drops variance by 80% (`16 / 20`)!"
    },
    {
      "name": "Drill 4: Exact Silhouette Formula",
      "equation": "s(i) = (6.0 − 1.5) / max(1.5, 6.0) = 4.5 / 6.0 = +0.75",
      "notes": "Clean rational fraction `3/4 = 0.75`."
    }
  ],
  "caseStudies": [
    {
      "location": "GATE CS/DA Mock Drill",
      "title": "Why BCSS Multiplies By `|C_k|` Cluster Size",
      "detail": "Skipping cluster count `|C_k|` breaks `WCSS + BCSS = TSS`—weighting by cluster population ensures exact accounting conservation!"
    },
    {
      "location": "Barrackpore Board Prep",
      "title": "Recognizing `TSS = WCSS(K=1)` Instantly",
      "detail": "Computing `inertia_` at `K=1` gives Total Sum of Squares directly in scikit-learn without manual loops."
    },
    {
      "location": "Interview Whiteboard Test",
      "title": "Explaining Negative Silhouette `-0.25` Numerically",
      "detail": "Happens right when `a(i) = 4.0 > b(i) = 3.0 -> (3-4)/4 = -0.25` (member sits closer to rival center!)."
    },
    {
      "location": "Sanity Check With Variance Explained",
      "title": "`R²_cluster = BCSS / TSS = 16 / 20 = 80%`",
      "detail": "Expresses cluster separation intuition just like regression `R²`!"
    }
  ],
  "pitfalls": [
    "Taking square roots when summing WCSS (`inertia_`)—WCSS sums **squared** distances, NEVER unsquared `d`!",
    "Forgetting `|C_k|` size weighting inside BCSS (`Σ |C_k| ||μ_k − μ_all||²`).",
    "Dividing Silhouette `(b - a)` by `a + b` instead of `max(a, b)`!",
    "Computing `a(i)` by dividing sum of intra distances by `|C|` instead of `|C| - 1` (excluding distance from point `i` to itself = 0!)."
  ],
  "bestPractices": [
    "Always verify `WCSS + BCSS == TSS` whenever solving variance exercises.",
    "Double-check `d²` terms before summing (remember `(x - μ)` can be negative -> square makes positive!).",
    "Keep denominators crystal clear: `|C| - 1` in `a(i)`, `|C_other|` in `b(i)`, `max(a, b)` in `s(i)`.",
    "Run `numerical_exercises_lab.py` right alongside manual scratch calculations."
  ],
  "hintPrompt": "Wait—in `a(i)` mean intra-cluster distance, if Cluster 1 has 3 points `{P1, P2, P3}`, why divide `d(P1,P2) + d(P1,P3)` by `2` (`|C|-1`) rather than `3`?!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If `WCSS = 35` after K=3 clustering on a dataset whose `K=1` inertia (`TSS`) is `140`, what does BCSS equal automatically?",
      "options": [
        {
          "label": "A",
          "text": "`140 - 35 = 105` (exact `75%` variance explained by clustering!)"
        },
        {
          "label": "B",
          "text": "`175`"
        },
        {
          "label": "C",
          "text": "`4.0`"
        },
        {
          "label": "D",
          "text": "Cannot know without coordinates"
        }
      ],
      "correct": "A",
      "explanation": "`TSS = WCSS + BCSS` ALWAYS holds identically for Euclidean K-Means!"
    },
    {
      "id": 2,
      "scenario": "Compute Silhouette `s(i)` when a point has intra-cluster average distance `a(i) = 4.0` and nearest neighboring cluster average `b(i) = 3.0`:",
      "options": [
        {
          "label": "A",
          "text": "`-0.25` (`(3.0 - 4.0) / max(4.0, 3.0) = -1 / 4 = -0.25` -> misclassified!)"
        },
        {
          "label": "B",
          "text": "`+0.25`"
        },
        {
          "label": "C",
          "text": "`-0.33`"
        },
        {
          "label": "D",
          "text": "`0.0`"
        }
      ],
      "correct": "A",
      "explanation": "Divide by `max(a, b) = 4.0`, yielding `-0.25`."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Numerical Exercises (Assessment Prep • 4 Complete Solved Numerical Drills). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic18 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic18;
