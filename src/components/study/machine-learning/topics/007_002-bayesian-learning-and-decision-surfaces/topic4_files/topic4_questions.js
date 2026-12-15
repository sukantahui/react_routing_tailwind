const topic4Questions = [
  {
    "id": "bs4_faq_1_def",
    "question": "What is Bayesian Decision Theory?",
    "answer": "A framework pairing posterior probabilities P(omega_j | x) with action loss matrices L(a_i, omega_j) to choose minimum-expected-risk actions.",
    "hint": "Probabilities meet costs."
  },
  {
    "id": "bs4_faq_2_cutoff50",
    "question": "Why isn't threshold = 0.50 always optimal in binary classification?",
    "answer": "Threshold 0.50 assumes equal False Positive and False Negative harm (symmetric 0-1 loss).",
    "hint": "Cost asymmetry."
  },
  {
    "id": "bs4_faq_3_derive_p",
    "question": "Derive the exact optimal threshold p* when L_FP and L_FN differ.",
    "answer": "Choose C1 when L_FP(1 - p) < L_FN * p, yielding p > L_FP / (L_FP + L_FN).",
    "hint": "Binary cost ratio."
  },
  {
    "id": "bs4_faq_4_boc",
    "question": "What is the Bayes Optimal Classifier?",
    "answer": "The classifier choosing argmin_i R(a_i | x) using exact true population class posteriors.",
    "hint": "Theoretical optimum."
  },
  {
    "id": "bs4_faq_5_ber",
    "question": "What is the Bayes Error Rate R*?",
    "answer": "Minimum possible error rate of ANY classifier on distribution p(x, y), determined strictly by class overlap.",
    "hint": "Irreducible overlap."
  },
  {
    "id": "bs4_faq_6_no_beat",
    "question": "Can adding 100 more neural layers reduce the Bayes Error Rate R*?",
    "answer": "No—even infinite capacity cannot beat R* without adding more informative input features or reducing sensor noise.",
    "hint": "Ceiling theorem."
  },
  {
    "id": "bs4_faq_7_reject",
    "question": "What is the Reject / Abstain option in Bayesian decision theory?",
    "answer": "Adding an action 'Abstain' paying fixed penalty lambda_r whenever max_k P(C_k | x) < 1 - lambda_r.",
    "hint": "Ambiguity deferral."
  },
  {
    "id": "bs4_faq_8_lam_range",
    "question": "Why is lambda_r restricted to (0, 1 - 1/K) in K-class Reject tasks?",
    "answer": "If lambda_r >= 1 - 1/K, blind random guessing already loses less than rejecting everywhere!",
    "hint": "Threshold bound."
  },
  {
    "id": "bs4_faq_9_calib",
    "question": "Why should probability calibration precede asymmetric decision thresholding?",
    "answer": "Because uncalibrated probabilities misalign p_hat against exact L_FP/(L_FP + L_FN) ratios.",
    "hint": "Calibration prerequisite."
  },
  {
    "id": "bs4_faq_10_scale_inv",
    "question": "What happens to decision threshold when both L_FP and L_FN double cleanly?",
    "answer": "Since ratios are scale-invariant, optimal decision boundaries stay 100% identical.",
    "hint": "Scale invariance."
  },
  {
    "id": "bs4_faq_11_reg_l2",
    "question": "In regression under Squared Error Loss (y - y_hat)^2, what prediction minimizes Expected Posterior Risk?",
    "answer": "The Posterior Mean E[y | x, D].",
    "hint": "L2 Bayes point."
  },
  {
    "id": "bs4_faq_12_reg_l1",
    "question": "In regression under Absolute Error |y - y_hat|, what prediction minimizes Expected Risk?",
    "answer": "The Posterior Median.",
    "hint": "L1 Bayes point."
  },
  {
    "id": "bs4_faq_13_mod",
    "question": "What does separating Inference from Decision let engineers adjust without retraining?",
    "answer": "You can adapt threshold p* dynamically as business fraud costs shift overnight without touching model weights.",
    "hint": "Modular threshold tuning."
  },
  {
    "id": "bs4_faq_14_prior_exp",
    "question": "What happens to class boundaries when class priors P(C_k) are imbalanced under 0-1 loss?",
    "answer": "Bayes classifier expands the higher-prior region automatically so P(x | C_1)P(C_1) > P(x | C_0)P(C_0).",
    "hint": "Prior expansion."
  },
  {
    "id": "bs4_faq_15_acc_trap",
    "question": "Why can accuracy be a terrible evaluation metric in medical screening?",
    "answer": "Predicting 'Healthy' on 99% of people gets 99% accuracy while incurring huge missed-disease expected risk!",
    "hint": "Accuracy illusion."
  },
  {
    "id": "bs4_faq_16_roc",
    "question": "Does a ROC curve reflect a fixed cost threshold?",
    "answer": "No—ROC traces all possible cutoffs cleanly; each fixed (P(C1), L_FP, L_FN) maps to a specific tangent slope on the curve.",
    "hint": "ROC slope."
  },
  {
    "id": "bs4_faq_17_emp_r",
    "question": "How do you estimate expected test risk given a loss matrix?",
    "answer": "Average empirical L(y_pred_i, y_true_i) across held-out test points.",
    "hint": "Empirical risk."
  },
  {
    "id": "bs4_faq_18_inf_fn",
    "question": "What happens if a diagnostic false negative has infinite cost relative to false positive?",
    "answer": "Optimal classifier predicts Positive everywhere regardless of low x scores.",
    "hint": "Safety extreme."
  },
  {
    "id": "bs4_faq_19_zero_r",
    "question": "Can Bayesian Optimal Error equal zero on separable datasets?",
    "answer": "Yes—if class densities never overlap (p(x|C_0)*p(x|C_1) = 0 everywhere), R* = 0.",
    "hint": "Separable zero floor."
  },
  {
    "id": "bs4_faq_20_1nn",
    "question": "How does the 1-Nearest-Neighbor error asymptotically relate to Bayes Error R*?",
    "answer": "Cover-Hart theorem bounds asymptotic 1-NN error within [R*, 2 R* (1 - R*)].",
    "hint": "Nonparametric bound."
  },
  {
    "id": "bs4_faq_21_rewards",
    "question": "What happens when true correct decisions carry negative loss (rewards)?",
    "answer": "Optimal cutoff remains identical as long as numerator/denominator use net switching regret (L_01 - L_11) and (L_10 - L_00).",
    "hint": "Net regret formula."
  },
  {
    "id": "bs4_faq_22_resamp",
    "question": "Why is resampling training sets to 50/50 dangerous if left uncalibrated?",
    "answer": "It alters learned output odds artificially, breaking direct application of L_FP/(L_FP + L_FN).",
    "hint": "Base-rate bias."
  },
  {
    "id": "bs4_faq_23_rect_l",
    "question": "How do multi-class actions work if K = 3 classes map to A = 4 business decisions?",
    "answer": "Just sum sum_{j=1}^3 L(a_i, omega_j) P(omega_j | x) for each i = 1..4 and pick min—no square matrix required!",
    "hint": "Rectangular L matrix."
  },
  {
    "id": "bs4_faq_24_no_zero",
    "question": "Does Expected Risk minimization guarantee 0 false alarms?",
    "answer": "No—only the minimum achievable combined cost weighted by actual prevalence.",
    "hint": "Minimum combined harm."
  },
  {
    "id": "bs4_faq_25_rvm_link",
    "question": "Which module introduces RVM calibration specifically useful for Bayesian Risk decisions?",
    "answer": "Module 006_007 Relevance Vector Machine (Laplace IRLS + MacKay probit approximation).",
    "hint": "Calibrated kernel outputs."
  }
];

export default topic4Questions;
