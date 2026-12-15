const questions = [
  {
    "id": "perc12_faq_1_s1_trace",
    "question": "In Worked Example 1 (`w=[0.6,-0.8,0.5], b=-0.3`), why did `S1=[2, 0.5, 1]` classify `1` cleanly?",
    "answer": "`0.6(2) - 0.8(0.5) + 0.5(1) - 0.3 = 1.2 - 0.4 + 0.5 - 0.3 = +1.0 >= 0` -> Class `1`.",
    "hint": "Clear positive weighted score."
  },
  {
    "id": "perc12_faq_2_s2_trace",
    "question": "Why did `S2=[1, 2, 1]` drop below `0` cleanly (`Class 0`)?",
    "answer": "Strong inhibitory term `-0.8(2) = -1.6` pulled score down to `-0.8 < 0`.",
    "hint": "Negative second weight dominates."
  },
  {
    "id": "perc12_faq_3_s3_boundary_hit",
    "question": "What special boundary property did `S3=[1, 1, 1]` exhibit?",
    "answer": "`0.6 - 0.8 + 0.5 - 0.3 = 0.0` — sits **strictly on the boundary plane** (`signed distance = 0.000`).",
    "hint": "Exact hyperplane solution."
  },
  {
    "id": "perc12_faq_4_s3_closed_class1",
    "question": "Under standard closed convention (`z >= 0`), how does `S3` (`z = 0.0`) classify?",
    "answer": "Outputs **`1`** (or `+1` in bipolar).",
    "hint": "Closed inequality threshold."
  },
  {
    "id": "perc12_faq_5_norm_calc_ex1",
    "question": "Compute `||w||_2` for `w = [0.6, -0.8, 0.5]` step by step.",
    "answer": "`sqrt(0.6^2 + (-0.8)^2 + 0.5^2) = sqrt(0.36 + 0.64 + 0.25) = sqrt(1.25) ~= 1.1180`.",
    "hint": "Sum of squares -> square root."
  },
  {
    "id": "perc12_faq_6_s4_origin_check",
    "question": "Why MUST we verify `S4=[0,0,0]` evaluates to `-0.3` (`= b`)?",
    "answer": "Any zero input immediately tests whether your bias sign `+ b` was applied cleanly without flipping sign!",
    "hint": "Origin sanity check = `b`."
  },
  {
    "id": "perc12_faq_7_bias_flip_effect",
    "question": "Suppose `b` changed from `-0.3` to `+0.3` (`keeping w fixed`). Which of `S1..S4` flip class?",
    "answer": "`S4` (`-0.3 -> +0.3`) flips `0 -> 1`; `S2` (`-0.8 -> -0.2`) stays `0`; `S1` & `S3` stay `1`!",
    "hint": "`z` shifts universally by `+0.6`."
  },
  {
    "id": "perc12_faq_8_ex1_threshold_form",
    "question": "Convert Worked Example 1 (`sum >= 0` with `b = -0.3`) into threshold notation (`w·x >= theta`).",
    "answer": "`0.6 x_1 - 0.8 x_2 + 0.5 x_3 >= +0.3` (`threshold theta = -b = +0.3`).",
    "hint": "Negate bias to get threshold."
  },
  {
    "id": "perc12_faq_9_ex1_aug_verify",
    "question": "Evaluate `w_aug · x_aug` on `S1`: `w_aug = [-0.3, 0.6, -0.8, 0.5]`, `x_aug = [1, 2, 0.5, 1]`.",
    "answer": "`-0.3(1) + 1.2 - 0.4 + 0.5 = +1.0` (`exact match!`).",
    "hint": "Homogeneous convention verification."
  },
  {
    "id": "perc12_faq_10_further_from_plane",
    "question": "Between `S1` (`dist = +0.894`) and `S2` (`dist = -0.716`), which point lies **further away** from the decision plane?",
    "answer": "**`S1`** (`0.894 > 0.716`), even though on opposite sides!",
    "hint": "Compare absolute distance magnitudes."
  },
  {
    "id": "perc12_faq_11_float_eps_tie_trap",
    "question": "If floating-point rounding produces `z = -1e-16` instead of exact `0.0` for `S3`, what quirk occurs on `z >= 0`?",
    "answer": "`-1e-16 >= 0` evaluates **`False -> 0`**! Always round carefully or inspect near-zero margins when auditing boundary hits!",
    "hint": "Float precision affects exact `0` ties."
  },
  {
    "id": "perc12_faq_12_grad_wrt_w_is_x",
    "question": "What weight vector change turns `S2=[1, 2, 1]` from `-0.8` upward toward `0` **fastest** (`direction of steepest ascent in z`)?",
    "answer": "Push `w` along positive direction of `x_S2 = [1, 2, 1]` (`gradient of z wrt w is literally x!` -> exactly why Perceptron adds `+η x` when `e=+1`!).",
    "hint": "Links classification directly to weight update!"
  },
  {
    "id": "perc12_faq_13_negate_x2_check",
    "question": "Check what happens if we negate feature `x_2` (`using x_2' = -x_2`) while keeping weights fixed: which signs flip?",
    "answer": "`S2` becomes `[1, -2, 1] -> z = 0.6 + 1.6 + 0.5 - 0.3 = +2.4 -> 1`! Always verify feature polarity conventions!",
    "hint": "Sign inversion test."
  },
  {
    "id": "perc12_faq_14_numpy_matmul_speed",
    "question": "In NumPy, why is `X @ w + b` cleaner and vastly faster than a nested Python `for` loop across `100,000` samples?",
    "answer": "Uses C-backed BLAS vectorization (`hundreds of times faster`) with identical exact floating-point math.",
    "hint": "BLAS vectorized inference."
  },
  {
    "id": "perc12_faq_15_shape_1d_vs_2d",
    "question": "What happens if `X` is passed as 1D vector `(3,)` vs 2D matrix `(1, 3)` into `X @ w + b`?",
    "answer": "`(3,) @ (3,)` returns scalar `z`; `(1, 3) @ (3,)` returns 1D array `[z]`—always watch array shapes!",
    "hint": "Check 1D vs 2D output shapes."
  },
  {
    "id": "perc12_faq_16_single_feature_hit",
    "question": "Evaluate `S_new = [0.5, 0.0, 0.0]`: does it pass threshold `0.3` (`0.6 * 0.5 - 0.3`)?",
    "answer": "`0.3 - 0.3 = 0.0 >= 0` -> YES (`exact hit -> 1`)!",
    "hint": "Single-feature contribution reaches threshold."
  },
  {
    "id": "perc12_faq_17_w2_double_check",
    "question": "If `w_2` doubles from `-0.8` to `-1.6` (`while w_1, w_3, b stay constant`), re-evaluate `S1 = [2, 0.5, 1]`.",
    "answer": "`1.2 - 1.6(0.5) + 0.5 - 0.3 = 1.2 - 0.8 + 0.5 - 0.3 = +0.6` (`stays Class 1, though margin shrinks!`).",
    "hint": "Recompute affected product cleanly."
  },
  {
    "id": "perc12_faq_18_ex1_ops_count",
    "question": "How many multiply-accumulate operations does a `100`-feature Perceptron perform per sample forward pass?",
    "answer": "`100` multiplications + `100` additions (`including + b`) = **`O(d)` linear time**.",
    "hint": "Ultra-fast inference."
  },
  {
    "id": "perc12_faq_19_sigmoid_at_s3",
    "question": "What probability would `sigmoid(z)` assign to boundary point `S3` (`z = 0.0`)?",
    "answer": "`1 / (1 + exp(0)) = 0.50` (`exact 50/50 boundary indifference!`).",
    "hint": "Boundary `z = 0` = `50%` sigmoid odds."
  },
  {
    "id": "perc12_faq_20_sigmoid_s1_s2",
    "question": "And what probability would `sigmoid(z)` give `S1` (`z = +1.0`) vs `S2` (`z = -0.8`) roughly?",
    "answer": "`sigmoid(1.0) ~= 0.731`; `sigmoid(-0.8) ~= 0.310`.",
    "hint": "Monotonic probability mapping."
  },
  {
    "id": "perc12_faq_21_sig_05_equiv_step0",
    "question": "Notice `(0.731 > 0.5)` and `(0.310 < 0.5)`: why does `sigmoid(z) >= 0.5` match `Step(z)` identically?",
    "answer": "Because `1 / (1 + e^-z) >= 0.5` holds algebraically iff `e^-z <= 1`, which holds iff `z >= 0`!",
    "hint": "Exact threshold equivalence at `0.5`!"
  },
  {
    "id": "perc12_faq_22_affine_not_homogeneous_in_x",
    "question": "If all features of `S1` are scaled cleanly by `0.5` (`[1.0, 0.25, 0.5]`), does `z` drop strictly to `0.5 * z(S1) = +0.5`?",
    "answer": "**NO!!** Because bias `b = -0.3` does NOT multiply by `0.5`! Exact value: `0.5*(1.3) - 0.3 = +0.35`, NOT `+0.50`!",
    "hint": "Affine (`+ b`) breaks homogeneity when scaling inputs `x`!"
  },
  {
    "id": "perc12_faq_23_scale_x_bias_trap",
    "question": "Verify `S4=[0, 0, 0]` scaled by `100`: `100 * 0 = 0` gives identical `z = -0.3`—why?",
    "answer": "Scaling `0` stays `0`, whereas scaling nonzero points mixes `c * (w·x)` with unchanged `+ b`.",
    "hint": "Bias shifts affine plane off-origin."
  },
  {
    "id": "perc12_faq_24_sklearn_coef_intercept",
    "question": "How do you inspect the learned weights & bias inside a fitted scikit-learn `Perceptron` object `clf`?",
    "answer": "`w = clf.coef_[0]` and `b = clf.intercept_[0]` (`binary shape (1, d)` and `(1,)`).",
    "hint": "Exact scikit-learn attribute access."
  },
  {
    "id": "perc12_faq_25_ex1_exam_checklist",
    "question": "State the 3-step checklist to avoid mistakes in forward Perceptron exam questions.",
    "answer": "1) Compute `w·x` carefully (`watch minus signs!`); 2) Add `+ b` cleanly (`NEVER flip sign!`); 3) Compare `z >= 0` (`and divide by ||w|| if distance requested`).",
    "hint": "Foolproof exam checklist."
  }
];

export default questions;
