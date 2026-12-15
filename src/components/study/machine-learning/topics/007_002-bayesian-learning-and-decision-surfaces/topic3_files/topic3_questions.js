const topic3Questions = [
  {
    "id": "bs3_faq_1_def",
    "question": "What is the Posterior probability P(H | D)?",
    "answer": "The updated belief distribution over hypothesis H after conditioning strictly on observed data D.",
    "hint": "Post-data belief."
  },
  {
    "id": "bs3_faq_2_denom",
    "question": "Why must the Evidence P(D) sit in the denominator of Bayes' Theorem?",
    "answer": "It normalizes the numerator products so posterior probabilities across all hypotheses sum cleanly to 1.0.",
    "hint": "Normalizer."
  },
  {
    "id": "bs3_faq_3_gauss_upd",
    "question": "How do Posterior Mean and Posterior Variance update in 1D Conjugate Gaussian models?",
    "answer": "Posterior precision sums prior + N * data precisions; posterior mean weights prior mean and sample mean by their precisions.",
    "hint": "Precision additivity."
  },
  {
    "id": "bs3_faq_4_shrink",
    "question": "What happens to Posterior uncertainty width as more independent samples arrive?",
    "answer": "Precision strictly grows, monotonically narrowing variance and standard error.",
    "hint": "Certainty gain."
  },
  {
    "id": "bs3_faq_5_seq",
    "question": "Does processing batch D1 before D2 give a different posterior than batching [D1, D2] together?",
    "answer": "No—assuming IID observations given H, sequential Bayes equals full joint batch updating identically.",
    "hint": "Order invariance."
  },
  {
    "id": "bs3_faq_6_fallacy",
    "question": "What is the Prosecutor's Fallacy?",
    "answer": "Wrongly equating P(Evidence | Innocent) with P(Innocent | Evidence) by neglecting low prior probability.",
    "hint": "Conditional reversal."
  },
  {
    "id": "bs3_faq_7_skew",
    "question": "Why can Posterior Mean, Median, and MAP disagree?",
    "answer": "On skewed distributions like Beta(6, 2), peak mode sits higher than median and tail-pulled mean.",
    "hint": "Skew separation."
  },
  {
    "id": "bs3_faq_8_mse_mean",
    "question": "Which posterior point summary minimizes expected squared error?",
    "answer": "The Posterior Mean E[theta | D].",
    "hint": "MSE optimal."
  },
  {
    "id": "bs3_faq_9_mae_med",
    "question": "Which posterior summary minimizes expected absolute L1 error?",
    "answer": "The Posterior Median.",
    "hint": "MAE optimal."
  },
  {
    "id": "bs3_faq_10_conv",
    "question": "Why do small datasets yield different posteriors for different priors while huge datasets converge?",
    "answer": "Prior contributes O(1) pseudo-counts while log-likelihood grows O(N), eventually drowning initial priors.",
    "hint": "Asymptotic agreement."
  },
  {
    "id": "bs3_faq_11_intract",
    "question": "When is analytical closed-form Posterior impossible?",
    "answer": "For non-conjugate models like logistic regression or multi-layer neural nets where denominator integrals lack elementary form.",
    "hint": "Intractable integral."
  },
  {
    "id": "bs3_faq_12_lotp",
    "question": "How does the Evidence integral P(D) equal the sum over mutually exclusive causes?",
    "answer": "By the Law of Total Probability: P(D) = sum_k P(D | C_k) P(C_k).",
    "hint": "Total probability."
  },
  {
    "id": "bs3_faq_13_two_tests",
    "question": "Why do two sequential independent positive tests raise Posterior odds dramatically?",
    "answer": "Second test multiplies Posterior_1 odds by Likelihood Ratio again (`Bayes factor squared`), pushing 16.6% -> ~95%!",
    "hint": "Confirmatory power."
  },
  {
    "id": "bs3_faq_14_bounds",
    "question": "Can a posterior ever exceed 1.0 for discrete hypotheses?",
    "answer": "Never if normalized properly by P(D) (continuous densities can exceed 1.0 locally, though total area = 1.0).",
    "hint": "Valid normalization."
  },
  {
    "id": "bs3_faq_15_noop",
    "question": "What does it mean if P(H | D) equals P(H) cleanly?",
    "answer": "Either Likelihood P(D | H) equals P(D) (zero diagnostic information), or no observations arrived.",
    "hint": "Zero info update."
  },
  {
    "id": "bs3_faq_16_lse",
    "question": "Why use log-sum-exp when computing discrete posteriors over many classes?",
    "answer": "Exponentiating raw negative log posteriors before subtracting max causes all terms to underflow to 0/0.",
    "hint": "Log stabilization."
  },
  {
    "id": "bs3_faq_17_hdi",
    "question": "What is Highest Posterior Density (HDI) credible interval?",
    "answer": "The narrowest interval containing a target fraction (e.g. 95%) of posterior probability density.",
    "hint": "Tightest interval."
  },
  {
    "id": "bs3_faq_18_odds",
    "question": "How is Posterior Odds computed cleanly from Prior Odds?",
    "answer": "Posterior Odds = Likelihood Ratio * Prior Odds, bypassing normalization P(D).",
    "hint": "Odds multiplication."
  },
  {
    "id": "bs3_faq_19_collapse",
    "question": "Why does Bayesian inference stay well-behaved under exact `y = const` zero-noise datasets?",
    "answer": "Posterior collapses smoothly onto the exact manifold consistent with the observations.",
    "hint": "Exact constraint."
  },
  {
    "id": "bs3_faq_20_zero_ev",
    "question": "What happens if Evidence P(D) = 0 numerically for your model?",
    "answer": "Your model assigned zero likelihood to every hypothesis with positive prior—indicating missing noise floor or corrupted priors.",
    "hint": "Model contradiction."
  },
  {
    "id": "bs3_faq_21_kl_vi",
    "question": "How does Variational Inference track an intractable posterior?",
    "answer": "By minimizing KL(q(theta) || P(theta | D)) within a tractable parametric family like diagonal Gaussians.",
    "hint": "KL minimization."
  },
  {
    "id": "bs3_faq_22_eb",
    "question": "What is Empirical Bayes updating vs Full Hierarchical Bayes?",
    "answer": "Empirical Bayes substitutes a point MLE estimate for prior hyperparameters; Full Bayes integrates over hyperpriors too.",
    "hint": "Plug-in vs full."
  },
  {
    "id": "bs3_faq_23_dir",
    "question": "Why is the Dirichlet posterior vector simply `alpha_0 + observed_counts`?",
    "answer": "Dirichlet exponents combine additively with Multinomial count powers x_1..x_K.",
    "hint": "Exact exponent sum."
  },
  {
    "id": "bs3_faq_24_causal",
    "question": "Does Bayes' Theorem guarantee causal direction?",
    "answer": "No—it merely enforces coherent mathematical conditioning regardless of whether H causes D or shares correlation.",
    "hint": "Correlation vs cause."
  },
  {
    "id": "bs3_faq_25_test_mcmc",
    "question": "How can you verify a custom MCMC posterior implementation?",
    "answer": "Run it on a conjugate Beta-Binomial or Gaussian problem first and assert mean/SD match exact closed form!",
    "hint": "Conjugate unit test."
  }
];

export default topic3Questions;
