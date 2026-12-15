const questions = [
  {
    "id": "rvm0_faq_1_rvm_inventor_2001",
    "question": "Who invented the **Relevance Vector Machine (RVM)** and in what year?",
    "answer": "**Michael E. Tipping** in **2001** (*Journal of Machine Learning Research*, 'Sparse Bayesian Learning and the Relevance Vector Machine').",
    "hint": "Tipping (2001)."
  },
  {
    "id": "rvm0_faq_2_same_functional_form",
    "question": "Does RVM use a **completely different prediction formula** from Kernel SVM?",
    "answer": "**No!** Both predict identically using a sparse kernel weighted sum `f(x) = Σ w_i K(x, x_i) + w_0`—only the **weight-finding optimization** changes!",
    "hint": "Same kernel form, Bayesian optimization engine."
  },
  {
    "id": "rvm0_faq_3_ard_sparsity_mechanism",
    "question": "What probabilistic mechanism makes RVM drop redundant training vectors cleanly (`w_i -> 0.0`)?",
    "answer": "**Automatic Relevance Determination (`ARD`)**: maximizing Marginal Likelihood pushes private precision **`alpha_i -> infinity`** on redundant bases!",
    "hint": "Exploding alpha_i collapses w_i variance to 0."
  },
  {
    "id": "rvm0_faq_4_why_called_relevance_vectors",
    "question": "Why are retained training examples called **Relevance Vectors** rather than **Support Vectors**?",
    "answer": "Because they serve as **prototypical cluster/information exemplars** inferred via Bayesian relevance rather than margin-boundary fence guards!",
    "hint": "Prototypes vs boundary fences."
  },
  {
    "id": "rvm0_faq_5_4_rvm_advantages",
    "question": "Give **4 headline advantages** of RVM over SVM.",
    "answer": "**(1) Far sparser** (`fewer vectors -> faster test time`), **(2) True probabilities / variance error bars**, **(3) No `C` or `epsilon` CV tuning**, **(4) Works with non-Mercer arbitrary kernels**!",
    "hint": "Sparse, Probabilistic, C-free, Kernel-flexible."
  },
  {
    "id": "rvm0_faq_6_2_rvm_limitations",
    "question": "Give **2 main limitations** of RVM compared to SVM.",
    "answer": "**(1) Slower non-convex EM/Cholesky training (`O(M^3)` / `O(N^3)` initially vs SVM `O(N)` `LinearSVC`)**, **(2) Non-convex Marginal Likelihood (`local maxima risk`)**!",
    "hint": "Slower training + non-convex optimization."
  },
  {
    "id": "rvm0_faq_7_why_no_mercer_needed",
    "question": "Why doesn't RVM need **Mercer's Positive Semidefinite theorem** unlike SVM?",
    "answer": "Because RVM does **NOT solve a convex quadratic dual Gram program**! Basis columns `Phi` act simply as ordinary Bayesian linear regressors!",
    "hint": "No dual QP Gram concavity needed."
  },
  {
    "id": "rvm0_faq_8_native_calibrated_probs",
    "question": "Does RVM output **calibrated class probabilities `P(y=1|x)`** directly without Platt CV heuristics?",
    "answer": "**Yes!** Posterior uncertainty `Sigma` integrates naturally through logistic/probit links to give calibrated predictive probabilities.",
    "hint": "True Bayesian posterior probability."
  },
  {
    "id": "rvm0_faq_9_regression_error_bars",
    "question": "In RVM Regression, what EXTRA output does RVM give alongside point prediction `mu(x*)`?",
    "answer": "A full **predictive variance `sigma^2(x*)`** reflecting BOTH measurement noise and local posterior weight uncertainty!",
    "hint": "Prediction + honest error bars."
  },
  {
    "id": "rvm0_faq_10_rvs_sit_in_cores",
    "question": "Do **Relevance Vectors** sit mostly **ON** the decision boundary (`like SVM Support Vectors`)?",
    "answer": "**No!** Opposite behavior: Relevance Vectors usually cluster **centrally as representative cluster prototypes**, pruning noisy boundary overlaps cleanly!",
    "hint": "Cluster prototypes, not gutter fences."
  },
  {
    "id": "rvm0_faq_11_kernel_width_remains",
    "question": "What hyperparameter still typically remains for an **RBF Kernel RVM** (`even though C vanishes`)?",
    "answer": "Kernel bandwidth **`gamma` (`or length-scale sigma`)** still governs basis width (`unless optimized via Marginal Likelihood gradients too!`).",
    "hint": "Basis length-scale remains."
  },
  {
    "id": "rvm0_faq_12_marginalization_prevents_overfit",
    "question": "Why is optimizing **`alpha_i` (`N` hyperparameters)** in RVM safe from massive overfitting (`contrasted with grid-searching N variables in CV`)?",
    "answer": "Marginalization integrates `w` out cleanly across all possible parameter configurations—automatically creating a **Bayesian Occam Volume Penalty** against excessive complexity!",
    "hint": "Bayesian integration avoids N-D CV overfit."
  },
  {
    "id": "rvm0_faq_13_rvm_faster_inference",
    "question": "How fast is **test-time inference** of a trained RVM vs trained RBF SVM on identical datasets?",
    "answer": "Often **5x to 15x FASTER** for RVM cleanly because test inference loops ONLY across retained vectors (`#RV << #SV`).",
    "hint": "Fewer stored prototypes cuts dot loops."
  },
  {
    "id": "rvm0_faq_14_oob_variance_honest",
    "question": "Wait—what happens to RVM prediction variance **`sigma^2(x*)`** when queried very far outside all training clusters?",
    "answer": "RVM behaves **honestly (`uncertainty sigma* grows large / classification P -> 0.5`)**, whereas RBF SVM just stays confident in bias `b`!",
    "hint": "Epistemic humility far away."
  },
  {
    "id": "rvm0_faq_15_non_square_bases_allowed",
    "question": "Can RVM accept **asymmetric, non-PSD, or custom domain similarity matrices**?",
    "answer": "**Yes (`huge RVM strength`)!** Because `Phi` requires zero PSD eigenspectrum constraints (`even non-square M != N arbitrary dictionaries work seamlessly!`).",
    "hint": "Arbitrary dictionary bases allowed."
  },
  {
    "id": "rvm0_faq_16_tipping_faul_fast_ml",
    "question": "What is Tipping & Faul's (2003) **Fast Marginal Likelihood (`Sequential Basis Addition/Deletion`)** algorithm?",
    "answer": "Instead of inverting huge `N x N` matrices (`O(N^3)`) from dense step 0, starts **empty (`1` vector)** and analytically adds/prunes one optimal basis at a time (`vastly faster!`).",
    "hint": "Greedy analytical sparse sequential solver."
  },
  {
    "id": "rvm0_faq_17_scale_for_rvm_rbf",
    "question": "How does **Standard Feature Scaling (`StandardScaler`)** impact RVM with RBF kernels?",
    "answer": "Just as critical as in SVM! Unscaled columns dominate Euclidean `||x - x_i||^2` distances and collapse basis widths asymmetrically.",
    "hint": "Scale inputs strictly before RBF RVM."
  },
  {
    "id": "rvm0_faq_18_why_not_in_sklearn_core",
    "question": "Why wasn't RVM packaged directly inside core `scikit-learn` (`sklearn.svm`) cleanly out of the box?",
    "answer": "Heavy `O(N^3)` dense scaling beyond `~5k` rows, non-convexity across EM local minima, and lack of fast unified `LIBSVM`-scale speed led community packages (`scikit-rvm / skrvm`) to house it instead.",
    "hint": "Non-convex O(N^3) scaling vs LIBLINEAR speed."
  },
  {
    "id": "rvm0_faq_19_ard_vs_lasso",
    "question": "Compare **RVM Sparsity (`ARD`)** vs **Lasso Regression (`L1 Penalty`)**.",
    "answer": "Both zero weak weights cleanly (`sparsity`): Lasso enforces fixed threshold across all features simultaneously (`convex L1`), while ARD tunes continuous `N` precision scales cleanly (`non-convex Bayes, extreme pruning!`).",
    "hint": "Convex uniform L1 vs Bayesian private ARD."
  },
  {
    "id": "rvm0_faq_20_prune_column_numerically",
    "question": "What happens if `alpha_i` precision grows past **`10^9`** numerically in Python code?",
    "answer": "Weight posterior mean `mu_i -> 0` AND posterior variance `Sigma_ii -> 0`—safely prune `Phi[:, i]` out of active matrices (`avoiding division/ill-conditioning bugs`!).",
    "hint": "Delete column when alpha_i > 1e8."
  },
  {
    "id": "rvm0_faq_21_rvs_dont_grow_linearly",
    "question": "Does increasing dataset size `N` make RVM's retained `# Relevance Vectors` explode linearly like SVM?",
    "answer": "No—under fixed underlying curve complexity (`e.g. damped sine wave`), **`# RVs` converges near a small constant** regardless of adding extra dense interior noise points!",
    "hint": "RVs stay near intrinsic complexity count."
  },
  {
    "id": "rvm0_faq_22_learns_noise_beta",
    "question": "Wait: if noise variance **`sigma^2`** stays unknown in noisy regression, does RVM guess it (`like SVR epsilon`) or **learn it**?",
    "answer": "Learns **`beta = 1 / sigma^2`** cleanly right inside the Marginal Likelihood EM loop (`(N - sum gamma_i) / ||y - Phi mu||^2`)!",
    "hint": "Estimates noise precision automatically."
  },
  {
    "id": "rvm0_faq_23_student_t_prior_hidden",
    "question": "Is **Student-t effective prior** secretly hidden underneath RVM's Gamma hyperprior over `alpha_i`?",
    "answer": "**YES (`classic Bayesian derivation`)!** Integrating out Gaussian variance with a Gamma hyperprior yields a **sharply peaked, heavy-tailed Student-t marginal prior `p(w_i)`** driving extreme axis-aligned sparsity!",
    "hint": "Gaussian + Gamma hyperprior = Student-t!"
  },
  {
    "id": "rvm0_faq_24_type_ii_meaning",
    "question": "Check quick memory rule: What does **'Type-II'** in **Type-II Maximum Likelihood** denote?",
    "answer": "Maximizing Marginal Likelihood with respect to **second-level hyperparameters `(alpha, beta)`** (`rather than direct Level-I weights w`)!",
    "hint": "Optimizing hyper-parameters over evidence."
  },
  {
    "id": "rvm0_faq_25_rvm_one_liner",
    "question": "Summarize RVM cleanly in one interview contrast sentence against SVM.",
    "answer": "RVM casts SVM's kernel basis model into Sparse Bayesian ARD learning—trading fast convex optimization for ultra-sparse prototype vectors, native probabilities, error bars, and freedom from `C` & Mercer rules.",
    "hint": "Sparse Bayesian kernel + probs + zero Mercer/C."
  }
];

export default questions;
