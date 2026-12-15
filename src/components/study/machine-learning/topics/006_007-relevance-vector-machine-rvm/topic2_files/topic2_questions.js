const questions = [
  {
    "id": "rvm2_faq_1_sbl_weight_prior",
    "question": "Write the exact Hierarchical Bayesian weight prior defining **Sparse Bayesian Learning (`SBL`)**.",
    "answer": "`p(w | alpha) = Π_{i=0..M} N(w_i | 0, alpha_i^-1)` with uninformative/flat Gamma hyperpriors across `alpha_i`!",
    "hint": "Independent Gaussian precision per column."
  },
  {
    "id": "rvm2_faq_2_type1_vs_type2_ml",
    "question": "How does **Type-II Maximum Likelihood** differ from standard **Level-I Maximum Likelihood**?",
    "answer": "Level-I optimizes parameters **`w`** directly (`prone to 0-training-error overfit`); Type-II integrates `w` out first and optimizes **hyperparameters `(alpha, beta)`** over Marginal Likelihood!",
    "hint": "Evidence optimization over hyperparameters."
  },
  {
    "id": "rvm2_faq_3_logdet_occam_intuition",
    "question": "Explain the geometric intuition behind the **`-0.5 log |C|`** determinant term inside Marginal Likelihood.",
    "answer": "`|C|` measures **prior predictive volume**: models carrying extra redundant uncertain bases spread probability thinly across volume `|C|`, dropping likelihood of observed target `t`!",
    "hint": "Occam factor penalizes unnecessary volume."
  },
  {
    "id": "rvm2_faq_4_why_student_t_prior",
    "question": "Why does integrating `p(w_i | alpha_i) * p(alpha_i)` yield a **Student-t distribution** instead of another Gaussian?",
    "answer": "Mixing infinitely many Gaussians across Gamma-distributed inverse variances forms heavy Cauchy/Student-t tails plus a sharp probability spike along coordinate axes!",
    "hint": "Infinite scale mixture of Gaussians."
  },
  {
    "id": "rvm2_faq_5_student_t_unbiased_tails",
    "question": "Compare **Student-t prior (`SBL`)** vs **Laplace prior (`Lasso L1`)** on LARGE genuine signals (`e.g. w_true = 10.0`).",
    "answer": "Laplace shifts ALL weights uniformly toward `0` by constant `-λ` (**shrinkage bias**); Student-t's flat heavy tails leave large signals **`w = 10.0` essentially UNBIASED (`zero inward drag!`)**!",
    "hint": "SBL eliminates large-weight shrinkage bias."
  },
  {
    "id": "rvm2_faq_6_residual_prevents_overpruning",
    "question": "Wait: if Student-t prior is non-convex (`unlike L1 Lasso`), why don't we get stuck with zero active variables trivially?",
    "answer": "Flat data fit error `t^T C^-1 t` explodes wildly if genuine drivers get pruned, balancing Occam determinant tightly against residual MSE!",
    "hint": "Residual MSE prevents collapsing genuine drivers."
  },
  {
    "id": "rvm2_faq_7_mackay_gamma_i",
    "question": "Define **MacKay's well-determinedness scalar `gamma_i`** cleanly.",
    "answer": "**`gamma_i = 1 - alpha_i * Sigma_ii`** spanning `[0, 1]`: `gamma_i ~ 1` means data strongly pinned `w_i` (`small posterior uncertainty`); `gamma_i ~ 0` means prior dominates (`data gave zero information`)!",
    "hint": "Fraction of weight variance fixed by data."
  },
  {
    "id": "rvm2_faq_8_trace_alpha_explosion",
    "question": "Trace Tipping's EM rule **`alpha_i^new = gamma_i / mu_i^2`** when basis `i` carries noise (`mu_i = 0.002, gamma_i = 0.1`).",
    "answer": "`alpha_i^new = 0.1 / 0.000004 =` **`25,000`** (`skyrockets rapidly toward infinity, triggering permanent pruning!`).",
    "hint": "Small mu_i blows alpha up to infinity."
  },
  {
    "id": "rvm2_faq_9_trace_alpha_retention",
    "question": "Now trace `alpha_i^new = gamma_i / mu_i^2` when basis `k` carries strong genuine signal (`mu_k = 4.0, gamma_k = 0.99`).",
    "answer": "`alpha_k^new = 0.99 / 16.0 =` **`0.0619`** (`stays safely small/finite, relaxing prior pull permanently!` ).",
    "hint": "Large mu_k locks small finite alpha."
  },
  {
    "id": "rvm2_faq_10_beta_em_update",
    "question": "What is **`beta` (`noise precision`)** update formula in Tipping's Regression EM?",
    "answer": "**`beta^new = (N - sum_{i} gamma_i) / || t - Phi * mu ||_2^2`** — automatically discounting effective degrees of freedom `sum gamma_i` cleanly!",
    "hint": "Automatic unbiased noise variance estimator!"
  },
  {
    "id": "rvm2_faq_11_effective_dof_sum_gamma",
    "question": "Look at `N - sum(gamma_i)` inside `beta^new`: why is it superior to `||resid||^2 / N`?",
    "answer": "`sum(gamma_i)` equals the exact **Effective Number of Parameters (`d_eff`)** (`analogous to trace(Hat) in Ridge/OLS`), preventing downward bias in noise estimates!",
    "hint": "Exact Bayesian DOF correction."
  },
  {
    "id": "rvm2_faq_12_prune_prevents_ill_cond",
    "question": "Why MUST solvers prune columns cleanly from `Phi` & `Sigma` once **`alpha_i > 1e8`** (`say 1e9`)?",
    "answer": "Keeping `1e12` entries inside `diag(alpha) + beta Phi^T Phi` creates catastrophic matrix condition numbers `kappa > 1e15` risking `LinAlgError`!",
    "hint": "Prevents ill-conditioned matrix blowup."
  },
  {
    "id": "rvm2_faq_13_woodbury_fast_sbl",
    "question": "How does **Tipping & Faul (2003) Fast Sequential SBL** avoid inverting huge `N x N` matrices at step 0?",
    "answer": "Applies **Woodbury Matrix Identity (`Rank-1 Cholesky update`)**, testing candidate basis additions/deletions via two scalar scores `q_i` & `s_i` (`keeping M <= ~30 always!`).",
    "hint": "Woodbury rank-1 incremental search."
  },
  {
    "id": "rvm2_faq_14_q2_gt_s_criterion",
    "question": "Wait: state the exact algebraic threshold **`q_i` vs `s_i`** deciding if basis `i` boosts Marginal Likelihood!",
    "answer": "Add or retain basis `i` strictly if **`q_i^2 > s_i`** (`with optimal finite alpha_i = s_i^2 / (q_i^2 - s_i)`); otherwise **prune (`alpha_i = infinity`)**!",
    "hint": "Exact analytical SBL optimum per basis!"
  },
  {
    "id": "rvm2_faq_15_1d_marginal_exact",
    "question": "Check what happens when **`q_i^2 == s_i`** or **`q_i^2 < s_i`** in Fast SBL!",
    "answer": "`alpha_i* = infinity` strictly maximizes Log Evidence along coordinate `i` (`proven convex cleanly along ONE single precision coordinate alpha_i holding others fixed!`)!",
    "hint": "1D marginal optimization is closed-form exact!"
  },
  {
    "id": "rvm2_faq_16_linear_sbl_ardregression",
    "question": "Can **`SBL` (`ARD`)** run on plain raw feature columns `X` (`without any RBF/Poly kernels`)?",
    "answer": "**Yes!** That's literally `sklearn.linear_model.ARDRegression` (`finding sparse linear explanatory variables cleanly with posterior error intervals!`).",
    "hint": "Linear SBL = ARDRegression."
  },
  {
    "id": "rvm2_faq_17_collinear_twins_sbl",
    "question": "Suppose two features `x_1` and `x_2` are **100% identical collinear twins (`x_1 == x_2`)**. What does **SBL** do vs **Ridge** vs **Lasso**?",
    "answer": "`Ridge` splits weights `50/50`; `Lasso` picks arbitrarily or shares; **SBL** keeps strictly **ONE** (`alpha_other -> infinity` to save Occam determinant volume `log |C|`!)!",
    "hint": "SBL drops duplicate twins cleanly."
  },
  {
    "id": "rvm2_faq_18_gamma_near_zero_meaning",
    "question": "What does `gamma_i ~ 0.0` signify for retained weight `w_i` in EM before full pruning finishes?",
    "answer": "The observed targets barely constrain weight `w_i` beyond its prior (`dominated by 0-mean pull`), flagging it for rapid elimination.",
    "hint": "Uninformed by data -> prune candidate."
  },
  {
    "id": "rvm2_faq_19_exact_zero_weights_sbl",
    "question": "Does **Sparse Bayesian Learning** enforce **exact zero (`w_i = 0.0`)** cleanly, or merely tiny decimal values (`1e-5`)?",
    "answer": "Analytically drives `alpha_i -> infinity` (`exact zero limit!`), and Tipping-Faul's `q_i^2 <= s_i` rule deletes weights identically to **`0.0`**!",
    "hint": "Produces strict 0.0 weights."
  },
  {
    "id": "rvm2_faq_20_no_val_needed_for_alpha",
    "question": "True or False: 'Evidence Maximization `log p(t | alpha)` requires splitting off a 20% Validation Holdout set.'",
    "answer": "**False!** Integrating over `w` balances complexity vs data fit cleanly using **100% of training rows (`no wasted validation split needed for alpha!`)**!",
    "hint": "Uses all training data cleanly."
  },
  {
    "id": "rvm2_faq_21_type2_extreme_overfit_check",
    "question": "Why can **Type-II ML (`empirical Bayes`)** still theoretically overfit slightly if given `10,000` purely random candidate basis kernels & `N = 20`?",
    "answer": "Even though Occam `log|C|` guards tightly against moderate overfitting, optimizing `10,000` free hyperparameters cleanly can hunt slight luck (`check outer CV when M >> N severely!`).",
    "hint": "Check outer generalization if hyper-search explodes."
  },
  {
    "id": "rvm2_faq_22_determinant_lemma_m_x_m",
    "question": "Check `compute_log_evidence` algebra: how does Woodbury save inverting `N x N` matrix `C` inside `log|C|` when `M << N`?",
    "answer": "Matrix determinant lemma converts `log |beta^-1 I_N + Phi A^-1 Phi^T|` into **`N log(1/beta) - log|A| + log|Sigma^-1|` (`only M x M matrix!`)**!",
    "hint": "Computes N-dim log|C| in O(M^3)!"
  },
  {
    "id": "rvm2_faq_23_flat_init_em",
    "question": "If every weight starts at `alpha_i = 1e-6` (`essentially flat prior`), what happens on Iteration 0?",
    "answer": "Matrix `beta Phi^T Phi` dominates initial weights closely matching OLS (`then noisy weak bases collapse steadily over subsequent EM cycles!`).",
    "hint": "Safe gentle start before progressive pruning."
  },
  {
    "id": "rvm2_faq_24_sbl_domains_outside_ml",
    "question": "Name 2 fields outside binary classification where **SBL** saw huge engineering impact.",
    "answer": "**Compressive Sensing (`MRI / Radar sparse signal recovery`)** and **Neuroimaging (`MEG / EEG dipole source localization`)**!",
    "hint": "Compressed sensing & neuroimaging."
  },
  {
    "id": "rvm2_faq_25_sbl_one_liner",
    "question": "Summarize **Sparse Bayesian Learning** in one crisp takeaway line.",
    "answer": "Uses independent ARD priors (`alpha_i`) and Marginal Likelihood Occam pruning (`log |C|`) to eliminate redundant weights to exact zero without CV or strong-signal bias.",
    "hint": "ARD priors + log|C| pruning + zero strong bias."
  }
];

export default questions;
