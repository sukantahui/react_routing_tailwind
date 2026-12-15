const questions = [
  {
    "id": "reg15_faq_1_ex1_phi_cols",
    "question": "In Worked Example 1, write all 3 columns of Design Matrix `Φ` for `x = [-2, -1, 0, 1, 2]`.",
    "answer": "Col 0: `[1,1,1,1,1]`; Col 1: `[-2,-1,0,1,2]`; Col 2: `[4,1,0,1,4]`.",
    "hint": "`[1, x, x^2]` stacking."
  },
  {
    "id": "reg15_faq_2_ex1_odd_zeros",
    "question": "Why did off-diagonal entries `(0, 1)` and `(1, 2)` of `Φ^T Φ` vanish strictly to `0`?",
    "answer": "Because `x` is symmetric around `0` (`sum x_i = 0` and `sum x_i^3 = 0`).",
    "hint": "Odd moments vanish on symmetric grids."
  },
  {
    "id": "reg15_faq_3_ex1_phi_y",
    "question": "Compute `Φ^T y` dot product manually for `y = [5, 2, 1, 2, 5]`.",
    "answer": "`[15, 0, 44]` (`1·y = 15`, `x·y = 0`, `x^2·y = 20 + 2 + 0 + 2 + 20 = 44`).",
    "hint": "Check element-wise products."
  },
  {
    "id": "reg15_faq_4_ex1_w1_decoupled",
    "question": "Why did **`w_1 = 0`** fall out immediately without solving the 3x3 system?",
    "answer": "Row 2 of `Φ^T Φ` is `[0, 10, 0]`, giving isolated equation `10 w_1 = 0 -> w_1 = 0`!",
    "hint": "Linear column stands orthogonal to `1` and `x^2`."
  },
  {
    "id": "reg15_faq_5_ex1_2x2_solve",
    "question": "Solve the remaining `2 × 2` system `[5, 10; 10, 34] * [w_0, w_2] = [15, 44]` step by step.",
    "answer": "`det = 170 - 100 = 70`; `w_2 = (5*44 - 10*15)/70 = 70/70 = 1`; `w_0 = (15 - 10*1)/5 = 1`!",
    "hint": "Exact `[1, 0, 1]` fit."
  },
  {
    "id": "reg15_faq_6_ex1_d1_mse_280",
    "question": "What prediction and MSE does a **Degree-1 straight line** give on `[5, 2, 1, 2, 5]`?",
    "answer": "Constant mean line `y_hat = 3.0` (`R^2 = 0.000`, `MSE = (4 + 1 + 4 + 1 + 4)/5 = 2.80`!).",
    "hint": "Complete underfitting on U-bend."
  },
  {
    "id": "reg15_faq_7_ex1_interp_15",
    "question": "Using fitted quadratic `y_hat = 1 + x^2`, predict unseen point `x = 1.5` and `x = -1.5`.",
    "answer": "Both yield `1 + 2.25 = 3.25`.",
    "hint": "Symmetric interior interpolation."
  },
  {
    "id": "reg15_faq_8_ex1_shift_trick",
    "question": "How does **shifting arbitrary inputs `x = [10, 11, 12, 13, 14]` by `-12`** let you reuse the exact same `Φ^T Φ` matrix?",
    "answer": "Shifted `u = x - 12 = [-2, -1, 0, 1, 2]` produces **identical `Φ^T Φ = [[5, 0, 10], [0, 10, 0], [10, 0, 34]]`!**",
    "hint": "Centering shortcut saves huge arithmetic!"
  },
  {
    "id": "reg15_faq_9_ex1_d4_overfits",
    "question": "If we raise Degree up to **`d = 4`** (`on n = 5 points`), what happens to Training MSE on **`y_noisy = [5.2, 1.8, 1.1, 2.2, 4.7]`**?",
    "answer": "`d = n - 1 = 4` fits a unique degree-4 polynomial hitting ALL 5 noisy points at **`Train MSE = 0.000` (`overfitting noise!`)**.",
    "hint": "5 parameters match 5 points exactly."
  },
  {
    "id": "reg15_faq_10_ex1_sum_r_0",
    "question": "Verify `Φ^T r` checksum rule for `y_noisy` fit: what must `sum(r)` equal?",
    "answer": "`0.0` exact (`column 0 of Φ is all-1s!`).",
    "hint": "Sum of least-squares residuals always 0."
  },
  {
    "id": "reg15_faq_11_ex1_cond_check",
    "question": "Check condition number `cond(Φ^T Φ)` vs `cond(Φ)` on `x = [-2, -1, 0, 1, 2]`!",
    "answer": "`cond(Φ)` is moderate (`~6.8`), `cond(G) ~ 46` (`small because x was centered nicely around 0!`).",
    "hint": "Small grid -> well-conditioned."
  },
  {
    "id": "reg15_faq_12_ex1_uncentered_100_blowup",
    "question": "Wait: Now check what happens if `x = [100, 101, 102, 103, 104]` is NOT centered first before building `Φ`!",
    "answer": "Col `1`, `[100..104]`, `[10000..10816]` correlate >0.9999, blowing condition number up past **`10^8`** cleanly!",
    "hint": "Highlights why centering matters."
  },
  {
    "id": "reg15_faq_13_ex1_deriv_at_2",
    "question": "In `y_clean = 1 + x^2`, evaluate derivative `dy/dx` at `x = 2`.",
    "answer": "`2 * x = 4.0` (steep positive climb at right endpoint!).",
    "hint": "Quadratic tangent slope."
  },
  {
    "id": "reg15_faq_14_ex1_scale_y",
    "question": "If target `y` doubles cleanly (`[10, 4, 2, 4, 10]`), how do `[w_0, w_1, w_2]` change?",
    "answer": "All weights double identically (`[2, 0, 2]`), because OLS weights stay linear wrt targets `y`.",
    "hint": "Linear wrt `y`."
  },
  {
    "id": "reg15_faq_15_ex1_shift_y_bias",
    "question": "What happens if `y_shift = y + 7` (`[12, 9, 8, 9, 12]`)?",
    "answer": "ONLY intercept `w_0` shifts by `+7` (`[8, 0, 1]`), leaving `w_1 = 0, w_2 = 1` completely untouched!",
    "hint": "Intercept absorbs additive target shifts."
  },
  {
    "id": "reg15_faq_16_ex1_parity_orthog",
    "question": "Can `x = [-2, -1, 0, 1, 2]` fit a **cubic (`w_3 x^3`)** term cleanly too? Notice `[-8, -1, 0, 1, 8]`!",
    "answer": "Even with `x^3`, note `x · x^3 = 16 + 1 + 0 + 1 + 16 = 34 != 0` (`odd powers correlate with odd powers, yet STILL stay 0 orthogonal to even powers!`).",
    "hint": "Odd parity decouples cleanly from even parity!"
  },
  {
    "id": "reg15_faq_17_ex1_even_odd_zero",
    "question": "Wait: Verify exact parity rule! For any symmetric `x`, dot product of **EVEN power (`1, x^2`)** with **ODD power (`x, x^3`)** is ALWAYS what?",
    "answer": "**`0.0`!** Because `even * odd = odd`, and odd functions sum to zero across `±x`!",
    "hint": "Algebraic symmetry theorem."
  },
  {
    "id": "reg15_faq_18_ex1_ridge_preview",
    "question": "How would **Ridge (`λ = 2.0`)** change `[w_0, w_2]` on `y_clean` (`keeping w_0 unpenalized, penalizing ONLY w_1, w_2`)?",
    "answer": "`w_0` keeps `w_0 + 2 w_2 = 3`, while row 3 adds `+2` to `34 -> 36`: `10(3 - 2w_2) + 36w_2 = 44 -> 16 w_2 = 14 -> w_2 = 0.875, w_0 = 1.25`!",
    "hint": "Exact clean Ridge modification preview!"
  },
  {
    "id": "reg15_faq_19_ex1_intercept_compensates",
    "question": "Check what happened to `w_0` (`unpenalized intercept`) above when Ridge shrank `w_2` from `1.0 -> 0.875`!",
    "answer": "`w_0` rose slightly from `1.0 -> 1.25` (`satisfying 1.25 + 2*(0.875) = 3.0 = mean(y)` so mean prediction stays exact unbiased!).",
    "hint": "Intercept compensates bias shrinkage."
  },
  {
    "id": "reg15_faq_20_ex1_extrap_check",
    "question": "Using `w_clean = [1, 0, 1]`, what is extrapolation prediction at `x = 10` (`y_hat = 101`) vs `d = 1` (`y_hat = 3`)?",
    "answer": "Diverge cleanly (`101 vs 3`)—extrapolate quadratics ONLY if true domain actually bends parabolically past `x = 2`!",
    "hint": "Cautions tail divergence."
  },
  {
    "id": "reg15_faq_21_ex1_svd_prod_note",
    "question": "In Python, why prefer `Phi.T @ Phi` check only for tiny `d <= 3` centered classroom matrices (`never raw d=12 production!`)?",
    "answer": "Textbooks teach `(Φ^T Φ)` so students understand Gram geometry, while production code runs `np.linalg.lstsq` / `SVD` for floating-point stability!",
    "hint": "Classroom intuition vs production SVD."
  },
  {
    "id": "reg15_faq_22_ex1_dup_x_avg",
    "question": "If 5 points are NOT distinct (`x = [-1, -1, 0, 1, 1]`), can Degree 4 interpolate noisy differences at `x = -1`?",
    "answer": "**No!** Exact repeated `x = -1` cannot hold two different `y` values—minimum MSE sets `y_hat(-1)` to the average of those duplicate `y`s!",
    "hint": "Duplicate `x` forces average compromise."
  },
  {
    "id": "reg15_faq_23_ex1_noisy_mse",
    "question": "Compute `Train MSE` of `y_noisy = [5.2, 1.8, 1.1, 2.2, 4.7]` against `w2_noisy = [1.0286, -0.06, 0.9857]` approximately.",
    "answer": "Tiny residuals around `±0.2` (`Train MSE ~= 0.036`, much smaller than Degree-1's `~2.80`!).",
    "hint": "Fits noisy curve smoothly."
  },
  {
    "id": "reg15_faq_24_ex1_new_query",
    "question": "What if a fourth point `[1.5, ?]` arrives and `PolynomialFeatures(2)` outputs `[1, 1.5, 2.25]`?",
    "answer": "Multiply `[1, 1.5, 2.25] @ w2_noisy` cleanly—zero retraining needed!",
    "hint": "Direct dot product inference."
  },
  {
    "id": "reg15_faq_25_ex1_speed_tip",
    "question": "Give the #1 exam speed tip from Worked Example 1.",
    "answer": "Whenever inputs sit equally spaced (`[10, 12, 14, 16, 18]`), shift origin to center (`[-4, -2, 0, 2, 4]`) so every odd moment vanishes cleanly to `0`!",
    "hint": "Center symmetric grids before Normal Eq!"
  }
];

export default questions;
