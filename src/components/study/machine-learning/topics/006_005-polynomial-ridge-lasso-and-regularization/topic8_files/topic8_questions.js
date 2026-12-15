const questions = [
  {
    "id": "reg8_faq_1_lasso_acronym_1996",
    "question": "What does the acronym **LASSO** stand for, and who introduced it?",
    "answer": "**Least Absolute Shrinkage and Selection Operator**, introduced by **Robert Tibshirani (1996)**.",
    "hint": "Shrinkage + Selection together."
  },
  {
    "id": "reg8_faq_2_why_exact_zeros",
    "question": "Why does Lasso produce **exact zeros (`w_j = 0.000`)** whereas Ridge produces small non-zero fractions?",
    "answer": "Lasso's constant slope penalty `±α` persists down to `w = 0` (`diamond polytope vertices lie strictly along coordinate axes!`), snapping weak correlations cleanly to zero.",
    "hint": "Axis corners + flat slope -> exact zeros."
  },
  {
    "id": "reg8_faq_3_soft_thresh_def",
    "question": "Define the **Soft-Thresholding Operator `S(rho, α)`** cleanly.",
    "answer": "`sign(rho) * max(0, |rho| - α)` (`returns 0 whenever |rho| <= α, else shifts rho toward zero by α`).",
    "hint": "Exact 1D Lasso optimum."
  },
  {
    "id": "reg8_faq_4_lasso_bias_large_coefs",
    "question": "Notice that shift by `α` even for surviving HUGE features (`w_true = 50 -> 50 - α`)! What side effect is that called?",
    "answer": "**Shrinkage Bias on Large Coefficients** (`sometimes cured by Relaxed Lasso / Adaptive Lasso re-fitting OLS cleanly on survivors!`).",
    "hint": "Shrinking strong signals introduces slight bias."
  },
  {
    "id": "reg8_faq_5_no_closed_form_lasso",
    "question": "Why doesn't Lasso have a closed-form matrix formula like `(X^T X + λI)^-1 X^T y`?",
    "answer": "`|w_j|` has a non-differentiable V-kink at `w_j = 0`, requiring iterative **Coordinate Descent**, **LARS**, or **Proximal Gradient**.",
    "hint": "Kink prevents linear normal equation."
  },
  {
    "id": "reg8_faq_6_coord_descent_steps",
    "question": "Describe one sweep of **Coordinate Descent** for Lasso intuitively.",
    "answer": "Freeze all `P - 1` other weights, compute partial residual without column `j`, and apply exact 1D Soft-Thresholding `S(rho_j, α)` cleanly to `w_j`—repeating around `j = 1..P` until convergence!",
    "hint": "Exact cyclic 1D coordinate solves."
  },
  {
    "id": "reg8_faq_7_alpha_max_calc",
    "question": "Calculate `alpha_max`: if standardized column correlations with `y_c / n` equal `[4.2, -1.8, 0.3]`, what smallest `α` zeroes ALL weights?",
    "answer": "**`alpha_max = 4.2`** (`any α >= 4.2 snaps every weight to 0.0`).",
    "hint": "Max absolute correlation sets `alpha_max`."
  },
  {
    "id": "reg8_faq_8_p_gt_n_min_n_cap",
    "question": "What happens if `P = 1,000` predictors & `n = 60` rows run through plain **Lasso** (`without L2`)?",
    "answer": "Lasso can keep **at most `60` non-zero features** (`saturated at sample count n`!)—even if 150 true features exist!",
    "hint": "Convexity simplex vertex ceiling `<= min(n, P)`."
  },
  {
    "id": "reg8_faq_9_lasso_twin_instability",
    "question": "What happens when TWO predictors are tightly correlated (`x_2 = 0.999 * x_1`) inside Lasso?",
    "answer": "Lasso behaves **unstable/arbitrary**, assigning full weight to `x_1` and **`0.0` to `x_2`** (`or flipping between samples!`).",
    "hint": "Lacks Ridge's grouping symmetry."
  },
  {
    "id": "reg8_faq_10_elasticnet_rescue",
    "question": "How does **ElasticNet** fix BOTH Lasso limitations (`min(n, P)` cap AND twin instability) simultaneously?",
    "answer": "Combines **both L1 + L2** (`α [ ρ||w||₁ + (1-ρ)/2 ||w||₂² ]`), preserving sparse zero pruning alongside smooth twin grouping!",
    "hint": "Best of Ridge + Lasso combined."
  },
  {
    "id": "reg8_faq_11_sklearn_ridge_vs_lasso_scale",
    "question": "Check `sklearn`: why can `Ridge(alpha=1.0)` vs `Lasso(alpha=1.0)` NOT be compared cleanly at identical numeric `alpha=1.0`?",
    "answer": "`Ridge` minimizes unscaled `||y - Xw||^2 + α||w||_2^2` (`SSE`), whereas `Lasso` minimizes `(1/2n)||y - Xw||^2 + α||w||_1` (`scaled by 1/(2n)`!).",
    "hint": "Always tune `α` independently on CV!"
  },
  {
    "id": "reg8_faq_12_bayesian_laplace_map",
    "question": "From **Bayesian Statistics**, what prior distribution produces **Lasso (L1)** as its MAP estimate?",
    "answer": "A sharp-peaked **Laplace (`Double Exponential`) Prior** `p(w_j) ~ exp(-|w_j| / b)` (`heavy center spike + heavier tails than Gaussian!`).",
    "hint": "Laplace prior -> L1 penalty."
  },
  {
    "id": "reg8_faq_13_not_strictly_convex_dups",
    "question": "Wait: Is Lasso's loss function **strictly convex** when two columns duplicate (`x_2 == x_1`)?",
    "answer": "**No!** Only convex (flat valley segment connecting `(c, 0)` and `(0, c)` gives identical `|c| + 0 = c` cost!), meaning solution weights aren't unique unless small L2 is mixed!",
    "hint": "Lacks strict convexity on exact duplicates."
  },
  {
    "id": "reg8_faq_14_never_lasso_alpha0",
    "question": "Should `alpha` in `Lasso` always be searched strictly above `alpha = 0` (`never alpha = 0`)?",
    "answer": "Yes—`Lasso(alpha=0)` falls back awkwardly onto slow Coordinate Descent solving unregularized OLS (`sklearn prints a ConvergenceWarning recommending LinearRegression()`!).",
    "hint": "Use `LinearRegression` for `alpha=0`."
  },
  {
    "id": "reg8_faq_15_lasso_convergence_warn",
    "question": "What does **`ConvergenceWarning: Objective did not converge`** mean inside `sklearn Lasso`?",
    "answer": "Coordinate descent hit `max_iter=1000` before step changes fell below `tol` (`fix cleanly by scaling features first, raising max_iter=5000, or increasing alpha!`).",
    "hint": "Unscaled features trigger slow Lasso cycling."
  },
  {
    "id": "reg8_faq_16_irrepresentable_condition",
    "question": "Does **Lasso** guarantee selecting the EXACT 'true causal' features even when noisy columns correlate strongly with real signals?",
    "answer": "**No (`Irrepresentable Condition`!)**—if fake noise features correlate strongly with true predictors, Lasso can accidentally drop true drivers or admit false correlates!",
    "hint": "Prediction pruning != guaranteed causal discovery!"
  },
  {
    "id": "reg8_faq_17_lars_path_solver",
    "question": "What is **`LARS` (Least Angle Regression)** in relation to Lasso?",
    "answer": "An exact algorithm tracing the entire piecewise-linear **Lasso coefficient path** across ALL `alpha` breaks in roughly the time of ONE single OLS fit!",
    "hint": "Fast complete path solver."
  },
  {
    "id": "reg8_faq_18_soft_neg_calc",
    "question": "Check Soft-Thresholding math: given `rho = -2.4` and `alpha = 0.9`, compute `S(-2.4, 0.9)`.",
    "answer": "`(-1) * max(0, 2.4 - 0.9) = -1.5`.",
    "hint": "Negative sign preserved, magnitude shrunk by `α`."
  },
  {
    "id": "reg8_faq_19_soft_zero_calc",
    "question": "Check Soft-Thresholding edge case: given `rho = -0.4` and `alpha = 0.9`, compute `S(-0.4, 0.9)`.",
    "answer": "`0.0` (`since |-0.4| = 0.4 <= 0.9`).",
    "hint": "Snapped cleanly to zero."
  },
  {
    "id": "reg8_faq_20_relaxed_lasso",
    "question": "Compare **Relaxed Lasso** (`fit Lasso -> re-fit clean OLS strictly on surviving non-zero columns`) vs standard Lasso.",
    "answer": "Removes L1's downward shrinkage bias on strong active coefficients (`often improving accuracy on clean high-SNR sparse signals!`).",
    "hint": "Two-stage selection + unbiased refit."
  },
  {
    "id": "reg8_faq_21_l1_logreg_cls",
    "question": "Can **L1 penalty** apply cleanly to Classification (`LogisticRegression(penalty='l1', solver='liblinear'/'saga')`)?",
    "answer": "**Yes!** Sparse Logistic Regression prunes useless classification biomarkers/keywords strictly to `0.000`!",
    "hint": "Sparse linear classifier via `liblinear`/`saga`."
  },
  {
    "id": "reg8_faq_22_lasso_scale_sensitive",
    "question": "Why is **Lasso** sensitive to removing or scaling just one unit inside a column (`compared to unpenalized OLS`)?",
    "answer": "Rescaling `x_j -> 10 * x_j` shrinks required `w_j` 10x, lowering its `|w_j|` penalty cost 10x unfairly (`StandardScaler first is mandatory!`).",
    "hint": "Scale sensitivity requires standardization."
  },
  {
    "id": "reg8_faq_23_lasso_all_zero_diag",
    "question": "If `LassoCV` finishes with **0 non-zero weights** (`w = [0, 0, ..., 0]`), what happened?",
    "answer": "Even weakest `alpha` in grid exceeded `alpha_max`, OR pure noise data genuinely performs best predicting constant sample mean `y_bar`!",
    "hint": "Check grid bounds or weak target signal."
  },
  {
    "id": "reg8_faq_24_cd_hits_zero_natively",
    "question": "Compare runtime speed of **Coordinate Descent** vs **Gradient Descent** specifically on L1.",
    "answer": "Ordinary smooth GD stalls awkwardly jumping across the `0` kink; **Coordinate Descent** hits `0.000` cleanly in 1 exact step per sweep!",
    "hint": "Coord Descent hits exact zeros natively."
  },
  {
    "id": "reg8_faq_25_lasso_one_sentence",
    "question": "State Lasso's signature value proposition in one crisp sentence.",
    "answer": "Lasso minimizes `MSE + α||w||₁` to yield sparse, self-pruning linear models whose sharp diamond corners snap irrelevant predictors straight to exact `0.0`!",
    "hint": "Shrinkage + Exact-Zero Feature Selection."
  }
];

export default questions;
