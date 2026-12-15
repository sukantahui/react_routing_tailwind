const topic3Questions = [
  {
    "id": "ac3_faq_1_def",
    "question": "What is the exact formula and output range of Hyperbolic Tangent?",
    "answer": "tanh(z) = (e^z - e^-z) / (e^z + e^-z), spanning (-1, +1).",
    "hint": "Symmetric (-1, +1)."
  },
  {
    "id": "ac3_faq_2_deriv",
    "question": "Derive the fast self-derivative formula for tanh(z).",
    "answer": "tanh'(z) = sech^2(z) = 1 - tanh^2(z), computed trivially from forward activation t via 1 - t^2.",
    "hint": "1 - t^2 gradient."
  },
  {
    "id": "ac3_faq_3_peak",
    "question": "What is the exact derivative of tanh(z) at z = 0?",
    "answer": "1 - tanh^2(0) = 1 - 0 = 1.0000 (`4x` Sigmoid's peak!).",
    "hint": "Unit peak slope."
  },
  {
    "id": "ac3_faq_4_zigzag",
    "question": "How does tanh(z) avoid Sigmoid's zig-zag weight oscillation?",
    "answer": "Outputs span negative and positive evenly around 0, permitting positive and negative weight steps cleanly.",
    "hint": "Zero-centered updates."
  },
  {
    "id": "ac3_faq_5_bridge",
    "question": "How are Tanh and Sigmoid algebraically linked?",
    "answer": "tanh(z) = 2 * sigma(2z) - 1.",
    "hint": "Exact scale & shift."
  },
  {
    "id": "ac3_faq_6_rnn",
    "question": "Why do RNNs and LSTMs rely heavily on Tanh rather than ReLU for recurrent hidden cell states?",
    "answer": "Tanh naturally bounds recurrent state values within (-1, +1), stopping multi-step matrix powers from blowing up exponentially.",
    "hint": "Recurrent clamping."
  },
  {
    "id": "ac3_faq_7_vanish",
    "question": "Does Tanh eliminate the vanishing gradient problem permanently at depth 20?",
    "answer": "No—once |z| exceeds ~3.5, 1 - tanh^2(z) plummets toward 0.001, starving deep gradients.",
    "hint": "Still saturates."
  },
  {
    "id": "ac3_faq_8_sat4",
    "question": "Why is Tanh actually FASTER to saturate at z = +4 than Sigmoid at z = +4?",
    "answer": "Because tanh(z) contains sigma(2z), stretching z = +4 effectively to Sigmoid z = +8!",
    "hint": "2x input compression."
  },
  {
    "id": "ac3_faq_9_no_ce",
    "question": "Why can't you plug Tanh directly into Categorical or Binary Cross-Entropy?",
    "answer": "Negative values (-1, 0) fall outside valid [0, 1] probabilities, breaking log(p).",
    "hint": "Probability violation."
  },
  {
    "id": "ac3_faq_10_init",
    "question": "Which weight initialization formula pairs optimally with Tanh hidden layers?",
    "answer": "Xavier / Glorot initialization (`sqrt(2 / (n_in + n_out))`).",
    "hint": "Xavier match."
  },
  {
    "id": "ac3_faq_11_scale_x",
    "question": "What happens if you feed huge unstandardized features (`Salary = 120,000`) directly into a Tanh network?",
    "answer": "Pre-activations jump immediately to z = +500 -> tanh=1.0 -> gradient = 0.0000 -> total learning freeze!",
    "hint": "Standardize X first!"
  },
  {
    "id": "ac3_faq_12_out_use",
    "question": "Where are Tanh activations commonly placed as the FINAL output layer?",
    "answer": "In GAN image generators predicting normalized [-1, +1] pixels and RL actors predicting bounded steering [-1, +1].",
    "hint": "Bounded physical output."
  },
  {
    "id": "ac3_faq_13_lecun",
    "question": "What is Yann LeCun's scaled Tanh (`1.7159 * tanh(2z/3)`) designed to do?",
    "answer": "Fixes output variance cleanly to 1.0 and sets active high-curvature knee points squarely at +-1.",
    "hint": "LeCun's 1998 trick."
  },
  {
    "id": "ac3_faq_14_vs_relu",
    "question": "Why did ReLU still beat Tanh in deep ConvNets (AlexNet 2012 -> ResNet)?",
    "answer": "ReLU preserves exact unit slope 1.0 across ALL positive magnitudes without ever saturating at +10 or +100!",
    "hint": "Non-saturating + side."
  },
  {
    "id": "ac3_faq_15_odd",
    "question": "What symmetry property satisfies tanh(-z) = -tanh(z)?",
    "answer": "Odd symmetry around origin (0, 0).",
    "hint": "Odd function."
  },
  {
    "id": "ac3_faq_16_cost",
    "question": "Is Tanh computationally cheaper or costlier than ReLU?",
    "answer": "Costlier because evaluating e^z and e^-z costs more hardware operations than max(0, z).",
    "hint": "Expensive vs threshold."
  },
  {
    "id": "ac3_faq_17_ex_09",
    "question": "If a Tanh unit outputs t = +0.9, what exact local gradient multiplier does it return?",
    "answer": "1 - 0.9^2 = 1 - 0.81 = 0.19.",
    "hint": "Numerical practice."
  },
  {
    "id": "ac3_faq_18_ex_neg08",
    "question": "If a Tanh unit outputs t = -0.8, what exact local gradient multiplier does it return?",
    "answer": "1 - (-0.8)^2 = 1 - 0.64 = 0.36 (always >= 0 regardless of sign!).",
    "hint": "Positive derivative."
  },
  {
    "id": "ac3_faq_19_mono",
    "question": "Can Tanh ever have a negative derivative?",
    "answer": "No! Since -1 < t < +1 strictly, 1 - t^2 remains strictly positive everywhere (`monotonically increasing`).",
    "hint": "Monotone increasing."
  },
  {
    "id": "ac3_faq_20_gru",
    "question": "What happens inside GRU (`z_t, r_t`) vs candidate state (`h_tilde`)?",
    "answer": "Update/Reset gates use Sigmoid `(0,1)` while candidate memory content uses Tanh `(-1,+1)`.",
    "hint": "Split Sigmoid/Tanh."
  },
  {
    "id": "ac3_faq_21_mean_cmp",
    "question": "Compare Tanh's output mean vs ReLU's output mean on symmetric Gaussian z.",
    "answer": "Tanh gives ideal exact mean 0.0; ReLU shifts positive bias (`~0.4*std`) requiring BatchNorm / residual skips.",
    "hint": "Mean bias comparison."
  },
  {
    "id": "ac3_faq_22_double_act",
    "question": "Does applying Tanh BEFORE ReLU make sense inside the same hidden unit?",
    "answer": "Wait—tanh then max(0, tanh) simply clips off the entire negative branch cleanly (`half-tanh`), defeating zero-centering!",
    "hint": "Redundant stacking."
  },
  {
    "id": "ac3_faq_23_hardtanh",
    "question": "Why is HardTanh `clip(z, -1, 1)` used on mobile devices instead of true Tanh?",
    "answer": "Approximates (-1, +1) saturation via pure min/max clipping with zero expensive `exp()` calls.",
    "hint": "Mobile clip shortcut."
  },
  {
    "id": "ac3_faq_24_z1",
    "question": "At what value z does tanh(z) reach ~0.7616?",
    "answer": "At exact z = +1.0: (e - 1/e)/(e + 1/e) = 0.76159.",
    "hint": "Anchor value."
  },
  {
    "id": "ac3_faq_25_relu_next",
    "question": "Topic 4 introduces ReLU—how did removing the upper saturation cap unlock 100-layer deep nets?",
    "answer": "ReLU keeps gradient identically 1.0 across all z > 0 (`never dropping to 0.001 at z=+4`!).",
    "hint": "ReLU transition."
  }
];

export default topic3Questions;
