const questions = [
  {
    "id": "rvm4_faq_1_rvm_cls_01_labels",
    "question": "What target label values `t` does Binary **RVM Classification** expect mathematically?",
    "answer": "**`{0, 1}`** (`Bernoulli probabilities`), strictly contrast with `{-1, +1}` inside SVM Hinge optimization!",
    "hint": "{0, 1} targets for Bernoulli sigmoid."
  },
  {
    "id": "rvm4_faq_2_no_beta_in_cls",
    "question": "Why doesn't **RVM Classification** optimize an explicit scalar noise parameter `beta` like RVM Regression?",
    "answer": "Because Bernoulli binary variance **`p * (1 - p)`** is completely fixed by predicted probability itself (`zero independent residual Gaussian sigma^2 exists!`).",
    "hint": "Bernoulli variance fixes local curvature."
  },
  {
    "id": "rvm4_faq_3_laplace_approx_simple",
    "question": "Explain **Laplace Approximation** inside RVM Classification simply.",
    "answer": "Fits one multivariate **Gaussian `N(w_MP, Sigma)`** centered right at the concave log-posterior peak `w_MP`, using inverse negative Hessian **`Sigma = H^-1`**!",
    "hint": "Quadratic Taylor fit around peak w_MP."
  },
  {
    "id": "rvm4_faq_4_inner_irls_concave",
    "question": "Why does **IRLS (`Newton-Raphson`)** find `w_MP` cleanly for fixed `alpha`?",
    "answer": "Because for fixed positive precisions `alpha > 0`, `log p(w | t, alpha)` (`sum log-Bernoulli - 0.5 w^T A w`) is **strictly concave**, guaranteeing one unique inner Newton optimum!",
    "hint": "Fixed-alpha inner step IS strictly convex/concave!"
  },
  {
    "id": "rvm4_faq_5_hessian_b_ii",
    "question": "Write the exact diagonal Hessian entries **`B_ii`** in RVM Classification.",
    "answer": "**`B_ii = y_hat_i * (1 - y_hat_i)`**, where `y_hat_i = sigma(phi_i^T w)`.",
    "hint": "Bernoulli curvature weights."
  },
  {
    "id": "rvm4_faq_6_b_ii_peaks_at_05",
    "question": "Notice! At which predicted probabilities does sample curvature `B_ii = y(1-y)` peak highest (`0.25`) vs shrink near `0`?",
    "answer": "Peaks at uncertain boundary **`y = 0.50`** (`0.25`); shrinks toward `0` at confident predictions `y = 0.001` or `0.999`!",
    "hint": "Boundary ambiguity carries max curvature."
  },
  {
    "id": "rvm4_faq_7_mackay_kappa_formula",
    "question": "How does **MacKay's Probit Integral `kappa(s^2)`** calibrate test-time probabilities cleanly?",
    "answer": "Approximates `∫ sigma(a) N(a | mu, s^2) da` as **`sigma( mu * (1 + pi * s^2 / 8)^-0.5 )`**, damping confident logits toward `0.50` wherever weight variance `s^2` rises!",
    "hint": "Variance-aware logit damping."
  },
  {
    "id": "rvm4_faq_8_kappa_zero_limit",
    "question": "When `s*^2 = 0` (`zero uncertainty`), does `sigma(kappa * mu)` change anything vs plug-in `sigma(mu)`?",
    "answer": "**Zero change!** `kappa(0) = 1.0`, matching standard plug-in logistic output identically.",
    "hint": "Exact standard limit at zero spread."
  },
  {
    "id": "rvm4_faq_9_rvm_vs_platt_calibration",
    "question": "Compare **Brier Score & Calibration** of **RVM Classification** vs **`SVC(kernel='rbf', probability=True)`**.",
    "answer": "RVM propagates genuine Bayesian posterior uncertainty `Sigma` cleanly (`often achieving lower Log-Loss & Brier Score`), whereas Platt scaling fits an empirical 2-param post-hoc sigmoid over CV folds.",
    "hint": "Native Bayesian vs post-hoc Platt heuristic."
  },
  {
    "id": "rvm4_faq_10_separable_logit_guard",
    "question": "Wait—what numerical danger occurs inside RVM Classification if data is **100% cleanly linearly separable** with unclipped steps?",
    "answer": "On perfectly separable subsets, logistic weights chase toward `±infinity` trying to push `y_hat -> 0` or `1` cleanly, driving `B_ii -> 0` (`prevented safely by ARD alpha regularization + B clipping!` ).",
    "hint": "ARD alpha bounds log-weights smoothly."
  },
  {
    "id": "rvm4_faq_11_multiclass_rvm",
    "question": "How does **Multi-Class (`K > 2`) RVM Classification** generalize beyond binary `{0, 1}`?",
    "answer": "Either replace sigmoid with **`K`-class Softmax Hessian (`block-diagonal + cross terms`, `O(K^3 M^3)`)** or train **`K` fast binary One-vs-Rest RVMs** and normalize probabilities!",
    "hint": "OvR (`K` models) vs joint Softmax."
  },
  {
    "id": "rvm4_faq_12_joint_softmax_k3_cost",
    "question": "Why is **`K`-class joint Softmax RVM** vastly heavier computationally than Binary RVM?",
    "answer": "Coupled Softmax classes grow active parameter vector `w` cleanly from size `M` up to **`K * M`**, jumping matrix inversion cost by **`K^3`**!",
    "hint": "K^3 Hessian inversion bottleneck."
  },
  {
    "id": "rvm4_faq_13_xor_4_clusters_4_rvs",
    "question": "In our **`Topic 4 Lab`** on 4-cluster 60-point non-linear XOR, roughly how many Relevance Vectors solved the entire boundary?",
    "answer": "`~4 to 8` prototypical vectors out of `60` (`around 1 per quadrant cluster + bias!`) achieving `>= 96%` cleanly!",
    "hint": "1 prototype per cluster corner!"
  },
  {
    "id": "rvm4_faq_14_xor_center_p05",
    "question": "Why did center query `(0.0, 0.0)` between all 4 symmetric XOR clusters predict **`~0.50`** in RVM?",
    "answer": "Balanced opposing `+1` & `-1` kernel bells cancel cleanly to `mu_a ~ 0.0`, producing honest neutral **`P = 0.50`** uncertainty!",
    "hint": "Exact symmetric calibration."
  },
  {
    "id": "rvm4_faq_15_roc_pr_from_rvm_probs",
    "question": "Could you compute **precision-recall curves** cleanly directly from RVM classification probabilities?",
    "answer": "**Yes!** Continuous posterior `P(t=1 | x*)` inside `(0, 1)` produces crisp calibrated ROC & PR threshold sweeps directly.",
    "hint": "Smooth probabilistic rankings."
  },
  {
    "id": "rvm4_faq_16_rvm_cls_speedup",
    "question": "Compare **Inference Speed** of RVM Classification (`10` RVs) vs RBF `SVC(probability=True)` (`90` SVs).",
    "answer": "RVM loops strictly across **10 kernel similarities + 1 scalar variance dot** (`~8x` faster inference at runtime than scanning 90 SVs!).",
    "hint": "Massive edge inference speedup."
  },
  {
    "id": "rvm4_faq_17_cls_accepts_non_psd",
    "question": "Wait: can RVM Classification accept a **non-PSD custom similarity** (`e.g. asymmetric edit similarity matrix`) cleanly?",
    "answer": "**Yes (`huge versatility`)!** Since Laplace Newton steps optimize strictly convex `-0.5 w^T A w` wrt `w` (`regardless of column matrix Phi origin`), zero Mercer constraints apply!",
    "hint": "Accepts arbitrary design Phi."
  },
  {
    "id": "rvm4_faq_18_why_hessian_always_pd",
    "question": "Notice why **`H = Phi^T B Phi + A`** is ALWAYS Positive Definite inside Newton IRLS regardless of `Phi`!",
    "answer": "Because `Phi^T B Phi` (`with B >= 0`) is ALWAYS Positive Semidefinite for **ANY matrix `Phi`** (`even asymmetric/non-Mercer!`), plus positive diagonal `A > 0`!",
    "hint": "Guarantees positive-definite inner Newton Hessian!"
  },
  {
    "id": "rvm4_faq_19_rectangular_phi_hessian_pd",
    "question": "Aha! Re-read that linear algebra gem (`Phi^T B Phi + A`): does **`Phi`** even need to be square or symmetric for `Phi^T B Phi` to be PSD?",
    "answer": "**NEVER!!** For ANY `N x M` rectangular matrix `Phi`, `(Phi^T B Phi)` is symmetric & PSD (`v^T Phi^T B Phi v = ||B^(1/2) Phi v||^2 >= 0`)!",
    "hint": "Universal PSD property of inner Newton Hessian."
  },
  {
    "id": "rvm4_faq_20_cls_huge_gamma_effect",
    "question": "If `gamma` in RBF RVM Classification sits **too large (`e.g. gamma = 50`)**, what happens to `s*^2` and `# RVs`?",
    "answer": "Just like RBF SVM, tiny spikes lose smoothing across neighbors, raising **`# RVs`** sharply and leaving big `s*^2` gaps between dots!",
    "hint": "Still must choose smooth basis width."
  },
  {
    "id": "rvm4_faq_21_outlier_pruned_in_cls",
    "question": "What stops a single mislabeled noisy dot inside `+1` turf from ruining RVM Classification calibration?",
    "answer": "Keeping smooth RBF width lets surrounding positive prototypes & noise curvature prune that isolated outlier rather than dedicating an eternal SVM `alpha = C` guard!",
    "hint": "Smooth ARD pruning resists isolated noise."
  },
  {
    "id": "rvm4_faq_22_imbalance_cost_threshold",
    "question": "Can you turn **`class imbalance`** (`e.g. 1% positive class`) cleanly inside RVM Classification?",
    "answer": "Use calibrated **Bayes optimal cost threshold `tau = c_FP / (c_FN + c_FP)`** directly on true predicted `P(t=1 | x*)` (`rather than distorting likelihood priors arbitrarily!`).",
    "hint": "Threshold calibrated probs cleanly via cost."
  },
  {
    "id": "rvm4_faq_23_inner_convex_outer_nonconvex",
    "question": "True or False: 'During Laplace RVM training, outer alpha pruning (`alpha -> inf`) stays convex across the whole hyperparameter grid.'",
    "answer": "**False (`classic caveat`)!** Inner `w` IRLS step IS strictly concave/convex for fixed `alpha`, yet outer **`alpha` Type-II optimization remains non-convex (`EM local optima possible`)**.",
    "hint": "Inner step convex; outer hyper-EM non-convex."
  },
  {
    "id": "rvm4_faq_24_clip_sigmoid_overflow",
    "question": "How do you prevent `sigmoid(z)` numerical overflow `exp(-(-1000))` in Python RVM code?",
    "answer": "Clip logits safely (`np.clip(z, -30, 30)`) or use `scipy.special.expit` / log-sum-exp tricks!",
    "hint": "Always clip or stabilize expit."
  },
  {
    "id": "rvm4_faq_25_rvm_cls_one_liner",
    "question": "Summarize **RVM for Classification** in one exam-ready sentence.",
    "answer": "Uses Bernoulli logistic sigmoids, concave Laplace IRLS mode finding, and ARD pruning (`alpha -> inf`) to build ultra-sparse calibrated classifiers integrating posterior logit variance `s*^2`.",
    "hint": "Bernoulli + Laplace IRLS + MacKay kappa(s^2)."
  }
];

export default questions;
