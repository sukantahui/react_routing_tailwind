const questions = [
  {
    "id": "reg4_faq_1_interp_vs_extrap",
    "question": "Distinguish **Interpolation** vs. **Extrapolation** in regression prediction.",
    "answer": "Interpolation predicts within `[x_min, x_max]` observed in training; Extrapolation predicts outside those boundaries.",
    "hint": "Inside domain vs outside domain."
  },
  {
    "id": "reg4_faq_2_poly_extrap_blowup",
    "question": "Why does extrapolating a fitted Degree-5 polynomial just slightly past `x_max` often blow up wildly?",
    "answer": "Term `w_5 * x^5` scales at power 5 (`10^5 = 100,000`), amplifying tiny training noise variance in `w_5` astronomically!",
    "hint": "Highest monomial dominates tails."
  },
  {
    "id": "reg4_faq_3_fit_transform_1_row_bug",
    "question": "What happens if you accidentally call `.fit_transform(X_test)` on a **single sample** `X_test.shape == (1, d)`?",
    "answer": "`mean = x`, subtracting `mean` sets every feature identically to `0.0` (`returning constant intercept prediction everywhere!`).",
    "hint": "Worst silent inference bug."
  },
  {
    "id": "reg4_faq_4_pipeline_prevents_bugs",
    "question": "How does wrapping transformations inside a scikit-learn `Pipeline` prevent scaler leakage & mismatches automatically?",
    "answer": "Calling `pipe.predict(X_new)` calls `.transform()` (`locked train stats`) on every intermediate step strictly in exact training order.",
    "hint": "One atomic serialized artifact."
  },
  {
    "id": "reg4_faq_5_natural_spline_tails",
    "question": "How do **Natural Cubic Splines** avoid polynomial tail explosions when predicting slightly outside `[x_min, x_max]`?",
    "answer": "Enforce `2nd derivative == 0` outside the leftmost and rightmost knots, making extrapolation **strictly straight/linear** instead of cubic/quartic!",
    "hint": "Linear outer tail boundary condition."
  },
  {
    "id": "reg4_faq_6_horner_eval",
    "question": "How fast does **Horner's Method** evaluate `w_0 + w_1 x + ... + w_d x^d` for scalar `x`?",
    "answer": "`O(d)` additions and multiplications cleanly (`w_0 + x*(w_1 + x*(w_2 + ...))`) without overflowing separate power buffers.",
    "hint": "Standard numerical evaluation rule."
  },
  {
    "id": "reg4_faq_7_var_flare_x2d",
    "question": "How does prediction uncertainty variance `Var(y_hat)` scale with input radius outside training data for degree `d`?",
    "answer": "Proportional to `x^(2d)` (`twice polynomial degree!`) — confidence bands flare dramatically outward past `[x_min, x_max]`!",
    "hint": "Flaring prediction bands outside data."
  },
  {
    "id": "reg4_faq_8_ood_guardrail_check",
    "question": "What simple **OOD Guardrail** should live APIs run before serving polynomial regression forecasts?",
    "answer": "Check `if x_new < x_train_min or x_new > x_train_max`: emit Out-of-Distribution confidence warning / clamp or fall back cleanly!",
    "hint": "Domain boundary monitoring."
  },
  {
    "id": "reg4_faq_9_ridge_calms_edges_partially",
    "question": "Can **Ridge regularization (`λ > 0`)** calm polynomial edge extrapolation compared to OLS?",
    "answer": "Slightly—by shrinking `|w_d|` closer to zero (`often dramatically taming Runge spikes`), yet `x^d` will STILL overtake linear growth for very large `x`!",
    "hint": "Helps moderately near edges; doesn't fix far `x -> inf`."
  },
  {
    "id": "reg4_faq_10_poly_negative_counts",
    "question": "Suppose `y` represents positive counts (`website clicks`). Can a fitted Degree-2 curve predict **negative `-40` clicks**?",
    "answer": "**Yes** (`unconstrained polynomial extends endlessly below 0`). Clip non-negative physical outputs or model `log(y)` / Poisson GLM!",
    "hint": "Domain positivity check."
  },
  {
    "id": "reg4_faq_11_col_order_schema",
    "question": "If `PolynomialFeatures` runs BEFORE saving `pipe`, what happens if incoming query column order swaps `[x_2, x_1]`?",
    "answer": "Multipliers apply swapped weights to wrong columns (`w_1 * x_2 + ...`), silently corrupting every prediction (`enforce schema/column name checks!`).",
    "hint": "Strict schema validation required."
  },
  {
    "id": "reg4_faq_12_trees_plateau_vs_poly",
    "question": "Compare predicting with **`d = 2` Polynomial** vs **`Decision Tree / Random Forest`** beyond `x_max`!",
    "answer": "Tree ensembles predict **flat constant `y`** (`highest training leaf plateau`), whereas quadratic polynomials climb/drop forever (`choose behavior wisely for your physics!`).",
    "hint": "Trees plateau flat; polynomials shoot off polynomially."
  },
  {
    "id": "reg4_faq_13_horner_calc_check",
    "question": "Evaluate prediction at `x_new = -2.0` cleanly using Horner's Rule for `1.0 + 3.0 x - 0.5 x^2 + 0.25 x^3`.",
    "answer": "`1.0 + (-2)*(3.0 + (-2)*(-0.5 + (-2)*0.25)) = 1 - 2*(3 - 2*(-1)) = 1 - 2*(5) = -9.0`.",
    "hint": "Clean nested arithmetic."
  },
  {
    "id": "reg4_faq_14_direct_sub_check",
    "question": "Verify direct substitution on that same point (`x = -2.0`): `1 - 6 - 0.5(4) + 0.25(-8)`.",
    "answer": "`1 - 6 - 2 - 2 = -9.0` (exact match!).",
    "hint": "Confirmed."
  },
  {
    "id": "reg4_faq_15_persist_imputer_too",
    "question": "Why must **Missing Value Imputation** (`SimpleImputer`) ALSO store training medians inside the `Pipeline`?",
    "answer": "Same reason as `StandardScaler`—computing test medians on 1 query row with `NaN` fails with undefined empty median!",
    "hint": "Persist imputer + scaler + poly together."
  },
  {
    "id": "reg4_faq_16_fourier_repeats_safely",
    "question": "When forecasting seasonal cycles (`daily electricity load across 365 days`) beyond Year 1, why use `[sin, cos]` Fourier terms instead of Degree-8 polynomials?",
    "answer": "Periodic waves repeat identically across years forever; polynomials diverge cleanly off to infinity on Day 366!",
    "hint": "Fourier handles repeating time cycles."
  },
  {
    "id": "reg4_faq_17_jensens_smearing_trap",
    "question": "Wait: What if you log-transform positive target `z = log(y)` during fitting (`y_hat_z = Poly(x)`), then predict `y_hat = exp(y_hat_z)`? Watch the subtle bias trap!",
    "answer": "By **Jensen's Inequality**, `E[exp(z)] > exp(E[z])`! Multiply by smearing factor `mean(exp(residuals))` (`Duan's smearing`) or accept slight median vs mean distinction!",
    "hint": "Log-target back-transform smearing trap."
  },
  {
    "id": "reg4_faq_18_hidden_multid_extrap",
    "question": "Can multivariate polynomial features predict accurately at `(x_1=0.5, x_2=0.5)` even if individual bounds `[0..1, 0..1]` hold, yet `[0.5, 0.5]` sits inside an **empty corner** never seen (`x_1 & x_2 negatively correlated in train`)?",
    "answer": "That hidden sparse pocket is **hidden extrapolation** inside multi-dimensional bounding box! Use convex hull / Mahalanobis distance `x^T Sigma^-1 x` to detect multi-D OOD!",
    "hint": "Bounding box passes even in hidden 2D corners!"
  },
  {
    "id": "reg4_faq_19_leverage_ood_detector",
    "question": "What exact Mahalanobis / Leverage metric measures how far multivariate query `x_new` sits out-of-distribution?",
    "answer": "**Hat Matrix Leverage `h_new = phi(x_new)^T (Phi^T Phi)^-1 phi(x_new)`** (`directly proportional to prediction variance!`).",
    "hint": "Quantitative OOD leverage detector."
  },
  {
    "id": "reg4_faq_20_coeff_order_trap",
    "question": "If `np.poly1d` (`w = [a, b, c]` highest power FIRST!) vs Vandermonde (`[1, x, x^2]` lowest power FIRST!) mix conventions, what bug occurs?",
    "answer": "Reversed coefficient arrays flip `w_0` into `w_d` (`evaluate completely opposite functions!`). Always verify power order convention!",
    "hint": "Check ascending `[1, x, x^2]` vs `np.polyval` descending!"
  },
  {
    "id": "reg4_faq_21_undefined",
    "question": "Verify `np.polyval` vs `sklearn` ordering: `PolynomialFeatures` outputs **ascending powers `[1, x, x^2]`**, whereas `np.polyval([a, b, c], x)` reads **descending `[x^2, x, 1]`**!",
    "answer": "Exact convention distinction to avoid subtle code bugs.",
    "hint": "polyval_desc_vs_sklearn_asc"
  },
  {
    "id": "reg4_faq_22_iot_fast_inference",
    "question": "Why does low prediction **latency (`O(d)` dot product)** make trained Polynomial Regression ultra-popular inside embedded IoT microcontrollers?",
    "answer": "Needs zero tree traversals or large matrix buffers—just `5-15` float multiplies for microsecond sensor calibration!",
    "hint": "Fast O(P) edge inference."
  },
  {
    "id": "reg4_faq_23_ridge_ols_same_inference",
    "question": "Does a polynomial prediction depend on whether weights came from OLS vs Ridge once `w_hat` is frozen?",
    "answer": "No—inference uses identical dot product `phi(x_new) @ w_hat + b` regardless of how `w_hat` was trained!",
    "hint": "Identical fast linear evaluation at test time."
  },
  {
    "id": "reg4_faq_24_edge_stress_test",
    "question": "If `Training R^2 = 0.99` and `Test Interpolation R^2 = 0.98`, should you still verify edge extrapolation before shipping?",
    "answer": "**Always**—stress-test predictions cleanly `±20%` beyond `[x_min, x_max]` to inspect curve behavior near domain borders.",
    "hint": "Test border slopes explicitly."
  },
  {
    "id": "reg4_faq_25_poly_pred_golden_rule",
    "question": "State the 3-step golden rule for safe Polynomial Prediction in one sentence.",
    "answer": "Predict inside training bounds cleanly via serialized `Pipeline.predict`, guard against OOD extrapolation flares, and prefer regularized/spline tails near edges.",
    "hint": "Pipeline + OOD guard + damped tails."
  }
];

export default questions;
