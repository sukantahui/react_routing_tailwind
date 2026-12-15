const topic5Questions = [
  {
    "id": "hl5_faq_1_lwa",
    "question": "Explain the 'Leave-Winners-Alone' intuition of Hinge Loss.",
    "answer": "Points comfortably past m >= 1.0 incur zero loss and zero gradient, letting optimizers ignore safe cores and focus strictly on borderline SVs.",
    "hint": "Selective effort."
  },
  {
    "id": "hl5_faq_2_vs_log",
    "question": "Why doesn't Logistic Log-Loss produce sparse Support Vectors like Hinge?",
    "answer": "Because exp(-m) > 0 stays positive everywhere, so even deep safe samples exert non-zero pull on w.",
    "hint": "No zero threshold."
  },
  {
    "id": "hl5_faq_3_erase",
    "question": "What happens geometrically if you erase 80% of safe interior training points (m > 1.2) from an SVM?",
    "answer": "The remaining Support Vectors reconstruct the exact same boundary hyperplane cleanly!",
    "hint": "Safe data invariance."
  },
  {
    "id": "hl5_faq_4_at1",
    "question": "Why is the hinge elbow positioned at +1.0 rather than 0.0?",
    "answer": "Elbow at 0.0 (Perceptron loss) stops cleanly at trivial w = 0 or thin borders, whereas +1 forces non-trivial margin separation.",
    "hint": "Non-trivial gap."
  },
  {
    "id": "hl5_faq_5_tow",
    "question": "What metaphor models the partnership between L2 regularization and Hinge Loss?",
    "answer": "Tug-of-war: L2 widens street 2/||w|| outward while Hinge springs on m <= 1 points push inward to maintain boundary separation.",
    "hint": "Tug-of-war equilibrium."
  },
  {
    "id": "hl5_faq_6_rob",
    "question": "Why does Hinge resist corrupted label outliers better than Squared Hinge?",
    "answer": "Gradient slope stays bounded at constant magnitude 1.0 regardless of how negative margin m drops.",
    "hint": "Bounded linear pull."
  },
  {
    "id": "hl5_faq_7_no_l2",
    "question": "What would happen if you minimized Hinge Loss WITHOUT any L2 norm penalty on separable clouds?",
    "answer": "Weights could scale arbitrarily large (100w, 100b) to kill hinge loss without enforcing widest centered street!",
    "hint": "Needs L2 anchor."
  },
  {
    "id": "hl5_faq_8_del_sv",
    "question": "Can deleting ONE single active Support Vector move an SVM boundary noticeably?",
    "answer": "Yes! Because only active points (m <= 1) hold the tug-of-war equilibrium, dropping an anchor SV relaxes the street!",
    "hint": "SV sensitivity."
  },
  {
    "id": "hl5_faq_9_m05",
    "question": "Does a sample sitting at m = +0.5 predict the RIGHT class label yet STILL receive gradient?",
    "answer": "Yes—+0.5 > 0 predicts right sign, yet falls short of +1.0 safety margin, keeping tension active!",
    "hint": "Margin buffer check."
  },
  {
    "id": "hl5_faq_10_cnt",
    "question": "What tells you immediately how many training points act as boundary anchors in linear hinge training?",
    "answer": "Count samples satisfying y_i * (w^T x_i + b) <= 1.0 (`active hinge mask`).",
    "hint": "Active mask count."
  },
  {
    "id": "hl5_faq_11_no_p",
    "question": "Why can raw Hinge classifiers fail to distinguish 85% vs 99.9% posterior confidence natively?",
    "answer": "Because past y*f = 1.0, Hinge ignores sample density tails unless post-calibrated via Platt Sigmoid or RVM Bayes.",
    "hint": "Probability caveat."
  },
  {
    "id": "hl5_faq_12_p_vs_h",
    "question": "Compare Perceptron Loss max(0, -y*f) vs Hinge Loss max(0, 1 - y*f) at exact score f = +0.2, y = +1.",
    "answer": "Perceptron assigns 0.00 loss (stops immediately!); Hinge assigns +0.80 loss (keeps pushing score past +1.0!).",
    "hint": "Buffer difference."
  },
  {
    "id": "hl5_faq_13_skip",
    "question": "In SGD/Pegasos training, why do most batches skip updating weights on easy majority samples?",
    "answer": "Easy points with y*f > 1 drop cleanly out of the subgradient sum (`zero gradient contributions!`).",
    "hint": "Subgradient efficiency."
  },
  {
    "id": "hl5_faq_14_tilt",
    "question": "What visual pattern proves an outlier has corrupted a Squared Hinge boundary far more than Linear Hinge?",
    "answer": "Squaring error (1 - (-15))^2 = 256 twists normal vector w sharply toward the anomaly compared to capped slope 1.0.",
    "hint": "Tilt check."
  },
  {
    "id": "hl5_faq_15_w_hinge",
    "question": "Why does weighted Hinge (C_pos > C_neg) fix extreme class imbalance?",
    "answer": "Doubling slope on rare positive misses gives positive borderline anchors higher opposing force against majority pressure.",
    "hint": "Imbalance fix."
  },
  {
    "id": "hl5_faq_16_smooth_win",
    "question": "When might Smooth Logistic Loss beat Hinge Loss conceptually?",
    "answer": "When dataset classes overlap heavily smoothly (`Gaussian Bayes LDA`) AND exact calibrated probability predictions are primary goals.",
    "hint": "Overlap calibration."
  },
  {
    "id": "hl5_faq_17_huber",
    "question": "What is Huberized Hinge Loss?",
    "answer": "Replacing the sharp kink at m = 1 cleanly with a narrow quadratic transition while preserving linear slope -1 on severe negative outliers!",
    "hint": "Best of both worlds."
  },
  {
    "id": "hl5_faq_18_shrink_to1",
    "question": "If 100% of samples satisfy y*f >= 1.5, what happens in exact Tug-of-War equilibrium?",
    "answer": "With zero Hinge push, L2 shrinkage gently compresses weights (`reducing f toward 1.0`) until closest border points touch m = 1.0!",
    "hint": "Compression toward curb."
  },
  {
    "id": "hl5_faq_19_phi_int",
    "question": "Wait: can a linear Hinge model ever handle circular concentric data cleanly without changing loss intuition?",
    "answer": "Only by feeding lifted features phi(x) (`like [x1, x2, r^2]`)—Hinge intuition works identically inside phi(x) space!",
    "hint": "Lifted margin intuition."
  },
  {
    "id": "hl5_faq_20_on1",
    "question": "What happens to training loss if every sample lies right on y*f = +1.0?",
    "answer": "Total Hinge Loss equals exact 0.0 while L2 norm equals 0.5 ||w||^2 > 0.",
    "hint": "Curb loss zero."
  },
  {
    "id": "hl5_faq_21_c_sv",
    "question": "Does shrinking C toward zero increase or decrease the number of active SVs with y*f <= 1?",
    "answer": "Increases active SVs cleanly! Wider soft street envelopes catch more samples inside |f| <= 1!",
    "hint": "Wide street = more SVs."
  },
  {
    "id": "hl5_faq_22_c_big",
    "question": "Conversely, if C grows huge (1000), what happens to street width and active SVs?",
    "answer": "Street narrows tightly around edge borders, fitting fewer tight SVs on separable clouds (`higher variance`).",
    "hint": "Narrow street = fewer SVs."
  },
  {
    "id": "hl5_faq_23_meters",
    "question": "What intuition prevents confusing functional slack (1 - y*f) with Euclidean meters?",
    "answer": "Always remember dividing total slack/score by ||w||_2 restores real geometric clearance.",
    "hint": "Meters reminder."
  },
  {
    "id": "hl5_faq_24_t6_prev",
    "question": "Next Topic 6 translates this exact intuition into exact algebraic SVM equivalence—what two optimization problems become identical?",
    "answer": "Constrained Hard/Soft Quadratic SVM (`min 0.5||w||^2 + C sum xi_i`) == Unconstrained Regularized Hinge Loss!",
    "hint": "SVM equivalence preview."
  },
  {
    "id": "hl5_faq_25_drop0",
    "question": "Check intuition quickly: if sample moves from y*f = +1.5 to +50.0, how much does L_hinge drop?",
    "answer": "Zero change (`0.000 -> 0.000`), leaving the boundary untouched!",
    "hint": "Zero move."
  }
];

export default topic5Questions;
