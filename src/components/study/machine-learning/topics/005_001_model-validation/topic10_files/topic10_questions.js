export const questions = [
  {
    "id": "mv-t10-q1",
    "question": "Compute exact second-step `test_size` parameter to slice an `85%` pool into overall `70% Train / 15% Val / 15% Test`.",
    "shortAnswer": "`0.15 / 0.85 = 0.17647` (`roughly 3/17`).",
    "explanation": "Divides overall Val% by remaining pool fraction.",
    "hint": "`val / (1 - test)`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q2",
    "question": "Compute total fits run by `GridSearchCV` over `4` values of `C` × `5` values of `gamma` under `5`-Fold CV (`refit=True`).",
    "shortAnswer": "`(20 * 5) + 1 = 101` total model fits.",
    "explanation": "4*5 = 20 grid tuples × 5 folds + 1 final refit.",
    "hint": "`20 * 5 + 1`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q3",
    "question": "Compute total fits in Nested CV (`5 outer × 3 inner`) searching `8` candidate pipelines (`refit=True`).",
    "shortAnswer": "`5 * (8 * 3 + 1) = 125` total fits.",
    "explanation": "24 inner CV fits + 1 outer refit repeated 5 times.",
    "hint": "`K_out * (grid * K_in + 1)`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q4",
    "question": "On pure zero-signal Gaussian random columns (`N=120, D=400`), why does pre-split `SelectKBest(k=8)` score ~75%+ in 5-Fold CV?",
    "shortAnswer": "Top 8 noise correlations over ALL 120 rows already exploit chance alignment with Validation targets (`severe selection leakage!`).",
    "explanation": "Moving `SelectKBest` inside `Pipeline` restores ~50% truth immediately.",
    "hint": "Leaky correlation peek.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q5",
    "question": "Describe the 'Scramble-Y Negative Control Test' for auditing leaky validation pipelines.",
    "shortAnswer": "Randomly permute labels `y` cleanly and re-run CV; if score stays significantly above chance/baseline, upstream or CV leakage exists!",
    "explanation": "Fast empirical truth detector on complex pipelines.",
    "hint": "Scrambled `y` must drop to chance.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q6",
    "question": "Spot the bug: `X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2); rf.fit(X_tr, y_tr)` on 3 hospital clinics collecting multiple rows per Patient.",
    "shortAnswer": "Missing patient grouping (`GroupShuffleSplit` / `StratifiedGroupKFold`)—same patient sits in both Train and Test!",
    "explanation": "Split cleanly on `groups=patient_id`.",
    "hint": "Repeated patient IDs leak.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q7",
    "question": "Spot the bug: `for k in range(5): clf.fit(X[tr_k], y[tr_k])` using an estimator with `warm_start=True` inside a manual CV loop.",
    "shortAnswer": "`warm_start=True` keeps learned trees/weights from previous Fold `k-1` inside memory across Fold `k`—contaminating validation folds!",
    "explanation": "Always `clone(estimator)` or set `warm_start=False` per fold.",
    "hint": "Remove `warm_start` carryover.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q8",
    "question": "Spot the bug: `X_bal, y_bal = SMOTE().fit_resample(X, y); cross_val_score(dt, X_bal, y_bal, cv=5)`.",
    "shortAnswer": "Oversampling BEFORE CV places near-identical synthetic minority copies into BOTH Train and Val splits!",
    "explanation": "Move `SMOTE` strictly inside `imblearn.pipeline.Pipeline`.",
    "hint": "SMOTE must stay inside fold.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q9",
    "question": "Spot the bug: `preds = cross_val_predict(pipe, X, y, cv=TimeSeriesSplit(5))` in scikit-learn.",
    "shortAnswer": "`cross_val_predict` strictly requires partitions covering every sample cleanly once (`non-overlapping` test sets) and rejects `TimeSeriesSplit` because early training windows never serve as validation!",
    "explanation": "Use `cross_validate` or manual fold loop for `TimeSeriesSplit`.",
    "hint": "`TimeSeriesSplit` skips early rows.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q10",
    "question": "Diagnose: `Train Acc = 62%, 5-Fold CV = 61% ± 2%` across `N = 50,000` samples.",
    "shortAnswer": "Classic **High Bias (Underfitting)**—increase capacity, reduce excessive penalty, or engineer nonlinear features rather than pruning!",
    "explanation": "Tiny gap at low accuracy proves capacity limit.",
    "hint": "Increase capacity.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q11",
    "question": "Diagnose: `Train Acc = 99.6%, 5-Fold CV = 71.2% ± 5.8%` on noisy tabular data.",
    "shortAnswer": "Classic **High Variance (Overfitting)**—prune depth, tighten `min_samples_leaf` / `L2`, or drop noisy columns.",
    "explanation": "Massive gap + unstable fold variance.",
    "hint": "Regularize excess variance.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q12",
    "question": "Diagnose: `Train Acc = 84%, Single 80/20 Test Acc = 99%` right after adding a synthetic column `ClaimStatusCode`.",
    "shortAnswer": "**Target Leakage** (`or split bug`)—inspect `ClaimStatusCode` immediately for post-outcome correlation or duplicate test contamination!",
    "explanation": "Suspicious near-100% jump signals leak.",
    "hint": "Inspect suspicious proxy column.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q13",
    "question": "Given `N_train=40`, `K=5` CV (`8` val rows per fold), why can discrete Accuracy jump by `12.5%` per patient?",
    "shortAnswer": "`1 / 8 = 12.5%` quantization step per single row—consider `RepeatedStratifiedKFold` or `LOOCV` on tiny `N`!",
    "explanation": "Discrete small fold denominators amplify jumps.",
    "hint": "`1 / 8` discretization.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q14",
    "question": "Which splitter properly evaluates a multi-store sales predictor when testing generalization to **brand-new unopened cities**?",
    "shortAnswer": "`GroupKFold` grouped on `CityID` (`not random store rows, so new-city generalization is directly measured!`).",
    "explanation": "Tests geographic generalization cleanly.",
    "hint": "Group by `CityID`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q15",
    "question": "Which splitter properly evaluates **next-month sales forecasting** across existing stores?",
    "shortAnswer": "`TimeSeriesSplit` (or Out-Of-Time `last N months` holdout) enforcing `t_train < t_val`.",
    "explanation": "Evaluates forecasting forward in time cleanly.",
    "hint": "Chronological forward split.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q16",
    "question": "If your `X_test` has `N=400` rows with `Test Accuracy = 80%`, approximate its `± 1 Standard Error` (`SE`) binomial uncertainty.",
    "shortAnswer": "`sqrt(0.80 * 0.20 / 400) = sqrt(0.16 / 400) = 0.02 = ±2.0%` (`95% CI ≈ ±3.9%`).",
    "explanation": "Essential back-of-the-envelope sanity math.",
    "hint": "`sqrt(p*(1-p)/N)`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q17",
    "question": "How much data must `N_test` hold to HALVE a binomial standard error from `±2.0%` down to `±1.0%`?",
    "shortAnswer": "`4x` more test samples (`400 -> 1,600` test rows!), because SE drops as `1 / sqrt(N)`.",
    "explanation": "Inverse square-root law.",
    "hint": "4x samples halves SE.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q18",
    "question": "Why should `TfidfVectorizer` NEVER run `.fit_transform(all_emails)` before `train_test_split` in spam filtering?",
    "shortAnswer": "Fits vocabulary words AND global inverse-document-frequency weights across future test emails—wrap inside `Pipeline` cleanly!",
    "explanation": "Text IDF statistics are dataset-dependent parameters.",
    "hint": "Put TF-IDF inside `Pipeline`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q19",
    "question": "You compare `Model A (87.2% ± 1.1%)` vs `Model B (87.5% ± 0.9%)` on `N=300` rows (`5-Fold`). Is `0.3%` edge guaranteed real superiority?",
    "shortAnswer": "Probably statistical tie within fold standard error (`SE ≈ 0.5%`); check business simplicity/latency too (`Occam's Razor`).",
    "explanation": "Avoid chasing 0.3% fold noise.",
    "hint": "Respect standard error bars.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q20",
    "question": "In `cross_validate(..., cv=5)`, why might `StratifiedKFold` refuse `cv=10` on `y=[0]*100 + [1]*7`?",
    "shortAnswer": "Only 7 positive samples cannot populate 10 folds cleanly—max `n_splits <= 7`.",
    "explanation": "Upper bound equals smallest class size.",
    "hint": "Max K = minority count.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q21",
    "question": "If you compute `y_hat = knn.fit(X_tr, y_tr).predict(X_tr)` for `k=1` on distinct feature rows, what accuracy does it ALWAYS score cleanly?",
    "shortAnswer": "**100.0%**—every distinct row has distance `0` to itself!",
    "explanation": "Instant test showing why train accuracy lies.",
    "hint": "Zero self-distance.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q22",
    "question": "Spot the bug: `pipe.fit(X_train, y_train)` -> tuning `C` -> check `pipe.score(X_test, y_test)` -> add 2 polynomial features -> check `pipe.score(X_test, y_test)` 15 times.",
    "shortAnswer": "Iterative manual feature/model tweaks driven by `X_test` feedback turns `X_test` into leaky validation!",
    "explanation": "Explore features strictly inside inner CV, inspect `X_test` once at end.",
    "hint": "Don't guide iterations with Test.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q23",
    "question": "Can `sklearn.model_selection.learning_curve` help solve Problem 10 (`Should we pay Rs 2 Lakh collecting 5x more labeled rows?`)?",
    "shortAnswer": "YES—if Train & Val curves already plateau together cleanly (`High Bias`), collecting more rows saves wasted budget; if open gap narrows upward (`High Variance`), buying more data directly lifts accuracy!",
    "explanation": "Huge ROI decision tool.",
    "hint": "Read gap on learning curve.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q24",
    "question": "Why run `assert len(set(tr) & set(te)) == 0` right inside production training tests?",
    "shortAnswer": "Zero-overhead programmatic regression test blocking future refactoring from ever mixing evaluation splits.",
    "explanation": "Cheap, high-value ML unit test.",
    "hint": "Automate partition checks.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mv-t10-q25",
    "question": "Golden rule uniting all Practice Problems?",
    "shortAnswer": "Treat `Validation/CV` like a clean sterile lab (`Pipeline` inside folds, respect Time/Groups, audit leaks) and guard sealed `X_test` strictly until final grading!",
    "explanation": "Professional validation craftsmanship.",
    "hint": "Sterile folds + sealed Test.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  }
];
