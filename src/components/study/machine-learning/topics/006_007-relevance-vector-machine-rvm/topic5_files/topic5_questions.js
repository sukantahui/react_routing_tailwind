const questions = [
  {
    "id": "rvm5_faq_1_reg_simpler_conjugate",
    "question": "Why is **RVM Regression** mathematically simpler than **RVM Classification**?",
    "answer": "Gaussian likelihood + Gaussian ARD prior stay **conjugate** -> closed-form **`N(mu, Sigma)`** without Newton IRLS Laplace steps!",
    "hint": "Closed-form Gaussian conjugation."
  },
  {
    "id": "rvm5_faq_2_rvm_reg_pred_dist",
    "question": "Write the exact closed-form predictive distribution **`p(t* | x*, Data)`** of RVM Regression.",
    "answer": "**`N( t* | mu^T phi(x*),  beta^-1 + phi(x*)^T Sigma phi(x*) )`**!",
    "hint": "Both Aleatoric & Epistemic terms explicit."
  },
  {
    "id": "rvm5_faq_3_svr_c_eps_disappear",
    "question": "What SVR hyperparameters disappear completely when switching from `SVR` to **RVM Regression**?",
    "answer": "**`C`** (`global slack cost`) AND **`epsilon`** (`insensitive tube half-width`) vanish cleanly, learned automatically inside `alpha` and `beta`!",
    "hint": "Eliminates 2 continuous CV knobs."
  },
  {
    "id": "rvm5_faq_4_auto_noise_est",
    "question": "How does **RVM Regression** estimate unknown sensor noise standard deviation **`sigma_noise`** automatically?",
    "answer": "`sigma_noise_hat = 1 / sqrt(beta)`, updated via **`beta = (N - sum gamma_i) / ||t - Phi mu||^2`** inside EM!",
    "hint": "Automatic noise precision estimation."
  },
  {
    "id": "rvm5_faq_5_svr_bloats_on_noise",
    "question": "Wait: why do **`SVR`** models lose sparsity on ultra-noisy regression targets (`large sigma_noise`)?",
    "answer": "Because EVERY sample drifting beyond `|y - f| >= epsilon` (`almost all noisy rows unless eps huge`) turns into an active boundary Support Vector!",
    "hint": "Noisy targets bust fixed epsilon tubes."
  },
  {
    "id": "rvm5_faq_6_sinc_lab_calibration",
    "question": "In **`Topic 5 Lab` (`75` noisy `sinc(x)` samples)**, roughly how many Relevance Vectors recovered `sinc(x)` accurately?",
    "answer": "`~8–11` prototypes (`around 11%`!) matching `true sigma = 0.08` within `±0.02` AND ~`95%` empirical credible interval coverage!",
    "hint": "High accuracy + calibrated 95% bands."
  },
  {
    "id": "rvm5_faq_7_band_for_y_vs_f_true",
    "question": "Why must predictive interval coverage test against **noisy observations `y_te_noisy`** (`rather than noiseless f_true`)?",
    "answer": "Because total variance **`1/beta + phi^T Sigma phi`** explicitly includes Aleatoric observation noise `1/beta` around future measurements (`use phi^T Sigma phi alone for noiseless f_true band!`).",
    "hint": "Distinguishes noisy t* band vs latent f(x*) band!"
  },
  {
    "id": "rvm5_faq_8_conf_vs_pred_interval",
    "question": "Read that crucial practical distinction again: What band wraps latent **`f_true(x*)`** vs real **`y_measured(x*)`**?",
    "answer": "Latent `f_true`: **`±1.96 * sqrt(phi^T Sigma phi)`** (`epistemic only`); Future noisy measurement `y*`: **`±1.96 * sqrt(1/beta + phi^T Sigma phi)`** (`epistemic + aleatoric`)!",
    "hint": "Confidence interval vs Prediction interval!"
  },
  {
    "id": "rvm5_faq_9_rvm_reg_vs_gpr",
    "question": "Compare **RVM Regression** directly against **Gaussian Process Regression (`GPR`)** at `N = 500` rows.",
    "answer": "`GPR` keeps ALL `500` rows (`O(500)` test sum, `500^3` invert); `RVM` compresses down to `~15` RVs (`33x` faster testing!), trading GP's superior far-OOD prior variance growth.",
    "hint": "Speed/sparsity vs GP far-field prior width."
  },
  {
    "id": "rvm5_faq_10_bishops_far_ood_critique",
    "question": "Look closely at **Bishop's Critique** (`PRML Section 7.2`): Why does RVM Regression become weirdly confident **far outside training bounds (`x = +100`)**?",
    "answer": "Far outside localized RBF centers `x_i`, `phi(x*)` vector collapses toward `[1, 0, ..., 0]` (`so phi^T Sigma phi -> Sigma_00 tiny!`), whereas GPs keep `K(x*, x*) = 1` large variance everywhere!",
    "hint": "Localized basis decays to 0 far away!"
  },
  {
    "id": "rvm5_faq_11_fix_far_ood_confidence",
    "question": "How do you cure Bishop's far-OOD confidence glitch if you strictly want Bayesian extrapolation safety?",
    "answer": "Either switch directly to a **Gaussian Process (`GPR`)**, OR keep non-vanishing polynomial/linear bases (`[1, x, x^2]`) alongside RBF inside `Phi`!",
    "hint": "Include global polynomial features or use GP."
  },
  {
    "id": "rvm5_faq_12_gaussian_outlier_sensitivity",
    "question": "Does **RVM Regression** suffer if target errors contain **extreme heavy-tailed outliers** (`10*sigma` glitches)?",
    "answer": "Yes—standard Gaussian likelihood `(t - Phi w)^2` squares errors just like OLS/Ridge (`unless swapped for Student-t / Huber noise weights cleanly!`).",
    "hint": "Gaussian likelihood squares outliers."
  },
  {
    "id": "rvm5_faq_13_ardreg_equals_linear_rvm",
    "question": "How does **Sparse Bayesian Linear Regression (`ARDRegression` without RBF kernels)** relate to RVM Regression?",
    "answer": "Identical exact equations with `Phi = X` (`raw standardized linear features instead of kernel matrix`)—selecting strictly relevant columns!",
    "hint": "Linear special case of RVM Regression."
  },
  {
    "id": "rvm5_faq_14_nonlinear_superposition_x",
    "question": "In RVM Regression prediction, is **`mu_f(x*)`** linear wrt test input `x*`?",
    "answer": "No—`phi_j(x*) = exp(-gamma ||x* - x_j||^2)` curves smoothly across `x*`, creating flexible non-linear smooth curves (`linear only in weights w`)!",
    "hint": "Smooth non-linear spline-like superposition."
  },
  {
    "id": "rvm5_faq_15_good_beta_init_rule",
    "question": "What happens if initial **`beta`** starts 10,000x too big (`tiny noise guess 1e-4`) on Iteration 0?",
    "answer": "Early step fits tight training wiggles (`low initial alpha` barely regularizes), though EM quickly corrects `beta` down once residuals remain cleanly!",
    "hint": "Reasonable init beta = 1 / var(y) converges fastest."
  },
  {
    "id": "rvm5_faq_16_scale_invariant_beta_init",
    "question": "What is the cleanest rule-of-thumb initial setting for **`beta`** and **`alpha`** on Iteration 0 of RVM Regression?",
    "answer": "Set **`alpha_i = 1.0`** (`or 1/M`) and **`beta = 10.0 / max(1e-6, np.var(y))`** (`adapts cleanly to target scale y!`).",
    "hint": "Scale-invariant initialization."
  },
  {
    "id": "rvm5_faq_17_mixed_dictionary_rvm_reg",
    "question": "Can **RVM Regression** accept **multiple non-RBF bases simultaneously (`e.g. Sin(x) + Poly(x) + RBFs`)**?",
    "answer": "**Yes (`huge bonus!`)** — ARD selects strictly the exact physical terms matching true signal (`e.g. keeping ONLY sin(2x) cleanly!`)!",
    "hint": "Mixed dictionary feature discovery."
  },
  {
    "id": "rvm5_faq_18_symbolic_sin_recovery",
    "question": "Wait: if true signal IS **`y = 3.0 * sin(2x)`** and you pass `[1, x, sin(2x), 50 RBFs]`, what does RVM typically keep?",
    "answer": "Prunes all 50 redundant RBFs + linear terms cleanly and leaves strictly **`sin(2x)` with weight `~3.00`** (`minimal complexity wins Evidence log|C|`)!",
    "hint": "Exact symbolic term recovery when in basis!"
  },
  {
    "id": "rvm5_faq_19_rvm_vs_svr_rmse",
    "question": "How does **`mean` prediction accuracy (`RMSE`)** of RVM Regression generally compare against carefully CV-tuned `SVR`?",
    "answer": "Virtually identical (`within statistical noise`), while RVM uses far fewer vectors, outputs error bars, and skips `(C, eps)` CV tuning!",
    "hint": "Tied RMSE, giant gains in compactness + intervals."
  },
  {
    "id": "rvm5_faq_20_rvs_near_curvature_bends",
    "question": "True or False: 'In RVM Regression, retained `Relevance Vectors` correspond strictly to peak extrema (`minima and maxima`) of the noisy curve.'",
    "answer": "Usually **mostly prototypes across bends/extrema** (`points shaping curvature cleanly`), NOT strictly noise peaks!",
    "hint": "Anchors curvature bends & smooth spans."
  },
  {
    "id": "rvm5_faq_21_matrix_inv_m3_cost",
    "question": "What matrix inversion dominates computational cost of naive dense RVM Regression at step 0?",
    "answer": "`Sigma = inv(beta Phi^T Phi + A)` of shape `(M x M)`, costing **`O(M^3)`** (`dropping rapidly to O(M_active^3) as columns prune!`).",
    "hint": "Cubic O(M^3) initial bottleneck."
  },
  {
    "id": "rvm5_faq_22_validate_gamma_coverage",
    "question": "How do you check whether chosen RBF `gamma` (`kernel width`) is sensible in RVM Regression?",
    "answer": "Inspect **95% Empirical Coverage (`should fall near ~92–97%`)** AND **out-of-fold RMSE**: overly tiny width (`huge gamma`) overfits ripples & cuts sparsity!",
    "hint": "Joint coverage + RMSE audit."
  },
  {
    "id": "rvm5_faq_23_scale_y_target",
    "question": "Can RVM Regression train reliably when **targets `y` span millions (`e.g. house prices $500,000`)**?",
    "answer": "Standardize `y` (`zero mean, unit std`) or scale `beta_0 = 1/var(y)` cleanly first (`prevents numeric underflow/clipping in alpha = gamma / mu^2!`).",
    "hint": "Normalize y or scale beta init cleanly."
  },
  {
    "id": "rvm5_faq_24_rvm_vs_krr",
    "question": "What differentiates **Relevance Vector Regression (`RVM`)** cleanly from **Ridge Kernel Regression (`KRR`)** (`Module 006_005`)?",
    "answer": "`Kernel Ridge Regression` keeps **ALL `N` training coefficients non-zero (`100% dense`)** with global `lambda`; **RVM** prunes `90%+` to **exact zero (`alpha -> inf`)** + yields uncertainty bands!",
    "hint": "Dense KRR vs Sparse Probabilistic RVM."
  },
  {
    "id": "rvm5_faq_25_rvm_reg_one_liner",
    "question": "Summarize **RVM for Regression** in one clean takeaway line.",
    "answer": "Delivers closed-form conjugate posteriors (`mu, Sigma`), automatic noise learning (`1/beta`), predictive error bars (`sigma*`), and extreme prototype sparsity without tuning `C` or `epsilon`.",
    "hint": "Analytic Gaussian + error bars + zero C/eps tuning."
  }
];

export default questions;
