const topic0Questions = [
  {
    "id": "bs0_faq_1_def",
    "question": "What is Bayesian learning in machine learning?",
    "answer": "A probabilistic paradigm that updates prior beliefs P(h) over candidate hypotheses into posterior beliefs P(h | D) via Bayes' theorem rather than picking one point estimate.",
    "hint": "Posterior distribution over parameters."
  },
  {
    "id": "bs0_faq_2_small_n",
    "question": "Why is P(h | D) superior to a single point estimate theta_MLE at small N?",
    "answer": "It preserves epistemic uncertainty width and shrinks extreme estimates toward the prior instead of bluffing with 0% or 100% predictions.",
    "hint": "Small-sample calibration."
  },
  {
    "id": "bs0_faq_3_pred",
    "question": "What is the Posterior Predictive distribution?",
    "answer": "P(y* | x*, D) = integral P(y* | x*, theta) P(theta | D) dtheta, weighting each model prediction by its posterior probability.",
    "hint": "Integrates over theta."
  },
  {
    "id": "bs0_faq_4_uncert",
    "question": "What distinguishes Epistemic from Aleatoric uncertainty?",
    "answer": "Epistemic uncertainty stems from finite data (shrinks as N grows); Aleatoric noise is intrinsic measurement randomness.",
    "hint": "Reducible vs irreducible."
  },
  {
    "id": "bs0_faq_5_bma",
    "question": "What is Bayesian Model Averaging (BMA)?",
    "answer": "Predicting outputs as a posterior-weighted consensus across every hypothesis in H rather than trusting one winning model.",
    "hint": "Weighted ensemble."
  },
  {
    "id": "bs0_faq_6_occam",
    "question": "Why does Marginal Likelihood P(D) act as Bayesian Occam's Razor?",
    "answer": "Complex models spread total unit probability mass across huge output varieties, giving moderate actual datasets lower P(D) than simpler accurate models.",
    "hint": "Self-normalizing complexity check."
  },
  {
    "id": "bs0_faq_7_cromwell",
    "question": "What is Cromwell's Rule?",
    "answer": "Avoiding prior probabilities of strict 0 or 1 so valid empirical evidence can always revise belief.",
    "hint": "No zero lock-in."
  },
  {
    "id": "bs0_faq_8_map",
    "question": "How does MAP relate to Full Bayes?",
    "answer": "MAP finds only the single highest posterior mode argmax P(h | D), omitting posterior spread and tail integration.",
    "hint": "Mode vs full integral."
  },
  {
    "id": "bs0_faq_9_seq",
    "question": "Why can Bayesian learning update sequentially without re-reading old batches?",
    "answer": "Because yesterday's posterior P(h | D_1) mathematically serves as today's prior for likelihood P(D_2 | h).",
    "hint": "Online recursion."
  },
  {
    "id": "bs0_faq_10_asymp",
    "question": "What happens to Bayesian Posterior as N approaches infinity?",
    "answer": "Under identifiable models and non-zero priors, the posterior sharpens narrowly around the true parameter (Bernstein-von Mises).",
    "hint": "Asymptotic convergence."
  },
  {
    "id": "bs0_faq_11_vs_nb",
    "question": "Are Bayesian methods identical to Naive Bayes?",
    "answer": "No! Naive Bayes is a specific feature-independence classifier; Bayesian learning is a general inference framework spanning GPs, RVMs, and BNNs.",
    "hint": "Framework vs algorithm."
  },
  {
    "id": "bs0_faq_12_conj",
    "question": "Why use conjugate priors in analytical Bayesian models?",
    "answer": "They guarantee Posterior shares the exact algebraic family as the Prior, eliminating numerical integration.",
    "hint": "Closed-form updates."
  },
  {
    "id": "bs0_faq_13_laplace",
    "question": "How does Laplace Approximation approximate difficult posteriors?",
    "answer": "By fitting a Gaussian centered at theta_MAP whose covariance equals the inverse negative Hessian of log posterior.",
    "hint": "Second-order local Gaussian."
  },
  {
    "id": "bs0_faq_14_vi",
    "question": "What is Variational Inference (VI)?",
    "answer": "Optimizing a simpler tractable distribution q(theta) to minimize KL divergence toward intractable P(theta | D) by maximizing ELBO.",
    "hint": "Optimization surrogate."
  },
  {
    "id": "bs0_faq_15_mcmc",
    "question": "What does MCMC stand for and do?",
    "answer": "Markov Chain Monte Carlo draws asymptotically exact samples directly from complex unnormalized posteriors.",
    "hint": "Sampling fallback."
  },
  {
    "id": "bs0_faq_16_safety",
    "question": "Why do autonomous medical & safety tools prefer Bayesian confidence?",
    "answer": "Because knowing 'I am unsure because N is small near x*' enables safe human handoff or abstention.",
    "hint": "Safe uncertainty."
  },
  {
    "id": "bs0_faq_17_reg",
    "question": "Does a Bayesian model ever require regularization terms like L2 manually?",
    "answer": "Adding a zero-mean Gaussian prior is algebraically equivalent to L2 Ridge weight decay in MAP optimization.",
    "hint": "Prior = regularizer."
  },
  {
    "id": "bs0_faq_18_misspec",
    "question": "What fails when a subjective prior disagrees violently with massive evidence?",
    "answer": "The likelihood eventually overwhelms reasonable non-zero priors, though bad priors waste initial sample efficiency.",
    "hint": "Asymptotic override."
  },
  {
    "id": "bs0_faq_19_improper",
    "question": "What is an improper prior?",
    "answer": "A prior density whose integral over parameter space is infinite (e.g., flat uniform on (-inf, inf)), usable only if posterior remains integrable.",
    "hint": "Unnormalized flat belief."
  },
  {
    "id": "bs0_faq_20_ood",
    "question": "Why does Predictive variance grow far outside training clusters?",
    "answer": "Integrating over linear/kernel weight uncertainty projects distance-proportional spread away from observed training points.",
    "hint": "Extrapolation warning."
  },
  {
    "id": "bs0_faq_21_eb",
    "question": "What is Empirical Bayes / Type-II ML?",
    "answer": "Estimating prior hyperparameters directly from the data by maximizing the marginal likelihood P(D | alpha).",
    "hint": "Data-driven prior tuning."
  },
  {
    "id": "bs0_faq_22_evid",
    "question": "What role does Evidence P(D) play in single-model MAP optimization?",
    "answer": "Since P(D) does not depend on theta, MAP optimization drops P(D) safely—needed only for normalizing or comparing model families.",
    "hint": "Normalization constant."
  },
  {
    "id": "bs0_faq_23_multimodal",
    "question": "Can Bayesian learning handle multi-modal posteriors?",
    "answer": "Yes—full posteriors or MCMC capture multiple parameter peaks, whereas single-mode MLE/MAP misses secondary modes.",
    "hint": "Multi-peak expressivity."
  },
  {
    "id": "bs0_faq_24_cred",
    "question": "What is a Credible Interval vs Confidence Interval?",
    "answer": "A 95% Bayesian Credible Interval contains 95% of posterior probability mass directly for theta given observed D.",
    "hint": "Direct parameter probability."
  },
  {
    "id": "bs0_faq_25_rvm",
    "question": "Which earlier module relied directly on Bayesian ARD priors?",
    "answer": "Module 006_007 Relevance Vector Machine (RVM) uses Gaussian weight priors controlled by precision hyperparameters.",
    "hint": "Sparse Bayes connection."
  }
];

export default topic0Questions;
