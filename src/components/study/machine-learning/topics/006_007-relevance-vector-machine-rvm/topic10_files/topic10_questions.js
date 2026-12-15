const questions = [
  {
    "id": "rvm10_faq_1_part_a_divergence",
    "question": "In Worked Example 1 Part A, why did **`alpha_1`** drop from `0.20 -> 0.158` while **`alpha_2`** jumped `20.0 -> 62.5`?",
    "answer": "Because `w_1 = 2.50` carried strong signal (`tiny gamma / w^2 -> keeps w_1 active!`), whereas `w_2 = 0.04` squared tiny (`0.0016`) driving `alpha_2` upward cleanly toward pruning!",
    "hint": "Strong amplitude retains small alpha; weak amplitude explodes."
  },
  {
    "id": "rvm10_faq_2_gamma_01_invariant_proof",
    "question": "Check the inequality guard **`0 <= gamma_j <= 1`**: why can `gamma_j` NEVER be negative in an exact Laplace Hessian?",
    "answer": "Because `Phi^T B Phi` is PSD, making total inverse `Sigma = (Phi^T B Phi + A)^-1 <= A^-1`, so `alpha_j * Sigma_jj <= 1.0` strictly!",
    "hint": "Posterior variance <= prior variance always!"
  },
  {
    "id": "rvm10_faq_3_skip_pruned_at_test",
    "question": "In Part B (`query x_new = (1, 2)`), why did we ONLY evaluate **2 Gaussian exponentials** instead of 4?",
    "answer": "Because Candidates `2` and `4` were **pruned permanently (`alpha -> inf, w = 0`)**—zero weight terms drop from test loops cleanly!",
    "hint": "Pruned weights vanish from inference."
  },
  {
    "id": "rvm10_faq_4_mackay_softens_confidence",
    "question": "Why did **`sigma(kappa * mu_a)` (`89.7%`)** evaluate LOWER confidence than plug-in **`sigma(mu_a)` (`91.1%`)**?",
    "answer": "Because integrating posterior uncertainty `s*^2 = 0.40` mixes slightly lower confident realizations (`damping logit magnitude by kappa = 0.9296 < 1`).",
    "hint": "Uncertainty softens sharp probabilities."
  },
  {
    "id": "rvm10_faq_5_kappa_pulls_negative_up",
    "question": "Wait: if `mu_a` were **NEGATIVE (`e.g. -2.3307`)** instead of `+2.3307`, which way does MacKay **`kappa = 0.9296`** pull `P(t=1|x*)`?",
    "answer": "Still toward **`0.50`** (`raising probability slightly from 8.9% -> 10.3%`!) — `kappa` ALWAYS pulls away from extremes `0` & `1` toward `0.50`!",
    "hint": "Symmetric pull toward 0.50 from both ends."
  },
  {
    "id": "rvm10_faq_6_exact_05_bisector",
    "question": "Calculate **`P(t=1 | x_edge)`** when symmetric prototypes `(2, 2)` (`w=+3`) and `(-2, -2)` (`w=-3`) meet query `x_edge = (0, 0)`!",
    "answer": "`||x_q - x_1||^2 = 8 == ||x_q - x_3||^2` -> `K_1 = K_3`, so `mu_a = 3K - 3K = 0.0` -> **`P = sigma(0) = 0.500`** exact!",
    "hint": "Exact 50/50 along midpoint bisector."
  },
  {
    "id": "rvm10_faq_7_bias_w0_sets_ood_base",
    "question": "What would plug-in `sigma(mu_a)` give if **`x_far = (+20, +20)`** far away from `(2, 2)` and `(-2, -2)` (`with w_0 = 0`)?",
    "answer": "Both exponentials vanish (`< 1e-35`), leaving `mu_a = 0.0` -> **`P = 0.50`** (`unlike w_0 = +2.0 bias, which defaults to sigma(+2) = 88%!`).",
    "hint": "Bias w_0 sets OOD baseline class!"
  },
  {
    "id": "rvm10_faq_8_w0_tracks_base_rate",
    "question": "Look closely at that: why does non-zero intercept **`w_0 != 0`** act as the global default probability prior far away from all RVs?",
    "answer": "When all radial bumps decay to `0.0`, **`a(x_far) -> w_0`**, defaulting class probability smoothly to **`sigma(kappa * w_0)`** (`matching overall class base rate!`).",
    "hint": "Intercept tracks background class prior."
  },
  {
    "id": "rvm10_faq_9_query_at_rv_center",
    "question": "Verify **`mu_a` calculation** by hand if `x_new` moves straight onto prototype center **`x_1 = (2, 2)`**: `K_1 = ?`, `K_3 = ?`.",
    "answer": "`K_1 = exp(0) = 1.0`, `K_3 = exp(-0.25 * 32) = exp(-8) = 0.0003` -> `mu_a ≈ +2.999` (`~95%` confident!).",
    "hint": "Exact center match K=1."
  },
  {
    "id": "rvm10_faq_10_label_bug_minus1_crash",
    "question": "Wait—what if `y_target` used **`{-1, +1}`** labels accidentally in Binary Logistic RVM code?",
    "answer": "Log-likelihood `t * log(y) + (1-t) * log(1-y)` breaks immediately (`computing 2 * log(1-y) for t=-1`!). Convert `-1 -> 0` first cleanly!",
    "hint": "Convert {-1, +1} -> {0, 1} first."
  },
  {
    "id": "rvm10_faq_11_irls_5_10_iters",
    "question": "How fast does **`IRLS Newton-Raphson`** typically converge inside each fixed-`alpha` outer EM cycle (`Topic 4 / 10 Lab`)?",
    "answer": "Quadratic Newton convergence usually hits `< 1e-6` gradient norm in just **5 to 10 iterations**!",
    "hint": "Fast quadratic inner convergence."
  },
  {
    "id": "rvm10_faq_12_em_prunes_over_cycles",
    "question": "In Worked Example 1, why did `alpha_new = gamma / w_mp^2` NOT immediately zero `w_2 = 0.04` in **one single iteration (`went 20 -> 62.5`)**?",
    "answer": "MacKay EM increases redundant alphas **exponentially (`20 -> 62 -> 250 -> 5,000 -> 1e9`)** cleanly over ~10–30 EM iterations until crossing pruning cutoff!",
    "hint": "Geometric growth prunes over ~15 cycles."
  },
  {
    "id": "rvm10_faq_13_sequential_prunes_one_jump",
    "question": "Compare that gradual exponential EM rise with **Tipping-Faul Fast Sequential SBL (`q_i^2 <= s_i`)**.",
    "answer": "Fast Sequential SBL checks analytical marginal optimality per basis and **prunes weak columns in ONE closed-form jump (`alpha -> infinity`)**!",
    "hint": "Sequential jumps straight to exact pruning."
  },
  {
    "id": "rvm10_faq_14_100_copies_pruned_to_1",
    "question": "If `w_1 = +2.50` (`Class 1`) sits surrounded by `100` extra identical copies at `(2, 2)`, what happens cleanly in Worked Ex 1?",
    "answer": "99 copies explode to `alpha -> infinity` while 1 anchor carries combined effective evidence weight, keeping identical predictions!",
    "hint": "Deduplicates massive redundant clusters."
  },
  {
    "id": "rvm10_faq_15_calc_kappa_s1",
    "question": "Compute `kappa(s*^2)` manually using `s*^2 = 1.0` cleanly (`knowing pi / 8 ≈ 0.3927`).",
    "answer": "`1 / sqrt(1 + 0.3927 * 1.0) = 1 / sqrt(1.3927) ≈` **`0.8473`**.",
    "hint": "Clean manual square root drill."
  },
  {
    "id": "rvm10_faq_16_high_variance_safety_damp",
    "question": "What if **`s*^2` equals `20.0`** (`huge posterior weight confusion!`) for **`mu_a = +4.0`** (`naive 98.2%`)?",
    "answer": "`kappa = 1 / sqrt(1 + 7.854) ≈ 0.336`; damped `0.336 * 4.0 = +1.34` -> drops wildly overconfident **`98.2%` safely down to `~79%`**!",
    "hint": "Strong safety calibration under high variance."
  },
  {
    "id": "rvm10_faq_17_huge_alpha_forces_gamma_0",
    "question": "Check quick mental test: Does **`gamma_j`** approach **`1.0`** (`kept`) or **`0.0`** (`pruned`) when prior **`alpha_j`** grows huge (`1,000`) relative to data Hessian `H_jj` (`1.0`)?",
    "answer": "Then `Sigma_jj ≈ 1 / (1 + 1000) ≈ 0.001`, giving `alpha_j * Sigma_jj = 1000 * 0.001 = 0.999`, so **`gamma_j = 1 - 0.999 = 0.001 -> 0.0`** (`prior crushed data -> prune!`)!",
    "hint": "Huge prior => gamma -> 0 cleanly."
  },
  {
    "id": "rvm10_faq_18_strong_data_forces_gamma_1",
    "question": "Conversely check when data Hessian **`H_jj` (`500`)** overwhelms tiny prior **`alpha_j` (`0.1`)**!",
    "answer": "`Sigma_jj ≈ 1 / 500 = 0.002`, `alpha_j * Sigma_jj = 0.0002`, so **`gamma_j = 0.9998 -> 1.0`** (`data dominates -> keep!`)!",
    "hint": "Strong data => gamma -> 1 cleanly."
  },
  {
    "id": "rvm10_faq_19_zero_w_div_guard",
    "question": "What happens if `w_mp_j == 0.0` exact numerically before division `gamma_j / w_mp_j^2`?",
    "answer": "Guard division cleanly (`set alpha_new = 1e9 / prune immediately` whenever `|w_j| < 1e-6`), preventing `ZeroDivisionError`!",
    "hint": "Zero weight triggers immediate prune guard."
  },
  {
    "id": "rvm10_faq_20_worked_log_loss_calc",
    "question": "Can you compute **Log-Likelihood / Log-Loss** of query `(1, 2)` if true ground-truth label turns out to be **`t = 1`**?",
    "answer": "`-log(0.8972) ≈` **`0.1085`** (`very low accurate loss!`); had true label surprisingly been `t = 0`, `-log(1 - 0.8972) = 2.275`.",
    "hint": "Exact binary cross-entropy readout."
  },
  {
    "id": "rvm10_faq_21_local_rv_influence",
    "question": "In Worked Example 1 Part B, notice how **`K_3 = 0.0019`** contributed practically zero (`-0.0057`) at `(1, 2)`. What does that illustrate geometrically?",
    "answer": "Localized RBF Relevance Vectors carve out **smooth radial confidence islands** cleanly around respective centers (`minimal cross-talk across separated clusters`).",
    "hint": "Localized cluster influence."
  },
  {
    "id": "rvm10_faq_22_linear_kernel_rvm_diff",
    "question": "Wait: how would a **Linear Kernel RVM (`no RBF`)** differ on those same 2 prototypes if data were linearly separable?",
    "answer": "Instead of radial `exp(-0.25 d^2)`, bases become linear dot products `x_new . x_j`, predicting standard linear sigmoid boundaries (`still sparse across samples if N > P!`).",
    "hint": "Radial curves vs straight linear boundary."
  },
  {
    "id": "rvm10_faq_23_small_alpha_allows_big_w",
    "question": "True or False: 'In RVM Classification, `alpha` values can temporarily dip slightly below 1 before converging.'",
    "answer": "**True!** Strong genuine basis prototypes regularly converge to small positive finite precisions **`alpha_j ~ 0.05 – 0.30`** (`relaxed wider Gaussian variance allowing large weights cleanly!`).",
    "hint": "Small alpha lets true weights grow freely."
  },
  {
    "id": "rvm10_faq_24_verify_kappa_beats_plugin",
    "question": "How do you check empirically on held-out queries whether MacKay's `kappa(s^2)` improved calibration over raw plug-in `sigma(mu_a)`?",
    "answer": "Compare **Test Log-Loss & Brier Score**: `kappa`-tempered predictions routinely score **lower Log-Loss / Brier error** by curing overconfident border errors cleanly!",
    "hint": "Benchmark Log-Loss & Brier directly."
  },
  {
    "id": "rvm10_faq_25_worked1_rvm_one_liner",
    "question": "Summarize Worked Example 1 cleanly in one takeaway line.",
    "answer": "Verify `0 <= gamma = 1 - alpha*Sigma_ii <= 1`, prune candidates where `alpha_new = gamma/w^2` surges upward, evaluate kernel logit strictly over surviving RVs, and apply MacKay `kappa(s^2)` sigmoid calibration!",
    "hint": "Compute gamma -> Update alpha -> Sparse logit -> Tempered Sigmoid."
  }
];

export default questions;
