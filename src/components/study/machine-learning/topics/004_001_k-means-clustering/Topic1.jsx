import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic1_files/unsupervised_learning_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Unsupervised learning",
  "badgeCategory": "ML Paradigm • Structure Discovery Without Ground-Truth Labels",
  "heroSummary": "Unsupervised Learning teaches algorithms to uncover hidden patterns, groupings, compressed features, or anomalies from raw input data `X` alone—with zero teacher-supplied target column `y` during training.",
  "kpis": [
    {
      "label": "Training Signature",
      "value": "model.fit(X) Only",
      "sub": "No target vector y!"
    },
    {
      "label": "Core Families",
      "value": "Cluster, PCA, Anomaly",
      "sub": "Group, Reduce, Flag"
    },
    {
      "label": "Data Bottleneck Solved",
      "value": "Unlabeled Raw Volume",
      "sub": "Zero human tagging needed"
    },
    {
      "label": "Evaluation Style",
      "value": "Internal & Business",
      "sub": "WCSS, Silhouette, ROI"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Unsupervised Learning?",
      "body": "Unsupervised ML learns probability distributions, low-dimensional manifolds, or discrete cluster assignments strictly from unlabeled feature vectors `X ∈ R^{N×d}` without an external ground-truth answer key `y`."
    },
    {
      "heading": "Why Does Real Industry Rely Heavily on Unsupervised Pipelines?",
      "body": "95% of real-world data (clickstreams, UPI logs, raw photos, factory sensor feeds) arrives unlabeled—hiring humans to label millions of records costs Lakhs (₹), whereas clustering/PCA discovers structure overnight for free."
    },
    {
      "heading": "How Do the Three Main Unsupervised Tasks Differ?",
      "body": "1) **Clustering (`K-Means, DBSCAN`)**: Groups similar rows horizontally. 2) **Dimensionality Reduction (`PCA, t-SNE`)**: Compresses correlated columns vertically (`100 dims -> 2 dims`). 3) **Anomaly Detection (`IsolationForest`)**: Isolates rare weird spikes far from normal patterns."
    },
    {
      "heading": "When Do You Pair Unsupervised + Supervised ML Together?",
      "body": "Run Clustering (`add distance-to-centroid features`), PCA (`remove collinear noise before LogReg`), or Topic Modeling cleanly BEFORE supervised classification—boosting generalization even when labeled records are scarce."
    }
  ],
  "metaphors": [
    {
      "icon": "🧒",
      "title": "Self-Discovery Without Answer Key",
      "text": "Supervised ML checks back-of-book exam solutions `(y_true)`. Unsupervised ML explores a giant box of mixed Lego bricks and invents logical piles by shape and size on its own!"
    },
    {
      "icon": "🗜️",
      "title": "Grouping Rows vs Shrinking Columns",
      "text": "Clustering groups similar **rows** together (customers into 3 cohorts); PCA compresses redundant **columns** together (10 test scores into 1 'Aptitude Index')."
    },
    {
      "icon": "🔍",
      "title": "Exploratory First Step Before Labeling",
      "text": "Letting K-Means explore raw clickstreams surfaces 4 surprising user behaviors executives never even thought to label manually!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Paradigm",
      "Input Passed to `.fit()`",
      "Feedback Mechanism",
      "Classic Algorithms"
    ],
    "rows": [
      [
        "Supervised Learning",
        "Features `X` AND Labels `y`",
        "Error vs Ground Truth (LogLoss, RMSE, F1)",
        "Linear/LogReg, KNN, Naive Bayes, Decision Trees"
      ],
      [
        "Unsupervised Learning",
        "Features `X` ONLY",
        "Internal Structure (WCSS, Explained Variance)",
        "K-Means, Hierarchical, DBSCAN, PCA, IsolationForest"
      ],
      [
        "Reinforcement Learning",
        "State `s` -> Action `a`",
        "Delayed Environment Scalar Reward `r`",
        "Q-Learning, Policy Gradients"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Unlabeled Feature Matrix `X`",
      "definition": "Dataset containing predictive attributes with zero ground-truth class column `y`.",
      "relevance": "Sole training input to `.fit(X)`."
    },
    {
      "term": "Latent Structure",
      "definition": "Hidden underlying groupings, factors, or themes generating observable features.",
      "relevance": "Goal of unsupervised discovery."
    },
    {
      "term": "Internal Validation Metrics",
      "definition": "Unsupervised geometry scores (`WCSS`, `Silhouette`, `Davies-Bouldin`) requiring zero external labels.",
      "relevance": "Allows model selection without `y_test`."
    },
    {
      "term": "Exploratory Data Discovery (EDA ML)",
      "definition": "Running K-Means or PCA early to reveal natural subpopulations & anomalies.",
      "relevance": "Surfaces patterns missed by univariate histograms."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Supervised vs Unsupervised Function Goal",
      "equation": "Supervised: Learn f: X → y   |   Unsupervised: Learn Structure p(X) or Partition C(X)",
      "notes": "Density/structure estimation rather than input-to-target prediction."
    },
    {
      "name": "Semi-Supervised Cost Reduction",
      "equation": "Cluster N=10,000 -> Label K=50 Representatives -> Train Supervised Classifier cleanly",
      "notes": "Drastically slashes annotation budgets (₹)."
    },
    {
      "name": "PCA Compression vs K-Means Compression",
      "equation": "PCA projects X → Z (continuous low-d); K-Means snaps X → μ_k (K discrete prototypes)",
      "notes": "Vector quantization (K-Means) vs Linear subspace projection (PCA)."
    },
    {
      "name": "Silhouette Internal Quality Ratio",
      "equation": "Mean_i [ (b_i − a_i) / max(a_i, b_i) ]  ∈ [-1, +1]",
      "notes": "Requires ONLY distance matrix of `X` and discovered `labels_`."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Clickstream Desk",
      "title": "Zero-Label Discovery Before Targeted Campaigns",
      "detail": "1,00,000 browsing sessions had no `'buyer_type'` column; K-Means discovered 4 clean sessions (`Window Shopper`, `Deal Hunter`, `Direct Cart`, `Spec Researcher`) overnight."
    },
    {
      "location": "Barrackpore Coaching Assessment",
      "title": "PCA (Columns) + K-Means (Rows) Two-Step Pipeline",
      "detail": "Compressing 12 correlated subject quizzes into 2 Principal Components followed by K-Means K=3 visualized crisp student study clusters on one 2D chart!"
    },
    {
      "location": "Shyamnagar Warehouse Inventory",
      "title": "Unsupervised Anomaly Shelf Check",
      "detail": "Computing distance from K-Means cluster centers flagged 14 mis-priced barcode SKUs instantly without pre-labeled fraud training data."
    },
    {
      "location": "Jadavpur Genomics Lab",
      "title": "Discovering Unknown Cancer Subtypes",
      "detail": "Unsupervised clustering uncovered two molecular gene-expression subgroups responding differently to chemotherapy!"
    }
  ],
  "pitfalls": [
    "Thinking unsupervised models can calculate Accuracy or Recall directly (`y_true` does not exist!).",
    "Forgetting that even though `y` is absent, Data Leakage STILL applies if scaling/K-Means fits on combined validation/test rows when clustering feeds a downstream supervised model!",
    "Leaving irrelevant ID columns (`Customer_ID`, `Roll_No`) inside `X`—unsupervised algorithms group right onto arbitrary ID numbers!",
    "Expecting discovered clusters automatically to align 1-to-1 with preexisting company departments without human inspection."
  ],
  "bestPractices": [
    "Drop meaningless unique identifiers (`ID`, `Phone`) strictly before passing `X` into `.fit(X)`.",
    "Pair internal metrics (`WCSS`, `Silhouette`) WITH domain interpretability inspections.",
    "Wrap `StandardScaler + KMeans` cleanly inside a `Pipeline` so future unseen users transform consistently.",
    "Consider **PCA** (`columns`) and **K-Means** (`rows`) as complementary partners in EDA."
  ],
  "hintPrompt": "Wait: if `Customer_ID` goes from 1001 to 2000 strictly numerically, why will leaving `Customer_ID` inside `KMeans().fit(X)` ruin unsupervised clustering even worse than supervised trees?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You are handed raw factory sensor logs `(Vibration, Heat, Current)` with zero fault tags. Identify the Unsupervised task for each: (1) group operating regimes, (2) compress 20 correlated sensors into 3 features, (3) flag bizarre spikes.",
      "options": [
        {
          "label": "A",
          "text": "(1) Clustering (K-Means), (2) Dimensionality Reduction (PCA), (3) Anomaly Detection"
        },
        {
          "label": "B",
          "text": "(1) Logistic Regression, (2) Naive Bayes, (3) Linear Regression"
        },
        {
          "label": "C",
          "text": "(1) KNN, (2) Accuracy, (3) Recall"
        },
        {
          "label": "D",
          "text": "All three require ground-truth target labels y"
        }
      ],
      "correct": "A",
      "explanation": "Those three pillars define core Unsupervised Learning."
    },
    {
      "id": 2,
      "scenario": "Why can't you evaluate a fresh K-Means customer clustering run using `accuracy_score` cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Unlabeled data has no `y_true` AND discovered integer cluster IDs (`0, 1, 2`) carry arbitrary permutation numbering"
        },
        {
          "label": "B",
          "text": "Sklearn deletes accuracy_score on float inputs"
        },
        {
          "label": "C",
          "text": "K-Means predicts probabilities only"
        },
        {
          "label": "D",
          "text": "WCSS already equals 1 - Accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Internal metrics (`WCSS`, `Silhouette`) evaluate clustering without ground truth."
    }
  ],
  "labFileName": "unsupervised_learning_lab.py",
  "teacherNote": "Tell Debangshu this sneaky scikit-learn trivia: `KMeans.score(X)` returns **negative WCSS (`-inertia_`)** so higher-is-better maximizers agree—never panic seeing negative `.score()`!"
};

const Topic1 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic1;
