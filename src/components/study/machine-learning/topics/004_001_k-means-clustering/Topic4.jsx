import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic4_files/centroid_concept_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Centroid concept",
  "badgeCategory": "Geometry • Arithmetic Center of Mass & Prototype Interpretation",
  "heroSummary": "A Centroid `μ_k` is the multi-dimensional arithmetic mean (center of mass) of all points currently assigned to Cluster `k`. Critically, a centroid is a **computed virtual prototype**—it usually does NOT equal any real existing observation in the dataset (`unlike a Medoid`)!",
  "kpis": [
    {
      "label": "Definition",
      "value": "μ_k = (1/|C_k|) Σ x_i",
      "sub": "Coordinate-wise mean"
    },
    {
      "label": "Data Match",
      "value": "Virtual Average Point",
      "sub": "Seldom an actual row!"
    },
    {
      "label": "Minimization Law",
      "value": "Unique L2² Minimizer",
      "sub": "Calculus derivative = 0"
    },
    {
      "label": "Sklearn Output",
      "value": "km.cluster_centers_",
      "sub": "Shape (K, d) matrix"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Cluster Centroid?",
      "body": "Mathematically, the centroid `μ_k = (μ_{k,1}, μ_{k,2}, ..., μ_{k,d})` of cluster `C_k` is its geometric center of gravity—computed by averaging each feature coordinate `j = 1..d` separately across all `|C_k|` member observations."
    },
    {
      "heading": "Why Need Centroids Be Virtual Averages Rather Than Real Rows (`Medoids`)?",
      "body": "Restricting centers strictly to real dataset rows (`K-Medoids`) requires checking `O(N_k²)` pairwise swaps inside every cluster. Continuous arithmetic means calculate in linear `O(N_k · d)` time AND hit the exact algebraic minimum of squared distances!"
    },
    {
      "heading": "How Do We Reverse-Interpret Scaled Centroids Into Business Profiles?",
      "body": "If you clustered `StandardScaler(X)`, `km.cluster_centers_` displays Z-scores (`[+1.82, -0.45]`)! Calling **`scaler.inverse_transform(km.cluster_centers_)`** converts them straight back into readable human numbers like `[Spend: ₹14,500, Visits: 11/mo]`!"
    },
    {
      "heading": "When Can Centroids Mislead Stakeholders?",
      "body": "1) In skewed ring/U-shaped clusters, the arithmetic mean centroid lands right inside empty dead space between ring arcs (`belonging to zero real customers`)! 2) A single extreme salary outlier pulls the virtual centroid off-center."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Center of Mass Balancing a Tray",
      "text": "Imagine placing equal 1kg coins at every point in Cluster 1 on a flat plate—the exact balancing pivot point `μ_1` under that tray is the arithmetic centroid!"
    },
    {
      "icon": "👻",
      "title": "Average Family Has '2.3 Kids' (Virtual Prototype)",
      "text": "Zero real families have 2.3 children, yet averaging `{2, 2, 3}` gives centroid `2.3`—centroids represent average personas rather than concrete people!"
    },
    {
      "icon": "🔄",
      "title": "Must Inverse-Transform Z-Score Centroids!",
      "text": "Showing a Barrackpore store manager `'Cluster 1 center is +1.42'` means nothing until `scaler.inverse_transform()` turns it into `'Average Basket ₹12,400'`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Prototype Type",
      "Formula / Constraint",
      "Real Point in X?",
      "Sensitivity to Outliers",
      "Complexity"
    ],
    "rows": [
      [
        "Centroid (`K-Means`)",
        "Mean `(1/n) Σ x_i`",
        "No (Virtual float)",
        "High (squared errors pull mean)",
        "Fast O(N·d)"
      ],
      [
        "Medoid (`K-Medoids / PAM`)",
        "Existing point `min Σ d(x_i, m)`",
        "Yes (Actual row from X)",
        "Low (median-like robustness)",
        "Slow O(N²·d)"
      ],
      [
        "Mode (`K-Modes`)",
        "Most frequent category value",
        "Feature values from domains",
        "Not numeric",
        "Fast on categories"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cluster Prototype (`cluster_centers_`)",
      "definition": "Representative `d`-dimensional vector summarizing an entire cluster cleanly.",
      "relevance": "Powers both `.predict()` lookups and business persona naming."
    },
    {
      "term": "Calculus Minimization Proof",
      "definition": "`d/dμ Σ(x_i - μ)² = -2 Σ(x_i - μ) = 0  ⇒  μ = (1/n) Σ x_i`.",
      "relevance": "Proves no point beats the mean for squared Euclidean error!"
    },
    {
      "term": "`scaler.inverse_transform()`",
      "definition": "Reverses Z-score or Min-Max centering to display centroids in original Rupees, Marks, and Visits.",
      "relevance": "Essential last reporting step on scaled K-Means!"
    },
    {
      "term": "Empty-Center Ring Trap",
      "definition": "In hollow donut clusters, the mean centroid falls inside the empty hole center!",
      "relevance": "Highlights why spherical blobs fit K-Means while rings need DBSCAN/Spectral."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Multi-Dimensional Centroid Vector",
      "equation": "μ_{k, j} = (1 / |C_k|) Σ_{x_i ∈ C_k} x_{i, j}   for each column j = 1 .. d",
      "notes": "Averaged independently coordinate-by-coordinate."
    },
    {
      "name": "Optimality Proof (Zero Gradient)",
      "equation": "∂/∂μ [ Σ_{i=1..m} (x_i − μ)² ] = −2 Σ_{i=1..m} (x_i − μ) = 0  ⇒  μ* = x̄",
      "notes": "Second derivative `2m > 0` proves global minimum per cluster!"
    },
    {
      "name": "Inverse Z-Score Unscaling",
      "equation": "Original_Coord_j = (Z_center_j · std_j) + mean_j",
      "notes": "Turns standardized `km.cluster_centers_` back into intuitive ₹/Units."
    },
    {
      "name": "Weighted Centroid Shift Under 1 Added Outlier",
      "equation": "New Mean = [ n·μ_old + x_outlier ] / (n + 1)",
      "notes": "Shows linearly how one outlier `(n=9, μ=10, x=110)` doubles mean from `10` to `20`!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Strategy",
      "title": "Forgetting `inverse_transform()` Confused Sales Team",
      "detail": "Mahima printed raw standardized centers `[-0.82, 1.44]`; calling `scaler.inverse_transform(km.cluster_centers_)` converted them to crisp `'₹2,100 spend, 14 visits'` cards!"
    },
    {
      "location": "Barrackpore Coaching Cohort",
      "title": "1 Outlier Shifted Tuition Cluster Mean False",
      "detail": "One missing-fee typo (`₹9,99,999`) yanked Cluster 2 centroid far outside the classroom cloud—IQR clipping beforehand restored clean centers."
    },
    {
      "location": "Jadavpur Donut Sensor Pattern",
      "title": "When Centroid Lands Outside Actual Data",
      "detail": "On ring-shaped fault telemetry, centroid `(0, 0)` contained zero real sensor readings—demonstrating K-Means convexity bias cleanly."
    },
    {
      "location": "Chandan Pukur Delivery Hub",
      "title": "Why Delivery Depots Use Real Physical Centroids",
      "detail": "Moving a warehouse hub strictly to computed arithmetic `(lat_mean, lon_mean)` minimized squared route travel immediately across 300 orders!"
    }
  ],
  "pitfalls": [
    "Thinking a centroid MUST be one of the actual points in `X_train` (`that's a Medoid, NOT a Centroid!`—only Iteration 0 seeds sometimes pick existing rows!).",
    "Forgetting `scaler.inverse_transform()` when interpreting centroids after fitting `StandardScaler()`.",
    "Dropping a coordinate or computing global mean across ALL points instead of averaging ONLY cluster members `C_k`.",
    "Applying K-Means means directly on categorical numbers `{1: Red, 2: Blue, 3: Green}` -> getting meaningless `'1.67'` color centroids!"
  ],
  "bestPractices": [
    "Always inspect centroids in original human units via `scaler.inverse_transform(km.cluster_centers_)`.",
    "Check outlier sensitivity beforehand; remove clear data-entry corruption (`₹99,99,999` typos) before computing means.",
    "Remember the exact dimension of `km.cluster_centers_` is `(K, d)` (one row vector per cluster).",
    "Use `K-Medoids` cleanly when an application requires centroids to be genuine existing items (like choosing 3 actual store branches as hubs)."
  ],
  "hintPrompt": "Wait: if Cluster 1 has `[ (2, 4), (4, 6), (6, 2) ]`, does its centroid `(4.0, 4.0)` appear anywhere in the original list—and does that break K-Means?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Cluster 2 holds 4 scaled student profiles: `(1, 5), (3, 7), (5, 3), (3, 5)`. What is its exact updated Centroid `μ_2`?",
      "options": [
        {
          "label": "A",
          "text": "`(3.0, 5.0)` — averaged coordinate-by-coordinate `(1+3+5+3)/4` and `(5+7+3+5)/4`"
        },
        {
          "label": "B",
          "text": "`(3.5, 5.0)`"
        },
        {
          "label": "C",
          "text": "`(12, 20)`"
        },
        {
          "label": "D",
          "text": "Must pick existing point `(1, 5)`"
        }
      ],
      "correct": "A",
      "explanation": "X mean = 12/4 = 3.0; Y mean = 20/4 = 5.0 (happens to coincide with `(3,5)` here, though normally virtual!)."
    },
    {
      "id": 2,
      "scenario": "You fit `Pipeline([('sc', StandardScaler()), ('km', KMeans(3))])` and read `km.cluster_centers_` showing `[1.52, -0.40]`. How do you convert that back into Rupees and Visits?",
      "options": [
        {
          "label": "A",
          "text": "Call `sc.inverse_transform(km.cluster_centers_)` cleanly!"
        },
        {
          "label": "B",
          "text": "Multiply directly by `inertia_`"
        },
        {
          "label": "C",
          "text": "Call `km.fit_transform()`"
        },
        {
          "label": "D",
          "text": "Cannot convert standardized centers back"
        }
      ],
      "correct": "A",
      "explanation": "`inverse_transform` multiplies by learned `scale_` and adds `mean_` per column cleanly."
    }
  ],
  "labFileName": "centroid_concept_lab.py",
  "teacherNote": "Have Abhronila check why `1/(n_k+1) * (x_new - μ_k)` updates a centroid cleanly on the fly—and why showing `cluster_centers_` WITHOUT `scaler.inverse_transform()` baffles non-technical clients!"
};

const Topic4 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic4;
