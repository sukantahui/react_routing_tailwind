const questions = [
  {
    "id": "dl2_faq_1_single_neuron_eq",
    "question": "Define the exact computation of a single artificial neuron inside layer `l`.",
    "answer": "Weighted affine sum `z = w^T x + b` followed by element-wise non-linear activation **`a = phi(z)`**.",
    "hint": "Dot sum + bias + activation."
  },
  {
    "id": "dl2_faq_2_why_hidden_layers_needed",
    "question": "Why are **Hidden Layers** between inputs & outputs strictly necessary for complex patterns (`e.g. XOR, spirals`)?",
    "answer": "Each hidden neuron cuts a separate half-space (`feature detector`), letting deeper layers combine multiple cuts cleanly into closed curves & pockets!",
    "hint": "Hierarchical feature combinations."
  },
  {
    "id": "dl2_faq_3_calc_params_8906",
    "question": "Calculate exact total trainable parameters (`weights + biases`) for dense **`Input(128) -> Hidden(64) -> Output(10)`**.",
    "answer": "`(128 * 64 + 64) + (64 * 10 + 10) = 8,256 + 650 =` **`8,906` parameters**!",
    "hint": "(D_in * D_out) + D_out per layer."
  },
  {
    "id": "dl2_faq_4_symmetry_trap_zero_weights",
    "question": "Explain **Symmetry Breaking** and why initializing ALL hidden weights **`W = 0.0`** destroys training.",
    "answer": "Identical `0` weights give every neuron inside a layer exact identical outputs & gradients forever (`making 1000 neurons learn no better than 1 neuron!`). Random init breaks symmetry!",
    "hint": "Random init lets neurons specialize differently."
  },
  {
    "id": "dl2_faq_5_backprop_plain_words",
    "question": "Explain **Backpropagation** concisely without mysterious jargon.",
    "answer": "**Reverse-mode Chain Rule** passing scalar loss error derivatives backward from outputs toward inputs so every layer knows `∂Loss / ∂W_l` cleanly in one pass!",
    "hint": "Chain rule gradients backward through graph."
  },
  {
    "id": "dl2_faq_6_backprop_matrix_eqs",
    "question": "Write the exact vectorized backward equations for layer `l`: given **`dZ_{l+1}`** and cached **`A_{l-1}`**.",
    "answer": "`dZ_l = (dZ_{l+1} @ W_{l+1}^T) * phi'(Z_l)` and `dW_l = A_{l-1}^T @ dZ_l` (`db_l = sum(dZ_l, axis=0)`).",
    "hint": "Exact backprop matrix pair."
  },
  {
    "id": "dl2_faq_7_why_cache_activations",
    "question": "Why MUST the forward pass cache intermediate **`Z^(l)`** and **`A^(l)`** tensors (`driving up GPU VRAM usage`)?",
    "answer": "Because calculating `dW_l = A^(l-1)^T @ dZ_l` and `phi'(Z^(l))` cleanly during backward pass relies directly on those saved layer outputs!",
    "hint": "Needed during backward chain rule."
  },
  {
    "id": "dl2_faq_8_he_vs_xavier_init",
    "question": "What is **He Initialization** vs **Xavier/Glorot Initialization**?",
    "answer": "`Xavier` (`sqrt(1 / D_in)`) preserves signal variance for symmetric **`Tanh / Sigmoid`**; `He` (`sqrt(2 / D_in)`) adds `2x` factor compensating for **ReLU** zeroing half of negative activations!",
    "hint": "Matched variance scaling per activation."
  },
  {
    "id": "dl2_faq_9_finite_diff_grad_check",
    "question": "How do you verify mathematically whether custom manual Backpropagation code has zero bugs (`Topic 2 Lab`)?",
    "answer": "Run **Central Finite-Difference Gradient Check**: `(L(w+e) - L(w-e)) / (2*e)` (`e = 1e-5`), asserting relative error **`< 1e-6`** across every parameter!",
    "hint": "Compare numerical vs analytic slope."
  },
  {
    "id": "dl2_faq_10_uat_scope_limits",
    "question": "State the **Universal Approximation Theorem** carefully—what does it guarantee vs what does it NOT guarantee?",
    "answer": "Guarantees one wide enough non-linear hidden layer *can represent* continuous functions on compact sets—yet does **NOT** guarantee small parameter count or easy optimization without **depth**!",
    "hint": "Representability vs practical trainability."
  },
  {
    "id": "dl2_faq_11_sigmoid_vs_softmax_heads",
    "question": "Why is **Binary Output** paired with **Sigmoid + Binary Cross-Entropy** while **Multi-Class Output (`K > 2`)** uses **Softmax + Categorical Cross-Entropy**?",
    "answer": "Sigmoid handles 1 independent Bernoulli odds (`0..1`); Softmax normalizes `K` logits jointly cleanly to sum to **`1.0`** (`probabilities across K mutually exclusive choices`).",
    "hint": "Bernoulli vs Multinomial output heads."
  },
  {
    "id": "dl2_faq_12_regression_linear_head",
    "question": "Compare **Regression Neural Output (`1` continuous number)** vs **Classification Output**.",
    "answer": "Regression uses a **pure linear (`un-activated`) final node `w^T h + b`** paired with MSE/Huber loss (`NEVER stick ReLU or Sigmoid on unbounded continuous targets!`).",
    "hint": "Unbounded linear output head for regression."
  },
  {
    "id": "dl2_faq_13_no_relu_on_neg_regression",
    "question": "What happens if you accidentally put **`ReLU`** on the output node predicting house temperatures ranging `[-20C, +40C]`?",
    "answer": "Every negative temperature output gets clamped cleanly to **`0.0`** with zero gradient (`impossible to ever predict < 0`!).",
    "hint": "Output ReLU kills negative predictions."
  },
  {
    "id": "dl2_faq_14_epoch_batch_step_1000",
    "question": "Define **Epoch**, **Batch Size (`B`)**, and **Iteration (`Step`)** on `N = 1,000` training samples with `Batch Size = 100`.",
    "answer": "1 **Epoch** = 1 full pass through all 1,000 rows (`= 10 Iterations/Steps` updating weights over batches of `B = 100` samples!).",
    "hint": "N / Batch = Steps per epoch."
  },
  {
    "id": "dl2_faq_15_why_mini_batches",
    "question": "Why do frameworks run **Mini-Batch Gradient Descent** (`B = 32..512`) instead of pure **Full-Batch (`B = N`)** or **1-Sample (`B = 1`)**?",
    "answer": "Full-batch (`B=N`) stalls slow & ignores noisy escape; `B=1` wastes vectorized GPU matrix math (`GEMM`). Mini-batches saturate GPU cores while preserving beneficial gradient noise!",
    "hint": "GPU parallelism + healthy stochasticity."
  },
  {
    "id": "dl2_faq_16_why_mlp_fails_large_images",
    "question": "Why does applying a plain **Dense MLP** directly to raw `1000 x 1000` (`3M`-pixel) RGB photos fail horribly?",
    "answer": "First dense hidden layer of just `1,000` neurons requires **`3 Billion` weights**, exploding memory immediately AND breaking whenever an object shifts 1 pixel right!",
    "hint": "Parameter explosion + zero translation equivariance."
  },
  {
    "id": "dl2_faq_17_3_specialized_architectures",
    "question": "Name the **3 major Neural Network architectures** solving spatial, sequential, and relational inductive biases.",
    "answer": "**CNNs (`Convolutional`)** for spatial pixels; **Transformers (`Self-Attention`)** & **RNNs** for ordered text/sequences; **GNNs (`Graph Neural Nets`)** for relational graphs!",
    "hint": "Match architecture to data structure."
  },
  {
    "id": "dl2_faq_18_vanishing_gradient_sigmoid",
    "question": "What is the **Vanishing Gradient Problem** across 15 stacked Sigmoid layers?",
    "answer": "Sigmoid's maximum slope equals **`0.25`** (`even smaller near tails!`); multiplying `0.25^15 ≈ 10^-9` crushes gradients to zero before reaching Layer 1 (`fixed by ReLU + ResNet skips!`).",
    "hint": "Derivative < 1 decays exponentially with depth."
  },
  {
    "id": "dl2_faq_19_exploding_gradient_clip",
    "question": "What is the **Exploding Gradient Problem** and its fast practical safeguard?",
    "answer": "Repeated multiplication by weight norms `> 1.0` amplifies backward gradients toward `NaN` (`common in long RNNs`)—cured immediately via **Gradient Clipping (`clip_grad_norm`)**!",
    "hint": "Clip norm guards against explosion."
  },
  {
    "id": "dl2_faq_20_perceptron_vs_modern_neuron",
    "question": "Compare **Perceptron (`Module 006_004`)** directly with a **Modern Hidden Neuron (`ReLU / Sigmoid`)**.",
    "answer": "Classical Perceptron used a flat discontinuous Step threshold (`0` derivative everywhere -> broke multi-layer learning); smooth ReLU/Sigmoid keeps non-zero derivatives enabling **Backpropagation**!",
    "hint": "Step cutoff -> smooth differentiable gate."
  },
  {
    "id": "dl2_faq_21_why_relu_wins_hidden",
    "question": "Why is **`ReLU(z) = max(0, z)`** vastly faster & cleaner than `Sigmoid` inside hidden layers (`though non-differentiable right at exact 0`)?",
    "answer": "Gradient is identically **`1.0` for all active positive `z > 0`** (`zero saturation decay!`), cheap comparison vs costly `exp()`, and creates natural hidden activation sparsity!",
    "hint": "Non-saturating + cheap + sparse."
  },
  {
    "id": "dl2_faq_22_dead_relu_fix",
    "question": "What is **`Dead ReLU`** (`and how does LeakyReLU / GELU cure it`)?",
    "answer": "If a huge negative update pushes neuron `z < 0` for **ALL** training inputs, `ReLU'(z) == 0` freezes that neuron permanently (`0` gradient forever!); `LeakyReLU(0.01*z)` or `GELU` keeps non-zero negative slope!",
    "hint": "Keeps small negative gradient flow alive."
  },
  {
    "id": "dl2_faq_23_feedforward_vs_rnn",
    "question": "Wait—what is a **Feedforward** network vs a **Recurrent (`RNN`)** network structurally?",
    "answer": "Feedforward (`DAG`, directed acyclic graph) passes activations strictly forward (`no loops`); Recurrent adds feedback edges looping state `h_t` back into future step `h_{t+1}`!",
    "hint": "Acyclic DAG vs stateful cyclic recurrence."
  },
  {
    "id": "dl2_faq_24_multi_head_neural_net",
    "question": "Can a Neural Network output **MULTIPLE targets simultaneously** (`e.g. Bounding Box [x, y, w, h] AND Object Class`)?",
    "answer": "**Yes (`Multi-Task / Multi-Head Architecture`)**! Shared hidden trunk feeds two output heads (`Linear regression box loss + Softmax class loss`), sharing representations efficiently!",
    "hint": "Shared backbone + multiple task heads."
  },
  {
    "id": "dl2_faq_25_neural_net_one_liner",
    "question": "Summarize **Neural Networks** cleanly in one tight engineering sentence.",
    "answer": "Vectorized layers of linear matrix projections + non-linear activations (`a = phi(W x + b)`) initialized randomly to break symmetry and trained cleanly via chain-rule Backpropagation.",
    "hint": "Layers + Activations + Init + Backprop."
  }
];

export default questions;
