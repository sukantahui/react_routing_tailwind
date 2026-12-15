const questions = [
  {
    "id": "svm6_faq_1_hard_margin_constraint",
    "question": "State the defining inequality constraint of **Hard-Margin SVM**.",
    "answer": "**`y_i (w^T x_i + b) >= 1`** for **every single training observation** `i = 1..N` (`zero slack permitted`).",
    "hint": "All points >= 1 strictly."
  },
  {
    "id": "svm6_faq_2_c_inf_hard_margin",
    "question": "Why is Hard-Margin SVM equivalent to **`C -> infinity`** in Soft-Margin?",
    "answer": "Charging infinite penalty `infinity * xi_i` forces every slack variable identically to **`xi_i = 0`**!",
    "hint": "Infinite cost forbids any violation."
  },
  {
    "id": "svm6_faq_3_when_infeasible",
    "question": "When is Hard-Margin guaranteed **mathematically infeasible**?",
    "answer": "Whenever the training classes are **not linearly separable** (`their convex hulls intersect`).",
    "hint": "Overlapping points admit no linear split."
  },
  {
    "id": "svm6_faq_4_hard_margin_outlier_variance",
    "question": "Why does Hard-Margin suffer extreme **High Variance** even on strictly separable data if one noisy point sits close?",
    "answer": "To obey `y_i f_i >= 1` for that stray point, `||w||` shoots up and rotates the wall recklessly to squeeze between it and the other class!",
    "hint": "Outlier dictates street tilt & collapse."
  },
  {
    "id": "svm6_faq_5_no_upper_alpha_cap",
    "question": "In a Hard-Margin dual solution, what happens to upper cap on multipliers `alpha_i`?",
    "answer": "There IS **no upper cap** (`0 <= alpha_i < infinity`)—contrast with Soft-Margin `0 <= alpha_i <= C`!",
    "hint": "Unbounded above in dual."
  },
  {
    "id": "svm6_faq_6_no_inside_sv_hard",
    "question": "Can a **Hard-Margin** Support Vector ever have functional margin `0.5` (`inside the margin`)?",
    "answer": "**Never!** In Hard-Margin, every point satisfies `y_i f_i >= 1`, so active SVs always have `y_i f_i == 1` exact.",
    "hint": "Strictly on curbs +-1."
  },
  {
    "id": "svm6_faq_7_convex_hull_bridge",
    "question": "What geometric proof links Hard-Margin directly to **Nearest Points on Two Convex Hulls**?",
    "answer": "Finding closest Euclidean distance between `+1` Hull and `-1` Hull gives exact perpendicular vector **`u+ - u-`** proportional to **`w*`**!",
    "hint": "Bridge between hulls equals normal!"
  },
  {
    "id": "svm6_faq_8_train_100_still_overfits",
    "question": "Suppose you train Hard-Margin (`C=1e9`) and achieve `100%` train accuracy. Does `100%` train mean good test generalization?",
    "answer": "**Not necessarily!** If the street got squeezed thin around noisy border points, test error can spike sharply compared to Soft-Margin!",
    "hint": "Tight squeeze overfits noise."
  },
  {
    "id": "svm6_faq_9_hard_margin_ok_cases",
    "question": "Name a dataset where **Hard-Margin** works naturally without instability.",
    "answer": "Clean **noiseless deterministic binary logic gates (`AND`, `OR`, `NAND`)** or tightly curated noise-free measurements.",
    "hint": "Noisy free textbook data."
  },
  {
    "id": "svm6_faq_10_rbf_hard_overfits",
    "question": "Does applying an **RBF Kernel (`infinite dimension`)** make nearly any finite dataset linearly separable for Hard-Margin?",
    "answer": "**Almost always yes** (`provided no two identical x share opposite y`!)—which is precisely why unregularized Hard RBF overfits individual dots badly!",
    "hint": "Separable in RKHS still needs C softness!"
  },
  {
    "id": "svm6_faq_11_dual_blowup_infeasible",
    "question": "What signals a dual solver hitting **non-separable data** under Hard-Margin?",
    "answer": "Dual objective climbs toward **`+infinity`** as conflicting alphas escalate endlessly!",
    "hint": "Dual unbounded above = primal infeasible."
  },
  {
    "id": "svm6_faq_12_duplicate_opposite_labels",
    "question": "Can two points from opposite classes occupy exact same coordinate `x_a == x_b` with `y_a = +1, y_b = -1` under Hard-Margin?",
    "answer": "**Impossible!** Requires `f >= 1` AND `f <= -1` at the exact same vector `x` simultaneously.",
    "hint": "Contradiction kills feasibility."
  },
  {
    "id": "svm6_faq_13_perceptron_hard_precond",
    "question": "Why does **Perceptron Convergence Theorem** share exact preconditions with **Hard-Margin Feasibility**?",
    "answer": "Novikoff's theorem proves Perceptron terminates ONLY when data is strictly separable with non-zero margin `gamma > 0`!",
    "hint": "Same disjoint convex hull requirement."
  },
  {
    "id": "svm6_faq_14_cover_theorem_high_d",
    "question": "Wait: if `N = 20` random points live in `P = 500` dimensions, is Hard-Margin usually feasible?",
    "answer": "**Yes (`Cover's Theorem`)!** Random high-D points (`N < P + 1`) are almost surely linearly separable—yet Soft `C` still improves test noise robustness!",
    "hint": "High-D guarantees separation trivially."
  },
  {
    "id": "svm6_faq_15_sklearn_large_c",
    "question": "In `scikit-learn`'s `SVC`, is there a literal `hard_margin=True` toggle?",
    "answer": "No—`SVC` always optimizes soft-margin; approximating hard-margin simply passes large `C` (`e.g. C=1e6`), which is rarely recommended.",
    "hint": "Large C mimics hard margin."
  },
  {
    "id": "svm6_faq_16_duplicates_hard_vs_soft",
    "question": "If you duplicate every training vector 10 times cleanly under **Hard-Margin**, does optimal hyperplane change?",
    "answer": "**Zero change!** Inequalities `y_i f_i >= 1` stay identical regardless of row multiplicity (`unlike Soft-Margin where repeating rows multiplies C slack penalty 10x!`).",
    "hint": "Hard inequalities ignore duplicates; Soft sums slack!"
  },
  {
    "id": "svm6_faq_17_hard_set_vs_soft_sum",
    "question": "Look at that contrast again: why does duplicating a sample change **Soft-Margin** yet NOT **Hard-Margin**?",
    "answer": "Hard-Margin imposes set constraints (`max`), insensitive to duplicates; Soft-Margin **sums** slack penalties `C Σ xi_i`, giving duplicate rows `kx` voting force!",
    "hint": "Max vs Sum behavior."
  },
  {
    "id": "svm6_faq_18_concentric_hull_overlap",
    "question": "Suppose 2D points form two concentric rings (`inner radius 1 -> +1`, `outer radius 3 -> -1`). Can Hard-Margin linear SVM solve it?",
    "answer": "**No (`hull of outer ring completely encloses inner ring!`)**. Needs Quadratic/RBF kernel lifting!",
    "hint": "Concentric hulls overlap."
  },
  {
    "id": "svm6_faq_19_no_extra_feat_needed",
    "question": "Does increasing margin width in Hard-Margin require adding more features?",
    "answer": "No—unless current features overlap linearly; on separable features, QP maximizes width cleanly within given `P`.",
    "hint": "Finds max width inside given P."
  },
  {
    "id": "svm6_faq_20_3d_anchor_count",
    "question": "If 100 clean `+1` and `-1` points are separated cleanly with `width = 5.0`, how many points typically anchor the Hard-Margin plane in 3D?",
    "answer": "Typically **`2` to `4`** non-collinear boundary points (`P+1 = 4` general max needed to lock a 3D plane uniquely).",
    "hint": "Pinned cleanly by handful of vertices."
  },
  {
    "id": "svm6_faq_21_xi_zero_hard",
    "question": "What algebraic sign do slack variables `xi_i` take if written inside Hard-Margin?",
    "answer": "Fixed identically at **`xi_i == 0`** for all `i`.",
    "hint": "Zero slack by definition."
  },
  {
    "id": "svm6_faq_22_not_label_flip_robust",
    "question": "Is Hard-Margin SVM **robust against label flips** (`e.g. 2% wrong diagnoses in hospital records`)?",
    "answer": "**0% robust (`breaks completely`)**—one single flipped diagnosis inside the opposing cloud crashes feasibility!",
    "hint": "Brittle to human label noise."
  },
  {
    "id": "svm6_faq_23_two_manual_checks",
    "question": "When checking Hard-Margin answers manually, what **two checks** confirm optimality?",
    "answer": "(1) `y_i(w^T x_i + b) >= 1` for EVERY point, and (2) active `|w^T x + b| = 1` SVs satisfy `Σ alpha_i y_i = 0` with `alpha_i >= 0`.",
    "hint": "Primal feasibility + Dual force balance."
  },
  {
    "id": "svm6_faq_24_cortes_vapnik_1995",
    "question": "How did **Cortes & Vapnik (1995)** fix Hard-Margin's fatal flaw seamlessly?",
    "answer": "Introduced non-negative slack variables **`xi_i >= 0`** and finite trade-off **`C`** -> **Soft-Margin SVM**!",
    "hint": "Birth of practical modern SVM."
  },
  {
    "id": "svm6_faq_25_hard_margin_one_liner",
    "question": "Summarize Hard-Margin SVM in one sharp exam phrase.",
    "answer": "Maximum-margin classification demanding strict `y_i f_i >= 1` zero-error separation (`feasible only for disjoint convex hulls, C -> infinity`).",
    "hint": "Noiseless upper limit."
  }
];

export default questions;
