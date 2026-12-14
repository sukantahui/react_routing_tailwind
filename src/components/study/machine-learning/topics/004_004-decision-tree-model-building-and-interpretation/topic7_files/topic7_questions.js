export const questions = [
  {
    "id": "dtp-t7-q1",
    "question": "Describe how Training Accuracy vs Validation Accuracy curves move as `max_depth` sweeps from `1` to `15`.",
    "shortAnswer": "Training climbs monotonically toward `100%`; Validation rises smoothly to an inverted-U peak (`Sweet Spot`), then drops as variance memorization rises.",
    "explanation": "Classic bias-variance validation profile.",
    "hint": "Train climbs always; Val forms hill.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q2",
    "question": "What signals **Underfitting** cleanly in a depth comparison table?",
    "shortAnswer": "BOTH Train Accuracy AND Validation Accuracy sit low together at shallow depth (`e.g. d=1`) with tiny gap.",
    "explanation": "Model lacks representational depth.",
    "hint": "Low + Low.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q3",
    "question": "What signals **Overfitting** cleanly in a depth comparison table?",
    "shortAnswer": "`Train Acc ~ 99–100%` paired with declining `Validation Acc` (`widening >10–20% Generalization Gap`) and shrinking average rows per leaf!",
    "explanation": "Memorized training pockets.",
    "hint": "Wide Train-Val divergence.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q4",
    "question": "How many leaves can a tree hold at `max_depth = 3` vs `max_depth = 8`?",
    "shortAnswer": "Up to `8` (`2^3`) vs `256` (`2^8`) leaves—an exponential `32x` jump!",
    "explanation": "Doubles per depth layer.",
    "hint": "`2^D` scaling.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q5",
    "question": "What is Breiman's `1-Standard-Error (1-SE)` rule when comparing two depths (`d=3: 88.2 ± 1.4%` vs `d=5: 88.6 ± 1.5%`)?",
    "shortAnswer": "Select shallow `d = 3`—it sits comfortably within `1 SE` of top CV accuracy while halving rule complexity & lowering live drift!",
    "explanation": "Occam's Razor preference for parsimony.",
    "hint": "Simplest model within 1-SE band.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q6",
    "question": "Why run depth sweeps inside **`cross_val_score` / `GridSearchCV`** on `X_train` rather than looping on `X_test` directly?",
    "shortAnswer": "Preventing validation leakage into final test estimates (`hold X_test untouched until 1 final evaluation!`).",
    "explanation": "Strict 3-way split / CV discipline.",
    "hint": "Don't tune directly on `X_test`.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q7",
    "question": "Notice in `Topic 7` Python lab (`nonlinear OR of 2 rectangular rules`): why did `d = 3` jump massively past `d = 1` & `d = 2` (`look closely at Depth >= 3`)?",
    "shortAnswer": "Representing TWO separate rectangular corner zones `(f0 >= 55 & f1 >= 45)` OR `(f0 < 35 & f1 >= 75)` requires Root + Level 1 + Level 2 (`Depth 3`) cleanly!",
    "explanation": "Interaction depth matches geometry complexity.",
    "hint": "Disjoint 2-box union takes ~3 splits.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q8",
    "question": "Look at average samples per leaf (`N_train / Leaves`) in `Topic 7` lab: why is `< 5` rows per leaf a danger sign at `d = 10`?",
    "shortAnswer": "Tiny micro-buckets lack statistical sample support (`chasing 8% random noise flips!`).",
    "explanation": "Monitor `Avg n` right beside accuracy.",
    "hint": "Too few samples per rule.",
    "level": "Basic",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q9",
    "question": "Does `DecisionTreeRegressor` show the exact same inverted-U Validation Curve across `max_depth` (`measured via Test R² or RMSE`)?",
    "shortAnswer": "YES—Training RMSE drops toward `0` while Validation RMSE hits a clear U-bottom minimum at sweet spot depth `D*` before spiking upward!",
    "explanation": "Minimizing error RMSE forms an inverted U (`U-curve`).",
    "hint": "Accuracy bell vs RMSE U-valley.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q10",
    "question": "When CAN `max_depth = 15..25` actually win Validation without severe overfitting?",
    "shortAnswer": "Inside **Random Forests (`bagged ensembles`)** where averaging `100+` de-correlated deep trees cancels variance cleanly!",
    "explanation": "Single tree limit != Random Forest limit.",
    "hint": "Bagging averages out deep variance.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q11",
    "question": "Compare `max_depth = 3` vs `max_depth = None` if underlying dataset contains **ZERO label noise** (`100% deterministic logic rule`, `10,000 rows`).",
    "shortAnswer": "On truly zero-noise deterministic formulas (`chess endgames`), deep trees (`max_depth=None`) converge cleanly to the exact truth cleanly without overfitting noise (`Wait: rare outside pure math/puzzles!`).",
    "explanation": "Noise-free edge case.",
    "hint": "Overfitting chases noise.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q12",
    "question": "If `Train Accuracy` dips slightly going from `max_depth=3` (`90.1%`) to `max_depth=4` (`89.9%`), wait—IS that possible in exact global CART?",
    "shortAnswer": "Rarely yes! Wait—Gini Criterion greediness improves **Gini** monotonically (`WCSS / Gini never rises on train`), yet greedy Gini optimization isn't identical to Accuracy, OR `min_samples_leaf` forced shifts—usually Train Accuracy rises smoothly though tiny odd ties can flicker!",
    "explanation": "Subtle: CART minimizes Gini, not 0-1 accuracy directly!",
    "hint": "Gini drops smoothly; accuracy roughly tracks.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q13",
    "question": "Whoa—what a sharp insight! Repeat that: why does `Gini Impurity` on Training drop strictly monotonically with depth while rare `0-1 Accuracy` ties could stay flat?",
    "shortAnswer": "Splits purifying probabilities `[0.60, 0.40] -> [0.90, 0.10] & [0.55, 0.45]` slash **Gini** cleanly while BOTH leaves keep majority vote `class 1` (`same train accuracy`!).",
    "explanation": "Probability tightening doesn't always flip vote immediately.",
    "hint": "Purity improves before vote flips.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q14",
    "question": "Why check `dt.get_depth()` AFTER fitting `DecisionTreeClassifier(max_depth=8)`?",
    "shortAnswer": "Confirms whether the tree stopped shallower (`e.g. actual depth = 4` because leaves became pure) or pushed all the way to the `8` ceiling.",
    "explanation": "`max_depth` is a cap, not forced height.",
    "hint": "Verify realized depth.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q15",
    "question": "Suppose `d = 2` gives `87% Val` (`4 leaves`) and `d = 4` gives `87.5% Val` (`14 leaves`). Which fits high-stakes medical/bank policy better?",
    "shortAnswer": "`d = 2` (`4 simple transparent clinical rules`) almost always beats trading 3.5x bloat for noisy `0.5%` gain!",
    "explanation": "Simplicity aids adoption & compliance.",
    "hint": "4 clean rules vs 14.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q16",
    "question": "In Gradient Boosting (`XGBoost / GBDT`), why does comparing depth `1..6` usually pick `max_depth = 3..5` instead of `12`?",
    "shortAnswer": "Each boosted tree only fits residual mistakes; shallow `3..5` interactions keep ensemble generalization crisp cleanly without memorizing residual noise!",
    "explanation": "Residual boosting wants shallow steps.",
    "hint": "Shallow additive updates.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q17",
    "question": "What visual plot shows Underfitting + Sweet Spot + Overfitting simultaneously cleanly in 1 chart?",
    "shortAnswer": "Matplotlib **Validation Curve (`validation_curve` in `sklearn.model_selection`)** plotting Train vs CV score bands across `max_depth`!",
    "explanation": "Built directly into sklearn.",
    "hint": "`validation_curve()`.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q18",
    "question": "If a dataset has `50` features yet ONLY `2` carry real signal (`XOR`), what happens at `d = 10` vs `d = 2`?",
    "shortAnswer": "`d = 2` recovers the exact `XOR` cleanly (`ignoring 48 junk columns!`), whereas `d = 10` drags dozens of the 48 junk columns into noisy deep splits!",
    "explanation": "Excess depth invites irrelevant columns.",
    "hint": "Deep branches absorb junk cols.",
    "level": "Intermediate",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q19",
    "question": "Wait: how many features can a single `d = 1` Decision Stump ever use cleanly?",
    "shortAnswer": "Strictly **1 feature (`Root only`)**!",
    "explanation": "Completely blind to feature interactions.",
    "hint": "1 split = 1 feature.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q20",
    "question": "Can comparing depth alone catch a `999 vs 1` outlier peel occurring right at Depth 1 (`when max_depth = 2`)?",
    "shortAnswer": "No—`max_depth` caps height only, NOT branch lopsidedness! Combine `max_depth` cleanly with `min_samples_leaf` (`Overfitting Control`!).",
    "explanation": "Depth bounds height; `min_samples_leaf` bounds width/density.",
    "hint": "Need leaf size limits too.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q21",
    "question": "Does multiplying training samples `N` by `3x` allow slightly deeper sweet-spot trees safely?",
    "shortAnswer": "Yes—larger sample counts sustain clean statistical power in deeper subgroups (`keeping N / leaves healthy`).",
    "explanation": "More data supports finer legitimate resolution.",
    "hint": "Data supports depth.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q22",
    "question": "How do `max_depth` and inference latency compare on web APIs?",
    "shortAnswer": "Difference between `depth 3` (`3 ifs`) and `depth 10` (`10 ifs`) is tiny microseconds—primary reason to pick `depth 3` is **accuracy generalization & rule clarity**, not CPU speed!",
    "explanation": "Both infer in microseconds.",
    "hint": "Generalization drives choice.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q23",
    "question": "When checking `max_depth = 0`, what score does the model emit cleanly?",
    "shortAnswer": "Majority base-rate baseline accuracy (`zero splits, exact DummyClassifier equivalent`).",
    "explanation": "Anchor baseline check.",
    "hint": "No splits = base rate.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q24",
    "question": "Why document `Train Acc, CV Val Acc, Leaves, Depth` together in experiment tracking logs?",
    "shortAnswer": "Gives full visibility into accuracy AND complexity side-by-side.",
    "explanation": "Complete engineering experiment audit.",
    "hint": "Log both score & size.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  },
  {
    "id": "dtp-t7-q25",
    "question": "One-line summary of Comparing Tree Depth?",
    "shortAnswer": "Sweep `max_depth` on K-Fold CV plotting Train vs Val & leaf density to land squarely on the shallowest peak Generalization Sweet Spot!",
    "explanation": "Core model selection discipline.",
    "hint": "Inverted-U Validation Curve.",
    "level": "Advanced",
    "codeExample": "# Comparing Tree Depth"
  }
];
