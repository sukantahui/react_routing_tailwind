const questions = [
  {
    "id": "reg2_faq_1_max_d_minus_1_bends",
    "question": "How many local bends/turning points can a univariate degree-`d` polynomial have at most?",
    "answer": "At most **`d - 1`** (`where derivative vanishes: dy/dx = 0 has degree d - 1`).",
    "hint": "Derivative drops degree by 1."
  },
  {
    "id": "reg2_faq_2_nested_train_monotonic",
    "question": "Why does increasing degree `d` ALWAYS lower or preserve Training MSE on fixed samples?",
    "answer": "Degree `d` models strictly **contain** all lower degree `d - 1` models cleanly (`nested model family setting higher weights = 0`).",
    "hint": "Nested hypotheses monotonic on train."
  },
  {
    "id": "reg2_faq_3_d_19_exact_interp",
    "question": "With `n = 20` distinct points `(x_i, y_i)`, which minimum degree hits `Train MSE == 0.000`?",
    "answer": "**`d = 19`** (`n - 1`).",
    "hint": "Exact Vandermonde square matrix solve."
  },
  {
    "id": "reg2_faq_4_bias_var_vs_d",
    "question": "Describe how **Bias^2** and **Variance** behave separately as polynomial degree `d` climbs from `1 -> 12`.",
    "answer": "`Bias^2` **decreases** smoothly (`better curve fit`); `Variance` **increases** sharply (`sensitivity to sampling jitter`).",
    "hint": "Inverse U-curve components."
  },
  {
    "id": "reg2_faq_5_underfit_val_curve",
    "question": "What is the **Validation Curve diagnostic** for an **Underfit** degree `d`?",
    "answer": "BOTH Training Error and Validation Error sit **high and close together** (`extra data won't help without higher d!`).",
    "hint": "High train + high val = high bias."
  },
  {
    "id": "reg2_faq_6_overfit_val_curve",
    "question": "What is the **Validation Curve diagnostic** for an **Overfit** high degree `d`?",
    "answer": "Training Error is **near zero** while Validation Error sits **vastly higher** (`wide train-val generalization gap`).",
    "hint": "Tiny train + huge val = high variance."
  },
  {
    "id": "reg2_faq_7_cv_beats_adj_r2",
    "question": "Why shouldn't you use Training **Adjusted `R^2`** as your sole safeguard above `d = 8` (`better than raw R^2, yet`)?",
    "answer": "Adjusted `R^2` helps linearly, yet still underestimates non-linear Variance explosions compared directly against **k-fold Cross-Validation MSE**!",
    "hint": "Empirical CV beats asymptotic formulas."
  },
  {
    "id": "reg2_faq_8_one_se_rule",
    "question": "State the **One-Standard-Error (1-SE) Rule** cleanly when selecting degree `d*`.",
    "answer": "Choose the **simplest (lowest degree) model** whose cross-validated mean error falls within **1 standard error** of the best observed CV minimum.",
    "hint": "Favors simpler parsimony safely."
  },
  {
    "id": "reg2_faq_9_ridge_on_best_d",
    "question": "Suppose `d = 5` wins `k-fold CV`, yet has unstable `||w|| = 400`. Should you blindly deploy unregularized `d = 5`?",
    "answer": "No—compare `d = 5 + Ridge` (`often lowers CV error AND cuts coefficient norm from 400 -> 5!`).",
    "hint": "Regularization stabilizes optimal degree."
  },
  {
    "id": "reg2_faq_10_cubic_extrapolation_warning",
    "question": "What happens if `d = 3` is fit cleanly ONLY inside `[0, 10]` and queried at `x = 18`?",
    "answer": "Cubic term `w_3 * 18^3 = 5,832 * w_3` dominates extrapolation, frequently swinging wildly far outside physical expectations!",
    "hint": "Cubic extrapolation explodes fast."
  },
  {
    "id": "reg2_faq_11_more_data_doesnt_fix_bias",
    "question": "True or False: 'Adding 10,000 more training samples fixes an underfitting `d = 1` line on a parabolic curve.'",
    "answer": "**False!!** More data lowers Variance (`vertical variance gap`), NEVER fixes **High Bias** (`curved data vs straight line still stays crooked forever!`).",
    "hint": "Fix High Bias by raising capacity (`d`), not adding rows!"
  },
  {
    "id": "reg2_faq_12_more_data_fixes_variance",
    "question": "Conversely, does adding 10x more training rows help rescue a **High-Variance (`d = 6`)** polynomial?",
    "answer": "**YES!** Massive sample volume pins down loose wiggly coefficients tightly across `[a, b]`, shrinking Variance dramatically!",
    "hint": "More rows fight High Variance."
  },
  {
    "id": "reg2_faq_13_np_polyfit_rankwarning",
    "question": "In `np.polyfit(x, y, deg)`, what `RankWarning` alert appears when degree `deg` approaches `len(x)` or collinearity?",
    "answer": "`RankWarning: Polyfit may be poorly conditioned` (`signaling redundant/extreme power conditioning`).",
    "hint": "Signals degree too high for data spread."
  },
  {
    "id": "reg2_faq_14_eff_dof_ridge",
    "question": "Check how effective degrees of freedom drop when adding Ridge penalty `λ`: does a Degree-`10` Ridge polynomial still equal `10` full degrees of freedom?",
    "answer": "**No!** Effective degrees of freedom `sum(s_i^2 / (s_i^2 + λ))` drops cleanly continuously (`e.g. down to ~3.5`), matching smooth moderation!",
    "hint": "Continuous complexity control via `λ`."
  },
  {
    "id": "reg2_faq_15_gibbs_ringing_step",
    "question": "What if true underlying data is a **step function (`Heaviside jump`)**: can raising `d = 2 -> d = 20` approximate a sharp step cleanly without overshoot?",
    "answer": "No (`Gibbs phenomenon`): high-degree polynomials ring violently (`overshoot ripples ~9%`) near step discontinuities!",
    "hint": "Polynomials ring badly at sharp jumps (`use Trees`)."
  },
  {
    "id": "reg2_faq_16_aic_bic_vs_cv",
    "question": "Compare picking `d` via **AIC / BIC** vs **10-Fold CV** cleanly.",
    "answer": "`BIC` penalizes parameter count stronger (`ln(n)*k` vs `2*k` in `AIC`), selecting conservative smaller `d`; 10-Fold CV directly measures empirical out-of-sample error without Gaussian noise assumptions!",
    "hint": "CV stays assumption-free empirically."
  },
  {
    "id": "reg2_faq_17_multiv_d2_to_d5_surge",
    "question": "If 2D features `[x_1, x_2]` grow from `d = 2` (`5` non-bias feat) to `d = 5` (`20` non-bias feat), by what factor did parameter count increase?",
    "answer": "**`4x`** (`from 5 -> 20 features`—and for `n = 10` features, `d = 2 -> 5` jumps `65 -> 3,002` features (`46x`!)).",
    "hint": "Multivariate feature count surges rapidly."
  },
  {
    "id": "reg2_faq_18_sample_variance_visual",
    "question": "Can two **different** training sets from `y = sin(x) + noise` give wildly rotated `d = 10` curves?",
    "answer": "**Yes!** High Variance literally means curve coefficients jump drastically from sample draw to sample draw.",
    "hint": "Variance = sensitivity to training sample draw."
  },
  {
    "id": "reg2_faq_19_high_d_chases_outliers",
    "question": "Check: What happens cleanly when **`d = 1` (`no hidden bending`)** meets `500` outliers vs `d = 9`?",
    "answer": "Neither is outlier-proof under MSE (`squared error`), yet `d = 9` will **bend violently directly through isolated single outliers** (`whereas d=1 barely tilts slightly!`).",
    "hint": "High degree chases individual outliers violently!"
  },
  {
    "id": "reg2_faq_20_alternating_large_weights",
    "question": "Why does plotting `||w||_2` alongside `d = 1..10` show huge exponential jumps right at the overfit boundary?",
    "answer": "High opposing positive & negative coefficients (`e.g. +8,000 x^7 - 7,950 x^6`) cancel near training points while blowing up wildly everywhere between!",
    "hint": "Alternating large weights signal severe cancellation overfitting."
  },
  {
    "id": "reg2_faq_21_never_tune_d_on_test",
    "question": "Should hyperparameter `d` be tuned inside the **Outer Cross-Validation loop** or on the **Final Held-Out Test Set**?",
    "answer": "Strictly inside **Training Cross-Validation / Validation Split**; evaluating 10 degrees on `X_test` leaks test feedback and invalidates unbiased generalization metrics!",
    "hint": "Lock `X_test` completely."
  },
  {
    "id": "reg2_faq_22_conic_sections_d2",
    "question": "In a 2-variable classification boundary (`PolynomialFeatures(d) -> LogisticRegression`), what boundary shape does `d = 2` allow?",
    "answer": "All **Conic Sections**: circles, ellipses, parabolas, and two-branch hyperbolas (`solves XOR cleanly!`).",
    "hint": "Quadratics create full conic boundaries."
  },
  {
    "id": "reg2_faq_23_d1_flat_cls",
    "question": "Wait: What boundary shape does `d = 1` allow in classification?",
    "answer": "Strictly flat linear half-space lines/hyperplanes only.",
    "hint": "Linear boundary only."
  },
  {
    "id": "reg2_faq_24_d1_wins_cv_clean",
    "question": "If `CV MSE` rises monotonically cleanly right from **`d = 1 -> d = 2 -> d = 3 -> d = 4`**, which degree is optimal?",
    "answer": "**`d = 1` (Pure Straight Linear Model!)** — don't add unnecessary curves when linear already generalizes best!",
    "hint": "Accept linear when `d = 1` wins CV!"
  },
  {
    "id": "reg2_faq_25_degree_bias_var_summary",
    "question": "In one sentence, explain why tuning polynomial degree `d` is the textbook showcase of **Bias vs. Variance**.",
    "answer": "Raising `d` trades smooth approximation Bias against estimation Variance—moving smoothly from flat rigid lines (`underfit`) through optimal CV curves into wiggly noise memorization (`overfit`).",
    "hint": "Exact textbook Bias-Variance continuum."
  }
];

export default questions;
