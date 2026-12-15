import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic2_files/epsilon_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Epsilon (ε)",
  "badgeCategory": "Hyperparameter 1 • Neighborhood Radius, Sensitivity Collapse & k-Distance Knee Plot",
  "heroSummary": "**Epsilon (`ε`)** sets the physical radius defining who qualifies as a local neighbor (`dist(p, q) <= ε`). Picking `ε` blindly causes catastrophic cliff failures (`too tiny -> 100% Noise; too huge -> 1 giant blob`), cured systematically via **Feature Scaling + Sorted `k`-Distance Knee Plotting**!",
  "kpis": [
    {
      "label": "Geometric Role",
      "value": "Neighborhood Radius",
      "sub": "Inclusive boundary d <= eps"
    },
    {
      "label": "Too Small ε",
      "value": "All Noise (-1)",
      "sub": "Shreds real clusters apart"
    },
    {
      "label": "Too Large ε",
      "value": "Single Giant Blob",
      "sub": "Merges clusters & outliers"
    },
    {
      "label": "Selection Tool",
      "value": "k-Distance Knee",
      "sub": "Sorted (MinPts-1)-NN curve"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does Parameter Epsilon (`ε`) Control Mathematically?",
      "body": "Epsilon defines the closed hyperball `N_ε(p) = { q in D | dist(p, q) <= ε }` around every observation. Increasing `ε` grows search volume exponentially (`∝ ε^d` in `d` dimensions!), rapidly boosting neighbor counts across clusters.",
      "bulletPoints": [
        "Inclusive threshold (`dist <= ε`), never strict `<` inequality",
        "Must align directly to feature units (`never guess ε=0.5 without StandardScaler!`)",
        "Controls balance between fragmentation (`tiny ε`) and over-merging (`large ε`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Epsilon Is Vastly More Sensitive Than `MinPts` in Practice",
      "body": "Even doubling `MinPts` from `4 -> 8` tweaks edges gently, whereas nudging `ε` past an inter-cluster gap suddenly collapses two cleanly distinct islands into one mega-cluster, or halving `ε` freezes dense interiors into `90% Noise (-1)`!",
      "bulletPoints": [
        "Volume of a `d`-ball scales with **`ε^d`**: tiny radius shifts multiply volume steeply in 10D!",
        "Unscaled axes (`Salary` vs `Age`) make spherical `ε` stretch wildly asymmetrically unless Z-scaled",
        "Different dataset densities make a single global `ε` impossible to optimize smoothly"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Sorted `k`-Distance Knee (`Elbow`) Plot Discovers Optimal `ε`",
      "body": "Step 1: Scale `X` cleanly (`StandardScaler`); Step 2: Pick `k = MinPts - 1` (or `MinPts`); Step 3: For every point, record distance `d_k(p)` to its `k`-th nearest neighbor; Step 4: Sort `d_k` values ascending -> locate sharp upward bend (**Knee**) separating crowded cluster interiors from sparse outliers!"
    },
    {
      "tag": "WHEN",
      "heading": "When Even Clean `k`-Distance Plots Exhibit Multiple Knees or No Clear Knee",
      "body": "Two stepped knees reveal **nested multi-density structures** (`tight core + looser outer cloud`). When smooth exponential ramps replace sharp knees entirely, data likely follows a single unimodal cloud or steep varying densities better suited to `OPTICS / HDBSCAN`!"
    }
  ],
  "metaphors": [
    {
      "title": "Social-Distancing Arm-Length vs Loud Stadium Shouting Radius",
      "text": "At arm's reach (`tiny ε`), nobody counts enough friends -> 95% marked solitary Noise; at stadium shouting radius (`huge ε`), every bystander joins one giant noisy crowd (`Cluster 0`)!"
    },
    {
      "title": "Finding the Cliff Edge Between City Apartments and Desert Houses",
      "text": "Sort everyone's distance to their 4th-nearest neighbor: apartment dwellers sit `<= 1.2` (`flat valley`), then sparse desert cabins jump vertically at the **Knee (`ε* ≈ 1.4`)**!"
    }
  ],
  "comparisonTable": {
    "title": "Sensitivity Diagnostics for Epsilon (`ε`) Tuning",
    "headers": [
      "Chosen `ε` Regime",
      "Typical Core / Noise Profile",
      "Visual Symptom & Action"
    ],
    "rows": [
      [
        "Way Too Small (`< flat floor`)",
        "`0–5%` Core, `80–100%` Noise `-1`",
        "Clusters shatter into fragments -> raise `ε` toward k-dist knee"
      ],
      [
        "Optimal Knee Zone (`ε*`)",
        "Clean `K >= 2` islands, `1–15%` Noise",
        "Stably maintains cluster counts across slight `±10% ε` perturbation!"
      ],
      [
        "Way Too Large (`past bridge`)",
        "`~98%` Cluster `0`, `0%` Noise",
        "Separately dense groups swallow each other & absorb anomalies -> lower `ε`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Closed `ε`-Neighborhood",
      "definition": "All points `q` whose metric distance to `p` satisfies `dist(p, q) <= ε` (`inclusive of p itself`).",
      "relevance": "Core building block of DBSCAN density checks."
    },
    {
      "term": "k-Distance Plot",
      "definition": "Sorted curve of every point's distance to its `k`-th (`MinPts - 1`) nearest neighbor used to eyeball optimal `ε`.",
      "relevance": "Canonical non-arbitrary ε heuristic."
    },
    {
      "term": "Plateau-to-Cliff Knee",
      "definition": "Sharp inflection upward along sorted k-distances marking transition from dense interiors into sparse outlier spacing.",
      "relevance": "Pinpoints natural `ε*` threshold."
    },
    {
      "term": "Hypervolume Scaling (`ε^d`)",
      "definition": "Spherical volume inside `d` dimensions explodes exponentially with radius (`ε^10`), making high-D `ε` hyper-sensitive!",
      "relevance": "Requires scaling & dimensionality discipline."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "k-Distance Sorting Estimator (`Ester 1996`)",
      "equation": "k = MinPts - 1  ->  Plot sorted_asc( dist_k(p_i) )  ->  Pick eps* at sharp upward Knee!",
      "note": "Points left of knee (`dist_k <= eps*`) instantly carry >= k others inside ε (+ self = MinPts Cores!)."
    },
    {
      "name": "d-Dimensional Ball Volume Amplification",
      "equation": "V_d(2 * eps) = (2^d) * V_d(eps)   (e.g. doubling eps in 10D grows volume 1,024x!)",
      "note": "Explains mathematically why small ε sweeps jump drastically in medium/high dimensions."
    }
  ],
  "caseStudies": [
    {
      "domain": "GPS Taxi Hotspot Tuning",
      "title": "k-Distance Knee Pinpointed `ε = 0.45 km` Automatically",
      "detail": "Manually guessing `ε = 5.0` lumped an entire metro city into 1 blob; plotting 4th-nearest neighbor distances revealed crystal-clear cliff jump right at `0.45 km`.",
      "outcome": "Extracted 9 realistic station/airport demand clusters immediately."
    },
    {
      "domain": "Unscaled Credit Bug Fix",
      "title": "Adding `StandardScaler` Unified `ε` Grids From `[0.01..50,000]` to `[0.3..1.8]`",
      "detail": "Without scaling, arbitrary `ε = 1.0` acted as infinity along Credit Utilization (`0..1`) yet acted like `0.0001` along Annual Income (`10^6`).",
      "outcome": "Z-scoring standardized Euclidean neighborhoods evenly across both features."
    }
  ],
  "pitfalls": [
    "Copying `eps = 0.5` (`sklearn's arbitrary default`) blindly onto unscaled data with distances ranging `0..5,000`!",
    "Tuning `ε` purely until `Silhouette` peaks (`Silhouette biases against arbitrary noise/shapes — check k-distance knee + noise % instead!`).",
    "Forgetting that `MinPts` changes the vertical curve height on k-distance plots (`always pick k = MinPts - 1`)."
  ],
  "bestPractices": [
    "Always **`StandardScaler`** continuous axes first so `ε` searches comfortably in `~[0.2 .. 2.5]`!",
    "Generate and inspect the **Sorted `(MinPts - 1)`-Nearest Neighbor Distance Plot** cleanly.",
    "Verify cluster stability across a narrow plateau around `ε*` (`e.g. 0.9*ε* .. 1.1*ε*` preserves cluster count cleanly)."
  ],
  "hintPrompt": "Drag the **`ε` Radius Slider** carefully from `0.9` -> `1.6` -> `3.0` inside the Geometry Studio (`notice 0.9 makes almost every point Noise -1, 1.6 cleanly separates 2 clusters + 2 outliers, and 3.0 merges clusters across empty space!`).",
  "diagnosticQuestions": [
    {
      "id": "db2_d1",
      "scenario": "You fit `DBSCAN(eps=0.5)` on unscaled `[Age (20..65), Salary (200000..3000000)]` and every single point labels `-1 Noise`. Immediate diagnosis?",
      "options": [
        {
          "label": "A",
          "text": "Unscaled Salary gaps span thousands (`~50,000 >> 0.5`), leaving zero neighbors inside `eps=0.5`; wrap **`StandardScaler`** first and check the `k`-distance knee!"
        },
        {
          "label": "B",
          "text": "Dataset must have zero underlying clusters everywhere"
        },
        {
          "label": "C",
          "text": "Set `min_samples = 100`"
        },
        {
          "label": "D",
          "text": "Switch metric from Euclidean to K-Means"
        }
      ],
      "correct": "A",
      "explanation": "Default `eps=0.5` is meaningless unless distances are normalized across standardized features."
    },
    {
      "id": "db2_d2",
      "scenario": "On a sorted **4-NN distance plot** (for `MinPts = 5`), points stay steady around `d ≈ 0.35` across 88% of data, then spike sharply past `0.42 -> 2.8` across the final 12%. Where should `ε*` sit?",
      "options": [
        {
          "label": "A",
          "text": "**Right around the Knee (`ε* ≈ 0.42–0.45`)**: preserves the crowded 88% inside Cores while isolating the 12% tail cleanly as Border/Noise!"
        },
        {
          "label": "B",
          "text": "`ε = 2.8` (`swallows every sparse anomaly into clusters!`)"
        },
        {
          "label": "C",
          "text": "`ε = 0.05` (`turns 95% into Noise!`)"
        },
        {
          "label": "D",
          "text": "`ε = 10.0`"
        }
      ],
      "correct": "A",
      "explanation": "Selecting the knee inflection captures genuine dense structures while pruning true sparse tail anomalies."
    }
  ],
  "labFileName": "epsilon_lab.py",
  "teacherNote": "Never treat `sklearn`'s `eps=0.5` as magic! Standardize your axes first, plot sorted `(MinPts - 1)`-NN distances cleanly, and pick `ε` right at the sharp upward knee separating dense neighborhoods from sparse tail points!"
};

export default function Topic2() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
