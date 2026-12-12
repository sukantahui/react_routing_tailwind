/**
 * Topic 7: Effect of feature scaling on KNN
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t7-q1",
    "question": "Why is Feature Scaling mathematically essential for KNN?",
    "shortAnswer": "Distance formulas add coordinate gaps directly; wider-range columns (e.g., Rupees ₹100,000) crush small-range columns (e.g., Age 25) unless standardized.",
    "explanation": "Equalizes feature weights fairly across mixed physical units.",
    "hint": "No single huge unit should drown out other columns.",
    "level": "Basic",
    "codeExample": "StandardScaler().fit_transform(X_train)"
  },
  {
    "id": "knn-t7-q2",
    "question": "Compare KNN vs Decision Trees regarding sensitivity to Feature Scaling.",
    "shortAnswer": "KNN relies heavily on scaling (`distance` changes completely); Decision Trees are scale-invariant (splits sort 1 feature at a time).",
    "explanation": "Trees never subtract Income minus Age together!",
    "hint": "Cross-feature arithmetic breaks without scaling.",
    "level": "Basic",
    "codeExample": "# Trees: scaling optional | KNN/SVM/PCA: scaling CRITICAL"
  },
  {
    "id": "knn-t7-q3",
    "question": "Write the exact `StandardScaler` formula and explain target `μ` and `σ`.",
    "shortAnswer": "x_scaled = (x - μ_train) / σ_train -> produces mean 0.0 and standard deviation 1.0 across X_train.",
    "explanation": "Notice both test data and live queries reuse μ_train and σ_train cleanly.",
    "hint": "Subtract train mean, divide by train std.",
    "level": "Basic",
    "codeExample": "z = (x - train_mean) / train_std"
  },
  {
    "id": "knn-t7-q4",
    "question": "Write the exact `MinMaxScaler` formula and state its range.",
    "shortAnswer": "x_mm = (x - min_train) / (max_train - min_train) -> maps X_train cleanly onto [0.0, 1.0].",
    "explanation": "Watch: test samples exceeding historical min/max can step slightly past [0, 1] (~1.04) cleanly!",
    "hint": "Rescales bounds linearly between 0 and 1.",
    "level": "Basic",
    "codeExample": "mm = (x - train_min) / (train_max - train_min)"
  },
  {
    "id": "knn-t7-q5",
    "question": "Can `MinMaxScaler` output `1.08` or `-0.05` on `X_test`?",
    "shortAnswer": "Yes! Whenever an unseen test observation exceeds `max_train` or dips below `min_train`, frozen transform cleanly preserves true distance outside `[0, 1]`.",
    "explanation": "Never refit `max_test` just to force test inside [0, 1]!",
    "hint": "Frozen train min/max preserves consistent ruler.",
    "level": "Intermediate",
    "codeExample": "# Unseen test peak > max_train yields > 1.0 cleanly!"
  },
  {
    "id": "knn-t7-q6",
    "question": "When does `StandardScaler` beat `MinMaxScaler` on tabular KNN data?",
    "shortAnswer": "When extreme numeric outliers exist (e.g., one billionaire income squashes normal MinMax salaries cleanly near 0.01!).",
    "explanation": "`StandardScaler` (or `RobustScaler`) preserves normal interior separation far better.",
    "hint": "Outliers break MinMax spacing!",
    "level": "Intermediate",
    "codeExample": "# Outlier ₹10Cr squeezes normal salaries to [0.001, 0.005] under MinMax!"
  },
  {
    "id": "knn-t7-q7",
    "question": "What does `RobustScaler` compute instead of Mean & Standard Deviation?",
    "shortAnswer": "Subtracts sample Median and divides by Interquartile Range (IQR = Q3 - Q1).",
    "explanation": "Completely unaffected by top/bottom outliers skewing distance spreads.",
    "hint": "Median + IQR resist heavy-tailed skew cleanly.",
    "level": "Intermediate",
    "codeExample": "from sklearn.preprocessing import RobustScaler"
  },
  {
    "id": "knn-t7-q8",
    "question": "Suppose ALL values in a training feature column equal `5.0` (`std = 0, max - min = 0`). How do safe scalers handle division by zero?",
    "shortAnswer": "Scikit-learn replaces `scale = 0.0` safely with `1.0` so centered column becomes `0.0` cleanly without `ZeroDivisionError`; ideally drop zero-variance columns early.",
    "explanation": "Worth handling `std == 0` cleanly in manual Python code too!",
    "hint": "Zero-variance column carries zero predictive signal.",
    "level": "Intermediate",
    "codeExample": "std = raw_std if raw_std > 0 else 1.0"
  },
  {
    "id": "knn-t7-q9",
    "question": "Suppose every feature ALREADY shares identical units and comparable variance (e.g., 64 pixel intensities `0..255` in digit images). Must scaling still transform pixels?",
    "shortAnswer": "Scaling simply divides all pixels equally by same range (e.g. `/ 255.0`), preserving identical neighbor rankings; still helpful numerically to keep inputs in `[0, 1]`!",
    "explanation": "Same-unit features already align naturally.",
    "hint": "Equal-unit grids preserve relative neighbor geometry.",
    "level": "Intermediate",
    "codeExample": "# Pixel intensities 0..255 -> X / 255.0 keeps equal proportions cleanly"
  },
  {
    "id": "knn-t7-q10",
    "question": "Does Feature Scaling EVER HURT KNN accuracy?",
    "shortAnswer": "Surprisingly YES — if a useless noisy feature happens to have tiny raw variance `0.01` while key signal has `100`, naive scaling boosts the tiny noisy variance to equal `1.0` weight (`100% loud noise`)!",
    "explanation": "Why Feature Selection / domain filtering BEFORE scaling stays critical!",
    "hint": "Scaling amplifies equal voice for noisy garbage columns too!",
    "level": "Advanced",
    "codeExample": "# Drop noisy irrelevant columns BEFORE StandardScaler!"
  },
  {
    "id": "knn-t7-q11",
    "question": "Should you scale binary One-Hot indicator columns `[0, 1]` before KNN?",
    "shortAnswer": "With `MinMaxScaler` on numeric cols `[0, 1]`, binary `[0, 1]` flags align identically; with `StandardScaler`, scaling sparse high-D indicators destroys zeros unless dense tabular.",
    "explanation": "Check both via Cross-Validation cleanly.",
    "hint": "Align binary [0,1] scale sensibly with continuous cols.",
    "level": "Advanced",
    "codeExample": "# Compare MinMax + OneHot vs StandardScaler across CV folds"
  },
  {
    "id": "knn-t7-q12",
    "question": "If you convert all lengths from Centimeters to Meters (`x / 100`), does unscaled KNN change?",
    "shortAnswer": "YES! Leaving Weight in kg unchanged while shrinking Length 100× shrinks `(ΔLength)²` by 10,000×!",
    "explanation": "Any single-column unit conversion transforms unscaled KNN completely.",
    "hint": "Why real units never dictate distance importance properly!",
    "level": "Basic",
    "codeExample": "# Converting cm -> m without scaling alters unscaled KNN completely!"
  },
  {
    "id": "knn-t7-q13",
    "question": "What bug happens if someone accidentally standardizes target labels `y_train` (`0/1`)?",
    "shortAnswer": "Turns discrete labels into `-1.2` and `+0.8` floats, breaking classification `KNeighborsClassifier` with `ValueError: Unknown label type: continuous`!",
    "explanation": "NEVER scale discrete classification targets y!",
    "hint": "Scale features X ONLY, never discrete labels y!",
    "level": "Basic",
    "codeExample": "# Fit scalers strictly on X_train, NEVER y_train!"
  },
  {
    "id": "knn-t7-q14",
    "question": "Compare unscaled `Distance(Q=(25, ₹40k), A=(25, ₹30k))` vs `Distance(Q, B=(58, ₹40k))`.",
    "shortAnswer": "Unscaled: d(Q, A) = 10,000, d(Q, B) = 33 -> B wins cleanly despite 33-year age gap! Standardized flips cleanly back to A or younger twin C!",
    "explanation": "Classic proof from `feature_scaling_trap` studio.",
    "hint": "Verify both numbers side-by-side.",
    "level": "Basic",
    "codeExample": "# Unscaled d(Q,A)=10000 vs d(Q,B)=33!"
  },
  {
    "id": "knn-t7-q15",
    "question": "Why MUST `StandardScaler` fit strictly AFTER `train_test_split()`?",
    "shortAnswer": "Fitting beforehand leaks Test min/max/mean/std into training coordinates — cheating cross-validation bounds!",
    "explanation": "Split first, fit train scaler, transform val/test.",
    "hint": "Zero train-test bleed!",
    "level": "Basic",
    "codeExample": "# split -> fit_transform(train) -> transform(test)"
  },
  {
    "id": "knn-t7-q16",
    "question": "Check: What does `StandardScaler` compute if `N=1` live test sample arrives cleanly via `.transform([[25, 40000]])`?",
    "shortAnswer": "Subtracts frozen `μ_train` and divides by `σ_train`, landing reliably at its true coordinate relative to historical distribution!",
    "explanation": "Only calling `.fit_transform()` on 1 row fails (`(x-x)/1 = 0`).",
    "hint": "Freeze train stats cleanly inside Pipeline!",
    "level": "Basic",
    "codeExample": "scaler.transform([[25, 40000]])"
  },
  {
    "id": "knn-t7-q17",
    "question": "Can `Weighted Euclidean` double-down intentionally on a feature AFTER StandardScaler?",
    "shortAnswer": "Yes! Standardize first so scales equalize, THEN multiply vital feature coordinates by `√alpha` to emphasize verified clinical domain importance cleanly.",
    "explanation": "Controlled intentional domain weighting beats accidental unit dominance!",
    "hint": "Standardize first -> apply deliberate domain weights!",
    "level": "Advanced",
    "codeExample": "# Deliberate domain scaling AFTER StandardScaler!"
  },
  {
    "id": "knn-t7-q18",
    "question": "Verify sanity: After `StandardScaler` fits `(10, 20, 30)`, what are `μ` and `σ`, and what are the scaled coordinates?",
    "shortAnswer": "μ = 20, σ = √((100+0+100)/3) = √66.67 ≈ 8.165 -> `[-1.225, 0.000, +1.225]`.",
    "explanation": "Mean maps strictly to 0.0 and spread sits symmetrically.",
    "hint": "Quick manual check.",
    "level": "Intermediate",
    "codeExample": "round(-10 / math.sqrt(200/3), 3)  # -1.225"
  },
  {
    "id": "knn-t7-q19",
    "question": "Verify sanity: After `MinMaxScaler` fits `(10, 20, 30)`, what are scaled coordinates?",
    "shortAnswer": "`[0.0, 0.5, 1.0]`!",
    "explanation": "Middle point 20 lands cleanly at midpoint 0.50.",
    "hint": "Clean boundary mapping.",
    "level": "Basic",
    "codeExample": "# (20 - 10) / (30 - 10) = 0.50"
  },
  {
    "id": "knn-t7-q20",
    "question": "Why do many online tutorials get decent KNN accuracy WITHOUT scaling ONLY on the `Iris` dataset?",
    "shortAnswer": "Because all 4 Iris columns (sepal/petal cm) ALREADY share identical centimeter units ranging `~0.1–7.9 cm`!",
    "explanation": "False confidence from Iris causes students to break real-world Age/Rupee datasets later!",
    "hint": "Iris shares uniform cm units — real business datasets don't!",
    "level": "Intermediate",
    "codeExample": "# Real tabular data mixes Rupees, %, Years -> MUST scale!"
  },
  {
    "id": "knn-t7-q21",
    "question": "How does `Manhattan (p=1)` interact with unscaled Salary vs Age?",
    "shortAnswer": "Still dominated! `|₹40k - ₹30k| = 10,000` still beats `|58 - 25| = 33` by 300× — BOTH L₁ and L₂ strictly demand feature scaling!",
    "explanation": "Changing metric p=1 does NOT eliminate feature scale dependency!",
    "hint": "Scale first for ALL geometric metrics (L1, L2, L_inf)!",
    "level": "Basic",
    "codeExample": "# L1 also breaks without feature scaling!"
  },
  {
    "id": "knn-t7-q22",
    "question": "In Ichapur store data, customer spend goes from ₹100 to ₹5,000 while visits go 1 to 10. How can Log transform (`log1p(spend)`) help BEFORE StandardScaler?",
    "shortAnswer": "Log1p compresses right-skewed tail spend smoothly so mega-buyers don't skew mean/std wildly before distance checks.",
    "explanation": "Skewed currency columns love `log1p -> StandardScaler`!",
    "hint": "Reduce heavy right skew before distance calculations.",
    "level": "Intermediate",
    "codeExample": "spend_log = math.log1p(spend_inr)"
  },
  {
    "id": "knn-t7-q23",
    "question": "Check: If a query has `NaN` in one column, when do you impute relative to scaling?",
    "shortAnswer": "Impute missing values FIRST (using train medians) -> Scale SECOND!",
    "explanation": "You cannot scale `NaN`, and imputing before scaling keeps units clean.",
    "hint": "Order: Drop IDs -> Split -> Impute -> Scale -> KNN.",
    "level": "Basic",
    "codeExample": "# Impute BEFORE StandardScaler!"
  },
  {
    "id": "knn-t7-q24",
    "question": "Does `RandomForestClassifier` benefit identically from `StandardScaler` like KNN does?",
    "shortAnswer": "No — tree split gains stay mathematically invariant to monotonic feature scaling, whereas KNN accuracy frequently leaps +20–40% after scaling!",
    "explanation": "Dramatic accuracy jump after adding `StandardScaler` proves feature-scale imbalance immediately.",
    "hint": "Massive KNN gain; near-zero change in trees.",
    "level": "Basic",
    "codeExample": "# Watch KNN accuracy jump immediately after scaling!"
  },
  {
    "id": "knn-t7-q25",
    "question": "Final check: State the universal 1-line lesson of Feature Scaling for distance learners.",
    "shortAnswer": "Never add distances across features measured in unequal units — standardize every numeric axis via frozen training stats first!",
    "explanation": "Unmatched scale silently blinds KNN to smaller-range signals.",
    "hint": "Equal units = fair neighbor geometry.",
    "level": "Basic",
    "codeExample": "make_pipeline(StandardScaler(), KNeighborsClassifier())"
  }
];

export default questions;
