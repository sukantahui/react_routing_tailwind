import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic0_files/polynomial_regression_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Polynomial regression",
  "badgeCategory": "Foundations • Non-Linear Curve Modeling via Linear Basis Expansion",
  "heroSummary": "**Polynomial Regression** fits smooth U-curves, S-bends, and accelerating physical trajectories `y_hat = w_0 + w_1 x + w_2 x^2 + ... + w_d x^d`—yet mathematically it remains **Linear Regression** in the unknown weights `w`, solved cleanly via ordinary least-squares Normal Equations `(Phi^T Phi)^-1 Phi^T y`!",
  "kpis": [
    {
      "label": "Hypothesis Form",
      "value": "Σ w_k x^k",
      "sub": "Linear in w, curved in x"
    },
    {
      "label": "Solver Type",
      "value": "Closed-Form OLS",
      "sub": "(ΦᵀΦ)⁻¹Φᵀy exact global min"
    },
    {
      "label": "Key Danger",
      "value": "Runge Oscillation",
      "sub": "Wild edge swings at high d"
    },
    {
      "label": "Required Guard",
      "value": "Scale + Regularize",
      "sub": "StandardScaler + Ridge L2"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Why 'Polynomial Regression' Is Still a Linear Model!",
      "body": "Students often confuse 'curved graph' with 'non-linear regression'! In statistics & ML, **Linear Model** means strictly **linear in the parameters `w` (`w_0 + w_1 z_1 + w_2 z_2`)**. Once we materialize polynomial basis column `z_2 = x^2`, solving for `[w_0, w_1, w_2]` stays convex and closed-form just like straight-line regression!",
      "bulletPoints": [
        "Non-linear with respect to input `x` -> bends gracefully along curves.",
        "Strictly linear with respect to parameters `w` -> global convex MSE optimum!",
        "Generalizes naturally to multivariate cross-terms (`x_1 x_2, x_1^2, x_2^2`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Straight Lines Fail Non-Monotonic Real Phenomena",
      "body": "Stopping distance vs. car speed (`proportional to v^2` kinetic energy!), crop yield vs. fertilizer (`rises then burns off`), or COVID peak waves follow parabolic or cubic trajectories. Forcing straight-line `y = m*x + c` locks in systematic **Underfitting (High Bias)**.",
      "bulletPoints": [
        "Braking distance doubles at 2x speed? No—quintuples/quadruples (`v^2`)!",
        "Residual plots against straight lines display obvious U-shaped arches (`classic linear underfit tell!`).",
        "Adding degree-2/3 polynomial terms captures curvature cleanly without leaving interpretable linear algebra."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Two-Step Pipeline: Polynomial Transform -> Linear Fit",
      "body": "Build the **Design / Vandermonde Matrix `Φ`** (`rows = samples, cols = [1, x, x^2, ..., x^d]`), **standardize elevated columns** (`x^4` spans vastly wider numerical scale than `x`!), and solve **`w = argmin ||Φ w - y||_2^2`** cleanly via SVD/QR/Ridge!",
      "bulletPoints": [
        "Step 1: `PolynomialFeatures(degree=d)` expands `x -> Φ(x)`.",
        "Step 2: `StandardScaler()` centers/normalizes `Φ`'s non-intercept powers (`critical above d=3!`).",
        "Step 3: Fit `LinearRegression` or `Ridge` (`never invert Φ^T Φ directly for huge d—use SVD!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When to Prefer Polynomial Regression vs. Splines or Trees",
      "body": "Use **low-degree Polynomial Regression (`d = 2, 3, 4`)** for smooth global physical laws (`aerodynamics, kinetics, dose-response`) inside well-sampled ranges. Never extrapolate high-degree polynomials far outside `[x_min, x_max]`, where boundary tails explode like rockets!",
      "bulletPoints": [
        "Ideal when curvature follows clean quadratic/cubic physics inside domain bounds.",
        "Bad for local sharp step edges or far out-of-domain forecasting (`use Splines / GBDTs instead!`).",
        "Always pair degree >= 4 with **Validation Curve + Ridge Penalty**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Flexible French Curve Ruler Pinned to Scatter Dots",
      "text": "Degree 1 is a stiff steel ruler (`can't bend`). Degree 2-3 bends into a smooth architectural arch. Degree 15 turns into cooked spaghetti twisting violently between every single crumb of sensor dust!"
    },
    {
      "title": "Renaming `x²` as Just Another Feature `Column B`",
      "text": "Linear Regression asks ONLY for columns of numbers—it doesn't care whether Column B is `Square Footage` or `x²`! Curve bending is pure feature engineering feeding ordinary linear weights."
    }
  ],
  "comparisonTable": {
    "title": "Pure Non-Linear Models vs. Polynomial Basis Linear Models",
    "headers": [
      "Property",
      "Straight Linear (`d=1`)",
      "Polynomial (`d=2..4`)",
      "True Non-Linear (`e.g. w1 * exp(w2*x)`)"
    ],
    "rows": [
      [
        "Graph Shape wrt `x`",
        "Flat straight line/plane",
        "Smooth parabolic/cubic curves",
        "Arbitrary parametric curve"
      ],
      [
        "Linearity wrt Weights `w`",
        "Linear",
        "**Linear** (`globally convex MSE!`)",
        "Non-linear (`needs iterative grad descent`)"
      ],
      [
        "Closed-Form Solution?",
        "Yes",
        "**Yes** (`via SVD / QR / Normal Eq`)",
        "Generally No (`local minima possible`)"
      ],
      [
        "Out-of-Range Tail Risk",
        "Linear steady slope",
        "**Explosive `x^d` tail growth**",
        "Depends on functional form"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Polynomial Regression",
      "definition": "Linear parameter regression fit over polynomial powers & cross-products of raw features.",
      "relevance": "Captures curvature with convex optimization."
    },
    {
      "term": "Vandermonde Matrix (`Φ`)",
      "definition": "Design matrix whose rows evaluate `[1, x_i, x_i^2, ..., x_i^d]` cleanly.",
      "relevance": "Ill-conditioned at high degree without scaling."
    },
    {
      "term": "Linear-in-Parameters",
      "definition": "Prediction is affine in unknown vector `w` regardless of nonlinear transforms inside `Φ(x)`.",
      "relevance": "Guarantees single global MSE minimum."
    },
    {
      "term": "Runge's Phenomenon",
      "definition": "Wild violent oscillations near interval edges when fitting high-degree polynomials evenly.",
      "relevance": "Why `d=15` destroys test MSE."
    },
    {
      "term": "Residual U-Pattern",
      "definition": "Arch-shaped error trend left behind when a linear `d=1` line misses quadratic curvature.",
      "relevance": "Visual clue to raise degree to `d=2`."
    },
    {
      "term": "Extrapolation Explosion",
      "definition": "Uncontrolled `x^d` growth racing toward `±infinity` right outside observed training range.",
      "relevance": "Deadliest polynomial production trap!"
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "Univariate Degree-d Polynomial Hypothesis",
      "equation": "y_hat(x) = w_0 + w_1 x + w_2 x^2 + ... + w_d x^d = phi(x)^T w",
      "note": "Degree `d = 1` reduces identically to Simple Linear Regression."
    },
    {
      "name": "Closed-Form Basis Solution",
      "equation": "w_hat = (Phi^T Phi)^(-1) Phi^T y   [use SVD / np.linalg.lstsq cleanly for numerical stability!]",
      "note": "Direct inversion suffers squaring of condition number `kappa(Phi)^2`—SVD solves stably!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Vehicle Braking Physics (`d ~ v^2`)",
      "title": "Straight Line Underfits Braking Distance by 40% While Quadratic (`d=2`) Matches Exact Kinetic Energy",
      "detail": "Kinetic energy `0.5 * m * v^2` makes stopping distance grow quadratically with velocity; `d = 2` hits `R^2 > 0.99` cleanly whereas `d = 1` misses both low-speed and highway extremes.",
      "outcome": "Low-degree polynomial reflects underlying physical quadratic mechanics directly."
    },
    {
      "domain": "Numerical Ill-Conditioning in Raw Powers (`1990..2025`)",
      "title": "Feeding Unscaled Calendar Years `2020^4 = 1.66 × 10^13` Into Vandermonde",
      "detail": "Raising raw year values to power 4 spans 13 orders of magnitude, spiking matrix condition number `> 10^22` so normal equations return garbage weights—centering year `x - 2000` restores `kappa ~ 50` immediately!",
      "outcome": "Always center/scale features BEFORE or cleanly alongside polynomial powers!"
    }
  ],
  "pitfalls": [
    "Thinking 'Polynomial Regression isn't Linear Regression' (`it IS linear in parameters w!`).",
    "Using raw `Calendar Year = [2015..2025]` in degree-4 polynomials without shifting/scaling (`massive float64 precision loss!`).",
    "Forecasting `2035` smoothly using an unregularized Degree-8 curve fit on `2010..2024` (`wild ±infinity rocket tail!`)."
  ],
  "bestPractices": [
    "Plot Residuals (`y - y_hat vs x`) of Degree 1 first: a parabolic residual smile immediately justifies upgrading to Degree 2.",
    "Use `Pipeline([('poly', PolynomialFeatures(d)), ('scale', StandardScaler()), ('reg', Ridge())])` (`notice scaling AFTER expansion preserves stability cleanly!`).",
    "Use QR/SVD (`np.linalg.lstsq` / scikit-learn) rather than explicit `(Phi^T Phi)^-1` matrix inverse."
  ],
  "hintPrompt": "Notice in **Poly Degree Studio**: compare `Degree 2 (Test MSE 0.034)` vs `Degree 9 (Train MSE 0.000, Test MSE 1.842, ||w||₂ = 4,920)`! Why did `||w||₂` explode over 1,500x cleanly?",
  "diagnosticQuestions": [
    {
      "id": "reg0_q1",
      "scenario": "Why is `y_hat = w_0 + w_1 x + w_2 x^2` still classified mathematically as a **Linear Model** in ML optimization?",
      "options": [
        {
          "label": "A",
          "text": "Predicted output `y_hat` is strictly linear in the unknown **weights `w_0, w_1, w_2`**, giving a convex quadratic MSE bowl"
        },
        {
          "label": "B",
          "text": "Because its curve looks straight across positive `x`"
        },
        {
          "label": "C",
          "text": "Because `x^2` turns into zero during differentiation wrt `x`"
        },
        {
          "label": "D",
          "text": "Because it forbids bias `w_0`"
        }
      ],
      "correct": "A",
      "explanation": "Model linearity is defined strictly wrt parameters `w` (`d y_hat / d w_k` holds zero `w`), ensuring global convex least squares!"
    },
    {
      "id": "reg0_q2",
      "scenario": "You fit Degree-5 Polynomial Regression directly onto raw `Year = [2000, ..., 2024]` and weights blow up with inaccurate predictions. What immediate fix cures the numerical instability?",
      "options": [
        {
          "label": "A",
          "text": "Center/scale `Year` (`e.g. StandardScaler or Year - 2012`) before/after polynomial expansion"
        },
        {
          "label": "B",
          "text": "Raise degree cleanly to Degree 15"
        },
        {
          "label": "C",
          "text": "Multiply targets `y` by 10,000"
        },
        {
          "label": "D",
          "text": "Drop the intercept column `1` permanently"
        }
      ],
      "correct": "A",
      "explanation": "Raw `2024^5 ~= 3.4e16` vs `1` destroys float64 conditioning; centering around zero makes powers balanced!"
    }
  ],
  "labFileName": "polynomial_regression_lab.py",
  "teacherNote": "Emphasize the #1 mental anchor: **Curved in `x` != Non-linear in `w`**! That insight bridges OLS Linear Regression directly to Feature Engineering, Kernel Tricks, and Generalized Linear Basis Models."
};

export default function Topic0() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
