const topic4Questions = [
  {
    "id": "hl4_faq_1_def",
    "question": "What is the exact algebraic formula for Binary Hinge Loss?",
    "answer": "L(y, f(x)) = max(0, 1 - y * f(x)), requiring signed targets y in {-1, +1}.",
    "hint": "Piecewise linear."
  },
  {
    "id": "hl4_faq_2_name",
    "question": "Why is the function called 'Hinge' Loss?",
    "answer": "Plotting loss against m = y*f(x) forms two straight pieces bending sharply at m = +1.0 like a flat door hinge.",
    "hint": "Geometric kink."
  },
  {
    "id": "hl4_faq_3_m1",
    "question": "At what exact value of margin m = y * f(x) does Hinge Loss become exact 0.0?",
    "answer": "At all margins m >= +1.0.",
    "hint": "Margin gate."
  },
  {
    "id": "hl4_faq_4_surr",
    "question": "Why do classification optimizers use Hinge Loss instead of minimizing true 0-1 count directly?",
    "answer": "0-1 step loss is non-convex and holds zero derivative everywhere away from 0; Hinge provides a smooth convex gradient-friendly upper bound.",
    "hint": "Convex surrogate."
  },
  {
    "id": "hl4_faq_5_eval",
    "question": "Evaluate Hinge Loss at m = +0.75 vs m = -0.75.",
    "answer": "At +0.75 -> max(0, 0.25) = 0.25; at -0.75 -> max(0, 1.75) = 1.75.",
    "hint": "Quick evaluation."
  },
  {
    "id": "hl4_faq_6_inside",
    "question": "Can a sample be predicted with 100% correct label sign yet STILL incur positive Hinge Loss?",
    "answer": "Yes—any sample sitting in 0 < y*f(x) < +1.0 receives positive loss `1 - m` pushing it further outside the safety corridor.",
    "hint": "Inside gutter penalty."
  },
  {
    "id": "hl4_faq_7_vs_mse",
    "question": "Why does Hinge Loss outperform MSE (`(1 - m)^2`) dramatically on linear classification?",
    "answer": "MSE heavily penalizes even correctly classified high-confidence outliers (`m = +20`), wrecking boundaries, while Hinge scores exact 0.0 for all m >= 1.",
    "hint": "Super-safe failure of MSE."
  },
  {
    "id": "hl4_faq_8_vs_log",
    "question": "How does Hinge Loss compare to Logistic Log-Loss ln(1 + e^-m) at large positive m = +5?",
    "answer": "Hinge is exact 0.0 (`0 gradient, sparse SVs!`); Logistic remains small positive > 0 (`every point nudges weights slightly`).",
    "hint": "Sparsity edge."
  },
  {
    "id": "hl4_faq_9_vs_sqh",
    "question": "How does Hinge Loss resist noisy mislabeled outliers better than Squared Hinge?",
    "answer": "For severe m << 0 mistakes, Hinge penalty grows linearly with constant slope magnitude 1, whereas Squared Hinge grows quadratically (`2*(1 - m)` pull!).",
    "hint": "Linear outlier resistance."
  },
  {
    "id": "hl4_faq_10_subgrad",
    "question": "What subgradient values are mathematically valid right at exact elbow kink m = +1.0?",
    "answer": "Any multiplier inside closed convex subdifferential [-1, 0] (most code chooses 0 or -y*x cleanly).",
    "hint": "Subdifferential kink."
  },
  {
    "id": "hl4_faq_11_perc_0",
    "question": "Wait: can Perceptron Loss `max(0, -y*f)` maximize safety margin just like Hinge `max(0, 1 - y*f)`?",
    "answer": "No! Placing the hinge elbow at 0 allows thin razor edges (`or even w=0, b=0 with 0 loss!`) whereas 1 demands non-trivial separation width.",
    "hint": "Why +1 matters."
  },
  {
    "id": "hl4_faq_12_need_l2",
    "question": "Why must Hinge Loss ALWAYS pair with L2 weight decay `lambda ||w||^2` (`covered in Topic 6`)?",
    "answer": "Without L2 bounding ||w||, separable clouds inflate w -> infinity cleanly to crush Hinge Loss toward 0 with zero margin gain!",
    "hint": "Scale regularization."
  },
  {
    "id": "hl4_faq_13_mc",
    "question": "Write the Multiclass Crammer-Singer Hinge Loss formula across K classes.",
    "answer": "max(0, 1 + max_{k != y} f_k(x) - f_y(x)).",
    "hint": "Top runner-up margin."
  },
  {
    "id": "hl4_faq_14_pt_api",
    "question": "Does PyTorch `nn.HingeEmbeddingLoss` equal standard binary SVM margin loss?",
    "answer": "Note carefully: `HingeEmbeddingLoss` compares distance embedding pairs (`1 - x` vs `max(0, margin - x)`), whereas binary margin classification uses `max(0, 1 - y*f)` directly!",
    "hint": "API caveat."
  },
  {
    "id": "hl4_faq_15_skl",
    "question": "Which loss matches Scikit-Learn `LinearSVC`'s default setting?",
    "answer": "`loss='squared_hinge'` (`max(0, 1 - y*f)^2`) for faster smooth dual convergence unless switched to `'hinge'`.",
    "hint": "Sklearn default."
  },
  {
    "id": "hl4_faq_16_all_safe",
    "question": "What happens if all training samples achieve `y_i * f_i >= +1.0` simultaneously?",
    "answer": "Total Hinge Loss sums cleanly to exact `0.000`, marking full linear separation with safety street >= 2/||w||.",
    "hint": "Perfect margin fit."
  },
  {
    "id": "hl4_faq_17_deep_hl",
    "question": "Can deep neural networks use Softmax Cross-Entropy OR Multiclass Hinge on the final output head?",
    "answer": "Yes—Tang (2013) famously showed Deep ConvNets trained with L2-SVM Multiclass Hinge match or beat Softmax slightly on vision tasks (`L2-SVM head`).",
    "hint": "Deep SVM head."
  },
  {
    "id": "hl4_faq_18_no_reg",
    "question": "Why doesn't Hinge Loss work directly for regression targets y in R?",
    "answer": "Hinge strictly tests sign-agreement product `y * f` (`regression uses L1, L2, or Epsilon-Insensitive Tube SVR loss!`).",
    "hint": "SVR epsilon tube."
  },
  {
    "id": "hl4_faq_19_svr_twin",
    "question": "Compare Hinge `max(0, 1 - y*f)` vs SVR Epsilon-Tube `max(0, |y - f| - eps)` geometrically.",
    "answer": "Both build dead zero-gradient safety bands (`margin corridor` in Hinge; `error tolerance tube` in SVR) yielding sparse Support Vectors!",
    "hint": "Dual sparsity twins."
  },
  {
    "id": "hl4_faq_20_fast",
    "question": "How fast does one batch subgradient pass of Hinge Loss run?",
    "answer": "O(N_batch * D) vectorized dot products—scalable directly to millions of samples.",
    "hint": "Linear pass speed."
  },
  {
    "id": "hl4_faq_21_weight_c",
    "question": "What does adding sample weight alpha_i (`C_pos != C_neg`) do to Hinge Loss?",
    "answer": "Assigns higher slope `-C_pos` onto rare costly minority mistakes cleanly (`cost-sensitive SVM`).",
    "hint": "Weighted hinge."
  },
  {
    "id": "hl4_faq_22_neg_ex",
    "question": "Check: at y = -1 and f(x) = +2.0, compute L_hinge and dL/df.",
    "answer": "m = -2.0 -> L = max(0, 1 - (-2)) = 3.00; dL/df = -y = +1.0 (push f strongly negative!).",
    "hint": "Negative target check."
  },
  {
    "id": "hl4_faq_23_safe_neg",
    "question": "Check: at y = -1 and f(x) = -2.0, compute L_hinge and dL/df.",
    "answer": "m = +2.0 -> L = max(0, 1 - 2) = 0.00; dL/df = 0.0.",
    "hint": "Safe negative check."
  },
  {
    "id": "hl4_faq_24_pegasos",
    "question": "Why did Pegasos (`Shalev-Shwartz 2007`) revolutionize large-scale Linear Hinge training?",
    "answer": "Proved stochastic subgradient descent with step `1/(lambda*t)` + projection converges to eps accuracy in `O(1 / (lambda*eps))` independent of huge N!",
    "hint": "Pegasos bound."
  },
  {
    "id": "hl4_faq_25_t5_prev",
    "question": "Topic 5 dives straight into Hinge Loss Intuition—why is zero loss beyond `m >= 1` the secret behind Support Vector Sparsity?",
    "answer": "Because ignoring comfortably right points concentrates 100% of optimization pull purely on ambiguous edge anchors!",
    "hint": "Intuition preview."
  }
];

export default topic4Questions;
