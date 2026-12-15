const questions = [
  {
    "id": "perc11_faq_1_five_limitations",
    "question": "List the **5 primary limitations** of a canonical single-layer Perceptron.",
    "answer": "1) Strictly linear boundaries (`fails XOR/rings`); 2) Never converges on overlapping noise; 3) Not max-margin; 4) Zero step derivative blocks deep backprop; 5) Hard outputs lack probabilities.",
    "hint": "Core checklist of weaknesses."
  },
  {
    "id": "perc11_faq_2_minsky_xor_proof",
    "question": "Why did Minsky & Papert's 1969 *Perceptrons* book prove `XOR` impossible for a single linear threshold unit?",
    "answer": "Four corner constraints `z(0,0)<0`, `z(0,1)>=0`, `z(1,0)>=0`, `z(1,1)<0` are algebraically inconsistent (`adding middle constraints contradicts corners!`).",
    "hint": "Algebraic system contradiction."
  },
  {
    "id": "perc11_faq_3_mlp_or_nand_and",
    "question": "How does a **2-Layer Perceptron (1 Hidden Layer)** solve `XOR` cleanly with exact threshold gates?",
    "answer": "`h_1 = OR(x_1, x_2)`, `h_2 = NAND(x_1, x_2)`, then `output = AND(h_1, h_2)` achieves `100%` (`[0, 1, 1, 0]`)!",
    "hint": "Two hidden cuts + output intersection."
  },
  {
    "id": "perc11_faq_4_min_2_hidden_xor",
    "question": "Wait: How many hidden Perceptrons are MINIMALLY needed in Layer 1 to separate `2D XOR` (`with 1 output Perceptron`)?",
    "answer": "**`2` hidden neurons** (`OR` & `NAND`, or `x_1 AND NOT x_2` & `x_2 AND NOT x_1` fed into output `OR`).",
    "hint": "Minimal 2 hidden + 1 output = 3 units."
  },
  {
    "id": "perc11_faq_5_linear_2layer_still_fails",
    "question": "Does stacking **2 layers WITHOUT nonlinear activation (`φ(z) = z`)** fix XOR?",
    "answer": "**Never!** Composition of linear maps equals ONE linear map (`z = W_eff x + b_eff`), staying trapped at `<= 75%`!",
    "hint": "Linear hidden layer achieves nothing extra."
  },
  {
    "id": "perc11_faq_6_label_noise_oscillation",
    "question": "What happens if a training dataset contains even **1% overlapping label noise** (`1 noisy mislabeled sample inside opposite cluster`)?",
    "answer": "Vanilla Perceptron updates cycle indefinitely (`epoch_errors` never drops to `0`), potentially ending on a degraded line unless `max_iter` + **Pocket/Averaged** are used.",
    "hint": "Unbounded cycling hazard."
  },
  {
    "id": "perc11_faq_7_logreg_handles_overlap",
    "question": "Why can **Logistic Regression** handle noisy overlapping data cleanly while standard Perceptron bounces?",
    "answer": "Logistic Regression optimizes **smooth convex Cross-Entropy Loss**, weighting uncertain boundary points gracefully until gradient vanishes globally.",
    "hint": "Smooth convex loss stability."
  },
  {
    "id": "perc11_faq_8_svm_beats_thin_margin",
    "question": "Why does **Linear SVM** beat vanilla Perceptron when margin between two separable classes is thin?",
    "answer": "Perceptron stops at any arbitrary `0`-error cut; SVM finds the unique **maximum-margin** center cut maximizing robustness on unseen shifted points!",
    "hint": "Max-margin safety margin."
  },
  {
    "id": "perc11_faq_9_zero_deriv_bottleneck",
    "question": "Explain the **Zero-Derivative Bottleneck** of Heaviside Step inside multi-layer networks.",
    "answer": "`d/dz Step(z) = 0` almost everywhere (`ignoring isolated jump at 0`), causing backpropagation error signals multiplied by `0` to vanish before reaching Layer 1!",
    "hint": "Starves hidden layer gradients."
  },
  {
    "id": "perc11_faq_10_backprop_1986",
    "question": "How did **Rumelhart, Hinton & Williams (1986)** break that impasse cleanly?",
    "answer": "Replaced discontinuous steps with smooth **Sigmoid (`φ'(z) > 0`)** and applied systematic **Backpropagation (chain rule)** across hidden layers.",
    "hint": "Differentiable backprop breakthrough."
  },
  {
    "id": "perc11_faq_11_no_native_probs",
    "question": "Can a single Perceptron emit probability estimates `P(y=1 | x)` cleanly out of the box?",
    "answer": "**No**—it only yields discrete labels (`{0, 1}`) and unscaled logits (`w·x + b`); requires `CalibratedClassifierCV` or Logistic Regression.",
    "hint": "Lacks native probabilistic calibration."
  },
  {
    "id": "perc11_faq_12_radial_lift_workaround",
    "question": "Suppose you want to solve concentric circles `(r = 1 vs r = 3)` WITHOUT using a multi-layer MLP. How can a single Perceptron STILL solve it?",
    "answer": "Engineers feed engineered nonlinear radial features **`[x_1^2, x_2^2]`** (`r^2`), converting the circular boundary into a straight line `x_1^2 + x_2^2 - 4 = 0`!",
    "hint": "Explicit kernel/feature lift workaround."
  },
  {
    "id": "perc11_faq_13_uat_vs_1layer",
    "question": "Contrast **Universal Approximation Theorem (Cybenko / Hornik)** vs. Single-Layer Perceptron capacity.",
    "answer": "Single Perceptron draws **1 flat hyperplane only**; an MLP with **1 sufficiently wide hidden nonlinear layer** can approximate ANY continuous function on bounded domains arbitrarily closely!",
    "hint": "Finite linear cut vs universal approximator."
  },
  {
    "id": "perc11_faq_14_averaged_cures_jitter",
    "question": "What does **Averaged Perceptron** do to cure late-epoch overfitting/jitter?",
    "answer": "Predicts using time-averaged `(w_avg, b_avg)` accumulated across all seen steps, acting effectively as implicit margin regularization!",
    "hint": "Dampens noisy late oscillations."
  },
  {
    "id": "perc11_faq_15_sklearn_max_iter_1000",
    "question": "In scikit-learn, why does `Perceptron()` have `max_iter=1000` by default instead of running until convergence?",
    "answer": "Guarantees termination within `1000` epochs on non-separable real-world data instead of infinite hangs.",
    "hint": "Built-in safety timeout."
  },
  {
    "id": "perc11_faq_16_hidden_coords_untangled",
    "question": "Look at `X_xor` mapped into `(h_OR, h_NAND)`: what coordinates do `(0,0)`, `(0,1)`, `(1,0)`, and `(1,1)` map onto?",
    "answer": "`(0,0)->(0,1)`, `(0,1)->(1,1)`, `(1,0)->(1,1)`, `(1,1)->(1,0)`! Notice `(1,1)` (`true XOR`) now sits strictly separated cleanly at top-right corner!",
    "hint": "Hidden mapping untangles diagonal cross."
  },
  {
    "id": "perc11_faq_17_striped_bands_need_2",
    "question": "Can a single Perceptron classify **3 non-parallel striped bands (`0 - 1 - 0`)** in 2D?",
    "answer": "**No**—even though stripes have straight parallel boundaries, enclosing the middle band (`Class 1`) requires **2 opposing parallel cuts** (`2 hidden Perceptrons`).",
    "hint": "Double-sided band needs 2 cuts."
  },
  {
    "id": "perc11_faq_18_not_for_regression",
    "question": "Why isn't standard Perceptron directly ideal for **regression** (`predicting continuous temperatures`)?",
    "answer": "Step thresholding discards continuous numerical scale entirely (`quantizing everything to 0 or 1`).",
    "hint": "Step destroys continuous outputs."
  },
  {
    "id": "perc11_faq_19_tree_vs_perc_xor",
    "question": "Compare **Single-Layer Perceptron** vs. **Decision Tree** on **XOR**.",
    "answer": "Decision Tree of **depth 2** splits axis `x_1`, then splits `x_2` inside each branch (`solves XOR easily in 2 axis splits!`), whereas 1 Perceptron fails XOR completely!",
    "hint": "Axis trees split XOR naturally in depth 2."
  },
  {
    "id": "perc11_faq_20_perc_beats_tree_diagonal",
    "question": "Wait: Conversely, how does **Single Perceptron** beat a shallow **Decision Tree** on simple `x_1 + x_2 >= 1` diagonal separation?",
    "answer": "Perceptron cuts diagonals smoothly with **1 oblique line (`3 parameters`)**, whereas a decision tree builds awkward **axis-aligned staircases** needing dozens of nodes!",
    "hint": "Oblique line vs axis staircase."
  },
  {
    "id": "perc11_faq_21_imbalanced_class_weight",
    "question": "Why does **Unbalanced Class Prior** (`99% negative vs 1% positive`) challenge simple online Perceptrons without weighting?",
    "answer": "Online error steps can skew bias toward negative `Class 0`, ignoring rare positives unless `class_weight='balanced'` adjusts mistake penalties!",
    "hint": "Use `class_weight='balanced'` on skewed sets."
  },
  {
    "id": "perc11_faq_22_kernel_perceptron",
    "question": "Can `Kernel Perceptron` (`dual representation w = sum alpha_i y_i phi(x_i)`) handle XOR without writing an MLP?",
    "answer": "**Yes!** Using a **quadratic/RBF Kernel** lets dual Perceptron implicitly operate in lifted feature space (`like Kernel SVM`), solving XOR cleanly!",
    "hint": "Dual kernelized Perceptron trick."
  },
  {
    "id": "perc11_faq_23_relu_beats_sigmoid_deep",
    "question": "Why did gradient-based modern neural networks standardize on `ReLU` rather than staying on `Sigmoid` (`as used in 1986`)?",
    "answer": "`Sigmoid` derivatives stay tiny (`<= 0.25`) causing vanishing gradients across 10+ layers; `ReLU` keeps exact unit slope `1.0` across positive region!",
    "hint": "Solves deep vanishing gradients."
  },
  {
    "id": "perc11_faq_24_cv_gap_test",
    "question": "In a noisy real-world tabular task, which single quick test confirms whether your data needs a nonlinear upgrade (`MLP / GBDT`) over `Perceptron`?",
    "answer": "Compare **Linear (`LogReg / LinearSVC`)** vs **Non-linear (`MLP / RandomForest`)** CV scores: a huge validation accuracy gap signals non-linear boundaries!",
    "hint": "Empirical linear-vs-nonlinear benchmark."
  },
  {
    "id": "perc11_faq_25_limitations_explain_dl",
    "question": "Summarize why learning the limitations of Rosenblatt's Perceptron is essential to understanding Deep Learning.",
    "answer": "Understanding why 1 flat hyperplane fails XOR and 0-slope steps fail chain-rule gradients explains **literally why Hidden Layers AND Smooth Activations (`ReLU`) exist**!",
    "hint": "Limitations explain modern DL architecture."
  }
];

export default questions;
