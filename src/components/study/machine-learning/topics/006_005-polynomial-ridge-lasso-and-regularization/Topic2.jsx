import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic2_files/polynomial_degree_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Polynomial degree",
  "badgeCategory": "Hyperparameter • Degree d Bias-Variance U-Curve, Degrees of Freedom & Validation Tuning",
  "heroSummary": "The **Polynomial Degree (`d`)** acts as the primary **complexity dial** of polynomial models: `d = 1` restricts predictions to rigid flat hyperplanes (**High Bias / Underfitting**), moderate `d = 2..4` tracks genuine curvature cleanly (**Optimal Balance**), and excessive `d >= n - 1` memorizes noise spikes violently (**High Variance / Overfitting**).",
  "kpis": [
    {
      "label": "d = 0",
      "value": "Constant Mean",
      "sub": "Max bias, zero variance"
    },
    {
      "label": "d = 1",
      "value": "Linear Plane",
      "sub": "Underfits curved trends"
    },
    {
      "label": "d = 2..4",
      "value": "Sweet Spot",
      "sub": "Minimizes CV Test MSE"
    },
    {
      "label": "d >= n - 1",
      "value": "Exact Interp.",
      "sub": "Train MSE=0, Test explodes!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Polynomial Degree `d` Controls Effective Degrees of Freedom",
      "body": "Each unit increase in `d` injects new orthogonal flexing capability (`1 inflection point turns allowed = d - 1` bends in 1D!). Visually: `d=1` (`0 bends, straight line`); `d=2` (`1 bend, parabola`); `d=3` (`2 bends, S-curve`); `d=9` (`up to 8 sharp bends chasing random measurement errors!`).",
      "bulletPoints": [
        "1D rule of thumb: maximum local extrema / bends of a Degree-`d` polynomial = **`d - 1`**.",
        "With `n` distinct 1D points, a unique Degree-`(n - 1)` curve hits EVERY dot (`Train MSE = 0.000`!).",
        "Zero Training MSE is an instant warning sign of pure interpolation overfitting (`not success!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Increasing Degree `d` Creates the Classic U-Shaped Test Error Curve",
      "body": "Decomposing expected test MSE (`Bias^2 + Variance + Irreducible Noise`) reveals exact mechanics: raising `d` monotonically **decreases Bias^2** (`fits curves better`), while **increasing Variance** (`weights wobble wildly across resampled training sets`)—until Variance explosion overtakes Bias savings at optimal sweet-spot `d*`!",
      "bulletPoints": [
        "Too small `d < d*`: Train MSE HIGH & Validation MSE HIGH (**Underfitting / High Bias**).",
        "At optimal `d*`: Train MSE low & Validation MSE reaches clean minimum (**Sweet Spot**).",
        "Too huge `d > d*`: Train MSE ~0 & Validation MSE skyrockets (**Overfitting / High Variance**)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Selecting Optimal Degree `d*` Strictly via Cross-Validation Curves",
      "body": "NEVER pick degree `d` from Training `R^2` or Training MSE (`both improve monotonically forever up to interpolation d = n - 1`!). Sweep candidate degrees `d in [1, 2, 3, 4, 5, 6, 8]` inside **`k`-Fold Cross-Validation** (`keeping test split locked!`), plotting `Train MSE(d)` vs `CV Val MSE(d)`!",
      "bulletPoints": [
        "Always compute CV inside a proper `Pipeline` (`scaling fit per fold!`).",
        "Look at **One-Standard-Error Rule**: if `d=2` and `d=3` sit within 1 CV std error, pick simpler **`d=2`** (`Parsimony Principle / Occam's Razor`)!",
        "Keep true final test set completely untouched until `d*` is locked."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When High Degree Needs Ridge Shrinkage Instead of Higher `d`",
      "body": "Sometimes `d = 2` slightly underfits while raw unregularized `d = 5` slightly wobbles at edges. Rather than freezing at rigid `d = 2`, try **`d = 4 or 5` + tuned `Ridge(alpha)`**—giving fine local flex capped by smooth weight penalties!",
      "bulletPoints": [
        "`High d + Ridge Penalty` frequently beats low-d OLS cleanly!",
        "Use AIC / BIC information criteria alongside k-fold CV when comparing degrees cleanly.",
        "Restrict `d <= 3` on small noisy datasets (`n < 50`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tailor Fitting a Jacket (`Under-Sized vs Tailored vs Over-Fitted`)",
      "text": "Degree 1 is a stiff cardboard box (`doesn't fit shoulder curves`). Degree 3 drapes naturally across movement. Degree 15 pins fabric tightly around every pocket wrinkle (`rips the instant you take one breath = new test point`)!"
    },
    {
      "title": "Max Bends (`d - 1`)",
      "text": "Think of degree `d` as the number of **hinges (`d - 1`)** you cut into a bendable spline rod—`1` hinge bends into a U; `8` hinges wobble unpredictably in wind!"
    }
  ],
  "comparisonTable": {
    "title": "Diagnostic Signatures Across Polynomial Degree Regimes",
    "headers": [
      "Degree Regime",
      "1D Max Bends (`d-1`)",
      "Train Error",
      "CV Val Error",
      "Diagnostic Label"
    ],
    "rows": [
      [
        "**`d = 0` or `d = 1`** (on curve)",
        "0 bends",
        "High",
        "High (`~equal Train`)",
        "**Underfitting (High Bias)**"
      ],
      [
        "**`d = 2` or `d = 3`** (balanced)",
        "1–2 bends",
        "Low",
        "**Lowest Minimum**",
        "**Well-Generalized Sweet Spot**"
      ],
      [
        "**`d = 5..7`** (modestly high)",
        "4–6 bends",
        "Lower",
        "Creeping upward",
        "Mild Variance (`fix with Ridge!`)"
      ],
      [
        "**`d >= n - 1`** (interpolating)",
        "`n - 2` wild bends",
        "**~`0.000`**",
        "**Huge Spike / Blowup**",
        "**Severe Overfitting (High Variance)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bias-Variance Tradeoff",
      "definition": "Inverse movement where rising model capacity `d` reduces bias error yet inflates estimator variance.",
      "relevance": "Explains U-shaped test MSE."
    },
    {
      "term": "Validation Curve",
      "definition": "Plot showing Train score vs. CV Validation score across discrete values of complexity parameter `d`.",
      "relevance": "Primary visual tool for tuning `d`."
    },
    {
      "term": "Exact Interpolation (`d = n-1`)",
      "definition": "Fitting `(n - 1)`-degree curve passing cleanly through ALL `n` points with zero residuals.",
      "relevance": "Classic overfitting extreme."
    },
    {
      "term": "Effective Degrees of Freedom",
      "definition": "Model flexibility count matching `C(n+d, d)` unregularized (`or shrunk below P under Ridge`).",
      "relevance": "Measures true memorization risk."
    },
    {
      "term": "Occam's Razor (1-SE Rule)",
      "definition": "Preferring lowest degree whose CV error stays within 1 standard error of the global minimum.",
      "relevance": "Guards against lucky CV variance spikes."
    },
    {
      "term": "Inflection / Turning Point",
      "definition": "Curve slope sign reversal (`maximum d - 1 turning points in 1D`).",
      "relevance": "Physical geometric interpretation of `d`."
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "1D Interpolation Degree Limit",
      "equation": "n distinct x_i values  ==>  Degree d = n - 1 passes EVERY (x_i, y_i) with Train MSE = 0.000 EXACT!",
      "note": "On `n = 10` samples, ANY Degree-`9` polynomial hits `Train R^2 = 1.000` regardless of whether `y` is pure random noise!"
    },
    {
      "name": "Expected Test Error Decomposition",
      "equation": "E[(y - y_hat_d(x))^2] = Bias(d)^2 + Variance(d) + sigma_noise^2",
      "note": "Irreducible noise `sigma^2` sets the lower floor; `d*` minimizes `Bias^2 + Variance`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Sine Wave Noisy Sampling (`y = sin(x) + noise`, `n = 15`)",
      "title": "Validation Curve Diagnosing `d = 3` Sweet Spot vs `d = 1` & `d = 12`",
      "detail": "Across `15` noisy points from `sin(x)` on `[0, pi]`: `d=1` (`Bias error 0.14`); `d=3` (`CV MSE drops to 0.012!`); `d=12` (`Train MSE drops 0.001` yet `CV MSE rockets past 8.5`!).",
      "outcome": "Textbooks validate `d=3` cleanly without peeking at ground truth `sin(x)`!"
    },
    {
      "domain": "Effective Degrees of Freedom vs Raw Polynomial Count",
      "title": "Shrinking Degree-8 Polynomial Back Down Safely with Ridge",
      "detail": "While unregularized `d=8` holds `8` free degrees of freedom (`wild oscillations`), adding `Ridge(lambda=1.0)` drops **effective degrees of freedom (`trace(H_lambda)`) down near `~3.2`**, restoring smooth accuracy cleanly!",
      "outcome": "Continuous `lambda` tunes complexity smoother than discrete integer steps `d`!"
    }
  ],
  "pitfalls": [
    "Choosing polynomial degree strictly by maximizing **Training `R^2`** (`guarantees picking d = n - 1 overfitting every time!`).",
    "Forgetting that raising `d` in multivariate data grows features **exponentially in `d`** (`O(n^d)`), NOT linearly (`+1` per degree)!",
    "Fitting `d = 10` on `n = 12` rows and believing low training residuals (`~0.01`) mean low future error."
  ],
  "bestPractices": [
    "Always inspect BOTH **Training MSE and Validation MSE** together across candidate degrees `d = 1..6`.",
    "Apply **1-Standard-Error Rule**: favor lower degree (`d=2` vs `d=3`) whenever validation performance ties within noise.",
    "Cap multivariate degree at `d <= 3` in raw feature spaces unless applying heavy Ridge regularization or PCA beforehand."
  ],
  "hintPrompt": "Suppose you have **8 distinct `(x, y)` points generated purely by random white noise**. What polynomial degree gives **`Train R^2 = 1.000`** — and what does its Test `R^2` look like?",
  "diagnosticQuestions": [
    {
      "id": "reg2_q1",
      "scenario": "With `n = 12` distinct 1D training samples, which minimum polynomial degree guarantees **Training MSE = `0.000`** even if targets are pure coin-flip noise?",
      "options": [
        {
          "label": "A",
          "text": "**`d = 11`** (`n - 1`)"
        },
        {
          "label": "B",
          "text": "`d = 2`"
        },
        {
          "label": "C",
          "text": "`d = 12` strictly"
        },
        {
          "label": "D",
          "text": "Impossible for noisy targets (`Train MSE > 0` always)"
        }
      ],
      "correct": "A",
      "explanation": "A degree `n - 1` polynomial has `n` coefficients matching all `n` linearly independent Vandermonde rows exactly!"
    },
    {
      "id": "reg2_q2",
      "scenario": "Looking at a Validation Curve vs degree `d`: at `d = 1`, `Train MSE = 0.45` and `CV MSE = 0.48`. At `d = 9`, `Train MSE = 0.002` and `CV MSE = 4.20`. Diagnose BOTH regimes cleanly.",
      "options": [
        {
          "label": "A",
          "text": "`d = 1` exhibits **High Bias (Underfitting)**; `d = 9` exhibits **High Variance (Overfitting)**"
        },
        {
          "label": "B",
          "text": "`d = 1` overfits; `d = 9` underfits"
        },
        {
          "label": "C",
          "text": "Both `d = 1` and `d = 9` show severe overfitting"
        },
        {
          "label": "D",
          "text": "Validation MSE `4.20` indicates optimal generalization"
        }
      ],
      "correct": "A",
      "explanation": "High Train + High Val = Underfitting; Tiny Train + Exploding Val Gap = Overfitting!"
    }
  ],
  "labFileName": "polynomial_degree_lab.py",
  "teacherNote": "Let students literally run `d = n - 1` (`e.g. d = 9 on 10 noisy points`) in the Python lab below and see **`Train MSE = 0.00` vs `Test MSE >> 10`**! Once burned by zero training error once, nobody trusts Training `R^2` blindly again."
};

export default function Topic2() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
