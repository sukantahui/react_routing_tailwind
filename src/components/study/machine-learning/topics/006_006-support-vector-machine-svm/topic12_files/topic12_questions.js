const questions = [
  {
    "id": "svm12_faq_1_linear_kernel_formula",
    "question": "Write the exact mathematical expression for the **Linear Kernel**.",
    "answer": "**`K(x, z) = x^T z`** (`often with optional offset c, though SVM intercept b handles bias cleanly!`).",
    "hint": "Direct scalar dot product."
  },
  {
    "id": "svm12_faq_2_only_C_hyperparam",
    "question": "Why does **Linear Kernel** have ZERO kernel hyperparameters beyond global `C`?",
    "answer": "Because `phi(x) = x` uses exact unmodified input coordinates (`no bandwidth gamma, no polynomial degree d, no offset r`).",
    "hint": "Zero bending parameters."
  },
  {
    "id": "svm12_faq_3_benchmark_linear_first",
    "question": "When checking `SVC(kernel='linear')` vs **`SVC(kernel='rbf')`** on a brand-new tabular CSV, which MUST you run first?",
    "answer": "**Linear first!** Gives rapid interpretable `C`-tuned benchmark—never add `gamma` complexity unless validation proves curved underfitting.",
    "hint": "Fast baseline principle."
  },
  {
    "id": "svm12_faq_4_keerthi_lin_explained",
    "question": "Explain **Keerthi & Lin's (2003) Theorem** relating Linear Kernel to RBF cleanly.",
    "answer": "As **`gamma -> 0+`** cleanly alongside **`C ~ 1/(2*gamma)`**, the RBF kernel Taylor-expands directly into an affine Linear dot product `x^T z` (`meaning optimal Linear lies strictly inside well-tuned RBF's family!`).",
    "hint": "Small gamma RBF recovers Linear!"
  },
  {
    "id": "svm12_faq_5_why_still_use_linear",
    "question": "Wait—if RBF technically contains Linear as a `gamma -> 0` limit, why EVER bother using Linear Kernel explicitly?",
    "answer": "Because Linear skips the `O(N^2)` Gram matrix (`scaling O(N)` via `LinearSVC`), runs `100x` faster at inference (`O(P)` vs `O(#SV * P)`), avoids tuning 2 knobs cleanly, and returns explicit `coef_`!",
    "hint": "Speed, scale, 1-knob simplicity & interpretability."
  },
  {
    "id": "svm12_faq_6_scale_even_linear_kernel",
    "question": "What happens if you set **`SVC(kernel='linear')`** WITHOUT normalizing features (`e.g. col1 in meters, col2 in millimeters`)?",
    "answer": "Scale mismatch makes `||w||^2` heavily bias against small-unit columns AND drastically slows solver convergence (`always pair with StandardScaler()`!).",
    "hint": "Unit normalization remains mandatory."
  },
  {
    "id": "svm12_faq_7_tfidf_cosine_linear",
    "question": "How does **Linear Kernel** behave on **TF-IDF normalized sparse text vectors**?",
    "answer": "Since TF-IDF already outputs unit L2-norm document rows (`||x|| = 1`), `x^T z` equals exact **Cosine Similarity** in `O(nnz)` fast operations!",
    "hint": "TF-IDF Linear Kernel = Cosine Similarity."
  },
  {
    "id": "svm12_faq_8_linear_can_overfit",
    "question": "Wait: can **`SVC(kernel='linear')`** ever overfit a noisy dataset?",
    "answer": "**YES!** Especially when `P >= N` (`high-D`) and `C` sits too high (`e.g. C = 100`)—it overfits erratic noisy boundary weights cleanly unless **`C` is lowered**!",
    "hint": "Overfitting happens if P is wide & C high."
  },
  {
    "id": "svm12_faq_9_dont_cure_variance_with_rbf",
    "question": "If `Linear` overfits (`99% train / 72% val`), what happens if you switch blindly to `RBF` (`hoping kernels help`)?",
    "answer": "Usually makes overfitting **WORSE (`100% train / 68% val`)** because RBF carries even HIGHER flexibility (`infinite-D`)! Shrink `C` on Linear first instead.",
    "hint": "Don't throw extra flexibility at high variance!"
  },
  {
    "id": "svm12_faq_10_5000x_inference_speedup",
    "question": "Compare runtime prediction operations for `N = 50,000, P = 100` (`#SV = 5,000`): **Linear (`w^T x + b`)** vs. **Kernel Sum (`Σ alpha_i y_i K(x_i, x)`)**.",
    "answer": "Linear performs **`100`** multiplications (`1 vector w`); uncollapsed Kernel loop performs **`5,000 * 100 = 500,000`** multiplications (`5,000x` slower!).",
    "hint": "Linear collapses SVs away permanently."
  },
  {
    "id": "svm12_faq_11_linear_vc_dim",
    "question": "What is the exact maximum **VC Dimension** of an unbounded `P`-dimensional Linear classifier?",
    "answer": "**`P + 1`** (`or tightly lower when margin ||w|| is bounded!`).",
    "hint": "Sharp linear capacity ceiling."
  },
  {
    "id": "svm12_faq_12_diagonal_linear_beats_trees",
    "question": "Suppose ALL `100` classes in `P = 2` form neat parallel diagonally tilted stripes (`+1, -1` cleanly once). Which kernel matches cleanly?",
    "answer": "**Linear Kernel!** Slanted straight boundaries need zero non-linear curves—only axis-aligned trees struggle on diagonal linear splits (`requiring deep staircases`)!",
    "hint": "Diagonal strips favor Linear SVM over single-axis Trees!"
  },
  {
    "id": "svm12_faq_13_tilted_svm_vs_tree",
    "question": "Look at that contrast: why do **Decision Trees** sometimes require 20 messy staircase splits where **Linear SVM** wins in 1 line?",
    "answer": "Trees split orthogonally along one coordinate at a time (`x_j > threshold`); Linear SVM splits smoothly along arbitrary tilted **`w^T x + b = 0`**!",
    "hint": "Tilted linear combinations beat staircases."
  },
  {
    "id": "svm12_faq_14_linearsvc_default_diff",
    "question": "Does **`LinearSVC`** solve the exact same optimization problem as `SVC(kernel='linear')` cleanly by default?",
    "answer": "Almost—except default `LinearSVC` uses **`loss='squared_hinge'`** (`L2 loss`) and lightly regularizes `b` inside `LIBLINEAR`, whereas `SVC` uses **L1 `hinge`** with unpenalized `b`.",
    "hint": "Subtle LIBLINEAR vs LIBSVM loss difference."
  },
  {
    "id": "svm12_faq_15_additive_linear_contrib",
    "question": "Can you extract exact **SHAP-like linear attributions** from `Linear Kernel` weights effortlessly?",
    "answer": "Yes! Contribution of feature `j` on sample `x` is literally **`w_j * x_j`** (`exact additive attribution summing cleanly to f(x) - b`!).",
    "hint": "Exact additive per-feature explanation."
  },
  {
    "id": "svm12_faq_16_orthogonal_dot_zero",
    "question": "If `K_lin(x, z) = x^T z` evaluates to `0.0` cleanly between two vectors, what is their geometric relationship?",
    "answer": "Strictly **orthogonal (`perpendicular 90 deg angle`)**—zero linear alignment!",
    "hint": "Zero inner product = 90 degrees."
  },
  {
    "id": "svm12_faq_17_offset_c_redundant",
    "question": "Can adding a constant **`K(x, z) = x^T z + c`** (`c > 0`) change Linear SVM separation?",
    "answer": "Very subtly—adds implicit regularized intercept scaling `c`, generally redundant when explicit unregularized bias `b` is fitted cleanly.",
    "hint": "Redundant with explicit intercept b."
  },
  {
    "id": "svm12_faq_18_n_ll_p_dual_linear",
    "question": "In **`N << P`** (`e.g. 50 images, 10,000 pixels`), why check **`SVC(kernel='linear')`** dual solver instead of `LinearSVC`?",
    "answer": "Dual Gram is tiny **`50 x 50` (`0.02 MB`)**, finishing far cleaner & faster in dual coordinates (`dual=True` automatically handles this in `LinearSVC(dual='auto')`)!",
    "hint": "50x50 dual beats 10k primal."
  },
  {
    "id": "svm12_faq_19_domain_feat_plus_linear",
    "question": "True or False: 'A Linear Kernel NEVER benefits from feature engineering (`like ratios or logs`).'",
    "answer": "**False!!** Linear SVM stays linear ONLY wrt engineered features—feeding **`log(Income)`** or **`BMI = weight / height^2`** often rockets Linear SVM accuracy past blind black-box RBF!",
    "hint": "Domain feature engineering + Linear SVM is lethal!"
  },
  {
    "id": "svm12_faq_20_float64_dual_precision",
    "question": "Suppose two identical normalized linear models run on `float32` vs `float64`. Does Precision affect convergence?",
    "answer": "At tiny tolerances (`tol=1e-4`), `float64` avoids rounding jitter inside `alpha` KKT checks (`always keep float64 for QP duals`!).",
    "hint": "SMO dual appreciates float64."
  },
  {
    "id": "svm12_faq_21_large_c_low_train_proves_nonlin",
    "question": "How do you know **immediately** that Linear Kernel is fundamentally incapable (`not just bad C`) on a dataset?",
    "answer": "Even with **zero regularization (`huge C = 1000`)**, **Training Accuracy stays severely low (`e.g. < 65%`)** (`High Bias ceiling`).",
    "hint": "Zero reg failing train proves non-linearity."
  },
  {
    "id": "svm12_faq_22_logreg_vs_linear_svm_tie",
    "question": "Compare **Logistic Regression (`penalty='l2'`)** vs **Linear SVM (`SVC linear`)** when classes cleanly separate widely.",
    "answer": "Accuracy matches identically nearly everywhere; use **Logistic Regression** for clean probability outputs and **Linear SVM** for max-margin hinge focus!",
    "hint": "Sibling linear regularizers."
  },
  {
    "id": "svm12_faq_23_impute_before_svm",
    "question": "What happens inside `SVC(kernel='linear')` if one numeric input has **missing `NaN`** values?",
    "answer": "Raises **`ValueError`** immediately (`SVMs cannot route NaNs natively like XGBoost/LightGBM`—always prepend `SimpleImputer` inside your Pipeline!).",
    "hint": "Impute NaNs strictly before SVM."
  },
  {
    "id": "svm12_faq_24_constant_col_safe",
    "question": "If a feature column has **zero variance (`constant column = 5.0` everywhere)**, what does Linear Kernel (`StandardScaler` + `SVC`) do?",
    "answer": "`StandardScaler` sets it identically to `0.0` cleanly without NaN division, contributing zero distortion (`unlike raw unscaled +5.0 shifting intercept`).",
    "hint": "StandardScaler zeros constant columns safely."
  },
  {
    "id": "svm12_faq_25_linear_kernel_one_liner",
    "question": "Summarize **Linear Kernel** in one sharp takeaway line.",
    "answer": "`K(x, z) = x^T z` keeps decisions strictly flat (`O(P)` runtime, `coef_` explainable, 1 knob `C`), serving as the mandatory fast baseline across high-D text & tabular tasks.",
    "hint": "Fast flat O(P) baseline."
  }
];

export default questions;
