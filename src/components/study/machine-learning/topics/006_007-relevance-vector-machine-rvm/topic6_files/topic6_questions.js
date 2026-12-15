const questions = [
  {
    "id": "rvm6_faq_1_sparsity_def",
    "question": "Define **Model Sparsity** precisely in Machine Learning.",
    "answer": "Property where an overwhelming fraction of learned weights (`w_j = 0`) or sample multipliers (`alpha_i = 0`) equal **exact zero**, compacting storage & inference.",
    "hint": "Zero parameters reduce memory & FLOPs."
  },
  {
    "id": "rvm6_faq_2_why_l2_never_sparse",
    "question": "Why does smooth **L2 Ridge / Kernel Ridge Regression (`KRR`)** NEVER achieve exact zero sparsity?",
    "answer": "Circular L2 gradient approaches origin smoothly tangentially (`shrinking small coefficients gently toward 0.001` without ever snapping cleanly to exact `0.000`).",
    "hint": "Smooth circular contour lacks sharp corners or needles."
  },
  {
    "id": "rvm6_faq_3_sample_vs_feature_sparsity",
    "question": "Compare **Sample Sparsity (`SVM, RVM`)** vs. **Feature Sparsity (`Lasso, L1-LinearSVC`)**.",
    "answer": "Sample sparsity drops **training rows** at prediction (`alpha_i = 0`); Feature sparsity drops **input attribute columns** (`w_j = 0`).",
    "hint": "Rows pruned vs Columns pruned."
  },
  {
    "id": "rvm6_faq_4_why_rvm_sparser_svm",
    "question": "Why does **RVM (`ARD`)** achieve dramatically higher sample sparsity (`~90–98% zeroed`) than **RBF SVM**?",
    "answer": "SVM relies strictly on Hinge margin violations (`which grow linearly with class overlap`); RVM uses Marginal Likelihood determinant `log |C|` pruning redundant prototypes cleanly!",
    "hint": "Occam determinant vs margin slackers."
  },
  {
    "id": "rvm6_faq_5_ard_no_large_weight_bias",
    "question": "Explain how **RVM Sparsity** avoids **Lasso's shrinkage bias** (`shrinking huge true weights cleanly`).",
    "answer": "Lasso penalizes `|w_i|` linearly everywhere (`even at w=10`), biasing big signals inward; RVM's Student-t tails flatten rapidly away from `0`, leaving large drivers virtually **unbiased**!",
    "hint": "Student-t tails stay unbiased for big amplitudes."
  },
  {
    "id": "rvm6_faq_6_topic6_ordering",
    "question": "In **`Topic 6 Lab`**, what strict sparsity ordering emerged across `KRR`, `L1 Kernel`, and `RVM`?",
    "answer": "**`KRR` (`50/50` = `0%` sparse) -> `Lasso L1` (`moderate`) -> `RVM` (`fewest vectors, cleanest RMSE`)**!",
    "hint": "Clear Pareto dominance of RVM."
  },
  {
    "id": "rvm6_faq_7_occam_prevents_underfit",
    "question": "What is the **Bayesian Occam's Razor (`log |C|`)** trade-off preventing extreme sparsity underfitting?",
    "answer": "Dropping needed vectors raises residual error **`t^T C^-1 t`** far more than saved determinant **`log |C|`**, stopping pruning strictly at minimal sufficient complexity!",
    "hint": "Residual MSE balances Occam penalty."
  },
  {
    "id": "rvm6_faq_8_fewer_vectors_faster",
    "question": "Does a sparser model (`e.g. 8 RVs instead of 80 SVs`) ALWAYS predict faster at runtime?",
    "answer": "**Yes!** Kernel inference cost scales linearly `O(M_active * P)`, yielding direct **10x** runtime & battery speedup on identical hardware.",
    "hint": "Speed proportional to 1 / M_active."
  },
  {
    "id": "rvm6_faq_9_naive_post_pruning_bad",
    "question": "Can **Post-Training Pruning (`dropping small weights after fitting dense L2`)** match native RVM/Lasso sparsity cleanly?",
    "answer": "**Rarely!** Naively thresholding small weights from dense correlated sums ruins residual calibration—whereas Lasso & ARD adjust remaining active weights cleanly during training!",
    "hint": "Co-adapted weights break naive post-pruning."
  },
  {
    "id": "rvm6_faq_10_exact_gp_zero_sparsity",
    "question": "What happens to **Gaussian Process (`GP`)** sparsity on `N = 2,000` points unless sparse variational inducing points (`Sparse GP`) or `RVM` are used?",
    "answer": "Standard exact GP holds **0% sparsity (`keeps all 2,000 rows`)**, scaling `O(N^3)` training & `O(N)` per query!",
    "hint": "Exact GP is 100% dense."
  },
  {
    "id": "rvm6_faq_11_l0_l1_ard_bridge",
    "question": "How does **L0-Norm (`counting exact non-zeros ||w||_0`)** compare conceptually to **L1** and **ARD**?",
    "answer": "`L0` is the ideal combinatorial zero-count (`NP-hard`!); `L1` is its tightest **convex** relaxation; **ARD / Student-t** uses smooth **non-convex log-like concavity** bridging closer to `L0`!",
    "hint": "L0 ideal -> L1 convex -> ARD tighter concave approx."
  },
  {
    "id": "rvm6_faq_12_concave_log_mimics_l0",
    "question": "Look at `L0` vs `ARD` carefully: why do smooth log-priors (`log(|w| + eps)`) mimic `L0` better than `L1`?",
    "answer": "Because `log|w|` spikes steeply right at `0` while flattening gently outward—giving sharper threshold zeroing without constant slope penalty at large `|w|`!",
    "hint": "Concave penalties approximate L0 step cleanly."
  },
  {
    "id": "rvm6_faq_13_both_feature_sample_sparsity",
    "question": "Can you obtain **BOTH feature sparsity (`columns`) AND sample sparsity (`rows`)** simultaneously?",
    "answer": "Yes—either apply ARD directly on engineered features (`ARDRegression`), or use sparse linear **`L1-LinearSVC`** (`collapsing ALL rows into sparse 1-vector w`)!",
    "hint": "Dual-axis compression strategies."
  },
  {
    "id": "rvm6_faq_14_over_sparse_underfit",
    "question": "What happens if all features/vectors are **`99.9%` sparse (`almost everything zero`)** on high-noise targets?",
    "answer": "Model collapses toward **Underfitting (`constant mean/majority guess`)**—check validation RMSE/AUC curve cleanly against baseline!",
    "hint": "Excessive sparsity = High Bias."
  },
  {
    "id": "rvm6_faq_15_clinical_interpretability_6_rvs",
    "question": "Why is **interpretability** improved when a clinical kernel classifier keeps `6` Relevance Vectors instead of `250` Support Vectors?",
    "answer": "Physicians can inspect **all 6 exemplary patient charts manually** in two minutes (`case-based audit`), impossible across 250 noisy edge cases!",
    "hint": "Human-auditable prototype set."
  },
  {
    "id": "rvm6_faq_16_linear_svm_beats_rvm_linear",
    "question": "Wait—what about **Linear SVM (`LinearSVC`)** vs **RVM** inference speed when data IS cleanly linear (`P = 500, N = 50k`)?",
    "answer": "**Linear SVM** wins inference! It collapses all rows permanently into **`1` vector `w` (`O(P)`)**, beating even `5` RVs (`5 * O(P)`) without needing `O(N^3)` EM training!",
    "hint": "Collapsed linear w beats finite kernel RVs."
  },
  {
    "id": "rvm6_faq_17_tiny_width_kills_sparsity",
    "question": "Suppose `K` is an **RBF Kernel** whose bandwidth `gamma` increases toward infinity (`tiny width 0.001`). Can RVM stay sparse cleanly?",
    "answer": "**No!** Tiny spikes isolate every dot separately, forcing even RVM to retain almost ALL `N` vectors (`killing sparsity cleanly!`).",
    "hint": "Bandwidth too narrow breaks ALL sparsity!"
  },
  {
    "id": "rvm6_faq_18_width_sparsity_rule",
    "question": "Give the geometric rule linking **Kernel Width** and **Sparsity (`# RVs`)**.",
    "answer": "Wider/smoother kernel scales (`within true signal smoothness`) let each prototype span broader neighborhoods -> **maximally sparse RVs**!",
    "hint": "Smooth kernels maximize prototype coverage."
  },
  {
    "id": "rvm6_faq_19_uci_compression_observation",
    "question": "Why did Tipping (2001) observe **`5–15x` compression over SVM** even on standard UCI benchmarks (`Boston, Pima, Banana, Waveform`)?",
    "answer": "Most real UCI benchmarks carry significant class overlap / regression variance, triggering SVM's linear `2 * Bayes_Error * N` SV explosion while RVM stayed compact!",
    "hint": "Real noise punishes SVM sparsity cleanly."
  },
  {
    "id": "rvm6_faq_20_ard_drops_10_dups",
    "question": "What happens if you add **10 redundant identical features** `[x_1, x_1, ..., x_1]` to `ARDRegression` (`Linear RVM`) vs `Ridge`?",
    "answer": "Ridge splits weight equally `(w/11)` across all 11 copies; ARD prunes **10 duplicates to `w = 0.000`** keeping strictly **1 copy**!",
    "hint": "ARD prunes redundant duplicates cleanly."
  },
  {
    "id": "rvm6_faq_21_sparsity_aids_generalization",
    "question": "Is **Sparse Model Compression** purely cosmetic (`disk size`), or does it actively improve **statistical generalization**?",
    "answer": "**Both!** Eliminating noisy/redundant free parameters directly lowers variance and boosts out-of-sample generalization error cleanly.",
    "hint": "Memory savings + lower variance."
  },
  {
    "id": "rvm6_faq_22_deploy_tiny_sigma_rv",
    "question": "Does a sparse **RVM** keep **support of `Sigma`** (`posterior covariance matrix`) small (`M_rv x M_rv`) at deployment time too?",
    "answer": "**Yes!!** Once training finishes, saving ONLY `(x_rv, mu_rv, Sigma_rv)` (`e.g. 10x10 matrix!`) makes runtime variance error-bar calculation instantaneous!",
    "hint": "O(M_rv^2) tiny predictive covariance!"
  },
  {
    "id": "rvm6_faq_23_calc_sparsity_988",
    "question": "Check quick calculation: If `N = 2,000` points yields `#SV = 600` vs `#RV = 24`, compute both **Sparsity Rates** cleanly.",
    "answer": "SVM Sparsity = `1 - 600/2000 = 70.0%`; RVM Sparsity = `1 - 24/2000 =` **`98.8%`** (`25x` inference speedup!).",
    "hint": "70% vs 98.8% sparse."
  },
  {
    "id": "rvm6_faq_24_rff_fixed_dim",
    "question": "Can **Random Fourier Features (`RBFSampler`)** preserve exact sample sparsity?",
    "answer": "No—`RBFSampler` moves back into finite dense `D`-dim space (`O(D)` weights, fixed basis size independent of `N`).",
    "hint": "Fixed randomized primal projection."
  },
  {
    "id": "rvm6_faq_25_sparsity_one_liner",
    "question": "Summarize the **Sparsity Concept** cleanly in one signature sentence.",
    "answer": "Achieving compact, fast-predicting representations (`w=0` or `alpha=0`) where RVM's Student-t ARD priors prune `90–98%` of redundant bases without Lasso's bias or SVM's noisy boundary bloat.",
    "hint": "Minimal vectors, zero strong bias, fast inference."
  }
];

export default questions;
