/**
 * Topic 8: Model training
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why does unscaled features (`0.1 vs 2,000,000`) break Gradient Descent cleanly?",
    "shortAnswer": "Gradient magnitudes along ₹2M axis dominate `10^12x` larger than DTI, forcing violent oscillation unless scaled.",
    "explanation": "Gradient magnitudes along ₹2M axis dominate `10^12x` larger than DTI, forcing violent oscillation unless scaled.",
    "hint": "Apply StandardScaler inside Pipeline.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"Z = (X - mu)/sd\""
  },
  {
    "id": 2,
    "question": "What does scikit-learn's `ConvergenceWarning: lbfgs failed to converge` usually mean?",
    "shortAnswer": "Solver hit `max_iter` prematurely due to unscaled features or collinear columns (`scale + increase max_iter cleanly`).",
    "explanation": "Solver hit `max_iter` prematurely due to unscaled features or collinear columns (`scale + increase max_iter cleanly`).",
    "hint": "Scale X & bump max_iter.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"scale + max_iter\""
  },
  {
    "id": 3,
    "question": "What differentiates `Batch GD`, `Mini-Batch SGD`, & `Closed-Form OLS`?",
    "shortAnswer": "Closed-form solves normal equations exact in 1 shot (`small p`); Batch checks full array; Mini-Batch updates per random slice cleanly for giant N.",
    "explanation": "Closed-form solves normal equations exact in 1 shot (`small p`); Batch checks full array; Mini-Batch updates per random slice cleanly for giant N.",
    "hint": "Match solver to N & p.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"lstsq_vs_sgd\""
  },
  {
    "id": 4,
    "question": "Why MUST Early Stopping check a Validation fold rather than `X_test`?",
    "shortAnswer": "Using `X_test` loss to decide stopping iteration `t*` optimizes indirectly on `X_test` (`leaks test!`).",
    "explanation": "Using `X_test` loss to decide stopping iteration `t*` optimizes indirectly on `X_test` (`leaks test!`).",
    "hint": "Monitor separate validation slice.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"early_stop_on_val\""
  },
  {
    "id": 5,
    "question": "How do Learning Curves diagnose `'Should I collect more rows?'` vs `'Need better features?'`?",
    "shortAnswer": "Widening `Train >> Val` gap (`High Variance`) benefits from more data; high flat converged errors (`High Bias`) demand richer features/capacity.",
    "explanation": "Widening `Train >> Val` gap (`High Variance`) benefits from more data; high flat converged errors (`High Bias`) demand richer features/capacity.",
    "hint": "Read convergence gap vs floor.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"learning_curve\""
  },
  {
    "id": 6,
    "question": "Why refit winning model on **100% `Train_Pool`** after completing 5-Fold CV model selection?",
    "shortAnswer": "5-Fold fits used only 80% slices—final production refit leverages full 100% `Train_Pool` cleanly without overfitting Test.",
    "explanation": "5-Fold fits used only 80% slices—final production refit leverages full 100% `Train_Pool` cleanly without overfitting Test.",
    "hint": "Maximize training signal safely.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"champion.fit(X_pool, y_pool)\""
  },
  {
    "id": 7,
    "question": "Why MUST weights remain identical across runs (`Deterministic Seed Control`)?",
    "shortAnswer": "Fixing `random_state` across data splits, K-Means, Trees, & initializers ensures reproducible CI/grading verification.",
    "explanation": "Fixing `random_state` across data splits, K-Means, Trees, & initializers ensures reproducible CI/grading verification.",
    "hint": "Seed every stochastic component.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"random_state=42\""
  },
  {
    "id": 8,
    "question": "How does `warm_start=True` or Mini-Batch differ from refitting from scratch cleanly?",
    "shortAnswer": "Resumes iterative optimization; useful for learning-curve diagnostics—for final clean release, always fit fresh from clean start!",
    "explanation": "Resumes iterative optimization; useful for learning-curve diagnostics—for final clean release, always fit fresh from clean start!",
    "hint": "Clean deterministic final fit.",
    "level": "Basic",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"fresh_final_fit\""
  },
  {
    "id": 9,
    "question": "What causes exploding gradients / `NaN` weights during manual gradient descent?",
    "shortAnswer": "Excessively large learning rate `eta`, unclipped extreme float inputs, or `log(0)` unclipped probabilities.",
    "explanation": "Excessively large learning rate `eta`, unclipped extreme float inputs, or `log(0)` unclipped probabilities.",
    "hint": "Clip probabilities (`1e-12`), scale X, cut eta.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"clip_prob + scale\""
  },
  {
    "id": 10,
    "question": "Why inspect **Training Time (`fit_seconds`)** beside validation score?",
    "shortAnswer": "A candidate requiring 40 minutes to gain `+0.001` slows automated weekly retraining and tuning pipelines needlessly.",
    "explanation": "A candidate requiring 40 minutes to gain `+0.001` slows automated weekly retraining and tuning pipelines needlessly.",
    "hint": "Track fit duration cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"log_fit_sec\""
  },
  {
    "id": 11,
    "question": "How does `class_weight='balanced'` adjust optimization loss on 5% rare fraud?",
    "shortAnswer": "Upweights minority samples cleanly by `N / (2 * N_c)` inside training gradients (`note: shifts raw predicted probabilities upward -> recalibrate if using PD*!`).",
    "explanation": "Upweights minority samples cleanly by `N / (2 * N_c)` inside training gradients (`note: shifts raw predicted probabilities upward -> recalibrate if using PD*!`).",
    "hint": "Remember calibration shift!",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"class_weight_recalibrate\""
  },
  {
    "id": 12,
    "question": "Why NEVER pass `y_test` during Pipeline fitting (`pipe.fit(X_pool, y_pool)` only)?",
    "shortAnswer": "Any visibility of test rows into transformers or estimators invalidates benchmark honesty completely.",
    "explanation": "Any visibility of test rows into transformers or estimators invalidates benchmark honesty completely.",
    "hint": "Strict argument separation.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"fit(X_pool, y_pool)\""
  },
  {
    "id": 13,
    "question": "What numerical trick prevents `exp(-z)` float overflow inside manual `sigmoid(z)`?",
    "shortAnswer": "Clip `z` cleanly to `[-500, 500]` (or branch numerically for `z < 0`) prior to exponentiation.",
    "explanation": "Clip `z` cleanly to `[-500, 500]` (or branch numerically for `z < 0`) prior to exponentiation.",
    "hint": "Guard float exponentials cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"np.clip(z, -500, 500)\""
  },
  {
    "id": 14,
    "question": "When does **Gradient Clipping (`||g|| <= M`)** protect non-linear/deep training?",
    "shortAnswer": "Caps rare huge outlier error steps (`extreme noisy row`) from kicking weights into divergence.",
    "explanation": "Caps rare huge outlier error steps (`extreme noisy row`) from kicking weights into divergence.",
    "hint": "Stabilizes stochastic training.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"clip_grad_norm\""
  },
  {
    "id": 15,
    "question": "Why audit trained weight magnitudes (`||w||`) under Ridge vs unregularized OLS?",
    "shortAnswer": "Huge opposing `+10,400 / -10,398` weights expose runaway collinearity instability (`Ridge shrinks cleanly to +1.8 / +1.6`).",
    "explanation": "Huge opposing `+10,400 / -10,398` weights expose runaway collinearity instability (`Ridge shrinks cleanly to +1.8 / +1.6`).",
    "hint": "Inspect extreme coefficient explosions.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"check_coef_norms\""
  },
  {
    "id": 16,
    "question": "Can categorical rare classes unseen in Fold #1 cause crashes during `refit`?",
    "shortAnswer": "`OneHotEncoder(handle_unknown='ignore')` absorbs rare categories gracefully without failing array shapes.",
    "explanation": "`OneHotEncoder(handle_unknown='ignore')` absorbs rare categories gracefully without failing array shapes.",
    "hint": "Protect category encodings cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"handle_unknown='ignore'\""
  },
  {
    "id": 17,
    "question": "Why store exact fitted library versions (`numpy, pandas, sklearn`) alongside trained artifacts?",
    "shortAnswer": "Cross-version pickle breaks (`sklearn 1.2 -> 1.6`) crash inference servers silently if unpinned!",
    "explanation": "Cross-version pickle breaks (`sklearn 1.2 -> 1.6`) crash inference servers silently if unpinned!",
    "hint": "Pin `requirements.txt` / ONNX.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"pin_versions\""
  },
  {
    "id": 18,
    "question": "What checks validate a finished Final Refit immediately post-training?",
    "shortAnswer": "Check finite non-NaN weights, monotonic domain coefficient polarity, single-row dry-run speed, & exact Train score match.",
    "explanation": "Check finite non-NaN weights, monotonic domain coefficient polarity, single-row dry-run speed, & exact Train score match.",
    "hint": "Automated post-fit sanity tests.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"post_fit_assertions\""
  },
  {
    "id": 19,
    "question": "How does `warmth / L2 decay` help linear models handle noisy rare dummy columns cleanly?",
    "shortAnswer": "Shrinks rare category coefficients containing 3 samples smoothly toward zero instead of memorizing noise.",
    "explanation": "Shrinks rare category coefficients containing 3 samples smoothly toward zero instead of memorizing noise.",
    "hint": "L2 shrinks sparse OHE tails.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"ridge_for_sparse_ohe\""
  },
  {
    "id": 20,
    "question": "Why avoid oversampling `100x` blindly inside small training splits?",
    "shortAnswer": "Repeating minority anomalies creates overconfident duplicated splits; use modest class weights or clean threshold tuning (`tau*`).",
    "explanation": "Repeating minority anomalies creates overconfident duplicated splits; use modest class weights or clean threshold tuning (`tau*`).",
    "hint": "Adjust threshold before blind cloning.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"tau_star_or_weights\""
  },
  {
    "id": 21,
    "question": "Should `Target Scaler` (`StandardScaler(y)` or `log1p(y)`) stay wrapped INSIDE the serialized estimator too?",
    "shortAnswer": "YES—else production predictions arrive on `log-scale` (`13.8` instead of `₹9,85,000`) cleanly crashing dashboards!",
    "explanation": "YES—else production predictions arrive on `log-scale` (`13.8` instead of `₹9,85,000`) cleanly crashing dashboards!",
    "hint": "Wrap `TransformedTargetRegressor`.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"atomic_target_wrapper\""
  },
  {
    "id": 22,
    "question": "Why check `Loss Curve Plateau` rather than picking fixed `epochs=10` arbitrarily?",
    "shortAnswer": "Early plateau stopping ensures weights actually converged near optimal parameters without wasting epochs cleanly.",
    "explanation": "Early plateau stopping ensures weights actually converged near optimal parameters without wasting epochs cleanly.",
    "hint": "Confirm plateau convergence.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"check_loss_plateau\""
  },
  {
    "id": 23,
    "question": "How do tree ensembles (`max_depth=4, min_samples_leaf=20`) control training variance structurally?",
    "shortAnswer": "Guarantees every decision leaf summarizes at least 20 training examples (`impossible to memorize 1 noisy point!`).",
    "explanation": "Guarantees every decision leaf summarizes at least 20 training examples (`impossible to memorize 1 noisy point!`).",
    "hint": "Leaf size constraints cure noise.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"min_samples_leaf=20\""
  },
  {
    "id": 24,
    "question": "What confirms training didn't silently ignore regularization (`e.g. passing wrong C=1e9`)?",
    "shortAnswer": "Monitor Training vs CV curve across `C = 0.01 .. 100` cleanly showing smooth U/rise-then-plateau validation behavior.",
    "explanation": "Monitor Training vs CV curve across `C = 0.01 .. 100` cleanly showing smooth U/rise-then-plateau validation behavior.",
    "hint": "Check regularization sweep sensitivity.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"sweep_C_alpha\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 9 Model Training best practice:",
    "shortAnswer": "Standardize inside Pipeline -> Verify Smooth Loss Convergence -> Avoid X_test Early Stop -> Refit 100% Train_Pool & Bundle!",
    "explanation": "Standardize inside Pipeline -> Verify Smooth Loss Convergence -> Avoid X_test Early Stop -> Refit 100% Train_Pool & Bundle!",
    "hint": "Clean reproducible convergence.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Model training\n# Key Takeaway Check\nrule_check = \"scale_converge_refit_bundle\""
  }
];

export default questions;
