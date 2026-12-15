const questions = [
  {
    "id": "svm15_faq_1_check_canonical_first",
    "question": "What is the VERY FIRST check before testing `|w^T x_i + b| == 1` on a given hyperplane `(w_raw, b_raw)`?",
    "answer": "Verify **canonical scaling**: ensure `min_i y_i(w_raw^T x_i + b_raw) == 1.0` (`divide both w_raw and b_raw by s if s != 1`!).",
    "hint": "Normalize gutter height to 1 first."
  },
  {
    "id": "svm15_faq_2_why_cf_non_sv",
    "question": "In Worked Example 1, why did `C(0.2, 0.2)` (`y=+1`) and `F(5, 5)` (`y=-1`) receive **`alpha = 0`**?",
    "answer": "Because `y_C f(C) = 1.80 > 1` and `y_F f(F) = 3.00 > 1` (`comfortably clear of both ±1 street curbs!`).",
    "hint": "Safe margin > 1 forces alpha = 0."
  },
  {
    "id": "svm15_faq_3_calc_street_width_2828",
    "question": "Check the street width **`2 / ||w||`** for `w = (-0.5, -0.5)` cleanly by hand.",
    "answer": "`||w|| = sqrt(0.25 + 0.25) = sqrt(0.5) = 1 / sqrt(2)`, so **`2 / ||w|| = 2 * sqrt(2) ≈ 2.8284`**!",
    "hint": "2 * sqrt(2) = 2.8284."
  },
  {
    "id": "svm15_faq_4_check_11_to_33_dist",
    "question": "Verify geometrically why distance between `(1, 1)` and `(3, 3)` matches **`2.8284`** directly!",
    "answer": "Euclidean distance `sqrt((3 - 1)^2 + (3 - 1)^2) = sqrt(4 + 4) = sqrt(8) = 2 * sqrt(2) ≈ 2.8284` exact!",
    "hint": "Normal chord connects (1,1) to (3,3) perpendicularly!"
  },
  {
    "id": "svm15_faq_5_collinear_alpha_nonunique",
    "question": "Why could **`(0.25, 0.0, 0, 0.25, 0, 0)`** (`using only A and D`) ALSO serve as valid dual alphas here besides `(0.125, 0.125, 0, 0.125, 0.125, 0)`?",
    "answer": "Because `A(1,1)` and `B(0.5,1.5)` satisfy the exact same bridge along normal `(-0.5, -0.5)`—showing **dual `alpha` can split flexibly across collinear curb points while primal `w*` stays 100% UNIQUE!**",
    "hint": "Uniqueness of w vs non-unique dual split on collinear SVs."
  },
  {
    "id": "svm15_faq_6_worked_h_on_wall",
    "question": "Suppose soft-margin point `H(2.0, 2.0)` (`y = +1`) gets added. Evaluate `f(H)`, `xi_H`, and classification status!",
    "answer": "`f(H) = -1 - 1 + 2 = 0.0` -> **`xi_H = 1.0`** (`sits dead ON the Decision Boundary, alpha_H = C`!).",
    "hint": "Exact decision wall point."
  },
  {
    "id": "svm15_faq_7_2pt_1d_exact_sol",
    "question": "In a 2-point problem (`x1 = (1, 0), y1 = +1` and `x2 = (5, 0), y2 = -1`), find optimal `(w, b)` and `alpha_1, alpha_2`.",
    "answer": "Midpoint `x = 3` -> `w = (-0.5, 0), b = 1.5`, width `4.0`, `||w||^2 = 0.25` -> **`alpha_1 = alpha_2 = 0.125`**!",
    "hint": "Sum alpha = 0.25 == ||w||^2."
  },
  {
    "id": "svm15_faq_8_add_x3_ignored",
    "question": "What if point `x3 = (-10, 0)` (`y=+1`) is added to that 2-point problem? Which points are Support Vectors?",
    "answer": "Still ONLY `x1(1,0)` and `x2(5,0)`! `x3` evaluates `+1*(-0.5*-10 + 1.5) = +6.5 > 1`, remaining ignored (`alpha_3 = 0`).",
    "hint": "Easy distant dot ignored."
  },
  {
    "id": "svm15_faq_9_margin_065_sv",
    "question": "If `y_i(w^T x_i + b) = +0.65`, is `i` a Support Vector in Soft Margin? What is `alpha_i`?",
    "answer": "**Yes (`bounded corridor SV`)!** `xi_i = 0.35 > 0` forces **`alpha_i == C`** exact.",
    "hint": "Corridor points carry full C pull."
  },
  {
    "id": "svm15_faq_10_invalid_sum_alpha_check",
    "question": "Suppose `alpha = [0.2, 0.4, 0.0, 0.5]` with labels `y = [+1, +1, +1, -1]`. Can this EVER be an optimal SVM solution?",
    "answer": "**NO!!** Check `Σ alpha_i y_i = 0.2 + 0.4 - 0.5 = +0.1 != 0` — violates KKT stationarity equilibrium wrt bias `b`!",
    "hint": "Sum(alpha*y) != 0 immediately flags error."
  },
  {
    "id": "svm15_faq_11_non_sv_geom_dist",
    "question": "Wait: how do you compute geometric distance from a **Non-SV `C(0.2, 0.2)`** (`func_margin = 1.80`) directly to the dividing line?",
    "answer": "Divide functional margin by `||w||`: **`1.80 / 0.7071 = 2.5456` units** (`i.e. 1.414` past line to curb + `1.132` beyond curb!).",
    "hint": "Divide by ||w||."
  },
  {
    "id": "svm15_faq_12_triangle_3sv_alphas",
    "question": "Can a dataset have **3 Support Vectors (`2 positive + 1 negative`)** with unequal individual alphas yet zero total sum?",
    "answer": "**Yes (`commonest 2D minimal brace!`)**: e.g. `alpha_+ = [0.15, 0.10]` (`sum = 0.25`) opposing `alpha_- = [0.25]` (`0.15+0.10 - 0.25 = 0`)!",
    "hint": "Opposing sums equalize torque cleanly."
  },
  {
    "id": "svm15_faq_13_delete_f_zero_effect",
    "question": "Check what happens to `(w*, b*)` if you **delete non-SV row `F(5, 5)`** cleanly and retrain.",
    "answer": "Exact **0.000% change** in `w*`, `b*`, margin width, and predictions on every test sample!",
    "hint": "Non-SV deletion invariance."
  },
  {
    "id": "svm15_faq_14_delete_essential_sv",
    "question": "Check what happens if you **delete Support Vector `D(3, 3)`** (`assuming E stays or wait — only D was at (3,3) without E`)!",
    "answer": "Deleting an indispensable corner SV widens the street outward toward the next closest `-1` point (`shifting BOTH w* and b* significantly!`).",
    "hint": "Removing essential SV widens/tilts boundary."
  },
  {
    "id": "svm15_faq_15_delete_collinear_twin",
    "question": "Wait—in Worked Example 1, what happens if ONLY **`D(3, 3)`** is deleted while **`E(2.5, 3.5)`** stays?",
    "answer": "`E(2.5, 3.5)` STILL sits on `-0.5x1 - 0.5x2 + 2 = -1`! Wait: check perpendicular distance from `A(1,1)` vs `E(2.5, 3.5)` (`tilt rotates slightly unless another -1 point anchors tilt!`).",
    "hint": "Deleting 1 of 2 collinear SVs changes torque balance slightly!"
  },
  {
    "id": "svm15_faq_16_soft_duality_gap_includes_xi",
    "question": "Why is **`0.5 * ||w||^2 = 0.5 * sum(alpha_i)`** only true in **Hard-Margin** (`NOT pure unadjusted Soft-Margin with slack > 0`)?",
    "answer": "In Soft-Margin, Strong Duality matches **`0.5 ||w||^2 + C sum(xi_i) == sum(alpha_i) - 0.5 alpha^T Q alpha`** (including **`C sum xi_i`** slack term!).",
    "hint": "Must include C*sum(xi) in Soft duality gap!"
  },
  {
    "id": "svm15_faq_17_free_sv_zero_slack_check",
    "question": "Spot check: if `C = 10` and `alpha_k = 4.2` (`strictly 0 < alpha_k < C`), what is exact value of `xi_k`?",
    "answer": "**`xi_k == 0.0` exact** (`and y_k(w^T x_k + b) == 1.0` exact) — this IS a free curb SV!",
    "hint": "Strictly below C means 0 slack."
  },
  {
    "id": "svm15_faq_18_at_box_c_slack",
    "question": "If `alpha_k == 10.0 == C`, can `xi_k` equal **`0.0`** OR **`> 0`**?",
    "answer": "Yes (`typically xi_k >= 0`: either sitting right on curb at max pressure or violating inside margin/wrong side!).",
    "hint": "At box cap C, xi >= 0."
  },
  {
    "id": "svm15_faq_19_numpy_01_to_minus1_plus1",
    "question": "How do you quickly convert `{0, 1}` targets inside NumPy (`e.g. y_bin`) cleanly into SVM `{-1, +1}`?",
    "answer": "`y_svm = np.where(y_bin == 1, 1.0, -1.0)` (`or 2 * y_bin - 1`).",
    "hint": "Fast 1-liner conversion."
  },
  {
    "id": "svm15_faq_20_vertical_2sv_check",
    "question": "Given Support Vectors `S_1=(0,0) [-1]` and `S_2=(0, 4) [+1]`, write `w`, `b`, and margin width instantly!",
    "answer": "Horizontal wall `x_2 = 2` -> `w = (0, 0.5), b = -1.0`, street width = **`2 / 0.5 = 4.0`** (`checks: y1*(-1) = +1, y2*(2 - 1) = +1!`).",
    "hint": "Pure vertical alignment inspection."
  },
  {
    "id": "svm15_faq_21_vertical_alphas_0125",
    "question": "In that `(0,0)[-1], (0,4)[+1]` solution (`w=(0, 0.5)`), what MUST `alpha_1` and `alpha_2` equal?",
    "answer": "`||w||^2 = 0.25 = alpha_1 + alpha_2` with `alpha_1 = alpha_2` -> **`alpha_1 = alpha_2 = 0.125`**!",
    "hint": "Quick duality calculation."
  },
  {
    "id": "svm15_faq_22_worked_q_misclassified",
    "question": "What if point `Q = (1, 1)` (`y = +1`) is classified by `(w=(0, 0.5), b=-1)`? Does `Q` violate the margin?",
    "answer": "`f(Q) = 0.5(1) - 1 = -0.5` -> `y_Q * f(Q) = -0.5 < 0` -> **`xi_Q = 1.5` (`MISCLASSIFIED on the -1 side!`)**!",
    "hint": "Wait: predicted -1 when true was +1."
  },
  {
    "id": "svm15_faq_23_why_w1_zero_bridge",
    "question": "Look at `(0, 0), (0, 4)` again: why was **`w_1 = 0`** exact (`vertical gradient only`)?",
    "answer": "Because shifting `S_1` & `S_2` shared identical `x_1 = 0` (`orthogonal vector x_2 - x_1 = (0, 4)` has `0` along `x_1`!).",
    "hint": "Weight vector strictly parallels difference x+ - x-."
  },
  {
    "id": "svm15_faq_24_sklearn_sv_lookup",
    "question": "How do you inspect **Support Vector IDs** in `scikit-learn` after calling `clf.fit(X, y)`?",
    "answer": "`clf.support_` returns row indices, `clf.support_vectors_` returns coordinates, and `clf.n_support_` counts per class!",
    "hint": "Three standard SVC attributes."
  },
  {
    "id": "svm15_faq_25_worked1_one_liner",
    "question": "Summarize Worked Example 1's key diagnostic takeaway in one sentence.",
    "answer": "Canonicalize `(w, b)` so `min |f| = 1`, flag rows with `y_i f_i <= 1` (`alpha > 0`) as Support Vectors, and confirm `Σ alpha_i y_i = 0` & `w = Σ alpha_i y_i x_i`!",
    "hint": "Normalize -> Margin Table -> KKT Check."
  }
];

export default questions;
