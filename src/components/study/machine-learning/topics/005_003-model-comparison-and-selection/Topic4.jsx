import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic4_files/comparing_regression_models_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Comparing regression models",
  "badgeCategory": "Continuous Targets • OLS, Ridge, Polynomial, Regression Trees & Ensembles",
  "heroSummary": "Comparing continuous-value predictors (`House Prices, Salary, Power Load, ETA`) goes far beyond ranking `R²`: inspect `RMSE` alongside robust `MAE`, check residual plots for missed curves (`High Bias`), verify extrapolation behavior past historical ranges (`Linear vs Flat-Clamping Trees!`), and track CV stability under skewed target outliers.",
  "kpis": [
    {
      "label": "Metric Triad",
      "value": "RMSE + MAE + R²",
      "sub": "Tail, typical & explained var"
    },
    {
      "label": "Linear / Ridge",
      "value": "Smooth & Extrapolates",
      "sub": "Fast, stabilized via alpha"
    },
    {
      "label": "Regression Tree",
      "value": "Piecewise Step Means",
      "sub": "Nonlinear yet clamps flat!"
    },
    {
      "label": "Target Check",
      "value": "log1p(Skewed Price)",
      "sub": "Often lifts Linear vastly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "How Do Major Regression Model Families Compare Mechanically?",
      "body": "**Linear / Ridge Regression** fits smooth global linear hyperplanes (`interpretable slopes, extrapolates linear slopes past training edge, weak on bends unless basis-expanded`). **Regression Trees (`CART`)** output piecewise-constant box means (`captures non-linear thresholds natively, immune to outliers, yet outputs jagged steps AND clamps completely flat outside training extremes!`). **Random Forest / GBDT Regressors** smooth staircase steps cleanly via ensembling while maintaining high tabular accuracy."
    },
    {
      "heading": "Why Compare `RMSE`, `MAE`, and `R²` Side-by-Side Across Every Regression Candidate?",
      "body": "`RMSE` highlights whether one model suffers rare giant outlier blunders (`e.g. off by Rs 50 Lakhs on 2 mansions`), `MAE` tells stakeholders typical everyday miss (`e.g. ± Rs 3.1 Lakhs`), and `R²` checks relative lift cleanly over `DummyRegressor(mean)` (`R² = 0.0`)."
    },
    {
      "heading": "How Can Log-Transforming Skewed Targets (`TransformedTargetRegressor`) Change Regression Comparison Winners?",
      "body": "Financial targets (`Home Prices, Claims`) span right-skewed multiplicative ratios (`Rs 15L..15Cr`). Transforming `log1p(y)` cleanly inside `TransformedTargetRegressor` frequently lifts plain **Ridge** up near complex **GBDT** by stabilizing multiplicative variance (`always back-transform predictions cleanly to original Rupees before scoring Test RMSE/MAE!`)."
    },
    {
      "heading": "When Do Regression Trees Lose Decisively to Smooth Linear/Ridge Predictors?",
      "body": "1) **Rising future trends / Out-of-Range Extrapolation** (`Year = 2027` or luxury `SqFt = 8,000` larger than `max_train` clamps flat inside outermost leaf mean!); 2) **Pure smooth additive linear equations** (`trees waste dozens of choppy staircase intervals!`); 3) **Tiny `N < 100` datasets**."
    }
  ],
  "metaphors": [
    {
      "icon": "🪜",
      "title": "Smooth Ramp (`Ridge`) vs Staircase Steps (`CART Tree`)",
      "text": "A linear regressor rides smoothly up/down a slanted ramp (`and keeps climbing past the edge`); a Regression Tree climbs horizontal flat staircase treads (`and flattens out permanently past the top step!`)."
    },
    {
      "icon": "🔍",
      "title": "Residual Fingerprint Microscope (`e = y - ŷ`)",
      "text": "If residuals vs predicted show a smooth curved rainbow, the linear regressor missed curvature; if residuals stay evenly centered flat across ranges, signal was fully captured!"
    },
    {
      "icon": "💰",
      "title": "Fair Back-Transform Comparison Rule",
      "text": "Even if Ridge trains inside `log(y)`, you MUST compare final `RMSE / MAE` against GBDT strictly in **original Rupee/Dollar scale** (`expm1(log_pred)`), never `log(RMSE)` vs `Rupee(RMSE)`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Regressor Family",
      "Prediction Surface",
      "Out-of-Range Extrapolation",
      "Outlier Sensitivity"
    ],
    "rows": [
      [
        "OLS / Ridge Regression",
        "Smooth global plane",
        "**Extrapolates linearly** (`good if true slope continues!`)",
        "Moderate-High under MSE (`use Huber or log1p if heavy typos`!)"
      ],
      [
        "Polynomial (`Deg 2–3`) + Ridge",
        "Smooth gentle curves",
        "Caution at extreme edges (`curves accelerate fast!`)",
        "Needs `StandardScaler` + careful Ridge tuning"
      ],
      [
        "CART Regression Tree",
        "Piecewise-constant horizontal boxes",
        "**Clamps strictly flat** inside `[min_leaf, max_leaf]`!",
        "Very robust to extreme `X` input outliers!"
      ],
      [
        "Random Forest / GBDT Regressor",
        "Fine staircase ensemble",
        "Clamps flat at ensemble leaf bounds (`unless Linear-Tree`)",
        "Strong accuracy cleanly across nonlinear interactions"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Piecewise-Constant Leaf Mean",
      "definition": "Every unseen point landing inside a CART regression leaf outputs the identical constant average of training targets in that leaf.",
      "relevance": "Explains staircase geometry and complete inability of standard trees to extrapolate rising linear trends."
    },
    {
      "term": "Extrapolation Clamp Ceiling",
      "definition": "Tree predictions can NEVER output values higher than the largest training leaf mean (`or lower than smallest`).",
      "relevance": "Major hazard if predicting trending sales, inflation, or unseen upper tiers!"
    },
    {
      "term": "TransformedTargetRegressor (`log1p`) ",
      "definition": "Sklearn wrapper applying `log1p(y)` during `.fit()` and `expm1()` automatically during `.predict()` inside CV Pipelines safely.",
      "relevance": "Tames right-skewed money targets without manual back-transform leaks."
    },
    {
      "term": "Heteroscedasticity (`Fan Residuals`)",
      "definition": "Prediction errors growing proportionally wider as predicted value rises (`e.g. ±10% error means ±1L on 10L home vs ±50L on 5Cr home`).",
      "relevance": "Diagnosed by residual fan shapes; cured nicely by `log(y)` transform!"
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Comparing Against Variance Baseline (`R²`)",
      "equation": "R² = 1  -  Sum(y_i - y_hat_i)^2 / Sum(y_i - mean(y_train))^2   (Note: Test R² can go negative!)",
      "notes": "Always compare `R²` alongside physical unit `RMSE` and `MAE`!"
    },
    {
      "name": "Adjusted R² Limitation (`OLS Only`)",
      "equation": "R²_adj = 1 - (1 - R²) * (N - 1) / (N - p - 1)   (Never use for Trees/RF/CV; evaluate CV RMSE instead!)",
      "notes": "Penalizes parameter count `p` solely in Gaussian OLS; CV RMSE generalizes universally."
    },
    {
      "name": "Back-Transform Jensen Bias Note (`log y`)",
      "equation": "If log(y) ~ N(mu, sigma^2), then E[y] = exp(mu + 0.5 * sigma^2)  >  exp(mu)!",
      "notes": "Naive `exp(pred)` targets conditional *median* cleanly (lowering MAE), slightly underestimating mean sums unless scaled by `exp(0.5 * MSE_log)`!"
    },
    {
      "name": "Regression Residual Sanity Audit",
      "equation": "Check on CV OOF:  Corr(e_i, X_j) ≈ 0   AND   No curved parabola inside (X_j, e_i) scatter!",
      "notes": "Zero structure remaining in residuals proves model family captured available signal!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Apartment Pricing (`N=420`)",
      "title": "Why Ridge + `log1p(Price)` Matched Random Forest Within 1.5%",
      "detail": "Raw Linear RMSE hit Rs 18.4L (`overpriced extremes!`); wrapping `log1p(y)` inside `TransformedTargetRegressor` compressed heteroscedastic error fan cleanly down to Rs 7.9L vs RF Rs 7.6L!"
    },
    {
      "location": "Bengaluru SaaS Monthly Recurring Revenue Forecast",
      "title": "Tree Extrapolation Failure Fixed by Linear Trend Residual Modeling",
      "detail": "Monthly growth lifted 2026 users 40% above 2024 highs; pure Gradient Boosting flattened flat at 2024's peak until paired with Linear Trend decomposition!"
    },
    {
      "location": "Pune Industrial Furnace Temperature",
      "title": "Piecewise Tree Needed 45 Leaves to Match Simple Degree-2 Polynomial",
      "detail": "Smooth quadratic curve `y = a x^2 + b x` favored Degree-2 Ridge cleanly (`RMSE 1.1°C, 3 weights`) over choppy staircase tree (`RMSE 3.4°C, 24 leaves`)."
    },
    {
      "location": "Outlier Sensitivity Audit",
      "title": "Huber Loss Beat Both OLS and Deep Trees on Typo-Corrupted Logs",
      "detail": "Comparing RMSE & MAE exposed OLS getting dragged cleanly by 4% extreme telemetry typos."
    }
  ],
  "pitfalls": [
    "Comparing `Model A`'s **`log(y)` RMSE (`0.18`)** directly against `Model B`'s **Rupee `RMSE` (`12,000`)** without exponentiating `Model A` back first!",
    "Deploying a **Tree / Random Forest Regressor** directly on trending time-series (`unseen higher future values clamp flat cleanly!`).",
    "Selecting winning regressor purely on `R²` when target variance differs or large outliers warp squared errors disproportionately vs `MAE`.",
    "Applying `log1p(y)` manually outside `Pipeline` without tracking back-transform properly during inference."
  ],
  "bestPractices": [
    "Benchmark regression suite uniformly: **`Dummy Mean` -> `Scaled Ridge` -> `Poly(2)+Ridge` -> `Pruned CART Reg` -> `RandomForest / GBDT`** across identical 5-Fold CV.",
    "Always inspect **BOTH `CV RMSE` AND `CV MAE`** (`plus R²` + max absolute error) in original physical target units (`INR, °C, Minutes`).",
    "Explicitly test an **Upper-Range Holdout Slice (`e.g. top 10% SqFt`)** if extrapolation beyond training bounds will happen live!",
    "Examine **OOF Residual Plots (`y - ŷ` vs `ŷ` & features)** on top contenders before deciding winner."
  ],
  "hintPrompt": "Inside Topic 4's Metric Selector Studio below, click `Luxury Housing Prices (With 3x Outliers)` to see why relying solely on RMSE or R² hides outlier behavior vs pairing MAE + Huber!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You train both **`Ridge Regression`** and **`RandomForestRegressor`** on homes `800–2,200 SqFt` (`Prices ₹40L–₹1.2Cr`), then evaluate on a luxury test mansion measuring `3,800 SqFt` (`True Price ₹2.6Cr`). What happens cleanly to `RandomForestRegressor`'s prediction?",
      "options": [
        {
          "label": "A",
          "text": "**Clamps flat at or below ~₹1.2Cr!** Decision trees & Random Forests output weighted training leaf means and **cannot extrapolate** linear slopes past observed training ranges, whereas Ridge extrapolates upward smoothly!"
        },
        {
          "label": "B",
          "text": "Random Forest automatically projects the `₹2.6Cr` linear extension accurately."
        },
        {
          "label": "C",
          "text": "Ridge Regression clamps flat at ₹1.2Cr while Random Forest reaches ₹2.6Cr."
        },
        {
          "label": "D",
          "text": "Random Forest raises `ExtrapolationError` cleanly."
        }
      ],
      "correct": "A",
      "explanation": "Every tree prediction stays strictly convex-bounded inside `[min(y_train), max(y_train)]` (`zero slope extrapolation!`)."
    },
    {
      "id": 2,
      "scenario": "An analyst tunes `Model A` (`predicts Price in log1p INR, CV RMSE_log = 0.22`) alongside `Model B` (`predicts raw INR, CV RMSE = ₹145,000`), and declares Model A winner because `0.22 < 145,000`. What severe flaw occurred?",
      "options": [
        {
          "label": "A",
          "text": "**Apples-to-Oranges Target Scale Bug!** You MUST back-transform Model A's predictions via `expm1(y_log_pred)` back into original **Rupees** cleanly before comparing `RMSE` or `MAE` against Model B!"
        },
        {
          "label": "B",
          "text": "`0.22` legitimately beats `145,000` regardless of log units."
        },
        {
          "label": "C",
          "text": "Never apply `log1p` on regression targets."
        },
        {
          "label": "D",
          "text": "Model B should be divided by `2` to match Model A."
        }
      ],
      "correct": "A",
      "explanation": "Always evaluate every compared model in identical natural prediction units (`INR / USD / kg`)."
    }
  ],
  "labFileName": "comparing_regression_models_lab.py",
  "teacherNote": "Never judge regression models strictly on one naked `R²` number! Put `Dummy Mean -> Scaled Ridge -> Poly-2 Ridge -> Pruned Tree -> Ensemble` side-by-side displaying **Rupee RMSE + Rupee MAE + R²**, AND always check residual curves plus upper-range extrapolation!"
};

export default function Topic4() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
