import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic0_files/concept_of_knn_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Concept of KNN",
  "badgeCategory": "Foundations • Proximity-Based Prediction",
  "heroSummary": "K-Nearest Neighbours (KNN) is one of Machine Learning's simplest yet remarkably expressive non-parametric algorithms: instead of fitting global straight lines or weights, it classifies any unseen query simply by looking at its K closest labeled examples in feature space.",
  "kpis": [
    {
      "label": "Core Principle",
      "value": "Birds of a Feather",
      "sub": "Nearby points share labels"
    },
    {
      "label": "Model Family",
      "value": "Non-Parametric",
      "sub": "No fixed linear equation learned"
    },
    {
      "label": "Inference Step",
      "value": "Measure → Sort → Vote",
      "sub": "3-step neighborhood lookup"
    },
    {
      "label": "Boundary Shape",
      "value": "Naturally Curved",
      "sub": "Adapts to irregular clusters"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Core Concept of KNN?",
      "body": "Given stored labeled training records (X, y) and a new unseen query q, KNN measures proximity distances from q to all training points, selects the K closest neighbors, and predicts the majority class (classification) or average value (regression)."
    },
    {
      "heading": "Why Do We Need KNN When Logistic Regression Already Exists?",
      "body": "Logistic Regression assumes a single flat linear boundary separates classes globally. When real data forms pockets, crescents, rings, or multi-modal clusters, KNN traces non-linear local decision contours automatically without equation guessing!"
    },
    {
      "heading": "How Does One Query Prediction Execute?",
      "body": "1) Normalize/scale query features using training stats. 2) Compute distances d(q, x_i) for i = 1..N. 3) Sort ascending and pick top K indices. 4) Aggregate labels via majority vote (or average for regression)."
    },
    {
      "heading": "When Should You Consider KNN?",
      "body": "Use KNN on clean, low-to-moderate dimensional datasets (d <= 20) with small-to-medium sample counts (N <= 50,000) where similar historical examples naturally cluster near identical outcomes."
    }
  ],
  "metaphors": [
    {
      "icon": "🏘️",
      "title": "Locality Housing Estimate (Chandan Pukur)",
      "text": "To guess whether a newly built house sells as 'Luxury' or 'Budget', don't read country-wide economics — check the 5 closest houses on the same street!"
    },
    {
      "icon": "🦜",
      "title": "'Tell Me Who Your 3 Closest Friends Are'",
      "text": "If 2 out of your 3 closest study peers score Distinction in BCAC701B, similarity strongly predicts Distinction for you too."
    },
    {
      "icon": "🗺️",
      "title": "Voronoi Territory Pockets",
      "text": "KNN quietly wraps organic local fences around small clusters of similar items rather than slicing the map with one rigid straight ruler."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Logistic Regression",
      "K-Nearest Neighbours (KNN)"
    ],
    "rows": [
      [
        "Learning Paradigm",
        "Parametric, Eager (learns weights w, b)",
        "Non-Parametric, Lazy (stores training points)"
      ],
      [
        "Decision Boundary",
        "Single straight hyperplane (unless expanded)",
        "Flexible, arbitrarily non-linear local patches"
      ],
      [
        "Training Time",
        "Slow/Moderate iterative Log-Loss optimization",
        "O(1) instant memorization of dataset"
      ],
      [
        "Prediction Latency",
        "O(d) super-fast dot product",
        "O(N·d) brute-force distance scan per query"
      ],
      [
        "Feature Scaling Sensitivity",
        "Needed for L2/L1 penalty & speed",
        "CRITICAL — unscaled units destroy distance!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Non-Parametric Algorithm",
      "definition": "Model making no fixed algebraic equation assumption (such as straight line) before seeing data; decision surface flexibility grows naturally with N.",
      "relevance": "Lets KNN adapt smoothly to arbitrary nonlinear shapes."
    },
    {
      "term": "Hyperparameter K",
      "definition": "Positive integer controlling how many nearest neighbors cast a vote per query prediction.",
      "relevance": "Controls bias–variance smoothness manually chosen by analyst."
    },
    {
      "term": "Query Point (q)",
      "definition": "New unseen observation vector whose distance is evaluated against every stored training example.",
      "relevance": "Centered origin of every neighborhood search circle."
    },
    {
      "term": "Neighborhood Radius",
      "definition": "Exact distance to the K-th closest training point enclosing the voting circle/hypersphere around q.",
      "relevance": "Shrinks tightly in dense clusters and expands in sparse regions."
    }
  ],
  "studioMode": "knn_overview",
  "formulas": [
    {
      "name": "KNN Classification Decision Rule",
      "equation": "ŷ(q) = mode( { y_i : x_i ∈ N_K(q) } )",
      "notes": "N_K(q) denotes the K points minimizing distance d(q, x_i)."
    },
    {
      "name": "KNN Regression Variant (Contrast)",
      "equation": "ŷ(q) = (1 / K) · Σ_{x_i ∈ N_K(q)} y_i",
      "notes": "Notice the exact same K neighborhood search handles continuous regression via numeric mean!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Library System, Barrackpore",
      "title": "Recommending Similar Book Borrowing Tracks",
      "detail": "Susmita grouped students by weekly coding hours and Python quiz scores using K=3 neighbors — matching newcomers cleanly with peer cohorts who succeeded in identical lab tracks."
    },
    {
      "location": "Ichapur Botanical Nursery Classifier",
      "title": "Separating Multi-Cluster Leaf Variants",
      "detail": "When petal measurements clustered into disconnected non-linear islands, Swadeep replaced a struggling single linear line with K=5 KNN, lifting test accuracy from 74% to 94%."
    }
  ],
  "pitfalls": [
    "Applying KNN to raw features with mismatched units (e.g., Salary ₹50,000 vs Age 25) without scaling.",
    "Expecting KNN training `.fit()` to produce interpretable coefficients like `.coef_` — KNN learns NO weights!",
    "Confusing unsupervised K-Means Clustering (`K` clusters, no labels) with supervised KNN Classification (`K` neighbors, known labels)!"
  ],
  "bestPractices": [
    "Always build KNN inside a `Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier(n_neighbors=5))])`.",
    "Pick an odd integer `K` in binary classification (e.g., 3, 5, 7) to avoid 50-50 tie deadlocks.",
    "Remember `.fit()` memorizes data cleanly; keep training X small or indexed (`kd_tree` / `ball_tree`) when serving fast APIs."
  ],
  "hintPrompt": "A friend mixes up K-Means and KNN because both start with 'K-'. Quickly contrast: What does K stand for in K-Means vs in KNN, and which one needs ground-truth target labels y during `.fit()`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Around query student Q, the 3 nearest neighbors have labels [Pass, Fail, Pass], while the 4th and 5th neighbors are both Fail. What does KNN predict with K = 3 vs K = 5?",
      "options": [
        {
          "label": "A",
          "text": "K=3 predicts Pass (2 vs 1); K=5 flips to Fail (3 vs 2)"
        },
        {
          "label": "B",
          "text": "Both predict Pass"
        },
        {
          "label": "C",
          "text": "Both predict Fail"
        },
        {
          "label": "D",
          "text": "KNN averages (1+0+1)/3 = 0.67 as a label"
        }
      ],
      "correct": "A",
      "explanation": "Increasing K expands voting scope from top-3 (2 Pass, 1 Fail) to top-5 (2 Pass, 3 Fail)."
    },
    {
      "id": 2,
      "scenario": "Which statement correctly describes KNN compared to Logistic Regression?",
      "options": [
        {
          "label": "A",
          "text": "KNN is non-parametric and draws non-linear boundaries naturally without fitting weights"
        },
        {
          "label": "B",
          "text": "KNN trains coefficients w via gradient descent"
        },
        {
          "label": "C",
          "text": "KNN ignores distance completely once fit finishes"
        },
        {
          "label": "D",
          "text": "KNN is strictly unsupervised clustering"
        }
      ],
      "correct": "A",
      "explanation": "KNN stores labeled points directly and uses local neighborhood similarity rather than parametric equations."
    }
  ],
  "labFileName": "concept_of_knn_lab.py",
  "teacherNote": "Two words unlock KNN forever: 'Lazy' and 'Scaled'. Don't mix up K-Means (clustering without labels) with KNN (classification by consulting labeled neighbors)!"
};

export default function Topic0() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
