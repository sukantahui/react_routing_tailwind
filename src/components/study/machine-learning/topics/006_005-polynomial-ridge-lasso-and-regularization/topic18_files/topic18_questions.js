const questions = [
  {
    "id": "reg18_faq_1_num_n8_d2",
    "question": "Compute `PolynomialFeatures(degree=2, include_bias=False)` count for `n = 8` raw features.",
    "answer": "`C(8 + 2, 2) - 1 = C(10, 2) - 1 = 45 - 1 = 44` (`8 lin + 8 sq + 28 cross`).",
    "hint": "Check `n*(n+3)/2 = 8*11/2 = 44`."
  },
  {
    "id": "reg18_faq_2_num_n4_d3",
    "question": "Compute total columns (`include_bias=True`) for `n = 4, degree = 3`.",
    "answer": "`C(4 + 3, 3) = C(7, 3) = 35` columns.",
    "hint": "7*6*5 / 6 = 35."
  },
  {
    "id": "reg18_faq_3_num_ridge_100_25",
    "question": "If `sum x_c^2 = 20`, `sum x_c y_c = 100`, `λ = 5`, compute OLS vs Ridge slope.",
    "answer": "`w_OLS = 100 / 20 = 5.0`; `w_Ridge = 100 / (20 + 5) = 4.0`.",
    "hint": "Add `λ` cleanly to denominator."
  },
  {
    "id": "reg18_faq_4_num_const_x_ridge",
    "question": "What if `sum x_c^2 = 0` (`constant feature x`!) and `λ = 5`?",
    "answer": "`w_Ridge = 0 / (0 + 5) = 0.0` cleanly (`never divides by zero like OLS!`).",
    "hint": "Safe even on constant columns."
  },
  {
    "id": "reg18_faq_5_num_norms_w",
    "question": "For weight vector `w = [-3, 4, 0, -5]`, calculate `||w||_1`, `||w||_2`, and `||w||_2^2`.",
    "answer": "`||w||_1 = 3 + 4 + 0 + 5 = 12`; `||w||_2^2 = 9 + 16 + 0 + 25 = 50`; `||w||_2 = sqrt(50) ~= 7.071`.",
    "hint": "Notice `12 >= 7.071` (`L1 >= L2`)."
  },
  {
    "id": "reg18_faq_6_num_l1_ge_l2",
    "question": "Verify triangle norm check: can `||w||_1` EVER be strictly smaller than `||w||_2`?",
    "answer": "**No**—always `||w||_2 <= ||w||_1 <= sqrt(P) * ||w||_2` cleanly.",
    "hint": "Universal norm inequality."
  },
  {
    "id": "reg18_faq_7_num_soft_4",
    "question": "Compute **Lasso Soft-Threshold** values for standardized orthogonal `ρ = [-0.2, +1.5, +0.9, -2.1]` at `α = 0.9`.",
    "answer": "`[0.0, +0.6, 0.0, -1.2]` (`both -0.2 and exact tie +0.9 snap cleanly to 0.0`).",
    "hint": "Includes `<= α` exact zeros."
  },
  {
    "id": "reg18_faq_8_num_amax_21",
    "question": "What is `alpha_max` for those correlations `[-0.2, +1.5, +0.9, -2.1]`?",
    "answer": "**`2.1`** (`largest absolute magnitude |-2.1| = 2.1`).",
    "hint": "Maximum absolute correlation."
  },
  {
    "id": "reg18_faq_9_num_dof_rank_def",
    "question": "Calculate **Effective Degrees of Freedom** for singular values `σ = [3, 1, 0]` (`rank 2` inside `3` features!) at `λ = 1.0`.",
    "answer": "`9/(9+1) + 1/(1+1) + 0/(0+1) = 0.90 + 0.50 + 0.0 = 1.40`!",
    "hint": "Zero singular values always contribute `0`."
  },
  {
    "id": "reg18_faq_10_num_dof_limit_rank",
    "question": "What happens to `df(λ)` as `λ -> 0+` for that same rank-2 matrix (`σ = [3, 1, 0]`)?",
    "answer": "`0.9->1, 0.5->1, 0->0` -> converges cleanly to **`2.0 = rank(X)`** (`not 3`!).",
    "hint": "Equals exact matrix rank."
  },
  {
    "id": "reg18_faq_11_num_unscale_2d",
    "question": "Unscale standardized model `y_hat = 100 + 15 * ((x_1 - 50)/10) - 4 * ((x_2 - 20)/2)` back to raw `w_raw, b_raw`.",
    "answer": "`w_1_raw = 15/10 = +1.5`; `w_2_raw = -4/2 = -2.0`; `b_raw = 100 - 1.5(50) - (-2.0)(20) = 100 - 75 + 40 = 65.0`!",
    "hint": "Check at `(50, 20)`: `1.5(50) - 2(20) + 65 = 75 - 40 + 65 = 100`!"
  },
  {
    "id": "reg18_faq_12_num_c_004",
    "question": "Convert `LogisticRegression(C = 0.04)` cleanly to equivalent textbook L2 penalty factor `λ`.",
    "answer": "`λ = 1 / 0.04 = 25.0`.",
    "hint": "Reciprocal `1/C`."
  },
  {
    "id": "reg18_faq_13_num_mse_check",
    "question": "Notice `y = 2 + 3x + noise`: compare **Training MSE** if `w` is `[2, 3]` vs `[2, 2]` (`over x = [-1, +1]`).",
    "answer": "`w=[2,3]` -> residual `0`; `w=[2,2]` -> errors `[+1, -1]`, MSE = `1.0`.",
    "hint": "Quick manual MSE calc."
  },
  {
    "id": "reg18_faq_14_num_l2_saving",
    "question": "Given `Ridge(λ=2)` weight `w = [3, -4]` and `OLS` weight `[5, -6]`, check `L2^2` penalty saving!",
    "answer": "`OLS: 25 + 36 = 61`; `Ridge: 9 + 16 = 25` (`slashed L2 squared norm by 59%`!).",
    "hint": "Exact penalty reduction calc."
  },
  {
    "id": "reg18_faq_15_num_diag_cond",
    "question": "Compute **Condition Number** of diagonal matrix `[[100, 0], [0, 0.01]]` (`symmetric SPD`).",
    "answer": "`lambda_max / lambda_min = 100 / 0.01 = 10,000`.",
    "hint": "Ratio of largest to smallest eigenvalue."
  },
  {
    "id": "reg18_faq_16_num_cond_drop_100x",
    "question": "If we add **`λ = 1.0`** to `[[100, 0], [0, 0.01]]`, what becomes the new condition number?!",
    "answer": "`101 / 1.01 = 100.0` — dropped **`100x`** from `10,000` cleanly down to `100`!!",
    "hint": "Visual proof why `+λI` cures conditioning!"
  },
  {
    "id": "reg18_faq_17_num_why_cond_drops",
    "question": "Whoa—check `λ = 0.99`: `100.99 / 1.00 = 100.99`! Even tiny `λ` cures near-zero singular values dramatically—why?",
    "answer": "Because adding `λ` lifts tiny denominator `sigma_min ~ 0` (`say 0.01 -> 1.01`) without barely altering huge numerator `100`!",
    "hint": "Lifts small eigenvalues exponentially."
  },
  {
    "id": "reg18_faq_18_num_enet_1d",
    "question": "Compute **`ElasticNet`** closed 1D orthogonal update `S(rho, α*p) / (1 + α*(1-p))` for `rho = 2.0, α = 1.0, l1_ratio p = 0.6`.",
    "answer": "`S(2.0, 0.6) / (1 + 0.4) = 1.4 / 1.4 = 1.000`!",
    "hint": "Exact ElasticNet numerical drill."
  },
  {
    "id": "reg18_faq_19_num_enet_zero",
    "question": "What would `ElasticNet` output above if `rho = 0.50` (`below α*p = 0.60`)?",
    "answer": "`S(0.50, 0.60) = 0.0 -> 0.0 / 1.4 = 0.000`!",
    "hint": "Zeroes weights smoothly when `|rho| <= α*l1_ratio`!"
  },
  {
    "id": "reg18_faq_20_num_n1_d4",
    "question": "Check `PolynomialFeatures(degree=4)` on **univariate `n = 1`** (`1` column `x`): how many columns (`include_bias=False`)?",
    "answer": "`C(1 + 4, 4) - 1 = 5 - 1 = 4` (`[x, x^2, x^3, x^4]`).",
    "hint": "Matches degree `d` directly when `n=1`."
  },
  {
    "id": "reg18_faq_21_num_sigma_sq_vs_lam",
    "question": "Compute **Generalized Ridge Shrinkage Factor** `sigma^2 / (sigma^2 + λ)` if `sigma = 3` (`var = 9`) and `λ = 3`.",
    "answer": "`9 / (9 + 3) = 9 / 12 = 0.75` (`keeps 75% of signal mode`).",
    "hint": "Always compare `sigma^2`, NOT `sigma`, against `λ`!"
  },
  {
    "id": "reg18_faq_22_num_match_sigma_sq",
    "question": "Catch that subtle error! Why must you compare **`sigma^2`** (`eigenvalue of X^T X`), NOT unsquared `sigma`, against `λ`?",
    "answer": "Because `(X^T X)` holds **squared singular values `sigma^2`**, matching `λ` dimensionally inside `(X^T X + λI)`!",
    "hint": "Matches variance (`sigma^2`) units."
  },
  {
    "id": "reg18_faq_23_num_mse_norm_dof",
    "question": "Check: If `Ridge` divides loss by `n` (`MSE`), what does `sigma^2` compare against?",
    "answer": "`(sigma^2 / n) / ((sigma^2 / n) + α)` (`same equation once λ = n * α`!).",
    "hint": "Consistent dimensional match."
  },
  {
    "id": "reg18_faq_24_num_cubic_neg1",
    "question": "Evaluate `y_hat = 1 - 2x + 3x^2 - x^3` at `x = -1`.",
    "answer": "`1 - 2(-1) + 3(1) - (-1) = 1 + 2 + 3 + 1 = +7`.",
    "hint": "Watch double negative `-(-1) = +1`!"
  },
  {
    "id": "reg18_faq_25_num_exam_audit_triplet",
    "question": "State the single fastest numerical double-check across ALL Ridge & Unscaling exam exercises.",
    "answer": "Check `grad == 0` (`A w == rhs`) for Ridge, `|g| <= α` for Lasso zeroes, and `w_raw * mean_X + b_raw == mean(y)` for unscaling!",
    "hint": "Zero-error audit triplet."
  }
];

export default questions;
