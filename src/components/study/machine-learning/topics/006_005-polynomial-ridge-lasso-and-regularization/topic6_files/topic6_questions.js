const questions = [
  {
    "id": "reg6_faq_1_ridge_obj",
    "question": "State the Ridge Regression minimization objective cleanly.",
    "answer": "`min_{w, b} ||y - X w - b||_2^2 + λ * sum_{j=1}^P w_j^2` (`note b is excluded from penalty!`).",
    "hint": "SSE plus weighted L2 sum of weights."
  },
  {
    "id": "reg6_faq_2_ridge_closed_form",
    "question": "Write the exact closed-form formula for Ridge coefficients on centered `(X, y)`.",
    "answer": "`w_Ridge = (X^T X + λ I)^-1 X^T y`, with intercept `b = mean(y) - mean(X) @ w_Ridge`.",
    "hint": "Lifted Gram matrix solve."
  },
  {
    "id": "reg6_faq_3_always_invertible_lam",
    "question": "Why is `(X^T X + λ I)` strictly guaranteed to be invertible for ALL `λ > 0`, regardless of `X`?",
    "answer": "Since `X^T X` is positive semi-definite (`eigenvalues >= 0`), adding `λ I` lifts every eigenvalue strictly to `>= λ > 0` (`never singular!`).",
    "hint": "Strictly positive eigenvalues."
  },
  {
    "id": "reg6_faq_4_equal_clones_split",
    "question": "What happens inside Ridge if two predictors are exact clones (`x_2 == x_1`, sum true weight `6`)?",
    "answer": "Ridge assigns **identical equal weights (`w_1 == w_2`)** near `3.0` (`because 3^2 + 3^2 = 18 < 6^2 + 0^2 = 36`!).",
    "hint": "Symmetrically splits correlated features."
  },
  {
    "id": "reg6_faq_5_ridge_never_exact_zero",
    "question": "Wait: Does Ridge Regression EVER perform automatic **sparse feature selection (`w_j == 0.000 exact`)**?",
    "answer": "**No**—for any finite `λ`, weights shrink smoothly toward `0` asymmetrically yet almost never hit exact `0.000` (`use Lasso L1 for exact 0s!`).",
    "hint": "Shrinks weights without zeroing."
  },
  {
    "id": "reg6_faq_6_scaler_mandatory_ridge",
    "question": "Why is **`StandardScaler` mandatory BEFORE fitting Ridge**?",
    "answer": "Applying equal squared cost `λ w_j^2` to mismatched raw scales (`km vs mm`) penalizes small-unit variables unfairly—unlike OLS which is scale-equivariant!",
    "hint": "Equalize coefficient units first."
  },
  {
    "id": "reg6_faq_7_protect_intercept_i00",
    "question": "Explain the critical bug when an augmented matrix includes bias `[1, X]` alongside naive `+ λ * np.eye(P + 1)`.",
    "answer": "Penalizes intercept `b` (`w_0^2`), biasing predictions down toward zero whenever target mean `mean(y) != 0` (`always put 0 in I[0,0] or center first!`).",
    "hint": "Protect intercept from shrinkage."
  },
  {
    "id": "reg6_faq_8_bayesian_gaussian_map",
    "question": "From **Bayesian Statistics**, what exact prior distribution over weights `w` derives Ridge Regression as its **MAP (`Maximum A Posteriori`)** estimate?",
    "answer": "An isotropic zero-mean **Gaussian Normal Prior `w_j ~ N(0, tau^2)`** (`with λ = sigma_noise^2 / tau^2`)!",
    "hint": "Gaussian prior -> L2 penalty."
  },
  {
    "id": "reg6_faq_9_svd_shrink_smallest",
    "question": "Wait: Connect SVD directions `sigma_j` to Ridge shrinkage! Which directions shrink most heavily when `λ > 0`?",
    "answer": "Directions with **SMALLEST singular values `sigma_j`** (`where input data barely varies—mostly noise!`) get damped strongest via factor `sigma_j^2 / (sigma_j^2 + λ)`!",
    "hint": "Protects strong signal, kills noisy directions."
  },
  {
    "id": "reg6_faq_10_sklearn_alpha_ridge",
    "question": "What is the scikit-learn parameter name corresponding to textbook `λ` inside `Ridge(...)`?",
    "answer": "`alpha` (default `1.0`). Setting `alpha=0.0` recovers ordinary `LinearRegression`.",
    "hint": "Called `alpha` in sklearn."
  },
  {
    "id": "reg6_faq_11_ridgecv_loo_magic",
    "question": "How does **`RidgeCV`** select `alpha` dramatically faster than brute-force nested 10-fold loops?",
    "answer": "Exploits the closed-form **Leave-One-Out Hat-Matrix formula** (`evaluating all candidate alphas in single eigendecomposition without retraining N times!`).",
    "hint": "Algebraic LOO shortcut."
  },
  {
    "id": "reg6_faq_12_ridge_limits",
    "question": "What happens to Ridge Regression coefficients in the limits **`λ -> 0+`** and **`λ -> +infinity`**?",
    "answer": "`λ -> 0+` yields OLS (`or min-norm pseudoinverse if P > n`); `λ -> +inf` collapses ALL feature weights to `0` (`predicting constant sample mean y_bar`).",
    "hint": "OLS to constant mean spectrum."
  },
  {
    "id": "reg6_faq_13_lim_0_pseudoinv",
    "question": "Notice that `λ -> 0+` subtlety: if `P > n`, OLS isn't even unique—what does `lim_{λ->0+} Ridge` converge to?",
    "answer": "The exact **minimum L2-norm solution (`Moore-Penrose pseudoinverse`)** cleanly!",
    "hint": "Selects smallest-norm solution automatically."
  },
  {
    "id": "reg6_faq_14_sum_vs_mean_alpha_n",
    "question": "Verify Ridge loss sensitivity if you double ALL training rows (`copy dataset twice -> 2N rows`) without adjusting `λ`: wait—what happens to `sklearn`'s objective?",
    "answer": "In `sklearn`, SSE (`sum`, NOT mean!) doubles (`2 * SSE`), making fixed `alpha` effectively **half as strong**! (`Standardize loss by 1/(2N) vs sum carefully when tuning α across sample sizes!`).",
    "hint": "Sum-of-squares loss scales penalty relative to `N`!"
  },
  {
    "id": "reg6_faq_15_logreg_default_l2",
    "question": "Can **Ridge Penalty (`L2`)** be applied cleanly to **Logistic Regression (`Classification`)** too?",
    "answer": "**YES!** In fact, `sklearn.linear_model.LogisticRegression` turns `penalty='l2', C=1.0` ON by default (`where C = 1 / λ`)!",
    "hint": "Default safeguard in LogisticRegression!"
  },
  {
    "id": "reg6_faq_16_c_inverse_of_alpha",
    "question": "Watch that reciprocal convention! In `LogisticRegression` / `SVM`, larger `C` means **MORE** or **LESS** regularization compared to Ridge's `alpha`?",
    "answer": "**OPPOSITE!** `C = 1 / alpha`: larger `C` means **WEAKER** regularization (`allows overfitting`), smaller `C` means **STRONGER** shrinkage (`inverse of alpha!`).",
    "hint": "`alpha ~ λ` vs `C ~ 1/λ`!"
  },
  {
    "id": "reg6_faq_17_ridge_1d_calc",
    "question": "Compute closed-form 1D centered Ridge `w` given `sum(x_i^2) = 10`, `sum(x_i y_i) = 30`, and `λ = 5`.",
    "answer": "`w = 30 / (10 + 5) = 30 / 15 = 2.0` (`shrunk down cleanly from OLS 30/10 = 3.0!`).",
    "hint": "Quick mental plug-in check."
  },
  {
    "id": "reg6_faq_18_ridge_needs_basis_curves",
    "question": "Can Ridge Regression make a curved boundary by itself on raw features `[x_1, x_2]`?",
    "answer": "**No**—Ridge stays a flat linear hyperplane unless fed non-linear `PolynomialFeatures` (`where Ridge shines by smoothing high-degree curves!`) or Kernel (`KernelRidge`).",
    "hint": "Penalizes weights only; needs basis/kernel for curves."
  },
  {
    "id": "reg6_faq_19_ridge_train_mse_higher",
    "question": "Why does **Ridge Training Error** ALWAYS sit higher (`or equal`) than unregularized **OLS Training Error** (`at λ > 0`)?",
    "answer": "Because Ridge optimizes `SSE + λ ||w||^2`, deliberately trading higher training MSE for smaller `||w||^2` so **Test MSE** drops!",
    "hint": "Higher train MSE by design."
  },
  {
    "id": "reg6_faq_20_alpha_too_huge_underfit",
    "question": "How do you know if `alpha` was tuned WAY TOO LARGE inside `RidgeCV`?",
    "answer": "`Train MSE` AND `Val MSE` both climb cleanly near sample target variance `var(y)`, with all coefficients squashed near `0.00` (**Over-regularized Underfit!**).",
    "hint": "Heavy over-shrinkage signals excessive `alpha`."
  },
  {
    "id": "reg6_faq_21_hoerl_kennard_1970",
    "question": "Who originally published **Ridge Regression** in Technometrics (`1970`)?",
    "answer": "**Arthur Hoerl and Robert Kennard** (`naming 'ridge trace' along stabilized diagonals`).",
    "hint": "Classic 1970 statistics milestone."
  },
  {
    "id": "reg6_faq_22_ridge_weight_decay_link",
    "question": "Check what happens to Ridge gradient vs OLS gradient: `grad_Ridge = grad_OLS + ?`.",
    "answer": "`+ 2 * λ * w` (`smooth proportional weight decay pushing w cleanly toward 0 every GD step!`).",
    "hint": "Weight decay equivalence (`w <- (1 - 2ηλ)w - η grad_OLS`)."
  },
  {
    "id": "reg6_faq_23_l2_is_weight_decay",
    "question": "Wait: Look at `w <- (1 - 2ηλ)w - η grad_OLS`! Why is **L2 Regularization** called **Weight Decay** in Deep Learning optimizers?",
    "answer": "Because adding `λ ||w||_2^2` mathematically multiplies `w` by shrinking factor `(1 - 2ηλ) < 1` at every gradient update!",
    "hint": "Exact link between L2 penalty & DL weight decay."
  },
  {
    "id": "reg6_faq_24_dense_truth_favors_ridge",
    "question": "When `P = 100` features are ALL moderately useful (`dense true weights ~ N(0, 1)`), compare Ridge vs Lasso test error.",
    "answer": "**Ridge cleanly beats Lasso**, because dropping variables to exact `0` loses small real signals while shrinking uniformly preserves dense energy!",
    "hint": "Dense truth favors Ridge L2."
  },
  {
    "id": "reg6_faq_25_ridge_one_sentence",
    "question": "Summarize Ridge Regression cleanly in one crisp takeaway.",
    "answer": "Ridge (`+λ||w||₂²`) guarantees unique invertible solutions `(X^T X + λI)^-1 X^T y` that evenly group correlated features and slash estimation variance without erasing columns.",
    "hint": "Guaranteed invertibility + dense variance cure."
  }
];

export default questions;
