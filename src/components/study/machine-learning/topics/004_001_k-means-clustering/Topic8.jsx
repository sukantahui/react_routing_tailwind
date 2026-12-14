import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic8_files/centroid_update_step_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Centroid update step",
  "badgeCategory": "Iteration Gear 2 • M-Step Arithmetic Mean Recalculation & WCSS Drop",
  "heroSummary": "Once the Assignment Step stabilizes cluster sets `C_1..C_K`, the Centroid Update Step (M-step) relocates every centroid `μ_k` to the exact coordinate-wise arithmetic mean of its assigned points—proving mathematically to minimize intra-cluster variance cleanly.",
  "kpis": [
    {
      "label": "Update Equation",
      "value": "μ_k ← (1/|C_k|) Σ x_i",
      "sub": "Coordinate-wise arithmetic mean"
    },
    {
      "label": "Complexity",
      "value": "O(N · d)",
      "sub": "Even faster than Assignment!"
    },
    {
      "label": "Energy Drop",
      "value": "Strictly Minimizes WCSS",
      "sub": "Unique calculus minimum"
    },
    {
      "label": "Empty Guard",
      "value": "Relocate Worst Outlier",
      "sub": "When |C_k| == 0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Centroid Update Step?",
      "body": "Holding cluster membership assignments `C_1..C_K` constant, the Update step recalculates each cluster centroid `μ_k` by summing all member vectors inside `C_k` and dividing by count `|C_k|` (`separately across every feature column j = 1..d`)."
    },
    {
      "heading": "Why Does Replacing Each Centroid With Its Mean Strictly Reduce WCSS?",
      "body": "Holding points fixed inside `C_k`, `Σ_{x ∈ C_k} ||x − c||²` is a smooth upward parabola with exact global minimum strictly at `c = mean(C_k)`. Whenever the old centroid wasn't already at that exact mean, moving `μ_k` to `mean(C_k)` drops WCSS strictly!"
    },
    {
      "heading": "How Do Batch Mean Updates Compare With Online Sequential Mean Updates?",
      "body": "Batch Lloyd sums ALL points inside `C_k` once (`O(N·d)`). `MiniBatchKMeans` updates centroids gradually across random batches `B` using learning rate `η = 1 / counts[k]`, trading minor oscillation noise for blistering speed on millions of samples."
    },
    {
      "heading": "When Does Centroid Update Produce Zero Movement (Stopping Criterion)?",
      "body": "If assignments didn't change from the previous iteration (or if `||μ_new − μ_old|| < tol`), `mean(C_k)` equals the exact previous centroid—proving local convergence and terminating K-Means cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "📍",
      "title": "Moving Each Pizza Shop to the Center of Its Subscribers",
      "text": "Once neighborhoods locked into East, Central, and West delivery zones, each store physically shifts right to the average street block of its current subscribers—slashing total scooter delivery distances!"
    },
    {
      "icon": "⚖️",
      "title": "Gravity Pulls Each Pin Into Center of Mass",
      "text": "Every cluster point pulls on its centroid linearly like springs; the centroid settles cleanly right at force equilibrium (`Mean`)!"
    },
    {
      "icon": "💧",
      "title": "Empty Bucket Recovery",
      "text": "If a cluster somehow captures `0` points (`|C_k| = 0`), don't divide by `0`—drop that empty bucket right on top of the single unhappiest faraway data point!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Cluster ID",
      "Assigned Members After Step 7",
      "Coordinate Sum",
      "New Updated Centroid μ_k",
      "Old vs New WCSS"
    ],
    "rows": [
      [
        "C0",
        "`(1.0, 1.0), (1.5, 2.0), (2.0, 1.0)`",
        "`(4.5, 4.0)`",
        "`(4.5/3, 4.0/3) = (1.50, 1.33)`",
        "Drops strictly unless unchanged!"
      ],
      [
        "C1",
        "`(4.5, 5.0), (6.0, 7.0)`",
        "`(10.5, 12.0)`",
        "`(5.25, 6.00)`",
        "Moves cleanly to midpoint!"
      ],
      [
        "C2 (Empty Case!)",
        "`[] (0 members)`",
        "`N/A`",
        "Rescue: move onto max-error point `x*`",
        "Avoids `0/0` crash cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Maximization Step (M-Step)",
      "definition": "Expectation-Maximization parallel updating model parameters (`μ_k`) given fixed latent assignments.",
      "relevance": "Pairs cleanly with Hard E-Step (Assignment)."
    },
    {
      "term": "Spring-Equilibrium Center",
      "definition": "Where vector residuals `Σ(x_i − μ_k)` cancel strictly to `[0, 0, ..., 0]`.",
      "relevance": "Geometric intuition for mean update."
    },
    {
      "term": "Batch Centroid Shift `||Δμ||`",
      "definition": "Euclidean movement distance of centroids between iteration `t` and `t+1`.",
      "relevance": "Checked against `tol = 1e-4` convergence floor."
    },
    {
      "term": "Streaming Decay Weight (`η = 1/n_k`)",
      "definition": "Step size used in `MiniBatchKMeans` weighting old center vs new batch mean safely as cumulative counts grow.",
      "relevance": "Prevents erratic jitter while converging smoothly."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Exact Centroid Update Equation",
      "equation": "μ_k^{(t+1)} = (1 / |C_k^{(t)}|) Σ_{x_i ∈ C_k^{(t)}} x_i   for k = 1 .. K",
      "notes": "O(N·d) cost—notice no `K` factor inside loop since every point sits in strictly one cluster!"
    },
    {
      "name": "Exact Step-Wise WCSS Reduction Identity",
      "equation": "Σ_{x∈C} ||x − μ_old||²  −  Σ_{x∈C} ||x − μ_new||²  =  |C| · ||μ_new − μ_old||²  ≥  0",
      "notes": "Stunning identity: moving a centroid of `m` points by shift `δ` reduces WCSS by EXACT `m · ||δ||²`!"
    },
    {
      "name": "Shift Tolerance Check",
      "equation": "Converged  if  Σ_{k=1..K} || μ_k^{(t+1)} − μ_k^{(t)} ||²  <  tol",
      "notes": "Default `tol = 1e-4` scaled by feature variance in sklearn."
    },
    {
      "name": "Mini-Batch Running Centroid Update",
      "equation": "v_k += |B_k| ,   μ_k ← (1 − η) μ_k + η · mean(B_k)   where η = |B_k| / v_k",
      "notes": "Exact weighted running mean formula used in `MiniBatchKMeans`."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Delivery Hub Re-centering",
      "title": "Measuring Exact `|C| · ||δ||²` WCSS Drop!",
      "detail": "Moving a 20-customer hub by `δ = 1.5 km` directly dropped cluster WCSS by exact `20 × 2.25 = 45.0 km²` verified numerically in Python!"
    },
    {
      "location": "Kolkata Tuition Cohort Update",
      "title": "Why 3D/10D Features Update Coordinate-by-Coordinate",
      "detail": "Whether clustering 2 columns or 50 continuous attributes, each dimension averages independently `(col_sum / cluster_count)`."
    },
    {
      "location": "Jadavpur Empty-Seed Recovery",
      "title": "Rescuing a Far Initial Seed",
      "detail": "When manual seed `(99, 99)` caught `0` points, our empty-cluster guard prevented `ZeroDivisionError` and snapped cleanly onto the farthest point."
    },
    {
      "location": "Shyamnagar Mini-Batch Live Stream",
      "title": "Continuous Rolling Update via `MiniBatchKMeans.partial_fit()`",
      "detail": "Updated segment centers daily on new order batches without loading 6 months of historic raw logs into RAM."
    }
  ],
  "pitfalls": [
    "Dividing by total `N` instead of dividing strictly by cluster size `|C_k|`!",
    "Modifying centroids mid-loop BEFORE finishing other clusters (`okay in update since clusters are disjoint, NOT okay during assignment!`—still keep code cleanly separated).",
    "Forgetting `len(members) == 0` ZeroDivisionError protection in custom Python scripts.",
    "Applying arithmetic mean update when using L1 Manhattan distances (`requires Median update instead!`)."
  ],
  "bestPractices": [
    "Confirm `(sum of cluster sizes |C_1| + ... + |C_K|) == N` before dividing means cleanly.",
    "Double-check the Parallel Axis Theorem drop: `WCSS_before_update − WCSS_after_update == Σ |C_k| · ||μ_new − μ_old||²`!",
    "Use `MiniBatchKMeans` (`batch_size=1024`) cleanly whenever `N > 100,000` makes full batch sweeps slow.",
    "Monitor centroid movement `||μ_new − μ_old||` per iteration to confirm clean smooth convergence."
  ],
  "hintPrompt": "Check this magical exact formula: if a cluster of `25` points shifts its centroid by Euclidean distance `2.0` during Update Step 8, by how much MUST WCSS drop immediately—without even touching the 25 individual points?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "After Assignment, Cluster `C1` contains `[ (2, 8), (4, 6), (6, 10) ]`, shifting old centroid `μ_old = (2, 6)` to its new arithmetic mean. Compute `μ_new`.",
      "options": [
        {
          "label": "A",
          "text": "`(4.0, 8.0)` (`12/3 = 4.0`, `24/3 = 8.0`)"
        },
        {
          "label": "B",
          "text": "`(3.0, 7.0)`"
        },
        {
          "label": "C",
          "text": "`(12.0, 24.0)`"
        },
        {
          "label": "D",
          "text": "`(4.0, 6.0)`"
        }
      ],
      "correct": "A",
      "explanation": "X mean = (2+4+6)/3 = 4.0; Y mean = (8+6+10)/3 = 8.0."
    },
    {
      "id": 2,
      "scenario": "By the Parallel Axis / Steiner identity `ΔWCSS = |C| · ||μ_new − μ_old||²`, shifting a `10`-point cluster centroid from `(2, 6)` to `(5, 10)` (distance `5`) reduces WCSS by how much cleanly?",
      "options": [
        {
          "label": "A",
          "text": "`10 × 25 = 250.0` exact!"
        },
        {
          "label": "B",
          "text": "`10 × 5 = 50.0`"
        },
        {
          "label": "C",
          "text": "`25.0`"
        },
        {
          "label": "D",
          "text": "Increases WCSS by 250"
        }
      ],
      "correct": "A",
      "explanation": "Shift squared `δ² = 3² + 4² = 25` multiplied by cluster count `10` equals exact `250.0` reduction!"
    }
  ],
  "labFileName": "centroid_update_step_lab.py",
  "teacherNote": "Show Sachin and Tuhina the **Zero-Residual Force Equilibrium Check**: after computing any centroid `μ_k`, subtract `μ_k` from each member—if deviations don't cancel strictly to `(0, 0)`, re-check your arithmetic!"
};

const Topic8 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic8;
