const topic6Questions = [
  {
    "id": "hl6_faq_1_proof",
    "question": "Prove why Constrained Soft-Margin SVM reduces cleanly to Unconstrained Hinge Loss.",
    "answer": "Minimizing C*xi_i subject to xi_i >= 1 - y*f and xi_i >= 0 forces xi_i* = max(0, 1 - y*f), removing all inequality constraints directly.",
    "hint": "Slack elimination."
  },
  {
    "id": "hl6_faq_2_lam_c",
    "question": "How do SVM penalty C and ML L2 hyperparameter lambda relate mathematically?",
    "answer": "lambda = 1 / (N * C) when averaging empirical hinge loss across N samples (`(1/N) sum Hinge + (lambda/2) ||w||^2`).",
    "hint": "Inverse scaling."
  },
  {
    "id": "hl6_faq_3_c_small",
    "question": "What happens to margin width and model variance when C decreases toward 0.01?",
    "answer": "Equivalent L2 lambda climbs steeply, forcing smaller ||w||_2 -> WIDER margin street and higher smoothing bias.",
    "hint": "Small C = wide."
  },
  {
    "id": "hl6_faq_4_c_big",
    "question": "When C explodes toward 10,000, what happens to Soft-Margin SVM?",
    "answer": "Effective L2 shrinks near zero, shrinking street tightly to penalize every margin violation (approaches rigid Hard Margin!).",
    "hint": "Large C = rigid."
  },
  {
    "id": "hl6_faq_5_conv",
    "question": "Do Primal Regularized Hinge SGD and Dual Kernel QP reach DIFFERENT solutions on linear separable data?",
    "answer": "No—strict convexity (`0.5 ||w||^2`) guarantees one exact unique global optimum `(w*, b*)`!",
    "hint": "Unique optimum."
  },
  {
    "id": "hl6_faq_6_primal_n",
    "question": "When should you run Primal Subgradient Descent (`Pegasos` / `LinearSVC`) instead of Dual QP (`SVC`)?",
    "answer": "On large datasets (`N > 50,000`) or sparse NLP features, where Dual's N x N kernel matrix explodes RAM while Primal stays O(D)!",
    "hint": "Primal N scalability."
  },
  {
    "id": "hl6_faq_7_dual_k",
    "question": "When is Dual QP strictly superior to Primal optimization?",
    "answer": "When applying non-linear Kernels (RBF / Polynomial) where explicit phi(x) is infinite-dimensional.",
    "hint": "Dual kernel trick."
  },
  {
    "id": "hl6_faq_8_kkt",
    "question": "Match Dual multiplier alpha_i to the 3 Hinge Loss regions.",
    "answer": "m > 1 -> alpha_i = 0 (safe); m == 1 -> 0 < alpha_i < C (free SV); m < 1 -> alpha_i = C (slack violator SV).",
    "hint": "KKT map."
  },
  {
    "id": "hl6_faq_9_gap",
    "question": "What is the Duality Gap in convex SVM verification?",
    "answer": "Primal_Objective(w) - Dual_Objective(alpha) >= 0; dropping cleanly toward 0.0 proves both Primal & Dual converged to optimality!",
    "hint": "Exact optimality certificate."
  },
  {
    "id": "hl6_faq_10_no_b",
    "question": "Why is the bias parameter `b` left unregularized in standard SVM Primal formulations?",
    "answer": "Penalizing b^2 breaks translation invariance along shifted coordinate frames.",
    "hint": "No b penalty."
  },
  {
    "id": "hl6_faq_11_l1_l2",
    "question": "What distinguishes `L1-SVM` (`standard Hinge`) from `L2-SVM` (`Squared Hinge`)?",
    "answer": "L2-SVM minimizes `0.5 ||w||^2 + C sum max(0, 1 - y*f)^2`, smoothing the m=1 kink at the cost of stronger outlier pull.",
    "hint": "L1 vs L2 slack."
  },
  {
    "id": "hl6_faq_12_peg",
    "question": "Why does Pegasos step size decay as `eta_t = 1 / (lambda * t)`?",
    "answer": "Balances strongly convex `lambda * w` shrinkage with bounded hinge subgradient to achieve `O(1/(lambda*eps))` convergence independent of N!",
    "hint": "Pegasos rate."
  },
  {
    "id": "hl6_faq_13_forget_n",
    "question": "What changes if you pass unscaled `lambda = 0.01` without dividing by N when converting `C = 1` on `N = 50,000`?",
    "answer": "Your L2 penalty becomes 50,000x too strong compared to SVM `C = 1`, collapsing accuracy cleanly!",
    "hint": "Forgot 1/N trap."
  },
  {
    "id": "hl6_faq_14_rep",
    "question": "Can Kernel Trick work directly inside Primal Hinge WITHOUT solving the Dual?",
    "answer": "Only implicitly via RFF / Nystrom explicit basis approximation (`or Representer Theorem w = sum beta_i K(., x_i)`!).",
    "hint": "Representer primal."
  },
  {
    "id": "hl6_faq_15_lr_dense",
    "question": "Why does Primal Logistic Regression NEVER produce exact `alpha_i = 0` Support Vectors?",
    "answer": "Log-Loss has zero flat elbow zone; exp(-m) keeps all weights active across every point.",
    "hint": "Dense Logistic."
  },
  {
    "id": "hl6_faq_16_c0",
    "question": "Verify what happens if `C = 0` strictly (`Zero slack penalty`).",
    "answer": "Objective reduces purely to min 0.5 ||w||^2 -> `w = 0` collapses completely ignoring data!",
    "hint": "Collapsed C=0."
  },
  {
    "id": "hl6_faq_17_w_rec",
    "question": "How do Support Vectors reconstruct `w*` directly from Dual multipliers?",
    "answer": "w* = sum_{i=1}^N alpha_i y_i x_i (`receiving zero contribution wherever y_i f_i > 1`).",
    "hint": "Representer sum."
  },
  {
    "id": "hl6_faq_18_slater",
    "question": "Why are KKT complementary slackness conditions guaranteed zero error at global convergence?",
    "answer": "Because convex quadratic objective + affine linear constraints satisfy Slater's condition cleanly.",
    "hint": "Strong duality."
  },
  {
    "id": "hl6_faq_19_c_bal",
    "question": "What if a dataset is imbalanced (`10:1`)—can SVM weight `C_+` and `C_-` separately?",
    "answer": "Yes! Setting `C_+ = 10 * C_-` (`class_weight='balanced'`) raises minority Hinge slopes 10x directly.",
    "hint": "Balanced C."
  },
  {
    "id": "hl6_faq_20_calc_l",
    "question": "Check quick arithmetic: N = 200, C = 0.5 -> what equals matching L2 lambda in `(1/N) sum Hinge + (lambda/2)||w||^2`?",
    "answer": "1 / (200 * 0.5) = 1 / 100 = 0.01.",
    "hint": "Quick calc."
  },
  {
    "id": "hl6_faq_21_calc_c",
    "question": "Check reverse: N = 500, lambda = 0.004 -> what equals matching SVM penalty C?",
    "answer": "C = 1 / (500 * 0.004) = 1 / 2.0 = 0.50.",
    "hint": "Reverse calc."
  },
  {
    "id": "hl6_faq_22_pt_line",
    "question": "Does linear SVM primal hinge loss support GPU mini-batch PyTorch training directly?",
    "answer": "Yes—one single line `torch.clamp(1.0 - y * logits, min=0.0).mean() + 0.5 * lam * (w**2).sum()` trains effortlessly on GPUs!",
    "hint": "PyTorch primal line."
  },
  {
    "id": "hl6_faq_23_rec_b",
    "question": "Why isn't `b` computed straight from `w = sum alpha y x`?",
    "answer": "Bias `b` must be recovered from any Free Support Vector (`0 < alpha_i < C`) where exact gutter `y_i(w^T x_i + b) = 1` holds -> `b = y_i - w^T x_i`!",
    "hint": "Recovering b."
  },
  {
    "id": "hl6_faq_24_w1_prev",
    "question": "Topic 7 next executes full step-by-step Hinge Loss Calculation across 4-5 points—ready for Worked Example 1?",
    "answer": "Confirm signed convention `y in {-1, +1}` and formula `max(0, 1 - y * f)` cleanly!",
    "hint": "Worked Example 1 preview."
  },
  {
    "id": "hl6_faq_25_xi_add",
    "question": "Check: at C=2.0, if slack xi_i = 0.75, how much does sample i add directly to Primal SVM cost?",
    "answer": "C * xi_i = 2.0 * 0.75 = +1.50.",
    "hint": "Slack contribution."
  }
];

export default topic6Questions;
