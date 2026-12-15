const questions = [
  {
    "id": "rvm9_faq_1_same_predict_equation",
    "question": "Do **RVM** and **SVM** share the exact same functional mathematical hypothesis form at prediction time?",
    "answer": "**Yes!** Both evaluate `sum w_i K(x, x_i) + w_0`—differing strictly in how weights are learned and which vectors survive.",
    "hint": "Identical additive kernel expansion."
  },
  {
    "id": "rvm9_faq_2_retained_counts_comparison",
    "question": "Compare **retained vector counts** on noisy overlapping benchmarks cleanly (`RVM` vs `SVM`).",
    "answer": "SVM keeps **`~15%–45%` (`grows linearly with overlap`)**; RVM keeps **`~2%–10%` (`5x–15x` sparser prototypes)**!",
    "hint": "RVM dramatically sparser."
  },
  {
    "id": "rvm9_faq_3_svm_trains_vastly_faster",
    "question": "Which algorithm trains dramatically faster at **`N = 100,000` rows**, and why?",
    "answer": "**SVM (`LinearSVC` in `O(N)` / `LIBSVM` in `O(N^2)`)** crushes batch RVM's `O(N^3)` covariance inversions!",
    "hint": "SVM scales vastly higher."
  },
  {
    "id": "rvm9_faq_4_rvm_infers_15x_faster",
    "question": "Which algorithm evaluates **`100,000` test predictions faster** when both train offline on `N = 1,000` non-linear RBF rows?",
    "answer": "**RVM!** Running `10` RV kernels per query instead of `150` SV kernels slashes inference cost **~15x**!",
    "hint": "RVM dominates non-linear test latency."
  },
  {
    "id": "rvm9_faq_5_linear_svm_beats_rbf_rvm_test",
    "question": "Compare **Linear SVM (`LinearSVC`)** vs **RBF RVM** on test inference speed specifically!",
    "answer": "Wait: **`LinearSVC` wins** collapsed `O(P)` (`1` vector `w`, ZERO kernel exponentials!) whenever boundaries are flat—only compare **Non-Linear Kernel RVM vs Kernel SVM**!",
    "hint": "Collapsed LinearSVC takes 1 dot only."
  },
  {
    "id": "rvm9_faq_6_convex_vs_nonconvex_rvm",
    "question": "Contrast **Convexity** & **Reproducibility** between SVM and RVM.",
    "answer": "**SVM** is strictly convex QP (`single reproducible global optimum regardless of seed`); **RVM** Marginal Evidence is **non-convex (`EM local peaks possible`)**.",
    "hint": "Convex certainty vs local Bayesian peaks."
  },
  {
    "id": "rvm9_faq_7_mercer_rule_comparison",
    "question": "Which model restricts you strictly to **Symmetric Positive-Semidefinite (`Mercer`) Kernels**, and why?",
    "answer": "**SVM Dual QP** requires Mercer PSD (`K = K^T, eig >= 0`) so dual concavity holds; **RVM** optimizes arbitrary `Phi` cleanly without Mercer rules!",
    "hint": "SVM needs Mercer; RVM doesn't."
  },
  {
    "id": "rvm9_faq_8_svr_vs_rvm_tuning",
    "question": "Contrast **Hyperparameter Grid Search** demands: **SVR** vs **RVM Regression**.",
    "answer": "**`SVR`** needs tuning `(C, epsilon, gamma)` across nested CV grids; **RVM Regression** auto-estimates `alpha` & noise `beta` (`requiring only width gamma`)!",
    "hint": "RVM eliminates C & epsilon."
  },
  {
    "id": "rvm9_faq_9_probs_calibration_comparison",
    "question": "How do **Probability Calibration & Error Bars** compare between **`SVC(probability=True)`** and **RVM Classification**?",
    "answer": "SVM relies on post-hoc 5-fold Platt sigmoid (`no intrinsic error bars in SVR`); **RVM** produces Bayesian posterior probabilities `P(y|x)` & continuous variance `sigma*^2` natively!",
    "hint": "Platt post-hoc vs native Bayesian posterior."
  },
  {
    "id": "rvm9_faq_10_sv_border_vs_rv_core",
    "question": "Where do **Relevance Vectors** cluster geometrically compared to **Support Vectors**?",
    "answer": "Support Vectors hug **borderline margin gutters & slackers**; Relevance Vectors anchor deep inside **cluster prototype centers**.",
    "hint": "Fence guards vs lighthouse cores."
  },
  {
    "id": "rvm9_faq_11_topic9_lab_summary",
    "question": "In **`Topic 9 Lab`** on `90` noisy overlapping two-arch crescents (`exact same RBF matrix`), what held?",
    "answer": "RVM cut active vector count **more than 2x–5x cleanly below SVM** while maintaining matching `> 85%` test accuracy AND calibrated `Brier Score`!",
    "hint": "Proved empirically on identical K_tr."
  },
  {
    "id": "rvm9_faq_12_banking_audit_pick_svm",
    "question": "If a bank requires deterministic **100% reproducible linear feature scores (`regulatory credit audit`)**, pick SVM or RVM?",
    "answer": "**SVM (`LinearSVC / LogisticRegression`)**: guaranteed global optimum + explicit additive `coef_` feature slopes (`whereas kernel RVM non-convexity swaps prototype IDs`).",
    "hint": "Convex reproducibility for audits."
  },
  {
    "id": "rvm9_faq_13_biotech_pick_rvm",
    "question": "If a biotech startup measures expensive **`N = 120` noisy protein bindings using asymmetric string similarities**, pick SVM or RVM?",
    "answer": "**RVM!** Small `N` avoids `O(N^3)` slowness, asymmetric matrix bypasses Mercer crash cleanly, and calibrated uncertainties flag noisy assays!",
    "hint": "Biotech small-N non-Mercer RVM."
  },
  {
    "id": "rvm9_faq_14_svm_owns_max_margin",
    "question": "Does **RVM** guarantee a wider **Euclidean geometric margin** on a clean 2-class linearly separable problem than **SVM**?",
    "answer": "**No (`SVM strictly owns widest 2/||w|| geometry`)**! RVM aligns boundaries around Bayesian class-likelihood cluster variance rather than deterministic max margin.",
    "hint": "SVM owns maximum Euclidean margin."
  },
  {
    "id": "rvm9_faq_15_why_sklearn_omits_kernel_rvm",
    "question": "Why did **`scikit-learn`** leave Kernel RVM out of its core built-in `svm` module?",
    "answer": "Due to `O(N^3)` scaling ceilings past ~5k rows, non-convexity pitfalls, and absence of a universal fast LIBSVM-grade solver across multi-class.",
    "hint": "Scale + non-convexity caveats."
  },
  {
    "id": "rvm9_faq_16_duplicate_interior_effect",
    "question": "Compare what happens when **duplicating an identical clean interior non-border cluster point 50 times**.",
    "answer": "**Hard/Safe SVM** keeps `alpha = 0` (`completely invariant!`); **RVM** preserves 1 clean representative RV and prunes the 49 exact copies via `alpha -> inf` (`yet training EM cost increases slightly initially`).",
    "hint": "Both drop redundant interior duplicates cleanly."
  },
  {
    "id": "rvm9_faq_17_multiclass_60k_digits",
    "question": "Compare **Multi-Class Classification (`K = 10` digits, `N = 60,000`)**: `SVC` vs `LinearSVC` vs `RVM`.",
    "answer": "`LinearSVC` trains 10 fast linear OvR models; `SVC` trains 45 OvO models smoothly on subsets; **joint Softmax RVM** collapses under `O(K^3 N^3)` complexity!",
    "hint": "Multi-class scale strongly favors SVM."
  },
  {
    "id": "rvm9_faq_18_isolated_wrong_outlier_compare",
    "question": "True or False: 'Removing a single noisy outlier far inside the wrong class changes SVM less than RVM.'",
    "answer": "Wait—in **Soft SVM**, that wrong outlier gets boxed permanently at `alpha = C` (`active SV!`); in **RVM**, smooth Gaussian likelihood often **prunes** an isolated wrong outlier completely!",
    "hint": "RVM regularly prunes isolated wrong outliers cleanly."
  },
  {
    "id": "rvm9_faq_19_svm_gp_rvm_taxonomy",
    "question": "Can **Gaussian Process (`GPR`)** fill any conceptual gap between SVM & RVM?",
    "answer": "Think carefully: **SVM** (`sparse deterministic max-margin, convex`), **GP** (`100% dense exact Bayesian uncertainty, far-OOD safe`), **RVM** (`ultra-sparse fast Bayesian approx, weaker far-OOD`)!",
    "hint": "Three-way kernel taxonomy."
  },
  {
    "id": "rvm9_faq_20_disciplined_prob_benchmark",
    "question": "If your project needs **`Brier Score` optimization** cleanly at `N = 400`, why benchmark **`Logistic Regression`**, **`Platt SVC`**, AND **`RVM`** together?",
    "answer": "Establishes linear prob baseline (`LogReg`), post-hoc max-margin nonlinear baseline (`Platt SVC`), and native sparse Bayesian nonlinear benchmark (`RVM`) cleanly!",
    "hint": "Disciplined probabilistic benchmark suite."
  },
  {
    "id": "rvm9_faq_21_rff_plus_ard_hybrid",
    "question": "Wait: can **`Random Fourier Features (RBFSampler)` + `ARDRegression`** blend linear speed with sparse Bayesian non-linearity?",
    "answer": "**Yes (`neat hybrid trick!`)**: map `N` rows (`N = 100k`) into fixed `D = 200` cosine features -> `ARDRegression` runs `O(200^3)` independently of `N = 100k` cleanly!",
    "hint": "Fixed D breaks O(N^3) bottleneck!"
  },
  {
    "id": "rvm9_faq_22_mu_vs_w_norm_meaning",
    "question": "Compare **SVM Margin Width `2 / ||w||`** vs **RVM Relevance Weight Magnitude `|mu_i|`**: do big `mu_i` mean narrower margins?",
    "answer": "In RVM, larger **`|mu_i|`** corresponds strictly to steeper probability transitions **`sigma(mu^T phi)`** (`higher certainty near cluster core, NOT boundary margin failure`!).",
    "hint": "Weight magnitudes play distinct roles."
  },
  {
    "id": "rvm9_faq_23_two_word_contrast",
    "question": "Which single word captures **SVM's strength** vs **RVM's strength** in a quick flashcard?",
    "answer": "**SVM** = **Convex / Scalable**; **RVM** = **Sparse / Probabilistic**!",
    "hint": "2-word memory anchor."
  },
  {
    "id": "rvm9_faq_24_pre_ship_rvm_check",
    "question": "Wait: if both **`SVM` (`82 SVs`)** and **`RVM` (`6 RVs`)** get `95%` accuracy on clean medium data (`N = 500`), what extra risk check applies before shipping **RVM**?",
    "answer": "Verify **Out-of-Distribution fallback behavior** (remember Bishop's OOD collapse!) and check **3 EM restarts** cleanly for evidence consistency.",
    "hint": "OOD + restart stability check."
  },
  {
    "id": "rvm9_faq_25_rvm_vs_svm_one_liner",
    "question": "Summarize **RVM vs SVM** cleanly in one crisp interview verdict.",
    "answer": "Pick **SVM** for fast, convex, globally unique, large-`N` (`or high-D linear`) separation; pick **RVM** on `N <= 5k` when ultra-sparse edge speed, native calibrated probabilities/error bars, or non-Mercer kernels govern value!",
    "hint": "Scale & convexity -> SVM; Ultra-sparsity, Probs & Non-Mercer -> RVM."
  }
];

export default questions;
