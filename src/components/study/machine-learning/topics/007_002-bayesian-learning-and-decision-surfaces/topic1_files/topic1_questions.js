const topic1Questions = [
  {
    "id": "bs1_faq_1_def",
    "question": "What is a Prior probability in Bayesian learning?",
    "answer": "P(h) quantifies plausibility across candidate hypotheses or parameters before observing current sample data D.",
    "hint": "Pre-data belief."
  },
  {
    "id": "bs1_faq_2_baserate",
    "question": "Why are priors essential even if we have standard classifiers?",
    "answer": "Because class base rates P(C_k) dramatically alter posterior probabilities in imbalanced detection tasks.",
    "hint": "Base-rate effect."
  },
  {
    "id": "bs1_faq_3_conj",
    "question": "What does it mean for a prior to be conjugate?",
    "answer": "When multiplied by the likelihood, the resulting posterior retains the exact same distribution family with updated parameters.",
    "hint": "Closed-form closure."
  },
  {
    "id": "bs1_faq_4_ridge",
    "question": "How does a Gaussian prior compare to L2 Ridge regularization?",
    "answer": "Maximizing log posterior with N(0, sigma_w^2 I) is algebraically identical to minimizing squared error + lambda ||w||_2^2.",
    "hint": "Exact MAP equivalence."
  },
  {
    "id": "bs1_faq_5_lasso",
    "question": "How does a Laplace prior compare to L1 Lasso?",
    "answer": "Its log density behaves as -|w|/b, producing exact L1 sparsity-inducing optimization under MAP.",
    "hint": "Sparsity link."
  },
  {
    "id": "bs1_faq_6_beta",
    "question": "What is the Beta distribution's pseudo-count meaning?",
    "answer": "In Beta(a0, b0), a0 - 1 acts like prior successes and b0 - 1 acts like prior failures.",
    "hint": "Virtual coin flips."
  },
  {
    "id": "bs1_faq_7_large_n",
    "question": "What happens if N is huge compared to prior strength a0 + b0?",
    "answer": "Real empirical counts overwhelm the prior cleanly, converging toward the sample Maximum Likelihood ratio.",
    "hint": "Data dominance."
  },
  {
    "id": "bs1_faq_8_weak",
    "question": "When should you choose a Weakly Informative Prior?",
    "answer": "When lacking tight domain measurements—bounding absurd infinity values while letting moderate datasets steer freely.",
    "hint": "Safe guardrail."
  },
  {
    "id": "bs1_faq_9_flat",
    "question": "What is an Uninformative / Flat prior?",
    "answer": "A wide uniform prior granting roughly equal plausibility across broad intervals, approaching pure MLE.",
    "hint": "Minimal bias."
  },
  {
    "id": "bs1_faq_10_improper",
    "question": "Why is Flat Uniform(-inf, +inf) mathematically called Improper?",
    "answer": "Its total integral across (-inf, +inf) equals infinity instead of 1.0.",
    "hint": "Non-integrable prior."
  },
  {
    "id": "bs1_faq_11_scaling",
    "question": "Why can feature scaling distort an isotropic Gaussian prior?",
    "answer": "Equal penalty sigma_w^-2 penalizes small-unit large-slope variables unfairly unless features share comparable scales.",
    "hint": "Standardize X first."
  },
  {
    "id": "bs1_faq_12_narrow",
    "question": "What is the risk of an overly narrow informative prior?",
    "answer": "Strong bias: if ground truth disagrees, vast amounts of data are required to pull the posterior toward reality.",
    "hint": "Prior dogmatism."
  },
  {
    "id": "bs1_faq_13_jeffreys",
    "question": "What is a Jeffreys Prior?",
    "answer": "A non-informative prior proportional to sqrt(det(Fisher_Information(theta))), invariant under smooth reparameterizations.",
    "hint": "Scale-invariant noninformative."
  },
  {
    "id": "bs1_faq_14_eb",
    "question": "How does Empirical Bayes avoid manually guessing priors?",
    "answer": "By optimizing prior hyperparameters directly to maximize Marginal Likelihood P(D | alpha).",
    "hint": "Evidence maximization."
  },
  {
    "id": "bs1_faq_15_ppc",
    "question": "What is a Prior Predictive Check?",
    "answer": "Simulating pseudo-datasets from your chosen prior before training to confirm predictions don't violate physical reality.",
    "hint": "Sanity simulation."
  },
  {
    "id": "bs1_faq_16_leak",
    "question": "Can you safely choose a prior AFTER looking at your Test Set?",
    "answer": "No—picking tight priors specifically to boost test score introduces subtle data leakage!",
    "hint": "Avoid leakage."
  },
  {
    "id": "bs1_faq_17_b11",
    "question": "Why does Beta(1, 1) equal Uniform(0, 1)?",
    "answer": "Because Beta density proportional to p^(1-1) (1-p)^(1-1) equals constant 1 over [0, 1].",
    "hint": "Flat probability prior."
  },
  {
    "id": "bs1_faq_18_dirichlet",
    "question": "What prior generalizes Beta from binary outcomes to K classes?",
    "answer": "The Dirichlet(alpha_1, ..., alpha_K) distribution defined across the K-probability simplex.",
    "hint": "Multinomial conjugate."
  },
  {
    "id": "bs1_faq_19_shift",
    "question": "How do class priors enter Bayes' classifier boundary equation?",
    "answer": "Through the log-prior-odds term ln(P(C_1) / P(C_0)) shifting the decision threshold intercept.",
    "hint": "Intercept shift."
  },
  {
    "id": "bs1_faq_20_indep",
    "question": "Does a prior change the Likelihood function itself?",
    "answer": "No! Likelihood P(D | h) depends strictly on the forward data-generating model and observed data D.",
    "hint": "Strict separation."
  },
  {
    "id": "bs1_faq_21_nn_prior",
    "question": "Why is a zero-mean prior commonly used for neural weights?",
    "answer": "To favor smooth minimal-complexity decision boundaries unless data strongly justifies steep curvature.",
    "hint": "Simplicity preference."
  },
  {
    "id": "bs1_faq_22_shift_med",
    "question": "What happens if a clinical disease prior increases from 1% to 15% during an epidemic?",
    "answer": "Bayesian models cleanly swap P(Disease) = 0.15 without re-learning diagnostic test Likelihood P(+ | Disease).",
    "hint": "Modular causal swap."
  },
  {
    "id": "bs1_faq_23_l1_sel",
    "question": "Can Laplace priors perform automatic feature selection in Bayesian linear regression?",
    "answer": "Their MAP mode sets tiny irrelevant weights to zero; full ARD priors accomplish even stronger automatic pruning.",
    "hint": "MAP sparsity."
  },
  {
    "id": "bs1_faq_24_hier",
    "question": "What is a Hierarchical Prior?",
    "answer": "A structured prior whose hyperparameters themselves follow shared hyperpriors across related sub-groups (partial pooling).",
    "hint": "Multi-level sharing."
  },
  {
    "id": "bs1_faq_25_mse",
    "question": "What is the variance-reduction benefit of informative priors at N = 5?",
    "answer": "Shrinkage lowers Mean Squared Error by trading tiny controlled bias for huge variance collapse.",
    "hint": "Stein / ridge tradeoff."
  }
];

export default topic1Questions;
