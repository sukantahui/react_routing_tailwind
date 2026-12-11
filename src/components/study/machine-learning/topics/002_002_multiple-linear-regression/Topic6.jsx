import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic6_files/prediction_using_multiple_features_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Prediction using multiple features",
  "badgeCategory": "Multivariate Inference • Joint Extrapolation & Hidden Hull",
  "heroSummary": "Predicting with Multiple Linear Regression computes dot product ŷ_new = x_new^T · β̂ across all supplied predictors simultaneously — yet harbors a subtle geometric trap: even when EVERY feature individually looks inside range [min, max], unusual combinations can still lie outside the training Convex Hull ('Hidden Extrapolation')!",
  "kpis": [
    {
      "label": "Prediction Dot Prod",
      "value": "ŷ_new = x_new^T · b",
      "sub": "Sum of b_j · x_{new,j}"
    },
    {
      "label": "Leverage Check",
      "value": "h_new = x^T(X^TX)^-1 x",
      "sub": "Flags hidden joint extrapolation!"
    },
    {
      "label": "Hull Rule",
      "value": "h_new > max(h_ii)",
      "sub": "Outside observed joint ellipse"
    },
    {
      "label": "Missing Inputs",
      "value": "All p Required",
      "sub": "Must impute missing fields cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Multi-Feature Prediction?",
      "body": "Given a fitted parameter vector b = [b0, b1, ..., bp]^T and a query row x_new = [1, x₁_new, ..., xp_new]^T matching exact training feature order and encoding, prediction outputs expected value ŷ_new = x_new^T b."
    },
    {
      "heading": "Why Is 'Hidden Extrapolation' Unique to Multiple Regression?",
      "body": "In SLR, checking x_min <= x_new <= x_max suffices. In MLR, imagine training flats correlate Area with Bedrooms: small flats (700 sq ft) are 1–2 BHK, big flats (1800 sq ft) are 3–4 BHK. Asking the model to price a '650 sq ft 5-BHK' passes BOTH individual min/max boxes yet sits wildly outside the diagonal training ellipse!"
    },
    {
      "heading": "How Do You Detect Hidden Joint Extrapolation Mathematically?",
      "body": "Compute query leverage h_new = x_new^T (X^T X)^{-1} x_new! If h_new exceeds the maximum training leverage h_max = max_i (h_ii), the combination (x₁, x₂) sits outside the training ellipsoid and triggers a joint extrapolation alert!"
    },
    {
      "heading": "When Must Prediction Inputs Match Exact Schema Contracts?",
      "body": "Always enforce identical column sequence, identical unit scaling, identical missing-value rules, and exact dummy reference mapping — passing `Bedrooms` where `Area` belongs silently multiplies garbage."
    }
  ],
  "metaphors": [
    {
      "icon": "🥚",
      "title": "Egg-Shaped Training Cloud Inside a Square Box",
      "text": "Training points form a tilted oval egg along the diagonal (`Small + 2BHK` to `Big + 4BHK`). Checking marginal min/max draws a big square box — its top-left corner (`Small + 4BHK`) sits inside the box yet completely outside the egg!"
    },
    {
      "icon": "🎯",
      "title": "Radar Distance Ring (h_new <= h_max)",
      "text": "Leverage h_new measures exact Mahalanobis distance from the center of the egg cloud — immediately ringing an alarm whenever an odd combination wanders off the data egg."
    },
    {
      "icon": "🔌",
      "title": "Color-Coded Plug Pins",
      "text": "Design vector x_new must plug into b with every pin matching exact index, units, and one-hot encoding schema."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Query Scenario",
      "Within Marginal Ranges?",
      "Within Joint Training Cloud?",
      "Verdict"
    ],
    "rows": [
      [
        "1,250 sq ft, 3 BHK",
        "Yes (850..1750, 2..4)",
        "Yes (h_new <= h_max)",
        "Safe Joint Interpolation"
      ],
      [
        "2,800 sq ft, 5 BHK",
        "No (both above max)",
        "No (h_new >> h_max)",
        "Obvious Extrapolation"
      ],
      [
        "880 sq ft, 4 BHK",
        "YES! Both inside marginal bounds!",
        "NO! Rare cramped 4BHK off-diagonal (h_new > h_max)",
        "HIDDEN EXTRAPOLATION TRAP!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hidden Joint Extrapolation",
      "definition": "Predicting on unusual predictor combinations falling inside individual feature ranges yet outside the joint training hull/ellipsoid.",
      "relevance": "One of the most subtle real-world deployment hazards in Multiple Regression."
    },
    {
      "term": "Regressor Vector Leverage (h_new)",
      "definition": "Scalar quantity x_new^T (X^T X)^{-1} x_new directly scaling mean & individual forecast variance.",
      "relevance": "Checks joint domain membership and sizes exact Prediction Interval width."
    },
    {
      "term": "Schema Drift / Feature Permutation Bug",
      "definition": "Feeding columns in altered order or unscaled units at inference time.",
      "relevance": "Prevented cleanly by DataFrame column alignment or named feature pipelines."
    },
    {
      "term": "Multi-Feature Prediction Interval (PI)",
      "definition": "ŷ_new ± t_{α/2, n-p-1} · s_e · sqrt(1 + x_new^T (X^T X)^{-1} x_new).",
      "relevance": "Quantifies honest uncertainty widening dramatically on off-diagonal hidden extrapolation queries!"
    }
  ],
  "studioMode": "training_prediction_matrix",
  "formulas": [
    {
      "name": "Joint Query Forecast & Prediction Interval",
      "equation": "ŷ_new = x_new^T · b   ±   t* · s_e · sqrt( 1 + x_new^T (X^T X)^{-1} x_new )",
      "notes": "Notice how h_new = x_new^T (X^T X)^{-1} x_new replaces simple (1/n + (x-x̄)²/S_xx) from SLR!"
    },
    {
      "name": "Montgomery-Peck-Vining Hull Criterion",
      "equation": "If  h_new > h_max = max_{i=1..n} (h_ii)   ==>   Joint Extrapolation Alert!",
      "notes": "Classic geometric boundary guardrail using the smallest enclosing training ellipsoid."
    }
  ],
  "caseStudies": [
    {
      "location": "New Town Realty Pricing Engine",
      "title": "Catching the '880 sq ft 4 BHK' Hidden Extrapolation Query",
      "detail": "While 880 sq ft lies inside [850, 1750] and 4 BHK lies inside [2, 4], no normal apartment combines tiny 880 sq ft with 4 bedrooms! Computing h_new flagged it immediately (~3.5× above max training h_ii) before issuing a misleading forecast."
    },
    {
      "location": "Howrah Ad-Mix Simulator",
      "title": "Preventing Extreme TV-Only Allocation Errors",
      "detail": "Historically TV and Digital spend grew proportionally together; simulating ₹100k TV + ₹0 Digital lay outside the historical diagonal cloud, exploding PI width visibly."
    }
  ],
  "pitfalls": [
    "Assuming min/max range checks on each column separately guarantee safe MLR prediction.",
    "Passing missing features as raw `0` at inference time instead of imputing training medians (turning a 3-predictor query into false zero measurements!).",
    "Forgetting the leading `1.0` element inside `x_new` when calculating dot product `x_new^T · b` manually."
  ],
  "bestPractices": [
    "Enforce column-name lookup (`df[FEATURE_ORDER]`) rather than fragile positional array indexing.",
    "Compute and log query leverage h_new vs training h_max inside prediction APIs to detect Hidden Extrapolation automatically.",
    "Report both point prediction ŷ_new AND a 95% Prediction Interval so widening off-diagonal uncertainty remains visible."
  ],
  "hintPrompt": "Why does Prediction Interval width automatically expand enormously on a Hidden Extrapolation point like `(880 sq ft, 4 BHK)` even when both numbers sit inside individual min/max bounds?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A training set only has small 1–2BHK flats (600–900 sq ft) and big 3–4BHK flats (1,300–2,000 sq ft). Asking the model to predict `(700 sq ft, 4 BHK)` is an example of:",
      "options": [
        {
          "label": "A",
          "text": "Hidden Extrapolation — inside individual column min/max bounds yet far outside the joint diagonal cloud"
        },
        {
          "label": "B",
          "text": "Safe Joint Interpolation"
        },
        {
          "label": "C",
          "text": "The Dummy Variable Trap"
        },
        {
          "label": "D",
          "text": "Multicollinearity fixed automatically"
        }
      ],
      "correct": "A",
      "explanation": "Off-diagonal combinations absent from training records carry high joint leverage h_new and unreliable forecasts."
    },
    {
      "id": 2,
      "scenario": "Which exact scalar formula triggers a Hidden Extrapolation warning cleanly in MLR prediction services?",
      "options": [
        {
          "label": "A",
          "text": "h_new = x_new^T (X^T X)^{-1} x_new exceeding max training leverage h_max"
        },
        {
          "label": "B",
          "text": "b0 turning negative"
        },
        {
          "label": "C",
          "text": "Checking x1_new > 0"
        },
        {
          "label": "D",
          "text": "Comparing R² against 0.5"
        }
      ],
      "correct": "A",
      "explanation": "h_new traces the exact multi-dimensional ellipsoid boundary enclosing training features."
    }
  ],
  "labFileName": "prediction_using_multiple_features_lab.py",
  "teacherNote": "Plot or list the leverage numbers from `prediction_using_multiple_features_lab.py` for `(1250, 3)` vs `(880, 4)`: seeing `h_new` jump massively above `h_max` drives Hidden Extrapolation home immediately!"
};

export default function Topic6() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
