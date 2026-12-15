const questions = [
  {
    "id": "svm11_faq_1_kernel_trick_def",
    "question": "State the **Kernel Trick** concisely.",
    "answer": "Replacing pairwise explicit inner products `<phi(x), phi(z)>` inside dual algorithms cleanly with a single direct scalar function **`K(x, z)`**, bypassing costly/infinite vector construction `phi(x)`!",
    "hint": "Evaluate lifted dot product directly."
  },
  {
    "id": "svm11_faq_2_why_dual_needed_for_kernel",
    "question": "Why does **Dual SVM** enable the Kernel Trick while standard **Primal Gradient Descent** doesn't?",
    "answer": "Because in Dual SVM, feature vectors `x_i` ONLY appear wrapped inside dot products **`x_i^T x_j`** and **`x_i^T x`**—never isolated!",
    "hint": "Data enters strictly via Gram inner products."
  },
  {
    "id": "svm11_faq_3_mercer_theorem_def",
    "question": "State **Mercer's Theorem** for kernel validity cleanly.",
    "answer": "A symmetric function `K(x, z)` represents a valid Hilbert inner product `<phi(x), phi(z)>` iff every finite Gram matrix `K_ij = K(x_i, x_j)` is **Positive Semidefinite (`all eigenvalues >= 0`)**.",
    "hint": "Symmetric + PSD Gram matrix."
  },
  {
    "id": "svm11_faq_4_non_psd_failure",
    "question": "What happens inside Dual QP if a programmer supplies a **non-PSD matrix** (`negative eigenvalues`)?",
    "answer": "Quadratic form `-0.5 alpha^T Q alpha` stops being concave (`turns unbounded or saddle-trapped`), causing SMO/QP solvers to diverge or fail cleanly!",
    "hint": "Breaks convex global optimality."
  },
  {
    "id": "svm11_faq_5_sigmoid_kernel_warning",
    "question": "Why is the **Sigmoid / Tanh Kernel (`tanh(k x^T z + r)`)** rarely preferred over RBF in practice?",
    "answer": "Because it fails Mercer's PSD guarantee for many `(k, r)` combinations, behaving erratically like an unstable 1-layer neural net!",
    "hint": "Often non-PSD across parameters."
  },
  {
    "id": "svm11_faq_6_representer_theorem",
    "question": "State the **Representer Theorem** in plain words.",
    "answer": "Even inside infinite-dimensional RKHS (`RBF`), the optimal regularized risk minimizer always collapses strictly to a **finite N-term linear combination `Σ alpha_i K(x_i, .)`** centered ONLY on training samples!",
    "hint": "Guarantees finite computational solution in inf-D!"
  },
  {
    "id": "svm11_faq_7_3d_poly2_dim",
    "question": "If `K(x, z) = (x . z)^2` in `R^3` (`[x_1, x_2, x_3]`), how many explicit coordinates `D` does `phi(x)` hide implicitly?",
    "answer": "**`6` coordinates (`[x1^2, x2^2, x3^2, sqrt(2)x1x2, sqrt(2)x1x3, sqrt(2)x2x3]`)** (`computed in 3 multiplies + 1 square!`).",
    "hint": "C(3+2-1, 2) = 6 homogeneous degree-2 terms."
  },
  {
    "id": "svm11_faq_8_kernels_beyond_svm",
    "question": "Is the **Kernel Trick** exclusive strictly to **Support Vector Machines**?",
    "answer": "**No!!** Works cleanly inside **Kernel Ridge Regression**, **Kernel PCA**, **Spectral Clustering**, **Kernel Perceptron**, and **Gaussian Processes**!",
    "hint": "Universal dual inner-product engine."
  },
  {
    "id": "svm11_faq_9_4_kernel_composition_rules",
    "question": "Give **4 valid PSD Kernel Composition Rules** from `K_1, K_2`.",
    "answer": "`K_1 + K_2`, `c * K_1 (c > 0)`, `K_1 * K_2`, and `exp(K_1)` (plus polynomial `p(K_1)` with non-negative coefficients!).",
    "hint": "Algebraic closure keeps Mercer intact."
  },
  {
    "id": "svm11_faq_10_negative_scale_fails_mercer",
    "question": "Wait: how do you prove **`c * K(x, z)`** with **`c = -1`** FAILS Mercer cleanly?",
    "answer": "Matrix `-K` flips every eigenvalue positive `-> negative`, giving `v^T (-K) v <= 0` (`Negative Semidefinite -> breaks QP!` ).",
    "hint": "Negating flips PSD to NSD."
  },
  {
    "id": "svm11_faq_11_precomputed_predict_shape",
    "question": "What shape MUST you pass to `clf.predict(K_test)` when using **`SVC(kernel='precomputed')`**?",
    "answer": "**`(n_test_samples, n_train_samples)`** where `K_test[i, j] = K(x_test[i], x_train[j])` (`NEVER (n_test, n_test)!`)!",
    "hint": "Test-to-Train kernel similarities required."
  },
  {
    "id": "svm11_faq_12_cosine_kernel_mercer",
    "question": "How does **Cosine Similarity Kernel (`x^T z / (||x|| ||z||)`)** relate to Linear Kernel?",
    "answer": "Simply the exact Linear Kernel evaluated on **`L2`-normalized unit vectors `x / ||x||`** (`guaranteed valid Mercer PSD!`)!",
    "hint": "Linear kernel on unit hypersphere."
  },
  {
    "id": "svm11_faq_13_structured_graph_kernels",
    "question": "Can kernels compare **two variable-length texts, trees, or molecular graphs** without fixed tabular columns?",
    "answer": "**Yes!** Specialized **String (`k-mer`)** and **Weisfeiler-Lehman Graph Kernels** evaluate valid PSD structural overlaps natively!",
    "hint": "Non-vector domain similarity."
  },
  {
    "id": "svm11_faq_14_gram_memory_ceiling",
    "question": "Why is an **`N x N` Gram Matrix** called a memory scalability ceiling for kernel SVMs?",
    "answer": "Just storing `100,000 x 100,000` float64 scalars takes **`80 GB RAM`**, and solving QP takes `O(N^2..N^3)` seconds!",
    "hint": "Quadratic memory bottleneck."
  },
  {
    "id": "svm11_faq_15_nystrom_and_rff",
    "question": "Name TWO modern approximations scaling Kernel SVMs cleanly to **`N = 1,000,000`** rows.",
    "answer": "**Nyström Kernel Approximation (`sklearn.kernel_approximation.Nystroem`)** and **Random Fourier Features (`RBFSampler`)** paired with `LinearSVC`!",
    "hint": "Low-rank / randomized finite lift."
  },
  {
    "id": "svm11_faq_16_rbf_diagonal_1",
    "question": "Check Diagonal Entry: What value does **`K(x, x)`** equal for normalized RBF vs Linear Kernel?",
    "answer": "RBF gives **`exp(0) = 1.0`** identically everywhere; Linear gives squared length **`||x||^2`**!",
    "hint": "RBF maps all vectors onto unit sphere in RKHS!"
  },
  {
    "id": "svm11_faq_17_rbf_unit_sphere_rkhs",
    "question": "Aha! Wait—read that again: If `K_RBF(x, x) = 1.0` for ALL `x`, what does that mean geometrically inside RKHS?",
    "answer": "Every training point inside infinite-D RBF space sits on the **surface of a unit hypersphere (`radius = 1`)**, making `||phi(x) - phi(z)||^2 = 2 - 2 exp(-gamma||x-z||^2)`!",
    "hint": "All RBF images have unit norm 1!"
  },
  {
    "id": "svm11_faq_18_rkhs_distance_formula",
    "question": "How do you measure **Distance in Lifted Feature Space** purely from any Kernel `K`?",
    "answer": "**`||phi(x) - phi(z)||^2 = K(x, x) + K(z, z) - 2 K(x, z)`** (`pure kernel algebra, zero phi(x) needed!`)!",
    "hint": "Law of cosines in RKHS."
  },
  {
    "id": "svm11_faq_19_histogram_intersection_kernel",
    "question": "Check quick algebra: Is `K(x, z) = min(x, z)` (`for positive scalars x, z > 0`, Histogram Intersection Kernel) a valid Mercer Kernel?",
    "answer": "**Yes!!** Very famous in Computer Vision (`Swain & Ballard / Maji`)—it equals `<indicator_[0,x], indicator_[0,z]>` cleanly!",
    "hint": "Histogram Intersection is exact PSD!"
  },
  {
    "id": "svm11_faq_20_scale_for_all_kernels",
    "question": "What happens if you pass **unnormalized columns** (`col1 in [0,1]`, `col2 in [0,1e6]`) into ANY Euclidean/Dot kernel?",
    "answer": "`K(x, z)` becomes **100% blind to `col1`**, governed totally by `col2` (`fix strictly with StandardScaler!`)!",
    "hint": "Kernels assume isotropic unit weighting."
  },
  {
    "id": "svm11_faq_21_svm_has_b_kpca_needs_center",
    "question": "Why is **Kernel Centering** sometimes discussed in **Kernel PCA** (`unlike SVM`)?",
    "answer": "SVM automatically fits explicit scalar intercept **`b`** (`which shifts origin inside RKHS`), whereas Kernel PCA has no bias term so it centers `K` directly!",
    "hint": "SVM bias b absorbs mean centering cleanly."
  },
  {
    "id": "svm11_faq_22_delta_kernel_overfit",
    "question": "If `K(x, z) = 0` for `x != z` and `1` for `x == z` (`Delta Identity Kernel`), how does SVM behave?",
    "answer": "Zero smoothing across distinct points -> **pure 100% training memorizer (`complete 0 generalization on new unseen inputs!`)** (`limit of RBF as gamma -> infinity`)!",
    "hint": "Extreme identity memorization."
  },
  {
    "id": "svm11_faq_23_psd_vs_entrywise_nonneg",
    "question": "Does a valid Kernel function necessarily have to be **non-negative (`>= 0`) everywhere**?",
    "answer": "**NO!** Linear `x^T z` and odd-degree Poly `(x^T z)^3` take negative values freely when angle > `90 deg`—PSD requires **`v^T K v >= 0` (`matrix eigenvalues >= 0`)**, NOT elementwise `K_ij >= 0`!",
    "hint": "PSD != entrywise nonnegative!"
  },
  {
    "id": "svm11_faq_24_sklearn_cache_size",
    "question": "How quickly does **`SVC` cache (`cache_size=200` MB)** matter when training big RBF fits?",
    "answer": "Bumping **`cache_size=1000` (`1 GB`)** speeds `SMO` dramatically (`3–10x faster`) by keeping active Gram kernel columns hot in RAM!",
    "hint": "Practical sklearn speed tip."
  },
  {
    "id": "svm11_faq_25_kernel_one_liner",
    "question": "Summarize the **Kernel Concept** cleanly in one memorable phrase.",
    "answer": "`K(x, z)` computes high/infinite-dimensional dot products `phi(x).phi(z)` directly in `O(P)` time while Mercer PSD guarantees global convex SVM optimality.",
    "hint": "O(P) lifted dot product + Mercer PSD."
  }
];

export default questions;
