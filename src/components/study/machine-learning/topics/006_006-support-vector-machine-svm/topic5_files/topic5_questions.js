const questions = [
  {
    "id": "svm5_faq_1_primal_statement",
    "question": "State the **Primal Optimization Problem** of Maximum-Margin Classification completely.",
    "answer": "`min_{w,b} (1/2) ||w||^2` subject strictly to `y_i (w^T x_i + b) >= 1` for every `i = 1..N`.",
    "hint": "Minimize norm squared with >= 1 separation."
  },
  {
    "id": "svm5_faq_2_strictly_convex_primal",
    "question": "Why is the Primal problem guaranteed **strictly convex in `w`**?",
    "answer": "Objective `(1/2)||w||^2` has constant positive-definite Hessian `I` (`wrt w`), and linear half-space constraints intersect to a convex polyhedron.",
    "hint": "Convex bowl + convex feasible set = global unique w*."
  },
  {
    "id": "svm5_faq_3_wolfe_stationarity",
    "question": "Derive the **two stationarity equations** when converting Primal to Wolfe Dual.",
    "answer": "`∂L/∂w = 0 => w = Σ alpha_i y_i x_i`, and `∂L/∂b = 0 => Σ alpha_i y_i = 0`.",
    "hint": "Primal weights expand linearly in training vectors."
  },
  {
    "id": "svm5_faq_4_dual_nonneg_alpha",
    "question": "Why must dual variables **`alpha_i`** remain strictly non-negative (`alpha_i >= 0`)?",
    "answer": "Because inequality multipliers (`-alpha_i [y_i f_i - 1]`) in Lagrangian minimization require **`alpha_i >= 0`** to enforce `y_i f_i >= 1` cleanly!",
    "hint": "KKT dual feasibility rule."
  },
  {
    "id": "svm5_faq_5_why_Q_is_psd",
    "question": "Why is **`Q_ij = y_i y_j x_i^T x_j`** guaranteed Positive Semidefinite (PSD)?",
    "answer": "Writing matrix `Z = [y_1 x_1, ..., y_N x_N]` reveals **`Q = Z^T Z`**; for any `v`, `v^T Z^T Z v = ||Z v||^2 >= 0` identically!",
    "hint": "Gram factor Z^T Z guarantees concave dual!"
  },
  {
    "id": "svm5_faq_6_sum_alpha_equals_w_sq",
    "question": "Check the duality shortcut: if optimal primal weights are `w* = (1, 1)`, what equals `sum_{i=1..N} alpha_i*` immediately?",
    "answer": "**`||w*||^2 = 1^2 + 1^2 = 2.0`!** Because `Primal = 0.5||w*||^2 = Dual = sum(alpha) - 0.5 sum(alpha) = 0.5 sum(alpha)`.",
    "hint": "Exact shortcut in exam problems!"
  },
  {
    "id": "svm5_faq_7_dual_wins_p_gg_n",
    "question": "Why is solving **Dual** crucial even if you prefer Linear coordinates (`without kernels`) when **`P >> N`**?",
    "answer": "`P = 50,000` genes with `N = 60` patients solves an effortless `60 x 60` QP in Dual vs huge `50,000`-D optimization in Primal!",
    "hint": "Solve in the smaller of N or P!"
  },
  {
    "id": "svm5_faq_8_primal_wins_n_gg_p",
    "question": "Conversely, why does **`LinearSVC`** prefer **Primal (`dual=False`)** on massive sample CSVs (`N = 500k, P = 40`)?",
    "answer": "`Dual` requires `O(N^2)` kernel evaluations / storage (`unworkable for 500k rows`); Primal optimizes just `41` weights in milliseconds!",
    "hint": "O(N*P) scales linearly."
  },
  {
    "id": "svm5_faq_9_strong_duality_slater",
    "question": "What is **Strong Duality** and when does it hold for SVM?",
    "answer": "Exact zero difference between primal minimum & dual maximum (`Primal == Dual`), guaranteed cleanly by **Slater's Condition** on separable linear inequalities.",
    "hint": "No duality gap in convex QP."
  },
  {
    "id": "svm5_faq_10_max_margin_vs_lda",
    "question": "Compare **Maximum-Margin** vs. **Fisher LDA** on two skewed clusters.",
    "answer": "LDA matches Gaussian centroids & full pooled covariance (`every point shifts slope`); Max-Margin only respects **closest opposing boundaries**, ignoring skew far behind!",
    "hint": "Centroid vs boundary anchor."
  },
  {
    "id": "svm5_faq_11_exact_small_qp",
    "question": "Does Maximum-Margin Classification require iterative epochs (`or can it solve analytically for 2–3 points`)?",
    "answer": "For tiny 2–3 support vector textbook sets, KKT linear equations solve **analytically in closed form**; large `N` uses convex QP (`SMO`).",
    "hint": "Exact small-N algebra, SMO at scale."
  },
  {
    "id": "svm5_faq_12_double_gap_halves_w",
    "question": "Suppose you double BOTH the positive AND negative cluster distances cleanly from the origin while doubling gap width. What happens to `||w*||`?",
    "answer": "`||w*||` drops by **half (`0.5x`)** while `2/||w*||` doubles cleanly!",
    "hint": "Inverse scaling relationship."
  },
  {
    "id": "svm5_faq_13_unique_w_star",
    "question": "Can two **distinct weight vectors** `w_A != w_B` BOTH achieve exact primal optimum in standard separable SVM?",
    "answer": "**NO!** Strictly convex `||w||^2` guarantees **unique `w*`**! (`Only intercept b* can slide trivially if ALL SVs lie identically orthogonal? No—if one class gap allows no active equal tie, actually b* stays unique except degenerate edge cases`.)",
    "hint": "Unique w* mathematically guaranteed."
  },
  {
    "id": "svm5_faq_14_dummy_zero_col",
    "question": "Why does adding an extra redundant **zero-padded dummy feature `[x_1, x_2, 0]`** NOT alter maximum margin?",
    "answer": "Optimal weight assigns `w_3 = 0` cleanly (`any w_3 != 0 needlessly raises ||w||^2`!), leaving original plane invariant!",
    "hint": "Objective automatically suppresses irrelevant constant zeroes."
  },
  {
    "id": "svm5_faq_15_constant_col_intercept",
    "question": "What happens if you add an exact **irrelevant constant `x_3 = 5`** column without bias adjustment?",
    "answer": "Wait—it shifts effective `b + 5 w_3`, yet `w_3` will still converge cleanly to `0` (`provided regularizer doesn't penalize b`!).",
    "hint": "Constants move into intercept."
  },
  {
    "id": "svm5_faq_16_defeat_curse_of_dim",
    "question": "How does **Margin Bound Theory** defeat the classic 'Curse of Dimensionality' claim?",
    "answer": "Bound depends on `(R / gamma)^2` (`sphere radius / margin`) rather than raw `P`—meaning 100,000-D TF-IDF text stays safe whenever data retains wide clean separation!",
    "hint": "Effective complexity governed by margin ratio."
  },
  {
    "id": "svm5_faq_17_logreg_implicit_margin",
    "question": "Does a linear classifier (`logistic regression` with tiny L2 `lambda -> 0`) converge toward the **Maximum-Margin direction** on separable data?",
    "answer": "**Yes (`Implicit Bias of Gradient Descent`, Soudry et al. 2018)!** Gradient descent on unregularized separable log-loss drifts slowly along **`w_SVM / ||w_SVM||`** as `||w|| -> infinity`!",
    "hint": "Classic deep learning optimization insight."
  },
  {
    "id": "svm5_faq_18_smo_pairwise_reason",
    "question": "In `Sequential Minimal Optimization (SMO)`, why update **TWO (`alpha_i, alpha_j`)** multipliers simultaneously per step instead of ONE?",
    "answer": "Because updating a single `alpha_i` alone violates the strict equality invariant **`Σ alpha_k y_k == 0`**! Two allows exact conservation `a_i y_i + a_j y_j = const`.",
    "hint": "Preserves zero-sum equality."
  },
  {
    "id": "svm5_faq_19_clip_alpha_box",
    "question": "What stops a dual QP ascent step from giving an impossible negative `alpha_i`?",
    "answer": "Clip onto box **`0 <= alpha_i`** (`or [0, C]` in Soft-Margin) after every analytical step.",
    "hint": "Box projection."
  },
  {
    "id": "svm5_faq_20_not_centroid_bisector",
    "question": "True or False: 'Maximum-margin hyperplane ALWAYS equals the perpendicular bisector of the two class centroids (`mean_+ and mean_-`).'",
    "answer": "**False!** Only matches when clusters are spherically symmetric around opposing edges; skewed clusters follow **boundary edges**, NOT distant means!",
    "hint": "Centroids ignore boundary geometry."
  },
  {
    "id": "svm5_faq_21_unit_norm_text_svm",
    "question": "Why might normalized cosine similarity (`L2-normalized unit rows ||x_i|| = 1`) work cleanly with Linear Max-Margin SVM on text?",
    "answer": "Bounds sphere radius **`R = 1`** identically across long & short documents, preventing verbose essays from dominating dot products!",
    "hint": "Unit length equalizes document norm."
  },
  {
    "id": "svm5_faq_22_explicit_r_gamma_bound",
    "question": "If every vector in `X` has identical `||x_i|| = R`, what is the maximum theoretical VC cap bound?",
    "answer": "`<= (R / gamma)^2 + 1 = R^2 ||w*||^2 + 1`!",
    "hint": "Directly connects R * ||w|| to VC bound."
  },
  {
    "id": "svm5_faq_23_missing_bias_constraint",
    "question": "What error arises immediately when solving Dual **WITHOUT subtracting bias constraint `Σ alpha_i y_i = 0`**?",
    "answer": "Bias `b` collapses arbitrarily (`implicitly pinning plane near 0`), ruining shifted/uncentered data separations!",
    "hint": "Zero-sum dual check equals unconstrained b optimization."
  },
  {
    "id": "svm5_faq_24_primal_dual_equal_check",
    "question": "In one test: `w = (1, 1)` gives primal value `1.0`. How much does dual value MUST equal if solved cleanly?",
    "answer": "Strictly **`1.0` (`0.5 * ||w||^2 = 0.5 * (1 + 1) = 1.0`)** with **`duality gap = 0`**!",
    "hint": "Exact numerical sanity check."
  },
  {
    "id": "svm5_faq_25_topic5_summary",
    "question": "Summarize why **Maximum-Margin Classification** beats heuristic line-finding in one crisp sentence.",
    "answer": "Converts arbitrary linear separation into a unique strictly convex optimization whose widest empty buffer (`2/||w||`) minimizes unseen test error.",
    "hint": "Convexity + Uniqueness + Widest street."
  }
];

export default questions;
