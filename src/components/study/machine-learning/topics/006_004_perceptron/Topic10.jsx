import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic10_files/linearly_separable_data_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Linearly separable data",
  "badgeCategory": "Theory • Convex Hull Disjointness, Margin γ > 0 & Novikoff Guarantee",
  "heroSummary": "Two labeled classes `C_+` and `C_-` are **Linearly Separable** iff there exists parameters `(w, b)` such that **`w·x + b > 0` for all `x in C_+`** and **`w·x + b < 0` for all `x in C_-`**. Equivalently in geometry, their **disjoint Convex Hulls never intersect**—making `AND` and `OR` solvable (`100%`) while `XOR` fails permanently!",
  "kpis": [
    {
      "label": "Geometric Test",
      "value": "Disjoint Convex Hulls",
      "sub": "CH(C₀) ∩ CH(C₁) = ∅"
    },
    {
      "label": "Positive Margin",
      "value": "γ > 0 Exists",
      "sub": "Strict gap corridor open"
    },
    {
      "label": "Convergence",
      "value": "Guaranteed 0 Errors",
      "sub": "Novikoff finiteness holds"
    },
    {
      "label": "High-D quirk",
      "value": "d >= n-1 Likely",
      "sub": "Cover's Theorem easy fit!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Formal & Geometric Definitions of Linear Separability",
      "body": "Algebraically: there exists `(w, b)` satisfying **`y_i (w·x_i + b) > 0`** for ALL `n` points (`using y_i in {-1, +1}`). Geometrically (Hyperplane Separation Theorem): the **Convex Hull** (`rubber band stretched tightly around all points of one class`) of Class `0` and the Convex Hull of Class `1` are **completely disjoint (`CH(C_0) ∩ CH(C_1) = empty`)**!",
      "bulletPoints": [
        "Try stretching an imaginary rubber band around Class 0 and another around Class 1.",
        "If the rubber bands touch or cross anywhere (`like XOR diagonals crossing at (0.5, 0.5)!`), NO linear separator exists!",
        "If a strict clear gap remains between rubber bands, **infinitely many** hyperplanes cut cleanly."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear Separability Governs Perceptron Success vs. Infinite Cycling",
      "body": "Linear separability is BOTH a **sufficient AND necessary condition** for zero-error Perceptron convergence! When strictly separable (`gamma > 0`), Novikoff guarantees finite convergence to 0 errors. When non-separable (`even 1 noisy flipped dot inside opposing hull!`), Perceptron NEVER converges and oscillates forever!",
      "bulletPoints": [
        "One single noisy mislabeled point sitting inside the opposite class's hull breaks separability!",
        "Explains why `Cover's Theorem` makes high-D (`d >> n`) data deceptively easy to separate linearly.",
        "Real noisy tabular benchmarks almost ALWAYS overlap slightly -> check validation!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Testing Linear Separability Programmatically on Small/Medium Datasets",
      "body": "How can an engineer verify rigorously whether dataset `(X, y)` is linearly separable? **(1)** Run a Perceptron with high `max_iter` (`hitting errors == 0 proves separable!`); **(2)** Solve a **Linear Program (LP)** or **Hard-Margin SVM (`C = 1e6`)** checking whether `100%` training separation holds cleanly!",
      "bulletPoints": [
        "Warning: Stopping Perceptron at arbitrary finite `max_iter` might miss tiny narrow gaps (`low gamma -> slow (R/gamma)^2!`).",
        "LP feasibility check (`y_i (w·x_i + b) >= 1`) answers exact separability in polynomial time without guessing `max_iter`!",
        "Visual rubber-band hull plots verify 2D cases effortlessly."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When High Dimensions Trick You (`Cover's Theorem` Overfitting Warning)",
      "body": "**Cover's Theorem (1965)** proves random binary labels on `n` points in `d` dimensions almost certainly become **linearly separable as `d` approaches or exceeds `n`** (specifically `2 * n` random flips split linearly when `d ~ n`)! Thus 100% training accuracy on `100` samples in `200` genes is often pure **high-D overfitting**, NOT real signal!",
      "bulletPoints": [
        "Any `n <= d + 1` points in general position are **100% linearly separable for EVERY possible binary labeling** (`VC dimension = d + 1`!)!",
        "Check **held-out test accuracy** rather than celebrating high-D `100%` training splits!",
        "Add `L2 regularization` or feature reduction when `d` rivals `n`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two Non-Overlapping Fenced Pastures (`Convex Hulls`)",
      "text": "Shrink-wrap sheep (`C_0`) in one tight rubber band and goats (`C_1`) in another. If those two taut plastic hulls don't touch at `(0.5, 0.5)`, you can always slide a straight wooden plank between them!"
    },
    {
      "title": "XOR Diagonal X-Intersection",
      "text": "Connecting `XOR` positives `(0,1)—(1,0)` and negatives `(0,0)—(1,1)` makes TWO crossing segments intersecting right at `(0.5, 0.5)`—shared midpoint inside BOTH hulls proves impossibility in 1 second!"
    }
  ],
  "comparisonTable": {
    "title": "Separability Gallery & Linear Capacity Facts",
    "headers": [
      "Dataset / Pattern",
      "Convex Hulls Disjoint?",
      "1-Layer Perceptron Outcome",
      "VC-Dimension / Note"
    ],
    "rows": [
      [
        "**AND, OR, NAND, NOR** (2D)",
        "**Yes**",
        "Converges cleanly (`0` errors)",
        "Single corner cleanly isolated"
      ],
      [
        "**XOR / XNOR** (2D)",
        "**No** (`diagonals intersect at (0.5,0.5)`)",
        "Oscillates infinitely (`max <= 75%`)",
        "Classic non-separable parity benchmark"
      ],
      [
        "**1D Threshold** `[0, 1] vs [2, 3]`",
        "**Yes** (`gap (1, 2)`)",
        "Converges cleanly",
        "1D `A-B-A` interleaving fails!"
      ],
      [
        "**Concentric Bullseye Rings**",
        "**No** (`inner inside outer hull`)",
        "Fails cleanly (`slices half rings`)",
        "Needs radial lift `x_1^2 + x_2^2` or MLP"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linearly Separable",
      "definition": "Existence of `(w, b)` achieving zero mistakes (`y_i(w·x_i + b) > 0` everywhere).",
      "relevance": "Prerequisite for Novikoff convergence."
    },
    {
      "term": "Convex Hull (`CH`)",
      "definition": "Smallest convex polygon/polytope enclosing every point of a given class.",
      "relevance": "Disjoint hulls <=> linearly separable!"
    },
    {
      "term": "Margin (`γ`)",
      "definition": "Minimum Euclidean distance from any sample to an optimal separating hyperplane.",
      "relevance": "Controls `(R/γ)^2` training steps."
    },
    {
      "term": "VC Dimension",
      "definition": "Max dataset size a model class can shatter arbitrarily (`d + 1` for linear hyperplanes in `R^d`).",
      "relevance": "Explains `n <= d + 1` trivial fits."
    },
    {
      "term": "Cover's Theorem",
      "definition": "Complex non-linear datasets become more likely linearly separable when projected higher nonlinearly.",
      "relevance": "Motivates hidden layers & kernels."
    },
    {
      "term": "1D Sandwich (`A-B-A`)",
      "definition": "Alternating 1D points `[0->A, 1->B, 2->A]` (`impossible in 1D without lifting to x^2`).",
      "relevance": "Simplest 1D non-separable trap."
    }
  ],
  "studioMode": "boundary",
  "formulas": [
    {
      "name": "Convex Hull Non-Separability Proof (XOR)",
      "equation": "0.5*(0,0) + 0.5*(1,1) = (0.5, 0.5) = 0.5*(0,1) + 0.5*(1,0)   ==>   CH(0) intersect CH(1) != empty!",
      "note": "Two linear half-spaces CANNOT simultaneously keep `(0.5, 0.5)` strictly `< 0` and strictly `>= 0`!"
    },
    {
      "name": "Linear Classifier VC-Dimension",
      "equation": "VC_dim( Perceptron in R^d ) = d + 1   (e.g., 3 arbitrary points shatterable in R^2; 4th XOR fails!)",
      "note": "Any `3` non-collinear points in 2D (`even all 2^3 = 8 labelings`) are ALWAYS linearly separable!"
    }
  ],
  "caseStudies": [
    {
      "domain": "VC-Dimension Intuition: 3 vs. 4 Points in 2D",
      "title": "Why ANY `3` Non-Collinear 2D Points Shatter Perfectly Yet `4` Break (`XOR`)",
      "detail": "Pick any triangle of 3 dots in 2D: all `8` possible `{0, 1}` binary colorings can be cut by a straight line! Add a 4th opposite corner dot (`XOR` rectangle) and separability fails.",
      "outcome": "Visually justifies `VC_dim(R^d) = d + 1` effortlessly."
    },
    {
      "domain": "Iris Dataset: `Setosa` vs `Versicolor/Virginica`",
      "title": "Botanical Flower Measurements Classic Separability Split",
      "detail": "In Fisher's Iris dataset, **Iris Setosa (`Class 0`)** sits completely linearly separable from Versicolor & Virginica, whereas **Versicolor vs. Virginica** overlap along petal boundaries!",
      "outcome": "Ideal benchmark contrasting clean Perceptron convergence vs. noisy overlap!"
    }
  ],
  "pitfalls": [
    "Celebrating `100%` training accuracy when `features d >= samples n` without checking test accuracy (`guarantees overfitting via Cover's Theorem / VC dim!`).",
    "Assuming 1D interleaved points (`x = [-2, 0, +2], y = [0, 1, 0]`) are linearly separable (`convex hull [-2..+2] swallows 0!`).",
    "Adding 1 mislabeled outlier right across a boundary (`breaks separability instantly -> infinite loop without max_iter`)."
  ],
  "bestPractices": [
    "Always inspect **2D scatter / PCA / Convex Hull** geometry before assuming linear separability.",
    "Keep `n >> d` (`many samples per feature`) or regularize heavily (`L2`) to prevent accidental trivial high-D fits.",
    "Whenever data fails linear separation genuinely, lift features (`x_1 x_2`, `x_i^2`, RBF kernel) or upgrade to a **2-Layer MLP**."
  ],
  "hintPrompt": "Test **3 points vs 4 points**: In 2D (`d = 2`), why is `CH(C_0)` overlapping `CH(C_1)` mathematically IMPOSSIBLE for ANY subset coloring of just 3 non-collinear points, yet POSSIBLE on 4 (`XOR`)?",
  "diagnosticQuestions": [
    {
      "id": "perc10_q1",
      "scenario": "Which exact geometric theorem characterizes whether finite datasets `C_0` and `C_1` are linearly separable?",
      "options": [
        {
          "label": "A",
          "text": "Their **Convex Hulls are strictly disjoint** (`CH(C_0) ∩ CH(C_1) = ∅`)"
        },
        {
          "label": "B",
          "text": "Both classes have identical sample variance"
        },
        {
          "label": "C",
          "text": "Dataset contains zero negative input values"
        },
        {
          "label": "D",
          "text": "Sample counts `|C_0| == |C_1|` strictly"
        }
      ],
      "correct": "A",
      "explanation": "By the Hyperplane Separation Theorem, two finite point sets separate cleanly via a hyperplane iff their convex hulls do not intersect!"
    },
    {
      "id": "perc10_q2",
      "scenario": "What is the exact **VC-Dimension** (maximum points shatterable for ALL arbitrary label assignments) of a 2D Perceptron with bias (`w_1 x_1 + w_2 x_2 + b`)?",
      "options": [
        {
          "label": "A",
          "text": "`3` (`d + 1 = 2 + 1`)"
        },
        {
          "label": "B",
          "text": "`2`"
        },
        {
          "label": "C",
          "text": "`4`"
        },
        {
          "label": "D",
          "text": "Infinite"
        }
      ],
      "correct": "A",
      "explanation": "In `R^d`, hyperplanes with bias hold `d + 1` degrees of freedom (`VC_dim = d + 1`), shattering any 3 non-collinear 2D points while failing 4-point XOR!"
    }
  ],
  "labFileName": "linearly_separable_data_lab.py",
  "teacherNote": "Use the **Rubber-Band Convex Hull Test** (`(0.5, 0.5)` lies inside BOTH XOR convex combinations!) and **`VC_dim = d + 1`** together—students grasp both geometric necessity AND high-dimensional overfitting simultaneously!"
};

export default function Topic10() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
