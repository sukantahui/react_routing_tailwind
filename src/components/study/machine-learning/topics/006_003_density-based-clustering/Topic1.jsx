import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic1_files/dbscan_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "DBSCAN",
  "badgeCategory": "Core Algorithm • Ester et al. (1996), Three Point Roles & Density-Connected Components",
  "heroSummary": "**DBSCAN** (*Density-Based Spatial Clustering of Applications with Noise*, Ester et al. 1996) partitions point clouds rigorously via `(ε, MinPts)` into **Core Points**, **Border Points**, and **Noise (`-1`)**, expanding maximally connected dense components without pre-specifying `K`.",
  "kpis": [
    {
      "label": "Full Name",
      "value": "Density-Based Spatial",
      "sub": "Clustering Apps with Noise"
    },
    {
      "label": "Origin",
      "value": "Ester et al. 1996",
      "sub": "Classic KDD milestone paper"
    },
    {
      "label": "Point Roles",
      "value": "Core · Border · Noise",
      "sub": "3 disjoint vertex classes"
    },
    {
      "label": "Noise Code",
      "value": "Label = -1",
      "sub": "Standard outlier convention"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does DBSCAN Stand For and What Makes It Canonical?",
      "body": "**DBSCAN** (*Density-Based Spatial Clustering of Applications with Noise*) formalizes human eye clustering into deterministic graph connectivity: count points inside every `ε`-ball (`|N_ε(p)| >= MinPts` -> Core), link cores sharing distance `<= ε`, attach periphery Border points, and isolate remaining points as `-1`.",
      "bulletPoints": [
        "Exact deterministic labeling of every Core vertex (`invariant to scan order!`)",
        "Discovers arbitrary non-convex blobs & unknown `K` automatically",
        "Handles noise explicitly (`-1`) rather than stretching cluster boundaries"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why DBSCAN Became the Industry Standard Beyond Spherical K-Means",
      "body": "Unlike Single-Linkage hierarchical clustering which merges unrelated clouds across a single wandering outlier bridge (`chaining`), DBSCAN prevents bridge contamination by demanding **internal crowd verification (`MinPts`)** before any point may expand clusters further!",
      "bulletPoints": [
        "Border points absorb into cluster yet **halt expansion cleanly** (`cannot bridge blobs!`)",
        "Single `sklearn.cluster.DBSCAN(eps=..., min_samples=...)` call runs `O(N log N)` with KD-Trees",
        "Reveals anomalies (`-1`) cleanly for fraud, telemetry, and GPS cleanups"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How DBSCAN Unifies Spatial Lookup + BFS Graph Connectivity",
      "body": "For each unvisited `p`: query `N_ε(p)`. If `|N_ε(p)| < MinPts`, mark temporarily as `Noise (-1)` (`may later flip to Border if reached by a Core!`). Otherwise create `Cluster C_k` and run **Queue/BFS expansion** strictly from verified Cores inside neighborhood!"
    },
    {
      "tag": "WHEN",
      "heading": "When Standard DBSCAN Fits Best vs Modern Variants (`HDBSCAN / OPTICS`)",
      "body": "Use classic DBSCAN when spatial/standardized clusters share relatively consistent target density and noise filtering matters (`LiDAR, geo-hotspots, sensor bursts`); step up to `HDBSCAN` when multi-scale varying densities coexist."
    }
  ],
  "metaphors": [
    {
      "title": "Firefighters Passing Buckets Along Verified Stations Only",
      "text": "Only densely staffed Core stations (`>= MinPts`) can pass the cluster torch forward; sparse Border outposts catch water (`join the cluster`) yet strictly stop passing it further across empty gaps!"
    },
    {
      "title": "Temporary 'Noise' Can Still Turn Into 'Border' Later",
      "text": "A sparse point visited BEFORE its crowded neighbor gets marked `-1` initially—until that neighbor expands its BFS wave and rescues it into a Cluster as a **Border Point**!"
    }
  ],
  "comparisonTable": {
    "title": "DBSCAN Vertex Classification & Behavioral Rules",
    "headers": [
      "Vertex Role",
      "Neighborhood Count `|N_ε(p)|`",
      "Can Seed Cluster?",
      "Final Output Label"
    ],
    "rows": [
      [
        "**Core Point**",
        "`>= MinPts` (self inclusive)",
        "**YES** (`seeds & expands BFS!`)",
        "Unique Deterministic Cluster ID (`0, 1, ...`)"
      ],
      [
        "**Border Point**",
        "`< MinPts`, yet `<= ε` of >=1 Core",
        "**NO** (`joins cluster, stops BFS`)",
        "Assigned to reaching Core's Cluster ID"
      ],
      [
        "**Noise Point**",
        "`< MinPts` AND zero Cores in `ε`",
        "**NO**",
        "**`-1` (Outlier / Noise)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Directly Density-Reachable",
      "definition": "Point `q` sits inside `ε`-ball of verified **Core Point** `p` (`directed asymmetric relation unless both are Cores`).",
      "relevance": "Single BFS edge in cluster expansion."
    },
    {
      "term": "Density-Reachable",
      "definition": "Transitive chain `p = p1 -> p2 -> ... -> pk = q` where each hop is directly density-reachable (`p1..pk-1` are Cores).",
      "relevance": "Connects long curved shapes seamlessly."
    },
    {
      "term": "Density-Connected",
      "definition": "Two points `p, q` are both density-reachable from a shared Core `o` (`symmetric equivalence allowing Border-to-Border links`).",
      "relevance": "Formal cluster membership guarantee."
    },
    {
      "term": "Border Expansion Stop Rule",
      "definition": "Checking `|N_ε(v)| >= MinPts` before queuing `v`'s neighbors cleanly prevents chains leaping across sparse bridges.",
      "relevance": "Stops single-linkage chaining bugs."
    }
  ],
  "studioMode": "expansion",
  "formulas": [
    {
      "name": "Core vs Non-Core Vertex Condition",
      "equation": "IsCore(p)  <==>  |{ q : ||p - q|| <= eps }| >= min_samples   (incl. p!)",
      "note": "Remember: in scikit-learn & standard Ester 1996, `p` counts itself inside `|N_ε(p)|`!"
    },
    {
      "name": "Maximal Cluster Closure",
      "equation": "Cluster C = { q : DensityReachable(Core_o, q) }  (Connectivity + Maximality)",
      "note": "Any pair inside `C` stays Density-Connected cleanly across internal Cores."
    }
  ],
  "caseStudies": [
    {
      "domain": "Ride-Share Surge Zone Discovery",
      "title": "DBSCAN Auto-Discovered Irregular Airport & Tech-Park Pickup Zones",
      "detail": "Replaced fixed `K=10` centroids (`which split single highway queues arbitrarily`) with Haversine `eps = 0.6 km, min_samples = 15`.",
      "outcome": "Found 7 crisp real demand pockets naturally while discarding isolated residential pings as `-1`."
    },
    {
      "domain": "Cybersecurity Port-Scan Burst Detection",
      "title": "Separating Synchronized Bot Clusters From Background Random Pings",
      "detail": "Grouped standardized `(packet_rate, port_entropy)` windows with DBSCAN.",
      "outcome": "Isolated tight bot waves while flagging lone misconfigured probes as `-1` anomalies."
    }
  ],
  "pitfalls": [
    "Forgetting `self` when manually computing `|N_ε(p)| >= MinPts` (`off-by-1 error!`)",
    "Assuming Border points expand BFS further (`Border points join, NEVER expand!`).",
    "Running `.fit_predict()` directly on unscaled columns mixing different physical units."
  ],
  "bestPractices": [
    "Verify `self` stays included inside every manual neighbor count check (`dist(p, p) = 0 <= ε`).",
    "Check both cluster count `K` AND `% Noise (-1)` across `(ε, MinPts)` sensitivity sweeps.",
    "Note DBSCAN has NO built-in `.predict(X_new)` method (`because labels depend on batch density graph`—assign new points safely within `ε` of saved Core points!)."
  ],
  "hintPrompt": "Step sequentially from **`Step 0` -> `Step 3`** inside the Expansion Studio below watching `Core B` expand `Cluster 1`, absorb Border `E` (halting further expansion!), and leave `J, K` as Noise `-1`!",
  "diagnosticQuestions": [
    {
      "id": "db1_d1",
      "scenario": "In DBSCAN, Point `E` has only 2 neighbors inside `ε` (`MinPts = 3`) yet sits `1.2 <= ε` from Core `C`. When BFS pops `C`, what happens to `E`?",
      "options": [
        {
          "label": "A",
          "text": "`E` joins `C`'s Cluster as a **Border Point**, and does **NOT** queue its own neighbors (`halting further expansion!`)"
        },
        {
          "label": "B",
          "text": "`E` queues its neighbors recursively just like a Core"
        },
        {
          "label": "C",
          "text": "`E` stays permanently labeled `-1 Noise`"
        },
        {
          "label": "D",
          "text": "`E` starts a brand-new Cluster ID"
        }
      ],
      "correct": "A",
      "explanation": "Border points are density-reachable leaves—never internal Core expanders."
    },
    {
      "id": "db1_d2",
      "scenario": "Why does scikit-learn's `DBSCAN` lack a standard `.predict(X_new)` method (`unlike KMeans.predict()`)?",
      "options": [
        {
          "label": "A",
          "text": "DBSCAN doesn't fit parameterized centroids—labels depend on density reachability across the entire batch graph (inference maps new points near saved Core vectors within `ε` or to `-1`)"
        },
        {
          "label": "B",
          "text": "Because DBSCAN is a supervised regressor"
        },
        {
          "label": "C",
          "text": "Because `eps` changes randomly on inference"
        },
        {
          "label": "D",
          "text": "Because `sklearn` forgot to write `.predict()`"
        }
      ],
      "correct": "A",
      "explanation": "Non-parametric density clusters rely on stored Core neighborhoods (`within eps -> core cluster, else -1`)."
    }
  ],
  "labFileName": "dbscan_lab.py",
  "teacherNote": "Remember DBSCAN's three-sentence soul: Count neighbors within `ε` (including self!). Only Cores (`>= MinPts`) seed & push BFS expansion; Borders absorb cleanly and stop expanding; remaining unreached points stay Noise (`-1`)!"
};

export default function Topic1() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
