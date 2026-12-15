const topic1Questions = [
  {
    "id": "ac1_faq_1_def",
    "question": "What is the mathematical formula for the Binary Step (Heaviside) activation?",
    "answer": "H(z) = 1 if z >= 0 else 0 (outputs strictly discrete 0 or 1).",
    "hint": "Heaviside gate."
  },
  {
    "id": "ac1_faq_2_bipolar",
    "question": "How does Bipolar Signum differ from Unipolar Binary Step?",
    "answer": "Bipolar Signum maps negative inputs to -1 and non-negative to +1, spanning {-1, +1} instead of {0, 1}.",
    "hint": "Symmetric bits."
  },
  {
    "id": "ac1_faq_3_nonlin",
    "question": "Why is the Step function considered non-linear despite having flat zero pieces?",
    "answer": "Because scaling input or adding inputs fails linear superposition: H(2) = 1 != 2*H(1) = 2.",
    "hint": "Superposition fails."
  },
  {
    "id": "ac1_faq_4_freeze",
    "question": "Why does Step freeze multi-layer Backpropagation completely?",
    "answer": "Its slope f'(z) equals exact 0 everywhere away from z = 0, multiplying chain-rule gradients to zero.",
    "hint": "Zero gradient blockage."
  },
  {
    "id": "ac1_faq_5_perc",
    "question": "How could the 1957 Perceptron train with a Step function without using calculus derivatives?",
    "answer": "Perceptron update rule adds lr*(y - y_hat)*x directly on misclassified examples (`no chain rule needed cleanly for 1 layer`).",
    "hint": "Error-driven rule."
  },
  {
    "id": "ac1_faq_6_credit",
    "question": "Why couldn't Perceptron learning extend straight to 2+ Step hidden layers?",
    "answer": "With hidden binary units, there is no local target label `y_hidden` to assign blame cleanly without smooth derivatives.",
    "hint": "Credit assignment problem."
  },
  {
    "id": "ac1_faq_7_rank",
    "question": "Why does Step fail on confidence ranking tasks like AUC-ROC or Top-K ranking?",
    "answer": "Every positive prediction ties identically at 1.00, losing all relative separation margin.",
    "hint": "No soft margin."
  },
  {
    "id": "ac1_faq_8_lim",
    "question": "How does increasing sharpness k in Sigmoid(k * z) relate geometrically to Step(z)?",
    "answer": "As k -> infinity, Sigmoid compresses symmetrically until it converges pointwise toward Binary Step.",
    "hint": "Steep limit."
  },
  {
    "id": "ac1_faq_9_prod",
    "question": "Where IS the Step function safely used every day in modern production ML?",
    "answer": "At final deployment time (`p >= cutoff`) converting calibrated Sigmoid/Softmax outputs into concrete discrete actions.",
    "hint": "Final thresholding."
  },
  {
    "id": "ac1_faq_10_ste",
    "question": "What is the Straight-Through Estimator (STE)?",
    "answer": "Applying hard Step forward for hardware speed while substituting a bounded linear proxy (`|z|<=1`) derivative during backprop.",
    "hint": "Quantized training."
  },
  {
    "id": "ac1_faq_11_1969",
    "question": "What happened historically in 1969 related to single-layer Step Perceptrons?",
    "answer": "Minsky & Papert highlighted XOR linear impossibility for single-layer Perceptrons, motivating multi-layer smooth networks.",
    "hint": "XOR winter."
  },
  {
    "id": "ac1_faq_12_prob",
    "question": "Can a single Step neuron output exact probability 0.75?",
    "answer": "No—output is strictly restricted to the discrete endpoints {0, 1}.",
    "hint": "Binary output."
  },
  {
    "id": "ac1_faq_13_dirac",
    "question": "At exact z = 0, what does calculus assign to the generalized derivative of Heaviside Step?",
    "answer": "An infinite spike called the Dirac delta distribution delta(z), unusable numerically in finite float optimization.",
    "hint": "Dirac delta."
  },
  {
    "id": "ac1_faq_14_swap",
    "question": "How do you train a smooth surrogate and swap Step in later without losing accuracy?",
    "answer": "Train smoothly via Sigmoid + Cross-Entropy (or STE), then calibrate final step cutoff via validation ROC/Bayes cost.",
    "hint": "Threshold calibration."
  },
  {
    "id": "ac1_faq_15_sym",
    "question": "Why can Bipolar {-1, +1} Step converge slightly faster than {0, 1} in Hebbian/Perceptron associative memories?",
    "answer": "Zero-mean balanced outputs allow symmetrical weight strengthening and weakening on zero/non-zero correlations.",
    "hint": "Bipolar symmetry."
  },
  {
    "id": "ac1_faq_16_circ",
    "question": "Can Step activation separate concentric circles cleanly in 1 layer?",
    "answer": "No—1 Step neuron draws strictly 1 flat hyperplane regardless of z = w^T x + b.",
    "hint": "Linear boundary."
  },
  {
    "id": "ac1_faq_17_loss",
    "question": "What loss function breaks immediately if paired directly with hard Step?",
    "answer": "Cross-Entropy log(0) throws undefined NaN and zero gradients stop updating.",
    "hint": "Loss incompatibility."
  },
  {
    "id": "ac1_faq_18_ram",
    "question": "In Binary Neural Networks, how much RAM does Step sign quantization save vs FP32?",
    "answer": "Up to 32x reduction (`1` bit vs `32` bits per activation/weight) plus XNOR-popcount speedups.",
    "hint": "32x bit compression."
  },
  {
    "id": "ac1_faq_19_shift",
    "question": "Wait: if you add bias b = -5 to Step(z - 5), where does its jump move?",
    "answer": "Shifts jump threshold cleanly right to z = +5.",
    "hint": "Threshold shift."
  },
  {
    "id": "ac1_faq_20_hand_xor",
    "question": "Could a 2-layer Step network represent XOR theoretically if weights are hand-crafted?",
    "answer": "YES! Hand-picked weights (`h1 = H(x1+x2-0.5)`, `h2 = H(x1+x2-1.5)`, `y = H(h1 - h2 - 0.5)`) represent XOR—just cannot learn via backprop!",
    "hint": "Representable vs trainable."
  },
  {
    "id": "ac1_faq_21_sig_next",
    "question": "What derivative does Sigmoid use instead of Step's zero slope?",
    "answer": "Smooth continuous s*(1 - s) peaking at 0.25 at z = 0.",
    "hint": "Smooth transition."
  },
  {
    "id": "ac1_faq_22_relu_cmp",
    "question": "Does ReLU share Step's zero derivative problem on negative half z < 0?",
    "answer": "Only on z <= 0 (`dying ReLU`); on active half z > 0, ReLU keeps clean slope 1.0!",
    "hint": "One-sided step vs ramp."
  },
  {
    "id": "ac1_faq_23_range_cmp",
    "question": "Which activation mirrors Step's range {0, 1} smoothly as continuous (0, 1)?",
    "answer": "Logistic Sigmoid sigma(z) = 1 / (1 + e^-z).",
    "hint": "Smooth Step analog."
  },
  {
    "id": "ac1_faq_24_tanh_cmp",
    "question": "Which activation mirrors Bipolar Sign {-1, +1} smoothly as continuous (-1, +1)?",
    "answer": "Hyperbolic Tangent tanh(z).",
    "hint": "Smooth Signum analog."
  },
  {
    "id": "ac1_faq_25_fd",
    "question": "Why avoid numerical finite-difference gradient checks directly on Step functions?",
    "answer": "Tiny eps steps produce either exact 0 diff or catastrophic jump errors depending on crossing z = 0.",
    "hint": "Finite-diff failure."
  }
];

export default topic1Questions;
