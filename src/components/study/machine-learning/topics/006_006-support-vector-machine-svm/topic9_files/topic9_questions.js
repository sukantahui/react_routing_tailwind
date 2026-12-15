const questions = [
  {
    "id": "svm9_faq_1_linear_collapse_op",
    "question": "How does **Linear SVM** predict test queries in `O(P)` time cleanly without looping over training rows?",
    "answer": "By collapsing dual weights once after training into explicit **`w = Σ alpha_i y_i x_i`**, reducing runtime to one dot product `w^T x + b`!",
    "hint": "Linearity pulls w outside sum."
  },
  {
    "id": "svm9_faq_2_linearsvc_vs_svc_linear",
    "question": "Why is **`LinearSVC`** dramatically faster than **`SVC(kernel='linear')`** on 100,000 samples?",
    "answer": "`LinearSVC` optimizes Primal `P` weights via `LIBLINEAR` coordinate descent (`O(N)`), whereas `SVC` optimizes Dual `N` alphas via `SMO` (`O(N^2..N^3)`).",
    "hint": "Primal O(N) vs Dual O(N^2)."
  },
  {
    "id": "svm9_faq_3_linearsvc_svc_diffs",
    "question": "Name 2 behavioral differences between **`LinearSVC`** and **`SVC(kernel='linear')`** besides speed.",
    "answer": "`LinearSVC` defaults to **`Squared Hinge`** (`max(0, 1-yf)^2`) and regularizes intercept `b` (`slightly unless scaled/high intercept_scaling`), whereas `SVC` uses **L1 Hinge** and leaves `b` unpenalized!",
    "hint": "Squared hinge + regularized b."
  },
  {
    "id": "svm9_faq_4_linearsvc_hinge_flag",
    "question": "How do you make `LinearSVC` match `SVC(kernel='linear')`'s standard Hinge loss identically?",
    "answer": "Pass **`loss='hinge'`** (`requires dual=True in LIBLINEAR`)!",
    "hint": "Toggles standard L1 Hinge."
  },
  {
    "id": "svm9_faq_5_nlp_tfidf_linear",
    "question": "Why does **Linear SVM** routinely win benchmarks on **`50,000`-column NLP TF-IDF** text classification?",
    "answer": "High-D sparse vectors separate easily with a flat plane (`Cover's Theorem`), while `O(nnz)` linear operations crush memory-heavy kernels!",
    "hint": "Sparse text needs flat L2 regularization."
  },
  {
    "id": "svm9_faq_6_l1_linearsvc",
    "question": "Does **Linear SVM** support **L1 feature selection** (`setting useless weights strictly to 0.0`) inside `scikit-learn`?",
    "answer": "**Yes!** `LinearSVC(penalty='l1', dual=False)` swaps `(1/2)||w||^2` cleanly for `||w||_1`, zeroing noisy columns!",
    "hint": "L1 linear SVM prunes redundant features."
  },
  {
    "id": "svm9_faq_7_linearsvc_no_proba",
    "question": "Why doesn't **`LinearSVC`** expose a `.predict_proba()` method cleanly?",
    "answer": "Hinge loss yields geometric signed margins rather than logistic log-odds; wrap with **`CalibratedClassifierCV`** if calibrated probabilities are needed!",
    "hint": "Needs Platt / Isotonic wrapper."
  },
  {
    "id": "svm9_faq_8_linear_svm_importance",
    "question": "Can you extract **feature importances** directly from a fitted Linear SVM?",
    "answer": "Yes—provided all features were **`StandardScaler`-normalized** first, **`|w_j|`** ranks relative directional impact cleanly (`with sign +1/-1`)!",
    "hint": "Standardized |w_j| tracks feature pull."
  },
  {
    "id": "svm9_faq_9_when_rbf_beats_linear",
    "question": "When will adding an `RBF Kernel` clearly **BEAT** `Linear SVM`?",
    "answer": "When true class regions are **concentric, toroidal, or XOR-shaped** (`nonlinear manifold`), AND sample size `N` stays moderate (`< 50k`)!",
    "hint": "Non-linear spatial geometry."
  },
  {
    "id": "svm9_faq_10_linear_svm_vs_logreg",
    "question": "Compare **Linear SVM** (`Hinge`) vs. **Logistic Regression** (`Log-Loss`) on clean linearly separable tabular data.",
    "answer": "Typically scores within **`±0.5%` accuracy**—Logistic wins when you want probabilities; Linear SVM often edges noisy outliers cleanly via zero flat hinge tail!",
    "hint": "Near-identical accuracy; prob vs flat tail."
  },
  {
    "id": "svm9_faq_11_sgd_streaming_svm",
    "question": "What if a dataset has **5 million rows** (`doesn't fit comfortably in RAM at once`)?",
    "answer": "Use **`SGDClassifier(loss='hinge')`** with `.partial_fit()` mini-batches—minimizing the exact Linear SVM primal objective online!",
    "hint": "Streaming mini-batch Linear SVM."
  },
  {
    "id": "svm9_faq_12_linearsvc_ovr_vs_svc_ovo",
    "question": "How does **Multi-class `LinearSVC`** handle `K = 10` labels compared to **`SVC`**?",
    "answer": "`LinearSVC` trains `K = 10` **One-vs-Rest (`OvR`)** binary models (`default`); `SVC` trains `K(K-1)/2 = 45` **One-vs-One (`OvO`)** pairwise models!",
    "hint": "OvR (`K`) vs OvO (`K*(K-1)/2`)."
  },
  {
    "id": "svm9_faq_13_k_500_ovr_wins",
    "question": "Wait: why do **One-vs-Rest** models scale better for **`K = 500`** classes (`e.g. product taxonomy`)?",
    "answer": "500 classes in **OvO** builds **`500 * 499 / 2 = 124,750`** separate SVMs (`disaster!`), while **OvR** builds just **`500`**!",
    "hint": "K vs K^2/2 class scaling."
  },
  {
    "id": "svm9_faq_14_liblinear_convergence_warn",
    "question": "If `LinearSVC` prints a **`ConvergenceWarning: Liblinear failed to converge`**, what 2 checks cure it cleanly?",
    "answer": "**(1) Scale features via `StandardScaler()`** (`most common root cause!`), and **(2) Increase `max_iter=5000` (`or lower huge C`)**!",
    "hint": "Scale inputs + bump max_iter."
  },
  {
    "id": "svm9_faq_15_fit_intercept_true",
    "question": "Does a Linear SVM ever exhibit **zero bias (`b = 0`)** unintentionally?",
    "answer": "If `fit_intercept=False`, yes! Keep `fit_intercept=True` (`default`) cleanly unless data is strictly origin-symmetric.",
    "hint": "Keep fit_intercept=True."
  },
  {
    "id": "svm9_faq_16_intercept_scaling_param",
    "question": "Wait—what does `intercept_scaling` inside `LinearSVC` do?",
    "answer": "`LIBLINEAR` appends constant feature `x_0 = intercept_scaling` (`default 1`) inside `w`; tiny default `1` shrinks `b` slightly, so bumping `intercept_scaling=100` mimics true unpenalized `b`!",
    "hint": "Reduces unintended bias penalty."
  },
  {
    "id": "svm9_faq_17_explicit_poly_plus_linearsvc",
    "question": "Can Linear SVM capture **quadratic feature interactions (`x_1 * x_2`)** directly?",
    "answer": "Not natively—UNLESS you chain **`PolynomialFeatures(degree=2)` -> `LinearSVC`** explicitly (`often faster than Poly Kernel for huge N!`)!",
    "hint": "Explicit Poly + LinearSVC scales O(N)!"
  },
  {
    "id": "svm9_faq_18_explicit_lift_huge_n",
    "question": "Look closely at that: when is **`PolynomialFeatures(2)` + `LinearSVC`** better than **`SVC(kernel='poly', degree=2)`**?",
    "answer": "When **`P` is small (`P <= 30`)** and **`N` is huge (`N = 300k`)**: quadratic columns stay manageable (`~500` cols) while primal scales `O(N)` linearly!",
    "hint": "Explicit lift beats O(N^2) kernel at large N."
  },
  {
    "id": "svm9_faq_19_rff_linearsvc",
    "question": "What is **`Random Fourier Features` (`RBFSampler`) + `LinearSVC`** (`Rahimi & Recht`)?",
    "answer": "Explicitly approximates RBF kernel via randomized cosine projections in `O(D * N)` space so **`LinearSVC`** gains curved non-linear accuracy at linear scaling!",
    "hint": "Randomized linear approximation of RBF."
  },
  {
    "id": "svm9_faq_20_linear_explainability_regulators",
    "question": "Why is **Linear SVM** heavily favored inside **Explainable Finance / Credit Scoring** over RBF?",
    "answer": "Loan compliance regulators demand monotonic explicit linear weights `w_j` per risk factor (`impossible to extract directly per-column from infinite RBF blobs`).",
    "hint": "Direct per-feature coefficient auditability."
  },
  {
    "id": "svm9_faq_21_blas_inference_ms",
    "question": "How fast is inference for `10,000` queries on a trained Linear SVM (`P = 500`)?",
    "answer": "A single `(10000, 500) @ (500,)` BLAS matrix-vector multiply—finishing under **~1 millisecond** on CPU!",
    "hint": "Single BLAS gemv call."
  },
  {
    "id": "svm9_faq_22_linear_fail_cant_fix_with_C",
    "question": "If `LinearSVC` scores **51%** on concentric circles, why shouldn't you just tune `C` from `0.001 -> 1000`?",
    "answer": "No flat plane at ANY `C` can wrap around an enclosed ring! Recognize **Model Family Bias** (`switch to Polynomial/RBF kernels`).",
    "hint": "Changing C never curves a straight line."
  },
  {
    "id": "svm9_faq_23_coef_linear_only",
    "question": "True or False: '`SVC(kernel='linear')` exposes `coef_` ONLY for dense linear models, raising errors for RBF.'",
    "answer": "**True!** Explicit primal `w` exists ONLY for linear kernels; non-linear kernels do NOT live in finite `P`-space (`access dual_coef_ instead`).",
    "hint": "coef_ undefined for RBF/Poly."
  },
  {
    "id": "svm9_faq_24_must_scale_linearsvc",
    "question": "Does a single feature scaling factor (`multiplying col 1 by 1000`) break **`LinearSVC`**?",
    "answer": "**Yes (`warps ||w||^2 norm unequally AND drops convergence speed`)!** Always wrap inside `StandardScaler()`.",
    "hint": "Never skip scaling before LinearSVC."
  },
  {
    "id": "svm9_faq_25_linear_svm_one_liner",
    "question": "Summarize **Linear SVM** in one crisp takeaway sentence.",
    "answer": "Collapses large-margin classification into one interpretable `P`-D vector `w`, delivering microsecond inference and unmatched `O(N)` speed on wide sparse text & large data.",
    "hint": "One flat vector + O(N) speed + O(P) inference."
  }
];

export default questions;
