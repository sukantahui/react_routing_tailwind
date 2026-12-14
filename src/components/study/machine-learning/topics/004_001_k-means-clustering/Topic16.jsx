import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic16_files/worked_example_4_k_means_with_k_2_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Worked Example 4: K-Means with K=2",
  "badgeCategory": "Worked Case Study 4 • Exact Step-by-Step 1D Hand Trace (K=2)",
  "heroSummary": "Classic exam & interview 1D trace of K=2 K-Means on `{2, 4, 10, 12, 3, 20, 30, 11, 25}` starting from `m1=2, m2=4`—following every distance, tie-break, cluster shift, and mean update down to exact convergence at `m1=7.0, m2=25.0`.",
  "kpis": [
    {
      "label": "Dataset (N=9)",
      "value": "{2,3,4,10,11,12,20,25,30}",
      "sub": "Unsorted raw 1D list"
    },
    {
      "label": "Initial Seeds",
      "value": "m1 = 2.0,  m2 = 4.0",
      "sub": "Deliberately close seeds!"
    },
    {
      "label": "Iterations",
      "value": "4 Updates (Zero at #5)",
      "sub": "Watch midpoint march right"
    },
    {
      "label": "Final Solution",
      "value": "m1 = 7.0,  m2 = 25.0",
      "sub": "Exact WCSS = 150.0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes `{2,4,10,12,3,20,30,11,25}` a Famous K=2 Hand Trace?",
      "body": "Because initial seeds `2` and `4` sit very close together! Beginners watch in amazement as `m2` marches rightward across iterations (`4 -> 16 -> 18 -> 19.6 -> 25.0`) until it naturally splits `{2..12}` from `{20,25,30}`."
    },
    {
      "heading": "Why Is Every Step Deterministic Here?",
      "body": "Given initial centroids `m1=2, m2=4` and clear tie-breaking (`C1` on equal distance), every student tracing by hand gets the exact same 4-iteration trajectory and WCSS `150.0`."
    },
    {
      "heading": "How Do We Compute Assignment Fast in 1D?",
      "body": "In 1D, comparing `|x − m1| <= |x − m2|` equals checking `x <= (m1 + m2) / 2`! Simply compute the midpoint and split sorted numbers left/right!"
    },
    {
      "heading": "When Have We Officially Converged?",
      "body": "At Iteration 5, midpoint `16.0` puts `{2,3,4,10,11,12}` in `C1` and `{20,25,30}` in `C2`—identical to Iteration 4—so means freeze at `7.0` and `25.0`."
    }
  ],
  "metaphors": [
    {
      "icon": "🚪",
      "title": "The Sliding Midpoint Door",
      "text": "In 1D K=2, the boundary separating Cluster 1 and Cluster 2 is literally one moving door at `(m1 + m2) / 2`!"
    },
    {
      "icon": "🧲",
      "title": "Rightward Pull on m2",
      "text": "Giant points `{20, 25, 30}` yank `m2` up from `4` -> `16` -> `18` -> `19.6` -> `25.0` like gravity!"
    },
    {
      "icon": "⚖️",
      "title": "Tie Goes Consistently Left",
      "text": "At Iter 1, point `3` sits distance `1` from both `m1=2` and `m2=4`; standard index order assigns ties to `C1`."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Iteration",
      "Current (m1, m2)",
      "Midpoint Boundary",
      "Cluster C1 vs Cluster C2",
      "Updated (m1, m2)"
    ],
    "rows": [
      [
        "Iter 1",
        "(2.0, 4.0)",
        "3.0",
        "C1={2,3} | C2={4,10,11,12,20,25,30}",
        "(2.5, 16.0)"
      ],
      [
        "Iter 2",
        "(2.5, 16.0)",
        "9.25",
        "C1={2,3,4} | C2={10,11,12,20,25,30}",
        "(3.0, 18.0)"
      ],
      [
        "Iter 3",
        "(3.0, 18.0)",
        "10.5",
        "C1={2,3,4,10} | C2={11,12,20,25,30}",
        "(4.75, 19.6)"
      ],
      [
        "Iter 4",
        "(4.75, 19.6)",
        "12.175",
        "C1={2,3,4,10,11,12} | C2={20,25,30}",
        "(7.0, 25.0)"
      ],
      [
        "Iter 5 (Stop)",
        "(7.0, 25.0)",
        "16.0",
        "Identical! Zero changes -> CONVERGED",
        "Final (7.0, 25.0)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "1D Voronoi Midpoint",
      "definition": "Exact threshold `T = (m1 + m2) / 2` partitioning the number line cleanly.",
      "relevance": "Fastest exam shortcut for 1D K=2 problems."
    },
    {
      "term": "Sum of Cluster Deviations = 0",
      "definition": "At convergence `m1=7.0`, `(2-7)+(3-7)+(4-7)+(10-7)+(11-7)+(12-7) = -5-4-3+3+4+5 = 0`!",
      "relevance": "Instant mental check for arithmetic errors on exams."
    },
    {
      "term": "Tie-Breaking Rule",
      "definition": "When `|x − m1| == |x − m2|`, assign `x` to lowest cluster index (`C1`).",
      "relevance": "Point `3` in Iter 1 sits midway between `2` and `4`."
    },
    {
      "term": "Final Exact WCSS",
      "definition": "Sum of `(x − μ)^2` within `C1` (`100`) + within `C2` (`50`) = `150.0`.",
      "relevance": "Benchmark scalar verifying exact match."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "1D Squared Distance",
      "equation": "d(x, m_k)² = (x − m_k)²",
      "notes": "Closest |x - m_k| equals smallest (x - m_k)²."
    },
    {
      "name": "Midpoint Shortcut",
      "equation": "Assign to C_1  iff  x ≤ (m_1 + m_2) / 2",
      "notes": "Saves computing 18 individual distances by hand!"
    },
    {
      "name": "Converged WCSS (C1 + C2)",
      "equation": "WCSS_1 = 25+16+9+9+16+25 = 100;   WCSS_2 = 25+0+25 = 50   ⇒   Total = 150",
      "notes": "Clean exact integers!"
    },
    {
      "name": "Centroid Zero-Moment Verification",
      "equation": "Σ_{x ∈ C_2} (x − 25) = (20−25) + (25−25) + (30−25) = −5 + 0 + 5 = 0",
      "notes": "Confirms `25.0` is the exact arithmetic mean."
    }
  ],
  "caseStudies": [
    {
      "location": "University ML Exam Room",
      "title": "Avoiding Arithmetic Drift in Iter 3 -> Iter 4",
      "detail": "Using `(4.75 + 19.6)/2 = 12.175` immediately proves `11` and `12` jump from `C2` into `C1` cleanly!"
    },
    {
      "location": "Barrackpore Tuition Demo",
      "title": "Comparing Starting Seeds `(2, 4)` vs `(2, 30)`",
      "detail": "Starting with `(2, 30)` converges in just 2 steps to identical `(7.0, 25.0)`—proving spread seeds cut work in half!"
    },
    {
      "location": "Salary Band Slicing",
      "title": "Separating Entry vs Senior Packages",
      "detail": "Quick 1D K=2 split checks natural gap in candidate offers."
    },
    {
      "location": "Histogram Thresholding",
      "title": "1D Image Binarization (Foreground vs Background)",
      "detail": "1D K=2 K-Means on grayscale pixel intensities approximates Otsu thresholding!"
    }
  ],
  "pitfalls": [
    "Re-assigning point `3` cleanly to `C1` in Iter 1 (`|3-2|=1 == |3-4|=1`)—if someone sends `3` to `C2`, Iteration 1 averages change slightly!",
    "Forgetting `11` and `12` are BOTH below `12.175` in Iteration 4!",
    "Stopping after Iteration 2 because `m1=3` didn't jump dramatically yet.",
    "Dropping a point while recomputing sums (`N` must remain `9`: `|C1| + |C2| = 9` every iteration!)."
  ],
  "bestPractices": [
    "Always write `|C1| + |C2|` beside every row to guarantee zero dropped numbers.",
    "Compute exact midpoint `(m1 + m2) / 2` each iteration—10x faster and less error-prone.",
    "Verify `Σ(x - m_k) = 0` inside each cluster right after computing averages.",
    "Double-check stopping rule by executing one confirmation pass with identical memberships."
  ],
  "hintPrompt": "Check Iter 4: `m1 = 4.75`, `m2 = 19.6`, midpoint = `12.175`. Why do BOTH `11` AND `12` switch from C2 to C1 in that single step?!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Iteration 1 (`m1 = 2, m2 = 4`) on `{2, 4, 10, 12, 3, 20, 30, 11, 25}`, why does `3` affect Iteration 2 depending on tie-breaking?",
      "options": [
        {
          "label": "A",
          "text": "`|3 - 2| = 1` equals `|3 - 4| = 1`, so tie-breaking sends `3` to `C1` (`m1 = 2.5`) vs `C2`!"
        },
        {
          "label": "B",
          "text": "`3` gets dropped completely"
        },
        {
          "label": "C",
          "text": "`3` creates cluster `C3`"
        },
        {
          "label": "D",
          "text": "`3` stops the loop immediately"
        }
      ],
      "correct": "A",
      "explanation": "Standard smallest-index tie breaking gives `C1 = {2, 3}` -> mean `2.5`."
    },
    {
      "id": 2,
      "scenario": "What is the exact total WCSS upon convergence (`C1={2,3,4,10,11,12}` mean `7`, `C2={20,25,30}` mean `25`)?",
      "options": [
        {
          "label": "A",
          "text": "`150.0` (`100` from `C1` + `50` from `C2`)"
        },
        {
          "label": "B",
          "text": "`32.0`"
        },
        {
          "label": "C",
          "text": "`75.0`"
        },
        {
          "label": "D",
          "text": "`0.0`"
        }
      ],
      "correct": "A",
      "explanation": "`25+16+9+9+16+25 = 100` and `25+0+25 = 50`, sum = `150`."
    }
  ],
  "labFileName": "worked_example_4_k_means_with_k_2_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Worked Example 4: K-Means with K=2 (Worked Case Study 4 • Exact Step-by-Step 1D Hand Trace (K=2)). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic16 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic16;
