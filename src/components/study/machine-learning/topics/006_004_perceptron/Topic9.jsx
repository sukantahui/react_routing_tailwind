import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic9_files/decision_boundary_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "Decision boundary",
  "badgeCategory": "Geometry • Linear Hyperplanes w·x + b = 0, Open Half-Spaces & Margin Proximity",
  "heroSummary": "The **Decision Boundary** of a Perceptron is the flat **`(d - 1)`-dimensional hyperplane `{ x in R^d : w^T x + b = 0 }`** slicing feature space cleanly into two opposing **open half-spaces** (`positive w·x + b >= 0 -> 1` vs. `negative w·x + b < 0 -> 0`). Every point on the boundary itself has signed geometric distance `0`!",
  "kpis": [
    {
      "label": "2D Boundary",
      "value": "Straight Line",
      "sub": "1D line slicing 2D plane"
    },
    {
      "label": "3D Boundary",
      "value": "Flat Plane",
      "sub": "2D sheet slicing 3D volume"
    },
    {
      "label": "d-Dim Boundary",
      "value": "(d-1)-Hyperplane",
      "sub": "Affine flat subspace w·x+b=0"
    },
    {
      "label": "Boundary Side Test",
      "value": "sign(w·x + b)",
      "sub": "Exact half-space membership"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Geometry of Hyperplanes & Open Half-Spaces",
      "body": "Setting `z = w_1 x_1 + ... + w_d x_d + b = 0` defines an **affine hyperplane** of dimension `d - 1`. In 1D (`d = 1`) it is a single point threshold; in 2D (`d = 2`) a straight line; in 3D (`d = 3`) a flat 2D plane; and in `R^d` an abstract flat sheet dividing all inputs into **two convex half-spaces**.",
      "bulletPoints": [
        "Every separating boundary is **strictly flat** (`zero curvature, zero closed loops`).",
        "Normal vector `w` exits the boundary perpendicularly straight into the positive half-space.",
        "Both resulting class regions `{z >= 0}` and `{z < 0}` are strictly **convex sets**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Half-Space Convexity Restricts What One Perceptron Can Enclose",
      "body": "Notice that a **convex set** contains the full straight line segment joining ANY two of its members! Therefore, if a positive class surrounds a negative center (`donut ring`) or sits across diagonally opposite corners (`XOR`), its region is **non-convex**—and ONE flat hyperplane can NEVER enclose it!",
      "bulletPoints": [
        "You cannot draw a closed circle or square using ONE straight half-space.",
        "Combining `K >= 3` hidden Perceptrons intersects `K` half-spaces into closed polygons!",
        "Explains clearly why single-layer linear classifiers fail concentric rings cleanly."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Plotting & Interpreting 2D Boundaries (`w_1 x_1 + w_2 x_2 + b = 0`)",
      "body": "To plot any 2D Perceptron boundary reliably: **(1)** Check `abs(w_2) > 1e-6`: solve `x_2 = -(w_1 * x_1 + b) / w_2` across viewport `[x_min, x_max]`; **(2)** If `w_2 ~ 0`, draw a clean vertical line **`x_1 = -b / w_1`**; **(3)** Verify two opposite side test points (`z >= 0` shaded Class `1`, `z < 0` shaded Class `0`)!",
      "bulletPoints": [
        "Quick check via **x- and y-intercepts**: put `x_2 = 0 -> x_1 = -b / w_1`; put `x_1 = 0 -> x_2 = -b / w_2`!",
        "Test point `(0, 0)` immediately determines which side holds `b >= 0`!",
        "Never use zero-division blindly when `w_2 = 0` (`vertical boundary case`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Comparing Rosenblatt Boundary vs. SVM Maximum-Margin Boundary",
      "body": "On separable data, **infinitely many** straight separating lines exist inside the empty gap! Rosenblatt's Perceptron stops on the **very first valid line** (`often grazing dangerously close to one class corner!`), whereas **SVM / Regularized Logistic Regression** centers the boundary right down the **widest possible safety corridor**.",
      "bulletPoints": [
        "Perceptron boundaries vary wildly under different initial random seeds or sample orders.",
        "Boundary grazing close to Class 1 increases real-world test error when noisy samples drift slightly.",
        "Prefer **Linear SVM (`C`)** when margin width directly impacts unseen accuracy."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Infinite Flat Knife Slice Through a Block of Cheese",
      "text": "A 3D Perceptron makes **ONE single straight knife cut** all the way through the cheese block: you can separate left vs. right cubes cleanly, never scoop out a hollow center pocket (`olive inside Swiss cheese`)!"
    },
    {
      "title": "First Fence vs. Centered Highway Divider",
      "text": "Perceptron drops the **first valid yellow tape** clearing all red & blue dots (even if 1 millimeter from a red dot!). SVM builds a **wide centered median strip** equidistant from both curbs!"
    }
  ],
  "comparisonTable": {
    "title": "Boundary Properties Across Dimension & Classifier Type",
    "headers": [
      "Property",
      "Perceptron (1-Layer)",
      "Linear SVM (Hard Margin)",
      "2-Layer MLP (`>=3 ReLU Hidden`)"
    ],
    "rows": [
      [
        "Shape in 2D",
        "1 straight line",
        "1 centered straight line",
        "Closed polygons / arbitrary smooth curves"
      ],
      [
        "Position Uniqueness",
        "Non-unique (`depends on scan order`)",
        "**Unique** (`maximizes minimum margin γ`)",
        "Non-unique (`local minima`)"
      ],
      [
        "Half-Space Convexity",
        "Both regions convex",
        "Both regions convex",
        "Can enclose arbitrary non-convex islands"
      ],
      [
        "Effect of Point Far Inside Margin",
        "Zero impact once `z` satisfies sign",
        "Zero impact (`non-support vectors ignored`)",
        "Influences hidden cuts per loss"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperplane",
      "definition": "Flat codimension-1 subspace `{ x : w·x + b = 0 }` splitting `R^d` cleanly.",
      "relevance": "Exact decision surface."
    },
    {
      "term": "Open Half-Space",
      "definition": "All vectors lying strictly on one side (`w·x + b > 0` or `< 0`) of a hyperplane.",
      "relevance": "Always geometrically convex."
    },
    {
      "term": "Intercepts (`2D`)",
      "definition": "Boundary crossings at `(-b/w_1, 0)` and `(0, -b/w_2)`.",
      "relevance": "Fastest hand-sketch method."
    },
    {
      "term": "Decision Corridor (Gap)",
      "definition": "Empty band between opposing convex hulls across which valid separators fit.",
      "relevance": "Size governs test robustness."
    },
    {
      "term": "Non-Uniqueness",
      "definition": "Property that different scan orders yield different valid separating boundaries.",
      "relevance": "Perceptron vs Max-Margin SVM."
    },
    {
      "term": "Degenerate Vertical Line",
      "definition": "Line `x_1 = -b / w_1` arising when `w_2 = 0`.",
      "relevance": "Code edge-case guard."
    }
  ],
  "studioMode": "boundary",
  "formulas": [
    {
      "name": "General d-Dimensional Decision Boundary",
      "equation": "B = { x in R^d : w_1 x_1 + w_2 x_2 + ... + w_d x_d + b = 0 }",
      "note": "Contains strictly `(d - 1)` spatial degrees of freedom."
    },
    {
      "name": "2D Axis Crossing Formula",
      "equation": "x1_intercept = -b / w_1 (when x2=0)   |   x2_intercept = -b / w_2 (when x1=0)",
      "note": "Join these two points with a straight ruler to draw any non-origin 2D boundary in seconds!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Plotting Boundary via Intercept Shortcut",
      "title": "Graphing `2*x_1 + 3*x_2 - 6 = 0` Instantly",
      "detail": "Set `x_2 = 0 -> x_1 = +3`; set `x_1 = 0 -> x_2 = +2`. Connecting `(3, 0)` and `(0, 2)` draws the exact decision boundary; `(0, 0)` yields `-6 < 0 -> Class 0`.",
      "outcome": "Foolproof paper exam visualization check."
    },
    {
      "domain": "Seed Sensitivity Showdown: Perceptron vs. SVM",
      "title": "Two Shuffled Runs Both Hit 100% Training Acc Yet Differ on Test Edges",
      "detail": "Shuffled Order A halts leaning near Class 0 (`margin 0.1`); Order B halts leaning near Class 1 (`margin 0.08`); SVM holds symmetric `margin 0.85` right down the corridor!",
      "outcome": "Visualizes why max-margin generalizes better than first-stopping Perceptrons."
    }
  ],
  "pitfalls": [
    "Expecting `w_1 x_1 + w_2 x_2 + b = 0` to plot a 2D area (`no—it's a 1D thin boundary line; inequalities >0 / <0 define the 2D shaded regions!`).",
    "Forgetting to check `abs(w_2) < 1e-9` before plotting `-(w_1*x_1 + b) / w_2`, triggering `ZeroDivisionError` on vertical feature cuts.",
    "Thinking two Perceptrons running on the same separable dataset MUST converge to the exact same line (`they only converge to *some* valid line!`)."
  ],
  "bestPractices": [
    "Verify every hand-drawn boundary by substituting `(0, 0)` (`checking z = b`) to ensure positive vs. negative regions sit on the right sides.",
    "Prefer `LinearSVC` or `LogisticRegression(C=...)` over vanilla `Perceptron` when maximum margin safety near test points is critical.",
    "Check both intercepts `(-b/w_1, 0)` and `(0, -b/w_2)` plus normal vector arrow `(w_1, w_2)` to double-check alignment."
  ],
  "hintPrompt": "Given `4*x₁ - 2*x₂ + 8 = 0`, quickly compute BOTH axis intercepts `(x₁, 0)` and `(0, x₂)` and predict which class origin `(0, 0)` belongs to!",
  "diagnosticQuestions": [
    {
      "id": "perc9_q1",
      "scenario": "In a `5`-dimensional feature space (`x in R^5`), what geometric object is the Perceptron decision boundary `w·x + b = 0`?",
      "options": [
        {
          "label": "A",
          "text": "A flat `4`-dimensional hyperplane (`d - 1`)"
        },
        {
          "label": "B",
          "text": "A 5-dimensional curved hypersphere"
        },
        {
          "label": "C",
          "text": "Always a 1D straight line regardless of `d`"
        },
        {
          "label": "D",
          "text": "A set of 5 isolated centroids"
        }
      ],
      "correct": "A",
      "explanation": "One linear equality `w·x + b = 0` subtracts 1 degree of freedom from `R^d`, leaving a flat `(d-1)`-dimensional hyperplane."
    },
    {
      "id": "perc9_q2",
      "scenario": "Wait: For `2*x_1 + 5*x_2 - 10 = 0`, which point sits strictly ON the separating line?",
      "options": [
        {
          "label": "A",
          "text": "`(5, 0)` and `(0, 2)` (`and midpoint (2.5, 1)`!)"
        },
        {
          "label": "B",
          "text": "`(0, 0)`"
        },
        {
          "label": "C",
          "text": "`(2, 5)`"
        },
        {
          "label": "D",
          "text": "`(10, 0)`"
        }
      ],
      "correct": "A",
      "explanation": "`2(5) + 5(0) - 10 = 0` and `2(0) + 5(2) - 10 = 0`, plus every convex combination along the segment joining them!"
    }
  ],
  "labFileName": "decision_boundary_lab.py",
  "teacherNote": "Teach the **3-Check Boundary Rule**: (1) Compute `x_1, x_2` intercepts; (2) Sketch normal vector `(w_1, w_2)` pointing toward `+1`; (3) Spot-check origin `(0, 0)` using `sign(b)`. Students never mis-draw a hyperplane again!"
};

export default function Topic9() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
