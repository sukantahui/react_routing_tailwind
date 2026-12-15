export const questions = [
  {
    "id": "mc-t2-q1",
    "question": "Contrast Model Parameters vs Hyperparameters clearly in two crisp lines.",
    "shortAnswer": "**Parameters** are internal numerical values (`w, b, split thresholds`) learned automatically from `X_train` during `.fit()`; **Hyperparameters** (`alpha, max_depth, k, lr`) are external structural settings fixed BEFORE `.fit()` and tuned on Validation / CV.",
    "explanation": "Two distinct optimization loops.",
    "hint": "Inside `.fit()` vs Before `.fit()`.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q2",
    "question": "In `scikit-learn`, what visual naming convention distinguishes post-fit **Learned Attributes** from constructor **Hyperparameters**?",
    "shortAnswer": "Fitted learned attributes (`coef_, intercept_, classes_, feature_importances_, tree_`) end with a **trailing underscore (`_`)**!",
    "explanation": "Prevents accidental pre-fit access cleanly (`NotFittedError`).",
    "hint": "Trailing `_` = learned in fit.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q3",
    "question": "Identify whether exact CART node rule `Age <= 34.5` is a Learned Parameter or Hyperparameter.",
    "shortAnswer": "**Learned Parameter** (`selected greedily from X_train Gini/MSE splits inside .fit()`), whereas `max_depth` & `min_samples_leaf` constraining search are **Hyperparameters**!",
    "explanation": "Non-parametric models still fit data-driven thresholds.",
    "hint": "Split cutoff `34.5` is learned!",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q4",
    "question": "Identify exact Learned Parameters inside **`KMeans(n_clusters=4)`** vs its Hyperparameters:",
    "shortAnswer": "Hyperparameter: **`n_clusters=4` (`init, n_init`)**; Learned Parameters: **`cluster_centers_`** (`4 centroids computed from X_train`) + `labels_`.",
    "explanation": "Unsupervised estimators follow identical distinction cleanly.",
    "hint": "Centroids are learned; `K` is hyperparam.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q5",
    "question": "Why can't `GridSearch` simply run `for lam in ...: pick lam with MIN TRAINING LOSS`?",
    "shortAnswer": "Training loss strictly drops toward minimum at zero regularization (`lam = 0`, `max_depth = None`)—so tuning hyperparameters on `X_train` guarantees overfitting!",
    "explanation": "Forces an outer held-out Validation/CV objective.",
    "hint": "Train always picks `lam = 0`.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q6",
    "question": "Name 3 standard Hyperparameters of a **Neural Network (MLP)** vs its Learned Parameters.",
    "shortAnswer": "Hyperparameters: `hidden_layer_sizes`, `learning_rate`, `dropout_rate`, `l2 weight_decay`, `batch_size`; Learned Parameters: layer weight matrices `W` & bias vectors `b` (`coefs_, intercepts_`).",
    "explanation": "Architecture & optimizer controls sit outside `.fit()`.",
    "hint": "Architecture/lr vs `W, b`.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q7",
    "question": "Why is **Classification Cutoff Threshold (`e.g. tau = 0.28 vs 0.50`)** treated strictly as a Hyperparameter?",
    "shortAnswer": "Tuned against Validation / OOF precision-recall / profit curves rather than fitted inside Training weights—peeking at `X_test` to pick `tau` causes selection bias!",
    "explanation": "Optimize `tau` strictly on Val / OOF.",
    "hint": "Optimize cutoff on Val/OOF.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q8",
    "question": "In **KNN (`KNeighborsClassifier`)**, how many weights `coef_` are learned inside `.fit()`?",
    "shortAnswer": "Zero parametric weights (`stores scaled X_train, y_train` cleanly as lookup reference), while **`k` (`n_neighbors`) & `metric` (`Euclidean/Manhattan`)** act as key tunable Hyperparameters!",
    "explanation": "Non-parametric instance-based learning.",
    "hint": "Stores points; tunes `k` & `metric`.",
    "level": "Basic",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q9",
    "question": "In `Pipeline([('imp', SimpleImputer()), ('reg', Ridge())])`, what parameter name syntax passes candidate hyperparameter grids cleanly into `GridSearchCV`?",
    "shortAnswer": "`<step_name>__<param>` double underscore syntax: `{'imp__strategy': ['mean', 'median'], 'reg__alpha': [0.1, 1.0, 10.0]}`.",
    "explanation": "Routes tuning across ALL pipeline steps seamlessly.",
    "hint": "Double-underscore routing.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q10",
    "question": "Wait: are **`SimpleImputer`'s computed column medians (`statistics_`)** Parameters or Hyperparameters?",
    "shortAnswer": "**Learned Parameters** (`fitted on X_train` cleanly—hence trailing underscore `statistics_`), while choosing `'mean' vs 'median'` (`strategy`) is the **Hyperparameter**!",
    "explanation": "Explains why calling `SimpleImputer().fit_transform(X_all)` before split leaks Learned Parameters!",
    "hint": "`strategy` vs `statistics_`.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q11",
    "question": "Same logic: in **`StandardScaler()`**, classify `with_std=True` vs `mean_` & `scale_`!",
    "shortAnswer": "`with_std=True` = Hyperparameter; `mean_` & `scale_` = **Learned Parameters** fitted strictly inside `X_train`.",
    "explanation": "Reinforces trailing `_` rule uniformly across preprocessors.",
    "hint": "Notice trailing underscore `_`.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q12",
    "question": "Why does `RidgeCV` attach **`alpha_`** (`with _`), while `Ridge` uses **`alpha`** (`no _`)?",
    "shortAnswer": "`RidgeCV` turns penalty choice into a learned cross-validated result (`alpha_`), whereas plain `Ridge` keeps `alpha` fixed beforehand!",
    "explanation": "Clean consistency across sklearn estimators.",
    "hint": "Fitted during `.fit()` -> `alpha_`.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q13",
    "question": "What happens if `Pipeline` has **`max_iter`** too tiny inside `LogisticRegression(max_iter=20)`?",
    "shortAnswer": "An optimization Hyperparameter (`step budget`) prevents Learned Parameters `coef_` from reaching true optimal training convergence cleanly!",
    "explanation": "Hyperparameters directly control parameter solver health.",
    "hint": "Step cap freezes weights early.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q14",
    "question": "Compare **Black-Box Hyperparameter Optimization (`Grid / Random / Bayesian Optuna`)** vs closed-form Parameters (`OLS / SVD`):",
    "shortAnswer": "Parameters often enjoy smooth convex derivatives (`Gradient Descent / Matrix Solve`); Hyperparameters sit discontinuously/non-convexly outside `.fit()`, requiring CV black-box exploration!",
    "explanation": "Why tuning `max_depth` uses CV searches instead of gradients.",
    "hint": "Outer non-differentiable validation search.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q15",
    "question": "In **PCA**, distinguish `n_components` from `components_`!",
    "shortAnswer": "`n_components` = Hyperparameter specifying compressed rank; `components_` = **Learned Parameters** (eigenvector projection axes fitted from `X_train`).",
    "explanation": "Consistent trailing underscore `_` insight!",
    "hint": "Count vs projection vectors.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q16",
    "question": "Notice: why is **`random_state=42`** strictly a reproducibility config seed (`seed`), NOT a tunable accuracy hyperparameter?",
    "shortAnswer": "Never 'tune' `random_state` across `[1..100]` picking whichever lucky seed scored highest (`pure random split-shopping!`). Pin `42` (`or average across multiple seeds!`).",
    "explanation": "Treating `random_state` as tunable leaks split luck!",
    "hint": "Never optimize `random_state`!",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q17",
    "question": "How many **Learned Parameters** does an intercept-enabled Multivariate OLS model with `12` numeric features hold?",
    "shortAnswer": "**`13`** (`12 slopes w_1..w_12` + `1 intercept b`).",
    "explanation": "Count `d + 1` weights.",
    "hint": "`d + 1`.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q18",
    "question": "How many Learned Parameters exist roughly inside a **Linear Decision Stump (`max_depth=1`)** vs a **`Depth-3` tree** (`internal nodes = 7`)?",
    "shortAnswer": "Depth 1: 1 split `(feature_idx, threshold)` + 2 leaf values; Depth 3: up to `7` internal `(feature_idx, threshold)` pairs + `8` leaf class predictions/probabilities.",
    "explanation": "Learned parameters scale with actual tree nodes created.",
    "hint": "Each internal node learns `(j, t)`.",
    "level": "Intermediate",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q19",
    "question": "Can **Hyperparameters** be tuned continuously via meta-gradients in specialized research (`Bilevel Hypergradient`)?",
    "shortAnswer": "Yes in advanced AutoML (`differentiating smooth validation loss w.r.t. L2 penalty`), though tabular production overwhelmingly prefers CV `RandomizedSearchCV / Optuna / HalvingSearch`!",
    "explanation": "Pragmatic ML relies cleanly on CV + Bayesian/Random search.",
    "hint": "CV search dominates practically.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q20",
    "question": "Wait: if a column name typo `'reg_alpha'` (1 underscore) instead of `'reg__alpha'` (2 underscores) enters `GridSearchCV`, what triggers?",
    "shortAnswer": "`ValueError: Invalid parameter 'reg_alpha' for estimator Pipeline` immediately cleanly stopping silent typos!",
    "explanation": "Inspect `pipe.get_params().keys()` whenever uncertain.",
    "hint": "Check `pipe.get_params()`.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q21",
    "question": "If you refit optimal `lam*` found via CV across full `Train_Pool` (`Topic 2 Lab`), do the **Learned Parameters `w_`** adjust slightly while **`lam*`** stays locked?",
    "shortAnswer": "**YES!** Refitting feeds all 100% of `Train_Pool` into `fit_inner_parameters` so `b_, w_` refine cleanly on more examples while tuned hyperparameter `lam*` remains frozen!",
    "explanation": "Exact distinction inside `GridSearchCV(refit=True)`.",
    "hint": "Weights update on full pool; `lam*` stays frozen.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q22",
    "question": "In **Gradient Boosting**, list 3 key Hyperparameters controlling Bias-Variance cleanly:",
    "shortAnswer": "`n_estimators` (`tree count`), `learning_rate` (`shrinkage step`), `max_depth` (`interaction depth`), plus `min_samples_leaf / subsample / l2_regularization`.",
    "explanation": "Core boosting knobs tuned jointly.",
    "hint": "Trees + lr + depth.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q23",
    "question": "What happens if an engineer saves ONLY `model.best_params_` (`hyperparameters JSON`) without running `.fit()` or saving learned weights (`joblib`)?",
    "shortAnswer": "You saved strictly the tuning recipe (`not the trained predictive weights!`), requiring re-fitting `.fit(X_train, y_train)` before serving live inference!",
    "explanation": "Hyperparams = recipe; Learned params = cooked model.",
    "hint": "Recipe vs cooked weights.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q24",
    "question": "How should **Preprocessing Hyperparameters** (`e.g. TfidfVectorizer ngram_range=(1,1) vs (1,2)`) be validated cleanly?",
    "shortAnswer": "Include directly in `Pipeline` + `GridSearchCV` alongside model regularization knobs so cross-validation scores complete end-to-end interactions!",
    "explanation": "Prevents suboptimal decoupled tuning.",
    "hint": "Tune preprocessing + model jointly.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  },
  {
    "id": "mc-t2-q25",
    "question": "Core 1-sentence distinction?",
    "shortAnswer": "Parameters are fitted internally on `(X_train, y_train)` to learn data patterns; Hyperparameters sit externally before `.fit()` and are selected strictly via Validation / CV to govern complexity!",
    "explanation": "Clean foundation of optimization & selection.",
    "hint": "Train fits weights; CV picks knobs.",
    "level": "Advanced",
    "codeExample": "# Parameters vs Hyperparameters"
  }
];
