const questions = [
  {
    "id": "rvm3_faq_1_identify_rvs",
    "question": "How do you identify **Relevance Vectors** inside an RVM optimization output?",
    "answer": "Training vectors whose converged ARD precision **`alpha_i`** remains **finite (`not diverged to infinity / pruned`)** and weight **`mu_i != 0`**.",
    "hint": "Finite alpha_i survivors."
  },
  {
    "id": "rvm3_faq_2_why_rvs_differ_locations",
    "question": "Why do **Relevance Vectors** sit in totally different spots than **SVM Support Vectors**?",
    "answer": "SVM forces margin constraints strictly along contested edges (`border fences`), while RVM fits smoothed class posteriors using sparse central bell prototypes (`lighthouses`).",
    "hint": "Core beacons vs boundary walls."
  },
  {
    "id": "rvm3_faq_3_5x_15x_fewer",
    "question": "How many Relevance Vectors does RVM typically retain compared to SVM Support Vectors?",
    "answer": "Often **5x to 15x FEWER** (`e.g. 2%–10%` of training samples vs `15%–45%` in SVM).",
    "hint": "Dramatically higher sparsity."
  },
  {
    "id": "rvm3_faq_4_steinwart_theorem",
    "question": "Explain **Steinwart's Theorem (`2003`)** on why SVM loses sparsity on messy real datasets.",
    "answer": "Proved asymptotically `#SV / N >= 2 * Bayes_Error_Rate` (`e.g. 15% unavoidable noise forces >= 30% of ALL rows to stay as SVs forever!`).",
    "hint": "SVM SVs scale linearly with Bayes risk."
  },
  {
    "id": "rvm3_faq_5_rvs_immune_to_steinwart",
    "question": "Does a dataset having **`20%` unavoidable noisy overlap** cause `# RVs` to jump to `40% * N` cleanly as well?",
    "answer": "**No!** Overlap merely increases estimated noise/width—**`# RVs` tracks geometric curve complexity (`often 5–15 prototypes total`!)** cleanly regardless of `N`!",
    "hint": "RVM models noise cleanly in beta / Laplace."
  },
  {
    "id": "rvm3_faq_6_test_speedup_ratio",
    "question": "How does **test-time computation complexity** compare between RBF RVM (`M_rv` vectors) and RBF SVM (`M_sv` vectors)?",
    "answer": "Identical kernel eval formula `Σ w_i K(x_i, x*) + b`, scaling as **`O(#RV * P)`** vs **`O(#SV * P)`** — direct linear speedup by ratio `#SV / #RV`!",
    "hint": "Speedup = #SV / #RV."
  },
  {
    "id": "rvm3_faq_7_bias_w0_ard",
    "question": "Wait: can bias term **`w_0`** (`constant column Phi[:, 0] = 1`) ALSO get pruned to `0.0` by ARD if data is zero-centered?",
    "answer": "**Yes!** Giving `w_0` its own `alpha_0` allows Evidence Maximization to drop even constant intercept if unnecessary (`though keeping bias free with tiny alpha_0 is also common`).",
    "hint": "Even bias has optional ARD prior."
  },
  {
    "id": "rvm3_faq_8_narrow_width_raises_rvs",
    "question": "What happens visually if **`gamma` (`RBF precision width`) is tuned way too TINY/NARROW (`e.g. width -> 0`)** in RVM?",
    "answer": "Tiny disconnected pinholes cannot span neighboring data, forcing RVM to retain **dozens more RVs** cleanly to bridge holes!",
    "hint": "RBF bandwidth still governs # RVs!"
  },
  {
    "id": "rvm3_faq_9_smooth_width_max_sparsity",
    "question": "Conversely, what happens if **Gaussian width is tuned comfortably SMOOTH** in RVM?",
    "answer": "A tiny cluster of `2–6` broad overlapping prototypes paints smooth curves cleanly across hundreds of training points!",
    "hint": "Wide smooth bells boost sparsity maximally."
  },
  {
    "id": "rvm3_faq_10_rvm_non_sv_deletion_nuance",
    "question": "Suppose you remove a **non-Relevance Vector (`pruned alpha -> infinity`)** and retrain RVM from scratch. Does it ALWAYS converge to 100% same RVs (`like SVM guarantees`)?",
    "answer": "Usually stays virtually identical—yet strictly speaking because Evidence optimization is **non-convex (`local minima`)**, removing points can nudge a subtly swapped twin RV (`unlike SVM's strict global convex guarantee`!).",
    "hint": "Non-convexity breaks exact deterministic invariance!"
  },
  {
    "id": "rvm3_faq_11_clinical_prototype_explain",
    "question": "Are **Relevance Vectors** useful directly as **prototypical explanations** for domain doctors or analysts?",
    "answer": "**Yes (`case-based reasoning`)!** Showing `'Model matches Patient X cleanly against these 4 canonical survivor records'` beats showing ambiguous boundary errors!",
    "hint": "Canonical representative archetypes."
  },
  {
    "id": "rvm3_faq_12_rv_weight_signs_nuance",
    "question": "True or False: 'In RVM Classification, ALL `+1` Relevance Vectors carry strictly positive `mu_i > 0` weights (`never negative`)?'",
    "answer": "Careful! Usually `+1` cores take `+mu` and `-1` take `-mu`, though overlapping multi-bump shapes can mix signs cleanly to flatten tail interference!",
    "hint": "Usually aligned by class core, not strictly sign-locked!"
  },
  {
    "id": "rvm3_faq_13_rvs_vs_kmeans_centroids",
    "question": "Compare **RVM Prototypes (`Relevance Vectors`)** vs **k-Means Cluster Centroids (`004_001`)**!",
    "answer": "`k-Means` averages artificial synthetic midpoints unsupervised (`ignoring labels y`); **RVM** picks **actual training samples** (`with weights w_i`) optimized strictly for supervised target `y`!",
    "hint": "Unsupervised averages vs supervised real data RVs."
  },
  {
    "id": "rvm3_faq_14_rvs_vs_condensed_knn",
    "question": "Compare **RVM** vs **Prototype-based k-NN (`LVQ / Condensed NN`)**.",
    "answer": "Condensed k-NN picks heuristic raw boundaries; RVM learns continuous **sparse weighted Bayesian posteriors** optimizing Marginal Likelihood!",
    "hint": "Formal Bayesian posterior vs greedy edits."
  },
  {
    "id": "rvm3_faq_15_iot_edge_deployment",
    "question": "Why is reducing `# Vectors` from `300 -> 15` so valuable on **embedded IoT / edge devices**?",
    "answer": "Saves **95% flash RAM** AND slashes real-time inference battery compute (`20x fewer floating-point kernel exponentials per sensor sample!`).",
    "hint": "Edge IoT deployment hero."
  },
  {
    "id": "rvm3_faq_16_can_overlap_rarely",
    "question": "Can a single training point be BOTH an **SVM Support Vector** AND an **RVM Relevance Vector**?",
    "answer": "Rarely in wide clean clusters (`boundaries vs centers`), though in small sparse edge bends an active point may happen to serve both!",
    "hint": "Occasional overlap in tiny datasets."
  },
  {
    "id": "rvm3_faq_17_line_prunes_all_rbfs",
    "question": "In RVM Regression over a perfectly **straight noiseless line `y = 2x + 1`** using linear + RBF bases, how many RVs remain?",
    "answer": "ARD immediately prunes all 50 RBF columns cleanly and keeps strictly **`[1, x]` (`2 linear bases`)**!",
    "hint": "Identifies simplest linear law automatically."
  },
  {
    "id": "rvm3_faq_18_svr_on_line_comparison",
    "question": "Wait—what if you check **Support Vector Machines** on that exact `y = 2x + 1` curve using SVR (`epsilon = 0.1`)?",
    "answer": "Many observations sitting along `|y - f| = epsilon` still remain non-zero dual weights (`unless epsilon wraps all points inside`!).",
    "hint": "SVR epsilon sensitivity vs RVM."
  },
  {
    "id": "rvm3_faq_19_check_pruning_balance",
    "question": "How do you check empirically whether your RVM under-pruned or over-pruned RVs?",
    "answer": "Check **Calibration (`Log-Loss`)** + **CV Predictive Error (`RMSE / AUC`)** alongside **`#RVs`**: balanced RVs hit top generalization simultaneously with <10% vectors!",
    "hint": "Joint test error + sparsity balance."
  },
  {
    "id": "rvm3_faq_20_residual_blocks_zero_rvs",
    "question": "What stops RVM from pruning ALL vectors down to **`0` vectors** on noisy data?",
    "answer": "Dropping the final surviving vector sends data mismatch residual **`t^T C^-1 t`** soaring dramatically (`far larger penalty than saved log |C|`)!",
    "hint": "Residual data fit blocks zero-collapse."
  },
  {
    "id": "rvm3_faq_21_rvs_low_residuals",
    "question": "Does a **Relevance Vector** necessarily hold a **`large` training error**?",
    "answer": "**No (`opposite of boundary Support Vector violators!`)** — RVs typically represent well-modeled core data centroids with clean tiny residuals!",
    "hint": "Core points have tiny residuals."
  },
  {
    "id": "rvm3_faq_22_predict_constant_cost_bloat",
    "question": "What happens to **memory & speed** during prediction if `1,000` more interior duplicate points are appended inside existing clusters and RVM is re-run?",
    "answer": "Wait: training EM takes longer initially (`unless fast sequential`), yet final **test prediction speed stays ~constant** because duplicate rows get pruned right back to `~10` RVs!",
    "hint": "Constant O(1) prediction footprint wrt cluster bloat."
  },
  {
    "id": "rvm3_faq_23_sum_bells_spans_border",
    "question": "In **`Topic 3 Lab`**, why did points near boundary **`|x| < 0.8`** get zeroed cleanly?",
    "answer": "Their smooth sigmoid transitions are completely spanned by adding the opposing `+2` and `-2` cluster prototypes together (`no boundary bases needed!`).",
    "hint": "Cluster bells sum cleanly across border."
  },
  {
    "id": "rvm3_faq_24_hybrid_basis_rvs",
    "question": "Could a **custom basis library** (`e.g. 5 Polynomials + 10 Wavelets + 20 RBFs`) let RVM select strictly **3 mixed-type Relevance Bases** cleanly?",
    "answer": "**Yes (`huge versatility!`)** — any finite column inside `Phi` competes equally inside `log p(t | alpha)`, letting RVM blend mixed basis families seamlessly!",
    "hint": "Multi-kernel / hybrid basis selection."
  },
  {
    "id": "rvm3_faq_25_rv_one_liner",
    "question": "Summarize **Relevance Vectors** cleanly in one memorable phrase.",
    "answer": "Minimal prototypical exemplars (`often < 10% of N`) preserved inside data cores after Bayesian ARD eliminates boundary clutter & duplicates (`powering 5x–15x faster calibrated predictions`).",
    "hint": "Few core prototypes, ultra-fast inference."
  }
];

export default questions;
