const topic9Questions = [
  {
    "id": "ac9_faq_1_calc_z",
    "question": "Compute z = w^T x + b for x = [1.5, -2.0], w = [0.8, -0.6], b = -0.4.",
    "answer": "0.8*1.5 + (-0.6)*(-2.0) - 0.4 = 1.2 + 1.2 - 0.4 = +2.0.",
    "hint": "Linear combination."
  },
  {
    "id": "ac9_faq_2_step",
    "question": "What does Step(z) return at z = +2.0 and z = -2.0?",
    "answer": "+1 at +2.0 and 0 at -2.0 (derivative 0 at both!).",
    "hint": "Step check."
  },
  {
    "id": "ac9_faq_3_sig",
    "question": "Calculate Sigmoid(+2.0) and Sigmoid(-2.0) given e^-2 ~ 0.1353.",
    "answer": "1 / 1.1353 = 0.8808 at +2.0, and 1 - 0.8808 = 0.1192 at -2.0 cleanly by symmetry.",
    "hint": "Sigmoid values."
  },
  {
    "id": "ac9_faq_4_sig_d",
    "question": "Verify Sigmoid's exact derivative at both z = +2.0 and z = -2.0.",
    "answer": "Both equal 0.8808 * 0.1192 = 0.1050.",
    "hint": "Even slope symmetry."
  },
  {
    "id": "ac9_faq_5_th",
    "question": "Calculate Tanh(+2.0) and its exact derivative.",
    "answer": "0.9640, with slope 1 - 0.9640^2 = 0.0707.",
    "hint": "Tanh at +2."
  },
  {
    "id": "ac9_faq_6_th_neg",
    "question": "Using odd symmetry, read off Tanh(-2.0) and Tanh'(-2.0) immediately.",
    "answer": "Tanh(-2.0) = -0.9640 and Tanh'(-2.0) = +0.0707 (positive derivative!).",
    "hint": "Odd value, even slope."
  },
  {
    "id": "ac9_faq_7_relu",
    "question": "Compare ReLU(+2.0) vs ReLU(-2.0) outputs and slopes.",
    "answer": "+2.0 (slope 1.0) at +2.0; 0.0 (slope 0.0) at -2.0.",
    "hint": "Hinge values."
  },
  {
    "id": "ac9_faq_8_leaky",
    "question": "What does Leaky ReLU (alpha = 0.1) output at z = -2.0?",
    "answer": "0.1 * (-2.0) = -0.2000 with active backward slope +0.1000.",
    "hint": "Leaky check."
  },
  {
    "id": "ac9_faq_9_sig_vs_th_2",
    "question": "Why is Sigmoid'(+2.0) = 0.1050 actually larger than Tanh'(+2.0) = 0.0707 despite Tanh peaking 4x higher at z=0?",
    "answer": "Because Tanh's 2x inner scaling stretches z=+2 effectively to Sigmoid z=+4 (`narrower saturation band around 0`).",
    "hint": "2x stretch intuition."
  },
  {
    "id": "ac9_faq_10_sm_trace",
    "question": "In Worked Example 1 Part B, walk through Softmax on [2.0, 1.0, 0.1] after max-subtraction.",
    "answer": "Shifted [0, -1, -1.9] -> exp = [1.0, 0.3679, 0.1496] -> sum = 1.5175 -> [0.6590, 0.2424, 0.0986].",
    "hint": "Softmax trace."
  },
  {
    "id": "ac9_faq_11_shift100",
    "question": "What changes if logits equal [102.0, 101.0, 100.1] instead of [2.0, 1.0, 0.1]?",
    "answer": "Nothing! Subtracting max = 102.0 produces the exact same [0, -1, -1.9] -> [0.6590, 0.2424, 0.0986].",
    "hint": "Shift invariant."
  },
  {
    "id": "ac9_faq_12_ce_loss",
    "question": "When true label is Dog (y = [0, 1, 0]), compute Categorical Cross-Entropy Loss -ln(p_Dog).",
    "answer": "-ln(0.24243) = 1.4170.",
    "hint": "Loss value."
  },
  {
    "id": "ac9_faq_13_ce_grad",
    "question": "Compute the exact backprop gradient dL / dz = P - y when true class is Dog.",
    "answer": "[0.6590, 0.2424, 0.0986] - [0, 1, 0] = [+0.6590, -0.7576, +0.0986].",
    "hint": "Exact vector diff."
  },
  {
    "id": "ac9_faq_14_gsum",
    "question": "Verify why the gradient sum across all 3 classes in [+0.6590, -0.7576, +0.0986] equals 0.0000.",
    "answer": "Since sum P_k = 1 and sum y_k = 1, sum(P - y) MUST strictly vanish to 0.0000!",
    "hint": "Checksum rule."
  },
  {
    "id": "ac9_faq_15_t2",
    "question": "With Temperature T = 2.0 on [2.0, 1.0, 0.1], what happens to Cat probability 65.9%?",
    "answer": "Softens smoothly down to 50.17% ([0.5017, 0.3043, 0.1940]) while keeping Cat #1.",
    "hint": "T=2.0 check."
  },
  {
    "id": "ac9_faq_16_sign_inc",
    "question": "What if true label were Cat (y = [1, 0, 0]) instead? Would Cat's logit increase or decrease during gradient descent `z -= lr * grad`?",
    "answer": "grad_Cat = 0.6590 - 1.0 = -0.3410 < 0, so z_Cat -= lr*(-0.3410) INCREASES Cat's logit cleanly!",
    "hint": "Sign check."
  },
  {
    "id": "ac9_faq_17_at0",
    "question": "At z = 0, what do Step, Sigmoid, Tanh, and ReLU output cleanly?",
    "answer": "Step=1, Sigmoid=0.50, Tanh=0.00, ReLU=0.00.",
    "hint": "Origin tuple."
  },
  {
    "id": "ac9_faq_18_th1",
    "question": "What exact value of Tanh(1.0) matches 2*Sigmoid(2.0) - 1 cleanly?",
    "answer": "2*(0.8808) - 1 = +0.7616!",
    "hint": "Identity test."
  },
  {
    "id": "ac9_faq_19_chain_th",
    "question": "If downstream loss gradient flowing into Tanh(+2.0) is dL/da = -2.0, compute dL/dz.",
    "answer": "dL/dz = dL/da * tanh'(2.0) = -2.0 * 0.07065 = -0.1413.",
    "hint": "Chain rule step."
  },
  {
    "id": "ac9_faq_20_chain_rl",
    "question": "Compare dL/dz for the exact same upstream -2.0 gradient entering ReLU(+2.0).",
    "answer": "dL/dz = -2.0 * 1.0 = -2.0000 (> 14x stronger gradient preserved!).",
    "hint": "Chain comparison."
  },
  {
    "id": "ac9_faq_21_chain_neg",
    "question": "What if upstream gradient -2.0 arrives at ReLU(-2.0)?",
    "answer": "dL/dz = -2.0 * 0.0 = 0.0000 (completely blocked!).",
    "hint": "Blocked negative."
  },
  {
    "id": "ac9_faq_22_tie3",
    "question": "How do you evaluate Softmax quickly if all 3 logits tie identically `[5.0, 5.0, 5.0]`?",
    "answer": "Shift gives [0, 0, 0] -> exp = [1, 1, 1] -> uniform [1/3, 1/3, 1/3] immediately!",
    "hint": "Tie uniformity."
  },
  {
    "id": "ac9_faq_23_ln3",
    "question": "What is the Cross-Entropy Loss value on uniform [1/3, 1/3, 1/3]?",
    "answer": "-ln(1/3) = ln(3) = 1.0986 (`Karpathy Epoch-0 Init Check!`).",
    "hint": "Init entropy."
  },
  {
    "id": "ac9_faq_24_dbl_neg",
    "question": "Which single arithmetic bug reverses the sign of z in Part A cleanly?",
    "answer": "Mistaking (-0.6)*(-2.0) as negative -1.2 instead of positive +1.2!",
    "hint": "Sign care."
  },
  {
    "id": "ac9_faq_25_t10_prev",
    "question": "Ready for Practice Problems (Topic 10)—what multi-layer traces follow single-neuron checks?",
    "answer": "Full 2-layer MLP forward passes (`Input -> ReLU -> Linear -> Softmax`), backward chain rules, and architecture audits!",
    "hint": "Practice preview."
  }
];

export default topic9Questions;
