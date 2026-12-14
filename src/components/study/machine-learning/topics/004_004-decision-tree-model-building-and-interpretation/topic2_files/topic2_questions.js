export const questions = [
  {
    "id": "dtp-t2-q1",
    "question": "What arguments and shapes does `dt.fit(X, y)` expect strictly?",
    "shortAnswer": "2D numeric array `X` (`shape (N, d)`) and 1D target `y` (`shape (N,)`) — passing 1D `X` raises `ValueError`.",
    "explanation": "Reshape single-feature arrays via `.reshape(-1, 1)`.",
    "hint": "2D features, 1D labels.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q2",
    "question": "What happens if you call `.predict()` on a `DecisionTreeClassifier` BEFORE calling `.fit()`?",
    "shortAnswer": "Raises scikit-learn `NotFittedError`.",
    "explanation": "No `tree_` structure exists yet.",
    "hint": "Must fit before predicting.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q3",
    "question": "Explain scikit-learn's trailing underscore (`_`) attribute naming rule cleanly.",
    "shortAnswer": "Config options (`max_depth`) lack underscores; learned attributes populated ONLY during `.fit()` (`classes_`, `tree_`, `feature_importances_`) end with `_`!",
    "explanation": "Instant distinction between knobs vs learned artifacts.",
    "hint": "Trailing `_` = learned.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q4",
    "question": "Why pin `random_state` inside `DecisionTreeClassifier(random_state=42)` even with deterministic `splitter='best'`?",
    "shortAnswer": "Breaks exact floating-point impurity-gain ties deterministically (`instead of drifting across node tie permutations`).",
    "explanation": "Essential for exact reproducibility.",
    "hint": "Deterministic tie-break.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q5",
    "question": "What happens if you call `dt.fit(X2, y2)` on an ALREADY-fitted tree `dt`?",
    "shortAnswer": "Overwrites previous `tree_` completely (`batch fit from scratch—never appends incrementally`).",
    "explanation": "Reason you must never call `.fit()` on `X_test`!",
    "hint": "Resets completely.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q6",
    "question": "How does `class_weight='balanced'` compute sample weights inside `.fit()`?",
    "shortAnswer": "Assigns weight `w_c = N / (C · N_c)` inversely proportional to each class's frequency.",
    "explanation": "Equalizes total impurity weight across classes!",
    "hint": "Rare class weighted higher.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q7",
    "question": "What attribute exposes exact learned target labels and column order of `predict_proba`?",
    "shortAnswer": "`dt.classes_`.",
    "explanation": "Always verify which column corresponds to positive target `1` or `'PASS'`.",
    "hint": "`dt.classes_`.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q8",
    "question": "How do `max_depth=3` and `ccp_alpha=0.01` execute inside `.fit()`?",
    "shortAnswer": "First builds full recursive tree subject to `max_depth=3`, THEN prunes weak bottom subtrees cleanly up to `ccp_alpha=0.01` before returning!",
    "explanation": "Integrated pre + post regularization inside single `.fit()`.",
    "hint": "Grow then trim.",
    "level": "Basic",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q9",
    "question": "Which fitted getters inspect realized tree height and leaf count?",
    "shortAnswer": "`dt.get_depth()` and `dt.get_n_leaves()`.",
    "explanation": "Verify whether tree hit full depth ceiling or halted shallower cleanly.",
    "hint": "`get_depth()`, `get_n_leaves()`.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q10",
    "question": "What attribute stores the low-level underlying Cython binary node arrays (`children_left`, `feature`, `threshold`, `value`)?",
    "shortAnswer": "`dt.tree_`.",
    "explanation": "Powers custom exporters & graph serializers cleanly.",
    "hint": "`dt.tree_`.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q11",
    "question": "Compare `splitter='best'` vs `splitter='random'` inside `.fit()`.",
    "shortAnswer": "`'best'` evaluates all candidate thresholds (`optimal single tree`); `'random'` draws 1 random cut per column (`faster, adds variance diversity for ExtraTrees`).",
    "explanation": "Use `'best'` for standalone single trees.",
    "hint": "All cuts vs 1 random cut.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q12",
    "question": "Why pass `DataFrame` columns explicitly rather than anonymous stripped arrays when fitting readable models?",
    "shortAnswer": "Sklearn preserves `dt.feature_names_in_` cleanly, validating feature mismatches later & enriching `export_text()` cleanly!",
    "explanation": "Catches mismatched test columns immediately.",
    "hint": "Named features guard schema.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q13",
    "question": "What happens if `X` and `y` contain mismatched row lengths (`100` rows vs `98` labels) during `.fit()`?",
    "shortAnswer": "Raises `ValueError: Found input variables with inconsistent numbers of samples`.",
    "explanation": "Strict 1-to-1 row alignment check.",
    "hint": "Row counts must match.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q14",
    "question": "Can `sample_weight` array be passed straight into `dt.fit(X, y, sample_weight=weights)`?",
    "shortAnswer": "Yes—supports per-transaction Rupee stakes (`prioritizing high-value fraud errors heavier inside Gini sums`).",
    "explanation": "Custom observation importance.",
    "hint": "Per-row stake weighting.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q15",
    "question": "Does calling `.fit()` return the model `self` allowing method chaining like `dt = DecisionTreeClassifier().fit(X, y)`?",
    "shortAnswer": "Yes—all scikit-learn estimators follow `fit() -> returns self` convention.",
    "explanation": "Concise one-line fitting pattern cleanly.",
    "hint": "Returns `self`.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q16",
    "question": "What warning appears if `dt.fit()` runs cleanly on Pandas `X_train` with named columns, and later you call `.predict()` passing raw NumPy array without names?",
    "shortAnswer": "`UserWarning: X does not have valid feature names, but DecisionTreeClassifier was fitted with feature names` — pass matching DataFrame cleanly!",
    "explanation": "Consistent input containers keep logs clean.",
    "hint": "Match DataFrame input at predict.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q17",
    "question": "If `X_train` holds `N = 10` rows and `min_samples_split = 20`, what does `.fit()` build?",
    "shortAnswer": "Single 1-node Root Leaf predicting majority vote (`dt.get_depth() == 0, get_n_leaves() == 1`).",
    "explanation": "Halts immediately cleanly before splitting.",
    "hint": "Insufficient rows -> Depth 0 leaf.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q18",
    "question": "Can `.fit()` run cleanly in parallel across multiple CPU cores for a SINGLE standalone `DecisionTreeClassifier`?",
    "shortAnswer": "No—`DecisionTreeClassifier` has NO `n_jobs` parameter (`runs single-threaded very fast already`), unlike multi-tree `RandomForestClassifier(n_jobs=-1)`!",
    "explanation": "Parallelism happens across ensemble trees cleanly.",
    "hint": "1 tree single-thread; Forest parallel.",
    "level": "Intermediate",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q19",
    "question": "Does setting `max_features=2` inside single `DecisionTreeClassifier.fit()` usually help or hurt a standalone tree?",
    "shortAnswer": "Usually **hurts** standalone accuracy (`skips strongest Root features randomly!`); reserve `max_features` primarily for **Random Forests** (`averaging 100+ diverse trees`).",
    "explanation": "Keep `max_features=None` on standalone single trees!",
    "hint": "Standalone needs all features (`None`).",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q20",
    "question": "Great insight! Repeat why `max_features='sqrt'` helps Forests yet hurts standalone single trees:",
    "shortAnswer": "A single tree needs the absolute best Root split cleanly, whereas Forests sacrifice individual tree perfection deliberately to de-correlate 100 trees before voting!",
    "explanation": "Key hyperparameter difference single vs forest.",
    "hint": "Best single vs diverse ensemble.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q21",
    "question": "How do you inspect exact node count in `dt.tree_`?",
    "shortAnswer": "`dt.tree_.node_count` (`verify equal to 2 * dt.get_n_leaves() - 1`!).",
    "explanation": "Checks graph completeness cleanly.",
    "hint": "`tree_.node_count`.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q22",
    "question": "What error throws if `y` passed to `DecisionTreeClassifier.fit` holds continuous floating measurements `[42.13, 45.81, 49.02]`?",
    "shortAnswer": "`ValueError: Unknown label type: continuous` (`switch to DecisionTreeRegressor`!).",
    "explanation": "Guards against using Regressor tasks in Classifiers.",
    "hint": "Continuous y rejected by Classifier.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q23",
    "question": "When tuning via `GridSearchCV`, why optimize `'roc_auc'` or `'f1'` (`scoring='f1'`) rather than default `'accuracy'` on skewed targets?",
    "shortAnswer": "Accuracy blindly rewards ignoring 5% positives; optimizing `'f1'` / `'roc_auc'` tunes depths catching rare events!",
    "explanation": "Align grid scoring with real goal.",
    "hint": "Metric drives tuned complexity.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q24",
    "question": "Wait: if you fit on `X_train` with zero pruning and `dt.get_depth()` returns `18`, should you deploy immediately?",
    "shortAnswer": "Check Validation accuracy vs pruned depths (`2..6`) first—18-level single trees almost always overfit badly!",
    "explanation": "Inspect depth before deploying.",
    "hint": "Audit depth & generalization.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  },
  {
    "id": "dtp-t2-q25",
    "question": "Summary of Decision Tree Model Fitting?",
    "shortAnswer": "Instantiate constrained CART (`max_depth, min_samples_leaf, random_state`), pass 2D `X_train` + `y_train` to `.fit()`, inspect `classes_, get_depth(), get_n_leaves()` cleanly!",
    "explanation": "Clean mastery of fitting lifecycle.",
    "hint": "Constrain -> Fit -> Inspect `_`.",
    "level": "Advanced",
    "codeExample": "# Model Fitting"
  }
];
