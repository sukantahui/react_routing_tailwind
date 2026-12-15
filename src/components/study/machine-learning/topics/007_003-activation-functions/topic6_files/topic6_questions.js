const topic6Questions = [
  {
    "id": "ac6_faq_1_list5",
    "question": "List exact mathematical ranges for Step, Sigmoid, Tanh, ReLU, and Linear.",
    "answer": "Step: {0, 1}; Sigmoid: (0, 1); Tanh: (-1, +1); ReLU: [0, +inf); Linear: (-inf, +inf).",
    "hint": "Core codomain table."
  },
  {
    "id": "ac6_faq_2_open",
    "question": "Why are Sigmoid and Tanh ranges written with open parentheses `( )` instead of brackets `[ ]`?",
    "answer": "Because neither curve ever reaches exact endpoints -1, 0, or +1 for any finite real input z.",
    "hint": "Asymptotic limits."
  },
  {
    "id": "ac6_faq_3_closed0",
    "question": "Can ReLU output exact 0.0?",
    "answer": "Yes! ReLU range [0, +inf) uses a closed square bracket at 0 because all z <= 0 evaluate to exact 0.0.",
    "hint": "Closed at zero."
  },
  {
    "id": "ac6_faq_4_gelu_rng",
    "question": "What is the exact output range of GELU?",
    "answer": "Approximately [-0.170, +infinity)—it dips slightly negative near z = -0.75 rather than clamping flat at 0.",
    "hint": "Non-monotonic dip."
  },
  {
    "id": "ac6_faq_5_pix_tanh",
    "question": "What output activation matches image datasets normalized onto [-1, +1]?",
    "answer": "Tanh (-1, +1) aligns cleanly across the full image brightness scale without shadow clipping.",
    "hint": "Pixel match."
  },
  {
    "id": "ac6_faq_6_pix_sig",
    "question": "What output activation matches image pixels normalized onto [0, 1]?",
    "answer": "Sigmoid (0, 1).",
    "hint": "Pixel [0,1]."
  },
  {
    "id": "ac6_faq_7_relu_out",
    "question": "Why does applying ReLU onto an unbounded continuous output layer hurt?",
    "answer": "Every target observation y < 0 becomes completely unreachable (`minimum prediction 0.0`).",
    "hint": "Negative clipping."
  },
  {
    "id": "ac6_faq_8_ab",
    "question": "How do you map bounded Sigmoid smoothly onto any interval (a, b)?",
    "answer": "Compute y = a + (b - a) * Sigmoid(z).",
    "hint": "Affine rescale."
  },
  {
    "id": "ac6_faq_9_softplus",
    "question": "What activation guarantees strictly positive outputs (0, +inf) without ReLU's dead zero flatline?",
    "answer": "Softplus(z) = ln(1 + e^z), remaining strictly > 0 and smoothly differentiable everywhere.",
    "hint": "Positive scale."
  },
  {
    "id": "ac6_faq_10_sp_d",
    "question": "What is the derivative of Softplus(z) = ln(1 + e^z)?",
    "answer": "Exact Logistic Sigmoid sigma(z)!",
    "hint": "Calculus link."
  },
  {
    "id": "ac6_faq_11_leaky_rng",
    "question": "Why does Leaky ReLU have range (-inf, +inf) unlike ReLU [0, +inf)?",
    "answer": "Nonzero negative slope alpha*z extends linearly downward without floor truncation.",
    "hint": "Unbounded negative."
  },
  {
    "id": "ac6_faq_12_d_rng",
    "question": "What is the derivative range f'(z) for Sigmoid vs Tanh?",
    "answer": "Sigmoid derivative stays within (0, 0.25]; Tanh derivative spans (0, 1.0].",
    "hint": "Gradient ceiling."
  },
  {
    "id": "ac6_faq_13_relu6",
    "question": "What is ReLU6's range and primary mobile purpose?",
    "answer": "[0, 6] closed-clamped ceiling designed so 8-bit integer MobileNet quantization avoids wide rare activation outliers.",
    "hint": "INT8 range cap."
  },
  {
    "id": "ac6_faq_14_sm_rng",
    "question": "For Softmax across K classes, what defines its K-dimensional codomain?",
    "answer": "The (K - 1)-dimensional open probability simplex: all entries in (0, 1) summing to exact 1.0.",
    "hint": "Simplex range."
  },
  {
    "id": "ac6_faq_15_safe_pos",
    "question": "If a regression target strictly holds non-negative counts/prices > 0, what hazard does ReLU output hold if variance predicts zero?",
    "answer": "Dead ReLU outputs stuck at 0.0 produce infinite NLL division if used as variance/rate; Softplus/exp stays > 0 safely.",
    "hint": "Zero death safety."
  },
  {
    "id": "ac6_faq_16_bn",
    "question": "Does applying BatchNorm change the output range BEFORE vs AFTER an activation?",
    "answer": "BatchNorm normalizes activations cleanly toward mean 0 / std 1; placed before ReLU or after ReLU alters zero sparsity fraction.",
    "hint": "Norm placement."
  },
  {
    "id": "ac6_faq_17_sat20",
    "question": "What happens if initial weights push Tanh inputs out to z = +-20?",
    "answer": "Tanh flattens right onto +-0.9999999999, locking derivative range inside ~1e-17 (`total gradient freeze!`).",
    "hint": "Saturated rim."
  },
  {
    "id": "ac6_faq_18_zc_bnd",
    "question": "Which activation's output range is strictly zero-centered with bounded finite tails?",
    "answer": "Hyperbolic Tangent tanh(z) in (-1, +1).",
    "hint": "Zero-centered bounded."
  },
  {
    "id": "ac6_faq_19_norm_need",
    "question": "Why are unbounded positive activations [0, +inf) prone to activation blowup without normalization?",
    "answer": "No upper ceiling caps consecutive positive matrix products unless BatchNorm, LayerNorm, or Weight Decay regulates scale.",
    "hint": "Scale control."
  },
  {
    "id": "ac6_faq_20_elu_rng",
    "question": "What is the output range of ELU with hyperparameter alpha = 1.0?",
    "answer": "(-1.0, +infinity)—bounded smoothly below, linear unbounded above.",
    "hint": "Asymmetric smooth."
  },
  {
    "id": "ac6_faq_21_step_relu",
    "question": "Can Binary Step {-1, +1} outputs feed into a ReLU next layer usefully?",
    "answer": "Yes only linearly trivially, though Step blocks gradients backprop anyway.",
    "hint": "Legacy gate."
  },
  {
    "id": "ac6_faq_22_th_pos",
    "question": "How do you turn Tanh (-1, +1) cleanly into a positive variance range if forced?",
    "answer": "1e-4 + scale * (tanh(z) + 1) / 2, though Softplus is simpler cleanly.",
    "hint": "Range map."
  },
  {
    "id": "ac6_faq_23_rl_torq",
    "question": "What output range fits continuous Robotics torque commands capped at +-15 Nm?",
    "answer": "15.0 * tanh(z) spanning cleanly over (-15, +15) Nm.",
    "hint": "Actuator scaling."
  },
  {
    "id": "ac6_faq_24_fd_kink",
    "question": "When checking custom activations with numerical finite differences, where can ReLU fail?",
    "answer": "Only if test point z sits within step width eps of the kink z = 0 where left and right slopes jump 0 vs 1.",
    "hint": "Kink finite diff."
  },
  {
    "id": "ac6_faq_25_sel_next",
    "question": "Topic 7 next builds a complete Activation Selection Decision Matrix—what single question splits choices FIRST?",
    "answer": "Hidden Feature Transformation Layer vs Final Task-Matched Output Head!",
    "hint": "Selection split."
  }
];

export default topic6Questions;
