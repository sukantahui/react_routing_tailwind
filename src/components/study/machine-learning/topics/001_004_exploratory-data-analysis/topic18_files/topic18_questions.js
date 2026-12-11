/**
 * Topic 18: Exploratory Data Analysis Master Assessment Summary Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

const questions = [
  {
    "id": 1,
    "question": "Synthesis Review (Meaning and purpose of EDA): What is Exploratory Data Analysis (EDA) in Machine Learning?",
    "shortAnswer": "The systematic process of summarizing datasets numerically and visually to uncover structure, anomalies, and data flaws before modeling.",
    "explanation": "Introduced by John Tukey, EDA helps practitioners validate assumptions, inspect distributions, detect missing or corrupted records, and guide feature engineering.",
    "hint": "Think of detective work before writing formal hypotheses.",
    "level": "Basic",
    "codeExample": "df.info(); df.describe(); df.isna().sum()"
  },
  {
    "id": 2,
    "question": "Synthesis Review (Descriptive statistics): What are the four main pillars of descriptive statistics in EDA?",
    "shortAnswer": "Central tendency (location), dispersion (spread), relative position (quantiles), and shape (skewness and kurtosis).",
    "explanation": "Together they provide a complete quantitative profile before fitting algorithms.",
    "hint": "Think: Center, Spread, Position, Shape.",
    "level": "Basic",
    "codeExample": "df.describe(include='all')"
  },
  {
    "id": 3,
    "question": "Synthesis Review (Mean, median, mode and range): How is the Arithmetic Mean computed mathematically?",
    "shortAnswer": "Sum all N values and divide by N: x_bar = (1/N) * sum(x_i).",
    "explanation": "The mean represents the physical center of mass where negative and positive deviations sum to zero.",
    "hint": "Balance point of all data.",
    "level": "Basic",
    "codeExample": "np.mean(arr)"
  },
  {
    "id": 4,
    "question": "Synthesis Review (Variance and standard deviation): Why square deviations `(x_i - x_bar)^2` instead of averaging `(x_i - x_bar)` directly?",
    "shortAnswer": "Signed deviations around the Mean always sum strictly to zero; squaring keeps every deviation non-negative and differentiable.",
    "explanation": "Without squaring or taking absolute values, positive and negative offsets cancel completely.",
    "hint": "Algebraic sum of residuals around mean is 0.",
    "level": "Basic",
    "codeExample": "sum(x - np.mean(x) for x in arr)"
  },
  {
    "id": 5,
    "question": "Synthesis Review (Minimum and maximum values): What do Minimum and Maximum values represent mathematically?",
    "shortAnswer": "The smallest order statistic x_(1) and largest order statistic x_(N) observed in a numeric array.",
    "explanation": "They define the closed empirical interval [min, max] spanning every valid observation.",
    "hint": "First and last items after sorting.",
    "level": "Basic",
    "codeExample": "df[col].min(), df[col].max()"
  },
  {
    "id": 6,
    "question": "Synthesis Review (Frequency distributions): What is a Frequency Distribution table?",
    "shortAnswer": "An organized summary listing distinct categories or intervals beside their observed occurrence counts.",
    "explanation": "Replaces long unsorted data columns with clear distributional counts.",
    "hint": "Value -> Count mapping.",
    "level": "Basic",
    "codeExample": "df['grade'].value_counts(dropna=False)"
  },
  {
    "id": 7,
    "question": "Synthesis Review (Correlation): What does Pearson's correlation coefficient `r` measure?",
    "shortAnswer": "The strength and direction of a strictly linear relationship between two quantitative variables on `[-1, +1]`.",
    "explanation": "`r = +1` indicates a perfect upward line, `-1` a perfect downward line, and `0` zero linear trend.",
    "hint": "Normalized linear slope strength.",
    "level": "Intermediate",
    "codeExample": "df['hours'].corr(df['score'])"
  },
  {
    "id": 8,
    "question": "Synthesis Review (Basic data visualisation): What is the primary purpose of Data Visualization in Machine Learning EDA?",
    "shortAnswer": "Transforming tabular records into visual patterns so distributions, correlations, subgroups, and corrupted anomalies become obvious at a glance.",
    "explanation": "Visualization accelerates hypothesis formation before feature engineering.",
    "hint": "Reveals structure missed by summary numbers.",
    "level": "Intermediate",
    "codeExample": "fig, ax = plt.subplots(figsize=(8, 4))"
  },
  {
    "id": 9,
    "question": "Synthesis Review (Histogram): What type of data does a Histogram visualize?",
    "shortAnswer": "A single continuous (or dense integer) quantitative variable partitioned into adjacent numeric bins.",
    "explanation": "Unlike Bar Charts, X is a true numeric scale, never discrete names.",
    "hint": "1 continuous variable.",
    "level": "Intermediate",
    "codeExample": "sns.histplot(df['age'], bins='auto')"
  },
  {
    "id": 10,
    "question": "Synthesis Review (Bar chart): What is the primary distinction between a Bar Chart and a Histogram?",
    "shortAnswer": "Bar charts compare discrete categories separated by spaces; Histograms show continuous numeric intervals touching with no spaces.",
    "explanation": "Bar categories can be freely sorted; Histogram bin order cannot.",
    "hint": "Discrete gaps vs touching intervals.",
    "level": "Intermediate",
    "codeExample": "sns.countplot(data=df, y='campus')"
  },
  {
    "id": 11,
    "question": "Synthesis Review (Scatter plot): What kind of variables belong on a standard Scatter Plot?",
    "shortAnswer": "Two continuous (or quantitative numeric) variables mapped onto orthogonal X and Y Cartesian axes.",
    "explanation": "Shows exact joint distribution without grouping into arbitrary bins.",
    "hint": "2 continuous numeric features.",
    "level": "Intermediate",
    "codeExample": "plt.scatter(df['area'], df['price'])"
  },
  {
    "id": 12,
    "question": "Synthesis Review (Box plot): What five values define a Box-and-Whisker Plot?",
    "shortAnswer": "Minimum inlier (lower whisker), Q1 (25th percentile), Median (50th), Q3 (75th), and Maximum inlier (upper whisker) — plus points beyond fences.",
    "explanation": "Compresses distributional location, spread, skew, and outliers visually.",
    "hint": "5-number summary + outlier points.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(x='campus', y='score', data=df)"
  },
  {
    "id": 13,
    "question": "Synthesis Review (Interpreting patterns and relationships): What are the four structural traits to inspect in any bivariate scatter pattern?",
    "shortAnswer": "Direction (positive/negative), Form (linear/curved/clustered), Strength (tightness of scatter), and Unusual Deviations (outliers/leverage).",
    "explanation": "Gives a systematic checklist instead of vague visual guesses.",
    "hint": "D-F-S-O checklist.",
    "level": "Advanced",
    "codeExample": "# Direction, Form, Strength, Outliers"
  },
  {
    "id": 14,
    "question": "Synthesis Review (Detecting unusual observations): Why does Samuelson's Inequality prove plain Z-scores `|z| > 3` ALWAYS miss outliers when `N <= 10`?",
    "shortAnswer": "Mathematically, for ANY set of N numbers, the maximum possible sample Z-score is strictly bounded by `(N - 1) / sqrt(N)` (below 3.0 when N <= 10)!",
    "explanation": "A single huge 5000 spike on N=7 only reaches `z ≈ +2.27`, hiding completely under `|z| > 3`!",
    "hint": "Use Modified Z-score (MAD) or IQR on small N.",
    "level": "Advanced",
    "codeExample": "# max |z| <= (N-1)/sqrt(N)"
  },
  {
    "id": 15,
    "question": "Synthesis Review (Worked Example 1: EDA of student performance data): What is the first concrete inspection step in Student Performance EDA?",
    "shortAnswer": "Verify row/column shape, data types, missing values per column, duplicate names/IDs, and `[0, 100]` target bounds.",
    "explanation": "Clean schema avoids propagating clerical errors into linear or tree models.",
    "hint": "Check schema and bounds first.",
    "level": "Advanced",
    "codeExample": "df.info(); df.isna().sum(); df.describe()"
  },
  {
    "id": 16,
    "question": "Synthesis Review (Worked Example 2: EDA of house prices): Why are house prices (`₹ Lakhs`) almost universally right-skewed in EDA?",
    "shortAnswer": "Prices have a strict floor near zero (`₹15L–₹30L`) while rare luxury villas/penthouses stretch upward without limit (`₹5Cr+`).",
    "explanation": "Long upper tail drags Mean well above Median.",
    "hint": "Floor near 0 + unbounded luxury tail.",
    "level": "Advanced",
    "codeExample": "df['price_lakhs'].skew()"
  },
  {
    "id": 17,
    "question": "Synthesis Review (Worked Example 3: Detecting an outlier using a box plot): What is Step 1 before computing ANY quartile or box plot fence?",
    "shortAnswer": "Sort the raw observations strictly in ascending order from smallest to largest.",
    "explanation": "Percentiles depend strictly on rank position.",
    "hint": "Sort ascending first!",
    "level": "Advanced",
    "codeExample": "s = sorted(raw)"
  },
  {
    "id": 18,
    "question": "Synthesis Review (Practice Problems): Problem 1: Compute Mean, Median, Mode, and Range for `[8, 12, 12, 16, 42]`.",
    "shortAnswer": "Mean = 18.0, Median = 12, Mode = 12, Range = 34.",
    "explanation": "Notice how single extreme `42` drags Mean 50% above Median (`18` vs `12`).",
    "hint": "Sum = 90; 90/5 = 18.",
    "level": "Advanced",
    "codeExample": "np.mean([8,12,12,16,42]), np.median([8,12,12,16,42])"
  }
];

export default questions;
