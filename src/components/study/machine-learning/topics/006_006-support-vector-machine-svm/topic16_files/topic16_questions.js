const questions = [
  {
    "id": "svm16_faq_1_bridge_formula_state",
    "question": "State the **2-Point Bridge Formula** cleanly for fast linear SVM calculations.",
    "answer": "`w = 2 * (x^+ - x^-) / ||x^+ - x^-||^2` and `b = -w^T (x^+ + x^-) / 2`!",
    "hint": "Exact closed form on 2 closest opposing points."
  },
  {
    "id": "svm16_faq_2_verify_2pt_optimality",
    "question": "How do you check whether a **2-Point Bridge solution** is the true global optimum across a 5-point dataset?",
    "answer": "Check **every remaining point `j`**: if `y_j(w^T x_j + b) >= 1.0` holds for ALL points, done (`100% optimal!`)!",
    "hint": "Feasibility on remaining points proves 2-pt optimum."
  },
  {
    "id": "svm16_faq_3_upgrade_to_3pt_brace",
    "question": "Wait: what must you do if one remaining point **`x_k`** gives `y_k(w^T x_k + b) < 1.0` after trying the 2-point bridge?",
    "answer": "Point `x_k` blocks that bridge—solve the **3-point active brace** `(x+, x-, x_k)` pinned cleanly to `±1` (`unless Soft Margin allows slack!`).",
    "hint": "Promote blocking dot into active set."
  },
  {
    "id": "svm16_faq_4_why_a1_zero_worked2",
    "question": "Why did `x_1 = (1, 1)` receive **`alpha_1 = 0`** in Worked Example 2 (`x_2=(2,0), x_3=(0,-2)`) even though `f(x_1) = +1.0`?",
    "answer": "Because the optimal shortest-bridge normal `(0.5, 0.5)` formed solely by `(x_2, x_3)` ALREADY passes cleanly tangent to `x_1` (`needing zero spring force alpha_1 = 0`!).",
    "hint": "Tangent tie needs zero extra push."
  },
  {
    "id": "svm16_faq_5_q_test_geom_dist",
    "question": "Using Worked Example 2's hyperplane (`w=(0.5, 0.5), b=0`), what is the exact **Euclidean distance** from `x_test = (1.5, -0.5)` to the Decision Boundary?",
    "answer": "`|0.5| / sqrt(0.5^2 + 0.5^2) = 0.5 / 0.7071 = 0.7071` units (`halfway inside the +1 gutter!`).",
    "hint": "Divide score by ||w||."
  },
  {
    "id": "svm16_faq_6_same_b_from_any_sv",
    "question": "Given dual vector `w = alpha_1 y_1 x_1 + alpha_2 y_2 x_2` (`2` active SVs), can `b` be computed from **`x_1` OR `x_2`**?",
    "answer": "**Yes!** On free SVs (`0 < alpha < C`), `b = y_1 - w^T x_1 == y_2 - w^T x_2` yields the **exact same scalar** (`averaging guards rounding noise!`).",
    "hint": "Both free SVs give identical b."
  },
  {
    "id": "svm16_faq_7_drill_00_44_11",
    "question": "Suppose `x_1 = (0, 0) [-1]` and `x_2 = (4, 4) [+1]`. Compute `w`, `b`, `alpha`, and classify `(1, 1)`.",
    "answer": "`diff = (4,4), ||diff||^2 = 32 -> w = 2*(4,4)/32 = (0.25, 0.25)`, `mid=(2,2) -> b = -1.0`; `alpha = [0.0625, 0.0625]`; `f(1,1) = 0.5 - 1 = -0.5` -> **`-1` inside margin**!",
    "hint": "Clean end-to-end drill."
  },
  {
    "id": "svm16_faq_8_augmented_gram_kkt",
    "question": "How do you check an augmented `(w, b)` linear solve **`K * [alpha; b] = ...`** cleanly using the **Gram Matrix**?",
    "answer": "Augmented trick sets **`[y_1 x_1, y_2 x_2, ...]`**: enforcing `sum(alpha_i y_i) = 0` + `y_i(Σ alpha_j y_j x_j.x_i + b) = 1` solves `(alpha, b)` in ONE linear system!",
    "hint": "Direct dual KKT matrix solve."
  },
  {
    "id": "svm16_faq_9_bias_unpenalized_svm",
    "question": "Look closely at that: why does **augmented trick `(1 + x_i.x_j)`** NOT replace `b` identically unless unpenalized?",
    "answer": "Using `(x_i.x_j + 1)` cleanly penalizes `0.5 * b^2` softly (`just like LinearSVC intercept_scaling=1`); exact SVM leaves `b` **unregularized** via `sum(alpha_i y_i) = 0`!",
    "hint": "True SVM keeps bias b unpenalized."
  },
  {
    "id": "svm16_faq_10_pick_shortest_3pt",
    "question": "In a 3-point solve (`x_1=(0,0)[-1], x_2=(2,0)[+1], x_3=(2,2)[+1]`), which active pair gives shortest distance bridge?",
    "answer": "`||(2, 0) - (0, 0)||^2 = 4` vs `||(2, 2) - (0, 0)||^2 = 8` -> **`(x_1, x_2)`** gives `w = (1, 0), b = -1` (`x_3=(2,2)` gives `2 - 1 = +1` safely!)!",
    "hint": "Shortest bridge wins cleanly."
  },
  {
    "id": "svm16_faq_11_full_test_readout",
    "question": "What if a test point yields **`w^T x_new + b = -2.4`** (`||w|| = 0.8`)? Report label, safety corridor state, and margin distance.",
    "answer": "Label **`-1`**, **safely outside `-1` curb** (`|-2.4| >= 1`), perpendicular boundary distance = `2.4 / 0.8 = 3.0` units!",
    "hint": "Complete triple metric answer."
  },
  {
    "id": "svm16_faq_12_reflection_symmetry",
    "question": "If every coordinate of `X_train` AND `x_test` gets reflected (`x -> -x`), how does Linear SVM solution change?",
    "answer": "`w* -> -w*`, `b* -> +b*`, exact same `alpha_i` SVs, and exact same predictions on `-x_test`!",
    "hint": "Reflection equivariance."
  },
  {
    "id": "svm16_faq_13_slope_intercept_from_w_b",
    "question": "If `w* = (0.3, -0.4)` and `b* = 1.0`, what is the exact **slope** and **`x_2`-intercept** of the separating line `w_1 x_1 + w_2 x_2 + b = 0`?",
    "answer": "`0.3 x_1 - 0.4 x_2 + 1.0 = 0 => x_2 = 0.75 x_1 + 2.5` (Slope **`+0.75`**, Intercept **`+2.5`**)!",
    "hint": "Solve cleanly for x_2."
  },
  {
    "id": "svm16_faq_14_negative_alpha_re_solve",
    "question": "What happens when a linear solve over 3 points yields **`alpha = [0.3, -0.05, 0.25]`**?",
    "answer": "`alpha_2 = -0.05 < 0` is **illegal**! Drop point 2 (`alpha_2 = 0`) and re-solve strictly across points `{1, 3}`!",
    "hint": "Drop negative multiplier immediately."
  },
  {
    "id": "svm16_faq_15_scaling_before_numeric_solve",
    "question": "Why is **Feature Scaling** especially crucial BEFORE checking numerical `(w, b)` solutions across mixed real features?",
    "answer": "Unscaled columns make `w_j` vary across orders of magnitude (`e.g. w_age = 0.1` vs `w_income = 0.00002`), causing numeric rounding issues & terrible street tilt.",
    "hint": "Scaling keeps gradient descent & QP well-conditioned."
  },
  {
    "id": "svm16_faq_16_primal_vs_dual_ops",
    "question": "Compare **inference arithmetic operations** at test time: `w = (0.5, 0.5), b = 0` vs `dual` with 2 SVs.",
    "answer": "Direct `w`: `2 multiplies + 1 add = 3 ops`; Dual over 2 SVs: `2*(2 multiplies + 1 add) + 2 SV sums = 8 ops` — merging `w` ALWAYS beats dual for linear!",
    "hint": "Primal w wins O(P) vs O(#SV * P)."
  },
  {
    "id": "svm16_faq_17_sample_vs_feature_sparsity",
    "question": "Suppose `X` has `1,000` dimensions and `w*` has `980` exact non-zeros (`L2` Linear SVM). Is `Linear SVM` sparse in **Features (`w`)** or in **Samples (`alpha`)**?",
    "answer": "Standard `L2` Linear SVM is sparse in **Samples (`alpha_i = 0`)**, while dense across **Features (`w_j != 0`)** (`only L1-SVM zeroes features w_j!`).",
    "hint": "Key sparsity distinction!"
  },
  {
    "id": "svm16_faq_18_cosine_boundary_stability",
    "question": "How do you check cleanly whether two linear SVMs trained on split halves learned consistent boundary angles?",
    "answer": "Measure **cosine similarity `w_A . w_B / (||w_A|| ||w_B||)`** (`> 0.98` indicates rock-solid boundary consistency).",
    "hint": "Unit normal directional alignment."
  },
  {
    "id": "svm16_faq_19_soft_dual_load_sharing",
    "question": "In a Soft-Margin hand calculation with `C = 1.0`, suppose **one point** enters violation inside `(-0.5)` (`so alpha_viol = 1.0`). Can a single other point absorb `alpha = 1.0` cleanly on opposite sign?",
    "answer": "Only if dual sum `Σ alpha_+ = Σ alpha_-` holds (`e.g. opposing SVs summing identically to 1.0`!)—otherwise remaining points adjust up to `C`!",
    "hint": "Dual balance governs multi-SV load sharing."
  },
  {
    "id": "svm16_faq_20_degenerate_w_zero_majority",
    "question": "If optimal `w* = (0, 0)` EVER appears cleanly (`on 100% contradicting centered garbage`), what does `b*` equal?",
    "answer": "Majority class sign (`+1` if `N_+ > N_-`, else `-1`) minimizing total Slack cleanly!",
    "hint": "Constant majority fallback."
  },
  {
    "id": "svm16_faq_21_worked2_loss_025",
    "question": "Compute `C_total` margin loss on Worked Ex 2 for `C = 10` (`margins = [1, 1, 1]`).",
    "answer": "`0.5*(0.5^2 + 0.5^2) + 10*(0 + 0 + 0) = 0.25 + 0 = 0.25` exact!",
    "hint": "Zero slack penalty."
  },
  {
    "id": "svm16_faq_22_ovr_argmax_rule",
    "question": "How does **Multi-class OvR prediction** choose among 3 Linear SVMs `(w_A, b_A), (w_B, b_B), (w_C, b_C)` for query `x`?",
    "answer": "Computes raw signed score **`w_k^T x + b_k`** for each class `k` and assigns **`argmax_k (w_k^T x + b_k)`**!",
    "hint": "Wait—normalize ||w_k||? LinearSVC keeps exact learned margins cleanly."
  },
  {
    "id": "svm16_faq_23_worked2_origin_tie",
    "question": "Verify: At `x_0 = (0, 0)` in Worked Example 2 (`w=(0.5,0.5), b=0`), what happens?",
    "answer": "`f(0, 0) = 0.0`! Because `b = 0`, the separating line **`x_1 + x_2 = 0`** passes squarely through the coordinate origin!",
    "hint": "Diagonal x2 = -x1."
  },
  {
    "id": "svm16_faq_24_2pt_always_closed_form",
    "question": "True or False: 'Any 2-point Linear SVM solve can be completed analytically in closed form without iterative gradient loops.'",
    "answer": "**True!** The 2-Point Bridge formula (`w = 2*diff/||diff||^2, b = -w^T mid`) solves ANY distinct pair `(x+, x-)` in exact closed form instantaneously!",
    "hint": "Exact 2-line algebra."
  },
  {
    "id": "svm16_faq_25_worked2_one_liner",
    "question": "Summarize Worked Example 2's workflow cleanly in one sentence.",
    "answer": "Compute closest opposing bridge `w = 2*diff / ||diff||^2`, set bisector `b = -w^T mid`, verify `y_i f_i >= 1` (`& alpha_i >= 0`) everywhere, and predict `sign(w^T x_new + b)`!",
    "hint": "Bridge -> Verify -> Predict."
  }
];

export default questions;
