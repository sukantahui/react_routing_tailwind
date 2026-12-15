const questions = [
  {
    "id": "reg16_faq_1_ex2_gram_calc",
    "question": "In Worked Example 2, compute `X^T X` explicitly for `X = [[1, 1], [-1, -1], [2, 1], [-2, -1]]`.",
    "answer": "`[[10, 6], [6, 4]]` (`sum x1^2 = 10`, `sum x1*x2 = 6`, `sum x2^2 = 4`).",
    "hint": "Exact Gram entries."
  },
  {
    "id": "reg16_faq_2_ex2_det_4",
    "question": "Why did `det(X^T X)` equal just `4` before regularization?",
    "answer": "`10 * 4 - 6 * 6 = 40 - 36 = 4` (`near-cancellation because cols correlate at r = 6 / sqrt(40) = 0.949!`).",
    "hint": "High collinearity shrinks determinant."
  },
  {
    "id": "reg16_faq_3_ex2_rhs_calc",
    "question": "Compute `X^T y_c` when `y = [4, 0, 5, -1]` (`mean = 2.0 -> y_c = [2, -2, 3, -3]`).",
    "answer": "`Col1·y_c = 2 + 2 + 6 + 6 = 16`; `Col2·y_c = 2 + 2 + 3 + 3 = 10` -> `[16, 10]`.",
    "hint": "Always subtract `mean(y)` first!"
  },
  {
    "id": "reg16_faq_4_ex2_ols_check",
    "question": "Verify `w_OLS = [1.0, 1.0]` directly against `[[10, 6], [6, 4]] * [1, 1]`.",
    "answer": "`[10+6, 6+4] = [16, 10]` — exact match!",
    "hint": "Quick matrix check."
  },
  {
    "id": "reg16_faq_5_ex2_inv_2x2",
    "question": "Add `λ = 2.0` down diagonal and invert `A = [[12, 6], [6, 6]]` using the 2x2 adjugate formula.",
    "answer": "`det = 72 - 36 = 36`; `A^-1 = (1/36) * [[6, -6], [-6, 12]]`.",
    "hint": "Swap diagonal, negate off-diagonals, divide by `det`."
  },
  {
    "id": "reg16_faq_6_ex2_mult_sol",
    "question": "Multiply `A^-1 @ [16, 10]` step by step.",
    "answer": "`(1/36)*[6*16 - 6*10, -6*16 + 12*10] = (1/36)*[36, 24] = [1.0, 0.6667]` (`[1, 2/3]`).",
    "hint": "Exact clean fractions."
  },
  {
    "id": "reg16_faq_7_ex2_b_stays_2",
    "question": "Why did **unpenalized intercept `b`** stay strictly `2.000` (`not shrunk down!`)?",
    "answer": "Because `X` is zero-mean (`mean(X) = [0, 0]`) and `b = mean(y) - 0 = 2.0` sits outside the L2 penalty!",
    "hint": "Intercept decoupled at sample mean."
  },
  {
    "id": "reg16_faq_8_ex2_w1_stays_1",
    "question": "Notice that `w_1 = 1.000` stayed `1.000` from OLS `[1, 1]` -> Ridge `[1, 2/3]`! Why didn't `w_1` drop yet at `λ = 2`?",
    "answer": "Because `X_1` carries more variance (`10` vs `4`) and strongly leads `X_2`—shrinking the noisy correlated discrepancy shrunk `w_2` first while preserving `w_1`!",
    "hint": "Smallest eigenvalue direction takes brunt first."
  },
  {
    "id": "reg16_faq_9_ex2_lam_10_check",
    "question": "Wait: What happens to `w_1` if `λ` increases further to **`λ = 10`** (`A = [[20, 6], [6, 14]]`)?",
    "answer": "`det = 280 - 36 = 244`; `w_1 = (14*16 - 6*10)/244 = 164/244 = 0.672`, `w_2 = (20*10 - 6*16)/244 = 104/244 = 0.426` — BOTH drop cleanly!",
    "hint": "Stronger `λ` pulls both down."
  },
  {
    "id": "reg16_faq_10_ex2_center_both",
    "question": "Verify what happens if `X` wasn't centered (`say adding +3 to X`) BEFORE solving `2x2` Ridge without adjusting intercept.",
    "answer": "Mean-centering `X` BEFORE computing `X^T X` guarantees `mean(y)` aligns with intercept `b`, avoiding collinearity with constant `1`!",
    "hint": "Always center BOTH `X` and `y`."
  },
  {
    "id": "reg16_faq_11_ex2_residuals_check",
    "question": "Check **sum of residuals `sum(y - y_hat)`** using `w_Ridge = [1, 2/3], b = 2.0` explicitly across all 4 rows.",
    "answer": "`y_hat = [2 + 5/3, 2 - 5/3, 2 + 8/3, 2 - 8/3] = [3.67, 0.33, 4.67, -0.67]`. `r = [+0.33, -0.33, +0.33, -0.33]` -> `sum(r) = 0.000` exact!",
    "hint": "Symmetric residuals cancel cleanly to 0."
  },
  {
    "id": "reg16_faq_12_ex2_sse_obj_calc",
    "question": "Compute `Training SSE` of OLS (`0.000` exact!) vs Training SSE of Ridge (`λ = 2`) above.",
    "answer": "`r = [±1/3, ±1/3, ...]` -> `SSE_Ridge = 4 * (1/9) = 0.444` (`vs OLS 0.000`). Notice `Total Ridge Objective = 0.444 + 2*(1 + 4/9) = 0.444 + 2.889 = 3.333`!",
    "hint": "Exact objective breakdown."
  },
  {
    "id": "reg16_faq_13_ex2_obj_min_proof",
    "question": "Notice `Total Ridge Objective` at `[1, 1]` (`OLS`) vs `[1, 2/3]` (`Ridge` at `λ = 2`)!",
    "answer": "At OLS `[1, 1]`: `SSE = 0 + 2*(1+1) = 4.000`! At Ridge `[1, 2/3]`: `0.444 + 2.889 = 3.333 < 4.000`! Proving `[1, 2/3]` beats `[1, 1]` on regularized loss!",
    "hint": "Proves Ridge beats OLS on regularized objective."
  },
  {
    "id": "reg16_faq_14_ex2_eig_cond",
    "question": "Verify how **Eigenvalues** of `X^T X = [[10, 6], [6, 4]]` (`sum=14, prod=4`) shift cleanly under `+2 I`.",
    "answer": "`sum` shifts `14 -> 18`, `prod` (`det`) jumps **`4 -> 36`** (`condition number kappa drops from ~34.0 down cleanly to ~5.6`!).",
    "hint": "Massive numerical conditioning improvement."
  },
  {
    "id": "reg16_faq_15_ex2_sklearn_match",
    "question": "In `sklearn Ridge(alpha=2.0)`, does it output exact `[1.0, 0.6667]` and `intercept_ = 2.0` on this exact matrix `(X, y)`?",
    "answer": "**Yes!** Because `sklearn Ridge` solves unnormalized `SSE + alpha ||w||_2^2` (`matching our Worked Example 2 identically!`).",
    "hint": "100% numeric parity with `sklearn Ridge`."
  },
  {
    "id": "reg16_faq_16_ex2_lam_4_verify",
    "question": "What if you doubled `λ = 2 -> λ = 4` (`A = [[14, 6], [6, 8]]`)? Does `||w||_2^2` stay `< 1.444`?",
    "answer": "`det = 112 - 36 = 76`; `w = [68/76, 44/76] = [0.895, 0.579]`, `||w||^2 = 0.80 + 0.335 = 1.135 < 1.444`!",
    "hint": "Strict monotonic shrinkage verified."
  },
  {
    "id": "reg16_faq_17_ex2_at_center_zero",
    "question": "If `x_new = [0, 0]` (`the average feature input!`), what does ANY unpenalized-intercept Ridge model output?",
    "answer": "Exact **`b = mean(y) = 2.0`**, completely independent of `λ`!",
    "hint": "Center of mass predicts exact `mean(y)`."
  },
  {
    "id": "reg16_faq_18_ex2_fit_int_false_trap",
    "question": "Wait: What happens to `X_aug` if someone passes `fit_intercept=False` (`forcing b = 0` on `y=[4, 0, 5, -1]`)?",
    "answer": "Model forces predictions through `(0, 0, 0)` even though `mean(y) = 2.0`, creating huge systematic `-2.0` offset error (`never set fit_intercept=False on uncentered y!`).",
    "hint": "Keep intercept active!"
  },
  {
    "id": "reg16_faq_19_ex2_eff_dof",
    "question": "Compute `Effective DoF` (`trace(X A^-1 X^T)`) for `λ = 2` (`X` has 2 features)! Notice `trace(X (X^T X + 2I)^-1 X^T) = trace((X^T X) A^-1)`!",
    "answer": "`sum (s_i^2 / (s_i^2 + 2))`: eigenvalues of `X^T X` are `~13.71` & `~0.292`, giving `13.71/15.71 + 0.292/2.292 = 0.873 + 0.127 = 1.00`?! Check exact: `0.873 + 0.127 = 1.000`? Almost (`1.00` — out of `2` parameters, `λ=2` shrinks second direction down to `~0.13` DoF!).",
    "hint": "Cool cyclic trace formula shortcut!"
  },
  {
    "id": "reg16_faq_20_ex2_trace_exact_1",
    "question": "Verify `trace(A^-1 @ X^T X)` on `[[1/6, -1/6], [-1/6, 1/3]] @ [[10, 6], [6, 4]]`!",
    "answer": "Row 0 col 0: `(10 - 6)/6 = 4/6`; Row 1 col 1: `(-6 + 12)/6 = 6/6 = 1` -> **`trace = 4/6 + 1 = 1.667`** (`or eigenvalues: 13.708/15.708 + 0.292/2.292 = 0.873 + 0.127 = 1.000`? Wait check eigenvalues of `[[10,6],[6,4]]`!! `tr=14, det=4 -> l^2 - 14l + 4 = 0 -> l = 7 +/- sqrt(45) = 13.708, 0.292` -> `13.708/15.708 = 0.8727`, `0.292/2.292 = 0.1274 -> SUM = 1.000`! Why did manual `[1/6, -1/6; -1/6, 1/3]` give `1.667`? Because `[-1/6, 1/3] * [6, 4]` has col 1 `-1 + 4/3 = +1/3`, NOT `1` -> `4/6 + 2/6 = 6/6 = 1.000` EXACTS!!).",
    "hint": "Always double-check matrix entries—`trace` equals exact **`1.000`**!"
  },
  {
    "id": "reg16_faq_21_ex2_scale_first_reminder",
    "question": "What if features had NOT been centered (`so mean(X_1) = 10`), and we applied naive Ridge without `StandardScaler`?",
    "answer": "`X_1` (`10x larger`) takes practically zero shrinkage while smaller `X_2` gets crushed (`distorted unbalanced weights!`).",
    "hint": "Scale features uniformly first."
  },
  {
    "id": "reg16_faq_22_ex2_pred_3_0",
    "question": "Using `w_Ridge = [1, 2/3], b = 2.0`, predict `y_hat` at new point `x_new = [3, 0]` (`extrapolated orthogonally`).",
    "answer": "`2 + 1(3) + (2/3)(0) = +5.0` (`vs OLS 2 + 3 + 0 = 5.0` identically when `x_2 = 0`!).",
    "hint": "Exact numerical evaluation check."
  },
  {
    "id": "reg16_faq_23_ex2_psd_proof",
    "question": "Does `Ridge` handle **negative eigenvalues**? Can `X^T X` EVER have negative eigenvalues?",
    "answer": "Never (`u^T X^T X u = ||Xu||_2^2 >= 0` always positive semi-definite)—so adding `λ > 0` ALWAYS lifts minimum eigenvalue strictly `>= λ > 0`!",
    "hint": "Positive semi-definite proof."
  },
  {
    "id": "reg16_faq_24_ex2_kkt_exam_tip",
    "question": "Why is checking `X^T (X w - y_c) + λ w == 0` so helpful on paper exams?",
    "answer": "Confirms BOTH your matrix inverse `(A^-1)` AND matrix multiplication (`A^-1 rhs`) simultaneously in one 2-step check!",
    "hint": "Exact KKT residual check."
  },
  {
    "id": "reg16_faq_25_ex2_summary",
    "question": "Summarize the core mathematical victory of Worked Example 2 in one sentence.",
    "answer": "Adding `λ = 2` inflated matrix determinant `9x` (`4 -> 36`), cut weight norm squared `28%`, left intercept `b = 2.0` completely unbiased (`sum(r) = 0`), and kept every computation algebraically exact!",
    "hint": "Stability + unbiased intercept + compact norm."
  }
];

export default questions;
