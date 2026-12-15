const questions = [
  {
    "id": "reg9_faq_1_l1_diamond_octahedron",
    "question": "Describe the geometry of `{ w in R^2 : |w_1| + |w_2| <= t }` and `{ w in R^3 : sum |w_j| <= t }`.",
    "answer": "A **tilted 2D diamond (`45° square`)** and a **3D regular octahedron** (`cross-polytope` with corners on coordinate axes!).",
    "hint": "Sharp axis-aligned vertices."
  },
  {
    "id": "reg9_faq_2_l1_convex_surrogate_l0",
    "question": "Why is **L1** used instead of exact **L0 (`count of nonzeros`)** penalty in practice?",
    "answer": "Optimizing `||w||_0` directly is **non-convex and NP-hard (`2^P` subsets)**; **`||w||_1`** is its tightest **convex** approximation!",
    "hint": "Convex surrogate for NP-hard subset search."
  },
  {
    "id": "reg9_faq_3_kkt_l1_zero_band",
    "question": "Explain the **KKT Subgradient Condition** ensuring `w_j == 0` stays strictly optimal in L1.",
    "answer": "`| ∂Loss_data / ∂w_j | <= λ` (`meaning weak data gradient cannot escape L1's [-λ, +λ] subgradient trap at zero!`).",
    "hint": "Holding band width `2λ`."
  },
  {
    "id": "reg9_faq_4_subgrad_chatter_fail",
    "question": "Why does **naive subgradient descent** (`w <- w - η*(g + λ*sign(w))`) fail to emit crisp `0.000` weights?",
    "answer": "Fixed step subtracts/adds `η λ` across zero, leaving tiny nonzero chatter like `+0.004, -0.006, +0.004` forever without snapping cleanly!",
    "hint": "Needs Proximal Soft-Thresholding."
  },
  {
    "id": "reg9_faq_5_ista_update",
    "question": "Write the exact **Proximal Gradient (`ISTA`)** update eliminating that L1 zero chatter.",
    "answer": "`w_{t+1} = SoftThreshold(w_t - η * grad_data, η * λ)` — clips anything inside `[-ηλ, +ηλ]` straight to **`0.000`**!",
    "hint": "Exact crisp zeros every step."
  },
  {
    "id": "reg9_faq_6_l1_vs_l2_huge_signal",
    "question": "Compare how **L1** vs **L2** treats a very strong feature whose true magnitude is huge (`w_true = +50`).",
    "answer": "L1 applies a constant small flat pull (`-λ`, tiny shrinkage bias); L2 applies huge quadratic force (`-2λ * 50`, crushing strong weights harder unless `λ` tiny!).",
    "hint": "Constant `±λ` vs linear `2λw` shrinkage."
  },
  {
    "id": "reg9_faq_7_laplace_prior_tails",
    "question": "Look at `Bayes MAP`: which prior density has sharp spike at `0` + heavy tails yielding L1?",
    "answer": "The **Laplace (`Double Exponential`) Prior `p(w) ~ exp(-|w| / b)`** (`whereas Gaussian exp(-w^2) gives L2!`).",
    "hint": "Laplace = spiky 0 + heavy tails."
  },
  {
    "id": "reg9_faq_8_l1_not_rot_invariant",
    "question": "Why is **L1 NOT rotationally invariant** (`unlike L2`)?",
    "answer": "Rotating coordinates rotates axes away from L1 diamond corners (`||Q w||_1 != ||w||_1`), changing which combinations look sparse!",
    "hint": "Sparsity is defined strictly wrt chosen axes."
  },
  {
    "id": "reg9_faq_9_rip_compressed_sensing",
    "question": "Wait: When IS **Exact L1 Recovery (`Basis Pursuit / Compressed Sensing`)** mathematically guaranteed (`Candès, Romberg, Tao 2006`)?",
    "answer": "When design matrix `X` satisfies **Restricted Isometry Property (`RIP`, nearly orthogonal subsets)** and true signal `w*` is sufficiently sparse!",
    "hint": "Theoretical foundation of sparse signal recovery."
  },
  {
    "id": "reg9_faq_10_nn_l1_pruning",
    "question": "Can L1 penalty apply cleanly to **Neural Network weights** to prune dead connections for fast mobile deployment?",
    "answer": "**Yes!** Adding `λ sum |W_ij|` (`or Structured Group Lasso pruning whole channels/neurons!`) zeros weak connections prior to sparse quantization!",
    "hint": "Network pruning compression."
  },
  {
    "id": "reg9_faq_11_group_lasso_categorical",
    "question": "What is **Group Lasso (`Σ ||w_group||_2`)** in multi-level categorical modeling?",
    "answer": "Applies L2 within a grouped factor (`e.g., all 10 One-Hot dummies of City`) and L1 across groups—eliminating an **entire categorical feature cleanly all-at-once** instead of dropping just 2 cities!",
    "hint": "All-or-nothing factor pruning!"
  },
  {
    "id": "reg9_faq_12_adaptive_lasso",
    "question": "Why does **Adaptive Lasso** multiply penalty per coordinate by `1 / |w_OLS, j|^γ`?",
    "answer": "Reduces penalty on genuinely large coefficients (`curing Lasso's bias`) while punishing small noisy variables extra harshly (`Oracle consistency!`).",
    "hint": "Weighted L1 recovers unbiased truth asymptotically."
  },
  {
    "id": "reg9_faq_13_logreg_l1_solvers",
    "question": "In `sklearn.linear_model.LogisticRegression(penalty='l1')`, which solvers support L1?",
    "answer": "Only **`'liblinear'`** and **`'saga'`** (`'lbfgs'` & `'newton-cg'` throw errors because they require smooth gradients!).",
    "hint": "Solver compatibility check."
  },
  {
    "id": "reg9_faq_14_prox_eval_check",
    "question": "Verify: What happens to `SoftThreshold(z, τ)` when `z = +1.8` and `τ = 0.5` vs `τ = 2.0`?",
    "answer": "`τ = 0.5 -> +1.3`; `τ = 2.0 -> 0.0`.",
    "hint": "Shifts by `τ` or clips to 0."
  },
  {
    "id": "reg9_faq_15_ista_stays_zero_check",
    "question": "Check what happens to an already zeroed weight `w_j = 0.0` in ISTA if partial data gradient equals `-0.2` and `λ = 0.5` (`η = 0.1`).",
    "answer": "`z = 0 - 0.1*(-0.2) = +0.02`; threshold `η*λ = 0.05`. Since `|+0.02| <= 0.05`, `SoftThreshold` keeps `w_j` **exact `0.000`**!",
    "hint": "Remains cleanly locked at 0."
  },
  {
    "id": "reg9_faq_16_elasticnet_combo",
    "question": "Can `L1` and `L2` penalties be added together seamlessly (`ElasticNet`)?",
    "answer": "**Yes!** Loss becomes smooth enough to break twin indeterminacy while keeping sharp corner intersections for exact zero pruning!",
    "hint": "ElasticNet combines strengths cleanly."
  },
  {
    "id": "reg9_faq_17_l1_vs_pca_interp",
    "question": "Compare **L1** vs **PCA** as dimensionality-reduction tools.",
    "answer": "PCA blends ALL raw features densely into new rotated axes (`low interpretability!`); L1 keeps a small crisp subset of original measurable columns cleanly (`high interpretability!`).",
    "hint": "Dense rotated axes vs sparse raw columns."
  },
  {
    "id": "reg9_faq_18_never_l1_intercept",
    "question": "Wait: Why should **`intercept b`** ALSO NEVER sit inside an L1 penalty (`sum |w_j| + |b|`)?",
    "answer": "Shrinks baseline prediction toward zero (`causing biased offsets unless y was explicitly centered cleanly!`).",
    "hint": "Always exclude intercept from L1 too."
  },
  {
    "id": "reg9_faq_19_abs_gt_sq_below_1",
    "question": "Check `||w||_1` vs `||w||_2^2` for `w = [0.2, 0.2, 0.2, 0.2]` (`sum 0.8`): which penalty charges MORE if `λ = 1`?",
    "answer": "`||w||_1 = 0.8` whereas `||w||_2^2 = 4 * 0.04 = 0.16`! (`Small fractional weights < 1 always have |w| > w^2 — explaining L1's harsher small-weight kill!`).",
    "hint": "Below `|w| = 1`, `|w| > w^2` always!"
  },
  {
    "id": "reg9_faq_20_l1_vs_l2_crossing_at_1",
    "question": "AND compare at `w = [10, 0]`: `||w||_1 = 10` vs `||w||_2^2 = 100` (`above |w| = 1`, `w^2 >> |w|`!) — what insight unites both?",
    "answer": "**Below 1**: L1 crushes tiny weights (`|w| > w^2`); **Above 1**: L2 crushes huge weights (`w^2 > |w|`)!",
    "hint": "Exact algebraic threshold crossing at `|w| = 1`!"
  },
  {
    "id": "reg9_faq_21_crossover_at_1_insight",
    "question": "Whoa! Repeat that cleanly: Why does L1 kill tiny weights (`0.05`) while L2 targets giant weights (`50`)?",
    "answer": "Because `0.05 > 0.05^2 = 0.0025` (`L1 hits harder < 1`), whereas `50^2 = 2500 >> 50` (`L2 hits harder > 1`)!",
    "hint": "Simple polynomial crossover at 1."
  },
  {
    "id": "reg9_faq_22_l1_needs_tuning",
    "question": "True or False: 'L1 regularization guarantees zero overfitting regardless of `λ` size.'",
    "answer": "**False**—if `λ` is too small (`~0`), L1 retains junk noise features (`overfitting`); if `λ` exceeds `alpha_max`, L1 zeroes EVERYTHING (`100% underfitting`).",
    "hint": "Requires CV tuning of `λ`."
  },
  {
    "id": "reg9_faq_23_cd_sweep_complexity",
    "question": "How fast does Coordinate Descent converge on sparse standardized L1 (`complexity per full sweep`)?",
    "answer": "`O(n * P)` (`touching each column j dot product cleanly once per epoch`).",
    "hint": "Linear scaling per pass."
  },
  {
    "id": "reg9_faq_24_tiny_alpha_slows_cd",
    "question": "What library warning appears if you solve L1 with too small `alpha` (`1e-12`) on `P > n`?",
    "answer": "`ConvergenceWarning` (`nearly flat degenerate directions slow Coordinate Descent to a crawl—keep α sensible via logspace or use ElasticNet!`).",
    "hint": "Tiny `alpha` slows Coordinate Descent."
  },
  {
    "id": "reg9_faq_25_l1_one_sentence",
    "question": "State the #1 clean mathematical reason L1 produces exact zeros.",
    "answer": "Its sharp subdifferential `[-λ, +λ]` at `w_j = 0` (`matching diamond axis vertices`) traps any feature whose absolute gradient fails to exceed `λ` strictly at exact `0.000`!",
    "hint": "Subdifferential trap + diamond vertices."
  }
];

export default questions;
