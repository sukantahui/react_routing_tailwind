export const questions = [
  {
    "id": "dtp-t1-q1",
    "question": "Why should `LabelEncoder()` NOT be used to encode multi-category nominal features in `X`?",
    "shortAnswer": "Reserved for 1D target `y`; applying alphabetical integers `{0, 1, 2}` to `X` creates false ordering inside tree thresholds (`<= 1.5`).",
    "explanation": "Use `OneHotEncoder` on nominal `X` columns.",
    "hint": "Target-only vs feature encoder.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q2",
    "question": "When IS `OrdinalEncoder` cleanly appropriate for a Decision Tree feature?",
    "shortAnswer": "When categories hold genuine monotonic rank (`'Low' < 'Medium' < 'High'` or `'Grade C' < 'B' < 'A'`).",
    "explanation": "Lets `<= 1.5` capture natural tier cuts efficiently.",
    "hint": "True ranked categories.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q3",
    "question": "How do sentinel placeholders (`-1` or `9999`) poison numeric Decision Tree splits?",
    "shortAnswer": "Sit artificially past extreme ends (`-1 < 300 CIBIL` or `9999 > max Age`), mixing missingness straight into worst/best real buckets!",
    "explanation": "Replace with `NaN` + missing flag.",
    "hint": "False numeric rank order.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q4",
    "question": "Why enable `add_indicator=True` on `SimpleImputer` in bank/medical trees?",
    "shortAnswer": "Preserves a dedicated `0/1` feature telling the tree WHO had missing data BEFORE median fills erase that clue!",
    "explanation": "Missingness itself often correlates strongly with outcomes.",
    "hint": "Track missing flag.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q5",
    "question": "Look at Topic 1 Python lab: why did adding `Loan / Income` Ratio lift stump Gain hugely above raw columns?",
    "shortAnswer": "Captured diagonal affordability (`Loan <= 2.5 * Income`) in **1 crisp split** cleanly separating risky `-1` large borrowers from safe `-1` small ones!",
    "explanation": "Feature engineering beats axis blindness.",
    "hint": "Solves diagonal cliff.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q6",
    "question": "Should you drop `Constant` columns (`all values identical`, e.g. `Country = 'India'`) during prep?",
    "shortAnswer": "Yes—adds zero information cleanly while cluttering schema checks.",
    "explanation": "No variation -> zero splits.",
    "hint": "Zero variance filter.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q7",
    "question": "What risk follows One-Hot encoding a column with `3,000` unique PinCodes cleanly into `DecisionTreeClassifier`?",
    "shortAnswer": "Massive `3,000`-column bloat slows fitting and encourages sparse overfitting leaves; group rare tails into `'Other'` first!",
    "explanation": "Control cardinality before One-Hot.",
    "hint": "Rare category bucketing.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q8",
    "question": "Does `OneHotEncoder(drop='first')` (`avoiding multicollinearity`) matter for Decision Trees like it does for OLS Regression?",
    "shortAnswer": "Not mathematically needed (`trees have no matrix inversion singularity!`), AND keeping ALL binary columns actually helps isolated trees select `[City_Kolkata == 1]` directly!",
    "explanation": "Omit `drop='first'` in trees (`keep full interpretability!`).",
    "hint": "No collinearity matrix crash in trees.",
    "level": "Basic",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q9",
    "question": "Great catch! Explain WHY omitting `drop='first'` helps single Decision Tree interpretability:",
    "shortAnswer": "If `'Kolkata'` was dropped as the baseline zero column, rules read `'City_Bkp <= 0.5 AND City_Hwh <= 0.5'` instead of clear `'City_Kolkata > 0.5'`!!",
    "explanation": "Clear single-step isolation for every category!",
    "hint": "Keep every category visible.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q10",
    "question": "If your DataFrame has `Date_Of_Joining` strings (`'2025-08-14'`), how should you prepare it for trees?",
    "shortAnswer": "Convert into meaningful numeric features (`Tenure_Days_Since_Join`, `Join_Month`, `Is_Weekend`) rather than One-Hot encoding 365 raw dates!",
    "explanation": "Extract cyclical/elapsed duration signals.",
    "hint": "Date feature extraction.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q11",
    "question": "Check `train_test_split` ordering rule: should outlier clipping or median imputation run BEFORE or AFTER splitting?",
    "shortAnswer": "**AFTER** `train_test_split` (`fit thresholds & medians exclusively on X_train!`).",
    "explanation": "Prevents `X_test` distribution leakage.",
    "hint": "Split first, fit stats second.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q12",
    "question": "Do skewed monetary columns (`Income ₹15k to ₹5 Crore`) require `np.log1p(Income)` for Decision Trees (`unlike K-Means / Logistic`)?",
    "shortAnswer": "NO! Log transform is strictly monotonic (`log(a) < log(b) <=> a < b`), producing the EXACT same CART classification tree splits and accuracy!",
    "explanation": "Monotone transforms keep CART splits 100% invariant (`exception: Regression MSE target y if y spans orders of magnitude`).",
    "hint": "Classification X invariant to logs.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q13",
    "question": "Wait—check that exception (`Target y` vs Features `X`): when DOES `log1p` matter in Regression Trees?",
    "shortAnswer": "If Regression **target `y`** (`HousePrice`) spans ₹5L to ₹10 Crore, transforming `y` (`or using criterion='poisson'`) optimizes relative % errors rather than letting 1 mansion dominate MSE!",
    "explanation": "Transforming `y` changes MSE loss weighting cleanly.",
    "hint": "Target `y` transform != feature `X` transform.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q14",
    "question": "What happens if duplicated exact training rows (`clones`) remain in `X_train` uncleaned?",
    "shortAnswer": "Inflates Gini weights for cloned records AND leaks if clones fall across BOTH `X_train` and `X_test` (`severe duplicate leakage!`)!",
    "explanation": "Deduplicate cleanly before train/test split!",
    "hint": "Deduplicate pre-split.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q15",
    "question": "What is `Target Leakage` (`Data Leakage`) during training data assembly?",
    "shortAnswer": "Including columns generated AFTER or causally derived from the target `y` (`e.g. RefundProcessedFlag` predicting `OrderCanceled`).",
    "explanation": "Produces deceptive 99% CV & 0% live utility.",
    "hint": "Drop post-event columns.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q16",
    "question": "In `sklearn >= 1.3`, what native support exists for `NaN` inside `DecisionTreeClassifier` without `SimpleImputer`?",
    "shortAnswer": "Evaluates missing entries cleanly during split search (`sending NaNs left vs right optimizing Gini`), remembering default missing routing per node!",
    "explanation": "Check version & note missingness still benefits from flags when intentional.",
    "hint": "Native missing path learning.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q17",
    "question": "How do `Boolean (True/False)` columns behave in `sklearn`?",
    "shortAnswer": "Automatically cast cleanly to `0.0 / 1.0` floats splitting at midpoint `<= 0.5`!",
    "explanation": "Zero extra encoding needed.",
    "hint": "Coerced to 0/1 cleanly.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q18",
    "question": "Why verify `X_train.dtypes` before calling `.fit()`?",
    "shortAnswer": "Ensures stray `'object'` string currency columns (`'Rs 4,500'`) don't crash numeric splits mid-pipeline.",
    "explanation": "Strip currency punctuation cleanly beforehand.",
    "hint": "Verify numeric float dtypes.",
    "level": "Intermediate",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q19",
    "question": "If a binary target `y` comes as strings `'Pass'` / `'Fail'`, can `DecisionTreeClassifier` fit it directly?",
    "shortAnswer": "Yes (`y` strings allowed directly, storing `['Fail', 'Pass']` inside `dt.classes_`), though converting `0/1` simplifies F1 / ROC-AUC thresholds (`pos_label=1`)!",
    "explanation": "Clean `0/1` ints make metrics cleaner.",
    "hint": "Explicit binary `0/1` target preferred.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q20",
    "question": "What checks ensure `OneHotEncoder` receives identical column names across Train and Production?",
    "shortAnswer": "Use `ColumnTransformer` referencing column name strings on Pandas DataFrames instead of brittle integer column indices!",
    "explanation": "Survives shuffled CSV columns cleanly.",
    "hint": "Reference by column name.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q21",
    "question": "Should `StandardScaler` EVER lower overfitting of a deep Decision Tree during preparation?",
    "shortAnswer": "ZERO effect on CART splits (`only depth, leaf caps, or pruning control tree overfitting`).",
    "explanation": "Scale invariance applies across every depth.",
    "hint": "Never regularizes trees.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q22",
    "question": "Why check class ratio `y.value_counts(normalize=True)` during prep?",
    "shortAnswer": "Spots heavy class imbalance early (`selecting class_weight='balanced' or PR-AUC metrics`).",
    "explanation": "Avoids blind 95% accuracy illusions.",
    "hint": "Audit target prevalence first.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q23",
    "question": "How do `Cyclical` features (`Hour 0..23` where `23:59` sits 1 min from `00:00`) behave in single-axis splits?",
    "shortAnswer": "Single split sees `0` and `23` at opposite ends cleanly—engineering `sin(hour), cos(hour)` or `Is_Night` binary flag helps shallow trees bridge midnight!",
    "explanation": "Domain cyclical wrap flag helps shallow paths.",
    "hint": "Bridge midnight wrap cleanly.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q24",
    "question": "Notice: if two columns correlate `0.99` identically (`Temp_C` & `Temp_F`), should prep drop one before fitting trees?",
    "shortAnswer": "Optional accuracy-wise (`identical splits`), yet **HIGHLY helpful cleanly** for Feature Importance interpretation (`prevents importance getting sliced 50/50 across twins!`).",
    "explanation": "Deduplicate near-identical predictors for clean attributions.",
    "hint": "Stops twin importance dilution.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  },
  {
    "id": "dtp-t1-q25",
    "question": "Takeaway rule of Preparing Training Data for Decision Trees?",
    "shortAnswer": "Drop keys/leaks & deduplicate -> Split stratified -> Convert sentinels/missing cleanly + One-Hot nominals (`no drop='first'`) + Engineer ratios (`no StandardScaler`)!",
    "explanation": "Rock-solid tree data engineering.",
    "hint": "Clean ratios & flags > scaling.",
    "level": "Advanced",
    "codeExample": "# Preparing Training Data"
  }
];
