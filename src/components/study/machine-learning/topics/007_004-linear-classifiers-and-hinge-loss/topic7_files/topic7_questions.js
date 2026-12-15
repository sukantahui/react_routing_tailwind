const topic7Questions = [
  {
    "id": "hl7_faq_1_p1p4",
    "question": "In Worked Example 1, why did P1 and P4 have zero Hinge Loss?",
    "answer": "Because m_1 = +1.20 >= 1.0 and m_4 = +1.30 >= 1.0 sat cleanly beyond the +1.0 margin gutter.",
    "hint": "Outside corridor."
  },
  {
    "id": "hl7_faq_2_p2",
    "question": "Why did P2 (`[1, 2], y=+1`) receive Hinge Loss = 0.80 despite positive score +0.20?",
    "answer": "Right prediction sign (+0.20 > 0), yet falls 0.80 short of required +1.0 margin clearance.",
    "hint": "Gutter penalty."
  },
  {
    "id": "hl7_faq_3_p3",
    "question": "Why did P3 (`[-0.5, -2], y=-1`) yield f = +0.70 and Hinge Loss = 1.70?",
    "answer": "m_3 = (-1)*(+0.70) = -0.70 -> max(0, 1 - (-0.70)) = 1.70 (`1.0 base + 0.70 wrong-side penetration!`).",
    "hint": "Misclass formula."
  },
  {
    "id": "hl7_faq_4_l2",
    "question": "Compute 0.5 ||w||^2 for w = [1.0, -0.5] cleanly.",
    "answer": "0.5 * (1.0^2 + (-0.5)^2) = 0.5 * 1.25 = 0.625.",
    "hint": "L2 norm calc."
  },
  {
    "id": "hl7_faq_5_drop_14",
    "question": "Why didn't P1 or P4 appear inside grad_w = [-2.0, -8.5]?",
    "answer": "Points with m > 1.0 carry zero Hinge subgradient and drop completely out of weight updates.",
    "hint": "Sparsity in action."
  },
  {
    "id": "hl7_faq_6_p3_g",
    "question": "Verify why P3's gradient wrt w was [-0.5, -2.0] (`same signs as x_3!`).",
    "answer": "-y_3 * x_3 = -(-1) * [-0.5, -2.0] = +1 * [-0.5, -2.0] = [-0.5, -2.0].",
    "hint": "Double negative."
  },
  {
    "id": "hl7_faq_7_flip3",
    "question": "Explain geometrically why updating w_new = [1.10, -0.075] flipped P3 (`[-0.5, -2]`) immediately right!",
    "answer": "Moving w_2 from -0.50 up to -0.075 eliminated positive contamination inside f(P3), giving 1.1(-0.5) + (-0.075)(-2) + 0.2 = -0.20 < 0!",
    "hint": "Flip intuition."
  },
  {
    "id": "hl7_faq_8_new_h",
    "question": "Evaluate all four new Hinge values after the lr = 0.05 update step (`w_new = [1.10, -0.075]`).",
    "answer": "P1: f=+2.25 -> L=0; P2: f=+1.15 -> L=0; P3: f=-0.20 -> L=0.80; P4: f=-1.925 -> L=0 -> Hinge Sum drops 2.50 -> 0.80!",
    "hint": "Updated hinges."
  },
  {
    "id": "hl7_faq_9_jnew",
    "question": "Verify new total Primal Cost J_new after one step cleanly.",
    "answer": "0.5*(1.1^2 + (-0.075)^2) + 2.0*(0.80) = 0.6078 + 1.6000 = 2.2078!",
    "hint": "Exact J_new."
  },
  {
    "id": "hl7_faq_10_p2_clr",
    "question": "Why did P2 (`[1, 2], +1`) jump immediately to zero Hinge Loss (`+1.15 >= +1.0`) in just 1 update?",
    "answer": "Raising w_2 by +0.425 added +0.85 onto w^T P2 and +0.10 from w_1, shifting f_2 cleanly from +0.20 up to +1.15!",
    "hint": "Cleared P2."
  },
  {
    "id": "hl7_faq_11_no_b",
    "question": "Why wasn't L2 penalty applied to `b = 0.2` in Worked Example 1?",
    "answer": "Because standard SVM keeps bias intercept unregularized (`0.5 ||w||^2` excludes b) for spatial shift invariance.",
    "hint": "Bias unpenalized."
  },
  {
    "id": "hl7_faq_12_small_c",
    "question": "If `C` dropped cleanly from `2.0` to `0.2`, how would `w_new` prioritize shrinking `||w||` vs fixing `P2, P3`?",
    "answer": "L2 gradient `[1.0, -0.5]` would outweigh `0.2*[-1.5, -4.0] = [-0.3, -0.8]`, prioritizing shrinkage over margin violations.",
    "hint": "Small C shrinkage."
  },
  {
    "id": "hl7_faq_13_y01",
    "question": "What would Total Hinge Sum equal if we accidentally evaluated `y in {0, 1}` instead of `{-1, +1}` on P1..P4?",
    "answer": "P3 and P4 would yield `1.0 + 1.0 = 2.0` fixed gradient-dead constants regardless of model accuracy!",
    "hint": "Wrong encoding."
  },
  {
    "id": "hl7_faq_14_scale_n4",
    "question": "In Worked Example 1, notice Total Hinge = 2.50 across 4 points (`mean = 0.625`): when writing `0.5||w||^2 + C sum`, does dividing `C` by 4 rescale?",
    "answer": "Yes: `(1/4) sum Hinge` with `lambda = 1/(4*2) = 0.125` optimizes exact scaled `J / 8` cleanly.",
    "hint": "Scaling equivalence."
  },
  {
    "id": "hl7_faq_15_p3_dom",
    "question": "Which sample contributes the single largest share of initial Primal Objective `5.625`?",
    "answer": "P3 alone costs `C * 1.70 = 3.40` (`> 60% of the entire initial objective!`).",
    "hint": "Dominant error."
  },
  {
    "id": "hl7_faq_16_step_sz",
    "question": "Why use step size `lr = 0.05` instead of `lr = 10.0` in non-smooth Hinge Subgradient Descent?",
    "answer": "Subgradient descent oscillates across the `m = 1` kink unless step size stays small or decays (`e.g. 1/sqrt(t)`).",
    "hint": "Step decay stability."
  },
  {
    "id": "hl7_faq_17_p4_chk",
    "question": "Verify P4 (`[-2, -1], y=-1`) at `w = [1.0, -0.5], b = 0.2`: compute `f(P4)` cleanly.",
    "answer": "1.0(-2) + (-0.5)(-1) + 0.2 = -2.0 + 0.5 + 0.2 = -1.30; m = (-1)(-1.30) = +1.30.",
    "hint": "P4 check."
  },
  {
    "id": "hl7_faq_18_p1_chk",
    "question": "Verify P1 (`[2, 2], y=+1`) at `w = [1.0, -0.5], b = 0.2`: compute `f(P1)` cleanly.",
    "answer": "1.0(2) + (-0.5)(2) + 0.2 = 2.0 - 1.0 + 0.2 = +1.20; m = +1.20.",
    "hint": "P1 check."
  },
  {
    "id": "hl7_faq_19_p5_orig",
    "question": "Verify how adding feature `P5 = ([0, 0], +1)` changes Initial Objective `J` (`same w, b`).",
    "answer": "f(0,0) = +0.2 -> m = +0.2 -> L_5 = 0.80 -> adds `2.0 * 0.80 = +1.60` onto `J` -> `7.225`!",
    "hint": "Origin point check."
  },
  {
    "id": "hl7_faq_20_p5_g",
    "question": "At P5 = ([0, 0], +1), what is `grad_w` contribution vs `grad_b` contribution?",
    "answer": "Zero `grad_w` (`-y * [0, 0] = [0, 0]`!), yet adds `-C * (+1) = -2.0` straight onto `grad_b`!",
    "hint": "Origin updates bias only!"
  },
  {
    "id": "hl7_faq_21_drop34",
    "question": "What if P3 sat cleanly at `m = +1.0` instead of `-0.7`? Would `J_old` drop by `3.40`?",
    "answer": "Yes—`2.0 * 1.70 = 3.40` vanishes completely cleanly down to `J = 2.225`!",
    "hint": "Cost savings."
  },
  {
    "id": "hl7_faq_22_log_p1",
    "question": "Compare Logistic Loss at P1 (`m=+1.2`) vs Hinge Loss (`0.00`).",
    "answer": "Logistic Loss gives `ln(1 + e^-1.2) = 0.263 > 0.00`, keeping P1 active.",
    "hint": "Dense logistic."
  },
  {
    "id": "hl7_faq_23_p4_m",
    "question": "Verify exact geometric margin of safe point `P4` (`m = +1.30`, `||w|| = sqrt(1.25) = 1.118`).",
    "answer": "1.30 / 1.118 = +1.163 Euclidean units (`past the half-street 1 / 1.118 = 0.894`!).",
    "hint": "P4 meters."
  },
  {
    "id": "hl7_faq_24_w2_prev",
    "question": "Topic 8 next interprets Margin widths, slack boundaries, and street units visually—ready for Worked Example 2?",
    "answer": "Notice how dividing `1.20` and `1.30` by `||w||_2 = 1.118` converts scores cleanly into physical meters!",
    "hint": "Worked Example 2 preview."
  },
  {
    "id": "hl7_faq_25_arith",
    "question": "Always double check mental `w^T x + b` signs BEFORE computing gradients!",
    "answer": "Checks confirm arithmetic reliability across every exam trace.",
    "hint": "Arithmetic guard."
  }
];

export default topic7Questions;
