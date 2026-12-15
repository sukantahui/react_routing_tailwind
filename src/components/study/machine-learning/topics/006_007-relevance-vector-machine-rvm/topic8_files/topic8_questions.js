const questions = [
  {
    "id": "rvm8_faq_1_4_rvm_limitations",
    "question": "Name the **4 principal limitations of Relevance Vector Machines (`RVMs`)** cleanly.",
    "answer": "**(1) Slow dense `O(N^3)` training scalability**, **(2) Non-convex Evidence local minima**, **(3) Bishop's far-OOD confidence collapse** on RBFs, **(4) `O(K^3 M^3)` coupled multi-class bottleneck**.",
    "hint": "Training O(N^3), Non-convex, OOD collapse, K^3 multiclass."
  },
  {
    "id": "rvm8_faq_2_why_train_slower_than_svm",
    "question": "Why is **RVM training vastly slower than Linear SVM / LIBSVM** above `10,000` training samples?",
    "answer": "Linear SVM uses `O(N*P)` primal passes and `LIBSVM` uses `O(N^2)` dual SMO steps, whereas batch RVM performs **`O(M^3)` matrix inversions (`starting at M=N -> N^3`!)**.",
    "hint": "Matrix inversions vs SMO/coordinate steps."
  },
  {
    "id": "rvm8_faq_3_sequential_mitigation",
    "question": "How does **Tipping & Faul (2003) Sequential SBL** partially mitigate `O(N^3)` training scaling?",
    "answer": "Starts from strictly `1` active basis (`M=1`) and adds/updates single columns cleanly (`keeping M << N`), lowering complexity from **`O(N^3)` to `O(N * M^2)`**!",
    "hint": "Incremental rank-1 active-set updates."
  },
  {
    "id": "rvm8_faq_4_huge_n_still_linearsvc",
    "question": "Even WITH Tipping-Faul Sequential SBL, why does **`LinearSVC`** still dominate `N = 500,000, P = 30,000`?",
    "answer": "Sequential SBL still needs `N x M` basis checks (`slow on 500k rows`) and non-convex sweeps, whereas `LinearSVC` handles `500k` sparse rows in ~2 seconds cleanly!",
    "hint": "Huge N still belongs to primal linear / GBDT."
  },
  {
    "id": "rvm8_faq_5_nonconvex_reproducibility_issue",
    "question": "What problem does **non-convexity of Marginal Likelihood `p(t | alpha)`** create in strict regulated ML (`banking/FDA`)?",
    "answer": "Tiny changes in random seed or starting `alpha` can converge to **slightly different active Relevance Vector sets**, whereas SVM QP guarantees **one unique global solution**!",
    "hint": "Seed-dependent local minima vs global QP uniqueness."
  },
  {
    "id": "rvm8_faq_6_bishop_ood_explained",
    "question": "Explain **Bishop's Far-Out-of-Distribution (`OOD`) Variance Collapse** clearly in one minute.",
    "answer": "When `x_new` sits far away from all retained RBF centers, every kernel `phi_k(x_new) -> 0.0`, forcing epistemic uncertainty `phi^T Sigma phi -> 0` and predicting overly narrow `sigma_noise` error bars!",
    "hint": "RBF vanishing sends epistemic uncertainty to 0."
  },
  {
    "id": "rvm8_faq_7_why_gp_avoids_ood_collapse",
    "question": "Wait: how does a **Gaussian Process (`GPR`)** completely avoid Bishop's far-OOD collapse (`proved in Topic 8 Lab`)?",
    "answer": "GP predictive variance **`k(x*, x*) - k*^T K^-1 k*`** starts from **`k(x*, x*) = 1.0`** (`prior variance`) minus data reduction—so when `k* -> 0` far out, variance rises faithfully back to **`1.0` (`max ignorance`)**!",
    "hint": "Prior k(x*,x*) - data reduction = 1.0 far out."
  },
  {
    "id": "rvm8_faq_8_bias_doesnt_fix_ood_fully",
    "question": "Could you fix RVM's far-OOD collapse simply by adding one **constant intercept basis `1`**?",
    "answer": "Only slightly (`adds constant Sigma_00` globally, NOT growing properly with distance `||x*||`!)—for genuine global Bayesian uncertainty, prefer **`GP`** cleanly!",
    "hint": "Constant bias doesn't scale with distance."
  },
  {
    "id": "rvm8_faq_9_laplace_skew_error",
    "question": "Why might **Laplace Approximation** slightly miscalibrate extreme probabilities (`0.001` vs `0.02`) in RVM Classification?",
    "answer": "Laplace fits a **symmetric quadratic bell** centered at mode `w_MP`; heavily skewed multi-modal logistic posteriors on small imbalanced datasets violate exact symmetry!",
    "hint": "Gaussian mode approx misses posterior skewness."
  },
  {
    "id": "rvm8_faq_10_multiclass_k_cubed_explosion",
    "question": "What happens inside **Joint `K`-Class Softmax RVM** if a dataset has `K = 20` categories and `M = 100` active RVs?",
    "answer": "Coupled Hessian expands to **`2,000 x 2,000`** (`8,000x` slower inverse than binary `100 x 100`!), rendering exact multi-class RVM impractical without OvR splitting!",
    "hint": "Cubic explosion in K * M."
  },
  {
    "id": "rvm8_faq_11_ram_crash_35k",
    "question": "Compare **Out-of-Memory (`OOM`) threshold** for dense RBF RVM vs **`SGDClassifier(hinge)`** on a `16 GB` laptop.",
    "answer": "Dense `35,000 x 35,000` float64 `Phi` exceeds `9.8 GB` (`chasing inv()` past `20 GB -> instant crash`), while `SGDClassifier` streams **`10,000,000` rows in `50 MB RAM`** cleanly!",
    "hint": "Quadratic Phi matrix vs O(P) streaming."
  },
  {
    "id": "rvm8_faq_12_premature_pruning_trap",
    "question": "Wait—what if RVM runs in **`scikit-rvm` (`EM`)** and gets stuck cleanly pruning **too many RVs early**?",
    "answer": "Wait: if step-size or initial `alpha` sets tiny random weights prematurely near zero, `alpha = gamma / mu^2` jumps to `1e10` irreversibly if column deletion isn't checked (`Sequential SBL fixes this via re-addition checks!`).",
    "hint": "Re-evaluating pruned bases prevents premature drops."
  },
  {
    "id": "rvm8_faq_13_vc_margin_bounds_missing",
    "question": "Compare **Guaranteed Generalization Bounds (`VC Margin Bounds`)** cleanly: **SVM** vs **RVM**.",
    "answer": "**SVM** boasts sharp theoretical worst-case **VC Margin Bounds (`R^2 / gamma^2`)** independent of `P`; **RVM** relies on Bayesian Occam heuristic without exact frequentist worst-case margin bounds!",
    "hint": "Frequentist guarantees vs empirical Bayes."
  },
  {
    "id": "rvm8_faq_14_not_max_margin_guarantee",
    "question": "In a noisy classification problem where `50%` overlap sits along a narrow corridor, does RVM's prototype choice guarantee **widest geometric margin**?",
    "answer": "**No!** RVM optimizes Marginal Likelihood probability calibration (`not geometric street clearance 2/||w||`), meaning RVM hyperplanes don't maximize Euclidean margin on hard separable splits!",
    "hint": "Probabilistic calibration != max margin distance."
  },
  {
    "id": "rvm8_faq_15_cluster_skew_shifts_rvm",
    "question": "Look closely at that: on a simple clean **2-cluster separable 2D split**, which model keeps a **safer centered line**—`SVM` (`max margin`) or `RVM` (`Gaussian prototypes`)?",
    "answer": "`SVM` centers strictly symmetrically between closest curbs (`max robustness against shift!`); `RVM` centers probabilities based on cluster core likelihood (`which can drift slightly if one cluster sits dense & tight vs wide`!).",
    "hint": "Cluster density affects Bayesian evidence."
  },
  {
    "id": "rvm8_faq_16_ecosystem_gap_sklearn",
    "question": "Does RVM have mature, hardware-accelerated, drop-in **`scikit-learn` support** cleanly comparable to `LIBSVM` / `LIBLINEAR`?",
    "answer": "**No!** Only linear `ARDRegression` ships inside `sklearn.linear_model`; kernel RVM remains strictly third-party (`skrvm`, custom NumPy) with zero standard LIBSVM C++ speed.",
    "hint": "Ecosystem & tooling maturity gap."
  },
  {
    "id": "rvm8_faq_17_singular_matrix_fix",
    "question": "When checking custom Python EM RVM code, what `LinAlgError` arises if **`alpha` clipping** or **column pruning** is omitted?",
    "answer": "**Singular Matrix / Floating Overflow**: unpruned `alpha_i = 1e25` creates `1e25` diagonal entries causing precision underflow & `np.linalg.inv` failure!",
    "hint": "Always prune columns > 1e8!"
  },
  {
    "id": "rvm8_faq_18_o_p3_blocks_sparse_text",
    "question": "Why doesn't **RVM Classification** offer a fast primal **un-kernelized `O(N*P)` text mode** matching `LinearSVC`?",
    "answer": "Even on linear `X` (`M = P` features), `50,000`-dim sparse text makes **`Sigma = inv(P x P) = inv(50,000 x 50,000)`** impossible (`O(P^3)` fails massive `P` too!).",
    "hint": "O(P^3) blocks wide sparse text as well as big N!"
  },
  {
    "id": "rvm8_faq_19_undefined",
    "question": "Spot check that crucial limitation: RVM hits **`O(min(N, P)^3)`?** Wait—Batch RVM hits `O(M^3)` where `M` is basis count (`= N` for kernels, `= P` for linear `ARDRegression`!). So BOTH huge `N` (`kernels`) AND huge `P = 50k` (`linear`) fail cleanly!",
    "answer": "Both huge N kernel AND huge P linear blow up O(M^3)!",
    "hint": "both_huge_n_and_p_fail"
  },
  {
    "id": "rvm8_faq_20_no_easy_online_fit",
    "question": "Can you easily run **incremental online updates (`.partial_fit()`)** on new streaming batches cleanly with RVM?",
    "answer": "Not trivially (`must recompute global posterior Hessian across retained prototypes`—contrast cleanly with `SGDClassifier`!).",
    "hint": "No trivial O(1) online step."
  },
  {
    "id": "rvm8_faq_21_check_restarts_evidence",
    "question": "Why should you NEVER benchmark RVM **without running 2–3 restarts** (`or comparing Tipping-Faul`) when reporting results?",
    "answer": "Non-convex local maxima can yield wildly inferior `log p(t | alpha)` if single EM initialization hits a poor plateau.",
    "hint": "Sanity-check evidence stability."
  },
  {
    "id": "rvm8_faq_22_not_zero_tuning_myth",
    "question": "True or False: 'Because RVM automates `C` and `epsilon`, it guarantees 100% immunity from ALL hyperparameter tuning.'",
    "answer": "**False!** Kernel **length-scale / `gamma`** still needs validation tuning (`plus threshold pruning tolerance`), and huge `gamma` still overfits!",
    "hint": "Kernel width still governs smoothness."
  },
  {
    "id": "rvm8_faq_23_medical_choice_tradeoff",
    "question": "If a medical client needs strict **deterministic explainability (`every patient ranked strictly symmetrically between boundary edges`)**, pick RVM or SVM?",
    "answer": "Wait: if they want calibrated probabilities on small clean `N < 2,000` with prototype cases -> **RVM**; if they need deterministic reproducible global weights at large scale -> **SVM** (`or Logistic Regression`).",
    "hint": "Context decides trade-off cleanly."
  },
  {
    "id": "rvm8_faq_24_images_use_deep_nn",
    "question": "Compare **RVM (`006_007`)** vs **Bayesian Neural Networks / Dropout** on `1,000,000` images.",
    "answer": "Neither RVM nor exact GP scales cleanly to million-image pixels (`deep CNNs + MC Dropout / Ensembles` handle pixel scale natively!).",
    "hint": "Keep kernel methods in tabular/medium scale."
  },
  {
    "id": "rvm8_faq_25_rvm_limits_one_liner",
    "question": "Summarize the **Limitations of RVM** cleanly in one balanced sentence.",
    "answer": "Pays `O(M^3)` matrix-inversion cost (blocking huge `N` & sparse high-`P` text), suffers non-convex EM local optima, scales poorly as `K^3` in multi-class, and collapses epistemic variance far outside RBF clusters.",
    "hint": "Cubic training, non-convex, K^3, OOD collapse."
  }
];

export default questions;
