export const questions = [
  {
    "id": "mc-t11-q1",
    "question": "Why does Worked Example 3 run an inner parameter grid (`C`, `k`, `depth`) per family BEFORE comparing Logistic vs KNN vs CART?",
    "shortAnswer": "Compares fairly tuned champions per architecture instead of comparing an unlucky untuned default against a hand-tuned rival!",
    "explanation": "Per-family tuning eliminates default-parameter bias.",
    "hint": "Fairly tuned representatives only.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q2",
    "question": "In `Topic 11 Lab`, explain how the **1-Standard-Error Rule** narrows down from `raw_best` cleanly.",
    "shortAnswer": "Computes `SE = Std_best / sqrt(5)`, collects all family champions scoring `>= Best_Mean - SE`, and picks the cleanest simplest/fastest eligible contender!",
    "explanation": "Operationalizes Occam's Razor systematically across families.",
    "hint": "Pick simplest inside `1 SE`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q3",
    "question": "Notice: why did **`CART (D=3, L=10)`** thrive in `Topic 11 Lab`'s dataset `(cibil >= 685 & inc - 0.6*debt >= 35) | cibil >= 775`?",
    "shortAnswer": "Conditional threshold overrides (`cibil >= 775` rescue rule!) align directly with tree branch splitting (`achieving top or tied CV with crystal-clear rules!`).",
    "explanation": "Tree branches capture threshold disjunctions effortlessly.",
    "hint": "Conditional OR/AND thresholds fit CART.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q4",
    "question": "What would break if `test_i` (`n=80` rows) were passed into `run_logreg / run_knn / run_cart` BEFORE checking `1-SE` winner?",
    "shortAnswer": "Tuning or picking among finalists based on `X_test` turns `X_test` into leaky validation (`selection optimism!`). Keep `test_i` strictly for the chosen winner once!",
    "explanation": "Single-shot Test audit only.",
    "hint": "Select BEFORE touching Test.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q5",
    "question": "Compare **Compute Cost**: why was tuning 3 params × 3 families on shared `5-Fold CV` (`3*3*5 + 1 = 46` fits) vastly faster than full `Nested 5x4` (`~185` fits)?",
    "shortAnswer": "At `N=400` with clean 80/20 split and small 3-point grids, keeping `20%` locked outer `X_test` guards selection bias cleanly at `4x` lower runtime!",
    "explanation": "Pragmatic trade-off when `N >= 400` and grids stay concise.",
    "hint": "Clean locked outer holdout saves 4x.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q6",
    "question": "How should `StandardScaler` handle `CART` vs `Logistic/KNN` in Worked Example 3 cleanly?",
    "shortAnswer": "Scale inside `run_logreg` & `run_knn` per training fold; keep `CART` unscaled so threshold splits preserve exact readable CIBIL & ₹ units!",
    "explanation": "Fair scaling where needed, native units where readable.",
    "hint": "Scale linear/KNN, spare trees.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q7",
    "question": "Once **`selected`** is crowned via CV (`Step 3`), what data goes into its **final weight refit** prior to `X_test` scoring?",
    "shortAnswer": "**100% of `pool_i`** (`all 320 non-test rows`), giving maximum training density while leaving `test_i` (`80 rows`) completely unseen!",
    "explanation": "Recovers the final 20% held-out CV fold into deployed weights.",
    "hint": "Refit on full `pool_i`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q8",
    "question": "Suppose after inspecting sealed `X_test`, `sealed_score` drops by `15%` below `Mean_CV`. What is strictly FORBIDDEN vs what MUST happen?",
    "shortAnswer": "FORBIDDEN: tweaking `max_depth` or `C` back against `X_test`! MUST DO: halt launch cleanly & audit for upstream group leak, label shift, or domain mismatch!",
    "explanation": "Honesty of final gate catches invisible pipeline bugs.",
    "hint": "Never backtrack off Test failures!",
    "level": "Basic",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q9",
    "question": "Why divide `Std` by `sqrt(K)` (`SE = Std / sqrt(5)`) rather than checking full `± Std` in the 1-SE tie band?",
    "shortAnswer": "`Std` measures spread of individual folds around the mean; **`SE = Std / sqrt(K)`** bounds the uncertainty of the **mean score estimate itself** (`tighter disciplined band!`).",
    "explanation": "Standard statistical error of mean.",
    "hint": "Mean error = `Std / sqrt(K)`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q10",
    "question": "What happens if `CART` and `Logistic` tie cleanly inside `1 SE`, AND compliance requires readable threshold rules vs sub-millisecond weights?",
    "shortAnswer": "Inspect BOTH operational preferences explicitly (`Complexity Rank` in `Topic 11 Lab` can weigh latency vs regulatory rule transparency directly according to business spec!).",
    "explanation": "Encode domain constraints directly into selection priority.",
    "hint": "Rank complexity by domain spec.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q11",
    "question": "Can **Ensemble Blending (`VotingClassifier([Logistic, CART, RF])`)** be evaluated as a 4th contender right inside Step 2?",
    "shortAnswer": "**YES!** Evaluate the Soft-Voting Pipeline inside the exact same shared 5-Fold CV (`only deploy the ensemble if it beats solo contenders by MORE than 1 SE cleanly!`).",
    "explanation": "Forces ensembles to prove genuine synergy over solo baselines.",
    "hint": "Include Ensemble as CV contender too.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q12",
    "question": "Check `Logistic` vs `CART`: notice why **`(inc - 0.6 * debt) >= 35`** is slightly diagonal for pure orthogonal `CART`?",
    "shortAnswer": "CART needs 2–3 staircase cuts across `inc` and `debt` (`getting decent ~85%–88%`), whereas engineering `Net_Income = inc - 0.6 * debt` would lift CART cleanly even higher (`feature engineering boosts every family!`).",
    "explanation": "Feature insight feeds back into cleaner Step-2 iterations cleanly!",
    "hint": "Slanted ratios help axis trees cleanly.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q13",
    "question": "Why pass `folds` cleanly (`derived inside pool_i ONLY, never pool_i + test_i`)?",
    "shortAnswer": "Keeps `test_i` completely unseen even from index permutations and guarantees exact matching fold stratification!",
    "explanation": "Total outer separation.",
    "hint": "Partition `pool_i` independently.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q14",
    "question": "How many times does every observation inside `pool_i` serve in a validation fold during Step 2?",
    "shortAnswer": "Exactly **1** time across the 5 folds (`and 4 times inside training folds`).",
    "explanation": "100% OOF validation across `pool_i`.",
    "hint": "1x val, 4x train.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q15",
    "question": "Notice: should you inspect **`CV Log-Loss`** right beside **`CV Accuracy`** inside `champions` printout?",
    "shortAnswer": "YES—especially if `KNN` (`k=5`) overfits probability extremes while `Logistic` stays smoothly calibrated despite similar accuracy!",
    "explanation": "Dual metric checks prevent fragile winners.",
    "hint": "Pair Accuracy + Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q16",
    "question": "If `N_test = 80` rows gives `sealed_score = 87.5%`, calculate 95% binomial test error bar around `87.5%`:",
    "shortAnswer": "`1.96 * sqrt(0.875 * 0.125 / 80) = 1.96 * 0.037 = ±7.2%` (`reminding why we NEVER rely strictly on N=80 alone to choose winners!`).",
    "explanation": "Confirms why Step 2 tuned via full 320-row 5-Fold CV!",
    "hint": "Small Test explains why CV selects!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q17",
    "question": "When updating production models 6 months later, should `selected`'s old `best_params` (`e.g. D=3`) be blindly frozen forever or re-validated via CV cleanly?",
    "shortAnswer": "Re-run clean periodic CV selection cleanly (`especially if data volume N grew 3x or user habits shifted!`).",
    "explanation": "Optimal depth/penalty scales gently with data volume.",
    "hint": "Re-tune periodic CV when N grows.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q18",
    "question": "What bug occurs if `run_knn` uses `(X - X.mean())` computed on `pool_i` globally instead of per `tr_k` inside Step 2?",
    "shortAnswer": "Mild scaling leakage across validation fold `k`—subtle on balanced dense tables, fatal if outliers sit in validation fold `k`!",
    "explanation": "Keep all scalers fold-isolated.",
    "hint": "Scale strictly per `tr_k`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q19",
    "question": "Why verify `stratify` on `pool_i` vs `test_i` upfront before splitting `pool_i` into `folds`?",
    "shortAnswer": "Ensures rare minority target classes keep equal prevalence inside BOTH inner CV pool AND sealed Test vault (`zero imbalance surprise at end!`).",
    "explanation": "End-to-end stratification.",
    "hint": "Stratify outer & inner splits.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q20",
    "question": "Spot which choice **VIOLATES** Worked Example 3's discipline:",
    "shortAnswer": "Running 150 random configurations across `pool_i`, checking `test_i` on the top 10 configs, and reporting the highest `test_i` score cleanly!",
    "explanation": "Selecting among top 10 against `test_i` leaks `X_test` cleanly.",
    "hint": "Never cherry-pick off `X_test`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q21",
    "question": "If **`Dummy Baseline`** scores `65%` and ALL three tuned families (`Logistic, KNN, CART`) score `66% ± 1%` inside CV, what MUST happen BEFORE shipping ANY of them?",
    "shortAnswer": "STOP deployment! Something is missing cleanly (`feature starvation / noisy targets / wrong join key`)—audit data & features (`Topic 9 & Topic 8 Error Analysis`) before selecting winners!",
    "explanation": "Never settle for a useless `+1%` champion blindly.",
    "hint": "Check baseline lift before shipping!",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q22",
    "question": "Does `GridSearchCV` / `Pipeline` cleanly serialize **`StandardScaler` + Champion Estimator** into one single file?",
    "shortAnswer": "**Yes!** Saving the whole fitted `Pipeline` via `joblib.dump(pipe, 'champ.joblib')` guarantees live production calls `.predict_proba(X_raw)` safely using frozen training scales!",
    "explanation": "Atomic deployment artifact.",
    "hint": "Serialize whole `Pipeline`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q23",
    "question": "In `Topic 11 Lab`, what does checking `champions` across **3–4 random seeds** verify?",
    "shortAnswer": "Confirms winning architecture selection remains consistent (`not just one lucky fold boundary draw on N=320`).",
    "explanation": "Multi-seed check builds executive trust.",
    "hint": "Verify stability across seeds.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q24",
    "question": "Why prefer **Tuned 3-Feature `CART(D=3)`** or **Logistic** over **KNN (`k=11`)** if they score identically inside `1 SE`?",
    "shortAnswer": "Both Logistic (`O(d)`) & CART (`O(depth)`) predict orders-of-magnitude faster with tiny memory footprints AND clear auditability compared to lazy KNN!",
    "explanation": "Every operational criterion favors eager models over lazy KNN on ties.",
    "hint": "Eager models beat lazy KNN on ties.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  },
  {
    "id": "mc-t11-q25",
    "question": "Core summary of Worked Example 3?",
    "shortAnswer": "Reserve outer `X_test` -> Tune every candidate family fairly in shared CV -> Pick simplest/fastest winner inside **`1 SE`** & SLAs -> Refit on `100% Train_Pool` -> Certify strictly ONCE on `X_test`!",
    "explanation": "End-to-end blueprint for industrial model selection.",
    "hint": "Lock Test -> Tune Fairly -> 1-SE -> Refit -> Certify.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3: Selecting Best Model via CV"
  }
];
