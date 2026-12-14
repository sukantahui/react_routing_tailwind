import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic10_files/within_cluster_variation_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Within-cluster variation",
  "badgeCategory": "Objective Function • WCSS (Inertia), BCSS & Variance Explained Ratio",
  "heroSummary": "Within-Cluster Variation—quantified as **Within-Cluster Sum of Squares (WCSS)** or **`inertia_`**—sums the squared Euclidean distance from every point to its own cluster centroid, acting simultaneously as K-Means' optimization loss AND the vertical Y-axis of Elbow curves.",
  "kpis": [
    {
      "label": "Loss Formula",
      "value": "Σ_k Σ_{x∈C_k} ||x − μ_k||²",
      "sub": "Sum of intra-cluster SSEs"
    },
    {
      "label": "Sklearn Name",
      "value": "model.inertia_",
      "sub": "Negative of `.score(X)`"
    },
    {
      "label": "ANOVA Conservation",
      "value": "TSS = WCSS + BCSS",
      "sub": "Explained variance = BCSS/TSS"
    },
    {
      "label": "Extreme Bounds",
      "value": "WCSS(K=N)=0 | WCSS(K=1)=TSS",
      "sub": "Shrinks monotonically in K"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Within-Cluster Variation (WCSS / Inertia)?",
      "body": "WCSS measures how tightly clustered observations pack around their centroids: sum squared distances `(x - μ_k)²` across every member inside Cluster `k` (`cluster SSE_k`), then sum `SSE_1 + SSE_2 + ... + SSE_K`."
    },
    {
      "heading": "Why Is WCSS Also Called 'Inertia' and Why Does It Shrink Every Time K Grows?",
      "body": "Borrowing physics moment-of-inertia `Σ m·r²` around center of mass, WCSS acts identically (`unit weights m=1`). Adding another centroid lets borderline points shift strictly closer (`or stay equal`), guaranteeing `WCSS(K+1) <= WCSS(K)` down to `0.0` at `K=N`."
    },
    {
      "heading": "How Do We Compute Exact WCSS & Variance Explained (%)?",
      "body": "Calculate `TSS = Σ ||x_i − μ_global||²`. After K-Means finishes, `WCSS = km.inertia_`, giving Inter-Cluster `BCSS = TSS − WCSS`, and **`% Variance Explained = (BCSS / TSS) × 100%`** (similar intuition to `R²` in clustering!)."
    },
    {
      "heading": "When Can Raw WCSS Be Deceiving Across Different Runs?",
      "body": "NEVER compare raw WCSS across unscaled vs scaled feature sets (`scaling changes units from ₹10^9 to unit Z-scores!`) OR across two datasets of unequal sample sizes `N` (`100` vs `10,000` -> normalize by N to check RMS cluster radius `√(WCSS / N)`!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🌀",
      "title": "Physics Moment of Inertia `I = Σ r²`",
      "text": "Points spinning close to their cluster center hold tiny inertia (`tight compact clusters`); scattered stragglers far from center multiply squared inertia rapidly!"
    },
    {
      "icon": "🥧",
      "title": "Fixed Cake: Intra vs Inter Variance (`TSS = WCSS + BCSS`)",
      "text": "Think of Total Spread `TSS` as 100% of a pie: pushing Within-Cluster slice `WCSS` down to 12% automatically pushes Between-Cluster separation `BCSS` up to 88%!"
    },
    {
      "icon": "📏",
      "title": "Check Mean Squared Radius (`WCSS / N`) Across Datasets",
      "text": "Just like `SSE` grows with `N`, dividing `WCSS / N` turns total sum into average squared cluster radius—comparable across small vs large batches!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Quantity",
      "Formula",
      "Value at K = 1",
      "Value at K = N (Exact Distinct Pts)"
    ],
    "rows": [
      [
        "WCSS (`Inertia`)",
        "Σ_k Σ_{x ∈ C_k} ||x − μ_k||²",
        "Equals TSS (maximum!)",
        "0.0 (every point owns centroid)"
      ],
      [
        "BCSS (Between-Cluster)",
        "Σ_k |C_k| · ||μ_k − μ_global||²",
        "0.0 (no separation!)",
        "Equals TSS"
      ],
      [
        "TSS (Total Fixed Spread)",
        "Σ_{i=1..N} ||x_i − μ_global||²",
        "TSS (invariant)",
        "TSS (invariant)"
      ],
      [
        "Variance Explained %",
        "BCSS / TSS = 1 − (WCSS / TSS)",
        "0.0%",
        "100.0%"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "WCSS (`Within-Cluster Sum of Squares`)",
      "definition": "Total intra-cluster squared Euclidean error minimized by K-Means.",
      "relevance": "Synonym for `Inertia` and `SSE`."
    },
    {
      "term": "BCSS (`Between-Cluster Sum of Squares`)",
      "definition": "Weighted sum of squared distances from cluster centroids `μ_k` to global dataset center `μ_global`.",
      "relevance": "Measures inter-cluster separation."
    },
    {
      "term": "Explained Variance Ratio (`BCSS / TSS`)",
      "definition": "Fraction of total dataset dispersion captured by K cluster centers (`1 - WCSS/TSS`).",
      "relevance": "Clustering analog to `R²` (`aim for clean diminishing-returns gain e.g. 80–90%`)."
    },
    {
      "term": "Per-Sample RMS Distance",
      "definition": "`√(WCSS / N)` — average root-mean-square distance of points from their assigned centroids.",
      "relevance": "Unit-interpretable compactness metric independent of N."
    }
  ],
  "studioMode": "elbow",
  "formulas": [
    {
      "name": "Exact WCSS (`Inertia`)",
      "equation": "WCSS = Σ_{k=1..K} Σ_{x_i ∈ C_k} || x_i − μ_k ||²",
      "notes": "Matches `kmeans.inertia_` in scikit-learn identically."
    },
    {
      "name": "1D Variance Shortcut Per Cluster",
      "equation": "For Cluster C_k of size m:  SSE_k = m · var(C_k, ddof=0) = Σ x² − m · μ_k²",
      "notes": "Rapid computational formula for hand verification!"
    },
    {
      "name": "Variance Decomposition (ANOVA Identity)",
      "equation": "TSS = WCSS + BCSS   ⇒   % Variance Explained = (1 − WCSS / TSS) × 100%",
      "notes": "Exact identity across arbitrary dimensions d!"
    },
    {
      "name": "Root-Mean-Square Intra-Cluster Radius",
      "equation": "RMS Radius = √( WCSS / N )",
      "notes": "Tells typical distance from a member to its assigned prototype."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Cohort",
      "title": "Tracking Variance Explained (`0% -> 58% -> 93%`) Across K",
      "detail": "At `K=1` explained variance was `0%`; at `K=2` jumped to `58%`; at `K=3` hit `93.1%` (`WCSS=18.4` out of `TSS=268.4`)—proving 3 centroids captured almost all data spread!"
    },
    {
      "location": "Kolkata Scale-Unit Bug Audit",
      "title": "Comparing WCSS Before vs After `StandardScaler`",
      "detail": "Raw Rupee data printed `inertia = 1.4 × 10^10` while scaled printed `42.6`—never judge unscaled vs scaled runs by comparing raw `inertia_` magnitude!"
    },
    {
      "location": "Jadavpur Outlier Distortion Audit",
      "title": "2 Extreme Rows Accounting for 65% of Total WCSS",
      "detail": "Inspecting per-point `(x - μ)²` contributions pinpointed two corrupted negative sensor glitches blowing up inertia."
    },
    {
      "location": "Shyamnagar Fleet Hub Radius",
      "title": "Translating `WCSS = 450 km²` Across 50 Deliveries Into `3.0 km` RMS Radius",
      "detail": "Computing `√(450/50) = 3.0 km` explained average travel radius clearly to depot managers!"
    }
  ],
  "pitfalls": [
    "Summing raw linear Euclidean distances (`Σ ||x - μ||`) instead of SQUARED distances (`Σ ||x - μ||²`) when computing `WCSS`!",
    "Comparing `inertia_` numerically across unscaled data (`₹`) vs `StandardScaler()` normalized data (`units mismatch!`).",
    "Forgetting that multiplying cluster size `m` by squared shift gives exact cluster SSE via `m · variance(ddof=0)`.",
    "Picking `K` strictly by minimum WCSS (`always chooses K = N -> WCSS = 0`)."
  ],
  "bestPractices": [
    "Compute **Variance Explained (`BCSS / TSS`)** alongside raw `WCSS` so stakeholders see `'89% structure captured with just 3 groups'`!",
    "Divide `WCSS` by `N` (`√(WCSS / N)`) when checking cluster radius stability across samples of different sizes.",
    "Inspect per-cluster `SSE_k` individually so one giant messy cluster isn't disguised inside aggregate sum.",
    "Use WCSS trajectories across `K = 1..10` directly inside Topic 11 (**Elbow Method**)!"
  ],
  "hintPrompt": "Why MUST `WCSS` strictly decrease (or stay constant) whenever you increment `K -> K + 1` on any fixed dataset `X`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "1D dataset has 2 clusters: `C1 = [2, 4, 6]` (`μ_1 = 4`) and `C2 = [10, 12]` (`μ_2 = 11`). Compute total `WCSS` (`Inertia`).",
      "options": [
        {
          "label": "A",
          "text": "`SSE_1 + SSE_2 = (4+0+4) + (1+1) = 8 + 2 = 10.0`"
        },
        {
          "label": "B",
          "text": "`2 + 0 + 2 + 1 + 1 = 6.0` (forgot squaring!)"
        },
        {
          "label": "C",
          "text": "`(4-11)² = 49.0`"
        },
        {
          "label": "D",
          "text": "`10 / 5 = 2.0`"
        }
      ],
      "correct": "A",
      "explanation": "Square each deviation from its cluster centroid: `(2-4)²+(4-4)²+(6-4)² = 8`, `(10-11)²+(12-11)² = 2`, total `WCSS = 10.0`."
    },
    {
      "id": 2,
      "scenario": "If Total Sum of Squares (`TSS`) of dataset `X` equals `250.0` and `K=3` finishes with `inertia_ (WCSS) = 25.0`, compute `BCSS` and `% Variance Explained`.",
      "options": [
        {
          "label": "A",
          "text": "`BCSS = 225.0`, `% Variance Explained = 90.0%` (`225 / 250`)"
        },
        {
          "label": "B",
          "text": "`BCSS = 25.0`, `Explained = 10.0%`"
        },
        {
          "label": "C",
          "text": "`BCSS = 275.0`"
        },
        {
          "label": "D",
          "text": "Cannot know without labels `y`"
        }
      ],
      "correct": "A",
      "explanation": "TSS = WCSS + BCSS -> BCSS = 250 - 25 = 225 -> 225/250 = 90.0% variance captured!"
    }
  ],
  "labFileName": "within_cluster_variation_lab.py",
  "teacherNote": "Show Debangshu the handy Python identity: `np.sum(np.min(km.transform(X)**2, axis=1))` equals **`km.inertia_`** to the last decimal—great for finding which exact points inside a cluster carry the highest outlier inertia!"
};

const Topic10 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic10;
