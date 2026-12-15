const questions = [
  {
    "id": "reg10_faq_1_lambda_extremes",
    "question": "Describe model behavior at extreme penalty limits **`λ = 0`** and **`λ -> +infinity`**.",
    "answer": "`λ = 0` gives unregularized **OLS** (`high variance`); `λ -> +inf` collapses ALL weights to **`0.0` (`constant mean y_bar underfit`)**.",
    "hint": "Two bias-variance extremes."
  },
  {
    "id": "reg10_faq_2_why_logspace_grid",
    "question": "Why must penalty hyperparameter `alpha` / `λ` be tuned across a **logarithmic grid (`np.logspace`)**?",
    "answer": "Penalty effects span orders of magnitude (`0.001, 0.01, 0.1, 1, 10, 100, 1000`); linear grids waste samples on one narrow decade.",
    "hint": "Geometric orders of magnitude coverage."
  },
  {
    "id": "reg10_faq_3_c_vs_alpha_inverse",
    "question": "In `sklearn.linear_model.LogisticRegression` and `SVC`, how does parameter **`C`** relate to Ridge's `alpha` (`λ`)?",
    "answer": "**`C = 1 / λ`** (`inverse regularization strength`)—so **SMALLER `C`** increases penalty shrinkage (`simpler model`), whereas **LARGER `C`** weakens regularization!",
    "hint": "Reciprocal relation `C = 1/alpha`."
  },
  {
    "id": "reg10_faq_4_expand_edge_grid",
    "question": "If `GridSearchCV` over `alphas = [0.1, 1, 10]` picks **`10.0`** cleanly at the top edge, what should you do next?",
    "answer": "**Expand the search grid higher** (`e.g. [10, 50, 100, 500, 1000]`) because the true CV minimum probably lies beyond `10`!",
    "hint": "Avoid artificially truncated grids."
  },
  {
    "id": "reg10_faq_5_ridge_alpha_scales_n",
    "question": "Notice how `alpha` behaves in `sklearn Ridge` vs `Lasso` when you **double training dataset size (`N -> 2N` identical copies)**: why does optimal `Ridge alpha` change cleanly?",
    "answer": "`sklearn Ridge` minimizes `SSE + alpha ||w||^2` (`unnormalized sum`), so doubling `N` doubles `SSE` (`making alpha appear half as strong -> alpha_opt roughly doubles!`).",
    "hint": "SSE unnormalized sum scales with `N`."
  },
  {
    "id": "reg10_faq_6_lasso_alpha_normalized_n",
    "question": "Why doesn't **`Lasso alpha_opt`** jump proportionally by `2x` when duplicating identical rows `N -> 2N`?",
    "answer": "`sklearn Lasso` minimizes **`(1 / 2N) * SSE + alpha * ||w||_1`** (`already averaged by N!`), keeping optimal `alpha` nearly scale-invariant to row count!",
    "hint": "`1/(2N)` average stabilizes scale."
  },
  {
    "id": "reg10_faq_7_ridge_norm_monotonic",
    "question": "As `λ` strictly increases cleanly in **Ridge (`0 -> +inf`)**, is **`||w_Ridge(λ)||_2` strictly monotonically decreasing (`unless w=0`)**?",
    "answer": "**YES (`guaranteed!`)**—higher L2 penalty strictly compresses total Euclidean weight length `sqrt(sum w_j^2)`!",
    "hint": "Total norm drops monotonically."
  },
  {
    "id": "reg10_faq_8_individual_coef_bump",
    "question": "Wait: Can an INDIVIDUAL coefficient `|w_k(λ)|` inside **Ridge** or **Lasso** temporarily *increase* even as total `λ` rises (`subtle non-monotonicity!`)?",
    "answer": "**YES!** When correlated `w_1` (`strongly positive`) gets shrunk down, another positively correlated weight `w_2` can step slightly UP temporarily to compensate before later shrinking toward zero!",
    "hint": "Individual path zig-zags allowed; total norm always shrinks!"
  },
  {
    "id": "reg10_faq_9_total_norm_monotonic",
    "question": "Verify that nuance: what invariant ALWAYS decreases monotonically cleanly under higher `λ` in Lasso & Ridge?",
    "answer": "Under Lasso: **`||w||_1` (`sum |w_j|`)** monotonically shrinks; under Ridge: **`||w||_2` (`sqrt(sum w_j^2)`)** monotonically shrinks!",
    "hint": "Total penalty norm strictly monotonic."
  },
  {
    "id": "reg10_faq_10_c_must_be_positive",
    "question": "What happens if `C = 0` is passed into scikit-learn `LogisticRegression`?",
    "answer": "Invalid (`ValueError: C must be strictly positive > 0`, because `1/0 = inf` penalty wipes weights invalidly or divides by zero!).",
    "hint": "C must strictly satisfy `C > 0`."
  },
  {
    "id": "reg10_faq_11_alpha_0_ridge_vs_lasso",
    "question": "Conversely, is `alpha = 0` cleanly valid inside `Ridge(alpha=0)` vs `Lasso(alpha=0)`?",
    "answer": "`Ridge(alpha=0)` computes exact OLS safely (`via lstsq/SVD`), whereas `Lasso(alpha=0)` emits a `UserWarning` advising `LinearRegression()` cleanly!",
    "hint": "Use `LinearRegression` for zero penalty."
  },
  {
    "id": "reg10_faq_12_val_curve_lambda_shape",
    "question": "Compare **Validation Curve (`MSE vs log(λ)`)** shape visually when plotting `log(λ)` left-to-right (`small -> huge`).",
    "answer": "Train MSE **climbs steadily** (`losing exact memorization`); Val MSE drops cleanly (`curing variance`) down to `λ*`, then climbs back up (`bias underfitting`).",
    "hint": "Classic U-shaped validation MSE vs rising `λ`."
  },
  {
    "id": "reg10_faq_13_elasticnet_l1_ratio",
    "question": "What is **`l1_ratio` (`ρ`)** inside **ElasticNet** alongside **`alpha` (`λ`)**?",
    "answer": "`l1_ratio in [0, 1]` splits total `alpha` penalty between L1 (`ρ`) and L2 (`1 - ρ`): `l1_ratio = 1` recovers pure Lasso, `l1_ratio = 0` recovers pure Ridge!",
    "hint": "2D grid tuning `(alpha, l1_ratio)`."
  },
  {
    "id": "reg10_faq_14_enet_high_l1_grid",
    "question": "Why use **ElasticNetCV** with **`l1_ratio=[0.1, 0.5, 0.7, 0.9, 0.95, 0.99, 1.0]`** (`weighted heavily toward 0.9-1.0`)?",
    "answer": "Because small L2 fractions (`5-10%`) already cure collinear instability cleanly while preserving crisp L1 sparsity!",
    "hint": "Tiny L2 + strong L1 balances well."
  },
  {
    "id": "reg10_faq_15_scaler_alpha_coupled",
    "question": "Does optimal `λ*` tuned on standardized features work identically if transferred onto a new unscaled feature dataset?",
    "answer": "**No!** Rescaling inputs alters `X^T X` eigenvalues cleanly (`changing effective ratio to λ`)—always scale identically via `Pipeline`!",
    "hint": "Keep `StandardScaler + α` paired together."
  },
  {
    "id": "reg10_faq_16_more_noise_higher_lambda",
    "question": "Wait: How does **Noise Variance (`σ_noise²`)** shift optimal regularization `λ*`?",
    "answer": "Noisier targets (`higher σ_noise^2`) risk worse memorization, shifting optimal **`λ*` HIGHER** to suppress noise chasing!",
    "hint": "More noise requires stronger penalty."
  },
  {
    "id": "reg10_faq_17_larger_n_less_overfit",
    "question": "And how does **Larger Sample Size (`N -> 10N`)** affect required regularization?",
    "answer": "More real data stabilizes estimation (`lower OLS variance naturally`), reducing optimal penalty scale needed relative to signal (`unless SSE-unnormalized where alpha_opt rises ~N while alpha_opt/N drops!`).",
    "hint": "Variance drops as N grows."
  },
  {
    "id": "reg10_faq_18_never_tune_alpha_on_test",
    "question": "Check what happens if a data scientist tunes `alpha` directly on **`X_test`** using a `for` loop (`overfitting hyperparameter selection!`).",
    "answer": "Optimistic leak (`tuning bias`!) — report unbiased performance strictly from **Nested CV** or lock `X_test` until tuning on `train/val` ends!",
    "hint": "Never tune `α` on `X_test`!"
  },
  {
    "id": "reg10_faq_19_gcv_ridgecv_speed",
    "question": "Explain how **Generalized Cross-Validation (`GCV`)** inside `RidgeCV` differs from fixed `k=5` fold CV.",
    "answer": "`GCV` computes an exact **analytical Leave-One-Out trace approximation** without manually splitting/retraining `k` separate times—making `RidgeCV` blazingly fast!",
    "hint": "Exact analytical trace CV shortcut."
  },
  {
    "id": "reg10_faq_20_finite_cutoff_lasso_vs_ridge",
    "question": "Why does Lasso (`alpha >= alpha_max`) have a finite exact cutoff turning everything zero, while **Ridge NEVER hits exact zero at ANY finite `alpha = 10^12`**?",
    "answer": "Derivative `2 α w` keeps pushing proportionally smaller (`never crossing zero`), whereas Lasso's constant slope `±α` reaches zero cleanly once `α >= max |X_j^T y_c| / n`!",
    "hint": "Finite cutoff vs asymptotic decay."
  },
  {
    "id": "reg10_faq_21_c_from_lam_calc",
    "question": "Calculate `1 / alpha` equivalent `C` inside `LogisticRegression` if textbook L2 penalty multiplier equals `λ = 0.05`.",
    "answer": "`C = 1 / 0.05 = 20.0`.",
    "hint": "Clean reciprocal conversion."
  },
  {
    "id": "reg10_faq_22_lam_from_c_calc",
    "question": "And find `λ` corresponding to strict `SVC(C = 0.02)`.",
    "answer": "`λ = 1 / 0.02 = 50.0` (`strong regularization!`).",
    "hint": "Small `C` = huge penalty `50`."
  },
  {
    "id": "reg10_faq_23_intercept_shifts_to_ybar",
    "question": "When checking `alpha` paths cleanly, should intercept `b` change when `w` shrinks to `0` (`λ -> inf`)?",
    "answer": "Yes—as `w -> 0`, unpenalized intercept `b = mean(y) - mean(X)@w` smoothly shifts directly toward **exact sample mean `mean(y)`** (`mean(y)` baseline!).",
    "hint": "Shifts cleanly to target average."
  },
  {
    "id": "reg10_faq_24_retune_alpha_new_degree",
    "question": "True or False: 'The optimal `alpha*` found for Degree-2 Polynomial Ridge will ALSO be optimal if you jump to Degree-8.'",
    "answer": "**False!** Jumping to Degree 8 creates higher collinearity & extra dimensions, requiring **re-tuning `alpha` cleanly via CV**!",
    "hint": "Always re-tune `alpha` when changing features/degree."
  },
  {
    "id": "reg10_faq_25_lambda_3_word_rule",
    "question": "State the 3-word golden rule for choosing `λ / α / C` properly.",
    "answer": "**Logspace, Pipeline, Validate!** (`np.logspace` inside leak-free CV `Pipeline`, verifying interior minimum!).",
    "hint": "Reliable regularization workflow."
  }
];

export default questions;
