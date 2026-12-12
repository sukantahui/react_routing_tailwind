import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic8_files/advantages_and_limitations_of_knn_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Advantages and limitations of KNN",
  "badgeCategory": "Tradeoffs & Limits • Curse of Dimensionality",
  "heroSummary": "Every algorithm trades strengths against blind spots. Explore KNN's remarkable advantages (zero training optimization, organic non-linear boundaries, instant data updates, natural multiclass support) against its severe real-world bottlenecks: O(N·d) query slowdowns, massive RAM retention, missing-value fragility, and the geometric Curse of Dimensionality.",
  "kpis": [
    {
      "label": "Top Strength",
      "value": "No Loss Surface",
      "sub": "Zero convergence / local-minima issues"
    },
    {
      "label": "Top Limitation",
      "value": "Curse of High D",
      "sub": "Distances blur cleanly past d > 30"
    },
    {
      "label": "Serve Bottleneck",
      "value": "O(N·d) + Full RAM",
      "sub": "Slow & heavy on million-row tables"
    },
    {
      "label": "Noise Remedy",
      "value": "Scale + Select + PCA",
      "sub": "Prune irrelevant columns first!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes KNN Remarkably Useful in Practice?",
      "body": "KNN requires zero training epochs, adapts seamlessly to arbitrary non-linear/multi-modal geometries, natively handles K>=3 multiclass labels, updates immediately when new rows arrive, and gives crystal-clear case-based explanations (`.kneighbors()`)."
    },
    {
      "heading": "Why Does the Curse of Dimensionality cripple KNN Above d ≈ 30?",
      "body": "In high-dimensional hypercubes, volume concentrates at outer edges: capturing even 10% of uniform space across d=50 dimensions requires stretching 95.5% of EVERY axis! Nearest and farthest points look almost equally far apart, erasing locality!"
    },
    {
      "heading": "How Do Irrelevant Features & Outliers Degrade KNN Silently?",
      "body": "Because all features contribute equally to distance, adding 20 uninformative noise columns adds random distance jitter drowning 2 real signals! Meanwhile, class-imbalanced regions get outvoted easily by dense majority neighbors."
    },
    {
      "heading": "When Should You Reject KNN in Favor of Trees or Linear Models?",
      "body": "Reject raw KNN whenever N > 100k requiring sub-10ms live serving latency, `d > 30` sparse text/tabular columns without PCA reduction, or when shipping training records violates privacy rules."
    }
  ],
  "metaphors": [
    {
      "icon": "🌌",
      "title": "Lost in Empty 50D Space (Curse of Dimensionality)",
      "text": "In a 1D line, neighbors sit close. In a 2D square they spread slightly; in a 50-dimensional warehouse everyone feels equally lonely in far corners, so 'nearest' loses meaning!"
    },
    {
      "icon": "🧺",
      "title": "Needle in Static Haystack",
      "text": "Every single irrelevant noisy feature adds another pile of dry hay on top of distance comparisons until the true needles disappear completely."
    },
    {
      "icon": "⚡",
      "title": "Rapid Prototype Knife vs Production Engine",
      "text": "KNN is awesome for Day-1 local baselines and visual spatial mapping, while Gradient Boosted Trees or Logistic Regression power heavy 10M-row APIs."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Strength (Advantage)",
      "Limitation (Weakness)",
      "Practical Mitigation"
    ],
    "rows": [
      [
        "Zero training epochs (`O(1)` fit)",
        "Slow query inference `O(N·d)` & large RAM",
        "KD-Tree / Ball-Tree (low d) or Prototype Reduction"
      ],
      [
        "Organic non-linear & multiclass boundaries",
        "Curse of Dimensionality (`d > 30` blurs distance)",
        "Feature Selection, L1 filtering, or PCA compression"
      ],
      [
        "Adapts immediately to newly appended examples",
        "Extreme sensitivity to unscaled units & noisy cols",
        "StandardScaler / RobustScaler inside Pipeline"
      ],
      [
        "Intuitive twin-case explanations (`.kneighbors()`)",
        "Severe minority starvation under 99:1 skew",
        "`weights='distance'`, threshold τ, or balanced sampling"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Curse of Dimensionality",
      "definition": "Phenomenon where exponential volume explosion in high dimensions turns sparse neighborhoods empty and collapses contrast between nearest and farthest points.",
      "relevance": "Primary theoretical limit on raw high-D KNN accuracy."
    },
    {
      "term": "Neighborhood Sparsity",
      "definition": "Cube edge formula `r = f^(1/d)` proving high dimensions require expanding radius almost across entire feature range just to catch fraction f of samples.",
      "relevance": "Quantifies directly why KNN loses 'locality' past d ≈ 20–30."
    },
    {
      "term": "Brute-Force Latency Barrier",
      "definition": "Evaluating distance against every stored instance for every live web request.",
      "relevance": "Motivates ANN indexes (HNSW / FAISS) or switching to eager classifiers."
    },
    {
      "term": "Intrinsic Dimensionality",
      "definition": "True lower-dimensional manifold count underlying seemingly high-dimensional data (exploitable via PCA prior to KNN).",
      "relevance": "Explains why PCA + KNN rescues high-D correlated sensors cleanly."
    }
  ],
  "studioMode": "pros_cons_complexity",
  "formulas": [
    {
      "name": "Curse of Dimensionality Cube Edge Law",
      "equation": "Edge Fraction Needed:  l = f^(1 / d)    (e.g., f=0.10: d=2 -> 31.6%, d=10 -> 79.4%, d=50 -> 95.5%!)",
      "notes": "At d=50 dimensions, grabbing 10% nearest points spans >95% of every feature range — NOT 'local' at all!"
    },
    {
      "name": "Relative Distance Contrast Collapse",
      "equation": "( d_max - d_min ) / d_min  ->  0   as   d -> ∞",
      "notes": "Under independent dimensions, ratio of farthest to nearest Euclidean neighbor converges toward 1.0!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Genomic & Survey Project",
      "title": "Rescuing Overwhelmed 80-Column KNN Using PCA(10)",
      "detail": "Adding 65 noisy survey columns dropped KNN validation accuracy from 88% down to 54% ('Curse of Dimensionality'). Compressing uncorrelated variance via PCA down to 8 components lifted test accuracy straight back to 87%!"
    },
    {
      "location": "Barrackpore Tuition Recommendation Service",
      "title": "Instant Prototyping Before Replacing at Scale",
      "detail": "Sukanta Hui showed Debangshu how KNN built a working 90%-accurate batch recommender in 15 lines on Day 1 for 400 learners — later migrated cleanly once enrollment passed 100k."
    }
  ],
  "pitfalls": [
    "Blindly dumping 100 raw un-pruned features into KNN expecting 'more columns = higher accuracy'.",
    "Serving raw un-indexed brute KNN inside real-time mobile backends with 500k historical rows.",
    "Leaving `NaN` values or categorical text unhandled — both crash distance computation outright."
  ],
  "bestPractices": [
    "Run Feature Selection (correlation / mutual info / L1 filter) or PCA BEFORE feeding moderate/high-D inputs into KNN.",
    "Test KNN first as a fast non-linear benchmark on clean `d <= 15` spatial/tabular sets.",
    "Always monitor memory MB & p95 inference latency (ms) alongside test F1 score."
  ],
  "hintPrompt": "Calculate mentally: For a hypercube holding uniform training data, capturing 10% (`f = 0.10`) local neighbors in 1D takes `10%` of the line. How wide does the edge become in 2D (`√0.10`) vs 100D (`0.10^(1/100)`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "An engineer adds 40 completely random irrelevant noise columns alongside 3 true predictive features before fitting StandardScaler + KNN. What happens to Test Accuracy?",
      "options": [
        {
          "label": "A",
          "text": "Drops sharply because random noise features inflate Euclidean sums equally, drowning the 3 true signals"
        },
        {
          "label": "B",
          "text": "Improves automatically because KNN ignores useless columns"
        },
        {
          "label": "C",
          "text": "Stays identical always"
        },
        {
          "label": "D",
          "text": "Training speed slows while accuracy rises"
        }
      ],
      "correct": "A",
      "explanation": "KNN has no automatic feature selection (`coef_=0` doesn't exist!); every noisy dimension distorts neighborhood distances."
    },
    {
      "id": 2,
      "scenario": "In `d = 50` dimensions with uniform features, capturing 10% of the data volume requires covering roughly what fraction of each individual feature's axis range (`0.10^(1/50)`)?",
      "options": [
        {
          "label": "A",
          "text": "~95.5% of every axis (locality completely lost!)"
        },
        {
          "label": "B",
          "text": "10.0% of every axis"
        },
        {
          "label": "C",
          "text": "0.2% of every axis"
        },
        {
          "label": "D",
          "text": "31.6% of every axis"
        }
      ],
      "correct": "A",
      "explanation": "`0.10^(1/50) ≈ 0.955` — proving mathematically why 'nearest neighbors' stop being local in high dimensions!"
    }
  ],
  "labFileName": "advantages_and_limitations_of_knn_lab.py",
  "teacherNote": "Keep `0.10^(1/d)` in your back pocket for viva questions! Showing an examiner that capturing 10% of points in 50 dimensions stretches across 95.5% of every axis explains the Curse of Dimensionality in 5 seconds!"
};

export default function Topic8() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
