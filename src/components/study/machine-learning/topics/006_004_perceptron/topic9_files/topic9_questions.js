const questions = [
  {
    "id": "perc9_faq_1_boundary_dim_d_minus_1",
    "question": "What is the dimension of a Perceptron decision boundary inside `R^d` feature space?",
    "answer": "Strict `(d - 1)` flat affine hyperplane (`0D point in 1D, 1D line in 2D, 2D plane in 3D`).",
    "hint": "One dimension below input space."
  },
  {
    "id": "perc9_faq_2_halfspace_convexity",
    "question": "Why are the two decision regions (`w·x + b >= 0` and `< 0`) always **convex sets**?",
    "answer": "If `w·u + b >= 0` and `w·v + b >= 0`, every convex combination `t*u + (1-t)*v` automatically satisfies `>= 0`!",
    "hint": "Linear combinations preserve inequalities."
  },
  {
    "id": "perc9_faq_3_sketch_intercept_trick",
    "question": "How do you quickly sketch `3x_1 - 6x_2 + 12 = 0` on paper?",
    "answer": "Find intercepts: `x_2=0 -> x_1=-4` (`(-4, 0)`); `x_1=0 -> x_2=+2` (`(0, 2)`). Connect them cleanly; check `(0, 0) -> +12 > 0 -> Class 1`!",
    "hint": "Two-intercept ruler trick."
  },
  {
    "id": "perc9_faq_4_vertical_div0_guard",
    "question": "Why should plotting code ALWAYS handle `abs(w_2) < 1e-9` specially?",
    "answer": "Evaluating `x_2 = -(w_1 x_1 + b) / w_2` crashes with division-by-zero on purely vertical boundaries (`x_1 = -b / w_1`).",
    "hint": "Vertical cut edge case."
  },
  {
    "id": "perc9_faq_5_seed_tilts_boundary",
    "question": "On a separable dataset, why might two Perceptron training runs with different random seeds draw slightly tilted different boundary lines?",
    "answer": "Training stops at the **first zero-error line** discovered—and infinitely many tilted lines sit legally inside any non-zero class corridor!",
    "hint": "Stops on any separating line."
  },
  {
    "id": "perc9_faq_6_svm_unique_margin",
    "question": "How does **Linear SVM** eliminate that Perceptron boundary non-uniqueness?",
    "answer": "Optimizes **convex quadratic max-margin objective** `min 0.5 ||w||^2`, uniquely placing the line equidistant between nearest support points of both classes!",
    "hint": "Unique center-corridor separator."
  },
  {
    "id": "perc9_faq_7_move_along_w_positive",
    "question": "If point `P` sits on `w·x + b = 0`, what happens if you move `P` directly along vector `+w`?",
    "answer": "`z` increases linearly (`w·(P + t*w) + b = t ||w||^2 > 0`), moving orthogonally into the Class `1` half-space!",
    "hint": "Moving along `+w` leaves boundary fastest."
  },
  {
    "id": "perc9_faq_8_orthogonal_boundaries",
    "question": "What is the boundary angle between two orthogonal hyperplanes in 2D?",
    "answer": "`90°` (`satisfied whenever w_A · w_B = 0`).",
    "hint": "Normal dot product zero -> perpendicular lines."
  },
  {
    "id": "perc9_faq_9_no_v_shape",
    "question": "Can a single Perceptron form a **V-shaped** (`piecewise bent`) boundary in 2D?",
    "answer": "**No**—any V-shape requires intersecting **two** distinct linear hyperplanes via a hidden layer (`2 hidden units`).",
    "hint": "Single neuron = 1 flat cut."
  },
  {
    "id": "perc9_faq_10_ovr_convex_regions",
    "question": "In a `3`-class **One-vs-Rest** classifier, what overall geometric shapes partition `R^2`?",
    "answer": "A **convex polygonal partition (linear tessellation)** built from pairwise dominance regions `{x : (w_i - w_j)·x + (b_i - b_j) >= 0}`!",
    "hint": "Multiclass linear Voronoi-like polygons."
  },
  {
    "id": "perc9_faq_11_ovr_tie_plane",
    "question": "Notice that boundary between OvR Class `i` and Class `j`: what equation traces the tie line between them?",
    "answer": "`(w_i - w_j)·x + (b_i - b_j) = 0` — another straight hyperplane!",
    "hint": "Pairwise tie lines stay straight."
  },
  {
    "id": "perc9_faq_12_thin_gap_risk",
    "question": "Why does standard Perceptron boundary sensitivity worsen when dataset classes sit barely `0.01` apart (`tiny margin`)?",
    "answer": "Any narrow valid line easily misclassifies test points drifted slightly across the thin margin gap (`no center bias`).",
    "hint": "Small gap hurts non-margin stop."
  },
  {
    "id": "perc9_faq_13_lifted_flat_casts_curve",
    "question": "How do **Polynomial / RBF Kernel** lifts allow curved 2D decision boundaries (`e.g. circles`) with a linear hyperplane?",
    "answer": "The separator stays a **flat hyperplane** inside the lifted high-dimensional space (`e.g. [x1^2, x2^2]`), casting a **curved circle shadow** down back onto `(x1, x2)`!",
    "hint": "Flat cut in lifted space = curved cut in 2D!"
  },
  {
    "id": "perc9_faq_14_point_side_test",
    "question": "Test whether `(4, -1)` lies on the positive (`1`) or negative (`0`) side of `2x_1 + 3x_2 - 7 = 0`.",
    "answer": "`2(4) + 3(-1) - 7 = 8 - 3 - 7 = -2 < 0` -> **Negative (`Class 0`) side**.",
    "hint": "Substitute into `z` and check sign."
  },
  {
    "id": "perc9_faq_15_b_never_tilts",
    "question": "True or False: 'Changing bias `b` tilts the decision boundary angle.'",
    "answer": "**False!** Only weight ratios `w_i / w_j` tilt angle; `b` translates the boundary **strictly parallel** without rotating!",
    "hint": "Slope depends only on `w`."
  },
  {
    "id": "perc9_faq_16_corridor_width_2_norm_w",
    "question": "Check Euclidean thickness (width) of the separating corridor between parallel margin boundaries `w·x + b = +1` and `w·x + b = -1`.",
    "answer": "Total width **`= 2 / ||w||_2`** (`half-margin γ = 1 / ||w||_2`).",
    "hint": "Classic margin width formula."
  },
  {
    "id": "perc9_faq_17_coord_scale_boundary",
    "question": "How does scaling features unequally (`multiplying x_1 by 10`) change a 2D boundary visually on raw axes?",
    "answer": "To fit identical points, learned `w_1` divides by `10`, preserving separating power while compressing visual plot coordinates unless plotted cleanly.",
    "hint": "Coordinate scaling rescales boundary equation reciprocally."
  },
  {
    "id": "perc9_faq_18_origin_pass_b0",
    "question": "If `w = [-2, 4], b = 0`, where does the boundary intersect `(0, 0)`?",
    "answer": "Passes right through **`(0, 0)`** (`because b = 0`) with slope `-(-2)/4 = +0.5` (`x_2 = 0.5 x_1`).",
    "hint": "Zero bias passes through origin."
  },
  {
    "id": "perc9_faq_19_d_plus_1_cuts_bound",
    "question": "Can a single Perceptron draw a closed **triangle or circle** around a small positive cluster surrounded on all sides by negative noise?",
    "answer": "**Impossible!** Closing off all sides requires **at least `d + 1` lines (`3` lines for a 2D triangle!)** inside a hidden layer.",
    "hint": "At least `d+1` linear cuts to bound a simplex."
  },
  {
    "id": "perc9_faq_20_mlp_triangle",
    "question": "Explain how a 2-layer MLP encloses a triangle cleanly.",
    "answer": "3 hidden Perceptrons draw 3 half-space fences facing inward, and 1 output `AND` Perceptron fires only when ALL 3 fences evaluate `1`!",
    "hint": "Intersection of 3 half-spaces = triangle."
  },
  {
    "id": "perc9_faq_21_plot_debug_value",
    "question": "Why is inspecting 2D decision boundary overlays (`contourf / boundary plots`) valuable during ML debugging?",
    "answer": "Instantly reveals linear underfitting (`straight cut slicing across curves`) vs boundary placement near sparse margins.",
    "hint": "Visual diagnosis beats scalar accuracy alone."
  },
  {
    "id": "perc9_faq_22_zero_w_no_boundary",
    "question": "What happens if a feature weight collapses to `w_1 = 0, w_2 = 0` while `b != 0`?",
    "answer": "No decision boundary exists inside finite `R^d` (`all points fall universally onto one fixed constant sign`).",
    "hint": "Degenerate zero normal vector."
  },
  {
    "id": "perc9_faq_23_ivt_segment_cross",
    "question": "Check: If point `x_1` has `z = +3` and `x_2` has `z = -1`, can straight segment connecting `x_1` and `x_2` cross zero?",
    "answer": "Yes! By **Intermediate Value Theorem**, affine line `w·x + b` crosses `0` at exact point `t = 3 / (3 - (-1)) = 3/4` along segment `x_1 -> x_2`!",
    "hint": "Line segment crosses plane linearly."
  },
  {
    "id": "perc9_faq_24_segment_mid_zero",
    "question": "Find point `P` on segment from `(0, 0)` (`z = -4`) to `(4, 0)` (`z = +4`) crossing boundary.",
    "answer": "Exact midpoint **`(2, 0)`** (`where z = 0`).",
    "hint": "Linear interpolation crosses cleanly."
  },
  {
    "id": "perc9_faq_25_boundary_mental_summary",
    "question": "Summarize the single clearest visualization of a Perceptron decision boundary.",
    "answer": "Think of `w·x + b = 0` as ONE **infinite straight fence** (`normal arrow w pointing to Class 1`) splitting space into two flat convex yards.",
    "hint": "One infinite flat fence."
  }
];

export default questions;
