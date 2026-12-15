const topic4Questions = [
  {
    "id": "ac4_faq_1_def",
    "question": "What is the definition and range of the ReLU activation function?",
    "answer": "ReLU(z) = max(0, z), outputting non-negative real values cleanly over [0, +infinity).",
    "hint": "Half-rectified ramp."
  },
  {
    "id": "ac4_faq_2_deriv",
    "question": "What is the derivative of ReLU for positive vs negative z?",
    "answer": "1.0 strictly for z > 0, and 0.0 strictly for z < 0 (usually assigned 0.0 subgradient at z = 0).",
    "hint": "Unit / zero split."
  },
  {
    "id": "ac4_faq_3_nonlin",
    "question": "Why is ReLU globally non-linear even though both halves look like straight lines?",
    "answer": "Joining y = 0 and y = z at z = 0 bends slope discontinuously (`ReLU(-1) + ReLU(+1) = 1 != ReLU(0) = 0`), breaking linear additivity!",
    "hint": "Piecewise-linear bend."
  },
  {
    "id": "ac4_faq_4_alex",
    "question": "Why did ReLU outperform Tanh cleanly on deep 2012+ CNN architectures like AlexNet & ResNet?",
    "answer": "ReLU never saturates upward (derivative remains exact 1.0 across large positive pre-activations) and evaluates 5x+ faster than exp().",
    "hint": "No upper saturation."
  },
  {
    "id": "ac4_faq_5_dying",
    "question": "What is the Dying ReLU problem?",
    "answer": "When large learning steps push bias/weights so z <= 0 for every training input, freezing output and slope at zero permanently.",
    "hint": "Dead unit lockup."
  },
  {
    "id": "ac4_faq_6_fix_die",
    "question": "How do you prevent Dying ReLU practically?",
    "answer": "Use Kaiming He init, avoid excessive learning rates, use BatchNorm/LayerNorm, or switch to Leaky ReLU / GELU.",
    "hint": "Prevention checklist."
  },
  {
    "id": "ac4_faq_7_he",
    "question": "Why does Kaiming He Initialization set weight variance to 2 / n_in instead of 1 / n_in?",
    "answer": "Clamping all negative values cleanly to zero slices variance in half (~0.5x), so 2 / n_in restores unit forward variance = 1.0.",
    "hint": "Exact 2x factor."
  },
  {
    "id": "ac4_faq_8_leaky",
    "question": "How does Leaky ReLU fix Dying ReLU?",
    "answer": "Leaky(z) = max(alpha*z, z) (e.g. alpha=0.01) supplies tiny non-zero slope alpha cleanly when z < 0 so dead weights recover!",
    "hint": "Negative leak slope."
  },
  {
    "id": "ac4_faq_9_prelu",
    "question": "What differentiates PReLU from standard Leaky ReLU?",
    "answer": "PReLU treats negative slope alpha_i as a trainable learnable parameter updated via backprop rather than a fixed constant.",
    "hint": "Learnable negative slope."
  },
  {
    "id": "ac4_faq_10_gelu",
    "question": "What is GELU and why do Transformers (GPT / BERT / ViT) prefer it over plain ReLU?",
    "answer": "GELU = z * Phi(z) softens the sharp z = 0 hinge smoothly with slight negative non-monotonic curvature, easing optimization in deep attention.",
    "hint": "Smooth LLM choice."
  },
  {
    "id": "ac4_faq_11_silu",
    "question": "What is SiLU / Swish activation?",
    "answer": "z * sigma(z), a smooth continuous self-gated ramp used prominently inside LLaMA SwiGLU and EfficientNet.",
    "hint": "Self-gated ReLU."
  },
  {
    "id": "ac4_faq_12_reg_trap",
    "question": "What happens if you apply ReLU right onto the final scalar output layer of an arbitrary housing/temperature regression model?",
    "answer": "Negative outputs get clamped strictly to 0.0 (`breaking negative predictions cleanly!`).",
    "hint": "Regression trap."
  },
  {
    "id": "ac4_faq_13_explode",
    "question": "Why can deep un-normalized ReLU stacks occasionally suffer forward activation explosion?",
    "answer": "Because ReLU has no upper bound (+infinity), large positive weight norms amplify signals upward across depth (`cured by Weight Decay / BatchNorm`).",
    "hint": "Upper unboundedness."
  },
  {
    "id": "ac4_faq_14_sparse",
    "question": "How do deep nets use ReLU sparsity advantageously?",
    "answer": "Roughly 50% exact zeros reduce noisy feature entanglement and speed specialized sparse hardware execution.",
    "hint": "Sparse encoding."
  },
  {
    "id": "ac4_faq_15_diag92",
    "question": "What happens if you monitor hidden layers and see 92% of neurons outputting exact 0.0 across validation batches?",
    "answer": "Severe dead-ReLU collapse! Cut initial learning rate or replace ReLU with Leaky ReLU / GELU.",
    "hint": "Diagnostics alert."
  },
  {
    "id": "ac4_faq_16_relu6",
    "question": "What does ReLU6 = min(max(0, z), 6) solve on mobile quantization?",
    "answer": "Caps positive outputs at 6.0 cleanly so 8-bit fixed-point quantization (`MobileNet`) preserves high precision without wide outliers!",
    "hint": "Mobile quantization clip."
  },
  {
    "id": "ac4_faq_17_idemp",
    "question": "Can two stacked ReLU activations back-to-back (`ReLU(ReLU(z))`) do anything useful?",
    "answer": "No—once z >= 0, calling ReLU a second time changes zero numbers (`idempotent`).",
    "hint": "Idempotence."
  },
  {
    "id": "ac4_faq_18_w_neg",
    "question": "Does applying ReLU change negative weights into positive weights?",
    "answer": "No—ReLU applies ONLY to neuron activations f(z); trained weights W remain free to be positive OR negative!",
    "hint": "Activations vs weights."
  },
  {
    "id": "ac4_faq_19_elu",
    "question": "How does ELU achieve near-zero mean activations unlike ReLU?",
    "answer": "By curving smoothly below zero toward -alpha (commonly -1.0) rather than clamping flat at 0.0.",
    "hint": "Negative asymptote."
  },
  {
    "id": "ac4_faq_20_gan",
    "question": "Why do GAN Discriminators famously prefer Leaky ReLU over ReLU?",
    "answer": "Because sparse clipped 0 gradients stall subtle adversarial textures between Generator and Discriminator.",
    "hint": "GAN gradient health."
  },
  {
    "id": "ac4_faq_21_poly",
    "question": "Wait: how many linear polygon regions can just a few ReLU layers carve across space?",
    "answer": "Exponentially many regions relative to depth L (`O((N/D)^D * ...)`), explaining why deep ReLU nets bend smooth boundaries tightly!",
    "hint": "Polytope power."
  },
  {
    "id": "ac4_faq_22_z0",
    "question": "What happens at exact z = 0 in PyTorch/TensorFlow ReLU backward hooks?",
    "answer": "Zero subgradient 0.0 is returned cleanly by convention (`non-differentiable corner ignored seamlessly`).",
    "hint": "Corner subgradient."
  },
  {
    "id": "ac4_faq_23_cmp5",
    "question": "Compare ReLU vs Tanh gradient strength at z = +5.0.",
    "answer": "ReLU stays exact 1.0000 while Tanh drops to 0.00018 (`ReLU gradient is > 5,000x stronger!`).",
    "hint": "5000x advantage."
  },
  {
    "id": "ac4_faq_24_pre_out",
    "question": "Can you use ReLU cleanly inside hidden layers BEFORE a Softmax multi-class head?",
    "answer": "Yes—inside hidden layers BEFORE the final linear projection W_out * h_last + b_out (just never AFTER W_out!).",
    "hint": "Hidden vs logits."
  },
  {
    "id": "ac4_faq_25_sm_next",
    "question": "Topic 5 covers Softmax—what ONE multi-class constraint turns independent vectors into probability simplexes?",
    "answer": "Exponential normalization across ALL K output logits simultaneously so outputs strictly sum to 1.0!",
    "hint": "Softmax preview."
  }
];

export default topic4Questions;
