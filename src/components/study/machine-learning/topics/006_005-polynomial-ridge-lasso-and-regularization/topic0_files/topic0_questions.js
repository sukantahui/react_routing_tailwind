const questions = [
  {
    "id": "reg0_faq_1_linear_in_weights",
    "question": "Why is Polynomial Regression mathematically still classified as Linear Regression?",
    "answer": "Because predicted output `y_hat` stays strictly affine-linear in unknown coefficients `w` (`y_hat = Φ w`), producing a single global convex MSE optimum.",
    "hint": "Linear in weights, curved in features."
  },
  {
    "id": "reg0_faq_2_residual_arch_clue",
    "question": "What visual clue on a **residual plot (`y - y_hat` vs `x`)** immediately flags you need Quadratic (`d=2`) terms?",
    "answer": "Residuals show a clear curved **U-shape or inverted arch** instead of random mean-zero scatter around `0`.",
    "hint": "Curved residual arch -> raise degree."
  },
  {
    "id": "reg0_faq_3_year_conditioning_bug",
    "question": "What happens numerically if you fit Degree 4 on raw `Year = [2015..2025]` without centering?",
    "answer": "Columns range from `1` up to `2025^4 ~= 1.68e13`, driving matrix condition number past `float64` limits and producing wildly wrong OLS weights!",
    "hint": "Huge condition number breaks precision."
  },
  {
    "id": "reg0_faq_4_vandermonde_name",
    "question": "Name the design matrix holding `[1, x, x^2, ..., x^d]` for 1D inputs.",
    "answer": "A **Vandermonde Matrix**.",
    "hint": "Classic polynomial basis matrix."
  },
  {
    "id": "reg0_faq_5_runges_phenomenon",
    "question": "What happens to **Runge's Phenomenon** when raising degree `d -> n - 1` evenly across `[a, b]`?",
    "answer": "Polynomial interpolates all points (`0` train error) while oscillating violently near the left & right boundaries (`terrible test error!`).",
    "hint": "Wild edge oscillation."
  },
  {
    "id": "reg0_faq_6_svd_beats_normal_eq",
    "question": "Why is solving `np.linalg.lstsq` (`SVD/QR`) numerically vastly superior to `np.linalg.inv(Phi.T @ Phi) @ Phi.T @ y`?",
    "answer": "Forming `Phi.T @ Phi` **squares** the condition number (`cond(Phi)^2`), losing double the significant floating-point digits on correlated powers!",
    "hint": "Avoid squaring condition number!"
  },
  {
    "id": "reg0_faq_7_extrapolation_danger",
    "question": "Contrast **Interpolation** (`0` error inside training bounds) vs. **Extrapolation** (`x` far outside `[x_min, x_max]`) for high-degree polynomials.",
    "answer": "Beyond endpoints, dominant highest-power term `w_d x^d` grows explosively toward `±infinity`, wrecking long-horizon forecasts!",
    "hint": "Explosive tail risk outside domain."
  },
  {
    "id": "reg0_faq_8_multivariate_cross_term",
    "question": "Can Polynomial Regression capture **interactions (`synergies`) between two different features `x_1` and `x_2`**?",
    "answer": "**Yes!** Multivariate degree-2 generates cross-term **`x_1 * x_2`** alongside `x_1^2` and `x_2^2`.",
    "hint": "Includes bilinear feature interactions."
  },
  {
    "id": "reg0_faq_9_train_r2_always_rises",
    "question": "Suppose `y = 3 + 2x + e` (strictly linear true process). Will `R^2_train` decrease or increase if you upgrade from Degree 1 -> Degree 5?",
    "answer": "`R^2_train` ALWAYS **increases or stays equal (`monotonic`)** (`extra powers just fit noise slightly!`), whereas **`R^2_test` / CV worsens**!",
    "hint": "Train fit never hurts; CV reveals overfit!"
  },
  {
    "id": "reg0_faq_10_centering_decorrelates_x_x2",
    "question": "What happens to bias `w_0` when raw input `x` is NOT centered vs centered?",
    "answer": "Changing `x -> x - mean(x)` shifts intercept `w_0` cleanly to predict mean outcome at center, orthogonalizing linear & quadratic powers (`x` vs `x^2`)!",
    "hint": "Zero-centering decorrelates `x` and `x^2`!"
  },
  {
    "id": "reg0_faq_11_orthogonal_polys",
    "question": "Why are **Orthogonal Polynomials (`Legendre / Chebyshev`)** sometimes used instead of raw `[x, x^2, x^3]`?",
    "answer": "In raw powers on `[0, 1]`, `x^3` and `x^4` correlate `> 0.99` (`extreme collinearity!`); orthogonal bases eliminate collinearity cleanly.",
    "hint": "Cures power-column collinearity."
  },
  {
    "id": "reg0_faq_12_kinematics_deg2",
    "question": "Give a real-world physical law natively matching exact Degree-2 Polynomial Regression.",
    "answer": "Projectile trajectory height `h(t) = h_0 + v_0 t - 0.5 g t^2` or vehicle stopping distance `~ v^2`.",
    "hint": "Constant acceleration quadratic kinematics."
  },
  {
    "id": "reg0_faq_13_splines_vs_high_poly",
    "question": "Compare **Polynomial Regression** vs. **Cubic Splines (`piecewise cubics`)** on wiggly curves spanning a wide domain.",
    "answer": "Splines join low-degree cubics smoothly at local knots without boundary oscillation, avoiding global Runge edge blowup!",
    "hint": "Local piecewise smoothness beats global degree 15."
  },
  {
    "id": "reg0_faq_14_poly_logreg_cls",
    "question": "Can Logistic Regression ALSO become a non-linear curved classifier using Polynomial Features?",
    "answer": "**YES!** Wrapping `PolynomialFeatures(2)` ahead of `LogisticRegression()` draws circular, elliptical, or hyperbolic decision boundaries!",
    "hint": "Powers linear classifiers cleanly (`circles, XOR`)."
  },
  {
    "id": "reg0_faq_15_poly_solves_xor",
    "question": "Notice that `PolynomialFeatures(2)` solves `XOR` for Logistic Regression OR Perceptron—which generated monomial solves it?",
    "answer": "Strictly the cross-term **`x_1 * x_2`**!",
    "hint": "Bilinear product isolates diagonal parity."
  },
  {
    "id": "reg0_faq_16_scale_after_poly",
    "question": "When building a scikit-learn Pipeline with PolynomialFeatures + StandardScaler + Ridge, in which order MUST `PolynomialFeatures` and `StandardScaler` sit?",
    "answer": "**Put `StandardScaler` AFTER `PolynomialFeatures`** (`or scale BEFORE AND AFTER!`) because `x^4` explodes scales dramatically compared to `x` (`unless already well scaled`).",
    "hint": "Scale expanded polynomial terms before regularization!"
  },
  {
    "id": "reg0_faq_17_include_bias_false_best",
    "question": "What happens if `include_bias=True` inside `PolynomialFeatures` gets passed BEFORE `StandardScaler()` + `Ridge()`?",
    "answer": "Column of `1`s stays constant (`std=0 -> replaced safely by 0/1 in sklearn`), whereas letting `LinearRegression/Ridge` handle `fit_intercept=True` cleanly avoids spurious bias regularization!",
    "hint": "Prefer `include_bias=False` + model `fit_intercept=True`!"
  },
  {
    "id": "reg0_faq_18_extrapolation_caution",
    "question": "Is it safe to extrapolate a fitted quadratic (`y = a x^2 + b x + c`) revenue curve linearly into the next decade?",
    "answer": "Only if real domain saturation limits don't bend it differently (`often real growth turns S-shaped logistic or plateaus, breaking parabolas past edges!`).",
    "hint": "Question physical curvature beyond bounds."
  },
  {
    "id": "reg0_faq_19_ridge_tames_poly",
    "question": "How does **Ridge regularization (`λ > 0`)** stabilize a Degree-10 polynomial without deleting all high powers manually?",
    "answer": "Penalizes `sum w_k^2` strongly so oscillating giant opposing powers (`+5000 x^9 - 4998 x^8`) shrink down smoothly into a calm gentle curve!",
    "hint": "Tames exploding oscillating weights cleanly."
  },
  {
    "id": "reg0_faq_20_ols_scale_equivariant",
    "question": "Verify: What happens to predictions if dataset inputs all double (`x' = 2x`) inside an OLS Degree-2 fit (`without regularization`)?",
    "answer": "Fit adjusts `w_1' = w_1 / 2` and `w_2' = w_2 / 4`, yielding **identical predictions**! (`Unregularized OLS is scale-equivariant—regularized Ridge/Lasso is NOT!`).",
    "hint": "OLS adjusts; Ridge/Lasso depends on input scales."
  },
  {
    "id": "reg0_faq_21_deg2_eval_calc",
    "question": "Check degree 2 evaluation: `w = [1.0, -2.0, 0.5]` (`[w_0, w_1, w_2]`), predict `y_hat` at `x = 4.0`.",
    "answer": "`1.0 - 2.0(4) + 0.5(16) = 1 - 8 + 8 = +1.0`.",
    "hint": "Clean direct substitution."
  },
  {
    "id": "reg0_faq_22_parabola_vertex_check",
    "question": "At what value of `x` does parabola `y = 0.5 x^2 - 2 x + 1` achieve its **minimum vertex** (`dy/dx = 0`)?",
    "answer": "`dy/dx = x - 2 = 0 -> x = +2.0` (`minimum y = 2 - 4 + 1 = -1.0`).",
    "hint": "Calculus vertex check."
  },
  {
    "id": "reg0_faq_23_cv_picks_degree",
    "question": "Why does **Cross-Validation (`k-fold CV`)** beat Training MSE completely when picking Polynomial Degree?",
    "answer": "Training MSE falls monotonically toward `0` as `d` rises (`rewards memorization`); CV MSE drops first (`reducing bias`) then shoots UP past `d*` (`catching overfitting`)!",
    "hint": "CV directly detects variance U-turn."
  },
  {
    "id": "reg0_faq_24_univ_d_plus_1_params",
    "question": "How many parameters does a univariate Degree-`d` polynomial regression (`1` raw feature) have including intercept?",
    "answer": "**`d + 1`** scalars (`w_0, w_1, ..., w_d`).",
    "hint": "Constant + `d` powers."
  },
  {
    "id": "reg0_faq_25_poly_summary_habit",
    "question": "Give the one-sentence golden summary of Polynomial Regression engineering.",
    "answer": "Add only the lowest smooth polynomial degree needed by domain curvature (`validate via CV`), scale expanded powers, and guard extremes with Ridge!",
    "hint": "Minimal CV degree + Scale + Ridge."
  }
];

export default questions;
