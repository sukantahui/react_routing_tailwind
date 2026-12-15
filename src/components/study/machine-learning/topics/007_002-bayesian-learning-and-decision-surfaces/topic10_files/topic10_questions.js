const topic10Questions = [
  {
    "id": "bs10_faq_1_int",
    "question": "In g_L(x) = 2x_1 - 3x_2 + 6 = 0, what are the x_1 and x_2 axis intercepts?",
    "answer": "Setting x_2=0 gives x_1=-3 (-3, 0); setting x_1=0 gives x_2=+2 (0, 2).",
    "hint": "Axis intercepts."
  },
  {
    "id": "bs10_faq_2_norm_div",
    "question": "Why is the distance of (4, 1) from 2x_1 - 3x_2 + 6 = 0 equal to 3.051 instead of 11?",
    "answer": "You must divide score g(4,1) = +11 by normal vector Euclidean length ||[2, -3]||_2 = sqrt(13) = 3.6056.",
    "hint": "Norm division."
  },
  {
    "id": "bs10_faq_3_orig",
    "question": "Compute the perpendicular distance of the coordinate origin (0, 0) from 2x_1 - 3x_2 + 6 = 0.",
    "answer": "|6| / sqrt(13) = 1.6641 units, sitting cleanly on the Class +1 side (g(0,0) = +6 > 0).",
    "hint": "Origin clearance."
  },
  {
    "id": "bs10_faq_4_sens_coord",
    "question": "In g_L = 2x_1 - 3x_2 + 6, which coordinate moves predictions faster per unit change?",
    "answer": "x_2 has magnitude |-3| = 3 compared to x_1's 2, exerting 1.5x stronger push (downward into C1).",
    "hint": "Coordinate sensitivity."
  },
  {
    "id": "bs10_faq_5_cf",
    "question": "How do you find the closest counterfactual point on w^T x + b = 0 from Q = (-5, 2)?",
    "answer": "Apply x_proj = Q - [g_L(Q) / ||w||^2] * w = (-5, 2) - (-10/13)[2, -3] = (-3.462, -0.308).",
    "hint": "Orthogonal edit."
  },
  {
    "id": "bs10_faq_6_verify_proj",
    "question": "Double-check x_proj = (-45/13, -4/13): why does plugging it back into 2x_1 - 3x_2 + 6 give 0?",
    "answer": "2(-45/13) - 3(-4/13) + 6 = (-90 + 12 + 78)/13 = 0/13 = 0 exact!",
    "hint": "Algebraic verification."
  },
  {
    "id": "bs10_faq_7_canon",
    "question": "How do you rewrite x_1^2 + 4x_2^2 - 16 = 0 into standard conic ellipse form?",
    "answer": "Move 16 right and divide by 16: x_1^2/16 + x_2^2/4 = 1, giving a = 4 and b = 2.",
    "hint": "Canonical form."
  },
  {
    "id": "bs10_faq_8_wide_x1",
    "question": "Which axis stretches wider on x_1^2 + 4x_2^2 = 16: x_1 or x_2?",
    "answer": "x_1 stretches +-4 (width 8), twice as wide as x_2's +-2 (height 4)—smaller x_1^2 coefficient = wider stretch!",
    "hint": "Inverse coefficient rule."
  },
  {
    "id": "bs10_faq_9_in21",
    "question": "For point (2, 1) under x_1^2 + 4x_2^2 - 16 = 0, does it fall inside or outside?",
    "answer": "2^2 + 4(1^2) - 16 = 4 + 4 - 16 = -8 < 0 -> strictly INSIDE the ellipse.",
    "hint": "Point test inside."
  },
  {
    "id": "bs10_faq_10_out3",
    "question": "For point (3, 1.5), is it safe or breached?",
    "answer": "3^2 + 4(1.5^2) - 16 = 9 + 9 - 16 = +2 > 0 -> OUTSIDE into fault zone.",
    "hint": "Point test outside."
  },
  {
    "id": "bs10_faq_11_grad_tips",
    "question": "Compute the outward gradient grad_x g_Q at boundary tips (4, 0) and (0, 2).",
    "answer": "grad = [2x_1, 8x_2] gives [8, 0] at (4, 0) vs [0, 16] at (0, 2)—twice steeper vertically!",
    "hint": "Curved sensitivity."
  },
  {
    "id": "bs10_faq_12_hyp",
    "question": "Can a 2D decision boundary with equation x_1^2 - x_2^2 - 4 = 0 be an ellipse?",
    "answer": "No—opposite coefficient signs (+1 vs -1) produce an open two-branch Hyperbola!",
    "hint": "Sign dictates conic."
  },
  {
    "id": "bs10_faq_13_para",
    "question": "What conic does x_1^2 + 0*x_2^2 - 4x_2 = 0 form?",
    "answer": "A Parabola x_2 = x_1^2 / 4 because one quadratic term vanishes!",
    "hint": "Degenerate rank-1."
  },
  {
    "id": "bs10_faq_14_scale_inv",
    "question": "If we double ALL weights in 2x_1 - 3x_2 + 6 = 0 -> 4x_1 - 6x_2 + 12 = 0, does signed distance change?",
    "answer": "No! Numerator doubles to +22 AND denominator ||w|| doubles to 2 sqrt(13), preserving exact +3.051 distance.",
    "hint": "Distance scale invariance."
  },
  {
    "id": "bs10_faq_15_par",
    "question": "How do you check whether linear hyperplane 2x_1 - 3x_2 + 6 = 0 is parallel to 4x_1 - 6x_2 - 9 = 0?",
    "answer": "Their normal vectors [2, -3] and [4, -6] are scalar multiples (ratio 1:2 -> cosine similarity = 1.0 -> parallel!).",
    "hint": "Parallel check."
  },
  {
    "id": "bs10_faq_16_gap",
    "question": "How far apart sit those two parallel walls 4x_1 - 6x_2 + 12 = 0 and 4x_1 - 6x_2 - 9 = 0?",
    "answer": "|12 - (-9)| / sqrt(16 + 36) = 21 / (2 sqrt(13)) = 2.912 units apart!",
    "hint": "Parallel gap."
  },
  {
    "id": "bs10_faq_17_neg_a",
    "question": "What if a quadratic boundary matrix A has negative eigenvalues only (e.g. -x_1^2 - 4x_2^2 + 16 = 0)?",
    "answer": "Same closed ellipse x_1^2/16 + x_2^2/4 = 1, just flipping inside label from g < 0 to g > 0!",
    "hint": "Sign flip labels."
  },
  {
    "id": "bs10_faq_18_qda_cent",
    "question": "Why does QDA commonly yield ellipses centered near class centroids?",
    "answer": "Subtracting Gaussian covariance quadratic forms centers quadratic wells around whichever class has narrower Sigma_k.",
    "hint": "Centroid alignment."
  },
  {
    "id": "bs10_faq_19_sig11",
    "question": "If g_L(x) denotes log-odds ln(P1/P0), what exact probability does query P=(4,1) with g_L = +11 carry?",
    "answer": "sigmoid(11) = 1 / (1 + e^-11) = 99.9983% Class C_1 confidence!",
    "hint": "Log-odds to prob."
  },
  {
    "id": "bs10_faq_20_shrink_w",
    "question": "Whereas if ||w|| shrinks 10x (0.2x_1 - 0.3x_2 + 0.6 = 0), what happens to Euclidean distance vs probability?",
    "answer": "Euclidean margin stays 3.051 units IDENTICALLY, while g(4,1) drops to +1.1 -> sigmoid(1.1) = 75.0% confidence!",
    "hint": "Geometry vs confidence."
  },
  {
    "id": "bs10_faq_21_junc",
    "question": "What happens at points where TWO hyperplanes intersect in a multi-class boundary?",
    "answer": "Both g_1 = g_2 and g_2 = g_3 hold simultaneously, creating a multi-class boundary edge/vertex.",
    "hint": "Junction locus."
  },
  {
    "id": "bs10_faq_22_rot",
    "question": "What geometric transform rotates 2x_1 - 3x_2 + 6 = 0 cleanly horizontal?",
    "answer": "Applying orthogonal 2D rotation matrix aligning w = [2, -3]/sqrt(13) directly onto the vertical y-axis.",
    "hint": "Basis alignment."
  },
  {
    "id": "bs10_faq_23_tang",
    "question": "How can you compute exact normal tangent vector on ANY implicit boundary g(x_1, x_2) = 0?",
    "answer": "Rotate gradient [gx_1, gx_2] by 90 degrees -> [-gx_2, gx_1], guaranteeing dot product = 0!",
    "hint": "Tangent trick."
  },
  {
    "id": "bs10_faq_24_chk_int",
    "question": "Which check catches arithmetic slips quickest in Exam Question Part B?",
    "answer": "Plugging BOTH axis intercepts (4, 0) and (0, 2) back into raw g_Q to verify exact 0.0!",
    "hint": "Intercept sanity check."
  },
  {
    "id": "bs10_faq_25_ready",
    "question": "Ready for Practice Problems next—what skills do Topics 9 & 10 unlock together?",
    "answer": "Solving unseen end-to-end Bayesian risk tables AND decoding/constructing exact linear & quadratic decision boundaries cleanly!",
    "hint": "Capstone readiness."
  }
];

export default topic10Questions;
