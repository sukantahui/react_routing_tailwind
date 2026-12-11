import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic2_files/mean_absolute_error_mae_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Mean Absolute Error (MAE)",
  "badgeCategory": "L1 Metric • Linear & Outlier-Robust",
  "heroSummary": "Mean Absolute Error (MAE = (1/n)Σ|y_i - ŷ_i|) averages exact error magnitudes without squaring, keeping numbers directly in natural rupee or mark units while treating outliers linearly rather than letting single extreme anomalies dominate evaluation.",
  "kpis": [
    {
      "label": "Formula",
      "value": "(1/n) · Σ|y_i - ŷ_i|",
      "sub": "L1 average distance"
    },
    {
      "label": "Units",
      "value": "Same as Y",
      "sub": "E.g. ₹ Lakhs, marks, mins"
    },
    {
      "label": "Outlier Reaction",
      "value": "Linear (1×)",
      "sub": "Robust to big spikes"
    },
    {
      "label": "Optimal Constant",
      "value": "Sample Median",
      "sub": "Minimizes Σ|y - c|"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Mean Absolute Error (MAE)?",
      "body": "MAE takes the absolute magnitude |y_i - ŷ_i| of every mistake so signs never cancel, then computes their straightforward arithmetic mean. Every single unit of error contributes strictly equal weight."
    },
    {
      "heading": "Why Is MAE So Easy for Business Stakeholders to Understand?",
      "body": "Saying 'Our delivery ETA model is off by 4.2 minutes on average' (MAE = 4.2 min) translates instantly for operations managers without needing to interpret squared minutes or root-mean-squares."
    },
    {
      "heading": "How Does MAE Behave Mathematically During Optimization vs Evaluation?",
      "body": "Absolute function |u| has a sharp V-corner at u = 0 lacking smooth derivatives, so standard OLS optimizes L2 instead; yet MAE shines as a crystal-clear L1 evaluation metric (and drives Median/Quantile Regression toward the conditional median!)."
    },
    {
      "heading": "When Should You Prefer MAE Over RMSE?",
      "body": "Pick MAE whenever your dataset contains occasional corrupted spikes/typos you shouldn't obsess over, or when an extra ₹10,000 mistake hurts literally twice (not four times!) as much as a ₹5,000 mistake."
    }
  ],
  "metaphors": [
    {
      "icon": "🚕",
      "title": "Pure Distance Traveled Either Way",
      "text": "Missing a bus stop 200m early (+200) or 200m late (-200) costs 200m walk either direction; MAE simply averages your walks linearly."
    },
    {
      "icon": "🛡️",
      "title": "Shock-Absorber Against Extreme Typos",
      "text": "One outlier jumping from 5 to 50 shifts MAE across 10 rows by +4.5, whereas MSE surges by +247.5!"
    },
    {
      "icon": "📍",
      "title": "Tug-of-War Counting Heads, Not Pulling Distance",
      "text": "Because derivative of |u| is constant ±1 regardless of how far away a point sits, the sample Median minimizes MAE purely by splitting headcounts 50/50!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "MAE (L1 Loss)",
      "Implication"
    ],
    "rows": [
      [
        "Penalty Growth Rate",
        "Linear: 2× error → 2× penalty",
        "Steady proportionality without quadratic explosion"
      ],
      [
        "Scale & Units",
        "Identical to target Y (₹, marks, kg)",
        "Zero mental conversion required for non-technical teams"
      ],
      [
        "Differentiability",
        "Non-differentiable kink at e_i = 0",
        "Trained via Linear Programming / subgradients rather than Normal Eqns"
      ],
      [
        "Optimal Constant Guess",
        "Median(Y)",
        "Targets 50th percentile median under skewed targets"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L1 Error Norm",
      "definition": "Normalized Manhattan distance (1/n)||y - ŷ||₁ across all observations.",
      "relevance": "Foundational name used across scikit-learn (`neg_mean_absolute_error`) and L1 loss."
    },
    {
      "term": "Subgradient at Zero",
      "definition": "Because |u| has slope -1 left of 0 and +1 right of 0, subdifferential spans [-1, +1] at u = 0.",
      "relevance": "Explains why minimizing L1 needs iterative solvers instead of closed-form calculus."
    },
    {
      "term": "Outlier Robustness",
      "definition": "Bounded sensitivity to occasional extreme target spikes.",
      "relevance": "Makes MAE invaluable in noisy real estate, income, and hospital stay datasets."
    },
    {
      "term": "Normalized MAE (NMAE)",
      "definition": "MAE divided by mean(Y) or (max(Y) - min(Y)).",
      "relevance": "Allows rough accuracy comparisons across disparate target scales."
    }
  ],
  "studioMode": "metric_comparison",
  "formulas": [
    {
      "name": "Mean Absolute Error (MAE)",
      "equation": "MAE = (1 / n) · Σ_{i=1..n} | y_i - ŷ_i |",
      "notes": "Strictly non-negative; MAE = 0 iff every single prediction matches ground truth identically."
    },
    {
      "name": "Single-Outlier Shift Rule",
      "equation": "Adding Δ extra error on 1 row shifts MAE by exactly  +Δ / n",
      "notes": "Proves mathematically why extreme anomalies exert only linear 1/n influence on MAE!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Food Delivery ETA Evaluation",
      "title": "Why Rider Delays Favor MAE for Customer Messaging",
      "detail": "95% of deliveries arrive within ±4 minutes of ETA, while 1 monsoon waterlogging incident delays one order by 55 minutes. Quoting MAE ≈ 4.6 min communicates normal user experience cleanly without letting one rare flood dominate."
    },
    {
      "location": "Barrackpore Tuition Fee Balance Sheet",
      "title": "Direct Rupee Accountability",
      "detail": "Accounting clerks verify MAE = ₹320 directly in rupee ledgers without squaring or rooting numbers."
    }
  ],
  "pitfalls": [
    "Choosing MAE when huge rare errors genuinely carry catastrophic cost (e.g., flood dam safety or aircraft fuel reserve — pick RMSE there!).",
    "Benchmarking an MAE-optimized model against Dummy MEAN instead of Dummy MEDIAN.",
    "Passing plain MAE to gradient descent without smoothing (`Huber`) when training very close to exact zero errors."
  ],
  "bestPractices": [
    "Report MAE alongside Median Absolute Error (MedAE) on heavily skewed target distributions like household wealth or mansion sales.",
    "Benchmark MAE fairly against Dummy Regressor `strategy='median'`.",
    "Check both MAE and RMSE together: a big gap (`RMSE >> MAE`) instantly flags rare severe outlier misses!"
  ],
  "hintPrompt": "Suppose 9 observations have |e_i| = 2 and the 10th observation jumps from |e_10| = 2 to |e_10| = 102 (+100 jump!). By how much does MAE change across the 10 rows?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Errors across 4 predictions are [-3, +5, -2, +6]. Compute MAE immediately:",
      "options": [
        {
          "label": "A",
          "text": "4.0"
        },
        {
          "label": "B",
          "text": "1.5"
        },
        {
          "label": "C",
          "text": "16.0"
        },
        {
          "label": "D",
          "text": "4.30"
        }
      ],
      "correct": "A",
      "explanation": "(|-3| + |5| + |-2| + |6|) / 4 = (3 + 5 + 2 + 6) / 4 = 16 / 4 = 4.0."
    },
    {
      "id": 2,
      "scenario": "Which constant c minimizes Σ_{i=1..n} |y_i - c| across any numeric dataset Y?",
      "options": [
        {
          "label": "A",
          "text": "Sample Median of Y"
        },
        {
          "label": "B",
          "text": "Sample Mean ȳ"
        },
        {
          "label": "C",
          "text": "Sample Mode of Y"
        },
        {
          "label": "D",
          "text": "Midrange (min + max)/2"
        }
      ],
      "correct": "A",
      "explanation": "Equal headcount pulls left and right of the median minimize total absolute distance L1."
    }
  ],
  "labFileName": "mean_absolute_error_mae_lab.py",
  "teacherNote": "Demo why the Median wins L1 on `[1, 2, 3, 4, 100]` (`mean = 22` -> MAE = `31.2`, while `median = 3` -> MAE = `20.2`!) — seeing concrete numbers turns calculus subgradients into pure clarity."
};

export default function Topic2() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
