import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic6_files/noise_point_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Noise point",
  "badgeCategory": "Vertex Role 3 • Label `-1` Semantics, Anomaly Isolation & Mis-Tuned Noise Collapse",
  "heroSummary": "A **Noise Point (`label = -1`)** satisfies BOTH conditions simultaneously: **not a Core (`|N_ε(p)| < MinPts`)** AND **zero Cores within `ε`**—serving simultaneously as **cluster distortion armor** and **automatic unsupervised anomaly detection**!",
  "kpis": [
    {
      "label": "Output Code",
      "value": "Label = -1",
      "sub": "Reserved universally for Noise"
    },
    {
      "label": "Dual Condition",
      "value": "< MinPts & No Core",
      "sub": "Isolated from dense cores"
    },
    {
      "label": "Dual Value",
      "value": "Armor + Anomaly",
      "sub": "Protects clusters & spots outliers"
    },
    {
      "label": "Target Check",
      "value": "~1%–15% Healthy",
      "sub": "0% or 90% warns bad eps!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Formally Qualifies a Point as `-1 Noise` in DBSCAN?",
      "body": "Point `z` stays permanently labeled **Noise (`-1`)** if and only if `z` sits outside `ε` of EVERY Core Point (`not density-reachable from any Core`). Note that an isolated tight **pair** of points (`dist(p1, p2) <= ε` with `MinPts = 4`) STILL becomes Noise (`-1`)!",
      "bulletPoints": [
        "Two points `<= ε` apart lacking a 3rd/4th neighbor (`|N_ε|=2 < MinPts`) both stay Noise!",
        "Temporary `-1` assigned during early linear scan CAN still flip cleanly to Border later if a Core BFS reaches `z`",
        "Final remaining `-1` vertices belong strictly to no cluster (`excluded from K count!`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Explicit `-1 Noise` Beats Forced Cluster Membership",
      "body": "K-Means assigns a ₹10 Crore fraud anomaly directly into its nearest legitimate consumer cluster—warping centroids and masking dangerous behavior! DBSCAN quarantines outliers safely under `-1`, keeping main clusters mathematically clean while handing Fraud/Ops analysts an immediate suspicious queue!",
      "bulletPoints": [
        "Improves purity of cluster profiles (`Medians, shapes`) by excluding erratic outliers",
        "Serves dual role as free unsupervised anomaly detector in spatial & sensor telemetry",
        "Watching `% Noise` diagnoses bad scaling or mistuned `(ε, MinPts)` immediately"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Analysts Inspect & Handle DBSCAN `-1` Noise Points Safely",
      "body": "Compute `noise_ratio = np.mean(labels == -1)`: if `~2%–15%`, extract `X[labels == -1]` directly for anomaly inspection (`or run secondary relaxed ε clustering strictly if nested sparse cluster exists`); if `> 60%`, check feature scaling & raise `ε`!"
    },
    {
      "tag": "WHEN",
      "heading": "When `'Noise (-1)'` Isn't Noise at All (`Sparse Second Cluster Trap!`)",
      "body": "In varying-density datasets (`one tight dense urban hub + one genuine diffuse rural town`), fixed `ε` frequently tags the ENTIRE real rural town as `-1 Noise`! Always visualize `-1` points cleanly before dismissing them as junk!"
    }
  ],
  "metaphors": [
    {
      "title": "Quarantine Dock Outside Harbour Islands",
      "text": "Ships docked safely on dense city piers belong to Clusters `0, 1, ...`; drifting stray buoys out in open water get tagged `-1` rather than pretending every buoy belongs to City 0!"
    },
    {
      "title": "Zero Noise = Fishing Net Too Wide; 90% Noise = Net Holes Too Tight",
      "text": "Counting exact `-1` percentage serves like a fishing net gauge (`0%` dragged up junk anomalies cleanly; `90%` dropped real schools straight through!)."
    }
  ],
  "comparisonTable": {
    "title": "Interpreting DBSCAN Noise Percentages (`diagnosing fits cleanly`)",
    "headers": [
      "Observed `% Noise (-1)`",
      "Probable Underlying Cause",
      "Correct Diagnostic Step"
    ],
    "rows": [
      [
        "`0%` Noise (`all points >= 0`)",
        "`ε` way too large or `MinPts <= 2` (`swallowed outliers!`)",
        "Shrink `ε` down to `k`-dist knee & verify `MinPts >= 3`"
      ],
      [
        "`1% – 15%` Noise",
        "Healthy density separation isolating true anomalies",
        "Inspect `X[labels == -1]` (`verify fraud/glitches vs sparse real group`)"
      ],
      [
        "`> 65%` Noise (`0–1 clusters`)",
        "`ε` way too tiny, `MinPts` too strict, or **Unscaled CSV!**",
        "Check `StandardScaler/RobustScaler` + re-plot `(MinPts-1)`-NN knee!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Provisional Noise (`Temp -1`)",
      "definition": "Temporary `-1` tag given during linear scan to a non-Core vertex before any adjacent Core runs BFS over it.",
      "relevance": "Can flip to Border before algorithm completes!"
    },
    {
      "term": "Final Permanent Noise (`-1`)",
      "definition": "Point still tagged `-1` after ALL Cores finished expanding (`guaranteed non-Core & unreachable from all Cores`).",
      "relevance": "Excluded from `n_clusters` count cleanly."
    },
    {
      "term": "Cluster Count Trap (`len(set(labels))`)",
      "definition": "Counting `-1` accidentally inside `len(set(labels))`, reporting 1 extra phantom cluster!",
      "relevance": "Always subtract `-1`: `len(set(lbl) - {-1})`!"
    },
    {
      "term": "Sparse Sub-Cluster Misclassification",
      "definition": "Authentic low-density cluster wrongly absorbed into `-1` under rigid global `ε` tuned strictly to denser hubs.",
      "relevance": "Check `-1` spatial layout -> switch to HDBSCAN if genuinely clustered."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Formal Final Noise Predicate",
      "equation": "IsNoise(z)  <==>  |N_eps(z)| < MinPts   AND   ∀ c in Cores : dist(z, c) > eps",
      "note": "Satisfied ONLY when z fails MinPts AND misses EVERY Core's epsilon halo!"
    },
    {
      "name": "True Cluster Count Expression (`Python Pitfall Fix`)",
      "equation": "n_clusters = len(set(labels)) - (1 if -1 in labels else 0)",
      "note": "Never forget subtracting `-1` when computing discovered cluster count in sklearn!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Factory Vibration Telemetry",
      "title": "`-1 Noise` Isolated Imminent Bearing Faults Automatically Without Labels",
      "detail": "Normal operating shifts settled cleanly into 2 crisp operational speed clusters while bearing shock spikes landed strictly in `-1`.",
      "outcome": "Caught 92% mechanical anomaly spikes prior to manual fault tagging."
    },
    {
      "domain": "Python Reporting Bug Catch",
      "title": "Off-by-1 Cluster Count Reported `'K = 3'` When 2 Clusters + Noise Existed",
      "detail": "Automated summary ran `len(np.unique(db.labels_))`, accidentally counting `-1` as Cluster #3!",
      "outcome": "Fixed via `len(set(labels) - {-1})` + explicit Noise count card."
    }
  ],
  "pitfalls": [
    "Counting `-1` inside `len(set(labels_))` (`falsely inflates discovered K by +1!`).",
    "Assuming EVERY `-1` point is meaningless garbage without verifying whether a genuinely diffuse sparser cluster got filtered!",
    "Computing **`Silhouette Score` OVER `labels == -1` blindly as if `-1` were one cohesive geometric Cluster!!** (`-1` scatters randomly everywhere around edges—exclude `-1` OR evaluate DBCV properly!)."
  ],
  "bestPractices": [
    "Always compute cluster count via **`len(set(labels) - {-1})`**.",
    "Exclude `-1` when evaluating internal Silhouette cohesion on dense clusters (`and never treat -1 as a real centroid cluster!`).",
    "Inspect `X[labels == -1]` qualitatively—it often holds either gold anomaly catches OR a sparse sub-cluster demanding HDBSCAN."
  ],
  "hintPrompt": "Click red Noise Points **`J`** and **`K`** inside Geometry Studio (`ε = 1.6, MinPts = 3`): watch `|N_ε| = 1 < 3`, then slide `ε` right toward `3.0` to observe how an overly wide `ε` eats Noise `J` into Cluster 2!",
  "diagnosticQuestions": [
    {
      "id": "db6_d1",
      "scenario": "Running `np.unique(db.labels_)` prints `[-1, 0, 1, 2]`. How many REAL clusters did DBSCAN discover?",
      "options": [
        {
          "label": "A",
          "text": "**3 Clusters** (`0, 1, 2`) — label `-1` always denotes unclustered Noise outliers (`exclude -1 when counting K!`)"
        },
        {
          "label": "B",
          "text": "4 Clusters cleanly (`-1` counts as Cluster 0)"
        },
        {
          "label": "C",
          "text": "2 Clusters (`0` is also noise)"
        },
        {
          "label": "D",
          "text": "Undefined without K-Means"
        }
      ],
      "correct": "A",
      "explanation": "`-1` is DBSCAN's sentinel code for Noise outliers (`n_clusters = len(set(labels) - {-1})`)."
    },
    {
      "id": "db6_d2",
      "scenario": "Why is computing `silhouette_score(X, db.labels_)` WITHOUT filtering `-1` mathematically nonsensical?",
      "options": [
        {
          "label": "A",
          "text": "Scattered outliers on opposite sides of the canvas (`left, right, top`) get grouped artificially under `'Cluster -1'`, destroying intra-cluster cohesion math!"
        },
        {
          "label": "B",
          "text": "Silhouette rejects negative integer labels with TypeError"
        },
        {
          "label": "C",
          "text": "Because Noise `-1` always has 0 Euclidean distance"
        },
        {
          "label": "D",
          "text": "Because DBSCAN outputs zero Border points"
        }
      ],
      "correct": "A",
      "explanation": "Noise points share no geometric proximity to each other—treating `-1` as one cohesive `'cluster'` severely corrupts Silhouette!"
    }
  ],
  "labFileName": "noise_point_lab.py",
  "teacherNote": "Remember two universal `-1 Noise` coding habits: 1) Subtract `-1` when counting `K` (`len(set(labels) - {-1})`); 2) NEVER pass `-1` directly into `silhouette_score` as if scattered anomalies formed one real geometric cluster!"
};

export default function Topic6() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
