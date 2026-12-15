const questions = [
  {
    "id": "svm13_faq_1_poly_kernel_eq",
    "question": "Write the exact general equation of the **Polynomial Kernel**.",
    "answer": "**`K(x, z) = (gamma * x^T z + r)^d`**, controlled by slope scaling `gamma`, offset `r = coef0`, and integer degree `d`.",
    "hint": "Three kernel params + C."
  },
  {
    "id": "svm13_faq_2_hom_vs_inhom_poly",
    "question": "Compare **`r = 0` (`homogeneous`)** vs. **`r = 1` (`inhomogeneous`)** for `d = 2`.",
    "answer": "`r = 0` contains **strictly pure quadratic terms** (`x1^2, x1 x2, x2^2`); `r = 1` cleanly adds **linear slopes (`x_1, x_2`) + constant `1`** too!",
    "hint": "r=1 includes lower-order degrees cleanly."
  },
  {
    "id": "svm13_faq_3_off_center_needs_coef0",
    "question": "Why is **`coef0 = 0`** (`sklearn`'s default!) risky when fitting off-center circles or curved regressions?",
    "answer": "Off-center curves `(x_1 - 3)^2` expand to `x_1^2 - 6 x_1 + 9`, needing linear term **`x_1`** which vanishes completely when `coef0 = 0`!",
    "hint": "Off-center geometry needs linear shifts."
  },
  {
    "id": "svm13_faq_4_p4_d3_count",
    "question": "In `P = 4` features with **`d = 3, r = 1`**, how many explicit basis dimensions does `(x^T z + 1)^3` secretly represent?",
    "answer": "**`C(4 + 3, 3) = C(7, 3) = 35` dimensions**!",
    "hint": "C(P + d, d) binomial count."
  },
  {
    "id": "svm13_faq_5_o_p_eval_cost",
    "question": "Wait: how many multiplications does evaluating `(gamma x^T z + r)^3` actually cost vs building `35` columns?",
    "answer": "Just **`4` dot multiplies + `1` add + `2` squarings (`O(P)`)** instead of building and dotting 35 columns!",
    "hint": "Instant O(P) speed."
  },
  {
    "id": "svm13_faq_6_unscaled_poly_overflow",
    "question": "What happens numerically inside `(x^T z + 1)^d` if unscaled features (`x_j ~ 1,000`) hit **`degree = 5`**?",
    "answer": "`(10^6)^5 = 10^30` explodes double precision (`while < 1 numbers collapse to 10^-30`), destroying QP conditioning cleanly!",
    "hint": "Extreme dynamic range blowup."
  },
  {
    "id": "svm13_faq_7_gamma_scale_poly",
    "question": "How does `scikit-learn`'s **`gamma='scale'`** stabilize Polynomial Kernel automatically?",
    "answer": "Sets `gamma = 1 / (P * X.var())` so typical dot products stay safely normalized near **`~ 1.0`** regardless of `P`!",
    "hint": "Prevents wild exponent blowup."
  },
  {
    "id": "svm13_faq_8_poly_d1_is_linear",
    "question": "If **`d = 1` and `r = 0`**, what familiar model does Polynomial Kernel become?",
    "answer": "Exact **Linear Kernel** (`scaled by gamma`)!",
    "hint": "Special linear limit."
  },
  {
    "id": "svm13_faq_9_pairwise_interactions_d2",
    "question": "In **2-player Recommendation / Click Prediction (`Factorization Machines`)**, why use **degree-2 interactions** cleanly?",
    "answer": "Captures pairwise matches (`User_Age * Product_Category`) natively without overfitting noisy 5-way combinations!",
    "hint": "Degree-2 pairwise interactions shine in tabular/recsys."
  },
  {
    "id": "svm13_faq_10_explicit_vs_poly_kernel",
    "question": "When would you build **`PolynomialFeatures(2) -> StandardScaler -> LinearSVC`** explicitly instead of `SVC(kernel='poly', degree=2)`?",
    "answer": "Whenever **`P <= 20`** (`C(22, 2) = 231` features — super small!) AND **`N > 50,000`** (`primal O(N) crushes O(N^2) dual speed!`).",
    "hint": "Explicit poly wins big-N low-P."
  },
  {
    "id": "svm13_faq_11_3d_sphere_poly2",
    "question": "Can **`degree = 2`** Polynomial Kernel separate a **3D sphere** (`x_1^2 + x_2^2 + x_3^2 <= 4`) cleanly?",
    "answer": "**Yes (`100%` exact)!** Squaring linear dot products puts `[x_1^2, x_2^2, x_3^2]` directly inside `phi(x)`!",
    "hint": "Sphere equation IS degree-2 linear!"
  },
  {
    "id": "svm13_faq_12_three_rings_need_d4_or_rbf",
    "question": "Can **`degree = 2`** Polynomial Kernel separate **3 concentric bullseyes (`+1` at `r<1`, `-1` at `1<r<2`, `+1` at `r>2`)** cleanly?",
    "answer": "**NO!** Two radial thresholds require a non-monotonic function of `r^2` (`i.e. degree-4 in x`), whereas **RBF** separates 3 rings effortlessly!",
    "hint": "Three concentric rings break quadratic degree-2!"
  },
  {
    "id": "svm13_faq_13_poly_vs_rbf_extrap",
    "question": "How does **Polynomial Kernel Extrapolation** differ wildly from **RBF** far outside training samples?",
    "answer": "Polynomial `(x^T z)^d` grows unboundedly (`continuing parabolas/cubics outward`), whereas RBF decays smoothly toward `0` (`reverting to sign(b)`)!",
    "hint": "Global unbounded poly vs local bounded RBF."
  },
  {
    "id": "svm13_faq_14_odd_poly_negative_entries",
    "question": "Does a Polynomial Kernel of odd degree `d = 3` ever output **negative similarity values**?",
    "answer": "**Yes (`unlike RBF > 0 everywhere!`)** when `gamma x^T z + r < 0`—yet its full Gram matrix stays **100% Positive Semidefinite**!",
    "hint": "Valid PSD even with negative entries!"
  },
  {
    "id": "svm13_faq_15_xor_poly2_check",
    "question": "Check the `XOR` formula cleanly: evaluate **`K(x, z) = (x^T z + 1)^2`** on `(0, 1)` and `(1, 0)`!",
    "answer": "`(0*1 + 1*0 + 1)^2 = 1^2 = 1`; vs `(1, 1)` with `(1, 0)`: `(1 + 1)^2 = 4`—lifting `phi` cleanly separates diagonal pairs!",
    "hint": "Cross term x_1 x_2 splits XOR cleanly."
  },
  {
    "id": "svm13_faq_16_4d_grid_overfit",
    "question": "Why does tuning `C, gamma, coef0, degree` simultaneously risk **`GridSearch` overfitting** on tiny datasets (`N < 200`)?",
    "answer": "Searching **hundreds of combinations** across small noisy CV folds risks picking a lucky random seed combination (`favor nested CV or stick to 2-param RBF!`).",
    "hint": "4D grid snooping danger."
  },
  {
    "id": "svm13_faq_17_poly_always_finite_dim",
    "question": "True or False: 'Polynomial kernel is ALWAYS finite-dimensional (`never infinite-D like RBF`).'",
    "answer": "**True!** Exact dimension is finite binomial count `C(P + d, d)` (`though gigantic when P and d are both large`).",
    "hint": "Finite polynomial space vs infinite RBF."
  },
  {
    "id": "svm13_faq_18_gamma_redundant_when_r0",
    "question": "If `gamma = 2.0, r = 0.0`, compare `(2 * x^T z)^3` vs `(x^T z)^3`: does `gamma` change Polynomial curvature when `r = 0`?",
    "answer": "Wait—with `r = 0` (`homogeneous`), **`(gamma x^T z)^d = gamma^d (x^T z)^d`** merely scales the entire kernel by constant `gamma^d`, acting equivalently to **rescaling `C -> gamma^d * C`** (`zero extra shape flexibility!`)!",
    "hint": "Crucial insight: gamma is redundant when coef0=0!"
  },
  {
    "id": "svm13_faq_19_gamma_vs_coef0_balance",
    "question": "Read that awesome insight again! Why does **`gamma`** matter ONLY together with **`coef0 != 0`** cleanly?",
    "answer": "When **`r != 0`**, **`gamma`** weights higher-order term `(gamma x^T z)` relative to constant **`r`** (`e.g. controlling quadratic curvature vs linear tilt!`). With `r = 0`, changing `gamma` just rescales `C`!",
    "hint": "gamma / r ratio governs relative degree balance!"
  },
  {
    "id": "svm13_faq_20_nlp_poly2_bigrams",
    "question": "Why are **NLP String / Word N-gram** representations sometimes paired with `degree = 2` Polynomial?",
    "answer": "Automatically turns bag-of-words unigrams into **skip-bigrams** (`word_i AND word_j co-occurring anywhere inside sentence`)!",
    "hint": "Implicit co-occurrence pairs."
  },
  {
    "id": "svm13_faq_21_integer_degree_required",
    "question": "What happens if `degree` accidentally receives a non-integer or negative number?",
    "answer": "Polynomial expansion fails Mercer PSD cleanly—only **positive integers `d in {1, 2, 3, ...}`** guarantee valid PSD Mercer kernels!",
    "hint": "Must be positive integer degree."
  },
  {
    "id": "svm13_faq_22_pca_plus_poly2",
    "question": "In computer vision (`pre-deep-learning`) or robotics, why combine `StandardScaler()` -> `PCA` -> `Poly(d=2)`?",
    "answer": "De-correlating noisy pixels via PCA before taking `d=2` pairs slashes outlier cross-products while compressing variance cleanly.",
    "hint": "Denoised pairwise polynomial interactions."
  },
  {
    "id": "svm13_faq_23_rbf_over_poly_default",
    "question": "Which kernel typically ships as the **stronger off-the-shelf nonlinear default**: **`poly`** or **`rbf`**?",
    "answer": "**`RBF`** (`default in sklearn SVC!`)—needs only `(C, gamma)`, bounded `(0, 1]`, and nests infinite smoothness scales gracefully.",
    "hint": "RBF beats Poly as general default."
  },
  {
    "id": "svm13_faq_24_poly_calc_9",
    "question": "Quick calculation: For `x = (1, 2), z = (2, 1)`, compute `K_poly(x, z) = (0.5 * x^T z + 1)^2`!",
    "answer": "`x^T z = 2 + 2 = 4`; `0.5 * 4 + 1 = 3.0`; `3.0^2 = 9.0`!",
    "hint": "Quick plug-and-chug check."
  },
  {
    "id": "svm13_faq_25_poly_one_liner",
    "question": "Summarize **Polynomial Kernel** in one sharp line.",
    "answer": "`(gamma x^T z + r)^d` injects all interactions up to degree `d` smoothly (`keeping d <= 3, coef0 = 1, and scaled X`), trading cleanly between global curves and RBF locality.",
    "hint": "Controlled degree-d global interactions."
  }
];

export default questions;
