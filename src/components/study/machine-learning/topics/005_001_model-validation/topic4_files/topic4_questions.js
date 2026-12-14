export const questions = [
  {
    "id": "mv-t4-q1",
    "question": "What core flaw of single holdout validation motivated Cross-Validation?",
    "shortAnswer": "High evaluation variance to random split luck on modest datasets, plus sacrificing 20%–30% of labeled data from training.",
    "explanation": "CV turns every row into both learner and tester safely.",
    "hint": "Tame split lottery luck.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q2",
    "question": "Explain 'Out-of-Fold (OOF) prediction' concisely.",
    "shortAnswer": "A prediction generated for row `i` strictly by the fold model whose training set excluded row `i`.",
    "explanation": "Gives 100% leak-free predictions across the entire dataset.",
    "hint": "Predicted strictly unseen.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q3",
    "question": "Why does `cross_val_score` fit `K` separate fresh clones rather than updating 1 estimator cumulatively across folds?",
    "shortAnswer": "Updating the same instance would memorize validation folds across iterations, ruining out-of-sample independence!",
    "explanation": "Fresh model reset per fold is mandatory.",
    "hint": "Zero carryover state.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q4",
    "question": "How does `Pipeline` protect Cross-Validation integrity cleanly?",
    "shortAnswer": "Ensures `.fit()` of imputers/scalers/encoders executes ONLY on the `(K-1)` active training folds during each CV split.",
    "explanation": "Eliminates preprocessing leakage automatically.",
    "hint": "Fold-isolated transforms.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q5",
    "question": "Why still keep a sealed `X_test` outside of Cross-Validation when running `GridSearchCV`?",
    "shortAnswer": "Trying 100 grid settings selects the best noisy CV winner; an outer sealed `X_test` confirms zero search overfitting!",
    "explanation": "Separates tuning CV from final unbiased testing.",
    "hint": "CV tunes; Test certifies.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q6",
    "question": "What two summary statistics should ALWAYS accompany CV results?",
    "shortAnswer": "Mean validation score AND fold Standard Deviation (`e.g. 88.4% ± 2.1%`).",
    "explanation": "Average without spread hides fold instability.",
    "hint": "Always report Mean ± Std.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q7",
    "question": "How does Nested Cross-Validation work vs flat GridSearchCV?",
    "shortAnswer": "Inner loop tunes hyperparameters inside each Outer CV fold, while Outer loop estimates unbiased test performance cleanly.",
    "explanation": "Replaces fixed outer Test holdout cleanly on tiny datasets (`N < 300`).",
    "hint": "CV inside CV.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q8",
    "question": "Can Cross-Validation select which features to engineer, then report accuracy on the SAME CV loop?",
    "shortAnswer": "No—repeated manual tweaking driven by CV feedback gradually overfits the CV partitions too unless verified on sealed Test.",
    "explanation": "Watch out for human-in-the-loop CV overfitting.",
    "hint": "Don't endlessly over-tune CV.",
    "level": "Basic",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q9",
    "question": "Why does `cross_val_predict` differ subtly from `cross_val_score`?",
    "shortAnswer": "`cross_val_score` averages K per-fold scores cleanly; `cross_val_predict` stitches OOF predictions across all rows into one array for confusion/threshold work.",
    "explanation": "Watch metric aggregation subtlety (`pooling vs averaging`).",
    "hint": "Per-fold scores vs OOF vector.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q10",
    "question": "When pooling OOF predictions from `cross_val_predict`, which metric calculation works best: `precision_recall_curve` on pooled OOF or per-fold?",
    "shortAnswer": "Pooled OOF gives a smooth continuous ROC/PR curve across all N samples (as long as fold thresholds/scales stay comparable).",
    "explanation": "Widely used for cutoff selection and stacking.",
    "hint": "Smooth whole-dataset OOF curve.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q11",
    "question": "Explain the 1-Standard-Error Rule in Cross-Validation selection.",
    "shortAnswer": "Pick the simplest/most-regularized model whose CV score lies within `1 standard error` (`Std/sqrt(K)`) of the raw best CV score.",
    "explanation": "Avoids over-complex ties caused by chance fold fluctuations.",
    "hint": "Simple beats noise spikes.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q12",
    "question": "If `Fold 2` scores `54%` while Folds `1, 3, 4, 5` score `89%–92%`, what should an engineer do next?",
    "shortAnswer": "Inspect `Fold 2` samples immediately for corrupted outlier bursts, mislabeled batch blocks, or broken target stratification!",
    "explanation": "High variance across folds signals real data anomalies.",
    "hint": "Inspect the anomalous fold.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q13",
    "question": "What happens if `K = N` (Leave-One-Out CV) with an unstratified imbalanced binary dataset (`50% Pos / 50% Neg`) on majority baseline?",
    "shortAnswer": "Every single LOO training fold has `(N/2 - 1)` same class as the held-out point vs `N/2` opposite class—making a dumb majority classifier score **0% accuracy** cleanly!",
    "explanation": "Classic LOO anomaly trap!",
    "hint": "Majority vote gets 0% in even LOO!",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q14",
    "question": "Why is `RepeatedStratifiedKFold(n_splits=5, n_repeats=5)` valuable on small noisy clinical sets (`N=150`)?",
    "shortAnswer": "Averages across 5 independent random shuffles (25 total evaluations), smoothing split boundary jitter dramatically!",
    "explanation": "Stabilizes hyperparameter rankings cleanly.",
    "hint": "Multi-seed CV smoothing.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q15",
    "question": "Does shuffling inside `KFold(shuffle=True)` protect time-series stock prediction?",
    "shortAnswer": "NO! Shuffling time series leaks future prices into past training folds—use `TimeSeriesSplit` strictly.",
    "explanation": "Random shuffling breaks temporal causality.",
    "hint": "Never shuffle ordered time!",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q16",
    "question": "Why must `Pipeline` include `SMOTE` (`from imblearn.pipeline import Pipeline`) when oversampling skewed data under CV?",
    "shortAnswer": "Oversampling BEFORE CV leaks synthetic duplicates of validation rows into training folds, fabricating near-100% recall!",
    "explanation": "Oversample strictly inside each training split.",
    "hint": "Synthetic rows never enter Val.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q17",
    "question": "After `GridSearchCV.fit(X_train, y_train)` ends, what model sits at `grid.best_estimator_` by default (`refit=True`)?",
    "shortAnswer": "A single clean Pipeline refitted across **100% of `X_train, y_train`** using the top-ranked `best_params_`!",
    "explanation": "Ready for direct scoring against sealed `X_test`.",
    "hint": "Auto-refits winning recipe.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q18",
    "question": "How many model fits does `GridSearchCV` run for `12` hyperparameter configs under `5`-Fold CV (`refit=True`)?",
    "shortAnswer": "`(12 * 5) + 1 = 61` fits (`60 CV fits + 1 final refit`).",
    "explanation": "Verify compute cost beforehand on big grids!",
    "hint": "`grid_size * K + 1`.",
    "level": "Intermediate",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q19",
    "question": "Wait: if two algorithms score `86.4% ± 3.1%` vs `85.9% ± 1.2%`, which might a production risk team prefer?",
    "shortAnswer": "Often the `85.9% ± 1.2%` model—statistically tied mean with **2.5x lower fold variance**, guaranteeing steadier generalization!",
    "explanation": "Stability beats fragile tiny mean edge.",
    "hint": "Tight std signals dependability.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q20",
    "question": "Can Cross-Validation expose Data Leakage cleanly?",
    "shortAnswer": "Partially (`if leakage sits inside pipeline transforms`); however pre-existing column leaks (`like FuturePayment inside X_all`) still fool CV unless audited first!",
    "explanation": "CV checks overfitting/split stability, not semantic target leakage automatically.",
    "hint": "CV can't fix future columns.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q21",
    "question": "What does setting `n_jobs=-1` inside `cross_val_score` / `GridSearchCV` achieve?",
    "shortAnswer": "Distributes independent CV folds across all available CPU cores concurrently—cutting total CV wall-clock time roughly by CPU thread count!",
    "explanation": "Folds run embarrassingly parallel!",
    "hint": "Parallelize across CPU cores.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q22",
    "question": "Why prefer `StratifiedKFold` as the default CV splitter for classification tasks in scikit-learn?",
    "shortAnswer": "Preserves consistent class proportions across every single fold cleanly, avoiding zero-minority folds.",
    "explanation": "In fact `cross_val_score` picks `StratifiedKFold` automatically when given a classifier!",
    "hint": "Auto-stratifies classifiers.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q23",
    "question": "What happens if `X` and `y` sit sorted cleanly by label (`all 0s first, all 1s last`) and someone passes `KFold(5, shuffle=False)` directly?",
    "shortAnswer": "Folds hold pure homogeneous single classes (`Fold 1 all 0s`), crashing ROC-AUC or yielding 0% accuracy!",
    "explanation": "Always enable `shuffle=True` (with `random_state`) or `StratifiedKFold` on unsorted tables.",
    "hint": "Always shuffle sorted labels.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q24",
    "question": "Can Cross-Validation tune `LinearRegression()` weights directly?",
    "shortAnswer": "No—ordinary unregularized `LinearRegression` has zero hyperparameters to tune; CV simply estimates its unseen error `mean ± std`!",
    "explanation": "CV estimates risk & selects hyperparameters (`alpha`), while OLS/GD learns weights inside `.fit()`.",
    "hint": "CV picks recipe, `.fit()` picks weights.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  },
  {
    "id": "mv-t4-q25",
    "question": "One-line thesis of Cross-Validation?",
    "shortAnswer": "Rotate holdout folds systematically inside `Pipeline` so every observation validates fairly while yielding honest `Mean ± Std` bounds.",
    "explanation": "Gold-standard empirical validation backbone.",
    "hint": "Fair rotation + spread measure.",
    "level": "Advanced",
    "codeExample": "# Cross-Validation Concept"
  }
];
