import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic7_files/assignment_step_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Assignment step",
  "badgeCategory": "Iteration Gear 1 • Voronoi Closest-Centroid Labeling",
  "heroSummary": "During the Assignment Step (E-step), K-Means freezes all K centroids `μ_1 .. μ_K` temporarily and computes pairwise squared distances from every data point `x_i` to every centroid—assigning `x_i` strictly to its nearest cluster index `argmin_k ||x_i − μ_k||²` and lowering WCSS.",
  "kpis": [
    {
      "label": "Rule",
      "value": "argmin_k ||x_i − μ_k||²",
      "sub": "Nearest fixed centroid wins"
    },
    {
      "label": "Cost / Step",
      "value": "O(N · K · d)",
      "sub": "Vectorized distance scan"
    },
    {
      "label": "Geometry",
      "value": "Voronoi Partitions",
      "sub": "Bisecting flat half-planes"
    },
    {
      "label": "Energy Property",
      "value": "WCSS_after ≤ WCSS_before",
      "sub": "Strictly non-increasing"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens in the Assignment Step?",
      "body": "With centroids `(μ_1 .. μ_K)` held completely motionless, every single data observation `x_i (i=1..N)` evaluates distances to all K centers and takes integer cluster label `c(i) = argmin_k ||x_i − μ_k||²`."
    },
    {
      "heading": "Why Must Centroids Stay Frozen Until ALL N Points Are Assigned?",
      "body": "In batch Lloyd's K-Means, delaying centroid updates until ALL N points choose guarantees deterministic invariance to row ordering (`shuffling X_train rows produces identical steps!`), cleanly cutting WCSS globally."
    },
    {
      "heading": "How Does Geometry Slice Space During Assignment?",
      "body": "Assigning points to whichever centroid sits closest partitions feature space along exact perpendicular bisector lines between pairs of centroids—creating convex polygonal Voronoi cells."
    },
    {
      "heading": "When Can Assignment Ties or Empty Clusters Happen?",
      "body": "If a query sits on exact distance parity (`||x − μ_1||² == ||x − μ_2||²`), break ties consistently by smallest index (`k=0`). If a poorly placed centroid attracts zero points (`0 members`), reassign it to the point with highest current squared error!"
    }
  ],
  "metaphors": [
    {
      "icon": "📮",
      "title": "Nearest Post Office Routing (Voronoi Zones)",
      "text": "Every citizen in Barrackpore checks distance to the 3 active post offices and drops mail strictly at whichever sits shortest—drawing straight border lines mid-way between neighboring post offices!"
    },
    {
      "icon": "🥶",
      "title": "Freeze Centroids Before Counting Houses!",
      "text": "Wait until EVERY student picks their nearest mentor room BEFORE moving desks—otherwise moving halfway splits students inconsistently by alphabetical roll order!"
    },
    {
      "icon": "⚡",
      "title": "Skip the √ Button in Hand Math",
      "text": "Comparing squared distances `13` vs `18` assigns cleanly to Cluster 1 without touching square roots!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Point x",
      "d²(x, μ₁=(1,1))",
      "d²(x, μ₂=(5,7))",
      "Assigned Cluster",
      "Contribution to WCSS"
    ],
    "rows": [
      [
        "P1 (1.5, 2.0)",
        "0.25 + 1.00 = 1.25",
        "12.25 + 25.0 = 37.25",
        "Cluster 1 (1.25 < 37.25)",
        "+1.25"
      ],
      [
        "P2 (3.0, 4.0)",
        "4.00 + 9.00 = 13.00",
        "4.00 + 9.00 = 13.00",
        "Exact Voronoi Tie -> Cluster 1",
        "+13.00"
      ],
      [
        "P3 (4.5, 5.0)",
        "12.25 + 16.0 = 28.25",
        "0.25 + 4.00 = 4.25",
        "Cluster 2 (4.25 < 28.25)",
        "+4.25"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Expectation Step (Hard E-Step)",
      "definition": "Optimization view fixing centroids `μ` and picking optimal discrete assignment `c(i)`.",
      "relevance": "Counterpart to M-Step (Centroid Update)."
    },
    {
      "term": "Perpendicular Bisector",
      "definition": "Hyperplane equidistant from `μ_a` and `μ_b`: points satisfying `||x−μ_a|| = ||x−μ_b||`.",
      "relevance": "Defines exact linear boundary dividing Cluster a from Cluster b."
    },
    {
      "term": "Row-Order Invariance",
      "definition": "Same final cluster memberships regardless of training row shuffle inside batch Assignment.",
      "relevance": "Contrast with sequential/online K-Means."
    },
    {
      "term": "Empty Cluster Rescue",
      "definition": "Relocating an unchosen centroid onto the farthest worst-fit point (`max d²`) if `|C_k| == 0`.",
      "relevance": "Prevents `0/0` NaN division inside Update step."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Nearest-Centroid Assignment Law",
      "equation": "c(i) = argmin_{k ∈ 1..K} Σ_{j=1..d} ( x_{i, j} − μ_{k, j} )²",
      "notes": "Evaluated cleanly across all `i = 1..N` holding centroids constant."
    },
    {
      "name": "Voronoi Linear Hyperplane Boundary",
      "equation": "2·(μ_b − μ_a)^T x  =  ||μ_b||² − ||μ_a||²",
      "notes": "Proves mathematically why K-Means decision boundaries between clusters are strictly flat straight hyperplanes!"
    },
    {
      "name": "Assignment WCSS Monotonic Proof",
      "equation": "Σ_i ||x_i − μ_{c_new(i)}||²  ≤  Σ_i ||x_i − μ_{c_old(i)}||²",
      "notes": "Since each point picks the minimum distance², total sum cannot rise!"
    },
    {
      "name": "Matrix Assignment Identity (Fast Code)",
      "equation": "D²_{i, k} = ||x_i||² + ||μ_k||² − 2 · x_i · μ_k^T   ⇒   labels = argmin_k D²",
      "notes": "Uses fast dot product avoiding slow Python double loops!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Delivery Dispatch",
      "title": "Live Voronoi Hub Zoning Across 400 Pin Codes",
      "detail": "Inspecting perpendicular bisectors cleanly showed riders precisely which road crossings flipped orders from Hub A to Hub B."
    },
    {
      "location": "Kolkata Student Coaching Check",
      "title": "Spotting Exact Midpoint Tie `(3, 4)` Between `(1, 1)` & `(5, 7)`",
      "detail": "Notice `(3, 4)` sits right on `(1+5)/2=3, (1+7)/2=4`! Breaking ties deterministically (`lowest index`) preserved exact repeatable runs."
    },
    {
      "location": "Shyamnagar Fast Vectorized Batch",
      "title": "Expanding `||x||² + ||μ||² − 2 x·μ` Boosted Speed 45×",
      "detail": "Using matrix norms instead of pure nested Python loops scored 50,000 rows in `8ms`!"
    },
    {
      "location": "Ichapur Empty-Cluster Catch",
      "title": "Rescuing a Bad Initial Seed From 0 Assignments",
      "detail": "Verified sklearn's rescue logic moving an unpicked seed directly to the worst outlier sample."
    }
  ],
  "pitfalls": [
    "Updating centroids immediately after assigning just ONE point (turns batch Lloyd into row-order-dependent sequential updates!).",
    "Taking square roots repeatedly when `Δx² + Δy²` already sorts cleanly.",
    "Dropping a point into multiple clusters (`overlapping assignment`) in standard crisp K-Means (`must assign strictly 1 nearest index!`).",
    "Crashing on `|C_k| == 0` when manually coding Lloyd's loop without an empty-cluster guard."
  ],
  "bestPractices": [
    "Keep centroids frozen cleanly throughout the entire `1..N` Assignment pass.",
    "Use `d² = Σ(x_j − μ_j)²` directly—compute WCSS inside the very same pass by adding `min(d²)`!",
    "Break exact ties deterministically by taking the smallest cluster index (`argmin` default).",
    "Always include an empty-cluster rescue check (`relocate to max d² point`) inside custom implementations."
  ],
  "hintPrompt": "Why did `(3.0, 4.0)` get identical distance² = `13.00` to BOTH `μ_1=(1, 1)` AND `μ_2=(5, 7)` in our comparison table?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Centroids are frozen at `μ_1 = (2, 2)` and `μ_2 = (8, 6)`. Assign query point `P(4, 3)` cleanly via squared Euclidean distance.",
      "options": [
        {
          "label": "A",
          "text": "Assign to Cluster 1 (`d₁² = 2² + 1² = 5` vs `d₂² = 4² + 3² = 25`)"
        },
        {
          "label": "B",
          "text": "Assign to Cluster 2 (`25 > 5`)"
        },
        {
          "label": "C",
          "text": "Exact tie"
        },
        {
          "label": "D",
          "text": "Wait until mean updates first"
        }
      ],
      "correct": "A",
      "explanation": "Squared distances `5 < 25` assign `P(4,3)` to `μ_1 = (2, 2)` and add `+5.0` to WCSS!"
    },
    {
      "id": 2,
      "scenario": "Why does `WCSS` NEVER increase immediately after running the Assignment step?",
      "options": [
        {
          "label": "A",
          "text": "Every single point switches centroid ONLY if its new squared distance `d_new² < d_old²`, strictly lowering or preserving the total sum!"
        },
        {
          "label": "B",
          "text": "Centroids double during assignment"
        },
        {
          "label": "C",
          "text": "Outliers get dropped automatically"
        },
        {
          "label": "D",
          "text": "Square roots shrink distances"
        }
      ],
      "correct": "A",
      "explanation": "Choosing `min_k` element-by-element cannot raise sum above existing values."
    }
  ],
  "labFileName": "assignment_step_lab.py",
  "teacherNote": "Have every student draw the perpendicular bisector `x + y = 4` between `(0,0)` and `(4,4)` once—seeing straight Voronoi walls visually explains IMMEDIATELY why K-Means struggles on concentric rings or curved crescents!"
};

const Topic7 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic7;
