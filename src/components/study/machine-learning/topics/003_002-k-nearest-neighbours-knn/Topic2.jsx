import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic2_files/distance_concept_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Distance concept",
  "badgeCategory": "Metric Geometry • Similarity & Dissimilarity",
  "heroSummary": "Distance defines what 'near' actually means inside KNN! Compare Euclidean (L₂), Manhattan (L₁), Minkowski (L_p), Chebyshev (L∞), and Cosine similarity across continuous coordinates, grid paths, outlier sensitivity, and sparse vectors.",
  "kpis": [
    {
      "label": "Metric Axioms",
      "value": "4 Rules Required",
      "sub": "Non-neg, Identity, Symm, Triangle"
    },
    {
      "label": "Manhattan (L₁)",
      "value": "Σ |x_i - y_i|",
      "sub": "Grid taxi path; robust to outliers"
    },
    {
      "label": "Euclidean (L₂)",
      "value": "√ Σ (x_i - y_i)²",
      "sub": "Straight ruler distance (default)"
    },
    {
      "label": "Chebyshev (L∞)",
      "value": "max |x_i - y_i|",
      "sub": "Worst single-axis difference"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Distance in Machine Learning?",
      "body": "Distance d(x, y) is a non-negative real scalar measuring dissimilarity between two feature vectors x and y: smaller distance implies higher similarity, and d(x, x) = 0 means identical vectors."
    },
    {
      "heading": "Why Does Metric Choice Change Which Neighbors Win?",
      "body": "Squaring large differences (L₂ Euclidean) magnifies a single extreme gap across one feature dramatically, whereas summing absolute gaps (L₁ Manhattan) treats errors linearly and resists outlier spikes cleanly."
    },
    {
      "heading": "How Do Minkowski Parameter `p`, L₁, L₂, and L∞ Unify?",
      "body": "Minkowski distance (Σ |x_i - y_i|^p)^(1/p) generalizes nearly everything: p = 1 yields Manhattan City-Block, p = 2 yields Euclidean straight line, and taking p -> ∞ yields Chebyshev maximum coordinate gap!"
    },
    {
      "heading": "When Should You Switch Away From Default Euclidean (p=2)?",
      "body": "Use Manhattan (p=1) for grid/discrete counts or noisy outliers, Hamming distance for binary/categorical matching, and Cosine distance when text/embedding vector angle matters more than document length!"
    }
  ],
  "metaphors": [
    {
      "icon": "🚕",
      "title": "Yellow Taxi in Salt Lake Blocks (Manhattan L₁)",
      "text": "A taxi cannot fly diagonally through buildings — it drives horizontal avenues plus vertical lanes (|Δx| + |Δy|)."
    },
    {
      "icon": "🦅",
      "title": "As the Crow Flies (Euclidean L₂)",
      "text": "A bird flying straight over rooftops travels √(Δx² + Δy²), always <= the city-block driving distance!"
    },
    {
      "icon": "♟️",
      "title": "King Moves on Chessboard (Chebyshev L∞)",
      "text": "Because a Chess King steps diagonally too, steps between squares depend solely on whichever axis gap is wider: max(|Δx|, |Δy|)!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Distance Metric",
      "Formula",
      "Best Domain Use",
      "Strength / Weakness"
    ],
    "rows": [
      [
        "Manhattan (L₁, p=1)",
        "Σ |x_i - y_i|",
        "High-D sparse tables, discrete counts, noisy outliers",
        "Robust to single large feature spike; linear scaling"
      ],
      [
        "Euclidean (L₂, p=2)",
        "√ Σ (x_i - y_i)²",
        "Continuous physical geometry, well-scaled low-D",
        "Intuitive diagonal shortest path; sensitive to outliers & scale"
      ],
      [
        "Minkowski (General p)",
        "(Σ |x_i - y_i|^p)^(1/p)",
        "Tunable sensitivity in `KNeighborsClassifier(p=...)`",
        "Unifies L₁ (p=1), L₂ (p=2), L∞ (p->∞)"
      ],
      [
        "Chebyshev (L∞)",
        "max_i |x_i - y_i|",
        "Warehouse robotics, tolerance bottle-neck checks",
        "Measures only the worst single deviation"
      ],
      [
        "Cosine Distance",
        "1 - (x·y)/(||x|| ||y||)",
        "TF-IDF text similarity, NLP document embeddings",
        "Ignores document length magnitude; tracks direction angle"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Metric Space Axioms",
      "definition": "Four formal requirements: (1) d(x,y)>=0, (2) d(x,y)=0 <=> x=y, (3) Symmetry d(x,y)=d(y,x), (4) Triangle Inequality d(x,z)<=d(x,y)+d(y,z).",
      "relevance": "Required for spatial KD-Tree / Ball-Tree pruning guarantees!"
    },
    {
      "term": "Minkowski Family (L_p)",
      "definition": "Parameterized norm family interpolating smoothly between grid L₁, Euclidean L₂, and max-gap L∞.",
      "relevance": "Configured directly via `p=` argument in sklearn KNN."
    },
    {
      "term": "Triangle Inequality",
      "definition": "Direct distance between two points never exceeds detouring via any third point: d(A,C) <= d(A,B) + d(B,C).",
      "relevance": "Allows Ball-Tree & KD-Tree to skip distant clusters without measuring every row!"
    },
    {
      "term": "Curse of L₂ Squaring",
      "definition": "Squaring one noisy feature difference (say 10²=100) dominates ten clean small matches (0.5²=0.25).",
      "relevance": "Why Manhattan L₁ often outperforms Euclidean once dimensions grow above 15–20."
    }
  ],
  "studioMode": "distance_metrics",
  "formulas": [
    {
      "name": "Minkowski Distance (General L_p)",
      "equation": "d_p(x, y) = ( Σ_{i=1}^d |x_i - y_i|^p )^(1 / p)",
      "notes": "p=1 -> Manhattan | p=2 -> Euclidean | p->∞ -> Chebyshev max|x_i - y_i|."
    },
    {
      "name": "Metric Ordering Inequality (Any P, Q)",
      "equation": "Chebyshev (L∞)  ≤  Euclidean (L₂)  ≤  Manhattan (L₁)",
      "notes": "Always true! Diagonal straight line never exceeds rectangular taxi blocks and never falls below largest coordinate step."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Document Search Engine",
      "title": "Why Cosine Beat Euclidean on Bengali/English News Articles",
      "detail": "A 2,000-word cricket match report repeated words 5× more than a 400-word summary on the identical topic. Cosine angle paired them cleanly at 0.04 distance while raw Euclidean put them far apart!"
    },
    {
      "location": "Barrackpore Warehouse AGV Bots",
      "title": "Aisle Grid Navigation Using Manhattan L₁",
      "detail": "Because automated shelf carts turn strictly along perpendicular racks, L₁ travel time matched real floor movement identically whereas straight-line Euclidean passed illegally through shelves."
    }
  ],
  "pitfalls": [
    "Using Cosine Distance directly on features where magnitude IS critical (e.g., `[₹20k salary, 2 yrs]` vs `[₹2,00,000, 20 yrs]` have zero angle difference yet vastly different credit tiers!).",
    "Passing categorical labels without One-Hot / Hamming distance into Euclidean math.",
    "Breaking Triangle Inequality with custom non-metric similarity hacks inside tree-based KNN (`algorithm='kd_tree'`)."
  ],
  "bestPractices": [
    "Sweep `p=[1, 2]` alongside `K` in cross-validation (`GridSearchCV`) — switching p=2 to p=1 frequently rescues noisy high-D datasets!",
    "Use Cosine Distance strictly for normalized text/embedding directional comparisons, NOT raw income/age vectors.",
    "Remember the sanity ordering `L_inf <= L_2 <= L_1` whenever checking distance problems manually."
  ],
  "hintPrompt": "Verify quickly: Between P(1, 2) and Q(4, 6), without touching a calculator, order Manhattan (L₁), Euclidean (L₂), and Chebyshev (L∞) values cleanly from smallest to largest!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For vectors P=(1, 2) and Q=(4, 6), compute Chebyshev (L∞), Euclidean (L₂), and Manhattan (L₁) distances.",
      "options": [
        {
          "label": "A",
          "text": "L∞ = 4, L₂ = 5, L₁ = 7"
        },
        {
          "label": "B",
          "text": "L∞ = 7, L₂ = 5, L₁ = 4"
        },
        {
          "label": "C",
          "text": "L∞ = 3, L₂ = 7, L₁ = 5"
        },
        {
          "label": "D",
          "text": "L∞ = 4, L₂ = 25, L₁ = 7"
        }
      ],
      "correct": "A",
      "explanation": "Δx=3, Δy=4 -> L∞=max(3,4)=4; L₂=sqrt(9+16)=5; L₁=3+4=7."
    },
    {
      "id": 2,
      "scenario": "When comparing two news articles of vastly different word lengths (200 words vs 2,000 words on the same topic), which metric ignores length inflation cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Cosine Distance (angle between vectors)"
        },
        {
          "label": "B",
          "text": "Unscaled Euclidean Distance"
        },
        {
          "label": "C",
          "text": "Chebyshev Distance"
        },
        {
          "label": "D",
          "text": "Hamming Distance"
        }
      ],
      "correct": "A",
      "explanation": "Cosine measures orientation angle θ rather than vector magnitude ||v||."
    }
  ],
  "labFileName": "distance_concept_lab.py",
  "teacherNote": "Always draw the 2D right-angled triangle for Manhattan (legs `|Δx| + |Δy|`), Euclidean (hypotenuse `√(Δx²+Δy²)`), and Chebyshev (`max(|Δx|,|Δy|)`) — one sketch anchors all three formulas permanently!"
};

export default function Topic2() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
