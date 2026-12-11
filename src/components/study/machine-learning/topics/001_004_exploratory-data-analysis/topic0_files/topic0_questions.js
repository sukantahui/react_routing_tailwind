/**
 * Topic 0: Meaning and purpose of EDA
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is Exploratory Data Analysis (EDA) in Machine Learning?",
    "shortAnswer": "The systematic process of summarizing datasets numerically and visually to uncover structure, anomalies, and data flaws before modeling.",
    "explanation": "Introduced by John Tukey, EDA helps practitioners validate assumptions, inspect distributions, detect missing or corrupted records, and guide feature engineering.",
    "hint": "Think of detective work before writing formal hypotheses.",
    "level": "Basic",
    "codeExample": "df.info(); df.describe(); df.isna().sum()"
  },
  {
    "id": 2,
    "question": "Why should EDA always precede training a predictive model?",
    "shortAnswer": "Untreated garbage values, wrong units, extreme outliers, and missing values silently corrupt model weights ('Garbage In, Garbage Out').",
    "explanation": "Models optimize mathematical loss functions mechanically; they cannot distinguish -999 sentinel values from genuine measurements unless EDA catches them first.",
    "hint": "Loss optimization cannot repair broken data schemas.",
    "level": "Basic",
    "codeExample": "print((df['marks'] < 0).sum())"
  },
  {
    "id": 3,
    "question": "Who pioneered modern Exploratory Data Analysis?",
    "shortAnswer": "Statistician John W. Tukey in his landmark 1977 book 'Exploratory Data Analysis'.",
    "explanation": "Tukey popularized tools like the 5-number summary, box-and-whisker plots, and stem-and-leaf plots so patterns stand out visibly.",
    "hint": "Tukey emphasized seeing what data says beyond rigid parametric formulas.",
    "level": "Basic",
    "codeExample": "# Q1, Median, Q3, IQR summary"
  },
  {
    "id": 4,
    "question": "How does EDA differ from Confirmatory Data Analysis (CDA)?",
    "shortAnswer": "EDA is open-ended exploration to generate hypotheses; CDA applies formal significance tests to confirm pre-specified hypotheses.",
    "explanation": "EDA lets plots reveal unexpected relationships first, whereas CDA computes p-values and confidence intervals for fixed assumptions.",
    "hint": "Exploration comes before confirmation.",
    "level": "Basic",
    "codeExample": "# EDA -> Hypothesis -> CDA test"
  },
  {
    "id": 5,
    "question": "What distinguishes Univariate, Bivariate, and Multivariate EDA?",
    "shortAnswer": "Univariate inspects 1 variable, Bivariate inspects pairs (X vs Y), and Multivariate inspects 3+ features simultaneously.",
    "explanation": "Histogram/box plot handle univariate spread; scatter plot/correlation inspect bivariate ties; correlation heatmaps inspect multivariate collinearity.",
    "hint": "Count how many columns each plot uses.",
    "level": "Basic",
    "codeExample": "df.corr(numeric_only=True)"
  },
  {
    "id": 6,
    "question": "Why must you split Train and Test data BEFORE exhaustive EDA?",
    "shortAnswer": "Inspecting test distributions leaks unseen sample properties into preprocessing, threshold, and outlier rules.",
    "explanation": "If you tune clipping bounds or imputation medians using test-set plots, your evaluation metrics become overly optimistic.",
    "hint": "Never peek at held-out exam questions while studying.",
    "level": "Basic",
    "codeExample": "X_train, X_test = train_test_split(X, test_size=0.2)"
  },
  {
    "id": 7,
    "question": "What is a 'sentinel value' frequently spotted during EDA?",
    "shortAnswer": "An artificial placeholder number such as -1, 999, or 0 used by legacy forms to denote missing data.",
    "explanation": "Treating -1 as an actual age or mark pulls down the mean and distorts linear regression slopes drastically.",
    "hint": "Check min/max bounds against domain limits.",
    "level": "Basic",
    "codeExample": "df['age'].replace(-1, np.nan, inplace=True)"
  },
  {
    "id": 8,
    "question": "Why are summary numbers alone insufficient without visualization (Anscombe's Quartet)?",
    "shortAnswer": "Four completely different scatter patterns can share identical mean, variance, and correlation.",
    "explanation": "Anscombe (1973) demonstrated that linear summary numbers hide curvature, clusters, and single high-leverage outliers.",
    "hint": "Always plot the points alongside computing r.",
    "level": "Basic",
    "codeExample": "sns.scatterplot(x='x', y='y', data=df)"
  },
  {
    "id": 9,
    "question": "What columns should be audited first in a tabular dataset?",
    "shortAnswer": "Dataset shape, column dtypes, null/NaN counts, duplicate rows, and primary-key IDs.",
    "explanation": "Dates stored as strings or numeric ₹ amounts containing commas behave as objects and must be cast properly.",
    "hint": "Start with schema inspection before math.",
    "level": "Basic",
    "codeExample": "df.shape, df.dtypes, df.duplicated().sum()"
  },
  {
    "id": 10,
    "question": "How do missing values appear subtly outside explicit NaN?",
    "shortAnswer": "As empty strings '', 'N/A', 'unknown', 'null', '-', or sentinel codes like -999.",
    "explanation": "Standard .isna() only counts true nulls; EDA value_counts() exposes disguised string placeholders.",
    "hint": "Inspect unique text tokens in categorical columns.",
    "level": "Intermediate",
    "codeExample": "df['city'].value_counts(dropna=False)"
  },
  {
    "id": 11,
    "question": "What happens if a dataset contains duplicate rows during model evaluation?",
    "shortAnswer": "Duplicate rows appearing across both train and test splits inflate test accuracy through memorization.",
    "explanation": "Deduplication during EDA prevents data leakage from identical repeated user records.",
    "hint": "Run df.duplicated() early.",
    "level": "Intermediate",
    "codeExample": "df = df.drop_duplicates()"
  },
  {
    "id": 12,
    "question": "How does EDA inform the choice between Mean and Median imputation?",
    "shortAnswer": "Histograms and skewness show symmetric data favors Mean whereas heavily skewed data favors Median.",
    "explanation": "Right-skewed house prices (₹) inflate the mean upward; filling missing prices with median preserves typical locality cost.",
    "hint": "Check symmetry before filling NaNs.",
    "level": "Intermediate",
    "codeExample": "skew_val = df['price'].skew()"
  },
  {
    "id": 13,
    "question": "What domain clue reveals mixed measurement units in EDA?",
    "shortAnswer": "Bimodal clusters or extreme 10x–1000x spread jumps (e.g., prices in ₹ vs ₹ Lakhs, weights in g vs kg).",
    "explanation": "Plotting a histogram or inspecting quantiles exposes two incompatible measurement scales mixed in one column.",
    "hint": "Compare 10th percentile against 90th percentile.",
    "level": "Intermediate",
    "codeExample": "df['area'].quantile([0.05, 0.5, 0.95])"
  },
  {
    "id": 14,
    "question": "Why inspect class balance during classification EDA?",
    "shortAnswer": "Severe imbalance (e.g., 99% non-fraud vs 1% fraud) makes raw accuracy misleading.",
    "explanation": "Bar charts of target counts immediately signal whether stratified splitting, SMOTE, or F1/AUC metrics are needed.",
    "hint": "Count target categories first.",
    "level": "Intermediate",
    "codeExample": "df['placed'].value_counts(normalize=True)"
  },
  {
    "id": 15,
    "question": "What is cardinality in categorical EDA?",
    "shortAnswer": "The count of distinct unique values present inside a categorical attribute.",
    "explanation": "High-cardinality features (e.g., 5,000 pincodes) need frequency grouping or target encoding rather than naive one-hot columns.",
    "hint": "Measure nunique() per text column.",
    "level": "Intermediate",
    "codeExample": "df.select_dtypes('object').nunique()"
  },
  {
    "id": 16,
    "question": "How can EDA expose target leakage?",
    "shortAnswer": "Checking near-perfect correlation (|r| > 0.95) or post-event columns recorded after the outcome.",
    "explanation": "If 'discharge_bill_inr' strongly predicts 'hospital_readmission', check timestamps before modeling.",
    "hint": "Verify every top predictor is known before prediction time.",
    "level": "Intermediate",
    "codeExample": "df.corr()['target'].sort_values(ascending=False)"
  },
  {
    "id": 17,
    "question": "What makes Non-Graphical EDA complementary to Graphical EDA?",
    "shortAnswer": "Non-graphical EDA gives exact quantitative benchmarks; graphical EDA exposes structural shapes.",
    "explanation": "Exact percentiles (Q1, Q3, σ) quantify spreads accurately while histograms reveal bimodality invisible in mean/std.",
    "hint": "Numbers confirm; plots reveal.",
    "level": "Intermediate",
    "codeExample": "# Combine .describe() + plot"
  },
  {
    "id": 18,
    "question": "How do you check whether a numeric ID column was accidentally treated as continuous?",
    "shortAnswer": "Uniform flat distribution across sequential integers matching row count (nunique == N).",
    "explanation": "Dropping ID columns prevents tree algorithms from memorizing specific customer IDs.",
    "hint": "Compare nunique() against len(df).",
    "level": "Intermediate",
    "codeExample": "if df[col].nunique() == len(df): print('Possible ID')"
  },
  {
    "id": 19,
    "question": "What does high skewness imply for linear regression during EDA?",
    "shortAnswer": "Heavy right tails pull least-squares lines disproportionately, signaling log1p transformation may help.",
    "explanation": "Transforming skewed ₹ prices reduces extreme residual errors.",
    "hint": "Inspect histogram tail length.",
    "level": "Advanced",
    "codeExample": "np.log1p(df['price_lakhs'])"
  },
  {
    "id": 20,
    "question": "How does EDA help detect temporal drift in time-indexed datasets?",
    "shortAnswer": "Plotting feature means across monthly buckets checks whether distributions shifted over time.",
    "explanation": "Seasonal surges (Durga Puja retail spikes in Kolkata) require time-aware validation splits rather than random shuffling.",
    "hint": "Compare early months vs recent months.",
    "level": "Advanced",
    "codeExample": "df.groupby('month')['sales'].mean()"
  },
  {
    "id": 21,
    "question": "Why inspect zero-variance or constant columns in EDA?",
    "shortAnswer": "A column with std == 0 carries zero predictive information and causes division-by-zero in standard scalers.",
    "explanation": "Identifying single-valued columns simplifies feature matrices immediately.",
    "hint": "Look for std == 0 in .describe().",
    "level": "Advanced",
    "codeExample": "[c for c in num_cols if df[c].std() == 0]"
  },
  {
    "id": 22,
    "question": "How do subgroup patterns appear in bivariate EDA (Simpson's Paradox)?",
    "shortAnswer": "An overall flat or negative trend can reverse inside grouped subsets.",
    "explanation": "Color-coding scatter points by campus or category uncovers confounding variables hidden in aggregate totals.",
    "hint": "Always facet or color by key categoricals.",
    "level": "Advanced",
    "codeExample": "sns.scatterplot(data=df, x='x', y='y', hue='campus')"
  },
  {
    "id": 23,
    "question": "What is the role of domain knowledge during EDA anomaly triage?",
    "shortAnswer": "Domain rules separate genuine rare events from impossible measurement errors.",
    "explanation": "A student scoring 105/100 is an error; a ₹3.9 Crore villa in Ballygunge is a real luxury outlier.",
    "hint": "Verify unusual values with domain limits.",
    "level": "Advanced",
    "codeExample": "# Flag impossible bounds cleanly"
  },
  {
    "id": 24,
    "question": "Why document every anomaly and cleaning decision in an EDA log?",
    "shortAnswer": "Reproducibility guarantees that production inference pipelines apply identical cleaning transformations.",
    "explanation": "Silent ad-hoc notebook edits cannot be audited or deployed reliably.",
    "hint": "Maintain an explicit cleaning checklist.",
    "level": "Advanced",
    "codeExample": "# Keep EDA audit JSON/log"
  },
  {
    "id": 25,
    "question": "How should EDA findings shape your baseline ML pipeline?",
    "shortAnswer": "EDA determines missing-value strategy, transformations (log/scaling), outlier caps, and validation split scheme.",
    "explanation": "Good EDA turns blind hyperparameter tuning into targeted, interpretable modeling.",
    "hint": "Let data insights drive preprocessing.",
    "level": "Advanced",
    "codeExample": "# Pipeline driven by EDA findings"
  }
];

export default questions;
