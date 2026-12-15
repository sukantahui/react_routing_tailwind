export const questions = [
  {
    "id": "mc-t7-q1",
    "question": "Why does **Random Search** routinely outperform **Grid Search** under identical compute budgets when tuning `3+` hyperparameters?",
    "shortAnswer": "Real models rarely depend equally on all knobs—Random Search tests `N` unique values along EVERY parameter independently (`avoiding Grid's redundant repeated checks along unimportant axes`).",
    "explanation": "Discovered & proved cleanly by Bergstra & Bengio (2012).",
    "hint": "Every draw tests unique coordinates.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q2",
    "question": "Compute probability that **`60` random draws** land cleanly inside a top `5%` volume regardless of parameter count.",
    "shortAnswer": "`1 - (1 - 0.05)^60 = 95.4%`!",
    "explanation": "Why `n_iter=50..60` is a classic RandomizedSearchCV standard.",
    "hint": "`1 - 0.95^60`.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q3",
    "question": "Which hyperparameter types MUST be sampled on **Logarithmic (`logspace / loguniform`)** scales rather than linear steps?",
    "shortAnswer": "`alpha` (`Ridge/Lasso`), `C` (`Logistic/SVC`), `gamma` (`RBF`), `learning_rate`, and `ccp_alpha`.",
    "explanation": "All act multiplicatively across orders of magnitude.",
    "hint": "Penalty, kernel width, learning rate.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q4",
    "question": "Which parameters stay fine on small **Linear / Integer** step grids (`[2, 3, 4, 5, 6]`)?",
    "shortAnswer": "`max_depth`, polynomial `degree`, `min_samples_leaf` buckets, or cluster count `K`.",
    "explanation": "Small integer structural scales behave linearly/smoothly.",
    "hint": "Depth, degree, cluster count.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q5",
    "question": "What must you immediately do if `GridSearchCV` prints **`best_params_ = {'clf__C': 100}`** right on the top edge of `[0.1, 1, 10, 100]`?",
    "shortAnswer": "**Expand your search range upward** (`[50, 100, 300, 1000]`)! Hitting a grid edge warns the true optimum probably sits outside your tested box!",
    "explanation": "Boundary wins signify unfinished search bounds.",
    "hint": "Expand past boundary winners.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q6",
    "question": "Explain **Coarse-to-Fine** tuning cleanly in two sequential stages.",
    "shortAnswer": "Stage 1: wide coarse log-sweep (`1e-4..1e3`); Stage 2: tighter dense sweep centered around Stage 1's winning neighborhood (`before certifying once on X_test`).",
    "explanation": "Combines wide reach with crisp fine precision cheaply.",
    "hint": "Wide decades first, zoom second.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q7",
    "question": "How does **Successive Halving (`HalvingGridSearchCV / HalvingRandomSearchCV`)** accelerate large tuning sweeps?",
    "shortAnswer": "Runs ALL candidates cheaply on small subsets (`1/9` of rows or small `n_estimators`), eliminates bottom 2/3 losers each round, and escalates full data strictly to top finalists!",
    "explanation": "Slashes compute 5x–15x over brute-force full fits.",
    "hint": "Bracket elimination speeds up search.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q8",
    "question": "Compare **Bayesian Optimization (`Optuna / TPE`)** vs plain `RandomizedSearchCV`.",
    "shortAnswer": "Random draws stay independent/parallelizable (`easy 60-run bursts`); **Bayesian Optimization** builds a probabilistic surrogate over past results to focus next trials intelligently toward promising peaks (`best when each fit takes minutes!`).",
    "explanation": "Choose Bayesian for expensive deep/GBDT pipelines.",
    "hint": "Bayesian learns from prior trials.",
    "level": "Basic",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q9",
    "question": "In `RandomizedSearchCV(pipe, param_distributions, n_iter=30, cv=5, random_state=42)`, how many total model fits run (`assuming refit=True`)?",
    "shortAnswer": "`30 * 5 + 1 = 151` fits (`decoupled cleanly from how many distributions sit inside param_distributions!`).",
    "explanation": "Caps tuning runtime predictably.",
    "hint": "`n_iter * K + 1`.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q10",
    "question": "Why pin **`random_state=42`** inside `RandomizedSearchCV`?",
    "shortAnswer": "Makes randomly sampled hyperparameter configurations identical across team runs & reproducible commits.",
    "explanation": "Eliminates nondeterministic grid generation.",
    "hint": "Pin random generator seed.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q11",
    "question": "Why pass **`n_jobs=-1`** cleanly onto `GridSearchCV / RandomizedSearchCV` (`and beware nested n_jobs oversubscription!`)?",
    "shortAnswer": "Parallelizes independent `(candidate, fold)` fits cleanly across all CPU cores (`keep RandomForest n_jobs=1 inside parallel GridSearchCV(n_jobs=-1) to prevent thread contention!`).",
    "explanation": "Practical tip preventing CPU thrashing.",
    "hint": "Parallelize outer search cleanly.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q12",
    "question": "If **`learning_rate` (`0.01 vs 0.1`)** and **`n_estimators` (`100..2,000`)** interact tightly in Gradient Boosting, what clean trick avoids tuning both manually?",
    "shortAnswer": "Fix a small `learning_rate` (`0.03–0.05`) and set **`n_estimators = 3000` paired with `early_stopping=True`** (`letting Validation loss auto-select optimal tree count cleanly!`).",
    "explanation": "Eliminates half the boosting search grid cleanly.",
    "hint": "Pair `lr` with Validation Early Stopping.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q13",
    "question": "Notice: why inspect **`cv_results_`** ranked table (`top 5 rows`, NOT solely `.best_params_`)?",
    "shortAnswer": "If `#2` uses `max_depth=3` scoring `88.1% ± 1.1%` right behind `#1` `max_depth=8` at `88.2% ± 3.9%`, inspecting `cv_results_` catches simpler, steadier `#2` cleanly!",
    "explanation": "Checks Train gap & Std across runner-ups.",
    "hint": "Audit Top-5 in `cv_results_`.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q14",
    "question": "In `Topic 7 Lab`, why did `3×3 Grid` score worse than `9` Random fits on identical `9`-fit budget?",
    "shortAnswer": "Because Grid wasted 9 fits inspecting strictly 3 horizontal `log_alpha` slices `[-3, -0.5, +2.0]`, stepping right across the optimum at `-1.32` without sampling inside `[-1.6, -1.0]`!",
    "explanation": "Exact mathematical illustration of Bergstra-Bengio efficiency.",
    "hint": "Random inspects 9 distinct alphas.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q15",
    "question": "Can you **Overfit Cross-Validation** by running `10,000` Bayesian Optuna steps blindly on a small `N=180` dataset?",
    "shortAnswer": "**YES!** Massive search budgets discover hyper-specific quirks inside those 180 CV folds (`Winner's Curse`)—always restrict search depth sensibly AND verify ONCE on untouched outer `X_test` (`or Nested CV!`).",
    "explanation": "Infinite automated search != guaranteed real-world improvement.",
    "hint": "Keep search budget sane + Test once.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q16",
    "question": "What happens inside `GridSearchCV` if ONE parameter combination crashes (`e.g. L1 solver incompatible with LBFGS`)?",
    "shortAnswer": "Set `error_score='raise'` during debugging to catch configuration typos immediately instead of silently skipping combinations with warnings (`error_score=np.nan default hides bugs sometimes!`).",
    "explanation": "Helpful developer safety habit.",
    "hint": "Debug with `error_score='raise'`.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q17",
    "question": "Why should **Data Scaling (`StandardScaler`)** sit INSIDE the Pipeline tuned by `GridSearchCV`, NEVER precomputed beforehand?",
    "shortAnswer": "Prevents every CV validation fold from peeking into other validation fold scales across hundreds of tuning iterations!",
    "explanation": "Zero leakage across entire tuning sweep.",
    "hint": "Keep transforms inside Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q18",
    "question": "Which distribution from **`scipy.stats`** pairs best with `RandomizedSearchCV` for `C`, `alpha`, or `learning_rate`?",
    "shortAnswer": "`scipy.stats.loguniform(1e-4, 1e2)` (`draws uniformly across orders of magnitude cleanly!`).",
    "explanation": "Modern sklearn recommendation replacing coarse integer exponents.",
    "hint": "`loguniform(low, high)`.",
    "level": "Intermediate",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q19",
    "question": "When tuning `class_weight` or decision thresholds alongside `C`, why prefer tuning threshold `tau` on **OOF (`after fitting C`)** rather than grid-multiplying `tau` inside CV?",
    "shortAnswer": "Threshold tuning requires **zero refitting** (`takes 1ms vectorized loop over probabilities!`), saving 10x compute cleanly!",
    "explanation": "Separate weight/model fitting from cheap post-fit probability thresholding.",
    "hint": "Tune cutoff post-fit cheaply on OOF.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q20",
    "question": "If `Train Score = 99%` and `CV Score = 75%` across ALL tested `alpha` values `[0.001, 0.01, 0.1]`, what happened?",
    "shortAnswer": "Grid search ceiling `alpha=0.1` stayed way too weak (`under-penalized`)—expand `alpha` logarithmically upward `[1, 10, 100, 1000]`!",
    "explanation": "Check Train vs CV together inside `cv_results_`!",
    "hint": "Raise penalty upper bound.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q21",
    "question": "Conversely, if `Train Score = 61%` and `CV Score = 60%` across ALL `C in [0.0001..0.01]`, what happened?",
    "shortAnswer": "Grid ceiling `C=0.01` remained far too regularized—expand `C` upward `[0.1, 1, 10, 100, 1000]`!",
    "explanation": "Read `Train` & `CV` dials together to aim grid expansions cleanly.",
    "hint": "Raise `C` upper bound.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q22",
    "question": "Why check **warm-up / sanity single fit timing** BEFORE launching a 200-combo tuning run?",
    "shortAnswer": "Timing 1 single fit (`e.g. 8 seconds`) immediately reveals `200 * 5 = 1,000 fits` will run `~2.2 hours`, prompting `RandomizedSearch / Halving` right upfront!",
    "explanation": "Simple time estimation prevents frozen notebooks.",
    "hint": "Time 1 fit * total_fits first.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q23",
    "question": "How does **`Warm-Start` (`or Optuna pruning`)** stop clearly terrible neural net / SGD trials early inside Epoch 5?",
    "shortAnswer": "`MedianPruner` compares Validation loss at Epoch 5 against median past trials (`killing hopeless runs 10x early cleanly!`).",
    "explanation": "Dramatic speedup in Deep Learning hyperparameter search.",
    "hint": "Kill bad learning curves early.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q24",
    "question": "Look at `GridSearchCV(..., scoring=['f1', 'roc_auc'], refit='f1')`: what does passing `refit='f1'` do?",
    "shortAnswer": "Tracks BOTH `F1` and `ROC-AUC` simultaneously in `cv_results_`, while cleanly selecting & refitting the winning **`F1`** champion automatically!",
    "explanation": "Multi-metric visibility + explicit primary selection rule.",
    "hint": "Track many; refit strictly on primary.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  },
  {
    "id": "mc-t7-q25",
    "question": "One-line mastery rule for Basic Hyperparameter Tuning?",
    "shortAnswer": "Use log-scales for continuous multipliers, pick **Random / Halving Search** over wide grids (`3+` knobs), expand any winning boundary edge, and pick top steady `CV` performers inside `Pipeline`!",
    "explanation": "Fast, disciplined search optimization.",
    "hint": "Log-scale + Random/Halving + Interior peak.",
    "level": "Advanced",
    "codeExample": "# Basic Hyperparameter Tuning"
  }
];
