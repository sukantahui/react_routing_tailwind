import React from "react";
import EvalTopicShell from "../../eval/EvalTopicShell";
import labCode from "./topic6_files/residual_analysis_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Residual analysis",
  "badgeCategory": "Visual & Statistical Audit • Beyond Single Numbers",
  "heroSummary": "Scalar scores like RMSE and R² compress thousands of mistakes into one blind average. Residual analysis inspects individual errors e_i = y_i - ŷ_i across fitted values, predictor order, time index, and Q-Q quantiles to catch broken linearity, heteroscedasticity, autocorrelation, and extreme leverage anomalies.",
  "kpis": [
    {
      "label": "Primary Plot",
      "value": "e_i vs ŷ_i",
      "sub": "Residuals vs Fitted"
    },
    {
      "label": "Healthy Look",
      "value": "Null Cloud",
      "sub": "Flat zero mean & width"
    },
    {
      "label": "Normality Plot",
      "value": "Normal Q-Q",
      "sub": "45° diagonal alignment"
    },
    {
      "label": "Time Check",
      "value": "Durbin-Watson",
      "sub": "Lag-1 residual correlation (~2)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Residual Analysis?",
      "body": "Residual analysis examines the distribution, ordering, and scatter shape of unexplained gaps e_i = y_i - ŷ_i after fitting, validating whether the model captured all structured signal cleanly leaving pure random noise."
    },
    {
      "heading": "Why Can Scalar R² and RMSE Lie Without Residual Plots?",
      "body": "Anscombe's Quartet proves four wildly different datasets (linear cloud, smooth parabola, straight line + 1 outlier, vertical stack + 1 leverage outlier) can share nearly identical R² = 0.67 and RMSE! Only plotting residuals exposes curvature and bad fits instantly."
    },
    {
      "heading": "How Do You Read the Four Classic Diagnostic Plots?",
      "body": "1) Residuals vs Fitted (ŷ_i): spots curvature (U-shape) and non-constant variance (megaphone fan). 2) Normal Q-Q Plot: checks Gaussian tails. 3) Scale-Location (`sqrt(|std_resid|)` vs ŷ): isolates variance cones. 4) Residuals vs Leverage (`h_ii`): reveals Cook's Distance pullers."
    },
    {
      "heading": "When Do You Inspect Residuals vs Time / Row Index?",
      "body": "Whenever data arrives sequentially (daily sales, monthly prices, hourly loads): cyclical waves in Residuals vs Time Index warn of autocorrelation (`Durbin-Watson != 2`) or seasonal shifts missing from X."
    }
  ],
  "metaphors": [
    {
      "icon": "🩻",
      "title": "Diagnostic MRI Scan Behind Blood Test Totals",
      "text": "R² and RMSE are basic fever numbers; Residual Plots act like an MRI showing *where* and *why* the model struggles across high vs low predictions."
    },
    {
      "icon": "🌾",
      "title": "Winnowing Chaff From Grain",
      "text": "If your sieve caught all grain cleanly, leftover dust (residuals) should scatter uniformly with zero hidden pattern; finding whole kernels (U-curves or cycles) proves valuable signal leaked into error!"
    },
    {
      "icon": "🧲",
      "title": "Standardized Z-Score Flag (|r_i| > 3)",
      "text": "Dividing each residual by `s_e · sqrt(1 - h_ii)` spots anomalies sitting >= 3 standard deviations off the cloud."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Residual Pattern Observed",
      "Violated Assumption",
      "Concrete Model Cure"
    ],
    "rows": [
      [
        "Random uniform band centered at 0",
        "None (Healthy!)",
        "Proceed confidently with linear model & intervals"
      ],
      [
        "Clear U-shape or inverted-U curve",
        "Linearity failed",
        "Add X² polynomial basis, log(X), or spline"
      ],
      [
        "Widening funnel / megaphone cone",
        "Homoscedasticity failed",
        "Transform target ln(Y) or sqrt(Y), or fit WLS"
      ],
      [
        "Wavy cyclical runs vs time index",
        "Independence failed (autocorrelation)",
        "Add lagged features / seasonal dummies / ARIMA"
      ],
      [
        "Single extreme |r_i| > 3 with high h_ii",
        "Influential anomaly",
        "Verify typo / audit domain legitimacy via Cook's D"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Residuals vs Fitted Plot",
      "definition": "Scatter plot of residuals e_i (vertical) against model predictions ŷ_i (horizontal).",
      "relevance": "Why vs ŷ_i instead of vs y_i? Because y_i itself correlates mathematically with e_i (`Cov(y, e) = SSE/n > 0`), whereas ŷ_i and e_i are strictly uncorrelated (`Cov(ŷ, e) = 0`)!"
    },
    {
      "term": "Standardized Residual (r_i)",
      "definition": "e_i / [ s_e · sqrt(1 - h_ii) ] scaling each error fairly by its exact leverage variance.",
      "relevance": "Eliminates raw residual shrinking at high-leverage edges."
    },
    {
      "term": "Normal Q-Q Plot",
      "definition": "Plots sorted standardized residuals against theoretical Standard Normal quantiles.",
      "relevance": "S-curves flag heavy tails; curved bends flag skewness."
    },
    {
      "term": "Durbin-Watson Statistic (DW)",
      "definition": "Σ(e_t - e_{t-1})² / Σe_t² ≈ 2(1 - ρ₁), ranging from 0 to 4.",
      "relevance": "DW ≈ 2 indicates zero lag-1 autocorrelation; DW < 1.5 warns of positive time dependence."
    }
  ],
  "studioMode": "residual_diagnostics",
  "formulas": [
    {
      "name": "Why Plot Residuals Against Fitted ŷ_i (NOT Actual y_i!)",
      "equation": "Cov(ŷ, e) = 0   vs   Cov(y, e) = SSE / n > 0",
      "notes": "Plotting residuals against raw actual Y always tilts falsely upward with slope (1 - R²) — always plot against ŷ!"
    },
    {
      "name": "Standardized Residual Formula",
      "equation": "r_i = e_i / ( s_e · sqrt(1 - h_ii) )",
      "notes": "Accounts for leverage damping (1 - h_ii) before flagging |r_i| > 3."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Monsoon Delivery Audit",
      "title": "Why Plotting Against Actual Y Misled an Analyst",
      "detail": "Debangshu accidentally plotted `e_i` vs actual delivery time `y_i` and panicked seeing a strong +45° diagonal slope! Switching correctly to `e_i` vs `ŷ_i` showed a totally flat healthy horizontal band (`Cov(ŷ, e) = 0`)."
    },
    {
      "location": "Siliguri Tea Warehouse Demand",
      "title": "Catching Autocorrelation via Durbin-Watson",
      "detail": "Overall RMSE looked reasonable, yet Residuals vs Month Index oscillated in slow 6-month waves (`DW = 0.72`), revealing missing monsoon/harvest seasonality."
    }
  ],
  "pitfalls": [
    "Plotting Residuals `e_i` against Actual `y_i` instead of Fitted `ŷ_i` (creates fake upward diagonal trend guaranteed by math!).",
    "Using raw `e_i` histograms alone while missing time autocorrelation or curvature.",
    "Blindly deleting any point with `|r_i| > 2.5` without inspecting whether it is real signal vs corruption."
  ],
  "bestPractices": [
    "Always inspect Residuals vs Fitted (`ŷ_i`), Normal Q-Q, and Standardized Residual / Leverage checks together.",
    "For chronological data, always plot Residuals vs Time Index and compute Durbin-Watson.",
    "Use residual findings constructively to discover missing transforms (`X²`, `ln Y`) or omitted covariates."
  ],
  "hintPrompt": "Wait carefully: suppose R² = 0.70 on a clean linear dataset. If you accidentally plot residuals e_i against ACTUAL y_i instead of FITTED ŷ_i, what misleading slope appears automatically (`(1 - R²)`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why MUST residual scatter checks plot `e_i` against FITTED predictions `ŷ_i` rather than against ACTUAL targets `y_i`?",
      "options": [
        {
          "label": "A",
          "text": "Because OLS enforces Cov(ŷ, e) = 0, whereas actual y correlates positively with e (Cov(y, e) = SSE/n), creating a fake upward tilt!"
        },
        {
          "label": "B",
          "text": "Actual y_i has negative values"
        },
        {
          "label": "C",
          "text": "Fitted ŷ_i has smaller variance"
        },
        {
          "label": "D",
          "text": "Both plots look completely identical"
        }
      ],
      "correct": "A",
      "explanation": "Since y = ŷ + e and ŷ ⊥ e, y inherently shares positive covariance ||e||²/n with residual e."
    },
    {
      "id": 2,
      "scenario": "In Residuals vs Fitted Values, you observe errors fanning outward like a widening megaphone (`<`) from left to right. Identify the issue and remedy:",
      "options": [
        {
          "label": "A",
          "text": "Heteroscedasticity (unequal error variance); try log(Y), sqrt(Y), or Weighted Least Squares"
        },
        {
          "label": "B",
          "text": "Exact collinearity; drop intercept"
        },
        {
          "label": "C",
          "text": "Overfitting; add 5 noise variables"
        },
        {
          "label": "D",
          "text": "Negative correlation; swap X and Y"
        }
      ],
      "correct": "A",
      "explanation": "Megaphone/funnel spread signals error variance scaling with fitted magnitude, commonly stabilized via log(Y) or WLS."
    }
  ],
  "labFileName": "residual_analysis_lab.py",
  "teacherNote": "Demonstrate `Cov(y, e) = SSE/n` vs `Cov(ŷ, e) = 0` live in `residual_analysis_lab.py`: this subtle bug trips up even experienced analysts when plotting diagnostics fast."
};

export default function Topic6() {
  return (
    <EvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
