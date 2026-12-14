import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic3_files/k_means_algorithm_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "K-Means algorithm",
  "badgeCategory": "Core Algorithm • Lloyd's Iterative Assign–Update Loop",
  "heroSummary": "Lloyd's K-Means algorithm partitions unlabeled data into K cohesive clusters by alternating two crisp geometric steps from initial seeds—(1) Assign every point to its closest centroid, then (2) Move every centroid to its cluster's arithmetic mean—monotonically driving Inertia down until assignments stabilize.",
  "kpis": [
    {
      "label": "Step Sequence",
      "value": "Init → [Assign ↔ Update]",
      "sub": "Coordinate-descent EM loop"
    },
    {
      "label": "Time Complexity",
      "value": "O(I · K · N · d)",
      "sub": "Ultra-fast linear in N!"
    },
    {
      "label": "Guarantee",
      "value": "Always Converges Finely",
      "sub": "WCSS never goes UP"
    },
    {
      "label": "Caution",
      "value": "Converges to Local Min",
      "sub": "Needs n_init restarts / ++"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the K-Means (Lloyd's) Algorithm?",
      "body": "K-Means is an iterative centroid-based partitioning algorithm: pick `K`, place K initial centroids (`μ_1..μ_K`), repeat alternating Assignment (nearest centroid) and Update (recompute cluster mean) until centroids stop moving or max iterations hit."
    },
    {
      "heading": "Why Is K-Means So Popular Across Data Science Pipelines?",
      "body": "Exhaustively checking all `K^N` possible partitions of N points is NP-Hard (`impossible even for N=50`). Lloyd's greedy alternating heuristic runs in linear `O(I · K · N · d)` time, scaling easily to hundreds of thousands of rows in milliseconds!"
    },
    {
      "heading": "How Does WCSS Prove Guaranteed Finite Convergence?",
      "body": "1) The Assignment step strictly lowers or preserves WCSS (`fixing centroids, choosing nearest point minimizes distance²`). 2) The Update step strictly lowers or preserves WCSS (`fixing assignments, the arithmetic mean uniquely minimizes sum of squared errors`). Since finite partitions exist (`<= K^N`), the loop MUST terminate!"
    },
    {
      "heading": "When Does Standard K-Means Perform Best vs Struggle?",
      "body": "K-Means excels on roughly equal-sized spherical numeric blobs (`StandardScaler` applied) with moderate K (`2..50`). It struggles on crescent shapes, nested rings, wildly differing cluster densities/sizes, and severe outliers unless transformed."
    }
  ],
  "metaphors": [
    {
      "icon": "🚒",
      "title": "Placing K Fire Stations Across Barrackpore",
      "text": "1) Drop K temporary fire trucks on the map. 2) Every house calls the CLOSEST truck (Assign). 3) Move each truck to the average geographic center of its assigned houses (Update). Repeat until trucks settle!"
    },
    {
      "icon": "🪜",
      "title": "Always Walking Downhill on a Finite Staircase",
      "text": "Because Assign NEVER increases WCSS and Update NEVER increases WCSS, K-Means steps strictly downward over finite partitions—zero infinite loops possible!"
    },
    {
      "icon": "🏔️",
      "title": "Local Valley vs Global Lowest Valley",
      "text": "Walking downhill guarantees reaching *a* valley floor—not always the deepest mountain canyon globally! That is why `n_init=10` starts multiple hikes cleanly!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Algorithm Property",
      "Lloyd's Standard K-Means",
      "MiniBatchKMeans",
      "Hierarchical Clustering"
    ],
    "rows": [
      [
        "Time Complexity",
        "O(I · K · N · d)",
        "O(I · K · b · d) batch b << N",
        "O(N² log N) or O(N³)"
      ],
      [
        "Memory Footprint",
        "O(N·d + K·d)",
        "Tiny mini-batches only",
        "O(N²) pairwise matrix!"
      ],
      [
        "Scales to 1,000,000 Rows?",
        "Smoothly (few seconds)",
        "Blazing (<0.5 sec)",
        "Crashes RAM (`10^12` pairs!)"
      ],
      [
        "Needs `K` Upfront?",
        "Yes (`n_clusters=K`)",
        "Yes (`n_clusters=K`)",
        "Optional—cut dendrogram later"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Lloyd's Algorithm",
      "definition": "Classic iterative batch Assign–Update algorithm universally called 'K-Means'.",
      "relevance": "Default `'lloyd'` algorithm in `sklearn.cluster.KMeans`."
    },
    {
      "term": "Coordinate Descent / Hard EM",
      "definition": "Optimizing cluster assignments `z_i` while holding centroids `μ` fixed, then optimizing `μ` holding `z_i` fixed.",
      "relevance": "Guarantees monotonic objective decrease."
    },
    {
      "term": "NP-Hard Global Problem",
      "definition": "Finding exact globally minimal WCSS across all `K^N` partitions in general `d>=2` space.",
      "relevance": "Justifies fast heuristic restarts (`K-Means++` + `n_init`)."
    },
    {
      "term": "Inertia (`inertia_`)",
      "definition": "Total final Within-Cluster Sum of Squares stored after fitting in sklearn.",
      "relevance": "Used both across restarts (`pick lowest inertia_`) and Elbow plots."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Complete K-Means Objective J",
      "equation": "min_{C, μ}  J(C, μ) = Σ_{k=1..K} Σ_{x_i ∈ C_k} || x_i − μ_k ||²",
      "notes": "Total intra-cluster squared Euclidean error across all K groups."
    },
    {
      "name": "Step A — Exact Assignment Update",
      "equation": "c(i) ← argmin_{k ∈ 1..K} || x_i − μ_k ||²",
      "notes": "Holding centroids μ fixed, picks minimum distance² per sample."
    },
    {
      "name": "Step B — Exact Centroid Update",
      "equation": "μ_k ← (1 / |C_k|) Σ_{x_i ∈ C_k} x_i",
      "notes": "Holding assignments c(i) fixed, sets μ_k to arithmetic cluster mean."
    },
    {
      "name": "Linear Scalability Big-O",
      "equation": "Runtime ≈ O( Iterations × K × N × d )",
      "notes": "Unlike O(N²) Hierarchical matrices, K-Means scales strictly linearly with dataset size N!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Logistics",
      "title": "Placing 4 Dark-Store Hubs Across Customer Pincodes",
      "detail": "Scaling to 85,000 deliveries cleanly in `0.3s` via K-Means `O(I·K·N·d)` minimized squared travel distances directly."
    },
    {
      "location": "Barrackpore Coaching Assessment",
      "title": "Watching `inertia_` Drop Every Half-Step",
      "detail": "Logging `inertia` right after `Assign` and right after `Update` proves both steps never push WCSS upward."
    },
    {
      "location": "Jadavpur Satellite Image Compression",
      "title": "Using `MiniBatchKMeans` on 2,000,000 Pixels",
      "detail": "Switching to batch size `b=1024` reduced quantization runtime 12× while matching batch inertia within `0.8%`."
    },
    {
      "location": "Ichapur Multi-Restart Stabilization",
      "title": "Running `n_init=10` to Avoid Unlucky Local Traps",
      "detail": "Out of 10 random restarts, 8 reached optimal WCSS=18.4 while 2 trapped at WCSS=44.2—automatically returning the `18.4` winner!"
    }
  ],
  "pitfalls": [
    "Thinking K-Means updates centroids AFTER every single point (sequential online update vs batch Lloyd update where ALL points assign first!).",
    "Assuming K-Means guarantees finding the **global** minimum WCSS—it guarantees **local** convergence only!",
    "Setting `K > N` (throws `ValueError: n_samples < n_clusters`).",
    "Leaving strings/NaNs or unscaled mixed units inside `X`."
  ],
  "bestPractices": [
    "Always pass `init='k-means++'`, `n_init='auto'` (or `10`), and explicit `random_state=42` in `sklearn.cluster.KMeans`.",
    "Standardize columns with `StandardScaler` first.",
    "Inspect convergence iterations (`model.n_iter_`)—typical clean datasets converge in 5–25 loops!",
    "Explore each sub-step deeply across Topics 4–12 (Centroids, Choosing K, Init, Assign, Update, Convergence, WCSS, Elbow, Interpretation)."
  ],
  "hintPrompt": "Notice the critical distinction: K-Means guarantees finite **convergence** in minimal steps (`WCSS` drops every turn), so why do we STILL need `K-Means++` and multiple restarts (`n_init=10`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Order the exact 4 stages of Lloyd's batch K-Means clustering correctly:",
      "options": [
        {
          "label": "A",
          "text": "1) Choose K & place initial centroids -> 2) Assign every point to nearest centroid -> 3) Recompute cluster means -> 4) Repeat 2–3 until convergence"
        },
        {
          "label": "B",
          "text": "1) Compute means first -> 2) Drop outliers -> 3) Run Gradient Descent -> 4) Assign labels"
        },
        {
          "label": "C",
          "text": "1) Sort all points -> 2) Assign one point and move centroid immediately before next point"
        },
        {
          "label": "D",
          "text": "1) Run PCA -> 2) Build Dendrogram -> 3) Take accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Standard K-Means runs batch assignment across all N points before batch updating all K means."
    },
    {
      "id": 2,
      "scenario": "Which big-O time profile explains why `K-Means` handles `N = 500,000` points cleanly where `Agglomerative Hierarchical` clustering runs out of memory?",
      "options": [
        {
          "label": "A",
          "text": "K-Means scales linearly in N (`O(I · K · N · d)`), whereas Agglomerative builds `O(N²)` pairwise distance tables!"
        },
        {
          "label": "B",
          "text": "K-Means runs in `O(1)` time"
        },
        {
          "label": "C",
          "text": "K-Means skips distance computation"
        },
        {
          "label": "D",
          "text": "Hierarchical needs target y"
        }
      ],
      "correct": "A",
      "explanation": "Linear `O(N)` scaling avoids `500,000²` distance matrices cleanly."
    }
  ],
  "labFileName": "k_means_algorithm_lab.py",
  "teacherNote": "Have Swadeep compare the Fire-Station analogy on the board: Step 1 Assign (`Wait—houses pick closest station!`), Step 2 Update (`Truck moves to average house coordinates!`). Never move trucks mid-house-count in standard Lloyd's!"
};

const Topic3 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic3;
