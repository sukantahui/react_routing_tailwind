import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic2_files/similarity_and_distance_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Similarity and distance",
  "badgeCategory": "Geometry • Euclidean, Squared Distance, Manhattan, Cosine & Scaling",
  "heroSummary": "K-Means clustering relies completely on pairwise geometric distance to judge similarity: using Squared Euclidean distance `||x − μ||²` to pull cohesive spherical blobs together—and collapsing into 1D slices unless wide-scale features (`Income ₹`) are normalized beforehand.",
  "kpis": [
    {
      "label": "Standard Metric",
      "value": "Squared Euclidean",
      "sub": "Σ (x_j − μ_j)²"
    },
    {
      "label": "Why Skip √?",
      "value": "Preserves Nearest Rank!",
      "sub": "Matches variance centroid exact"
    },
    {
      "label": "Critical Preproc",
      "value": "Standard / MinMax Scale",
      "sub": "Stops ₹ crushing small units"
    },
    {
      "label": "Text Alternative",
      "value": "Cosine / Spherical KM",
      "sub": "Direction > doc length"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Similarity vs Distance in Clustering?",
      "body": "Distance `d(a, b) >= 0` measures dissimilarity (0 = identical points), whereas Similarity `s(a, b)` increases as objects resemble one another (e.g., `1 / (1 + d)` or Cosine similarity `cos θ ∈ [-1, 1]`). Standard K-Means minimizes Squared Euclidean distance strictly."
    },
    {
      "heading": "Why Must Squared Euclidean Be Paired With Mean Centroids — Not Manhattan?",
      "body": "Crucial mathematical theorem: the arithmetic **Mean** minimizes sum of **Squared Euclidean** errors `Σ||x - μ||²`! Using Manhattan L1 requires the **Median** (`K-Medians`), and arbitrary distances require **K-Medoids (`PAM`)** because arithmetic mean won't decrease L1 cost steadily!"
    },
    {
      "heading": "How Does Feature Scaling Transform K-Means Geometry?",
      "body": "If Customer Income spans `₹25k–₹85k` (`Δ=60,000`) while StoreVisits spans `2–12` (`Δ=10`), Income contributes `3,600,000,000` vs `100` inside `(Δ)²`! Standardizing `z = (x - μ)/σ` puts every coordinate onto comparable unit spread (`mean=0, var=1`)!"
    },
    {
      "heading": "When Should Cosine Similarity Replace Euclidean Distance?",
      "body": "On sparse TF-IDF documents where long articles and short tweets share the exact same topic angle despite massive vector-length differences, L2-normalizing rows (`||x||_2 = 1`) makes Euclidean ranking identical to Cosine Similarity!"
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Rupees Crushing Frequency Without Scaling",
      "text": "Comparing ₹1,000 income delta against 10 extra mall visits unscaled adds `1,000,000` vs `100`—K-Means literally stops noticing mall visits completely!"
    },
    {
      "icon": "🎯",
      "title": "Mean Minimizes Squares; Median Minimizes Absolutes",
      "text": "Just like in statistics: average (Mean) minimizes squared deviation (`K-Means`), whereas middle point (Median) minimizes absolute deviation (`K-Medians`)."
    },
    {
      "icon": "📐",
      "title": "L2-Normalize Turns Euclidean Into Cosine Angle!",
      "text": "Put every text vector onto a unit sphere (`||x||=1`): `||a - b||² = 2 − 2·cos(θ)`, so K-Means naturally clusters by topic angle automatically!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric / Distance",
      "Formula",
      "Optimal Center",
      "Ideal Data Domain"
    ],
    "rows": [
      [
        "Euclidean (L2) / Squared L2",
        "√Σ(x_i−y_i)²  or  Σ(x_i−y_i)²",
        "Arithmetic Mean (`K-Means`)",
        "Scaled continuous tabular features"
      ],
      [
        "Manhattan (L1)",
        "Σ |x_i − y_i|",
        "Coordinate Median (`K-Medians`)",
        "Outlier-heavy grid/city-block paths"
      ],
      [
        "Cosine Dissimilarity",
        "1 − (x·y)/(||x||·||y||)",
        "Unit-Normalized Mean (`Spherical KM`)",
        "Sparse high-dim TF-IDF documents"
      ],
      [
        "Hamming / Dissimilarity",
        "Count mismatched categories",
        "Mode (`K-Modes`)",
        "Pure nominal categories (`Color, City`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Squared Euclidean `d²`",
      "definition": "`Σ (x_j − μ_j)²` avoiding square root during assignment & defining WCSS.",
      "relevance": "Fastest exact ranking AND objective minimized cleanly by cluster means."
    },
    {
      "term": "Unit Normalization (`L2 Norm`)",
      "definition": "Scaling each sample vector horizontally (`x / ||x||_2`) onto unit radius sphere.",
      "relevance": "Makes standard sklearn `KMeans` act like Cosine-Similarity clustering!"
    },
    {
      "term": "Feature Standardization (`Z-Score`)",
      "definition": "Scaling each column vertically `(x − μ) / σ` across dataset rows.",
      "relevance": "Mandatory before K-Means on mixed-unit columns (`Age, Salary ₹`)."
    },
    {
      "term": "Mean-Sq Theorem",
      "definition": "Derivative of `Σ(x_i - c)²` w.r.t. `c` hits zero strictly at `c = (1/N) Σ x_i`.",
      "relevance": "Explains WHY K-Means uses arithmetic mean centroids!"
    }
  ],
  "studioMode": "distance",
  "formulas": [
    {
      "name": "Euclidean & Squared Euclidean",
      "equation": "d_2(x, μ) = √[ Σ_{j=1..d} (x_j − μ_j)² ]   ⇒   d_2² = Σ (x_j − μ_j)²",
      "notes": "Since √() is strictly increasing, argmin_k d_2 == argmin_k d_2²."
    },
    {
      "name": "Cosine vs Normalized Euclidean Identity",
      "equation": "For ||a||_2 = ||b||_2 = 1:   ||a − b||² = 2 · (1 − cos θ)",
      "notes": "Normalizing vectors transforms Cosine clustering straight into standard Euclidean K-Means!"
    },
    {
      "name": "StandardScaler (Z-Score) Column Transform",
      "equation": "x'_j = (x_j − mean_j) / std_j",
      "notes": "Centers every column at 0 with equal variance 1.0 before clustering."
    },
    {
      "name": "Inverse Distance Similarity",
      "equation": "Similarity(a, b) = 1 / (1 + d(a, b))  ∈  (0, 1]",
      "notes": "d = 0 yields similarity 1.0; huge d approaches similarity 0.0."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Retail Chain",
      "title": "Salary `₹` Swallowing Store Visit Frequency",
      "detail": "Rohan `(₹25k, 2 visits)` sat `1,000.05` units from frequent shopper Mahima `(₹26k, 12 visits)`, grouping heavy buyers incorrectly until `StandardScaler` dropped distance parity smoothly."
    },
    {
      "location": "Kolkata News Archive Clustering",
      "title": "Unit L2 Norm Makes Euclidean = Cosine",
      "detail": "Normalized TF-IDF vectors clustered long 2,000-word tech features cleanly with short 80-word tech briefs via `Normalizer(norm='l2') + KMeans`."
    },
    {
      "location": "Jadavpur GPS Geo-Clustering",
      "title": "Why Latitude/Longitude Need Haversine or Local Projection",
      "detail": "At high latitudes, raw degrees distort east-west spacing slightly; converting km offsets restored circular city hubs."
    },
    {
      "location": "Ichapur Clinic Skew Fix",
      "title": "Log-Transforming Bill Amounts Before Z-Score",
      "detail": "Because hospital bills ranged from `₹300` to `₹4,50,000`, `np.log1p()` before `StandardScaler` prevented one rich surgical bill from anchoring its own solo centroid!"
    }
  ],
  "pitfalls": [
    "Passing mixed-unit features (`₹ Salary` + `Years Experience`) unscaled into `KMeans`.",
    "Plugging Manhattan L1 distances into standard arithmetic Mean updates (`can actually oscillate / fail to guarantee convergence!`—use Median for L1 or Squared L2 for Mean).",
    "Ignoring heavy right-skewed outliers (a single `₹50,00,000` millionaire drags mean centroid wildly out of real cluster center!).",
    "Calling `Normalizer()` (row-wise!) when you actually wanted `StandardScaler()` (column-wise!)—know row vs column normalization cleanly!"
  ],
  "bestPractices": [
    "Always build `Pipeline([('scaler', StandardScaler()), ('km', KMeans(n_clusters=K))])`.",
    "Use `d²` (omit square root!) during hand calculations when ranking nearest centroids—saves half the arithmetic time with zero error!",
    "Apply `log1p()` prior to scaling if a numeric column spans orders of magnitude with extreme right tail.",
    "Normalize rows (`Normalizer('l2')`) cleanly before K-Means on TF-IDF text clustering."
  ],
  "hintPrompt": "Watch out for sklearn's confusing twin names: `StandardScaler` scales **VERTICALLY down each column**, while `Normalizer` scales **HORIZONTALLY across each row**—which one makes Euclidean K-Means act like Cosine Similarity?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Customer A `(Income=₹30,000, Visits=1)`, Customer B `(Income=₹31,000, Visits=15)`, Customer C `(Income=₹90,000, Visits=2)`. Before scaling, why do A and B look almost identical (`d≈1000`) while differing completely in shopping visits?",
      "options": [
        {
          "label": "A",
          "text": "Unscaled `ΔIncome=1,000` (`Δ²=10^6`) overwhelms `ΔVisits=14` (`Δ²=196`) by 5,000×—requiring `StandardScaler`!"
        },
        {
          "label": "B",
          "text": "Visits are categorical"
        },
        {
          "label": "C",
          "text": "Euclidean distance divides by Income"
        },
        {
          "label": "D",
          "text": "K-Means drops Visits < 20"
        }
      ],
      "correct": "A",
      "explanation": "Squared Rupee differences crush small integer visit counts unless feature units are normalized."
    },
    {
      "id": 2,
      "scenario": "Why can hand K-Means assignment steps compare Squared Distance `||x − μ||²` directly without taking square roots `√`?",
      "options": [
        {
          "label": "A",
          "text": "`f(u) = √u` is strictly monotonically increasing on `u >= 0`, so `d_A² < d_B² ⇔ d_A < d_B` identically!"
        },
        {
          "label": "B",
          "text": "K-Means prefers Manhattan L1"
        },
        {
          "label": "C",
          "text": "Square roots always equal 1"
        },
        {
          "label": "D",
          "text": "Only true in 1D"
        }
      ],
      "correct": "A",
      "explanation": "Skipping square roots preserves exact nearest-centroid rank AND matches WCSS objective directly!"
    }
  ],
  "labFileName": "similarity_and_distance_lab.py",
  "teacherNote": "Remind Tuhina and Mahima: **DON'T take square roots during K-Means hand assignments!** Comparing `Δx² + Δy²` directly (`16 < 25`) gives the exact same winner with zero messy `√` decimals!"
};

const Topic2 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic2;
