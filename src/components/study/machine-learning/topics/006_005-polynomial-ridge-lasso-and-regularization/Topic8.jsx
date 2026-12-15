import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic8_files/lasso_regression_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Lasso regression",
  "badgeCategory": "Sparse Modeling • L1 Penalty λ||w||₁, Exact Zero Pruning & Coordinate Descent",
  "heroSummary": "**Lasso Regression** (Least Absolute Shrinkage and Selection Operator, Tibshirani 1996) penalizes **absolute weight magnitudes (`λ ||w||_1 = λ Σ |w_j|`)**: minimizing `SSE / (2n) + α Σ |w_j|`. Unlike smooth Ridge, Lasso's **pointy L1 diamond constraint** snaps irrelevant coefficients cleanly to **exact `0.000`**, performing shrinkage AND **automatic feature selection** simultaneously!",
  "kpis": [
    {
      "label": "Loss Objective",
      "value": "MSE/2 + α||w||₁",
      "sub": "Absolute L1 weight sum"
    },
    {
      "label": "Closed Form?",
      "value": "No General Matrix",
      "sub": "Solved via Coord Descent / LARS"
    },
    {
      "label": "Killer Feature",
      "value": "Exact 0.0 Weights",
      "sub": "Built-in feature selection"
    },
    {
      "label": "Constraint Shape",
      "value": "Diamond / Polytope",
      "sub": "Sharp corners on axes!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Lasso Objective & Why It Produces Exact Zero Coefficients",
      "body": "Lasso minimizes **`(1 / 2n) ||y - X w - b||_2^2 + alpha * sum_{j=1}^P |w_j|`**. Because `|w_j|` stays linearly steep (`constant push ±alpha`) all the way right down into `w_j = 0` (`never fading to 0 near zero like L2!`), weak noise features hit **`w_j = 0.000` identically** cleanly once penalty `alpha` exceeds their feature correlation!",
      "bulletPoints": [
        "Shrinkage AND automatic variable selection inside ONE convex objective!",
        "In 2D, constraint `|w_1| + |w_2| <= t` forms a **45°-tilted diamond** with crisp sharp tips sitting directly ON the `w_1 = 0` and `w_2 = 0` axes!",
        "Lasso models naturally drop useless columns (`producing ultra-clean interpretable tables`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why No Single Closed-Form Matrix Inverse Exists for General Lasso",
      "body": "Look at `|w_j|` at `w_j = 0`: its graph makes a **sharp V-kink** whose classical derivative does not exist at zero! Hence `w = (X^T X + λI)^-1` works ONLY for smooth Ridge—general Lasso must run **Coordinate Descent** (`exact 1D soft-thresholding cycle`) or **LARS (`Least Angle Regression`)** piecewise paths!",
      "bulletPoints": [
        "Exception: In the special **1D / Orthogonal feature case (`X^T X = I`)**, closed-form **Soft-Thresholding `S(rho, α)`** holds cleanly!",
        "Coordinate Descent updates one `w_j` at a time while holding others fixed (`converges smoothly in milliseconds`).",
        "Objective remains **convex** (`no false local minima!`), even though non-strictly convex when correlated."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tuning `alpha` Safely & Handling Feature Scaling (`LassoCV`)",
      "body": "Just like Ridge, **ALWAYS standardize features (`StandardScaler`) cleanly before Lasso** (`never penalize unscaled grams vs tons uniformly!`), never penalize intercept `b`, and tune `alpha` via **`LassoCV`** (`tracking validation MSE vs remaining non-zero features!`). Watch warning: **setting `alpha` too big collapses ALL weights cleanly to `0` (`underfits completely!`)**.",
      "bulletPoints": [
        "Max critical cutoff `alpha_max = max_j |X_j^T (y - y_bar)| / n`: any `alpha >= alpha_max` zeroes **ALL weights**!",
        "Inspect `np.sum(lasso.coef_ != 0)` alongside CV MSE (`balance accuracy vs sparsity!`).",
        "Note **`alpha` in sklearn uses `1 / (2n) * SSE + alpha * ||w||_1`** (`watch the 1/(2n) scaling carefully when converting λ vs α!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Lasso Wins Clearly vs. When Lasso Struggles (`Twins` Warning)",
      "body": "Pick **Lasso** when you believe in the **'Bet on Sparsity'** hypothesis: `500` measured variables, yet only **`5–20` real true drivers** matter! Conversely, beware **multicollinear correlated twins**: Lasso picks one twin arbitrarily (`zeroing the other completely`) and can select **at most `n` variables when `P > n`** (`upgrade to ElasticNet!`)!",
      "bulletPoints": [
        "Wins big on sparse high-D genomics, text keywords, sparse polynomial pruning!",
        "With `n = 50` samples & `P = 500` genes, Lasso can select **at most `50` (`min(n, P)`) non-zeros** cleanly!",
        "If correlated pairs must stay grouped together, swap Lasso for **ElasticNet (`L1 + L2`)**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Diamond Corners Catch Expanding Loss Ellipses on Axes!",
      "text": "Inflate an oval contour inside a 45° **diamond** (`|w₁| + |w₂| <= t`). Unlike a smooth circle, the diamond sticks four **pointy corners** right onto `w₁ = 0` and `w₂ = 0`—so tilted ovals snag on a corner tip cleanly, zeroing out one coordinate identically!"
    },
    {
      "title": "Flat Toll Booth (`Constant ±α Pull All the Way to Zero`)",
      "text": "L2 taxes smaller weights tiny pennies (`so w = 0.02 survives`). Lasso charges a **flat `$1` toll at EVERY step** even down near `0.001`—crushing faint weak signals straight through the `0.000` turnstile!"
    }
  ],
  "comparisonTable": {
    "title": "Lasso (L1) Mechanics vs. Ridge (L2) vs. ElasticNet",
    "headers": [
      "Dimension",
      "Ridge (L2)",
      "Lasso (L1)",
      "ElasticNet (`L1 + L2`)"
    ],
    "rows": [
      [
        "Penalty Term",
        "`λ sum w_j^2`",
        "`α sum |w_j|`",
        "`α (ρ ||w||₁ + (1-ρ)/2 ||w||₂²)`"
      ],
      [
        "Zeroed Features (`Exact 0.0`)?",
        "Never (`dense small weights`)",
        "**Yes — hard sparsity**",
        "**Yes — sparse + grouped**"
      ],
      [
        "Closed-Form Matrix Solution?",
        "**Yes** `(X^T X + λI)⁻¹ X^T y`",
        "No (`Coordinate Descent / LARS`)",
        "No (`Coordinate Descent`)"
      ],
      [
        "Max Active Vars when `P > n`?",
        "All `P` (`dense`)",
        "At most **`n`** (`<= min(n, P)`)",
        "Can exceed `n` (`grouped!`)"
      ],
      [
        "Correlated Pair (`x_1 ≈ x_2`)",
        "Splits evenly (`~c/2, ~c/2`)",
        "Unstable (`picks 1, zeroes twin`)",
        "Selects & groups both together!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Lasso",
      "definition": "Least Absolute Shrinkage and Selection Operator (`Tibshirani 1996`).",
      "relevance": "Produces automatic exact-zero sparsity."
    },
    {
      "term": "Soft-Thresholding (`S(z, α)`)",
      "definition": "`sign(z) * max(0, |z| - α)` exact 1D/orthogonal coordinate Lasso update operator.",
      "relevance": "Mathematical heart of exact zeroing."
    },
    {
      "term": "Coordinate Descent",
      "definition": "Iterative solver cycling one variable `w_j` at a time via exact 1D soft-thresholding.",
      "relevance": "Fast solver bypassing zero kink."
    },
    {
      "term": "`alpha_max` Threshold",
      "definition": "Exact smallest penalty `max |X_j^T y_c| / n` that forces ALL Lasso weights to `0`.",
      "relevance": "Natural top endpoint for `LassoCV` grid."
    },
    {
      "term": "Bet on Sparsity",
      "definition": "Design premise that only a small subset of predictors drives true target structure.",
      "relevance": "Explains when L1 excels."
    },
    {
      "term": "`min(n, P)` Selection Cap",
      "definition": "Structural limit that plain Lasso cannot keep more non-zero features than training sample count `n`.",
      "relevance": "Key limitation cured by ElasticNet."
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "1D Orthogonal Lasso Soft-Thresholding Formula",
      "equation": "w_Lasso = sign(rho_j) * max(0, |rho_j| - alpha)   where rho_j = (x_j^T y_c) / n  (if ||x_j||^2/n = 1)",
      "note": "Whenever correlation `|rho_j| <= alpha`, weight snaps strictly to **`0.000`**!"
    },
    {
      "name": "Exact All-Zero Cutoff `alpha_max`",
      "equation": "alpha_max = max_{j=1..P} |(X_j - mean(X_j))^T (y - mean(y))| / n",
      "note": "Choosing `alpha >= alpha_max` shrinks every feature identically to zero (`intercept-only model`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "100-Feature Noise Filtering (`Only 3 True Signals`)",
      "title": "Lasso Recovers Exact 3 Active Features While Zeroing 97 Noise Columns!",
      "detail": "Planting true signal `y = 3*x_0 - 2*x_1 + 1.5*x_2 + noise` inside 97 pure random `N(0,1)` junk columns: `OLS` fits all 100 (`noisy test MSE`); **`Lasso` zeroes >90 junk columns cleanly** and recovers `[3, -2, 1.5]` sharply!",
      "outcome": "Dramatically cleaner interpretable model & lower test MSE."
    },
    {
      "domain": "Path of Coefficients Across `alpha` Sweep (`Regularization Path`)",
      "title": "Watching Features Enter One by One as `alpha` Drops Below `alpha_max`",
      "detail": "At `alpha >= alpha_max`: `0` active weights. Lowering `alpha` smoothly wakes `x_0` first (`strongest correlation`), then `x_1`, then `x_2`—yielding a crystal-clear ranked importance path (`LARS / Lasso Path`)!",
      "outcome": "Ranked entry order reveals relative predictive strength effortlessly."
    }
  ],
  "pitfalls": [
    "Thinking Lasso has a simple `(X^T X + α I)^-1` closed form just like Ridge (`no! |w_j| is non-differentiable at zero, needing Coordinate Descent`).",
    "Using Lasso carelessly on highly correlated twin features and declaring the dropped twin 'scientifically useless' (`selection instability among twins!`).",
    "Comparing `sklearn Ridge(alpha=1.0)` vs `sklearn Lasso(alpha=1.0)` blindly without noting sklearn `Lasso` divides MSE by **`2n`** (`same numeric alpha=1.0 represents VERY different penalty strengths!`)."
  ],
  "bestPractices": [
    "Always standardize features (`StandardScaler`) cleanly before Lasso (`and keep intercept unregularized`).",
    "Search `alpha` systematically below `alpha_max` via `LassoCV` (`which computes the entire grid cleanly automatically!`).",
    "When features correlate heavily or `P >> n` requires >`n` survivors, upgrade directly to **`ElasticNetCV` (`L1 + L2`)**."
  ],
  "hintPrompt": "Test **`Shrinkage Lambda Studio`** above at `λ = 4.0` vs `λ = 10.0`: watch **`w3` and `w4 (Pure Noise)`** snap strictly to **`0.00 (ZEROED!)`** under Lasso while staying non-zero under Ridge!",
  "diagnosticQuestions": [
    {
      "id": "reg8_q1",
      "scenario": "In a standardized orthogonal regression (`sum(x_j^2)/n = 1`), feature correlation `rho_j = (x_j^T y_c)/n = +0.60`. Under `Lasso` objective `(1/2n)||y - Xw||^2 + α sum|w|`, if `α = 0.75`, what is `w_j`?",
      "options": [
        {
          "label": "A",
          "text": "**`0.000`** (`because |rho_j| = 0.60 <= α = 0.75`, Soft-Thresholding snaps strictly to exact zero!)"
        },
        {
          "label": "B",
          "text": "`+0.45`"
        },
        {
          "label": "C",
          "text": "`-0.15`"
        },
        {
          "label": "D",
          "text": "`+0.60 / (1 + 0.75) = +0.343`"
        }
      ],
      "correct": "A",
      "explanation": "Soft-thresholding gives `sign(0.60) * max(0, 0.60 - 0.75) = 0.0` cleanly!"
    },
    {
      "id": "reg8_q2",
      "scenario": "With `n = 40` training rows and `P = 250` features, at most how many **non-zero** coefficients can plain **Lasso** ever select cleanly (`without L2 grouping`)?",
      "options": [
        {
          "label": "A",
          "text": "At most **`40`** (`strictly bounded by n`)"
        },
        {
          "label": "B",
          "text": "All `250` features smoothly"
        },
        {
          "label": "C",
          "text": "Strictly `1` feature only"
        },
        {
          "label": "D",
          "text": "`250 - 40 = 210`"
        }
      ],
      "correct": "A",
      "explanation": "Due to convex polytope vertex geometry, generic Lasso saturates at `min(n, P) = 40` active variables unless paired with L2 (`ElasticNet`)."
    }
  ],
  "labFileName": "lasso_regression_lab.py",
  "teacherNote": "Make **Coordinate Descent via 1D Soft-Thresholding** concrete right inside the Python lab below (`literally 8 lines of pure NumPy!`)—students stop treating `Lasso` as a mysterious black box immediately!"
};

export default function Topic8() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
