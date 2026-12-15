const questions = [
  {
    "id": "rvm7_faq_1_4_core_advantages",
    "question": "List the **4 primary technical advantages of RVM over SVM** cleanly.",
    "answer": "**(1) Native calibrated probabilities & error bars**, **(2) Extreme prototype sparsity (`5x–15x` faster prediction)**, **(3) Zero `C / epsilon` manual CV tuning**, **(4) Works with arbitrary non-Mercer kernels!**",
    "hint": "Probabilistic, Sparser, Self-Tuning, Non-Mercer."
  },
  {
    "id": "rvm7_faq_2_test_latency_hero",
    "question": "Why is **Test-Time Latency** one of RVM's strongest production arguments?",
    "answer": "Keeping `6–15` Relevance Vectors instead of `150–400` Support Vectors slashes floating-point kernel math `10x–20x` on mobile & embedded chips.",
    "hint": "Inference FLOPs track # active vectors."
  },
  {
    "id": "rvm7_faq_3_saves_small_data_folds",
    "question": "How does **eliminating `C` and `epsilon`** help small-data practitioners (`N = 80` samples)?",
    "answer": "Avoids burning precious validation folds on 2D/3D CV searches (`(C, eps, gamma)`), preventing grid overfitting cleanly via Marginal Likelihood!",
    "hint": "Protects scarce small datasets cleanly."
  },
  {
    "id": "rvm7_faq_4_real_non_mercer_examples",
    "question": "Give a concrete real similarity metric that **breaks SVM Mercer PSD** yet runs smoothly inside **RVM**.",
    "answer": "**Dynamic Time Warping (`DTW`)** sequence kernels, **asymmetric string edits**, and **Sigmoid / Indefinite `tanh` similarities** (`tested in Topic 7 Lab!`).",
    "hint": "DTW / asymmetric / indefinite similarities."
  },
  {
    "id": "rvm7_faq_5_gram_square_always_pd",
    "question": "Why does **Hessian `Phi^T B Phi + A`** remain strictly invertible even when `K` has negative eigenvalues?",
    "answer": "Because **`(Phi^T B Phi)`** multiplies `Phi^T` times `Phi` (`Gram square`), making every eigenvalue **`>= 0` (`PSD`)**, plus positive diagonal `A > 0`!",
    "hint": "Squaring matrix turns eigenvalues non-negative."
  },
  {
    "id": "rvm7_faq_6_rectangular_m_ne_n",
    "question": "Wait: can RVM use **non-square basis matrices (`N = 500` rows x `M = 60` k-means landmark centers)**?",
    "answer": "**Yes (`effortlessly!`)** — SVM Dual is structurally tied to `N x N` symmetric sample pairs (`unless manually modified`), whereas RVM operates directly on ANY rectangular `N x M` `Phi`!",
    "hint": "Rectangular landmark dictionaries fit natively."
  },
  {
    "id": "rvm7_faq_7_native_vs_platt_prob",
    "question": "How does RVM give **better probability calibration** than `SVC(probability=True)`?",
    "answer": "Integrates full analytical weight posterior spread `Sigma` directly (`MacKay kappa`), rather than fitting an empirical post-hoc Platt logistic line across uncalibrated distances.",
    "hint": "Intrinsic Bayesian variance integration."
  },
  {
    "id": "rvm7_faq_8_mixed_kernel_selection",
    "question": "Does RVM allow you to **mix different kernel families (`e.g. Linear + RBF + Polynomial`)** inside ONE model cleanly?",
    "answer": "**Yes (`Multiple Kernel Learning for free!`)** — concatenate columns `[Phi_lin, Phi_rbf, Phi_poly]` horizontally; ARD automatically prunes unneeded bases across ALL families!",
    "hint": "Automatic multi-family kernel selection."
  },
  {
    "id": "rvm7_faq_9_clinical_audit_rvs",
    "question": "What clinical/regulatory advantage comes from keeping strictly **5–10 core Relevance Vectors**?",
    "answer": "Human experts can review every stored model exemplar (`representative textbook cases`) directly rather than wading through 300 borderline edge exceptions.",
    "hint": "Compact case-based interpretability."
  },
  {
    "id": "rvm7_faq_10_topic7_lab_proof",
    "question": "In `Topic 7 Lab`, what negative eigenvalue proved the `tanh` matrix invalid for Dual SVM yet solved cleanly in RVM?",
    "answer": "Negative eigenvalues (`< -0.5`, breaking Dual QP concavity!), while RVM converged to `< 0.05` RMSE in `<= 10` active vectors!",
    "hint": "Verified empirically in Topic 7 Lab."
  },
  {
    "id": "rvm7_faq_11_auto_noise_beta_adv",
    "question": "Does RVM Regression require knowing observation noise variance `sigma_noise^2` beforehand?",
    "answer": "**No!** Noise precision **`beta = 1 / sigma_noise^2`** updates automatically inside the Marginal Likelihood EM loop!",
    "hint": "Self-calibrating noise estimator."
  },
  {
    "id": "rvm7_faq_12_active_learning_adv",
    "question": "Why does **RVM** shine in **Active Learning (`Robot / Wet-Lab Experiment Selection`)** compared to deterministic SVM?",
    "answer": "Native regression variance `sigma*^2` spots uncharted gaps cleanly (`whereas SVR gives zero error bands and SVM only checks boundary closeness f~0!`).",
    "hint": "Epistemic variance guides smart querying."
  },
  {
    "id": "rvm7_faq_13_overlap_brier_adv",
    "question": "Compare **Brier Score stability** on noisy 50/50 overlap regions: **SVM** vs **RVM**.",
    "answer": "SVM promotes tons of boundary points to `alpha = C` while outputting sharp step jumps unless Platt-smoothed; RVM outputs smoothly calibrated `~0.50` probabilities cleanly.",
    "hint": "Smooth uncertainty across overlapping boundaries."
  },
  {
    "id": "rvm7_faq_14_eps_freedom_time_saver",
    "question": "Why is **eliminating SVR `epsilon`** such a time-saver in regression pipelines?",
    "answer": "`SVR` performance collapses if `epsilon` sits slightly wider than target variance or way too small (`requiring 5x CV guesses`); RVM estimates `1/beta` cleanly automatically!",
    "hint": "No brittle eps-tube calibration."
  },
  {
    "id": "rvm7_faq_15_feature_wise_ard_kernels",
    "question": "Can **Relevance Vector Machines** detect **relevant raw features (`feature selection`)** cleanly too?",
    "answer": "Yes—either feed raw columns `Phi = X` (`Linear ARD`) or assign grouped ARD length-scales (`Automatic Relevance Determination per feature dimension j`) inside RBF!",
    "hint": "Feature-wise ARD length scales!"
  },
  {
    "id": "rvm7_faq_16_ard_length_scale_adv",
    "question": "Wait: explain **ARD Kernel Length-Scales (`w_j * (x_j - z_j)^2` inside RBF)**!",
    "answer": "Instead of ONE shared `gamma` across all columns, give each feature `j` its own width **`gamma_j`** (`maximizing Marginal Likelihood pushes irrelevant column gamma_j -> 0`, ignoring junk columns completely!).",
    "hint": "Per-column feature relevance in RBF!"
  },
  {
    "id": "rvm7_faq_17_fpga_mcu_export",
    "question": "Does RVM work cleanly for **compact FPGA / microcontroller (`C / C++`) export**?",
    "answer": "**Ideal match!** Export a tiny 10-row C float array (`RVs`) + `mu_rv` weights -> evaluate 10 `expf()` calls cleanly in **< 20 microseconds** on embedded silicon!",
    "hint": "Tiny footprint C firmware."
  },
  {
    "id": "rvm7_faq_18_still_tune_gamma_adv",
    "question": "True or False: 'RVM removes the need to tune kernel bandwidth `gamma` completely even on fixed isotropic RBF.'",
    "answer": "**False!** An RBF kernel still depends on basis width **`gamma`** (`tune gamma cleanly via 1D Marginal Likelihood optimization or simple CV!` Only `C` & `eps` disappear!).",
    "hint": "Gamma still governs basis smoothness."
  },
  {
    "id": "rvm7_faq_19_saves_c_sweep_vs_logreg",
    "question": "Compare **RVM's zero-tuning of `C`** against **Logistic Regression's `C`** on small clean tabular clinical sets.",
    "answer": "`LogisticRegression` still requires sweeping `C in [0.001..1000]` across CV folds; `ARDRegression` / `RVM` self-tunes sparsity directly on 100% of training rows!",
    "hint": "Saves nested C sweep folds."
  },
  {
    "id": "rvm7_faq_20_rvm_vs_gbdt_context",
    "question": "Why didn't RVM completely replace **Random Forests & XGBoost** on large mixed tabular datasets despite those 4 advantages?",
    "answer": "Because RVM still slows badly past `N > 5k` (`O(M^3)`), assumes smooth metric feature spaces (`needs scaling/encoding`), and relies on non-convex EM optimization (`covered next in Topic 8`!).",
    "hint": "Balanced context with Limitations."
  },
  {
    "id": "rvm7_faq_21_single_pass_uncertainty_adv",
    "question": "Can you obtain **full weight covariance `Sigma`** directly inside **RVM Regression** without bootstrap resampling?",
    "answer": "**Yes!** Closed-form `Sigma = (beta Phi^T Phi + A)^-1` computes joint parameter uncertainty cleanly in one pass!",
    "hint": "Zero bootstrap retraining needed."
  },
  {
    "id": "rvm7_faq_22_collinear_dedup_adv",
    "question": "If two sensors measure **near-identical signals (`x_2 = x_1 + noise`)**, how does RVM handle redundancy automatically?",
    "answer": "Occam determinant `log |C|` rewards dropping the noisier duplicate cleanly (`alpha -> infinity`) without splitting weights endlessly.",
    "hint": "Automatic collinear deduplication."
  },
  {
    "id": "rvm7_faq_23_mobile_size_reduction",
    "question": "When storing an RVM vs RBF SVM inside a mobile app bundle (`MB`), roughly how much smaller is the RVM file?",
    "answer": "Often **80%–95% smaller** (`keeping 5%–10% vectors instead of 30%–45% Support Vectors`).",
    "hint": "Huge mobile binary size reduction."
  },
  {
    "id": "rvm7_faq_24_woodbury_speed_adv",
    "question": "Check quick mental test: Name the **ONE matrix identity** explaining why RVM computes `2,000`-row evidence efficiently using only active `M = 15` vectors.",
    "answer": "**Woodbury Matrix Inversion & Determinant Lemma** (`keeping O(M^3) instead of O(N^3)`!).",
    "hint": "Woodbury lemma speeds incremental SBL."
  },
  {
    "id": "rvm7_faq_25_rvm_adv_one_liner",
    "question": "Summarize **Advantages of RVM** cleanly in one tight engineering checklist.",
    "answer": "**Ultra-sparse fast inference**, **native calibrated `P(y|x)` + variance error bars**, **automatic noise/`C`-free self-tuning**, and **unrestricted non-Mercer basis compatibility**!",
    "hint": "Sparse, Calibrated, C-Free, Non-Mercer Ready."
  }
];

export default questions;
