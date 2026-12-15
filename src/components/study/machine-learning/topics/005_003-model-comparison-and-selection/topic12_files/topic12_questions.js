export const questions = [
  {
    "id": "mc-t12-q1",
    "question": "Calculate Bayes optimal cutoff **`tau*`** when `Cost_FP = ₹200` and `Cost_FN = ₹1,800` (`calibrated predict_proba`).",
    "shortAnswer": "`200 / (200 + 1800) = 0.10`.",
    "explanation": "Break-even probability cutoff.",
    "hint": "`FP / (FP + FN)`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q2",
    "question": "Calculate **`F2`** given `Precision = 0.50` and `Recall = 0.80` (`check 5*P*R / (4*P + R)`).",
    "shortAnswer": "`5 * 0.50 * 0.80 / (4 * 0.50 + 0.80) = 2.00 / 2.80 = 0.7143`.",
    "explanation": "Weights Recall `2^2 = 4x` heavier than Precision.",
    "hint": "`5*P*R / (4*P + R)`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q3",
    "question": "On **ROC-AUC** calculation (`Topic 12 Drill 5`), why did `exact_auc(y_t, probs)` equal **`1.00`** while `exact_auc(y_t, hard_05)` dropped to **`0.875`**?",
    "shortAnswer": "One positive sample scored `0.49`—still strictly higher than all four negatives (`<= 0.48`, preserving `1.00` ranking!), whereas hard `.predict()` at `0.50` rounded it cleanly down to `0` (`damaging AUC!`).",
    "explanation": "Proves why ranking metrics strictly demand probabilities.",
    "hint": "Thresholding `0.49 -> 0` ruins ordering.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q4",
    "question": "In **5-Fold CV**, Model B scores `RMSE = 6.20 ± 0.50` while simpler Ridge scores `RMSE = 6.38 ± 0.25`. Check if Ridge qualifies cleanly inside the **`1-SE` (`SE = 0.50 / sqrt(5) = 0.224`)** zone:",
    "shortAnswer": "**YES!** `6.20 + 0.224 = 6.424 >= 6.38`—simpler Ridge sits cleanly inside the `1-SE` window (`lower RMSE is better, so tolerance adds + SE!`).",
    "explanation": "Watch sign reversal on error metrics carefully.",
    "hint": "`Best_RMSE + SE`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q5",
    "question": "Compute minimum Random Search trials needed for `99%` confidence of hitting a top `10%` hyperparameter slice (`1 - 0.90^n >= 0.99`).",
    "shortAnswer": "`n = ceil(ln(0.01) / ln(0.90)) = ceil(43.7) =` **`44` random draws**!",
    "explanation": "Dimension-free Random Search probability math.",
    "hint": "`0.90^44 < 0.01`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q6",
    "question": "Audit code: `cv_scores = cross_val_score(KNeighborsClassifier(n_neighbors=5), X, y, cv=5)` directly on `[AnnualIncome_INR, Age]`. Name 2 errors immediately:",
    "shortAnswer": "1) Missing **`StandardScaler()`** inside a Pipeline (`Income` crushes `Age` Euclidean distance!); 2) Forgot tuning **`k`** cleanly inside CV.",
    "explanation": "Missing scaler + hardcoded `k` distort KNN comparison.",
    "hint": "Scale + tune `k`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q7",
    "question": "Audit code: `GridSearchCV(pipe, {'clf__alpha': [0.001, 0.01, 0.1, 1.0]}, cv=5)` stops cleanly with **`best_params_ = {'clf__alpha': 1.0}`**. What next?",
    "shortAnswer": "Winning choice landed squarely against upper grid ceiling **`1.0`**—expand logarithmically higher `[1.0, 5.0, 10.0, 50.0, 100.0]` cleanly!",
    "explanation": "Verify interior peak before locking winner.",
    "hint": "Expand past winning boundary edge.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q8",
    "question": "Compare **PR-AUC Baseline vs ROC-AUC Baseline** on a **`0.4%`** positive fraud dataset (`40 positives / 10,000 transactions`):",
    "shortAnswer": "**Random ROC-AUC = `0.500`** always; **Random PR-AUC = `0.004`** (`positive prevalence p`!). Thus `PR-AUC = 0.36` actually represents **`90x` lift above random**!",
    "explanation": "Never evaluate PR-AUC against `0.50` blindly!",
    "hint": "PR baseline equals positive prevalence `p`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q9",
    "question": "Spot why `WAPE = Sum |y - y_hat| / Sum |y|` runs safely cleanly when daily store units hit `y_i = 0`, whereas `MAPE` explodes:",
    "shortAnswer": "Sums total volumes across denominator once (`non-zero portfolio total`) rather than dividing per zero-sale day!",
    "explanation": "Standard production retail metric.",
    "hint": "Single global sum denominator.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q10",
    "question": "How many fits run in **`RandomizedSearchCV(pipe, params, n_iter=40, cv=5, refit=True)`** (`even if params distributes 10 hyperparameters!`)?",
    "shortAnswer": "**`(40 * 5) + 1 = 201` total fits** (`independent of parameter count!`).",
    "explanation": "Predictable linear budget scaling.",
    "hint": "`n_iter * K + 1`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q11",
    "question": "Wait: if you evaluate **`Logistic (0.87 ± 0.01)`** vs **`GBDT (0.88 ± 0.01)`** across **different** unaligned random 5-fold splits vs **identical** 5 folds, why does identical win?",
    "shortAnswer": "Shared folds allow **paired differences (`d_k`)** canceling fold difficulty variance—exposing cleanly whether `+0.01` holds `5/5` folds consistently or came from lucky easy folds!",
    "explanation": "Fundamental fair benchmarking protocol.",
    "hint": "Paired diffs isolate real gain.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q12",
    "question": "Why does **Naive Bayes (`GaussianNB`)** occasionally lose cleanly to **Logistic Regression** on **`Test Log-Loss`** even when `Test Accuracy` matches identically at `85%`?",
    "shortAnswer": "Correlated inputs cause Naive Bayes to multiply shared signal multiple times (`extreme near-0/1 odds penalized severely by Log-Loss!`).",
    "explanation": "Logistic naturally minimizes calibrated Cross-Entropy.",
    "hint": "Extreme correlated probabilities hurt Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q13",
    "question": "Look at `Topic 12`: when `Test RMSE = 18.0` and `Test MAE = 6.2` (`ratio = 2.90 >> 1.25`), what specific error pattern exists in your regression predictions?",
    "shortAnswer": "Model performs well typically (`MAE = 6.2`), while suffering **huge rare extreme outlier prediction failures** dragging `RMSE` up nearly `3x`!",
    "explanation": "Audit largest residuals cleanly.",
    "hint": "Ratio > 2 = extreme missed outliers.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q14",
    "question": "Which scikit-learn wrapper ensures `log1p(y)` regression targets back-transform cleanly inside `cross_val_score` **zero manual leaks**?",
    "shortAnswer": "`TransformedTargetRegressor(regressor=RidgeCV(), func=np.log1p, inverse_func=np.expm1)`.",
    "explanation": "Scores back cleanly in natural original units inside CV!",
    "hint": "`TransformedTargetRegressor`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q15",
    "question": "If `Train Accuracy = 92%`, `5-Fold CV = 90% ± 1%`, AND **Metro slice = `94%` vs Rural slice = `58%`**, is this model safe to ship cleanly?",
    "shortAnswer": "**NO!** Severe **Subgroup Slice Collapse** (`Rural = 58%`) requires inspecting worst Rural errors (`ETL/unit mismatches or missing regional features`) before launch!",
    "explanation": "Protect worst subgroup slice floors.",
    "hint": "Audit failed rural slice first!",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q16",
    "question": "Compute **`Relative Error Reduction (RER)`** when CV Accuracy lifts from `Dummy = 85%` up to `Tuned Model = 94%`:",
    "shortAnswer": "`(15% - 6%) / 15% = 60.0%` of errors eliminated cleanly!",
    "explanation": "Clear measure of progress relative to remaining error ceiling.",
    "hint": "`(15 - 6) / 15`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q17",
    "question": "Notice: why is tuning `400` hyperparameters of `SVC` inside flat 5-Fold CV **against** untuned `Logistic` unfair without **`Nested CV`**?",
    "shortAnswer": "Searching `400` random draws extracts slightly lucky `Winner's Curse` variance off flat CV folds (`giving SVC unfair +1–2% optimism!`). Nested CV or outer sealed `X_test` equalizes fairness cleanly!",
    "explanation": "Guards against multi-trial selection favoritism.",
    "hint": "Large grids overfit flat CV.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q18",
    "question": "True or False: *'Because Decision Trees don't need `StandardScaler`, putting `RandomForest` inside a benchmark table where `KNN` uses `StandardScaler` is biased/unfair.'*",
    "shortAnswer": "**False!** Providing EACH algorithm family its ideal standard preprocessing inside its own independent `Pipeline` is **exact fair methodology** (`forcing unscaled KNN or needlessly Z-scored unreadable trees would be wrong!`).",
    "explanation": "Fair benchmarking respects per-family requirements.",
    "hint": "Tailored clean Pipelines are fair!",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q19",
    "question": "Which exact parameter turns **`GridSearchCV` (`n_jobs=-1`) + `RandomForest`** fast cleanly without CPU thread lockups?",
    "shortAnswer": "Keep outer `GridSearchCV(..., n_jobs=-1)` parallelized and inner `RandomForestClassifier(..., n_jobs=1)` (`prevents nested oversubscription contention!`).",
    "explanation": "Clean multiprocessing hygiene.",
    "hint": "Parallelize outer OR inner, not both.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q20",
    "question": "When forecasting 1-day ahead energy demand, your model achieves `R² = 0.96`, yet **`MASE (MAE / MAE_persistence) = 1.05`**. Should it replace simple `ŷ_t = y_{t-1}`?",
    "shortAnswer": "**NO (`MASE > 1.0`)!** `1.05` means guessing yesterday's exact load outperforms your ML model cleanly (`high R² was strictly lag autocorrelation illusion!`).",
    "explanation": "Persistence check stops useless complex time-series releases cleanly.",
    "hint": "`MASE > 1` loses to persistence!",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q21",
    "question": "If `RandomizedSearchCV(..., scoring=['f1', 'roc_auc'], refit='roc_auc')` completes, which metric selected `.best_estimator_`?",
    "shortAnswer": "**`'roc_auc'`** (`while still recording both F1 & AUC neatly inside cv_results_!`).",
    "explanation": "`refit=<metric>` designates exact champion-picking rule.",
    "hint": "`refit` controls champion pick.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q22",
    "question": "Why check **`clf.classes_`** right before calling `roc_auc_score(y_test, clf.predict_proba(X_test)[:, 1])` when classes are strings `['Fail', 'Pass']` or `['Default', 'Paid']`?",
    "shortAnswer": "Alphabetical sorting places `'Default'` at index **`0`** and `'Paid'` at index **`1`**—passing `[:, 1]` unknowingly scores `'Paid'` instead of `'Default'` unless verified cleanly!",
    "explanation": "Always verify target label order explicitly.",
    "hint": "Alphabetical ordering flips targets!",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q23",
    "question": "When **`p_val` between Model A (`88.0%`) and Model B (`88.4%`)** equals `0.002` ONLY because `N_test = 1,000,000`, yet Model B takes `30x` cloud GPU budget, why still keep Model A?",
    "shortAnswer": "`p < 0.05` proves **statistical detectability** at 1M rows, NOT **practical business ROI** (`0.4%` gain fails cost-benefit SLA!).",
    "explanation": "Always pair statistical tests with practical business thresholds.",
    "hint": "Statistical != Practical value.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q24",
    "question": "Spot the 1-line fix: `X_tr, y_tr, X_te, y_te` split cleanly, `scaler.fit_transform(X_all)` ran above split!",
    "shortAnswer": "Move `StandardScaler()` strictly INSIDE **`Pipeline([('scaler', StandardScaler()), ('clf', ...)])`** fitted AFTER splitting (`zero data leakage!`).",
    "explanation": "Foundational Pipeline airlock.",
    "hint": "Move scaler inside `Pipeline`.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "mc-t12-q25",
    "question": "Core capstone takeaway across all Segment 5 Practice Problems?",
    "shortAnswer": "Build Baselines first -> Align Metrics (`PR-AUC / F_beta / WAPE / RMSE+MAE`) -> Tune via `Pipeline` + Log-Random/Grid CV -> Audit Calibration, Worst OOF Errors & Slices -> Break ties via `1-SE` & SLAs -> Certify ONCE on sealed `X_test`!",
    "explanation": "End-to-end master workflow of reliable ML engineering.",
    "hint": "Complete Segment 5 synthesis.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  }
];
