export const questions = [
  {
    "id": "mc-t1-q1",
    "question": "Define a Machine Learning Baseline Model concisely.",
    "shortAnswer": "A simple, fast, transparent reference benchmark (`Dummy`, heuristic, or plain Linear/Logistic) quantifying minimum floor performance before investing in complex models.",
    "explanation": "Sanity anchor for every ML pipeline.",
    "hint": "Minimum honest benchmark.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q2",
    "question": "Name standard Tier-0 baselines for Classification, Regression, and Time-Series.",
    "shortAnswer": "Classification: `DummyClassifier(most_frequent / stratified)`; Regression: `DummyRegressor(mean / median)`; Time-Series: **Naive Persistence (`ŷ_t = y_{t-1}`)**!",
    "explanation": "Covers all three core tabular task types.",
    "hint": "Mode, Mean, Last-Value.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q3",
    "question": "Look at `Topic 1 Lab`: why did `Dummy Majority` score `~94% Accuracy` while printing `0.00 Recall` and `0.00 F1`?",
    "shortAnswer": "Because 94% of records are class 0 (`all-zero guessing scores 94%`), yet missing 100% of positives leaves TP = 0 (`Recall = F1 = 0.00`)!",
    "explanation": "Instantly cures blind accuracy illusions.",
    "hint": "Zero TP -> zero F1.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q4",
    "question": "What **Test `R^2`** does a `DummyRegressor(strategy='mean')` (`predicting y_bar_train everywhere`) yield approximately?",
    "shortAnswer": "**`~0.00`** (`by exact definition of R² = 1 - SSE_model / SSE_mean_baseline!`).",
    "explanation": "Negative Test `R^2` means your complex regressor literally underperformed guessing the average!",
    "hint": "Baseline equals `R² = 0`.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q5",
    "question": "What does a **Negative `R²` score** (`e.g. R² = -0.35`) on `X_test` tell you immediately relative to `DummyRegressor(mean)`?",
    "shortAnswer": "Your model achieved **worse squared error than simply guessing the constant training mean `mean(y_train)`** (`massive overfit or pipeline mismatch bug!`).",
    "explanation": "Red alert diagnostic relative to baseline.",
    "hint": "Worse than constant mean!",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q6",
    "question": "Explain **MASE (`Mean Absolute Scaled Error`)** in time-series baseline benchmarking.",
    "shortAnswer": "`MAE_model / MAE_persistence`: values strictly `< 1.0` beat simply copying the last known step `y_{t-1}`; values `> 1.0` fail naive forecasting!",
    "explanation": "Clears misleading high-correlation `R2=0.95` lag illusions.",
    "hint": "`< 1.0` beats yesterday.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q7",
    "question": "Why build a **Business Heuristic Baseline** (`existing manual rule`) right next to `DummyClassifier`?",
    "shortAnswer": "Company deployments rarely compare against random `Dummy`—your ML pipeline must justify cost by beating existing `if-else` legacy business rules cleanly!",
    "explanation": "Measures true incremental commercial ROI.",
    "hint": "Beat existing company rules.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q8",
    "question": "Which hidden pipeline bugs do Day-1 baselines immediately expose?",
    "shortAnswer": "Swapped label polarity (`0` vs `1`), target-data index misalignment, extreme missing-value handling mistakes, or wrong evaluation polarity.",
    "explanation": "Cheap sanity gate before long training runs.",
    "hint": "Pipeline wiring smoke-test.",
    "level": "Basic",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q9",
    "question": "When can a **Tier-1 Linear / Logistic Baseline** literally become the shipped **Production Model**?",
    "shortAnswer": "Whenever advanced GBDT/Neural tuning adds `< 1%` gain (`inside CV error noise`) while Tier-1 runs `50x` faster, cleaner, and auditable!",
    "explanation": "Operational maturity favors simplicity when margins tie.",
    "hint": "Ship simple if complex adds <1%.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q10",
    "question": "Compare `DummyClassifier(strategy='most_frequent')` vs `DummyClassifier(strategy='stratified')` ROC-AUC:",
    "shortAnswer": "Both yield expected **`ROC-AUC = 0.50`** (`random tie/uniform probability ranking`), though `'stratified'` gives small random positive Precision equal to base rate `p` instead of `0/0`.",
    "explanation": "Know exact `DummyClassifier` strategies (`most_frequent, prior, stratified, uniform`).",
    "hint": "Both give ~0.50 AUC.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q11",
    "question": "Why should `DummyRegressor(strategy='median')` replace `'mean'` when evaluating **MAE (`L1` error)** baseline?",
    "shortAnswer": "Mathematically the constant minimizing `Sum |y_i - c|` (`MAE`) is exact sample **`median`** (whereas **`mean`** minimizes `MSE`)!",
    "explanation": "Match baseline summary statistic cleanly to chosen loss function!",
    "hint": "Mean fits MSE; Median fits MAE.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q12",
    "question": "Wait: how do you compute a **Zero-Leak Baseline** cleanly? Can `DummyRegressor(mean)` compute `mean(y_test)` on Test?",
    "shortAnswer": "**NEVER!** Even `DummyRegressor` MUST fit `mean(y_train)` strictly on `Train` and predict constant `mean(y_train)` across `X_test` (`causing small negative R² if distributions drift!`).",
    "explanation": "Keep zero leakage even inside trivial baseline code.",
    "hint": "Fit Dummy strictly on Train.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q13",
    "question": "What **Baseline** fits seasonal weekly retail store sales (`e.g. Sunday peak vs Tuesday lull`) far better than `y_{t-1}` (`Monday -> Tuesday`)?",
    "shortAnswer": "**Seasonal Naive Persistence (`ŷ_t = y_{t - 7}`)** (`predicting this Tuesday using last Tuesday!`).",
    "explanation": "Respects dominant weekly seasonality cleanly before complex ARIMA/Prophet/XGBoost.",
    "hint": "Match dominant seasonal lag.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q14",
    "question": "If your `GradientBoosting` model hits `CV RMSE = 4.1` and `Dummy Mean Regressor` sits at `CV RMSE = 4.2`, what happened?",
    "shortAnswer": "Your GBDT practically failed to capture real predictive signal (`only ~2.4% reduction below raw target std!`)—check feature quality, column leaks, or join errors!",
    "explanation": "Instant warning before investing weeks tuning.",
    "hint": "Tiny lift signals missing signal.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q15",
    "question": "How does `Skill Score` generalize comparing models cleanly across different datasets (`with varying noise levels`)?",
    "shortAnswer": "`Skill = 1 - (Err_model / Err_baseline)`: `0.0` = equal to naive baseline, `1.0` = zero perfect error (`scale-invariant improvement gauge!`).",
    "explanation": "Comparable across housing dollars, medical counts, or energy MW.",
    "hint": "Fraction of baseline error cleared.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q16",
    "question": "Can **Single-Feature Threshold Stump (`DecisionTree(max_depth=1)`)** act as an insightful Tier-0.5 Baseline?",
    "shortAnswer": "**YES!** Measuring exact score achievable using strictly **1 strongest variable** reveals whether adding 20 extra engineering columns genuinely beats a 1-rule split cleanly!",
    "explanation": "Exposes single-feature dominance immediately.",
    "hint": "Checks 1-feature ceiling.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q17",
    "question": "Suppose a 50-row regression baseline fits **before** dropping `y` outliers (`Dummy Mean` gets `RMSE=20`), yet `Tier-1` ignores outliers via `Huber`. Remember:",
    "shortAnswer": "Must compare **both baselines and candidates strictly on the exact same `y_val`/`y_test` metric** (`never filter outliers selectively out of Test for one model only!`).",
    "explanation": "Uniform ground-truth test evaluation is sacred.",
    "hint": "Identical Test targets required.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q18",
    "question": "Why does `DummyClassifier` require passing `X_train` to `.fit(X_train, y_train)` even though it ignores `X_train` values?",
    "shortAnswer": "Matches unified `scikit-learn` Estimator API (`allows swapping Dummy effortlessly right into Pipeline & cross_val_score loops!`).",
    "explanation": "Standardized uniform API design.",
    "hint": "Uniform Estimator interface.",
    "level": "Intermediate",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q19",
    "question": "In ranking / recommendation systems (`top 10 products`), what serves as a fast Tier-0 baseline?",
    "shortAnswer": "**Global Most-Popular Items (`Top-10 overall bestsellers`)**—often surprisingly tough to beat without strong user history!",
    "explanation": "Essential non-personalized baseline.",
    "hint": "Most-popular top-K fallback.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q20",
    "question": "Look at `Topic 1 Lab`: why did weighting minority samples `10x` cleanly raise Recall (`0 -> high`) while dropping overall Accuracy slightly from 94%?",
    "shortAnswer": "Predicts positive proactively on borderline risk profiles (`trading trivial negative majority guesses cleanly to actually catch the 6% failures!`).",
    "explanation": "Clear illustration of trading fake Accuracy for actionable F1/Recall.",
    "hint": "Sacrifice raw accuracy to catch failures.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q21",
    "question": "What happens if an engineering team skips building a Baseline and presents `81% Validation Accuracy` blindly?",
    "shortAnswer": "Stakeholders have ZERO idea whether `81%` represents huge breakthrough (`above 50% coin flip`) OR catastrophic degradation (`below 85% legacy heuristic!`).",
    "explanation": "Context gives scores actionable meaning.",
    "hint": "Score needs context anchor.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q22",
    "question": "Should **Tier-1 Logistic Baseline** include `StandardScaler` upfront?",
    "shortAnswer": "YES—always build Tier-1 Logistic / Ridge cleanly inside `Pipeline([('scaler', StandardScaler()), ('clf', ...)])` so scale issues don't cripple the baseline falsely!",
    "explanation": "Fair clean reference benchmark.",
    "hint": "Keep Tier-1 properly scaled.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q23",
    "question": "Can **Human Annotator Agreement** act as an *upper* baseline alongside Dummy as *lower* baseline?",
    "shortAnswer": "YES—Dummy marks **Floor Baseline (`0% skill`)** while Human Domain Expert / Bayes sets **Ceiling Benchmark (`practical 100% skill target`)**!",
    "explanation": "Dual bracket frames exact solvable opportunity gap.",
    "hint": "Bracket between Floor & Ceiling.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q24",
    "question": "When updating production baselines quarterly, what rule determines retiring an old deployed v1 model cleanly?",
    "shortAnswer": "Old production **`v1` itself becomes the new strict baseline** (`v2 MUST beat live v1 significantly on paired CV + OOT shadow traffic before swap!`).",
    "explanation": "Continuous iterative improvement bar.",
    "hint": "Previous production model becomes baseline.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  },
  {
    "id": "mc-t1-q25",
    "question": "Three-word summary of Baseline Modeling?",
    "shortAnswer": "Anchor before complexity.",
    "explanation": "Discipline saving hours of wasted tuning.",
    "hint": "Measure lift honestly.",
    "level": "Advanced",
    "codeExample": "# Baseline Model"
  }
];
