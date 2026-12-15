const topic2Questions = [
  {
    "id": "hl2_faq_1_orth",
    "question": "How do you prove w is normal to hyperplane w^T x + b = 0?",
    "answer": "For any x_1, x_2 on H, subtracting w^T x_1 + b = 0 from w^T x_2 + b = 0 gives w^T (x_2 - x_1) = 0.",
    "hint": "Dot zero proof."
  },
  {
    "id": "hl2_faq_2_dir_p1",
    "question": "Why does w point into the positive +1 territory rather than -1 territory?",
    "answer": "Stepping forward along +w increases w^T (x + eps*w) + b = eps ||w||^2 > 0 strictly positive.",
    "hint": "Positive outward step."
  },
  {
    "id": "hl2_faq_3_street",
    "question": "What is the Euclidean distance between parallel boundaries w^T x + b = +1 and w^T x + b = -1?",
    "answer": "Total distance = 2 / ||w||_2 (each half-margin measures 1 / ||w||_2).",
    "hint": "Street width 2/||w||."
  },
  {
    "id": "hl2_faq_4_orig_d",
    "question": "What is the perpendicular distance from Origin (0,...,0) to boundary 6x_1 - 8x_2 + 10 = 0?",
    "answer": "|10| / sqrt(6^2 + (-8)^2) = 10 / 10 = 1.00 Euclidean unit.",
    "hint": "Origin distance."
  },
  {
    "id": "hl2_faq_5_slope2d",
    "question": "In 2D line w_1 x_1 + w_2 x_2 + b = 0, what are the slope and y-intercept?",
    "answer": "x_2 = -(w_1 / w_2) x_1 - b / w_2 (slope -w_1/w_2, y-intercept -b/w_2).",
    "hint": "2D line form."
  },
  {
    "id": "hl2_faq_6_xproj",
    "question": "How do you compute the exact closest point x_perp on H to any query point x?",
    "answer": "x_perp = x - [ (w^T x + b) / ||w||_2^2 ] * w.",
    "hint": "Orthogonal projection."
  },
  {
    "id": "hl2_faq_7_adv",
    "question": "What is the absolute shortest L2 perturbation length required to flip a linear classifier's prediction at x?",
    "answer": "Exact signed distance magnitude |w^T x + b| / ||w||_2 along -sgn(f(x)) * w / ||w||_2!",
    "hint": "Min adversarial radius."
  },
  {
    "id": "hl2_faq_8_w2_0",
    "question": "If w_2 = 0 in 2D, what does the boundary look like?",
    "answer": "A strictly vertical straight line x_1 = -b / w_1 (ignores x_2 entirely).",
    "hint": "Vertical boundary."
  },
  {
    "id": "hl2_faq_9_par",
    "question": "How can you tell instantaneously if two hyperplanes w_1^T x + b_1 = 0 and w_2^T x + b_2 = 0 are parallel?",
    "answer": "Check whether w_1 and w_2 are scalar multiples (cosine similarity |u_1 . u_2| == 1.0).",
    "hint": "Parallel check."
  },
  {
    "id": "hl2_faq_10_widen",
    "question": "If 6x_1 - 8x_2 + 10 = 0 has street width 0.20, how do you widen the +-1 street to 2.00 units without moving the 0-wall?",
    "answer": "Divide ALL coefficients (w, b) cleanly by 10 -> 0.6x_1 - 0.8x_2 + 1.0 = 0 (`same plane, 10x smaller ||w||!`).",
    "hint": "Scaling street."
  },
  {
    "id": "hl2_faq_11_slab",
    "question": "What geometric shape do points satisfying `|w^T x + b| <= 1` carve inside R^D?",
    "answer": "A flat slab (`corridor/street`) bounded symmetrically between two parallel (D-1) hyperplanes.",
    "hint": "Margin slab."
  },
  {
    "id": "hl2_faq_12_convex",
    "question": "Are the positive half-space H+ and negative half-space H- guaranteed convex?",
    "answer": "Yes—every line segment joining two positive points remains strictly positive everywhere along the blend.",
    "hint": "Convex half-spaces."
  },
  {
    "id": "hl2_faq_13_d999",
    "question": "What is the dimension of a decision boundary in R^1000?",
    "answer": "999-dimensional flat affine hyperplane.",
    "hint": "Codimension 1."
  },
  {
    "id": "hl2_faq_14_opp",
    "question": "If two points lie on opposite sides of H, what sign does f(x_A) * f(x_B) have?",
    "answer": "Strictly negative (< 0).",
    "hint": "Opposite signs."
  },
  {
    "id": "hl2_faq_15_xai",
    "question": "In Explainable AI (XAI), why is x_perp used for linear counterfactuals?",
    "answer": "Shows the smallest realistic feature adjustment flipping a denied loan (`f < 0`) cleanly to approved (`f = 0`).",
    "hint": "Actionable counterfactual."
  },
  {
    "id": "hl2_faq_16_on_h",
    "question": "What happens if input x sits strictly ON the hyperplane?",
    "answer": "f(x) == 0, distance = 0, maximum ambiguity tie.",
    "hint": "Zero distance tie."
  },
  {
    "id": "hl2_faq_17_std_w",
    "question": "Why does standardizing features change the Euclidean orientation of `w`?",
    "answer": "Stretching an axis x_j scales its unit margin proportionally, equalizing perpendicular importance fairly across units.",
    "hint": "Unit scaling tilt."
  },
  {
    "id": "hl2_faq_18_b_shift",
    "question": "How does adding +2 to bias b shift x_1 = 3 (`x_1 - 3 = 0`)?",
    "answer": "Shifts x_1 - 1 = 0 cleanly left (`toward negative x_1`) by 2 units.",
    "hint": "Bias sign watch."
  },
  {
    "id": "hl2_faq_19_orig_p1",
    "question": "If f(0, 0) = +10 on 6x_1 - 8x_2 + 10 = 0, which side holds the origin?",
    "answer": "Positive Class +1 territory.",
    "hint": "Origin check."
  },
  {
    "id": "hl2_faq_20_min_w_max_s",
    "question": "Why is minimizing ||w||^2 algebraically identical to maximizing Street Width 2 / ||w||_2?",
    "answer": "Because 2 / ||w|| is strictly decreasing in ||w||—minimizing denominator maximizes fraction cleanly as a convex QP!",
    "hint": "Convex inverse."
  },
  {
    "id": "hl2_faq_21_flat",
    "question": "Does a linear boundary have varying normal curvature at different points?",
    "answer": "No—unlike Topic 10's curved ellipses, a hyperplane holds exact same constant normal w everywhere.",
    "hint": "Flat curvature zero."
  },
  {
    "id": "hl2_faq_22_par_gap",
    "question": "How do you measure signed Euclidean separation between two parallel planes w^T x + b_1 = 0 and w^T x + b_2 = 0?",
    "answer": "|b_1 - b_2| / ||w||_2.",
    "hint": "Parallel gap."
  },
  {
    "id": "hl2_faq_23_k2_only",
    "question": "Can a single hyperplane separate 3 distinct classes at once?",
    "answer": "No—needs multiple pairwise/multi-class hyperplanes (`argmax_k w_k^T x + b_k`).",
    "hint": "Binary two-way slice."
  },
  {
    "id": "hl2_faq_24_t3_prev",
    "question": "What happens when points violate the boundary margin slab (`0 < y*f < 1`)?",
    "answer": "Enters Topic 3's **Margin-Based Classification** slack corridor!",
    "hint": "Margin preview."
  },
  {
    "id": "hl2_faq_25_np_orth",
    "question": "How can NumPy test orthogonality of arbitrary vectors on H instantaneously?",
    "answer": "Check `abs(np.dot(w, x2 - x1)) < 1e-10`!",
    "hint": "Numeric check."
  }
];

export default topic2Questions;
