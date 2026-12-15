const questions = [
  {
    "id": "svm1_faq_1_hyperplane_def",
    "question": "Define a **hyperplane** in `R^P` precisely.",
    "answer": "The affine set `{x in R^P : w^T x + b = 0}` with non-zero normal vector `w`—an exact `(P - 1)`-dimensional flat linear subspace.",
    "hint": "Flat P-1 subspace."
  },
  {
    "id": "svm1_faq_2_why_w_normal",
    "question": "Why is **`w`** guaranteed perpendicular to the separating plane `w^T x + b = 0`?",
    "answer": "For any `x_A, x_B` on the plane, `w^T x_A + b = 0 = w^T x_B + b`, so subtracting gives `w^T (x_A - x_B) = 0`.",
    "hint": "Zero dot product equals orthogonality."
  },
  {
    "id": "svm1_faq_3_change_b_only",
    "question": "What geometric change happens when only **`b`** changes while **`w`** stays fixed?",
    "answer": "The plane slides **parallel to itself** without rotating or tilting (`parallel translation along w`).",
    "hint": "Normal tilt unchanged, intercept moves."
  },
  {
    "id": "svm1_faq_4_b_zero_origin",
    "question": "What happens geometrically if **`b = 0`** identically?",
    "answer": "The hyperplane is pinned squarely through the coordinate **origin `(0, 0, ..., 0)`**.",
    "hint": "Zero intercept passes through origin."
  },
  {
    "id": "svm1_faq_5_origin_to_plane_dist",
    "question": "Write the exact Euclidean perpendicular distance between origin `(0,...,0)` and `w^T x + b = 0`.",
    "answer": "`d_0 = |b| / ||w||_2`.",
    "hint": "Set x = 0 inside |w^T x + b|/||w||."
  },
  {
    "id": "svm1_faq_6_2d_slope_intercept",
    "question": "In 2D (`x_1, x_2`), how do you extract slope `m` and `x_2`-intercept from `w_1 x_1 + w_2 x_2 + b = 0`?",
    "answer": "Slope **`m = -w_1 / w_2`**, intercept **`c = -b / w_2`** (`provided w_2 != 0`).",
    "hint": "Solve algebraically for x_2."
  },
  {
    "id": "svm1_faq_7_vertical_hyperplane",
    "question": "Wait—what if `w_2 == 0` in `w_1 x_1 + 0*x_2 + b = 0`?",
    "answer": "Then `x_1 = -b / w_1`, forming a purely **vertical hyperplane**.",
    "hint": "Vertical wall parallel to x_2 axis."
  },
  {
    "id": "svm1_faq_8_scale_invariance_plane",
    "question": "If you double `(w, b)` to `(2w, 2b)`, does the separating plane tilt or move?",
    "answer": "**Neither!** Both equations vanish on the exact same points `{x : w^T x + b = 0}`.",
    "hint": "Homogeneous scale invariance."
  },
  {
    "id": "svm1_faq_9_canonical_scaling",
    "question": "How does SVM remove that scaling redundancy `(k*w, k*b)` so optimization stays unique?",
    "answer": "Fixes canonical normalization so the nearest support points lie exactly at **`|w^T x + b| = 1`**.",
    "hint": "Canonical margin height fixed to 1."
  },
  {
    "id": "svm1_faq_10_w_direction_plus1",
    "question": "Which way does normal arrow `w` point (`+1` zone or `-1` zone)?",
    "answer": "Always straight into the **`+1` (`w^T x + b > 0`)** half-space!",
    "hint": "Increasing along +w makes w^T x + b grow."
  },
  {
    "id": "svm1_faq_11_xor_no_hyperplane",
    "question": "Can a single hyperplane separate **XOR (`(0,0)->-1, (1,1)->-1, (0,1)->+1, (1,0)->+1`)** in 2D?",
    "answer": "**No!** XOR is linearly non-separable—no straight 1D line in 2D separates opposite diagonals.",
    "hint": "Needs curved kernel / quadratic terms."
  },
  {
    "id": "svm1_faq_12_two_halfspaces",
    "question": "In how many total disconnected open regions does a single hyperplane split `R^P`?",
    "answer": "Strictly **two (`2`) convex half-spaces** (`H+ and H-`).",
    "hint": "Binary split."
  },
  {
    "id": "svm1_faq_13_move_along_unit_w",
    "question": "If point `x` moves `3` units parallel to `w / ||w||`, by how much does algebraic `w^T x + b` change?",
    "answer": "Increases by exactly **`3 * ||w||`** (`Wait: raw score increases by 3||w|| while physical distance increases by 3`).",
    "hint": "Algebraic output scales with ||w||."
  },
  {
    "id": "svm1_faq_14_foot_projection_formula",
    "question": "What is the foot projection formula `x_foot` dropping `x_0` straight onto `w^T x + b = 0`?",
    "answer": "`x_foot = x_0 - ((w^T x_0 + b) / ||w||^2) * w`.",
    "hint": "Subtract signed distance along unit w."
  },
  {
    "id": "svm1_faq_15_unit_normal_shortcut",
    "question": "When checking orthogonality on normalized unit normal `u = w / ||w||`, what simplifies in point-to-plane distance?",
    "answer": "`d_signed(x) = u^T x + (b / ||w||)` directly (`unit normal saves dividing every query!`).",
    "hint": "Pre-normalize w/||w|| once."
  },
  {
    "id": "svm1_faq_16_infinite_extent",
    "question": "True or False: 'A hyperplane is always bounded and finite like a triangle or circle.'",
    "answer": "**False!** A hyperplane extends **infinitely (`unbounded`)** across `(P - 1)` flat dimensions.",
    "hint": "Extends to infinity cleanly."
  },
  {
    "id": "svm1_faq_17_1d_midpoint",
    "question": "In a 1-feature problem (`x_1` only), what is the maximum-margin hyperplane?",
    "answer": "Simply the exact **midpoint `x* = (max_neg + min_pos) / 2`** between the closest opposing dots!",
    "hint": "0D cut halfway between extremes."
  },
  {
    "id": "svm1_faq_18_w_nonzero_required",
    "question": "If every component of `w` equals `0` (`w = [0, 0]`), is `0^T x + b = 0` a valid hyperplane?",
    "answer": "**No (`degenerate`)!** Normal vector `w` must be strictly non-zero (`||w|| > 0`).",
    "hint": "Cannot divide space without direction."
  },
  {
    "id": "svm1_faq_19_double_b_only",
    "question": "What happens to distance `|w^T x + b| / ||w||` if you only multiply **`b`** by 2 (`leaving w constant`)?",
    "answer": "Plane translates parallel by an additional **`|b| / ||w||`** away from the origin.",
    "hint": "Intercept change shifts position."
  },
  {
    "id": "svm1_faq_20_circle_lifted_to_hyperplane",
    "question": "How can a curved circle `x_1^2 + x_2^2 = 4` become a **flat hyperplane**?",
    "answer": "Lift coordinates to `z = [x_1^2, x_2^2]`; then **`z_1 + z_2 - 4 = 0`** IS an exact flat hyperplane in `(z_1, z_2)` space!",
    "hint": "Feature lifting flattens circles."
  },
  {
    "id": "svm1_faq_21_low_variance_plane",
    "question": "Why are linear hyperplanes immune to crazy local ripples inside dense data?",
    "answer": "Zero bending degree (`strictly global affine plane`), bounding VC dimension tightly at **`P + 1`**.",
    "hint": "Extremely low geometric variance."
  },
  {
    "id": "svm1_faq_22_parallel_planes_gap",
    "question": "Given two parallel hyperplanes `w^T x + b_1 = 0` and `w^T x + b_2 = 0`, what is the exact perpendicular gap between them?",
    "answer": "**`|b_1 - b_2| / ||w||_2`**.",
    "hint": "Special case for +1 and -1: |1 - (-1)| / ||w|| = 2/||w||."
  },
  {
    "id": "svm1_faq_23_derive_margin_2_over_w",
    "question": "Check that! Plug `b_1 = b + 1` and `b_2 = b - 1` into `|b_1 - b_2| / ||w||`—what appears?",
    "answer": "**`2 / ||w||`** — the exact famous SVM margin street formula!",
    "hint": "Unifies margin directly from geometry."
  },
  {
    "id": "svm1_faq_24_orthogonal_planes_check",
    "question": "If two planes have normals `w_A = (1, 1)` and `w_B = (1, -1)`, what angle meets between them?",
    "answer": "`w_A . w_B = 1 - 1 = 0` -> strictly **perpendicular (`90 degrees`)**!",
    "hint": "Dot product checks relative plane angle."
  },
  {
    "id": "svm1_faq_25_fast_test_dot",
    "question": "Why is `w^T x + b = 0` so fast at test prediction time (`even on millions of features`)?",
    "answer": "Requires only **ONE sparse dot product + 1 scalar addition (`O(P)` or `O(nnz)`)**, microseconds in CPU!",
    "hint": "Fastest linear inference possible."
  }
];

export default questions;
