export const questions = [
  {
    "id": "dtp-t3-q1",
    "question": "Compare `dt.predict(X)` vs `dt.predict_proba(X)` mathematically.",
    "shortAnswer": "`predict()` outputs discrete winner (`cutoff 0.50`); `predict_proba()` returns empirical leaf proportions `[p_0, p_1, ...]` summing to `1.0`.",
    "explanation": "Soft probabilities enable ROC curves & custom thresholds.",
    "hint": "Hard label vs leaf percentages.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q2",
    "question": "What happens if `dt.predict([750, 60000, 0])` is called with 1D single brackets?",
    "shortAnswer": "`ValueError: Expected 2D array, got 1D array instead`—wrap as `[[750, 60000, 0]]`!",
    "explanation": "Always supply 2D batch shape `(1, d)`.",
    "hint": "Double square brackets.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q3",
    "question": "How do you safely find which probability column represents `'Approved'` when targets are strings?",
    "shortAnswer": "Check `list(dt.classes_).index('Approved')` (`alphabetically sorted`, never guess column 1 blindly!).",
    "explanation": "Avoids fatal inverted probability bugs.",
    "hint": "Inspect `dt.classes_`.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q4",
    "question": "How do banks adjust loan approval strictness WITHOUT retraining their fitted Decision Tree?",
    "shortAnswer": "Increase decision cutoff `tau` on `predict_proba[:, pos] >= tau` (`e.g. 0.50 -> 0.80` filters risky secured borderline buckets cleanly!).",
    "explanation": "Decouples ranking odds from business threshold.",
    "hint": "Threshold tuning post-fit.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q5",
    "question": "What does `dt.apply(X_test)` output?",
    "shortAnswer": "1D array containing the integer Leaf node ID reached by each test observation.",
    "explanation": "Useful for leaf clustering diagnostics & GBDT+LR stacking.",
    "hint": "Leaf index per row.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q6",
    "question": "What does `dt.decision_path(X_test)` return?",
    "shortAnswer": "Sparse binary CSR indicator matrix marking every Root & Internal node visited by each query row.",
    "explanation": "Powers per-sample audit trail rules.",
    "hint": "Visited node indicators.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q7",
    "question": "How fast is predicting `100,000` test records through a `depth = 5` tree?",
    "shortAnswer": "At most `5` comparisons per record = `~500,000` lightweight ops (`few milliseconds in Cython/NumPy!`).",
    "explanation": "Blazing `O(N_test * depth)` inference.",
    "hint": "Independent of `N_train`!",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q8",
    "question": "What happens when `DecisionTreeRegressor` predicts an extreme unseen house (`15,000 sqft`, double max training `7,000`)?",
    "shortAnswer": "Clamps strictly flat at the outermost training leaf's constant average (`zero trend extrapolation`).",
    "explanation": "Safe against infinity, fails upward growth.",
    "hint": "Flat outer leaf.",
    "level": "Basic",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q9",
    "question": "Why should `roc_auc_score` NEVER receive `dt.predict(X_test)` instead of `dt.predict_proba(X_test)[:, 1]`?",
    "shortAnswer": "Binary `0/1` throws away probability ordering across threshold sweeps, drastically lowering reported ROC-AUC accuracy!",
    "explanation": "ROC/PR require continuous confidence scores.",
    "hint": "Pass probabilities to AUC.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q10",
    "question": "If an unpruned tree leaves `[1 PASS, 0 FAIL]` (`n = 1`), what probability does `predict_proba` emit?",
    "shortAnswer": "`[0.0, 1.0]` (`100%` fake confidence from 1 sample!)—tune `min_samples_leaf` upward for smoother odds.",
    "explanation": "Unreliable singleton calibration.",
    "hint": "Need larger leaf size.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q11",
    "question": "Can `CalibratedClassifierCV(dt, method='isotonic')` improve tree probability calibration further cleanly?",
    "shortAnswer": "Yes (`when applied strictly on separate validation folds`!), smoothing jagged staircase odds without hurting rank order.",
    "explanation": "Improves Log-Loss & Brier Score.",
    "hint": "Post-fit probability calibration.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q12",
    "question": "Does predicting with a fitted `Pipeline` automatically apply `SimpleImputer` and `OneHotEncoder` using TRAIN statistics?",
    "shortAnswer": "Yes (`calling pipe.predict(raw_df_new)` handles transforms silently cleanly without touching test statistics!).",
    "explanation": "Leak-free convenience.",
    "hint": "Pipeline calls `.transform()` internally.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q13",
    "question": "What happens in `dt.predict(X_new)` if a leaf holds exact 50/50 `[10, 10]` count?",
    "shortAnswer": "Returns `dt.classes_[0]` (`lowest sorted index cleanly`) with `[0.50, 0.50]` probabilities.",
    "explanation": "Deterministic index tie-breaker.",
    "hint": "First class wins 50/50 tie.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q14",
    "question": "Look at `Topic 3` Python lab (`tau = 0.50 vs tau = 0.80`): why did `Tuhina (Secured FD)` (`P=0.778`) flip from `APPROVE` to `DECLINE`?",
    "shortAnswer": "`0.778 >= 0.50` (`approved at default vote`), yet `< 0.80` (`declined under ultra-strict conservative policy!`).",
    "explanation": "Illustrates live cutoff elasticity cleanly.",
    "hint": "Cutoff shifts marginal buckets.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q15",
    "question": "Notice that in `DecisionTree`, how many DIFFERENT distinct `predict_proba` numbers CAN a 5-leaf tree ever emit across 10,000 unseen shoppers?",
    "shortAnswer": "At most **`5`** distinct probability values (`1 per terminal leaf!`)—unlike Logistic Regression's smooth continuum!",
    "explanation": "Stepwise discrete probability resolution.",
    "hint": "At most `get_n_leaves()` distinct values.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q16",
    "question": "Awesome check! That explains WHY Decision Tree ROC curves look jagged with `<= L` straight segments (`whereas Forests look smooth`)!",
    "shortAnswer": "Each leaf holds all its samples at identical probability tie, producing `<= L` jumps on the ROC curve!",
    "explanation": "Direct geometric link between leaves & ROC vertices.",
    "hint": "1 leaf = 1 ROC threshold plateau.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q17",
    "question": "Does swapping feature columns manually in `X_new` without DataFrame matching silently break `.predict()`?",
    "shortAnswer": "YES—positional arrays will feed `Income` into `CIBIL` threshold cleanly without throwing any error unless DataFrames check column names!",
    "explanation": "Keep DataFrames or validate column ordering strictly.",
    "hint": "Silent wrong-feature hazard.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q18",
    "question": "Can `.predict()` modify the fitted `dt.tree_` structure dynamically (`online learning`)?",
    "shortAnswer": "Never—inference is strictly read-only on frozen `.tree_` arrays.",
    "explanation": "Safe for concurrent multi-threaded API scoring.",
    "hint": "Read-only traversal.",
    "level": "Intermediate",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q19",
    "question": "What does `dt.score(X_test, y_test)` compute behind the scenes?",
    "shortAnswer": "Classification calls `accuracy_score(y_test, dt.predict(X_test))`; Regression calls `R^2` (`coefficient of determination`).",
    "explanation": "Quick default metric helper.",
    "hint": "Accuracy (Cls) / R2 (Reg).",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q20",
    "question": "Notice: why avoid checking `dt.score(X_test, y_test)` alone on `97% vs 3%` imbalanced labels?",
    "shortAnswer": "97% majority accuracy hides `0%` Recall on the critical 3% positive targets (`use classification_report & confusion_matrix!`).",
    "explanation": "Imbalance metric discipline.",
    "hint": "Need Precision/Recall/F1.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q21",
    "question": "In `decision_path`, what index ALWAYS appears (`= 1`) for EVERY input sample cleanly?",
    "shortAnswer": "Column `0` (`the Root Node!`), since every observation begins traversal at Depth 0.",
    "explanation": "Every path starts at index 0.",
    "hint": "Root is node 0.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q22",
    "question": "How many nodes sit marked `1` inside `decision_path(row)` if `row` hits a Leaf at Depth 3?",
    "shortAnswer": "`4` nodes (`Root Depth 0`, `Depth 1`, `Depth 2`, `Leaf Depth 3`).",
    "explanation": "Depth `D` path visits `D + 1` vertices.",
    "hint": "`Edges + 1 = Vertices`.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q23",
    "question": "What happens if an API calls `dt.predict` inside a Docker container using `pickle/joblib` saved under Python 3.12 with `sklearn 1.2` vs `1.6`?",
    "shortAnswer": "Unpickling across major `scikit-learn` versions can break Cython `Tree` layout—pin exact library versions or export lightweight native Python rules / ONNX!",
    "explanation": "Deployment compatibility engineering.",
    "hint": "Pin sklearn or export JSON/ONNX.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q24",
    "question": "Compare inference latency of a single Depth-5 tree vs 500-tree Random Forest.",
    "shortAnswer": "Single tree runs `~500x` faster in microseconds; relevant for ultra-low-latency ad-bidding / microcontroller edge logic.",
    "explanation": "Edge computing speed win.",
    "hint": "1 path vs 500 paths.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  },
  {
    "id": "dtp-t3-q25",
    "question": "Summary of Decision Tree Prediction?",
    "shortAnswer": "Traverses frozen `.tree_` top-down in `O(depth)`, emitting class votes (`predict`), empirical leaf odds (`predict_proba` supporting custom `tau`), or audit paths (`decision_path`).",
    "explanation": "Fast, auditable inference engine.",
    "hint": "Traverse + calibrate + trace.",
    "level": "Advanced",
    "codeExample": "# Prediction & Inference"
  }
];
