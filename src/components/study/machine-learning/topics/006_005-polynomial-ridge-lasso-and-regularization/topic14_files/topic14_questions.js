const questions = [
  {
    "id": "reg14_faq_1_overfit_gap_sig",
    "question": "How do you recognize **Overfitting** immediately from Training Error vs. Validation Error?",
    "answer": "Training Error sits very **low (`~0`)** while Validation Error sits **much higher (`wide generalization gap`)**.",
    "hint": "Wide train-to-val gap."
  },
  {
    "id": "reg14_faq_2_giant_weights_overfit",
    "question": "Why does **Overfitting** frequently show **giant positive/negative weights (`||w|| = 500+`)** in linear/polynomial models?",
    "answer": "To weave sharply through random noise ripples between adjacent training points, adjacent powers cancel wildly (`e.g. +800 x^5 - 795 x^4`).",
    "hint": "Noise chasing causes wild weight cancellation."
  },
  {
    "id": "reg14_faq_3_reg_blocks_cancellation",
    "question": "How does **Regularization** cure that giant-weight overfitting cleanly?",
    "answer": "Adds norm budget penalty (`λ ||w||^2` or `α ||w||_1`), making huge erratic compensating weights prohibitively expensive.",
    "hint": "Caps effective flexibility."
  },
  {
    "id": "reg14_faq_4_train_up_test_down",
    "question": "Why does **Regularization** slightly **INCREASE Training Error** while improving **Validation / Test Error**?",
    "answer": "Deliberately declines fitting noisy training jitters (`small extra bias`) in order to avoid catastrophic variance swings on unseen inputs!",
    "hint": "Bias-for-variance trade."
  },
  {
    "id": "reg14_faq_5_bishop_jitter_l2",
    "question": "State **Bishop's Theorem (1995)** linking **Data Augmentation (`Gaussian jitter`)** to **Ridge (`L2`)**!",
    "answer": "Training MSE with small zero-mean random Gaussian noise `N(0, σ_jit^2)` added to inputs equals OLS plus **`N * σ_jit^2 * ||w||_2^2`** (**exact L2 Tikhonov penalty!**).",
    "hint": "Input jitter = L2 regularization!"
  },
  {
    "id": "reg14_faq_6_early_stop_implicit_l2",
    "question": "How does **Early Stopping** act as implicit regularization in Gradient Descent or Deep Neural Nets?",
    "answer": "Halting training right at Validation Loss minimum keeps weights closer to initialization `w_0 = 0`, creating an effective compact **L2 radius cap**.",
    "hint": "Restricts path distance from origin."
  },
  {
    "id": "reg14_faq_7_restore_best_ckpt",
    "question": "When adding **Early Stopping**, why must you save and restore the **best checkpoint (`min_val_loss`)** rather than simply stopping `patience` steps later?",
    "answer": "Right after optimal generalization stops, the final `patience` epochs have already stepped slightly into overfitting!",
    "hint": "Restore best historical validation weights."
  },
  {
    "id": "reg14_faq_8_over_reg_underfits",
    "question": "What happens if you crank regularization `λ` **TOO HIGH (`λ = 100,000`)** while fighting overfitting?",
    "answer": "Crushes weights cleanly down toward `0`, flipping model from High Variance straight into **High Bias (`Underfitting`)**!",
    "hint": "Excessive shrinkage underfits."
  },
  {
    "id": "reg14_faq_9_dont_reg_high_bias",
    "question": "If your linear model already exhibits **High Bias (`Train Error 40%, Val Error 42%`)**, will adding `Ridge` help?",
    "answer": "**NO!** Adding regularization will restrict capacity further and drive **BOTH errors higher (`45%, 47%`)**!",
    "hint": "Never apply extra penalty to High Bias!"
  },
  {
    "id": "reg14_faq_10_cv_prevents_hyper_overfit",
    "question": "How does **Cross-Validation (`k-fold CV`)** protect against accidentally overfitting hyperparameters (`d, λ`) themselves?",
    "answer": "Evaluates every `(d, λ)` cleanly across `k` disjoint held-out folds before locking the final winning model, preventing single-split luck.",
    "hint": "Prevents tuning overfitting."
  },
  {
    "id": "reg14_faq_11_dropout_anti_overfit",
    "question": "What is **`Dropout` (`e.g. p = 0.5`)** in Multi-Layer Neural Networks geometrically?",
    "answer": "Randomly zeroes `50%` of hidden neurons per training mini-batch—forcing redundant distributed representations and acting like an **implicit ensemble** that fights overfitting cleanly!",
    "hint": "Neural stochastic ensemble regularizer."
  },
  {
    "id": "reg14_faq_12_tree_reg_knobs",
    "question": "List 3 equivalent regularization controls inside **Decision Trees & Gradient Boosting (`XGBoost/LightGBM`)**.",
    "answer": "`max_depth` limit (`complexity cap`), `min_samples_leaf` / `min_child_weight`, and shrinkage `learning_rate` (`+ subsampling & reg_lambda`)!",
    "hint": "Tree complexity & shrinkage guards."
  },
  {
    "id": "reg14_faq_13_small_batch_flat_minima",
    "question": "Does **Batch Size** in SGD (`small batch 32 vs giant full batch`) act as mild implicit regularization?",
    "answer": "**Yes!** Mini-batch gradient noise acts like stochastic perturbation pushing parameters away from sharp narrow overfit minima toward wider flat basins!",
    "hint": "Stochastic noise flattens sharp minima."
  },
  {
    "id": "reg14_faq_14_feature_bloat_var",
    "question": "Why can **Unweighted Feature Engineering (`adding 500 unregularized derived features`)** trigger massive overfitting?",
    "answer": "Raises parameter count `P` cleanly toward `N` (`inflating Variance ~ P/N`) whenever `λ = 0`!",
    "hint": "Feature bloat increases variance."
  },
  {
    "id": "reg14_faq_15_more_data_vs_reg",
    "question": "Compare **Data Collection (`10x more diverse N`)** vs **Regularization (`increase λ`)** for taming Variance.",
    "answer": "Both shrink Variance cleanly! Increasing real diverse `N` narrows variance **without adding bias** (`if affordable`); increasing `λ` slashes variance instantaneously on **fixed finite `N`**.",
    "hint": "More real data vs instant algebraic penalty."
  },
  {
    "id": "reg14_faq_16_lambda_star_bias_var_balance",
    "question": "Check: What happens to **Bias** and **Variance** simultaneously when `λ` steps up from `0 -> λ*`?",
    "answer": "**Variance drops sharply** while **Bias rises gently**—total expected error `(Bias^2 + Variance)` decreases down to clean minimum `λ*`!",
    "hint": "Steep variance drop outweighs slight bias bump."
  },
  {
    "id": "reg14_faq_17_dups_dont_fix_var",
    "question": "Wait: Could collecting **10x exact DUPLICATE rows** fix High Variance overfitting (`no new info!`)?",
    "answer": "**No!** Identical duplicates replicate the exact same noise (`except subtly rescaling unnormalized SSE Ridge alpha!`—true variance reduction requires **fresh independent** data or jittered augmentations!).",
    "hint": "Need independent samples, not clones."
  },
  {
    "id": "reg14_faq_18_label_smoothing_reg",
    "question": "What is **`Label Smoothing` (`e.g. 0/1 -> 0.05/0.95`)** in Classification regularization?",
    "answer": "Stops logits from racing cleanly toward `±infinity` on training confidence, calming overfit decision confidence nicely!",
    "hint": "Target smoothing prevents logit blowup."
  },
  {
    "id": "reg14_faq_19_visual_smooth_curve",
    "question": "How do you measure if **`λ*` regularized your Polynomial model cleanly** visually?",
    "answer": "Predicted curve traces smooth underlying trend right through center of data cloud without snapping sharply through outlier dots!",
    "hint": "Smooth visually plausible trajectory."
  },
  {
    "id": "reg14_faq_20_ridge_cures_runge",
    "question": "Why does **Runge's boundary explosion (`d = 12`)** vanish cleanly when paired with `Ridge(λ = 1.0)`?",
    "answer": "Edge oscillations require enormous alternating high-power weights; L2 crushes those huge alternating weights cleanly so the fitted curve stays gentle near borders!",
    "hint": "L2 crushes giant boundary oscillations."
  },
  {
    "id": "reg14_faq_21_bishop_lam_calc",
    "question": "Verify Bishop Jitter check: if `X` has `100` rows and you jitter features with std `σ = 0.1`, roughly what equivalent `SSE`-scale Ridge `λ` does that produce?",
    "answer": "`λ ~ N * σ^2 = 100 * 0.01 = 1.0`!",
    "hint": "Quick `N * σ^2` estimate."
  },
  {
    "id": "reg14_faq_22_ensembling_cuts_var",
    "question": "Can **Ensembling (`averaging 50 independent models`)** reduce overfitting even if individual models have low regularization?",
    "answer": "**Yes (`Random Forest / Bagging`)**—averaging uncorrelated high-variance predictors cuts variance down toward `~1/M` cleanly!",
    "hint": "Ensemble variance cancellation."
  },
  {
    "id": "reg14_faq_23_tiny_gap_dont_overreg",
    "question": "If `Train R^2 = 0.999` and `Val R^2 = 0.998`, should you still add heavy regularization just because `0.999` looks high?",
    "answer": "**No!** Tiny `0.001` gap with near-perfect validation score indicates zero harmful overfitting (`don't force unnecessary bias onto a clean signal!`).",
    "hint": "Check *gap*, not just high train score!"
  },
  {
    "id": "reg14_faq_24_stakeholder_reg_proof",
    "question": "What single plot best proves to stakeholders that Regularization eliminated Overfitting?",
    "answer": "Dual **Learning/Validation Curve** showing `Val MSE` dropping sharply (`and Train-Val gap narrowing`) as `λ` moves cleanly from `0 -> λ*`!",
    "hint": "Clear visual before/after curve."
  },
  {
    "id": "reg14_faq_25_reg_overfit_golden_rule",
    "question": "Summarize **Regularization & Overfitting** in one golden rule.",
    "answer": "Regularization prevents noise memorization by bounding parameter capacity (`L2, L1, Early Stop, Jitter`); apply it whenever **Train–Validation gap** signals Variance, never blindly onto High-Bias underfits!",
    "hint": "Target the Train-Val gap cleanly."
  }
];

export default questions;
