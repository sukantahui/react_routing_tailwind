import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic14_files/practice_problems_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import { questions } from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Practice Problems",
  "badgeCategory": "Problem Drills • Border Ties, Complexity Math, Haversine Radians, Sil Bug & MinPts Bounds",
  "heroSummary": "Sharpen exam & interview mastery across **5 high-frequency DBSCAN Practice Problems**: verifying **1-Core Compass Star geometry**, **Shared Border Scan-Order Ties**, **Haversine Kilometer-to-Radian math**, **Broken Silhouette-with-`-1` fixes**, and **Cluster-Count Off-by-One traps**!",
  "kpis": [
    {
      "label": "Drill 1",
      "value": "Compass Star",
      "sub": "1 Core + 4 Borders cleanly!"
    },
    {
      "label": "Drill 2",
      "value": "Border Order Flip",
      "sub": "Core fixed, Border flips!"
    },
    {
      "label": "Drill 3",
      "value": "GPS Haversine Rad",
      "sub": "km / 6371.0088 exact!"
    },
    {
      "label": "Drill 4–5",
      "value": "K Count & Sil Fix",
      "sub": "Exclude -1 from K & Sil!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Exact Computational Traps Appear Most in DBSCAN Tests & Interviews?",
      "body": "Five traps dominate university exams and DS interviews: 1) Counting `self` (`MinPts = 5` compass star yields `1 Core + 4 Borders`!); 2) Tracing shared Border points between two close Core clusters (`clusters stay SEPARATE, Border joins first scanner!`); 3) Forgetting **`/ 6371.0`** Haversine radian conversion; 4) Counting `-1` inside `len(set(labels))`; 5) Running `silhouette_score` INCLUDING scattered `-1` outliers!",
      "bulletPoints": [
        "Always square radii (`dx^2 + dy^2 <= eps^2`) cleanly to dodge square-root mistakes",
        "Remember `Core` graph is invariant to row order; ONLY shared `Border` flips!",
        "Always filter `valid = labels >= 0` prior to calculating cluster Silhouette!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Solving Numerical Counterexamples Locks Concepts Permanently",
      "body": "Verifying concretely why a `4-arm Compass Star` creates strictly **1 Core + 4 Borders** (`or why 15 km != eps=15 rad!`) builds rapid geometric intuition that prevents costly mistakes on real code reviews and exams!"
    },
    {
      "tag": "HOW",
      "heading": "How to Approach Any New Unseen DBSCAN Exam / Interview Problem",
      "body": "Step 1: Check units (`scaled Z? radians km/6371?`); Step 2: Compute inclusive neighbor counts (`diag = 1`); Step 3: Mark Cores (`>= MinPts`); Step 4: Connect Cores `<= eps` (`never via Borders!`); Step 5: Assign Borders (`first-come or closest Core`) & leave isolates at `-1`!"
    },
    {
      "tag": "WHEN",
      "heading": "When Standard DBSCAN Rules Explicitly Break (`Triggering HDBSCAN / PCA Pivot`)",
      "body": "Whenever you encounter multi-density spreads (`std=0.1 + std=1.2`) OR >25 unreduced features OR categorical One-Hot matrices—diagnose immediately and recommend `RobustScaler + PCA` or `HDBSCAN`!"
    }
  ],
  "metaphors": [
    {
      "title": "Compass Hub (`1 Core + 4 Arms`) Disproving 'Cores Always Cluster With Other Cores'",
      "text": "Center `(0,0)` touches all 4 compass points `(±1,0), (0,±1)` at `ε=1.05, MinPts=5` (`count=5 -> CORE!`), while diagonal neighbor arms sit `1.414 > 1.05` apart (`count=2 -> ALL 4 BORDERS!`)!"
    },
    {
      "title": "Separating Garbage Bags (`-1`) Before Counting Clean Suites (`K`)",
      "text": "Counting `len(set([-1, 0, 1])) = 3` mistakes the hallway trash bin for an extra luxury apartment!"
    }
  ],
  "comparisonTable": {
    "title": "Five High-Yield Practice Problems Reference Key",
    "headers": [
      "Practice Drill",
      "Naive Wrong Answer",
      "Verified Correct Math / Answer"
    ],
    "rows": [
      [
        "Compass Star `MinPts=5, ε=1.05`",
        "'Impossible to have strictly 1 Core!'",
        "**1 Core `(0,0)` + 4 Borders `(±1,0),(0,±1)`** (`arms sqrt(2)=1.41>1.05`)!"
      ],
      [
        "Shared Border `C1 -- B -- C2`",
        "'Border B fuses C1 & C2 together!'",
        "**C1 & C2 stay SEPARATE**; B joins first visitor only!"
      ],
      [
        "GPS `12 km` Haversine `eps`",
        "`eps = 12` degrees/radians!",
        "**`eps = 12.0 / 6371.0088 ≈ 0.00188` radians** (`w/ np.radians`)!"
      ],
      [
        "Labels `[-1, 0, 1, 2]` Count",
        "`K = 4` (`counted -1`!)",
        "**`K = 3` Clusters** (`len(set(labels) - {-1})`)!"
      ],
      [
        "DBSCAN Silhouette Check",
        "`silhouette_score(X, labels)` blindly",
        "Exclude `-1` (`silhouette_score(X[lbl>=0], lbl[lbl>=0])`) OR use DBCV!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Compass-Star Geometry",
      "definition": "Center point with `MinPts-1` orthogonal spokes at radius `ε` whose pairwise diagonal spacing `sqrt(2)*ε > ε`, yielding `1 Core + 4 Borders`.",
      "relevance": "Proves non-trivial 1-Core cluster existence."
    },
    {
      "term": "Radius Equivalence (`R_earth`)",
      "definition": "Earth mean volumetric radius `6371.0088 km` dividing kilometer thresholds cleanly into Haversine radians.",
      "relevance": "Fixes real GIS clustering errors."
    },
    {
      "term": "Sentinel `-1` Filtering",
      "definition": "Stripping unclustered Noise points prior to reporting `n_clusters` or intra-cluster Silhouette scores.",
      "relevance": "Prevents corrupted unsupervised metrics."
    },
    {
      "term": "Complexity Scaling (`N·log N` vs `N^2`)",
      "definition": "Spatial tree indexing time vs brute matrix time/memory (`O(N^2)` RAM crashes past `N ~ 40k`).",
      "relevance": "Frequent interview system-design check."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Compass Arm Diagonal Gap (`1 Core Theorem`)",
      "equation": "dist((1,0), (0,1)) = sqrt(2) ≈ 1.414   ==>   For eps in [1.0, 1.41):  Center=CORE (5), Arms=BORDER (2 < 5)!",
      "note": "Clean geometric proof disproving `'every Core must touch another Core'`!"
    },
    {
      "name": "Safe Post-Fit Metric & Count Helpers",
      "equation": "K = len(set(lbl) - {-1})   |   Sil_Clean = silhouette(X[lbl >= 0], lbl[lbl >= 0])   |   Cov = mean(lbl >= 0)",
      "note": "Always pair Clean Silhouette with Coverage % so shrinking clusters into `-1` isn't hidden!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Automated Exam Drill Verification",
      "title": "All 5 Classic DBSCAN Misconceptions Verified Numerically in Pure NumPy",
      "detail": "Executed Compass-Star test, Border-Split flip test, Haversine 12km radian calculation, off-by-1 `K`, & Sil`-1` distortion test.",
      "outcome": "100% assertion verified mathematically (`ready for Quiz Master Assessment`)."
    },
    {
      "domain": "Coverage Reporting Discipline",
      "title": "Pairing `Sil_Clean` With `Clustered Coverage %` Stopped `eps` Gaming",
      "detail": "Setting ultra-tiny `eps` produced fake `0.95` Clean Silhouette strictly on 8 remaining points while 90% sat in `-1`.",
      "outcome": "Always print BOTH Clean Silhouette AND `% Coverage` side-by-side."
    }
  ],
  "pitfalls": [
    "Thinking `'every Core must touch at least one OTHER Core'` (`disproved by Compass Star!`).",
    "Optimizing `Silhouette(X[lbl>=0])` blindly without inspecting **`% Coverage` (`lets tiny eps discard 90% of rows into -1!`)**.",
    "Forgetting `np.radians(lat_lon)` alongside `eps = km / 6371.0` on GPS exercises."
  ],
  "bestPractices": [
    "Trace every practice problem cleanly with explicit coordinates & inclusive `<=` boundaries.",
    "Report **Cluster Count (`excl -1`)**, **Coverage % (`1 - Noise%`)**, and **Core Fraction %** together.",
    "Practice reversing input scan order to spot exactly which shared Borders (if any) move!"
  ],
  "hintPrompt": "Toggle all 3 Practice Drills inside Worked Practice Studio below and run `practice_problems_lab.py` executing all 5 quantitative verifications cleanly!",
  "diagnosticQuestions": [
    {
      "id": "db14_d1",
      "scenario": "Five points sit at `(0,0), (1,0), (-1,0), (0,1), (0,-1)` with **`ε = 1.05, MinPts = 5`**. How many **Core** points vs **Border** points exist (`note: sqrt(2) = 1.414 > 1.05`)?",
      "options": [
        {
          "label": "A",
          "text": "**`1 Core` (`(0,0)` has all 5!) + `4 Borders`** (`each arm touches only self + center = 2 < 5!`)"
        },
        {
          "label": "B",
          "text": "`5 Cores + 0 Borders`"
        },
        {
          "label": "C",
          "text": "`0 Cores + 5 Noise (-1)`"
        },
        {
          "label": "D",
          "text": "`1 Core + 4 Noise (-1)`"
        }
      ],
      "correct": "A",
      "explanation": "Origin reaches all 5 (`Core`), whereas any two orthogonal arms sit `1.414 > 1.05` apart (`size 2 < 5`, touching Core Origin -> Border!)."
    },
    {
      "id": "db14_d2",
      "scenario": "An engineer sweeps `ε` and reports `'ε = 0.05 gave highest Clean Silhouette = 0.96 (`filtering out -1 Noise`), while Noise = 88%!'` What evaluation metric pairing exposes this trap?",
      "options": [
        {
          "label": "A",
          "text": "Reporting **Clustered Coverage % (`only 12% clustered!`)** directly alongside Clean Silhouette (`showing 88% of valid points got thrown away!`)"
        },
        {
          "label": "B",
          "text": "Counting `-1` as 100 extra clusters"
        },
        {
          "label": "C",
          "text": "Dropping `MinPts` to 1"
        },
        {
          "label": "D",
          "text": "Re-running without scaling"
        }
      ],
      "correct": "A",
      "explanation": "Never optimize Filtered Silhouette alone—always pair with Coverage % (`1 - Noise%`)!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Once you can trace the Compass Star (`1 Core + 4 Borders`), predict shared Border flips, convert GPS `km / 6371` radians, strip `-1` safely from `K` & Silhouette, and watch Coverage %, you have mastered every practical subtlety of DBSCAN!"
};

export default function Topic14() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
