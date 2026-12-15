import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic4_files/core_point_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Core point",
  "badgeCategory": "Vertex Role 1 • Density Quorum `|N_ε(p)| >= MinPts`, Seeding, Graph Skeleton & Invariance",
  "heroSummary": "A **Core Point** satisfies `|N_ε(p)| >= MinPts` (`counting p itself`): it alone can **seed a new cluster**, **push BFS expansion waves forward**, and its **connected Core skeleton remains 100% invariant** regardless of row shuffling order!",
  "kpis": [
    {
      "label": "Definition",
      "value": "|N_ε(p)| >= MinPts",
      "sub": "Inclusive dense ball interior"
    },
    {
      "label": "Power 1",
      "value": "Seeds Cluster",
      "sub": "Initiates BFS component"
    },
    {
      "label": "Power 2",
      "value": "Expands Edges",
      "sub": "Chains density-reachability"
    },
    {
      "label": "Guarantee",
      "value": "Order Invariant",
      "sub": "Core clusters never permute!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Formally Qualifies a Data Point as a DBSCAN Core Point?",
      "body": "Point `p` is a **Core Point** if and only if the closed `ε`-neighborhood `N_ε(p) = { q in D : dist(p, q) <= ε }` contains at least `MinPts` points (`including p itself`!). It represents the solid interior spine of any cluster.",
      "bulletPoints": [
        "Counts `self` automatically since `dist(p, p) = 0 <= ε`",
        "Can NEVER receive label `Noise (-1)` under any scan sequence",
        "Two Cores sitting within `<= ε` ALWAYS belong to the **exact same cluster**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Core Points Make DBSCAN Deterministic Where Border Points Aren't",
      "body": "Think of the **Core Graph** (edges joining every Core pair at `dist <= ε`): connected components of the Core Graph are uniquely fixed mathematically! No matter which order CSV rows shuffle into RAM, **exact same Core vertices cluster together 100% identically**!",
      "bulletPoints": [
        "Eliminates K-Means random seed instability on cluster interiors",
        "Core points define the query backbone used for `.predict(X_new)` inference",
        "Core fraction (`core_sample_indices_.size / N`) verifies cluster solidity vs wispy skeletons"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Core Identification & Connected Components Work Under the Hood",
      "body": "Vectorized distance/KD-tree counts `|N_ε(p)|` -> boolean mask `is_core = counts >= MinPts` -> build subgraph strictly on `Core` nodes (`adj[core_i] <= eps`) -> find Connected Components -> attach peripheral Border points touching any Core!"
    },
    {
      "tag": "WHEN",
      "heading": "When High Border-to-Core Ratios Warn of Fragile Filament Clusters",
      "body": "If an output cluster holds `3 Cores` and `25 Borders` wrapped loosely around them, the cluster is razor-thin near threshold collapse—inspect lowering `MinPts` slightly or gently adjusting `ε`."
    }
  ],
  "metaphors": [
    {
      "title": "Load-Bearing Steel Spine Inside Every Building",
      "text": "Core points form the immutable load-bearing steel skeleton (`connected uniquely across rows`), whereas Border points hang onto outside walls (`order-sensitive perimeter`)."
    },
    {
      "title": "Full Relay Runner vs Finish-Line Spectator",
      "text": "Only Core runners receive and pass the cluster baton onward (`BFS queue expansion`); Border points catch a high-five without running further."
    }
  ],
  "comparisonTable": {
    "title": "Core Point Properties vs Other Vertex Classes",
    "headers": [
      "Property",
      "Core Point",
      "Border Point",
      "Noise Point"
    ],
    "rows": [
      [
        "Neighborhood `|N_ε(p)|`",
        "`>= MinPts` (incl self)",
        "`< MinPts` (touches Core)",
        "`< MinPts` (no Core near)"
      ],
      [
        "Seeds New Cluster?",
        "**YES**",
        "NO",
        "NO"
      ],
      [
        "Expands BFS Queue?",
        "**YES**",
        "NO (Terminates branch)",
        "NO"
      ],
      [
        "Order-Dependent Label?",
        "**NO (100% Fixed Spine!)**",
        "Yes (if touching 2 clusters)",
        "No (`Always -1`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Core Graph Skeleton",
      "definition": "Undirected subgraph containing solely Core points joined whenever `dist(c1, c2) <= ε`.",
      "relevance": "Its Connected Components equal exact DBSCAN Core clusters!"
    },
    {
      "term": "`core_sample_indices_`",
      "definition": "Scikit-learn attribute storing exact row indices of every discovered Core point (`backbone for new-point matching`).",
      "relevance": "Used cleanly to label unseen points near Cores."
    },
    {
      "term": "Symmetric Core Link",
      "definition": "If `c1` and `c2` are BOTH Cores with `dist(c1, c2) <= ε`, reachability holds cleanly BOTH ways (`c1 <-> c2`).",
      "relevance": "Produces undirected equivalence components."
    },
    {
      "term": "Core Density Backbone",
      "definition": "Fraction of cluster points holding Core status (`healthy solid blobs typically > 60% Cores`).",
      "relevance": "Flags wispy unstable shapes early."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Core Equivalence & Determinism Theorem",
      "equation": "c1, c2 in Cores  AND  dist(c1, c2) <= eps  ==>  Label(c1) == Label(c2)  (always!)",
      "note": "Proves shuffling row order NEVER splits or merges Core spines across runs!"
    },
    {
      "name": "Inference Using Stored Core Points",
      "equation": "Predict(x_new) = Cluster(closest Core c)  if dist(x_new, c) <= eps  else  Noise (-1)",
      "note": "Allows assigning new out-of-sample rows cleanly without re-clustering!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Order Permutation Verification",
      "title": "Shuffling Input Rows 10x Flipped 1 Edge Border Point — Zero Cores Moved",
      "detail": "Shuffled 500-row dataset order repeatedly prior to running DBSCAN (`eps=1.4, min_samples=4`).",
      "outcome": "All 412 Core vertices returned 100.0% identical Adjusted Rand partitions (`ARI_cores = 1.000`)."
    },
    {
      "domain": "Fast Live Streaming Anomaly Assignment",
      "title": "Indexing Saved `core_sample_indices_` Enabled `< 0.5ms` New-Point Scoring",
      "detail": "Built tiny KD-Tree strictly over 80 saved Cluster Cores (`skipping Borders & Noise`), assigning live IoT readings via radius `<= ε`.",
      "outcome": "Sub-millisecond real-time anomaly flagging (`Noise = -1`) smoothly."
    }
  ],
  "pitfalls": [
    "Thinking `'min_samples = 4'` means Core needs 4 OTHER neighbors (`total 5`—no! `self` counts, so **3 others + self = 4**!).",
    "Forgetting that Core points remain invariant when shuffling input rows (`never average Core counts as random noise`).",
    "Using ALL fitted points (`including Borders`) when assigning unseen test points cleanly instead of stored **Core Points** only!"
  ],
  "bestPractices": [
    "Inspect **`core_sample_indices_`** count and per-cluster Core percentage right after fitting.",
    "Always match new inference points strictly against saved **Core** coordinates (`dist <= ε`), never Borders!",
    "Keep `self` consistently inside neighbor threshold calculations."
  ],
  "hintPrompt": "Click individual green **Core Points** inside Geometry Studio below (`watch |N_ε(p)| >= MinPts light up`) and verify how clicking two adjacent Cores within `ε` binds them permanently!",
  "diagnosticQuestions": [
    {
      "id": "db4_d1",
      "scenario": "With `MinPts = 4` and `ε = 1.5`, Point `P` has **3 OTHER neighbors** (`each <= 1.4 away`) besides `P` itself. Is `P` a Core Point?",
      "options": [
        {
          "label": "A",
          "text": "**YES (`3 others + P itself = 4 >= MinPts`)** — Core status confirmed cleanly!"
        },
        {
          "label": "B",
          "text": "NO — needs 4 other neighbors (`total 5`)"
        },
        {
          "label": "C",
          "text": "Only if neighbors aren't Cores"
        },
        {
          "label": "D",
          "text": "Strictly Border Point"
        }
      ],
      "correct": "A",
      "explanation": "Standard DBSCAN counts `p` itself inside its closed `ε`-ball (`dist(p, p) = 0 <= ε`)."
    },
    {
      "id": "db4_d2",
      "scenario": "Shuffling row order before re-running identical `DBSCAN(eps, MinPts)` guarantees which exact invariance?",
      "options": [
        {
          "label": "A",
          "text": "**Core-Point Component Invariance**: the exact set of Core points and their connected cluster groupings stays 100% unchanged (`only shared Borders can flip`)!"
        },
        {
          "label": "B",
          "text": "Every Border point swaps clusters randomly"
        },
        {
          "label": "C",
          "text": "Noise `-1` becomes Cluster `0`"
        },
        {
          "label": "D",
          "text": "Total cluster count `K` fluctuates wildly"
        }
      ],
      "correct": "A",
      "explanation": "Connected components on the undirected Core graph depend strictly on symmetric pairwise distances `<= ε`, never row order."
    }
  ],
  "labFileName": "core_point_lab.py",
  "teacherNote": "Master Core points cleanly: 1) Always count self (`3 others + self = 4`); 2) Cores are the sole cluster seeds & BFS expanders; 3) The Core Skeleton is 100% invariant to dataset row shuffling!"
};

export default function Topic4() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
