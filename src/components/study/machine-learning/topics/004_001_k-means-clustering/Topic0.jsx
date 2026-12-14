import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic0_files/clustering_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Clustering concept",
  "badgeCategory": "Foundations • Intra-Group Cohesion & Inter-Group Separation",
  "heroSummary": "Clustering partitions unlabeled observations into natural homogeneous groups—discovering hidden structure where items inside the same cluster sit tightly similar while items across separate clusters stand distinctly apart.",
  "kpis": [
    {
      "label": "Core Goal",
      "value": "High Cohesion, Low Overlap",
      "sub": "Tight within, distinct across"
    },
    {
      "label": "Target Labels y",
      "value": "Zero Pre-Labels Needed",
      "sub": "Pure feature similarity"
    },
    {
      "label": "Cluster Geometry",
      "value": "Voronoi / Spherical (K-Means)",
      "sub": "Or density/hierarchical"
    },
    {
      "label": "Domain Role",
      "value": "Segmentation & Discovery",
      "sub": "Customers, students, SKUs"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Clustering in Machine Learning?",
      "body": "Clustering is the task of grouping objects into cohesive subsets (`C_1, C_2, ..., C_K`) purely from input features X so intra-cluster similarity is maximized and inter-cluster similarity is minimized."
    },
    {
      "heading": "Why Can't We Simply Sort a Single Column Instead of Clustering?",
      "body": "Sorting sorts strictly along one axis (`Spend` alone), missing multi-dimensional pockets such as 'Low-Spend High-Frequency Visitors' vs 'Big-Ticket Rare Buyers'! Clustering respects all d feature dimensions simultaneously."
    },
    {
      "heading": "How Do Clustering Algorithms Form Groups?",
      "body": "Algorithms group via **Centroids** (K-Means iterative distance minimization), **Hierarchy** (agglomerative dendrogram tree), or **Density** (DBSCAN dense islands separating noisy outliers cleanly)."
    },
    {
      "heading": "When Should Clustering Be Applied?",
      "body": "Deploy clustering whenever predefined target labels `y` do not exist yet—customer segmentation, warehouse SKU grouping, anomaly detection via distance-to-centroid, image color quantization, and pre-labeling student cohorts."
    }
  ],
  "metaphors": [
    {
      "icon": "📚",
      "title": "Sorting Unlabeled Books Onto Shelf Tables",
      "text": "Given 500 unlabeled college books, you stack thin coding handbooks together, thick GST ledgers together, and ML guides together purely by cover traits—zero existing library tags!"
    },
    {
      "icon": "🏘️",
      "title": "Market Stall Zoning in Kolkata",
      "text": "Vegetable sellers cluster tightly near produce halls, electronics cluster on Chandni Chowk lanes—minimizing intra-group friction while keeping sectors distinct."
    },
    {
      "icon": "🎨",
      "title": "Color Compression (24-bit -> 16 Colors)",
      "text": "Clustering 1,000,000 image pixels into 16 cluster color palettes shrinks photo file sizes cleanly while keeping visual clarity!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Concept",
      "Classification (e.g. KNN)",
      "Clustering (e.g. K-Means)"
    ],
    "rows": [
      [
        "Input Data",
        "Paired features + true labels `(X, y)`",
        "Features ONLY `X` (zero `y` labels!)"
      ],
      [
        "Meaning of `'K'`",
        "Number of nearest labeled voters checked",
        "Number of unlabeled groups/centroids discovered"
      ],
      [
        "Output Product",
        "Known class forecast (`Spam` vs `Ham`)",
        "Arbitrary cluster ID (`Cluster 0, 1, 2`) needing human naming"
      ],
      [
        "Verification Style",
        "Precision, Recall, Accuracy vs ground truth",
        "Inertia (WCSS), Silhouette score, business utility"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Intra-Cluster Cohesion",
      "definition": "How tightly packed members sit around their own cluster center.",
      "relevance": "Smaller within-cluster variance signals tighter clusters."
    },
    {
      "term": "Inter-Cluster Separation",
      "definition": "How cleanly isolated distinct cluster groups sit away from each other.",
      "relevance": "Measured explicitly in Silhouette and Calinski-Harabasz scores."
    },
    {
      "term": "Hard vs Soft Clustering",
      "definition": "Hard assigns every point strictly to 1 cluster (`K-Means`); Soft outputs probability membership shares (`Gaussian Mixture`).",
      "relevance": "Choose Soft (`GMM`) when borderlines genuinely blur."
    },
    {
      "term": "Voronoi Partition",
      "definition": "Geometric regions slicing space along perpendicular bisectors between centroids.",
      "relevance": "Exact decision geometry induced by K-Means!"
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Hard Partition Disjointness",
      "equation": "∪_{k=1..K} C_k = X   AND   C_i ∩ C_j = ∅  (for i ≠ j)",
      "notes": "Every data point belongs exclusively to one single cluster in basic K-Means."
    },
    {
      "name": "Intra-Cluster Distance Objective",
      "equation": "Minimize  Σ_{k=1..K} Σ_{x ∈ C_k} ||x − μ_k||²",
      "notes": "Pulls points close to group prototypes."
    },
    {
      "name": "Silhouette Cohesion vs Separation",
      "equation": "s(i) = [ b(i) − a(i) ] / max( a(i), b(i) )  ∈  [-1, +1]",
      "notes": "a(i) = mean intra-cluster distance; b(i) = mean nearest neighboring cluster distance."
    },
    {
      "name": "Inter-Cluster Variance Link (ANOVA Total Sum)",
      "equation": "TSS = WCSS (Intra) + BCSS (Inter)  ⇒  Minimizing WCSS maximizes BCSS!",
      "notes": "Since Total Sum of Squares TSS stays fixed for X, shrinking intra-variance automatically separates cluster centroids apart!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Centre",
      "title": "Grouping Freshers Without Prior Exam Grades",
      "detail": "Clustered attendance logs & assignment attempts (`X` only!) into 3 behavioral cohorts so Sukanta Hui tailored pace early."
    },
    {
      "location": "Kolkata E-Commerce Catalog",
      "title": "Compressing Product Photos Via Pixel Clustering",
      "detail": "K-Means clustering `(R, G, B)` vectors into `K=8` centroids cuts promo banner size by 75% without noticeable loss."
    },
    {
      "location": "Shyamnagar Retail Chain",
      "title": "Zone Discovery Replacing Manual Price Tiers",
      "detail": "Revealed a hidden 'Mid-Income Weekend Bulk Buyer' group invisible to simple Income sorting."
    },
    {
      "location": "Jadavpur Network Telemetry",
      "title": "Flagging Outliers Far From Any Cluster",
      "detail": "Requests landing >3 SDs from every cluster center flagged abnormal DDoS bot traffic."
    }
  ],
  "pitfalls": [
    "Confusing KNN (`Supervised Classification K`) with K-Means (`Unsupervised Clustering K`)—only identical letter `'K'`, completely opposite paradigms!",
    "Assuming cluster ID `'0'` always means `'Bad'` and `'1'` means `'Good'`—cluster numbers are arbitrary permutation labels (`seed=0` vs `seed=7` swaps IDs cleanly)!",
    "Feeding unscaled Rupee + Count columns directly into distance-based clustering.",
    "Expecting clustering to output Accuracy or Confusion Matrix without true labels `y`."
  ],
  "bestPractices": [
    "Standardize numeric feature scales (`StandardScaler`) before ANY Euclidean clustering!",
    "Inspect both **Cohesion** (WCSS) AND **Separation** (Silhouette score) when judging cluster crispness.",
    "Translate anonymous cluster IDs `0, 1, 2` into clear business personas only AFTER inspecting feature averages.",
    "Use `DBSCAN` / `GMM` alongside K-Means if natural shapes look elongated rings rather than round blobs."
  ],
  "hintPrompt": "Why does shrinking Within-Cluster variation (`WCSS`) automatically push cluster centers further APART (`BCSS` increases) cleanly on a fixed dataset `X`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You are given 800 unlabeled Barrackpore customer profiles (`Age, AnnualSpend_INR, StoreVisits`) and asked to discover customer personas. Which framing matches cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Unsupervised Clustering (`K-Means`) after scaling features—discovering cohesive groups with zero target `y`"
        },
        {
          "label": "B",
          "text": "Supervised Logistic Regression predicting spend accuracy"
        },
        {
          "label": "C",
          "text": "Precision-Recall evaluation against imaginary `y_true`"
        },
        {
          "label": "D",
          "text": "Naive Bayes classification directly"
        }
      ],
      "correct": "A",
      "explanation": "Zero predefined labels + similarity grouping = Unsupervised Clustering."
    },
    {
      "id": 2,
      "scenario": "How do intra-cluster distance `a(i)` and nearest-cluster separation `b(i)` yield a strong Silhouette score (`near +1.0`)?",
      "options": [
        {
          "label": "A",
          "text": "Tiny intra-cluster distance `a(i) << b(i)` wide separation across neighboring clusters!"
        },
        {
          "label": "B",
          "text": "Large `a(i) >> b(i)`"
        },
        {
          "label": "C",
          "text": "Random label swapping"
        },
        {
          "label": "D",
          "text": "`a(i) == b(i)` always"
        }
      ],
      "correct": "A",
      "explanation": "`(b - a)/max(a, b)` approaches `+1.0` when intra-cluster radius `a` stays tiny relative to neighboring separation `b`."
    }
  ],
  "labFileName": "clustering_concept_lab.py",
  "teacherNote": "Have Sachin repeat this distinction loud and clear: **KNN** takes `(X, y)` and `K` is nearest neighbors; **K-Means** takes ONLY `(X)` and `K` is discovered clusters!"
};

const Topic0 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic0;
