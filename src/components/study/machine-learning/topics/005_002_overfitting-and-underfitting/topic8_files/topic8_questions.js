export const questions = [
  {
    "id": "ou-t8-q1",
    "question": "Name the 4 main categories of interventions for Reducing Overfitting.",
    "shortAnswer": "1) Hypothesis capacity caps (`depth, min_samples_leaf, larger k`); 2) Mathematical regularization (`L1/L2, ccp_alpha, Dropout`); 3) Ensembling via Bagging (`Random Forest`); 4) Data cleaning, dropping noise columns, Augmentation, & Early Stopping.",
    "explanation": "Structured toolkit covering data, structure, loss, and ensembling.",
    "hint": "Cap, penalize, bag, clean/augment.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q2",
    "question": "Why should feature cleanup (`dropping IDs & negative-permutation dead columns`) come BEFORE heavy hyperparameter grids?",
    "shortAnswer": "Removing noisy dimensions cuts hypothesis variance right at the source (`dropping p/N`), letting remaining parameters learn much sharper bounds cleanly!",
    "explanation": "Simpler clean inputs beat torturing penalties over garbage columns.",
    "hint": "Clean features before heavy grids.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q3",
    "question": "How does `Bagging` (`Bootstrap Aggregating`) cut Variance cleanly without changing single-model bias?",
    "shortAnswer": "Fits `B` clones across bootstrap resamples (`sampling N with replacement`) and averages predictions—averaging cancels random sample noise spikes down by `~1/B` (`up to correlation rho floor`)!",
    "explanation": "Basis of Random Forest variance defense.",
    "hint": "Average independent resamples.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q4",
    "question": "In Decision Trees, compare `Pre-pruning` vs `Post-pruning (ccp_alpha)` for reducing overfitting.",
    "shortAnswer": "Pre-pruning halts splitting greedily upfront (`fast: max_depth, min_samples_leaf`); Post-pruning grows first and prunes weakest bottom subtrees backward cleanly (`catches conditional XOR depth paths!`).",
    "explanation": "Often combined cleanly in practice.",
    "hint": "Stop early vs grow & trim.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q5",
    "question": "How does **Early Stopping** protect iterative Gradient Descent / XGBoost against overfitting?",
    "shortAnswer": "Tracks Validation loss per iteration and restores weights strictly from the epoch achieving minimal unseen Validation error (`patience` rounds before uptick).",
    "explanation": "Turns optimization duration into smooth capacity control.",
    "hint": "Restore best Val checkpoint.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q6",
    "question": "Why can adding **More Clean Training Data** (`e.g. N: 200 -> 2,000`) dramatically curb overfitting without even changing algorithm complexity?",
    "shortAnswer": "Larger `N` forces any pattern learned by free weights/leaves to prove consistency across thousands of examples rather than bending around 3 lucky outliers!",
    "explanation": "Directly lowers `df / N` Efron optimism.",
    "hint": "Larger N starves noise fit.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q7",
    "question": "How does **Data Augmentation** in Computer Vision reduce overfitting cleanly (`zero extra labeling cost!`)?",
    "shortAnswer": "Generates transformed training variants (`horizontal flips, tiny crops, rotation jitter`) inside training batches so CNNs cannot memorize exact pixel locations.",
    "explanation": "Encodes domain invariances into effective sample diversity.",
    "hint": "Random geometric invariance.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q8",
    "question": "Remember the rule: SHOULD Data Augmentation or SMOTE ever alter `X_val` or `X_test`?",
    "shortAnswer": "**NEVER!** Augment/resample strictly inside active `Train` batches/folds—evaluation sets must stay pure unaugmented real inputs.",
    "explanation": "Preserves honest validation distribution.",
    "hint": "Keep Val/Test purely genuine.",
    "level": "Basic",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q9",
    "question": "Notice: why does increasing `Dropout` from `0.0 -> 0.3` cure overfitting in dense Neural Networks?",
    "shortAnswer": "Randomly silencing 30% of activations per mini-batch prevents brittle co-adaptation between specific neurons (`acting like fast exponential weight averaging!`).",
    "explanation": "Forces distributed robust internal representations.",
    "hint": "Breaks brittle neuron reliance.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q10",
    "question": "In `Topic 8 Lab`, why did `Noise Pruning` (`selecting top 3 genuine signals strictly inside X_tr`) dramatically beat even strong `Ridge(lam=18)` (`Test RMSE` lowest!)?",
    "shortAnswer": "When 32 out of 35 columns are pure dead noise (`exact sparsity`), hard selection zeroes 32 distractors cleanly without shrinking the 3 real slopes like L2 Ridge must!",
    "explanation": "Matches classic `L1/Sparse selection` advantage over dense L2 when truth is sparse.",
    "hint": "Hard selection spares signal shrinkage.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q11",
    "question": "How does **Weight Decay (`AdamW`)** keep neural network decision boundaries smoother?",
    "shortAnswer": "Applies continuous tiny `w <- (1 - eta*lam) w` inward pull per update so individual layer weights stay compact and less sensitive to single training batch spikes.",
    "explanation": "Smoothness reduces sensitivity to input jitter.",
    "hint": "Small inward pull every step.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q12",
    "question": "Compare increasing `min_samples_leaf` vs `max_depth` in single Decision Trees:",
    "shortAnswer": "`max_depth` cuts uniformly like a ceiling everywhere; `min_samples_leaf` adapts locally (`stopping noisy thin tails while letting dense high-traffic subgroups split deeper cleanly!`).",
    "explanation": "Often smarter than rigid shallow depth caps alone.",
    "hint": "Adaptive density-aware stopping.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q13",
    "question": "What makes **ElasticNet** (`L1 + L2 mix`) great when you have 500 correlated gene features AND overfitting?",
    "shortAnswer": "L1 drops dead unrelated genes to zero cleanly while L2 stabilizes groups of correlated active genes together (`instead of arbitrarily picking just 1 clone like pure Lasso!`).",
    "explanation": "Best of both shrinkage worlds cleanly combined.",
    "hint": "Sparsity + group stability.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q14",
    "question": "Can setting `subsampling < 1.0` (`e.g. subsample=0.8, colsample_bytree=0.7`) reduce overfitting inside **XGBoost / GBDT**?",
    "shortAnswer": "YES (**Stochastic Gradient Boosting**): fitting each boosted tree strictly on 80% rows and 70% columns decorrelates residual fits and curbs variance cleanly!",
    "explanation": "Core regularization levers inside modern GBDT libraries.",
    "hint": "Row & column subsampling.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q15",
    "question": "Why does `k` move UPWARD (`e.g. 1 -> 15 -> 31`) in KNN to fight overfitting?",
    "shortAnswer": "Larger neighborhood voting averages across more surrounding training labels, smoothing out local single-outlier islands cleanly (`Var ~ 1/k`).",
    "explanation": "Inverse knob relative to tree depth.",
    "hint": "More neighbors average out noise.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q16",
    "question": "What subtle check proves your anti-overfitting fix didn't swing **too far into Underfitting**?",
    "shortAnswer": "Confirm **CV / Validation Accuracy INCREASED (`not fell!`)** alongside the shrinking `(Train - Val)` gap!",
    "explanation": "Shrink gap + preserve/improve Val score.",
    "hint": "Ensure Val score actually improves!",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q17",
    "question": "When can **Target Encoding Smoothing (`smooth=10`)** prevent categorical overfitting?",
    "shortAnswer": "Shrinks rare category averages (`2 rows`) smoothly backward toward global training mean `y_bar`, preventing single outlier categories from emitting `0.0 / 1.0` memorizations!",
    "explanation": "Essential Bayesian empirical shrinkage for high-cardinality text.",
    "hint": "Shrink rare categories to mean.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q18",
    "question": "Can **Label Smoothing (`0.9 / 0.1` instead of hard `1.0 / 0.0` targets)** help Neural Nets reduce overconfidence overfitting?",
    "shortAnswer": "Yes—prevents final logits from growing infinitely trying to push `sigmoid(z)` to `1.0000`, yielding tighter calibration and better test generalization!",
    "explanation": "Common modern classifier regularization trick.",
    "hint": "Soft targets prevent logit explosion.",
    "level": "Intermediate",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q19",
    "question": "Why should **Cross-Validation (`Stratified 5-Fold`)** verify EVERY overfitting defense attempt?",
    "shortAnswer": "Guarantees regularization gains hold uniformly across ALL cohorts (`Mean ± Std`), rather than getting lucky on one single holdout split.",
    "explanation": "Objective feedback loop for complexity tuning.",
    "hint": "Verify every fix via CV.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q20",
    "question": "In SVR / SVM, which way moves parameters to reduce overfitting (`high variance islands`)?",
    "shortAnswer": "**Decrease `C`** (`allows softer margin slack ignoring noisy dots`) AND **decrease `gamma`** (`widens smooth bell curve`)!",
    "explanation": "Smooths margins cleanly.",
    "hint": "Smaller `C`, smaller `gamma`.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q21",
    "question": "What happens if an engineer leaves `fit_intercept=False` accidentally trying to fight overfitting?",
    "shortAnswer": "Forces predictions through `(0, 0)` origin artificially—usually inflicting severe Bias distortion rather than constructive variance reduction!",
    "explanation": "Never penalize or remove intercept to fight variance.",
    "hint": "Keep intercept free!",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q22",
    "question": "How does **Model Distillation / Pruning (`or switching complex GBDT -> tuned Linear/Shallow Tree if CV ties`)** guard production?",
    "shortAnswer": "Deploying lean models verified at equal unseen CV cuts operational complexity and tail variance risk.",
    "explanation": "Simpler deployment architecture resists real-world drift.",
    "hint": "Lean ties win reliability.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q23",
    "question": "Can **Outlier Detection / Robust Loss (`Huber / MAE`)** cut regression overfitting on dirty sensor logs?",
    "shortAnswer": "YES—switching from Squared Error (`sensitive quadratically to typos`) to Linear/Huber error stops 1–2 extreme spikes from yanking fitted hyperplanes!",
    "explanation": "Protects regression models from dirty label leverage.",
    "hint": "Robust loss ignores extreme spikes.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q24",
    "question": "What diagnostic confirms **collecting extra training rows** is worth spending money on to fix residual overfitting?",
    "shortAnswer": "A `Learning Curve` where Training Error sits low, Test Error sits significantly higher, AND Test curve is visibly sloping **downward** at right edge!",
    "explanation": "Evidence-backed budget decision.",
    "hint": "Downward Test slope on Learning Curve.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  },
  {
    "id": "ou-t8-q25",
    "question": "Core action mantra for Reducing Overfitting?",
    "shortAnswer": "Clean noise features -> Standardize & Penalize (`L1/L2 / Prune / Early Stop`) -> Bag unstable trees -> Verify CV climbs & stabilizes!",
    "explanation": "Complete high-variance playbook.",
    "hint": "Clean -> Constrain -> Bag -> Verify CV.",
    "level": "Advanced",
    "codeExample": "# Reducing Overfitting"
  }
];
