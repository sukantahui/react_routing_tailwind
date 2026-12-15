import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic13_files/ridge_vs_lasso_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const topicData = {
  "topicIndex": 13,
  "title": "Ridge vs Lasso",
  "badgeCategory": "Comparison Matrix • L2 Sphere vs L1 Diamond, Dense Signal vs Sparsity & ElasticNet",
  "heroSummary": "**Ridge (L2) vs. Lasso (L1)** is one of Machine Learning's crispest design comparisons: **Ridge** uses smooth squared penalties (`(XᵀX + λI)⁻¹ Xᵀy`) that excel when **many dense features or correlated twins** share signal; **Lasso** uses pointy absolute penalties (`Coordinate Descent`) that snap noise weights strictly to **`0.0` under sparse truth**—while **ElasticNet** bridges BOTH seamlessly!",
  "kpis": [
    {
      "label": "Ridge Strength",
      "value": "Dense & Correlated",
      "sub": "Groups twins evenly (w₁≈w₂)"
    },
    {
      "label": "Lasso Strength",
      "value": "Sparse Pruning",
      "sub": "Snaps junk features to 0.0"
    },
    {
      "label": "Closed Form",
      "value": "Ridge Yes / Lasso No",
      "sub": "Matrix inv vs Coord Descent"
    },
    {
      "label": "Hybrid Winner",
      "value": "ElasticNet (L1+L2)",
      "sub": "Sparsity + twin stability!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Side-by-Side Technical Blueprint: Ridge vs. Lasso vs. ElasticNet",
      "body": "Compare across **6 concrete axes**: **(1) Penalty Geometry**: Smooth round sphere (`L2`) vs Pointy diamond (`L1`); **(2) Exact Zeros**: `No` (`Ridge`) vs `Yes` (`Lasso`); **(3) Correlated Variables**: Balanced grouping (`Ridge`) vs Arbitrary single pick (`Lasso`); **(4) Closed-Form**: Yes (`Ridge`) vs Iterative (`Lasso`); **(5) `P > n` Survivor Cap**: All `P` (`Ridge`) vs Max `n` (`Lasso`); **(6) Hybrid Cure**: **ElasticNet (`Zou & Hastie 2005`)** combines both!",
      "bulletPoints": [
        "Ridge beats Lasso cleanly when **true underlying predictors are numerous/dense** (`many small contributions`).",
        "Lasso beats Ridge cleanly when **true predictors are strictly sparse** (`handful of needles in a noisy haystack`).",
        "ElasticNet handles correlated groups inside sparse haystacks (`best default when unsure!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Geometry Dictates Everything (`Round Disk` vs. `45° Diamond`)",
      "body": "Look at **how MSE ellipses meet the boundary**: On an **L2 Disk (`w_1^2 + w_2^2 <= t`)**, curvature is uniform everywhere (`zero corners`) so ellipses glide cleanly onto `(w_1 != 0, w_2 != 0)`. On an **L1 Diamond (`|w_1| + |w_2| <= t`)**, four razor-sharp vertices poke straight along axes—catching ellipses dead on `(w_1=0)` or `(w_2=0)`!",
      "bulletPoints": [
        "Diamond tips on axes explain 100% of Lasso's sparsity geometrically.",
        "Circular curvature symmetric under `w_1 <-> w_2` explains Ridge's even twin splitting.",
        "Rounded Diamond (`ElasticNet` intermediate contour!) retains pointy axis corners while bulging gently along edges to stabilize correlated twins!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Decision Matrix: Selecting the Exact Right Penalty via Experimentation",
      "body": "Follow a 3-question engineering triage: **Question 1**: Need strictly compact interpretable subset (`say <= 15 features out of 500`)? If YES -> **`Lasso` / `ElasticNet`**. **Question 2**: High multicollinearity (`polynomials, lags, dense sensors`) with no need to zero columns? If YES -> **`RidgeCV` (`fastest, smooth, grouped!`)**. **Question 3**: Both `P >> n` AND correlated pathways? -> **`ElasticNetCV`**!",
      "bulletPoints": [
        "Always benchmark **ALL THREE (`RidgeCV`, `LassoCV`, `ElasticNetCV`)** inside identical CV folds (`takes < 1 second on tabular sets!`).",
        "Scale every predictor identically via `StandardScaler()` beforehand (`so penalties treat features fairly`).",
        "Compare both **CV MSE** and **`# Non-Zero Features`** before picking the winner."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Classic Misconception Alert: 'Isn't Lasso Always Better Because It Simplifies Models?'",
      "body": "**NO!!** Whenever true reality relies on `50` small correlated predictors (`housing attributes, multi-pixel averages, dense spectral signatures`), forcing Lasso to delete `30` of them creates **severe missing-variable Bias**—causing **Ridge** to achieve noticeably lower Test MSE than Lasso cleanly!",
      "bulletPoints": [
        "`Dense True Signal` -> **Ridge dominates Lasso**!",
        "`Sparse True Signal (few drivers + massive noise)` -> **Lasso dominates Ridge**!",
        "Empirical CV comparison (`never guesswork`) settles every specific dataset conclusively."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Scalpel (`Lasso`) vs. Dimmer Compression (`Ridge`) vs. Combo (`ElasticNet`)",
      "text": "**Lasso** takes a sharp scalpel and **amputates redundant noise columns clean to `0.0`**. **Ridge** turns down a global **compression damper** evenly across correlated partners. **ElasticNet** prunes noisy outliers cleanly while keeping twin partners paired!"
    },
    {
      "title": "Basketball Team (`Ridge` Passes Among Co-Stars) vs. Solo Star (`Lasso`)",
      "text": "Two equally matched twins step on court: **Ridge (`L2`)** lets both share `50%/50%` minutes smoothly; **Lasso (`L1`)** hands 100% playing time to one twin randomly and leaves the other sitting on the bench (`0.0`)!"
    }
  ],
  "comparisonTable": {
    "title": "Master Showdown Table: Ridge vs. Lasso vs. ElasticNet",
    "headers": [
      "Comparison Criterion",
      "Ridge (L2)",
      "Lasso (L1)",
      "ElasticNet (L1 + L2)"
    ],
    "rows": [
      [
        "**Penalty Term**",
        "`λ Σ w_j^2`",
        "`α Σ |w_j|`",
        "`α (ρ Σ|w_j| + (1-ρ)/2 Σ w_j^2)`"
      ],
      [
        "**Constraint Contour (2D)**",
        "Smooth Circle",
        "Tilted Sharp Diamond",
        "Softly Rounded Diamond (`corners kept!`)"
      ],
      [
        "**Bayesian MAP Prior**",
        "Gaussian `N(0, τ^2)`",
        "Laplace `Exp(-|w|/b)`",
        "Gaussian × Laplace Mixture"
      ],
      [
        "**Exact `0.0` Weights?**",
        "**No** (`asymptotically >0`)",
        "**Yes** (`embedded selection`)",
        "**Yes** (`controlled sparsity`)"
      ],
      [
        "**Closed-Form Matrix Solve?**",
        "**Yes** (`(XᵀX+λI)⁻¹ Xᵀy`)",
        "No (`Coord Desc / LARS`)",
        "No (`Coord Desc`)"
      ],
      [
        "**Correlated Twins Handling**",
        "**Splits evenly** (`stable`)",
        "Picks one arbitrarily (`unstable`)",
        "**Groups both smoothly**"
      ],
      [
        "**Max Non-Zeros if `P > n`**",
        "`P` (`no cap`)",
        "**At most `n`**",
        "**Can exceed `n`**"
      ],
      [
        "**Best Regime**",
        "Dense signals & collinearity",
        "Few strong drivers + junk noise",
        "`P >> n` + correlated groups"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "ElasticNet",
      "definition": "Convex mixture `ρ*L1 + (1-ρ)*L2` (`Zou & Hastie 2005`) capturing sparse selection + correlated grouping.",
      "relevance": "Resolves Lasso's two structural limits."
    },
    {
      "term": "Grouping Effect",
      "definition": "Property of strictly convex L2 penalties keeping correlated predictors near equal values.",
      "relevance": "Absent in pure L1 Lasso."
    },
    {
      "term": "Dense Regime",
      "definition": "Dataset where most or all predictors carry small-to-moderate genuine causal signal.",
      "relevance": "Ridge consistently beats Lasso here."
    },
    {
      "term": "Sparse Regime",
      "definition": "Dataset where only a tiny subset `s << P` of variables truly drives target `y`.",
      "relevance": "Lasso consistently beats Ridge here."
    },
    {
      "term": "Strict Convexity Gap",
      "definition": "Difference guaranteeing unique minimum weights (`holds in Ridge & ElasticNet, fails in duplicate-col Lasso`).",
      "relevance": "Stabilizes duplicated columns cleanly."
    },
    {
      "term": "Bayesian MAP Equivalence",
      "definition": "Gaussian prior = L2 Ridge vs. Laplace prior = L1 Lasso.",
      "relevance": "Probabilistic view of norm geometry."
    }
  ],
  "studioMode": "comparison",
  "formulas": [
    {
      "name": "ElasticNet Unified Objective (sklearn Convention)",
      "equation": "min (1 / 2n) ||y - Xw - b||_2^2 + alpha * l1_ratio * ||w||_1 + 0.5 * alpha * (1 - l1_ratio) * ||w||_2^2",
      "note": "Setting `l1_ratio = 1.0` equals Lasso; `l1_ratio = 0.0` equals Ridge (`normalized by 1/(2n)`!)."
    },
    {
      "name": "Rule-of-Thumb Empirical Criterion",
      "equation": "Test CV_MSE(Ridge), CV_MSE(Lasso), CV_MSE(ElasticNet)  -->  Pick min CV error (prefer sparse if tied!)",
      "note": "Let held-out Cross-Validation adjudicate Dense vs Sparse datasets objectively."
    }
  ],
  "caseStudies": [
    {
      "domain": "Head-to-Head Simulation 1: Dense Signal (`All 40 Features Matter`)",
      "title": "Why Ridge Beats Lasso Clearly When Signal Spreads Across Many Predictors",
      "detail": "With 40 genuine features (`w_true ~ N(0, 0.5)`), `LassoCV` zeros ~15 real weak contributors creating excess Bias (`Val MSE ~ 1.48`), while `RidgeCV` retains all 40 gently (`Val MSE ~ 1.15`)!",
      "outcome": "Proves Ridge superiority on genuinely dense signals."
    },
    {
      "domain": "Head-to-Head Simulation 2: Sparse Signal (`3 Needles in 47-Noise Haystack`)",
      "title": "Why Lasso Crushes Ridge When `47/50` Features Are Pure Random Noise",
      "detail": "With 3 real features + 47 Gaussian junk cols: `RidgeCV` leaks residual variance across all 47 junk coefficients (`Val MSE ~ 1.62`); **`LassoCV` zeroes >42 junk columns cleanly (`Val MSE ~ 1.08`)**!",
      "outcome": "Proves Lasso superiority on sparse needle-in-haystack problems."
    }
  ],
  "pitfalls": [
    "Believing a universal winner exists (`'Lasso is always better than Ridge'` is FALSE on dense correlated data!).",
    "Comparing `Ridge(alpha=1.0)` directly against `Lasso(alpha=1.0)` (`different loss normalization scales 1 vs 1/(2n)!`).",
    "Leaving `ElasticNet` untuned (`remember to search l1_ratio near [0.1, 0.5, 0.9, 0.99, 1.0]`!)."
  ],
  "bestPractices": [
    "Benchmark **`RidgeCV`**, **`LassoCV`**, and **`ElasticNetCV`** cleanly inside unified `StandardScaler` CV folds.",
    "Inspect BOTH **Validation RMSE/R²** AND **Surviving Feature Count (`||w||_0`)** cleanly side-by-side.",
    "Choose **ElasticNet** whenever `P >> n` and predictors cluster into correlated biological/financial groups."
  ],
  "hintPrompt": "Remember the clean twin test: Suppose you run **ElasticNet** (`L1 + L2`) on identical columns `[x_1, x_2]` where `x_1 = x_2`. Does ElasticNet split `w_1 = w_2` (`like Ridge`) OR drop one to zero (`like Lasso`)?",
  "diagnosticQuestions": [
    {
      "id": "reg13_q1",
      "scenario": "You fit a linear model on `50` housing & neighborhood predictors where practically ALL `50` predictors carry real moderate correlation (`multicollinear + dense truth`). Which regularizer typically achieves the lowest out-of-sample MSE?",
      "options": [
        {
          "label": "A",
          "text": "**Ridge (`L2`)** — preserves all 50 subtle correlated drivers evenly without throwing away real small signals"
        },
        {
          "label": "B",
          "text": "**Lasso (`L1`)** — always deletes 40 features cleanly even when dense"
        },
        {
          "label": "C",
          "text": "Unregularized **OLS (`λ = 0`)**"
        },
        {
          "label": "D",
          "text": "Lasso with `alpha >= alpha_max`"
        }
      ],
      "correct": "A",
      "explanation": "On dense, strongly correlated truths, L2's grouping retention achieves significantly lower error than forced sparse pruning."
    },
    {
      "id": "reg13_q2",
      "scenario": "Now reverse the problem: `500` genomic features, where ONLY **`5` biomarkers** actually cause the disease and `495` are unrelated noise. Which model wins cleanly?",
      "options": [
        {
          "label": "A",
          "text": "**Lasso (`L1`)** (or `ElasticNet` with high `l1_ratio`) — snaps the `495` noise predictors straight to `0.000`, cutting variance dramatically"
        },
        {
          "label": "B",
          "text": "**Ridge (`L2`)** — keeps all `495` noisy columns small-positive"
        },
        {
          "label": "C",
          "text": "Unregularized **OLS (`LinAlgError` or wild overfit on `P > n`!)**"
        },
        {
          "label": "D",
          "text": "Degree-3 Polynomial expansion (`adds 20 million noise columns!`)"
        }
      ],
      "correct": "A",
      "explanation": "On truly sparse data, L1 eliminates hundreds of pure-noise degrees of freedom that pollute dense L2 predictions!"
    }
  ],
  "labFileName": "ridge_vs_lasso_lab.py",
  "teacherNote": "Running the **2-regime NumPy Showdown (`Dense Truth -> Ridge Wins` vs `Sparse Truth -> Lasso Wins`)** back to back ends the `'which is better, Ridge or Lasso?'` confusion forever!"
};

export default function Topic13() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
