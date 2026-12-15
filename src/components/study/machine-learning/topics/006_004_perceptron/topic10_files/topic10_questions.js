const questions = [
  {
    "id": "perc10_faq_1_lin_sep_math_def",
    "question": "State the mathematical condition for two datasets `C_0` and `C_1` to be **linearly separable**.",
    "answer": "There exist `(w, b)` such that `w·x + b > 0` for all `x in C_1` and `w·x + b < 0` for all `x in C_0` (`strictly zero training mistakes`).",
    "hint": "Existence of separating hyperplane."
  },
  {
    "id": "perc10_faq_2_convex_hull_theorem",
    "question": "What geometric test using **Convex Hulls** decides linear separability?",
    "answer": "`C_0` and `C_1` are linearly separable iff **`CH(C_0) ∩ CH(C_1) = ∅`** (finite disjoint convex hulls!).",
    "hint": "Rubber-band non-intersection theorem."
  },
  {
    "id": "perc10_faq_3_xor_hull_overlap_proof",
    "question": "Prove quickly via convex combinations why 2D `XOR` fails linear separability forever.",
    "answer": "`0.5*(0,0) + 0.5*(1,1) = (0.5, 0.5)` sits inside `CH(0)` AND `0.5*(0,1) + 0.5*(1,0) = (0.5, 0.5)` sits inside `CH(1)`—the hulls overlap right at `(0.5, 0.5)`!",
    "hint": "Common midpoint proves overlap."
  },
  {
    "id": "perc10_faq_4_vc_dim_d_plus_1",
    "question": "State the **VC-Dimension** of a Perceptron with bias in `R^d`.",
    "answer": "**`d + 1`** (`e.g., 2 in 1D, 3 in 2D, 4 in 3D`).",
    "hint": "Equals number of free parameters `(w + b)`."
  },
  {
    "id": "perc10_faq_5_sandwich_1d_fails",
    "question": "Can a 1D Perceptron (`without feature lifting`) classify `x = [-1, 0, +1]` with labels `[0, 1, 0]` (`A-B-A sandwich`)?",
    "answer": "**No**—`CH(0) = [-1, +1]` swallows `0` (`Class 1`) completely inside the interval!",
    "hint": "Sandwich fails 1D linear separation."
  },
  {
    "id": "perc10_faq_6_sandwich_2d_lift",
    "question": "How do you make that 1D `[0, 1, 0]` sandwich linearly separable in 2D?",
    "answer": "Lift inputs into **`[x, x^2]`**: `[-1, 1], [0, 0], [1, 1]` separates cleanly with `x^2 < 0.5 -> 1`!",
    "hint": "Quadratic coordinate lift."
  },
  {
    "id": "perc10_faq_7_covers_theorem",
    "question": "Explain **Cover's Theorem (1965)** simply.",
    "answer": "Projecting complex non-linear patterns into a **sufficiently high-dimensional space** nonlinearly increases the probability that the patterns become **linearly separable**.",
    "hint": "High-D non-linear lifts aid separation."
  },
  {
    "id": "perc10_faq_8_d_gt_n_overfit",
    "question": "What danger does Cover's Theorem pose when training linear classifiers on `50` patients with `200` noisy biomarkers?",
    "answer": "Since `n <= d + 1`, ANY arbitrary random binary labels (`even coin flips!`) achieve **100% linearly separable training accuracy**, overfitting noise horribly!",
    "hint": "Severe overfitting on `d > n`."
  },
  {
    "id": "perc10_faq_9_overlapping_gaussians_not_sep",
    "question": "Are two overlapping Gaussian blobs with slight class mixing linearly separable?",
    "answer": "**No**—any sample crossing inside the opposite class's hull breaks exact linear separability (`Perceptron errors oscillate > 0`).",
    "hint": "Requires soft-margin / LogReg."
  },
  {
    "id": "perc10_faq_10_single_outlier_breaks_sep",
    "question": "Wait: Could an **exponential** decision function like `w·x + b` become linearly separable strictly by removing JUST ONE single outlier point?",
    "answer": "**Yes!** Removing a single mislabeled noisy outlier sitting deep inside the opposite hull often restores disjoint convex hulls instantaneously!",
    "hint": "Sensitivity to single-point noise."
  },
  {
    "id": "perc10_faq_11_iris_sep_vs_overlap",
    "question": "In Iris dataset benchmarks, why does `Perceptron` achieve `100%` easily on `Setosa vs Versicolor` yet oscillate on `Versicolor vs Virginica`?",
    "answer": "`Setosa` petals sit completely disjoint cleanly; `Versicolor` & `Virginica` overlap slightly along petal width/length.",
    "hint": "Classic textbook contrast."
  },
  {
    "id": "perc10_faq_12_lp_vs_finite_epochs",
    "question": "Compare testing separability using **Hard-Margin SVM / LP (`scipy.optimize.linprog`)** vs. running `Perceptron(max_iter=100)`.",
    "answer": "LP/High-C SVM tests exact feasibility reliably even when margin `γ` is tiny (`1e-5`); 100 Perceptron epochs can stall on small `γ` even if actually separable!",
    "hint": "Exact feasibility vs slow tiny-margin epochs."
  },
  {
    "id": "perc10_faq_13_infinitely_many_planes",
    "question": "If `C_0` and `C_1` are finite and linearly separable, how many distinct separating hyperplanes exist?",
    "answer": "**Infinitely many** (`any slight translation/tilt staying inside open margin gap > 0 works!`).",
    "hint": "Non-unique continuum inside open corridor."
  },
  {
    "id": "perc10_faq_14_same_point_contradiction",
    "question": "Wait: What happens to **strict linear separability** when two opposite-labeled samples share **identical coordinates** (`x_A == x_B`, `y_A = 0, y_B = 1`)?",
    "answer": "Impossible! No function `f(x)` (`linear OR even an arbitrary deep MLP!`) can return BOTH `0` and `1` at identical coordinate `x`!",
    "hint": "Bayes contradiction at exact duplicate point."
  },
  {
    "id": "perc10_faq_15_14_vs_2_bool_funcs",
    "question": "Suppose ALL `16` 2-bit boolean functions exist cleanly—how many ARE linearly separable vs NOT?",
    "answer": "**`14` ARE linearly separable**; ONLY **`2`** (`XOR` and `XNOR`) are non-linearly-separable!",
    "hint": "14 separable, 2 parity failures."
  },
  {
    "id": "perc10_faq_16_nand_separable_universal",
    "question": "Is the `NAND` gate `(0,0)->1, (0,1)->1, (1,0)->1, (1,1)->0` linearly separable?",
    "answer": "**Yes!** `w = [-1, -1], b = +1.5` separates `(1,1)` cleanly from the other three corners (`and every boolean logic circuit can be built from NAND Perceptrons!`).",
    "hint": "Single NAND is separable; chaining NANDs builds MLPs!"
  },
  {
    "id": "perc10_faq_17_majority_gate_sep",
    "question": "Is the `3`-input majority vote gate (`fires 1 iff >= 2 of 3 bits equal 1`) linearly separable?",
    "answer": "**Yes!** `w = [1, 1, 1], b = -1.5` separates `{sum >= 2}` vs `{sum <= 1}` cleanly in 3D!",
    "hint": "Majority / threshold gates always separate linearly."
  },
  {
    "id": "perc10_faq_18_3bit_parity_fails",
    "question": "How about `3`-bit **Even/Odd Parity** (`fires 1 iff odd number of bits equal 1`)?",
    "answer": "**No!** Generalized `XOR` parity is NEVER linearly separable by 1 hyperplane in `R^d` (`hypercube opposite vertex alternating pattern!`).",
    "hint": "Alternating cube corners never separate by 1 plane."
  },
  {
    "id": "perc10_faq_19_affine_invariance_sep",
    "question": "Does applying an **invertible linear coordinate transform (`x' = A x`, `det(A) != 0`)** change linear separability?",
    "answer": "**Never!** Affine transforms preserve straight lines & disjoint convex hulls (`if separable in x, separable in A*x`!).",
    "hint": "Linear separability is affine-invariant."
  },
  {
    "id": "perc10_faq_20_pca_no_xor_fix",
    "question": "Therefore, does `PCA` (`keeping ALL d dimensions without truncation`) ever make `XOR` linearly separable?",
    "answer": "**No!** Orthogonal PCA rotation is strictly linear—rotating `XOR` just spins the same non-separable X-pattern!",
    "hint": "Only *nonlinear* transforms solve XOR."
  },
  {
    "id": "perc10_faq_21_max_margin_1d_calc",
    "question": "What happens if `C_0` sits on `[-5..-1]` and `C_1` sits on `[+1..+5]` in 1D? Find the maximum possible margin `γ`!",
    "answer": "Center hyperplane sits at `x = 0`, achieving widest margin **`γ = 1.0`** (`closest points sit at -1 and +1`).",
    "hint": "Equidistant midpoint maximizes margin."
  },
  {
    "id": "perc10_faq_22_wider_gamma_robust",
    "question": "How does **margin width `γ`** affect sample noise robustness?",
    "answer": "Wider `γ` means existing points can suffer random sensor jitter up to magnitude `< γ` without crossing the centered boundary!",
    "hint": "Larger margin = greater noise immunity."
  },
  {
    "id": "perc10_faq_23_checkerboard_non_sep",
    "question": "Wait: Are classes lying cleanly on opposite faces of a concentric **checkerboard** linearly separable?",
    "answer": "**No**—opposite quadrants alternate identically like continuous `XOR` (`requires multi-layer cuts or tree splits`).",
    "hint": "Checkerboard is generalized XOR."
  },
  {
    "id": "perc10_faq_24_diagonal_perc_vs_stump",
    "question": "Can a single **Decision Tree Stump (`1 axis-aligned split`)** separate ALL linearly separable 2D datasets (`like x_1 + x_2 > 1`)?",
    "answer": "**NO!** Even simple diagonal `x_1 + x_2 > 1` (`OR`, `AND`, diagonal gap) takes multiple axis-aligned stair-steps in Decision Trees, whereas ONE **Perceptron cuts diagonals cleanly**!",
    "hint": "Perceptron cuts diagonal lines; single tree splits axes only."
  },
  {
    "id": "perc10_faq_25_hull_margin_perc_link",
    "question": "Summarize the golden intuition linking **Convex Hulls, Margin `γ`, & Perceptron**.",
    "answer": "Disjoint convex hulls guarantee `γ > 0`, which unlocks Novikoff convergence in `(R/γ)^2` steps; intersecting hulls guarantee eternal cycling without `max_iter`/MLPs.",
    "hint": "Hull disjointness = Perceptron convergence."
  }
];

export default questions;
