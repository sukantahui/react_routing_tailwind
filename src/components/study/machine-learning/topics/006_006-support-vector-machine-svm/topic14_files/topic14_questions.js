const questions = [
  {
    "id": "svm14_faq_1_rbf_formula_range",
    "question": "Write the mathematical formula of the **RBF / Gaussian Kernel** and its output range.",
    "answer": "**`K(x, z) = exp(-gamma * ||x - z||_2^2)`**, strictly bounded inside **`(0, 1]`** (`equals 1 iff x == z`).",
    "hint": "Exponential of negative squared distance."
  },
  {
    "id": "svm14_faq_2_why_rbf_infinite_dim",
    "question": "Why does **RBF** implicitly represent an **infinite-dimensional** feature vector space?",
    "answer": "Expanding `exp(2 gamma x^T z) = Σ_{k=0..∞} (2 gamma x^T z)^k / k!` embeds **every non-negative polynomial power `k = 0..∞`** simultaneously inside one closed exponential!",
    "hint": "Infinite Taylor series expansion."
  },
  {
    "id": "svm14_faq_3_rbf_huge_gamma_identity",
    "question": "As **`gamma` becomes VERY LARGE (`gamma = 100`)**, what matrix does the RBF Gram Matrix `K` converge toward?",
    "answer": "The **`N x N` Identity Matrix `I`** (`1` on diagonal, `~0` everywhere off-diagonal) — memorizing points with zero similarity sharing!",
    "hint": "Off-diagonal decays to 0."
  },
  {
    "id": "svm14_faq_4_huge_gamma_high_svs",
    "question": "How does **Support Vector Count (`% SVs`)** behave when **`gamma` jumps extremely high**?",
    "answer": "Explodes toward **`80–100%` of training samples** because every sample's bell radius falls smaller than inter-point spacing!",
    "hint": "Every point props up its own micro-island."
  },
  {
    "id": "svm14_faq_5_tiny_gamma_linear_limit",
    "question": "What happens as **`gamma` becomes TINY (`gamma -> 0+`)** cleanly (`alongside large C`)?",
    "answer": "Wide Gaussian spans cover all clusters smoothly, converging asymptotically toward a **Linear Hyperplane** (`Keerthi & Lin`)!",
    "hint": "Smooth wide limit approaches linear."
  },
  {
    "id": "svm14_faq_6_gamma_scale_vs_auto",
    "question": "Compare how **`scikit-learn` `gamma='scale'` vs `gamma='auto'`** compute default `gamma`.",
    "answer": "`'scale'` (`default`): **`1 / (P * X.var())`** (`adapts cleanly even if unscaled!`); `'auto'`: `1 / P` (`assumes X variance = 1`).",
    "hint": "Always verify variance scaling."
  },
  {
    "id": "svm14_faq_7_scaler_vs_gamma_scale",
    "question": "Why is **`StandardScaler()`** STILL critical for RBF even though `gamma='scale'` divides by `X.var()`?",
    "answer": "`X.var()` averages variance across ALL columns—if Column A (`variance 10^8`) swamps Column B (`variance 1`), Column B STILL disappears inside `||x - z||^2` (`divide each column individually via StandardScaler!`)!",
    "hint": "Scalar gamma cannot fix uneven column variances."
  },
  {
    "id": "svm14_faq_8_rbf_unit_hypersphere",
    "question": "In `K(x, z) = exp(-gamma ||x - z||^2)`, compare Euclidean geometry of **`phi(x)` inside RKHS**.",
    "answer": "Notice **`K(x, x) = exp(0) = 1.0`** everywhere, placing EVERY lifted vector cleanly on the **unit hypersphere (`||phi(x)|| = 1`)** (`and ||phi(x) - phi(z)||^2 = 2 - 2 K(x, z)`)!",
    "hint": "All points lie on unit hypersphere in RKHS!"
  },
  {
    "id": "svm14_faq_9_calc_rbf_example",
    "question": "Compute `K_RBF(x, z)` cleanly when `x = (1, 1)`, `z = (1, 3)`, and `gamma = 0.5`.",
    "answer": "`||x - z||^2 = 0^2 + (-2)^2 = 4`; `exp(-0.5 * 4) = exp(-2) ≈ 0.1353`!",
    "hint": "Quick numerical computation check."
  },
  {
    "id": "svm14_faq_10_rbf_far_field_safe",
    "question": "What happens to **RBF prediction far outside the training distribution (`||x_new|| = 10,000`)**?",
    "answer": "`exp(-gamma * 10^8) -> 0.0` cleanly for every Support Vector -> **`f(x_new) -> b`** (`predicts constant bias class uniformly, never blowing up like Polynomial!`).",
    "hint": "Reverts safely to constant intercept b."
  },
  {
    "id": "svm14_faq_11_rbf_no_far_tail_blowup",
    "question": "Wait: can RBF predictions EVER oscillate like `Runge Degree-15 Polynomial` far outside training data?",
    "answer": "**No!** RBF decays smoothly & monotonically to `b` (`no explosive tails`)—only **between nearby noisy dots** with huge `gamma` does it ripple as isolated islands.",
    "hint": "Zero far-field explosion."
  },
  {
    "id": "svm14_faq_12_scale_x_compensate_gamma",
    "question": "Suppose you double BOTH `gamma` (`say 0.5 -> 1.0`) AND `X` values (`wait: if you multiply X -> sqrt(2) X`), what keeps `K_RBF` identical?",
    "answer": "If `X -> c * X`, multiply **`gamma_new = gamma / c^2`** cleanly to hold `exp(-gamma_new ||c x - c z||^2)` 100% invariant!",
    "hint": "Quadratic compensation in distance."
  },
  {
    "id": "svm14_faq_13_rbf_vs_weighted_knn",
    "question": "Compare **RBF Kernel SVM** vs. **k-Nearest Neighbors (`k-NN`)** geometrically!",
    "answer": "Wait—at inference `f(x) = Σ alpha_i y_i exp(-gamma ||x - x_i||^2) + b` behaves remarkably like a **Sparse Distance-Weighted k-NN (`weighting ONLY learned borderline Support Vectors instead of all N points!`)**!",
    "hint": "RBF SVM = sparse optimal-weighted distance prototypes!"
  },
  {
    "id": "svm14_faq_14_laplacian_vs_rbf",
    "question": "How does **Laplacian Kernel (`exp(-gamma ||x - z||_1)`)** differ slightly from **Gaussian RBF (`L2 squared`)**?",
    "answer": "Laplacian (`L1 exponent`) creates sharper **cusp-like similarity peaks** (`often sharper on image edges or non-smooth signals`) while staying Mercer PSD cleanly.",
    "hint": "L1 distance exponent = Laplacian kernel."
  },
  {
    "id": "svm14_faq_15_rbf_scale_limit_400k",
    "question": "Why shouldn't you use **`SVC(kernel='rbf')`** cleanly when **`N = 400,000` rows**?",
    "answer": "Exact dual training requires computing/caching dense `400k x 400k` matrix rows (`taking hours/days & huge RAM`)—use **`RBFSampler` (`Random Fourier Features`)** or **`Nystroem` + `LinearSVC`** instead!",
    "hint": "Dual O(N^2..N^3) bottleneck above ~50k rows."
  },
  {
    "id": "svm14_faq_16_bochner_rff_explained",
    "question": "Explain **Random Fourier Features (`Bochner's Theorem` -> `RBFSampler`)** briefly!",
    "answer": "Because Gaussian RBF is shift-invariant, its Fourier transform IS Gaussian `N(0, 2 gamma I)`—projecting `sqrt(2/D) cos(W x + b)` approximates `K_RBF` explicitly for `LinearSVC` in `O(N*D)`!",
    "hint": "Approximates infinite-D RBF inside finite D cosines!"
  },
  {
    "id": "svm14_faq_17_grid_plateau_robustness",
    "question": "What two metrics on a Validation Heatmap cleanly show you picked **`optimal (C, gamma)`** instead of lucky fluke?",
    "answer": "Look for a **broad plateau (`smooth valley of neighboring pairs scoring ~same peak`)** rather than a lone isolated spike pixel!",
    "hint": "Choose stable plateau regions over lone spike!"
  },
  {
    "id": "svm14_faq_18_tiny_c_moderate_gamma",
    "question": "If `C` is **very tiny (`0.001`)** AND `gamma` is **moderate (`1.0`)**, what dominates the fit?",
    "answer": "Tiny `C` forces `alpha_i <= 0.001`, weakening every Gaussian bell amplitude -> **heavy Underfitting (`most dots inside margin`)**!",
    "hint": "Tiny C throttles Gaussian height."
  },
  {
    "id": "svm14_faq_19_rbf_mathematically_gt_0",
    "question": "Can **`K_RBF(x, z)`** EVER equal **`0.0` exact** mathematically for finite inputs?",
    "answer": "Mathematically strictly `> 0` (`exp(-u) > 0` for all real `u`), though in `float64` values below `e^-745` (`||x-z||^2 * gamma > 745`) underflow to `0.0`!",
    "hint": "Strictly positive in exact math."
  },
  {
    "id": "svm14_faq_20_why_no_coef_rbf",
    "question": "In `SVC(kernel='rbf')`, why can't scikit-learn provide `clf.coef_`?",
    "answer": "Because **`phi(x)` lives in infinite dimensions (`∞` weights!)**—only Support Vectors (`clf.support_vectors_`) and dual coefficients (`clf.dual_coef_`) exist explicitly!",
    "hint": "Infinite weight vector has no finite array."
  },
  {
    "id": "svm14_faq_21_isotropic_radial_symmetry",
    "question": "Suppose two points sit at equal distance `d = 2.0` from Support Vector `x_sv` in opposite directions (`x_sv ± [2, 0]`). Do they receive the same kernel similarity?",
    "answer": "**Yes!** RBF depends ONLY on Euclidean distance **`||x - x_sv||` (`radial / isotropic symmetry`)**, ignoring direction!",
    "hint": "Direction-independent radial symmetry."
  },
  {
    "id": "svm14_faq_22_when_large_gamma_valid",
    "question": "When would **`gamma = 10` (`narrow`)** actually BE right on a 2D dataset?",
    "answer": "Only when the dataset genuinely contains **ultra-dense crisp noiseless micro-clusters** separated cleanly by tiny gaps `<< 0.3` (`very rare on noisy real data!`).",
    "hint": "Dense noiseless tight pockets only."
  },
  {
    "id": "svm14_faq_23_rbf_latency_tracks_svs",
    "question": "What happens to **prediction time** of trained RBF SVM if `# SVs` doubles from `500` -> `1,000`?",
    "answer": "Prediction latency **roughly DOUBLES (`O(#SV * P)`)** cleanly because test queries dot/subtract against every stored SV!",
    "hint": "Linear scaling in # Support Vectors."
  },
  {
    "id": "svm14_faq_24_rbf_contains_linear_limit",
    "question": "True or False: 'Any smooth boundary fit by `LinearSVC` can also be approximated accurately by `SVC(kernel='rbf')` given tuned `(C, gamma)`.'",
    "answer": "**True** (`by Keerthi-Lin small-gamma limit`), though `LinearSVC` trains cleanly in `O(N)` without `O(N^2)` overhead!",
    "hint": "RBF dominates flexibility; Linear dominates speed."
  },
  {
    "id": "svm14_faq_25_rbf_one_liner",
    "question": "Summarize the **RBF Kernel** cleanly in one signature sentence.",
    "answer": "`exp(-gamma ||x - z||^2)` creates bounded `(0, 1]` infinite-D radial similarities (`requiring scaled X and joint (C, gamma) tuning to balance smooth wrapping against island overfit`).",
    "hint": "Bounded inf-D radial similarity + (C, gamma) balance."
  }
];

export default questions;
