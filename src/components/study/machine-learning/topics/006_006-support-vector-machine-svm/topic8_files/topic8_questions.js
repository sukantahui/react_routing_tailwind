const questions = [
  {
    "id": "svm8_faq_1_c_inverse_lambda",
    "question": "How does **`C`** relate mathematically to standard regularization parameter **`lambda`**?",
    "answer": "Strictly **`C = 1 / lambda`** (`larger C means WEAKER weight regularization, tighter error intolerance!`).",
    "hint": "Inverse relation."
  },
  {
    "id": "svm8_faq_2_c_up_width_down",
    "question": "As you crank **`C` up toward `10,000`**, what happens to **Street Width `2/||w||`** and **`||w||`**?",
    "answer": "`||w||` **increases** (`large steep slopes`), while Street Width `2/||w||` **shrinks narrower**.",
    "hint": "Tighter fit cuts buffer."
  },
  {
    "id": "svm8_faq_3_c_down_bias_up",
    "question": "As you lower **`C` down toward `0.005`**, what happens to **Training Errors** and **Bias**?",
    "answer": "More samples trespass inside/across street (`training accuracy falls`), raising **Bias** (`while curbing outlier Variance`).",
    "hint": "Heavy smoothing underfits extremes."
  },
  {
    "id": "svm8_faq_4_log_scale_sweep_c",
    "question": "Why should hyperparameter search sweep **`C`** on a **log scale** (`10^-3, 10^-2, ..., 10^3`) rather than linear steps (`1, 2, 3`)?",
    "answer": "Margin balance responds multiplicatively (`ratio between C*N and ||w||^2`), so additive steps `+1` barely change large-`C` fits!",
    "hint": "Multiplicative sensitivity."
  },
  {
    "id": "svm8_faq_5_c_depends_on_N",
    "question": "Wait: if your training data doubles (`1,000 -> 2,000` rows), should `C` stay locked blindly?",
    "answer": "No—because `C` multiplies **`Σ_{i=1..N} xi_i`** (`unaveraged sum`), doubling `N` doubles total Hinge pull relative to `0.5 ||w||^2`, effectively acting like `2 * C`!",
    "hint": "Retune C when dataset row count shifts."
  },
  {
    "id": "svm8_faq_6_sgd_alpha_vs_svc_C",
    "question": "Compare `SGDClassifier(loss='hinge', alpha=...)` vs. `LinearSVC(C=...)` hyperparameter conversion!",
    "answer": "`alpha` averages per sample (`1/N`), giving exact conversion **`alpha ≈ 1 / (N * C)`**!",
    "hint": "Exact conversion factor N."
  },
  {
    "id": "svm8_faq_7_c_vs_sv_count",
    "question": "What happens to **Support Vector count** typically when **`C` becomes VERY large (`10,000`)** on linearly separable clusters?",
    "answer": "Drops toward minimal boundary points touching tight narrow curbs (`contrast with tiny C=0.001, where huge wide street swallows almost all rows into SVs!`).",
    "hint": "Small C catches wide band -> more SVs."
  },
  {
    "id": "svm8_faq_8_c_gamma_interaction",
    "question": "Wait—what if an outlier forces extreme `C = 10,000` on an **RBF Kernel**? Does SV count always drop?",
    "answer": "Under high `C` AND high `gamma` on overlapping clouds, `SVC` adds lots of boundary wiggly SVs (`low bias, noisy pockets`). Always inspect `C` + `gamma` together!",
    "hint": "C and gamma interact tightly in RBF."
  },
  {
    "id": "svm8_faq_9_pick_smaller_tied_C",
    "question": "Which `C` should you choose if `C = 0.5` and `C = 50` score exact same `93.4%` validation accuracy?",
    "answer": "Choose **`C = 0.5`** (`smaller C = wider empty margin street, stronger regularization, safer against distribution shift!`).",
    "hint": "One-SE Parsimony favors smaller C."
  },
  {
    "id": "svm8_faq_10_class_weighted_C",
    "question": "When tuning `C` on imbalanced `98:2` classes (`class_weight='balanced'`), what happens inside `SVC`?",
    "answer": "`C` splits into **`C_pos = C * weight_+` (`25x` bigger)** and **`C_neg = C * weight_-`**, tightening minority box bounds!",
    "hint": "Differential C penalty per class."
  },
  {
    "id": "svm8_faq_11_c_in_dual_box",
    "question": "What is **`C`'s literal algebraic effect** inside the **Dual QP**?",
    "answer": "Merely sets the upper ceiling of the box constraint: **`0 <= alpha_i <= C`** (`never changes Q_ij matrix at all!`).",
    "hint": "Dual box height only!"
  },
  {
    "id": "svm8_faq_12_c_indirect_runtime",
    "question": "Does **`C`** change prediction latency directly on a trained **Linear SVM**?",
    "answer": "Zero runtime difference (`always O(P) dot w^T x + b`), though **`C` affects inference speed of Kernel SVMs indirectly** by altering `# Support Vectors`!",
    "hint": "Kernel speed scales with #SVs."
  },
  {
    "id": "svm8_faq_13_c_zero_collapse",
    "question": "If `C = 0.0` literally (`edge limit`), what happens to `w` and `b`?",
    "answer": "Objective reduces strictly to `min 0.5 ||w||^2` with zero loss -> **`w = 0` (`useless constant classifier predicting majority sign(b)`)**!",
    "hint": "Trivial total collapse at C=0."
  },
  {
    "id": "svm8_faq_14_c_too_small_symptom",
    "question": "What is the easiest diagnostic symptom that **`C` is way TOO SMALL (`Underfit`)**?",
    "answer": "**Both** Training Accuracy AND Validation Accuracy sit low together (`high bias`), with giant fraction of points inside street (`> 70% SVs`).",
    "hint": "Low train + low val = C too tiny."
  },
  {
    "id": "svm8_faq_15_c_too_large_symptom",
    "question": "What is the easiest diagnostic symptom that **`C` is way TOO LARGE (`Overfit`)**?",
    "answer": "Training Accuracy approaches `100%` while Validation Accuracy lags far behind (`wide gap`), accompanied by tiny margin width `2/||w||`.",
    "hint": "Tiny train err + huge val drop = C too huge."
  },
  {
    "id": "svm8_faq_16_mean_vs_sum_formulation",
    "question": "Why do textbooks sometimes write **`(λ/2) ||w||^2 + (1/N) Σ max(0, 1 - y_i f_i)`** instead of `C`?",
    "answer": "Mean-loss form keeps optimal **`lambda`** relatively stable as sample size `N` grows (`unlike summed Hinge where C implicitly scales inversely with N`).",
    "hint": "Mean formulation decouples N."
  },
  {
    "id": "svm8_faq_17_x_scale_alters_C",
    "question": "Does multiplying ALL inputs `X` by `10x` change optimal **`C`**?",
    "answer": "**YES!!** If `X -> 10*X`, matching same plane needs `w -> w/10`, cutting `||w||^2` by `100x`, effectively turning `C` **100x stronger (`so always StandardScale X first!`)**!",
    "hint": "Input scale shifts quadratic ratio."
  },
  {
    "id": "svm8_faq_18_gridsearch_pipeline_C",
    "question": "Can you inspect **nested CV stability** over `[0.01, 0.1, 1, 10, 100]` in `GridSearchCV`?",
    "answer": "Yes: `GridSearchCV(pipe, {'svm__C': np.logspace(-3, 3, 7)}, cv=5)` sweeps cleanly without test-fold scaling leakage!",
    "hint": "Log grid inside Pipeline."
  },
  {
    "id": "svm8_faq_19_default_c1_not_safe",
    "question": "True or False: 'Setting `C = 1.0` default guarantees no overfitting in Linear SVM.'",
    "answer": "**False!** When `P` is huge or a strong outlier skews narrow margins, `C = 1.0` can still overfit badly compared to `C = 0.05`!",
    "hint": "Always tune C empirically."
  },
  {
    "id": "svm8_faq_20_nu_vs_C_fraction",
    "question": "In `NuSVC(nu=0.1)`, roughly what does `nu` ensure instead of tuning blind `C`?",
    "answer": "`nu` guarantees fraction of margin errors <= `0.1` (`10%`) AND fraction of SVs >= `0.1` cleanly!",
    "hint": "Direct fraction parameterization."
  },
  {
    "id": "svm8_faq_21_c_bounds_extreme_x",
    "question": "Why does **Box-Cap `C`** protect Soft-Margin against massive sensor glitches (`x = 1e6`) better than OLS Regression?",
    "answer": "Hinge loss slopes linearly (`O(xi)` instead of quadratic `O(xi^2)`) and caps dual force strictly at **`alpha <= C`** (`never exploding cleanly`!).",
    "hint": "Linear hinge + bounded dual."
  },
  {
    "id": "svm8_faq_22_hinge_vs_squared_outlier",
    "question": "Wait: if one outlier sits at `x = (1e6, 0)` with wrong label, could **`LinearSVC` (`Squared Hinge`)** still wobble compared to `L1 Hinge`?",
    "answer": "**Yes!** Because `xi^2` squares error distance, use **`loss='hinge'`** (`default in SVC`, option in `LinearSVC`) when extreme feature glitches exist!",
    "hint": "Standard hinge stays linear vs squared outlier."
  },
  {
    "id": "svm8_faq_23_report_scaler_plus_C",
    "question": "In a clean `P=20, N=500` medical risk classifier, how should you report chosen `C`?",
    "answer": "Report both CV metric curve across log-grid `C` AND chosen `C` paired with exact **`StandardScaler`** steps.",
    "hint": "Reproducibility includes scaler + C."
  },
  {
    "id": "svm8_faq_24_max_dual_coef_check",
    "question": "Check quick mental math: If `C = 0.5`, what is the maximum dual coefficient magnitude `|alpha_i * y_i|` allowed inside `clf.dual_coef_`?",
    "answer": "Strictly **`0.5`**!",
    "hint": "|y_i| = 1 so max magnitude = C."
  },
  {
    "id": "svm8_faq_25_c_memory_hook",
    "question": "Summarize the role of **`C`** cleanly in one memory hook.",
    "answer": "`C` = **Cost of Crossing the Curb** (`1/lambda`: BIG C = strict narrow overfit, small C = lenient wide smoothing).",
    "hint": "Cost of crossing curb = 1/lambda."
  }
];

export default questions;
