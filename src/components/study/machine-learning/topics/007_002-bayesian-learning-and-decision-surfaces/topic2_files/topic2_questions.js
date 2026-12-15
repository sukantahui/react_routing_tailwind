const topic2Questions = [
  {
    "id": "bs2_faq_1_diff",
    "question": "How does Likelihood differ from Probability?",
    "answer": "Probability predicts variable future data D given fixed parameters theta; Likelihood scores variable parameters theta given fixed observed data D.",
    "hint": "What varies matters."
  },
  {
    "id": "bs2_faq_2_sum1",
    "question": "Does a likelihood function L(theta | D) sum or integrate to 1 over theta?",
    "answer": "No! For D = 3 heads out of 3, integral_0^1 theta^3 dtheta = 0.25 != 1.",
    "hint": "Unnormalized evidence."
  },
  {
    "id": "bs2_faq_3_ratio",
    "question": "Wait: why do Likelihood Ratios matter cleanly even though Likelihood isn't normalized?",
    "answer": "Any positive constant cancels cleanly inside L(theta_1 | D) / L(theta_2 | D), measuring exact relative data support.",
    "hint": "Ratio invariance."
  },
  {
    "id": "bs2_faq_4_logl",
    "question": "Why is Log-Likelihood mathematically preferred over raw Likelihood?",
    "answer": "It avoids IEEE float64 zero underflow on large N and turns products into additive derivative sums.",
    "hint": "Numerical stability."
  },
  {
    "id": "bs2_faq_5_mle",
    "question": "What is Maximum Likelihood Estimation (MLE)?",
    "answer": "Finding argmax_theta P(D | theta) without multiplying by any Prior.",
    "hint": "Pure data peak."
  },
  {
    "id": "bs2_faq_6_gauss_mse",
    "question": "Show why Gaussian MLE equals Mean Squared Error minimization.",
    "answer": "Taking -ln exp(-(y - y_hat)^2 / 2sigma^2) yields exact (y - y_hat)^2 / 2sigma^2 squared loss.",
    "hint": "MSE derivation."
  },
  {
    "id": "bs2_faq_7_bce",
    "question": "Show why Bernoulli MLE equals Binary Cross-Entropy minimization.",
    "answer": "Summing -ln[p^y (1-p)^(1-y)] recovers exact -[y ln p + (1-y) ln(1-p)].",
    "hint": "BCE derivation."
  },
  {
    "id": "bs2_faq_8_lse",
    "question": "What is the log-sum-exp trick?",
    "answer": "Shifting exponents by subtracting max(log_a) before exp() and adding max back afterward to prevent overflow/underflow.",
    "hint": "Log-space normalization."
  },
  {
    "id": "bs2_faq_9_fisher",
    "question": "What does high Fisher Information indicate about the Likelihood surface?",
    "answer": "Sharp steep downward curvature around theta_MLE, shrinking asymptotic estimation variance.",
    "hint": "Precision indicator."
  },
  {
    "id": "bs2_faq_10_ridge",
    "question": "What occurs when the Likelihood surface has a completely flat ridge?",
    "answer": "Parameters are non-identifiable from D alone—requiring a Prior or extra data to isolate one vector.",
    "hint": "Collinearity symptom."
  },
  {
    "id": "bs2_faq_11_odds",
    "question": "How do Likelihoods update Prior Odds into Posterior Odds?",
    "answer": "Posterior Odds = Likelihood Ratio * Prior Odds cleanly, skipping P(D).",
    "hint": "Bayes factor product."
  },
  {
    "id": "bs2_faq_12_med_lr",
    "question": "What happens if P(+ | Disease) = 0.95 and P(+ | Healthy) = 0.10?",
    "answer": "Their Likelihood Ratio for a positive swab equals 0.95 / 0.10 = 9.5x boost toward disease odds.",
    "hint": "Diagnostic strength."
  },
  {
    "id": "bs2_faq_13_iid",
    "question": "Why must Independence (IID) hold to write L = prod P(x_i | theta)?",
    "answer": "Dependent samples share information; ignoring correlation multiplies duplicate evidence falsely.",
    "hint": "Independence caveat."
  },
  {
    "id": "bs2_faq_14_sep",
    "question": "What happens to MLE when N is tiny relative to feature dimension P?",
    "answer": "Likelihood can reach infinity or complete separation, making weights diverge toward +-infinity without a prior.",
    "hint": "Small-N explosion."
  },
  {
    "id": "bs2_faq_15_prior_mod",
    "question": "Can two distinct models have identical Likelihood values yet different Posteriors?",
    "answer": "Yes—if one model carries a much smaller Prior probability P(H), its posterior stays lower.",
    "hint": "Prior differentiation."
  },
  {
    "id": "bs2_faq_16_outlier",
    "question": "How does adding one outlier affect Gaussian Likelihood vs Student-t Likelihood?",
    "answer": "Gaussian tails decay as exp(-e^2), letting outliers yank mean sharply; heavy-tailed Student-t resists outlier pulls.",
    "hint": "Robust likelihood."
  },
  {
    "id": "bs2_faq_17_evid_const",
    "question": "In Bayes' Rule, which term does NOT depend on parameter theta?",
    "answer": "The Evidence P(D) in the denominator integrates out theta completely.",
    "hint": "Constant normalizer."
  },
  {
    "id": "bs2_faq_18_lp",
    "question": "What is the Likelihood Principle?",
    "answer": "All statistical information contained in data D regarding parameter theta is captured solely inside L(theta | D).",
    "hint": "Core Bayesian tenet."
  },
  {
    "id": "bs2_faq_19_softmax",
    "question": "Why do classification models use Softmax log-likelihood?",
    "answer": "K-class Multinomial probability guarantees predicted probabilities sum to 1 across classes.",
    "hint": "Multi-class NLL."
  },
  {
    "id": "bs2_faq_20_density_gt1",
    "question": "Why can likelihood exceed 1.0 for continuous Gaussian densities?",
    "answer": "Continuous probability density f(x | theta) evaluates height per unit width—tall narrow Gaussians easily exceed 1.0!",
    "hint": "Density != probability."
  },
  {
    "id": "bs2_faq_21_n_scale",
    "question": "How does sample size N alter the relative weight of Likelihood vs Prior?",
    "answer": "Log-Likelihood grows as O(N) while Log-Prior stays O(1), ensuring data overwhelms mild priors asymptotically.",
    "hint": "O(N) vs O(1)."
  },
  {
    "id": "bs2_faq_22_zero_l",
    "question": "What causes zero-likelihood veto traps in Naive Bayes?",
    "answer": "A word never seen in spam class yields P(word | spam) = 0, wiping out the entire product likelihood!",
    "hint": "Laplace fix."
  },
  {
    "id": "bs2_faq_23_grad",
    "question": "When maximizing Log-Likelihood via gradient ascent, which direction moves uphill?",
    "answer": "Updating theta += alpha * grad_theta ell(theta) steps up toward higher compatibility.",
    "hint": "Ascent vs NLL descent."
  },
  {
    "id": "bs2_faq_24_units",
    "question": "Does swapping units from meters to millimeters shift Likelihood ratios?",
    "answer": "Only scales density by a fixed Jacobian constant, keeping ratios and argmax locations identical.",
    "hint": "Unit invariance."
  },
  {
    "id": "bs2_faq_25_code_lse",
    "question": "What software function prevents numerical precision loss in Bayes posteriors?",
    "answer": "scipy.special.logsumexp or manual `m + np.log(np.sum(np.exp(logs - m)))` in pure NumPy.",
    "hint": "LogSumExp."
  }
];

export default topic2Questions;
