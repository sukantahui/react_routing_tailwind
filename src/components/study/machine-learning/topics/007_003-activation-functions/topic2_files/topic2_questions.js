const topic2Questions = [
  {
    "id": "ac2_faq_1_def",
    "question": "What is the exact formula and output range of Sigmoid?",
    "answer": "sigma(z) = 1 / (1 + e^-z), mapping all real numbers continuously onto open interval (0, 1).",
    "hint": "Open interval (0, 1)."
  },
  {
    "id": "ac2_faq_2_z0",
    "question": "What is the exact value of Sigmoid at z = 0?",
    "answer": "1 / (1 + e^0) = 1 / 2 = 0.5000.",
    "hint": "Midpoint 0.5."
  },
  {
    "id": "ac2_faq_3_deriv",
    "question": "Derive Sigmoid's self-referential derivative formula.",
    "answer": "sigma'(z) = e^-z / (1 + e^-z)^2 = [1/(1+e^-z)] * [e^-z/(1+e^-z)] = sigma(z) * (1 - sigma(z)).",
    "hint": "Fast gradient evaluation."
  },
  {
    "id": "ac2_faq_4_max_d",
    "question": "What is the highest possible derivative value sigma'(z)?",
    "answer": "Exact 0.2500 occurring at z = 0 (since 0.5 * 0.5 = 0.25).",
    "hint": "1/4th cap."
  },
  {
    "id": "ac2_faq_5_vanish",
    "question": "Why does Sigmoid's max 0.25 slope cause catastrophic vanishing gradients across 10+ hidden layers?",
    "answer": "Every layer scales backward gradients by at most 0.25, collapsing 10-layer updates below 0.25^10 ~ 9.5e-7.",
    "hint": "Exponential decay."
  },
  {
    "id": "ac2_faq_6_zigzag",
    "question": "What does 'Sigmoid outputs are non-zero-centered' cause during SGD optimization?",
    "answer": "Positive-only inputs h_i > 0 force all gradients dL/dw_i attached to neuron j to share identical sign, zig-zagging weight paths.",
    "hint": "Zig-zag slowdown."
  },
  {
    "id": "ac2_faq_7_logit",
    "question": "How does Sigmoid relate algebraically to Log-Odds (Logit)?",
    "answer": "It is the exact inverse function: if p = sigma(z), then z = ln(p / (1 - p)).",
    "hint": "Inverse logit."
  },
  {
    "id": "ac2_faq_8_bin_out",
    "question": "Why is Sigmoid still best at a Binary Classification final output head?",
    "answer": "It outputs well-calibrated probabilities in (0, 1) and pairs cleanly with BCE loss.",
    "hint": "Binary head."
  },
  {
    "id": "ac2_faq_9_bce_fix",
    "question": "Why does Sigmoid + Binary Cross-Entropy NOT vanish when z = +6 and true y = 0?",
    "answer": "BCE gradient divides by p(1 - p), canceling Sigmoid's tiny p(1 - p) tail factor and leaving linear (p - y).",
    "hint": "Cancellation miracle."
  },
  {
    "id": "ac2_faq_10_mse_trap",
    "question": "What happens if you mistakenly pair Sigmoid output with MSE loss at z = +6, y = 0?",
    "answer": "MSE multiplies (p - 0) by 0.00247, starving updates by over 400x compared to BCE.",
    "hint": "MSE saturation trap."
  },
  {
    "id": "ac2_faq_11_safe",
    "question": "Why is naive 1 / (1 + np.exp(-z)) unsafe in Python for z = -1000?",
    "answer": "exp(+1000) overflows float64 to infinity; split negative inputs cleanly into exp(z) / (1 + exp(z)).",
    "hint": "Overflow protection."
  },
  {
    "id": "ac2_faq_12_sym",
    "question": "What identity connects sigma(-z) and sigma(z)?",
    "answer": "sigma(-z) = 1 - sigma(z) (useful cleanly for probability complements).",
    "hint": "Odd shift symmetry."
  },
  {
    "id": "ac2_faq_13_multilabel",
    "question": "Why do Multi-Label tag classifiers use independent Sigmoids instead of Softmax?",
    "answer": "Non-exclusive tags (e.g. 'Outdoor + Night') shouldn't compete inside a fixed sum-to-1 probability budget.",
    "hint": "Independent binary tags."
  },
  {
    "id": "ac2_faq_14_lstm",
    "question": "How do LSTMs and GRUs rely on Sigmoid despite ReLU ruling deep CNNs?",
    "answer": "Forget, Input, Update, and Reset gates explicitly demand smooth fractions strictly between 0% and 100%!",
    "hint": "Gating percentage."
  },
  {
    "id": "ac2_faq_15_tanh_link",
    "question": "How is Sigmoid algebraically related to Tanh(z)?",
    "answer": "tanh(z) = 2 * sigma(2z) - 1 (Tanh is simply scaled zero-centered Sigmoid!).",
    "hint": "Exact scaling bridge."
  },
  {
    "id": "ac2_faq_16_silu",
    "question": "What happens inside Swish / SiLU activation?",
    "answer": "SiLU(z) = z * sigma(z), using Sigmoid smoothly as a self-multiplier.",
    "hint": "Modern LLM FFN gate."
  },
  {
    "id": "ac2_faq_17_open",
    "question": "Can Sigmoid outputs EVER reach exact 0.0 or 1.0 mathematically?",
    "answer": "No—range is strictly open (0, 1), only touching 0/1 asymptotically as z -> +-infinity.",
    "hint": "Open endpoints."
  },
  {
    "id": "ac2_faq_18_xavier",
    "question": "How should weights be initialized before Sigmoid layers?",
    "answer": "Xavier / Glorot variance scaling keeps initial pre-activations z inside [-1.5, +1.5] away from flat saturation tails.",
    "hint": "Xavier init."
  },
  {
    "id": "ac2_faq_19_speed",
    "question": "Why is exp(-z) computation slightly slower on edge microcontrollers than ReLU?",
    "answer": "Exponential Taylor approximations cost multiple FPU cycles vs single bit sign comparison max(0, z).",
    "hint": "Compute cost."
  },
  {
    "id": "ac2_faq_20_platt",
    "question": "What is Platt Scaling?",
    "answer": "Fitting a 2-parameter Logistic Sigmoid atop raw SVM scores (`sigma(A*f(x) + B)`) to extract calibrated probabilities.",
    "hint": "Post-hoc calibration."
  },
  {
    "id": "ac2_faq_21_no_bn",
    "question": "Why shouldn't you use Sigmoid inside deep hidden layers when BatchNorm isn't present?",
    "answer": "Even minor weight growth pushes activations permanently into |z| > 5 dead gradient flatlands.",
    "hint": "Early freeze."
  },
  {
    "id": "ac2_faq_22_mono",
    "question": "Does Sigmoid preserve monotonicity of logits?",
    "answer": "Yes—strictly increasing across all real numbers (`z_1 > z_2 => sigma(z_1) > sigma(z_2)`).",
    "hint": "Strictly monotonic."
  },
  {
    "id": "ac2_faq_23_z1",
    "question": "At what exact logit z does Sigmoid output 73.11%?",
    "answer": "At z = +1.0: 1 / (1 + e^-1) = 0.7311.",
    "hint": "Mental anchor point."
  },
  {
    "id": "ac2_faq_24_p05",
    "question": "At what exact logit z does Sigmoid drop below 5% (P < 0.05)?",
    "answer": "Below z = -ln(19) = -2.944.",
    "hint": "Tail cutoff."
  },
  {
    "id": "ac2_faq_25_tanh_prev",
    "question": "Topic 3 introduces Tanh—what ONE improvement over Sigmoid made Tanh double-check hidden gradients?",
    "answer": "Zero-centered range (-1, +1) plus 4x steeper peak slope `1.0` at z = 0!",
    "hint": "Tanh preview."
  }
];

export default topic2Questions;
