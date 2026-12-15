import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic18_files/numerical_exercises_lab.py?raw";
import noteText from "./topic18_files/topic18_note.txt?raw";
import questions from "./topic18_files/topic18_questions.js";

const topicData = {
  "topicIndex": 18,
  "title": "Numerical Exercises",
  "badgeCategory": "Quantitative Mastery • Combos C(n+d, d), L2/L1 Norms, Ridge/Lasso Solves & Cond",
  "heroSummary": "Drill the **six mandatory exam numerical problems** cleanly: (1) combinatorial `PolynomialFeatures` counts `C(n+d, d)`, (2) unnormalized vs centered condition number checks, (3) closed-form 1D/2D Ridge solves, (4) 1D/orthogonal Lasso Soft-Thresholding & `alpha_max`, (5) Effective Degrees of Freedom `df(λ)`, and (6) scaled -> raw slope conversion!",
  "kpis": [
    {
      "label": "Comb Check",
      "value": "C(n+d, d) - 1",
      "sub": "Exact expanded feat count"
    },
    {
      "label": "Ridge 1D Eq",
      "value": "ρ / (1 + λ/Σx²)",
      "sub": "Exact closed denominator"
    },
    {
      "label": "Lasso 1D Eq",
      "value": "S(ρ, α)",
      "sub": "Snaps zero when |ρ| <= α"
    },
    {
      "label": "Unscale Slope",
      "value": "w_scaled / σ_x",
      "sub": "Restores physical units"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "6 Essential Numerical Problem Archetypes & Exact Formulas",
      "body": "**Ex 1 (`Poly Dim`)**: With `n = 5` features & `d = 3` (`include_bias=False`), count = `C(8, 3) - 1 = 56 - 1 = 55`. **Ex 2 (`1D Ridge`)**: Given `sum x_c^2 = 12`, `sum x_c y_c = 36`, `λ = 6` -> `w_OLS = 36/12 = 3.0`, **`w_Ridge = 36/(12+6) = 2.0`**. **Ex 3 (`Lasso Cutoff`)**: `rho = [-2.5, 0.8, 1.5]` (`unit variance cols`) -> `alpha_max = 2.5`; at `α = 1.0`, **`w = [-1.5, 0.0, +0.5]`**. **Ex 4 (`L2 vs L1 Penalty`)**: Check `w = [2, -1, 0, 3]` -> `||w||_1 = 6`, `||w||_2^2 = 14`. **Ex 5 (`Eff DoF`)**: `singulars = [4, 2]`, `λ = 4` -> `16/20 + 4/8 = 0.8 + 0.5 = 1.3`. **Ex 6 (`Unscale`)**: `w_s = 6.0, std = 2.0, mean_x = 10, mean_y = 50 -> w_raw = 3.0, b_raw = 50 - 3*10 = 20.0`!",
      "bulletPoints": [
        "Verify whether `include_bias=True` or `False` cleanly before answering `C(n+d, d)` questions!",
        "In 1D Ridge, remember numerator stays `sum(x_c y_c)` while denominator becomes `sum(x_c^2) + λ` (`check units carefully!`).",
        "Never subtract `mean_y` wrongly in unscale `b_raw = b_scaled - sum(w_raw * mean_X)`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Unit Consistency (`sum x^2` vs `1/n * sum x^2`) Trips Up Exam Solvers",
      "body": "Watch this classic denominator catch: **Standardized `X` with `std = 1` over `n` rows has `sum x_j^2 = n` (NOT `1`!)**! If Ridge uses unscaled `SSE + λ ||w||^2`, denominator equals `n + λ`; if MSE-normalized `(1/n)SSE + α||w||^2`, denominator equals `1 + α` (`where α = λ / n`!). Always inspect the exact factor `1` vs `1/(2n)` upfront!",
      "bulletPoints": [
        "In `sum(x_j^2) = n`: Ridge shrinkage factor = `1 / (1 + λ / n)`.",
        "In `sklearn Lasso` (`(1/2n) SSE + α||w||_1`): Soft-Thresholding compares directly against `rho_j = (X_j^T y_c) / n`!",
        "Writing out `dJ / dw = 0` takes 5 seconds and guarantees NEVER missing a `2` or `n` factor!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "5-Second Algebraic Self-Checks on Every Numerical Drill",
      "body": "1) **Poly count check**: for `n=1`, `C(1+d, d) - 1 = d` (`sanity check!`); for `d=1`, `C(n+1, 1) - 1 = n`! 2) **Unscale intercept check**: plug `x_mean` into `w_raw * x_mean + b_raw` -> MUST equal **`b_scaled`** (`exact sample mean y_bar!`). 3) **Norm crossover**: `||w||_1 >= ||w||_2` ALWAYS holds cleanly (`sum|w_i| >= sqrt(sum w_i^2)` by triangle inequality!).",
      "bulletPoints": [
        "`||w||_1 >= ||w||_2` ALWAYS holds (`useful instant inequality audit!`).",
        "Plug `x = mean(X)` into raw equation to verify intercept `b_raw` immediately!",
        "Effective DoF MUST sit strictly between `0` and `rank(X)` (`never exceeds P!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Applying Quick Mental Estimates in Real Engineering Reviews",
      "body": "Before running heavy tuning clusters, compute `alpha_max = max|X^T y_c|/n` cleanly in 1 line, compute `C(n+d, d)` before exploding `PolynomialFeatures`, and check singular value spreads `df(λ)` to estimate realistic complexity budgets!",
      "bulletPoints": [
        "Estimating `C(12+3, 3) = 455` takes 3 seconds vs crashing on `C(100+4, 4) = 4.6M`!",
        "Computing `alpha_max` immediately bounds `LassoCV`'s log grid meaningfully (`[1e-4 * alpha_max .. alpha_max]`).",
        "Checking `w_raw = w_s / std` prevents naive interpretation errors in business meetings."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Quick `d=1` & `n=1` Sanity Tests on Formulas",
      "text": "Unsure whether it's `C(n+d, d)` or `C(n+d-1, d)`? Plug `n=1, d=2`: true `[1, x, x^2]` has `3` cols! `C(1+2, 2) = 3` passes instantly while `C(2, 2) = 1` fails!"
    },
    {
      "title": "Dimension Check on Unscaling (`Units Cancel Cleanly`)",
      "text": "Standardized `w_s` carries units `($ / SD)`. Dividing by `std_X` (`sq-ft / SD`) flips units directly to **`$ / sq-ft`** (`SD cancels cleanly!`)."
    }
  ],
  "comparisonTable": {
    "title": "Numerical Exercise Solutions Summary Sheet",
    "headers": [
      "Drill #",
      "Problem Given",
      "Exact Answer",
      "Fast Verification Audit"
    ],
    "rows": [
      [
        "**Ex 1**",
        "`n=5, d=3` Poly (`no bias`)",
        "**`55`** (`C(8,3) - 1 = 56 - 1`)",
        "Verify `5 lin + 15 deg2 + 35 deg3 = 55`!"
      ],
      [
        "**Ex 2**",
        "`Σx²=12, Σxy=36, λ=6` Ridge",
        "**`w = 2.0`** (`36 / (12 + 6)`)",
        "Gradient: `12(2) - 36 + 6(2) = 24 - 36 + 12 = 0`!"
      ],
      [
        "**Ex 3**",
        "Ortho `ρ=[-2.5, 0.8, 1.5]`, `α=1.0`",
        "**`[-1.5, 0.0, +0.5]`** (`α_max=2.5`)",
        "`w_2` (`|0.8|<=1.0`) snaps strictly zero!"
      ],
      [
        "**Ex 4**",
        "`w=[2, -1, 0, 3]` L1 & L2²",
        "**`||w||₁ = 6`**, **`||w||₂² = 14`**",
        "`||w||₁ = 6 >= sqrt(14) = 3.74` (`passes!`)"
      ],
      [
        "**Ex 5**",
        "Singular `σ=[4, 2]`, `λ = 4` DoF",
        "**`df = 1.30`** (`16/20 + 4/8`)",
        "`0 < 1.30 < 2.0` cleanly!"
      ],
      [
        "**Ex 6**",
        "Unscale `w_s=6, σ_x=2, μ_x=10, ȳ=50`",
        "**`w_raw = 3.0, b_raw = 20.0`**",
        "At `x=10`: `3(10) + 20 = 50 == ȳ` exact!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Unscaled Back-Transform",
      "definition": "`w_raw = w_s / std_X`, `b_raw = y_bar - sum(w_raw * mean_X)` recovering physical-unit model.",
      "relevance": "Unit conversion check."
    },
    {
      "term": "Cauchy / Norm Bound",
      "definition": "Universal inequality `sqrt(sum w_j^2) <= sum |w_j| <= sqrt(P) * ||w||_2`.",
      "relevance": "Sanity check on L1 vs L2 norms."
    },
    {
      "term": "Combination Formula",
      "definition": "`C(n+d, d) = prod_{k=1..d} (n+k) / k` evaluating polynomial expansion sizes rapidly.",
      "relevance": "Dimension budget check."
    },
    {
      "term": "Denominator Factor (`n vs 1`)",
      "definition": "Checking whether data loss sums (`SSE -> X^T X = n I`) or averages (`MSE -> 1`) before adding penalty.",
      "relevance": "Prevents factor-of-`n` numeric mistakes!"
    },
    {
      "term": "Eigenvalue Trace Sum",
      "definition": "`sum σ_j^2 / (σ_j^2 + λ)` calculating exact Ridge degrees of freedom cleanly.",
      "relevance": "Quantifies regularized capacity."
    },
    {
      "term": "Breakpoint Order",
      "definition": "Ascending rank of `|ρ_j|` specifying exact `α` cutoffs where Lasso eliminates features.",
      "relevance": "Predicts survival ranking cleanly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "1D Centered Ridge Exact Solve (`SSE + λw²`)",
      "equation": "w_Ridge = sum(x_c * y_c) / ( sum(x_c^2) + lambda )",
      "note": "Always remember `w_OLS` uses `sum(x_c^2)` alone; Ridge simply adds `+ lambda` in denominator!"
    },
    {
      "name": "1D Standardized Lasso Soft-Threshold",
      "equation": "w_Lasso = sign(rho) * max(0, |rho| - alpha)   where rho = (x_c^T y_c) / n  (if std(x)=1)",
      "note": "Notice division by `n` inside `rho` matches `sklearn`'s `(1/2n) SSE` convention!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Checking `SSE` vs `1/(2n) SSE` Factor Trap Cleanly",
      "title": "Converting Textbooks (`1/2n SSE`) vs (`SSE + λ||w||_1`) Without Mistakes",
      "detail": "If objective says `SSE + λ ||w||_1` (`NO 1/(2n)`!), setting derivative `2(X^T X w - X^T y) ± λ = 0` divides `λ` by **`2 * sum(x^2)`** (`NOT just subtracted 1-to-1!`). Deriving `dJ/dw = 0` prevents blind memorization blunders!",
      "outcome": "Always differentiate the SPECIFIC problem objective written on the exam sheet!"
    },
    {
      "domain": "Exact Verification of All 6 Drills in Pure NumPy",
      "title": "Running Closed Equations vs Numerical Checksums Side-by-Side",
      "detail": "Verifying `C(8, 3) - 1 = 55`, `w_Ridge = 2.0`, `w_Lasso = [-1.5, 0.0, +0.5]`, `L1=6 / L2²=14`, `DoF=1.30`, and `raw(10)=50.0` ensures zero rounding or sign discrepancies.",
      "outcome": "100% end-to-end verified quantitative reference."
    }
  ],
  "pitfalls": [
    "Subtracting `mean_X` without multiplying by `w_raw` (`b_raw = y_bar - mean_X`, forgetting `* w_raw`!).",
    "Forgetting to subtract `1` when question asks for polynomial features **excluding constant intercept (`include_bias=False`)**!",
    "Confusing `||w||_2` (`sqrt(14) = 3.74`) vs `||w||_2^2` (`14.0` used inside Ridge penalty!)."
  ],
  "bestPractices": [
    "Always compute `dJ/dw = 0` directly on the exact loss written (`with or without 1/(2n)`) rather than guessing constants.",
    "Plug `x = mean(X)` into unscaled formulas to check **`w_raw * mean(X) + b_raw == mean(y)`** instantaneously.",
    "Keep `||w||_1 >= ||w||_2` and `0 < df(λ) < P` inequality sanity checks handy."
  ],
  "hintPrompt": "Test your unscaling reflexes cleanly: Suppose `mean(X) = 5, std(X) = 2`, `mean(y) = 20`, and scaled model gave `y_hat = 20 + 8 * X_scaled`. Compute **`w_raw`** and **`b_raw`** in your head!",
  "diagnosticQuestions": [
    {
      "id": "reg18_q1",
      "scenario": "How many **non-constant features** (`include_bias=False`) are produced by `PolynomialFeatures(degree=2)` starting from `n = 6` raw columns?",
      "options": [
        {
          "label": "A",
          "text": "**`27`** (`C(6 + 2, 2) - 1 = C(8, 2) - 1 = 28 - 1 = 27`)"
        },
        {
          "label": "B",
          "text": "`28` (that includes constant `1`!)"
        },
        {
          "label": "C",
          "text": "`12` (`6 + 6`)"
        },
        {
          "label": "D",
          "text": "`36` (`6^2`)"
        }
      ],
      "correct": "A",
      "explanation": "`C(8, 2) = 28` total columns; removing constant bias leaves `27` (`6 lin + 6 sq + 15 cross`)."
    },
    {
      "id": "reg18_q2",
      "scenario": "With `mean(X) = 5, std(X) = 2, mean(y) = 20` and standardized prediction `y_hat = 20 + 8 * ((x - 5)/2)`, compute raw-unit `[w_raw, b_raw]` cleanly.",
      "options": [
        {
          "label": "A",
          "text": "**`w_raw = 4.0`, `b_raw = 0.0`** (`20 + 4*(x - 5) = 20 + 4x - 20 = 4x`)"
        },
        {
          "label": "B",
          "text": "`w_raw = 16.0`, `b_raw = 20.0`"
        },
        {
          "label": "C",
          "text": "`w_raw = 4.0`, `b_raw = 15.0`"
        },
        {
          "label": "D",
          "text": "`w_raw = 8.0`, `b_raw = 20.0`"
        }
      ],
      "correct": "A",
      "explanation": "`w_raw = 8 / 2 = 4.0`; `b_raw = 20 - 4*5 = 0.0`. Verify at `x = 5`: `4(5) + 0 = 20 == mean(y)`!"
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "The **6 Numerical Drills** cover every formula commonly tested on ML university finals and coding interviews (`C(n+d,d)`, `sum x^2 + lam`, `SoftThreshold`, `Norm bounds`, `SVD DoF`, and `Unscaling b_raw`)."
};

export default function Topic18() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
