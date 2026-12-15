const topic8Questions = [
  {
    "id": "hl8_faq_1_ab_eq",
    "question": "In Worked Example 2, why did Model A and Model B yield identical Geometric Margins (0.60) despite 4x different weights?",
    "answer": "Because multiplying both f(x) and ||w||_2 by 4.0 cancels cleanly inside the Euclidean ratio y*f / ||w||.",
    "hint": "Scale invariant."
  },
  {
    "id": "hl8_faq_2_ac_win",
    "question": "Why was Model A strictly safer than Model C even though both had ||w|| = 1.0 and 100% accuracy?",
    "answer": "Model A's closest training sample (S4) sat 0.60 units from the boundary vs Model C's closest (S3) at only 0.50 units.",
    "hint": "Wider min margin."
  },
  {
    "id": "hl8_faq_3_s4",
    "question": "Verify S4 = ([-1, 2], y=-1) under Model A: 0.6x_1 + 0.8x_2 - 1.6.",
    "answer": "f = -0.6 + 1.6 - 1.6 = -0.60 -> m_func = (-1)*(-0.60) = +0.60 -> / 1.0 = +0.60.",
    "hint": "S4 check."
  },
  {
    "id": "hl8_faq_4_s3",
    "question": "Verify S3 = ([0, 0], y=-1) under Model C: 1.0x_1 - 0.5.",
    "answer": "f = -0.50 -> m_func = (-1)*(-0.50) = +0.50 -> / 1.0 = +0.50.",
    "hint": "S3 check."
  },
  {
    "id": "hl8_faq_5_jit",
    "question": "What happens if you perturb S3 = (0, 0) by [+0.55, 0] under Model A vs Model C?",
    "answer": "Under Model C (x_1 - 0.5), 0.55 flips positive +0.05 (wrong!); under Model A, 0.33 - 1.6 = -1.27 stays safely -1!",
    "hint": "Noise attack test."
  },
  {
    "id": "hl8_faq_6_sv_a",
    "question": "Under Model A (||w|| = 1), which samples act as Hinge Support Vectors (y*f <= 1.0)?",
    "answer": "Both S1 (y*f = +1.00 exact gutter) AND S4 (y*f = +0.60 inside margin!).",
    "hint": "Active SVs A."
  },
  {
    "id": "hl8_faq_7_b_hinge0",
    "question": "Under Model B (= 4*A, ||w|| = 4), why does Hinge Loss equal 0.00 on ALL four points?",
    "answer": "Even tightest S4 holds functional score 4 * 0.60 = +2.40 >= 1.0—falling outside Model B's tightened +-0.25 street!",
    "hint": "Tight ruler."
  },
  {
    "id": "hl8_faq_8_canon",
    "question": "If you divide Model A cleanly by 0.60 (`canonical scaling`), what does Model A's street width `2 / ||w||` become?",
    "answer": "w_canon = [1.0, 1.333], ||w_canon|| = 1.667 -> canonical street width = 2 / 1.667 = 1.20 exact (= 2 * 0.60)!",
    "hint": "Canonical width."
  },
  {
    "id": "hl8_faq_9_diff_hl",
    "question": "Can two models with identical training predictions hold identical Geometric Margins (`0.60`) yet different Hinge Losses (`0.40 vs 0.00`)?",
    "answer": "Yes—as Models A and B proved identically!",
    "hint": "Loss scale vs geometry."
  },
  {
    "id": "hl8_faq_10_cav",
    "question": "Why must you check `min_i (y_i f_i / ||w||)` BEFORE claiming `2 / ||w||` is dataset margin?",
    "answer": "2 / ||w|| measures dataset separation ONLY when weights are canonically normalized so tightest valid point sits at |f| = 1.",
    "hint": "Canonical caveat."
  },
  {
    "id": "hl8_faq_11_cf_s4",
    "question": "In Model A, evaluate exact shortest counterfactual vector flipping S4 = (-1, 2) onto boundary f_A = 0.",
    "answer": "delta = -(-0.60 / 1.0) * [0.6, 0.8] = [+0.36, +0.48], length 0.60 -> lands at (-0.64, 2.48)!",
    "hint": "S4 counterfactual."
  },
  {
    "id": "hl8_faq_12_chk_p",
    "question": "Plug S4_proj = (-0.64, 2.48) directly back into Model A to check.",
    "answer": "0.6*(-0.64) + 0.8*(2.48) - 1.6 = -0.384 + 1.984 - 1.60 = 0.0000 exact!",
    "hint": "Check proj."
  },
  {
    "id": "hl8_faq_13_ang",
    "question": "What angle tilts Model A's boundary (`0.6x_1 + 0.8x_2 = 1.6`) vs Model C (`1.0x_1 = 0.5`)?",
    "answer": "cos(theta) = ([0.6, 0.8].[1, 0]) / (1*1) = 0.60 -> arccos(0.6) = 53.13 degrees apart!",
    "hint": "53-deg tilt."
  },
  {
    "id": "hl8_faq_14_s2",
    "question": "Which sample sits FARTHEST away from Model A's hyperplane?",
    "answer": "S2 = (2, 3) with +2.00 Euclidean units (`[1.2 + 2.4 - 1.6] / 1.0 = 2.00`).",
    "hint": "Max distance."
  },
  {
    "id": "hl8_faq_15_c_shift",
    "question": "Could a vertical line Model C' achieve 0.60 minimum margin if bias moved slightly from -0.5?",
    "answer": "Check S3 (0,0) vs S1 (3,1) & S4 (-1, 2): S4 holds x_1=-1 < 0 while S3 holds x_1=0, S2 holds x_1=2 -> max vertical gap between x_1=0 (-1) and x_1=2 (+1) is centered at x_1 = 1.0 giving 1.0 unit (`Wait: S3=0 vs S2=2 -> +1.0m on BOTH S2,S3!! Checking x_1 - 1 = 0 proves x_1 = 1 achieves 1.00m vertical gap!`)",
    "hint": "Better vertical cutoff!"
  },
  {
    "id": "hl8_faq_16_b_boost",
    "question": "Aha! Verify x_1 - 1.0 = 0 on S1(3), S2(2), S3(0), S4(-1): margins are [2, 1, 1, 2] -> min margin = 1.00m (> 0.60m)!",
    "answer": "Shows why bias optimization matters cleanly—shifting b from -0.5 to -1.0 boosted Model C' from 0.50m up to 1.00m!",
    "hint": "Bias impact!"
  },
  {
    "id": "hl8_faq_17_rob",
    "question": "What determines the exact certified robustness guarantee of ANY linear classifier under L2 noise?",
    "answer": "Exact worst-case (minimum) geometric margin across evaluation points.",
    "hint": "Robustness floor."
  },
  {
    "id": "hl8_faq_18_paper",
    "question": "Why avoid reporting Functional Margins in academic papers without weight norms?",
    "answer": "Without ||w||_2, functional margin numbers carry arbitrary scaling units.",
    "hint": "Unitless ambiguity."
  },
  {
    "id": "hl8_faq_19_fair",
    "question": "When comparing logistic regression vs hinge SVM margins cleanly, how do you level the playing field?",
    "answer": "Always normalize BOTH weight vectors by their respective ||w||_2 first!",
    "hint": "Fair normalize."
  },
  {
    "id": "hl8_faq_20_ex_g",
    "question": "Check quickly: if ||w||_2 = 0.5 and f(x) = -2.0 on y = -1, compute geometric margin.",
    "answer": "(-1)*(-2.0) / 0.5 = +4.0 Euclidean units.",
    "hint": "Mental check."
  },
  {
    "id": "hl8_faq_21_sig_steep",
    "question": "What if ||w||_2 doubles while boundary stays fixed—what happens to calibrated sigmoid steepness `sigma(f(x))`?",
    "answer": "Sharpens confidence steeply toward 0/1 even though geometric distances stay frozen!",
    "hint": "Calibration steepness."
  },
  {
    "id": "hl8_faq_22_l1_inf",
    "question": "Does L1 Lasso regularization measure Geometric Margin cleanly with Euclidean ||w||_2?",
    "answer": "L1 norm ||w||_1 bounds dual L_infinity margin geometry instead of Euclidean L2 margin!",
    "hint": "L1 vs L2 norm duality."
  },
  {
    "id": "hl8_faq_23_par",
    "question": "How do you quickly verify 2D street visualization boundaries are parallel?",
    "answer": "Verify coefficients w match up to constant scalar ratio.",
    "hint": "Parallel check."
  },
  {
    "id": "hl8_faq_24_t9_prev",
    "question": "Topic 9 next aggregates 5 structured numerical drills (`Numerical Exercises`)—what skills tie Topics 0..8 together?",
    "answer": "Hinge vectors, subgradient descent updates, geometric margins, C-to-lambda conversions, and exact SVM primal costs!",
    "hint": "Numerical exercises preview."
  },
  {
    "id": "hl8_faq_25_cli",
    "question": "Why run `worked_example2_margin_audit_lab.py` directly?",
    "answer": "Confirms every functional vs geometric margin value across Models A, B, and C cleanly in pure NumPy!",
    "hint": "Lab CLI."
  }
];

export default topic8Questions;
