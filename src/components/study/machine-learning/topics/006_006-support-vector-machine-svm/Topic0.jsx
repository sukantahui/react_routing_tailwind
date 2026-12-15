import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic0_files/support_vector_machine_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Support Vector Machine concept",
  "badgeCategory": "Foundations • Large-Margin Geometric Classification",
  "heroSummary": "**Support Vector Machine (SVM)** is a convex supervised learning framework that separates classes not with any arbitrary dividing line, but with the **widest possible empty buffer corridor (street)** anchored strictly on the closest borderline points (**Support Vectors**).",
  "kpis": [
    {
      "label": "Core Objective",
      "value": "Max Margin 2/||w||",
      "sub": "Widest safe separation street"
    },
    {
      "label": "Optimum Guarantee",
      "value": "Strictly Convex QP",
      "sub": "Single unique global optimum"
    },
    {
      "label": "Sparse Dependency",
      "value": "Support Vectors Only",
      "sub": "Interior points ignored (alpha=0)"
    },
    {
      "label": "Non-Linear Power",
      "value": "Kernel Trick",
      "sub": "RBF & Poly implicit inner products"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "A Road-Building Approach to Classifying Data",
      "body": "While Logistic Regression models conditional probabilities `P(y=1|x)` across every dot, **SVM** directly constructs the geometric **centerline of the widest empty highway** between `+1` and `-1` classes!",
      "bulletPoints": [
        "Invented by Vladimir Vapnik & Alexey Chervonenkis (`VC Statistical Learning Theory`).",
        "Minimizing `(1/2)||w||^2` forces the geometric street width `2/||w||` as large as feasible.",
        "Solution depends exclusively on boundary **support vectors** (`sparse dual weight representation`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Any Random Separating Line Fails Unseen Test Data",
      "body": "Infinitely many straight lines can score **100% training accuracy** on separable data (`Perceptron stops on the very first line it stumbles upon!`). Yet a line hugging one class fails immediately under tiny sensor jitter—maximizing margin builds maximum **generalization robustness**!",
      "bulletPoints": [
        "Shrinks upper bound on **VC Generalization Error** without needing distribution assumptions.",
        "Convex quadratic optimization eliminates random seed local-minima traps (`unlike MLPs`).",
        "Handles wide `P >> N` feature spaces (`text TF-IDF, genomics`) cleanly via dual `N x N` Gram matrix."
      ]
    },
    {
      "tag": "HOW",
      "heading": "From Constrained Street Maximization to Hinge Loss + L2",
      "body": "Scale every feature first (`StandardScaler`), pick classes `{ -1, +1 }`, and solve the regularized convex hinge loss **`min 0.5 ||w||^2 + C Σ max(0, 1 - y_i(w^T x_i + b))`** (`primal`) or its **`alpha_i` Gram-matrix dual**!",
      "bulletPoints": [
        "Primal works linearly (`O(N P)` very fast for massive datasets via `LinearSVC` / SGD).",
        "Dual works identically with kernels `K(x_i, x_j)` to bend non-linear boundaries (`RBF / Poly`).",
        "At prediction time, sign `sign(Σ alpha_i y_i K(x_i, x) + b)` runs only across non-zero `alpha_i > 0`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where SVM Shines vs. Where Trees or Deep Nets Win",
      "body": "Reach for **SVM** on clean **medium-sized tabular sets (`N < 50,000`)**, **high-dimensional sparse text (`P >> N`)**, bioinformatics microarray signatures, and non-linear smooth pockets (`RBF`)—after scaling features strictly!",
      "bulletPoints": [
        "Great: high-dimensional sparse TF-IDF, small/medium clean biomedical data, clear margins.",
        "Avoid default `SVC(kernel='rbf')` on `N > 200,000` rows (`O(N^2..N^3)` training matrix blowup!).",
        "Needs **Platt scaling** (`probability=True`) to turn margins into calibrated probabilities."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Widest Traffic Bridge Between Two Cliffs",
      "text": "Perceptron accepts any plank that barely crosses without touching the cliff edges. SVM builds the **broadest possible avenue** centered symmetrically between the nearest cliff rocks (`Support Vectors`) on either bank!"
    },
    {
      "title": "Two Rival Security Checkpoints",
      "text": "Inner residents miles behind the border never govern where the neutral border fence stands—only the **few frontline houses standing right along the neutral zone** pin down both curbs."
    }
  ],
  "comparisonTable": {
    "title": "SVM vs. Perceptron vs. Logistic Regression",
    "headers": [
      "Dimension",
      "Perceptron",
      "Logistic Regression",
      "Support Vector Machine (SVM)"
    ],
    "rows": [
      [
        "Loss Function",
        "0/1 Mistake Step `(y*f <= 0)`",
        "Smooth Log-Loss `log(1 + exp(-y*f))`",
        "**Hinge Loss** `max(0, 1 - y*f)` + `(1/2)||w||^2`"
      ],
      [
        "Chosen Separator",
        "First feasible line found (`seed dependent!`)",
        "Maximizes joint likelihood across all rows",
        "**Unique Global Maximum-Margin** (`2/||w||`)"
      ],
      [
        "Effect of Far Outliers",
        "Zero once correctly classified",
        "Non-zero vanishing pull everywhere",
        "**Strictly Zero (`0`)** once outside margin `>= 1`"
      ],
      [
        "Non-Linear Trick",
        "Explicit basis transform only",
        "Explicit basis features required",
        "**Native Kernel Trick** (`RBF, Poly` in Dual)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Support Vector Machine (SVM)",
      "definition": "Convex classifier maximizing distance between closest opposite-class points (`Support Vectors`).",
      "relevance": "Flagship low-variance boundary learner."
    },
    {
      "term": "Support Vectors",
      "definition": "Borderline training points touching or violating margin gutters (`alpha_i > 0`).",
      "relevance": "Removing any non-SV point leaves the SVM untouched."
    },
    {
      "term": "Margin (`2 / ||w||`)",
      "definition": "Perpendicular corridor thickness separating `w^T x + b = +1` and `w^T x + b = -1`.",
      "relevance": "Wider margin shrinks test error upper bound."
    },
    {
      "term": "Hinge Loss",
      "definition": "Convex upper bound `max(0, 1 - y_i f_i)` charging zero past the safety margin `1`.",
      "relevance": "Generates exact sparsity among dual `alpha_i`."
    },
    {
      "term": "Kernel Trick",
      "definition": "Replacing explicit high-D inner products `phi(x).phi(z)` with closed-form `K(x, z)`.",
      "relevance": "Enables infinite-D separation cheaply."
    },
    {
      "term": "Quadratic Programming (QP)",
      "definition": "Convex quadratic minimization over linear inequalities solved by SMO.",
      "relevance": "No local minima traps unlike neural networks."
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Regularized Primal SVM Objective (Hinge + L2)",
      "equation": "min_{w, b} (1/2) ||w||^2 + C * sum_{i=1..N} max(0, 1 - y_i (w^T x_i + b))",
      "note": "Labels MUST use `{ -1, +1 }`; notice `(1/2)||w||^2` acts identically to L2 margin maximization!"
    },
    {
      "name": "Dual Lagrangian SVM Prediction Function",
      "equation": "f(x) = sign( sum_{i in SV} alpha_i * y_i * K(x_i, x) + b )",
      "note": "Summation only needs rows with `alpha_i > 0` (`Support Vectors`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Document Classification / Spam Filtering",
      "title": "25,000-Dim TF-IDF Vocabulary with Linear SVM",
      "detail": "Bag-of-words email vectors sit sparsely in high dimensions (`P >> N`). Linear SVM finds a wide maximum-margin dividing plane in milliseconds using `O(nnz)` operations without building massive quadratic matrices.",
      "outcome": "98.4% F1 cleanly outperforming unregularized Perceptron by fixing margin wobble."
    },
    {
      "domain": "Handwritten Digit Recognition (MNIST Subset)",
      "title": "RBF Kernel vs. Raw Linear Split",
      "detail": "Curved digit loops (`3 vs 8`) overlap linearly in pixel space. Switching to normalized RBF `SVC(C=5, gamma='scale')` creates smooth curved separation contours anchored on ~12% boundary digits.",
      "outcome": "Test accuracy climbs from 91.2% linear to 98.1% non-linear cleanly."
    }
  ],
  "pitfalls": [
    "Passing unscaled raw features (`Age: 0..100`, `Salary: 10k..200k`): giant coordinate axes crush `||w||` distortion diagonally!",
    "Expecting `predict_proba` instantly like Logistic Regression (`margins are uncalibrated distances unless probability=True Platt scaling runs`).",
    "Running `SVC(kernel='rbf')` on 500,000 rows (`Gram matrix alone eats 2 TB RAM — use LinearSVC / Fourier RFF approximations`)."
  ],
  "bestPractices": [
    "Always wrap SVM cleanly inside `Pipeline([('scaler', StandardScaler()), ('svm', SVC())])` to prevent data leakage.",
    "Encode binary targets as `{-1, +1}` cleanly when implementing custom primal or dual solvers mathematically.",
    "Benchmark `LinearSVC` (`O(N)`) cleanly before reaching for slow non-linear `SVC(kernel='rbf')`."
  ],
  "hintPrompt": "Suppose 10,000 points lie deep inside the `+1` zone far past `w^T x + b = +1`, and you delete 9,990 of them at random. Does the SVM hyperplane shift at all? Why or why not?",
  "diagnosticQuestions": [
    {
      "id": "svm0_q1",
      "scenario": "Why does Perceptron produce different separating lines on different random data shuffles, whereas Linear SVM produces the exact same separator?",
      "options": [
        {
          "label": "A",
          "text": "SVM minimizes a strictly convex QP objective uniquely maximizing margin 2/||w||"
        },
        {
          "label": "B",
          "text": "SVM always averages training coordinates manually"
        },
        {
          "label": "C",
          "text": "SVM stops updating after seeing 5 training batches"
        },
        {
          "label": "D",
          "text": "SVM ignores feature weights entirely"
        }
      ],
      "correct": "A",
      "explanation": "Minimizing (1/2)||w||^2 over linear margin inequalities is strictly convex in w, giving a single global maximum-margin hyperplane."
    },
    {
      "id": "svm0_q2",
      "scenario": "In SVM Hinge Loss + L2 Regularization, what labels y_i must binary targets have mathematically?",
      "options": [
        {
          "label": "A",
          "text": "{0, 1}"
        },
        {
          "label": "B",
          "text": "{-1, +1}"
        },
        {
          "label": "C",
          "text": "{0, 100}"
        },
        {
          "label": "D",
          "text": "Continuous floats only"
        }
      ],
      "correct": "B",
      "explanation": "Functional margin y_i(w^T x_i + b) >= 1 uses symmetric signed labels {-1, +1}."
    }
  ],
  "labFileName": "support_vector_machine_concept_lab.py",
  "teacherNote": "Remind students on Day 1: SVM is NOT a black box! It combines two elementary geometry rules (`a flat dividing hyperplane` + `keeping the street as wide as physically safe`). Toggle the Interactive Studio above (`Narrow` -> `Optimal` -> `Drop Non-SV`) so they literally see non-support points vanish with zero effect."
};

export default function Topic0() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
