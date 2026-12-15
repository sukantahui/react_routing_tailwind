const topic5Questions = [
  {
    "id": "bs5_faq_1_def",
    "question": "What is a Decision Surface?",
    "answer": "The (D - 1)-dimensional boundary g_i(x) - g_j(x) = 0 inside R^D feature space where two classes tie cleanly.",
    "hint": "Class interface locus."
  },
  {
    "id": "bs5_faq_2_region",
    "question": "What is a Decision Region R_k?",
    "answer": "The subset of R^D where discriminant g_k(x) strictly exceeds every other class g_j(x).",
    "hint": "Disjoint partition."
  },
  {
    "id": "bs5_faq_3_dim",
    "question": "What is the dimension of a decision surface in 2D vs 3D vs 100D feature space?",
    "answer": "1D curve in 2D, 2D sheet in 3D, and 99D hypersurface inside 100D.",
    "hint": "Always D - 1."
  },
  {
    "id": "bs5_faq_4_drop_px",
    "question": "Why does dropping P(x) in Bayes discriminants not shift any decision surface?",
    "answer": "Because P(x) > 0 scales all classes identically, preserving exact rankings across x.",
    "hint": "Common scale factor."
  },
  {
    "id": "bs5_faq_5_monotone",
    "question": "Why does taking the natural logarithm ln() preserve exact decision surfaces?",
    "answer": "Because ln() is strictly monotonically increasing: a > b iff ln(a) > ln(b) for positive values.",
    "hint": "Monotone transformation."
  },
  {
    "id": "bs5_faq_6_grad",
    "question": "What direction does the gradient vector grad_x g(x) point at a boundary point g(x) = 0?",
    "answer": "Strictly perpendicular (orthogonal) to the tangent surface toward the positive g(x) class region.",
    "hint": "Normal direction."
  },
  {
    "id": "bs5_faq_7_cost_shift",
    "question": "How do asymmetric costs L_FP and L_FN affect the Log-Odds contour?",
    "answer": "They shift the boundary from ln[P(C1|x)/P(C0|x)] = 0 to ln(L_FP / L_FN).",
    "hint": "Constant level shift."
  },
  {
    "id": "bs5_faq_8_islands",
    "question": "Can a single smooth decision surface ever break into disconnected islands?",
    "answer": "Yes—non-linear discriminants like RBF mixtures or high-degree polynomials easily produce disconnected rings and pockets.",
    "hint": "Multi-island contour."
  },
  {
    "id": "bs5_faq_9_contours",
    "question": "What do the contours g(x) = +-2.2 signify in Log-Posterior Odds models?",
    "answer": "Regions where posterior confidence sits around 90% vs 10% (margin transition corridor).",
    "hint": "Confidence ribbons."
  },
  {
    "id": "bs5_faq_10_dt_step",
    "question": "Why are Decision Tree surfaces restricted to stair-step patterns?",
    "answer": "Univariate tree splits compare one axis coordinate at a time (x_j <= t), creating orthogonal hyperplanes.",
    "hint": "Axis-aligned splits."
  },
  {
    "id": "bs5_faq_11_sq_trap",
    "question": "What happens if you square all discriminants g_k(x)^2 before taking argmax?",
    "answer": "Wrong! Squaring is non-monotonic on negative numbers and reverses class rankings across half-spaces.",
    "hint": "Non-monotone danger."
  },
  {
    "id": "bs5_faq_12_k_pairs",
    "question": "How many pairwise boundaries can arise among K classes?",
    "answer": "Up to K(K - 1) / 2 pairwise interfaces, trimmed by argmax dominance.",
    "hint": "Combinatorial interfaces."
  },
  {
    "id": "bs5_faq_13_triple",
    "question": "What is a tie point / triple junction in 3-class feature space?",
    "answer": "An intersection where g_1(x) = g_2(x) = g_3(x), forming a vertex in 2D Voronoi space.",
    "hint": "Equal multi-class point."
  },
  {
    "id": "bs5_faq_14_debug",
    "question": "Why does visualizing 2D decision surfaces help prevent data leakage and overfitting?",
    "answer": "Wildly jagged tiny pockets wrapping stray training anomalies immediately expose memorization.",
    "hint": "Visual bias/var check."
  },
  {
    "id": "bs5_faq_15_slope_reg",
    "question": "How does L2 regularization affect the gradient slope across a linear decision surface?",
    "answer": "It shrinks ||w||, widening the soft probability transition ribbon between 10% and 90%.",
    "hint": "Softer transition."
  },
  {
    "id": "bs5_faq_16_mid",
    "question": "In Generative Bayes models, what causes a boundary to sit exactly halfway between class centroids?",
    "answer": "Equal priors P(C1)=P(C0), equal symmetric loss, and identical isotropic spherical covariances sigma^2 I.",
    "hint": "Minimum Euclidean rule."
  },
  {
    "id": "bs5_faq_17_lda_tilt",
    "question": "If covariance ellipses match only along one tilted orientation, does the halfway perpendicular bisector still hold?",
    "answer": "No—Mahalanobis LDA tilts the linear boundary along Sigma^-1 (mu_1 - mu_0) instead of raw mu_1 - mu_0!",
    "hint": "Covariance tilt."
  },
  {
    "id": "bs5_faq_18_scale_w",
    "question": "Can two distinct models yield identical 0.50 decision surfaces yet completely different confidence predictions?",
    "answer": "Yes—e.g. w vs 10*w share the exact same 0.50 line w^T x + b = 0 while differing dramatically in confidence steepness!",
    "hint": "Margin scaling."
  },
  {
    "id": "bs5_faq_19_iso",
    "question": "What is an iso-probability contour?",
    "answer": "A locus of inputs x sharing an identical posterior value P(C_1 | x) = alpha.",
    "hint": "Constant-probability curve."
  },
  {
    "id": "bs5_faq_20_adv",
    "question": "Why can high-dimensional adversarial examples sit nanometers from any deep network boundary?",
    "answer": "In R^1000, small perturbations aligned along grad_x g aggregate additively across 1,000 coordinates to cross g=0 cleanly!",
    "hint": "High-D gradient alignment."
  },
  {
    "id": "bs5_faq_21_eq_risk",
    "question": "In Bayes optimal classifiers, what happens at points right ON the decision surface?",
    "answer": "Both classes suffer equal expected conditional risk R(C_1 | x) == R(C_0 | x).",
    "hint": "Risk equilibrium."
  },
  {
    "id": "bs5_faq_22_disjoint",
    "question": "Can any two decision regions R_1 and R_2 overlap interior area?",
    "answer": "No—only measure-zero boundary points satisfy ties; interiors are mutually disjoint.",
    "hint": "Disjoint partition."
  },
  {
    "id": "bs5_faq_23_bias_tr",
    "question": "How does adding bias offset b shift g(x) = w^T x + b = 0 geometrically?",
    "answer": "Translates the hyperplane cleanly parallel to itself without rotating its normal orientation w.",
    "hint": "Pure translation."
  },
  {
    "id": "bs5_faq_24_gen_disc",
    "question": "What distinguishes generative Bayes surfaces from discriminative Logistic boundaries?",
    "answer": "Generative models estimate p(x | C_k) jointly (recovering exact density contours); discriminative models focus strictly on conditional separation.",
    "hint": "Density vs boundary."
  },
  {
    "id": "bs5_faq_25_lda_preview",
    "question": "Why does monotonic invariance matter in Topic 6's LDA derivation?",
    "answer": "Because taking ln() collapses Gaussian quadratic products right down into linear equations when Sigma_1 = Sigma_2!",
    "hint": "LDA simplification."
  }
];

export default topic5Questions;
