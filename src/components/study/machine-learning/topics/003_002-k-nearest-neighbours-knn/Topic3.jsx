import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic3_files/euclidean_distance_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Euclidean distance",
  "badgeCategory": "Metric Deep Dive • N-Dimensional Pythagoras",
  "heroSummary": "Euclidean distance is the default distance backbone of KNN (`metric='minkowski', p=2`). Derive it cleanly from the Pythagorean Theorem across 2D, 3D, and d dimensions, explore squared-distance computational shortcuts, and examine why unscaled units warp Euclidean geometry.",
  "kpis": [
    {
      "label": "2D Formula",
      "value": "√[(x₂-x₁)²+(y₂-y₁)²]",
      "sub": "Pythagorean straight line"
    },
    {
      "label": "d-Dim Form",
      "value": "√ Σ (a_j - b_j)²",
      "sub": "||a - b||₂ vector L₂ norm"
    },
    {
      "label": "Speed Trick",
      "value": "Skip sqrt() to Sort!",
      "sub": "√ is strictly monotonic"
    },
    {
      "label": "Default in sklearn",
      "value": "minkowski (p = 2)",
      "sub": "Isotropic rotation-invariant"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Euclidean Distance?",
      "body": "Euclidean distance measures the straight-line geometric distance between two points in d-dimensional space via the L₂ norm of their difference vector: d(a, b) = √(Σ_{j=1}^d (a_j - b_j)²)."
    },
    {
      "heading": "Why Is Euclidean Distance Default in KNN?",
      "body": "Euclidean geometry matches everyday physical intuition smoothly, is rotation-invariant across continuous axes, differentiable everywhere except zero, and integrates seamlessly with KD-Trees and BLAS vectorized matrix operations."
    },
    {
      "heading": "How Can Programs Rank Neighbors Faster Without Calling `sqrt()`?",
      "body": "Because √u is strictly monotonic increasing for u >= 0, sorting squared distances Σ(a_j - b_j)² produces the EXACT same nearest-neighbor order while avoiding thousands of `sqrt()` CPU calls (only run `sqrt()` if printing distances!)."
    },
    {
      "heading": "When Does Euclidean Distance Misbehave?",
      "body": "Two scenarios break Euclidean distance quickly: (1) unscaled wide-range features dominating squared sums, and (2) high-dimensional curse (`d > 30`) where squared small noises blur close vs distant neighbors."
    }
  ],
  "metaphors": [
    {
      "icon": "📐",
      "title": "Pythagoras Elevated to d Dimensions",
      "text": "In 2D, a² + b² = c² measures a ruler line across paper; adding a 3rd, 4th, or 10th feature simply adds more squared terms inside the same square root!"
    },
    {
      "icon": "🚀",
      "title": "Monotonic Square-Root Shortcut",
      "text": "If Student A has squared distance 9 and Student B has 25, you already know 3 < 5 without pulling out a calculator for square roots!"
    },
    {
      "icon": "🫧",
      "title": "Isotropic Round Bubble",
      "text": "Constant Euclidean distance sweeps a perfectly round circle (2D) or sphere (3D) treating every compass direction identically once features share equal scales."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimensions",
      "Example Points",
      "Squared Sum Σ(Δ²)",
      "Euclidean Distance √Sum"
    ],
    "rows": [
      [
        "1D Feature",
        "x=3 vs x=11",
        "(11 - 3)² = 64",
        "√64 = 8.00 (simply |Δx|)"
      ],
      [
        "2D (3-4-5 Triple)",
        "(1, 2) vs (4, 6)",
        "3² + 4² = 25",
        "√25 = 5.00"
      ],
      [
        "3D Triple",
        "(0, 0, 0) vs (2, -3, 6)",
        "4 + 9 + 36 = 49",
        "√49 = 7.00"
      ],
      [
        "4D Scaled Features",
        "(1,2,0,1) vs (2,0,2,3)",
        "1 + 4 + 4 + 4 = 13",
        "√13 ≈ 3.606"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L₂ Vector Norm (||x - y||₂)",
      "definition": "Standard Euclidean vector length computed as square root of dot product (x-y)·(x-y).",
      "relevance": "Core algebraic representation behind BLAS distance acceleration."
    },
    {
      "term": "Squared Euclidean Distance",
      "definition": "Sum of squared differences Σ(x_i - y_i)² before taking square root.",
      "relevance": "Order-preserving speedup for top-K neighbor selection."
    },
    {
      "term": "Isotropy (Rotation Invariance)",
      "definition": "Property that rotating coordinate axes leaves all pairwise Euclidean distances completely unchanged.",
      "relevance": "Distinguishes L₂ circles from Manhattan L₁ axis-aligned diamonds."
    },
    {
      "term": "Matrix Gram Trick",
      "definition": "Computing all pairwise squared distances via ||A||² + ||B||² - 2 A B^T in one vectorized matrix multiply.",
      "relevance": "Powers fast `algorithm='brute'` batch KNN inside NumPy/sklearn."
    }
  ],
  "studioMode": "distance_metrics",
  "formulas": [
    {
      "name": "d-Dimensional Euclidean Formula",
      "equation": "d_E(x, y) = √( Σ_{j=1}^d (x_j - y_j)² )",
      "notes": "Notice every coordinate gap is squared first (eliminating negative signs), summed, and square-rooted last."
    },
    {
      "name": "Vectorized Gram Expansion (Fast Batch)",
      "equation": "||x - y||² = ||x||² + ||y||² - 2 (x · y)",
      "notes": "Allows computing 10,000 × 10,000 distances simultaneously using optimized matrix multiplication!"
    }
  ],
  "caseStudies": [
    {
      "location": "Chandan Pukur Geospatial Delivery Hub",
      "title": "Dispatching Closest Courier via Squared Distance Speedup",
      "detail": "Mahima avoided unnecessary square-root calls across 15,000 dispatch pings per minute by ranking candidates purely on `(dx*dx + dy*dy)` before verifying exact radius on the winner."
    },
    {
      "location": "Barrackpore Tuition Performance Clusters",
      "title": "Pythagorean Triple Grading Verification",
      "detail": "Sukanta Hui designed quick lab checks using clean (3,4,5) and (5,12,13) triples so learners could audit Euclidean neighbor code mentally in seconds without floating-point guesswork."
    }
  ],
  "pitfalls": [
    "Forgetting the outer square root when reporting numeric distance values (`reporting 25 instead of 5`), even though top-K sorting order stayed right!",
    "Squaring coordinates AFTER summing (`(Σ Δx_j)²`) instead of summing AFTER squaring (`Σ (Δx_j)²`) — catastrophic cancellation bug!",
    "Computing `1 - cos` vs Euclidean carelessly across unscaled vectors."
  ],
  "bestPractices": [
    "Use `math.hypot(*deltas)` or `math.sqrt(sum((a - b) ** 2 for a, b in zip(x, y)))` cleanly in Python 3.8+ (handles overflow safely too!).",
    "Skip `sqrt()` strictly during internal K-neighbor ranking if latency matters, and apply `sqrt()` once for reporting.",
    "Always scale mixed-unit features beforehand so squared rupee gaps don't erase all other features."
  ],
  "hintPrompt": "Think quickly: Someone accidentally writes `(sum(a - b for a, b in zip(P, Q))) ** 2` instead of `sum((a - b) ** 2 ...)`. What happens between `P = (0, 5)` and `Q = (5, 0)`?!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Find exact Euclidean distance between 3D points A(2, -1, 4) and B(5, 3, 4).",
      "options": [
        {
          "label": "A",
          "text": "5.00"
        },
        {
          "label": "B",
          "text": "25.00"
        },
        {
          "label": "C",
          "text": "7.00"
        },
        {
          "label": "D",
          "text": "3.50"
        }
      ],
      "correct": "A",
      "explanation": "Δ = (3, 4, 0) => sqrt(3² + 4² + 0²) = sqrt(9 + 16) = sqrt(25) = 5.0."
    },
    {
      "id": 2,
      "scenario": "Why is sorting candidates by squared Euclidean distance `d²` guaranteed to select the exact same K nearest neighbors as sorting by `√(d²)`?",
      "options": [
        {
          "label": "A",
          "text": "Square root is strictly monotonically increasing on non-negative reals"
        },
        {
          "label": "B",
          "text": "d² always equals d cleanly"
        },
        {
          "label": "C",
          "text": "Sorting ignores negative distances"
        },
        {
          "label": "D",
          "text": "StandardScaler removes square roots"
        }
      ],
      "correct": "A",
      "explanation": "For a, b >= 0, `a < b <=> √a < √b` always holds cleanly."
    }
  ],
  "labFileName": "euclidean_distance_lab.py",
  "teacherNote": "Always double check that you squared EACH feature difference separately before summing (`Σ(Δx_j)²`), never after (`(ΣΔx_j)²`)! And use clean triples like (3,4,5) and (5,12,13) to test distance code quickly."
};

export default function Topic3() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
