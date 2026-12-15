import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic12_files/feature_selection_using_lasso_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const topicData = {
  "topicIndex": 12,
  "title": "Feature selection using Lasso",
  "badgeCategory": "Embedded Selection • Sparsity Pruning, SelectFromModel, Stability & ElasticNet Twins",
  "heroSummary": "**Feature Selection Using Lasso** embeds pruning directly inside model training (`Embedded Selection`): because L1 pushes redundant weights to **exact `0.000`**, you filter cleanly down to `active = (lasso.coef_ != 0)`—yet engineers MUST beware **Correlated Twin Arbitrary Drops**, **Shrinkage Bias**, and **Post-Selection P-Value Leakage**!",
  "kpis": [
    {
      "label": "Method Class",
      "value": "Embedded Selector",
      "sub": "Joint fit + sparse pruning"
    },
    {
      "label": "Active Rule",
      "value": "w_j != 0.0",
      "sub": "Automatic zero exclusion"
    },
    {
      "label": "Max Kept (P>n)",
      "value": "<= n features",
      "sub": "Plain Lasso limit"
    },
    {
      "label": "Bias Cure",
      "value": "Refit / Stability",
      "sub": "OLS refit or Stability Sel"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Paradigms of Feature Selection (`Filter`, `Wrapper`, `Embedded Lasso`)",
      "body": "**Filter methods** (`Pearson r, Mutual Info`) score columns individually ignoring feature synergies (`O(P)` fast yet blind to joint signals!). **Wrapper methods** (`RFE, Forward Stepwise`) re-train models over subsets (`combinatorially slow!`). **Embedded Lasso** optimizes prediction AND sparsity simultaneously in ONE unified convex pass (`SelectFromModel(LassoCV())`)!",
      "bulletPoints": [
        "Considers all `P` predictors simultaneously inside multivariate residuals (`beats univariate filters!`).",
        "Polynomial `O(n*P)` cost (`scales cleanly to 50,000+ genes/tokens where RFE dies!`).",
        "Returns interpretable exact-zero mask `support_ = np.abs(coef_) > 1e-8`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Sparse Models Boost Speed, Cost Savings & Interpretability",
      "body": "Measuring `500` medical lab tests (`or logging 20,000 web events`) in production costs money, latency, and maintenance debt! If **`LassoCV`** proves just **`12` biomarkers (`coef != 0`)** match 99% of full-table accuracy, you drop `488` costly sensor pipelines cleanly while shrinking Variance!",
      "bulletPoints": [
        "Eliminates unused sensors, database joins, and storage overhead in production.",
        "Lowers model serving latency (`sparse dot product`).",
        "Produces transparent domain dashboards (`'Top 8 drivers of churn'`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Avoiding 3 Classic Lasso Selection Traps (`Twins`, `Bias`, `Stability`)",
      "body": "1) **Correlated Twins (`x_1 ≈ x_2`)**: Plain Lasso arbitrarily picks 1 and zeros its twin (`Bootstrap Stability Selection` or **`ElasticNet`** prevents silent blind misses!). 2) **Shrinkage Bias**: After Lasso selects `{x_0, x_3, x_7}`, fitting unpenalized OLS strictly on those 3 (`Relaxed Lasso`, **validated strictly inside CV!**) restores unbiased slope magnitudes. 3) **Never re-fit OLS & quote raw p-values on SAME split (`data snooping bias`!)**.",
      "bulletPoints": [
        "**Stability Selection (Meinshausen & Bühlmann)**: fit Lasso across `50` bootstrap draws and keep features selected `> 75%` of runs!",
        "**Pipeline safety**: wrap `SelectFromModel(LassoCV())` strictly INSIDE `cross_val_score` (`never pre-select on whole CSV before CV!`).",
        "Scale ALL candidate columns identically (`StandardScaler`) beforehand!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When to Use Lasso Selection vs. ElasticNet vs. Permutation / Tree Importance",
      "body": "Choose **Lasso** for fast linear sparse variable pruning (`text keywords, linear/poly interactions`). Choose **ElasticNet** when correlated predictor groups (`genes in a biological pathway`) shouldn't lose twin partners. Switch to **Tree / Permutation Importance** whenever true predictors act non-linearly (`thresholds / deep XOR interactions` missed by linear Lasso!).",
      "bulletPoints": [
        "Linear signal + sparse uncorrelated noise -> `LassoCV`.",
        "Linear signal + tightly correlated groups -> `ElasticNetCV` / `GroupLasso`.",
        "Non-linear curved/interaction drivers -> Polynomial expansion + Lasso OR Gradient Boosted Trees!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Waiter vs. Auditor (`Filter vs. Lasso Embedded`)",
      "text": "Filter checks each ingredient alone (`ignores how lemon + butter pair`). Wrapper tastes every combo (`takes weeks!`). **Embedded Lasso** cooks one dish cleanly with sparse pricing (`penalizing every extra spice $α`) so non-essential garnishes fall off automatically!"
    },
    {
      "title": "Football Twin Striker Trap (`Correlated Selection Instability`)",
      "text": "Two twin strikers always pass together identically. Lasso picks Striker A and benches B as '0 weight'—meaning if Striker A trips next season (`slight noise resample`), Lasso drops A cleanly and promotes B! (`Stability Selection` averages 50 matches to expose BOTH twins cleanly!)"
    }
  ],
  "comparisonTable": {
    "title": "Feature Selection Paradigms Compared Against Lasso",
    "headers": [
      "Method",
      "Category",
      "Handles Correlations?",
      "Runtime Speed",
      "Detects Non-Linear Without Features?"
    ],
    "rows": [
      [
        "Pearson `|r|` / Mutual Info",
        "Filter",
        "No (`blindly picks redundant pairs`)",
        "Ultra Fast `O(P)`",
        "Mutual Info: Yes; Pearson: No"
      ],
      [
        "Recursive Feature Elim (`RFE`)",
        "Wrapper",
        "Moderate (`drops weakest iteratively`)",
        "Slow (`P` model refits)",
        "Only if estimator is non-linear"
      ],
      [
        "**Lasso (`L1` / `SelectFromModel`)**",
        "**Embedded**",
        "Unstable on tight twins (`use ElasticNet`)",
        "**Fast `O(n*P)` single path**",
        "Needs `PolynomialFeatures` first"
      ],
      [
        "**Stability Selection (Bootstrap Lasso)**",
        "**Ensemble Embedded**",
        "**High diagnostic robustness**",
        "Moderate (`~50` fits)",
        "Linear (`or Poly basis`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Embedded Selection",
      "definition": "Learning optimal weights and dropping zero variables jointly within one optimization objective.",
      "relevance": "Faster & multivariate vs filters."
    },
    {
      "term": "`SelectFromModel`",
      "definition": "Scikit-learn transformer retaining only columns whose `|coef_| > threshold` cleanly.",
      "relevance": "Integrates Lasso into Pipelines cleanly."
    },
    {
      "term": "Stability Selection",
      "definition": "Running Lasso over random subsamples/bootstraps and keeping predictors active consistently (`e.g. >75%` selection freq).",
      "relevance": "Solves twin instability & false discoveries."
    },
    {
      "term": "Pre-Screening Data Leakage",
      "definition": "Selecting features (`y`-dependent!) on ALL samples BEFORE splitting train/test CV folds (`inflates fake accuracy!`).",
      "relevance": "#1 ML research reproducibility error!"
    },
    {
      "term": "Relaxed Lasso",
      "definition": "Two-step strategy: Lasso picks active subset `S`, followed by OLS fit on `S` (`validated via CV`).",
      "relevance": "Removes L1 shrinkage bias on active features."
    },
    {
      "term": "Post-Selection Inference",
      "definition": "Statistical pitfall where standard OLS p-values turn artificially optimistic if evaluated on the same data used for Lasso selection.",
      "relevance": "Requires sample splitting (`split data 50/50`)!"
    }
  ],
  "studioMode": "comparison",
  "formulas": [
    {
      "name": "SelectFromModel Survival Condition",
      "equation": "Support Mask = { j in 1..P : |w_Lasso, j| > threshold }   [default threshold = 1e-5 cleanly]",
      "note": "Note default scikit-learn linear threshold `1e-5` automatically drops exact zeros (`and negligible tiny numerical fuzz`)."
    },
    {
      "name": "Stability Selection Frequency Score",
      "equation": "Pi_j = (1 / B) * sum_{b=1}^B Indicator( |w_Lasso^(b)_j| > 0 )   ==>   Select if Pi_j >= 0.75",
      "note": "Eliminates lucky noise variables (`low ~10% frequency`) while exposing tied collinear twins (`~50/50 split`!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Catastrophic Pre-CV Feature Screening Leakage (`Don't Do This!`)",
      "title": "How Running `Lasso` Before `train_test_split` Gives 95% Fake Accuracy on Pure Coin Flips!",
      "detail": "In `n=50` rows × `P=5,000` pure white-noise columns against random labels `y`, filtering top 5 columns on ALL `50` rows first lets cross-validation report `~88%` accuracy on PURE NOISE (`total leak!`). Selecting strictly INSIDE CV drops accuracy right back to true `50%`!",
      "outcome": "Always place feature selectors inside `Pipeline` inside CV."
    },
    {
      "domain": "Bootstrap Stability Selection Resolving Twin Features cleanly",
      "title": "Why `Stability Selection` Caught Both Correlated Biomarkers at `~50%` Each vs Noise `<5%`",
      "detail": "Across `30` half-subsamples, pure noise columns appear in `<5%`, true singleton hits `100%`, and correlated twin pairs share ~`50%` each—exposing BOTH twins cleanly whereas one single Lasso hid the dropped twin silently!",
      "outcome": "Reliable discovery in genomics & high-D observational science."
    }
  ],
  "pitfalls": [
    "Running `Lasso(alpha=...)` across the FULL CSV dataset BEFORE `train_test_split` / `cross_val_score` (`massive data leakage!` -> wrap inside `Pipeline`).",
    "Claiming 'Variable `X_7` has zero real relationship with `y`' solely because single-run Lasso zeroed it (`might be a twin of X_6 or non-linear quadratic x_7^2!`).",
    "Using naive OLS `statsmodels` p-values directly on Lasso-selected subsets computed from the exact same samples (`inflates Type-I false positives!`)."
  ],
  "bestPractices": [
    "Always wrap `Pipeline([('scale', StandardScaler()), ('select', SelectFromModel(LassoCV())), ('reg', Ridge())])` inside Cross-Validation cleanly.",
    "Run **Bootstrap Stability Selection** (`30–100` resamples) before eliminating features permanently in scientific discovery.",
    "Check **non-linear alternatives** (`e.g., x_j^2` or Mutual Information) so Lasso doesn't drop symmetric U-shaped nonlinear predictors (`where linear corr = 0!`!)."
  ],
  "hintPrompt": "Think cleanly: Suppose true target follows **`y = x_1^2`** symmetrically across `x_1 in [-3, +3]`! Since correlation `cov(x_1, x_1^2) = 0`, what will linear **Lasso** do to `x_1`?!",
  "diagnosticQuestions": [
    {
      "id": "reg12_q1",
      "scenario": "With `n = 100` samples and `P = 2,000` pure white noise variables (`plus random target y`), an analyst runs `Lasso` on all `100` rows to select top `10` columns, THEN computes 5-fold CV accuracy on just those `10` columns (`getting 82%`). Why is that `82%` completely fake?",
      "options": [
        {
          "label": "A",
          "text": "**Feature selection data leakage**—target labels `y` across held-out folds already participated in choosing those 10 lucky noise columns; selection MUST run inside every CV fold!"
        },
        {
          "label": "B",
          "text": "Because `Lasso` works only when `P < 50`"
        },
        {
          "label": "C",
          "text": "Because 5-fold CV needs `alpha = 0` strictly"
        },
        {
          "label": "D",
          "text": "Because Lasso computes probabilities incorrectly"
        }
      ],
      "correct": "A",
      "explanation": "Any target-guided selection (`y`) executed outside CV folds invalidates out-of-sample evaluation!"
    },
    {
      "id": "reg12_q2",
      "scenario": "True relation is symmetric quadratic `y = x_1^2` (`x_1` uniform on `[-2, +2]`). If you run plain **linear Lasso (`without x_1^2`)**, what happens to `x_1`?",
      "options": [
        {
          "label": "A",
          "text": "Lasso zeroes `x_1` cleanly (`0.000`) because linear correlation `cov(x_1, x_1^2) = 0`—even though `x_1` determines `y` 100%!"
        },
        {
          "label": "B",
          "text": "Lasso learns `x_1^2` automatically inside 1 linear weight"
        },
        {
          "label": "C",
          "text": "Lasso assigns weight `+2.0` to `x_1`"
        },
        {
          "label": "D",
          "text": "Lasso switches automatically to Decision Tree"
        }
      ],
      "correct": "A",
      "explanation": "Linear L1 detects ONLY linear correlations (`missing symmetric non-linear dependencies like y = x^2` unless `PolynomialFeatures` or trees run first!)."
    }
  ],
  "labFileName": "feature_selection_using_lasso_lab.py",
  "teacherNote": "Show BOTH of those classic expert traps (`Pre-CV Leakage` and `Linear Lasso killing y = x_1^2`)! Teaching how Lasso works *alongside* when its zeroing misleads (`twins + leakage + symmetric curves`) trains top-1% ML judgment."
};

export default function Topic12() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
