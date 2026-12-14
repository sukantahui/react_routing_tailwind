export const questions = [
  {
    "id": "ou-t1-q1",
    "question": "Give Tom Mitchell's concise definition of overfitting.",
    "shortAnswer": "A model `h` overfits if a simpler hypothesis `h'` yields higher training error than `h` while achieving strictly lower error across the true overall distribution.",
    "explanation": "Precision framing balancing train vs population error.",
    "hint": "Worse true error despite better train.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q2",
    "question": "Why does overfitting ALWAYS appear worse on small noisy datasets (`N < 150`)?",
    "shortAnswer": "Fewer samples make coincidental noise patterns statistically easy to match exactly with modest parameter counts.",
    "explanation": "Small sample pools lack redundancy to average outliers down.",
    "hint": "Fewer rows = easier memorization.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q3",
    "question": "Can an overfitted classifier STILL accurately classify some unseen validation points near dense interior clusters?",
    "shortAnswer": "Yes—overfitting hurts worst near noisy outliers, sparse corners, boundary edges, and shifted populations (`explaining ~70% not 0%`).",
    "explanation": "Partial failure rather than total collapse tricks beginners.",
    "hint": "Breaks unevenly across tails.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q4",
    "question": "Look at `Topic 1 Lab`: why did `Degree 16` score TINY Train RMSE while exploding True Test RMSE?",
    "shortAnswer": "`Degree 16` bent sharply upward/downward through the 2 corrupted outlier mistakes—fitting data-entry errors rather than true parabolic tide!",
    "explanation": "Overfitting treats noise outliers as gospel.",
    "hint": "Bends directly through outlier mistakes.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q5",
    "question": "What visual pattern identifies overfitting in a 2D classification decision boundary plot?",
    "shortAnswer": "Isolated tiny islands, slivers, and jagged pockets wrapping individual opposite-class outliers inside majority regions.",
    "explanation": "Smooth boundaries resist isolated label noise.",
    "hint": "Tiny isolated islands.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q6",
    "question": "How does overfitting affect `predict_proba` probability calibration?",
    "shortAnswer": "Emits extreme overconfident `0.00 / 1.00` outputs on pure singleton regions, spiking unseen **Log-Loss / Brier Score** drastically.",
    "explanation": "Extreme confidence + unseen misses punish Log-Loss heavily.",
    "hint": "Severe overconfidence.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q7",
    "question": "What warning sign shows up inside `coef_` weights when multivariate Linear/Poly Regression overfits collinear columns?",
    "shortAnswer": "Massive positive weights cancelled immediately by nearly identical massive negative weights (`e.g. +14,200 and -14,195`).",
    "explanation": "High L2 norm `||w||` flags numerical overfitting immediately.",
    "hint": "Giant opposing +/- weights.",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q8",
    "question": "True or False: 'Linear Regression with ONLY 2 input features (`d=2`) can NEVER overfit severely.'",
    "shortAnswer": "Depends—if you have `N = 3` points with label noise, 3 weights (`intercept + w1 + w2`) fit all 3 noisy points with ZERO residual (`exact memorization!`), whereas on `N = 5,000` points it will underfit curves (`too rigid`).",
    "explanation": "Overfitting depends on ratio of `Effective Complexity` vs `Sample Size N`!",
    "hint": "Compare `df` relative to `N`!",
    "level": "Basic",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q9",
    "question": "Why do `100` training epochs of XGBoost / Gradient Descent sometimes perform BETTER on Test than `2,000` epochs?",
    "shortAnswer": "Later optimization iterations begin chasing subtle residual training label noise (`requiring Early Stopping on Validation loss`).",
    "explanation": "Duration of optimization expands effective capacity.",
    "hint": "Too many iterations overfit.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q10",
    "question": "Can a `Random Forest` overfit noisier datasets even though bagging averages trees?",
    "shortAnswer": "Yes—if individual deep leaves fit correlated systemic leaks/noise, or if `min_samples_leaf=1` on high-noise continuous targets (`though far less than a single tree!`).",
    "explanation": "Setting `min_samples_leaf >= 5` & `max_features='sqrt'` helps.",
    "hint": "Noise + shallow ensemble still tunes!",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q11",
    "question": "Explain 'Overfitting the Benchmark / Leaderboard' cleanly.",
    "shortAnswer": "When researchers or competitors tune hyperparameters 500 times directly against a public test split until random noise alignment wins.",
    "explanation": "Reason final clinical/ML releases seal completely unseen test cohorts.",
    "hint": "Over-tuning against test split.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q12",
    "question": "Why does removing outlier typos cleanly help prevent overfitting without necessarily reducing polynomial degree?",
    "shortAnswer": "Clean training data lowers variance distortion around extreme noisy deviations—yet structural regularization stays wise too.",
    "explanation": "Data cleaning complements mathematical regularization.",
    "hint": "Clean garbage observations.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q13",
    "question": "Notice: what happens to `CV Fold Std` when a model overfits badly?",
    "shortAnswer": "Fold-to-fold standard deviation balloons (`e.g. ±8%–12%`) because different subsets contain different random outlier sets!",
    "explanation": "High CV variance = unstable overfit solution.",
    "hint": "Wide CV standard deviation.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q14",
    "question": "Does overfitting hurt **Precision** or **Recall** selectively, or degrade overall unseen quality?",
    "shortAnswer": "Usually degrades BOTH unseen Precision & Recall (`overall F1 & AUC`), though overfit minority islands can distort calibration unpredictably.",
    "explanation": "Expect broad out-of-sample drop.",
    "hint": "General drop across metrics.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q15",
    "question": "Why did `Zhang et al. (2017)`'s randomized-label Neural Network experiment redefine overfitting intuition?",
    "shortAnswer": "Showed modern deep networks easily reach **100% training accuracy on totally random gibberish labels**, proving empirical training error zero implies ZERO generalization by itself!",
    "explanation": "Foundational modern deep-learning warning.",
    "hint": "Fits pure gibberish to 100%.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q16",
    "question": "If your `DecisionTreeClassifier` creates `380` leaves on `600` training rows, is it almost certainly overfitting?",
    "shortAnswer": "YES—averaging barely `1.58` training examples per rule means massive leaf fragmentation and memorization!",
    "explanation": "Target `>= 10–30` rows per leaf on noisy tabular sets.",
    "hint": "1.5 rows/leaf = red alert!",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q17",
    "question": "Compare overfitting fixes: why does adding more features (`Feature Expansion`) make overfitting **WORSE** rather than better?",
    "shortAnswer": "Adding extra weak columns expands hypothesis space further (`more spurious chance correlations to fit`)—only add high-signal features or pair with regularization!",
    "explanation": "Don't throw 50 raw columns at overfit models.",
    "hint": "Extra columns add df.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q18",
    "question": "How does **Data Augmentation** (`flipping, cropping images`) prevent overfitting without collecting new labels?",
    "shortAnswer": "Teaches exact desired invariances and widens training diversity so exact training pixel quirks can't memorize!",
    "explanation": "Injects invariant training variety.",
    "hint": "Widens effective training pool.",
    "level": "Intermediate",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q19",
    "question": "Can **Ensemble Blending** reduce single-model overfitting safely?",
    "shortAnswer": "Bagging diverse independent/regularized models (`Random Forest`) averages away individual random variance spikes smoothly!",
    "explanation": "Diversified averaging lowers variance.",
    "hint": "Averaging cancels jitter.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q20",
    "question": "Spot the overfitting metric pair cleanly: Pair A (`Train 89%, Test 88%`), Pair B (`Train 98%, Test 67%`), Pair C (`Train 61%, Test 60%`).",
    "shortAnswer": "**Pair B** (`31%` Train-over-Test gap).",
    "explanation": "Pair A is healthy fit; Pair C is underfit.",
    "hint": "Wide drop from Train -> Test.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q21",
    "question": "Does an overfitted model stay stable if you drop just 15% of training rows and re-fit?",
    "shortAnswer": "No—Decision splits near the root or polynomial boundary tails visibly swing drastically (`defining High Variance!`).",
    "explanation": "Stability check via bootstrap resamples exposes overfitting instantly.",
    "hint": "Wildly unstable under re-sampling.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q22",
    "question": "What role does **Validation Loss Monitoring** play against overfitting during gradient boosting?",
    "shortAnswer": "Spots the exact boosting round where validation loss bottoms out and begins turning upward (`triggering early stopping!`).",
    "explanation": "Halts optimization before noise-fitting phase begins.",
    "hint": "Stop right at Val minimum.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q23",
    "question": "Why is `Feature Scaling` NOT a direct cure for Decision Tree overfitting?",
    "shortAnswer": "Trees depend strictly on rank orderings—scaling variables leaves identical overfitted depth/leaf partitions untouched!",
    "explanation": "Overfit trees need `max_depth / min_samples_leaf / ccp_alpha`, NOT `StandardScaler`.",
    "hint": "Scaling doesn't prune trees.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q24",
    "question": "Can a logistic regression model without interactions STILL overfit wide high-dimensional genomics data (`N = 80 patients, p = 20,000 genes`)?",
    "shortAnswer": "**YES!** Whenever feature count `p > N_train` without regularization, linear weights solve `X w = y` with `0` training error (`overfitting severely!`).",
    "explanation": "Wide `p >> N` regimes demand L1/L2 Ridge/ElasticNet heavily!",
    "hint": "`p >> N` overfits even linearly!",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  },
  {
    "id": "ou-t1-q25",
    "question": "Summary of Overfitting?",
    "shortAnswer": "Excess complexity + finite noisy data -> memorizing sample quirks (`Train >> Test`) -> cured via regularization, pruning, early stopping, bagging, or more clean data.",
    "explanation": "Core battle in predictive modeling.",
    "hint": "Tame excess capacity.",
    "level": "Advanced",
    "codeExample": "# Overfitting"
  }
];
