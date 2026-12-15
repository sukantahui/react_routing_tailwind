const questions = [
  {
    "id": "svm7_faq_1_xi_meaning",
    "question": "What exactly does slack variable **`xi_i`** measure in Soft-Margin SVM?",
    "answer": "The non-negative amount by which point `i` falls short of achieving canonical functional margin `1`: **`xi_i = max(0, 1 - y_i f_i)`**.",
    "hint": "Distance encroaching past +-1 curb."
  },
  {
    "id": "svm7_faq_2_xi_075_still_right",
    "question": "Classify point `x_i` if **`xi_i = 0.75`** (`y_i = +1`): is it predicted `+1` or `-1`?",
    "answer": "Strictly **`+1` (CORRECT!)**! Since `1 - y_i f_i = 0.75`, its functional score `y_i f_i = +0.25 > 0`, sitting right inside the buffer!",
    "hint": "Only xi > 1 flips prediction wrong!"
  },
  {
    "id": "svm7_faq_3_xi_1_decision_plane",
    "question": "At what exact slack value **`xi_i`** does a sample sit dead ON the separating Decision Boundary (`f = 0`)?",
    "answer": "**`xi_i = 1.0`** (`since 1 - 0 = 1`).",
    "hint": "Threshold of class flip."
  },
  {
    "id": "svm7_faq_4_xi_gt_1_wrong",
    "question": "Write down the exact condition for a **misclassified** sample in terms of **`xi_i`**.",
    "answer": "**`xi_i > 1.0`**!",
    "hint": "Crossed center zero wall."
  },
  {
    "id": "svm7_faq_5_why_xi_nonneg",
    "question": "Why is **`xi_i >= 0`** essential in the optimization constraints?",
    "answer": "Without non-negativity, points well outside margin (`y_i f_i = 50`) could take `xi_i = -49` to cheat and drive objective `-infinity`!",
    "hint": "Prevents unbounded negative cheat."
  },
  {
    "id": "svm7_faq_6_slack_equals_hinge",
    "question": "Prove why Soft-Margin **Constrained Slack QP** equals **Regularized Hinge Loss** cleanly.",
    "answer": "Since objective minimizes `Σ xi_i` (`with C > 0`) under `xi_i >= 0` & `xi_i >= 1 - y_i f_i`, optimality sets **`xi_i* = max(0, 1 - y_i f_i)`** exact!",
    "hint": "Active smallest feasible slack = max(0, 1 - yf)."
  },
  {
    "id": "svm7_faq_7_dual_box_cap_c",
    "question": "Notice! What happens to **dual constraints** when going from Hard-Margin to Soft-Margin?",
    "answer": "Multipliers gain upper cap **`0 <= alpha_i <= C`** while dual objective formula stays **100% identical**!",
    "hint": "Only box ceiling <= C appears!"
  },
  {
    "id": "svm7_faq_8_positive_xi_forces_alpha_c",
    "question": "If `xi_i = 0.4`, what MUST its dual weight `alpha_i` equal (`by KKT slackness`)?",
    "answer": "**`alpha_i == C`** exact (`because strictly positive slack xi_i > 0 forces dual multiplier mu_i = C - alpha_i = 0`)!",
    "hint": "All corridor & wrong violators pin at C."
  },
  {
    "id": "svm7_faq_9_always_feasible_soft",
    "question": "Is Soft-Margin SVM **always feasible (`guaranteed solution`)** even on pure contradicting labels at identical points?",
    "answer": "**Yes!!** Picking `w = 0, b = 0, xi_i = 1` already satisfies `0 >= 1 - 1` cleanly everywhere!",
    "hint": "Always has bounded feasible optimum."
  },
  {
    "id": "svm7_faq_10_sum_xi_bounds_errors",
    "question": "What is the **Total Margin Error Upper Bound** theorem?",
    "answer": "Total **number of misclassified samples** (`xi_i > 1`) never exceeds **`Σ xi_i`**, since each error contributes strictly `> 1` toward the sum!",
    "hint": "Sum of xi bounds error count."
  },
  {
    "id": "svm7_faq_11_l1_vs_l2_hinge",
    "question": "Compare **L1-SVM (`Σ xi_i`, standard `SVC`)** vs. **L2-SVM (`Σ xi_i^2`, `Squared Hinge`)**.",
    "answer": "Standard `Σ xi_i` acts like **MAE (`robust outlier tolerance`)**; squared `Σ xi_i^2` acts like **MSE (`smooth derivative everywhere, pulls harder on bad outliers`)**!",
    "hint": "Linear vs quadratic outlier penalty."
  },
  {
    "id": "svm7_faq_12_hinge_kink_at_1",
    "question": "Why does **Hinge Loss (`max(0, 1 - yf)`)** have a slight kink (`non-differentiable corner`) at `y f = 1`?",
    "answer": "Because left slope (`-1`) meets flat right slope (`0`) at sharp angle `1`—handled trivially by **subgradient steps** (`or SMO in dual`)!",
    "hint": "Convex non-smooth kink at margin."
  },
  {
    "id": "svm7_faq_13_hinge_vs_logreg_loss",
    "question": "How does **Logistic Loss (`log(1 + exp(-yf))`)** compare visually to **Hinge Loss (`max(0, 1 - yf)`)**?",
    "answer": "Both behave asymptotically linearly with slope `-1` for large negative `y f`, yet Logistic never hits exact `0` cleanly for `y f >= 1` (`stays smooth & everywhere positive`).",
    "hint": "Smooth prob tail vs exact zero sparsity."
  },
  {
    "id": "svm7_faq_14_nu_svc_explained",
    "question": "What is **`nu-SVC` (`Nu-Support Vector Classification`)**?",
    "answer": "Replaces arbitrary `C in (0, inf)` with bounded **`nu in (0, 1]`**, serving simultaneously as an upper bound on **margin error fraction** & lower bound on **SV fraction**!",
    "hint": "Clean intuitive percentage control."
  },
  {
    "id": "svm7_faq_15_soft_may_err_on_separable",
    "question": "Does a Soft-Margin solution guarantee **100% training accuracy** even if the data IS linearly separable?",
    "answer": "Not if `C` is small (`e.g. C = 0.01`)—Soft-Margin may willfully sacrifice 1 tricky outlier to widen the global street cleanly!",
    "hint": "Intentionally trades train error for wider corridor."
  },
  {
    "id": "svm7_faq_16_zero_slack_means_hard",
    "question": "If `sum(xi_i) == 0.0` at optimal Soft-Margin solution, what just happened?",
    "answer": "Every sample cleared `>= 1` cleanly—meaning data is separable AND chosen `C` matched the **Hard-Margin optimal street**!",
    "hint": "Zero slack recovers Hard Margin."
  },
  {
    "id": "svm7_faq_17_audit_bad_labels",
    "question": "Why does Soft-Margin help catch **corrupted labels in ML data-cleaning pipelines**?",
    "answer": "Points with **`xi_i > 1.5`** (`large wrong-side slack + alpha_i == C`) highlight prime candidates for human dataset auditing!",
    "hint": "Slack score ranks suspicious rows."
  },
  {
    "id": "svm7_faq_18_weighted_slack_imbalance",
    "question": "Can you assign **different slack budgets (`C_i`) per class** in imbalanced medical tasks (`1000 healthy vs 20 rare tumor`)?",
    "answer": "**Yes!** `class_weight='balanced'` multiplies rare-class penalty **`C_+`** inversely by class frequency so missed tumors cost `50x` more slack!",
    "hint": "Cost-sensitive soft margin."
  },
  {
    "id": "svm7_faq_19_duplicate_rows_soft",
    "question": "Why does duplicating a positive row 5 times alter **Soft-Margin** (`unlike Hard-Margin`)?",
    "answer": "Soft-Margin **sums** `C * xi_i` over rows—5 copies charge `5 * C` slack penalty instead of `1 * C`!",
    "hint": "Equivalent to raising sample weight."
  },
  {
    "id": "svm7_faq_20_tied_clash_cancels",
    "question": "In a 2-point clash (`identical x` with `y=+1` and `y=-1`), what does Soft-Margin predict cleanly?",
    "answer": "Neutral hyperplane ignores the clash (`contributing net 0 pull once both saturate alpha_1 = alpha_2 = C`), letting surrounding context decide!",
    "hint": "Equal opposing C pulls cancel cleanly."
  },
  {
    "id": "svm7_faq_21_localized_slack_violators",
    "question": "What does it mean if ALL training dots satisfy **`xi_i == 0`** EXCEPT 3 points with `alpha = C`?",
    "answer": "Those 3 dots are margin violators (`either inside street or wrong side`) absorbing local class conflict while leaving 95%+ of data undisturbed.",
    "hint": "Localized slack absorption."
  },
  {
    "id": "svm7_faq_22_soft_svm_is_l2_ridge",
    "question": "Compare **Soft-Margin `SVM`** against **Ridge Regression** conceptually!",
    "answer": "Primal SVM minimizes `(1/2)||w||^2 + C * Hinge` (`identical L2 Ridge weight shrinkage paired with Hinge data loss instead of MSE!`).",
    "hint": "SVM literally uses L2 Ridge penalty!"
  },
  {
    "id": "svm7_faq_23_hinge_surrogate_for_01",
    "question": "Why is **Soft-Margin (`L1-Hinge`)** preferred over **0/1 Misclassification Counting (`min Σ I(y f < 0)`)**?",
    "answer": "Counting `0/1` flips directly is **NP-hard (`flat piecewise step gradients = 0`)**; Hinge provides its **tightest convex linear upper surrogate**!",
    "hint": "Convex tractable proxy for 0/1 loss."
  },
  {
    "id": "svm7_faq_24_delete_slacker_changes_wall",
    "question": "True or False: 'Removing a point with `xi_i = 0.8` (`inside margin`) never changes the Soft-Margin hyperplane.'",
    "answer": "**False!!** Every point with `xi_i > 0` carries **`alpha_i = C > 0` (`active Support Vector`)**—deleting it removes active pull on `w, b`!",
    "hint": "All violators pull on the wall."
  },
  {
    "id": "svm7_faq_25_soft_margin_one_liner",
    "question": "Summarize **Soft-Margin Concept** cleanly in one line.",
    "answer": "Relaxes strict separation with slack `xi_i >= 0` (`Hinge loss`) and finite `C`, sacrificing noisy outliers safely to maximize broad test margin width.",
    "hint": "Controlled tolerance + bounded alpha <= C."
  }
];

export default questions;
