export const questions = [
  {
    "id": "ou-t6-q1",
    "question": "List the 5 core engineering causes behind Overfitting.",
    "shortAnswer": "1) Excess model capacity (`max_depth=None`); 2) Too few training rows relative to features (`high p/N`); 3) Surrogate IDs/irrelevant noise columns; 4) Heavy label noise/outliers; 5) Unregularized multicollinearity or excessive training iterations.",
    "explanation": "Covers architectural, data, and optimization drivers.",
    "hint": "Capacity, small N, noise/IDs, outliers, epochs.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q2",
    "question": "Why does `p >= N_train` ALWAYS force OLS training residual error to exact zero (`even on random noise`)?",
    "shortAnswer": "Solving `N` linear equations in `>= N` unconstrained unknowns always finds an exact interpolating hyperplane—consuming all degrees of freedom memorizing training labels!",
    "explanation": "Zero residual = zero out-of-sample generalization.",
    "hint": "Underdetermined linear fit interpolates noise.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q3",
    "question": "Explain why **Near-Duplicate Collinear Columns** (`x4 = x1 + 1e-4*noise`) inflate weight norm `||w||` wildly in `Topic 6 Lab`!",
    "shortAnswer": "`(X^T X)` turns nearly singular (`det -> 0`), making inverse matrix `(X^T X)^(-1)` gigantic so small noise swings push `w1 = +4000, w4 = -3997`!",
    "explanation": "Adding L2 Ridge fixes ill-conditioned `X^T X` cleanly.",
    "hint": "Near-singular matrix explosion.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q4",
    "question": "How do unique identifiers (`StudentRollNo, TransactionID`) cause instant overfitting in Decision Trees?",
    "shortAnswer": "Trees discover exact splits (`RollNo == 42`) isolating individual noisy students into 100%-pure 1-row leaves with zero applicability to future batches.",
    "explanation": "Strip administrative metadata upfront.",
    "hint": "Unique keys isolate singletons.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q5",
    "question": "What is Harrell's **Events-Per-Variable (`EPV >= 10`)** rule against overfitting?",
    "shortAnswer": "Keep at least `10` minority-outcome events (`or samples`) per unpenalized predictor parameter `p` (`N_minority >= 10 * p`).",
    "explanation": "Prevents clinical logistic overfitting on small cohorts.",
    "hint": "10+ events per parameter.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q6",
    "question": "Why does increasing **training epochs / boosting iterations** (`from 50 to 5,000` without Early Stopping) cause late overfitting?",
    "shortAnswer": "Early steps capture dominant clean trends; later steps fine-tune weights solely around stubborn residual outlier points!",
    "explanation": "Validate loss per epoch cleanly.",
    "hint": "Late epochs fit stubborn outliers.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q7",
    "question": "Compare how **Unbalanced Outliers** affect Mean Squared Error regression vs Decision Trees (`max_depth=None`).",
    "shortAnswer": "Squared residuals pull regression planes sharply toward outliers (`high leverage`), while unpruned trees wrap dedicated singleton pockets tightly around them!",
    "explanation": "Both overfit differently—prune leaves or use Huber loss!",
    "hint": "Slopes bend; trees isolate pockets.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q8",
    "question": "Why does `OneHotEncoder` on a high-cardinality free-text/ZIP column (`2,000` rare levels over `3,000` rows) drive overfitting cleanly?",
    "shortAnswer": "Spawns ~2,000 indicator columns holding barely `1–2` samples each—giving linear/tree learners private flags to memorize individual records!",
    "explanation": "Use `min_frequency` grouping or drop rare levels cleanly.",
    "hint": "Rare OHE levels act like IDs.",
    "level": "Basic",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q9",
    "question": "Can **Data Augmentation Mistakes** (`e.g. applying identical duplicate copies cleanly without randomness`) worsen overfitting?",
    "shortAnswer": "Blindly duplicating rows (`upsampling by copy-paste`) does NOT create genuine sample diversity—giving rare outliers heavier identical weights!",
    "explanation": "Prefer true geometric variance or proper `class_weight` balancing inside folds.",
    "hint": "Duplication doesn't equal new info.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q10",
    "question": "Why can training an RBF SVM with huge `C = 10,000` AND huge `gamma = 50` on noisy 2D dots severely overfit?",
    "shortAnswer": "Narrow Gaussian kernel `gamma=50` turns every training point into an isolated needle island forced right through noisy dots by massive slack penalty `C=10,000`!",
    "explanation": "Double hyperparameter variance trap in RBF SVM.",
    "hint": "Narrow spikes + zero slack tolerance.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q11",
    "question": "What happens when engineers repeatedly cherry-pick features directly off `X_test` accuracy?",
    "shortAnswer": "Human feature-search overfitting: spurious accidental correlations in `X_test` steer column selection, ruining real out-of-sample reliability.",
    "explanation": "Always perform feature selection inside inner CV folds.",
    "hint": "Human snooping overfits too.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q12",
    "question": "Notice: why do **Small Validation Sets (`N_val = 30`)** indirectly cause overfitting?",
    "shortAnswer": "Picking hyperparameters over tiny validation pools chases random boundary luck (`Winner's Curse`), choosing overly brittle complex settings.",
    "explanation": "Fix using 5-Fold Stratified CV.",
    "hint": "Tiny val crowns noisy winners.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q13",
    "question": "Does insufficient training sample diversity (`e.g. training ONLY on urban hospitals to predict nationwide patients`) cause Overfitting?",
    "shortAnswer": "Overfits strictly to local urban idiosyncrasies (`domain overfitting`), failing when deployed nationwide across rural populations!",
    "explanation": "Ensure representative sampling across target deployment coverage.",
    "hint": "Narrow sample domain overfits locally.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q14",
    "question": "Why does adding **unscaled polynomial interaction products** worsen numerical conditioning and overfitting simultaneously?",
    "shortAnswer": "`x^6` climbs into billions while `x` stays small, causing gradient steps & collinear matrices (`Vandermonde matrix`) to become severely ill-conditioned!",
    "explanation": "Always `StandardScaler` polynomial features AND pair with `Ridge`!",
    "hint": "Vandermonde columns correlate badly.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q15",
    "question": "How does `k=1` Nearest Neighbor guarantee overfitting whenever Bayes noise > 0?",
    "shortAnswer": "Zero neighbor smoothing lets every single mislabeled training point create an immediate wrong bubble around itself in test space!",
    "explanation": "Raise `k` cleanly via CV.",
    "hint": "Noisy single neighbor traps space.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q16",
    "question": "If an unregularized `DecisionTreeClassifier` hits `Train Acc = 100%` on a dataset known to contain `10%` human survey typos, what MUST have happened?",
    "shortAnswer": "The tree definitely created fragile micro-splits isolating those `10%` corrupted typos cleanly into fake pure leaves (`overfitting confirmed without even looking at Test!`).",
    "explanation": "Impossible to separate genuine human errors cleanly without memorizing quirks.",
    "hint": "Cannot exceed Bayes ceiling without overfit.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q17",
    "question": "Why can **Target Encoding** categorical values (`e.g. City -> mean(y|City)`) computed carelessly cause extreme overfitting?",
    "shortAnswer": "If computed directly across `Train` without **Out-Of-Fold smoothing (`or additive m-estimate smoothing`)**, rare categories with 1 row map straight to `y_i` (`1.0` or `0.0`!), leaking target labels right inside `X_train`!",
    "explanation": "Use `sklearn TargetEncoder` which builds built-in internal cross-fitting cleanly!",
    "hint": "Naive target encoding leaks `y` directly!",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q18",
    "question": "How does **Excessive Network Width / Depth** on tiny tables (`e.g. 5-layer MLP on 200 CSV rows`) lead to overfitting?",
    "shortAnswer": "Tens of thousands of weights cleanly overwhelm 200 equations, fitting noise instantly unless stopped early & regularized heavily (`usually beaten badly by lean Ridge/CART`).",
    "explanation": "Match model scale to data scale.",
    "hint": "10,000 weights on 200 rows overfit.",
    "level": "Intermediate",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q19",
    "question": "When can **Bootstrapping / Resampling** slightly fool unguarded pipelines into overfitting?",
    "shortAnswer": "Never run `cross_val_score` AFTER applying oversampling/`SMOTE`: duplicated/neighboring points leak across splits, making overfit look invisible!",
    "explanation": "Oversample strictly per training fold.",
    "hint": "Order splits BEFORE resampling.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q20",
    "question": "Does missing-value fill (`-999`) cause overfitting cleanly by itself?",
    "shortAnswer": "Usually causes slight awkward boundary distortions if uncalibrated (`add_indicator=True + train median` is cleaner), though `-999` + deep tree can branch sharply on missing-cohort noise!",
    "explanation": "Clean missingness flags avoid sharp artifact splits.",
    "hint": "Keep explicit clean missingness indicators.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q21",
    "question": "Look at `Cause 1` in Topic 6 Lab: why did `Test RMSE` explode (`0.5 -> >1.2`) merely by appending 95 totally independent Gaussian noise columns?",
    "shortAnswer": "Because 98 unconstrained parameters chasing 120 rows absorbed 80% of sample degrees of freedom into accidental correlations inside useless random columns!",
    "explanation": "Irrelevant variables actively degrade linear accuracy!",
    "hint": "Noise columns consume df.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q22",
    "question": "What simple sanity check before training warns you immediately about `Collinearity` overfitting causes?",
    "shortAnswer": "Compute correlation matrix (`X.corr()`) or Variance Inflation Factor (`VIF > 10`) on numeric predictors beforehand!",
    "explanation": "Catches duplicate / near-linear dependent columns immediately.",
    "hint": "Check `corr()` & `VIF` upfront.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q23",
    "question": "Why does `class_weight={1: 1000}` (`extreme weighting`) sometimes trigger localized false-positive overfitting?",
    "shortAnswer": "Forcing 1 noisy minority outlier to act as `1,000` training samples makes boundaries carve huge awkward detours purely around noisy minority outliers!",
    "explanation": "Tune `class_weight` moderately via CV instead of arbitrary huge ratios.",
    "hint": "Huge class weight amplifies minority outliers.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q24",
    "question": "Can setting `random_state` fix structural overfitting?",
    "shortAnswer": "No—`random_state` only reproduces the *same* overfitting cleanly; real structural controls (`depth, penalty, N, cleaning`) are required!",
    "explanation": "Reproducibility != generalization.",
    "hint": "Seed repeats bugs cleanly.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  },
  {
    "id": "ou-t6-q25",
    "question": "Single core insight on Causes of Overfitting?",
    "shortAnswer": "Overfitting thrives wherever free hypothesis capacity (`depth, p, epochs, ||w||`) vastly outpaces clean, independent training signal (`N`, SNR).",
    "explanation": "Keep `Capacity / Clean_Signal` tightly balanced.",
    "hint": "Excess capacity vs scarce clean signal.",
    "level": "Advanced",
    "codeExample": "# Causes of Overfitting"
  }
];
