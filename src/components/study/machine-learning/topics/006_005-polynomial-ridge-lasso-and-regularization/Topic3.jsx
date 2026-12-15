import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic3_files/polynomial_model_fitting_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Polynomial model fitting",
  "badgeCategory": "Estimation • Vandermonde Conditioning, Normal Eq vs. QR/SVD & Scaling Order",
  "heroSummary": "Fitting a polynomial model minimizes convex **MSE `(1/n) ||Phi w - y||_2^2`** over design matrix `Phi = [1, x, ..., x^d]`. While textbooks write `(Phi^T Phi)^-1 Phi^T y`, production engineers fit cleanly via **`Pipeline(PolynomialFeatures, StandardScaler, SVD/Ridge)`** to dodge numerical ill-conditioning and train-test data leakage!",
  "kpis": [
    {
      "label": "Loss Function",
      "value": "Convex MSE",
      "sub": "Unique global min wrt w"
    },
    {
      "label": "Safe Solver",
      "value": "SVD / QR",
      "sub": "Avoids cond(Φ)² squaring"
    },
    {
      "label": "Gradient Iter",
      "value": "Needs Scaling!",
      "sub": "x^d blows up GD step eta"
    },
    {
      "label": "Cond Danger",
      "value": "Hilbert-Like Φ",
      "sub": "x & x^3 correlate strongly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Solvers for Polynomial Least Squares Fitting",
      "body": "Once basis `Phi(X)` is built, `w` satisfies linear least squares via **(1) Normal Equations `(Phi^T Phi)^-1 Phi^T y`** (`fast O(P^2 n), yet dangerously squares condition number!`); **(2) QR / SVD (`np.linalg.lstsq`, `LinearRegression`)** (`stable against near-collinear powers`); **(3) Gradient Descent / Coordinate Descent** (`needed when P or n > 100k—MUST standardize powers or learning rate explodes!`).",
      "bulletPoints": [
        "Normal Equations fail first as degree `d` reaches `7..10` on uncentered domains.",
        "SVD handles zero singular values gracefully (`rank-deficient binary squares`).",
        "Gradient Descent on unscaled `[x, x^5]` requires absurdly tiny `η < 1e-12` (`won't converge on x_1`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Monomial Columns `[x, x^2, x^3, ...]` Are Naturally Ill-Conditioned",
      "body": "On `[0, 1]`, notice `x^2` and `x^3` look visually almost parallel (`correlation > 0.96`!) while spanning vastly smaller numerical amplitude than `1` at `0.1` (`0.001` vs `1`)! That near-collinearity creates a narrow **canyon-shaped MSE valley**—wrecking direct matrix inverse and unscaled Gradient Descent!",
      "bulletPoints": [
        "Condition number `kappa(Phi)` grows exponentially with degree `d` (`Hilbert matrix behavior`!).",
        "Squaring `Phi^T Phi` multiplies roundoff errors by `kappa(Phi)^2` (`1e8 -> 1e16 wipes ALL 16 float64 digits!`).",
        "Centering (`x - mean(x)`) + `StandardScaler` slashes conditioning sharply before fitting."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Zero-Leakage Polynomial Fitting Pipeline in Practice",
      "body": "Never run `PolynomialFeatures` + `StandardScaler` once over the entire CSV before splitting! Always bundle **`PolynomialFeatures(d, include_bias=False) -> StandardScaler() -> LinearRegression/Ridge`** inside one unified `Pipeline` fitted strictly on **`X_train`** (`keeping test split sealed!`).",
      "bulletPoints": [
        "Inside `Pipeline.fit(X_train, y_train)`: poly expands `X_train` -> scaler measures `mean/std` of `Phi(X_train)` -> model learns `(w, b)`.",
        "Inside `Pipeline.predict(X_test)`: applies SAME saved expansion & `X_train` scaler automatically!",
        "Zero manual mismatch bugs across production inference vs offline training."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Closed-Form SVD Fitting vs. Iterative SGD / Cholesky Ridge Fitting",
      "body": "Use **Closed-Form SVD (`LinearRegression`)** when `P <= 5,000` (`instant microsecond exact solution without tuning η!`). Switch to **Cholesky / Conjugate Gradient (`Ridge` solvers)** or **Coordinate Descent (`Lasso`)** whenever `P` grows into tens of thousands or L1 penalties apply.",
      "bulletPoints": [
        "`np.linalg.lstsq` needs zero learning rate tuning and zero step-size schedules.",
        "`Lasso` has NO closed-form inverse for general `X`, so iterative Coordinate Descent fits cleanly.",
        "Inspect `np.linalg.cond(Phi)` whenever polynomial `d >= 5`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Canyon Valley in Gradient Descent vs. Instant Drop by Helicopter (`SVD`)",
      "text": "Fitting `[x, x^4]` with raw Gradient Descent forces you to creep zig-zagging down a mile-deep skinny canyon (`1,000,000` tiny steps!). Standardizing turns the skinny canyon round; SVD drops a helicopter straight onto the bottom!"
    },
    {
      "title": "Squaring the Magnifying Glass Error (`(ΦᵀΦ)`) ",
      "text": "Computing `inv(Phi^T @ Phi)` squares every tiny floating-point wobble (`1e8` becomes `1e16`), crossing `float64` precision cliffs! QR/SVD works on `Phi` directly without squaring condition numbers."
    }
  ],
  "comparisonTable": {
    "title": "Numerical Solver Comparison for Polynomial Least Squares",
    "headers": [
      "Solver Method",
      "Condition Sensitivity",
      "Handles Exact Rank Deficiency?",
      "Needs Feature Scaling?"
    ],
    "rows": [
      [
        "**Explicit Normal Eq** `(ΦᵀΦ)⁻¹Φᵀy`",
        "`κ(Φ)²` (**Worst** — overflows fast)",
        "**No** (`LinAlgError: Singular!`)",
        "Strongly Recommended"
      ],
      [
        "**QR / SVD (`lstsq`)**",
        "`κ(Φ)` (**Stable**)",
        "**Yes** (`minimum-norm pseudoinverse`)",
        "Helpful (`essential for Ridge/GD`)"
      ],
      [
        "**Gradient Descent (SGD)**",
        "Very slow without scaling",
        "Yes (converges slowly along canyon)",
        "**STRICTLY MANDATORY** (`else explodes!`)"
      ],
      [
        "**Ridge Closed Form** `(ΦᵀΦ+λI)⁻¹Φᵀy`",
        "Stabilized by `+λ` shift down diagonal",
        "**Yes** (`always invertible for λ > 0!`)",
        "**STRICTLY MANDATORY** (for fair penalty!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Condition Number (`κ(Φ)`)",
      "definition": "Ratio `sigma_max / sigma_min` measuring sensitivity of linear solves to input/rounding perturbations.",
      "relevance": "Detects polynomial numerical fragility."
    },
    {
      "term": "SVD Least Squares",
      "definition": "Solves `Φ w = y` directly via Singular Value Decomposition without forming `Φ^T Φ`.",
      "relevance": "Default safe `lstsq` solver."
    },
    {
      "term": "Rank Deficiency",
      "definition": "Matrix containing linearly dependent columns (`sigma_min == 0`), making inverse undefined.",
      "relevance": "Handled gracefully via pseudoinverse/Ridge."
    },
    {
      "term": "Pipeline Encapsulation",
      "definition": "Chaining transforms + estimator so `.fit(train)` & `.predict(test)` remain strictly leak-free.",
      "relevance": "Zero train-test leakage guarantee."
    },
    {
      "term": "Coordinate Descent",
      "definition": "Optimizing one weight `w_j` at a time cyclically (`primary solver for non-smooth Lasso`).",
      "relevance": "Replaces closed-form solve for L1."
    },
    {
      "term": "Pseudoinverse (`Φ⁺`)",
      "definition": "Moore-Penrose minimum-norm inverse yielding lowest `||w||_2` among infinite collinear solutions.",
      "relevance": "Used seamlessly by SVD solvers."
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "Polynomial Normal Equation System",
      "equation": "(Phi^T Phi) w_hat = Phi^T y   ==>   w_hat = lstsq(Phi, y)  [via SVD]",
      "note": "Satisfies orthogonality of residuals: `Phi^T (y - Phi w_hat) == 0`!"
    },
    {
      "name": "Condition Number Squaring Hazard",
      "equation": "cond(Phi^T Phi) = ( cond(Phi) )^2   (so cond(Phi)=1e9 => cond(Phi^T Phi)=1e18 > float64 1e16!)",
      "note": "Exact mathematical reason why textbooks' explicit inverse formula loses digits in high-d!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Residual Orthogonality Proof (`Φᵀ r = 0`)",
      "title": "Verifying Normal Equations Checksum on Polynomial Fits",
      "detail": "At the exact least-squares fit `w_hat`, residual vector `r = y - Phi @ w_hat` stands **strictly orthogonal (`90°`)** to every single basis column (`1, x, x^2, ...`)—giving instantaneous residual audit `max |Phi.T @ r| < 1e-12`!",
      "outcome": "Instant mathematical proof of exact OLS optimality."
    },
    {
      "domain": "SVD Rescue vs. Explicit Inverse Crash on `[x, 2x]` Collinearity",
      "title": "Why `np.linalg.solve(Phi.T @ Phi, ...)` Crashes While `np.linalg.lstsq` Passes Smoothly",
      "detail": "Duplicating a binary square (`x_1^2 == x_1`) makes `det(Phi^T Phi) == 0` (`LinAlgError`), whereas `lstsq` returns the clean minimum-L2-norm fit instantaneously!",
      "outcome": "Always choose `lstsq` / QR / SVD over bare `.inv()`."
    }
  ],
  "pitfalls": [
    "Calling `np.linalg.inv(Phi.T @ Phi) @ Phi.T @ y` directly in code (`crashes on rank deficiency and loses 2x precision digits!`).",
    "Running Gradient Descent on unscaled Degree-4 polynomial columns (`diverges to NaN unless η < 1e-10`).",
    "Transforming `Phi` on full CSV before splitting train/test when `StandardScaler` follows (`leaks test variance into training!`)."
  ],
  "bestPractices": [
    "Always solve via `np.linalg.lstsq(Phi, y, rcond=None)` (`or scikit-learn LinearRegression / Ridge`), NOT manual `np.linalg.inv`.",
    "Center & scale features strictly inside `Pipeline` (`fit` on `X_train` only) before Gradient Descent or Regularization.",
    "Verify `Phi.T @ (y - Phi @ w) ~= 0` after unregularized polynomial fitting as a zero-residual-projection sanity check."
  ],
  "hintPrompt": "Why does `Phi^T (y - Phi w) == 0` hold at OLS minimum? Because gradient of `||y - Phi w||²` wrt `w` equals **`-2 Phi^T (y - Phi w) = 0`**!",
  "diagnosticQuestions": [
    {
      "id": "reg3_q1",
      "scenario": "If Vandermonde matrix `Phi` has singular value condition number `kappa(Phi) = 10^8`, what is the condition number of `(Phi^T Phi)` inside explicit Normal Equations?",
      "options": [
        {
          "label": "A",
          "text": "**`10^16`** (`squares condition number, exhausting all 16 float64 digits!`)"
        },
        {
          "label": "B",
          "text": "`10^8` (unchanged)"
        },
        {
          "label": "C",
          "text": "`10^4` (square root shrinks)"
        },
        {
          "label": "D",
          "text": "`2 * 10^8`"
        }
      ],
      "correct": "A",
      "explanation": "Singular values of `Phi^T Phi` equal `sigma_i^2`, squaring `sigma_max / sigma_min`!"
    },
    {
      "id": "reg3_q2",
      "scenario": "Suppose an OLS polynomial model fits cleanly (`without regularization`). What geometric property holds between residual vector `r = y - y_hat` and every column of design matrix `Phi`?",
      "options": [
        {
          "label": "A",
          "text": "Residual vector `r` is **strictly orthogonal** to every column of `Phi` (`Phi^T r = 0`)"
        },
        {
          "label": "B",
          "text": "Residual vector `r` equals `Phi @ w`"
        },
        {
          "label": "C",
          "text": "Sum of squared residuals is always zero"
        },
        {
          "label": "D",
          "text": "Residuals correlate `+1.0` with `x^2`"
        }
      ],
      "correct": "A",
      "explanation": "Setting `d/dw ||y - Phi w||^2 = -2 Phi^T (y - Phi w) = 0` forces `Phi^T r = 0`."
    }
  ],
  "labFileName": "polynomial_model_fitting_lab.py",
  "teacherNote": "Always pair the textbook formula `(Phi^T Phi)^-1 Phi^T y` with two practical engineering truths: **(1) Use SVD (`lstsq`) so you don't square `cond(Phi)`** and **(2) Check `Phi^T r == 0` (`orthogonality`)** cleanly!"
};

export default function Topic3() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
