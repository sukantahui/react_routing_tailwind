const questions = [
  {
    "id": "reg7_faq_1_why_squared_l2",
    "question": "Why does L2 regularization use `||w||_2^2` (**squared** L2 norm) instead of unsquared `||w||_2`?",
    "answer": "`||w||_2^2 = sum w_j^2` is **smoothly differentiable everywhere** (`gradient = 2w`), whereas `sqrt(sum w_j^2)` has a sharp non-differentiable point at zero!",
    "hint": "Squared norm avoids zero cusp."
  },
  {
    "id": "reg7_faq_2_l2_sphere_shape",
    "question": "What is the exact geometric shape of the L2 constraint `{ w : w_1^2 + w_2^2 <= t }` in 2D vs 3D?",
    "answer": "A filled **circular disk** in 2D and a **solid sphere** in 3D (`hypersphere in R^P`).",
    "hint": "Completely round cornerless ball."
  },
  {
    "id": "reg7_faq_3_circle_lacks_corners",
    "question": "Why do MSE ellipses (`loss contours`) practically NEVER hit the L2 circle right on a coordinate axis `(w_1 = 0 or w_2 = 0)`?",
    "answer": "A smooth circle curves gently past axes without pointy vertex tips (`no axis corners for contour ellipses to snag on!`).",
    "hint": "Cornerless circle resists sparsity."
  },
  {
    "id": "reg7_faq_4_derive_weight_decay",
    "question": "Derive the Weight Decay update formula starting from `L(w) = Loss(w) + λ ||w||_2^2`.",
    "answer": "`grad = grad_Loss + 2λw -> w_new = w - η(grad_Loss + 2λw) = (1 - 2ηλ)w - η*grad_Loss`.",
    "hint": "Exact SGD equivalence."
  },
  {
    "id": "reg7_faq_5_decay_neg_bound",
    "question": "Wait: How big can learning rate `η` and `λ` get before `(1 - 2ηλ)` turns **negative** (`oscillating signs every step!`)?",
    "answer": "Requires `2 η λ < 1` (`η < 1 / (2λ)`), otherwise `(1 - 2ηλ)` flips weight sign cleanly every iteration!",
    "hint": "Stability bound on step decay."
  },
  {
    "id": "reg7_faq_6_strong_convexity_gain",
    "question": "What does **Strong Convexity** gained via `+λ ||w||_2^2` guarantee for an optimization landscape?",
    "answer": "Guarantees a **single unique global minimum** with bounded positive Hessian curvature `>= 2λ > 0`, curing flat valleys!",
    "hint": "Unique minimum + faster convergence."
  },
  {
    "id": "reg7_faq_7_l2_rot_invariant",
    "question": "Verify **Rotational Invariance** of L2 vs L1: if features rotate orthogonally (`X' = X Q`), which penalty stays unchanged?",
    "answer": "**L2 (`||Q w||_2 == ||w||_2`) stays 100% identical!** (`L1 ||w||_1 changes under coordinate rotation because diamonds align specifically to coordinate axes!`).",
    "hint": "L2 is rotational-invariant; L1 is axis-aligned."
  },
  {
    "id": "reg7_faq_8_logreg_sep_l2_need",
    "question": "Why did Logistic Regression on cleanly linearly separable data NEED L2 regularization (`default in sklearn`)?",
    "answer": "Without L2 penalty, separable data drives `log-loss -> 0` only by sending **`||w|| -> infinity`** (`infinite confident slope!`). L2 keeps weights cleanly finite!",
    "hint": "Stops separable LogReg norm explosion."
  },
  {
    "id": "reg7_faq_9_adam_vs_adamw",
    "question": "What happens inside an adaptive optimizer like **Adam** if L2 penalty is added directly to loss vs **AdamW (`decoupled decay`)**?",
    "answer": "Direct L2 gets rescaled inside `1 / sqrt(v_t)` adaptively (`weakening decay on huge-gradient weights!`); **AdamW** applies `(1 - η λ) w` cleanly decoupled after Adam step!",
    "hint": "Modern DL uses AdamW decoupled L2."
  },
  {
    "id": "reg7_faq_10_exclude_bias_norm_l2",
    "question": "Why shouldn't L2 decay apply to **BatchNorm / LayerNorm weights** or **bias parameters**?",
    "answer": "Penalizing biases creates systematic prediction offset shifts; shrinking LayerNorm gain scales cancels residual stability cleanly.",
    "hint": "Exclude 1D biases/norm scales."
  },
  {
    "id": "reg7_faq_11_l2_targets_large_weights",
    "question": "Compare how L2 penalizes **`w = 10` (`noise outlier`)** vs **`w = 0.1` (`tiny tweak`)**.",
    "answer": "`10^2 = 100` (`10,000x larger cost than 0.1^2 = 0.01`!)—L2 focuses almost all shrinkage force on largest coefficients.",
    "hint": "Quadratic punishment of outliers."
  },
  {
    "id": "reg7_faq_12_tight_prior_large_lam",
    "question": "In a Bayesian regression view, what Gaussian prior variance `tau^2` gives larger penalty `λ`?",
    "answer": "**Smaller prior variance `tau^2`** (`tight belief that weights cluster closely near zero`, since `λ = σ^2 / τ^2`).",
    "hint": "Tighter prior variance = stronger `λ`."
  },
  {
    "id": "reg7_faq_13_l2_calms_collinear",
    "question": "How does L2 affect two correlated noisy features `[x_1, x_2]` compared to unregularized OLS?",
    "answer": "Replaces wild canceling weights (`+400, -398`) with calm symmetric positive shares (`~1.0, ~1.0`), reducing estimation variance exponentially.",
    "hint": "Suppresses collinear cancellation spikes."
  },
  {
    "id": "reg7_faq_14_l2_penalty_calc",
    "question": "What is the L2 penalty contribution of weight vector `w = [2, -3, 1, 0]` (`if λ = 0.5`)?",
    "answer": "`0.5 * (2^2 + (-3)^2 + 1^2 + 0^2) = 0.5 * (4 + 9 + 1 + 0) = 7.0`.",
    "hint": "Clean arithmetic check."
  },
  {
    "id": "reg7_faq_15_zero_test_overhead",
    "question": "Does L2 regularization change model predictions at test time (`once w_hat is learned`)?",
    "answer": "Test evaluation only runs `X_test @ w_hat + b`—no extra regularization computation occurs at inference time!",
    "hint": "Zero test-time compute overhead."
  },
  {
    "id": "reg7_faq_16_nn_weight_decay_effect",
    "question": "When `w` has `1,000` parameters initialized randomly inside a Neural Net, how does L2 decay affect dead/unused hidden units?",
    "answer": "Gradually decays uninformative random weights gently down toward `0`, reducing overfitting noise smoothly across layers.",
    "hint": "Acts as continuous capacity pruner."
  },
  {
    "id": "reg7_faq_17_l2_hurts_train_helps_test",
    "question": "True or False: 'L2 regularization improves Training Accuracy compared to unregularized models.'",
    "answer": "**False!** Constraints strictly **increase (or keep equal)** Training Error (`SSE`), trading tiny train fidelity for **higher Test / CV Accuracy**!",
    "hint": "Never expect better training MSE from adding penalties."
  },
  {
    "id": "reg7_faq_18_l2_underfit_diag",
    "question": "If **both Train AND Test errors get WORSE** as soon as you add `L2 (λ = 1.0)`, what happened?",
    "answer": "Your model was already **Underfitting (High Bias)** or `λ` is orders of magnitude too huge (`reduce λ` toward `0.001` or `0`).",
    "hint": "Too much regularization worsens bias."
  },
  {
    "id": "reg7_faq_19_dropout_vs_l2",
    "question": "Compare **Dropout** vs **L2 Weight Decay** inside Neural Networks concisely.",
    "answer": "Dropout randomly zeroes hidden activations stochastically per batch (`implicit ensemble`); L2 applies deterministic smooth shrinkage to weight norms (`both combat overfitting cleanly, often paired together!`).",
    "hint": "Stochastic activation vs deterministic weight decay."
  },
  {
    "id": "reg7_faq_20_l2_1d_min_check",
    "question": "Check: What is `argmin_w [ 0.5*(w - 3)^2 + 0.5*2*w^2 ]`? (`1D quadratic derivative = 0` check!)",
    "answer": "`(w - 3) + 2*w = 0 -> 3w = 3 -> w = 1.0` (`shrunk cleanly from 3 -> 3/(1+2) = 1.0`).",
    "hint": "1D derivative exact check."
  },
  {
    "id": "reg7_faq_21_early_stopping_like_l2",
    "question": "Why does **Early Stopping** during Gradient Descent (`halting epochs early on validation peak`) behave remarkably similarly to **L2 Weight Decay**?",
    "answer": "From `w = 0`, small initial GD steps only travel short Euclidean distance `||w||_2` along high-signal directions before stopping—producing an **implicit L2 sphere constraint**!",
    "hint": "Early stopping mimics L2 shrinkage!"
  },
  {
    "id": "reg7_faq_22_l2_convex_set",
    "question": "Is L2 constraint `{ ||w||_2^2 <= t }` a **convex set**?",
    "answer": "**Yes**—both the circular ball and squared norm objective are strictly convex, keeping optimization global cleanly.",
    "hint": "Convexity preserved."
  },
  {
    "id": "reg7_faq_23_l2_cant_prune_sparse",
    "question": "Could `L2` regularization handle **sparse high-dimensional features (`10,000` columns)** if memory/deployment budget requires selecting strictly `<= 20` non-zero features?",
    "answer": "**No**—L2 retains all `10,000` dense tiny weights; switch to **L1 (Lasso)** or post-thresholding if strict feature reduction is required.",
    "hint": "Use L1 for hard zero pruning."
  },
  {
    "id": "reg7_faq_24_l2_sign_symmetric",
    "question": "What happens to L2 penalty `w_j^2` when weight `w_j` changes sign from `+2 -> -2`?",
    "answer": "Value `(+2)^2 = (-2)^2 = 4` stays **completely symmetric wrt weight signs**!",
    "hint": "Sign-symmetric shrinkage."
  },
  {
    "id": "reg7_faq_25_l2_summary",
    "question": "Summarize L2 regularization's core magic in one sentence.",
    "answer": "L2 shrinks runaway weights quadratically (`crushing collinear variance cleanly while keeping smooth strong convexity`) at zero exact sparsity.",
    "hint": "Quadratic variance crusher + smooth decay."
  }
];

export default questions;
