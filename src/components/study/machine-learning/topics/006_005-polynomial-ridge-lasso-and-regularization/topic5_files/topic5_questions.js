const questions = [
  {
    "id": "reg5_faq_1_mse_3_terms",
    "question": "Decompose Expected Test Mean Squared Error at unseen point `x_0` into its 3 terms.",
    "answer": "`Bias(x_0)^2 + Variance(x_0) + Irreducible Noise (σ^2)`.",
    "hint": "Exact algebraic MSE split."
  },
  {
    "id": "reg5_faq_2_underfit_bias",
    "question": "Which error component (`Bias` or `Variance`) dominates an overly simple straight line fit to curved data?",
    "answer": "**`Bias^2`** (systematic structural mismatch called Underfitting).",
    "hint": "Too rigid = high bias."
  },
  {
    "id": "reg5_faq_3_overfit_variance",
    "question": "Which error component dominates a noisy `Degree-11` fit across `12` sample points?",
    "answer": "**`Variance`** (curve fluctuates dramatically across resampled data draws).",
    "hint": "Too flexible = high variance."
  },
  {
    "id": "reg5_faq_4_irreducible_floor",
    "question": "Can ANY machine learning model reduce **Irreducible Noise (`σ^2`)** below its data variance?",
    "answer": "**No**—irreducible noise reflects unmeasured features or intrinsic randomness in target `y`.",
    "hint": "Theoretical error floor."
  },
  {
    "id": "reg5_faq_5_learning_curve_diag",
    "question": "How do **Learning Curves (`MSE vs N_train`)** distinguish High Bias cleanly from High Variance?",
    "answer": "High Bias: Train & Val curves meet quickly at a **high plateau (`narrow gap`)**; High Variance: wide gap persists between low Train and higher Val curves!",
    "hint": "Gap width diagnoses Variance vs Bias."
  },
  {
    "id": "reg5_faq_6_df_ridge_formula",
    "question": "Write the exact **Effective Degrees of Freedom** formula for Ridge Regression (`λ > 0`).",
    "answer": "`df(λ) = trace( X (X^T X + λI)^-1 X^T ) = sum_j σ_j^2 / (σ_j^2 + λ)`.",
    "hint": "Hat-matrix trace generalization."
  },
  {
    "id": "reg5_faq_7_df_limits",
    "question": "Check `df(λ)` limits cleanly at `λ = 0` and `λ -> infinity` (`for full-rank P cols`).",
    "answer": "`df(0) = P`; `lim_{λ->inf} df(λ) = 0` (`ignoring unpenalized intercept which holds 1 extra DoF`).",
    "hint": "Spans full range `(0, P]`."
  },
  {
    "id": "reg5_faq_8_lasso_df_nonzero",
    "question": "In **Lasso Regression (`L1`)**, approximately what quantity equals the **Effective Degrees of Freedom** (`Zou, Hastie & Tibshirani 2007`)?",
    "answer": "Unbiasedly estimated simply by the number of **non-zero active weights (`k_nonzero`)**!",
    "hint": "Active selected count ~ DoF."
  },
  {
    "id": "reg5_faq_9_rows_dont_cure_bias",
    "question": "Will doubling sample size (`N = 100 -> N = 10,000`) fix an underfit `Degree-1` model on sinusoidal data?",
    "answer": "**No**—extra samples tighten variance without ever curing linear structural Bias (`need higher d or nonlinear features`).",
    "hint": "Need capacity, not just rows."
  },
  {
    "id": "reg5_faq_10_rows_cure_variance",
    "question": "Wait: Will adding **10x training samples** fix a High-Variance `Degree-8` polynomial?",
    "answer": "**YES!** Larger sample volume averages out random errors cleanly (`Variance falls proportional to ~1/N`).",
    "hint": "Variance inversely tracks `N`."
  },
  {
    "id": "reg5_faq_11_cv_balances_bias_var",
    "question": "Why does **Cross-Validation** naturally balance Bias and Variance empirically?",
    "answer": "Held-out fold errors automatically penalize BOTH underfitting (`high bias errors`) AND memorization variance (`poor out-of-sample spikes`).",
    "hint": "Directly estimates expected test MSE."
  },
  {
    "id": "reg5_faq_12_val_vs_learning_curve",
    "question": "Compare **Validation Curves** vs. **Learning Curves** concisely.",
    "answer": "Validation Curve sweeps **model complexity (`d` or `λ`)** at fixed `N`; Learning Curve sweeps **training dataset size (`N`)** at fixed model!",
    "hint": "Sweeps complexity vs sample count."
  },
  {
    "id": "reg5_faq_13_stein_paradox_mse",
    "question": "Why is **James-Stein / Ridge Shrinkage** sometimes strictly better than unbiased OLS even when the true model IS known cleanly (`no misspecification`)?",
    "answer": "Introducing tiny shrinkage **Bias** shrinks overall estimator **Variance** so drastically that total `Bias^2 + Variance` drops strictly below unbiased OLS (`Gauss-Markov protects linear unbiasedness only, NOT total MSE!`).",
    "hint": "Biased shrinkage beats unbiased OLS on total MSE!"
  },
  {
    "id": "reg5_faq_14_collinearity_vif",
    "question": "How does **Collinearity (`r_12 = 0.99`)** inflate Variance without raising Bias?",
    "answer": "Near-singular `(X^T X)^-1` amplifies noise variance proportional to `1 / (1 - r^2) = 50x` (`VIF = Variance Inflation Factor!`), making `w_1 = +500, w_2 = -498` wildly unstable!",
    "hint": "Collinearity explodes variance (`VIF`)."
  },
  {
    "id": "reg5_faq_15_vif_def",
    "question": "Define **`VIF` (Variance Inflation Factor)** cleanly.",
    "answer": "`1 / (1 - R_j^2)` measuring how much multicollinearity blows up OLS weight variance (`Ridge fixes large VIF cleanly!`).",
    "hint": "Quantifies predictor redundancy variance."
  },
  {
    "id": "reg5_faq_16_noise_cols_hurt_var",
    "question": "What happens to **effective complexity** when you add 50 pure random noise features without regularization (`λ = 0`)?",
    "answer": "Raw & Effective DoF jump `+50`, inflating test Variance linearly (`P / N`) even though true signal stayed unchanged!",
    "hint": "Irrelevant columns degrade test MSE."
  },
  {
    "id": "reg5_faq_17_n_to_p_ratio",
    "question": "Check **Train-Test Variance Gap** vs **Sample Size `N`**: what should `Ratio P / N` satisfy for unregularized linear fits to generalize decently?",
    "answer": "Keep `N >> P` (`rule of thumb: at least 10-20 rows per parameter P`)—otherwise use `Ridge / Lasso` cleanly!",
    "hint": "High `P/N` demands regularization."
  },
  {
    "id": "reg5_faq_18_aic_bic_k",
    "question": "In `AIC = n ln(RSS/n) + 2k` vs `BIC = n ln(RSS/n) + k ln(n)`, what is `k`?",
    "answer": "Number of effective model parameters (`complexity penalty preventing picking maximal parameter counts`).",
    "hint": "Information criterion complexity count."
  },
  {
    "id": "reg5_faq_19_bagging_cuts_variance",
    "question": "How does **Bagging (`Bootstrap Aggregating`)** lower Variance without touching Bias?",
    "answer": "Averages independent noisy estimators trained across bootstrapped resamples (`reducing Variance ~ 1/B while keeping expected Bias constant`).",
    "hint": "Ensemble variance reduction."
  },
  {
    "id": "reg5_faq_20_boosting_cuts_bias",
    "question": "Conversely, how does **Gradient Boosting** reduce primarily Bias vs Variance?",
    "answer": "Sequential shallow additive trees chip away residual errors (`reduces Bias first`, though needs shrinkage/early stopping against overfitting!).",
    "hint": "Boosting lowers bias iteratively."
  },
  {
    "id": "reg5_faq_21_dont_add_ridge_on_high_bias",
    "question": "If `Variance = 0.001` and `Bias^2 = 0.50`, should you use **Ridge** (`further tightening variance`), or **relax penalty / add features**?",
    "answer": "**Lower penalty / add capacity (`d`)**! You are underfitting (`High Bias`); adding extra Ridge penalty would worsen Bias even further!",
    "hint": "Match remedy cleanly to dominant term."
  },
  {
    "id": "reg5_faq_22_expectation_identity",
    "question": "Check: Does `MSE_test` ALWAYS equal `Bias^2 + Variance + σ^2` exactly in small finite test samples, or in expectation across datasets?",
    "answer": "Strictly in **expectation over repeated training draws (`and test noise`)**; single finite test folds fluctuate slightly around that theoretical sum.",
    "hint": "Theoretical expectation identity."
  },
  {
    "id": "reg5_faq_23_double_descent_note",
    "question": "Why is the phenomenon of **Double Descent** rarely triggered in standard low-dimensional tabular polynomials (`N > P`), yet seen in huge neural nets?",
    "answer": "Double descent spikes right at the `P == N` interpolation cusp (`often hidden when unregularized`), then descends smoothly strictly when minimum-norm overparameterized models (`P >> N`) regularize implicitly.",
    "hint": "Interpolation cusp context (`extra clarity`)."
  },
  {
    "id": "reg5_faq_24_dont_drop_true_signal",
    "question": "Can dropping a strong true feature cleanly LOWER Variance slightly while exploding Bias severely?",
    "answer": "**Yes!** Dropping an important signal underfits massively (`huge Bias^2 spike >> tiny Variance saving`). Only zero/shrink weak noisy or collinear terms!",
    "hint": "Never starve signal to save variance blindly."
  },
  {
    "id": "reg5_faq_25_complexity_workflow_summary",
    "question": "State the single wisest engineering workflow to control Model Complexity.",
    "answer": "Start simple (`baseline`), check **Learning + Validation Curves** to pinpoint Bias vs Variance dominance, then adjust `(d, features)` or tune continuous `Ridge/Lasso λ` via CV!",
    "hint": "Measure curve -> tune capacity smoothly."
  }
];

export default questions;
