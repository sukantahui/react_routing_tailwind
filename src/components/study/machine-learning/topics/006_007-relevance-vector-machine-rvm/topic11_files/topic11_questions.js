const questions = [
  {
    "id": "rvm11_faq_1_4_step_audit_gate",
    "question": "State the **4-step Engineering Audit Gate** deciding cleanly between `LinearSVC`, `SVC`, `RVM`, and `GP`.",
    "answer": "`(1) Linear suffices + large N -> LinearSVC`; `(2) Non-linear N > 10k -> RBF SVM/Nystroem`; `(3) Non-Mercer or Edge Tiny Footprint + Calibrated Probs (`N <= 5k`) -> RVM`; `(4) Global far-OOD exploration -> GP`!",
    "hint": "Triage by N, linearity, Mercer, and latency."
  },
  {
    "id": "rvm11_faq_2_text_300k_linearsvc",
    "question": "Why did **`LinearSVC`** crush both **RBF SVM** and **RVM** in Scenario 2 (`300k emails x 40k sparse TF-IDF`)?",
    "answer": "Because sparse text scales cleanly in **`O(N * nnz)`** collapsing into **`1` vector**, whereas dense kernel matrices explode `O(N^3)`!",
    "hint": "Sparse huge-N NLP always wins linear."
  },
  {
    "id": "rvm11_faq_3_ecg_wearable_rvm",
    "question": "In Scenario 1 (`Wearable MCU ECG, N = 1,000, 20 KB flash, needs clinical probabilities`), why does **RVM** defeat **SVM**?",
    "answer": "Retains ~`10` prototypical ECG beats (`fitting 20 KB SRAM cleanly with 10x lower battery compute`) plus native calibrated `P(arrhythmia)`!",
    "hint": "Edge footprint + calibrated risk."
  },
  {
    "id": "rvm11_faq_4_dtw_indefinite_rvm",
    "question": "In Scenario 3 (`Indefinite asymmetric DTW similarity`), why MUST you pick **RVM** over **`SVC(kernel='precomputed')`**?",
    "answer": "Indefinite matrix violates **Mercer PSD (`negative eigenvalues`)**, breaking Dual SVM QP concavity cleanly—whereas RVM's `Phi^T B Phi + A` stays 100% Positive Definite!",
    "hint": "Non-Mercer breaks QP, fine in RVM."
  },
  {
    "id": "rvm11_faq_5_credit_convex_svm",
    "question": "In Scenario 4 (`Financial Credit Compliance needing deterministic unique coefficients`), why prefer **SVM / Logistic Regression**?",
    "answer": "Convexity guarantees **exact zero seed sensitivity** (`one unique global optimum`), whereas RVM's non-convex EM can vary subtly across restarts!",
    "hint": "Reproducibility favors strict convexity."
  },
  {
    "id": "rvm11_faq_6_rocket_bo_pick_gp",
    "question": "In Scenario 5 (`Small-N Rocket Nozzle Global Optimization / BO`), why pick **Exact Gaussian Process (`GP`)** over **RVM**?",
    "answer": "Because **Bishop's far-OOD paradox** makes local RBF RVM variance shrink weirdly far outside data, whereas exact GP widens faithfully to drive exploration!",
    "hint": "Exact GP wins far-OOD Bayesian Opt."
  },
  {
    "id": "rvm11_faq_7_capstone_sparsity_order",
    "question": "In **`Topic 11 Capstone Lab` (`65` noisy compound waves)**, what strict sparsity ordering repeated cleanly across `KRR`, `SVR`, and `RVM`?",
    "answer": "**`KRR` (`65/65` = `0%` sparse) -> `SVR` (`moderate boundary SVs`) -> `RVM` (`fewest core vectors + cleanest RMSE`)**!",
    "hint": "Consistent compression hierarchy."
  },
  {
    "id": "rvm11_faq_8_triage_app_pick_rvm",
    "question": "Suppose `SVC(rbf)` gets `95.0%` accuracy (`220` SVs, `Brier 0.072`) and `RVM` gets `94.9%` (`11` RVs, `Brier 0.054`) on `N = 1,200`. Which ships for a triage mobile app?",
    "answer": "**`RVM` cleanly!** Practically identical accuracy alongside **20x smaller mobile footprint**, **20x lower battery compute**, AND **25% tighter probability calibration (`Brier 0.054`)**!",
    "hint": "Mobile footprint + Brier wins RVM."
  },
  {
    "id": "rvm11_faq_9_add_ood_distance_guard",
    "question": "What extra risk test MUST run before deploying that mobile `94.9%` **RVM** model safely?",
    "answer": "Verify behavior on **far Out-of-Distribution (`OOD`) sensor garbage inputs** (`since RBF RVM collapses variance far away—pair simple min-distance / norm threshold guard!`)!",
    "hint": "Guard far-OOD input norms cleanly!"
  },
  {
    "id": "rvm11_faq_10_free_ood_rbf_trap",
    "question": "Aha! Look at that clever fix (`add simple distance threshold`): how can one `O(#RV)` check fix RVM's far-OOD glitch?",
    "answer": "Since RVM ALREADY evaluates Euclidean `||x* - x_rv||^2` inside RBF, flagging **`max_j K_rbf(x*, x_rv) < 0.01`** instantly traps far-OOD sensor garbage at zero extra compute!",
    "hint": "Max RBF similarity < tau traps OOD natively!"
  },
  {
    "id": "rvm11_faq_11_tiny_eps_bloats_svr",
    "question": "If someone claims `'SVR keeps fewer vectors than RVM when epsilon = 0.001'`, verify if true or backwards!",
    "answer": "**Completely backwards!** Shrinking `epsilon -> 0.001` makes nearly **100% of noisy points violate the tiny tube (`promoting ~100% to Support Vectors`!)**, making RVM even MORE overwhelmingly sparser!",
    "hint": "Tiny epsilon forces near-100% SVR bloat."
  },
  {
    "id": "rvm11_faq_12_bad_beta_init_collapse",
    "question": "Does **RVM Regression** ever accidentally prune ALL bases down to zero if initialized poorly (`e.g. initial beta = 1e-8`)?",
    "answer": "If noise variance starts astronomically huge (`tiny beta = 1e-8` pretending everything is pure static!), initial weights stay tiny `mu ~ 0` -> always set sensible initial `beta ~ 10 / var(y)`!",
    "hint": "Initialize beta scaled cleanly to target variance."
  },
  {
    "id": "rvm11_faq_13_outlier_svr_vs_gaussian_rvm",
    "question": "Compare how **`SVR(epsilon)`** handles asymmetric skew residuals vs **Gaussian RVM**.",
    "answer": "`SVR` treats errors linearly (`like MAE outside eps`), giving mild outlier resistance compared to quadratic Gaussian RVM (`though extreme eps tuning stays brittle`).",
    "hint": "Linear hinge slack vs quadratic Gaussian noise."
  },
  {
    "id": "rvm11_faq_14_practical_batch_rvm_ceiling",
    "question": "When comparing **`Train Time`** across `N = 500`, `N = 3,000`, and `N = 30,000` rows, where does Batch RVM typically hit practical wall limits?",
    "answer": "Around **`N ~ 3,000 – 8,000`** (`cubic O(N^3)` early matrix inverses climb from milliseconds -> seconds -> minutes & gigabytes!).",
    "hint": "3k-8k ceiling for batch RVM."
  },
  {
    "id": "rvm11_faq_15_sequential_ceiling_push",
    "question": "How does **Sequential SBL (`Tipping-Faul`)** push that ceiling smoothly higher vs Batch EM?",
    "answer": "Avoids allocating/inverting initial dense `N x N` matrices, allowing `N = 5,000–20,000` cleanly whenever retained `M < 50` (`until basis scan O(N*M^2) gets heavy`).",
    "hint": "Pushes ceiling roughly 3x–5x cleanly."
  },
  {
    "id": "rvm11_faq_16_gbdt_context_note",
    "question": "Why does **Gradient Boosted Trees (`LightGBM / XGBoost`)** frequently beat BOTH `RBF SVM` and `RVM` on `N = 100k` raw corporate tables?",
    "answer": "Handles unscaled heterogeneous numeric/categorical features + missing `NaN`s natively in fast `O(N log N)` trees cleanly without `O(N^2..N^3)` kernel Gram bottlenecks!",
    "hint": "Tabular tree engineering reality check."
  },
  {
    "id": "rvm11_faq_17_where_kernels_beat_trees",
    "question": "Wait: where DO **Kernel SVM & RVM** still regularly match or beat Trees cleanly?",
    "answer": "Smooth continuous manifolds (`audio harmonics, biomechanics, spatial curves`), clean small-sample biomedical physics (`N < 1,000`), and **custom structured kernels (`graphs, DNA strings, DTW`)** where tabular columns don't naturally exist!",
    "hint": "Smooth physics & structured non-tabular domains."
  },
  {
    "id": "rvm11_faq_18_correlated_feat_svm_vs_rvm",
    "question": "Suppose two features sit strongly **correlated (`x_2 = x_1 + 0.001 noise`)**: compare **SVM** (`L2 margin`) vs **RVM** (`ARD`).",
    "answer": "Linear/Kernel SVM shares weight smoothly across correlated directions (`stability`); RVM picks strictly ONE cleaner prototype/axis and prunes the duplicate cleanly (`maximum compression!`).",
    "hint": "Smooth sharing vs aggressive deduplication."
  },
  {
    "id": "rvm11_faq_19_platt_offset_behavior",
    "question": "Can **`Platt Scaling` on SVM** ever output exact probability **`0.500`** at `f(x) = 0.0`?",
    "answer": "Only if Platt sigmoid offset passes cleanly through zero (`symmetric balanced classes`); imbalanced CV fits shift Platt bias cleanly to match empirical class proportions.",
    "hint": "Matches class priors empirically."
  },
  {
    "id": "rvm11_faq_20_k10_n20k_recipe",
    "question": "How do you combine **`SVM` speed** cleanly if you have **10 classes (`K = 10`)** and **`N = 20,000`**?",
    "answer": "Run `Pipeline([('sc', StandardScaler()), ('clf', LinearSVC(C=...))])` (`O(K)` = `10` fast linear runs!) — upgrading to **`Nystroem + LinearSVC`** cleanly if non-linear bends exist!",
    "hint": "Scale linearly across both N and K."
  },
  {
    "id": "rvm11_faq_21_hinge_l2_vs_evidence",
    "question": "Check quick mental summary: Which model optimizes **Empirical Hinge + L2 Norm** (`min`), vs **Bayesian Marginal Evidence** (`max`)?",
    "answer": "**SVM** minimizes Hinge + L2 (`Convex`); **RVM** maximizes Marginal Evidence `log p(t | alpha)` (`Non-Convex Bayes`)!",
    "hint": "Fundamental optimization pair."
  },
  {
    "id": "rvm11_faq_22_high_freq_sin10x_rvs",
    "question": "Look at **`# RVs`** vs **`complexity` of the target curve**: what happens if true target switches from **`sin(x)`** (`smooth`) to **`sin(10x)`** (`wiggly high frequency`)?",
    "answer": "Both **`# SVs`** AND **`# RVs`** MUST increase (`to capture 10x tighter bends`), yet RVM STILL stays several times sparser than noisy SVM!",
    "hint": "Intrinsic curve complexity scales minimum #RVs cleanly."
  },
  {
    "id": "rvm11_faq_23_brier_complements_acc",
    "question": "Verify true or false: 'In a Comparison Exercise, Brier Score directly checks probability accuracy (`0.00 = perfect deterministic calibration`), complementing raw Accuracy.'",
    "answer": "**True!!** Always evaluate probability models jointly on Accuracy (`ranking/cut`) + Log-Loss/Brier (`calibration honesty`).",
    "hint": "Proper probabilistic evaluation pair."
  },
  {
    "id": "rvm11_faq_24_unifying_3_modules_takeaway",
    "question": "What single takeaway unites **Modules `006_005` (`Poly/Ridge/Lasso`)**, **`006_006` (`SVM`)**, and **`006_007` (`RVM`)** seamlessly?",
    "answer": "All three manage **Flexibility vs Overfitting** cleanly across non-linear bases—using **L2/L1 explicit regularization**, **Convex Geometric Max-Margin Kernels**, and **Hierarchical Bayesian ARD Pruning** respectively!",
    "hint": "Three pillars of regularized curved prediction."
  },
  {
    "id": "rvm11_faq_25_comparison_ex_one_liner",
    "question": "Summarize the **Comparison Exercise: RVM vs SVM** cleanly in one decisive sentence.",
    "answer": "Benchmark SVM and RVM across data scale (`N, P`), Mercer validity, `# active vectors` (`test speed`), convexity needs, and calibrated Brier uncertainty—selecting SVM for fast scalable convex guarantees and RVM for tiny edge footprints, calibrated risks, & non-Mercer bases!",
    "hint": "Scale & Convexity -> SVM; Compactness, Probs & Non-Mercer -> RVM."
  }
];

export default questions;
