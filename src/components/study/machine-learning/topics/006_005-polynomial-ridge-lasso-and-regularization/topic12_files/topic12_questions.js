const questions = [
  {
    "id": "reg12_faq_1_filter_wrapper_embedded",
    "question": "Compare **Filter**, **Wrapper**, and **Embedded (`Lasso`)** feature selection.",
    "answer": "Filter ranks marginally (`O(P)`, misses interactions); Wrapper retrains subsets (`RFE`, slow); Embedded optimizes prediction + `w=0` sparsity inside ONE fit!",
    "hint": "Three classic paradigms."
  },
  {
    "id": "reg12_faq_2_selectfrommodel_inside_cv",
    "question": "Why must `SelectFromModel(LassoCV())` ALWAYS sit **inside** your `Pipeline` / CV loop instead of before splitting?",
    "answer": "Selecting columns using full-CSV `y` leaks held-out fold labels, inflating CV metrics falsely even on pure random noise!",
    "hint": "Stops selection data leakage."
  },
  {
    "id": "reg12_faq_3_dropped_twin_still_useful",
    "question": "Suppose `Lasso` keeps `x_1` and drops correlated twin `x_2` to `0.000`. Does `w_2 = 0` prove `x_2` has no predictive relation to `y`?",
    "answer": "**No!** `x_2` could predict `y` just as well as `x_1`—Lasso simply zeroed one arbitrary representative out of a correlated pair.",
    "hint": "Selection instability among twins."
  },
  {
    "id": "reg12_faq_4_stability_selection_fix",
    "question": "How does **Stability Selection (`Bootstrap Lasso`)** solve twin instability & reduce false positives cleanly?",
    "answer": "Fits Lasso repeatedly across `B` random subsamples (`e.g. 50% draws`) and checks selection probability `Pi_j` across runs (`twins split ~50%, noise stays near 0%`).",
    "hint": "Ensemble selection frequency."
  },
  {
    "id": "reg12_faq_5_misses_symmetric_x2",
    "question": "Why can plain **linear Lasso** accidentally drop a 100% deterministic feature if true rule is symmetric `y = x^2` (`x in [-2, +2]`)?",
    "answer": "Linear covariance `E[x * x^2] = 0` cleanly vanishes—add quadratic `PolynomialFeatures` or test Mutual Information before trusting linear drops!",
    "hint": "Linear L1 misses symmetric curves."
  },
  {
    "id": "reg12_faq_6_min_n_p_lasso_limit",
    "question": "What is the **`min(n, P)` ceiling** when selecting features with plain Lasso on wide datasets (`50` patients, `5,000` genes)?",
    "answer": "Plain Lasso selects **at most `50` (`n`) active columns** (`cannot return 80 genes even if 80 genes are active!`); **ElasticNet** lifts that limit cleanly!",
    "hint": "Max active <= sample size `n`."
  },
  {
    "id": "reg12_faq_7_relaxed_lasso_bias_fix",
    "question": "Explain **Relaxed Lasso** (`Two-Stage Lasso + OLS`) carefully.",
    "answer": "Use Lasso purely to pick surviving active subset `S`, then run unregularized OLS (`or lightly regularized Ridge`) on `S` (`checked via CV`!) to cure L1's downward shrinkage bias.",
    "hint": "Separates selection from unbiased estimation."
  },
  {
    "id": "reg12_faq_8_sample_split_for_pvals",
    "question": "Why is running `statsmodels` OLS **p-values** directly on Lasso-selected columns **on the SAME dataset** invalid (`p-hacking`)?",
    "answer": "Because Lasso already screened for features matching sample noise fluctuations in `y`, shrinking naive p-values artificially small (`need Sample Splitting: select on Half 1, test p-values on Half 2!`).",
    "hint": "Data-snooping invalidates p-values."
  },
  {
    "id": "reg12_faq_9_group_lasso_dummies",
    "question": "How do you combine **`Lasso`** cleanly when multi-class categorical dummies (`10` levels of `State`) must stay ALL IN or ALL OUT together?",
    "answer": "Use **Group Lasso** (`or inspect all dummy coefficients jointly`), rather than pruning `Texas` while leaving `California`!",
    "hint": "Group sparsity preserves whole categorical factors."
  },
  {
    "id": "reg12_faq_10_selectfrommodel_threshold",
    "question": "Wait: In `SelectFromModel(Lasso(...), threshold=...)`, what happens if you leave `threshold=None` default vs setting `threshold='median'`?",
    "answer": "Default uses `1e-5` (`prunes all exact zeros`); setting `'median'` keeps only the top `50%` largest weights regardless of sparsity.",
    "hint": "Explicit threshold controls strictness."
  },
  {
    "id": "reg12_faq_11_lasso_vs_tree_perm",
    "question": "Compare **Lasso feature selection** vs **Random Forest Feature Importance (`MDI / Permutation`)** on tabular datasets.",
    "answer": "Lasso shines on clean linear additive signals (`sparse linear equations`); Tree Permutation beats Lasso effortlessly on nonlinear interactions & arbitrary step boundaries!",
    "hint": "Linear vs nonlinear selection engines."
  },
  {
    "id": "reg12_faq_12_unscaled_unit_bias_selection",
    "question": "Check what happens if **duplicate redundant features** exist (`x_2 = 2 * x_1`) and you don't run `StandardScaler()` before `Lasso`!",
    "answer": "Lasso ALWAYS picks **`x_2` (`because larger x_2 needs 2x smaller |w_2|, costing half as much L1 penalty!`)** — proving unscaled Lasso breaks arbitrarily on unit choices!",
    "hint": "Unscaled units unfairly dictate survivor!"
  },
  {
    "id": "reg12_faq_13_mm_vs_meters_lasso",
    "question": "Whoa—re-verify that unit-bias check! Why does unscaled `Lasso` pick `millimeters (1000x)` over `meters (1x)` identically?",
    "answer": "To match fixed target `y = 5*x_m`, `w_meters = 5` costs `5*α`, whereas `w_mm = 0.005` achieves IDENTICAL `SSE` while paying **1,000x less L1 penalty (`0.005*α`)!**",
    "hint": "Always standardize BEFORE Lasso!"
  },
  {
    "id": "reg12_faq_14_active_set_lasso_speed",
    "question": "Wait: How fast can **`LARS` + `LassoCV`** rank top 20 features out of `P = 10,000` standardized numeric columns?",
    "answer": "Seconds (`coordinate descent active-set skipping updates on zero columns runs blazingly fast!`).",
    "hint": "Active-set coordinate optimization."
  },
  {
    "id": "reg12_faq_15_sparse_poly_cleanup",
    "question": "If **Lasso** zeroes `95` out of `100` polynomial terms (`Degree 4`), what extra engineering benefit occurs downstream?",
    "answer": "Eliminating 95 noisy terms shrinks **extrapolation explosion risk** and cuts model file size by `20x` cleanly!",
    "hint": "Sparse poly cleanup."
  },
  {
    "id": "reg12_faq_16_stepwise_vs_lasso",
    "question": "Compare **Forward Stepwise Regression** vs **Lasso** concisely.",
    "answer": "Forward Stepwise greedily adds discrete columns (`non-convex, discontinuous steps can make jumpy CV variance`); Lasso shrinks & selects **continuously & convexly**!",
    "hint": "Convex stability beats discrete greedy jumps."
  },
  {
    "id": "reg12_faq_17_rare_binary_flag_caution",
    "question": "What if a rare binary feature is `1` on ONLY **`2` out of `10,000` rows** (`near-zero variance ~ 0.0002`)? How should `Lasso` handle it?",
    "answer": "Scaling by `sqrt(0.0002)` blows up that feature massively (`may spike unfairly`), OR leaving raw lets Lasso prune it safely (`inspect rare-event flags deliberately with min-frequency filters!`).",
    "hint": "Filter near-constant junk flags (`VarianceThreshold`) before scaling!"
  },
  {
    "id": "reg12_faq_18_eps_threshold_guard",
    "question": "When checking `lasso.coef_`, is `abs(coef_) > 0` equivalent to `coef_ != 0` in Python?",
    "answer": "Strict `coef_ != 0` checks IEEE zero; using `abs(coef_) > 1e-8` cleanly guards tiny convergence tolerance epsilon artifacts on large datasets (`matches SelectFromModel's 1e-5 default!`).",
    "hint": "Tiny epsilon threshold safely guards tolerance fuzz."
  },
  {
    "id": "reg12_faq_19_rfe_with_ridge",
    "question": "Can **`Recursive Feature Elimination (`RFE`)`** run cleanly ON TOP OF `Ridge` instead of `Lasso`?",
    "answer": "**Yes!** Wrapping `RFE(Ridge())` removes smallest standardized weights iteratively (`backward selection`) when dense L2 grouping is preferred during ranking!",
    "hint": "Combines L2 grouping with discrete backward pruning."
  },
  {
    "id": "reg12_faq_20_rfe_ridge_twins",
    "question": "Wait: Why is `RFE(Ridge)` sometimes *more consistent* on correlated twins than single-pass `Lasso`?",
    "answer": "At early steps Ridge keeps both twins equal (`avoiding random single-drop coin flips`), though removing 1 eventually frees the survivor smoothly!",
    "hint": "L2 stability during top rankings."
  },
  {
    "id": "reg12_faq_21_target_k_budget_path",
    "question": "If `LassoCV` selects `45` features cleanly and your business KPI strictly limits production dashboards to **at most `8` features**, how do you find the best `8`?",
    "answer": "Scan along the `lasso_path` (`raising alpha smoothly`) directly to the largest **`alpha` retaining exactly `8` non-zero coefficients** (`then validate those 8 cleanly!`).",
    "hint": "Trace path right to target sparsity budget `k=8`."
  },
  {
    "id": "reg12_faq_22_proxy_substitution",
    "question": "Check what happens if true target uses **only `x_0` (`weight +5`)**, yet `x_0` was dropped accidentally by human error (`only noisy proxies remain`). How does `Lasso` react?",
    "answer": "Selects whichever noisy proxy correlates best with `x_0` (`never trusts missing-variable causality blindly!`).",
    "hint": "Proxy variables step in when true drivers vanish."
  },
  {
    "id": "reg12_faq_23_onehot_prune_context",
    "question": "Should categorical One-Hot indicators (`say 5 colors`) be pruned **individually (`Lasso keeps Red only`)** or **together (`keep all colors`)**?",
    "answer": "Context-dependent: keeping strictly `[is_Red]` works fine for crisp one-feature prediction, whereas scientific inference prefers `GroupLasso` keeping factor completeness!",
    "hint": "One-vs-all contrast vs whole-factor interpretability."
  },
  {
    "id": "reg12_faq_24_jaccard_fold_stability",
    "question": "How do you check **empirical variance** of your selected feature subset cleanly?",
    "answer": "Record selected indices across all **10 CV folds** (`Jaccard overlap across fold supports!`)—high overlap (`>0.8`) guarantees rock-solid feature stability!",
    "hint": "Cross-fold Jaccard support stability check."
  },
  {
    "id": "reg12_faq_25_lasso_selection_golden",
    "question": "Summarize **Lasso Feature Selection** best practices cleanly in one sentence.",
    "answer": "Scale features first, run `LassoCV` strictly *inside* your CV Pipeline, audit correlated twins via ElasticNet/Stability Selection, and beware non-linear blindspots like `x^2`!",
    "hint": "Scale + Inside-CV + Twin/Non-linear Check."
  }
];

export default questions;
