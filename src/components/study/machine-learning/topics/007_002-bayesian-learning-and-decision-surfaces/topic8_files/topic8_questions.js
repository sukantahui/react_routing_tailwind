const topic8Questions = [
  {
    "id": "bs8_faq_1_ovr_fix",
    "question": "How does multi-class argmax_k g_k(x) handle ambiguous spaces better than hard One-vs-Rest?",
    "answer": "Every point x maps cleanly to whichever single class maximizes continuous score, leaving zero blank unclassified zones.",
    "hint": "Zero deadlocks."
  },
  {
    "id": "bs8_faq_2_convex",
    "question": "Why are K-class linear classification regions R_k guaranteed to be convex?",
    "answer": "Each R_k equals an intersection of K - 1 linear half-spaces, and intersections of convex sets remain convex.",
    "hint": "Half-space theorem."
  },
  {
    "id": "bs8_faq_3_ovo_loop",
    "question": "What happens inside One-vs-One voting if 3 binary models predict (1>2, 2>3, 3>1)?",
    "answer": "Creates a circular voting tie triangle resolved cleanly by switching to continuous pairwise margins or softmax.",
    "hint": "Condorcet loop."
  },
  {
    "id": "bs8_faq_4_top2",
    "question": "What is a Top-2 margin in multi-class classification?",
    "answer": "The difference P_(1)(x) - P_(2)(x) between top winning probability and runner-up probability.",
    "hint": "Nearest boundary clearance."
  },
  {
    "id": "bs8_faq_5_zero_margin",
    "question": "Where are Top-2 margins near zero?",
    "answer": "Right along pairwise boundaries (g_i = g_j) and at triple-junction vertices.",
    "hint": "Boundary proximity."
  },
  {
    "id": "bs8_faq_6_temp_inv",
    "question": "How does Temperature Scaling preserve 100% of predicted labels?",
    "answer": "Dividing all logits by positive T > 0 multiplies outputs monotonically without changing relative argmax ranking.",
    "hint": "Monotone scaling."
  },
  {
    "id": "bs8_faq_7_t_dir",
    "question": "When should Temperature T be tuned > 1 vs < 1?",
    "answer": "T > 1 softens overconfident deep net cliff boundaries; T < 1 sharpens overly flat underconfident outputs.",
    "hint": "Calibration tuning."
  },
  {
    "id": "bs8_faq_8_collapse",
    "question": "What causes Rare-Class Collapse (pinching) in multi-class linear models?",
    "answer": "Severe class imbalance forces tiny P(C_rare) biases negative, shrinking R_rare until it drops below majority planes.",
    "hint": "Imbalance pinching."
  },
  {
    "id": "bs8_faq_9_fix_pinch",
    "question": "How do you prevent rare-class pinching without re-collecting data?",
    "answer": "Increase minority bias offset by +ln(cost_ratio / balance_ratio) or evaluate risk matrix argmin R(a_i | x).",
    "hint": "Cost-adjusted intercept."
  },
  {
    "id": "bs8_faq_10_nl_convex",
    "question": "Can nonlinear Neural Network regions R_k break convexity into multiple separate islands?",
    "answer": "Yes—composing hidden layers or RBF kernels easily produces U-shapes and disconnected pockets per class.",
    "hint": "Non-convex flexibility."
  },
  {
    "id": "bs8_faq_11_ece",
    "question": "What is Expected Calibration Error (ECE)?",
    "answer": "Weighted average absolute difference between predicted bin confidence and true bin empirical accuracy.",
    "hint": "Calibration metric."
  },
  {
    "id": "bs8_faq_12_high_err",
    "question": "Why is checking validation accuracy ONLY near low-margin points insufficient?",
    "answer": "You must also audit high-margin wrong predictions (`confidence > 0.90` misses!) which expose leaks or distribution shift!",
    "hint": "Overconfident error check."
  },
  {
    "id": "bs8_faq_13_triple",
    "question": "At a 3-class triple-junction under uniform priors and symmetric loss, what do posteriors roughly equal?",
    "answer": "Each of the three meeting classes scores approximately 1/3 (~33.3%).",
    "hint": "Triple equilibrium."
  },
  {
    "id": "bs8_faq_14_pair_count",
    "question": "How many distinct boundary walls can at most separate K classes linearly?",
    "answer": "Up to K(K - 1) / 2 pairwise hyperplanes.",
    "hint": "Pairwise bound."
  },
  {
    "id": "bs8_faq_15_pair_eq",
    "question": "Why is pairwise hyperplane i-j given by (w_i - w_j)^T x + (b_i - b_j) = 0?",
    "answer": "Directly solves g_i(x) = g_j(x) for linear scores w_i^T x + b_i = w_j^T x + b_j.",
    "hint": "Algebraic subtraction."
  },
  {
    "id": "bs8_faq_16_tree_bnd",
    "question": "Does a Decision Tree have smooth or jagged classification boundaries?",
    "answer": "Strictly orthogonal axis-aligned stair-steps unless rotated/oblique splits are used.",
    "hint": "Stepwise boundaries."
  },
  {
    "id": "bs8_faq_17_knn_smooth",
    "question": "Why are K-Nearest-Neighbor boundaries rough at k = 1 and smooth at k = 25?",
    "answer": "k = 1 Voronoi tessellation surrounds every single noisy training point individually; larger k averages local voting neighborhoods.",
    "hint": "Smoothing via k."
  },
  {
    "id": "bs8_faq_18_feat_drop",
    "question": "What is the Decision Boundary sensitivity under feature permutation?",
    "answer": "Linear and tree boundaries depend only on relevant coordinates; dropping noisy features stabilizes boundaries smoothly.",
    "hint": "Dimensional noise."
  },
  {
    "id": "bs8_faq_19_rej_strip",
    "question": "In Bayes optimal classification, how do Reject boundaries surround class borders?",
    "answer": "Forms a narrow buffer strip enclosing g_i(x) = g_j(x) where max_k P(C_k | x) < 1 - lambda_r.",
    "hint": "Buffer corridor."
  },
  {
    "id": "bs8_faq_20_pos_supp",
    "question": "Can Softmax multi-class probability ever output exact 0.0 or 1.0 mathematically?",
    "answer": "No—exp(z) stays strictly positive for finite z (only numeric float64 saturation hits 0 or 1).",
    "hint": "Positive support."
  },
  {
    "id": "bs8_faq_21_l2_vor",
    "question": "How does adding L2 weight decay affect multi-class Voronoi walls?",
    "answer": "Shrinks ||w_i - w_j||, widening soft probability corridors gracefully between class cells.",
    "hint": "Margin softness."
  },
  {
    "id": "bs8_faq_22_dom",
    "question": "What happens if two classes share identical weight vectors w_1 = w_2?",
    "answer": "If b_1 > b_2, Class 2 disappears completely everywhere (`dominated class`).",
    "hint": "Strict dominance."
  },
  {
    "id": "bs8_faq_23_adv",
    "question": "Why do Vision Transformers & CNNs suffer adversarial boundary vulnerability despite clean accuracy?",
    "answer": "High-D piecewise boundaries pass shockingly close to real test manifolds along non-robust pixel directions.",
    "hint": "Margin fragility."
  },
  {
    "id": "bs8_faq_24_ens",
    "question": "How can ensemble averaging sharpen vs widen boundary uncertainty cleanly?",
    "answer": "Disagreeing models near sparse gaps automatically push averaged posteriors back toward uncertain ~0.50 zones!",
    "hint": "Ensemble calibration."
  },
  {
    "id": "bs8_faq_25_bridge",
    "question": "Ready for Worked Examples 1 & 2 next—what stays constant between Bayes Inference and Decision Surfaces?",
    "answer": "Bayesian posteriors P(C_k | x) provide exact odds, while cost loss matrices + discriminant geometry draw exact boundaries.",
    "hint": "Unified bridge."
  }
];

export default topic8Questions;
