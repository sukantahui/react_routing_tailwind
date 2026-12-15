const questions = [
  {
    "id": "reg13_faq_1_lasso_does_selection",
    "question": "Which regularizer (**Ridge** vs. **Lasso**) performs embedded automatic **feature selection (`w_j == 0.0`)**?",
    "answer": "**Lasso (`L1`)** cleanly snaps irrelevant coefficients to exact `0.000`; Ridge only shrinks asymptotically toward zero.",
    "hint": "Sharp L1 corners create exact zeros."
  },
  {
    "id": "reg13_faq_2_ridge_wins_dense",
    "question": "On a dense correlated task (`40` useful predictors), which usually yields **lower Test MSE** and why?",
    "answer": "**Ridge (`L2`)**—keeps all `40` subtle correlated predictors evenly grouped instead of awkwardly cutting valid signals cleanly to zero.",
    "hint": "Dense signals favor Ridge."
  },
  {
    "id": "reg13_faq_3_lasso_wins_sparse",
    "question": "On a sparse needle-in-haystack task (`5` true signals + `200` junk noise columns), which wins cleanly?",
    "answer": "**Lasso (`L1`)**—zeros ~`195` noise weights immediately instead of letting noisy estimators dilute predictions.",
    "hint": "Sparse signals favor Lasso."
  },
  {
    "id": "reg13_faq_4_diamond_vs_circle_geom",
    "question": "Compare constraint geometry in `2D`: why does a **Diamond** produce exact `0`s while a **Circle** doesn't?",
    "answer": "Four sharp vertices of the L1 Diamond protrude straight along the `w_1 = 0` and `w_2 = 0` axes; an L2 Circle curves smoothly past axes with zero sharp corners.",
    "hint": "Pointy axis vertices vs smooth round edges."
  },
  {
    "id": "reg13_faq_5_twins_ridge_vs_lasso",
    "question": "Compare how Ridge vs. Lasso behaves on **two identical duplicate features (`x_2 == x_1`, true weight `8`)**.",
    "answer": "**Ridge** cleanly assigns equal **`w_1 = w_2 = ~4`** (`symmetric grouping`); **Lasso** picks arbitrarily (`[8, 0]` or `[0, 8]` or any split summing to `8`).",
    "hint": "Grouping stability vs arbitrary selection."
  },
  {
    "id": "reg13_faq_6_p_gt_n_survivor_cap",
    "question": "When `P = 500` predictors & `n = 50` rows, how many non-zero variables can **Ridge vs. Lasso** retain?",
    "answer": "**Ridge**: all `500` dense weights; **Lasso**: **at most `50` (`<= n`)** due to L1 polytope dimensionality!",
    "hint": "Ridge unbounded vs Lasso `<= n`."
  },
  {
    "id": "reg13_faq_7_elasticnet_best_of_both",
    "question": "How does **ElasticNet** combine the best traits of BOTH Ridge and Lasso?",
    "answer": "Combines **`l1_ratio * ||w||_1 + (1 - l1_ratio)/2 * ||w||_2^2`**—gaining L1 sparse zeroing PLUS L2 correlated grouping & breaking `n`-cap!",
    "hint": "Hybrid winner (`Zou & Hastie`)."
  },
  {
    "id": "reg13_faq_8_solver_diff_ridge_lasso",
    "question": "Check solver differences: which has a single closed-form linear matrix solve `(X^T X + λ I)^-1 X^T y`?",
    "answer": "**Ridge only** (`smooth quadratic`); **Lasso** (`and ElasticNet`) require iterative Coordinate Descent / LARS / Proximal solvers.",
    "hint": "Closed-form matrix vs iterative coordinate."
  },
  {
    "id": "reg13_faq_9_bayes_prior_compare",
    "question": "Compare **Bayesian MAP priors** underlying Ridge vs. Lasso cleanly.",
    "answer": "Ridge assumes a zero-mean **Gaussian prior** (`bell around 0`); Lasso assumes a zero-mean **Laplace prior** (`sharp center peak + fatter tails`).",
    "hint": "Gaussian vs Laplace prior."
  },
  {
    "id": "reg13_faq_10_l2_rot_sym_compare",
    "question": "Which regularizer (`L1` vs `L2`) is **rotationally invariant** (`||Q w|| == ||w||` under orthogonal rotation)?",
    "answer": "**Ridge (`L2`)** ONLY (`rotational symmetry of hyperspheres`); Lasso (`L1`) depends strictly on coordinate axes!",
    "hint": "Spheres are rotation-symmetric; diamonds aren't."
  },
  {
    "id": "reg13_faq_11_cls_l1_vs_l2",
    "question": "Wait: For **Logistic Regression** / **Linear SVM**, how do `penalty='l2'` vs `penalty='l1'` behave?",
    "answer": "Exact same principles! `'l2'` keeps all dense weights smooth (`max margin`); `'l1'` produces sparse linear classifier weights (`needs solver='liblinear'/'saga'`).",
    "hint": "Classification follows identical norm mechanics."
  },
  {
    "id": "reg13_faq_12_crossover_at_1_compare",
    "question": "Look at weight magnitude crossover **`|w| < 1` vs `|w| > 1`**: compare L1 (`|w|`) vs L2 (`w^2`) costs cleanly!",
    "answer": "For tiny weights (`|w| < 1`), **`|w| > w^2`** (`L1 penalizes harder!`); for giant weights (`|w| > 1`), **`w^2 > |w|`** (`L2 crushes huge outliers harder!`).",
    "hint": "Crossover occurs right at `|w| = 1`!"
  },
  {
    "id": "reg13_faq_13_edge_compression_lasso",
    "question": "If memory/CPU budgets strictly prohibit carrying `10,000` model coefficients into an embedded edge sensor, pick Ridge or Lasso?",
    "answer": "**Lasso (`or ElasticNet`)**—compresses weights down cleanly to small active feature count (`e.g. 20 nonzeros`).",
    "hint": "Sparse embedded deployment."
  },
  {
    "id": "reg13_faq_14_lasso_to_ridge_pipe",
    "question": "Can you combine Lasso (`First pass feature screen`) -> Ridge (`Second pass model on survivors`)?",
    "answer": "**Yes!** Checking `SelectFromModel(LassoCV()) -> RidgeCV()` inside CV Pipeline often prevents both noise clutter AND correlated shrinkage spikes cleanly!",
    "hint": "Two-stage `Lasso -> Ridge` pipeline."
  },
  {
    "id": "reg13_faq_15_alpha_1_scale_diff",
    "question": "Why isn't `Ridge(alpha=1.0)` directly comparable in penalty strength to `Lasso(alpha=1.0)` inside `scikit-learn`?",
    "answer": "Because `sklearn`'s `Ridge` minimizes `||y - Xw||^2 + α||w||_2^2` (`SSE`), while `Lasso` minimizes `(1 / 2N) ||y - Xw||^2 + α||w||_1` (`scaled by 1/(2N)`!).",
    "hint": "Different loss scaling factor `1/(2N)`."
  },
  {
    "id": "reg13_faq_16_use_ridge_for_l1r_0",
    "question": "In `ElasticNet(l1_ratio=0.0)` vs `Ridge`, notice scikit-learn recommends using `Ridge()` directly for `l1_ratio=0`—why?",
    "answer": "ElasticNet uses Coordinate Descent (`slower iterative convergence`), whereas `Ridge` solves cleanly via exact closed-form Cholesky/SVD!",
    "hint": "Fast exact solver beats Coord Desc at pure L2."
  },
  {
    "id": "reg13_faq_17_train_mse_rises_both",
    "question": "How do **Training MSEs** compare as penalty grows symmetrically in BOTH Ridge and Lasso?",
    "answer": "In BOTH, adding penalty (`λ > 0`) strictly **raises (or leaves equal) Training MSE** compared to unpenalized OLS (`trading train fit for test safety`).",
    "hint": "Both sacrifice train MSE cleanly."
  },
  {
    "id": "reg13_faq_18_both_require_scaling",
    "question": "Check what happens if you feed **unscaled raw columns** (`e.g. mm vs km`) into Ridge OR Lasso.",
    "answer": "BOTH break fairness equally (`unscaled large features escape penalty cleanly`)—**StandardScaler beforehand is strictly mandatory for BOTH**!",
    "hint": "Both require `StandardScaler` upfront."
  },
  {
    "id": "reg13_faq_19_match_truth_to_reg",
    "question": "If `w_true = [2, 2, 2, 2, 2]` (`5` identical small signals cleanly separated) vs `w_true = [10, 0, 0, 0, 0]`, match optimal regularizer!",
    "answer": "All `[2,2,2,2,2]` dense -> **Ridge**; single sparse `[10,0,0,0,0]` -> **Lasso**!",
    "hint": "Exact textbook pairing."
  },
  {
    "id": "reg13_faq_20_dual_ridge_p_gt_n",
    "question": "Can **Ridge** solve an ill-conditioned singular matrix `(X^T X)` instantaneously even when `P = 10,000, n = 50`?",
    "answer": "**Yes!** Even via dual Kernel / SVD Ridge tricks (`O(n^3)` dual solve instead of `O(P^3)` when `P >> n`!)—Ridge handles `P >> n` cleanly!",
    "hint": "Dual Ridge runs in `O(n^3)` when `P >> n`!"
  },
  {
    "id": "reg13_faq_21_woodbury_dual_ridge",
    "question": "Wait: Mention that `Dual Ridge Trick` (`Woodbury Identity`)! If `P = 50,000` & `n = 100`, is `(X^T X + λI_P)^-1` fast vs `(X X^T + λI_n)^-1`?",
    "answer": "`X^T X` is **50,000 x 50,000** (`impossible RAM!`); dual Gram `X X^T` is tiny **100 x 100** (`milliseconds!`) via **`w = X^T (X X^T + λI_n)^-1 y`**!",
    "hint": "Woodbury / Dual trick makes high-D Ridge instant."
  },
  {
    "id": "reg13_faq_22_tune_l1_ratio_grid",
    "question": "Does **ElasticNet** share the `exact same` `l1_ratio` grid preference cleanly (`never just 0.5`)?",
    "answer": "Tune `l1_ratio` across asymmetric values `[0.1, 0.5, 0.7, 0.9, 0.95, 0.99, 1.0]` inside `ElasticNetCV`!",
    "hint": "Log-skewed toward 1.0 preserves sparsity."
  },
  {
    "id": "reg13_faq_23_ridge_no_sel_1line",
    "question": "What if a professor asks: 'Why can't Ridge handle feature selection automatically?' Answer in 1 line.",
    "answer": "Its circular L2 constraint lacks axis corners and its gradient `2λw` drops to `0` near `w = 0`, preventing weak signals from hitting exact `0.000`.",
    "hint": "Smooth circle + vanishing zero slope."
  },
  {
    "id": "reg13_faq_24_lasso_twin_fail_1line",
    "question": "And what if they ask: 'Why does Lasso fail cleanly on tightly correlated predictor pairs?' Answer in 1 line.",
    "answer": "Its flat-sided L1 polytope lacks strict convexity along `w_1 + w_2 = c`, picking one twin arbitrarily (`unstable across folds`) unless stabilized by L2 (`ElasticNet`).",
    "hint": "Non-strict convexity on collinear sum."
  },
  {
    "id": "reg13_faq_25_ridge_lasso_enet_checklist",
    "question": "Summarize **Ridge vs. Lasso vs. ElasticNet** cleanly for a final exam checklist.",
    "answer": "Pick **Ridge** for dense collinear stability + closed-form speed; **Lasso** for compact exact-zero pruning on sparse truth; **ElasticNet** when `P >> n` contains sparse correlated groups!",
    "hint": "Complete model selection heuristic."
  }
];

export default questions;
