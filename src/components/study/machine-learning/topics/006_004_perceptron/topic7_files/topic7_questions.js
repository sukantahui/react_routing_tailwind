const questions = [
  {
    "id": "perc7_faq_1_rule_formula",
    "question": "State Rosenblatt's Perceptron Learning Rule explicitly for weights `w` and bias `b`.",
    "answer": "`w_new = w_old + η * (y - ŷ) * x` and `b_new = b_old + η * (y - ŷ)`.",
    "hint": "Mistake-scaled input vector step."
  },
  {
    "id": "perc7_faq_2_zero_update_when_correct",
    "question": "Why does ZERO weight update happen whenever `y == ŷ`?",
    "answer": "Prediction error `e = y - ŷ = 0`, multiplying all deltas to zero (`mistake-driven updates only`).",
    "hint": "Leaves satisfactory boundary untouched."
  },
  {
    "id": "perc7_faq_3_delta_z_derivation",
    "question": "Derive the exact change `Δz = z_new - z_old` on misclassified point `x` right after one update.",
    "answer": "`Δz = (w + η e x)·x + (b + η e) - (w·x + b) = η * e * (||x||^2 + 1)`.",
    "hint": "Guaranteed same sign as error `e`!"
  },
  {
    "id": "perc7_faq_4_fn_pulls_up",
    "question": "What happens if `ŷ = 0` while true target is `y = 1` (`False Negative`)?",
    "answer": "Error `e = +1` -> adds `η * x` to `w` and `+η` to `b`, pulling hyperplane & score upward toward Class `1`!",
    "hint": "Pulls `z` upward cleanly."
  },
  {
    "id": "perc7_faq_5_fp_pushes_down",
    "question": "What happens if `ŷ = 1` while true target is `y = 0` (`False Positive`)?",
    "answer": "Error `e = -1` -> subtracts `η * x` from `w` and `-η` from `b`, pushing hyperplane away from `x`!",
    "hint": "Pushes `z` downward cleanly."
  },
  {
    "id": "perc7_faq_6_bipolar_mistake_cond",
    "question": "In Bipolar notation (`y in {-1, +1}`), what single inequality checks whether sample `i` is misclassified?",
    "answer": "`y_i * (w·x_i + b) <= 0` (`opposite signs or exact tie at zero`).",
    "hint": "Signed margin violation test."
  },
  {
    "id": "perc7_faq_7_bipolar_update_clean",
    "question": "Write the simplified update step under Bipolar labels `y_i in {-1, +1}`.",
    "answer": "On mistake (`y_i * z_i <= 0`): **`w <- w + η * y_i * x_i`**, **`b <- b + η * y_i`** (`often taking factor 2 directly inside η`).",
    "hint": "No subtraction needed!"
  },
  {
    "id": "perc7_faq_8_eta_zero_init_invariance",
    "question": "Prove why learning rate `η` has NO effect on accuracy trajectory if initialized strictly at `w = 0, b = 0` (`with fixed sample order`).",
    "answer": "Every intermediate `(w_t, b_t)` equals `η` times the `η=1` parameters (`w_t = η * w_t^(1)`), scaling `z` cleanly by positive constant `η > 0` without flipping ANY prediction sign!",
    "hint": "Scale-invariant from origin."
  },
  {
    "id": "perc7_faq_9_when_eta_matters",
    "question": "Wait: WHEN DOES learning rate `η` change the convergence trajectory?",
    "answer": "Whenever initial weights `w_0` or `b_0` are **non-zero** (`mixing initial ratio vs η steps`), OR in **Pocket/Averaged/L2-regularized** extensions!",
    "hint": "Matters relative to non-zero init or decay."
  },
  {
    "id": "perc7_faq_10_subgradient_equivalence",
    "question": "Why does Rosenblatt's rule resemble Subgradient Descent on hinge-zero Perceptron Loss `max(0, -y*(w·x+b))`?",
    "answer": "Its negative subgradient with respect to `(w, b)` equals `(y*x, y)` whenever `y*(w·x+b) <= 0` and `(0, 0)` otherwise!",
    "hint": "Exact subgradient equivalence."
  },
  {
    "id": "perc7_faq_11_margin_perceptron",
    "question": "What is the **Margin Perceptron** update rule (`threshold > 0`) vs. standard zero-threshold rule?",
    "answer": "Updates even on narrow correct predictions whenever `y_i (w·x_i + b) < tau` (`positive margin τ > 0`), pushing boundaries farther from data like an online SVM!",
    "hint": "Improves test generalization margin."
  },
  {
    "id": "perc7_faq_12_perc_vs_delta_rule",
    "question": "Compare **Perceptron Rule (`y - ŷ`)** vs. **Widrow-Hoff Delta Rule (`y - z`)**.",
    "answer": "Perceptron uses discontinuous discrete error (`stops once linearly separated`); Delta Rule uses continuous linear MSE gradient (`minimizes quadratic error even on overlapping data`).",
    "hint": "Discrete mistake vs smooth MSE."
  },
  {
    "id": "perc7_faq_13_huge_eta_nonzero_init",
    "question": "Suppose `η` is huge (`η = 100`) starting from non-zero `w = [1, 1]`. What happens during Epoch 1?",
    "answer": "First mistake `100 * e * x` dwarfs the initial weights completely, swinging the boundary violently across large regions!",
    "hint": "Overshoots initial priors wildly."
  },
  {
    "id": "perc7_faq_14_tie_zero_update_calc",
    "question": "Check mistake count on `w = [-1, 2], b = 1, x = [3, 1], y = 0, η = 0.5`: what are updated `w, b`?",
    "answer": "`z = -3 + 2 + 1 = 0 >= 0 -> ŷ = 1` (WRONG vs `y=0`, `e=-1`!). `w_new = [-1, 2] - 0.5*[3, 1] = [-2.5, 1.5]`, `b_new = 1 - 0.5 = 0.5`.",
    "hint": "Boundary tie `z=0` triggers mistake!"
  },
  {
    "id": "perc7_faq_15_strict_vs_closed_zero",
    "question": "Notice that edge check above (`z = 0.0` when `y = 0`)! If your code wrote `z > 0` instead of `z >= 0`, what would change?",
    "answer": "Strict `z > 0` makes `z = 0` classify `0`, while `y = 1` at `z = 0` would trigger a mistake (`either way keep one consistent >= 0 rule and test mistakes symmetrically!`).",
    "hint": "Closed `>= 0` vs strict `> 0`."
  },
  {
    "id": "perc7_faq_16_zero_mistakes_halts",
    "question": "Wait: What happens to weights during a pass over a training dataset when **0 mistakes occur in that full epoch**?",
    "answer": "Training **terminates immediately** with exact 100% training accuracy because no subsequent epoch can alter fixed `(w, b)`!",
    "hint": "Fixed point -> converged forever."
  },
  {
    "id": "perc7_faq_17_fixing_b_breaks_a_temp",
    "question": "Could a Perceptron update on point `B` accidentally break an EARLIER solved point `A` temporarily?",
    "answer": "**YES!** Fixing `B` can rotate the plane temporarily over `A` (`fixed cleanly in later epochs`), which is why multi-epoch passes + Novikoff bound are needed!",
    "hint": "Local fix can disturb earlier points temporarily."
  },
  {
    "id": "perc7_faq_18_error_sign_mnemonic",
    "question": "Why is the **sign** of `(y - ŷ)` NEVER `(ŷ - y)`?",
    "answer": "When `y = 1, ŷ = 0`, we want score `z` to **increase**; `(y - ŷ) = +1 > 0` increases `w·x + b`, whereas `(ŷ - y) = -1` pushes `z` the opposite wrong way!",
    "hint": "Verify direction via `z_new - z_old`."
  },
  {
    "id": "perc7_faq_19_sklearn_eta0",
    "question": "In `sklearn.linear_model.Perceptron`, what parameter sets the initial learning rate?",
    "answer": "`eta0` (default `1.0`).",
    "hint": "Scikit-learn uses `eta0`, not `lr`."
  },
  {
    "id": "perc7_faq_20_dup_rows_effect",
    "question": "If every training vector `x_i` is duplicated twice inside the dataset, what happens to the Perceptron update path?",
    "answer": "Identical sample encountered twice back-to-back triggers at most 1 mistake if first fixed (`unless z still wrong after Δz`), slightly changing epoch weights if non-fixed.",
    "hint": "Rarely needs exact duplicates; deduplicate noisy rows."
  },
  {
    "id": "perc7_faq_21_batch_perceptron",
    "question": "Can the Perceptron learning rule be batched (`updating once after summing errors across all n samples`)?",
    "answer": "**Yes (`Batch Perceptron`)**: `w <- w + η * sum_{i in M} (y_i - ŷ_i) x_i`—converges cleanly too on separable data, though slightly slower initially than online updates.",
    "hint": "Online vs Batch updates."
  },
  {
    "id": "perc7_faq_22_update_time_od",
    "question": "What is the time complexity of ONE single Perceptron update step in `d` dimensions?",
    "answer": "**`O(d)`** scalar multiply-adds (`independent of dataset size n!`).",
    "hint": "Ultra-fast `O(d)` online step."
  },
  {
    "id": "perc7_faq_23_sparse_update_speed",
    "question": "What if a Perceptron updates with `w_new = w + η * e * x` on sparse document vectors (`99% zeros`)?",
    "answer": "Touch ONLY indices where `x_j != 0` (`O(active_features)` instead of `O(vocab_size)`).",
    "hint": "Sparse acceleration."
  },
  {
    "id": "perc7_faq_24_learning_principle_english",
    "question": "State **Rosenblatt's Learning Principle** in plain English.",
    "answer": "'Leave weights alone when right; nudge them strictly along failed inputs in the direction of the missed target label.'",
    "hint": "Core intuitive summary."
  },
  {
    "id": "perc7_faq_25_twin_theorems",
    "question": "Which 2 theorems form the twin pillars of classical Perceptron theory?",
    "answer": "**Novikoff's Convergence Theorem (1962)** (`positive guarantee on linearly separable sets`) and **Minsky–Papert XOR Theorem (1969)** (`hard failure proof on non-separable parity`).",
    "hint": "Twin classic guarantees/limits."
  }
];

export default questions;
