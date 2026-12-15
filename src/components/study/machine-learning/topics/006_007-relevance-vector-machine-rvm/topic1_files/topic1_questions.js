const questions = [
  {
    "id": "rvm1_faq_1_prob_vs_margin_learning",
    "question": "How does **Probabilistic Learning** differ fundamentally from pure **Discriminative Margin Finding**?",
    "answer": "Models full predictive probability **`p(y* | x*, Data)`** integrating parameter posterior uncertainty rather than merely output signs.",
    "hint": "Full distribution vs point boundary."
  },
  {
    "id": "rvm1_faq_2_aleatoric_vs_epistemic",
    "question": "Define **Aleatoric Uncertainty** vs. **Epistemic Uncertainty** concisely.",
    "answer": "**Aleatoric** = irreducible inherent observation randomness (`sigma_noise^2`); **Epistemic** = model ignorance (`phi^T Sigma phi`) curable by collecting more samples near `x*`!",
    "hint": "Dice noise vs lack-of-data ignorance."
  },
  {
    "id": "rvm1_faq_3_limit_n_inf_uncertainties",
    "question": "As training data `N -> infinity` everywhere near `x*`, which uncertainty shrinks to **`0`** and which stays positive?",
    "answer": "**Epistemic (`Sigma`) -> `0`** cleanly, while **Aleatoric (`sigma_noise^2`)** remains strictly unchanged!",
    "hint": "Only ignorance shrinks with more rows."
  },
  {
    "id": "rvm1_faq_4_marginalization_vs_map",
    "question": "Why is **Bayesian Marginalization (`∫ p(t|w) p(w|D) dw`)** strictly safer than naive **MAP (`argmax p(w|D)`)**?",
    "answer": "MAP keeps zero uncertainty width (`behaving overconfidently in sparse zones`), whereas Marginalization softens probabilities & widens intervals wherever `Sigma` sits broad!",
    "hint": "Integrates full weight uncertainty ellipsoid."
  },
  {
    "id": "rvm1_faq_5_far_oob_var_detail",
    "question": "In Bayesian linear/kernel regression, what happens to predictive variance **`sigma*^2(x*)`** far away from RBF centers (`x* -> 100`)?",
    "answer": "Wait—with strictly local RBF bases `phi(x) -> [1, 0, ..., 0]`, bias variance `Sigma_00` persists (`or grows in non-bias / global bases`), whereas **Epistemic gap inside convex clusters narrows tightly ONLY near sampled prototypes**!",
    "hint": "Careful check on bias variance vs localized RBF!"
  },
  {
    "id": "rvm1_faq_6_bayes_rule_rvm_weights",
    "question": "Write Bayes' Rule explicitly for RVM weights `w` given targets `t` and precisions `alpha, beta`.",
    "answer": "**`p(w | t, alpha, beta) = p(t | w, beta) * p(w | alpha) / p(t | alpha, beta)`**.",
    "hint": "Posterior = Likelihood * Prior / Evidence."
  },
  {
    "id": "rvm1_faq_7_evidence_denominator",
    "question": "What is the denominator **`p(t | alpha, beta)`** called, and why do Bayesians obsess over it?",
    "answer": "Called **Marginal Likelihood (`or Model Evidence`)**—integrating `w` out allows comparing complexity priors cleanly without needing a validation split!",
    "hint": "Ranks priors directly on training data."
  },
  {
    "id": "rvm1_faq_8_proper_scoring_rules",
    "question": "Name TWO proper scoring rules used to evaluate **probability calibration (`not just 0/1 accuracy`)**.",
    "answer": "**Log-Loss (`Negative Log-Likelihood`)** and **Brier Score (`mean (p - y)^2`)** — minimized strictly ONLY when predicted `p` matches true event frequencies!",
    "hint": "Log-Loss and Brier Score."
  },
  {
    "id": "rvm1_faq_9_accuracy_ne_calibration",
    "question": "True or False: 'A model hitting `98%` classification accuracy ALWAYS has well-calibrated probabilities `p`.'",
    "answer": "**False!!** Overconfident models (`predicting 0.9999 vs 0.9998`) achieve awesome accuracy while scoring terrible Log-Loss if noisy labels appear (`classic SVM Platt gap`)!",
    "hint": "Accuracy tracks rank/cutoff only, NOT calibration!"
  },
  {
    "id": "rvm1_faq_10_active_learning_uncertainty",
    "question": "How does **Active Learning (`Query by Uncertainty`)** leverage probabilistic error bars `sigma*(x)`?",
    "answer": "Queries human annotators specifically on unlabeled rows holding **highest predictive uncertainty `sigma*(x)` (`or entropy`)**, cutting labeling budgets 5x–20x!",
    "hint": "Targets maximum ignorance spots."
  },
  {
    "id": "rvm1_faq_11_gp_vs_rvm",
    "question": "Compare **Gaussian Processes (`GP`)** cleanly with **Relevance Vector Machine (`RVM`)**!",
    "answer": "Think of **RVM** as a **sparse parametric approximation** using `M << N` prototypes inside an explicit finite kernel basis `Phi`, achieving nearly identical calibrated intervals in **`O(M^3)`** instead of GP's dense **`O(N^3)`**!",
    "hint": "RVM = sparse fast cousin of Gaussian Processes."
  },
  {
    "id": "rvm1_faq_12_rvm_far_oob_quirk",
    "question": "Wait: what subtle anomaly happens in **RVM Regression uncertainty (`compared to GP`)** very far outside ALL prototypes (`x -> infinity`)?",
    "answer": "Classic GP **widens smoothly up to prior max variance `k(x,x)`** far away, whereas finite-RV **RVM actually becomes OVERCONFIDENT far outside** if `phi(x*) -> 0` (`Wait: bias w_0 keeps modest width yet individual RBF bumps vanish!`)!",
    "hint": "Famous Bishop / Quiñonero-Candela critique of RVM variance far away!"
  },
  {
    "id": "rvm1_faq_13_bishop_rvm_variance_nuance",
    "question": "Aha! Read that famous textbook nuance again (`Tipping vs Bishop PRML 7.2`): what happens to `sigma*^2` **between vs far outside** RVM centers?",
    "answer": "Near RVs: **tight**; strictly outside local RBF supports (`Phi(x*) -> 0`), epistemic `Phi^T Sigma Phi` actually **shrinks back toward `Sigma_00` (`overconfident far outside unless non-local bases used!`)** — opposite of Gaussian Process!",
    "hint": "Vital advanced RVM nuance from Bishop Ch. 7!"
  },
  {
    "id": "rvm1_faq_14_mackay_probit_scaling",
    "question": "How does **Bayesian Classification (`MacKay 1992` probit)** scale deterministic margin `mu^T phi` by posterior variance `s^2 = phi^T Sigma phi`?",
    "answer": "Evaluates `sigma( kappa(s^2) * mu^T phi )` where **`kappa(s^2) = (1 + pi * s^2 / 8)^(-1/2)`** (`shrinking confidence cleanly toward 0.5 whenever uncertainty s^2 grows large!`).",
    "hint": "MacKay variance-attenuated sigmoid."
  },
  {
    "id": "rvm1_faq_15_kappa_limit_check",
    "question": "Check MacKay's scaling `kappa(s^2)`: if `s^2 = 0` (`zero weight ignorance`), what does `kappa(0)` equal?",
    "answer": "`(1 + 0)^(-1/2) =` **`1.0`** (`plain standard logistic sigmoid`)! When `s^2 -> infinity`, `kappa -> 0` (`predicts 0.50 uncertainty`!).",
    "hint": "Exact limiting behavior."
  },
  {
    "id": "rvm1_faq_16_cost_matrix_bayes_threshold",
    "question": "In medical screening where **missed disease (`FN`) costs $10,000** vs **false alarm (`FP`) costs $200**, how do probabilistic scores fix threshold?",
    "answer": "Predict Disease whenever **`P(y=1 | x) > 200 / (10000 + 200) ≈ 0.0196` (`~2%` threshold)** — impossible safely without calibrated probabilities!",
    "hint": "Exact Bayes optimal decision rule."
  },
  {
    "id": "rvm1_faq_17_conjugate_gaussian_benefit",
    "question": "Why is **Conjugate Prior (`Gaussian Likelihood + Gaussian Prior`)** prized mathematically in Bayesian Regression?",
    "answer": "Product of two Gaussians stays cleanly Gaussian in closed form—avoiding millions of slow **MCMC Gibbs / HMC sampling steps**!",
    "hint": "Closed-form analytic posterior."
  },
  {
    "id": "rvm1_faq_18_classification_not_conjugate",
    "question": "Why DOESN'T **Binary Classification (`Bernoulli Sigmoid`)** stay conjugate with Gaussian priors directly?",
    "answer": "Product of Logistic Sigmoids `Π sigma(a_i)` and Gaussian `N(w | 0, A^-1)` has **no closed-form normalizing integral**, requiring **Laplace Gaussian Approximation** (`or Variational Bayes`)!",
    "hint": "Logistic x Gaussian needs Laplace approx."
  },
  {
    "id": "rvm1_faq_19_bayes_ridge_vs_rvm",
    "question": "Does a probabilistic model require **independent `alpha` per weight** (`like RVM`), or does plain **Bayesian Ridge** use probabilistic learning too?",
    "answer": "**Bayesian Ridge** (`sklearn.linear_model.BayesianRidge`) IS probabilistic learning with ONE global `alpha` (`dense weights`), whereas RVM uses **`N` separate `alpha_i` (`sparse ARD`)**!",
    "hint": "Bayesian Ridge (1 alpha, dense) vs RVM (N alphas, sparse)."
  },
  {
    "id": "rvm1_faq_20_ard_regression_is_linear_rvm",
    "question": "Check **`sklearn.linear_model.ARDRegression`**! Wait—what IS `ARDRegression` conceptually?",
    "answer": "Literally **RVM applied to linear input features `X`** (`instead of a kernel matrix K(X, X)`), using the exact same Tipping MacKay Type-II Evidence updates!",
    "hint": "ARDRegression = Linear RVM inside sklearn!"
  },
  {
    "id": "rvm1_faq_21_log_loss_05_baseline",
    "question": "Verify what happens if a predictive binary classifier always guesses constant **`0.50`** on balanced `50/50` data: what is its Log-Loss?",
    "answer": "`-log(0.5) = ln(2) ≈ 0.6931` (`exact random-coin baseline`)!",
    "hint": "Benchmark floor for calibrated binary log-loss."
  },
  {
    "id": "rvm1_faq_22_reliability_overconfident",
    "question": "When checking **calibration (`Reliability Diagram`)**, if points predicted at **`0.85`** show actual positive frequency **`0.60`**, what error exhibits?",
    "answer": "**Overconfidence!** Model pushes probabilities too aggressively toward extremes `0` and `1` (`increase posterior smoothing / check Laplace variance`).",
    "hint": "Predicted > Observed = Overconfident."
  },
  {
    "id": "rvm1_faq_23_single_fit_covariance",
    "question": "Can you combine **`Ensemble Variance`** (`Bootstrap`) with RVM or use native RVM posterior directly?",
    "answer": "Native RVM posterior **`Sigma`** computes exact weight covariance analytically in ONE fit without refitting 50 bootstrap ensembles!",
    "hint": "Single-pass analytical covariance."
  },
  {
    "id": "rvm1_faq_24_ml_learns_beta_noise",
    "question": "True or False: 'Maximizing Marginal Likelihood `p(t | alpha)` ignores noise variance `sigma^2` completely.'",
    "answer": "**False!** `C = beta^-1 I + Phi A^-1 Phi^T` explicitly embeds noise precision **`beta = 1 / sigma^2`** right inside Marginal Likelihood optimization!",
    "hint": "Noise and signal balance jointly."
  },
  {
    "id": "rvm1_faq_25_prob_learning_one_liner",
    "question": "Summarize **Probabilistic Learning** in one crisp exam sentence.",
    "answer": "Maintains full Bayesian weight posteriors `N(mu, Sigma)` and integrates parameter uncertainty cleanly into calibrated probabilities and error intervals separating data noise from data ignorance.",
    "hint": "Posterior Sigma -> calibrated risk + epistemic width."
  }
];

export default questions;
