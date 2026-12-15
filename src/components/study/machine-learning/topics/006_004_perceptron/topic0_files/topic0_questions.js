const questions = [
  {
    "id": "perc0_faq_1_rosenblatt_1957",
    "question": "Who invented the Perceptron and in what year?",
    "answer": "**Frank Rosenblatt** introduced the Perceptron in **1957** (`Mark I Perceptron hardware 1958-60`).",
    "hint": "Pioneer of trainable neural units."
  },
  {
    "id": "perc0_faq_2_perc_eq",
    "question": "Write the exact mathematical prediction equation of a binary Perceptron.",
    "answer": "`z = w^T x + b`; output `y_hat = 1` if `z >= 0` else `0` (or `+1` vs `-1` in bipolar sign convention).",
    "hint": "Affine score then step function."
  },
  {
    "id": "perc0_faq_3_vs_mcp",
    "question": "How does the Perceptron improve over the 1943 McCulloch-Pitts neuron?",
    "answer": "Allows **real-valued weighted inputs** and adds an **iterative mistake-driven learning algorithm** that adjusts weights automatically from data.",
    "hint": "Trainable continuous weights + learning rule."
  },
  {
    "id": "perc0_faq_4_hyperplane_dim",
    "question": "What geometric shape does the equation `w^T x + b = 0` represent in `R^d`?",
    "answer": "A flat `(d - 1)`-dimensional **hyperplane** (line in 2D, plane in 3D).",
    "hint": "Linear boundary splitting `R^d`."
  },
  {
    "id": "perc0_faq_5_binary_only",
    "question": "Can a single Perceptron classify **three** distinct classes natively without modification?",
    "answer": "No—a single Perceptron outputs binary `{0, 1}`; multiclass classification requires multiple Perceptrons (`One-vs-Rest`) or a `Softmax` output layer.",
    "hint": "Single unit = binary 2-class only."
  },
  {
    "id": "perc0_faq_6_xor_vs_and",
    "question": "Why does a single Perceptron compute `AND`, `OR`, and `NAND` effortlessly yet fail `XOR`?",
    "answer": "`AND`, `OR`, and `NAND` let one line isolate positive vs. negative corners; `XOR` puts positives `(0,1),(1,0)` diagonally opposite negatives `(0,0),(1,1)`.",
    "hint": "Diagonal parity resists any straight line."
  },
  {
    "id": "perc0_faq_7_theta_to_bias",
    "question": "Rewrite `sum(w_i * x_i) >= theta` into bias form `sum(w_i * x_i) + b >= 0`.",
    "answer": "Simply set **`b = -theta`**.",
    "hint": "Negative threshold becomes additive bias."
  },
  {
    "id": "perc0_faq_8_no_probs",
    "question": "Does a Perceptron output calibrated probabilities like `0.83`?",
    "answer": "**No**—its hard step activation produces discrete values `{0, 1}` (or `{-1, +1}`), carrying zero smooth probabilistic score.",
    "hint": "Switch to Logistic Regression / Sigmoid for probabilities."
  },
  {
    "id": "perc0_faq_9_pos_scale_invariant",
    "question": "Wait: What happens to predictions if ALL weights `[w_1, w_2, ..., w_d, b]` are multiplied by `10`?",
    "answer": "Nothing changes at all (`10*(w·x + b) >= 0` holds iff `w·x + b >= 0`), proving step predictions are **positive scale-invariant**!",
    "hint": "Positive scaling leaves boundary identical."
  },
  {
    "id": "perc0_faq_10_neg_flip_halfspace",
    "question": "What happens if weights and bias are multiplied by `-1`?",
    "answer": "The boundary stays in place while the predicted positive/negative **half-spaces flip cleanly (`0 <-> 1`)**.",
    "hint": "Negative sign reverses half-space side."
  },
  {
    "id": "perc0_faq_11_perceptron_loss",
    "question": "In scikit-learn (`sklearn.linear_model.Perceptron`), what loss function does it conceptually minimize?",
    "answer": "Hinge-like zero-threshold **Perceptron loss `max(0, -y_i * (w·x_i + b))`** using stochastic updates on misclassified samples.",
    "hint": "Zero loss when correctly classified."
  },
  {
    "id": "perc0_faq_12_perc_vs_logreg",
    "question": "Compare `Perceptron` vs. `LogisticRegression` qualitatively.",
    "answer": "Perceptron uses **hard step + error updates** (stops on first error-free line); Logistic Regression uses **sigmoid + cross-entropy** (converges asymptotically using all samples, outputting calibrated probabilities).",
    "hint": "Hard step vs smooth log-odds."
  },
  {
    "id": "perc0_faq_13_novikoff_1962",
    "question": "What is `Novikoff's Convergence Theorem (1962)` in simple words?",
    "answer": "If data is strictly linearly separable with margin `gamma > 0` inside sphere radius `R`, Perceptron converges in **at most `(R / gamma)^2` mistake updates**.",
    "hint": "Finite guaranteed stopping if separable."
  },
  {
    "id": "perc0_faq_14_not_max_margin",
    "question": "Does Rosenblatt's Perceptron guarantee finding the **maximum-margin** line like SVM?",
    "answer": "**No!** Training halts immediately once zero training mistakes remain—meaning the final boundary can pass dangerously close to one class (`sensitive to sample order`).",
    "hint": "Stops on any separating line, not widest margin."
  },
  {
    "id": "perc0_faq_15_bias_at_origin",
    "question": "Why is the bias term `b` mandatory to learn `AND` or `OR` gates from `(0,0)`?",
    "answer": "Without `b` (`b = 0`), every line MUST pass through origin `(0, 0)`, giving fixed `z(0,0) = 0 -> 1`, which violates `AND(0,0)=0` and `OR(0,0)=0`!",
    "hint": "Without `b`, origin always fires identically."
  },
  {
    "id": "perc0_faq_16_d_plus_1_params",
    "question": "How many weights + biases does a single Perceptron taking `d = 12` tabular features hold?",
    "answer": "`12` feature weights + `1` scalar bias = **`13` learnable parameters**.",
    "hint": "`d + 1` total parameters."
  },
  {
    "id": "perc0_faq_17_perc_vs_mlp",
    "question": "Explain the difference between a Perceptron (`single layer`) and an `MLP` (`Multilayer Perceptron`).",
    "answer": "An `MLP` stacks one or more **hidden layers with non-linear activations** (`ReLU`, `tanh`, `sigmoid`), enabling curved decision boundaries and solving `XOR`.",
    "hint": "Hidden layers + nonlinearity solve arbitrary curves."
  },
  {
    "id": "perc0_faq_18_online_learning",
    "question": "Why is Perceptron learning called **online / stochastic** by default?",
    "answer": "Weights adjust **sample-by-sample immediately** whenever a point misclassifies, rather than averaging errors across the entire batch first.",
    "hint": "Updates immediately on single mistake."
  },
  {
    "id": "perc0_faq_19_zero_vec_updates_bias_only",
    "question": "If `x = [0, 0, ..., 0]` misclassifies (`e != 0`), do feature weights `w_i` change?",
    "answer": "**No!** Because `Δw_i = η * e * x_i = η * e * 0 = 0`, **ONLY the bias `b` changes** (`Δb = η * e`)!",
    "hint": "Origin feature vector updates bias only."
  },
  {
    "id": "perc0_faq_20_minsky_papert_1969",
    "question": "What book by Minsky & Papert (1969) famously analyzed Perceptron limits?",
    "answer": "*Perceptrons: An Introduction to Computational Geometry*—mathematically proving single-layer perceptrons cannot learn non-linear parity (`XOR`).",
    "hint": "Historically triggered the first AI winter before MLP revival."
  },
  {
    "id": "perc0_faq_21_nor_gate_weights",
    "question": "Give a valid `(w1, w2, b)` tuple realizing the binary `NOR` gate `(0,0)->1, others->0`.",
    "answer": "`w = [-1, -1], b = +0.5` (`(0,0)->0.5>=0->1`, while `(0,1),(1,0)->-0.5<0->0`, `(1,1)->-1.5<0->0`).",
    "hint": "Negative weights + small positive bias."
  },
  {
    "id": "perc0_faq_22_and_not_gate",
    "question": "Give a valid `(w1, w2, b)` tuple realizing `x1 AND NOT x2` (`only (1,0)->1`).",
    "answer": "`w = [+1, -1], b = -0.5` (`(1,0)->+0.5>=0->1`; all other pairs `<= -0.5 -> 0`).",
    "hint": "Excitatory `w1`, inhibitory `w2`."
  },
  {
    "id": "perc0_faq_23_bipolar_formulation",
    "question": "Does scaling all training labels cleanly from `{0, 1}` to `{-1, +1}` work identically with adjusted error formula?",
    "answer": "Yes! In `{-1, +1}` notation, mistake occurs iff `y_i * (w·x_i + b) <= 0`, updating `w += η * y_i * x_i`.",
    "hint": "Compact signed margin notation."
  },
  {
    "id": "perc0_faq_24_scale_training_stability",
    "question": "Why does standardizing features matter even though positive scaling of weights doesn't move an already-solved plane?",
    "answer": "During training, an unscaled huge column (`10,000`) dominates step vector updates `η * e * x`, causing violent weight oscillations along tiny axes!",
    "hint": "Prevents huge columns overwhelming learning steps."
  },
  {
    "id": "perc0_faq_25_on_plane_convention",
    "question": "Summarize what a Perceptron predicts right ON the decision plane (`w·x + b == 0`).",
    "answer": "Follows step boundary convention cleanly: typically `>= 0 -> +1` (`or 0/ambiguity`). Note strictly `z = 0` points lie flush on the threshold boundary!",
    "hint": "On-plane tie follows step sign convention."
  }
];

export default questions;
