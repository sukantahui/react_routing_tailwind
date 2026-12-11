import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic5_files/comparison_of_mae_mse_and_rmse_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Comparison of MAE, MSE and RMSE",
  "badgeCategory": "Trade-Off Matrix • L1 vs L2 Behavior",
  "heroSummary": "MAE, MSE, and RMSE can actually DISAGREE on which of two competing models wins! Model A can beat Model B on RMSE while losing to Model B on MAE — understanding penalty scaling, outlier breakdown, smoothness, and unit hygiene resolves the paradox cleanly.",
  "kpis": [
    {
      "label": "Scale Units",
      "value": "MAE & RMSE = Y",
      "sub": "MSE = Y² (squared)"
    },
    {
      "label": "Outlier Weight",
      "value": "MAE (1×) < MSE (k²)",
      "sub": "RMSE preserves L2 priority"
    },
    {
      "label": "Gradient Smoothness",
      "value": "MSE Smooth",
      "sub": "MAE has zero-kink"
    },
    {
      "label": "Winner Paradox",
      "value": "Can Disagree!",
      "sub": "Steady vs 1 giant miss"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Separates MAE, MSE, and RMSE Fundamentally?",
      "body": "MAE applies linear L1 penalty (|e|), averaging errors democratically regardless of size. MSE and RMSE apply quadratic L2 penalty (e²), amplifying big blunders heavily — differing only in whether the final number stays squared (MSE) or takes the square root back to target units (RMSE)."
    },
    {
      "heading": "Why Can Two Models Swap Winners Between MAE and RMSE?",
      "body": "Model B gets 9 predictions almost dead-on (±0.5) and misses Row 10 by 12 units -> MAE = 1.65, RMSE = 3.82! Model A misses all 10 steadily by ±2.5 -> MAE = 2.50, RMSE = 2.50! MAE crowns Model B; RMSE crowns Model A!"
    },
    {
      "heading": "How Do Outliers Affect Gradients & Breakdown Point?",
      "body": "In L1/MAE optimization, every outlier exerts bounded pull ±1 regardless of distance (just like Median). In L2/MSE, gradient -2e grows linearly to infinity as outlier distance grows, letting one typo hijack slopes."
    },
    {
      "heading": "When Do You Pair Multiple Metrics Together?",
      "body": "Never trust a single metric blindly! Always print BOTH MAE and RMSE side-by-side: matching behavior signals balanced residuals, whereas `RMSE >> 1.5·MAE` points straight to outlier spikes."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "One Giant Pothole vs Ten Tiny Pebbles",
      "text": "MAE treats ten 2cm pebbles and one 20cm axle-breaking pothole similarly (total 20cm). RMSE fears the 20cm pothole (20² = 400 vs 10×2² = 40) ten times more strongly!"
    },
    {
      "icon": "🏛️",
      "title": "Median Democracy (MAE) vs Leverage Senate (MSE/RMSE)",
      "text": "MAE gives every point 1 equal vote on gradient direction (±1); MSE gives points shouting distance votes proportional to error distance e!"
    },
    {
      "icon": "🩺",
      "title": "Dual Thermometer Check (RMSE / MAE Ratio)",
      "text": "Reading MAE and RMSE together checks both typical temperature AND fever spikes in one glance."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Criterion",
      "MAE",
      "MSE",
      "RMSE"
    ],
    "rows": [
      [
        "Formula",
        "(1/n) Σ|y - ŷ|",
        "(1/n) Σ(y - ŷ)²",
        "sqrt( (1/n) Σ(y - ŷ)² )"
      ],
      [
        "Output Units",
        "Same as Y (₹, marks)",
        "Squared Y² (₹², marks²)",
        "Same as Y (₹, marks)"
      ],
      [
        "Outlier Sensitivity",
        "Low (linear 1× pull)",
        "Very High (quadratic e²)",
        "High (squares before root)"
      ],
      [
        "Optimization Smoothness",
        "Non-differentiable at 0",
        "Smooth everywhere (C^∞)",
        "Smooth everywhere (except 0 SSE)"
      ],
      [
        "Constant Minimizer",
        "Median(Y)",
        "Mean(Y)",
        "Mean(Y)"
      ],
      [
        "Typical Use",
        "Noisy/outlier-rich reporting",
        "Training loss / theory",
        "Primary accuracy reporting (L2)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L1 vs L2 Metric Split",
      "definition": "Opposite winner rankings when Model A has steady small errors while Model B mixes near-zero errors with one huge miss.",
      "relevance": "Explains why stakeholders must align metric choice with business risk BEFORE training!"
    },
    {
      "term": "Gradient Magnitude Scaling",
      "definition": "L1 derivative has magnitude 1; L2 derivative has magnitude 2|e|.",
      "relevance": "Shows visually why L2 accelerates quickly far from target yet slows gently near optimum while L1 marches at fixed step."
    },
    {
      "term": "Scale Equivalence (MSE vs RMSE)",
      "definition": "MSE and RMSE ALWAYS rank every candidate model in identical order!",
      "relevance": "Taking positive square root never swaps rankings between MSE and RMSE — only MAE can disagree!"
    },
    {
      "term": "Huber Compromises",
      "definition": "Piecewise loss bridging MSE near 0 and MAE in outlier tails.",
      "relevance": "Practical default in robust scikit-learn regressors (`HuberRegressor`)."
    }
  ],
  "studioMode": "metric_comparison",
  "formulas": [
    {
      "name": "Order-Preservation Theorem (MSE vs RMSE)",
      "equation": "MSE(A) < MSE(B)   <==>   RMSE(A) < RMSE(B)",
      "notes": "MSE and RMSE ALWAYS agree on model winner; ONLY MAE can ever flip the ranking!"
    },
    {
      "name": "Comparing Error Penalty Weights at Ratio k",
      "equation": "MAE Ratio = k   vs   MSE Ratio = k²   (for k = |e_big| / |e_small|)",
      "notes": "At k = 5, MSE penalizes the big miss 25× harder than the small miss."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Cab Pricing vs Ambulance Dispatch",
      "title": "Same Dataset Size, Opposite Optimal Metrics",
      "detail": "For standard rider fare estimates with occasional airport surge spikes, Uber reports MAE cleanly; for ambulance ETA where a single 30-minute delay risks lives, planners optimize RMSE to hammer extreme tails!"
    },
    {
      "location": "Barrackpore Flat Valuation Model Bake-Off",
      "title": "Why Model B Beat Model A on MAE Yet Lost on RMSE",
      "detail": "Model B nailed 4 mid-tier flats closely yet missed a penthouse by ₹10L -> MAE = 2.0L < Model A's 3.2L, yet RMSE jumped to 4.73L > Model A's 3.29L."
    }
  ],
  "pitfalls": [
    "Thinking MSE and RMSE can rank two models differently (impossible — sqrt is monotone!).",
    "Comparing Model 1's MAE (`₹2.5L`) numerically against Model 2's RMSE (`₹3.2L`) as if they are the same metric!",
    "Saying 'MAE is ALWAYS better than RMSE' (wrong whenever extreme misses carry outsized operational harm)."
  ],
  "bestPractices": [
    "Always evaluate competing models using IDENTICAL metric definitions across matching test rows.",
    "Inspect BOTH MAE and RMSE side-by-side: if a candidate wins BOTH MAE and RMSE, victory is unambiguous!",
    "Decide upfront whether occasional giant blunders are unacceptable (choose RMSE) or unavoidable noise to downplay (choose MAE)."
  ],
  "hintPrompt": "Model P scores MAE = 2.0, RMSE = 4.5. Model Q scores MAE = 2.6, RMSE = 2.8. Can you declare an absolute universal winner without asking the client's risk tolerance?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Can Model A score strictly LOWER MSE than Model B, yet strictly HIGHER RMSE than Model B on the exact same dataset?",
      "options": [
        {
          "label": "A",
          "text": "Impossible! Since sqrt(·) is strictly increasing for non-negative numbers, MSE and RMSE ALWAYS agree on ranking"
        },
        {
          "label": "B",
          "text": "Yes, whenever outliers exist"
        },
        {
          "label": "C",
          "text": "Yes, when n < 10"
        },
        {
          "label": "D",
          "text": "Only when predictions are negative"
        }
      ],
      "correct": "A",
      "explanation": "MSE and RMSE induce identical strict ordering over models; only MAE vs RMSE/MSE can disagree."
    },
    {
      "id": 2,
      "scenario": "You are predicting bridge stress limits where small ±1 unit jitter is tolerable, while one 10-unit under-estimate risks collapse. Which metric prioritizes avoiding the 10-unit failure?",
      "options": [
        {
          "label": "A",
          "text": "RMSE (or MSE), because squaring amplifies large misses quadratically"
        },
        {
          "label": "B",
          "text": "MAE, because it treats all errors linearly"
        },
        {
          "label": "C",
          "text": "Mean Signed Bias Error"
        },
        {
          "label": "D",
          "text": "Median Absolute Error"
        }
      ],
      "correct": "A",
      "explanation": "L2 squared penalty hammers rare large errors aggressively compared to steady L1."
    }
  ],
  "labFileName": "comparison_of_mae_mse_and_rmse_lab.py",
  "teacherNote": "Demonstrate the Model A vs Model B winner flip live in Python (`comparison_of_mae_mse_and_rmse_lab.py`): once students see one model win MAE while losing RMSE on the SAME 5 numbers, trade-offs click permanently!"
};

export default function Topic5() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
