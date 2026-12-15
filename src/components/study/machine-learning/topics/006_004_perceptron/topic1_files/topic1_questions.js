const questions = [
  {
    "id": "perc1_faq_1_bio_to_math",
    "question": "Map the 4 main parts of a biological neuron to an artificial neuron.",
    "answer": "Dendrites -> Input `x_i`; Synapses -> Weights `w_i`; Soma -> Summation + Bias `z = w·x + b`; Axon Hillock -> Activation `φ(z)`.",
    "hint": "Biology-to-math mapping."
  },
  {
    "id": "perc1_faq_2_excitatory_vs_inhibitory",
    "question": "What is an **excitatory** weight vs. an **inhibitory** weight?",
    "answer": "Excitatory (`w_i > 0`) increases net potential `z`; inhibitory (`w_i < 0`) reduces `z` (`vetoing firing`).",
    "hint": "Positive aids, negative suppresses."
  },
  {
    "id": "perc1_faq_3_nonlinearity_mandatory",
    "question": "Why is non-linear activation (`φ`) mathematically mandatory when building multi-layer networks?",
    "answer": "Without non-linear `φ`, nested linear transforms collapse algebraically (`W_3(W_2(W_1 x)) = W_eff x`), limiting any depth to a flat linear classifier.",
    "hint": "Collapses without non-linearity."
  },
  {
    "id": "perc1_faq_4_two_steps",
    "question": "Name the two sequential arithmetic steps inside ANY artificial neuron.",
    "answer": "1) Affine pre-activation `z = w^T x + b`; 2) Pointwise activation `a = φ(z)`.",
    "hint": "Affine sum then activation."
  },
  {
    "id": "perc1_faq_5_mcp_mechanics",
    "question": "Wait: how did McCulloch-Pitts (1943) differ mechanically from modern artificial neurons?",
    "answer": "MCP allowed strictly **binary `{0, 1}` signals**, symmetric unit/inhibitory veto wiring, **no bias adaptation**, and zero training algorithm.",
    "hint": "Fixed boolean logic predecessor."
  },
  {
    "id": "perc1_faq_6_zero_weights_ignore",
    "question": "What happens if a neuron receives `w = [0, 0, 0], b = +1`?",
    "answer": "Outputs constant `φ(+1)` independent of all features (`completely ignores input vector x`).",
    "hint": "Zero weights disconnect features."
  },
  {
    "id": "perc1_faq_7_all_or_none_spike",
    "question": "In a biological neuron, what does 'all-or-none spike firing' resemble mathematically?",
    "answer": "The discontinuous **Heaviside Step Activation** (`fires 1 once membrane voltage passes threshold, else 0`).",
    "hint": "Threshold spike trigger."
  },
  {
    "id": "perc1_faq_8_relu_vs_step",
    "question": "Why do modern hidden layers prefer `ReLU(z) = max(0, z)` over step functions during neural network training?",
    "answer": "Step activation has **zero derivative everywhere (`except infinity at 0`)**, starving gradient backpropagation; `ReLU` provides constant gradient `1` for positive `z`!",
    "hint": "Differentiable gradient propagation."
  },
  {
    "id": "perc1_faq_9_veto_inequality",
    "question": "If `x = [1, 1]` and we want `x2 = 1` to veto `x1 = 1`, what constraint links `w1, w2, b`?",
    "answer": "`w1 + b >= 0` (`fires when x2=0`) AND `w1 + w2 + b < 0` (`silenced when x2=1`).",
    "hint": "Algebraic veto inequality."
  },
  {
    "id": "perc1_faq_10_hebbian_vs_perc",
    "question": "How does **Hebbian learning** ('cells that fire together wire together') differ from supervised Perceptron learning?",
    "answer": "Hebbian learning is **unsupervised correlation** (`Δw ~ x * y_hat`), while Perceptron learning is **supervised mistake-driven error correction** (`Δw ~ (y - y_hat) * x`).",
    "hint": "Correlation vs error correction."
  },
  {
    "id": "perc1_faq_11_preact_vs_act",
    "question": "Define **pre-activation** vs. **activation** explicitly.",
    "answer": "Pre-activation `z = w·x + b` (unbounded real scalar); Activation `a = φ(z)` (thresholded or squashed neuron output).",
    "hint": "Before vs after `φ`."
  },
  {
    "id": "perc1_faq_12_dead_neuron",
    "question": "When a neuron fires identically across ALL samples (`always 1` or `always 0`), what problem occurs in ReLU/Sigmoid networks?",
    "answer": "Called a **dead ReLU** (`z <= 0` always -> zero gradient forever) or **saturated sigmoid** (`gradient ~ 0`).",
    "hint": "Gradient starvation problem."
  },
  {
    "id": "perc1_faq_13_stateless_neuron",
    "question": "Does a single artificial neuron have internal temporal memory across distinct input samples?",
    "answer": "**No**—a feedforward neuron is **stateless** (`output depends solely on current input x`), unlike Recurrent (RNN/LSTM) neurons.",
    "hint": "Stateless feedforward map."
  },
  {
    "id": "perc1_faq_14_one_scalar_output",
    "question": "How many outputs does a single artificial neuron produce per input vector `x`?",
    "answer": "Strictly **one scalar** `a = φ(w·x + b)`. Multiple outputs require a **layer** of multiple parallel neurons.",
    "hint": "One neuron = one scalar output."
  },
  {
    "id": "perc1_faq_15_layer_param_count",
    "question": "Give the exact parameter count for a hidden layer of `64` artificial neurons receiving `100`-dimensional inputs.",
    "answer": "`64 * 100` weights + `64` biases = **`6,464` parameters**.",
    "hint": "Per-neuron `(d + 1) * neurons`."
  },
  {
    "id": "perc1_faq_16_bio_backprop_gap",
    "question": "Why do biological neurons NOT use standard backpropagation literally?",
    "answer": "Two major objections: synapses are unidirectional (`lacking exact transpose backward wiring`) and real brains fire discrete timing spikes rather than synchronous float sweeps.",
    "hint": "Weight transport & timing spike gap."
  },
  {
    "id": "perc1_faq_17_scale_w_and_b_both",
    "question": "If every weight in `w` doubles (`2w`) while `b` halves (`0.5b`), does a step neuron keep the exact same boundary?",
    "answer": "**No!** Multiplying `w` by `2` without scaling `b` by `2` shifts the separating plane closer to the origin (`-b / ||w||` shrinks by 4x!).",
    "hint": "Scale BOTH `w` and `b` together cleanly."
  },
  {
    "id": "perc1_faq_18_z_dimensionless",
    "question": "What physical signal unit does the net input `z` carry if all features `x_i` are Z-standardized?",
    "answer": "Pure dimensionless weighted Z-score distance orthogonal to the hyperplane scaled by `||w||`.",
    "hint": "Dimensionless scaled margin score."
  },
  {
    "id": "perc1_faq_19_negative_inputs_ok",
    "question": "Can an artificial neuron accept negative input values (`x_i < 0`)?",
    "answer": "Yes—Perceptrons accept arbitrary real vectors `x in R^d` (positive, zero, or negative).",
    "hint": "Supports real vectors cleanly."
  },
  {
    "id": "perc1_faq_20_vectorized_forward",
    "question": "In vector-matrix form for a batch `X` of `m` samples `(m x d)`, how do `m` neuron outputs compute in one call?",
    "answer": "`z = X @ w + b`, then `a = phi(z)`—computing all `m` predictions cleanly via vectorized BLAS dot products.",
    "hint": "Vectorized forward pass."
  },
  {
    "id": "perc1_faq_21_homogeneous_x0",
    "question": "Why is the bias parameter often drawn visually as an extra constant input line fixed at `x_0 = +1`?",
    "answer": "Because `w_0 * 1 + w_1 x_1 + ... + w_d x_d` unifies `b` cleanly inside one homogeneous vector dot product `w_aug · x_aug`.",
    "hint": "Unifies weights + bias into dot product."
  },
  {
    "id": "perc1_faq_22_sigmoid_logreg",
    "question": "What happens when a single artificial neuron uses Sigmoid activation `1 / (1 + e^-z)`?",
    "answer": "Transforms into **Logistic Regression**—smoothly converting linear score `z` into probability inside `(0, 1)`.",
    "hint": "Sigmoid turns neuron into log-odds classifier."
  },
  {
    "id": "perc1_faq_23_relu_single_vs_multi",
    "question": "True or False: 'A single artificial neuron with ReLU activation can learn curved boundaries.'",
    "answer": "**False**—`ReLU(w·x + b)` only bends at `w·x + b = 0` (`one flat half-plane`)! Bending closed polygons requires **combining multiple hidden ReLU neurons**.",
    "hint": "Combining multiple cuts creates curves."
  },
  {
    "id": "perc1_faq_24_confounding_inhibitor",
    "question": "Which neuron role suppresses output when a rare confounding feature appears?",
    "answer": "An **inhibitory weight** (`large negative w_j < 0`).",
    "hint": "Negative coefficient acts as inhibitor."
  },
  {
    "id": "perc1_faq_25_perc_to_dnn",
    "question": "Summarize the design insight linking Perceptron to Deep Neural Networks.",
    "answer": "Each layer extracts `m` weighted linear views followed by non-linear `φ`, allowing deeper layers to compose previous boundaries into arbitrary curves.",
    "hint": "Composition of linear cuts builds rich abstractions."
  }
];

export default questions;
