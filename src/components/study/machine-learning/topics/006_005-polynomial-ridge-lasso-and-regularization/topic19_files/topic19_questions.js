const questions = [
  {
    "id": "reg19_faq_1_double_scaling_rule",
    "question": "Why isn't `StandardScaler` placed ONLY BEFORE `PolynomialFeatures(3)` sufficient prior to Ridge/Lasso?",
    "answer": "Even on `Z ~ N(0, 1)` (`std = 1`), `Var(Z^2) = 2` and **`Var(Z^3) = 15`** (`std = 3.87`)—requiring a **second `StandardScaler` after `Poly`** so every monomial enters penalized equally!",
    "hint": "Double-scaling balances higher-power variances."
  },
  {
    "id": "reg19_faq_2_four_stage_pipe",
    "question": "Write the exact clean 4-stage `scikit-learn Pipeline` string for safe regularized polynomial regression.",
    "answer": "`make_pipeline(StandardScaler(), PolynomialFeatures(d, include_bias=False), StandardScaler(), RidgeCV(...))`.",
    "hint": "Zero-leakage double-scaled pipeline."
  },
  {
    "id": "reg19_faq_3_twin_fault_tolerance",
    "question": "Why is **ElasticNet** safer than **Lasso** when modeling industrial **redundant twin sensors (`T_1 ≈ T_2`)**?",
    "answer": "Lasso often zeroes `T_2` cleanly putting `100%` weight on `T_1` (`breaking if T_1 goes offline`); ElasticNet splits load ~evenly across BOTH twins for hardware fault tolerance!",
    "hint": "Fault-resilient grouping."
  },
  {
    "id": "reg19_faq_4_discover_x1_x2_lasso",
    "question": "Suppose `y = 5 * x_1 * x_2 + noise` (`inside 10 features expanded to Degree 2 -> 65 monomials!`). Which model cleanly highlights `x_1 * x_2` automatically?",
    "answer": "**`LassoCV` (or `ElasticNetCV`) on post-poly scaled features**—pruning ~`60+` spurious monomials to `0.0` while surfacing `x_1*x_2`!",
    "hint": "Automated interaction discovery."
  },
  {
    "id": "reg19_faq_5_fix_lasso_conv_warn",
    "question": "Your colleague skips `StandardScaler`, runs `Lasso(alpha=0.1)` on mixed `age/income` + `PolynomialFeatures(4)`, and gets `ConvergenceWarning`. Diagnose BOTH errors!",
    "answer": "Unscaled `income^4 ~ 10^20` blows up Coordinate Descent conditioning AND `max_iter=1000` stalls (`fix cleanly by double-scaling + LassoCV!`).",
    "hint": "Missing scaling triggers Coordinate Descent stall."
  },
  {
    "id": "reg19_faq_6_joint_d_alpha_tuning",
    "question": "Why should you tune **`(degree d, penalty α)` JOINTLY in GridSearchCV** rather than picking `d*` first with OLS (`λ = 0`) and THEN tuning `α`?",
    "answer": "At `λ = 0`, OLS might reject `d = 4` as too wiggly (`picking d = 2`), missing cleanly that **`d = 4 + tuned Ridge(λ = 2.0)`** outperforms ALL unregularized degrees!",
    "hint": "Regularized higher degree beats unregularized low degree."
  },
  {
    "id": "reg19_faq_7_col_transformer_poly_mix",
    "question": "Wait: What happens when **categorical One-Hot vectors (`50` categories)** mix with numeric inputs inside `PolynomialFeatures(2)`?",
    "answer": "Pure binary squares (`cat_i^2 == cat_i`) duplicate columns uselessly (`blowing up rank deficiency!`). Apply `Poly(interaction_only=True)` on dummies OR limit full `Poly` strictly to numeric columns via `ColumnTransformer`!",
    "hint": "Separate numeric vs binary polynomial transforms."
  },
  {
    "id": "reg19_faq_8_l1_ratio_1_is_lasso",
    "question": "If `ElasticNetCV` reports `best l1_ratio = 1.0`, what simplified model can you cleanly replace it with (`same exact predictions, clearer API`)?",
    "answer": "**`LassoCV`** (`since l1_ratio == 1.0 puts 0 weight on L2`).",
    "hint": "Degenerates to pure Lasso."
  },
  {
    "id": "reg19_faq_9_l1_ratio_0_is_ridge",
    "question": "And if `ElasticNetCV` selects `best l1_ratio = 0.0`, which model solves it vastly faster via exact closed-form GCV?",
    "answer": "**`RidgeCV`** (`exact closed-form SVD/Cholesky beats slow Coordinate Descent`).",
    "hint": "Degenerates to pure Ridge."
  },
  {
    "id": "reg19_faq_10_clip_before_cubing",
    "question": "Check what happens when an IoT temperature sensor outputs **all-NaN outages** or **extreme sensor glitch `+999999`** at test inference inside a Degree-3 Polynomial!",
    "answer": "`(+999,999)^3 ~= 10^18` destroys downstream outputs (`overflow / explosive outlier prediction`)! Guard inputs with `SimpleImputer(median)` + domain clipping `[x_min, x_max]` BEFORE Polynomial expansion!",
    "hint": "Clip & impute extreme test spikes BEFORE cubing!"
  },
  {
    "id": "reg19_faq_11_clip_before_poly",
    "question": "Wait: Check why **Clipping (`np.clip`)** should sit **BEFORE `PolynomialFeatures`**, NOT after!",
    "answer": "Catching outlier `x = 500` BEFORE squaring/cubing prevents contaminating cross-products `x * z` and cubic powers identically!",
    "hint": "Stop outliers cleanly at door entry."
  },
  {
    "id": "reg19_faq_12_when_to_pivot_gbdt_mlp",
    "question": "How do you check empirically whether your final regularized Polynomial model **still underfits (`needs RBF-SVM / XGBoost / MLP`)**?",
    "answer": "Compare `CV RMSE` of `(d=3 + Ridge/ElasticNet)` cleanly against `GradientBoostingRegressor` / `RBF-SVR`; a large persistent gap reveals deeper non-polynomial structure!",
    "hint": "Nonlinear benchmark check."
  },
  {
    "id": "reg19_faq_13_test_past_edge_diag",
    "question": "Suppose `Train R^2 = 0.96` and `CV R^2 = 0.94` (`tight clean fit`), yet Test MSE spikes only on samples with **`x > x_train_max`**. Diagnose immediately!",
    "answer": "**Edge Extrapolation Failure** (`test set crosses beyond training bounds!` -> switch to **Natural Cubic Splines**, clamp edge slopes, or gather wider training range samples).",
    "hint": "Distribution shift past domain edge."
  },
  {
    "id": "reg19_faq_14_timeseries_split_poly",
    "question": "Notice **`Random / Stratified` split vs `Time-Based` split** when testing polynomial trend forecasting (`say 2015..2024 sales`)!",
    "answer": "Random CV leaks future interpolated years into past predictions (`making Degree-10 look artificially great!`); **TimeSeriesSplit (`forward holdout`)** immediately exposes high-degree edge forecasting explosions cleanly!",
    "hint": "Always use TimeSeriesSplit on chronological data!"
  },
  {
    "id": "reg19_faq_15_nested_cv_honest_score",
    "question": "In a `100`-feature medical table (`80` rows -> `P > n`), why must **Nested CV** (`or untouched Test Holdout`) validate your `LassoCV` accuracy?",
    "answer": "Tuning `alpha` inside `LassoCV` picks `alpha` minimizing that fold set—reporting CV accuracy inside `LassoCV` slightly optimizes itself unless audited by an outer test fold!",
    "hint": "Separates model selection from unbiased score reporting."
  },
  {
    "id": "reg19_faq_16_low_end_ridge_diag",
    "question": "Wait: If `RidgeCV` has `alphas = [1e-3 .. 1e3]` and picks **`alpha_ = 1e-3`** (`the smallest possible end!`), what does data tell you cleanly?",
    "answer": "Either variance is tiny (`N >> P`, OLS is nearly best!) OR true optimal penalty sits even smaller (`test down to 1e-6` vs `LinearRegression`).",
    "hint": "Low end boundary check."
  },
  {
    "id": "reg19_faq_17_kernel_beats_primal_wide",
    "question": "Compare runtime & memory of **Polynomial `d = 3` (`n = 40` raw features -> `12,341` cols)** vs **`SVR(kernel='poly', degree=3)`** on `n_rows = 800`.",
    "answer": "Primal creates `800 x 12,341` dense floats (`~80 MB`, slow `O(P^3)` solve!); **Kernel (`Dual`)** operates cleanly on **`800 x 800`** Gram matrix (`milliseconds!` via Kernel Trick!).",
    "hint": "Dual Kernel shines whenever `P_expanded >> N_rows`!"
  },
  {
    "id": "reg19_faq_18_primal_beats_kernel_tall",
    "question": "And when does **Explicit Primal `PolynomialFeatures -> Ridge`** defeat **`Kernel SVR`** cleanly on speed?",
    "answer": "When **`N_rows = 2,000,000` and `P_expanded = 55`** (`N >> P`)! Primal stores tiny `55` weights cleanly in RAM (`O(N * P)`), whereas Kernel Gram `N x N` requires **16 Terabytes (`O(N^2)`)**!",
    "hint": "Always know primal (`N >> P`) vs kernel (`P >> N`) rule!"
  },
  {
    "id": "reg19_faq_19_log_y_skewed_target",
    "question": "Check what happens if target `y` is skewed exponentially (`housing prices $100k .. $10M`) during Ridge MSE fitting.",
    "answer": "Extreme `$10M` homes dominate squared MSE residuals (`(10M)^2 >> (100k)^2`). Predicting **`log(y)` (`TransformedTargetRegressor`)** makes Ridge handle fractional percentage errors fairly!",
    "hint": "Log-target stabilizes skewed regression targets."
  },
  {
    "id": "reg19_faq_20_sparse_csr_support",
    "question": "Does applying **`Lasso` (`alpha = 0.01`)** on categorical frequencies with sparse zero patterns benefit from `scipy.sparse` CSR matrices?",
    "answer": "**Yes!** scikit-learn's `Lasso` and `Ridge(solver='lsqr'/'sag')` accept sparse CSR matrices directly without exploding dense `float64` arrays into RAM!",
    "hint": "Native sparse CSR matrix support."
  },
  {
    "id": "reg19_faq_21_print_symbolic_lasso",
    "question": "After `Pipeline(Scale -> Poly(2) -> Scale -> LassoCV())` finishes fitting, how do you print readable human equation terms alongside learned weights?",
    "answer": "`zip(pipe['poly'].get_feature_names_out(), pipe['lasso'].coef_)` (`filter nonzeros cleanly to print symbolic equation!`).",
    "hint": "Readable polynomial weight audit."
  },
  {
    "id": "reg19_faq_22_pred_vs_stability_count",
    "question": "What if two experts run **`Lasso`** vs **`Stability Selection`** on noisy biomarkers and get different feature counts (`18` vs `6`)?",
    "answer": "Single-run `LassoCV` optimizes prediction MSE (`often admitting minor borderline noise proxies!`), while **Stability Selection** strictly filters robust repeatable core drivers!",
    "hint": "Prediction MSE pruning (`CV`) vs causal stability (`Bootstrap`)."
  },
  {
    "id": "reg19_faq_23_dont_blindly_prune_ridge",
    "question": "True or False: 'In `Ridge Regression`, dropping predictors with smallest weights (`say |w_j| < 0.05`) ALWAYS improves test accuracy.'",
    "answer": "**False!** Many small correlated `0.03` signals collectively drive strong accuracy in dense problems (`pruning them blindly breaks Ridge's dense sum!`). Test pruning via CV!",
    "hint": "Never blindly threshold Ridge weights without CV verification."
  },
  {
    "id": "reg19_faq_24_chi2_var_2_proof",
    "question": "Check `Z ~ N(0, 1)` variance check again cleanly: why is `Var(Z^2) == 2.0` (`E[Z^4] - (E[Z^2])^2`)?",
    "answer": "Fourth normal moment `E[Z^4] = 3` and `E[Z^2] = 1`, so `Var(Z^2) = 3 - 1^2 = 2.0` (`exact Chi-Square(df=1) variance`)!",
    "hint": "Exact Chi-Square variance `2*df = 2`."
  },
  {
    "id": "reg19_faq_25_module_006_005_capstone_summary",
    "question": "Give a concise end-to-end summary of Module `006_005` linking Polynomials, Ridge, Lasso & Regularization cleanly.",
    "answer": "Expand smooth non-linearities cautiously via CV degree `d` -> double-scale features cleanly (`Scale -> Poly -> Scale`) -> tame Variance via closed-form **Ridge (`L2`, dense/collinear)**, **Lasso (`L1`, sparse exact pruning)**, or **ElasticNet**, verifying generalization on unseen holdouts!",
    "hint": "Unified complete mastery blueprint."
  }
];

export default questions;
