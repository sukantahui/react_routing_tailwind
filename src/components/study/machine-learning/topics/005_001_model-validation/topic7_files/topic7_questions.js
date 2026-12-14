export const questions = [
  {
    "id": "mv-t7-q1",
    "question": "Summarize the top 4 concrete limitations of standard random K-Fold CV.",
    "shortAnswer": "1) `K`-times compute cost; 2) Leaks future data on time-series; 3) Leaks shared identities on grouped records; 4) Cannot detect upstream target leakage or future domain shift.",
    "explanation": "Important checklist before trusting any CV readout.",
    "hint": "Cost, time, groups, drift.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q2",
    "question": "Why does random `KFold(5, shuffle=True)` invalidate sequential time-series forecasting validation?",
    "shortAnswer": "Places tomorrow's autocorrelated outcomes inside Train folds while validating yesterday—creating unrealistic bidirectional interpolation (`Look-Ahead Leakage`).",
    "explanation": "Production inference only sees past data!",
    "hint": "Future leaks backward.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q3",
    "question": "Which replacement splitter enforces strict chronological order (`Past -> Future`)?",
    "shortAnswer": "`TimeSeriesSplit` (or Expanding / Sliding Walk-Forward window with optional gap buffer!).",
    "explanation": "Every validation fold strictly follows all training rows in time.",
    "hint": "`TimeSeriesSplit`.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q4",
    "question": "When forecasting `7 days ahead` with auto-regressive lag features, why add a `gap` parameter in `TimeSeriesSplit(gap=7)`?",
    "shortAnswer": "Prevents overlapping multi-day target windows near the train-val boundary from sharing target information across boundary lines!",
    "explanation": "Purged / embargoed temporal splits protect lagged finance/demand series.",
    "hint": "Embargo overlapping lag windows.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q5",
    "question": "How does `Group Leakage` ruin plain `StratifiedKFold` on patient diagnostic datasets?",
    "shortAnswer": "If 5 scans per patient scatter across folds, the classifier memorizes patient background/scanner identity instead of clinical pathology!",
    "explanation": "Use `GroupKFold` / `StratifiedGroupKFold`.",
    "hint": "Keep shared IDs unified.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q6",
    "question": "Why can spatial/geographical coordinates (`pixel pixels` or neighboring houses) cause CV illusions similar to Time-Series?",
    "shortAnswer": "Neighboring pixels/homes share local spatial correlation—testing 10 meters away cheats via proximity! Use Spatial Block CV.",
    "explanation": "Block spatial clusters together.",
    "hint": "Spatial autocorrelation.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q7",
    "question": "Why skip 10-Fold CV when training large Vision Transformers or LLMs on 5M samples?",
    "shortAnswer": "10x training runtime costs days/thousands in GPU billing, while a clean single `1%` dev slice (`50,000` samples) already gives razor-tight uncertainty!",
    "explanation": "At million-scale, holdout variance shrinks cleanly without `K=10`.",
    "hint": "Massive N prefers clean holdout.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q8",
    "question": "Wait: even with zero leaks inside folds, how can `GridSearchCV` subtly overfit CV partitions?",
    "shortAnswer": "Searching 500 hyperparameter combos picks whichever combo rode random fold fluctuations best (`multiple testing`). Confirm on locked outer `X_test` or Nested CV!",
    "explanation": "More search combos = higher selection variance.",
    "hint": "Large grids overfit CV slightly.",
    "level": "Basic",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q9",
    "question": "Explain why variance estimates `Std_CV / sqrt(K)` slightly underestimate true cross-validation variance.",
    "shortAnswer": "Because `(K-1)/K` of training samples repeat identically across folds (`e.g. 75% overlap in 5-Fold`), fold scores correlate positively rather than being independent!",
    "explanation": "Reason Nadeau-Bengio corrected t-tests exist.",
    "hint": "Overlapping train sets correlate.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q10",
    "question": "Does K-Fold CV protect against **Upstream Data Leakage** (`a column already leaked inside the raw CSV`)?",
    "shortAnswer": "NO! All K folds train & evaluate on that same leaky column cleanly, producing deceptive 99% CV parity across all folds!",
    "explanation": "Always audit business timestamps per column beforehand.",
    "hint": "Garbage-in leaks all folds.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q11",
    "question": "Does CV detect **Covariate Shift / Concept Drift** expected 6 months after deployment?",
    "shortAnswer": "No—random K-Fold mixes dates across the year homogeneously, hiding gradual degradation unless you evaluate a **final out-of-time recent quarter Test set**!",
    "explanation": "Check chronological stability alongside shuffled CV.",
    "hint": "Mixes out drift clues.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q12",
    "question": "What limitation happens if you compute `K=10` Stratified CV when the minority class has only 6 total rows?",
    "shortAnswer": "At least 4 validation folds contain ZERO minority positives, breaking `roc_auc_score` (`Undefined with 1 class`) and invalidating fold precision/recall!",
    "explanation": "Lower `K` (`<= minority count`) or pool OOF predictions carefully.",
    "hint": "Zero-positive fold crashes AUC.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q13",
    "question": "Why can `LeaveOneOut` (`K=N`) give weirdly HIGH variance despite training on `N-1` rows?",
    "shortAnswer": "Test sets of size `1` fluctuate wildly per single point while `N` models barely change (`max overlap`), magnifying estimator variance!",
    "explanation": "Surprisingly `K=5/10` beats `LOOCV` on variance!",
    "hint": "Correlated LOO keeps variance high.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q14",
    "question": "What happens if an imbalanced pipeline applies `SMOTE()` **before** `KFold()` to 'speed up code'?",
    "shortAnswer": "Synthetic interpolated duplicates cross between Train and Val folds, creating catastrophic leakage (`near 100% fake Recall`).",
    "explanation": "Keep resampling INSIDE `imblearn.pipeline.Pipeline`.",
    "hint": "Never resample before splitting.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q15",
    "question": "On tiny noisy datasets (`N = 45`), why might ALL 5 folds show wide `±15%` swings?",
    "shortAnswer": "Each validation fold contains merely `9` points—one single misclassified sample shifts fold accuracy by `11.1%`! Use `RepeatedStratifiedKFold` or LOOCV thoughtfully.",
    "explanation": "Tiny fold denominator inflates quantization jumps.",
    "hint": "9 rows = 11% jump per error.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q16",
    "question": "When building streaming online models or reinforcement policies, why isn't static K-Fold enough?",
    "shortAnswer": "Policy actions alter subsequent future data distributions (`feedback loops`); requires chronological replay & A/B rollout.",
    "explanation": "Static offline splits ignore non-stationary feedback.",
    "hint": "Feedback shifts distribution.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q17",
    "question": "How does `Multi-label / Rare Stratified` classification struggle in plain `StratifiedKFold`?",
    "shortAnswer": "Standard `StratifiedKFold` only handles single-column 1D targets (`not 2D indicator matrices`), requiring `MultilabelStratifiedKFold`.",
    "explanation": "Standard sklearn fails on sparse multi-label combinations.",
    "hint": "1D `y` constraint.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q18",
    "question": "Can cross-validation be misleading when class threshold `0.5` is NOT constant across differently scaled fold predictions?",
    "shortAnswer": "Mostly fine for calibrated models, yet pooling raw uncalibrated margins (`like raw SVM distance`) across folds in `cross_val_predict` can shift scales!",
    "explanation": "Standardize transforms consistently inside Pipeline.",
    "hint": "Watch uncalibrated margin pooling.",
    "level": "Intermediate",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q19",
    "question": "What runtime shortcut mitigates CV cost during big hyperparameter exploration?",
    "shortAnswer": "Run coarse screening via `HalvingGridSearchCV` / `RandomizedSearchCV` (`n_iter=25`, `cv=3`) before validating finalists at `cv=5`!",
    "explanation": "Cuts compute by 5x–15x with virtually identical winners.",
    "hint": "Halving / Random search first.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q20",
    "question": "If your `Pipeline` includes global word embedding downloads or heavy GPU featurization per fold, what engineering limitation appears?",
    "shortAnswer": "Naive CV repeats heavy unchanging frozen feature extraction `K` times! Pre-cache *strictly stateless* frozen embeddings (`e.g. pretrained BERT`) before CV if non-fitted.",
    "explanation": "Stateless row-by-row transforms don't leak across folds (`unlike TF-IDF which fits vocab!`).",
    "hint": "Separate stateless vs stateful transforms.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q21",
    "question": "Wait: is caching `TfidfVectorizer` BEFORE CV allowed cleanly?",
    "shortAnswer": "Strictly NO if you want zero vocabulary/IDF leakage (`IDF depends across document counts!`)—keep fitted vocabulary inside `Pipeline`.",
    "explanation": "IDF statistics are dataset-level parameters!",
    "hint": "IDF belongs inside fold.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q22",
    "question": "What limitation hurts single `ROC-AUC` averaging across small imbalanced folds?",
    "shortAnswer": "Averaging fold AUCs with only 2–3 positives each carries quantized steps (`only 6 pairs!`); pooling OOF probabilities or raising `n_splits` carefully helps.",
    "explanation": "Audit minority count per fold first.",
    "hint": "Small positive counts quantize AUC.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q23",
    "question": "Why keep an Out-Of-Time (`OOT`) test set (`last 2 months`) EVEN IF your primary model uses shuffled 5-Fold CV on historical data?",
    "shortAnswer": "Shuffled CV checks statistical model noise, while OOT catches real-world temporal drift and broken assumptions simultaneously!",
    "explanation": "Best industrial validation combination.",
    "hint": "Dual CV + OOT audit.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q24",
    "question": "When does CV fail completely to pick a better model?",
    "shortAnswer": "When the training & validation evaluation metric misaligns with business loss (`optimizing Accuracy on 1% fraud instead of Recall/PR-AUC`)!",
    "explanation": "Garbage metric -> wrong CV winner.",
    "hint": "Align scoring metric first.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  },
  {
    "id": "mv-t7-q25",
    "question": "One-line takeaway on CV Limitations?",
    "shortAnswer": "Verify i.i.d. assumptions (`Time -> TimeSeriesSplit`, `Entities -> GroupKFold`), budget `K`-fold compute cleanly, and audit upstream CSV columns for leaks!",
    "explanation": "Mature validation awareness.",
    "hint": "Respect time, groups, cost, leaks.",
    "level": "Advanced",
    "codeExample": "# Limitations of Cross-Validation"
  }
];
