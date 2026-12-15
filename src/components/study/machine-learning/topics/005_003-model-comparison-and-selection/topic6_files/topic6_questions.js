export const questions = [
  {
    "id": "mc-t6-q1",
    "question": "Why MUST Model A and Model B evaluate across exact **shared fixed folds** rather than fresh random CV runs each?",
    "shortAnswer": "Cancels fold-difficulty sampling jitter cleanly via paired fold comparison (`d_k = B_k - A_k`), boosting comparison precision sharply!",
    "explanation": "Fundamental experimental design fairness.",
    "hint": "Same exam questions for both students.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q2",
    "question": "What statistical advantage does **Paired Difference (`d_k = Score_B(k) - Score_A(k)`)** hold over comparing two unaligned `Mean ± Std` ranges?",
    "shortAnswer": "Even if all folds vary in raw difficulty (`78%..92%` across folds -> wide overall Std!), `d_k` cancels shared fold difficulty cleanly showing consistent `+2.5% ± 0.3%` wins!",
    "explanation": "Separates dataset variability from algorithmic gap.",
    "hint": "Cancels shared fold difficulty.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q3",
    "question": "Why does naive Student's paired `t`-test (`dividing by sqrt(K)`) over-claim statistical significance across K-Fold CV?",
    "shortAnswer": "Training sets across folds share `(K-2)/(K-1)` (`e.g. 75%–89%`) overlapping rows, violating independence (`addressed cleanly by Nadeau-Bengio correction factor 1/K + n_val/n_train`)!",
    "explanation": "Realistic significance gating prevents false model swaps.",
    "hint": "Training overlap correlates folds.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q4",
    "question": "Explain **Nested Cross-Validation** clearly when comparing `Tuned Random Forest` (`50 configs`) vs `Tuned Logistic` (`4 configs`).",
    "shortAnswer": "Outer loop estimates unbiased test performance across unseen outer folds while Inner loop independently tunes hyperparameters inside each outer training slice (`preventing the 50-config search from riding CV luck!`).",
    "explanation": "Eliminates search-budget bias across families.",
    "hint": "Inner tunes, Outer evaluates fairly.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q5",
    "question": "Write the concise scikit-learn syntax running 5-Outer × 4-Inner **Nested Cross-Validation**.",
    "shortAnswer": "`cross_val_score(GridSearchCV(pipe, param_grid, cv=4), X, y, cv=5)`.",
    "explanation": "Leverages sklearn composable Estimator contract cleanly.",
    "hint": "`cross_val_score(GridSearchCV(...))`.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q6",
    "question": "Remember: after `Nested CV` produces `[87.1, 88.0, 86.5, ...]` proving Random Forest wins Logistic honestly, **which model actually ships**?",
    "shortAnswer": "Run ONE clean `GridSearchCV(pipe_rf, grid_rf, cv=5).fit(X_all_train, y_all_train)` (`refit=True`) to generate the deployed pipeline artifact!",
    "explanation": "Nested CV compares/estimates generalizable capability (`5 inner models exist only temporarily!`).",
    "hint": "Refit winning algo cleanly once.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q7",
    "question": "What statistical test checks classifier superiority when you have ONE large locked `X_test` (`e.g. 5,000 rows`)?",
    "shortAnswer": "**McNemar's Test**: counts strictly discordant predictions (`n_01`: A wrong, B right vs `n_10`: A right, B wrong) with zero K-Fold overlap!",
    "explanation": "Ideal paired non-parametric test for single large holdout comparisons.",
    "hint": "Focuses strictly on disagreements.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q8",
    "question": "Compare **5x2 Cross-Validation (`Dietterich`)** vs standard 10-Fold CV for significance testing:",
    "shortAnswer": "Runs 5 repeats of `2-Fold` (`50/50` disjoint split each!), avoiding overlapping train sets inside variance checks at the expense of `50%` smaller training folds.",
    "explanation": "Alternative classic hypothesis test (`less favored today than Nadeau-Bengio 10-Fold or Nested CV`).",
    "hint": "5 repeats of disjoint 50/50.",
    "level": "Basic",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q9",
    "question": "Why must ALL data-dependent transformations (`Scaler, Imputer, PCA, SMOTE, TargetEncoder`) stay inside **individual candidate `Pipelines`** inside comparison CV?",
    "shortAnswer": "Guarantees zero validation fold distribution leaks cleanly per model AND lets each candidate keep tailored preprocessing without contaminating rivals!",
    "explanation": "Strict per-candidate fold airlock.",
    "hint": "Keep transforms inside candidate Pipeline.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q10",
    "question": "If `Poly-2` beats `Linear` by `+2.1%` on average across 5 folds (`yet won only 3/5 folds cleanly due to Fold 4 bouncing +12% and Folds 1,2 slightly negative`), should you investigate?",
    "shortAnswer": "**YES!** Check Fold 4 immediately for outliers or group leaks—genuine broad architectural lift usually wins `4/5` or `5/5` folds evenly!",
    "explanation": "Scan individual fold pairs, never blindly average!",
    "hint": "Check win rate `k/5` across folds.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q11",
    "question": "Why can comparing 15 algorithms across the **SAME 5-Fold CV** without a final sealed `X_test` still incur tiny Selection Overfitting (`Winner's Curse`)?",
    "shortAnswer": "Picking `max` of 15 slightly noisy CV means selects positive fold alignment luck (`roughly +1–2% optimism`); auditing the **single winner strictly once** on locked `X_test` verifies reality cleanly!",
    "explanation": "Final outer seal completes empirical discipline.",
    "hint": "Verify top winner once on Test.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q12",
    "question": "In regression CV comparisons, why is computing **Paired Fold Differences on `RMSE`** subtly trickier than `MSE`?",
    "shortAnswer": "Square root makes `mean(RMSE_folds) != sqrt(mean(MSE_folds))` slightly—most benchmarks average fold `RMSE` cleanly (`neg_root_mean_squared_error`) or compute pooled OOF `RMSE` across all concatenated folds!",
    "explanation": "Both are fine when applied consistently to ALL compared regressors cleanly.",
    "hint": "Be consistent: fold mean vs pooled OOF.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q13",
    "question": "Can **`TimeSeriesSplit`** compare two chronological forecasting models across expanding historical windows cleanly?",
    "shortAnswer": "**YES!** Pass the identical `TimeSeriesSplit(n_splits=5)` object cleanly to both candidates (`checking paired MASE / RMSE forward across each time horizon!`).",
    "explanation": "Shared expanding windows apply paired comparison chronologically too.",
    "hint": "Shared `TimeSeriesSplit` for time series.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q14",
    "question": "When using **`RepeatedStratifiedKFold(n_splits=5, n_repeats=4)`** (`20` splits) for comparison, does `20` let you divide variance by `sqrt(20)` naively?",
    "shortAnswer": "**NO!** All 4 repeats permute the exact same pool—correlated repeats reduce split jitter nicely yet do NOT create 4x independent datasets (`apply Nadeau-Bengio using n_splits=5 effective scale!`).",
    "explanation": "Frequent statistical error in ML papers.",
    "hint": "Repeats stabilize mean, don't multiply independence!",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q15",
    "question": "How does `StratifiedGroupKFold(n_splits=5)` protect fairness when comparing two models on repeated patient records?",
    "shortAnswer": "Keeps EVERY patient's scans grouped identically in the same fold for BOTH Model A & Model B cleanly (`zero identity leak + identical balanced difficulty`).",
    "explanation": "Prevents Patient-memorizing Trees from falsely beating Linear baselines.",
    "hint": "Locks patient grouping uniformly.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q16",
    "question": "Look at `cross_validate(..., scoring=['roc_auc', 'neg_log_loss'], n_jobs=-1)`: why evaluate multiple metrics inside ONE CV loop when comparing models?",
    "shortAnswer": "Collects Ranking (`AUC`), Calibration (`Log-Loss`), Train Gap (`return_train_score=True`), and `fit_time` simultaneously without redundant multi-pass fitting!",
    "explanation": "Fast, uniform multi-criteria leaderboard telemetry.",
    "hint": "Single pass returns all metrics + times.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q17",
    "question": "If `fit_time` inside `cross_validate` reveals Model B runs **200x slower (`180s` vs `0.9s`)** for merely `+0.2%` AUC (`t_corr < 1.0`), what does CV comparison say?",
    "shortAnswer": "Pick Model A immediately (`within statistical noise AND 200x cheaper to retrain/maintain!`).",
    "explanation": "Checks computational significance alongside statistical significance.",
    "hint": "Track `fit_time` & `score_time` too.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q18",
    "question": "Wait: if `N = 50,000` rows, how do you get crisp model comparison rapidly without slow `Nested 5x4` (`20x` slowdowns)?",
    "shortAnswer": "Hold out `20%` (`10,000` rows!) as pristine sealed `X_test` (`SE < ±0.5%!`), run lean shared `5-Fold CV` across `X_train_pool` with modest grids, then score champion cleanly once on `X_test`!",
    "explanation": "At large `N`, single outer holdout + inner CV matches Nested precision at 5x speed.",
    "hint": "Large `N` uses 1 sealed Test + 5-Fold CV.",
    "level": "Intermediate",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q19",
    "question": "When comparing `Model A` & `Model B` via CV **Paired Differences**, what happens if `diffs = [+0.8, +0.9, +0.7, +0.8, +0.9]` (`t_corr = 18.0!`) vs `[+8.0, -5.0, +4.0, -3.0, +0.1]` (`t_corr = 0.3`)?",
    "shortAnswer": "Same positive average (`~+0.8%`), yet Case 1 has near-zero difference variance (`rock-solid real improvement!`), whereas Case 2 bounces wildly (`pure split chance!`).",
    "explanation": "Always inspect fold-by-fold consistency.",
    "hint": "Low diff variance confirms true edge.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q20",
    "question": "Why should `random_state` INSIDE algorithms (`RandomForest(random_state=42)`) ALSO stay fixed cleanly alongside the CV splitter?",
    "shortAnswer": "Guarantees exact reproducible benchmark tables across runs (`without seed wobble obscuring tiny tuning diffs`).",
    "explanation": "Deterministic reproducibility end-to-end.",
    "hint": "Pin both splitter & estimator seeds.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q21",
    "question": "What happens if an unbalanced multi-class metric like `ROC-AUC OVO` runs inside `cross_val_score(..., cv=10)` when one tiny fold holds `0` samples of rare Class 4?",
    "shortAnswer": "`cross_val_score` emits `NaN` (`fit_failed / FitFailedWarning` or scoring warning)—use `StratifiedKFold(5)` (`K <= min_class_count`) cleanly across ALL models!",
    "explanation": "Verify zero `NaN` folds before comparing averages.",
    "hint": "Check zero missing fold scores.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q22",
    "question": "How does `scipy.stats.wilcoxon` compare models cleanly across **20+ distinct benchmark datasets** (`Demšar 2006`)?",
    "shortAnswer": "Non-parametric **Wilcoxon Signed-Rank / Friedman + Nemenyi** tests compare rankings across diverse datasets cleanly without assuming Gaussian score differences!",
    "explanation": "Classic research meta-benchmarking standard.",
    "hint": "Wilcoxon / Friedman across datasets.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q23",
    "question": "What is the **1-Standard-Error Rule** in Model Comparison Selection?",
    "shortAnswer": "If Champion B (`complex GBDT`) beats Runner-Up A (`Logistic/Depth-3`) by less than 1 CV Standard Error (`Std / sqrt(K)`), pick simpler Runner-Up A!",
    "explanation": "Systematic Occam safety net.",
    "hint": "Simpler wins within 1 SE.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q24",
    "question": "Can `GridSearchCV` itself sit cleanly inside a Python loop comparing `[Pipeline_LogReg, Pipeline_RF, Pipeline_GBDT]`?",
    "shortAnswer": "**Yes!** Either run `cross_val_score(GridSearchCV(...), X, y, cv=5)` (`Nested`) OR tune each inside shared 5-Fold over `X_train_pool` and compare winning `best_estimator_`s cleanly ONCE on `X_test` (`watch single-test multiple comparison!`).",
    "explanation": "Nested CV stays cleanest when tuning extensively across small N.",
    "hint": "Clean modular comparison loop.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  },
  {
    "id": "mc-t6-q25",
    "question": "Core summary of Cross-Validation for Model Comparison?",
    "shortAnswer": "Lock identical folds across clean Pipelines -> Inspect paired `d_k` wins + corrected significance + `fit_time/score_time` -> Guard tuning fairness via Nested CV or sealed outer Test!",
    "explanation": "Gold standard for comparing ML models scientifically.",
    "hint": "Shared folds + paired diffs + Nested guard.",
    "level": "Advanced",
    "codeExample": "# CV for Model Comparison"
  }
];
