import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic2_files/decision_boundary_contours_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Decision boundary",
  "badgeCategory": "Classification • Dividing Surfaces & Decision Rules",
  "heroSummary": "The **Decision Boundary** is the exact `{ x : f(x) = 0 }` locus where classifier confidence ties at zero and class predictions flip between `-1` and `+1`—staying straight (`hyperplane`) for Linear SVM or bending flexibly around islands for Polynomial/RBF kernels.",
  "kpis": [
    {
      "label": "Boundary Locus",
      "value": "{ x : f(x) = 0 }",
      "sub": "Prediction flip contour"
    },
    {
      "label": "Decision Rule",
      "value": "y_hat = sign(f(x))",
      "sub": "+1 if >= 0 else -1"
    },
    {
      "label": "Linear SVM Shape",
      "value": "Flat Affine Plane",
      "sub": "Straight global separator"
    },
    {
      "label": "Kernel SVM Shape",
      "value": "Curved Iso-Contour",
      "sub": "Flat plane lifted back to x"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Where Confidence Flips Cleanly Between Classes",
      "body": "Every score function `f(x)` maps each point `x` in `R^P` to a continuous signed score. The **Decision Boundary** consists strictly of all tie points **`f(x) = 0`** partitioning input space cleanly into `+1` (`f(x) > 0`) and `-1` (`f(x) < 0`) zones!",
      "bulletPoints": [
        "Linear SVM: boundary `{ x : w^T x + b = 0 }` is globally straight across the canvas.",
        "Polynomial / RBF SVM: boundary `{ x : Σ alpha_i y_i K(x_i, x) + b = 0 }` bends into smooth curves or rings.",
        "Notice: points sitting AT the decision boundary have maximum predictive ambiguity (`50% calibrated risk`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Separating Decision Boundary From Margin Gutters (`±1`)",
      "body": "Students frequently confuse the **Decision Boundary (`f(x) = 0`)** with the two **Margin Boundaries (`f(x) = +1` and `f(x) = -1`)**! Only the center line flips predicted labels; the `±1` gutters frame the prohibited safety buffer.",
      "bulletPoints": [
        "Query at `f(x) = +0.4` gets classified as **`+1`**, even though it sits inside the margin corridor!",
        "Query at `f(x) = -0.2` flips straight to **`-1`**, yet signals low safety margin.",
        "Confident region begins ONLY once `|f(x)| >= 1` outside both gutter walls."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Visualizing & Tracing Boundaries via Meshgrid Contours",
      "body": "Evaluate `Z = clf.decision_function(grid)` across a dense 2D mesh `(x_1, x_2)`: plot `levels=[0]` for the **Decision Boundary** and `levels=[-1, +1]` cleanly as dashed **Margin Gutters**!",
      "bulletPoints": [
        "`Z = 0` contour -> solid boundary separating positive vs. negative prediction shade.",
        "`Z = -1` and `Z = +1` contours -> parallel dashed street curbs in input space (`bent curves under RBF!`).",
        "Points sitting inside `|Z| <= 1` (`plus slack violators`) appear highlighted as active margin anchors."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Linear vs. Curved Boundaries via Validation Error",
      "body": "Use **Linear Decision Boundaries** when classes align cleanly along weighted additive cues (`high bias guard, fast inference`); adopt **Nonlinear Kernel Decision Boundaries** only when curved cluster geometry defeats every flat hyperplane cleanly on validation!",
      "bulletPoints": [
        "Wiggly tangled kernel boundaries (`high gamma, high C`) chase noise -> huge train-val gap!",
        "Inspecting boundary smoothness visually catches overfitting faster than raw scalar accuracy alone.",
        "Cost-sensitive threshold tuning shifts level set smoothly from `f(x) = 0` to `f(x) = t != 0`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Yellow Center Double-Line vs. Road Curbs",
      "text": "Think of a 2-lane road: the **Decision Boundary (`f=0`)** is the painted **center yellow line**, while the **Margin Boundaries (`f = ±1`)** are the two **roadside curbs** keeping traffic away from each neighborhood!"
    },
    {
      "title": "Sea-Level Contour (`0m`) on a Mountain Elevation Map",
      "text": "`f(x)` acts like elevation height (`+1` mountain above sea level, `-1` trench underwater). The **Decision Boundary** traces the exact **`0m` coastline** where dry land flips into ocean!"
    }
  ],
  "comparisonTable": {
    "title": "Model Family vs. Decision Boundary Geometry",
    "headers": [
      "Classifier",
      "Decision Boundary Shape",
      "Topology / Connectedness",
      "Extrapolation Beyond Data"
    ],
    "rows": [
      [
        "Linear SVM",
        "**Single Flat Hyperplane**",
        "2 connected linear half-spaces",
        "Straight unbounded continuation"
      ],
      [
        "Polynomial SVM (`d=2`)",
        "**Conic Sections** (`ellipse, parabola, hyperbola`)",
        "Curved quadratic slices",
        "Polynomial curvature continues"
      ],
      [
        "RBF Kernel SVM",
        "**Smooth Closed Islands / Blobs**",
        "Multiple disconnected pockets possible",
        "Reverts smoothly to **`sign(b)`** far away!"
      ],
      [
        "Decision Tree",
        "**Axis-Aligned Staircase** (`orthogonal boxes`)",
        "Piecewise rectangular grid",
        "Constant leaf clamping at edges"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Boundary",
      "definition": "Exact zero-level hypersurface `{x : f(x) = 0}` separating predicted class regions.",
      "relevance": "Defines classifier prediction regions globally."
    },
    {
      "term": "Decision Function `f(x)`",
      "definition": "Continuous signed raw score `w^T x + b` (or kernel sum) output prior to `sign()`.",
      "relevance": "Sign gives label; magnitude tracks confidence."
    },
    {
      "term": "Margin Boundaries (`±1`)",
      "definition": "Iso-contours `{x : f(x) = +1}` and `{x : f(x) = -1}` framing the buffer street.",
      "relevance": "Active Support Vectors sit along or inside these."
    },
    {
      "term": "Linear Separability",
      "definition": "Existence of at least one flat hyperplane classifying 100% of samples cleanly.",
      "relevance": "Determines if hard-margin linear SVM exists."
    },
    {
      "term": "Boundary Margin Sensitivity",
      "definition": "How violently the decision surface moves when perturbing non-SV or noisy samples.",
      "relevance": "Narrow margins exhibit brittle high variance."
    },
    {
      "term": "Threshold Shifting",
      "definition": "Changing cutoff from `f(x)=0` to `f(x)=tau` to trade False Positives vs False Negatives.",
      "relevance": "Controls Precision-Recall / ROC curves cleanly."
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Binary Classification Prediction Rule",
      "equation": "y_hat(x) = +1 if f(x) >= 0 else -1,   where f(x) = w^T x + b",
      "note": "Boundary resides precisely along `f(x) = 0` (`never inside f = ±1`)."
    },
    {
      "name": "RBF Far-Field Boundary Behavior (`||x - x_sv|| -> infinity`)",
      "equation": "K(x_sv, x) -> 0   ==>   f(x) -> b  (constant background class)",
      "note": "Outside local data clusters, RBF SVM safely falls back uniformly to bias sign `sign(b)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Fraud Detection Cost Tuning",
      "title": "Sliding Decision Boundary Level Without Retraining",
      "detail": "Suppose missing fraud (`FN`) costs 20x blocking a valid purchase (`FP`). Instead of rebuilding the entire QP, evaluating `f(x) >= -0.35` shifts the boundary into low-risk `-1` territory instantly!",
      "outcome": "Catches 97% fraud cleanly while holding manual review rate under target cap."
    },
    {
      "domain": "RBF Extreme Boundary Overfitting Trap",
      "title": "Diagnosing Island Bubbles via Decision Contours",
      "detail": "Setting `gamma = 50` in 2D caused RBF SVM to score `99.9%` train yet `64%` test accuracy. Contour plotting immediately exposed tiny pinpoint red rings tight around isolated dots instead of a clean separation curve.",
      "outcome": "Dialing `gamma` down to `0.5` collapsed islands into one crisp smooth crescent."
    }
  ],
  "pitfalls": [
    "Thinking points inside the margin (`0 < f(x) < 1`) are undecided (`they ARE still predicted +1 — just uncomfortably close to 0`).",
    "Evaluating `predict(X)` instead of `decision_function(X)` when trying to plot ROC / Precision-Recall curves!",
    "Confusing curved RBF contour shapes in 2D input space with non-convex optimization (`it stays flat & convex inside RKHS`)."
  ],
  "bestPractices": [
    "Plot `levels=[-1, 0, 1]` together on 2D toy experiments to distinguish centerline from street curbs.",
    "Always pass raw continuous scores (`decision_function(X)`) to `roc_auc_score` for ranking accuracy.",
    "Shift cutoff `f(x) >= tau` during threshold calibration rather than re-fitting on imbalanced duplicates."
  ],
  "hintPrompt": "Suppose an unseen query dot yields `decision_function(x) = +0.28`. Which side of the Decision Boundary does it sit on, does it trigger a margin gutter alert (`|f| < 1`), and what class label does SVM predict?",
  "diagnosticQuestions": [
    {
      "id": "svm2_q1",
      "scenario": "A test sample produces f(x) = -0.35 from a trained SVM (`y in {-1, +1}`). How does the SVM classify it and where does it sit?",
      "options": [
        {
          "label": "A",
          "text": "Class +1, deep outside margin"
        },
        {
          "label": "B",
          "text": "Class -1, sitting inside the negative margin corridor (-1 < f(x) < 0)"
        },
        {
          "label": "C",
          "text": "Rejected as Unknown"
        },
        {
          "label": "D",
          "text": "Class +1, on the center decision boundary"
        }
      ],
      "correct": "B",
      "explanation": "Because f(x) = -0.35 < 0, its predicted label is -1; because |f(x)| < 1, it sits between f=0 and the -1 gutter."
    },
    {
      "id": "svm2_q2",
      "scenario": "Why should you pass decision_function(X) rather than hard predict(X) when computing an ROC curve for SVM?",
      "options": [
        {
          "label": "A",
          "text": "ROC sweeps continuous thresholds across ranked scores; predict() collapses scores to binary labels"
        },
        {
          "label": "B",
          "text": "predict() runs 100x slower than decision_function()"
        },
        {
          "label": "C",
          "text": "decision_function() returns calibrated Bayesian probabilities directly"
        },
        {
          "label": "D",
          "text": "predict() ignores intercept bias b"
        }
      ],
      "correct": "A",
      "explanation": "ROC requires continuous ordering scores so FPR/TPR can vary seamlessly across decision thresholds tau."
    }
  ],
  "labFileName": "decision_boundary_contours_lab.py",
  "teacherNote": "Distinguish carefully on Day 3: `f(x) = 0` is the **Decision Boundary**; `f(x) = +1` and `f(x) = -1` are **Margin Boundaries**. Make students trace a dot with `f = +0.3` and confirm aloud: 'Label `+1`, inside street!'"
};

export default function Topic2() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
