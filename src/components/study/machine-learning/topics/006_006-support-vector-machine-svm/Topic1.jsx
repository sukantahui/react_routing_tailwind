import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic1_files/hyperplane_geometry_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Hyperplane",
  "badgeCategory": "Geometry • Linear Decision Subspaces in R^d",
  "heroSummary": "In `P`-dimensional feature space, a **Hyperplane** is a flat affine subspace of exact dimension **`P - 1`** defined by **`w^T x + b = 0`**—splitting all of space (`points in 1D, lines in 2D, sheets in 3D`) cleanly into two opposing half-spaces.",
  "kpis": [
    {
      "label": "Equation",
      "value": "w^T x + b = 0",
      "sub": "Flat subspace in R^P"
    },
    {
      "label": "Dimension",
      "value": "P - 1",
      "sub": "Line in 2D · Plane in 3D"
    },
    {
      "label": "Normal Vector",
      "value": "w (Perpendicular)",
      "sub": "Points straight toward +1 side"
    },
    {
      "label": "Signed Distance",
      "value": "(w^T x + b) / ||w||",
      "sub": "Exact Euclidean gap to plane"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Is a `(P - 1)`-Dimensional Flat Slicer?",
      "body": "Geometry scales cleanly across dimensions: in **`1D`** (`P=1`), a `0D` **point** splits a line; in **`2D`** (`P=2`), a `1D` **line** splits a plane; in **`3D`** (`P=3`), a `2D` **flat sheet** splits a room. Beyond 3D we unify all of them cleanly as a **Hyperplane** `w^T x + b = 0`!",
      "bulletPoints": [
        "Weight vector `w` sits strictly **orthogonal (`90 degrees`)** to every tangent vector inside the plane.",
        "Bias `b` shifts the sheet linearly away from origin (`distance from origin = |b| / ||w||`).",
        "Rewriting `w` and `b` multiplied by any positive constant `k > 0` defines the **exact same plane**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Normal Vector `w` Governs Everything in SVM",
      "body": "Take any two points `x_A, x_B` on the hyperplane (`w^T x_A + b = 0` and `w^T x_B + b = 0`). Subtracting them immediately yields **`w^T (x_A - x_B) = 0`**—proving `w` is perpendicular to the entire decision wall!",
      "bulletPoints": [
        "Unit normal vector `u = w / ||w||` measures pure orthogonal length across the street.",
        "Projecting any data dot `x` onto `w / ||w||` gives exact perpendicular ruler distance!",
        "Scale-invariance bug cure: fixing gutter height to **exactly `±1`** locks `w`'s length uniquely!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Computing Exact Perpendicular Distance From Point `x_0` to Plane",
      "body": "Drop a perpendicular ray from query `x_0` straight onto closest plane foot `x_p` (`x_0 = x_p + r * (w / ||w||)`). Substituting into `w^T x_p + b = 0` reveals **`r = (w^T x_0 + b) / ||w||`** instantly!",
      "bulletPoints": [
        "Positive `r > 0`: point sits on `+1` side along `w`'s arrow direction.",
        "Negative `r < 0`: point sits on `-1` opposite side.",
        "`r == 0`: point sits literally ON the flat decision slice."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Linear vs. Lifted Kernel Hyperplanes",
      "body": "A raw linear hyperplane suffices whenever classes divide cleanly along monotonic combinations of input coordinates; when circular or curved rings appear, SVM simply shifts to a **flat hyperplane inside lifted kernel feature space `phi(x)`**!",
      "bulletPoints": [
        "Even RBF SVM still builds a **flat hyperplane**—just inside an infinite-dimensional Hilbert space!",
        "Every parameter pair `(w, b)` specifies 100% of linear test-time prediction geometry.",
        "Interpretable directly: larger `|w_j|` marks higher directional tilt along feature `j`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Giant Glass Pane Slicing Through 3D Air",
      "text": "Imagine bugs floating inside a room (`3D` data). A flat rigid sheet of glass (`2D` hyperplane) slices cleanly between mosquitoes (`+1`) on the top side and fruit flies (`-1`) below."
    },
    {
      "title": "Compass Needle `w` Orthogonal to Wall",
      "text": "Vector `w` isn't parallel to the fence—it points **straight out of the glass pane at 90 degrees** into `+1` territory, while `b` tells how far the glass was slid from `(0,0,0)`."
    }
  ],
  "comparisonTable": {
    "title": "Hyperplane Geometry Across Dimensions",
    "headers": [
      "Ambient Dimension `P`",
      "Hyperplane Shape (`P-1`)",
      "Algebraic Form",
      "Degrees of Freedom"
    ],
    "rows": [
      [
        "`P = 1` (Number Line)",
        "**Point** (`0D`)",
        "`w_1 x_1 + b = 0` -> `x_1 = -b/w_1`",
        "Threshold cut"
      ],
      [
        "`P = 2` (Scatter Plot)",
        "**Straight Line** (`1D`)",
        "`w_1 x_1 + w_2 x_2 + b = 0`",
        "Slope + Intercept"
      ],
      [
        "`P = 3` (Room Volume)",
        "**Flat Sheet / Plane** (`2D`)",
        "`w_1 x_1 + w_2 x_2 + w_3 x_3 + b = 0`",
        "Tilt normal + Shift"
      ],
      [
        "`P = d` (High-D Features)",
        "**Hyperplane** (`(d-1)D`)",
        "`w^T x + b = 0`",
        "`d` weights + `b`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperplane",
      "definition": "Affine `(P-1)`-dimensional flat linear subspace defined by `w^T x + b = 0`.",
      "relevance": "Core decision surface of all linear classifiers."
    },
    {
      "term": "Normal Vector (`w`)",
      "definition": "Vector orthogonal (`90 deg`) to every vector lying inside the hyperplane.",
      "relevance": "Sets plane angle & street direction."
    },
    {
      "term": "Intercept / Bias (`b`)",
      "definition": "Scalar offset translating the hyperplane away from the origin `(0,...,0)`.",
      "relevance": "Zero `b=0` forces plane through origin."
    },
    {
      "term": "Half-Spaces (`H+, H-`)",
      "definition": "The two open disjoint regions `{x: w^T x + b > 0}` and `{x: w^T x + b < 0}`.",
      "relevance": "Binary decision regions."
    },
    {
      "term": "Orthogonal Projection",
      "definition": "Closest foot `x_p` dropping perpendicular from `x_0` onto `w^T x + b = 0`.",
      "relevance": "Derives exact Euclidean point-to-plane distance."
    },
    {
      "term": "Canonical Hyperplane",
      "definition": "Scale-normalized `(w, b)` scaled so closest support points satisfy `|w^T x + b| = 1`.",
      "relevance": "Removes arbitrary `(k*w, k*b)` scaling ambiguity!"
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Signed Euclidean Distance to Hyperplane",
      "equation": "d_signed(x) = (w^T x + b) / ||w||_2",
      "note": "Dividing by `||w||_2` converts uncalibrated algebraic score into true physical Euclidean units."
    },
    {
      "name": "Distance From Origin `(0, ..., 0)` to Hyperplane",
      "equation": "d_origin = |b| / ||w||_2",
      "note": "When `b = 0`, plane passes right through zero origin."
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical Triage Thresholds (2 Lab Values)",
      "title": "2D Diagnostic Line Converting Joint Risk",
      "detail": "Neither Blood Sugar alone nor BMI alone separates patients perfectly; a tilted 2D hyperplane `0.6*Sugar + 0.8*BMI - 10 = 0` captures their linear interaction seamlessly.",
      "outcome": "Diagonal plane beats orthogonal axis-aligned splits cleanly."
    },
    {
      "domain": "Hyperplane Scale Normalization Check",
      "title": "Why `(2w, 2b)` vs. `(w, b)` Represent Identical Boundaries",
      "detail": "Doubling `w = (1, 1), b = -4` to `(2, 2), b = -8` changes raw score `2` vs `4`, yet geometric boundary `{x: x1+x2=4}` and true Euclidean distance `d = |w^T x + b| / ||w||` remain 100% invariant!",
      "outcome": "Canonical constraint `|w^T x_sv + b| = 1` fixes unique canonical scale!"
    }
  ],
  "pitfalls": [
    "Thinking `w^T x + b` alone equals physical distance (`it scales by ||w||! Always divide by ||w||_2`).",
    "Forgetting `b = 0` constrains the separating plane rigidly through the origin `(0, 0)`, ruining uncentered data fits.",
    "Plotting slope as `+w_1 / w_2` instead of **`-w_1 / w_2`** when drawing `w_1 x_1 + w_2 x_2 + b = 0` (`remember x_2 = -(w_1/w_2)x_1 - b/w_2`)."
  ],
  "bestPractices": [
    "Plot hyperplane slope carefully via `-w[0]/w[1]` and intercept `-b/w[1]` when visualizing 2D SVMs.",
    "Always inspect normal angle (`unit w/||w||`) rather than raw unscaled `w` after cross-validation tweaks.",
    "Check both algebraic margin `y(w^T x + b)` AND geometric margin `y(w^T x + b)/||w||`."
  ],
  "hintPrompt": "Verify: if hyperplane `3 x_1 + 4 x_2 - 10 = 0` evaluates `(x_1=2, x_2=3)`, what is its raw algebraic output vs. exact physical Euclidean distance to the plane?",
  "diagnosticQuestions": [
    {
      "id": "svm1_q1",
      "scenario": "In 5-dimensional space (R^5), what is the intrinsic dimensionality of an SVM hyperplane w^T x + b = 0?",
      "options": [
        {
          "label": "A",
          "text": "5 dimensions"
        },
        {
          "label": "B",
          "text": "4 dimensions (P - 1)"
        },
        {
          "label": "C",
          "text": "1 dimension"
        },
        {
          "label": "D",
          "text": "0 dimensions"
        }
      ],
      "correct": "B",
      "explanation": "A single linear scalar equality imposes 1 constraint on R^P, leaving a (P - 1) = 4-dimensional flat affine hyperplane."
    },
    {
      "id": "svm1_q2",
      "scenario": "What is the exact physical Euclidean distance from point x = (4, 3) to line 3x_1 + 4x_2 - 15 = 0?",
      "options": [
        {
          "label": "A",
          "text": "9 / 5 = 1.80 units"
        },
        {
          "label": "B",
          "text": "9 units directly"
        },
        {
          "label": "C",
          "text": "25 / 5 = 5.0 units"
        },
        {
          "label": "D",
          "text": "0.0 units (lies on the line)"
        }
      ],
      "correct": "A",
      "explanation": "|3*4 + 4*3 - 15| / sqrt(3^2 + 4^2) = |12 + 12 - 15| / 5 = 9 / 5 = 1.80."
    }
  ],
  "labFileName": "hyperplane_geometry_lab.py",
  "teacherNote": "Draw `x_2 = -(w_1/w_2) x_1 - b/w_2` explicitly on the board beside `(w_1, w_2)` arrow! Students instantly light up once they prove `w^T(x_A - x_B) = 0` shows perpendicularity in two lines."
};

export default function Topic1() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
