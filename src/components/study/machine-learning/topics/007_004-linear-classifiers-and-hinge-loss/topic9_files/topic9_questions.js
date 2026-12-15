const topic9Questions = [
  {
    "id": "hl9_faq_1_n1_d",
    "question": "In Exercise N1 (`4x_1 - 3x_2 - 12 = 0`), why does point `(7, 2)` sit +2.00 meters into `+1`?",
    "answer": "f(7,2) = 28 - 6 - 12 = +10.0 divided by ||[4, -3]||_2 = 5.0 gives +2.00 exact.",
    "hint": "N1 distance."
  },
  {
    "id": "hl9_faq_2_n1_st",
    "question": "In N1, what is the full Euclidean width between canonical streets f = +1 and f = -1?",
    "answer": "2 / ||w||_2 = 2 / 5 = 0.40 units.",
    "hint": "N1 street."
  },
  {
    "id": "hl9_faq_3_n2_tie",
    "question": "Why did Linear Hinge Sum (1.80) and Squared Hinge Sum (1.80) tie identically in Exercise N2?",
    "answer": "Point 2 (`0.2^2`? wait: `(1 - (-0.2))^2 = 1.44` rose by `+0.24` over `1.2`, while Point 3 `(1 - 0.4)^2 = 0.36` dropped by exact `-0.24` under `0.6` -> net `+0.24 - 0.24 = 0` tie!).",
    "hint": "Exact tie balance."
  },
  {
    "id": "hl9_faq_4_n3_b",
    "question": "Verify Exercise N3 point B (`[0, -2], y=-1`) Hinge Loss.",
    "answer": "f = 0.5(0) - 1.0(-2) = +2.0 -> m = (-1)*(+2.0) = -2.0 -> L_B = max(0, 1 - (-2)) = 3.00.",
    "hint": "N3 B hinge."
  },
  {
    "id": "hl9_faq_5_n3_a",
    "question": "Verify Exercise N3 point A (`[2, 1], y=+1`) Hinge Loss.",
    "answer": "f = 0.5(2) - 1.0(1) = 0.0 -> m = 0.0 -> L_A = max(0, 1 - 0) = 1.00.",
    "hint": "N3 A hinge."
  },
  {
    "id": "hl9_faq_6_n3_g",
    "question": "Verify Exercise N3 subgradient `grad_w = [-5.5, -10.0]`.",
    "answer": "w ([0.5,-1]) - C*sum y_i x_i = [0.5,-1] - 3([2,1] - [0,-2]) = [0.5,-1] - 3[2,3] = [-5.5, -10.0].",
    "hint": "N3 gradient."
  },
  {
    "id": "hl9_faq_7_n3_drop",
    "question": "What happens to Exercise N3 cost `J` after applying `lr = 0.05` (`w_new = [0.775, -0.50]`)?",
    "answer": "J plunges cleanly nearly in half from 12.625 down to 6.425!",
    "hint": "N3 step drop."
  },
  {
    "id": "hl9_faq_8_n3_a_clr",
    "question": "In Exercise N3, explain why A (`[2, 1]`) immediately became completely safe (`L_A = 0`) after 1 single step!",
    "answer": "f_new(A) = 0.775(2) - 0.50(1) = 1.55 - 0.50 = +1.05 >= +1.0!",
    "hint": "A cleared!"
  },
  {
    "id": "hl9_faq_9_n4_l",
    "question": "Verify Exercise N4: LinearSVC(C = 0.25) on N = 400 rows converts to what exact L2 `lambda`?",
    "answer": "1 / (400 * 0.25) = 1 / 100 = 0.010.",
    "hint": "N4 lambda."
  },
  {
    "id": "hl9_faq_10_n4_800",
    "question": "If dataset doubled to N = 800 rows while keeping C = 0.25, how does `lambda` change?",
    "answer": "Halves to 0.005 so total sum weight stays balanced cleanly.",
    "hint": "N scale."
  },
  {
    "id": "hl9_faq_11_n5_sq",
    "question": "Verify Exercise N5: why is `||[1, 2]||^2 = 5` rather than `3`?",
    "answer": "Squared Euclidean L2 norm sums squares: 1^2 + 2^2 = 1 + 4 = 5 (`NOT 1 + 2!`).",
    "hint": "Norm squared check."
  },
  {
    "id": "hl9_faq_12_n5_len",
    "question": "Check N5 counterfactual edit length: how far did `(1, 1)` move to `(1.40, 1.80)`?",
    "answer": "sqrt(0.4^2 + 0.8^2) = sqrt(0.80) = 0.8944 = |-2| / sqrt(5) exact!",
    "hint": "Edit length."
  },
  {
    "id": "hl9_faq_13_n6_g2",
    "question": "In Exercise N6, compare Hinge vs Logistic slope when moving across confident `m = +2.0`.",
    "answer": "Hinge gradient equals exact 0.0; Logistic gradient equals `-e^-2 / (1 + e^-2) = -0.1192` (`still pulling gently`).",
    "hint": "Gradient at +2."
  },
  {
    "id": "hl9_faq_14_log2",
    "question": "In N6 at `m = 0` boundary, why is Hinge (`1.00`) strictly larger than Logistic (`ln(2) = 0.6931`) unless Logistic divides by `ln(2)`?",
    "answer": "Base-2 Log-Loss (`ln(1 + e^-m) / ln(2)`) rescales cleanly through exact `(0, 1.0)` matching 0-1 step height!",
    "hint": "Base-2 log match."
  },
  {
    "id": "hl9_faq_15_n1_o",
    "question": "In Exercise N1 (`4x_1 - 3x_2 - 12 = 0`), does origin `(0, 0)` sit inside `+1` or `-1` region?",
    "answer": "f(0, 0) = -12 < 0 -> sits cleanly 2.40 units inside negative Class `-1` side.",
    "hint": "Origin check."
  },
  {
    "id": "hl9_faq_16_n1_neg",
    "question": "What if point `(7, 2)` in Exercise N1 held label `y = -1` instead of `+1`?",
    "answer": "Functional margin flips to -10.0, Geometric margin = -2.00, and Hinge Loss jumps to 11.00!",
    "hint": "Flipped y=-1."
  },
  {
    "id": "hl9_faq_17_n2_out",
    "question": "Check Exercise N2 if an additional point `(m = -4.0)` arrived: how much would Squared Hinge jump over Linear Hinge?",
    "answer": "Linear Hinge adds +5.0 (`slope 1`); Squared Hinge adds `(1 - (-4))^2 = +25.0` (`5x larger!`).",
    "hint": "Outlier divergence."
  },
  {
    "id": "hl9_faq_18_lr1",
    "question": "What happens if `lr = 1.0` instead of `lr = 0.05` in Exercise N3?",
    "answer": "Huge step overshoots straight to `[6.0, +9.0]`, bouncing loss upward dramatically!",
    "hint": "Step overshoot."
  },
  {
    "id": "hl9_faq_19_gb_b",
    "question": "Can you compute exact bias gradient `grad_b` if only `B` violated margin (`L_A = 0`)?",
    "answer": "Then active set holds purely B (`y=-1`), making grad_b = -3.0 * (-1) = +3.0 (pushing b down to help B become negative!).",
    "hint": "Single-side bias."
  },
  {
    "id": "hl9_faq_20_n5_dot",
    "question": "Verify N5: what is `(1.40, 1.80) - (1.0, 1.0)` dot `[1, 2]`?",
    "answer": "0.4(1) + 0.8(2) = +2.0 — reversing exact `-2.0` error cleanly back to zero!",
    "hint": "Dot check."
  },
  {
    "id": "hl9_faq_21_asymp",
    "question": "In Exercise N6, evaluate Hinge vs Logistic Loss as `m -> -infinity` (`severe misclassifications`).",
    "answer": "Both grow asymptotically linearly with exact unit slope `~|m|` (`Logistic approaches -m`, Hinge equals `1 - m`).",
    "hint": "Matching linear tails."
  },
  {
    "id": "hl9_faq_22_sig2",
    "question": "How do you quickly convert `f = +2.0` into an approximate Logistic probability if calibrated?",
    "answer": "1 / (1 + e^-2) = 0.8808.",
    "hint": "Quick logit->prob."
  },
  {
    "id": "hl9_faq_23_asym",
    "question": "If two points lie equidistant from boundary in opposite directions (`f=+1` and `f=-1` both labeled `-1`), which one hits higher Hinge?",
    "answer": "Point `+1` labeled `-1` has `m = -1 -> Hinge = 2.00`; point `-1` labeled `-1` has `m = +1 -> Hinge = 0.00`!",
    "hint": "Same side vs wrong."
  },
  {
    "id": "hl9_faq_24_cli",
    "question": "Which command runs all 6 Numerical Exercise checks locally?",
    "answer": "`python numerical_exercises_hinge_lab.py` (standalone pure NumPy!).",
    "hint": "Lab CLI."
  },
  {
    "id": "hl9_faq_25_t10_next",
    "question": "Next comes Topic 10 Short Questions—what spans the final 110-Q Master Assessment?",
    "answer": "Every concept from dot-product f(x), boundary orthogonality, Functional vs Geometric margins, Hinge + SVM primal-dual equivalence, to numerical exercises!",
    "hint": "Topic 10 preview."
  }
];

export default topic9Questions;
