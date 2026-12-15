const questions = [
  {
    "id": "svm17_faq_1_drill_p1_triple",
    "question": "Drill `P1`: `w = (0.6, -0.8), b = +2.0`. Compute exact `||w||`, Half-Margin, Street Width, and Euclidean distance at `(1, 2)`.",
    "answer": "`||w|| = 1.0`, Half-Margin = `1.0`, Street Width = **`2.0`**, `|0.6 - 1.6 + 2.0| / 1.0 = 1.0`!",
    "hint": "Clean Pythagorean triple (0.6, 0.8)."
  },
  {
    "id": "svm17_faq_2_drill_p2_corridor",
    "question": "Drill `P2`: `w = (2, 0), b = -4` (`canonical`). Point `p = (2.2, 5)` has `y = +1`. Compute slack `xi_p` and zone.",
    "answer": "`f(p) = 4.4 - 4 = +0.4`; `xi_p = max(0, 1 - 0.4) = 0.60` -> **inside street corridor, correctly classified `+1`, `alpha_p = C`**!",
    "hint": "Corridor prediction check."
  },
  {
    "id": "svm17_faq_3_drill_p3_poly8",
    "question": "Drill `P3`: Evaluate **`K_poly(x, z) = (0.5 * x^T z + 1)^3`** for `x = (2, 2)`, `z = (1, 0)`.",
    "answer": "`x^T z = 2`; `0.5 * 2 + 1 = 2.0`; **`2.0^3 = 8.0`**!",
    "hint": "Simple cubic evaluation."
  },
  {
    "id": "svm17_faq_4_drill_p4_rbf_0135",
    "question": "Drill `P4`: Compute **`K_RBF(x, z)`** when `x = (3, 1)`, `z = (3, 3)`, and `gamma = 0.5`.",
    "answer": "`||x - z||^2 = 0 + 4 = 4`; `exp(-0.5 * 4) = exp(-2) ≈ 0.1353`.",
    "hint": "Keep squared gap 4!"
  },
  {
    "id": "svm17_faq_5_drill_p5_bad_sum",
    "question": "Drill `P5`: Can optimal dual multipliers be `[0.4, 0.3, 0.0, 0.6]` for `y = [+1, +1, +1, -1]`?",
    "answer": "**No!** Check `0.4 + 0.3 - 0.6 = +0.1 != 0.0` (`violates sum(alpha*y) = 0`).",
    "hint": "Dual zero-sum check."
  },
  {
    "id": "svm17_faq_6_drill_p6_width_1414",
    "question": "Drill `P6`: Hard-Margin optimal dual multipliers sum to **`sum(alpha_i) = 2.0`**. Compute exact **Margin Street Width `2 / ||w*||`**.",
    "answer": "`||w*||^2 = 2.0` => `||w*|| = sqrt(2)` => Width = `2 / sqrt(2) = sqrt(2) ≈ 1.4142`!",
    "hint": "Strong duality shortcut."
  },
  {
    "id": "svm17_faq_7_drill_p7_half_gap",
    "question": "Drill `P7`: What happens to **Street Width** if optimal `alpha` values multiply by `4x` when points move 2x closer together?",
    "answer": "`||w*||^2` jumps `4x`, `||w*||` doubles `2x`, cutting street width cleanly in **half (`0.5x`)**!",
    "hint": "Half distance gap doubles ||w||."
  },
  {
    "id": "svm17_faq_8_drill_p8_12_classes",
    "question": "Drill `P8`: **`12`-class classification**: Compare binary models created by `SVC()` (`OvO`) vs `LinearSVC()` (`OvR`).",
    "answer": "`SVC`: **`12 * 11 / 2 = 66`** models; `LinearSVC`: **`12`** models!",
    "hint": "66 vs 12."
  },
  {
    "id": "svm17_faq_9_drill_p9_upgrade_rbf",
    "question": "Drill `P9`: Model hits `55%` train, `53%` val (`both awful`) on concentric clusters under **`SVC(kernel='linear')`**. What fix works?",
    "answer": "Clear curved **High Bias** — switch to **`SVC(kernel='rbf')`** (`or Polynomial degree=2, coef0=1`)!",
    "hint": "Upgrade flat line to curved kernel."
  },
  {
    "id": "svm17_faq_10_drill_p10_fix_overfit",
    "question": "Drill `P10`: Model hits `99.9%` train, `69%` val (`huge gap`) on **`SVC(kernel='rbf', C=100, gamma=20)`**. What 2 edits cure it?",
    "answer": "Slashing **`gamma`** (`20 -> ~0.05..0.5`) to widen Gaussian radii AND lowering **`C`** (`100 -> ~0.5..5`) to widen margin!",
    "hint": "Drop both gamma and C."
  },
  {
    "id": "svm17_faq_11_drill_p11_linearsvc_text",
    "question": "Drill `P11`: You have `P = 40,000` sparse TF-IDF columns and `100,000` reviews. Which SVM trains fastest cleanly?",
    "answer": "**`LinearSVC`** (`LIBLINEAR` primal `O(N * nnz)`)!",
    "hint": "Primal beats quadratic dual Gram."
  },
  {
    "id": "svm17_faq_12_drill_p12_must_scale",
    "question": "Drill `P12`: Can **`gamma='scale'`** save you if you feed `Income` (`[20k..200k]`) alongside `GPA` (`[2.0..4.0]`) without `StandardScaler`?",
    "answer": "**NO!** Scalar `gamma` cannot rescale individual axis variances—`Income` crushes `GPA` completely until **`StandardScaler()`** normalizes both columns independently!",
    "hint": "Feature-wise normalization mandatory."
  },
  {
    "id": "svm17_faq_13_drill_p13_non_sv_invar",
    "question": "Drill `P13`: You delete `150` non-SV interior rows (`alpha = 0`) from `N = 200` training samples and refit identical `C`. What changes in `(w, b)`?",
    "answer": "**Nothing (`0.000` change)!** Only Support Vectors affect the solution!",
    "hint": "Support vector invariance."
  },
  {
    "id": "svm17_faq_14_drill_p14_xi_25",
    "question": "Drill `P14`: What is **`xi_i`** if `y_i = -1` and `w^T x_i + b = +1.5`?",
    "answer": "`1 - (-1)(+1.5) = 1 + 1.5 =` **`2.5`** (`deeply misclassified +1 on -1 ground truth!`).",
    "hint": "Misclassification depth."
  },
  {
    "id": "svm17_faq_15_drill_p15_dual_coef_sign",
    "question": "Drill `P15`: What is **`clf.dual_coef_`** sign for a positive Support Vector vs negative Support Vector in `sklearn`?",
    "answer": "**Positive (`+alpha_i`)** for `y=+1`, **Negative (`-alpha_i`)** for `y=-1` (`since dual_coef_ stores alpha_i * y_i`)!",
    "hint": "Already multiplied by y_i."
  },
  {
    "id": "svm17_faq_16_drill_p16_roc_dfunc",
    "question": "Drill `P16`: You forget **`probability=True`** on `SVC` and call `roc_auc_score(y_val, clf.decision_function(X_val))`. Valid or Bug?",
    "answer": "**100% VALID (`Recommended!`)** — `decision_function` scores preserve exact monotonic boundary ranking without burning 5x CV Platt scaling runtime!",
    "hint": "ROC only needs score ordering."
  },
  {
    "id": "svm17_faq_17_drill_p17_dim_3_vs_6",
    "question": "Drill `P17`: Compare **`SVC(kernel='poly', degree=2, gamma=1, coef0=0)`** vs **`coef0=1`** in `R^2` dimensional size.",
    "answer": "`coef0=0` lifts into **`3D`** (`x1^2, sqrt2 x1 x2, x2^2`); `coef0=1` lifts into **`6D`** (`adds 1, sqrt2 x1, sqrt2 x2`)!",
    "hint": "C(2+2-1, 2)=3 vs C(2+2, 2)=6."
  },
  {
    "id": "svm17_faq_18_drill_p18_rbf_bounded",
    "question": "Drill `P18`: Why does **`SVC(kernel='poly', degree=10)`** risk numerical solver instability compared to **`SVC(kernel='rbf')`**?",
    "answer": "`(x^T z + r)^10` diverges wildly above `1` or shrinks toward `0` below `1`, while RBF stays strictly bounded in **`(0, 1]`** everywhere!",
    "hint": "Bounded (0, 1] stability."
  },
  {
    "id": "svm17_faq_19_drill_p19_c_zero",
    "question": "Drill `P19`: If **`C = 1 / lambda`** (`Ridge equivalence`), what happens as **`C -> 0`**?",
    "answer": "Weight norm penalty `||w||^2` dominates totally -> **`w -> 0`** (`massive bias, constant majority classifier`).",
    "hint": "C=0 collapses w to zero."
  },
  {
    "id": "svm17_faq_20_drill_p20_loo_9pct",
    "question": "Drill `P20`: State the **Leave-One-Out Error Upper Bound** for `N = 500` rows yielding `45` Support Vectors.",
    "answer": "`LOO_Error <= 45 / 500 = 9.0%`!",
    "hint": "SV ratio bounds LOO error."
  },
  {
    "id": "svm17_faq_21_drill_p21_minority_recall",
    "question": "Drill `P21`: Does **`class_weight='balanced'`** boost minority precision or minority **recall** typically when data is `99:1` imbalanced?",
    "answer": "Boosts minority **`C_minority` ~ 99x**, pushing dividing hyperplane away from minority cluster to raise **Minority Recall** (`catching rare fraud/cancer cleanly!`)!",
    "hint": "Raises rare-class recall."
  },
  {
    "id": "svm17_faq_22_drill_p22_svr",
    "question": "Drill `P22`: Which sklearn class solves **Support Vector Regression**?",
    "answer": "**`SVR(epsilon=..., C=..., kernel='rbf')`** (`or LinearSVR`)—building an `epsilon`-insensitive tube instead of a separation wall!",
    "hint": "Symmetric epsilon-tube regression."
  },
  {
    "id": "svm17_faq_23_drill_p23_rbf_prototypes",
    "question": "Drill `P23`: Why do `Support Vectors` in **RBF SVM** resemble **Radial K-Means / Prototype Neighbors**?",
    "answer": "Each stored SV emits an isotropic bump `alpha_i y_i exp(-gamma ||x - x_i||^2)` weighted cleanly by signed dual importance around boundary prototypes!",
    "hint": "Boundary similarity templates."
  },
  {
    "id": "svm17_faq_24_drill_p24_pipeline_dunder",
    "question": "Drill `P24`: In `GridSearchCV(Pipeline([('sc', StandardScaler()), ('svm', SVC())]), {'svm__C': [1, 10], 'svm__gamma': [0.1, 1]})`, why MUST prefix **`svm__`** be used?",
    "answer": "So `GridSearchCV` routes hyperparameters accurately inside the named `'svm'` step while **`StandardScaler()`** fits cleanly **ONLY inside each training fold** (`zero CV scaling leakage!`)!",
    "hint": "Pipeline dunder syntax stops leakage."
  },
  {
    "id": "svm17_faq_25_drill_p25_ship_linear",
    "question": "Drill `P25`: Final Sanity Check—between **`LinearSVC(C=0.5)` (`95.1% Val, 0.2s fit, 0.1ms infer`)** and **`SVC(rbf, C=5)` (`95.3% Val, 80s fit, 15ms infer`)**, which ships in production?",
    "answer": "**`LinearSVC(C=0.5)`** unless extreme cost sensitivity justifies 150x inference latency for `+0.2%` gain (`often noise within 1-SE anyway!`).",
    "hint": "Engineering pragmatism + 1-SE rule."
  }
];

export default questions;
