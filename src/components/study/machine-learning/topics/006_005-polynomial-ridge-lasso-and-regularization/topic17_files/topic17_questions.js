const questions = [
  {
    "id": "reg17_faq_1_ex3_hadamard_check",
    "question": "Verify why Hadamard matrix `X = [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]` satisfies `X^T X = 4 I_3`.",
    "answer": "Every column norm squared equals `1+1+1+1 = 4`, and every pair of distinct columns has two `+1` and two `-1` products summing cleanly to `0`!",
    "hint": "Exact zero-mean orthogonal testbed."
  },
  {
    "id": "reg17_faq_2_ex3_alpha_max",
    "question": "What is **`alpha_max`** when standardized correlations equal `[+1.80, +0.40, -1.20]`?",
    "answer": "**`1.80`** (`max |rho_j|` across all columns).",
    "hint": "Exact all-zero threshold."
  },
  {
    "id": "reg17_faq_3_ex3_a06_trace",
    "question": "Trace Soft-Thresholding explicitly at `alpha = 0.60` for `w_1, w_2, w_3`.",
    "answer": "`w_1 = 1.8 - 0.6 = +1.2`; `w_2 = max(0, 0.4 - 0.6) = 0.0`; `w_3 = -(1.2 - 0.6) = -0.6`.",
    "hint": "Additive shift toward zero."
  },
  {
    "id": "reg17_faq_4_ex3_kkt_calc",
    "question": "Compute KKT data gradient vector `g = X^T (X w - y_c) / 4` at `w = [1.2, 0.0, -0.6]`.",
    "answer": "`g = [1.2 - 1.8, 0.0 - 0.4, -0.6 - (-1.2)] = [-0.6, -0.4, +0.6]`!",
    "hint": "Exact KKT check (`-α, within [-α,+α], +α`)."
  },
  {
    "id": "reg17_faq_5_ex3_kkt_sign_why",
    "question": "Notice signs in that KKT check: why is `g_1 = -0.6` (`negative`) when `w_1 = +1.2` (`positive`)?",
    "answer": "Total optimality sets `data_grad + α * sign(w) = 0`, hence **`data_grad = -α * sign(w)`** -> `-0.6` for positive `w_1`!",
    "hint": "Derivative balance at zero."
  },
  {
    "id": "reg17_faq_6_ex3_ridge_vs_lasso_num",
    "question": "How would **Ridge** with `λ = 0.60 * n = 2.4` behave on that EXACT SAME data `[1.80, 0.40, -1.20]` (`where X^T X = 4 I`)?",
    "answer": "`w_Ridge = rho / (1 + 0.60) = [1.8/1.6, 0.4/1.6, -1.2/1.6] = [1.125, +0.250, -0.750]` (`still keeps w_2 = +0.250 != 0`!).",
    "hint": "Divides proportionally instead of thresholding."
  },
  {
    "id": "reg17_faq_7_ex3_1pass_orthogonal",
    "question": "Why did Coordinate Descent finish after **1 single sweep** on Worked Example 3?",
    "answer": "Because `X^T X = 4 I` is diagonal (`columns orthogonal`), so changing `w_1` has zero impact on partial residuals for `w_2` and `w_3`!",
    "hint": "Orthogonal = decoupled 1-pass exact."
  },
  {
    "id": "reg17_faq_8_ex3_correlated_sweeps",
    "question": "What changes if we make Column 2 correlate slightly with Column 1 (`X[:, 1] += 0.5 * X[:, 0]`)?",
    "answer": "Coordinate Descent couples columns via partial residuals `r_{-j}`, taking `~5–25` sweeps to settle KKT conditions simultaneously.",
    "hint": "Coupled iterative convergence."
  },
  {
    "id": "reg17_faq_9_ex3_dof_staircase",
    "question": "Check **Effective DoF** (`count non-zero weights`) across `α = [0.2, 0.6, 1.3, 1.8]` in Worked Example 3!",
    "answer": "`3 -> 2 -> 1 -> 0` monotonically cleanly as `α` crosses `[0.4, 1.2, 1.8]`!",
    "hint": "Discrete sparsity staircase."
  },
  {
    "id": "reg17_faq_10_ex3_total_obj_val",
    "question": "Compute total Lasso training objective `(1/2n)||y_c - Xw||^2 + α||w||_1` at `w = [1.2, 0, -0.6]` (`α = 0.6`).",
    "answer": "Data loss = `0.5*(0.6^2 + 0.4^2 + 0.6^2) = 0.5*(0.36 + 0.16 + 0.36) = 0.44`; Penalty = `0.6*(1.2 + 0 + 0.6) = 1.08` -> Total = **`1.52`**!",
    "hint": "Exact numerical objective verify."
  },
  {
    "id": "reg17_faq_11_ex3_beats_ols_on_loss",
    "question": "Verify that OLS weights `[1.8, 0.4, -1.2]` give a HIGHER regularized loss at `α = 0.6` (`0 + 0.6*(1.8+0.4+1.2) = 2.04 > 1.52`)!",
    "answer": "Proves `[1.2, 0, -0.6]` achieves strictly lower regularized objective than `[1.8, 0.4, -1.2]` (`1.52 < 2.04`)!",
    "hint": "Confirms Lasso optimization improvement."
  },
  {
    "id": "reg17_faq_12_ex3_b_stays_10",
    "question": "What happens to intercept `b = 10.0` at `α >= 1.80` when ALL weights drop to `0.0`?",
    "answer": "Stays strictly fixed at **`10.0` (`sample mean y_bar`)**—predictions flatten onto constant horizontal line `10.0`!",
    "hint": "Constant mean predictor at `alpha >= alpha_max`."
  },
  {
    "id": "reg17_faq_13_ex3_neg_y_symmetry",
    "question": "If `y` was multiplied cleanly by `-1` (`y_c = X @ [-1.8, -0.4, +1.2]`), how do Lasso weights flip at `α = 0.60`?",
    "answer": "`[-1.20, 0.00, +0.60]` (`exact sign negation!`).",
    "hint": "Antisymmetry wrt target sign."
  },
  {
    "id": "reg17_faq_14_ex3_at_04_exact",
    "question": "And what if **`α = 0.40` EXACT** (`right ON feature 2's threshold boundary!`)?",
    "answer": "`0.40 - 0.40 = 0.00`—feature `w_2` just closes cleanly onto `0.000` right at `α = 0.40` (`transition breakpoint`)!",
    "hint": "Exact breakpoint value."
  },
  {
    "id": "reg17_faq_15_ex3_enet_formula",
    "question": "Compare **ElasticNet (`l1_ratio = 0.5`)** at orthogonal `rho_2 = +0.40`, `α = 0.60`: `S(0.40, 0.30) / (1 + 0.30)` = ?",
    "answer": "`(0.40 - 0.30) / 1.30 = 0.10 / 1.30 = +0.077` (`shrinks both via L1 cut AND L2 denominator division!`).",
    "hint": "Shows exact ElasticNet soft+scale update!"
  },
  {
    "id": "reg17_faq_16_ex3_enet_unified_eq",
    "question": "Wait—write that general orthogonal **ElasticNet update** nicely: `S(rho, α*p) / (1 + α*(1 - p))` (`where p = l1_ratio`)!",
    "answer": "Exact closed form cleanly unites L1 Soft-Threshold numerator with L2 Ridge denominator!",
    "hint": "Unifying L1+L2 algebra!"
  },
  {
    "id": "reg17_faq_17_ex3_already_std",
    "question": "Why isn't `x_1 = [1, 1, -1, -1]` scaled differently if we checked `std(x_1) = 1.0`?",
    "answer": "`mean=0`, `(1^2 + 1^2 + (-1)^2 + (-1)^2)/4 = 1.0 -> std = 1.0` ALREADY standardized cleanly (`zero variance scaling discrepancy`)!",
    "hint": "Hadamard columns already unit variance."
  },
  {
    "id": "reg17_faq_18_ex3_random_cd",
    "question": "Can **Coordinate Descent** update coordinates `j` in random shuffled order (`selection='random'`) instead of `[0, 1, 2]` cyclic (`'cyclic'`)?",
    "answer": "**Yes!** `sklearn.linear_model.Lasso(selection='random')` frequently converges dramatically faster on strongly correlated datasets!",
    "hint": "Random coordinate sweeps speed dense solves."
  },
  {
    "id": "reg17_faq_19_ex3_resid_sum_0",
    "question": "Verify `Training Residual Sum` (`sum(y - (X @ w_06 + b_06))`) at `[1.2, 0, -0.6], b=10`.",
    "answer": "`sum(X @ [0.6, 0.4, -0.6]) = 0` (`every col of X sums to 0`!) -> Exact `0.000` residual sum!",
    "hint": "Zero residual sum check."
  },
  {
    "id": "reg17_faq_20_ex3_exclude_wj_bug",
    "question": "What if a student writes `r_no_j = y_c - X @ w` WITHOUT adding `X[:, j] * w[j]` back inside Coordinate Descent (`forgetting to exclude w_j`!)?",
    "answer": "Double-counts `-w_j`, decaying `w_j` artificially twice (`broken algorithm—ALWAYS subtract all k != j only!`).",
    "hint": "Critical Coordinate Descent loop detail."
  },
  {
    "id": "reg17_faq_21_ex3_fast_r_update",
    "question": "How fast does fast vectorized residual updating avoid full `X @ w` matrix multiply inside the inner `for j` loop?",
    "answer": "Maintain running residual `r = y_c - X @ w`; before updating `w_j`, step `r += X[:, j] * w_old`, solve `w_new = S(X[:, j]^T r / n, α)`, then `r -= X[:, j] * w_new` (`O(n)` instead of `O(n*P)`!!).",
    "hint": "`O(n)` active residual cache speeds Lasso `P`-fold!"
  },
  {
    "id": "reg17_faq_22_ex3_sklearn_parity",
    "question": "In `sklearn`, verify why `Lasso(alpha=0.60)` matches `[1.2, 0.0, -0.6]` on this exact Hadamard `(X, y)`!",
    "answer": "Because `sklearn` divides SSE by `2n` (`(1/8) ||y - Xw||^2 + 0.6 ||w||_1`), matching our `1/(2n)` formula identically!",
    "hint": "Exact parity with `sklearn.linear_model.Lasso`."
  },
  {
    "id": "reg17_faq_23_ex3_col_perm",
    "question": "Does **Lasso** care whether feature columns sit ordered `[x_1, x_2, x_3]` vs `[x_3, x_2, x_1]` (`on unique convex optima`)?",
    "answer": "No (`permutation symmetry wrt columns`)—identical weights attach cleanly to their reordered variables.",
    "hint": "Permuting columns commutes weights cleanly."
  },
  {
    "id": "reg17_faq_24_ex3_no_neg_alpha",
    "question": "Check what happens if `alpha` is set **negative (`α = -0.5`)** inside Lasso.",
    "answer": "Invalid (`negative penalty rewards arbitrarily giant weights -> objective unbounded -infinity!`). Always `α >= 0`.",
    "hint": "Penalty multipliers must stay non-negative."
  },
  {
    "id": "reg17_faq_25_ex3_summary",
    "question": "Summarize the single clearest numerical takeaway from Worked Example 3.",
    "answer": "Under `(1/2n)SSE + α||w||₁` with standardized orthogonal columns (`corr = ρ_j`), **Lasso zeroes every feature with `|ρ_j| <= α` identically while shifting survivors toward zero by `α`**!",
    "hint": "Threshold test `|ρ| <= α` + shift `α`."
  }
];

export default questions;
