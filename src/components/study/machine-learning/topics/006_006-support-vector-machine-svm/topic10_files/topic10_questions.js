const questions = [
  {
    "id": "svm10_faq_1_why_linear_fails_rings",
    "question": "Why do linear classifiers fail **concentric rings** (`inner circle +1, outer ring -1`) regardless of weight tuning?",
    "answer": "No affine half-space `w^T x + b >= 0` can remain bounded around an enclosed circle inside `R^2` (`their convex hulls completely overlap!`).",
    "hint": "Linear boundaries extend infinitely without wrapping around."
  },
  {
    "id": "svm10_faq_2_covers_theorem",
    "question": "State **Cover's Theorem (1965)** in intuitive ML terms.",
    "answer": "Complex non-linear data patterns projected nonlinearly into a sufficiently **high-dimensional space** become **linearly separable** with high probability!",
    "hint": "Higher dimension untangles knots."
  },
  {
    "id": "svm10_faq_3_1d_parabola_lift",
    "question": "How does **1D non-separable data (`-1 at ±2`, `+1 at 0`)** become trivially separable via one feature transform?",
    "answer": "Map **`phi(x) = [x, x^2]`**! In `(x, x^2)` coordinates, `(-2, 4), (+2, 4)` lift high while `(0, 0)` stays down—separable via `x^2 = 2`!",
    "hint": "Parabolic height lifts edges above origin."
  },
  {
    "id": "svm10_faq_4_explicit_phi_explosion",
    "question": "Why is **explicit feature mapping `phi(x)`** often impractical for degree-5 polynomials over `P = 500` features?",
    "answer": "Feature vector size scales combinatorially as `C(500 + 5, 5) > 2.6 * 10^11` (`terabytes per row`!) compared to instantaneous `500`-float dot product `(x^T z + 1)^5`!",
    "hint": "Combinatorial O(P^d) memory explosion."
  },
  {
    "id": "svm10_faq_5_xor_polynomial_fix",
    "question": "How can you solve **XOR** cleanly (`(0,0)->-1, (1,1)->-1, (0,1)->+1, (1,0)->+1`) without neural nets?",
    "answer": "Add multiplicative interaction **`z = x_1 * x_2`** (or use **Polynomial Degree >= 2 / RBF Kernel SVM**), achieving 100% clean separation!",
    "hint": "Single bilinear feature solves XOR."
  },
  {
    "id": "svm10_faq_6_nonlinear_x_convex_w",
    "question": "Once a plane `w^T phi(x) + b = 0` separates lifted data cleanly, does optimization stay **convex**?",
    "answer": "**YES!!** Nonlinear transformation occurs purely on **fixed input coordinates `x -> phi(x)`**—unknown weight `w` remains strictly linear & convex!",
    "hint": "Nonlinear in x, STILL convex linear in w!"
  },
  {
    "id": "svm10_faq_7_lifting_needs_regularization",
    "question": "Does higher nonlinear lifting **guarantee zero overfitting** automatically?",
    "answer": "**NO!** Without strong margin penalty (`small C` or smooth `gamma`), lifting infinitely high creates sharp islands memorizing noisy outliers (`High Variance`).",
    "hint": "Need Cover lifting + margin control together."
  },
  {
    "id": "svm10_faq_8_kernel_svm_vs_mlp_small",
    "question": "Compare **Kernel SVM** (`RBF`) vs. **Multi-Layer Neural Network (MLP)** on medium (`N = 5,000`) tabular data.",
    "answer": "Kernel SVM delivers **unique global optimum**, needs only 2 knobs (`C, gamma`), and often matches/beats small MLPs cleanly without seed restarts!",
    "hint": "Convex QP reliability vs MLP gradient heuristics."
  },
  {
    "id": "svm10_faq_9_poly_reg_vs_kernel_svm",
    "question": "Compare **Polynomial Basis Linear Regression** (`Module 006_005`) directly with **Nonlinear Kernel SVM**!",
    "answer": "Polynomial Regression **explicitly** constructs `[x, x^2, ...]` columns (`fine for low d/P`); Kernel SVM **implicitly** computes `phi(x) . phi(z)` (`allowing d=50 or infinity via RBF`)!",
    "hint": "Explicit finite Phi vs implicit Kernel dot products."
  },
  {
    "id": "svm10_faq_10_explicit_wins_huge_n",
    "question": "When would an **Explicit Map + `LinearSVC`** actually run BETTER than `SVC(kernel='poly')`?",
    "answer": "When raw dimension `P` is tiny (`<= 15`), degree `d = 2`, and `N = 500,000` rows (`LIBLINEAR scales O(N)` vs `O(N^2)` dual QP!).",
    "hint": "Huge N + small P favors explicit map."
  },
  {
    "id": "svm10_faq_11_rbf_sampler_kitchen_sinks",
    "question": "What is **`RBFSampler` / Random Kitchen Sinks (`Fourier Features`)**?",
    "answer": "Approximates non-linear RBF inner products explicitly using `D` random cosine basis projections so linear `O(N)` solvers fit curved non-linear boundaries at scale!",
    "hint": "Fast randomized non-linear lift for massive N."
  },
  {
    "id": "svm10_faq_12_disconnected_islands_rbf",
    "question": "Can a non-linear boundary produce **multiple disconnected islands** (`e.g. two separate pockets of +1 inside a -1 sea`)?",
    "answer": "**Yes!** Radial **RBF** kernels naturally form localized Gaussian humps capable of sculpting disconnected pockets cleanly!",
    "hint": "Localized radial bumps create pockets."
  },
  {
    "id": "svm10_faq_13_ship_linear_if_tied",
    "question": "If `LinearSVC` achieves `96.2%` Val Accuracy and `SVC(kernel='rbf')` achieves `96.4%` Val Accuracy on `N = 80,000` rows, which should ship?",
    "answer": "**`LinearSVC`!** Nearly identical generalization with vastly smaller memory, microsecond `O(P)` latency, and full coefficient explainability!",
    "hint": "Occam's Razor & runtime efficiency."
  },
  {
    "id": "svm10_faq_14_scale_before_nonlinear",
    "question": "Why must numeric features ALWAYS be **standardized (`mean 0, std 1`)** before nonlinear kernel lifting?",
    "answer": "Powers (`x^d`) and squared Euclidean norms (`||x - z||^2`) scale quadratically/exponentially, letting giant raw columns (`e.g. income 100k vs age 30`) silence tiny features completely!",
    "hint": "Equalized variance preserves multi-axis geometry."
  },
  {
    "id": "svm10_faq_15_trees_vs_rbf_nonlinear",
    "question": "Can **Decision Trees / Random Forests** learn non-linear XOR & concentric boundaries too?",
    "answer": "Yes—via **stacked axis-aligned horizontal/vertical rectangular cuts** (`staircase approximation`), whereas **Kernel SVM** produces **smooth radial/quadratic curves**!",
    "hint": "Staircase boxes vs smooth manifolds."
  },
  {
    "id": "svm10_faq_16_nonlinear_extrapolation_limit",
    "question": "Wait: why do **Polynomial/RBF SVMs** struggle on **periodic sine waves outside the training box (`extrapolation`)**?",
    "answer": "`Poly` shoots off toward infinity (`x^d`) and `RBF` decays flat to constant **`sign(b)`** once away from observed Support Vectors!",
    "hint": "Neither learns global periodicity cleanly without custom periodic kernels."
  },
  {
    "id": "svm10_faq_17_rbf_bounded_vs_poly",
    "question": "What happens if two features share strong **nonlinear curvature (`circular cluster radius r`)**, yet one axis holds huge noise outlier `x_1 = 500`?",
    "answer": "Polynomial powers (`x_1^4 = 6.25e10`) blow up numerically—**RBF Kernel** caps output smoothly inside **`(0, 1]` (`exp(-...)` never overflows!)**!",
    "hint": "RBF stays bounded [0,1] vs explosive polynomials."
  },
  {
    "id": "svm10_faq_18_signal_vs_noise_lifting",
    "question": "True or False: 'Any 100% linearly non-separable dataset can be made separable by adding enough Gaussian noise features.'",
    "answer": "Technically random high-D dims help separate finite points linearly **for training memorization ONLY (`useless generalization noise!`)**—meaningful nonlinear features (`radius, interaction`) preserve real patterns!",
    "hint": "Signal geometry vs memorization noise dims."
  },
  {
    "id": "svm10_faq_19_minsky_xor_history",
    "question": "Why couldn't **1969 Minsky-Papert Perceptrons** solve XOR until nonlinear hidden/kernel mappings arrived?",
    "answer": "Single-layer Perceptron computes `sign(w^T x + b)` strictly inside raw inputs—lacking the quadratic interaction (`or second layer`) required to twist diagonally!",
    "hint": "Famous XOR winter limitation."
  },
  {
    "id": "svm10_faq_20_why_sqrt2_factor",
    "question": "In `x -> [x_1^2, sqrt(2) x_1 x_2, x_2^2]`, why MUST factor **`sqrt(2)`** sit before `x_1 x_2`?",
    "answer": "Because in `(x_1 z_1 + x_2 z_2)^2 = x_1^2 z_1^2 + 2 x_1 z_1 x_2 z_2 + x_2^2 z_2^2`, the cross-term coefficient is **`2 = sqrt(2) * sqrt(2)`**!",
    "hint": "Exact algebraic expansion factor."
  },
  {
    "id": "svm10_faq_21_string_graph_kernels",
    "question": "Can nonlinear classification work cleanly on **categorical text / strings / graphs**?",
    "answer": "Yes—define valid PSD **String Kernels / Graph Walk Kernels** comparing shared k-mers or subtrees directly without explicit tabular coordinates!",
    "hint": "Kernels extend beyond numerical vectors."
  },
  {
    "id": "svm10_faq_22_no_double_lift_blindly",
    "question": "How do you prevent a student from calling `phi(x)` explicitly AND applying `RBF` kernel on top?",
    "answer": "Never double-lift blindly (`StandardScaler` -> `RBF` handles curvature directly without stacking `PolynomialFeatures` first unless purposefully engineering domain physics!).",
    "hint": "Avoid redundant double lifting."
  },
  {
    "id": "svm10_faq_23_parametric_vs_nonparam_svm",
    "question": "Does adding `x^2` make an SVM hypothesis space **non-parametric**?",
    "answer": "`Linear/Finite Poly` stays **parametric** (`fixed weights w`); **`RBF` Kernel SVM** acts **non-parametric (`grows active SV terms dynamically with N`)**!",
    "hint": "Finite parametric vs growing SVs."
  },
  {
    "id": "svm10_faq_24_mercers_theorem_bridge",
    "question": "Name the mathematical theorem guaranteeing when ANY similarity matrix `K(x_i, x_j)` represents a valid high-D dot product `<phi(x_i), phi(x_j)>`.",
    "answer": "**Mercer's Theorem** (`symmetry + positive semidefiniteness of Gram matrix`).",
    "hint": "Bridge cleanly into Topic 11!"
  },
  {
    "id": "svm10_faq_25_nonlinear_one_liner",
    "question": "Summarize Nonlinear SVM Classification in one crisp line.",
    "answer": "Projects non-separable inputs into higher-dimensional coordinates (`implicitly via Kernels`) so a convex max-margin flat plane cuts curved domains cleanly.",
    "hint": "Lift dimension -> flat max-margin cut -> curved 2D slice."
  }
];

export default questions;
