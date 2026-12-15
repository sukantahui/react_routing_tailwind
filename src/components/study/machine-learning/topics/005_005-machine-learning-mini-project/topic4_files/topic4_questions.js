/**
 * Topic 4: Exploratory Data Analysis
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is Train-Only EDA critical before selecting transforms & features?",
    "shortAnswer": "Looking at X_test plots biases human decisions toward test-specific outliers & distributions (`indirect leakage`).",
    "explanation": "Looking at X_test plots biases human decisions toward test-specific outliers & distributions (`indirect leakage`).",
    "hint": "Freeze X_test before EDA.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"eda_on_train_only\""
  },
  {
    "id": 2,
    "question": "What concrete modeling decision follows discovering Target Skewness = 2.8 in EDA?",
    "shortAnswer": "Apply `log1p(y)` (`inverted via expm1()`) or Huber/Quantile loss so tail outliers don't hijack OLS.",
    "explanation": "Apply `log1p(y)` (`inverted via expm1()`) or Huber/Quantile loss so tail outliers don't hijack OLS.",
    "hint": "Log-transform heavy right tails.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"if skew > 1.5: log1p\""
  },
  {
    "id": 3,
    "question": "What does an unexpectedly huge correlation `|r| = 0.97` against Target warn during EDA?",
    "shortAnswer": "Probable **Target or Future Leakage** (`stamp_duty, final_status`)—audit feature timestamps immediately!",
    "explanation": "Probable **Target or Future Leakage** (`stamp_duty, final_status`)—audit feature timestamps immediately!",
    "hint": "Investigate suspicious high-|r|.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"leak_alarm_0.92\""
  },
  {
    "id": 4,
    "question": "Why does Anscombe's Quartet prove summary Mean/SD tables alone aren't enough?",
    "shortAnswer": "Radically different data structures (`curved, single outlier, bimodal`) share identical Mean, SD, & Pearson correlation!",
    "explanation": "Radically different data structures (`curved, single outlier, bimodal`) share identical Mean, SD, & Pearson correlation!",
    "hint": "Inspect histograms + scatters.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"visualize_not_just_mean\""
  },
  {
    "id": 5,
    "question": "What flaw can a **Bimodal Histogram** expose instantly in messy CSVs?",
    "shortAnswer": "Two merged conflicting scales (`°C` + `°F`, `cm` + `inches`) or two distinct clinical sub-populations!",
    "explanation": "Two merged conflicting scales (`°C` + `°F`, `cm` + `inches`) or two distinct clinical sub-populations!",
    "hint": "Audit bimodal peaks.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"bimodal_unit_check\""
  },
  {
    "id": 6,
    "question": "Why check Spearman rank correlation alongside Pearson `r` in EDA?",
    "shortAnswer": "Pearson misses steep monotonic curves (`e^x`, `log x`) cleanly picked up by Spearman rank correlation!",
    "explanation": "Pearson misses steep monotonic curves (`e^x`, `log x`) cleanly picked up by Spearman rank correlation!",
    "hint": "Use both linear + rank checks.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"pearson_and_spearman\""
  },
  {
    "id": 7,
    "question": "How can **Simpson's Paradox** fool pooled EDA averages?",
    "shortAnswer": "Aggregate trend points up while within EVERY subgroup trend slopes downward due to a lurking confounder!",
    "explanation": "Aggregate trend points up while within EVERY subgroup trend slopes downward due to a lurking confounder!",
    "hint": "Stratify plots by Cohort/Category.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"stratified_eda\""
  },
  {
    "id": 8,
    "question": "Why inspect **Null Heatmap / Missingness by Subgroup** during EDA?",
    "shortAnswer": "Detects whether nulls cluster unequally across devices or rural districts (`Measurement Bias`).",
    "explanation": "Detects whether nulls cluster unequally across devices or rural districts (`Measurement Bias`).",
    "hint": "Compare missing % per slice.",
    "level": "Basic",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"null_pct_by_group\""
  },
  {
    "id": 9,
    "question": "How do EDA Cardinality counts prepare Encoding choices?",
    "shortAnswer": "Columns with `4` strings suit `OneHotEncoder`; `450` sparse zip codes require Out-of-Fold Smoothed Target Encoding!",
    "explanation": "Columns with `4` strings suit `OneHotEncoder`; `450` sparse zip codes require Out-of-Fold Smoothed Target Encoding!",
    "hint": "Count unique strings per col.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"nunique_encoding_plan\""
  },
  {
    "id": 10,
    "question": "What does a horizontal Zero-Inflated bar spike (`70% zeros + continuous tail`) tell regression modeling?",
    "shortAnswer": "May benefit from Hurdle (`predict >0 probability * expected size`) or Tweedie / zero-aware metrics (`WAPE`).",
    "explanation": "May benefit from Hurdle (`predict >0 probability * expected size`) or Tweedie / zero-aware metrics (`WAPE`).",
    "hint": "Spot excess-zero spikes early.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"zero_inflated_flag\""
  },
  {
    "id": 11,
    "question": "Why check collinear clusters (`|r(X_i, X_j)| > 0.90`) during Train EDA?",
    "shortAnswer": "Identifies redundant unit twins (`Income_Monthly vs Income_Annual`) before OLS slopes destabilize.",
    "explanation": "Identifies redundant unit twins (`Income_Monthly vs Income_Annual`) before OLS slopes destabilize.",
    "hint": "Prune redundant twin features.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"collinear_pair_audit\""
  },
  {
    "id": 12,
    "question": "Why check Date Span continuity (`daily row counts vs time`) in temporal datasets?",
    "shortAnswer": "Spot silent 2-month logging outages (`zero rows in April!`) before assuming smooth rolling window lags.",
    "explanation": "Spot silent 2-month logging outages (`zero rows in April!`) before assuming smooth rolling window lags.",
    "hint": "Plot counts per month/week.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"check_time_gaps\""
  },
  {
    "id": 13,
    "question": "How does Target Balance EDA shape Validation Split + Metric picks?",
    "shortAnswer": "Discovering `3%` prevalence mandates `StratifiedKFold` + **`PR-AUC / F2`** over plain Accuracy.",
    "explanation": "Discovering `3%` prevalence mandates `StratifiedKFold` + **`PR-AUC / F2`** over plain Accuracy.",
    "hint": "Calibrate splits & metrics early.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"prevalence_check\""
  },
  {
    "id": 14,
    "question": "Why avoid tuning boxplots iteratively to justify dropping weird Test rows?",
    "shortAnswer": "Test evaluation must mirror messy real-world distribution—keep valid weird test inputs cleanly.",
    "explanation": "Test evaluation must mirror messy real-world distribution—keep valid weird test inputs cleanly.",
    "hint": "Leave Test rows intact.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"untouched_test\""
  },
  {
    "id": 15,
    "question": "What reveals `'Data Entry Rounding / Heaping'` in histograms (`spikes at 5000, 10000, 15000`)?",
    "shortAnswer": "Self-reported incomes cluster at round numbers—important to recognize noise resolution limits.",
    "explanation": "Self-reported incomes cluster at round numbers—important to recognize noise resolution limits.",
    "hint": "Spot human rounding spikes.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"heaping_artifact\""
  },
  {
    "id": 16,
    "question": "How should Multi-Label / Text length distributions look during NLP EDA?",
    "shortAnswer": "Check document token length (`median 25 vs 8,000 words`) cleanly setting tokenizer bounds & truncation limits.",
    "explanation": "Check document token length (`median 25 vs 8,000 words`) cleanly setting tokenizer bounds & truncation limits.",
    "hint": "Profile token length percentiles.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"text_len_quantiles\""
  },
  {
    "id": 17,
    "question": "Why compare Feature distributions BETWEEN Earlier Train Months vs Recent Train Pool Months inside EDA?",
    "shortAnswer": "Uncovers ongoing **historical drift** cleanly (`is P(X) already moving fast year-over-year?`)!",
    "explanation": "Uncovers ongoing **historical drift** cleanly (`is P(X) already moving fast year-over-year?`)!",
    "hint": "Check internal train stability.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"train_early_vs_late_psi\""
  },
  {
    "id": 18,
    "question": "What turns a cluttered `25×25` correlation matrix useful in 2 lines of code?",
    "shortAnswer": "Print top-10 `|corr_with_target|` AND top-10 redundant `|corr(X_i, X_j)| > 0.85` tables directly!",
    "explanation": "Print top-10 `|corr_with_target|` AND top-10 redundant `|corr(X_i, X_j)| > 0.85` tables directly!",
    "hint": "Sorted tables beat dense heatmaps.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"top_corr_tables\""
  },
  {
    "id": 19,
    "question": "Why verify Target Distribution Consistency across categorical slices (`y_mean per Category`)?",
    "shortAnswer": "Discovers rare categories carrying 90% risk vs others at 2%, guiding encoding & stratification.",
    "explanation": "Discovers rare categories carrying 90% risk vs others at 2%, guiding encoding & stratification.",
    "hint": "Tabulate target rate per bucket.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"groupby_cat_y_mean\""
  },
  {
    "id": 20,
    "question": "What confirms a `'Zero-Variance / Constant Column'` (`all values = 1`) ready to drop cleanly?",
    "shortAnswer": "`df[col].nunique() <= 1` on Train carries zero information and breaks division by zero SD cleanly!",
    "explanation": "`df[col].nunique() <= 1` on Train carries zero information and breaks division by zero SD cleanly!",
    "hint": "Remove constant cols upfront.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"drop_constant_cols\""
  },
  {
    "id": 21,
    "question": "Why inspect ID formats (`sequential timestamps baked into Applicant_ID!`) during EDA?",
    "shortAnswer": "Correlating ID integers against Target reveals whether later applicants (`higher ID`) differed systematically over time!",
    "explanation": "Correlating ID integers against Target reveals whether later applicants (`higher ID`) differed systematically over time!",
    "hint": "Test `corr(ID, Target)` cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"check_id_leak\""
  },
  {
    "id": 22,
    "question": "How should Categorical imbalance (`rare city = 1 row`) be flagged during EDA?",
    "shortAnswer": "Categories below `1%` frequency risk overfitting unless grouped into `'Other'` inside Encoder.",
    "explanation": "Categories below `1%` frequency risk overfitting unless grouped into `'Other'` inside Encoder.",
    "hint": "Flag rare buckets < 1%.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"rare_bucket_plan\""
  },
  {
    "id": 23,
    "question": "What separates Hypothesis-Driven EDA from aimless clicking?",
    "shortAnswer": "Testing concrete domain predictions (`'Does utilization raise default?'`) and logging modeling decisions explicitly.",
    "explanation": "Testing concrete domain predictions (`'Does utilization raise default?'`) and logging modeling decisions explicitly.",
    "hint": "Chart -> Insight -> Pipeline Action.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"eda_action_log\""
  },
  {
    "id": 24,
    "question": "Why verify whether numerical integers (`Category_Code 1, 2, 3`) represent Nominal Names vs True Ordered Sizes?",
    "shortAnswer": "Treating unordered Zip/Region IDs (`1=North, 2=East, 3=South`) numerically assumes `South = 3 * North`!",
    "explanation": "Treating unordered Zip/Region IDs (`1=North, 2=East, 3=South`) numerically assumes `South = 3 * North`!",
    "hint": "Recast nominal numbers as strings/OHE.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"nominal_vs_ordinal\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 5 Train-Only EDA cleanly:",
    "shortAnswer": "Lock X_test first -> Profile skew/balance, mixed units, leaks (`|r|>0.92`), twins (`>0.90`), & subgroup parity on Train!",
    "explanation": "Lock X_test first -> Profile skew/balance, mixed units, leaks (`|r|>0.92`), twins (`>0.90`), & subgroup parity on Train!",
    "hint": "Every chart guides a real decision.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Exploratory Data Analysis\n# Key Takeaway Check\nrule_check = \"train_eda_actions\""
  }
];

export default questions;
