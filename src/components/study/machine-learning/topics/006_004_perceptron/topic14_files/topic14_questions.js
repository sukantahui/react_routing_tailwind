const questions = [
  {
    "id": "perc14_faq_1_n_thresh_conv",
    "question": "Convert `4x_1 - 7x_2 + 2x_3 >= 11` cleanly into `[w, b]` parameters.",
    "answer": "`w = [4, -7, 2]`, **`b = -11`**.",
    "hint": "Negate threshold `11`."
  },
  {
    "id": "perc14_faq_2_n_5_12_13_dist",
    "question": "Compute distance from origin `(0, 0)` to `5x_1 - 12x_2 + 26 = 0`.",
    "answer": "`|26| / sqrt(5^2 + (-12)^2) = 26 / 13 = 2.0`.",
    "hint": "5-12-13 Pythagorean triple."
  },
  {
    "id": "perc14_faq_3_n_3_4_5_dist",
    "question": "Compute distance from `(2, 1)` to `3x_1 + 4x_2 - 20 = 0`.",
    "answer": "`|6 + 4 - 20| / sqrt(9 + 16) = 10 / 5 = 2.0`.",
    "hint": "3-4-5 norm division."
  },
  {
    "id": "perc14_faq_4_n_fp_calc",
    "question": "Given `w = [1, 2], b = -3, x = [2, 1], y = 0, η = 0.5`, compute `[w_new, b_new]`.",
    "answer": "`z = 2 + 2 - 3 = +1 >= 0 -> ŷ = 1` (`mistake e = -1!`). `w_new = [1, 2] - 0.5*[2, 1] = [0.0, 1.5]`, `b_new = -3 - 0.5 = -3.5`.",
    "hint": "False positive pulls weights downward."
  },
  {
    "id": "perc14_faq_5_n_checksum_verify",
    "question": "Verify that exact `Δz` checksum on `[w_new, b_new]` above (`z_old = +1`).",
    "answer": "`z_new = 0(2) + 1.5(1) - 3.5 = -2.0`. Exact `Δz = -2.0 - 1.0 = -3.0` matches `0.5 * (-1) * (4 + 1 + 1) = -3.0`!",
    "hint": "Checksum proves arithmetic exact!"
  },
  {
    "id": "perc14_faq_6_n_fn_calc",
    "question": "Now given `w = [2, -1], b = 0, x = [1, 4], y = 1, η = 0.25`, compute `[w_new, b_new]`.",
    "answer": "`z = 2 - 4 + 0 = -2 < 0 -> ŷ = 0` (`e = +1!`). `w_new = [2.25, 0.0], b_new = +0.25`.",
    "hint": "Notice negative `w_2` rose cleanly to `0`!"
  },
  {
    "id": "perc14_faq_7_n_6_8_10_drill",
    "question": "Compute both axis intercepts of `6x_1 + 8x_2 - 24 = 0` and shortest Euclidean distance from `(0, 0)`.",
    "answer": "Intercepts: **`(4, 0)` and `(0, 3)`**; Norm `||w|| = sqrt(36 + 64) = 10`; Origin distance **`24 / 10 = 2.4`**.",
    "hint": "3-4-5 scaled x2 (`6-8-10`)."
  },
  {
    "id": "perc14_faq_8_n_vert_dist_check",
    "question": "If 2D points have `w = [10, 0], b = -30`, what is the true geometric distance from `(5, 99)` to the boundary?",
    "answer": "`|10(5) - 30| / 10 = 20 / 10 = 2.0` (`boundary is vertical x_1 = 3.0`, so `5 - 3 = 2.0`!).",
    "hint": "Independent of `x_2`!"
  },
  {
    "id": "perc14_faq_9_n_scale_invariant_dist",
    "question": "Why did multiplying `w` to `[100, 0]` (`b = -300`) give the EXACT same geometric distance `2.0` above?",
    "answer": "Both numerator (`200`) and denominator (`100`) scale proportionally (`200 / 100 = 2.0`).",
    "hint": "Scale-invariant Euclidean distance."
  },
  {
    "id": "perc14_faq_10_n_novikoff_36",
    "question": "Given bipolar data with `R = 3.0` and unit-normal margin `γ = 0.5`, compute Novikoff bound.",
    "answer": "`(3.0 / 0.5)^2 = 6^2 = 36` maximum mistake steps.",
    "hint": "Always square `(R / γ)`."
  },
  {
    "id": "perc14_faq_11_n_unnorm_margin_trap",
    "question": "Suppose unnormalized `w = [3, 4]` achieves minimum `y_i (w·x_i + b) = +10` across points with `R = 5`. Find **true `(R / γ)^2`**!",
    "answer": "Normalize first: **`γ = 10 / sqrt(3^2 + 4^2) = 10 / 5 = 2.0`**! So `(5 / 2.0)^2 = 6.25` (`<= 6` max updates!).",
    "hint": "Must divide `10` by `||w|| = 5` first!"
  },
  {
    "id": "perc14_faq_12_n_same_side_test",
    "question": "Check whether `P = (2, 3)` lies on the same side as `(0, 0)` for `4x_1 - 3x_2 + 1 = 0`.",
    "answer": "`z(0,0) = +1 > 0`; `z(2,3) = 8 - 9 + 1 = 0 >= 0` -> BOTH trigger Class `1` (`with (2,3) sitting strictly on boundary!`).",
    "hint": "Check sign at both points."
  },
  {
    "id": "perc14_faq_13_n_solve_b_pass",
    "question": "Find `b` so hyperplane `w = [2, -5, 1]` passes cleanly through point `[3, 2, 4]`.",
    "answer": "`2(3) - 5(2) + 1(4) + b = 6 - 10 + 4 + b = 0 -> b = 0.0`.",
    "hint": "Zero bias already hits `[3, 2, 4]`!"
  },
  {
    "id": "perc14_faq_14_n_ovr_param_count",
    "question": "In `R^4`, how many parameters exist in an `OvR` multiclass Perceptron predicting **`6` distinct classes**?",
    "answer": "`6` hyperplanes * `(4 weights + 1 bias)` = **`30` scalars**.",
    "hint": "K * (d + 1)."
  },
  {
    "id": "perc14_faq_15_n_slope_int_drill",
    "question": "Find exact slope `m` and `x_2`-intercept of `3x_1 - 5x_2 + 15 = 0`.",
    "answer": "Slope `= -3 / (-5) = +0.6`; `x_2`-intercept `= -15 / (-5) = +3.0` (`line x_2 = 0.6 x_1 + 3`).",
    "hint": "Rearrange to `x_2 = m*x_1 + c`."
  },
  {
    "id": "perc14_faq_16_n_identical_planes",
    "question": "Check if `w_1 = [1, 1], b_1 = -1` and `w_2 = [2, 2], b_2 = -2` have the exact same boundary.",
    "answer": "**Yes!** Second equation divides by `2` identically to the first (`identical boundary x_1 + x_2 = 1`).",
    "hint": "Positive proportional equivalents."
  },
  {
    "id": "perc14_faq_17_n_diff_planes_trap",
    "question": "Now compare `w_1 = [1, 1], b_1 = -1` vs `w_2 = [2, 2], b_2 = -1` (`only w doubled`). Are boundaries same?",
    "answer": "**No!** Second cuts at `x_1 + x_2 = 0.5` (`shifted halfway toward origin!`).",
    "hint": "Unequal scaling shifts plane."
  },
  {
    "id": "perc14_faq_18_n_1d_gap_margin",
    "question": "On `1D` line, `C_0 = {-3, -1}` and `C_1 = {+2, +4}`. Find midpoint boundary and **maximum margin `γ`**.",
    "answer": "Gap `[-1..+2]` has width `3.0`; midpoint boundary at `x = +0.5` (`w = 1, b = -0.5`) achieves max margin **`γ = 1.5`**!",
    "hint": "Gap width / 2."
  },
  {
    "id": "perc14_faq_19_n_or_audit",
    "question": "Verify `w = [0.5, 0.5], b = -0.5` evaluates cleanly on `OR` gate `[0, 1, 1, 1]`.",
    "answer": "`-0.5 -> 0`, `0.0 -> 1`, `0.0 -> 1`, `+0.5 -> 1` -> `[0, 1, 1, 1]`.",
    "hint": "Exact truth-table audit."
  },
  {
    "id": "perc14_faq_20_n_strict_and_int",
    "question": "Find valid integer `[w_1, w_2, b]` separating strictly ALL `4` points of **`AND`** with **non-zero safety margin `> 0`** on every corner!",
    "answer": "`w = [2, 2], b = -3` gives `[-3, -1, -1, +1]` (`zero corners touch z=0! min |z|=1`).",
    "hint": "Strict integer margin solution."
  },
  {
    "id": "perc14_faq_21_n_angle_30_deg",
    "question": "Compute `w · x` cosine angle between normals `w_A = [1, sqrt(3)]` and `w_B = [sqrt(3), 1]`.",
    "answer": "`cos θ = (sqrt(3)+sqrt(3)) / (2 * 2) = sqrt(3)/2 -> θ = 30°`.",
    "hint": "Normal vector angle."
  },
  {
    "id": "perc14_faq_22_n_r_aug_calc",
    "question": "What is the Euclidean norm `R` of `x_aug = [1, 3, 4]` in Novikoff homogeneous coordinates?",
    "answer": "`sqrt(1^2 + 3^2 + 4^2) = sqrt(26) ~= 5.099` (`never omit x_0^2 = 1!` when `b` learns dynamically!).",
    "hint": "Augmented norm includes `1`."
  },
  {
    "id": "perc14_faq_23_n_already_correct_trap",
    "question": "Compute updated weight for Bipolar sample `x = [-1, 2], y = -1`, current `w = [1, -1], b = 0`, `η = 0.5` (`if update formula is w += η*y*x`).",
    "answer": "`z = -1 - 2 = -3 < 0` (`same sign as y = -1` -> **CORRECT!! ZERO update (`w=[1, -1], b=0`)!**).",
    "hint": "Wait: ALWAYS test whether it's a MISTAKE first before blindly adding `η*y*x`!"
  },
  {
    "id": "perc14_faq_24_n_mistake_check_first",
    "question": "Ooh—catch that trap above! Why did `y = -1, z = -3` trigger ZERO update cleanly?",
    "answer": "Because `y * z = (-1)*(-3) = +3 > 0` (`correct prediction -1!`)—always check `mistake` FIRST before updating!",
    "hint": "Classic exam speed-trap safeguard."
  },
  {
    "id": "perc14_faq_25_n_golden_habit",
    "question": "State the single best habit across ALL numerical Perceptron exercises.",
    "answer": "Check `(1) Exact mistake vs correct first`, `(2) Target minus Output sign`, and `(3) Checksum Δz / Euclidean ||w||`!",
    "hint": "Stops 99% of manual exam blunders."
  }
];

export default questions;
