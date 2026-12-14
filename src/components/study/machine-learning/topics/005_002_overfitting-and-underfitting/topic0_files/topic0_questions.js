export const questions = [
  {
    "id": "ou-t0-q1",
    "question": "Define model complexity simply in supervised Machine Learning.",
    "shortAnswer": "Representational flexibility (effective degrees of freedom) of a model family—determining how intricate or curved its learned patterns can get.",
    "explanation": "Governs the Bias-Variance tradeoff directly.",
    "hint": "Flexibility to curve/split.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q2",
    "question": "Which direction moves KNN complexity HIGHER: changing `k` from `15 -> 3` OR `3 -> 15`?",
    "shortAnswer": "`15 -> 3`! Smaller `k` gives sharper jagged boundaries (`k=1` reaches maximum variance complexity).",
    "explanation": "KNN effective degrees of freedom scale like `N / k`.",
    "hint": "Smaller `k` = sharper curve.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q3",
    "question": "Which direction increases complexity in `LogisticRegression(C=...)` vs `Ridge(alpha=...)`?",
    "shortAnswer": "In `LogisticRegression/SVC`, LARGER `C` increases complexity (`less regularization`); in `Ridge/Lasso`, SMALLER `alpha` increases complexity!",
    "explanation": "Watch inverse parameterization carefully (`C = 1 / alpha`).",
    "hint": "`C` up = wild; `alpha` up = smooth.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q4",
    "question": "Why does `PolynomialFeatures(degree=4)` across 10 input variables explode parameter count so rapidly?",
    "shortAnswer": "Includes all cross-product interactions up to power 4 (`C(10 + 4, 4) = 1,001` columns from just 10 inputs!).",
    "explanation": "Interaction terms multiply fast cleanly in `d` dimensions.",
    "hint": "Combinatorial `C(d+deg, deg)`.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q5",
    "question": "Why can raw trainable parameter count misleadingly overstate *effective* complexity in Ridge/Neural Net models?",
    "shortAnswer": "Heavy L2 weight decay (`or early stopping`) keeps thousands of weights small/coupled, reducing effective degrees of freedom (`trace(H)`).",
    "explanation": "Distinguish raw count vs constrained effective capacity.",
    "hint": "Shrinkage tames extra weights.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q6",
    "question": "What happens visually to training error vs testing error as complexity rises steadily from `0 -> infinity`?",
    "shortAnswer": "Training error monotonically drops toward 0, while Testing error forms a U-curve—falling to a sweet minimum and then climbing upward.",
    "explanation": "Classic complexity tradeoff diagram.",
    "hint": "Train down; Test U-curve.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q7",
    "question": "What is Effective Degrees of Freedom `df(lam)` in Ridge Regression when `lam = 0` vs `lam -> infinity`?",
    "shortAnswer": "`p` (total number of independent features) when `lam = 0`, shrinking monotonically toward `0` as `lam -> infinity`.",
    "explanation": "Continuous smooth capacity dial!",
    "hint": "`p` down to `0`.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q8",
    "question": "Compare Decision Tree complexity parameters: `max_depth=4` vs `max_leaf_nodes=12`.",
    "shortAnswer": "Both limit partition count (`<= 16` vs exact `<= 12` best-first high-gain leaves), cleanly capping tree flexibility.",
    "explanation": "Prevent micro-leaf noise memorization.",
    "hint": "Both cap terminal boxes.",
    "level": "Basic",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q9",
    "question": "In RBF Kernel SVM (`SVC(kernel='rbf', gamma=...)`), what happens as `gamma` jumps from `0.01` to `50`?",
    "shortAnswer": "Gaussian influence radius shrinks razor-tight around individual training examples (`complexity explodes -> tight overfit islands!`).",
    "explanation": "Huge `gamma` creates high-variance islands around every row.",
    "hint": "High `gamma` = narrow spiky blobs.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q10",
    "question": "When can you safely adopt higher model complexity (`say depth 7 vs depth 3` or deep CNNs)?",
    "shortAnswer": "When underlying patterns genuinely require nonlinear depth AND labeled `N_train` is large enough (`many rows per leaf/weight`) to resist noise variance!",
    "explanation": "Sample volume governs safe capacity ceiling.",
    "hint": "Need big clean N.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q11",
    "question": "Why does `k=1` Nearest Neighbor train in virtually `0` operations yet count as maximum complexity?",
    "shortAnswer": "Lazy lookup stores every single training vector as a boundary generator (`effective df = N`, jagged Voronoi cells around every row).",
    "explanation": "High non-parametric memorization power.",
    "hint": "Memorizes all points.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q12",
    "question": "What does VC Dimension intuitively measure regarding model complexity?",
    "shortAnswer": "Maximum set size `h` of points that hypothesis family `H` can label arbitrarily (`shatter`) in all `2^h` binary combinations.",
    "explanation": "Classical learning-theory capacity gauge.",
    "hint": "Shattering power.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q13",
    "question": "What is VC dimension of a linear hyperplane classifier in `R^d` (`2D line: d=2 -> VC=3`)?",
    "shortAnswer": "`d + 1` (e.g. a 2D straight line can shatter 3 non-collinear points, never 4 XOR points!).",
    "explanation": "Classic textbook benchmark (`line cannot solve XOR`).",
    "hint": "`d + 1`.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q14",
    "question": "If a tree splits a pure 2D XOR checkerboard perfectly, why does `max_depth=1` stump fail?",
    "shortAnswer": "One axis split has insufficient complexity—XOR requires at least depth `2` (`3` regions / `4` leaves) to separate opposite corners.",
    "explanation": "Minimum structural complexity required per interaction depth.",
    "hint": "XOR needs depth >= 2.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q15",
    "question": "Notice: adding 100 irrelevant columns (`zero relation to y`) to linear regression shifts Model Complexity how?",
    "shortAnswer": "Adds `+100` unregularized degrees of freedom ready to memorize accidental target fluctuations, inflating variance!",
    "explanation": "Feature dimensionality directly scales hypothesis complexity.",
    "hint": "Extra columns add df.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q16",
    "question": "How does `validation_curve(est, X, y, param_name=..., cv=5)` reveal complexity visually?",
    "shortAnswer": "Plots Train CV Score and Validation CV Score smoothly across swept complexity values (`degree`, `max_depth`, `C`, `gamma`), exposing the sweet spot peak!",
    "explanation": "Standard diagnostic plot for tuning 1 complexity knob.",
    "hint": "`validation_curve` chart.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q17",
    "question": "Why should model complexity NEVER be selected solely using `Adjusted R2` or AIC on unverified tree/NN ensembles?",
    "shortAnswer": "AIC/Adjusted R2 formulas rely on crisp linear parameter counts `p`, failing on nonlinear adaptive trees/deep nets where Empirical Cross-Validation measures true effective capacity!",
    "explanation": "CV generalizes to ANY complexity family safely.",
    "hint": "CV handles non-linear bounds.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q18",
    "question": "What does **Parsimony (Occam's Razor)** advise when `Complexity 3` (`CV=88.1%`) ties `Complexity 7` (`CV=88.3%`)?",
    "shortAnswer": "Pick `Complexity 3`—dramatically fewer noise degrees of freedom, lower variance, faster scoring, and transparent interpretability.",
    "explanation": "Simpler hypothesis preferred inside noise margins.",
    "hint": "Simpler wins statistical ties.",
    "level": "Intermediate",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q19",
    "question": "How does **Bagging / Random Forest** affect complexity vs variance (`100` deep unpruned trees)?",
    "shortAnswer": "Each individual tree keeps full complexity (`low bias`), while averaging `100` bootstrap versions smoothly dampens variance!",
    "explanation": "Ensembles decouple high capacity from catastrophic variance!",
    "hint": "Deep + averaged = safe flexibility.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q20",
    "question": "What complexity change occurs when dropping from `PolynomialFeatures(5)` with zero penalty to `Lasso(alpha=0.2)` on those 5 terms?",
    "shortAnswer": "L1 Lasso zeroes out redundant higher-order powers cleanly (`sparse automated complexity reduction`!).",
    "explanation": "Feature selection built inside shrinkage.",
    "hint": "L1 prunes inactive terms.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q21",
    "question": "Can boosting (`GradientBoosting`) overfit if `n_estimators` (`tree count`) climbs from `50` to `5,000` cleanly?",
    "shortAnswer": "YES—unlike Random Forest bagging, sequential boosting steadily increases additive complexity per step, memorizing residuals unless tuned via early stopping/learning rate!",
    "explanation": "Key complexity contrast: RF stabilizes, Boosting keeps fitting!",
    "hint": "Boosting complexity grows with trees.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q22",
    "question": "In Python lab above, why did `||w||` (`L2 weight norm`) explode (`from ~1 to huge thousands`) on `Degree 9` with `N=28` points?",
    "shortAnswer": "High-degree polynomial terms cancel oppositely near boundary endpoints using giant alternating `+/-` weights (`classic ill-conditioning overfit`).",
    "explanation": "Exploding weights scream excess unregularized complexity!",
    "hint": "Giant alternating coefficients.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q23",
    "question": "What does `Early Stopping` control in iterative optimizers (`Neural Nets / SGD / GBDT`)?",
    "shortAnswer": "Acts directly as an **effective complexity dial**—fewer iterations = simpler smooth weights; excess epochs = memorizing outliers!",
    "explanation": "Training time equals capacity.",
    "hint": "Epochs control complexity.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q24",
    "question": "Does Z-score standardization change linear model complexity directly?",
    "shortAnswer": "No change for unregularized OLS (`invariant scaling`), yet ESSENTIAL before L1/L2 penalized models so complexity shrinkage applies fairly across features!",
    "explanation": "Penalized complexity requires uniform units.",
    "hint": "Normalize before L1/L2!",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  },
  {
    "id": "ou-t0-q25",
    "question": "One-line principle of Model Complexity?",
    "shortAnswer": "Scale hypothesis capacity (`depth, degree, alpha, k`) strictly with Validation/CV evidence so capacity matches true signal without bending to noise.",
    "explanation": "Central knob of supervised ML.",
    "hint": "Match capacity to signal.",
    "level": "Advanced",
    "codeExample": "# Model Complexity"
  }
];
