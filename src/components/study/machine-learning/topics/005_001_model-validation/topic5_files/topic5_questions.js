export const questions = [
  {
    "id": "mv-t5-q1",
    "question": "Outline the exact 4 steps of K-Fold Cross-Validation.",
    "shortAnswer": "1) Split pool into K partitions; 2) For each fold k=1..K fit on remaining K-1 folds; 3) Validate strictly on fold k; 4) Report mean ± std of K scores.",
    "explanation": "Deterministic rotation ensuring 100% validation coverage.",
    "hint": "Split -> Loop K -> Score -> Average.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q2",
    "question": "Why are `K = 5` and `K = 10` far more common than `K = 2`?",
    "shortAnswer": "`K = 2` trains each fold on just 50% of data (`strong pessimistic bias`); `K=5/10` trains on `80%–90%` while staying computationally crisp.",
    "explanation": "Balances training fidelity against runtime.",
    "hint": "50% is too starved.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q3",
    "question": "Compare `K=5` vs `K=10` in runtime and training fraction per fold.",
    "shortAnswer": "`K=5`: 80% train/fold & 5 fits; `K=10`: 90% train/fold & 2x slower compute (10 fits).",
    "explanation": "Prefer `K=5` for heavy pipelines or grids; `K=10` for modest samples.",
    "hint": "80% @ 5x vs 90% @ 10x.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q4",
    "question": "What fatal flaw hits plain `KFold(5, shuffle=False)` on data sorted by `y`?",
    "shortAnswer": "Early folds hold 100% class `0` and trailing folds hold 100% class `1`—rendering predictions nonsensical and crashing metrics!",
    "explanation": "Always enable `shuffle=True` or `StratifiedKFold`.",
    "hint": "Homogeneous sorted folds fail.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q5",
    "question": "What does `StratifiedKFold` guarantee that plain `KFold` does not?",
    "shortAnswer": "Preserves exact target class percentages evenly inside every single fold.",
    "explanation": "Essential whenever minority labels fall below ~25%.",
    "hint": "Balanced classes per fold.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q6",
    "question": "When can `StratifiedKFold` fail dangerously despite perfect class balance?",
    "shortAnswer": "When multiple rows share an entity ID (`patient`, `device`, `document`)—putting the same patient into both Train and Validation!",
    "explanation": "Use `StratifiedGroupKFold` instead.",
    "hint": "Entity repetition bypasses stratification.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q7",
    "question": "Describe `Leave-One-Out Cross-Validation (LOOCV)` as a boundary case of K-Fold.",
    "shortAnswer": "Sets `K = N`, training on `N - 1` rows and testing the single leftover row `N` times.",
    "explanation": "Practical only for tiny `N < 35` or closed-form Hat-matrix Ridge shortcuts.",
    "hint": "`K = N` extreme.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q8",
    "question": "Why can LOOCV exhibit HIGHER variance than 10-Fold CV on non-smooth estimators like trees/KNN?",
    "shortAnswer": "Each pair of LOOCV training sets shares `N-2` identical points—making fold test errors heavily correlated across iterations!",
    "explanation": "Positive covariance between folds stops variance averaging cleanly.",
    "hint": "Correlated overlap leaves high variance.",
    "level": "Basic",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q9",
    "question": "What constraint binds maximum `K` under `StratifiedKFold`?",
    "shortAnswer": "`K <= count(smallest class)`—cannot split 3 positives evenly across 5 folds!",
    "explanation": "Lower `K` (`or oversample cautiously only INSIDE training folds`).",
    "hint": "Can't exceed minority count.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q10",
    "question": "What is `RepeatedKFold(n_splits=5, n_repeats=4)`?",
    "shortAnswer": "Executes 5-Fold CV 4 independent times with fresh random shuffles (`20 fits`), shrinking split-boundary noise.",
    "explanation": "Ideal for small `< 500` tabular benchmarks.",
    "hint": "Multi-shuffle averaging.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q11",
    "question": "In regression (continuous target `y`), why isn't standard `StratifiedKFold` directly supported?",
    "shortAnswer": "`StratifiedKFold` expects discrete classes; for skewed targets (`e.g. house prices`), use standard `KFold` or stratified quantile-binned targets!",
    "explanation": "Binning continuous `y` into deciles achieves pseudo-stratified regression CV.",
    "hint": "Quantile bin for skewed targets.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q12",
    "question": "If `N = 103` rows and `K = 5`, how are fold sizes divided cleanly?",
    "shortAnswer": "Three folds receive `21` rows and two folds receive `20` rows (`21+21+21+20+20 = 103`)—zero rows discarded.",
    "explanation": "`np.array_split` distributes remainder across leading folds.",
    "hint": "Zero dropped samples.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q13",
    "question": "How does `Leave-P-Out` differ from `LOOCV`?",
    "shortAnswer": "Evaluates ALL combinatorial subsets of size `p` (`n choose p`), exploding combinatorially beyond trivial `N`.",
    "explanation": "Rarely used outside theoretical combinatorics.",
    "hint": "Combinatorial explosion.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q14",
    "question": "What does `PredefinedSplit` in scikit-learn let engineers run?",
    "shortAnswer": "Forces custom exact deterministic fold assignments (`e.g. holdout flag = 0 or -1`) through `GridSearchCV`'s API seamlessly.",
    "explanation": "Bridges custom Val splits with sklearn grids.",
    "hint": "Fixed custom split adapter.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q15",
    "question": "Why MUST random seeds (`random_state=42`) be passed alongside `shuffle=True` in `KFold`?",
    "shortAnswer": "Shuffled folds stay reproducible across commits when comparing Model A vs Model B cleanly.",
    "explanation": "Deterministic reproducible fold assignments.",
    "hint": "Pin shuffle seed.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q16",
    "question": "Does `KFold(shuffle=True)` break autocorrelation if data consists of hourly weather readings?",
    "shortAnswer": "YES—random shuffling lets future 4 PM readings sit in Train while predicting 3 PM (`leakage!`). Use `TimeSeriesSplit` instead.",
    "explanation": "Temporal autocorrelation forbids shuffling.",
    "hint": "Never shuffle time-series.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q17",
    "question": "What fast linear algebra formula computes exact Ridge LOOCV without running `N` loops?",
    "shortAnswer": "`PRESS` formula using hat matrix diagonal `H_ii`: `mean(((y_i - y_hat_i) / (1 - H_ii))^2)`.",
    "explanation": "Classic fast shortcut unique to linear least squares/ridge.",
    "hint": "Hat-matrix shortcut.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q18",
    "question": "Wait: how many times does every training observation serve as part of a TRAINING fold during 5-Fold CV?",
    "shortAnswer": "`K - 1 = 4` times (and strictly **1** time in a Validation fold).",
    "explanation": "Symmetric participation across all K runs.",
    "hint": "Trained 4x, validated 1x.",
    "level": "Intermediate",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q19",
    "question": "On a 1,000,000-row dataset, why run `K=3` or single holdout instead of `K=10`?",
    "shortAnswer": "Because at 1M rows, 100k validation rows already carry tiny `<0.2%` error bars while `K=10` wastes huge CPU/GPU cycles unnecessarily.",
    "explanation": "Statistical precision scales by absolute `N_val`, not fold count alone.",
    "hint": "Save compute at million-scale.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q20",
    "question": "What warning does sklearn raise if a class holds fewer members than `n_splits` in `StratifiedKFold`?",
    "shortAnswer": "`The least populated class in y has only <m> members, which is less than n_splits=<K>`.",
    "explanation": "Prompts reducing `K` or merging rare ultra-tiny classes.",
    "hint": "Check minority floor warning.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q21",
    "question": "In `GroupKFold`, does scikit-learn currently support `shuffle=True` cleanly without `StratifiedGroupKFold`?",
    "shortAnswer": "Classic deterministic `GroupKFold` balances group totals monotonically without shuffling; `StratifiedGroupKFold(..., shuffle=True)` adds both class balance & shuffling cleanly!",
    "explanation": "Great modern sklearn improvement (`>= 1.1`).",
    "hint": "`StratifiedGroupKFold` handles both!",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q22",
    "question": "If an ensemble averages predictions of the 5 trained fold pipelines during inference (`5-fold bag`), what hidden bonus occurs?",
    "shortAnswer": "Test variance actually shrinks slightly via bagging the 5 fold estimators while training cost stays `0` extra!",
    "explanation": "Popular Kaggle / production deployment trick when 5x latency is acceptable.",
    "hint": "5-fold inference bagging.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q23",
    "question": "Why avoid mixing metrics (`Fold 1 F1, Fold 2 Accuracy`) or skipping empty folds silently?",
    "shortAnswer": "Aggregating heterogeneous metrics destroys comparability; inspect warnings and score uniformly.",
    "explanation": "Uniform fold scoring is essential.",
    "hint": "Keep metrics identical across folds.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q24",
    "question": "When tuning via `GridSearchCV(estimator, grid, cv=StratifiedKFold(5))`, are ALL grid combinations judged on the EXACT same 5 folds?",
    "shortAnswer": "Yes—when deterministic seed / splitter object is supplied, every candidate compares apples-to-apples over identical 5 folds!",
    "explanation": "Eliminates inter-model fold variance.",
    "hint": "Shared CV partitions.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  },
  {
    "id": "mv-t5-q25",
    "question": "Best quick rule for picking K-Fold config?",
    "shortAnswer": "`StratifiedKFold(5, shuffle=True)` for classification; `KFold(5, shuffle=True)` for IID regression; `GroupKFold` for entities; `TimeSeriesSplit` for sequences.",
    "explanation": "Complete practical CV selector table.",
    "hint": "Match splitter to data structure.",
    "level": "Advanced",
    "codeExample": "# K-Fold Cross-Validation"
  }
];
