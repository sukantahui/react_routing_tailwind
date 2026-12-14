const questions = [
  {
    "id": "dt-t11-q1",
    "question": "Why do unconstrained Decision Trees overfit so aggressively?",
    "shortAnswer": "Infinite split capacity carves tiny customized pockets around random label noise down to single-point pure leaves.",
    "explanation": "Non-parametric unbounded flexibility.",
    "hint": "Memorizes individual outliers.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q2",
    "question": "How do you recognize Overfitting cleanly from a Training vs Validation metric pair?",
    "shortAnswer": "Training score near `98–100%` paired with much lower Validation score (`e.g. 68%`) = large Generalization Gap.",
    "explanation": "Failed to generalize past training sample.",
    "hint": "High train, weak val.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q3",
    "question": "Explain why a deep single tree suffers from 'High Variance'.",
    "shortAnswer": "Because greedy top-down choices depend heavily on early splits, perturbing a few noisy rows restructures entire branches wildly!",
    "explanation": "Unstable predictions across small edits.",
    "hint": "Small edit -> totally new tree.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q4",
    "question": "Why does `Random Noise Column (e.g. RandomDiceRoll)` still get used deep inside unpruned trees?",
    "shortAnswer": "Inside tiny `n = 6` subgroups, random digits occasionally match remaining noise flags cleanly by pure luck!",
    "explanation": "Multiple testing luck inside small buckets.",
    "hint": "Coincidence in tiny subsets.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q5",
    "question": "If you pass 100% pure random `0/1` coin-flip labels `y` into default `DecisionTreeClassifier()`, what happens to `dt.score(X_train, y)`?",
    "shortAnswer": "Reaches **`1.00` (`100%`)** whenever input features don't duplicate—proving Training Accuracy is worthless without Test evaluation!",
    "explanation": "Zero true signal still hits 1.0 train!",
    "hint": "Memorizes random keys.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q6",
    "question": "What geometric pattern signals Overfitting in a 2D tree boundary plot?",
    "shortAnswer": "Skinny razor-thin vertical/horizontal strips isolating 1 solitary colored dot inside a sea of opposite color.",
    "explanation": "Jagged needle islands.",
    "hint": "Tiny isolated outlier boxes.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q7",
    "question": "Which hyperparameter stops `n=1` singleton outlier islands most cleanly?",
    "shortAnswer": "`min_samples_leaf` (e.g. `5..25`).",
    "explanation": "Guarantees statistical support in every leaf.",
    "hint": "Minimum leaf size.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q8",
    "question": "How do **Random Forests** preserve zero-bias power while fixing Decision Tree overfitting?",
    "shortAnswer": "Bag hundreds of deep trees on bootstrapped subsets + random feature splits and **average** predictions, slashing variance cleanly!",
    "explanation": "Ensemble averaging smooths jagged islands.",
    "hint": "Crowd cancels variance.",
    "level": "Basic",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q9",
    "question": "What is the relationship between number of leaves `|T|` and overfitting risk for fixed `N`?",
    "shortAnswer": "As `|T| / N` grows toward `1`, average leaf population shrinks toward `1` and variance spikes rapidly!",
    "explanation": "Check `N / get_n_leaves()` health ratio.",
    "hint": "Higher ratio = memorizer.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q10",
    "question": "Why do `Regression Trees` look spiky/sawtoothed when overfit?",
    "shortAnswer": "Each outlier `y` spike creates a narrow constant step shooting straight up or down to hit that outlier accurately.",
    "explanation": "Lacks smoothness regularization.",
    "hint": "Narrow step spikes.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q11",
    "question": "Can Adding MORE Training Rows (`N: 200 -> 20,000`) alone completely stop an unconstrained tree (`max_depth=None`) from overfitting?",
    "shortAnswer": "No—without pruning/leaf limits, it just grows EVEN DEEPER (`2,000` leaves!) chasing noise inside the `20,000` rows too!",
    "explanation": "Always combine clean regularization with larger data.",
    "hint": "Unbounded depth keeps chasing new noise.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q12",
    "question": "When checking K-Fold CV on an overfit tree, why are fold scores wildly inconsistent (`e.g. 82%, 61%, 79%, 65%`)?",
    "shortAnswer": "Because each fold's random memorized leaf islands collapse unpredictably on held-out folds!",
    "explanation": "High CV standard deviation exposes instability.",
    "hint": "Wide CV score spread.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q13",
    "question": "Why do irrelevant duplicate features or one-hot exploded `500-column` IDs worsen tree overfitting?",
    "shortAnswer": "Offer thousands of extra lucky threshold combinations inside small subgroups (`spurious correlation splits`).",
    "explanation": "Prune dead ID columns beforehand.",
    "hint": "Curse of irrelevant split options.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q14",
    "question": "Wait—can `Early Stopping` (`Pre-Pruning`) OR `Post-Pruning` cure Overfitting?",
    "shortAnswer": "Both! Pre-pruning halts excessive growth early; Post-pruning (`ccp_alpha`) trims redundant bottom leaves after seeing full interaction.",
    "explanation": "Both trade slight training error for higher test accuracy.",
    "hint": "Reduce tree complexity.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q15",
    "question": "Compare overfitting behavior of `DecisionTreeClassifier` vs `LogisticRegression` on noisy 10-feature tabular data.",
    "shortAnswer": "Unregularized `Logistic` sits high-bias (`1 linear hyperplane`); unpruned `Tree` sits hyper-variance (`flexible custom boxes`).",
    "explanation": "Opposite sides of bias-variance spectrum.",
    "hint": "Rigid line vs infinitely jagged boxes.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q16",
    "question": "Does feature scaling (`StandardScaler`) reduce Decision Tree overfitting?",
    "shortAnswer": "ZERO effect! Scaling doesn't alter tree depth, impurity gains, or splits whatsoever.",
    "explanation": "Threshold rank invariance.",
    "hint": "Scaling does NOT regularize trees!",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q17",
    "question": "What is the `'Variance`' component inside `Bias² + Variance` for an unpruned tree?",
    "shortAnswer": "Expected squared fluctuation of predictions if you re-collected a fresh training sample and re-grew the tree.",
    "explanation": "Huge when leaves hold single noisy rows.",
    "hint": "Sensitivity to resample shifts.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q18",
    "question": "Why do unpruned trees hurt downstream probability usage (`ROC AUC`, `Log-Loss`) worse than raw Accuracy?",
    "shortAnswer": "Singleton `[1, 0]` leaves emit extreme `0.00 / 1.00` probabilities causing massive infinite log-loss penalties on ANY wrong test point!",
    "explanation": "Terrible calibration (`infinite log-loss!`).",
    "hint": "Unrealistic 100% certainties.",
    "level": "Intermediate",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q19",
    "question": "Quick fix for terrible `Log-Loss` on Decision Tree probabilities?",
    "shortAnswer": "Raise `min_samples_leaf` (`e.g. 15–30`) and prune via `ccp_alpha` (`or calibrate with CalibratedClassifierCV`).",
    "explanation": "Restores smooth calibrated fractions `[0.85, 0.15]`.",
    "hint": "Bigger leaves stabilize odds.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q20",
    "question": "In balanced depth terms, if `N = 100` rows hold `20%` random label noise, how many leaves might memorize those `20` flips?",
    "shortAnswer": "Roughly `20+` extra sub-splits peeling individual noisy dots out of main regions!",
    "explanation": "Directly proportional to noisy rows.",
    "hint": "1 island per flipped point.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q21",
    "question": "How does `feature_importances_` get distorted by deep overfit trees?",
    "shortAnswer": "High-cardinality continuous noise columns used inside deep noise leaves rack up fake non-zero Gini importance!",
    "explanation": "Use test-set Permutation Importance instead.",
    "hint": "Train importance lies cleanly.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q22",
    "question": "Can pruning EVER *improve* unseen Test Accuracy compared to 100% pure Train trees?",
    "shortAnswer": "Frequently YES—removing pure noisy leaves restores dominant clean region predictions!",
    "explanation": "Key justification behind Cost-Complexity Pruning.",
    "hint": "Simpler predicts better unseen.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q23",
    "question": "Does setting `criterion='entropy'` instead of `'gini'` cure Overfitting cleanly?",
    "shortAnswer": "No—both still hit 100% overfit if depth/leaf constraints stay unconstrained!",
    "explanation": "Criterion swaps barely change capacity.",
    "hint": "Need depth/leaf/alpha limits.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q24",
    "question": "How do Gradient Boosted Trees avoid individual-tree overfitting?",
    "shortAnswer": "Limit EVERY tree to shallow depth (`3–5`) AND shrink step contribution (`learning_rate = 0.05..0.1`).",
    "explanation": "Slow small incremental improvements.",
    "hint": "Shallow + shrinkage.",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  },
  {
    "id": "dt-t11-q25",
    "question": "One-line lesson on Decision Tree overfitting?",
    "shortAnswer": "Because unconstrained splits carve 1-row leaves down to 100% memorized noise, regularize depth/leaves or post-prune blindly!",
    "explanation": "Never ship unpruned trees straight off defaults.",
    "hint": "Constrain or prune!",
    "level": "Advanced",
    "codeExample": "# Overfitting in Decision Trees"
  }
];

export default questions;
