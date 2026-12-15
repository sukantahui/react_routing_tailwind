import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic10_files/dbscan_vs_k_means_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "DBSCAN vs K-Means",
  "badgeCategory": "Algorithm Comparison • Shapes, K Selection, Outliers, Density Variance, Speed & Scaling",
  "heroSummary": "**DBSCAN vs K-Means** contrasts two completely different clustering philosophies: **Density Graph Connectivity (`arbitrary moons, auto K, explicit -1 Noise, struggles on mixed densities`)** vs **Centroid Voronoi Partitioning (`fast O(N·K), crisp spherical shapes, captures multi-density blobs, sensitive to K & outliers`)**!",
  "kpis": [
    {
      "label": "Shapes",
      "value": "Moons vs Balls",
      "sub": "Arbitrary vs Spherical convex"
    },
    {
      "label": "Need K?",
      "value": "Auto vs Manual K",
      "sub": "DBSCAN learns K; trades ε"
    },
    {
      "label": "Outliers",
      "value": "Noise (-1) vs Absorbed",
      "sub": "DBSCAN isolates anomalies"
    },
    {
      "label": "Mixed Density",
      "value": "K-Means / HDBSCAN Wins",
      "sub": "Fixed ε breaks varying density"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Fundamental Geometric Difference Separates DBSCAN and K-Means?",
      "body": "K-Means partitions feature space strictly into **convex straight-edged Voronoi cells** minimizing sum of squared Euclidean distances (`WCSS`) to `K` mean centroids (`every single outlier gets forced inside a cluster`). DBSCAN grows **non-convex dense components** across `ε`-balls (`>= MinPts`), leaving sparse anomalies cleanly isolated at `-1`.",
      "bulletPoints": [
        "K-Means requires specifying `K` upfront; DBSCAN requires `(ε, MinPts)` instead",
        "K-Means finds `K` convex balls even on 1 uniform random cloud (`hallucinates clusters!`); DBSCAN returns honest `-1` if no density exists",
        "K-Means scales effortlessly to `100D` & millions of rows (`predict(X_new)` instant!); DBSCAN slows in high-D & lacks parametric centroids"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Neither Algorithm Universally Beats the Other (`No Free Lunch in Clustering`)",
      "body": "Students frequently claim `'DBSCAN always beats K-Means'` until facing **varying-density RFM cohorts (`tight Champions + wide spread Regulars`)** or **30D marketing behavioral tables**—where fixed-`ε` DBSCAN shreds sparse segments into `-1 Noise` while K-Means separates customer tiers cleanly!",
      "bulletPoints": [
        "Check BOTH data shape (`curved vs spherical`), outlier contamination (`clean vs wild anomalies`), AND density uniformity",
        "Don't compare them blindly via **`Silhouette Score` alone** (`Silhouette rewards K-Means spheres unfairly against winding crescent clusters!`)",
        "Both algorithms strictly demand **`StandardScaler`** on mixed feature units!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How to Choose Between K-Means, DBSCAN, and HDBSCAN on Any Dataset",
      "body": "Use **K-Means** for high-N, compact spherical customer segments (`RFM`), quantized prototypes, or fast `predict(X_new)` inference across multi-density tiers. Use **DBSCAN** for low/mid-D spatial/GPS shapes, arbitrary nested curves, unknown `K`, & explicit outlier rejection. Step to **HDBSCAN** if non-convex shapes AND varying densities appear together!"
    },
    {
      "tag": "WHEN",
      "heading": "When K-Means + DBSCAN Actually Complement Each Other in One Pipeline",
      "body": "Run a quick DBSCAN outlier scrub first (`quarantine -1 extreme GPS/sensor glitches cleanly!`), THEN fit crisp **`K-Means` on clean `labels >= 0` segments** so outliers never drag K-Means centroids off-center!"
    }
  ],
  "metaphors": [
    {
      "title": "Straight-Edge Pizza Slices (`K-Means`) vs Organic River Floodplains (`DBSCAN`)",
      "text": "K-Means drops `K` pushpins and cuts straight perpendicular fences (`Voronoi`); DBSCAN floods low-density terrain leaving elevated irregular islands & lonely reef rocks intact!"
    },
    {
      "title": "Trade Guessing `'How Many Islands'` vs `'How Close Counts as Crowded'`",
      "text": "Neither is parameter-free: K-Means asks you for **`K`**, while DBSCAN asks you for **`(ε, MinPts)`**!"
    }
  ],
  "comparisonTable": {
    "title": "Head-to-Head Decision Table: DBSCAN vs K-Means",
    "headers": [
      "Evaluation Axis",
      "K-Means Clustering",
      "DBSCAN Clustering"
    ],
    "rows": [
      [
        "**Cluster Shapes**",
        "Strictly **convex / spherical**",
        "**Arbitrary** (`C-curves, rings, snakes`)"
      ],
      [
        "**Input Hyperparameters**",
        "`K` (+ seed init `k-means++`)",
        "`ε` radius & `MinPts` quorum"
      ],
      [
        "**Outlier / Anomaly Behavior**",
        "Absorbs outliers & **drags centroids**",
        "Isolates anomalies cleanly as **`-1 Noise`**"
      ],
      [
        "**Varying Cluster Densities**",
        "**Handles well** (if blobs separable)",
        "**Struggles** under single global `ε` (`use HDBSCAN`)"
      ],
      [
        "**High Dimensions (`d > 30`)**",
        "Works well (MiniBatch K-Means)",
        "**Degrades** (`spherical ε^d curse` -> reduce D first)"
      ],
      [
        "**New Test Prediction**",
        "Instant `argmin ||x - mu_k||` (`O(K·d)`)",
        "No built-in `.predict()` (`query saved Cores`)"
      ],
      [
        "**Scalability**",
        "`O(N · K · d · iter)` — blazing fast!",
        "`O(N log N)` low-D tree; `O(N^2)` high-D"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Convexity Assumption",
      "definition": "Requirement that straight segments joining cluster members stay inside the cluster (`violated by moons/rings in K-Means`).",
      "relevance": "Where DBSCAN crushes K-Means cleanly."
    },
    {
      "term": "DBCV vs Silhouette Bias",
      "definition": "Silhouette scores spherical closeness (`favoring K-Means` artificially); **DBCV** evaluates minimum internal Core density vs inter-cluster valleys (`fair to arbitrary curves!`).",
      "relevance": "Never benchmark DBSCAN moons vs K-Means solely with Euclidean Silhouette!"
    },
    {
      "term": "Hybrid Outlier Scrubbing",
      "definition": "Using DBSCAN (`-1`) first strictly as anomaly filter before fitting crisp `K-Means` centroids onto normal data.",
      "relevance": "Best of both worlds on noisy customer cohorts."
    },
    {
      "term": "Cluster Hallucination",
      "definition": "Tendency of K-Means (`always outputs K slices`) to chop uniform white-noise distributions arbitrarily into fake groups (`whereas DBSCAN honestly outputs -1`).",
      "relevance": "Verify structure isn't uniform noise!"
    }
  ],
  "studioMode": "comparison",
  "formulas": [
    {
      "name": "K-Means Objective (Minimizes Spherical Variance)",
      "equation": "min_{mu_1..K} sum_{k=1..K} sum_{x in C_k} || x - mu_k ||^2   (Linear Voronoi boundaries)",
      "note": "Explains mathematically why K-Means loves round equal-variance balls & hates outliers."
    },
    {
      "name": "DBSCAN Objective (Maximizes Density Connectivity)",
      "equation": "Connected Components( Cores( |N_eps(p)| >= MinPts ) ) + Border Leaves   (Noise = -1)",
      "note": "Explains non-convex arbitrary curves + explicit outlier rejection cleanly."
    }
  ],
  "caseStudies": [
    {
      "domain": "Two-Moons Non-Convex Benchmark",
      "title": "DBSCAN Scored `ARI = 1.00` vs K-Means `ARI = 0.25` Diagonal Split",
      "detail": "On two interlocked crescent moons + 5 outliers, K-Means cut both crescents diagonally (`merging half Moon A with half Moon B`).",
      "outcome": "DBSCAN recovered 100% of both crescents cleanly AND quarantined all 5 outliers."
    },
    {
      "domain": "Multi-Density Customer Tiers (`RFM`)",
      "title": "K-Means Beat Fixed-`ε` DBSCAN When VIPs Sat `10x` Tighter Than Regulars",
      "detail": "Small `ε` fitting dense Champions shredded loose Regular customers into `65% Noise -1`, while wide `ε` merged Loyals + At-Risk VIPs.",
      "outcome": "`log1p + StandardScaler` K-Means (`or HDBSCAN`) cleanly handled varying segment spreads!"
    }
  ],
  "pitfalls": [
    "Comparing K-Means vs DBSCAN on curved moons using **`silhouette_score`** (`wrongly crowns K-Means even when visual accuracy is 50%!`).",
    "Claiming `'DBSCAN needs zero hyperparameters'` (`it drops K yet MUST tune ε & MinPts carefully!`).",
    "Using DBSCAN directly on sparse `100D` vectors without dimensionality reduction while expecting fast tree queries."
  ],
  "bestPractices": [
    "Plot 2D PCA / UMAP projections inspecting cluster shapes & outliers BEFORE picking K-Means vs DBSCAN.",
    "Never judge arbitrary curved DBSCAN shapes with Euclidean Silhouette (`inspect Adjusted Rand / DBCV / domain check`).",
    "Consider **DBSCAN outlier quarantine (`!= -1`) -> K-Means** cleanly when outliers poison retail means!"
  ],
  "hintPrompt": "Toggle all 3 Geometry Scenarios (`Concentric Rings`, `Outliers`, `Varying Density`) inside the Comparison Studio below and run Topic 10's pure-NumPy **Two-Moons + Outliers Showdown (`ARI` comparison)**!",
  "diagnosticQuestions": [
    {
      "id": "db10_d1",
      "scenario": "On concentric rings + 10% extreme outliers, K-Means `silhouette_score` reads `0.48` while cutting both rings in half, whereas DBSCAN (`perfect visual rings`) gets lower `0.32` Euclidean Silhouette! Why?",
      "options": [
        {
          "label": "A",
          "text": "Standard Euclidean **Silhouette** measures radial centroid compactness—penalizing hollow/curved rings while rewarding wrong convex Voronoi cuts! Use **DBCV** or external ground-truth **ARI** cleanly!"
        },
        {
          "label": "B",
          "text": "Because K-Means actually clustered concentric rings correctly"
        },
        {
          "label": "C",
          "text": "Because DBSCAN labels start at `1` instead of `0`"
        },
        {
          "label": "D",
          "text": "Because outliers increase K-Means Silhouette to 1.0"
        }
      ],
      "correct": "A",
      "explanation": "Silhouette implicitly favors convex spherical shapes (`mismatch on rings/moons`)."
    },
    {
      "id": "db10_d2",
      "scenario": "You must cluster **500,000 30-dimensional customer embeddings** into 5 tiers containing mixed tight & diffuse spreads, plus real-time `<1ms` assignment of new incoming users. Better pick?",
      "options": [
        {
          "label": "A",
          "text": "**Scaled K-Means (`or MiniBatchKMeans`)** — thrives in 30D multi-density spreads with instant `O(K·d)` `.predict()` (`or HDBSCAN if curved density matters`)"
        },
        {
          "label": "B",
          "text": "Fixed global-`ε` DBSCAN directly in 30D (`KD-Tree slows to O(N^2) & fixed ε breaks varying density!`)"
        },
        {
          "label": "C",
          "text": "K-Means without `StandardScaler`"
        },
        {
          "label": "D",
          "text": "Single-Linkage Dendrogram (`O(N^3)` crashes 500k!)"
        }
      ],
      "correct": "A",
      "explanation": "K-Means scales seamlessly to big high-D spherical/multi-density tasks with fast online prediction."
    }
  ],
  "labFileName": "dbscan_vs_k_means_lab.py",
  "teacherNote": "Never treat `DBSCAN vs K-Means` as a beauty contest! Know exact strengths geometrically: DBSCAN rules **low/mid-D arbitrary shapes + outlier rejection + unknown K**; K-Means rules **large/high-D spherical cohorts + varying density spreads + instant `.predict()`**!"
};

export default function Topic10() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
