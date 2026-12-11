/**
 * Topic 1: Descriptive statistics
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What are the four main pillars of descriptive statistics in EDA?",
    "shortAnswer": "Central tendency (location), dispersion (spread), relative position (quantiles), and shape (skewness and kurtosis).",
    "explanation": "Together they provide a complete quantitative profile before fitting algorithms.",
    "hint": "Think: Center, Spread, Position, Shape.",
    "level": "Basic",
    "codeExample": "df.describe(include='all')"
  },
  {
    "id": 2,
    "question": "What differentiates descriptive statistics from inferential statistics?",
    "shortAnswer": "Descriptive stats summarize observed sample data; inferential stats generalize from samples to populations with uncertainty bounds.",
    "explanation": "EDA primarily uses descriptive summaries to inspect data quality and distributions.",
    "hint": "Describe what you have vs infer what you didn't measure.",
    "level": "Basic",
    "codeExample": "df['score'].mean(), df['score'].std()"
  },
  {
    "id": 3,
    "question": "What values appear in Tukey's 5-Number Summary?",
    "shortAnswer": "Minimum, First Quartile (Q1), Median (Q2), Third Quartile (Q3), and Maximum.",
    "explanation": "These five order statistics remain informative even for skewed datasets.",
    "hint": "Same 5 milestones used to build a box plot.",
    "level": "Basic",
    "codeExample": "np.percentile(x, [0, 25, 50, 75, 100])"
  },
  {
    "id": 4,
    "question": "Why is the count row in df.describe() essential?",
    "shortAnswer": "Unequal column counts immediately expose missing values across features.",
    "explanation": "If rows = 1000 but age count = 780, 220 missing records exist.",
    "hint": "Always compare count against len(df).",
    "level": "Basic",
    "codeExample": "len(df) - df.count()"
  },
  {
    "id": 5,
    "question": "When does Mean > Median indicate positive (right) skewness?",
    "shortAnswer": "When a tail of large extreme values pulls the arithmetic mean higher while median stays near bulk observations.",
    "explanation": "Household incomes and real estate prices (₹) are classically right-skewed.",
    "hint": "Extreme highs drag the balance point right.",
    "level": "Basic",
    "codeExample": "df['price'].skew() > 0"
  },
  {
    "id": 6,
    "question": "What does Negative (Left) Skewness look like?",
    "shortAnswer": "A long tail extending toward small values, pulling Mean < Median.",
    "explanation": "Easy exams where most students score 80–95 and a few score 20–30 exhibit left skewness.",
    "hint": "Low outliers drag Mean below Median.",
    "level": "Basic",
    "codeExample": "# Left tail => Mean < Median"
  },
  {
    "id": 7,
    "question": "How do you compute Sample Skewness in Python/Pandas?",
    "shortAnswer": "Using `df[col].skew()`, which computes adjusted Fisher-Pearson standardized third moment.",
    "explanation": "Values within [-0.5, +0.5] are roughly symmetric; |skew| > 1 indicates strong asymmetry.",
    "hint": "Inspect third central moment divided by std³.",
    "level": "Basic",
    "codeExample": "df['salary'].skew()"
  },
  {
    "id": 8,
    "question": "What does Kurtosis describe about a dataset?",
    "shortAnswer": "Tail extremity and propensity to produce rare extreme observations relative to a normal curve.",
    "explanation": "High excess kurtosis (> 0, leptokurtic) warns of heavy tails and frequent outliers.",
    "hint": "Think tail weight and extreme spikes.",
    "level": "Basic",
    "codeExample": "df['returns'].kurt()"
  },
  {
    "id": 9,
    "question": "Why shouldn't you inspect Mean/Std on categorical ID codes like Pincode?",
    "shortAnswer": "Arithmetic on ZIP/pincode integers (e.g., 700121 vs 700122) is meaningless because codes lack numeric magnitude.",
    "explanation": "Cast identifier codes to string/category dtype during EDA.",
    "hint": "Never average nominal codes.",
    "level": "Basic",
    "codeExample": "df['pincode'] = df['pincode'].astype(str)"
  },
  {
    "id": 10,
    "question": "What does `df.describe(include='object')` return?",
    "shortAnswer": "Count, unique count (`nunique`), top most frequent category, and its frequency (`freq`).",
    "explanation": "Helps spot dominant classes, typos, and high-cardinality text columns.",
    "hint": "Text summary uses mode/frequency rather than mean.",
    "level": "Intermediate",
    "codeExample": "df.describe(include=['object', 'category'])"
  },
  {
    "id": 11,
    "question": "What is the Empirical Rule (68-95-99.7) for roughly Normal data?",
    "shortAnswer": "About 68% fall within μ ± 1σ, 95% within μ ± 2σ, and 99.7% within μ ± 3σ.",
    "explanation": "Provides a quick mental check for extreme values when histograms appear bell-shaped.",
    "hint": "Applies only to symmetric unimodal normal curves.",
    "level": "Intermediate",
    "codeExample": "# 95% inside [mean-2*std, mean+2*std]"
  },
  {
    "id": 12,
    "question": "When is Median + IQR strictly preferred over Mean + Std?",
    "shortAnswer": "Whenever data is strongly skewed or contains measurement outliers.",
    "explanation": "Order-based quantiles resist distortion from corrupted values or luxury spikes.",
    "hint": "IQR ignores the outer 50% extremes.",
    "level": "Intermediate",
    "codeExample": "q1, q3 = np.percentile(x, [25, 75])"
  },
  {
    "id": 13,
    "question": "What is a Trimmed Mean?",
    "shortAnswer": "Mean calculated after discarding the lowest and highest p% of sorted observations.",
    "explanation": "Combines stability of median with statistical efficiency of mean.",
    "hint": "Trim 5-10% extremes from both tails.",
    "level": "Intermediate",
    "codeExample": "from scipy.stats import trim_mean"
  },
  {
    "id": 14,
    "question": "Why check `25%`, `50%`, and `75%` spacing in `.describe()`?",
    "shortAnswer": "Unequal distances `(75% - 50%)` vs `(50% - 25%)` reveal asymmetry directly inside the table.",
    "explanation": "Much wider upper quartile gap flags right-skewness instantly.",
    "hint": "Compare Q3-Q2 with Q2-Q1.",
    "level": "Intermediate",
    "codeExample": "# Q3-Q2 >> Q2-Q1 => Right skew"
  },
  {
    "id": 15,
    "question": "What does a coefficient of variation (CV = std / mean) measure?",
    "shortAnswer": "Relative dispersion expressed as a dimensionless ratio or percentage of the mean.",
    "explanation": "Lets you compare variability between Rupee prices (₹) and square-foot areas.",
    "hint": "Ratio makes different units comparable.",
    "level": "Intermediate",
    "codeExample": "cv = df[col].std() / df[col].mean()"
  },
  {
    "id": 16,
    "question": "How do missing NaNs affect `.mean()` in Pandas vs NumPy?",
    "shortAnswer": "Pandas skips NaNs by default (`skipna=True`); `np.mean()` returns `nan` unless `np.nanmean()` is used.",
    "explanation": "Watch out for silent NaN propagation in NumPy statistics.",
    "hint": "Use nan-aware functions.",
    "level": "Intermediate",
    "codeExample": "np.nanmean(arr), df[col].mean()"
  },
  {
    "id": 17,
    "question": "What does a constant feature look like in `.describe()`?",
    "shortAnswer": "`std = 0`, `min == 25% == 50% == 75% == max`, and `nunique = 1`.",
    "explanation": "Zero-variance features add zero predictive signal and should be dropped.",
    "hint": "Check std == 0 columns.",
    "level": "Intermediate",
    "codeExample": "df.columns[df.nunique() <= 1]"
  },
  {
    "id": 18,
    "question": "Why compute Mean Absolute Deviation (MAD) in descriptive EDA?",
    "shortAnswer": "MAD averages |x_i - center| linearly without squaring deviations, reducing outlier sensitivity.",
    "explanation": "Squared deviations amplify 10x spikes by 100x in variance.",
    "hint": "Absolute distance instead of squared distance.",
    "level": "Intermediate",
    "codeExample": "np.mean(np.abs(x - np.median(x)))"
  },
  {
    "id": 19,
    "question": "How do quantiles divide an ordered dataset?",
    "shortAnswer": "Into equal probability chunks (quartiles = 4 parts, deciles = 10 parts, percentiles = 100 parts).",
    "explanation": "Percentiles translate raw scores into relative standing across cohorts.",
    "hint": "50th percentile is always the Median.",
    "level": "Advanced",
    "codeExample": "df.quantile([0.1, 0.5, 0.9])"
  },
  {
    "id": 20,
    "question": "Can two distinct datasets produce identical Mean and Standard Deviation?",
    "shortAnswer": "Yes — e.g., a uniform dataset and a bimodal U-shaped dataset can match exact mean and std.",
    "explanation": "Never stop EDA at summary numbers; inspect visual histograms.",
    "hint": "Numerics compress; histograms reveal peaks.",
    "level": "Advanced",
    "codeExample": "# Always pair .describe() with plots"
  },
  {
    "id": 21,
    "question": "Why inspect `.value_counts(normalize=True)` on categorical columns?",
    "shortAnswer": "Displays exact class proportions so minority classes (< 5%) don't go unnoticed.",
    "explanation": "Rare categories often cause train/test mismatch unless handled carefully.",
    "hint": "Normalize turns counts into percentages.",
    "level": "Advanced",
    "codeExample": "df['city'].value_counts(normalize=True)"
  },
  {
    "id": 22,
    "question": "What does it mean if min and 25th percentile are both 0 in an e-commerce dataset?",
    "shortAnswer": "Zero-inflation: at least 25% of users made zero purchases.",
    "explanation": "Zero-inflated continuous targets often benefit from hurdle models or binary activity flags.",
    "hint": "Spot floor spikes at 0.",
    "level": "Advanced",
    "codeExample": "(df['spend'] == 0).mean()"
  },
  {
    "id": 23,
    "question": "How do you summarize datetime columns in descriptive EDA?",
    "shortAnswer": "Minimum timestamp, maximum timestamp, date span range, and missing timestamp counts.",
    "explanation": "Exposes unsorted chronological partitions or accidental future timestamps.",
    "hint": "Treat dates as ordered timelines.",
    "level": "Advanced",
    "codeExample": "df['date'].min(), df['date'].max()"
  },
  {
    "id": 24,
    "question": "Why check domain units when reviewing descriptive stats?",
    "shortAnswer": "Because mixed units (e.g. meters vs centimeters) produce wildly inflated std and impossible maxima.",
    "explanation": "Validating min/max against physical domain bounds catches unit mixing rapidly.",
    "hint": "Ask: Is max physically possible?",
    "level": "Advanced",
    "codeExample": "# Verify physical domain sanity"
  },
  {
    "id": 25,
    "question": "How do descriptive summaries connect to feature scaling later?",
    "shortAnswer": "Mean/Std drive StandardScaler (`z = (x-μ)/σ`), while Min/Max drive MinMaxScaler, and Median/IQR drive RobustScaler.",
    "explanation": "Your EDA findings directly dictate which scaler preserves signal without distortion.",
    "hint": "Skew + outliers -> RobustScaler.",
    "level": "Advanced",
    "codeExample": "# StandardScaler vs RobustScaler"
  }
];

export default questions;
