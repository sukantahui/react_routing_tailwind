const topic0Questions = [
  {
    "id": "ac0_faq_1_why_req",
    "question": "Why are activation functions essential in neural networks?",
    "answer": "Without non-linear activation functions, stacked dense layers algebraically collapse into a single linear hyperplane incapable of solving curved problems like XOR.",
    "hint": "Prevents linear collapse."
  },
  {
    "id": "ac0_faq_2_id_col",
    "question": "What happens mathematically if every activation is Identity f(z) = z?",
    "answer": "W_L(...(W_1 x)) simplifies identically to (prod W_k) x = W_eq x—no stronger than single-layer linear regression.",
    "hint": "Associative collapse."
  },
  {
    "id": "ac0_faq_3_uat",
    "question": "What does the Universal Approximation Theorem state?",
    "answer": "A feedforward net with at least one wide hidden layer and non-polynomial activation approximates any continuous function on bounded domains to arbitrary accuracy.",
    "hint": "Cybenko/Hornik theorem."
  },
  {
    "id": "ac0_faq_4_depth",
    "question": "If 1 ultra-wide layer is universal, why use multi-layer depth?",
    "answer": "Deep hierarchies reuse lower-level curves, fitting complex functions with exponentially fewer neurons than flat wide shallow layers.",
    "hint": "Compositional efficiency."
  },
  {
    "id": "ac0_faq_5_hidden",
    "question": "Should you place a non-linear activation like ReLU inside EVERY hidden layer?",
    "answer": "Yes—omitting even one intended split leaves adjacent matrices fused into one linear map.",
    "hint": "All hidden blocks."
  },
  {
    "id": "ac0_faq_6_when_lin",
    "question": "When is a Linear/Identity activation deliberately desired?",
    "answer": "In the final output layer of unbounded scalar regression tasks (`(-inf, +inf)`) and low-rank adapters like LoRA.",
    "hint": "Output / bottleneck linear."
  },
  {
    "id": "ac0_faq_7_poly_bad",
    "question": "Why isn't any arbitrary polynomial f(z) = z^2 ideal as a universal deep hidden activation?",
    "answer": "High powers explode wildly cleanly under stacking (`z^(2^L)` -> float overflow!) despite being non-linear.",
    "hint": "Explosion risk."
  },
  {
    "id": "ac0_faq_8_xor_nohid",
    "question": "Can a network solve non-linear XOR with zero hidden layers using just Sigmoid output?",
    "answer": "No—Sigmoid on 1 affine unit merely outputs a soft probability around a straight hyperplane!",
    "hint": "Needs >= 1 hidden."
  },
  {
    "id": "ac0_faq_9_diff",
    "question": "Why must hidden activation functions be differentiable (at least almost everywhere)?",
    "answer": "Because Backpropagation updates weights using exact chain-rule multipliers involving f'(z_l).",
    "hint": "Chain-rule factor."
  },
  {
    "id": "ac0_faq_10_kink",
    "question": "Does a sharp kink like ReLU at z = 0 break Backpropagation?",
    "answer": "No—defining subgradient f'(0) = 0 cleanly handles measure-zero kinks smoothly in practice.",
    "hint": "Subgradient handling."
  },
  {
    "id": "ac0_faq_11_var_flow",
    "question": "What happens if activation outputs all explode or drop to zero across deep layers?",
    "answer": "Forward variance explodes (`NaN`) or vanishes (`identical constant guesses`), stalling gradients.",
    "hint": "Signal stability."
  },
  {
    "id": "ac0_faq_12_sig_van",
    "question": "Why is Sigmoid a bad default choice inside 15-layer deep hidden stacks?",
    "answer": "Its max derivative 0.25 shrinks backprop gradients by 0.25^15 ~ 1e-9 (`vanishing gradients`).",
    "hint": "Derivative saturation."
  },
  {
    "id": "ac0_faq_13_pre_sm",
    "question": "Why does applying ReLU immediately BEFORE Softmax harm multi-class logits?",
    "answer": "Clamping negative logits z < 0 to zero removes valuable relative ordering gaps below 0!",
    "hint": "Don't clamp logits."
  },
  {
    "id": "ac0_faq_14_z_vs_a",
    "question": "What is the difference between Pre-activation z and Post-activation a?",
    "answer": "z = W x + b is raw affine sum; a = f(z) is the nonlinear transformed neuron output.",
    "hint": "Notation clarity."
  },
  {
    "id": "ac0_faq_15_gelu",
    "question": "Can non-monotonic activations like GELU or Swish outperform monotonic ReLU slightly in Transformers?",
    "answer": "Yes—tiny smooth negative bumps prevent hard dead neurons and yield smoother curvature.",
    "hint": "Modern smooth bends."
  },
  {
    "id": "ac0_faq_16_sparse",
    "question": "How do activations create sparsity in representations?",
    "answer": "ReLU maps negative pre-activations cleanly to exact 0.0, activating only ~30-50% of neurons per sample.",
    "hint": "Sparse active code."
  },
  {
    "id": "ac0_faq_17_conv_col",
    "question": "What happens if an engineer forgets `nn.ReLU()` between `Conv2d` layers?",
    "answer": "Stacked linear convolutions collapse into one single larger linear convolution filter without curved vision abstraction!",
    "hint": "Conv collapse."
  },
  {
    "id": "ac0_faq_18_step_fail",
    "question": "Is Step threshold f(z) = (z >= 0) usable in modern backprop training?",
    "answer": "No—zero slope everywhere away from 0 destroys all gradient flow cleanly.",
    "hint": "Step gradient block."
  },
  {
    "id": "ac0_faq_19_uat_lim",
    "question": "Does Universal Approximation guarantee Gradient Descent finds the optimal weights easily?",
    "answer": "No—it guarantees representational existence only; trainability still relies on healthy derivatives f'(z) and clean init!",
    "hint": "Existence vs optimization."
  },
  {
    "id": "ac0_faq_20_hid_sm",
    "question": "What breaks if you apply Softmax directly inside an intermediate hidden layer?",
    "answer": "Outputs are trapped summing to 1 along simplex, suppressing multi-feature concurrent detection (`wasting representation capacity`).",
    "hint": "Hidden softmax mistake."
  },
  {
    "id": "ac0_faq_21_init_pair",
    "question": "How does Weight Initialization (Xavier vs He) depend on chosen Activation?",
    "answer": "Tanh/Sigmoid pair cleanly with Xavier scaling `1/n_in` while ReLU zeroes half variance, mandating He `2/n_in` scale!",
    "hint": "Matched variance init."
  },
  {
    "id": "ac0_faq_22_lin_ae",
    "question": "Why do Linear Autoencoders (`no activations`) recover exact PCA subspace?",
    "answer": "Minimizing linear reconstruction MSE without non-linearities projects strictly onto top eigenvectors (`PCA`).",
    "hint": "PCA equivalence."
  },
  {
    "id": "ac0_faq_23_bias_flat",
    "question": "Can biases `b` alone bend a linear hyperplane without non-linear activation?",
    "answer": "No—adding `b` strictly translates straight hyperplanes parallel without bending.",
    "hint": "Translation only."
  },
  {
    "id": "ac0_faq_24_opt",
    "question": "How does adding non-linear activations change parameter updates compared to OLS?",
    "answer": "Objective turns non-convex with local valleys/saddles, requiring iterative SGD/Adam instead of closed-form inversion.",
    "hint": "Non-convex optimization."
  },
  {
    "id": "ac0_faq_25_roadmap",
    "question": "Which 5 core activation functions cover the foundation of this module?",
    "answer": "Step, Sigmoid, Tanh, ReLU, and Softmax—covered cleanly across Topics 1 through 5!",
    "hint": "Module roadmap."
  }
];

export default topic0Questions;
