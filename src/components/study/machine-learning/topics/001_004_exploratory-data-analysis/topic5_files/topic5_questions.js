/**
 * Topic 5: Frequency distributions
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is a Frequency Distribution table?",
    "shortAnswer": "An organized summary listing distinct categories or intervals beside their observed occurrence counts.",
    "explanation": "Replaces long unsorted data columns with clear distributional counts.",
    "hint": "Value -> Count mapping.",
    "level": "Basic",
    "codeExample": "df['grade'].value_counts(dropna=False)"
  },
  {
    "id": 2,
    "question": "Why use Relative Frequency instead of Raw Count when comparing two datasets?",
    "shortAnswer": "Raw counts depend on total sample size N; relative frequency (f_i / N) normalizes to proportions summing to 1.0.",
    "explanation": "Essential when comparing campuses or time periods with unequal record totals.",
    "hint": "Convert counts to percentages.",
    "level": "Basic",
    "codeExample": "df['grade'].value_counts(normalize=True)"
  },
  {
    "id": 3,
    "question": "What does Cumulative Frequency tell an analyst?",
    "shortAnswer": "The running count or percentage of observations lying at or below an upper class boundary.",
    "explanation": "Immediately answers questions like 'what % of students scored <= 70 marks?'.",
    "hint": "Running sum down sorted intervals.",
    "level": "Basic",
    "codeExample": "freq.cumsum()"
  },
  {
    "id": 4,
    "question": "Why use half-open intervals `[a, b)` in grouped frequency tables?",
    "shortAnswer": "Guarantees boundary values like `60` belong unambiguously to `[60, 70)` rather than both `[50, 60]` and `[60, 70]`.",
    "explanation": "Eliminates double-counting or gaps at bin borders.",
    "hint": "Exclude upper endpoint except final bin.",
    "level": "Basic",
    "codeExample": "pd.cut(s, bins=[0, 50, 70, 100], right=False)"
  },
  {
    "id": 5,
    "question": "What is Sturges' Rule for picking bin count `k`?",
    "shortAnswer": "`k = ceil(1 + log2(N))`, e.g., for `N = 64`, `k ≈ 7` bins.",
    "explanation": "Works well on moderate normal datasets, though it under-bins skewed/large N data.",
    "hint": "Base-2 logarithm rule of thumb.",
    "level": "Basic",
    "codeExample": "k = math.ceil(1 + math.log2(len(x)))"
  },
  {
    "id": 6,
    "question": "When is Freedman-Diaconis bin width better than Sturges' Rule?",
    "shortAnswer": "When data is skewed or contains outliers, because `h = 2 * IQR * N^(-1/3)` uses outlier-resistant IQR.",
    "explanation": "Prevents one giant max outlier from flattening normal data into 1 huge bin.",
    "hint": "IQR-based bin sizing.",
    "level": "Basic",
    "codeExample": "np.histogram_bin_edges(x, bins='fd')"
  },
  {
    "id": 7,
    "question": "Why pass `dropna=False` to `.value_counts()` during EDA?",
    "shortAnswer": "Pandas hides missing values by default; `dropna=False` reveals exact NaN counts inline alongside valid categories.",
    "explanation": "Uncovers silently missing survey choices.",
    "hint": "Never drop NaNs invisibly.",
    "level": "Basic",
    "codeExample": "df['city'].value_counts(dropna=False)"
  },
  {
    "id": 8,
    "question": "What is a Cross-Tabulation (`pd.crosstab`)?",
    "shortAnswer": "A 2D contingency frequency table crossing two categorical columns (e.g., Campus vs Placement Status).",
    "explanation": "Exposes group differences in success/failure rates before modeling.",
    "hint": "Rows = feature, columns = target.",
    "level": "Basic",
    "codeExample": "pd.crosstab(df['campus'], df['placed'], normalize='index')"
  },
  {
    "id": 9,
    "question": "How do frequency tables catch dirty text categories?",
    "shortAnswer": "Near-duplicate spellings like `'Kolkata'`, `'kolkata'`, `'KOLKATA '` appear as separate low-frequency lines.",
    "explanation": "Fixing `.str.strip().str.title()` before one-hot encoding prevents bloated fake features.",
    "hint": "Trim whitespace and normalize case.",
    "level": "Basic",
    "codeExample": "df['city'] = df['city'].str.strip().str.title()"
  },
  {
    "id": 10,
    "question": "What is the Rare-Category / High-Cardinality problem?",
    "shortAnswer": "When 50+ distinct labels appear only 1–3 times each, models overfit rare labels unseen in testing.",
    "explanation": "Bucket categories below 1–2% frequency into `'Other'`.",
    "hint": "Collapse long tail categories.",
    "level": "Intermediate",
    "codeExample": "# Map counts < threshold -> 'Other'"
  },
  {
    "id": 11,
    "question": "What differentiates Discrete Frequency from Grouped Frequency?",
    "shortAnswer": "Discrete tallies each integer/category individually (e.g., 0, 1, 2 BHK); Grouped bins continuous decimals into intervals.",
    "explanation": "Use grouped intervals for income, latency, marks.",
    "hint": "Counts vs continuous ranges.",
    "level": "Intermediate",
    "codeExample": "pd.cut(df['marks'], bins=5)"
  },
  {
    "id": 12,
    "question": "How does an ECDF (Empirical Cumulative Distribution Function) avoid binning bias?",
    "shortAnswer": "Plots every sorted observation fraction directly (`rank / N`) without choosing arbitrary bin widths.",
    "explanation": "Preserves exact quantile readings cleanly.",
    "hint": "Zero bin-width sensitivity.",
    "level": "Intermediate",
    "codeExample": "sns.ecdfplot(df['marks'])"
  },
  {
    "id": 13,
    "question": "What is Quantile Binning (`pd.qcut`) vs Equal-Width Binning (`pd.cut`)?",
    "shortAnswer": "`pd.cut` creates equal numeric spans; `pd.qcut` creates bins holding equal observation counts (e.g., quartiles).",
    "explanation": "`qcut` handles heavily skewed data without empty middle bins.",
    "hint": "Equal width vs equal population.",
    "level": "Intermediate",
    "codeExample": "pd.qcut(df['income'], q=4)"
  },
  {
    "id": 14,
    "question": "In classification EDA, what does extreme class skew in target `value_counts()` trigger?",
    "shortAnswer": "Avoids accuracy paradox; prompts stratified train/test splitting and F1/ROC-AUC/PR-AUC metrics.",
    "explanation": "With 99% negative rows, predicting all 0 gets 99% accuracy yet 0 recall.",
    "hint": "Check y distribution immediately.",
    "level": "Intermediate",
    "codeExample": "train_test_split(X, y, stratify=y)"
  },
  {
    "id": 15,
    "question": "How do zero-count bins appear when inspecting binned frequencies?",
    "shortAnswer": "As empty intervals inside `[min, max]`, signaling bimodal gaps or multi-group separation.",
    "explanation": "Reveals missing regimes (e.g., no properties priced between ₹70L and ₹110L).",
    "hint": "Gaps suggest two distinct markets.",
    "level": "Intermediate",
    "codeExample": "# Empty middle bins => multimodal gap"
  },
  {
    "id": 16,
    "question": "What is a Cumulative Relative Frequency of 0.80 at threshold `x = 120`?",
    "shortAnswer": "80% of all observations are `<= 120`, meaning `120` equals the 80th percentile.",
    "explanation": "Directly translates frequency tables into percentile benchmarks.",
    "hint": "CumRelFreq == Percentile / 100.",
    "level": "Intermediate",
    "codeExample": "# P80 = 120"
  },
  {
    "id": 17,
    "question": "Why sort frequency tables by category order for ordinal data (e.g., Small, Medium, Large)?",
    "shortAnswer": "Sorting ordinal bins by frequency scrambles logical progression; preserve semantic order instead.",
    "explanation": "Nominal data sorts by count; ordinal data preserves rank order.",
    "hint": "Nominal -> sort by count; Ordinal -> sort by rank.",
    "level": "Intermediate",
    "codeExample": "# Categoricals with ordered=True"
  },
  {
    "id": 18,
    "question": "How does `np.bincount()` work compared to `Counter`?",
    "shortAnswer": "`np.bincount()` counts non-negative integers at C speed using index positions.",
    "explanation": "Ultra-fast for encoded class labels `[0, 1, 2, ...]`, unsuitable for floats or strings.",
    "hint": "Non-negative integers only.",
    "level": "Intermediate",
    "codeExample": "np.bincount(y_labels)"
  },
  {
    "id": 19,
    "question": "What is Relative Frequency Density used for when histogram bins have unequal widths?",
    "shortAnswer": "Dividing relative frequency by bin width (`(f_i / N) / w_i`) so bar **area** (not raw height) stays proportional to probability.",
    "explanation": "Essential when final tail bins are widened (e.g., `[0-20, 20-40, 40-100]`).",
    "hint": "Area = probability when widths differ.",
    "level": "Advanced",
    "codeExample": "np.histogram(x, bins=[0,20,40,100], density=True)"
  },
  {
    "id": 20,
    "question": "How can frequency distributions detect synthetic or capped survey data?",
    "shortAnswer": "Unnatural spikes (heaping) at round numbers (`50, 60, 100`) or an artificial cap spike at max value.",
    "explanation": "Self-reported ages/incomes frequently spike at multiples of 5 or 10.",
    "hint": "Spikes at round numbers indicate rounding bias.",
    "level": "Advanced",
    "codeExample": "df['age'].value_counts().head(10)"
  },
  {
    "id": 21,
    "question": "What happens to total frequency if rows contain mixed missingness across columns?",
    "shortAnswer": "Each column's valid non-null sum differs unless you check `len(df)` including `<MISSING>`.",
    "explanation": "Report non-null % alongside valid categories.",
    "hint": "Verify row sums always equal len(df).",
    "level": "Advanced",
    "codeExample": "# Assert sum(counts including NaN) == N"
  },
  {
    "id": 22,
    "question": "How do frequency ratios drive Naive Bayes classifiers?",
    "shortAnswer": "Naive Bayes multiplies prior class relative frequencies `P(y)` and feature conditional frequencies `P(x_j | y)`.",
    "explanation": "Frequency tables directly power probabilistic models!",
    "hint": "Counts -> Empirical probabilities.",
    "level": "Advanced",
    "codeExample": "# MultinomialNB uses feature frequencies"
  },
  {
    "id": 23,
    "question": "Why should frequency binning thresholds for modeling use ONLY `X_train`?",
    "shortAnswer": "Bin edges computed via `qcut` or `FD` on full data leak test quantiles into feature definitions.",
    "explanation": "Compute cutoffs on train and pass `bins=` array to transform test.",
    "hint": "Fit bin edges on train only.",
    "level": "Advanced",
    "codeExample": "_, edges = pd.qcut(X_train, 4, retbins=True)"
  },
  {
    "id": 24,
    "question": "What does a Uniform frequency distribution look like?",
    "shortAnswer": "Every bin or category exhibits roughly equal count `~N / k`.",
    "explanation": "Random IDs, dice rolls, or percentile ranks follow uniform frequencies.",
    "hint": "Flat profile across bins.",
    "level": "Advanced",
    "codeExample": "# Constant height bars"
  },
  {
    "id": 25,
    "question": "Give an academic example where cumulative frequency directly informs coaching decisions.",
    "shortAnswer": "At Coder & AccoTax, seeing 70% cumulative score below 60% triggers a foundation boot-camp before advanced topics.",
    "explanation": "Thresholds guide targeted cohort interventions.",
    "hint": "# CF <= passing cutoff = remedial share",
    "level": "Advanced"
  }
];

export default questions;
