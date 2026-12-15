import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic11_files/advantages_and_limitations_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Advantages and limitations",
  "badgeCategory": "Trade-Off Audit • Strengths, Varying-Density Cliff, High-D Curse & OPTICS/HDBSCAN Fixes",
  "heroSummary": "Understanding **DBSCAN's Strengths & Structural Limitations** prevents misapplying it blindly: unmatched on **arbitrary non-convex shapes, unknown K, & anomaly isolation**, yet brittle on **multi-density gaps**, **high dimensions (`d > 25`)**, **scale differences**, and **shared Border tie order** (`solved cleanly by HDBSCAN / OPTICS`).",
  "kpis": [
    {
      "label": "Top Strength 1",
      "value": "Arbitrary Shapes",
      "sub": "Curves, moons, rings cleanly"
    },
    {
      "label": "Top Strength 2",
      "value": "Auto K + Noise",
      "sub": "Finds K & isolates outliers"
    },
    {
      "label": "Limit #1",
      "value": "Varying Density",
      "sub": "1 tight + 1 loose fails fixed eps"
    },
    {
      "label": "Limit #2",
      "value": "Curse of High-D",
      "sub": "Spherical distances equalize!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Concrete Strengths & Blind Spots Characterize Canonical DBSCAN?",
      "body": "Strengths: 1) Discovers arbitrary non-convex manifolds (`no sphere bias`); 2) Discovers cluster count `K` automatically (`or flags 0 clusters on pure noise`); 3) Quarantines anomalies under `-1 Noise`; 4) Deterministic Core skeleton & single-pass `O(N log N)` speed in low-D. Limitations: 1) Fails sharply when clusters carry vastly different densities; 2) Breaks in unreduced high dimensions (`d > 25`); 3) Sensitive to `(ε, MinPts)` & feature scaling; 4) Non-deterministic solely on shared Borders.",
      "bulletPoints": [
        "Does NOT fit parametric prototypes (`no native .predict(X_new)` out-of-the-box)",
        "Single-fixed `(ε, MinPts)` forces rigid compromise between merging dense clusters vs shredding sparse ones",
        "Border tie flips depending on input traversal order"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'Varying Density Failure' Is DBSCAN's Single Biggest Operational Trap",
      "body": "Suppose Cluster A packs tightly (`inter-point spacing ~0.2`) and Cluster B spreads naturally wider (`spacing ~1.2`) across an empty gap (`~2.5`): small `ε = 0.3` discovers Cluster A cleanly yet shreds ALL of Cluster B into `-1 Noise`! Raising `ε = 1.4` rescues B yet risks swallowing sparse bridges or merging adjacent tight sub-clusters!",
      "bulletPoints": [
        "No single constant global `ε` matches multi-scale densities simultaneously",
        "OPTICS replaces binary `ε` with ordered **Reachability Distance Plots**",
        "HDBSCAN automates multi-density **Excess-of-Mass Stability Pruning** smoothly without guessing `ε`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Practical Engineers Remediate Every Major DBSCAN Limitation",
      "body": "Scale problem -> wrap **`RobustScaler`** ahead of distance math; High-D curse -> reduce dimensions (`PCA / UMAP` cleanly down to `<= 10D`) OR swap to **`Cosine`**; Varying density -> switch cleanly to **`OPTICS`** or **`HDBSCAN`**; Inference -> assign test queries against stored **`Core` vectors** within `ε`!"
    },
    {
      "tag": "WHEN",
      "heading": "When You Should Immediately Upgrade Classic DBSCAN -> HDBSCAN",
      "body": "Whenever customer segments, genomic pockets, or urban regions mix tight metropolitan hubs alongside diffuse suburban spread—`HDBSCAN(min_cluster_size=..., min_samples=...)` captures BOTH cleanly without manual `ε` hunting!"
    }
  ],
  "metaphors": [
    {
      "title": "One Fixed Magnifying Lens Focusing Strictly at One Altitude (`Varying Density Trap`)",
      "text": "A rigid single-zoom `ε` focuses crisply on tight downtown apartments (`Cluster A`) OR loose rural farms (`Cluster B`)—never both cleanly simultaneously unless using multi-zoom `HDBSCAN`!"
    },
    {
      "title": "Metal Armor (`Noise -1`) That Weakens in Thin High-Dimensional Air",
      "text": "In 2D/3D space, `ε`-balls shield clusters like precision armor; in 80D airless space, every neighbor looks equally far away unless projected to dense lower dimensions first."
    }
  ],
  "comparisonTable": {
    "title": "DBSCAN Limitations -> Root Causes -> Exact Engineering Fixes",
    "headers": [
      "Limitation",
      "Why It Breaks",
      "Proven Solution"
    ],
    "rows": [
      [
        "**Varying Densities**",
        "One fixed `ε` shreds loose clusters OR over-merges tight ones",
        "Upgrade to **`HDBSCAN`** / **`OPTICS`** (`adaptive local core dist`)"
      ],
      [
        "**High Dimensions (`d > 25`)**",
        "Euclidean `ε^d` distances concentrate (`no k-dist knee`)",
        "Compress via **`PCA / UMAP`** or use **`Cosine`** metric"
      ],
      [
        "**Feature Scale Bias**",
        "Huge-variance columns (`Income ₹`) crush `Orders` inside `ε`",
        "Prepend **`RobustScaler` / `StandardScaler`** cleanly"
      ],
      [
        "**No `.predict(X_new)` & Border Ties**",
        "Non-parametric graph depends on Core batch & Border order",
        "Classify queries via **closest saved Core `<= ε`** (`or DBSCAN*`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multi-Density Dilemma",
      "definition": "Structural inability of a single global `(ε, MinPts)` pair to separate tight dense blobs AND loose diffuse clusters concurrently.",
      "relevance": "Primary reason HDBSCAN/OPTICS exist."
    },
    {
      "term": "Distance Concentration",
      "definition": "High-dimensional phenomenon where `(max_dist - min_dist) / min_dist -> 0`, flattening k-distance knees completely.",
      "relevance": "Breaks Euclidean DBSCAN past ~25D."
    },
    {
      "term": "Reachability Plot (`OPTICS`)",
      "definition": "1D valley visualization ordering points sequentially by local reachability distance (`troughs = clusters at any depth!`).",
      "relevance": "Visualizes multi-density valleys cleanly."
    },
    {
      "term": "`HDBSCAN` Stability",
      "definition": "Hierarchical Density DBSCAN cutting trees at varying densities maximizing persistent excess-of-mass cluster stability.",
      "relevance": "Drops brittle global `ε` tuning completely."
    }
  ],
  "studioMode": "comparison",
  "formulas": [
    {
      "name": "Distance Concentration Ratio in High-D (`Curse`)",
      "equation": "As d -> inf:  (D_max(p) - D_min(p)) / D_min(p)  -->  0   (Near vs far collapse!)",
      "note": "Once nearest and farthest points look equally distant, fixed `ε` thresholds lose all resolution."
    },
    {
      "name": "Mutual Reachability Core Scaling (`HDBSCAN`)",
      "equation": "d_mreach(a, b) = max( core_k(a),  core_k(b),  dist(a, b) )",
      "note": "Stretches distances in sparse zones organically while preserving tight links in dense regions!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Varying Density Ablation Proof",
      "title": "Fixed-`ε` DBSCAN Forced False Choice Between Merging Tight Cores or Deleting Loose Cluster",
      "detail": "Simulated `Cluster A (std=0.15)` + `Cluster B (std=0.20)` close by + `Cluster C (std=1.10)` diffuse cloud.",
      "outcome": "Small `ε=0.35` found `A` & `B` yet shredded `C` to `-1 Noise`; wide `ε=1.5` saved `C` yet merged `A+B` into one blob!"
    },
    {
      "domain": "Embedding Compression Rescue",
      "title": "Projecting 64D -> 6D via PCA Restored Crisp DBSCAN Knee Separation",
      "detail": "Raw 64D features had flat featureless k-distances; PCA variance `90%` (`6D`) sharpened clear valley separation cleanly.",
      "outcome": "Recovered `0.94 ARI` with fast KD-Tree queries."
    }
  ],
  "pitfalls": [
    "Assuming DBSCAN fixes mixed-density clusters cleanly if you simply try 50 values of `ε`.",
    "Feeding raw unreduced 80-column tables directly into Euclidean `DBSCAN`.",
    "Evaluating arbitrary clusters using K-Means `WCSS` or raw Silhouette including `-1` points."
  ],
  "bestPractices": [
    "Always pair `RobustScaler` + optional dimensionality reduction (`<= 12D`) ahead of DBSCAN.",
    "Plot sorted `(MinPts - 1)`-NN curves first—if multiple plateaus appear (`multi-density!`), reach for **HDBSCAN / OPTICS** immediately!",
    "Keep saved **Cores** (`closest Core tie-break`) for reproducible Border & unseen-row inference."
  ],
  "hintPrompt": "Select `3. Varying-Density Clusters (Tight + Loose)` inside Comparison Studio below and run Topic 11's pure-NumPy **Varying-Density Failure Proof Lab** demonstrating mathematically why no single global `ε` can pass!",
  "diagnosticQuestions": [
    {
      "id": "db11_d1",
      "scenario": "Cluster A (`center (0,0)`, std `0.15`) and Cluster B (`center (0.8,0)`, std `0.15`) sit near each other (`gap = 0.8`), while Cluster C (`center (6,6)`, diffuse std `1.1`) shares typical neighbor distance `~1.2`. Why does **canonical DBSCAN fail on BOTH ends**?",
      "options": [
        {
          "label": "A",
          "text": "**Varying-Density Trap**: setting `eps ~ 0.35` cleanly separates `A` and `B` yet leaves loose `C` shredded into `-1 Noise`, while raising `eps ~ 1.3` to save `C` merges `A` & `B` blindly across their `0.8` gap!"
        },
        {
          "label": "B",
          "text": "Because DBSCAN limits cluster count cleanly to 2"
        },
        {
          "label": "C",
          "text": "Because `std=1.1` requires negative MinPts"
        },
        {
          "label": "D",
          "text": "Simply increase `MinPts` to 100 to fix both"
        }
      ],
      "correct": "A",
      "explanation": "A single global `(ε, MinPts)` cannot honor `0.35` tight separation and `1.3` diffuse linkage simultaneously (`upgrade to HDBSCAN/OPTICS`)."
    },
    {
      "id": "db11_d2",
      "scenario": "How do practitioners adapt DBSCAN pipelines cleanly when raw features span `d = 75` noisy dimensions?",
      "options": [
        {
          "label": "A",
          "text": "Scale -> Project down (`PCA / UMAP` cleanly to `~5–10D`) OR use angular **`metric='cosine'`** on normalized signals prior to tuning `(ε, MinPts)`"
        },
        {
          "label": "B",
          "text": "Set `MinPts = 1` across 75D"
        },
        {
          "label": "C",
          "text": "Multiply all 75 features by 1,000"
        },
        {
          "label": "D",
          "text": "Disable distance scaling"
        }
      ],
      "correct": "A",
      "explanation": "Dimensionality compression mitigates Euclidean concentration before radius queries."
    }
  ],
  "labFileName": "advantages_and_limitations_lab.py",
  "teacherNote": "Honest engineers recognize tool cliffs early: when DBSCAN faces **multi-density hubs + diffuse clouds** OR **unreduced >25D space**, explain the exact geometric reason calmly and pivot smoothly to **PCA/Cosine preprocessing** or **HDBSCAN / OPTICS**!"
};

export default function Topic11() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
