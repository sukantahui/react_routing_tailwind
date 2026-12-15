const questions = [
  {
    "id": "perc5_faq_1_step_vs_bipolar",
    "question": "Compare Heaviside Step `{0, 1}` vs. Bipolar Sign `{-1, +1}` activation outputs.",
    "answer": "Step emits `0` below threshold (`boolean logic`); Bipolar emits `-1` (`zero-centered margin form y*z >= 0`), linked by `bipolar = 2*step - 1`.",
    "hint": "Both slice the exact same hyperplane."
  },
  {
    "id": "perc5_faq_2_step_blocks_backprop",
    "question": "Why is the Heaviside Step activation fatal for multi-layer gradient backpropagation?",
    "answer": "`d/dz Step(z) = 0` everywhere except `z = 0` (`undefined spike`), stopping gradient flow to earlier layers.",
    "hint": "Zero slope blocks chain rule."
  },
  {
    "id": "perc5_faq_3_perc_skips_deriv",
    "question": "Then why can a 1-layer Perceptron STILL train cleanly using the Step function?",
    "answer": "Because Rosenblatt's rule updates `w += η * (y - ŷ) * x` using the discrete prediction error directly—never multiplying by `φ'(z)`!",
    "hint": "Avoids derivative completely."
  },
  {
    "id": "perc5_faq_4_sigmoid_steep_limit",
    "question": "What happens as gain `k -> +infinity` inside Logistic Sigmoid `1 / (1 + e^-kz)`?",
    "answer": "The smooth S-curve sharpens cleanly into the **Heaviside Step** (`at every z != 0`).",
    "hint": "Smooth-to-hard transition limit."
  },
  {
    "id": "perc5_faq_5_adaline_vs_perc",
    "question": "Compare `Adaline` (Widrow-Hoff) vs. `Perceptron` regarding activation inside the training update.",
    "answer": "Perceptron takes error AFTER step (`y - ŷ`); Adaline takes continuous error BEFORE step (`y - z`), using linear MSE gradient descent!",
    "hint": "Post-step vs pre-step error."
  },
  {
    "id": "perc5_faq_6_relu_eval",
    "question": "What does `ReLU(z) = max(0, z)` output when `z = -4.2` vs `z = +3.5`?",
    "answer": "`0.0` for `z = -4.2`; `+3.5` for `z = +3.5` (`constant derivative 1 on active half`).",
    "hint": "Half-rectified linear."
  },
  {
    "id": "perc5_faq_7_sigmoid_saturation",
    "question": "Explain **Sigmoid Saturation** at `z = +15` or `z = -15`.",
    "answer": "`σ(±15)` sits right near `1` or `0` where slope `σ(1 - σ) < 10^-6`, making learning tiny (`vanishing gradient`).",
    "hint": "Extreme logits squash slopes to ~0."
  },
  {
    "id": "perc5_faq_8_tanh_zero_centered",
    "question": "Why is `Tanh(z)` (`range (-1, +1)`) often preferred over `Sigmoid` (`range (0, 1)`) in intermediate layers?",
    "answer": "Outputs are **zero-centered** around `0`, avoiding systematic single-sign weight zig-zag shifts downstream.",
    "hint": "Zero-mean outputs stabilize updates."
  },
  {
    "id": "perc5_faq_9_step_at_zero",
    "question": "Wait: What convention governs `Step(0.0)` right at exact boundary `z = 0`?",
    "answer": "Standard Rosenblatt/Perceptron uses closed inequality **`z >= 0 -> +1` (`or 1`)**; mistakes on `z = 0` when `y = 0` still trigger downward adjustment!",
    "hint": "Inclusive boundary fires `1`."
  },
  {
    "id": "perc5_faq_10_mismatch_labels_trap",
    "question": "Can you mix `{0, 1}` targets `y` with `Bipolar {-1, +1}` outputs `ŷ` without conversion?",
    "answer": "**NO!** Error `(y - ŷ)` becomes `0 - (-1) = +1` even when `0` matches `-1`, corrupting weights constantly!",
    "hint": "Match label encoding to activation."
  },
  {
    "id": "perc5_faq_11_leaky_relu",
    "question": "How does **Leaky ReLU** (`max(0.01*z, z)`) improve over standard `ReLU`?",
    "answer": "Maintains small slope `0.01` for `z < 0` so inactive neurons never turn permanently 'dead' with zero gradient.",
    "hint": "Eliminates dead neurons."
  },
  {
    "id": "perc5_faq_12_softmax_multiclass",
    "question": "What activation fits a **K-class mutually exclusive output layer** (`predicting 1 of K digits`) cleanly?",
    "answer": "**`Softmax`** (`exp(z_k) / sum_j exp(z_j)`), converting K raw logits into positive probabilities summing to `1.0`.",
    "hint": "Multiclass probability normalizer."
  },
  {
    "id": "perc5_faq_13_linear_cls_outliers",
    "question": "Why would predicting `y_hat = z` (`no activation at all`) fail binary classification under outliers?",
    "answer": "One huge far positive outlier (`z = +500`) induces giant squared error, dragging the linear boundary heavily away from the true margin!",
    "hint": "Linear regression fails outlier-prone binary splits."
  },
  {
    "id": "perc5_faq_14_bipolar_inv_check",
    "question": "Check `bipolar` to `{0, 1}` formula on `ŷ_bip = -1` and `ŷ_bip = +1`.",
    "answer": "`( -1 + 1 ) / 2 = 0`; `( +1 + 1 ) / 2 = 1`.",
    "hint": "Exact inverse check."
  },
  {
    "id": "perc5_faq_15_near_zero_eval",
    "question": "If `z = -0.0001`, what do Heaviside `{0, 1}`, Bipolar `{-1, +1}`, and Sigmoid `(k=1)` output?",
    "answer": "Heaviside: `0`; Bipolar: `-1`; Sigmoid(k=1): `~0.499975`.",
    "hint": "Continuous probability vs discontinuous step."
  },
  {
    "id": "perc5_faq_16_digital_comparator",
    "question": "What activation function matches a physical **digital comparator gate** (`z >= 0`)?",
    "answer": "Heaviside Step activation.",
    "hint": "1-bit hardware threshold comparator."
  },
  {
    "id": "perc5_faq_17_svm_hinge_surrogate",
    "question": "Wait: In **SVM**, why doesn't training differentiate through `sign(z)` either?",
    "answer": "SVM minimizes piecewise-linear **Hinge Loss `max(0, 1 - y * z)`** (`subgradient defined neatly!`) BEFORE applying `sign(z)` at inference!",
    "hint": "Convex surrogate loss during training."
  },
  {
    "id": "perc5_faq_18_sklearn_mlp_relu",
    "question": "In scikit-learn `MLPClassifier`, what is the default activation function for hidden layers?",
    "answer": "`'relu'` (`Rectified Linear Unit`).",
    "hint": "Modern default activation."
  },
  {
    "id": "perc5_faq_19_sigmoid_1layer_still_linear",
    "question": "Can a single Perceptron with `Sigmoid` activation (Logistic Regression) solve `XOR`?",
    "answer": "**NO!** Any monotonic 1D activation applied to `w·x + b` STILL produces a **strictly linear hyperplane boundary `w·x + b = logit_p`** (`cannot bend into XOR!`).",
    "hint": "Monotonic output wraps keep boundary flat!"
  },
  {
    "id": "perc5_faq_20_monotonic_flat_proof",
    "question": "Verify that `φ(w·x + b) >= threshold` for any strictly increasing activation `φ` gives a flat hyperplane boundary!",
    "answer": "`w·x + b >= φ^-1(threshold)` rearranges to `w·x + (b - c) >= 0`—a straight hyperplane!",
    "hint": "Single-neuron monotonic boundaries stay flat."
  },
  {
    "id": "perc5_faq_21_constant_saturated_unit",
    "question": "What happens if a neuron's activation output saturates constantly at `1.0`?",
    "answer": "The unit sends constant bias to downstream layers with zero sensitivity (`flat zero slope`).",
    "hint": "Frozen saturated feature."
  },
  {
    "id": "perc5_faq_22_bio_graded_vs_spike",
    "question": "Give a biological example of a **graded** (`Sigmoid-like`) response vs. **all-or-nothing** (`Step-like`) response.",
    "answer": "Action potential firing down a single axon is **all-or-none** (`Step`), while population **firing-rate frequency** (`spikes/sec`) behaves like **Sigmoid / ReLU**!",
    "hint": "Spike vs firing rate analogy."
  },
  {
    "id": "perc5_faq_23_relu_preserves_mag",
    "question": "Wait: If `step` outputs `{0, 1}`, what does `ReLU` output if `z = 2.5`?",
    "answer": "`2.5` (`continuous magnitude preserved`, NOT squashed to `1.0`!).",
    "hint": "Unbounded positive magnitude."
  },
  {
    "id": "perc5_faq_24_phi_at_zero",
    "question": "Which 2 activation functions satisfy `φ(0) = 0`?",
    "answer": "`Tanh(0) = 0` and `ReLU(0) = 0` (`unlike Sigmoid(0) = 0.5 or Step(0) = 1`).",
    "hint": "Zero-crossing origin activations."
  },
  {
    "id": "perc5_faq_25_activation_summary",
    "question": "State the single crisp takeaway about activation choice in neural models.",
    "answer": "Choose Step/Sign strictly for 1-layer mistake Perceptrons; use Smooth differentiable activations (`ReLU, Sigmoid, Softmax`) whenever gradient optimization must flow.",
    "hint": "Derivative vs discrete error match."
  }
];

export default questions;
