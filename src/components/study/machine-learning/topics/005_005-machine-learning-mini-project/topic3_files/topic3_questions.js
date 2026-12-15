/**
 * Topic 3: Data cleaning
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is fitting `df.fillna(df.median())` globally on full CSV considered data leakage?",
    "shortAnswer": "Validation & Test rows contribute slightly toward the imputed constant (`breaks strict separation`); always use Pipeline Imputers.",
    "explanation": "Validation & Test rows contribute slightly toward the imputed constant (`breaks strict separation`); always use Pipeline Imputers.",
    "hint": "Fit Imputer strictly inside CV Train folds.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"SimpleImputer_in_Pipeline\""
  },
  {
    "id": 2,
    "question": "Separate Stateless vs Stateful cleaning cleanly.",
    "shortAnswer": "Stateless operates per single cell (`trim/lowercase`, invalid `-5 -> NaN`); Stateful computes summary bounds (`median, quantile clip`) across rows.",
    "explanation": "Stateless operates per single cell (`trim/lowercase`, invalid `-5 -> NaN`); Stateful computes summary bounds (`median, quantile clip`) across rows.",
    "hint": "Only Stateless runs before splitting.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"stateless_vs_stateful\""
  },
  {
    "id": 3,
    "question": "When should `dropna()` NOT be the default cure for missing values?",
    "shortAnswer": "When missingness removes >10% of rows unevenly across demographics (`creating Selection Bias!`) or loses live prediction capability.",
    "explanation": "When missingness removes >10% of rows unevenly across demographics (`creating Selection Bias!`) or loses live prediction capability.",
    "hint": "Impute + add missing indicator.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"avoid_blind_dropna\""
  },
  {
    "id": 4,
    "question": "What does `SimpleImputer(add_indicator=True)` add cleanly?",
    "shortAnswer": "Appends a `0/1` binary flag column tracking which inputs were originally missing so non-random gaps retain signal.",
    "explanation": "Appends a `0/1` binary flag column tracking which inputs were originally missing so non-random gaps retain signal.",
    "hint": "Preserves Informative Missingness.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"MissingIndicator\""
  },
  {
    "id": 5,
    "question": "How should valid extreme test outliers be handled cleanly vs broken sensor typos?",
    "shortAnswer": "Fix impossible sensor errors (`Age = -14`); keep valid test extremes untouched (`transform model via log1p / Huber / Quantile clip`)!",
    "explanation": "Fix impossible sensor errors (`Age = -14`); keep valid test extremes untouched (`transform model via log1p / Huber / Quantile clip`)!",
    "hint": "Never cherry-pick Test set drops.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"keep_valid_test_rows\""
  },
  {
    "id": 6,
    "question": "What is Winsorization?",
    "shortAnswer": "Clamping extreme numeric values strictly to `[p01_train, p99_train]` bounds instead of deleting rows.",
    "explanation": "Clamping extreme numeric values strictly to `[p01_train, p99_train]` bounds instead of deleting rows.",
    "hint": "Stabilizes linear fits cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"clip(p01, p99)\""
  },
  {
    "id": 7,
    "question": "Why clean `'Bengaluru'`, `'BENGALURU'`, `'Bangalore'` prior to encoding?",
    "shortAnswer": "Prevents splitting identical locations across 3 fragmented columns (`fragmenting frequency & OHE dimension`).",
    "explanation": "Prevents splitting identical locations across 3 fragmented columns (`fragmenting frequency & OHE dimension`).",
    "hint": "Canonicalize string lookups.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"canonical_strings\""
  },
  {
    "id": 8,
    "question": "When is `Zero` imputation (`0`) vastly better than `Median` imputation?",
    "shortAnswer": "Structural domain absence like `Previous_Late_Fees = NaN` or `Basement_SqFt = NaN` (`when NaN means None!`).",
    "explanation": "Structural domain absence like `Previous_Late_Fees = NaN` or `Basement_SqFt = NaN` (`when NaN means None!`).",
    "hint": "Check column domain meaning.",
    "level": "Basic",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"domain_zero + flag\""
  },
  {
    "id": 9,
    "question": "How does `KNNImputer` risk scaling distortion if columns aren't standardized first?",
    "shortAnswer": "Euclidean distance picks neighbors exclusively by huge-unit columns (`Income INR`), ruining Age/Rate matches.",
    "explanation": "Euclidean distance picks neighbors exclusively by huge-unit columns (`Income INR`), ruining Age/Rate matches.",
    "hint": "Scale prior to KNNImputer cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"scale_before_knnimpute\""
  },
  {
    "id": 10,
    "question": "Why guard against `'Inf'` (`np.inf` from division by zero ratios) during feature cleaning?",
    "shortAnswer": "`StandardScaler` and Logistic Regression crash immediately with `ValueError: Input contains infinity`!",
    "explanation": "`StandardScaler` and Logistic Regression crash immediately with `ValueError: Input contains infinity`!",
    "hint": "Replace `±inf -> NaN` before Imputer.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"replace_inf_with_nan\""
  },
  {
    "id": 11,
    "question": "When is Duplicate Row Removal dangerous if executed blindly without ID checks?",
    "shortAnswer": "Sensor logs emitted once per minute could look identical cleanly (`always deduplicate by primary key + timestamp`).",
    "explanation": "Sensor logs emitted once per minute could look identical cleanly (`always deduplicate by primary key + timestamp`).",
    "hint": "Verify key definition first.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"dedup_by_key_ts\""
  },
  {
    "id": 12,
    "question": "How do `OneHotEncoder(handle_unknown='ignore')` and `min_frequency=0.01` clean rare tail categories?",
    "shortAnswer": "Buckets unseen production strings safely (`zero Vector`) and merges 1-time typos into one `'infrequent'` tier.",
    "explanation": "Buckets unseen production strings safely (`zero Vector`) and merges 1-time typos into one `'infrequent'` tier.",
    "hint": "Robust production encoding.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"handle_unknown='ignore'\""
  },
  {
    "id": 13,
    "question": "What danger hides inside interpolating (`df.interpolate()`) time-series columns BEFORE splitting?",
    "shortAnswer": "Backward-looking linear bridges use future post-test peaks across split dates (`time leak!`).",
    "explanation": "Backward-looking linear bridges use future post-test peaks across split dates (`time leak!`).",
    "hint": "Strictly forward-fill causal past lags.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"causal_ffill_only\""
  },
  {
    "id": 14,
    "question": "Why forward-fill (`ffill`) ONLY per `(Entity_ID, Stay_ID)` in panel logs?",
    "shortAnswer": "Prevents Patient A's last reading from leaking straight into Patient B's initial row!",
    "explanation": "Prevents Patient A's last reading from leaking straight into Patient B's initial row!",
    "hint": "Use `groupby(id).ffill()`.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"groupby_id_ffill\""
  },
  {
    "id": 15,
    "question": "How can cleaning `Monetary` targets blindly corrupt K-Means if refunds remain negative?",
    "shortAnswer": "Net refunds `< -1` break `np.log1p` domain cleanly—clamp `np.maximum(0, net_spend)` first.",
    "explanation": "Net refunds `< -1` break `np.log1p` domain cleanly—clamp `np.maximum(0, net_spend)` first.",
    "hint": "Guard negative values before log.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"clip_zero_before_log1p\""
  },
  {
    "id": 16,
    "question": "Why verify target consistency (`'YES'`, `'yes'`, `'1'`, `'True'`) during cleaning?",
    "shortAnswer": "Case variants turn binary classification unintentionally into 4-class error crash!",
    "explanation": "Case variants turn binary classification unintentionally into 4-class error crash!",
    "hint": "Map target cleanly to `{0, 1}` ints.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"map_binary_target\""
  },
  {
    "id": 17,
    "question": "What checks whether a cleaning step helped vs hurt real validation generalization?",
    "shortAnswer": "Compare CV Primary Metric (`F2 / MAE`) BEFORE vs AFTER each cleaning choice strictly inside Pipelines!",
    "explanation": "Compare CV Primary Metric (`F2 / MAE`) BEFORE vs AFTER each cleaning choice strictly inside Pipelines!",
    "hint": "Measure cleaning ROI empirically.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"ablate_cleaning_cv\""
  },
  {
    "id": 18,
    "question": "Why log exact counts of dropped/clipped/imputed records per column?",
    "shortAnswer": "Monitors silent data-quality rot (`e.g. null rate jumping from 1% to 28% cleanly alerts upstream breaks`).",
    "explanation": "Monitors silent data-quality rot (`e.g. null rate jumping from 1% to 28% cleanly alerts upstream breaks`).",
    "hint": "Track null-rate drift.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"cleaning_audit_log\""
  },
  {
    "id": 19,
    "question": "When should high-null columns (`> 80% NaN`) still be kept cleanly?",
    "shortAnswer": "When non-null presence ITSELF predicts strongly (`e.g. 'Date_Bankruptcy_Filed'`!). Keep as `0/1` presence flag!",
    "explanation": "When non-null presence ITSELF predicts strongly (`e.g. 'Date_Bankruptcy_Filed'`!). Keep as `0/1` presence flag!",
    "hint": "Check signal before dropping nulls.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"presence_flag\""
  },
  {
    "id": 20,
    "question": "What happens if `Target y` itself contains dirty outliers in regression training?",
    "shortAnswer": "Consider **MAE / Huber loss** or target `log1p`, while keeping sealed Evaluation metrics truthful in raw units!",
    "explanation": "Consider **MAE / Huber loss** or target `log1p`, while keeping sealed Evaluation metrics truthful in raw units!",
    "hint": "Protect training robustness cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"huber_or_log1p\""
  },
  {
    "id": 21,
    "question": "Why avoid global mean imputation on categorical strings?",
    "shortAnswer": "Doesn't exist—use `'Missing'` explicit string category rather than forcing majority `'Delhi'` onto everyone lacking city!",
    "explanation": "Doesn't exist—use `'Missing'` explicit string category rather than forcing majority `'Delhi'` onto everyone lacking city!",
    "hint": "Use `'Missing'` token cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"fill_value='Missing'\""
  },
  {
    "id": 22,
    "question": "What catches hidden HTML tags or zero-width spaces in scraped NLP descriptions?",
    "shortAnswer": "Normalize Unicode (`NFKC`), strip HTML boilerplate, and collapse whitespace cleanly before tokenizing.",
    "explanation": "Normalize Unicode (`NFKC`), strip HTML boilerplate, and collapse whitespace cleanly before tokenizing.",
    "hint": "Canonical NLP text scrub.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"unicode_html_clean\""
  },
  {
    "id": 23,
    "question": "Why test clean pipelines against raw uncleaned `NaN`-filled validation inputs?",
    "shortAnswer": "Confirms inference wrapper handles live missing values gracefully instead of throwing HTTP 500 crashes.",
    "explanation": "Confirms inference wrapper handles live missing values gracefully instead of throwing HTTP 500 crashes.",
    "hint": "Simulate missing API fields.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"test_missing_payloads\""
  },
  {
    "id": 24,
    "question": "Should cleaning drop perfectly correlated duplicate columns (`X_km` & `X_miles`)?",
    "shortAnswer": "Yes for interpretable Linear/OLS stability (`eliminates collinear rank singularity cleanly!`).",
    "explanation": "Yes for interpretable Linear/OLS stability (`eliminates collinear rank singularity cleanly!`).",
    "hint": "Drop redundant unit duplicates.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"drop_unit_twins\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 4 Data Cleaning discipline:",
    "shortAnswer": "Inspect domain units -> Stateless formatting upfront -> Train-only Stateful Impute/Cap in Pipeline -> Keep missing flags!",
    "explanation": "Inspect domain units -> Stateless formatting upfront -> Train-only Stateful Impute/Cap in Pipeline -> Keep missing flags!",
    "hint": "Clean cleanly without leaking.",
    "level": "Advanced",
    "codeExample": "# Topic 3: Data cleaning\n# Key Takeaway Check\nrule_check = \"pipeline_clean_safe\""
  }
];

export default questions;
