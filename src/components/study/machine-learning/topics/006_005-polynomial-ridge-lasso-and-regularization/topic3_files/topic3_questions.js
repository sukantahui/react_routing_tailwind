const questions = [
  {
    "id": "reg3_faq_1_svd_over_inv",
    "question": "Why is solving `Phi w = y` via `SVD / np.linalg.lstsq` preferred over `np.linalg.inv(Phi.T @ Phi) @ Phi.T @ y`?",
    "answer": "Avoids squaring condition number `κ(Φ)^2` and seamlessly handles rank-deficient / collinear columns without throwing `LinAlgError`.",
    "hint": "Doubles numerical accuracy & avoids singular crashes."
  },
  {
    "id": "reg3_faq_2_orthogonality_zero_mean_resid",
    "question": "Verify the **Residual Orthogonality Identity** at exact OLS convergence.",
    "answer": "`Φ^T (y - Φ w_hat) == 0` — residual error is perpendicular to the entire column space of `Φ` (explaining why residuals have zero mean whenever an intercept `1` sits inside `Φ`!).",
    "hint": "Exact `1^T r = sum(r_i) = 0` follows immediately!"
  },
  {
    "id": "reg3_faq_3_intercept_forces_zero_sum_r",
    "question": "Why does an OLS regression with an intercept column `1` ALWAYS guarantee `sum(y_i - y_hat_i) == 0`?",
    "answer": "Because column `[1, 1, ..., 1]` is in `Φ`, forcing dot product `[1,...,1] · r = 0 -> sum(r_i) = 0`!",
    "hint": "Intercept enforces unbiased residuals."
  },
  {
    "id": "reg3_faq_4_ridge_breaks_orthog",
    "question": "Does a polynomial fitted with **Ridge (`λ > 0`)** still satisfy exact `Φ^T r == 0`?",
    "answer": "**No!** Ridge shifts equilibrium cleanly to **`Φ^T (y - Φ w) = λ w`**, leaving slight deliberate training bias in exchange for lower weight variance!",
    "hint": "Trade tiny train orthogonality for lower test MSE."
  },
  {
    "id": "reg3_faq_5_gd_overflow_unscaled",
    "question": "What happens if you run vanilla Gradient Descent (`η = 0.05`) on unscaled `[1, x, x^5]` where `x` reaches `10`?",
    "answer": "`x^5 = 10^5` drives gradient `~10^10`, sending weights into overflow (`inf -> NaN`) within 2 iterations!",
    "hint": "Scaling polynomial cols before GD is mandatory."
  },
  {
    "id": "reg3_faq_6_pipeline_zero_leakage",
    "question": "Look at `Pipeline([('poly', ...), ('scale', ...), ('model', ...)])`: why is putting ALL three inside one Pipeline non-negotiable in CV?",
    "answer": "During `5-fold CV`, each training fold computes its own `mean`/`std` inside `.fit()` cleanly without ever touching that fold's held-out validation slice!",
    "hint": "Zero cross-fold data leakage."
  },
  {
    "id": "reg3_faq_7_complexity_exact_vs_iter",
    "question": "Compare runtime complexity of Exact Normal/SVD vs. Iterative GD for `n = 1,000,000` rows, `P = 200` polynomial columns.",
    "answer": "Both run fast (`O(n * P^2)`); once `P > 20,000` (`wide high-degree`), exact `O(P^3)` stalls while SGD/Coordinate Descent scales smoothly linearly!",
    "hint": "Exact when `P` modest; iterative when `P` huge."
  },
  {
    "id": "reg3_faq_8_underdetermined_pseudoinv",
    "question": "If `P > n` (`more polynomial columns than samples, unregularized`), how many weights achieve `0.0` training MSE?",
    "answer": "Infinitely many exact interpolations (`SVD returns unique minimum-||w||_2 pseudoinverse solution cleanly!`).",
    "hint": "Underdetermined system -> min-norm SVD."
  },
  {
    "id": "reg3_faq_9_ridge_fixes_underdetermined",
    "question": "Check what happens to **`Ridge` (`λ > 0`)** on `P > n` underdetermined systems (`say 10 rows, 50 features`).",
    "answer": "`Φ^T Φ + λ I` has eigenvalues `>= λ > 0` (`100% strictly positive-definite & uniquely invertible!`).",
    "hint": "Ridge cures singular systems globally."
  },
  {
    "id": "reg3_faq_10_singular_matrix_crash",
    "question": "What Python error triggers if you try `np.linalg.solve(Phi.T @ Phi, Phi.T @ y)` when `P > n`?",
    "answer": "`np.linalg.LinAlgError: Singular matrix` (since rank `<= n < P`).",
    "hint": "Singular matrix crash on `inv/solve`."
  },
  {
    "id": "reg3_faq_11_poly_convex_global_min",
    "question": "Can **Gradient Descent** hit a bad local minimum when fitting unregularized Polynomial Regression?",
    "answer": "**Never!** Objective `MSE(w)` wrt polynomial weights `w` is globally **convex (`bowl-shaped`)**—every local minimum is the unique global minimum (`provided η is scaled properly!`).",
    "hint": "Convex MSE wrt weights."
  },
  {
    "id": "reg3_faq_12_gd_vs_svd_tol",
    "question": "Wait: Why might scaled GD stop slightly short of `w_svd` after 100 steps?",
    "answer": "Insufficient iterations (`tolerance`) or ill-conditioned remaining powers (`use tolerance 1e-8 + adaptive Adam/L-BFGS or SVD directly!`).",
    "hint": "Convergence tolerance vs closed-form exact."
  },
  {
    "id": "reg3_faq_13_single_intercept_ownership",
    "question": "Should `fit_intercept=True` be left enabled in `LinearRegression` if `PolynomialFeatures` ALSO kept `include_bias=True`?",
    "answer": "Harmless if using `SVD`, yet redundant (`creates duplicate 1 column`); set `include_bias=False` cleanly in `PolynomialFeatures`!",
    "hint": "Clean single intercept ownership."
  },
  {
    "id": "reg3_faq_14_cholesky_spd",
    "question": "Verify: What does `Cholesky Decomposition` require about matrix `(Φ^T Φ + λI)` inside `Ridge(solver='cholesky')`?",
    "answer": "Matrix must be **symmetric positive-definite (`SPD`)**—which holds automatically whenever `λ > 0`!",
    "hint": "Fastest exact solver (`half FLOPs of LU/QR`)."
  },
  {
    "id": "reg3_faq_15_ridge_solvers_sklearn",
    "question": "In `scikit-learn`, which `Ridge(solver=...)` options suit sparse high-degree text vs dense small `P` tables?",
    "answer": "Small dense `P`: `'cholesky'` / `'svd'`; large sparse matrix: `'lsqr'` / `'sag'` (`iterative conjugate/stochastic methods`).",
    "hint": "Pick solver to match matrix density/size."
  },
  {
    "id": "reg3_faq_16_lasso_needs_coord_descent",
    "question": "Wait: For **`Lasso`**, why doesn't `sklearn` offer a closed-form matrix formula like `Ridge`'s `(Φ^T Φ + λI)^-1`?",
    "answer": "Because `|w_j|` has a **sharp V-corner (`non-differentiable at w_j = 0`)**, requiring **Coordinate Descent** or **LARS (`Least Angle Regression`)**!",
    "hint": "L1 non-smoothness needs iterative solvers."
  },
  {
    "id": "reg3_faq_17_centering_rounds_bowl",
    "question": "How does **Orthogonal Matching / Polynomial Centering** improve gradient convergence speed?",
    "answer": "Centering `(x - mean)` decouples `w_1 x` and `w_2 x^2` axes, rounding the MSE bowl contours so gradient steps point straight at center!",
    "hint": "Preconditioning roundness."
  },
  {
    "id": "reg3_faq_18_float64_digits_lost",
    "question": "If `np.linalg.cond(Phi)` outputs `1e19`, how many accurate digits remain in standard 64-bit floating-point (`16` digits total) solves?",
    "answer": "Zero reliable digits left (`16 - 19 < 0`)—weights reflect pure roundoff garbage (`reduce degree d or center & Ridge!`).",
    "hint": "Condition > 1e16 wipes float64."
  },
  {
    "id": "reg3_faq_19_weighted_poly_norm_eq",
    "question": "In **Weighted Polynomial Regression (`sample_weight`)**, what happens inside Normal Equations?",
    "answer": "`Φ^T W Φ w = Φ^T W y` where `W = diag(weights)` prioritizes low-noise / recent samples cleanly.",
    "hint": "Diagonal weight matrix scales errors."
  },
  {
    "id": "reg3_faq_20_zero_sum_resid_verify",
    "question": "Check residual sum check: `y = [2, 5, 10]`, fitted with intercept + `x` -> sum of `(y - y_hat)` MUST equal what?",
    "answer": "`0.0` exact (even if line didn't fit quadratic perfectly!).",
    "hint": "Intercept column guarantees 0 residual sum."
  },
  {
    "id": "reg3_faq_21_unreg_intercept_zero_mean",
    "question": "Does `Ridge` also guarantee `sum(y_i - y_hat_i) == 0` at convergence?",
    "answer": "**YES — IF and ONLY IF intercept `w_0` is NOT regularized** (`d/dw_0 = -2 * sum(r_i) = 0 -> exact zero mean residual!`).",
    "hint": "Unregularized intercept matches sample mean cleanly."
  },
  {
    "id": "reg3_faq_22_never_penalize_w0",
    "question": "What breaks if a user accidentally DOES include bias `w_0` inside `Ridge` L2 penalty?",
    "answer": "Model shrinks mean prediction bias toward `0`, shifting EVERY forecast artificially toward zero (`systematic offset error!`).",
    "hint": "NEVER penalize intercept `w_0`!"
  },
  {
    "id": "reg3_faq_23_qr_complexity_stable",
    "question": "Verify: How quickly does QR decomposition solve `(n x P)` polynomial least squares (`complexity`)?",
    "answer": "`O(n * P^2)` (`same order as Normal Equations while avoiding κ^2 squaring!`).",
    "hint": "Fast and numerically stable."
  },
  {
    "id": "reg3_faq_24_bootstrap_weight_stability",
    "question": "Why is testing model stability across **`5` random subsamples (`bootstrap / CV folds`)** critical on high-degree fits?",
    "answer": "Directly exposes weight Variance (`if w_4 swings from +80 -> -60 across folds, you are wildly overfitting!`).",
    "hint": "Checks parameter variance directly."
  },
  {
    "id": "reg3_faq_25_canonical_poly_pipeline",
    "question": "State the #1 clean recipe for fitting any Polynomial model in Python.",
    "answer": "`make_pipeline(PolynomialFeatures(d, include_bias=False), StandardScaler(), RidgeCV(alphas=...))` fitted on `X_train`!",
    "hint": "Canonical production pipeline."
  }
];

export default questions;
