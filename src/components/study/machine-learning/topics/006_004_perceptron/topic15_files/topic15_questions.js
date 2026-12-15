const questions = [
  {
    "id": "perc15_faq_1_p_4bit_3of4",
    "question": "Construct `(w, b)` cleanly for a **4-input `>= 3` threshold gate** (`fires iff at least 3 of 4 bits equal 1`).",
    "answer": "`w = [1, 1, 1, 1]`, **`b = -2.5`** (`halfway between sum=2 and sum=3`).",
    "hint": "General rule: `b = -(k - 0.5)`."
  },
  {
    "id": "perc15_faq_2_p_half_int_margin",
    "question": "Why do we prefer **`b = -1.5`** over **`b = -1.0`** (`even though both solve 3-bit majority`)?",
    "answer": "`b = -1.5` keeps every binary vertex `±0.5` safely away from exact boundary tie `z = 0`, maximizing digital margin!",
    "hint": "Half-integer bias avoids `z = 0` edge."
  },
  {
    "id": "perc15_faq_3_p_x1_and_not_others",
    "question": "Design `(w_1, w_2, w_3, b)` for **`x_1 AND NOT(x_2 OR x_3)`** (`fires 1 iff x_1=1 and x_2=0 and x_3=0`).",
    "answer": "`w = [1, -1, -1]`, **`b = -0.5`** (`only [1,0,0] gives 1 - 0.5 = +0.5 >= 0`).",
    "hint": "Excitatory `w_1`, double veto `w_2, w_3`."
  },
  {
    "id": "perc15_faq_4_p_sign_bug_effect",
    "question": "Notice that bug `(ŷ - y)` in Drill 4: how quickly does it fail on linear dataset `[(-2)->0, (+2)->1]`?",
    "answer": "Immediately pushes positive `x = +2` weights **negative** (`w < 0`), inverting predictions upside down (`0%` accuracy!).",
    "hint": "Reverse step ascends error."
  },
  {
    "id": "perc15_faq_5_p_circle_sq_lift",
    "question": "How does adding **`[x_1^2, x_2^2]`** let ONE Perceptron separate inner disk (`r <= 2`) from outer ring (`r >= 3`)?",
    "answer": "Radius inequality `x_1^2 + x_2^2 <= 4` becomes linear `-1*u_1 - 1*u_2 + 4 >= 0` in coordinates `u_1 = x_1^2, u_2 = x_2^2`!",
    "hint": "Squared coordinates flatten circles."
  },
  {
    "id": "perc15_faq_6_p_offcenter_circle",
    "question": "Suppose the center of that inner circle sits OFF-ORIGIN at `(3, -2)` instead of `(0, 0)`. Does `[x_1^2, x_2^2]` STILL work alone?",
    "answer": "**NO!** Expanding `(x_1 - 3)^2 + (x_2 + 2)^2 <= 4` produces **`-6 x_1 + 4 x_2`** linear terms too—so include **`[x_1, x_2, x_1^2, x_2^2]`** (`full quadratic basis minus cross-term!`).",
    "hint": "Off-center circles need linear terms `[x1, x2]` too!"
  },
  {
    "id": "perc15_faq_7_p_diagonal_ellipse",
    "question": "What extra feature solves a **diagonal tilted ellipse** `(x_1 - x_2)^2` cleanly for one Perceptron?",
    "answer": "Include the cross-product **`x_1 * x_2`** (`completing full degree-2 polynomial [x1, x2, x1^2, x2^2, x1*x2]`).",
    "hint": "Cross term captures diagonal ellipse axes."
  },
  {
    "id": "perc15_faq_8_p_freeze_fix",
    "question": "If your Perceptron training script freezes inside an infinite `while` loop on real credit data, name the 2 missing guards.",
    "answer": "`max_iter` (`maximum epoch budget`) and **Pocket Algorithm** (`storing best-seen weights when 0 errors aren't reachable`).",
    "hint": "Bounded epochs + best weight retention."
  },
  {
    "id": "perc15_faq_9_p_weight_scale_illusion",
    "question": "Your tabular dataset mixes **Age `[18..90]`** and **Net Worth `[0..10,000,000]`**. After fitting `Perceptron()`, `coef_` prints `[0.5, 0.000001]`. Why doesn't `0.000001` prove Net Worth is useless?",
    "answer": "Because Net Worth is ~`100,000x` larger numerically than Age (`0.000001 * 1,000,000 = 1.0`, competing cleanly against `0.5 * 40`!). Standardize first!",
    "hint": "Unstandardized weight scale illusion."
  },
  {
    "id": "perc15_faq_10_p_split_before_scale",
    "question": "Should you wrap `StandardScaler` BEFORE or AFTER `train_test_split`?",
    "answer": "**STRICTLY AFTER `train_test_split`**, fitting `.fit_transform(X_train)` ONLY on training rows and `.transform(X_test)` on test rows.",
    "hint": "Eliminates test leakage."
  },
  {
    "id": "perc15_faq_11_p_all_neg_ovr",
    "question": "In a `4`-class **One-vs-Rest** Perceptron test, outputs score `z = [-1.5, -0.2, -3.0, -0.8]`. What class is predicted?",
    "answer": "**Class `1`** (`score -0.2` is highest among `[-1.5, -0.2, -3.0, -0.8]`).",
    "hint": "`argmax` picks maximum even when all negative."
  },
  {
    "id": "perc15_faq_12_p_nand_complete",
    "question": "Can a single Perceptron implement **`NAND` AND `NOR`**, and why do hardware engineers love `NAND`?",
    "answer": "**Yes!** Both `NAND` (`w=[-1,-1], b=+1.5`) and `NOR` (`w=[-1,-1], b=+0.5`) are 100% linearly separable—and `NAND` alone is **functionally complete** (`can assemble ANY CPU or XOR using 2+ layers!`).",
    "hint": "Universal logic gate connection."
  },
  {
    "id": "perc15_faq_13_p_parity_raw_pixels",
    "question": "Why shouldn't a single Perceptron classify **pixel-level raw XOR (`two glowing eyes present OR zero eyes present, never 1 eye`)** cleanly?",
    "answer": "Single-layer sums eyes linearly (`0, 1, 2`) without nonlinear intermediate comparison (`cannot penalize 1 vs {0, 2}` linearly!).",
    "hint": "Non-monotonic parity failure."
  },
  {
    "id": "perc15_faq_14_p_averaged_noise_shield",
    "question": "Suppose `X` has identical duplicate rows EXCEPT one corrupted row flips target `y` (`0 -> 1`). How does **Averaged Perceptron** react?",
    "answer": "Majority clean passes stabilize average weights safely, softening the jolt caused by the single corrupted label!",
    "hint": "Averaging smooths corrupt label spikes."
  },
  {
    "id": "perc15_faq_15_p_stump_fails_and_or",
    "question": "Check whether **1D thresholding `x >= c`** (`single decision stump`) beats a `2D` Perceptron on `x_1 + x_2 >= 1`.",
    "answer": "**No**—`1` Perceptron cuts cleanly along diagonal `x_1 + x_2 = 1`, whereas a 1-split Decision Stump can only cut horizontal OR vertical (`75% ceiling on OR/AND truth table!`).",
    "hint": "1 decision stump fails `OR` & `AND` (`only cuts 1 axis`)!"
  },
  {
    "id": "perc15_faq_16_p_stump_75_on_and",
    "question": "Whoa—check that insight! Can a single depth-1 Decision Stump (`single feature split`) compute `2`-input `AND`?",
    "answer": "**NO!!** A single axis split checks ONLY `x_1 >= t` OR `x_2 >= t`, achieving at most `75%` on `AND` (`needs depth-2 tree`), whereas **1 Perceptron solves `AND` in 1 node!**",
    "hint": "Weight summation mixes multiple features natively."
  },
  {
    "id": "perc15_faq_17_p_all_zero_degenerate",
    "question": "If `w_1 = 0, w_2 = 0, b = 0`, what is the Perceptron's geometric decision boundary?",
    "answer": "Undefined (`entire space evaluates identically to z = 0.0 -> all 1s`); zero normal vector carries no boundary direction.",
    "hint": "Degenerate all-zero vector."
  },
  {
    "id": "perc15_faq_18_p_cost_sensitive_update",
    "question": "How do you force a custom Perceptron in `{-1, +1}` labels to prioritize catching rare **fraud positives (`+1`) 5x harder**?",
    "answer": "Multiply positive mistake update step by class weight **`5.0`** (`Δw = 5 * η * (+1) * x` on missed fraud vs `1 * η * (-1) * x` on false alarm!).",
    "hint": "Asymmetric cost-sensitive mistake update."
  },
  {
    "id": "perc15_faq_19_p_partial_fit_classes",
    "question": "During **Online Mini-Batch / Streaming** learning with `partial_fit`, why must `classes=[0, 1]` be passed on the very first chunk?",
    "answer": "First mini-batch of 10 samples might randomly contain ONLY `0`s; explicit `classes` tells sklearn the full binary output dimensionality upfront!",
    "hint": "Prevents chunk label schema mismatch."
  },
  {
    "id": "perc15_faq_20_p_sklearn_l2_penalty",
    "question": "Check: Does `sklearn.linear_model.Perceptron(alpha=0.0001, penalty='l2')` update differently from unregularized Perceptron?",
    "answer": "**Yes!** Adding `penalty='l2'` shrinks `w` gently by `(1 - eta * alpha)` each update (`regularized hinge-like step preventing unbounded norm growth`).",
    "hint": "Optional L2 shrinkage regularization."
  },
  {
    "id": "perc15_faq_21_p_zero_coef_meaning",
    "question": "When checking a converged Perceptron's `coef_`, one coefficient is `0.0` despite non-zero input variance. What does that tell you?",
    "answer": "Either that feature was unnecessary along the first separating plane discovered, OR `L1 penalty` zeroed out a redundant axis!",
    "hint": "Feature wasn't required for separation."
  },
  {
    "id": "perc15_faq_22_p_no_outlier_rejection",
    "question": "Suppose `X_test` contains an unseen extreme anomaly `x = [1000, 1000]`. Does `Perceptron` flag it as `Noise (-1)` like DBSCAN?",
    "answer": "**No!** Every linear hyperplane extends infinitely across all `R^d`—extreme points far inside the positive half-space still fire `1` (`with massive z`)!",
    "hint": "Half-spaces partition ALL of `R^d` blindly (`no -1 rejection`)."
  },
  {
    "id": "perc15_faq_23_p_perc_vs_logreg_conf",
    "question": "Compare **Perceptron** vs. **Logistic Regression** on exact `w·x + b = 0` confidence.",
    "answer": "Both tie cleanly at `0` (`50%` boundary); Logistic Regression smoothly increases certainty with distance (`sigmoid`), whereas Perceptron jumps discontinuously (`0 -> 1`).",
    "hint": "Hard step vs smooth log-odds."
  },
  {
    "id": "perc15_faq_24_p_visual_debug_pair",
    "question": "Which quick visual check catches BOTH **underfitting (`XOR` curve)** and **bad boundary tilt** in 2D synthetic drills?",
    "answer": "Overlay `decision boundary line` + colored scatter + `errors_per_epoch` side by side.",
    "hint": "Geometry + convergence diagnostic pair."
  },
  {
    "id": "perc15_faq_25_p_bridge_svm_mlp",
    "question": "Give a concise 3-step summary linking **this Perceptron module** to **SVM & Deep Learning** next.",
    "answer": "1) Fixing Perceptron's **non-unique thin margin** leads straight to **Support Vector Machines (`SVM`)**; 2) Replacing **hard Step** with smooth **ReLU/Sigmoid** & stacking layers solves **XOR**, creating **Deep MLPs**!",
    "hint": "Perceptron unlocks both SVMs and Deep Neural Nets."
  }
];

export default questions;
