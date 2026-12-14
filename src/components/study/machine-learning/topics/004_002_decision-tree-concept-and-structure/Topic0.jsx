import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic0_files/decision_tree_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Decision tree concept",
  "badgeCategory": "Core Foundation • Hierarchical Flowchart Models",
  "heroSummary": "A Decision Tree is a transparent, hierarchical flowchart-like model that recursively slices feature space via clean binary/multi-way threshold tests—turning messy tabular data into human-readable IF-THEN decision paths.",
  "kpis": [
    {
      "label": "Model Family",
      "value": "Non-Parametric Tree",
      "sub": "Zero linearity assumption"
    },
    {
      "label": "Boundary Shape",
      "value": "Axis-Aligned Boxes",
      "sub": "Orthogonal rectangle splits"
    },
    {
      "label": "Explainability",
      "value": "Glass-Box IF-THEN",
      "sub": "Human auditable rules"
    },
    {
      "label": "Feature Scaling",
      "value": "Not Required!",
      "sub": "Rank-invariant thresholds"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Decision Tree in Machine Learning?",
      "body": "Think of a top-down flowchart composed of **Root**, **Internal Nodes**, **Branches**, and **Leaf Nodes**. Each node tests one input feature (`Attendance >= 75%?`) until records land in crisp prediction leaves."
    },
    {
      "heading": "Why Choose Decision Trees Over Linear Models?",
      "body": "Unlike Logistic Regression's single straight line, trees naturally capture non-linear feature interactions (`if Age < 25 AND Income > ₹40k`) AND handle unscaled Rupees alongside percentages cleanly!"
    },
    {
      "heading": "How Does a Tree Classify a New Sample?",
      "body": "Drop any observation into the **Root Node**, evaluate its condition cleanly (`True` left / `False` right), follow matching branches downward until hitting a terminal **Leaf**, and output that leaf's prediction."
    },
    {
      "heading": "When Should You Deploy Single Decision Trees?",
      "body": "Ideal whenever regulatory auditability matters (loan underwriting, medical triage, academic risk counseling) OR as fast building blocks for Random Forests & Gradient Boosted Trees."
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Doctor's Diagnostic Triage Chart",
      "text": "Check fever first -> if high, check cough -> if negative, check rash -> arrive straight at actionable diagnosis without black-box calculus!"
    },
    {
      "icon": "🎲",
      "title": "20 Questions Game",
      "text": "Each sharp yes/no question halves remaining uncertainty fastest until only one crisp answer survives."
    },
    {
      "icon": "📦",
      "title": "Nested Glass Slicing",
      "text": "A tree slices a 2D plot horizontally & vertically into neat rectangular pockets—never tilted diagonal curves."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Decision Tree (CART)",
      "Logistic Regression",
      "K-Means Clustering"
    ],
    "rows": [
      [
        "Paradigm",
        "Supervised (X, y)",
        "Supervised (X, y)",
        "Unsupervised (X only)"
      ],
      [
        "Needs `StandardScaler`?",
        "No (threshold invariant!)",
        "Yes (for regularization & grad descent)",
        "Mandatory for Euclidean distance"
      ],
      [
        "Decision Geometry",
        "Orthogonal staircase boxes",
        "Single global linear hyperplane",
        "Voronoi nearest-centroid cells"
      ],
      [
        "Interpretability",
        "Direct visual flowchart & IF-THEN rules",
        "Log-odds weights",
        "Cluster profile centroids"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "CART (Classification & Regression Trees)",
      "definition": "Standard binary-split tree algorithm (`scikit-learn` default) using Gini or MSE splitting.",
      "relevance": "Powers modern single trees & boosted ensembles."
    },
    {
      "term": "Axis-Aligned Partition",
      "definition": "Split tests involving a SINGLE column at a time (`Feature_j <= threshold`), creating horizontal/vertical cuts.",
      "relevance": "Why trees struggle slightly on diagonal `x1 + x2 > 10` boundaries."
    },
    {
      "term": "Non-Parametric Model",
      "definition": "Does not assume fixed data distribution equations; structural size grows with data complexity.",
      "relevance": "Flexible yet prone to memorizing noise if unpruned."
    },
    {
      "term": "Greedy Recursive Partitioning",
      "definition": "Selects the single best split right now top-down rather than searching all future tree combinations.",
      "relevance": "Fast `O(d · N log N)` training heuristic."
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Axis-Aligned Test Predicate",
      "equation": "route(x) = Left  iff  x_j ≤ t   else  Right",
      "notes": "Scale-invariant: multiplying x_j by 1000 only shifts threshold t to 1000*t identically!"
    },
    {
      "name": "Disjoint Leaf Cover",
      "equation": "R_1 ∪ R_2 ∪ ... ∪ R_M = Space(X)   AND   R_i ∩ R_j = ∅",
      "notes": "Every possible input lands cleanly inside ONE unique leaf rectangle."
    },
    {
      "name": "Binary Leaf Capacity",
      "equation": "Balanced depth D holds up to  2^D  leaves",
      "notes": "Exponential growth explains why deep trees easily memorize tiny datasets!"
    },
    {
      "name": "Leaf Prediction Probability",
      "equation": "P(class = c | Leaf L) = count(y = c in L) / n_L",
      "notes": "Unsmoothed empirical frequency inside that leaf pocket."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Center",
      "title": "Audit-Friendly Academic Alert Tree",
      "detail": "Teachers preferred a 3-level Decision Tree over a Neural Net because parents could read `Attendance < 75% -> High Risk` immediately."
    },
    {
      "location": "Kolkata Micro-Finance Desk",
      "title": "Handling Unscaled Salary + Age Together",
      "detail": "Income (`₹18k–₹2.5L`) and Age (`21–62`) worked out-of-the-box without Z-scoring."
    },
    {
      "location": "Shyamnagar Clinic",
      "title": "Sequential Lab Triage Saving Blood Tests",
      "detail": "Checking cheap pulse & temperature at Root before ordering expensive MRI at Depth 2 cut patient costs by 38%."
    },
    {
      "location": "Salt Lake E-Commerce Fraud",
      "title": "Spotlighting Staircase Rules",
      "detail": "Captured non-linear spike `Cart > ₹40,000 AND AccountAge < 2 days` cleanly where linear regression stayed blind."
    }
  ],
  "pitfalls": [
    "Expecting trees to generalize cleanly when unconstrained (`max_depth=None` creates noisy 1-sample leaves).",
    "Assuming small training changes always leave tree structure identical—single trees have **high variance** (one split swap cascades downward!).",
    "Forgetting that `x1 + x2 > 5` diagonal relationships require clumsy staircase approximations in single-feature axis splits.",
    "Blindly one-hot encoding high-cardinality ZipCodes cleanly into hundreds of sparse shallow splits."
  ],
  "bestPractices": [
    "Visualize trained trees directly (`plot_tree` or rule text dump) so domain experts inspect logic visually.",
    "Always tune `max_depth`, `min_samples_leaf`, or `ccp_alpha` via validation checks.",
    "Remember zero `StandardScaler` is strictly needed—keep Rupee and percentage columns readable directly on node labels!",
    "Upgrade to Random Forest or XGBoost whenever pure predictive accuracy outweighs a single tree diagram."
  ],
  "hintPrompt": "Use the Attendance, MockScore, and Labs sliders above—notice how only ONE single Root-to-Leaf path lights up for any student!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why don't Decision Trees need `StandardScaler` on mixed columns `[MonthlySalary_INR (15k..180k), Siblings (0..5)]`?",
      "options": [
        {
          "label": "A",
          "text": "Splits inspect each feature independently via ordering (`<= threshold`), making uniform axis scaling irrelevant!"
        },
        {
          "label": "B",
          "text": "CART runs PCA before splitting"
        },
        {
          "label": "C",
          "text": "Decision Trees discard continuous columns automatically"
        },
        {
          "label": "D",
          "text": "Salary is converted to Cosine angle"
        }
      ],
      "correct": "A",
      "explanation": "Monotone scaling preserves sort order, leaving identical impurity thresholds intact."
    },
    {
      "id": 2,
      "scenario": "What distinguishes Decision Tree geometry from Logistic Regression?",
      "options": [
        {
          "label": "A",
          "text": "Orthogonal axis-aligned rectangles (`staircase pockets`) vs a smooth tilted hyperplane!"
        },
        {
          "label": "B",
          "text": "Circular concentric clusters vs parabola"
        },
        {
          "label": "C",
          "text": "Trees require targets y while Logistic doesn't"
        },
        {
          "label": "D",
          "text": "Zero difference in 2D space"
        }
      ],
      "correct": "A",
      "explanation": "Each internal node tests one coordinate at a time."
    }
  ],
  "labFileName": "decision_tree_concept_lab.py",
  "teacherNote": "Focus carefully on Decision tree concept (Core Foundation • Hierarchical Flowchart Models). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic0 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic0;
