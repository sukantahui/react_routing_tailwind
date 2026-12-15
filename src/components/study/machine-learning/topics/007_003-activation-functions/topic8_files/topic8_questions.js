const topic8Questions = [
  {
    "id": "ac8_faq_1_rank10",
    "question": "Rank Sigmoid, Tanh, and ReLU from weakest to strongest gradient survival across 10 deep layers.",
    "answer": "Sigmoid (`0.25^10` worst vanishing) < Tanh (`saturates cleanly at tails`) < ReLU (`exact 1.0 on active paths`).",
    "hint": "10-layer survival."
  },
  {
    "id": "ac8_faq_2_fast",
    "question": "Why does ReLU train substantially faster per batch than Tanh or Sigmoid?",
    "answer": "ReLU uses simple comparison `max(0, z)` without slow hardware/math transcendental exp() evaluations.",
    "hint": "Compute edge."
  },
  {
    "id": "ac8_faq_3_zc",
    "question": "Compare zero-centering across Sigmoid, Tanh, and ReLU.",
    "answer": "Sigmoid (`+0.5`) is worst non-centered; ReLU (`>= 0`) sits shifted positive; Tanh (`0.0`) is strictly symmetric zero-centered.",
    "hint": "Center comparison."
  },
  {
    "id": "ac8_faq_4_van_vs_die",
    "question": "Contrast Vanishing Gradient vs Dying ReLU clearly.",
    "answer": "Vanishing asymptotically shrinks Sigmoid/Tanh gradients via flat outer tails; Dying ReLU locks weights permanently at exact 0 slope when z <= 0.",
    "hint": "Two distinct traps."
  },
  {
    "id": "ac8_faq_5_pinn",
    "question": "Why does Tanh STILL win over ReLU inside Differential Equation PINNs?",
    "answer": "Smooth C-infinity Tanh maintains clean non-zero second derivatives f''(z), whereas piecewise-linear ReLU has f''(z) == 0 everywhere!",
    "hint": "PINN 2nd deriv."
  },
  {
    "id": "ac8_faq_6_rnn_win",
    "question": "Why does Tanh STILL beat unclipped ReLU inside long 100-step recurrent hidden states?",
    "answer": "Bounded (-1, +1) codomain stops repeated matrix powers from exploding forward signals to infinity.",
    "hint": "Recurrent stability."
  },
  {
    "id": "ac8_faq_7_gelu_hyb",
    "question": "How does GELU combine strengths of ReLU and smooth activations?",
    "answer": "Matches unbounded linear positive growth like ReLU while curving smoothly near z=0 with a slight negative dip like smooth gates.",
    "hint": "Hybrid blend."
  },
  {
    "id": "ac8_faq_8_sig_sm",
    "question": "Compare Sigmoid vs Softmax cleanly in one line.",
    "answer": "Sigmoid maps single/independent scalars onto (0, 1); Softmax normalizes K coupled logits competitively so total sum == 1.0.",
    "hint": "Scalar vs simplex."
  },
  {
    "id": "ac8_faq_9_k2",
    "question": "If 2-class Softmax = [z1, z2] is compared against 1-logit Sigmoid(z1 - z2), do they ever disagree?",
    "answer": "Never! Both yield mathematically identical probabilities and gradients.",
    "hint": "Exact K=2 parity."
  },
  {
    "id": "ac8_faq_10_init_cmp",
    "question": "Compare Xavier (`1/n`) vs He (`2/n`) pairing requirements across Tanh vs ReLU.",
    "answer": "Tanh preserves ~1.0 variance with Xavier `1/n`; ReLU clamps 50% negative values so needs He `2/n`.",
    "hint": "Variance matching."
  },
  {
    "id": "ac8_faq_11_leaky_fix",
    "question": "Why does Leaky ReLU fix Dying ReLU while preserving ReLU's upper slope speed?",
    "answer": "Only adds trivial `alpha*z` branch below zero instead of expensive `exp()`, avoiding zero lockouts completely.",
    "hint": "Minimal cost fix."
  },
  {
    "id": "ac8_faq_12_step_vs_rl",
    "question": "Compare Step function derivative vs ReLU derivative cleanly.",
    "answer": "Step has slope 0 on BOTH z < 0 and z > 0 (`totally dead!`); ReLU keeps exact slope 1.0 on z > 0 (`alive half-space`).",
    "hint": "One side alive."
  },
  {
    "id": "ac8_faq_13_elu_sp",
    "question": "Does ELU compute faster or slower than Leaky ReLU?",
    "answer": "Slower, because ELU evaluates `exp(z) - 1` on every negative activation element.",
    "hint": "exp overhead."
  },
  {
    "id": "ac8_faq_14_silu_gelu",
    "question": "Why are `Swish / SiLU` and `GELU` roughly equal in modern Vision/NLP benchmarks?",
    "answer": "Both smooth non-monotonic self-gates track nearly identical curves near [-2, +2], outperforming plain ReLU slightly on deep nets.",
    "hint": "Modern peers."
  },
  {
    "id": "ac8_faq_15_unbnd",
    "question": "Which activation suffers activation magnitude drift toward +infinity if BatchNorm and Weight Decay are both missing?",
    "answer": "Unbounded ReLU (`and Linear / Leaky ReLU`), since neither has an upper ceiling.",
    "hint": "Upper drift risk."
  },
  {
    "id": "ac8_faq_16_ce_duo",
    "question": "Which two activations are best paired specifically with Cross-Entropy losses?",
    "answer": "Sigmoid (`with Binary CE`) and Softmax (`with Categorical CE`).",
    "hint": "CE duo."
  },
  {
    "id": "ac8_faq_17_ae",
    "question": "Which activation works inside Autoencoder decoders reconstructing [-1, +1] vs [0, 1] scaled inputs?",
    "answer": "Tanh for [-1, +1] inputs; Sigmoid for [0, 1] inputs.",
    "hint": "Autoencoder pairing."
  },
  {
    "id": "ac8_faq_18_step_sgd",
    "question": "Why shouldn't Step be placed into a comparison chart as a viable hidden activation for SGD?",
    "answer": "Because 0 derivative almost everywhere blocks backpropagation completely without Straight-Through Estimator hacks.",
    "hint": "Non-SGD threshold."
  },
  {
    "id": "ac8_faq_19_temp_cmp",
    "question": "How does Temperature `T` affect Softmax compared to scaling weights in Sigmoid?",
    "answer": "Dividing logits by T > 1 flattens probabilities smoothly toward uniform in both Sigmoid(z/T) and Softmax(z/T) without flipping decisions!",
    "hint": "Shared scaling intuition."
  },
  {
    "id": "ac8_faq_20_xor_th",
    "question": "In a 2-layer XOR neural net, can Tanh solve XOR cleanly just like ReLU?",
    "answer": "Yes! Tanh solves XOR seamlessly (`often smoothly`), since depth is only 2 layers and tails stay unsaturated near origin.",
    "hint": "Shallow Tanh works."
  },
  {
    "id": "ac8_faq_21_fair",
    "question": "When comparing activation functions quantitatively on a test suite, what variable MUST stay held constant?",
    "answer": "Architecture topology, matched optimizer/LR sweep, and matched variance initialization (`He` vs `Xavier`)!",
    "hint": "Fair experimental control."
  },
  {
    "id": "ac8_faq_22_sp",
    "question": "Which activation outputs sparse exact zeros natively?",
    "answer": "ReLU (`~50% zeros`), whereas Sigmoid, Tanh, Leaky ReLU, ELU, and GELU output almost strictly non-zero floats!",
    "hint": "Exact sparsity."
  },
  {
    "id": "ac8_faq_23_sq_relu",
    "question": "What happens to gradient flow if you accidentally square ReLU `ReLU(z)^2` in a 10-layer MLP?",
    "answer": "Explodes wildly (`z^(2^10)`), proving linear growth `z` on the positive ray of ReLU is essential!",
    "hint": "Power explosion."
  },
  {
    "id": "ac8_faq_24_resnet",
    "question": "How did ResNet Residual Skip Connections (`x + F(x)`) help ALL activations train at depth 100+?",
    "answer": "Identity highway bypasses carry gradient `+1.0` directly across blocks even when intermediate curves dip gently.",
    "hint": "Skip complement."
  },
  {
    "id": "ac8_faq_25_w1_prev",
    "question": "Topic 9 next calculates exact Step, Sigmoid, Tanh, ReLU & Softmax numbers cleanly by hand—ready for Worked Example 1?",
    "answer": "Review exact values at z = [-2, 0, +2] so numerical calculation moves effortlessly!",
    "hint": "Worked Example 1 preview."
  }
];

export default topic8Questions;
