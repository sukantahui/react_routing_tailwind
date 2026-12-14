export const questions = [
  {
    "id": "dtp-t0-q1",
    "question": "List the 5 core stages of building a production Decision Tree classifier.",
    "shortAnswer": "Clean/strip keys -> Stratified Train/Test split -> Impute/One-Hot inside Pipeline -> Fit depth/leaf-constrained tree -> Evaluate unseen test + inspect rules.",
    "explanation": "Structured leak-free ML discipline.",
    "hint": "Clean -> Split -> Pipeline -> Constrain -> Audit.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q2",
    "question": "Why skip `StandardScaler` when preparing pipelines strictly for Decision Trees?",
    "shortAnswer": "CART thresholds are affine rank-invariant, AND unscaled units keep exported tree diagrams directly human-readable in ₹/Age/%!",
    "explanation": "Zero math loss + huge readability gain.",
    "hint": "Keep native readable units.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q3",
    "question": "Why STILL wrap imputation & OneHotEncoder inside `sklearn.pipeline.Pipeline`?",
    "shortAnswer": "Locks `SimpleImputer` medians & `OneHotEncoder` categories purely to `X_train`, stopping test-set leakage cleanly!",
    "explanation": "Prevents mismatch bugs at production inference.",
    "hint": "Consistent train-only statistics.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q4",
    "question": "What breaks in `DecisionTreeClassifier` if `SimpleImputer` is omitted and `X_test` arrives with 1 `NaN` in older `sklearn < 1.3`?",
    "shortAnswer": "Throws `ValueError: Input X contains NaN` cleanly crashing scoring APIs unless imputed or version `>=1.3` handles missing directions.",
    "explanation": "Explicit imputation guarantees backwards compatibility & audit clarity.",
    "hint": "Always guard `NaN`.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q5",
    "question": "Why pass `handle_unknown='ignore'` to `OneHotEncoder` inside a tree pipeline?",
    "shortAnswer": "Ensures rare/new categorical strings unseen during training emit clean zero vectors instead of crashing production endpoints.",
    "explanation": "Safe deployment against evolving categories.",
    "hint": "Prevent unknown-category crash.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q6",
    "question": "What makes default `DecisionTreeClassifier()` risky as a production baseline?",
    "shortAnswer": "Defaults (`max_depth=None, min_samples_leaf=1`) grow pure memorized 1-row leaves overfitting noisy tabular datasets badly!",
    "explanation": "Constrain complexity right from baseline #1.",
    "hint": "Defaults grow unconstrained.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q7",
    "question": "Why set `stratify=y` during `train_test_split`?",
    "shortAnswer": "Preserves exact class balance ratios across Train & Test slices cleanly (`vital for 5%–15% minority outcomes`).",
    "explanation": "Prevents skewed evaluation luck.",
    "hint": "Balanced splits.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q8",
    "question": "How should `random_state` be handled in tree experiments?",
    "shortAnswer": "Pin integer `random_state=42` on BOTH `train_test_split` and `DecisionTreeClassifier` for deterministic CI & tie-breaks.",
    "explanation": "Exact reproducible builds.",
    "hint": "Pin every random seed.",
    "level": "Basic",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q9",
    "question": "When checking model health post-fit, which two structural getters immediately expose bloat?",
    "shortAnswer": "`dt.get_depth()` and `dt.get_n_leaves()` (`checking N_train / get_n_leaves()`).",
    "explanation": "Instant leaf-density audit.",
    "hint": "Depth & leaf counts.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q10",
    "question": "Why is `Feature Scaling` harmless if accidentally left inside a shared Pipeline comparing Logistic Regression vs Decision Tree?",
    "shortAnswer": "Trees simply produce identical splits on z-scored columns (`only sacrificing intuitive unit text labels unless inverse-transformed!`).",
    "explanation": "Functional harmlessness vs display loss.",
    "hint": "Accuracy ties, readability drops.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q11",
    "question": "How do we serialize a complete trained Tree Pipeline safely to disk?",
    "shortAnswer": "Use `joblib.dump(pipe, 'model.joblib')` so encoders + tree travel together as one atomic file!",
    "explanation": "Never save raw `dt` alone without its encoder.",
    "hint": "Bundle whole Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q12",
    "question": "Can `DecisionTreeClassifier` train on text review paragraphs directly without preprocessing?",
    "shortAnswer": "No—needs numeric transformation first (`TF-IDF` or domain length/keyword flags).",
    "explanation": "Expects dense/sparse numeric matrices.",
    "hint": "Vectorize text first.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q13",
    "question": "How do `max_depth=4` and `ccp_alpha=0.01` behave together inside one Pipeline?",
    "shortAnswer": "`max_depth=4` avoids slow deep branching while `ccp_alpha` trims noisy small bottom twigs below Depth 4.",
    "explanation": "Combined pre + post regularization.",
    "hint": "Coarse ceiling + fine trim.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q14",
    "question": "Why check Baseline `DummyClassifier(strategy='most_frequent')` right beside your built tree?",
    "shortAnswer": "Confirms the tree learned genuine predictive structure well above trivial constant-majority guessing!",
    "explanation": "Sanity check on imbalanced targets.",
    "hint": "Beat trivial majority.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q15",
    "question": "Which module contains `DecisionTreeClassifier` and `plot_tree` in scikit-learn?",
    "shortAnswer": "`sklearn.tree`.",
    "explanation": "Import cleanly alongside `sklearn.pipeline.Pipeline`.",
    "hint": "`from sklearn.tree import ...`.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q16",
    "question": "Should `CustomerID`, `Timestamp`, or `InvoiceNo` stay inside `X` during model building?",
    "shortAnswer": "Drop strictly beforehand—unique surrogate identifiers cause false memorization and noise splits.",
    "explanation": "Strip administrative metadata.",
    "hint": "Drop keys immediately.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q17",
    "question": "What triggers a Data Leakage disaster right during Problem Framing before coding?",
    "shortAnswer": "Accidentally including features collected AFTER the decision event (`e.g. LateFeeApplied` predicting `Default`!).",
    "explanation": "Time-travel target leakage.",
    "hint": "Predictors must precede event.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q18",
    "question": "Notice: why do bank risk teams often train BOTH a shallow `DecisionTree (max_depth=3)` AND a `RandomForest` during evaluation?",
    "shortAnswer": "Shallow tree delivers clear baseline rules & catches leaks; Random Forest benchmarks upper accuracy ceiling (`if gap stays <= 2%, ship crisp interpretable tree!`).",
    "explanation": "Practical accuracy-vs-simplicity trade check.",
    "hint": "Accuracy ceiling vs rule clarity.",
    "level": "Intermediate",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q19",
    "question": "What happens if an unseen test batch contains wrong column order when passed directly as raw NumPy array vs Pandas DataFrame?",
    "shortAnswer": "Passing mismatched positional columns corrupts predictions silently (`feature names mismatch`); use `DataFrame` + named `ColumnTransformer` columns cleanly!",
    "explanation": "Named column routing protects column shifts.",
    "hint": "Route by column name.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q20",
    "question": "Why compute Confusion Matrix alongside raw Accuracy right after fitting?",
    "shortAnswer": "Reveals asymmetric False Positives vs False Negatives (`crucial for loan defaults or disease missed cases`).",
    "explanation": "Breakdown beats single scalar accuracy.",
    "hint": "Inspect FP vs FN.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q21",
    "question": "Wait: how fast does `DecisionTreeClassifier.fit()` scale compared to `SVM(kernel='rbf')` on `100,000` tabular rows?",
    "shortAnswer": "Dramatically faster! `O(d · N log N)` runs in ~0.5–2s vs `O(N^2..N^3)` RBF SVM taking minutes/hours.",
    "explanation": "Tabular speed advantage.",
    "hint": "Scales nearly linearly.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q22",
    "question": "Can you inspect `dt.classes_` after `.fit()` to verify exact probability column ordering?",
    "shortAnswer": "YES—`dt.classes_` tells you explicitly whether column `1` of `predict_proba` represents `'PASS'` or `'FAIL'` (`alphabetical / sorted numeric order!`).",
    "explanation": "Prevents inverting probabilities!",
    "hint": "Check `.classes_` index.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q23",
    "question": "When tuning hyperparameters (`max_depth`, `min_samples_leaf`), which function automates leak-free K-Fold selection cleanly?",
    "shortAnswer": "`GridSearchCV(pipe, param_grid={'clf__max_depth': [2,3,4,5]}, cv=5)`.",
    "explanation": "Prefixes step name `clf__` inside Pipelines cleanly.",
    "hint": "`GridSearchCV` + `Pipeline`.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q24",
    "question": "What sign on `Learning Curves` tells you gathering 5x more rows WON'T rescue an underfit `max_depth=1` stump?",
    "shortAnswer": "Train & Validation errors converge flatly together at a low ceiling (`High Bias plateau`)—must raise tree depth or add richer features instead!",
    "explanation": "More data helps variance, not bias.",
    "hint": "Increase capacity for bias.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  },
  {
    "id": "dtp-t0-q25",
    "question": "Summary of Building a Decision Tree Model?",
    "shortAnswer": "Drop keys & leaks -> Split stratified -> Pipeline impute & encode -> Fit constrained CART -> Validate unseen metrics & inspect readable rules!",
    "explanation": "Production-grade tree engineering.",
    "hint": "Leak-free pipeline loop.",
    "level": "Advanced",
    "codeExample": "# Building Decision Tree Model"
  }
];
