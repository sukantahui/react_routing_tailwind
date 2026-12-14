import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic17_files/worked_example_5_k_means_with_k_3_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Worked Example 5: K-Means with K=3",
  "badgeCategory": "Worked Case Study 5 • Exact 2D Step-by-Step Hand Trace (K=3)",
  "heroSummary": "Complete 2D coordinate hand trace of K-Means with `K=3` on 6 points `A(1,1), B(2,2), C(4,4), D(5,5), E(8,2), F(9,1)`—computing squared Euclidean tables across both `(x, y)` dimensions down to crisp converged WCSS `3.0`.",
  "kpis": [
    {
      "label": "2D Points (N=6)",
      "value": "A(1,1)..F(9,1)",
      "sub": "Three neat pairs in R^2"
    },
    {
      "label": "Initial Seeds",
      "value": "A(1,1), C(4,4), E(8,2)",
      "sub": "Well-spread across blobs"
    },
    {
      "label": "Convergence Speed",
      "value": "2 Iterations Total",
      "sub": "Updated + Confirmed!"
    },
    {
      "label": "Final 2D WCSS",
      "value": "Exactly 3.0",
      "sub": "1.0 per cluster × 3"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Distinguishes 2D Hand Traces From 1D Number Lines?",
      "body": "You can no longer just check a 1D midpoint `(m1+m2)/2`! Each point requires computing **squared Euclidean distance** `d² = (x − μ_x)² + (y − μ_y)²` to all 3 centroids cleanly."
    },
    {
      "heading": "Why Compute d² Without Taking Square Roots?",
      "body": "Taking square roots (`sqrt(13)`) wastes calculator time on exams while `d² = 13` preserves exact nearest comparisons identically!"
    },
    {
      "heading": "How Do Means Update in 2D Coordinate Space?",
      "body": "Average `x`-coordinates separately from `y`-coordinates inside each cluster: `μ_k = (mean_x, mean_y)`."
    },
    {
      "heading": "When Does This 2D Trace Stop?",
      "body": "Iter 1 pairs `{A,B} -> (1.5, 1.5)`, `{C,D} -> (4.5, 4.5)`, `{E,F} -> (8.5, 1.5)`. Iter 2 checks all 6 distances again -> zero point shifts -> CONVERGED!"
    }
  ],
  "metaphors": [
    {
      "icon": "🗺️",
      "title": "Three Courier Depots on a Kolkata Grid",
      "text": "Depot 1 centers neatly between `A(1,1)` & `B(2,2)` at `(1.5, 1.5)`; Depot 2 centers between `C(4,4)` & `D(5,5)` at `(4.5, 4.5)`; Depot 3 sits between `E(8,2)` & `F(9,1)` at `(8.5, 1.5)`!"
    },
    {
      "icon": "📐",
      "title": "Skipping the √ Root Button",
      "text": "Comparing `2 < 8 < 50` directly is faster and 100% exact without writing decimal roots `1.414` vs `2.828`!"
    },
    {
      "icon": "🕸️",
      "title": "Voronoi Triangles in 2D",
      "text": "Perpendicular bisectors between the 3 centroids carve the plane cleanly into 3 flat convex cells."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Point",
      "d² to μ1(1.5, 1.5)",
      "d² to μ2(4.5, 4.5)",
      "d² to μ3(8.5, 1.5)",
      "Final Cluster (Confirm Pass)"
    ],
    "rows": [
      [
        "A(1, 1)",
        "0.25 + 0.25 = 0.5 ★",
        "12.25 + 12.25 = 24.5",
        "56.25 + 0.25 = 56.5",
        "Cluster 1 (0.5 minimal!)"
      ],
      [
        "B(2, 2)",
        "0.25 + 0.25 = 0.5 ★",
        "6.25 + 6.25 = 12.5",
        "42.25 + 0.25 = 42.5",
        "Cluster 1 (0.5 minimal!)"
      ],
      [
        "C(4, 4)",
        "6.25 + 6.25 = 12.5",
        "0.25 + 0.25 = 0.5 ★",
        "20.25 + 6.25 = 26.5",
        "Cluster 2 (0.5 minimal!)"
      ],
      [
        "D(5, 5)",
        "12.25 + 12.25 = 24.5",
        "0.25 + 0.25 = 0.5 ★",
        "12.25 + 12.25 = 24.5",
        "Cluster 2 (0.5 minimal!)"
      ],
      [
        "E(8, 2)",
        "42.25 + 0.25 = 42.5",
        "12.25 + 6.25 = 18.5",
        "0.25 + 0.25 = 0.5 ★",
        "Cluster 3 (0.5 minimal!)"
      ],
      [
        "F(9, 1)",
        "56.25 + 0.25 = 56.5",
        "20.25 + 12.25 = 32.5",
        "0.25 + 0.25 = 0.5 ★",
        "Cluster 3 (0.5 minimal!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Distance Table Method",
      "definition": "Writing a `N × K` squared-distance matrix per iteration during manual 2D traces.",
      "relevance": "Guarantees clear auditable exam marks."
    },
    {
      "term": "Component-Wise Centroid Update",
      "definition": "`μ_k = (1/|C_k| * Σ x_i, 1/|C_k| * Σ y_i)`.",
      "relevance": "Exact 2D generalization of 1D arithmetic mean."
    },
    {
      "term": "Exact Converged WCSS",
      "definition": "Sum of bold `★` minimal squared distances across all `N=6` points (`6 × 0.5 = 3.0`)!",
      "relevance": "Instant WCSS read straight off the final distance table!"
    },
    {
      "term": "Spread Seed Speedup",
      "definition": "Starting with seeds `A, C, E` inside separate blobs eliminates multi-pass oscillation.",
      "relevance": "Illustrates why `k-means++` converges blazingly fast."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "2D Squared Euclidean Formula",
      "equation": "d²((x, y), (μ_x, μ_y)) = (x − μ_x)² + (y − μ_y)²",
      "notes": "Sum squared coordinate gaps directly."
    },
    {
      "name": "Cluster 1 & 2 Update",
      "equation": "μ_1 = ((1+2)/2, (1+2)/2) = (1.5, 1.5),   μ_2 = ((4+5)/2, (4+5)/2) = (4.5, 4.5)",
      "notes": "Notice centroids sit halfway between pairs!"
    },
    {
      "name": "Cluster 3 Update",
      "equation": "μ_3 = ((8+9)/2, (2+1)/2) = (8.5, 1.5)",
      "notes": "Anti-diagonal `E(8,2), F(9,1)` still yields symmetric `0.5` WCSS!"
    },
    {
      "name": "Total WCSS From Distance Table",
      "equation": "WCSS = Σ_{i=1..6} min_k d²(x_i, μ_k) = 0.5 + 0.5 + 0.5 + 0.5 + 0.5 + 0.5 = 3.0",
      "notes": "Just sum the 6 winning starred numbers!"
    }
  ],
  "caseStudies": [
    {
      "location": "Semester Final Exam Blueprint",
      "title": "Saving 15 Minutes by Skipping `sqrt()`",
      "detail": "Computing integer/quarter squares (`d²`) eliminates rounding errors while giving exact total WCSS straight off the table."
    },
    {
      "location": "Kolkata Swiggy Zone Mock",
      "title": "3 Micro-Hub Depots Serving 6 Locality Pairs",
      "detail": "Cluster centers `(1.5, 1.5), (4.5, 4.5), (8.5, 1.5)` sit right at exact minimum-distance bike hubs."
    },
    {
      "location": "Bad-Seed Trap Comparison",
      "title": "What If We Started `(1,1), (2,2), (4,4)` Instead?",
      "detail": "Cluster 2+3 would spend extra steps merging/splitting across `C,D,E,F` or trap C&D together!"
    },
    {
      "location": "2D Visualization Check",
      "title": "Reading Perpendicular Bisector Boundaries",
      "detail": "Drawing circles of radius `√0.5 = 0.707` around each centroid neatly encloses every pair."
    }
  ],
  "pitfalls": [
    "Summing `(x + y)` instead of averaging `x` and `y` independently (`((1+2)/2, (1+2)/2)`).",
    "Forgetting to compute Iteration 2 distance table—you MUST verify zero points switched before declaring convergence!",
    "Confusing Manhattan `|x-μ_x| + |y-μ_y|` with squared Euclidean when writing WCSS.",
    "Using poor nearby seeds like `A(1,1)` & `B(2,2)` on small K=3 without expecting trapped local minima."
  ],
  "bestPractices": [
    "Build a clean `N × K` distance table with columns `d²(to μ1)`, `d²(to μ2)`, `d²(to μ3)`, and `Assigned Cluster`.",
    "Circle/star the minimum value in each row—summing those circled `d²` values gives WCSS automatically!",
    "Average `x` and `y` separately carefully (`μ_x = Σx/|C|, μ_y = Σy/|C|`).",
    "Always write one confirming assignment pass at the end to prove zero switch!"
  ],
  "hintPrompt": "Why can you read total WCSS (`3.0`) directly off the final Iteration 2 assignment table without doing a brand-new calculation?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Iteration 1 with seeds `A(1,1), C(4,4), E(8,2)`, which cluster claims `B(2,2)`?",
      "options": [
        {
          "label": "A",
          "text": "Cluster 1 (`A(1,1)`): `d² = 1² + 1² = 2` vs `8` to `C(4,4)` and `36` to `E(8,2)`"
        },
        {
          "label": "B",
          "text": "Cluster 2 (`C(4,4)`)"
        },
        {
          "label": "C",
          "text": "Cluster 3 (`E(8,2)`)"
        },
        {
          "label": "D",
          "text": "Tie between Cluster 2 and 3"
        }
      ],
      "correct": "A",
      "explanation": "`2 < 8 < 36` picks `A(1,1)` decisively."
    },
    {
      "id": 2,
      "scenario": "What is total WCSS once clusters stabilize at `{(1.5,1.5), (4.5,4.5), (8.5,1.5)}`?",
      "options": [
        {
          "label": "A",
          "text": "`3.0` (each of the 6 points lies `(±0.5, ±0.5)` away -> `d² = 0.25 + 0.25 = 0.5` each!)"
        },
        {
          "label": "B",
          "text": "`6.0`"
        },
        {
          "label": "C",
          "text": "`1.5`"
        },
        {
          "label": "D",
          "text": "`12.0`"
        }
      ],
      "correct": "A",
      "explanation": "`6 × 0.5 = 3.0` exactly."
    }
  ],
  "labFileName": "worked_example_5_k_means_with_k_3_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Worked Example 5: K-Means with K=3 (Worked Case Study 5 • Exact 2D Step-by-Step Hand Trace (K=3)). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic17 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic17;
