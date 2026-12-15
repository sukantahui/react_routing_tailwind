const topic10Questions = [
  {
    "id": "ac10_faq_1_p1_n2",
    "question": "In Practice Problem 1, why did ReLU turn Neuron 2 completely to 0?",
    "answer": "z_1[1] = -2(1) + 1(0) + 0.5 = -1.5 <= 0, clamped cleanly to 0.0 by max(0, z).",
    "hint": "Negative clamp."
  },
  {
    "id": "ac10_faq_2_x2_zero",
    "question": "Why did x_2 = 0 ALSO freeze weights W_1[1, 0] and W_1[1, 1] on this batch?",
    "answer": "Because weight gradient dW_1 = x * dz_1^T multiplies directly by input feature x_2 = 0!",
    "hint": "Zero input gradient."
  },
  {
    "id": "ac10_faq_3_one_w",
    "question": "In Practice Problem 2, out of all 4 weights inside W_1, which ONE weight updated cleanly?",
    "answer": "Strictly W_1[0, 0] (`1.4621`), where input x_1 = 1 AND Neuron 1 stayed active (`z > 0`)!",
    "hint": "Sparse single update."
  },
  {
    "id": "ac10_faq_4_sig1",
    "question": "Verify Problem 1's output probability `p = sigma(1.0)` quickly.",
    "answer": "z_2 = 2.0*(0.5) - 1.5*(0.0) = +1.0 -> 1 / (1 + e^-1) = 0.7311.",
    "hint": "Sigmoid(1) = 0.7311."
  },
  {
    "id": "ac10_faq_5_dw2",
    "question": "Verify Problem 2's dW_2 gradient vector cleanly.",
    "answer": "dz_2 = 0.7311 - 0 = +0.7311; dW_2 = h_1 * dz_2 = [0.5, 0.0] * 0.7311 = [0.3655, 0.0000].",
    "hint": "Output weight grad."
  },
  {
    "id": "ac10_faq_6_tie_p",
    "question": "In Problem 3 (`[503, 501, 500, 501]`), why do class 1 and class 3 receive identical probabilities (`0.1025`)?",
    "answer": "Both sit identically at shifted exponent -2.0 below the peak 503 (`e^-2 = 0.1353`).",
    "hint": "Equal logits -> equal P."
  },
  {
    "id": "ac10_faq_7_sign_ce",
    "question": "Why does gradient g_1 = -0.8975 hold negative sign while g_0, g_2, g_3 hold positive signs in Problem 3?",
    "answer": "Gradient descent updates z -= lr * g, so negative g_1 raises true class 1 logit while positive signs lower losing classes!",
    "hint": "Descent sign direction."
  },
  {
    "id": "ac10_faq_8_bug_a",
    "question": "Verify Problem 4 Bug A: Why shouldn't an arbitrary regression net predicting Celsius temperature residuals end with ReLU?",
    "answer": "Negative temperature drops below 0 C get truncated fatally to exact 0.0.",
    "hint": "Negative clip fix."
  },
  {
    "id": "ac10_faq_9_bug_b",
    "question": "Verify Problem 4 Bug B: Why did Softmax damage the 4-tag photo labeler?",
    "answer": "Forced co-occurring true labels ('Beach + Dog') to divide a 100% pie down to ~50% each (`use 4 independent Sigmoids!`).",
    "hint": "Multi-label fix."
  },
  {
    "id": "ac10_faq_10_bug_c",
    "question": "Verify Problem 4 Bug C: What numeric signature proves Double-Sigmoid occurred in `forward + BCEWithLogits`?",
    "answer": "Predicted outputs remain stubbornly bounded inside [0.5000, 0.7311] regardless of extreme weight scaling!",
    "hint": "Double-sig cap."
  },
  {
    "id": "ac10_faq_11_he_powers",
    "question": "Compute Kaiming He Normal std cleanly for n_in = 128 vs 512 vs 2048.",
    "answer": "sqrt(2/128)=1/8=0.125; sqrt(2/512)=1/16=0.0625; sqrt(2/2048)=1/32=0.03125!",
    "hint": "Clean binary halves."
  },
  {
    "id": "ac10_faq_12_fan_in",
    "question": "Why did Problem 5 ask for std = sqrt(2 / n_in) instead of sqrt(2 / (n_in + n_out))?",
    "answer": "Standard forward variance preservation matches strictly incoming dimension n_in (`Kaiming mode='fan_in'`).",
    "hint": "Fan-in mode."
  },
  {
    "id": "ac10_faq_13_d12",
    "question": "Verify Problem 6: What if depth climbs from 6 Sigmoid layers (0.20^6 = 6.4e-5) to 12 layers?",
    "answer": "0.20^12 = 4.1e-9—vanishing beneath float32 significant digits!",
    "hint": "Depth 12 collapse."
  },
  {
    "id": "ac10_faq_14_p1_leaky",
    "question": "If Problem 1 swapped ReLU out cleanly for Leaky ReLU (alpha = 0.1), what would h_1[1] and dW_1[0, 1] become?",
    "answer": "h_1[1] = -0.15 instead of 0.0, giving non-zero negative gradient `-1.0966 * 0.1 = -0.1097` onto W_1[0, 1]!",
    "hint": "Leaky gradient rescue."
  },
  {
    "id": "ac10_faq_15_bias_wake",
    "question": "Check what happens if b_1 in Problem 1 wasn't initialized negative (-0.5) cleanly—say +1.5: would Neuron 2 die?",
    "answer": "No: -2(1) + 1(0) + 1.5 = -0.5 still negative; needs bias > +2.0 to wake up on x=[1,0]!",
    "hint": "Bias threshold."
  },
  {
    "id": "ac10_faq_16_db",
    "question": "In multi-layer networks, where must bias gradient db_1 come from?",
    "answer": "Literally db_1 = dz_1 directly (derivative of W_1 x + b_1 with respect to b_1 equals 1!).",
    "hint": "Bias gradient."
  },
  {
    "id": "ac10_faq_17_fd_chk",
    "question": "Why perform Finite-Difference gradient checks with eps = 1e-6 cleanly on Topic 10 Lab?",
    "answer": "Independently proves zero chain-rule algebra errors down to 1e-9 precision!",
    "hint": "Gradcheck discipline."
  },
  {
    "id": "ac10_faq_18_kink_fd",
    "question": "Can finite-difference checks fail falsely if parameter lands EXACTLY on ReLU kink z = 0?",
    "answer": "Yes—one-sided +eps sees slope 1 while -eps sees slope 0 (`returning average 0.5`); perturb weights slightly off exact 0!",
    "hint": "Kink artifact."
  },
  {
    "id": "ac10_faq_19_t10",
    "question": "What changes in Problem 3 if Temperature T rises from 1.0 to 10.0?",
    "answer": "Shifted logits become [0, -0.2, -0.3, -0.2], softening class probabilities closely toward uniform [0.29, 0.24, 0.22, 0.24].",
    "hint": "High T flattening."
  },
  {
    "id": "ac10_faq_20_sm_sum",
    "question": "Why check `sum(P) == 1.0` AFTER dividing by Softmax sum 1.3204 in Problem 3?",
    "answer": "Immediately spots rounding drift or missing denominator terms before computing gradients.",
    "hint": "Sum sanity check."
  },
  {
    "id": "ac10_faq_21_wd",
    "question": "Does L2 weight decay (`+ lambda * W`) change ReLU derivative mask `(z_1 > 0)`?",
    "answer": "No—weight decay adds directly onto weight gradients `dW += lambda * W`, leaving activation mask untouched.",
    "hint": "L2 independent."
  },
  {
    "id": "ac10_faq_22_reg_mse",
    "question": "In a 2-layer MLP solving regression (`MSE loss`), what activation goes onto `z_2`?",
    "answer": "Identity `a_2 = z_2` cleanly, making `dz_2 = (z_2 - y)` (`with batch 1/N scale`!).",
    "hint": "Linear output MSE."
  },
  {
    "id": "ac10_faq_23_bce_sig",
    "question": "Why did Problem 1 keep `p` inside Sigmoid rather than Tanh for Binary Cross-Entropy?",
    "answer": "BCE expects strictly valid probabilities in (0, 1), never signed (-1, +1) values.",
    "hint": "Prob contract."
  },
  {
    "id": "ac10_faq_24_cli",
    "question": "Which command verifies all 6 problems locally?",
    "answer": "`python practice_activations_lab.py` (pure NumPy standalone script!).",
    "hint": "Verify command."
  },
  {
    "id": "ac10_faq_25_t11_next",
    "question": "What follows Practice Problems in Topic 11?",
    "answer": "Short Questions—our comprehensive 120-Question Master Assessment across all Topics 0 through 10!",
    "hint": "Final Quiz."
  }
];

export default topic10Questions;
