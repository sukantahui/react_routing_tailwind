const questions = [
  {
    "id": "perc4_faq_1_origin_lock_b0",
    "question": "What happens geometrically if a Perceptron has NO bias term (`b = 0`)?",
    "answer": "The separating hyperplane `w·x = 0` is permanently locked to pass through origin `(0, 0)`.",
    "hint": "Cannot translate away from origin."
  },
  {
    "id": "perc4_faq_2_conv_theta_plus25",
    "question": "Convert threshold condition `w·x >= +2.5` cleanly into additive bias form `w·x + b >= 0`.",
    "answer": "**`b = -2.5`** (`always b = -θ`).",
    "hint": "Negate threshold to get bias."
  },
  {
    "id": "perc4_faq_3_or_vs_and_bias",
    "question": "Why does `OR` gate (`w=[1,1], b=-0.5`) need a LESS negative bias than `AND` (`w=[1,1], b=-1.5`)?",
    "answer": "Because `OR` requires only `1` active input (`sum >= 1 > 0.5`), whereas `AND` demands both active (`sum = 2 > 1.5 > 1`).",
    "hint": "Lower threshold `θ = 0.5` vs `1.5`."
  },
  {
    "id": "perc4_faq_4_origin_dist_b",
    "question": "What is the Euclidean distance from origin `(0, 0)` to `3x_1 - 4x_2 + 15 = 0`?",
    "answer": "`|15| / sqrt(3^2 + (-4)^2) = 15 / 5 = 3.0`.",
    "hint": "`|b| / ||w||` formula."
  },
  {
    "id": "perc4_faq_5_bias_update_formula",
    "question": "During mistake update `e = y - ŷ`, how does bias `b` update regardless of input vector `x`?",
    "answer": "`b_new = b_old + η * (y - ŷ)` (`multiplied by implicit x_0 = 1`).",
    "hint": "Never multiplies `x_i`."
  },
  {
    "id": "perc4_faq_6_zero_vec_pred_from_b",
    "question": "If `x = [0, 0, 0]` is fed into a Perceptron, what completely determines its output `ŷ`?",
    "answer": "**Strictly the sign of bias `b`** (`1` if `b >= 0`, else `0`), because `w·0 = 0`!",
    "hint": "Origin predicts strictly from `b`."
  },
  {
    "id": "perc4_faq_7_zero_bias_via_x0",
    "question": "Can you transform a zero-bias model into a biased model purely by editing input data `X`?",
    "answer": "Yes—append a constant feature column of `1`s (`[1, x_1, ..., x_d]`) so weight `w_0` acts as learned bias `b`!",
    "hint": "Homogeneous `x_0 = 1` trick."
  },
  {
    "id": "perc4_faq_8_dont_l2_penalize_bias",
    "question": "Wait: Why shouldn't weight decay (`L2 regularization`) penalize bias `b` aggressively?",
    "answer": "Penalizing `b^2` pulls separating boundaries back toward `(0, 0)`, creating systematic underfitting whenever positive/negative targets cluster off-origin!",
    "hint": "Leave bias unpenalized."
  },
  {
    "id": "perc4_faq_9_bias_recall_tradeoff",
    "question": "How does sliding bias `b` upward (`making b larger`) affect Recall vs. Precision?",
    "answer": "Pushes more predictions into Class `1`—raising **Recall** (`catching more positives`) at the cost of lower **Precision** (`more false positives`).",
    "hint": "Shifts operating point."
  },
  {
    "id": "perc4_faq_10_symmetric_origin_exception",
    "question": "Can a 1D dataset `x = [-2, -1]` (Class 0) and `x = [1, 2]` (Class 1) be solved cleanly even with `b = 0`?",
    "answer": "**Yes!** Because `x = 0` happens to sit neatly between `-1` and `+1`, `w = 1, b = 0` already gives `100%`!",
    "hint": "Origin cuts cleanly between negative and positive halves."
  },
  {
    "id": "perc4_faq_11_frozen_bias_pivots",
    "question": "What happens if `learning_rate η` for bias is accidentally `0` while features learn?",
    "answer": "Hyperplane can rotate freely around `(0, 0)` yet NEVER detach from `(0, 0)`!",
    "hint": "Locked pivot at origin."
  },
  {
    "id": "perc4_faq_12_sklearn_fit_intercept",
    "question": "In scikit-learn's `Perceptron()`, which parameter enables or disables learning bias `b`?",
    "answer": "`fit_intercept=True` (`enabled by default`). Setting `fit_intercept=False` forces `b = 0`.",
    "hint": "Controls intercept learning."
  },
  {
    "id": "perc4_faq_13_y_intercept_analog",
    "question": "Why is the bias parameter often compared to the `y`-intercept `c` in `y = mx + c`?",
    "answer": "Both govern translation offset perpendicular/vertical relative to the origin without modifying slope/tilt.",
    "hint": "Direct affine intercept analog."
  },
  {
    "id": "perc4_faq_14_solve_b_on_plane",
    "question": "If `z = 0.4 x_1 - 0.8 x_2 + b`, find exact `b` so `(2, 1)` lies strictly ON the decision boundary (`z = 0`).",
    "answer": "`0.4(2) - 0.8(1) + b = 0.8 - 0.8 + b = 0 -> b = 0.0`.",
    "hint": "Substitute point and solve `z = 0`."
  },
  {
    "id": "perc4_faq_15_solve_b_point2",
    "question": "Wait: Find exact `b` so point `(3, 2)` lies strictly ON `0.4 x_1 - 0.8 x_2 + b = 0`.",
    "answer": "`0.4(3) - 0.8(2) + b = 1.2 - 1.6 + b = 0 -> b = +0.4`.",
    "hint": "Shifts plane to pass through `(3, 2)`."
  },
  {
    "id": "perc4_faq_16_one_bias_per_neuron",
    "question": "In a multi-layer network with `10` neurons in Layer 1 and `5` neurons in Layer 2, how many bias parameters exist in total?",
    "answer": "`10 + 5 = 15` scalars (`strictly one bias per output neuron`).",
    "hint": "1 bias per unit, NOT per connection!"
  },
  {
    "id": "perc4_faq_17_bipolar_changes_b",
    "question": "True or False: 'Changing input features from `{0, 1}` to `{-1, +1}` leaves the exact numerical value of `b` invariant for `AND`.'",
    "answer": "**False!** Shifting `{0, 1} -> {-1, +1}` centers `(0,0)->(-1,-1)` cleanly around origin, altering required optimal bias (`for balanced AND: w=[1,1], b=-1.0`!).",
    "hint": "Feature centering alters required `b`."
  },
  {
    "id": "perc4_faq_18_correct_zero_bias_update",
    "question": "What is the bias update when predicted `ŷ = 1` and true label `y = 1` (`correct prediction`)?",
    "answer": "**`0`** (`Δb = η * (1 - 1) = 0`)—Perceptron leaves weights & bias untouched on correct classifications!",
    "hint": "Correct matches never trigger updates."
  },
  {
    "id": "perc4_faq_19_bias_units",
    "question": "Does a bias term carry units if features aren't normalized?",
    "answer": "`b` carries no direct multiplication yet must match the combined units/magnitude of `sum(w_i x_i)` (`dimensionless overall score`).",
    "hint": "Matches `w·x` logit scale."
  },
  {
    "id": "perc4_faq_20_zero_w_neg_b",
    "question": "If `w` is zero (`[0, 0]`) and `b = -5`, what does the Perceptron output everywhere?",
    "answer": "Constant `0` (`negative bias < 0 regardless of x`).",
    "hint": "Degenerate all-zero classifier."
  },
  {
    "id": "perc4_faq_21_zero_w_pos_b",
    "question": "Conversely if `w = [0, 0]` and `b = +2`, what does it output everywhere?",
    "answer": "Constant `1` (`positive bias >= 0 everywhere`).",
    "hint": "Degenerate all-one classifier."
  },
  {
    "id": "perc4_faq_22_z_boundary_hit_calc",
    "question": "Check `z` for `w = [2, -1], b = -3, x = [2, 1]`.",
    "answer": "`z = 2(2) + (-1)(1) - 3 = 4 - 1 - 3 = 0.0 -> ŷ = 1` (right on boundary!).",
    "hint": "Boundary hit `z = 0`."
  },
  {
    "id": "perc4_faq_23_perc_intercept_attr",
    "question": "How does `intercept_scaling` work in scikit-learn's `Perceptron`?",
    "answer": "Not present in `Perceptron` (used inside `LogisticRegression` liblinear solver); `Perceptron` simply uses additive `intercept_` updated per `eta0 * e`!",
    "hint": "Keep exact API distinctions crisp."
  },
  {
    "id": "perc4_faq_24_sklearn_intercept_attr",
    "question": "In `sklearn.linear_model.Perceptron`, which fitted attribute holds the learned bias?",
    "answer": "`model.intercept_` (`1D array of shape (1,)` for binary).",
    "hint": "Check `coef_` for `w` and `intercept_` for `b`."
  },
  {
    "id": "perc4_faq_25_bias_one_sentence",
    "question": "In one sentence, explain why bias `b` is indispensable in linear classifiers.",
    "answer": "Bias unpins the hyperplane from `(0, 0)` so it can shift cleanly to wherever the true gap between classes lives.",
    "hint": "Decouples boundary position from origin."
  }
];

export default questions;
