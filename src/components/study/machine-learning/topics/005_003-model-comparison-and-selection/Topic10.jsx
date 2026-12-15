import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic10_files/worked_example_2_comparing_regression_models_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 2: Comparing regression models",
  "badgeCategory": "End-to-End Walkthrough • Baseline vs Ridge vs Poly-Ridge vs CART Regression",
  "heroSummary": "Execute a complete 5-Fold Cross-Validation regression shoot-out across `[Dummy Mean, Scaled Linear Ridge, Polynomial Degree-2 Ridge, Pruned Regression Tree, and Unpruned Tree Probe]`—benchmarking **RMSE**, **MAE**, **R²**, **Train-CV Gap**, and **Residual Normality**, then confirming the CV champion strictly once on sealed `X_test`!",
  "kpis": [
    {
      "label": "Metric Suite",
      "value": "RMSE + MAE + R²",
      "sub": "Full residual picture"
    },
    {
      "label": "Contenders",
      "value": "5 Estimators",
      "sub": "From Dummy -> Ensembles"
    },
    {
      "label": "Fold Hygiene",
      "value": "Per-Fold Poly+Scale",
      "sub": "Zero CV scaling leaks!"
    },
    {
      "label": "Audit Rule",
      "value": "Gap + Residuals",
      "sub": "Rejects overfit Probe"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Multi-Model Pipeline Sequence Runs in Worked Example 2?",
      "body": "Predicting Housing Rent / Energy Output cleanly across `[Area_SqFt, Age_Years, Distance_km]` containing mild curvature + noise: evaluate 5 standardized models across shared 5-Fold CV (`Dummy Mean`, `Linear Ridge`, `Poly-2 Ridge`, `Pruned Tree (max_depth=3, min_leaf=8)`, `Unpruned Tree Probe (max_depth=None)`)."
    },
    {
      "heading": "Why Must Both Polynomial Expansion AND Z-Standardization Run Inside Each Training Fold?",
      "body": "When fitting `Poly-2`, squared feature `Area^2` hits `~10^7` scale! Computing `mu, sd` cleanly per training fold protects Ridge shrinkage uniformity (`keeping all linear & quadratic columns scaled fairly inside CV without test leakage!`)."
    },
    {
      "heading": "How Do All 3 Continuous Metrics (`RMSE, MAE, R²`) Tell a Richer Story Together?",
      "body": "Notice `Dummy` locks `R² ≈ 0.00`. `Linear Ridge` jumps cleanly (`RMSE drops 45%`), `Poly-2 Ridge` captures curved diminishing returns (`highest R², tightest Train-CV gap!`), `Pruned Tree` gets decent nonlinear splits (`slightly higher staircase RMSE`), while **`Unpruned Tree`** boasts fake `0.00 Train RMSE` yet jumps badly upward on `CV RMSE`!"
    },
    {
      "heading": "When Do You Pick `Pruned Tree` vs `Poly-2 Ridge` in Final Regression Deployment?",
      "body": "When continuous physics/pricing trends keep sloping smoothly (`and may extrapolate beyond max_train`), **`Poly-2 Ridge`** wins sharply cleanly (`smoother predictions + extrapolated tails`); when inputs contain sharp discontinuous categorical thresholds (`e.g. Tax Slab Jumps`) & no out-of-range extrapolation, **Pruned Tree / GBDT** shines!"
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Five-Row Regression Scorecard (`No Blind Spots`)",
      "text": "Printing strictly `[Dummy -> Linear -> Poly2 -> PrunedTree -> UnprunedProbe]` cleanly reveals Baseline floor (`R²=0`), Bias loss (`Linear missing bends`), Sweet Spot (`Poly2`), and Overfit trap (`Unpruned 0.0 Train RMSE`)."
    },
    {
      "icon": "🪜",
      "title": "Why Smooth Curves Beat Choppy Steps on Continuous Trends",
      "text": "Trees chop smooth curves into flat boxes (`losing intra-box precision`); Ridge Polynomials hug smooth physics bends cleanly with a handful of weights!"
    },
    {
      "icon": "🔍",
      "title": "Verify Unseen `Sealed Test` Parity Within `1 CV Std`",
      "text": "Once `Poly-2 Ridge` wins CV cleanly, refit across `Train_Pool` (`80%`) and verify `Test RMSE ≈ CV RMSE` (`proving zero leak & zero luck`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Regression Candidate",
      "Train RMSE",
      "5-Fold CV RMSE ± Std",
      "CV MAE / R²",
      "Selection Verdict"
    ],
    "rows": [
      [
        "0) Dummy Mean Baseline",
        "`~18.5`",
        "`~18.6 ± 1.2`",
        "`15.0 / R²=0.00`",
        "Sanity Floor (`Zero features used`)"
      ],
      [
        "1) Scaled Linear Ridge",
        "`~7.9`",
        "`~8.1 ± 0.7`",
        "`6.4 / R²=0.81`",
        "Good Tier-1 Baseline (`mild curved High Bias left`)"
      ],
      [
        "2) Scaled Poly-2 Ridge (`lam=1.0`)",
        "`~3.6`",
        "**`~3.8 ± 0.4`**",
        "**`3.0 / R²=0.96`**",
        "**CHAMPION! Cleanest smooth curve + tiny 0.2 gap**"
      ],
      [
        "3) Pruned Tree (`depth=3, min_leaf=8`)",
        "`~5.4`",
        "`~6.5 ± 0.8`",
        "`5.1 / R²=0.88`",
        "Coarse step approximations vs smooth Poly-2"
      ],
      [
        "4) Unpruned Tree (`depth=None`)",
        "`~0.0`",
        "`~8.9 ± 1.4`",
        "`6.9 / R²=0.77`",
        "**REJECTED! Severe noise memorization**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multi-Metric CV Table",
      "definition": "Comparing `RMSE`, `MAE`, `R²`, and `Train-CV Gap` uniformly across all regressors over identical folds.",
      "relevance": "Eliminates blind R² cherry-picking cleanly."
    },
    {
      "term": "Staircase Approximation Error (`CART`)",
      "definition": "Residual jagged error left when step-constant tree leaves try approximating smooth tilted slopes.",
      "relevance": "Explains why Linear/Poly-Ridge crushes standalone trees on smooth physics curves."
    },
    {
      "term": "Poly-Collinearity Taming (`Ridge`)",
      "definition": "Adding mild L2 penalty cleanly after expanding `[x, x^2, x_i x_j]` so correlated square terms never explode.",
      "relevance": "Keeps polynomial generalization razor-sharp."
    },
    {
      "term": "Sealed Out-Of-Sample Check",
      "definition": "Single final pass evaluating refitted champion on untouched `20% X_test` confirming tight `Test ≈ CV` parity.",
      "relevance": "Final honest regression release verification."
    }
  ],
  "studioMode": "decision",
  "formulas": [
    {
      "name": "Continuous Multi-Metric Summary",
      "equation": "RMSE = sqrt( mean((y - y_hat)^2) )   |   MAE = mean(|y - y_hat|)   |   R² = 1 - SSE / SST",
      "notes": "Compute ALL THREE identically on every candidate in original target units."
    },
    {
      "name": "Pipeline Poly-2 + Scaler + Ridge Contract",
      "equation": "Pipe = [ PolyFeatures(2, include_bias=False) -> StandardScaler() -> Ridge(alpha=alpha*) ]",
      "notes": "Notice `include_bias=False` avoids creating an unnecessary all-1 column ahead of `StandardScaler`!"
    },
    {
      "name": "CV RMSE Aggregation",
      "equation": "Mean_CV_RMSE = (1/K) * Sum_{k=1..K} RMSE_k   (report ± Std_CV_RMSE cleanly beside it!)",
      "notes": "Lower mean + tighter std identifies stable accurate regression curves."
    },
    {
      "name": "Error Ratio Check (`Tail Outlier Gauge`)",
      "equation": "Tail_Ratio = Test_RMSE / Test_MAE   (Normal noise ≈ 1.25;  > 1.7 warns extreme missed outliers!)",
      "notes": "Quick sanity check exposing rare giant blunders hidden inside MAE."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Apartment Valuation (`Worked Ex 2`)",
      "title": "Smooth `Poly-2 Ridge` Slashed Unpruned Tree Error by `57%` (`RMSE 8.9 -> 3.8`)",
      "detail": "Even though Apartment area had slight nonlinear diminishing returns (`x^2`), smooth `Poly-2 Ridge` cleanly beat both flat Linear (`8.1`) and jagged Regression Trees (`6.5–8.9`)."
    },
    {
      "location": "Durgapur Power Turbine Output",
      "title": "Why Standalone `Unpruned Tree` (`Train RMSE = 0.0`) Lost Last on CV",
      "detail": "Zero training error masked `100%` noise memorization; printing `Train RMSE` beside `5-Fold CV RMSE` caught the mirage instantly."
    },
    {
      "location": "Pune Delivery ETA Modeling",
      "title": "`RMSE / MAE = 1.24` Confirmed Well-Behaved Uniform Errors Across Test",
      "detail": "Ratio closely matching Gaussian `sqrt(pi/2) ≈ 1.253` proved zero extreme missed delivery outliers lurking in predictions."
    },
    {
      "location": "Automated Pipeline Safety Fix",
      "title": "Fixed `include_bias=False` + Per-Fold `StandardScaler` Inside `Poly-2`",
      "detail": "Avoided zero-std bias column crash inside manual scaling pipelines cleanly."
    }
  ],
  "pitfalls": [
    "Comparing `Train RMSE` of an Unpruned Tree (`0.0`) against `CV RMSE` of Ridge (`3.8`)!",
    "Scaling `Poly-2` columns globally across `X_all` BEFORE entering the 5-Fold loop.",
    "Passing unscaled raw `[Area_SqFt, Area_SqFt^2]` straight into Ridge without `StandardScaler` (`causing 10^6x weight penalty distortion!`).",
    "Selecting regression winners purely on highest `R²` without verifying `MAE` & tail stability (`RMSE / MAE`)."
  ],
  "bestPractices": [
    "Always benchmark exact 5-tier regression ladder (`Dummy -> Linear Ridge -> Poly-2 Ridge -> Pruned Tree -> Probe/Ensemble`) on shared CV folds.",
    "Apply `Poly` -> **`StandardScaler`** -> `Ridge` strictly inside fold boundaries.",
    "Audit **`CV RMSE ± Std`, `CV MAE`, `R²`, and `Train–CV Gap`** together in one clean table.",
    "Check **OOF Residual Plots (`e_i vs y_hat`)** plus final single-shot **Sealed `X_test`** score."
  ],
  "hintPrompt": "Inside Topic 10's Decision Matrix below, compare how structured compliance vs raw nonlinear batch scoring weigh single Trees vs Ridge/GBDT—while running `worked_example_2_comparing_regression_models_lab.py` prints the full 5-Model CV Regression Table!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Worked Example 2's regression table (`y = 12 + 3.5x - 0.35x^2 + interactions`), **`Unpruned Tree`** prints **`Train RMSE = 0.00`** while **`Poly-2 Ridge`** prints **`Train RMSE = 3.55, CV RMSE = 3.72 ± 0.35`**. If `Unpruned Tree` CV RMSE = `8.85 ± 1.40`, why was it rejected immediately?",
      "options": [
        {
          "label": "A",
          "text": "`0.00 Train` vs `8.85 CV` proves catastrophic noise memorization (`4x` higher fold variance and `2.4x` worse unseen RMSE than `Poly-2 Ridge`)!"
        },
        {
          "label": "B",
          "text": "Actually `Unpruned Tree` MUST win because `0.00` proves exact convergence."
        },
        {
          "label": "C",
          "text": "`Poly-2 Ridge` has `0.17` gap which proves High Bias."
        },
        {
          "label": "D",
          "text": "`Dummy` always beats `Unpruned Tree` cleanly only on `MAE`."
        }
      ],
      "correct": "A",
      "explanation": "Always select regression champions cleanly on unseen CV RMSE/MAE & tight fold stability, never zero training error."
    },
    {
      "id": 2,
      "scenario": "Why does the healthy Gaussian residual check inspect **`Test_RMSE / Test_MAE ≈ 1.25`** cleanly in Worked Example 2?",
      "options": [
        {
          "label": "A",
          "text": "For pure normal residuals `N(0, sigma^2)`, `sqrt(E[e^2]) / E[|e|] = sqrt(pi / 2) ≈ 1.253`—so ratios shooting above `1.8+` immediately warn of massive hidden outlier errors pulling `RMSE` up cleanly!"
        },
        {
          "label": "B",
          "text": "Because `RMSE` should always stay smaller than `MAE` (`ratio < 1.0`)."
        },
        {
          "label": "C",
          "text": "Because `R² = 1.25` is maximum."
        },
        {
          "label": "D",
          "text": "Strictly required by `scikit-learn` `Pipeline`."
        }
      ],
      "correct": "A",
      "explanation": "Notice `RMSE >= MAE` ALWAYS mathematically (`Jensen's inequality`), with `~1.25x` signaling clean outlier-free bell residuals."
    }
  ],
  "labFileName": "worked_example_2_comparing_regression_models_lab.py",
  "teacherNote": "Notice how cleanly this entire 5-model regression comparison fits into ~70 lines of pure NumPy (`worked_example_2_comparing_regression_models_lab.py`)—showing exact `RMSE, MAE, R², Train-CV Gap, and Tail Ratio` right side-by-side!"
};

export default function Topic10() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
