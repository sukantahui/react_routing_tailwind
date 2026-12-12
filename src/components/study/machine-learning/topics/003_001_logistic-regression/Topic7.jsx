import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic7_files/decision_boundary_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Decision boundary",
  "badgeCategory": "Geometry • Separating Hyperplanes",
  "heroSummary": "Geometrically, Logistic Regression draws a sharp linear hyperplane w·x + b = 0 partitioning feature space into Class 1 and Class 0 half-spaces. Understand how weights w orient the normal vector perpendicular to the line, how bias b shifts intercept distance, and how polynomial expansion creates circular or curved boundaries.",
  "kpis": [
    {
      "label": "2D Boundary",
      "value": "w₁x₁ + w₂x₂ + b = 0",
      "sub": "Straight line for τ = 0.5"
    },
    {
      "label": "Normal Vector",
      "value": "w = [w₁, w₂]",
      "sub": "Points straight toward Class 1"
    },
    {
      "label": "Line Slope",
      "value": "-w₁ / w₂",
      "sub": "Intercept at x₂ = -b / w₂"
    },
    {
      "label": "Non-Linear Trick",
      "value": "Add x₁², x₂², x₁x₂",
      "sub": "Curved split in raw 2D space"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Decision Boundary?",
      "body": "A decision boundary is the hypersurface where the classifier sits right on the cutoff indifference threshold (for Logistic Regression at τ = 0.5, the locus where p = 0.5 and therefore w^T x + b = 0)."
    },
    {
      "heading": "Why Is Logistic Regression's Native Boundary Linear?",
      "body": "Because p = σ(w^T x + b) equals τ exactly when w^T x + b = ln(τ / (1 - τ)), a first-degree linear equation in features x! In 1D it is a point, in 2D a straight line, in 3D a flat plane."
    },
    {
      "heading": "How Do Weights, Bias, and Threshold Move the Boundary?",
      "body": "Weight vector w stands perpendicular (orthogonal) to the separating line pointing toward Class 1. Adjusting b or threshold τ translates the line parallel without rotating its angle."
    },
    {
      "heading": "When Do You Need Polynomial / Non-Linear Decision Boundaries?",
      "body": "Whenever true classes form concentric rings, crescents, or XOR corners where no single straight line separates points cleanly. Expanding features with x₁², x₂², and x₁·x₂ bends the projection cleanly into curved contours."
    }
  ],
  "metaphors": [
    {
      "icon": "📐",
      "title": "Straight Fence Across a Courtyard",
      "text": "Weights [w₁, w₂] decide which direction the fence faces; intercept b slides the fence forward or backward until Pass stays on one side and Fail on the other."
    },
    {
      "icon": "🧭",
      "title": "Normal Vector Arrow",
      "text": "Walking along the direction of w climbs probability fastest from 0% across 50% toward 100%, perpendicular to the fence!"
    },
    {
      "icon": "🥣",
      "title": "Lifting a Flat Sheet Into 3D (Polynomial)",
      "text": "If red marbles sit inside a bowl of green marbles, no ruler on the floor splits them — adding z = x₁² + x₂² lifts green marbles higher so a flat plane slices cleanly underneath!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimensions d",
      "Boundary Shape",
      "Linear Equation (τ = 0.5)",
      "Example"
    ],
    "rows": [
      [
        "d = 1 feature",
        "Single cutoff point x*",
        "w₁x₁ + b = 0  =>  x* = -b/w₁",
        "Pass if Study Hours ≥ 4.6"
      ],
      [
        "d = 2 features",
        "Straight 2D line",
        "w₁x₁ + w₂x₂ + b = 0",
        "Hours + Mock Score line"
      ],
      [
        "d = 3 features",
        "Flat 3D plane",
        "w₁x₁ + w₂x₂ + w₃x₃ + b = 0",
        "Hours + Attendance + Labs"
      ],
      [
        "d = 2 + Polynomials",
        "Circle / Ellipse / Hyperbola",
        "w₁x₁² + w₂x₂² + b = 0",
        "Center-ring pass region"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperplane",
      "definition": "Flat (d-1)-dimensional subspace dividing d-dimensional Euclidean space ℝ^d into two disjoint half-spaces.",
      "relevance": "Generalizes lines and planes cleanly to 100+ features."
    },
    {
      "term": "Orthogonal Weight Vector w",
      "definition": "Coefficient vector normal (90°) to the boundary hyperplane, pointing directly toward increasing P(Y=1).",
      "relevance": "Signed distance to boundary equals (w·x + b) / ||w||."
    },
    {
      "term": "Linearly Separable Dataset",
      "definition": "Dataset where at least one straight hyperplane achieves zero classification error across all points.",
      "relevance": "Requires regularization in Logistic Regression so ||w|| stays finite."
    },
    {
      "term": "Signed Margin (z / ||w||)",
      "definition": "Perpendicular Euclidean distance from point x to the decision boundary w·x + b = 0.",
      "relevance": "Points far from the line sit deeper in confident tails (p near 0 or 1)."
    }
  ],
  "studioMode": "decision_boundary",
  "formulas": [
    {
      "name": "2D Boundary Line Slope-Intercept Form",
      "equation": "x₂ = -(w₁ / w₂) · x₁  -  (b / w₂)",
      "notes": "Set w₁x₁ + w₂x₂ + b = 0 and solve for vertical axis feature x₂ cleanly."
    },
    {
      "name": "Perpendicular Distance From Boundary",
      "equation": "dist(x, Boundary) = | w^T x + b | / ||w||₂",
      "notes": "Larger perpendicular distance yields stronger probability saturation away from 0.5."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Batch",
      "title": "Visualizing Hours vs Mock Score Decision Line",
      "detail": "Mahima plotted 2026 student scores and discovered `0.85·Hours + 0.04·Attendance - 6.8 = 0` drew a clean diagonal separator showing 75% attendance compensates for slightly fewer study hours."
    },
    {
      "location": "Salt Lake Industrial Quality Lab",
      "title": "Solving Circular Tolerance Bounds via x₁² + x₂²",
      "detail": "Debangshu added quadratic radial distance `r² = (x₁-5)² + (x₂-5)²` to classify valid parts inside a tolerance circle using pure Logistic Regression!"
    }
  ],
  "pitfalls": [
    "Drawing decision boundaries manually without keeping both axes unscaled vs scaled aligned cleanly.",
    "Expecting raw linear Logistic Regression to fit XOR or concentric rings without polynomial/interaction features.",
    "Confusing zero threshold line (τ = 0.5, z = 0) with custom thresholds τ = 0.70 (z = +0.847) — parallel shift moves the line!"
  ],
  "bestPractices": [
    "Check 2D scatter plots colored by class label before committing strictly linear vs polynomial features.",
    "Solve `x₂ = (-b - w₁x₁ + logit(τ)) / w₂` cleanly to plot exact boundary segments over grid ranges.",
    "Use `PolynomialFeatures(degree=2)` carefully with L2 regularization to capture curves without wild overfitting."
  ],
  "hintPrompt": "Given 2D weights w₁ = 0.9, w₂ = 0.8, and bias b = -8.8: at x₁ = 4.0 hours, what minimum x₂ score is needed just to cross the τ = 0.50 boundary line?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For Logistic Regression line 2·x₁ + 4·x₂ - 12 = 0 at τ = 0.5, what are the slope dx₂/dx₁ and x₂-intercept?",
      "options": [
        {
          "label": "A",
          "text": "Slope = -0.5, x₂-intercept = +3.0"
        },
        {
          "label": "B",
          "text": "Slope = +2.0, x₂-intercept = -12"
        },
        {
          "label": "C",
          "text": "Slope = -2.0, x₂-intercept = +6.0"
        },
        {
          "label": "D",
          "text": "Slope = +0.5, x₂-intercept = +4.0"
        }
      ],
      "correct": "A",
      "explanation": "4x₂ = -2x₁ + 12  =>  x₂ = -0.5x₁ + 3.0."
    },
    {
      "id": 2,
      "scenario": "Which extra features let a linear Logistic Regression classifier separate a concentric-circle target cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Squared quadratic features x₁² and x₂²"
        },
        {
          "label": "B",
          "text": "Repeating x₁ twice"
        },
        {
          "label": "C",
          "text": "Deleting bias b"
        },
        {
          "label": "D",
          "text": "Dividing all features by 10"
        }
      ],
      "correct": "A",
      "explanation": "w₁x₁² + w₂x₂² + b = 0 draws exact circles/ellipses around the origin."
    }
  ],
  "labFileName": "decision_boundary_lab.py",
  "teacherNote": "Always draw a quick 2D sketch on paper during exams: verify `x2-intercept = -b/w2` and `x1-intercept = -b/w1`, connect those two dots with a ruler, and test `(0, 0)` to see which half-space belongs to Class 1!"
};

export default function Topic7() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
