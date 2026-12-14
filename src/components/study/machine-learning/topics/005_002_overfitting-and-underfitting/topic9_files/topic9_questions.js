export const questions = [
  {
    "id": "ou-t9-q1",
    "question": "List the top 4 proven fixes for Reducing Underfitting.",
    "shortAnswer": "1) Raise model complexity (`deeper trees, poly terms, Boosting/MLP, lower k`); 2) Relax over-strict regularization (`lower alpha/Dropout, raise C`); 3) Engineer non-linear/domain features; 4) Scale inputs & run optimization fully to convergence.",
    "explanation": "Addresses shape, penalty, features, and optimization causes directly.",
    "hint": "Capacity, ease brakes, engineer, converge.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q2",
    "question": "Why does adding **more training examples (`2x rows`)** fail as an underfitting cure?",
    "shortAnswer": "Extra observations stabilize parameters (`cutting Variance`) without altering functional flexibility (`line remains a rigid line on curved patterns`).",
    "explanation": "Only helps Variance; cure Bias with structure/signal first.",
    "hint": "Can't scale linear stiffness away.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q3",
    "question": "In `Topic 9 Lab`, why did creating `BMI = Weight / Height^2` cure a `max_depth=1` underfit stump cleanly?",
    "shortAnswer": "Converted a skewed diagonal nonlinear curve into a crisp single axis threshold (`BMI >= 27.5`), lifting accuracy ~15% without increasing variance!",
    "explanation": "Smart domain engineering beats blind deep branching.",
    "hint": "Domain ratio aligns boundary with axes.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q4",
    "question": "How do you adjust `Ridge(alpha=...)` vs `LogisticRegression(C=...)` to **reduce underfitting**?",
    "shortAnswer": "**Decrease `alpha`** inside `Ridge/Lasso`; **increase `C`** inside `LogisticRegression/SVC` (`both ease penalty shrinkage!`).",
    "explanation": "Double-check inverse `C = 1 / alpha` convention!",
    "hint": "`alpha` down, `C` up.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q5",
    "question": "How do you adjust KNN `k` to cure Underfitting (`over-smoothing`)?",
    "shortAnswer": "**Decrease `k`** (`e.g. from k=55 down toward k=7 or k=5` tuned cleanly via CV).",
    "explanation": "Sharper local neighborhoods resolve fine patterns cleanly.",
    "hint": "Smaller `k` sharpens fit.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q6",
    "question": "What happens inside a Neural Network when reducing `Dropout` (`0.7 -> 0.1`) fixes stalled `62% Train / 61% Test` scores?",
    "shortAnswer": "Releases enough active co-operating hidden neurons for the optimizer to learn nonlinear combinations cleanly.",
    "explanation": "Excess dropout cripples compact architectures.",
    "hint": "Stop dropping too many weights.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q7",
    "question": "Why does upgrading from `Random Forest` to **`Gradient Boosting (XGBoost / LightGBM)`** often break stubborn underfitting plateaus on structured tables?",
    "shortAnswer": "Boosting iteratively hunts and corrects remaining systematic residuals left behind by shallow weak trees—driving Bias systematically down!",
    "explanation": "Targeted residual bias reduction.",
    "hint": "Sequential error hunting cuts Bias.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q8",
    "question": "Explain why **Cyclical Encoding (`sin(2*pi*h/24), cos(2*pi*h/24)`)** cures linear/KNN underfitting on hours & months.",
    "shortAnswer": "Connects `23:59` seamlessly right back next to `00:00` on the unit circle instead of putting 23 and 0 at maximum numeric extremes!",
    "explanation": "Fixes artificial boundary jump discontinuity cleanly.",
    "hint": "Preserve clock wrap-around continuity.",
    "level": "Basic",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q9",
    "question": "How should you handle `ConvergenceWarning: Stochastic Optimizer: Maximum iterations reached` when fighting underfitting?",
    "shortAnswer": "Scale predictors (`StandardScaler()`), increase `max_iter` (`e.g. 200 -> 2,000`), or adjust learning rate schedule until loss plateaus smoothly!",
    "explanation": "Eliminates fake optimizer bias.",
    "hint": "Scale + raise `max_iter`.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q10",
    "question": "When adding `PolynomialFeatures(degree=2)` to cure linear underfitting, what companion step prevents instant variance/scale explosion?",
    "shortAnswer": "Pipe `PolynomialFeatures(2) -> StandardScaler() -> RidgeCV()` cleanly!",
    "explanation": "Unlocks quadratic curves safely while scaling & taming collinear terms.",
    "hint": "Poly -> Scaler -> Ridge.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q11",
    "question": "What clues from `Residual Error Inspection` guide exactly which feature fixes underfitting?",
    "shortAnswer": "Plotting residuals `y - y_hat` against candidate features reveals curved U-shapes (`need x^2`), sudden step shifts (`need category flag`), or fan shapes (`need log(y)`!).",
    "explanation": "Visual residual forensics.",
    "hint": "Residuals point directly to missing term.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q12",
    "question": "How does loosening **Early Stopping (`increasing patience` or lowering `tol`)** cure mild underfitting?",
    "shortAnswer": "Stops noisy brief epoch bumps from prematurely shutting off optimization mid-descent.",
    "explanation": "Gives SGD time to settle into minima cleanly.",
    "hint": "Prevent premature cutoff.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q13",
    "question": "When is **Adding Completely New Data Sources (`extra columns`)** the ONLY cure left for stubborn `75% Train / 74% Val` plateaus?",
    "shortAnswer": "When every flexible nonlinear GBDT/MLP model ALSO stalls identically at `75%`—proving current inputs `X` literally omit key real-world drivers (`Bayes ceiling too low!`).",
    "explanation": "Enrich feature schema horizontally (`not just vertical duplicate rows!`).",
    "hint": "Add new columns horizontally.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q14",
    "question": "In Decision Trees, list 3 parameter edits moving AWAY from Underfitting cleanly:",
    "shortAnswer": "1) Raise `max_depth` (`e.g. 2 -> 5`); 2) Lower `min_samples_leaf` (`e.g. 80 -> 10`); 3) Lower excessive `ccp_alpha` (`e.g. 0.05 -> 0.002`).",
    "explanation": "All allow deeper expressive splits.",
    "hint": "Deeper, smaller leaves, lighter prune.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q15",
    "question": "Does reducing `class_weight` bias distortion or adjusting `predict_proba` threshold count toward fixing minority-class underfitting?",
    "shortAnswer": "Often unlocks missed minority separation cleanly (`higher Recall`), though underlying linear vs nonlinear capacity remains governed by features & structure.",
    "explanation": "Combine calibrated probabilities with proper threshold optimization.",
    "hint": "Inspect minority F1 too.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q16",
    "question": "Why does converting heavy right-skewed money targets/features (`e.g. NetWorth Rs 10k..50Cr`) via **`log1p(x)`** frequently cure linear Underfitting?",
    "shortAnswer": "Compresses extreme multiplicative ranges into clean additive linear log-space (`where percentage ratios act linearly!`).",
    "explanation": "Dramatically sharpens linear regression & distance learners on skewed wealth data.",
    "hint": "`log1p` linearizes multiplicative skew.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q17",
    "question": "Can **PCA (`dropping 95% -> 80% components`)** fix underfitting?",
    "shortAnswer": "**NO!** Dropping components discards more information (`making underfitting WORSE`). To cure PCA-caused underfitting, keep MORE components or remove PCA cleanly!",
    "explanation": "Only drop PCA noise if variance was hurting (`Overfit`), never for Bias!",
    "hint": "Keep more PCs or skip PCA.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q18",
    "question": "Look at an RBF SVM (`gamma=0.0001`): why did raising `gamma` from `0.0001` up to `0.05` cure Underfitting smoothly?",
    "shortAnswer": "Shrinks overly massive Gaussian bells down to crisp regional scale matching cluster boundaries cleanly (`use gamma='scale'`!).",
    "explanation": "Tailors local sensitivity nicely.",
    "hint": "Fit bell radius to cluster scale.",
    "level": "Intermediate",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q19",
    "question": "Why test a **flexible quick `HistGradientBoostingClassifier` probe** whenever you fear your Linear model is underfitting?",
    "shortAnswer": "Takes <1 second and immediately quantifies exact ceiling headroom (`e.g. if Linear=68% and HGB=89%, +21% solvable High Bias exists!`).",
    "explanation": "Instant diagnostic benchmark.",
    "hint": "Benchmark against nonlinear HGB.",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q20",
    "question": "Can reducing `min_impurity_decrease` from `0.08 -> 0.0` unlock stuck CART trees cleanly?",
    "shortAnswer": "YES—especially on multiclass or subtle weighted datasets where real splits only gain `0.005–0.03` per node!",
    "explanation": "Small numeric gains add up cleanly over depths.",
    "hint": "Stop blocking subtle real gains.",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q21",
    "question": "If adding `12` quadratic/interaction features cures Underfitting (`Val: 66% -> 88%`), how should you verify you didn't overshoot?",
    "shortAnswer": "Inspect **5-Fold CV Mean ± Std** AND **Train-to-Val Gap** cleanly (`ensuring tight parity without variance blowup`).",
    "explanation": "Verify balanced landing cleanly.",
    "hint": "Check CV parity post-fix.",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q22",
    "question": "Wait: how does **Target Leakage Audit** intersect with Reducing Underfitting? (`Suppose nothing raises score above 52%!`)",
    "shortAnswer": "If raw features show `52%` (`barely random`) cleanly check for **corrupted/shuffled ID joins**—broken merge keys scramble `X` vs `y` into `50%` junk mimicking hopeless underfit!",
    "explanation": "Verify row alignment (`merge keys`) whenever all models stall near chance!",
    "hint": "Check join keys if everything scores chance!",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q23",
    "question": "What happens if an MLP has **strictly Linear activations (`zero ReLU/GELU/Tanh`)** across 5 hidden layers?",
    "shortAnswer": "Matrix product of linear layers `W5 * W4 * ... * W1 * x` mathematically collapses to **ONE single linear hyperplane (`Underfitting guaranteed regardless of depth!`)**!",
    "explanation": "Classic deep-learning exam question (`must include nonlinear activations!`).",
    "hint": "Linear layers collapse to 1 line!",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q24",
    "question": "In regression trees, why might **binned quantile discretizing (`KBinsDiscretizer`)** help linear models mimic step thresholds cleanly?",
    "shortAnswer": "Converts nonlinear threshold jumps (`e.g. Age < 25 vs 25..60 vs 60+`) into clean One-Hot step bins solvable directly by linear models!",
    "explanation": "Unlocks non-monotonic thresholds inside fast linear pipelines.",
    "hint": "Binning gives linear step curves.",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  },
  {
    "id": "ou-t9-q25",
    "question": "Core action summary for Reducing Underfitting?",
    "shortAnswer": "Verify scale/convergence -> Ease crushing penalties -> Engineer nonlinear/domain features -> Upgrade to flexible regularized trees/boosting until CV peaks!",
    "explanation": "Structured Bias-hunting playbook.",
    "hint": "Converge -> Relax -> Engineer -> Upgrade.",
    "level": "Advanced",
    "codeExample": "# Reducing Underfitting"
  }
];
