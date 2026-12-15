const topic7Questions = [
  {
    "id": "ac7_faq_1_def_hid",
    "question": "What is the fastest reliable default activation for hidden layers in a standard CNN or tabular MLP?",
    "answer": "ReLU paired with Kaiming He Initialization (`and BatchNorm if deep`).",
    "hint": "Hidden baseline."
  },
  {
    "id": "ac7_faq_2_trans",
    "question": "Which activation should power hidden layers inside modern Transformer LLMs and Vision Transformers?",
    "answer": "GELU (or SiLU / SwiGLU) for smoother negative curvature.",
    "hint": "Transformer standard."
  },
  {
    "id": "ac7_faq_3_rnn_sel",
    "question": "Why shouldn't you use ReLU for vanilla un-gated RNN recurrent loops?",
    "answer": "Unbounded positive gain explodes recurrent hidden states exponentially across long sequences; Tanh clamps nicely within (-1, 1).",
    "hint": "RNN state bounds."
  },
  {
    "id": "ac7_faq_4_bin",
    "question": "What activation pairs with Binary Classification (`0 vs 1`) output?",
    "answer": "Single Sigmoid scalar output paired with Binary Cross-Entropy (`BCEWithLogitsLoss`).",
    "hint": "Binary pair."
  },
  {
    "id": "ac7_faq_5_mc",
    "question": "What activation pairs with Exclusive 1-of-K Multi-Class output (`e.g. MNIST 0..9`)?",
    "answer": "Softmax vector paired with Categorical Cross-Entropy.",
    "hint": "Exclusive pair."
  },
  {
    "id": "ac7_faq_6_ml",
    "question": "What activation pairs with Multi-Label non-exclusive tagging (`e.g. tags: Cat, Outdoor, Happy`)?",
    "answer": "K independent Sigmoid nodes trained with Binary Cross-Entropy per tag.",
    "hint": "Multi-label pair."
  },
  {
    "id": "ac7_faq_7_reg",
    "question": "What activation goes onto the final output node of an unconstrained regression problem (`e.g. predicting temperature or profits`)?",
    "answer": "Linear / Identity activation (`f(z) = z`, NO Sigmoid or ReLU clamping!).",
    "hint": "Regression output."
  },
  {
    "id": "ac7_faq_8_dbl_sig",
    "question": "What happens if you accidentally pass pre-Sigmoid outputs into `BCEWithLogitsLoss`?",
    "answer": "Double-Sigmoid squashes all predictions cleanly into tiny [0.500, 0.731] interval!",
    "hint": "Double Sigmoid."
  },
  {
    "id": "ac7_faq_9_dbl_sm",
    "question": "What happens if you pass Softmax probabilities into PyTorch `CrossEntropyLoss`?",
    "answer": "Double-Softmax attenuates gradients and caps confident multi-class probabilities well below 1.0.",
    "hint": "Double Softmax."
  },
  {
    "id": "ac7_faq_10_swap_leaky",
    "question": "When should you swap hidden ReLU out for Leaky ReLU or PReLU?",
    "answer": "When dead-neuron audits detect excessive (>25%) hidden units pinned at exact zero across batches, or inside GAN discriminators.",
    "hint": "Dead neuron cure."
  },
  {
    "id": "ac7_faq_11_pos_sp",
    "question": "What activation suits predicting strictly positive standard deviations `sigma > 0` cleanly?",
    "answer": "Softplus ln(1 + e^z) (`never ReLU, which produces fatal 0.0 division!`).",
    "hint": "Positive scale."
  },
  {
    "id": "ac7_faq_12_xav_th",
    "question": "What hidden activation + init pairs optimally with Tanh?",
    "answer": "Xavier / Glorot Initialization (`var = 1 / n_in`).",
    "hint": "Xavier match."
  },
  {
    "id": "ac7_faq_13_he_rl",
    "question": "What init pairs optimally with ReLU / Leaky ReLU?",
    "answer": "Kaiming He Initialization (`var = 2 / n_in`).",
    "hint": "He match."
  },
  {
    "id": "ac7_faq_14_r6",
    "question": "Why use ReLU6 (`min(max(0, z), 6)`) in MobileNet mobile CV pipelines?",
    "answer": "Caps upper numeric spread at 6.0 so low-bit 8-bit fixed-point quantization maintains high precision.",
    "hint": "Mobile quantization."
  },
  {
    "id": "ac7_faq_15_mix",
    "question": "Can you mix different activations inside the same network cleanly?",
    "answer": "Yes—e.g. ReLU inside CNN feature extraction + Linear projection head + Softmax classifier output is completely standard!",
    "hint": "Task-specific per stage."
  },
  {
    "id": "ac7_faq_16_sig_hid",
    "question": "Why avoid Sigmoid in hidden layers of 15-layer networks even with BatchNorm if ReLU is available?",
    "answer": "Bounded squashing loses magnitude discrimination on large signals and computes expensive exp() vs crisp ReLU.",
    "hint": "Compute + gradient clarity."
  },
  {
    "id": "ac7_faq_17_rl",
    "question": "Which activation produces bounded symmetric actions [-1, +1] for continuous Reinforcement Learning policies?",
    "answer": "Tanh scaled cleanly by maximum physical actuator bound `A * tanh(z)`.",
    "hint": "RL policy bound."
  },
  {
    "id": "ac7_faq_18_gan_gen",
    "question": "What output activation generates normalized GAN images scaled in [-1, +1]?",
    "answer": "Tanh on the final generator deconvolution/conv output.",
    "hint": "GAN decoder."
  },
  {
    "id": "ac7_faq_19_debug_order",
    "question": "Why should you check training/validation loss slopes BEFORE changing activations wildly?",
    "answer": "Often poor learning rate or unstandardized X—not ReLU vs ELU—causes 95% of divergence!",
    "hint": "Fix fundamentals first."
  },
  {
    "id": "ac7_faq_20_hswish",
    "question": "What is HardSwish and where is it selected?",
    "answer": "Piecewise linear approximation `z * clip(z+3, 0, 6)/6` delivering Swish smoothness cleanly at mobile CPU speeds.",
    "hint": "MobileNetV3 choice."
  },
  {
    "id": "ac7_faq_21_elu_when",
    "question": "When does ELU beat plain ReLU slightly?",
    "answer": "On shallow/medium noisy tabular nets without BatchNorm, thanks to its negative asymptote pushing mean activations near zero.",
    "hint": "No-BN smooth tabular."
  },
  {
    "id": "ac7_faq_22_pre_sm",
    "question": "Should logits entering Softmax ever pass through ReLU first?",
    "answer": "No—clamping negative logits to 0 destroys negative differentiation among losing candidates!",
    "hint": "Preserve raw logits."
  },
  {
    "id": "ac7_faq_23_naming",
    "question": "What single code naming habit eliminates Double-Activation loss bugs cleanly?",
    "answer": "Name linear output tensors `logits` and reserve `probs` strictly for post-Sigmoid / post-Softmax values.",
    "hint": "Naming discipline."
  },
  {
    "id": "ac7_faq_24_attn_in",
    "question": "If predicting probabilities that must sum strictly to 1.0 even across a latent routing attention vector inside hidden layers, what wins?",
    "answer": "Softmax attention weights (like Mixture-of-Experts routers & Transformer attention heads).",
    "hint": "Internal attention simplex."
  },
  {
    "id": "ac7_faq_25_t8_prev",
    "question": "Topic 8 next pulls all 5+ activations side-by-side—what metrics summarize a complete Comparison of Activation Functions?",
    "answer": "Formula, Range, Derivative Peak, Zero-Centering, Vanishing Risk, Dying Risk, Speed & Niche!",
    "hint": "Comparison matrix preview."
  }
];

export default topic7Questions;
