const questions = [
  {
    "id": "dt-t1-q1",
    "question": "Why is Decision Tree learning strictly supervised?",
    "shortAnswer": "Splitting nodes depends directly on measuring target label `y` purity or error reduction.",
    "explanation": "No `y` means no Gini, Entropy, or MSE gain.",
    "hint": "Need answer key to split.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q2",
    "question": "Compare `DecisionTreeClassifier` and `DecisionTreeRegressor` leaf outputs.",
    "shortAnswer": "Classifier outputs discrete class mode / probability shares; Regressor outputs continuous target average.",
    "explanation": "Matches categorical vs numeric y.",
    "hint": "Vote vs Mean.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q3",
    "question": "If you pass continuous house prices into `DecisionTreeClassifier`, what goes wrong?",
    "shortAnswer": "Treats every distinct ₹ price as an unrelated discrete category (`fails cleanly or zero generalization`)!",
    "explanation": "Use Regressor for continuous values.",
    "hint": "Discrete classes != continuous scale.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q4",
    "question": "What happens if `class_weight='balanced'` is omitted on a dataset with 98% Safe and 2% Fraud?",
    "shortAnswer": "Leaves easily default to 100% Safe (`high accuracy illusion, 0% fraud recall`).",
    "explanation": "Minority signals vanish inside weighted impurity.",
    "hint": "Balance rare positives.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q5",
    "question": "Does `DecisionTreeRegressor` ever output a smooth line inside one leaf?",
    "shortAnswer": "No—predicts a flat piecewise-constant horizontal step per leaf region!",
    "explanation": "Constant leaf averages.",
    "hint": "Staircase predictions.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q6",
    "question": "How does `predict_proba(X_test)` derive probabilities in an unpruned pure leaf?",
    "shortAnswer": "Returns `[0.0, 1.0]` (`100% confident`) because only 1 sample class sits in that pure leaf—watch overconfidence!",
    "explanation": "Pure small leaves underestimate uncertainty.",
    "hint": "Need larger `min_samples_leaf` for smooth probs.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q7",
    "question": "Why do `train_test_split(..., stratify=y)` matter for classification trees?",
    "shortAnswer": "Keeps exact training vs test class proportions identical (`avoid accidental test set starvation`).",
    "explanation": "Standard supervised split safeguard.",
    "hint": "Preserve class ratios.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q8",
    "question": "Can Decision Trees learn unsupervised clustering without `y`?",
    "shortAnswer": "Only indirectly via synthetic density/random-forest proximity tricks; standard CART strictly requires `y`.",
    "explanation": "Supervised core design.",
    "hint": "Targets needed.",
    "level": "Basic",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q9",
    "question": "What metric properly replaces Accuracy when evaluating imbalanced supervised trees?",
    "shortAnswer": "Precision, Recall, F1-Score, PR-AUC, or ROC-AUC cleanly.",
    "explanation": "Avoids accuracy trap on skewed classes.",
    "hint": "Positive-class diagnostics.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q10",
    "question": "How does RMSE compare with MAE criterion (`criterion='absolute_error'`) in regression trees?",
    "shortAnswer": "Squared error outputs leaf Mean (sensitive to ₹ outliers); Absolute error outputs leaf Median (robust!).",
    "explanation": "Mean vs Median minimizes L2 vs L1.",
    "hint": "Check outlier robustness.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q11",
    "question": "Why should feature selection NEVER peek at `y_test` before splitting?",
    "shortAnswer": "Data leakage corrupts validation metrics upward falsely.",
    "explanation": "Golden rule of supervised ML.",
    "hint": "Keep test strictly hidden.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q12",
    "question": "Can a Decision Tree perform multi-output classification cleanly (`predicting 2 targets at once`)?",
    "shortAnswer": "Yes—joint impurity sums across multiple target columns simultaneously!",
    "explanation": "Supported natively in `sklearn.tree`.",
    "hint": "Joint leaf vector.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q13",
    "question": "Does a Decision Tree ignore irrelevant noise columns cleanly during supervised splits?",
    "shortAnswer": "Largely yes near top nodes where informative features dominate—though deep unpruned trees eventually split noise!",
    "explanation": "Greedy top selection filters junk early.",
    "hint": "Stop early before noise splits.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q14",
    "question": "In regression trees, what replaces Gini impurity inside splitting formulas?",
    "shortAnswer": "Mean Squared Error (within-node target variance).",
    "explanation": "Shrinks spread around each child leaf mean.",
    "hint": "Variance reduction.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q15",
    "question": "Why compare a tuned Decision Tree against a Dummy Majority Baseline (`DummyClassifier`)?",
    "shortAnswer": "Verifies the tree genuinely beats trivial always-guess-majority accuracy!",
    "explanation": "Checks true predictive lift.",
    "hint": "Baseline sanity check.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q16",
    "question": "If `X_train` has `1,000` features and only `50` rows (`p >> n`), what risk increases sharply for supervised trees?",
    "shortAnswer": "Random noise column accidentally splits `50` training rows cleanly, severe overfitting!",
    "explanation": "Apply regularization / pruning / feature filtering.",
    "hint": "Curse of high feature count.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q17",
    "question": "How do `sample_weight` arguments work during `.fit(X, y, sample_weight=w)`?",
    "shortAnswer": "Counts high-weight mistakes/points heavier inside Gini sums & leaf averages.",
    "explanation": "Used extensively inside AdaBoost!",
    "hint": "Weighted sample counting.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q18",
    "question": "Does `feature_importances_` guarantee causal proof in supervised trees?",
    "shortAnswer": "No—reflects cumulative impurity reduction used, biased upward toward high-cardinality continuous columns!",
    "explanation": "Use Permutation Importance on held-out `X_test` instead.",
    "hint": "Watch cardinality bias.",
    "level": "Intermediate",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q19",
    "question": "Why does `Permutation Importance` on `X_test` beat built-in Gini importance?",
    "shortAnswer": "Directly tests whether shuffling a column hurts REAL unseen generalization accuracy!",
    "explanation": "Guards against memorized noise importance.",
    "hint": "Test-set metric drop.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q20",
    "question": "What is cost-sensitive supervised splitting?",
    "shortAnswer": "Penalizing False Negatives (`5x`) heavier than False Positives inside threshold evaluation.",
    "explanation": "Matches real medical/fraud costs cleanly.",
    "hint": "Asymmetric error cost.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q21",
    "question": "Can trees train cleanly on tabular DataFrames containing both boolean `0/1` and decimal floats?",
    "shortAnswer": "Yes—booleans split nicely right at `<= 0.5` automatically!",
    "explanation": "Clean mixed numeric handling.",
    "hint": "0 vs 1 cutoff at 0.5.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q22",
    "question": "Why inspect Confusion Matrices on deep vs shallow supervised trees?",
    "shortAnswer": "Reveals whether added depth cuts real false positives/negatives or only memorizes train noise.",
    "explanation": "Side-by-side error breakdown.",
    "hint": "Compare validation confusion.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q23",
    "question": "Wait: if you give K-Means cluster labels back as `y` to a DecisionTreeClassifier, what do you get?",
    "shortAnswer": "An explainable rule surrogate translating opaque clusters into clean human IF-THEN policies!",
    "explanation": "Clever supervised-unsupervised bridge.",
    "hint": "Explainable clustering rules.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q24",
    "question": "When would you pick Linear Regression instead of a supervised DecisionTreeRegressor?",
    "shortAnswer": "When relationship is cleanly linear OR smooth extrapolation outside training feature bounds is essential!",
    "explanation": "Trees stay piecewise flat past training edges.",
    "hint": "Extrapolation vs step.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  },
  {
    "id": "dt-t1-q25",
    "question": "Key rule of supervised Decision Tree learning?",
    "shortAnswer": "Requires clean labeled `(X, y)`, minimizes target impurity/MSE top-down, and validates strictly on unseen `X_test`!",
    "explanation": "End-to-end supervised discipline.",
    "hint": "Train with y, judge on unseen.",
    "level": "Advanced",
    "codeExample": "# Supervised Decision Trees"
  }
];

export default questions;
