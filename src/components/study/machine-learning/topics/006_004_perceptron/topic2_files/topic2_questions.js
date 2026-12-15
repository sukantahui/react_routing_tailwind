const questions = [
  {
    "id": "perc2_faq_1_onehot_vs_ordinal",
    "question": "Why must text or nominal categories (`Red`, `Blue`, `Green`) be One-Hot encoded rather than mapped to `1, 2, 3`?",
    "answer": "Integer labels impose a fake arithmetic ordering (`Green = 3 * Red`), forcing linear weights `w * x` into false slope relationships.",
    "hint": "Prevents spurious ordinal arithmetic."
  },
  {
    "id": "perc2_faq_2_augmented_input",
    "question": "What is the **homogeneous / augmented input vector** trick?",
    "answer": "Prepending fixed `x_0 = 1` (`x_aug = [1, x_1, ..., x_d]`) so bias combines cleanly into `w_aug = [b, w_1, ..., w_d]` via `w_aug^T x_aug`.",
    "hint": "Merges bias into weight vector."
  },
  {
    "id": "perc2_faq_3_scaling_speeds_perc",
    "question": "How does feature scaling (`StandardScaler`) impact Perceptron convergence?",
    "answer": "Equalizes step magnitudes across columns and centers data around the origin—shrinking dataset radius `R` cleanly inside `(R / gamma)^2`.",
    "hint": "Dramatically speeds training convergence."
  },
  {
    "id": "perc2_faq_4_no_scaler_leakage",
    "question": "Wait: Should `StandardScaler` fit statistics (`mean`, `std`) on BOTH training and test data combined?",
    "answer": "**NEVER!** Compute `mean` & `std` strictly from **training samples only**, then transform validation/test sets cleanly to stop data leakage.",
    "hint": "Train-only statistics prevent leakage."
  },
  {
    "id": "perc2_faq_5_circle_feature_lift",
    "question": "How can you transform 2D circular cluster data `(inner ring r=1 vs outer ring r=4)` so a single Perceptron separates them?",
    "answer": "Add quadratic radial features **`[x_1^2, x_2^2]`** (or radius `r = sqrt(x_1^2 + x_2^2)`), turning a circle boundary `x_1^2 + x_2^2 = 6` into a flat hyperplane!",
    "hint": "Quadratic lift linearizes circles."
  },
  {
    "id": "perc2_faq_6_nan_poisons_dot",
    "question": "If dataset features contain exact `NaN` missing values, what happens during Perceptron dot product `w · x`?",
    "answer": "Dot product evaluates immediately to `NaN`, halting comparisons (`NaN >= 0 -> False`) and corrupting updates unless imputed upfront.",
    "hint": "Impute `NaN` values before training."
  },
  {
    "id": "perc2_faq_7_const_col_aliases_bias",
    "question": "Why does adding an irrelevant constant column (`x_const = 5` on every row) confuse beginners?",
    "answer": "A constant feature acts identically to a duplicate bias term (`w_const * 5`), making bias & constant weight collinear without improving capacity.",
    "hint": "Constant feature merely aliases bias."
  },
  {
    "id": "perc2_faq_8_sparse_zero_update",
    "question": "What happens if a feature `x_k` equals `0` for a misclassified point during training?",
    "answer": "Weight `w_k` receives zero gradient/update (`Δw_k = η * e * 0 = 0`), preserving sparsity in Bag-of-Words text pipelines!",
    "hint": "Zero features skip updates natively."
  },
  {
    "id": "perc2_faq_9_origin_offset_slowdown",
    "question": "Why does shifting features by `+[1000, 1000]` slow down Perceptron even though linear separability stays geometrically identical?",
    "answer": "The separating plane stays far from origin, inflating `||x||^2` (radius `R`) massively while bias step `Δb` remains small at unit scale `1`.",
    "hint": "Large origin offset stretches `R`."
  },
  {
    "id": "perc2_faq_10_sparse_tfidf_speed",
    "question": "Explain how sparse TF-IDF inputs benefit online Perceptrons.",
    "answer": "Only non-zero token entries participate in `sum(w_i * x_i)` and `w += η e x`, making large NLP vocabularies fast.",
    "hint": "Touches active tokens only."
  },
  {
    "id": "perc2_faq_11_signed_inputs_valid",
    "question": "If `x = [-2, 3]` and `w = [1, 1]`, does a negative input coordinate pose any mathematical difficulty?",
    "answer": "None—signed real numbers multiply normally (`1*(-2) + 1*(3) = +1`).",
    "hint": "Full `R^d` signed domain allowed."
  },
  {
    "id": "perc2_faq_12_collinear_redundant",
    "question": "Can two perfectly collinear features (`x_2 = 10 * x_1`) add new classifying geometry to a Perceptron?",
    "answer": "No—`w_1 x_1 + w_2(10 x_1) = (w_1 + 10 w_2) x_1` collapses back onto the exact same 1D direction (`zero new boundary angles`).",
    "hint": "Collinear features are redundant."
  },
  {
    "id": "perc2_faq_13_x0_sign_convention",
    "question": "What does `x_0 = +1` vs `x_0 = -1` change in augmented Perceptron math?",
    "answer": "Only flips the learned sign of `w_0` cleanly (`b = +w_0` vs `b = -w_0`), leaving decision geometry 100% unchanged.",
    "hint": "Convention choice only."
  },
  {
    "id": "perc2_faq_14_binary_quantization",
    "question": "When converting continuous inputs for hardware binary Perceptrons, what preprocessing step was originally used?",
    "answer": "Quantization / binarization into fixed grid indicators (e.g. `> threshold -> 1 else 0`), trading precision for bit speed.",
    "hint": "Discretized bit features."
  },
  {
    "id": "perc2_faq_15_outlier_step_spike",
    "question": "How do outliers in a single input feature distort online Perceptron training?",
    "answer": "One extreme outlier point `x_outlier = 500` causes an enormous `Δw = η * e * 500` jolt, wrecking weights tuned on normal data!",
    "hint": "Clip or `RobustScaler` extreme outliers."
  },
  {
    "id": "perc2_faq_16_minmax_vs_std",
    "question": "Compare `MinMaxScaler([0, 1])` vs `StandardScaler(mean=0, std=1)` for Perceptron training.",
    "answer": "`StandardScaler` centers features around `(0, 0)` (minimizing `R` cleanly!), whereas `[0, 1]` shifts features strictly into the positive quadrant (`slightly larger mean norm`).",
    "hint": "Zero-centering helps minimize `R`."
  },
  {
    "id": "perc2_faq_17_column_commutation",
    "question": "Does permuting the column order of features `(x_1, x_2) -> (x_2, x_1)` alter Perceptron predictions?",
    "answer": "No (once weights follow the exact same column order), because dot product addition commutes cleanly.",
    "hint": "Column permutation commutes."
  },
  {
    "id": "perc2_faq_18_mnist_784_dim",
    "question": "Give the exact dimension of feature space `R^d` for a `28x28` grayscale handwritten digit flattened into one vector.",
    "answer": "`d = 28 * 28 = 784` pixel intensity features.",
    "hint": "Flattened image pixel vector."
  },
  {
    "id": "perc2_faq_19_xor_3d_params",
    "question": "If `x_lift = [x1, x2, x1*x2]` solves `XOR`, how many parameters does the single Perceptron hold in 3D?",
    "answer": "3 feature weights (`w1, w2, w3`) + 1 bias `b` = **`4` parameters**.",
    "hint": "Increases from 3 to 4 parameters."
  },
  {
    "id": "perc2_faq_20_drop_noise_features",
    "question": "Why is **Feature Selection** (`dropping pure noise columns`) helpful before Perceptron training?",
    "answer": "Pure noise columns increase `R` and allow accidental spurious correlations on small finite datasets (`higher overfitting risk`).",
    "hint": "Noise dimensions dilute margin `γ`."
  },
  {
    "id": "perc2_faq_21_real_floats_allowed",
    "question": "True or False: 'Perceptrons require positive integer feature counts (`x_i in N`).'",
    "answer": "**False**—Perceptrons accept arbitrary real numbers (`floats`, negative values, Z-scores).",
    "hint": "Arbitrary floats work cleanly."
  },
  {
    "id": "perc2_faq_22_unit_norm_projection",
    "question": "What is `L2 Normalization` of each sample vector (`x <- x / ||x||_2`) doing geometrically?",
    "answer": "Projects all input vectors strictly onto the **unit hypersphere (`R = 1` exact)**—great for directional text/cosine boundaries, though losing radial magnitude information!",
    "hint": "Forces unit norm `R = 1`."
  },
  {
    "id": "perc2_faq_23_normalize_before_aug",
    "question": "If input vector `x` has unit length (`||x|| = 1`), does every sample have `w_0 = b` unaffected?",
    "answer": "Yes unless `x_0 = 1` was included BEFORE normalizing—never normalize the augmented `1` bias coordinate accidentally!",
    "hint": "Normalize features BEFORE prepending `x_0 = 1`!"
  },
  {
    "id": "perc2_faq_24_dont_scale_x0_const",
    "question": "Wait: What happens if you standardize `[x_1, x_2]` AND standardize the augmented constant `x_0 = 1`?",
    "answer": "`std([1, 1, 1]) = 0` -> division by `0` (`NaN`)!! Always keep bias `1` outside any scaler!",
    "hint": "Critical implementation guard."
  },
  {
    "id": "perc2_faq_25_aug_numeric_check",
    "question": "Check the augmented dot product `[b, w1, w2] · [1, x1, x2]` for `w=[2, -1], b=3, x=[4, 5]`.",
    "answer": "`3*1 + 2*4 + (-1)*5 = 3 + 8 - 5 = 6` — identical to `(2*4 - 1*5) + 3 = 6`!",
    "hint": "Exact algebraic match."
  }
];

export default questions;
