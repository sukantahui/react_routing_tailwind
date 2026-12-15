export const questions = [
  {
    "id": "mc-t10-q1",
    "question": "In Worked Example 2, why did **`Poly-2 Ridge`** decisively beat **`Unpruned Tree`** AND **`Pruned Tree`** cleanly on CV?",
    "shortAnswer": "True cost/target surface (`4.2 x1 - 0.35 x1^2 - 2.1 x2 + 0.45 x1*x2`) is smooth & quadratic—matching Poly-2 Ridge directly, whereas CART trees produce coarse flat box steps!",
    "explanation": "Smooth curved truths strongly reward polynomial basis + L2.",
    "hint": "Smooth parabola favors Poly-2.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q2",
    "question": "Notice: why did `Poly-2` expand **`[x1, x2, x1^2, x2^2, x1*x2]`** (`5` cols including `x1*x2` cross-product) instead of pure `x1^2` alone?",
    "shortAnswer": "The interaction term `0.45 * x1 * x2` bends slope diagonally across `(x1, x2)`, which `PolynomialFeatures(2)` automatically unlocks cleanly!",
    "explanation": "Interaction products capture joint nonlinear dependencies.",
    "hint": "`x1 * x2` catches joint slope.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q3",
    "question": "Why did **`StandardScaler`** run AFTER `Poly-2` expansion (`inside fit_poly_ridge`) rather than BEFORE expanding `[x1^2, x2^2]`?",
    "shortAnswer": "Even if `x` is normalized, squaring `[x^2]` creates skewed high magnitudes relative to linear `x`—scaling *after* polynomial expansion ensures L2 `lam` taxes ALL 5 terms evenly!",
    "explanation": "Order ALWAYS matters: `PolyFeatures -> StandardScaler -> Ridge`!",
    "hint": "Always `Poly -> Scaler -> Ridge`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q4",
    "question": "Look at `Topic 10 Lab`: `Unpruned Tree` reported **`Tr RMSE = 0.00`** yet highest error on CV. Why include it inside the comparison table at all?",
    "shortAnswer": "Serves as an upper-variance probe proving: 1) Lower noise floors aren't cleanly separable without overfitting; 2) Contrast vividly shows pruning & Poly-2 advantage!",
    "explanation": "Overfit probes prevent blind tree defaults.",
    "hint": "Shows variance failure visibly.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q5",
    "question": "Why check **`metrics_reg(..., mean_tr)`** using **`np.mean(y_train)`** (`mean_tr`) as `R²` baseline denominator rather than `np.mean(y_test)`?",
    "shortAnswer": "Strictly zero-leakage rule: baseline constant prediction uses ONLY training target mean known before evaluation (`sklearn r2_score` uses `y_test` mean, which differs slightly ONLY under distribution drift—computing `train` SST avoids any test target peek!).",
    "explanation": "Consistent out-of-sample baseline purity.",
    "hint": "Pure train-mean SST reference.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q6",
    "question": "On **`Sealed X_test`**, `Test RMSE / Test MAE` printed near **`1.24`**. What clean conclusion follows?",
    "shortAnswer": "Closely matches Gaussian `sqrt(pi/2) ≈ 1.253`, confirming balanced clean residuals free of catastrophic outlier predictions!",
    "explanation": "Checks absence of tail blowup errors.",
    "hint": "`~1.25` confirms clean bell errors.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q7",
    "question": "If `Worked Example 2` were predicting values strictly **2x higher (`x1 in [12..18]`)** outside historical training bounds, how would `Pruned Tree (D=3)` behave vs `Poly-2 Ridge`?",
    "shortAnswer": "`Pruned Tree` would clamp strictly flat at historical max leaf mean (`massive error!`); `Poly-2 Ridge` continues smooth curvature (`careful checking extreme deg-2 curve edges!`).",
    "explanation": "Inspect extrapolation behavior whenever inputs expand.",
    "hint": "Trees flat-clamp outside domain.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q8",
    "question": "Why keep `lam = 0.8` mild inside `Poly-2 Ridge` (`instead of lam=0.0` or `lam=500`)?",
    "shortAnswer": "Tames collinear `x1` vs `x1^2` correlation (`reducing tail variance`) without crushing the quadratic peak into a stiff linear line (`lam=500`).",
    "explanation": "Smoothly stabilizes correlated polynomial powers.",
    "hint": "Tames `x` vs `x^2` correlation.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q9",
    "question": "What happens if an engineer mistakenly picks **`Pruned Tree`** over **`Dummy Mean`** without running `Poly-2 Ridge` first?",
    "shortAnswer": "You'd deploy `RMSE ~ 6.5` thinking `R²=0.88` is peak accuracy, leaving **`~42%` extra error reduction (`6.5 -> 3.8`)** completely untouched simply from skipping polynomial comparison!",
    "explanation": "Diverse family benchmarking captures hidden structural accuracy.",
    "hint": "Comparison finds better geometry.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q10",
    "question": "In `scikit-learn`, what 1-line `Pipeline` builds Candidate #2 cleanly (`Poly-2 + Scaler + CV-tuned Ridge`)?",
    "shortAnswer": "`Pipeline([('poly', PolynomialFeatures(2, include_bias=False)), ('scaler', StandardScaler()), ('ridge', RidgeCV(alphas=np.logspace(-2, 2, 9)))])`.",
    "explanation": "Note setting `include_bias=False` cleanly avoids zero-variance intercept columns inside `StandardScaler`!",
    "hint": "`include_bias=False` avoids dummy 1s col.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q11",
    "question": "Why check **`MAE`** alongside **`RMSE`** in Worked Example 2's table cleanly?",
    "shortAnswer": "If business penalizes linear rupee misses directly (`logistics cost per km`), **`MAE`** governs selection; if large misses break safety SLAs (`dam spillover`), **`RMSE`** governs!",
    "explanation": "Align primary ranking column cleanly with cost geometry.",
    "hint": "Quadratic tail cost vs typical miss.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q12",
    "question": "Look at `CV RMSE Std`: why was `Poly-2 Ridge (± 0.4)` noticeably tighter across folds than `Unpruned Tree (± 1.4)`?",
    "shortAnswer": "Unpruned trees shift branch cuts wildly across fold samples (`High Variance`), whereas smooth regularized Poly-2 shares global slope estimates stably across all points!",
    "explanation": "Lower fold spread means higher deployment dependability.",
    "hint": "Global parametric fits stabilize folds.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q13",
    "question": "What would happen to Worked Example 2 if a **4th-degree or 5th-degree polynomial (`lam=0`)** were added to the benchmark?",
    "shortAnswer": "Likely slightly higher variance/tail instability vs clean `Poly-2`, proving via CV that `Deg 2` (`matches true physical degree!`) wins Occam parsimony cleanly.",
    "explanation": "Don't add higher degree without CV lift.",
    "hint": "Match true smooth degree.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q14",
    "question": "Does `DummyRegressor(mean)` ALWAYS produce `Test R² ≈ 0.00`?",
    "shortAnswer": "Yes (`within tiny sampling wobble between mean(y_train) and mean(y_test)`), proving an intuitive zero-skill anchor!",
    "explanation": "Zero R² = constant baseline.",
    "hint": "Mean guessing = 0 R².",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q15",
    "question": "Could **`RandomForestRegressor(n_estimators=100)`** narrow the `6.5 -> 3.8` tree gap against `Poly-2 Ridge` cleanly?",
    "shortAnswer": "Yes—averaging 100 offset trees smooths single-tree steps cleanly (`often hitting ~4.2–4.6 RMSE` inside training bounds), yet `Poly-2 Ridge` STILL remains faster, smoother, & capable of gentle edge extrapolation!",
    "explanation": "Ensembles bridge gap inside bounds; smooth Ridge wins parametric domains cleanly.",
    "hint": "Averaging smooths steps, Poly-2 wins smooth curves.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q16",
    "question": "How do you avoid target leakage if deciding **Log-Transform (`log1p(y)`)** vs raw `y` inside Worked Example 2?",
    "shortAnswer": "Use `TransformedTargetRegressor` INSIDE the CV comparison loop AND compute **`RMSE / MAE` strictly AFTER `expm1()` inversion** back into identical original target units!",
    "explanation": "Apples-to-apples metric alignment.",
    "hint": "Evaluate all models in same physical units.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q17",
    "question": "What warning sign shows up in **`OOF Residual Plots`** if we had stopped at Candidate #1 (`Linear Ridge`) cleanly?",
    "shortAnswer": "Residual scatter `(y - y_hat)` vs `x1` forms an unmistakable downward-curving **parabolic arch (`-0.35 x1^2` missed!)**, pointing directly to `Poly-2`!",
    "explanation": "Residuals visually guide exact next model upgrade.",
    "hint": "Parabolic residual -> add `x^2`!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q18",
    "question": "Why didn't `fit_reg_tree(..., min_leaf=8)` hit `0.00` training RMSE like `Unpruned`?",
    "shortAnswer": "Requiring `>= 8` rows per leaf prevented 1-sample leaves, preserving honest `~5.4` Train RMSE & protecting `CV RMSE` from dropping to `8.9`!",
    "explanation": "Leaf density caps prevent extreme overfit.",
    "hint": "8+ rows average intra-box noise.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q19",
    "question": "Check `include_bias=False` in `PolynomialFeatures`: what breaks or wastes parameters if left `True` (`default`) ahead of `Ridge(fit_intercept=True)`?",
    "shortAnswer": "`PolynomialFeatures` inserts a duplicate all-`1.0` bias column alongside `Ridge`'s own intercept (`redundant column scaled to 0 by StandardScaler!` -> cleaner to set `include_bias=False`!).",
    "explanation": "Crisp sklearn Pipeline detail.",
    "hint": "Keep 1 intercept only (`fit_intercept=True`).",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q20",
    "question": "Why run final verification of `Poly-2 Ridge` strictly ONCE on sealed `X_test` (`n=60`) after ALL 5 CV rows were printed?",
    "shortAnswer": "Prevents test-set selection bias while confirming `CV RMSE ≈ Test RMSE` genuinely held.",
    "explanation": "Completes clean scientific verification.",
    "hint": "Single-shot test certification.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q21",
    "question": "When can `Linear` (`Candidate #1`) still beat `Poly-2` (`Candidate #2`) operationally?",
    "shortAnswer": "If true curve was tiny (`RMSE: 3.9 vs 3.8`) or regulatory audits prohibit quadratic interaction terms inside rate cards!",
    "explanation": "Check whether `+gain` warrants added nonlinearity.",
    "hint": "Complexity needs meaningful lift.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q22",
    "question": "Why verify `feature_names` alignment across `X[pool_i]` vs `X[test_i]` using Pandas `ColumnTransformer`?",
    "shortAnswer": "Guarantees zero positional column shuffling mistakes between development CV and final deployment APIs.",
    "explanation": "Name-bound Pipelines prevent silent schema corruption.",
    "hint": "Route columns cleanly by name.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q23",
    "question": "Suppose a dataset has **`10` continuous features** (`not 2`): how many columns does full `PolynomialFeatures(2, include_bias=False)` create?",
    "shortAnswer": "`10` linear + `10` squared + `C(10,2)=45` cross-terms = **`65` columns** (`very manageable for RidgeCV when N >= 300!`).",
    "explanation": "`d + d + d(d-1)/2` formula (`watch if d=200 -> 20,300 cols!`).",
    "hint": "`d(d+3)/2` quadratic cols.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q24",
    "question": "What should happen next if even **`Poly-2 Ridge` AND `RandomForest`** both leave structured patterns in Residuals (`high error`)?",
    "shortAnswer": "Inspect those worst residual samples manually (`Topic 8!`) to discover omitted domain features or dirty sensor clusters!",
    "explanation": "Residual audits guide high-leverage feature discovery.",
    "hint": "Inspect remaining high residuals.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  },
  {
    "id": "mc-t10-q25",
    "question": "Core summary of Worked Example 2?",
    "shortAnswer": "Benchmark Dummy -> Ridge -> Poly-2 Ridge -> Pruned Tree -> Overfit Probe over identical fold-isolated Pipelines reporting **RMSE, MAE, R², ± Std, & Tail Ratio**, certifying winner ONCE on `X_test`!",
    "explanation": "Repeatable regression benchmarking standard.",
    "hint": "5-tier CV ladder -> verify Test.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Regressors"
  }
];
