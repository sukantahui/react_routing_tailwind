const questions = [
  {
    "id": "perc8_faq_1_epoch_def",
    "question": "Define one **Epoch** in Perceptron training cleanly.",
    "answer": "One full iteration visiting every sample in the training dataset once.",
    "hint": "Full training dataset sweep."
  },
  {
    "id": "perc8_faq_2_why_shuffle_epochs",
    "question": "Why is **row shuffling** before every epoch standard best practice?",
    "answer": "Breaks systematic class sorting (`e.g. all 0s followed by all 1s`) that causes severe weight oscillation across cycles.",
    "hint": "Balances opposing updates."
  },
  {
    "id": "perc8_faq_3_zero_error_stop",
    "question": "What triggers **Early Convergence Stopping** inside a separable Perceptron loop?",
    "answer": "Completion of one entire epoch with **`mistakes == 0`** (`since weights won't ever change again!`).",
    "hint": "Zero errors across entire pass."
  },
  {
    "id": "perc8_faq_4_max_iter_safeguard",
    "question": "Why MUST every Perceptron implementation enforce a `max_iter` safeguard?",
    "answer": "On non-linearly-separable or noisy datasets, `mistakes == 0` is mathematically impossible (`infinite loop otherwise!`).",
    "hint": "Safeguard against non-convergence."
  },
  {
    "id": "perc8_faq_5_novikoff_terms",
    "question": "What are the three terms inside **Novikoff's Mistake Bound `(R / gamma)^2`**?",
    "answer": "`R = max_i ||x_aug, i||_2` (data radius) and `gamma` (`minimum Euclidean margin achieved by some separating unit normal`).",
    "hint": "Radius divided by margin squared."
  },
  {
    "id": "perc8_faq_6_half_gamma_4x_mistakes",
    "question": "If margin `gamma` is cut in half (`more tightly packed opposing classes`), by what factor does Novikoff's mistake ceiling grow?",
    "answer": "**`4x`** (`(R / (0.5*gamma))^2 = 4 * (R/gamma)^2`).",
    "hint": "Inverse quadratic sensitivity to margin!"
  },
  {
    "id": "perc8_faq_7_pocket_algorithm",
    "question": "What is the **Pocket Algorithm** (Gallant 1990) and when do you use it?",
    "answer": "Keeps a copy of `(w_best, b_best)` in a 'pocket' whenever the latest weights yield the **lowest cumulative training errors** seen so far—essential when data has overlapping label noise!",
    "hint": "Prevents noisy final step corruption."
  },
  {
    "id": "perc8_faq_8_online_vs_batch",
    "question": "How does **Online Training** differ mechanically from **Batch Training** in a Perceptron?",
    "answer": "Online updates `w` immediately inside each sample mistake; Batch sums `η e_i x_i` over ALL samples first and executes ONE combined update per epoch.",
    "hint": "Per-sample vs per-epoch updates."
  },
  {
    "id": "perc8_faq_9_averaged_perc_test",
    "question": "Compare **Averaged Perceptron** vs. final-iterate Perceptron weights on noisy test data.",
    "answer": "Averaged Perceptron averages `w` across all steps (`weighting survived boundaries longer!`), cutting test variance drastically on noisy boundaries.",
    "hint": "Survival-weighted stable boundary."
  },
  {
    "id": "perc8_faq_10_sklearn_tol_stop",
    "question": "In scikit-learn `Perceptron(tol=1e-3, n_iter_no_change=5)`, what stops training before `max_iter`?",
    "answer": "If validation/training loss fails to improve by at least `tol` across `5` consecutive epochs (`early_stopping`), training halts cleanly.",
    "hint": "Plateau early stopping."
  },
  {
    "id": "perc8_faq_11_non_monotonic_epochs",
    "question": "True or False: 'Training errors per epoch strictly decrease monotonically `[20, 14, 7, 3, 0]` on every separable dataset.'",
    "answer": "**False!** Temporary bumps like `[20, 9, 12, 4, 0]` happen routinely as fixing a corner sample shifts a boundary slightly before converging!",
    "hint": "Cumulative total mistakes remain bounded, even with minor bumps."
  },
  {
    "id": "perc8_faq_12_no_test_early_stop",
    "question": "Why should test evaluation NEVER run inside the training stopping criterion (`use a separate validation split!`)?",
    "answer": "Stopping based directly on `X_test` leaks test information into hyperparameter tuning/early-stopping.",
    "hint": "Keep `test` strictly unseen."
  },
  {
    "id": "perc8_faq_13_warm_start_param",
    "question": "How does `warm_start=True` in scikit-learn affect `.fit()` across calls?",
    "answer": "Resumes training from previously learned `(coef_, intercept_)` instead of resetting weights to zero (`helpful for streaming partial_fit chunks`).",
    "hint": "Continues prior state cleanly."
  },
  {
    "id": "perc8_faq_14_partial_fit_streaming",
    "question": "What scikit-learn method trains an online Perceptron cleanly **one streaming mini-batch at a time**?",
    "answer": "`model.partial_fit(X_chunk, y_chunk, classes=[0, 1])` (`must pass classes list on first call!`).",
    "hint": "Out-of-core streaming updates."
  },
  {
    "id": "perc8_faq_15_no_hessian_needed",
    "question": "Does a Perceptron require computing expensive second-order **Hessians** or **Matrix Inversions (`(X^T X)^-1`)**?",
    "answer": "**No!** First-order dot-product updates run cleanly in `O(d)` memory and compute per sample, scaling to millions of rows.",
    "hint": "Memory-light streaming algorithm."
  },
  {
    "id": "perc8_faq_16_bound_independent_of_n",
    "question": "If `N = 1,000,000` points lie cleanly separable with `R = 2, gamma = 0.1`, approximately how many weight updates COULD occur at worst?",
    "answer": "`(2 / 0.1)^2 = 20^2 = 400` total mistake updates (`out of millions of rows—most rows need zero updates!`).",
    "hint": "Mistake bound doesn't even grow directly with `n`!"
  },
  {
    "id": "perc8_faq_17_mistakes_indep_of_n",
    "question": "Wait: Look closely at that fact—does Novikoff's mistake bound depend directly on sample count `n`?",
    "answer": "**No!** `(R / γ)^2` depends purely on **geometry (`R` and `γ`)**, NOT directly on total dataset count `n` (`though verifying 0 mistakes still sweeps n rows`).",
    "hint": "Mistake count independent of `n`!"
  },
  {
    "id": "perc8_faq_18_sorted_tail_bias",
    "question": "What happens if you disable shuffling AND sort rows strictly `[Class 0..., Class 1...]` with `max_iter = 2`?",
    "answer": "May end right after seeing positive `Class 1` tail (`skewed biased plane toward Class 0`), producing terrible recall/precision balance!",
    "hint": "Sorted tail bias disaster."
  },
  {
    "id": "perc8_faq_19_absorbing_state_zero",
    "question": "If `errors_per_epoch` drops to `0` at Epoch 7, how many updates happen if you force Epoch 8 to run anyway?",
    "answer": "**Zero (`0`)**—once `errors == 0`, every sample passes without triggering a single update!",
    "hint": "Zero errors is an absorbing state."
  },
  {
    "id": "perc8_faq_20_eta_decay_noise",
    "question": "Can adaptive learning rate decay (`η_t = η_0 / (1 + t)`) help noisy non-separable Perceptrons?",
    "answer": "**Yes!** Decaying step size dampens late-epoch boundary bouncing around noisy outliers.",
    "hint": "Reduces asymptotic variance on noise."
  },
  {
    "id": "perc8_faq_21_too_fast_decay",
    "question": "What happens if `learning_rate` decays TOO fast (`say η = 0.0001` after Epoch 1) while starting from far random weights?",
    "answer": "Model stalls halfway before finishing rotation (`underfits cleanly!`).",
    "hint": "Premature step freeze."
  },
  {
    "id": "perc8_faq_22_ovr_stopping",
    "question": "In a 3-class `OvR` Perceptron pipeline, when does total training stop?",
    "answer": "Each binary classifier stops once its own class separates vs rest (`or hits max_iter`).",
    "hint": "Independent binary detectors."
  },
  {
    "id": "perc8_faq_23_check_n_iter_converged",
    "question": "How do you measure if training actually converged cleanly vs timed out at `max_iter`?",
    "answer": "Inspect **`model.n_iter_`** (`< max_iter` means clean convergence/plateau hit) and exact training accuracy (`1.0` if separable!).",
    "hint": "Compare `n_iter_` vs `max_iter`."
  },
  {
    "id": "perc8_faq_24_high_d_trivial_sep",
    "question": "Why is checking training accuracy (`= 1.0`) a valid test ONLY of separability, NOT of real-world test generalization?",
    "answer": "High-dimensional spaces (`d > n`) are almost always trivially separable by chance (`random noise separates cleanly!`), failing completely on new test samples!",
    "hint": "Curse of high `d > n` overfitting!"
  },
  {
    "id": "perc8_faq_25_training_checklist",
    "question": "Summarize a bulletproof 4-point Perceptron training checklist.",
    "answer": "1) Split & `StandardScaler(train)`; 2) `shuffle=True` + fixed seed; 3) Monitor `mistakes_per_epoch`; 4) `max_iter` guard + Pocket/Averaged/L2 if overlapping.",
    "hint": "End-to-end reliable workflow."
  }
];

export default questions;
