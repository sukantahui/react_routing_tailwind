export const questions = [
  {
    "id": "dtp-t8-q1",
    "question": "Which single hyperparameter stops `[999, 1]` single-outlier peeling EVERYWHERE in a Decision Tree?",
    "shortAnswer": "`min_samples_leaf` (`forcing every child bucket >= M samples`).",
    "explanation": "Kills micro-leaves at shallow AND deep nodes.",
    "hint": "Protects child leaf support.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q2",
    "question": "How does `max_leaf_nodes` regularize trees more flexibly than `max_depth` alone?",
    "shortAnswer": "Allocates finite leaf budget in **Best-First** order, putting deeper cuts in nuanced zones while keeping clear zones shallow.",
    "explanation": "Highest ROI per leaf rule.",
    "hint": "Best-first leaf budget.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q3",
    "question": "Explain Cost-Complexity Pruning `R_α(T) = R(T) + α · |T|` intuitively.",
    "shortAnswer": "Charges a complexity penalty `α` per extra terminal leaf (`collapsing weak bottom twigs whose impurity gain fails to pay their α cost`).",
    "explanation": "Smoothly prunes weakest links bottom-up.",
    "hint": "Complexity tax per leaf.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q4",
    "question": "Why prefer `cost_complexity_pruning_path(X_tr, y_tr).ccp_alphas[:-1]` over random `ccp_alpha` guessing?",
    "shortAnswer": "Enumerates the exact finite transition thresholds altering tree structure, skipping `alphas[-1]` (`trivial 1-node Root`).",
    "explanation": "Exact exhaustive pruning sequence.",
    "hint": "Drop terminal root-collapse alpha.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q5",
    "question": "Does `StandardScaler` or `MinMaxScaler` help control Decision Tree overfitting?",
    "shortAnswer": "Zero effect (`CART splits are rank-invariant to linear scaling!`).",
    "explanation": "Must use structural constraints or ensembles.",
    "hint": "Scaling doesn't prune trees.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q6",
    "question": "Why does `RandomForestClassifier` outperform a single unpruned deep tree dramatically on noisy datasets?",
    "shortAnswer": "Averaging hundreds of bootstrapped de-correlated trees cancels out individual tree memorization variance cleanly!",
    "explanation": "Ensemble variance reduction theorem.",
    "hint": "Bagging smooths jagged boundaries.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q7",
    "question": "Look at Topic 8 Python lab: even at `14%` label noise, why did `Leaf + Imp (min_leaf=10)` OR `15-Tree Bagged Forest` beat Unconstrained `d=20` cleanly on Test Accuracy?",
    "shortAnswer": "`d=20, leaf=1` memorized the 14% noise (`100% Train` crash!), while constrained leaves (`~85%+`) & bagged averaging ignored noise flips!",
    "explanation": "Empirical proof of variance control.",
    "hint": "Noise immunity via leaf size & bagging.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q8",
    "question": "How does `min_impurity_decrease` in `sklearn` prevent deep trivial splits?",
    "shortAnswer": "Rejects any split whose globally scaled impurity improvement `(N_t/N) * ΔI` falls below `min_impurity_decrease`.",
    "explanation": "Global-traffic weighted threshold.",
    "hint": "Minimum required improvement.",
    "level": "Basic",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q9",
    "question": "Why can overly aggressive `min_impurity_decrease` cause Underfitting (`Horizon Effect`) whereas `ccp_alpha` succeeds?",
    "shortAnswer": "Pre-pruning stops blindly before seeing good Level-2 interactions; post-pruning grows Level-2 FIRST and evaluates subtrees top-down/bottom-up!",
    "explanation": "Lookahead advantage of post-pruning.",
    "hint": "Pre skips depth-2 combos.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q10",
    "question": "What happens if `min_samples_leaf` is pushed MUCH too high (e.g. `150` on a `300`-row dataset)?",
    "shortAnswer": "Severe **Underfitting** (`High Bias`—forces max `2` leaves cleanly, missing real subgroups!).",
    "explanation": "Excess regularization collapses capacity.",
    "hint": "Max `N / min_leaf` leaves.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q11",
    "question": "Compute maximum possible Leaves if `N_train = 500` and `min_samples_leaf = 25`!",
    "shortAnswer": "`500 / 25 = 20` Leaves maximum regardless of `max_depth=None`!!",
    "explanation": "`floor(N / min_samples_leaf)` sets a strict upper leaf cap automatically!",
    "hint": "Divide N by `min_leaf`.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q12",
    "question": "Nice insight! Does setting `min_samples_leaf = 0.05` (`5%` float) guarantee at most `20` leaves on ANY dataset size cleanly?!",
    "shortAnswer": "YES (`1.0 / 0.05 = 20` max leaves regardless of whether `N` equals `200` or `2,000,000`!)—amazing scale-invariant rule cap!",
    "explanation": "Universal `<= 1/f` leaf guarantee.",
    "hint": "`1 / float_fraction`.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q13",
    "question": "Compare `Out-Of-Bag (OOB)` score in Random Forests (`oob_score=True`) vs K-Fold CV on single pruned trees.",
    "shortAnswer": "Random Forests evaluate each tree cleanly on its ~37% skipped bootstrap rows (`free instant validation`); single trees don't bootstrap so they use K-Fold CV!",
    "explanation": "OOB needs Bagging.",
    "hint": "K-Fold for single trees.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q14",
    "question": "When tuning `ccp_alpha`, how do we verify the pruned tree truly stabilized across different data slices?",
    "shortAnswer": "Check K-Fold CV standard deviation (`e.g. ±1.5%`) & confirm Train Accuracy sits reasonably near Test Accuracy (`gap < 4–6%`).",
    "explanation": "Tight gap + steady CV proves variance tamed.",
    "hint": "Monitor gap & std.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q15",
    "question": "How does `ExtraTreesClassifier` (`splitter='random'`) control variance slightly differently than standard `RandomForest`?",
    "shortAnswer": "Chooses random split cutoffs per feature instead of exact optimal thresholds—sacrificing tiny bias for extra threshold randomization!",
    "explanation": "Often faster & slightly smoother boundaries.",
    "hint": "Random cutoffs reduce correlation.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q16",
    "question": "In Regression Trees (`DecisionTreeRegressor`), how does `min_samples_leaf = 10` help against `₹10 Crore` typos?",
    "shortAnswer": "Forces at least `9` genuine normal points to average alongside the outlier, dampening extreme prediction spikes!",
    "explanation": "Robust leaf smoothing.",
    "hint": "Dilutes single outliers.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q17",
    "question": "Should you strip irrelevant noise columns (`Permutation Imp <= 0`) BEFORE final pruning?",
    "shortAnswer": "Yes—removing junk features shrinks noise-lottery chances cleanly and tightens pruned CV scores further!",
    "explanation": "Cleaner input yields cleaner splits.",
    "hint": "Feature selection + pruning pair nicely.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q18",
    "question": "Can `Early Stopping` + `Post-Pruning` run together (`max_depth=7` + `ccp_alpha=0.015`)?",
    "shortAnswer": "Yes—widely recommended on big noisy tables (`depth=7` avoids wasteful deep recursion while `ccp_alpha` cleans small sub-twigs).",
    "explanation": "Complementary dual guardrails.",
    "hint": "Hybrid regularization.",
    "level": "Intermediate",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q19",
    "question": "Wait: if `ccp_alpha = 0.02` collapses ALL splits cleanly on a noisy weak dataset (`giving 1-node Root`), what does that tell you?",
    "shortAnswer": "No feature passes the `0.02` SNR hurdle globally—either lower `ccp_alpha` (`test smaller alphas on path`) OR engineer stronger predictive features (`features lack signal!`).",
    "explanation": "Honest weak-signal warning.",
    "hint": "Test smaller alphas or add signal.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q20",
    "question": "In boosting (`GradientBoosting` / `XGBoost`), what TWO extra regularizers control overfitting alongside shallow depth?",
    "shortAnswer": "**Shrinkage (`learning_rate = 0.05..0.1`)** + **Subsampling (`subsample = 0.8`)** + **`min_child_weight` / `reg_lambda`**!",
    "explanation": "Slow damped residual learning prevents overfitting 500 sequential trees.",
    "hint": "Shrinkage + row subsampling.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q21",
    "question": "What happens if `class_weight='balanced'` runs on an UNPRUNED tree (`min_samples_leaf=1`)?",
    "shortAnswer": "Extreme overfitting on duplicated minority points (`carves tiny hyper-specific boxes around every rare positive!`)—ALWAYS combine `class_weight='balanced'` with generous `min_samples_leaf`!",
    "explanation": "Crucial imbalanced tree hygiene!",
    "hint": "Up-weighted minority needs leaf caps.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q22",
    "question": "Verify `dt.get_n_leaves() <= max_leaf_nodes`: true always?",
    "shortAnswer": "Yes—exact upper cap (`unless pure/min_leaf stops even smaller`).",
    "explanation": "Strict structural cap.",
    "hint": "Capped at `max_leaf_nodes`.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q23",
    "question": "How do `Log-Loss / Brier Calibration` respond when `Overfitting Control` increases `min_samples_leaf` from `1 -> 15`?",
    "shortAnswer": "Log-Loss drops dramatically (`much better calibrated realistic probabilities without 0.0/1.0 crashes`)!",
    "explanation": "Probability reliability gain.",
    "hint": "Smooth realistic leaf fractions.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q24",
    "question": "Can increasing `random_state` alone (`seed=1 -> seed=99`) fix an overfitting Decision Tree?",
    "shortAnswer": "Never (`merely breaks random ties differently at identical unpruned capacity!`).",
    "explanation": "Seed affects determinism, NOT regularization capacity.",
    "hint": "Seed != regularizer.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  },
  {
    "id": "dtp-t8-q25",
    "question": "One-line summary of Decision Tree Overfitting Control?",
    "shortAnswer": "Combine `min_samples_leaf` density caps, `max_depth`/`max_leaf_nodes` ceilings, `ccp_alpha` post-pruning on CV, or `RandomForest` averaging to eliminate variance!",
    "explanation": "Complete tree regularization toolkit.",
    "hint": "Density + Height + Post-Prune + Ensemble.",
    "level": "Advanced",
    "codeExample": "# Overfitting Control"
  }
];
