const topic3Questions = [
  {
    "id": "hl3_faq_1_diff",
    "question": "Distinguish Functional Margin from Geometric Margin clearly.",
    "answer": "Functional Margin is unnormalized y_i*(w^T x_i + b); Geometric Margin divides by ||w||_2 to measure exact perpendicular Euclidean distance.",
    "hint": "Scale vs meters."
  },
  {
    "id": "hl3_faq_2_scale10",
    "question": "Why does multiplying (w, b) by 10x change Functional Margin yet leave Geometric Margin untouched?",
    "answer": "Factor 10 cancels identically between numerator 10*(w^T x + b) and denominator ||10*w||_2.",
    "hint": "Scale cancellation."
  },
  {
    "id": "hl3_faq_3_zones",
    "question": "What are the four margin status zones for y_i * f(x_i) in {-1, +1} classification?",
    "answer": "< 0 (wrong side), 0..1 (correct sign yet inside safety margin), == 1 (exact gutter support), > 1 (safe outside street).",
    "hint": "Four zones."
  },
  {
    "id": "hl3_faq_4_unique",
    "question": "How do margin classifiers break the infinite-hyperplanes tie on separable data?",
    "answer": "By maximizing the smallest perpendicular Euclidean distance min_i gamma_geom(x_i) cleanly.",
    "hint": "Unique max-margin."
  },
  {
    "id": "hl3_faq_5_inf_w",
    "question": "What breaks if you try maximizing Functional Margin without constraining ||w||_2?",
    "answer": "Solver exploits scale freedom by blowing w -> infinity, scoring arbitrary fake functional margins without widening distance!",
    "hint": "Unbounded w exploit."
  },
  {
    "id": "hl3_faq_6_canon",
    "question": "Why does canonical SVM constraint enforce min_i y_i*(w^T x_i + b) == 1?",
    "answer": "Eliminates scaling ambiguity uniquely so maximizing 1 / ||w||_2 equates straight to minimizing 0.5 ||w||_2^2.",
    "hint": "Canonical normalization."
  },
  {
    "id": "hl3_faq_7_slack",
    "question": "What are Slack Variables xi_i?",
    "answer": "Non-negative penalties max(0, 1 - y_i f_i) permitting samples to violate margin streets softly on noisy data.",
    "hint": "Soft margin."
  },
  {
    "id": "hl3_faq_8_rad_bound",
    "question": "How does Margin Generalization Theory explain SVM success in ultra-high or infinite dimensions?",
    "answer": "Effective generalization error bounds rely on (Data Radius R / Geometric Margin gamma)^2 rather than raw feature count D!",
    "hint": "Radius-to-margin bound."
  },
  {
    "id": "hl3_faq_9_safety",
    "question": "Why do noisy boundary points (`y*f = +0.2`) STILL get penalized by margin classifiers even though predicted label sign is already right?",
    "answer": "Because falling inside the 1.0 safety corridor leaves too little physical clearance against future sensor jitter.",
    "hint": "Preventive safety buffer."
  },
  {
    "id": "hl3_faq_10_hard_fail",
    "question": "What happens if one extreme noisy outlier sits strictly on the wrong side under Hard Margin?",
    "answer": "Zero hyperplane satisfies y_i f_i >= 1 everywhere—Hard Margin optimization fails as infeasible!",
    "hint": "Hard margin fragility."
  },
  {
    "id": "hl3_faq_11_perc_mm",
    "question": "Compare Perceptron vs Max-Margin classifier test robustness.",
    "answer": "Perceptron halts at any slim boundary; Max-Margin centers equidistantly for maximum noise absorption.",
    "hint": "Perceptron vs max-margin."
  },
  {
    "id": "hl3_faq_12_sv_pick",
    "question": "If Sample A has geometric margin +0.9 and Sample B has +0.1, which acts as a Support Vector?",
    "answer": "Sample B (inside/on street), whereas Sample A sits far outside margin pressure.",
    "hint": "Proximity anchor."
  },
  {
    "id": "hl3_faq_13_logreg_mm",
    "question": "Can Logistic Regression also achieve wide margins on separable data?",
    "answer": "Yes! Unregularized gradient descent on Logistic Loss asymptotically pushes weights toward the L2 max-margin direction (`Soudry theorem`).",
    "hint": "Implicit bias."
  },
  {
    "id": "hl3_faq_14_boost",
    "question": "Does boosting (AdaBoost) relate to margin maximization?",
    "answer": "Yes—weak-learner reweighting focuses aggressively on small-margin hard examples, climbing training margins continuously.",
    "hint": "Boosting margin."
  },
  {
    "id": "hl3_faq_15_feat_scale",
    "question": "How does feature scaling impact Geometric Margin?",
    "answer": "Dividing features unequally stretches axes differently—always Standardize numeric inputs so Euclidean clearance treats coordinates fairly.",
    "hint": "Equal units."
  },
  {
    "id": "hl3_faq_16_xi_gt1",
    "question": "What value does `xi_i` take when sample sits right on the wrong boundary `y_i f_i = -0.5`?",
    "answer": "xi_i = 1 - (-0.5) = 1.50 (`> 1.0 indicates full misclassification!`).",
    "hint": "Misclass slack > 1."
  },
  {
    "id": "hl3_faq_17_xi0",
    "question": "What value does `xi_i` take when sample sits strictly on the margin gutter `y_i f_i = +1.0`?",
    "answer": "Exact 0.00 (zero margin violation!).",
    "hint": "Exact gutter zero slack."
  },
  {
    "id": "hl3_faq_18_mc_marg",
    "question": "Can multi-class SVMs also define pairwise margins?",
    "answer": "Yes—Crammer-Singer margin enforces f_{y_i}(x_i) - max_{k != y_i} f_k(x_i) >= 1!",
    "hint": "Multiclass margin."
  },
  {
    "id": "hl3_faq_19_c_widen",
    "question": "What happens to Geometric Margin if regularization C drops from 100 toward 0.1?",
    "answer": "Tolerates larger slack violations cleanly to shrink ||w||_2, WIDENING physical street clearance!",
    "hint": "Small C widens."
  },
  {
    "id": "hl3_faq_20_out_stab",
    "question": "What visual check quickly spots outlier sensitivity in margins?",
    "answer": "Checking whether removing 1 single severe slack example swings normal vector w dramatically.",
    "hint": "Leave-1 outlier stability."
  },
  {
    "id": "hl3_faq_21_chk_w",
    "question": "When is a small functional margin (`0.4`) harmless vs harmful?",
    "answer": "Harmless if weights `||w|| = 0.1` (`meaning real geometric margin is +4.0!`); harmful if `||w|| = 10` (`geometric 0.04 razor edge!`).",
    "hint": "Check ||w|| always!"
  },
  {
    "id": "hl3_faq_22_cert_adv",
    "question": "How does Margin Theory link directly into Adversarial Robustness?",
    "answer": "Ensuring minimum L2 margin gamma >= eps guarantees zero L2 adversarial attacks smaller than eps can flip prediction!",
    "hint": "Certified L2 radius."
  },
  {
    "id": "hl3_faq_23_cdf",
    "question": "Why prefer Smooth Margin CDF audits over scalar accuracy during validation?",
    "answer": "Exposes borderline vulnerabilities cleanly even when overall test accuracy looks tied.",
    "hint": "Reliability audit."
  },
  {
    "id": "hl3_faq_24_t4_prev",
    "question": "Topic 4 next formulates Hinge Loss cleanly—what mathematical expression directly captures slack variable xi_i?",
    "answer": "L_hinge(y, f(x)) = max(0, 1 - y * f(x))!",
    "hint": "Hinge identity."
  },
  {
    "id": "hl3_faq_25_ex_m",
    "question": "Check quickly: at w=[3, 4], b=0, x=(1, 1), y=-1, compute Functional & Geometric margins.",
    "answer": "w^T x = 7 -> Functional = -7.0 -> Geometric = -7.0 / 5 = -1.40.",
    "hint": "Quick calculation."
  }
];

export default topic3Questions;
