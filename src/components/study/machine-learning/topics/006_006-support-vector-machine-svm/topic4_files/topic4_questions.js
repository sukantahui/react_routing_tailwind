const questions = [
  {
    "id": "svm4_faq_1_sv_math_def",
    "question": "Precisely define a **Support Vector** mathematically using Lagrange multipliers.",
    "answer": "Any training sample `i` whose optimal dual Lagrange multiplier is strictly positive: **`alpha_i > 0`**.",
    "hint": "Non-zero dual weight."
  },
  {
    "id": "svm4_faq_2_non_sv_zero_impact",
    "question": "Why does deleting a point with `alpha_i = 0` leave `(w*, b*)` 100% unaltered?",
    "answer": "Because `w* = Σ alpha_i y_i x_i` multiplies that point by zero (`0 * y_i x_i = 0`), and its inequality `y_i f_i > 1` remains inactive.",
    "hint": "Inactivity in both objective and primal sum."
  },
  {
    "id": "svm4_faq_3_kkt_complementary",
    "question": "State the **KKT Complementary Slackness** rule for Hard-Margin SVM.",
    "answer": "**`alpha_i * [ y_i(w^T x_i + b) - 1 ] = 0`** for all `i = 1..N`.",
    "hint": "Either alpha=0 or margin=1 exact."
  },
  {
    "id": "svm4_faq_4_free_vs_capped_sv",
    "question": "In Soft-Margin SVM (`0 <= alpha_i <= C`), how do **`alpha_i = C`** Support Vectors differ from **`0 < alpha_i < C`**?",
    "answer": "`0 < alpha_i < C` sit **dead ON the gutter `y_i f_i = 1` (`xi_i = 0`)**; `alpha_i = C` sit **inside or past the gutter (`xi_i >= 0`)**.",
    "hint": "Free SVs on curb vs capped violators inside."
  },
  {
    "id": "svm4_faq_5_use_free_sv_for_b",
    "question": "Which Support Vectors must you use to solve bias **`b`** reliably (`0 < alpha < C` or `alpha = C`)?",
    "answer": "Strictly **free SVs (`0 < alpha_s < C`)** where `xi_s = 0` guarantees exact `y_s (w^T x_s + b) = 1`!",
    "hint": "Slack violators violate exact = 1!"
  },
  {
    "id": "svm4_faq_6_dual_sum_zero_proof",
    "question": "Why does **`Σ_{i in SV} alpha_i y_i == 0`** ALWAYS hold at optimality?",
    "answer": "Setting partial derivative of Lagrangian wrt intercept `b` to zero **`∂L / ∂b = -Σ alpha_i y_i = 0`** enforces equal opposing class pull!",
    "hint": "First-order KKT optimality condition on b."
  },
  {
    "id": "svm4_faq_7_linear_collapses_svs",
    "question": "Does a linear SVM actually store `clf.support_vectors_` during prediction at runtime?",
    "answer": "No—once training ends, **Linear SVM** collapses `w = Σ alpha_i y_i x_i` into a single `P`-element vector (`O(P)` prediction speed!).",
    "hint": "Kernel SVMs need SVs; Linear collapses cleanly into w."
  },
  {
    "id": "svm4_faq_8_kernel_needs_svs",
    "question": "Why MUST **Kernel SVMs (`RBF / Poly`)** retain every Support Vector `x_i` in memory forever?",
    "answer": "Because infinite/high-D lifted feature `phi(x_i)` cannot be collapsed explicitly; runtime computes `Σ alpha_i y_i K(x_i, x)` directly against saved SVs!",
    "hint": "Kernel trick requires explicit SV reference vectors."
  },
  {
    "id": "svm4_faq_9_loo_sv_bound",
    "question": "What is the **Leave-One-Out (LOO) Error Upper Bound** theorem involving Support Vectors?",
    "answer": "`LOO_Error_Rate <= (# Support Vectors) / N` — removing any non-SV sample cannot flip its own prediction (`since model doesn't change!`).",
    "hint": "Fewer SVs guarantee tighter LOO generalization!"
  },
  {
    "id": "svm4_faq_10_min_2_svs",
    "question": "In 2D linearly separable data (`non-degenerate`), what is the **minimum number of Support Vectors** possible?",
    "answer": "**At least `2`** (`one +1 vector and one -1 vector opposite across the street`)—often `3` (`triangle bracing against tilt`).",
    "hint": "Needs at least one from each class to balance torque."
  },
  {
    "id": "svm4_faq_11_duplicate_svs",
    "question": "Can two duplicate training rows `x_1 = x_2` both become Support Vectors sharing `alpha`?",
    "answer": "**Yes!** Dual QP splits load `alpha_1 = alpha_2` cleanly across identical boundary rows.",
    "hint": "Non-unique dual split on duplicates, unique w."
  },
  {
    "id": "svm4_faq_12_density_immunity",
    "question": "Why do **Support Vectors** make SVMs far less sensitive to bulk majority cluster density than Naive Bayes?",
    "answer": "Adding 1,000 easy points behind the front wall changes zero curbs—only closest boundary contours govern orientation!",
    "hint": "Density away from margin ignored."
  },
  {
    "id": "svm4_faq_13_noise_explodes_svs",
    "question": "Wait—what if class boundaries heavily overlap (`50%` coin-flip noise)? What happens to `% SVs`?",
    "answer": "`% SVs` climbs past `70–90%` because almost every sample fails the safe `>= 1` gap!",
    "hint": "Heavy overlap turns most rows into bounded slackers."
  },
  {
    "id": "svm4_faq_14_sklearn_sv_attrs",
    "question": "In **`scikit-learn`**, which attributes list SV indices, vectors, and `alpha_i * y_i` dual weights?",
    "answer": "`clf.support_`, `clf.support_vectors_`, `clf.n_support_`, and **`clf.dual_coef_`** (`stores alpha_i * y_i directly!`).",
    "hint": "Note: dual_coef_ already multiplies alpha_i by y_i!"
  },
  {
    "id": "svm4_faq_15_dual_coef_signed",
    "question": "Careful check on `clf.dual_coef_`: is it unsigned `alpha_i` or signed `y_i * alpha_i`?",
    "answer": "**Signed `y_i * alpha_i`** (`positive for +1 SVs, negative for -1 SVs`)!",
    "hint": "Classic scikit-learn gotcha!"
  },
  {
    "id": "svm4_faq_16_rvm_vs_svm_sparsity_teaser",
    "question": "How does **Relevance Vector Machine (RVM)** compare to SVM in vector sparsity (`preview of Module 006_007`)?",
    "answer": "RVM uses Bayesian ARD priors to achieve **dramatically fewer Relevance Vectors** (`often 10x sparser than SVM!`), yielding true probabilities at higher training cost.",
    "hint": "RVM learns prototypical sparse bases, not just boundary curbs."
  },
  {
    "id": "svm4_faq_17_outlier_capped_by_C",
    "question": "What happens if an extreme noisy outlier lies on the wrong side (`y_i f_i = -50`) under **`C = 1.0`**?",
    "answer": "Its dual force clamps strictly at **`alpha_i = 1.0` (`max pull capped`)**, limiting damage to the street angle!",
    "hint": "Bounded influence prevents leverage catastrophe like OLS."
  },
  {
    "id": "svm4_faq_18_duality_gap_check",
    "question": "How do you verify numerically whether a custom dual QP solver satisfied **primal reconstruction**?",
    "answer": "Check both `max|Σ alpha_i y_i| ~ 0` and match dual objective `Σ alpha_i - 0.5 alpha^T Q alpha` cleanly against primal `0.5 ||w||^2 + C Σ xi_i` (`zero duality gap`!).",
    "hint": "Strong duality checks global exactness."
  },
  {
    "id": "svm4_faq_19_empty_street_hard",
    "question": "Can Support Vectors sit **strictly inside the empty margin street** in a **Hard-Margin** solution?",
    "answer": "**Never!** By definition Hard-Margin enforces `y_i f_i >= 1` globally, leaving the interior corridor 100% empty.",
    "hint": "Strictly empty in Hard-Margin."
  },
  {
    "id": "svm4_faq_20_2_point_alpha_check",
    "question": "Suppose `P = 2` classes (`+1, -1`) are perfectly symmetric singletons `x+ = (2, 0)` and `x- = (0, 0)`. Compute `w`, `b`, and `alpha`.",
    "answer": "Midpoint `x_1 = 1` gives `w = (1, 0), b = -1`, margin width `2.0`, so **`alpha_1 = alpha_2 = 0.5`** (`||w||^2 = 1 = alpha_1 + alpha_2`)!",
    "hint": "Exact analytical 2-point check."
  },
  {
    "id": "svm4_faq_21_spacing_vs_alpha_scale",
    "question": "If every sample is moved 2x farther outward perpendicular to the hyperplane, how do **`w`** and **`alpha_i`** scale?",
    "answer": "Doubling spacing doubles margin `2 / ||w||`, halving **`||w||` by 2x** and cutting **`alpha_i` by 4x** (`since ||w||^2 = sum alpha_i`)!",
    "hint": "Wider classes require smaller dual forces."
  },
  {
    "id": "svm4_faq_22_label_flip_symmetry",
    "question": "What happens if ALL training labels are flipped (`+1 <-> -1`) simultaneously?",
    "answer": "`w` negates to `-w`, `b` negates to `-b`, and the **exact same Support Vectors** remain active with identical `alpha_i`!",
    "hint": "Symmetric under global sign flip."
  },
  {
    "id": "svm4_faq_23_bio_sv_prototypes",
    "question": "Why is Support Vector interpretability helpful in **bioinformatics / medical diagnosis**?",
    "answer": "Clinicians can inspect actual borderline **`support_vectors_`** (`ambiguous boundary patients separating high/low risk`) directly!",
    "hint": "Prototype boundary cases."
  },
  {
    "id": "svm4_faq_24_gamma_vs_sv_count",
    "question": "Does scaling down `gamma` in RBF typically **increase** or **decrease** Support Vector count?",
    "answer": "Very small `gamma` acts nearly linear (`larger margin errors -> can rise`), extreme large `gamma` turns nearly ALL points into SVs (`memorization`); moderate CV `gamma` minimizes SVs cleanly!",
    "hint": "U-shaped SV profile against gamma."
  },
  {
    "id": "svm4_faq_25_kkt_one_liner",
    "question": "Summarize KKT Complementary Slackness (`alpha_i > 0` vs `alpha_i = 0`) in one crisp rule.",
    "answer": "Outside the curb (`> 1`): `alpha = 0` (`ignored`). On or violating the curb (`<= 1`): `alpha > 0` (`Support Vector`).",
    "hint": "Only street-edge or violating dots act."
  }
];

export default questions;
