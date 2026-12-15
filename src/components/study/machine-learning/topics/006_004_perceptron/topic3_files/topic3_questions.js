const questions = [
  {
    "id": "perc3_faq_1_w_orthogonal",
    "question": "What geometric relationship links weight vector `w` to hyperplane `w·x + b = 0`?",
    "answer": "`w` is **strictly perpendicular (normal)** to the separating hyperplane and points into the **`+1` (`w·x + b >= 0`)** half-space.",
    "hint": "Normal vector pointing to Class 1."
  },
  {
    "id": "perc3_faq_2_euclidean_dist_plane",
    "question": "Write the formula for shortest Euclidean distance from point `x` to boundary `w·x + b = 0`.",
    "answer": "`dist = |w · x + b| / ||w||_2` (signed version omits absolute value).",
    "hint": "Normalizes dot product by `||w||`."
  },
  {
    "id": "perc3_faq_3_slope_intercept_2d",
    "question": "In 2D, what is the exact slope and `x_2`-intercept of `w_1 x_1 + w_2 x_2 + b = 0` (`w_2 != 0`)?",
    "answer": "Slope `= -w_1 / w_2`; `x_2`-intercept `= -b / w_2`.",
    "hint": "Solve cleanly for `x_2`."
  },
  {
    "id": "perc3_faq_4_wk_zero_parallel",
    "question": "What happens geometrically when weight `w_k = 0` for feature `k`?",
    "answer": "The decision hyperplane becomes strictly **parallel to axis `x_k`** (`making predictions insensitive to feature k`).",
    "hint": "Model ignores feature `x_k`."
  },
  {
    "id": "perc3_faq_5_zero_init_vs_mlp",
    "question": "Why is `w = 0` fine for initializing a 1-layer Perceptron yet broken for multi-layer MLPs?",
    "answer": "In a single layer, the very first error gradient `η e x_i` differs per feature `x_i`; in hidden MLP layers, symmetric zeros copy identical gradients to every neuron (`zero symmetry trap`).",
    "hint": "Single-layer vs deep init."
  },
  {
    "id": "perc3_faq_6_double_wb_no_change",
    "question": "Does doubling BOTH `w` and `b` (`2w, 2b`) change the Perceptron's predicted class labels?",
    "answer": "**No!** Multiplying `z` by `+2` leaves its sign (`>= 0` vs `< 0`) completely unchanged.",
    "hint": "Positive scaling leaves labels identical."
  },
  {
    "id": "perc3_faq_7_double_w_only_shifts",
    "question": "Wait: What DOES change if you double `w` (`2w`) while keeping `b` constant (`b` unchanged)?",
    "answer": "Dividing `(2w)x + b = 0` by 2 moves intercept `-b / (2w)` **halfway closer to the origin** (`shifts hyperplane`!).",
    "hint": "Asymmetric scaling shifts the plane!"
  },
  {
    "id": "perc3_faq_8_negative_weight_meaning",
    "question": "Can a valid Perceptron weight be negative (`w_j < 0`)?",
    "answer": "**Yes!** Negative weights signify inverse (`inhibitory`) evidence—higher `x_j` lowers activation probability of Class `1`.",
    "hint": "Negative weight = inhibitory correlation."
  },
  {
    "id": "perc3_faq_9_raw_logit_vs_geom_dist",
    "question": "If `w = [2, 2]` and `w = [100, 100]` (`with b scaled proportionally`), which has a larger `raw logit z` vs `geometric distance`?",
    "answer": "`[100, 100]` has 50x bigger raw `z`, yet BOTH have the **exact same geometric distance** (`||w||` cancels the `50` cleanly!).",
    "hint": "Raw logit scales with `||w||`; true distance doesn't."
  },
  {
    "id": "perc3_faq_10_negate_wb_flips",
    "question": "How do you flip which class gets predicted `1` vs `0` cleanly after training?",
    "answer": "Negate BOTH weights and bias (`w <- -w, b <- -b`).",
    "hint": "Flips half-space orientation cleanly."
  },
  {
    "id": "perc3_faq_11_weight_magnitude_units",
    "question": "If features aren't standardized (`x_1 in [0,1]`, `x_2 in [0,1000]`), why can `|w_1| > |w_2|` mislead importance rankings?",
    "answer": "`w_2` naturally shrinks ~1000x merely to cancel `x_2`'s large numerical units—not because `x_2` matters less!",
    "hint": "Normalize features before comparing `|w_j|`."
  },
  {
    "id": "perc3_faq_12_angle_between_planes",
    "question": "What is the angle between two Perceptrons having normal vectors `w_A = [1, 0]` and `w_B = [0, 1]`?",
    "answer": "`90°` (`orthogonal boundaries since w_A · w_B = 0`).",
    "hint": "Angle between lines equals angle between normals."
  },
  {
    "id": "perc3_faq_13_w_rotation_mistake",
    "question": "During Perceptron training, why does `w` rotate geometrically upon a mistake?",
    "answer": "Adding `η * e * x` pulls normal vector `w` toward positive error examples (`e = +1`) and tilts it away from negative error examples (`e = -1`).",
    "hint": "Rotation toward missed points."
  },
  {
    "id": "perc3_faq_14_averaged_perceptron",
    "question": "What is the **Voted Perceptron / Averaged Perceptron** weight stabilization trick (Freund & Schapire)?",
    "answer": "Instead of keeping only the very last epoch's noisy `w_final`, return the **running weighted average** of weights across all training steps—greatly improving test generalization!",
    "hint": "Averaging smooths late boundary jitter."
  },
  {
    "id": "perc3_faq_15_dot_check_drill",
    "question": "If `x = [3, -2]` and `w = [-1, 4], b = 1`, compute `w·x + b`.",
    "answer": "`(-1)(3) + (4)(-2) + 1 = -3 - 8 + 1 = -10` -> Class `0`.",
    "hint": "Clean arithmetic drill."
  },
  {
    "id": "perc3_faq_16_multiclass_5_neurons",
    "question": "How many weights exist inside a single-layer Perceptron predicting `5` mutually exclusive classes (`5 neurons`) from `8` features?",
    "answer": "`5 * 8 = 40` weights (`plus 5 biases = 45 total parameters`).",
    "hint": "5 output neurons x 8 inputs each."
  },
  {
    "id": "perc3_faq_17_norm_growth_perc_vs_logreg",
    "question": "What happens if `||w||_2` becomes extremely large (`10^9`) during logistic loss vs hard Perceptron?",
    "answer": "In hard Perceptron, updates stop cleanly at zero mistakes so `||w||` stays bounded (`Novikoff bound ||w_T|| <= sqrt(T)*R`); in Logistic Regression on separable data without L2, `||w|| -> infinity`!",
    "hint": "Bounded mistake steps vs diverging unregularized MLE."
  },
  {
    "id": "perc3_faq_18_unit_normal",
    "question": "Define a **weight vector's unit normal** `w_hat`.",
    "answer": "`w / ||w||_2` — unit-length vector (`||w_hat||_2 = 1`) giving clean geometric perpendicular direction.",
    "hint": "Unit-length boundary normal."
  },
  {
    "id": "perc3_faq_19_vertical_cut_params",
    "question": "In a 2D vertical boundary `x_1 = 5`, find clean `[w_1, w_2, b]` parameters.",
    "answer": "`w = [1, 0], b = -5` (`x_1 - 5 = 0 -> x_1 = 5`).",
    "hint": "Vertical cut uses `w_2 = 0`."
  },
  {
    "id": "perc3_faq_20_unbounded_weights",
    "question": "True or False: 'Perceptron weights always stay strictly bounded inside `[-1, +1]`.'",
    "answer": "**False**—Perceptron weights are unconstrained real numbers (`w in R^d`) that grow freely per `(η, x)` step magnitudes.",
    "hint": "Weights span full real line."
  },
  {
    "id": "perc3_faq_21_cosine_boundary_align",
    "question": "Why does **Cosine Similarity** `cos(w_A, w_B) = (w_A · w_B)/(||w_A|| ||w_B||)` meaningfully compare two Perceptron boundaries?",
    "answer": "Measures purely how close their boundary directions align (`ignoring irrelevant positive scale differences`).",
    "hint": "Checks orientation alignment cleanly."
  },
  {
    "id": "perc3_faq_22_eta_zero_freezes",
    "question": "If a data scientist sets weight learning rate `η = 0`, what happens during training?",
    "answer": "All updates become `0 * e * x = 0`, so `w` stays frozen permanently at its initial values!",
    "hint": "Zero learning rate disables learning."
  },
  {
    "id": "perc3_faq_23_mistake_only_efficiency",
    "question": "Why is updating `w` **only on mistakes** geometrically efficient?",
    "answer": "Correctly classified points already satisfy the desired half-space inequality (`keep w steady without pushing it away`).",
    "hint": "Minimal disruption to working boundaries."
  },
  {
    "id": "perc3_faq_24_infinite_separating_lines",
    "question": "Wait: Could two vastly different `(w, b)` pairs yield identical training accuracy `100%` on a linearly separable dataset?",
    "answer": "**YES!** Infinitely many separating lines fit cleanly inside any positive separation gap (`margin`) between separable clouds!",
    "hint": "Many separating planes exist inside gap."
  },
  {
    "id": "perc3_faq_25_w_mental_picture",
    "question": "Summarize the single most important geometric picture of `w`.",
    "answer": "Think of `w` as a **rigid normal arrow pinned perpendicular to the decision plane** pointing squarely into Class `+1`.",
    "hint": "Normal vector determines plane tilt."
  }
];

export default questions;
