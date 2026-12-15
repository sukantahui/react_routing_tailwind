import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic10_files/regularization_parameter_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Regularization parameter",
  "badgeCategory": "Hyperparameter Tuning • Lambda (λ / α), Reciprocal C = 1/λ & Log-Scale CV",
  "heroSummary": "The **Regularization Parameter (`λ` or `α`)** acts as the exact thermostat controlling the **Loss vs. Complexity tradeoff**: `λ = 0` collapses back to unregularized overfitting OLS; optimal `λ*` sits right at the CV minimum (`clean sweet spot`); excessive `λ -> infinity` crushes ALL weights to `0` (**constant-mean underfitting**!).",
  "kpis": [
    {
      "label": "Limit λ = 0",
      "value": "Pure OLS",
      "sub": "Min train error, max variance"
    },
    {
      "label": "Limit λ → ∞",
      "value": "Mean-Only Flat",
      "sub": "w = 0, predicts mean(y)"
    },
    {
      "label": "LogSearch Grid",
      "value": "10⁻⁴ .. 10⁺⁴",
      "sub": "Geometric spacing (not linear)"
    },
    {
      "label": "SVM/LogReg Key",
      "value": "C = 1 / λ",
      "sub": "Small C = STRONG penalty!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Penalty Multiplier `λ` Scales Objective Balance",
      "body": "In `J(w) = DataError(w) + λ * Penalty(w)`, scalar `λ >= 0` sets **how much complexity hurts relative to fitting error**. Think cleanly of two extremes: at `λ = 0`, penalty disappears completely (`pure OLS interpolation`); at `λ -> +inf`, `Penalty(w)` dominates utterly (`forces w -> 0, leaving strictly constant intercept y_bar`!).",
      "bulletPoints": [
        "Larger `λ` = **simpler / stiffer model** (`Lower Variance, Higher Bias`).",
        "Smaller `λ` = **more flexible model** (`Lower Bias, Higher Variance`).",
        "Always remember **reciprocal `C = 1 / λ`** inside `LogisticRegression` & `SVM` (`smaller C = stronger penalty!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why You MUST Search `λ` on a **Logarithmic Grid (`10^-4 .. 10^4`)**, NEVER Linear Steps!",
      "body": "Trying `λ in [0, 1, 2, 3, 4]` misses ALL real sensitivity below `1.0` (`0.001 vs 0.01 vs 0.1` often span the entire optimal sweet spot when MSE is scaled by `1/(2n)`!). Meanwhile stepping `1 -> 2` barely moves weights if true `α` sits at `100`. Multiplicative **log-spaced steps (`np.logspace(-4, 4, 33)`)** explore orders of magnitude cleanly!",
      "bulletPoints": [
        "Ridge `alpha` scales directly with SSE (`unnormalized`), so optimal `alpha` often shifts proportional to `N_rows`!",
        "Lasso `alpha` divides SSE by `2n`, so typical optimal Lasso `alpha` sits `~ 0.001..0.5` on standardized inputs!",
        "Log-grids capture BOTH `1e-3` sensitivity AND `1e3` wide scales cleanly in one sweep."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Automated Tuning via `RidgeCV` / `LassoCV` & Test Leakage Guards",
      "body": "Wrap `StandardScaler()` strictly INSIDE cross-validation folds (`Pipeline` + `GridSearchCV` OR `make_pipeline(StandardScaler(), RidgeCV(alphas=np.logspace(-3, 3, 40)))`), NEVER touching `X_test` during `λ` selection! Check whether optimal `λ*` landed cleanly in the interior (`if λ* hits edge 1e-4 or 1e+4, expand your grid outward!`).",
      "bulletPoints": [
        "Warning: If `RidgeCV` picks the highest grid endpoint (`e.g. 1000`), extend grid to `1e5`!",
        "Compare best CV score (`R^2 / RMSE`) against baseline `λ = 0` (`did regularization truly help?`).",
        "Inspect `coef_path` vs `log(alpha)` to verify smooth stabilization near `λ*`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Small vs. Large `λ` Is Needed Geometrically",
      "body": "Use **very small `λ` (`1e-4..0.05`)** when `N >> P` (`100k` clean rows, `10` independent columns—variance is naturally tiny anyway!). Use **moderate-to-large `λ` (`1..100+`)** whenever features are highly collinear (`polynomials d >= 4`), `P ~ N`, or noisy sensor variance runs hot!",
      "bulletPoints": [
        "Wait: Check sample size dependency! In unnormalized Ridge (`sum`), doubling `N` halves effective `λ / N` (`optimal alpha roughly doubles proportional to N!`).",
        "With `(1/2n)` normalized Lasso, optimal `alpha` stays ~constant regardless of `N` (`scales gently as ~sqrt(log(P)/n)`!).",
        "Re-tune `λ` cleanly whenever switching feature count, scaling rule, or sample volume significantly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Shock Absorber Stiffness Knob (`λ` vs `C = 1/λ`)",
      "text": "`λ` = damping **stiffness**: `λ = 0` (`loose wobble over every bump`), `λ = ∞` (`welded rigid steel bar, ignoring road curves completely`). In `SVM / LogReg`, `C = 1/λ` is **looseness (`Slack Budget`)**—smaller `C` means stiffer!"
    },
    {
      "title": "Zooming Across Orders of Magnitude (`Logspace Microscope`)",
      "text": "Searching `λ` linearly `[1, 2, 3]` between `0.0001` and `1000` is like stepping 1 meter at a time to search from quarks to skyscrapers—`np.logspace` zooms smoothly across powers of `10`!"
    }
  ],
  "comparisonTable": {
    "title": "Hyperparameter Naming & Direction Cheat Sheet Across Libraries",
    "headers": [
      "Estimator / Library",
      "Parameter Name",
      "Loss Objective Normalized By `n`?",
      "Larger Value Effect"
    ],
    "rows": [
      [
        "Textbooks (`Ridge / L2`)",
        "`λ` (Lambda)",
        "Usually SSE (`sum`) or MSE (`mean`)",
        "**Stronger** shrinkage (toward 0)"
      ],
      [
        "`sklearn Ridge`",
        "`alpha`",
        "No (`SSE = sum (y - y_hat)^2`)",
        "**Stronger** shrinkage (`scales w/ N!`)"
      ],
      [
        "`sklearn Lasso / ElasticNet`",
        "`alpha`",
        "**Yes** (`1 / (2*n) * SSE`)",
        "**Stronger** pruning / more zeros"
      ],
      [
        "`sklearn LogisticRegression / SVC`",
        "`C` (`= 1 / λ`)",
        "`C * Loss + Penalty`",
        "**WEAKER** shrinkage (`closer to overfit!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Regularization Parameter (`λ`/`α`)",
      "definition": "Non-negative scalar weighting penalty cost against training data error.",
      "relevance": "Primary bias-variance knob."
    },
    {
      "term": "Inverse Penalty `C`",
      "definition": "Multiplier on data loss (`C = 1/λ`) used inside `LogisticRegression` & `SVM`.",
      "relevance": "Small `C` = strong regularization!"
    },
    {
      "term": "Log-Scale Search (`logspace`)",
      "definition": "Multiplicative grid spacing (`e.g., 10^-3, 10^-2, ..., 10^3`) capturing multi-scale sensitivity.",
      "relevance": "Essential for penalty tuning."
    },
    {
      "term": "Boundary-Hit Trap",
      "definition": "Selecting `α*` right at grid min/max endpoint (`means optimal value probably sits outside grid bounds!`).",
      "relevance": "Expand range when endpoint wins."
    },
    {
      "term": "`alpha_max` Cutoff",
      "definition": "Smallest Lasso `α` reducing all coefficients to exact `0.0` (`max |X_j^T y_c| / n`).",
      "relevance": "Exact upper limit for `LassoCV`."
    },
    {
      "term": "Scale Factor (`2n`)",
      "definition": "Factor scaling objective inside `sklearn Lasso` vs `Ridge`, shifting optimal numeric `alpha` ranges cleanly.",
      "relevance": "Explains why Lasso & Ridge `alpha` scales differ."
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "Reciprocal Relation Between α and C",
      "equation": "min Loss(w) + alpha * Pen(w)   <==>   min C * Loss(w) + Pen(w)   where C = 1 / alpha",
      "note": "Setting `alpha = 0.01` corresponds identically to `C = 100.0`!"
    },
    {
      "name": "Theoretical Optimal Ridge Scaling (Fixed Noise & Signal)",
      "equation": "alpha_Ridge_opt ~ sigma_noise^2 / sigma_signal^2   (under SSE scale)   |   alpha_Lasso_opt ~ sigma * sqrt(2 log(P) / n)",
      "note": "More noise (`sigma^2`) demands higher optimal regularization!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Grid Endpoint Inspection Failure (`RidgeCV` Edge Trap)",
      "title": "Why `RidgeCV(alphas=[0.1, 1.0, 10.0])` Missed Optimal `alpha = 250` on Wide Data!",
      "detail": "On 80 noisy columns (`SSE` sum scale over `500` rows), optimal Ridge `alpha` sat cleanly near `220`! Restricting grid to `[0.1..10]` hit wall `10.0` (`huge under-regularized variance left behind`!).",
      "outcome": "Always inspect whether chosen `alpha_` landed near boundary of your search list."
    },
    {
      "domain": "Logistic Regression `C` Mismatch Bug (`Exam Favorite!`)",
      "title": "Engineer Sets `C = 1000` Expecting 'Stronger L2 Shrinkage'—Instead Overfits Worse!",
      "detail": "Confusing `C` with `alpha`: cranking `C` up from `1 -> 1000` **disabled L2 penalty 1000x**, dropping validation accuracy (`correct direction to shrink weights is C = 0.01!`).",
      "outcome": "Remember forever: **`C` is Slack (`1 / λ`); `alpha` is Penalty (`λ`)**!"
    }
  ],
  "pitfalls": [
    "Thinking larger `C` in `LogisticRegression` / `SVC` means MORE regularization (`opposite! Larger C weakens penalty and increases complexity!`).",
    "Searching `alpha` on tiny linear spacing `[0.1, 0.2, 0.3, 0.4]` (`misses true optimum at 0.001 or 500!`).",
    "Using exact same fixed numeric `alpha = 1.0` after switching from `Lasso` (`(1/2n)*SSE`) to `Ridge` (`SSE`)."
  ],
  "bestPractices": [
    "Always search `alpha` (`and C`) on **`np.logspace(-4, 4, 33)`** cleanly inside Cross-Validation.",
    "Whenever `CV` selects the lowest or highest value inside your grid, **widen that boundary by 100x** and re-run!",
    "Keep `C = 1/alpha` vs `alpha = lambda` sign cheat sheet pinned mentally before tuning `LogisticRegression` / `SVC` vs `Ridge` / `Lasso`."
  ],
  "hintPrompt": "Quick check: If `RidgeCV(alphas=[0.01, 0.1, 1.0, 10.0])` outputs `best_alpha = 10.0`, should you trust `10.0` blindly or test `[10, 50, 100, 500, 1000]`?",
  "diagnosticQuestions": [
    {
      "id": "reg10_q1",
      "scenario": "You notice `LogisticRegression(C=1.0)` is severely overfitting training data. Which change strengthens L2 regularization to reduce overfitting?",
      "options": [
        {
          "label": "A",
          "text": "Decrease `C` cleanly (`e.g. try C = 0.01 or C = 0.1`) because `C = 1 / λ`"
        },
        {
          "label": "B",
          "text": "Increase `C` to `1000.0`"
        },
        {
          "label": "C",
          "text": "Set `fit_intercept=False` only"
        },
        {
          "label": "D",
          "text": "Set `C = 0.0` exactly (`crashes!`)"
        }
      ],
      "correct": "A",
      "explanation": "Because `C = 1 / λ` weights data loss directly, smaller `C` strengthens the L2 penalty!"
    },
    {
      "id": "reg10_q2",
      "scenario": "Why should candidate values of regularization parameter `alpha` (`λ`) be generated with `np.logspace(-4, 4, 25)` instead of `np.linspace(0, 10, 25)`?",
      "options": [
        {
          "label": "A",
          "text": "Regularization sensitivity spans multiple orders of magnitude cleanly (`both tiny 1e-3 and huge 1e+3 scales matter!`), which linear spacing skips"
        },
        {
          "label": "B",
          "text": "Linear `linspace` produces negative alpha values"
        },
        {
          "label": "C",
          "text": "Logspace converts MSE into MAE automatically"
        },
        {
          "label": "D",
          "text": "Scikit-learn crashes on linearly spaced `alphas`"
        }
      ],
      "correct": "A",
      "explanation": "Geometric log-spacing covers fine small-alpha regimes and broad strong-alpha regimes equally cleanly."
    }
  ],
  "labFileName": "regularization_parameter_lab.py",
  "teacherNote": "Hammer home **two production tuning habits**: **(1) `C` vs `alpha` inversion (`C = 1/alpha`)** and **(2) Log-Grid CV + Endpoint Boundary Check** (`if optimal hits edge -> expand 100x!`)."
};

export default function Topic10() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
