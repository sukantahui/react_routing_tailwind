const questions = [
  {
    "id": "reg11_faq_1_trace_vs_path_visual",
    "question": "Describe the visual difference between a **Ridge Coefficient Trace** and a **Lasso Coefficient Path** (`against log λ`).",
    "answer": "Ridge paths form **smooth continuous exponential curves** approaching zero asymptotically; Lasso paths form **piecewise-linear segments** hitting exact `0.0` at sharp breakpoints!",
    "hint": "Smooth asymptotic curves vs sharp linear zero-hits."
  },
  {
    "id": "reg11_faq_2_global_norm_monotone",
    "question": "Does increasing `λ` GUARANTEE that **total vector norm** shrinks monotonically in Ridge (`||w||_2`) and Lasso (`||w||_1`)?",
    "answer": "**Yes!** Both overall penalty norms strictly decrease (`or stay 0`) as `λ` grows.",
    "hint": "Global norm monotonicity guaranteed."
  },
  {
    "id": "reg11_faq_3_indiv_coef_nonmonotone",
    "question": "Wait: Does increasing `λ` ALSO guarantee every *individual* coefficient `|w_j|` decreases strictly monotonically?",
    "answer": "**No!** Correlated predictors (`or rival suppressor pairs`) can let one individual weight temporarily bump up cleanly while global norm shrinks!",
    "hint": "Global norm shrinks; individual components can wiggle."
  },
  {
    "id": "reg11_faq_4_sign_flip_curative",
    "question": "What causes a **noisiest OLS weight (`like -42 on twin x_2`)** to flip sign right at small `λ = 0.2`?",
    "answer": "Tiny L2 penalty eliminates artificial opposite-sign noise cancellation (`+44 vs -42`), letting both correlated weights reveal shared true positive sign!",
    "hint": "Suppresses collinear sign inversion."
  },
  {
    "id": "reg11_faq_5_unscale_coef_units",
    "question": "Why must you convert coefficients back via **`w_raw = w_scaled / std_X`** before reporting dollar impact per unit?",
    "answer": "`StandardScaler` fit units of standard deviations (`1-sigma change`); dividing by `std_X` restores original raw physical units (`$/sq-ft`).",
    "hint": "Restores domain physical slope units."
  },
  {
    "id": "reg11_faq_6_unscale_intercept_undo",
    "question": "And how must **intercept `b_scaled`** transform back to **`b_raw`**?",
    "answer": "`b_raw = b_scaled - sum( (w_scaled_j / std_X_j) * mean_X_j )` (`note intercept holds 0 if target wasn't centered too, else mean(y)`!).",
    "hint": "Exact affine intercept undo formula."
  },
  {
    "id": "reg11_faq_7_no_naive_pvals_reg",
    "question": "Explain why **OLS t-test p-values** should NOT simply be copied directly onto regularized Ridge/Lasso coefficients!",
    "answer": "Regularized coefficients carry **deliberate shrinkage bias (`and Lasso selection bias`)**, violating classical unbiased Gauss-Markov normal standard errors!",
    "hint": "Don't run naive p-values post-selection."
  },
  {
    "id": "reg11_faq_8_noise_early_exit",
    "question": "What happens to **irrelevant zero-signal columns** first along a **Lasso Path** vs **Ridge Trace** as penalty grows from `0 -> alpha_max`?",
    "answer": "Under Lasso, weak noise features dive rapidly straight to **`0.0` (`exact drop`)**; under Ridge, they linger as tiny noisy floats `[0.02, -0.01, ...]`!",
    "hint": "Early Lasso pruning vs dense Ridge residuals."
  },
  {
    "id": "reg11_faq_9_steep_drop_identifies_collinear",
    "question": "In a Ridge Trace (`plot w_j vs λ`), which columns show steep sharp initial curves right after `λ = 0` (`e.g. λ in [0, 0.1]`)?",
    "answer": "**Strongly multicollinear predictors** (`high Variance Inflation Factor`), whose inflated unstable OLS estimates immediately collapse!",
    "hint": "Diagnostic signature of multicollinearity."
  },
  {
    "id": "reg11_faq_10_flat_trace_true_signal",
    "question": "Which columns hold nearly horizontal stable traces across `λ in [0, 0.5]`?",
    "answer": "**Cleanly orthogonal strong signal predictors** (`low correlation, genuine predictive power`).",
    "hint": "Robust stable drivers."
  },
  {
    "id": "reg11_faq_11_enet_path_grouping",
    "question": "What happens to **ElasticNet** coefficient paths compared to plain Lasso?",
    "answer": "Paths stay piecewise-smooth yet allow **correlated twins to shrink & drop/stay together** cleanly instead of dropping one abruptly at random!",
    "hint": "Smoothly groups twins on Lasso path."
  },
  {
    "id": "reg11_faq_12_intercept_only_survives",
    "question": "At `α = alpha_max` in Lasso, which parameter remains **non-zero** cleanly (`assuming mean(y) != 0`)?",
    "answer": "Strictly the unregularized **intercept (`b = mean(y)`)**, while all `P` slope weights `w_j = 0.0`!",
    "hint": "Constant mean baseline."
  },
  {
    "id": "reg11_faq_13_orthogonal_shrinkage_clean",
    "question": "Wait: What happens to coefficient shrinkage if all input columns are **purely orthogonal (`X^T X = n I`)** (`e.g. PCA principal components!`)?",
    "answer": "Ridge scales EVERY coordinate uniformly (`w_j / (1 + λ/n)`), while Lasso subtracts uniform constant (`sign(w_j)*max(0, |w_j| - α)`) cleanly without sign flips!",
    "hint": "Orthogonal predictors show pure canonical shrinkage."
  },
  {
    "id": "reg11_faq_14_ortho_strictly_monotone",
    "question": "In that orthogonal case (`X^T X = n I`), does ANY individual weight EVER bump up or flip sign as `λ` grows?",
    "answer": "**Never!** Without off-diagonal correlations, every single feature shrinks strictly monotonically directly toward `0`!",
    "hint": "Correlations alone cause non-monotonic bumps."
  },
  {
    "id": "reg11_faq_15_std_beta_comparison",
    "question": "If `w_scaled` has large weight `w_scaled_1 = +4.2` (`standardized data`) and `w_scaled_2 = +0.1`, what does that compare directly?",
    "answer": "Feature 1 changes predicted `y` by **`4.2` units per +1 SD** (`42x stronger standardized impact than Feature 2!`).",
    "hint": "Direct standardized effect-size comparison."
  },
  {
    "id": "reg11_faq_16_ridge_preserves_hierarchy",
    "question": "True or False: 'Applying L2 penalty makes all feature weights equal to each other.'",
    "answer": "**False!** L2 shrinks all weights toward `0` proportionally (`and splits only equally correlated twins`), while stronger predictors always keep larger equilibrium magnitudes!",
    "hint": "Preserves relative signal hierarchy."
  },
  {
    "id": "reg11_faq_17_weight_var_plummets",
    "question": "How does **L2 penalty (`Ridge`)** change **Residual Variance vs Weight Variance** as `λ` grows?",
    "answer": "Weight variance **`Var(w_hat)` plummets** cleanly (`(X^T X + λI)^-1 X^T X (X^T X + λI)^-1`), while tiny squared bias increases smoothly until crossing at `λ*`!",
    "hint": "Tightens weight confidence stability."
  },
  {
    "id": "reg11_faq_18_exact_ieee_zero",
    "question": "Check: In `sklearn Lasso`, why can `lasso.coef_` show `0.0` (`exact floating point zero`)?",
    "answer": "Coordinate Descent explicitly sets `w[j] = 0.0` cleanly whenever `|rho_j| <= alpha` (`no roundoff fuzz!`).",
    "hint": "Clean IEEE zero assignment."
  },
  {
    "id": "reg11_faq_19_asymptotic_nonzero",
    "question": "Does `Ridge` ever set a small feature `w_j = 1e-8` to exact `0.0` mathematically (`ignore float underflow`)?",
    "answer": "**No**—even for `λ = 10,000`, `w_j` stays proportional to `(X_j^T y) / λ != 0` unless correlation `X_j^T r == 0` identically!",
    "hint": "Mathematically asymptotic non-zero."
  },
  {
    "id": "reg11_faq_20_quad_saving_demo",
    "question": "If adding `λ = 1.0` shrinks `w_1` from `10.0 -> 9.0`, how much did `||w_1||^2` penalty drop (`from 100 -> 81`)?",
    "answer": "Shrinks L2 penalty by **`19` (`19%`)** with only a `10%` drop in coefficient value (`illustrative of quadratic shrinkage efficiency!`).",
    "hint": "Quadratic saving for slight linear shrinkage."
  },
  {
    "id": "reg11_faq_21_sklearn_lasso_path_fn",
    "question": "Can you track **Regularization Paths** in scikit-learn without writing a `for` loop yourself?",
    "answer": "**Yes!** `sklearn.linear_model.lasso_path(X, y)` and `enet_path(X, y)` compute exact full-grid coefficient matrices directly!",
    "hint": "Built-in efficient warm-start paths."
  },
  {
    "id": "reg11_faq_22_warm_start_path_speed",
    "question": "Why is **`warm_start`** used internally by `lasso_path` / `LassoCV`?",
    "answer": "Starting Coordinate Descent at `(alpha_{t-1})`'s converged weights makes `(alpha_t)` converge in just a handful of iterations (`massive speedup!`).",
    "hint": "Sequential warm starts accelerate sweeps 10x."
  },
  {
    "id": "reg11_faq_23_consistent_sign_trust",
    "question": "What if a strong feature weight stays **negative (`-3.5`)** cleanly from `λ=0` all the way to `λ=10` (`never flipping sign`)?",
    "answer": "Strong trustworthy negative relationship cleanly validated against collinearity artifacts!",
    "hint": "Consistent sign = trustworthy causal direction candidate."
  },
  {
    "id": "reg11_faq_24_ridge_trace_heuristic",
    "question": "State how to visually read a **Ridge Trace** to pick a sensible regularization zone without peeking at test labels (`heuristic`).",
    "answer": "Scan left-to-right past initial wild opposing collapses right to where all curves **settle calmly**, then pick `λ` inside that stable plateau (`confirmed rigorously via CV`).",
    "hint": "Calm-plateau heuristic + CV validation."
  },
  {
    "id": "reg11_faq_25_coef_effect_summary",
    "question": "In one crisp contrast, summarize coefficient trajectories in **L2 Ridge vs. L1 Lasso**.",
    "answer": "Ridge glides all weights smoothly along round trajectories cleanly settling collinear twins together without hitting zero; Lasso marches piecewise straight onto exact `0.0` axes, dropping weakest predictors sequentially!",
    "hint": "Smooth asymptotic glide vs piecewise zero-drop."
  }
];

export default questions;
