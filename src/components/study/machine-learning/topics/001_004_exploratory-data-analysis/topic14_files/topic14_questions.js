/**
 * Topic 14: Worked Example 1: EDA of student performance data
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is the first concrete inspection step in Student Performance EDA?",
    "shortAnswer": "Verify row/column shape, data types, missing values per column, duplicate names/IDs, and `[0, 100]` target bounds.",
    "explanation": "Clean schema avoids propagating clerical errors into linear or tree models.",
    "hint": "Check schema and bounds first.",
    "level": "Basic",
    "codeExample": "df.info(); df.isna().sum(); df.describe()"
  },
  {
    "id": 2,
    "question": "How should an impossible score like `108 / 100` be handled once discovered?",
    "shortAnswer": "Verify against source attendance/exam registers; if unrecoverable, convert `108` to `NaN` rather than leaving corrupted values.",
    "explanation": "Never silently coerce `108 -> 100` without auditing whether `10` or `98` was typed.",
    "hint": "Inspect row before correcting or dropping.",
    "level": "Basic",
    "codeExample": "df.loc[df['score'] > 100, 'score'] = np.nan"
  },
  {
    "id": 3,
    "question": "Why compute both Mean and Median Student Score?",
    "shortAnswer": "Comparing Mean and Median reveals whether struggling students (`25..40`) pull a left tail below the batch center.",
    "explanation": "Left-skewed tests show Mean < Median.",
    "hint": "Compare center metrics for skew.",
    "level": "Basic",
    "codeExample": "df['score'].agg(['mean', 'median'])"
  },
  {
    "id": 4,
    "question": "Why does separating Attendance into `<75%` vs `>=75%` bands add practical insight?",
    "shortAnswer": "Turns continuous attendance into actionable academic intervention tiers directly tied to pass rates.",
    "explanation": "Shows non-linear dropout cliff below mandatory attendance policies.",
    "hint": "Discretize key policy thresholds.",
    "level": "Basic",
    "codeExample": "df['low_att'] = df['att'] < 75"
  },
  {
    "id": 5,
    "question": "Why check Commute Distance correlation against Final Marks?",
    "shortAnswer": "To test domain hypotheses quantitatively — weak `r ≈ -0.18` shows Commute adds negligible linear signal unless paired with study time.",
    "explanation": "Prunes noisy low-value features cleanly.",
    "hint": "Compare |r| across candidates.",
    "level": "Basic",
    "codeExample": "df.corr(numeric_only=True)['score'].sort_values()"
  },
  {
    "id": 6,
    "question": "Why might Student Name or Roll Number NEVER enter model feature matrix `X`?",
    "shortAnswer": "Identifiers have zero predictive generalization on new future batches and cause severe overfitting.",
    "explanation": "Exclude primary keys explicitly before splitting.",
    "hint": "Drop identifiers.",
    "level": "Basic",
    "codeExample": "X = df.drop(columns=['roll_no', 'name', 'score'])"
  },
  {
    "id": 7,
    "question": "How do grouped box plots (`x='campus', y='score'`) assist coaching directors?",
    "shortAnswer": "Immediately compare median performance and score spread across Barrackpore, Kolkata, Ichapur, and Jadavpur batches.",
    "explanation": "Identifies batches needing extra doubt-clearing labs.",
    "hint": "Subgroup spread comparison.",
    "level": "Basic",
    "codeExample": "sns.boxplot(data=df, x='campus', y='score')"
  },
  {
    "id": 8,
    "question": "What if morning and evening tracks show conflicting `StudyHours vs Score` trends?",
    "shortAnswer": "Check for Simpson's Paradox by coloring scatter plots with `hue='track'`.",
    "explanation": "Prevents misreading pooled relationships.",
    "hint": "Facet or color by track.",
    "level": "Basic",
    "codeExample": "sns.scatterplot(data=df, x='hrs', y='score', hue='track')"
  },
  {
    "id": 9,
    "question": "How should missing Study Hours be imputed without data leakage?",
    "shortAnswer": "Fit `SimpleImputer(strategy='median')` on `X_train` ONLY, then transform `X_test`.",
    "explanation": "Using global median before splitting leaks test quantiles.",
    "hint": "Fit imputer strictly on train.",
    "level": "Basic",
    "codeExample": "imp.fit(X_train[['hrs']])"
  },
  {
    "id": 10,
    "question": "Why also add a binary `hrs_was_missing` indicator column?",
    "shortAnswer": "If students who skipped reporting study hours systematically scored lower (Missing Not At Random), the flag preserves that signal.",
    "explanation": "Missingness itself can carry predictive power.",
    "hint": "Missing indicator preserves MNAR signal.",
    "level": "Intermediate",
    "codeExample": "df['hrs_missing'] = df['hrs'].isna().astype(int)"
  },
  {
    "id": 11,
    "question": "What correlation matrix warning arises if `internal_marks` and `lab_marks` have `r = +0.93`?",
    "shortAnswer": "High predictor multicollinearity; combine into `total_internal` or use Ridge regularization rather than unregularized OLS.",
    "explanation": "Stabilizes weight interpretation.",
    "hint": "Merge or regularize >0.85 pairs.",
    "level": "Intermediate",
    "codeExample": "# Check predictor-predictor correlations"
  },
  {
    "id": 12,
    "question": "Why plot a residual histogram after fitting a baseline linear regression on Student Score?",
    "shortAnswer": "Confirms remaining errors are centered around 0 without systematic left/right bias.",
    "explanation": "Unbiased zero-mean residuals validate linearity.",
    "hint": "Inspect prediction error shape.",
    "level": "Intermediate",
    "codeExample": "plt.hist(y_true - y_pred, bins=10)"
  },
  {
    "id": 13,
    "question": "What does `R² = 0.88` between `StudyHours` and `Score` tell us numerically?",
    "shortAnswer": "StudyHours alone explains 88% of linear score variability across the clean sample.",
    "explanation": "Strong single-feature baseline.",
    "hint": "R² = r² in simple OLS.",
    "level": "Intermediate",
    "codeExample": "# 0.94^2 ~= 0.88"
  },
  {
    "id": 14,
    "question": "How do you check class balance if predicting binary `Pass / Fail` (`Score >= 40`)?",
    "shortAnswer": "Run `df['passed'].value_counts(normalize=True)` before choosing accuracy vs F1-score.",
    "explanation": "With 95% Pass vs 5% Fail, Accuracy alone misleads.",
    "hint": "Inspect class percentages first.",
    "level": "Intermediate",
    "codeExample": "df['passed'].value_counts(normalize=True)"
  },
  {
    "id": 15,
    "question": "Why could a student with `hrs = 38` (`> 2 * Q3`) still belong in clean data?",
    "shortAnswer": "Legitimate dedicated rankers exist — verify plausibility (`38 hrs/week <= 168 hrs/week`) rather than blindly deleting valid top achievers.",
    "explanation": "Always verify physical limits before deleting extremes.",
    "hint": "Top achievers aren't broken typos.",
    "level": "Intermediate",
    "codeExample": "# 38 hrs/wk is physically valid"
  },
  {
    "id": 16,
    "question": "How can you detect duplicate submissions when a student accidentally registers twice?",
    "shortAnswer": "Run `df.duplicated(subset=['name', 'campus'])` and retain only unique student IDs.",
    "explanation": "Deduplication prevents one student appearing in both train and test sets.",
    "hint": "Deduplicate before splitting.",
    "level": "Intermediate",
    "codeExample": "df = df.drop_duplicates(subset=['student_id'])"
  },
  {
    "id": 17,
    "question": "What happens if `hrs` contains text like `'18 hrs'` mixed with numbers `18`?",
    "shortAnswer": "Column loads as `object` dtype, hiding it from numeric `.describe()` completely!",
    "explanation": "Inspect `df.dtypes` and strip units with regex before casting float.",
    "hint": "Object dtype hides numeric columns.",
    "level": "Intermediate",
    "codeExample": "df['hrs'].astype(str).str.extract(r'(\\d+)').astype(float)"
  },
  {
    "id": 18,
    "question": "Why compute `std()` per campus besides overall `std()`?",
    "shortAnswer": "Overall spread blends between-campus gaps and within-campus consistency.",
    "explanation": "Separating within vs between group spread clarifies equity across branches.",
    "hint": "Grouped std shows batch uniformity.",
    "level": "Intermediate",
    "codeExample": "df.groupby('campus')['score'].agg(['count', 'mean', 'std'])"
  },
  {
    "id": 19,
    "question": "In Student EDA, what creates a ceiling spike at `Score = 100`?",
    "shortAnswer": "Bounded maximum exam score caps top performers identically at 100, compressing differentiation among toppers.",
    "explanation": "Note ceiling compression when evaluating regression residuals near 100.",
    "hint": "Maximum bounded scale effect.",
    "level": "Advanced",
    "codeExample": "# Ceiling effects compress variance near 100"
  },
  {
    "id": 20,
    "question": "How does a Pair Plot summarize Student Features concisely?",
    "shortAnswer": "Displays diagonal score/hours/attendance distributions alongside off-diagonal scatter relationships in one grid.",
    "explanation": "Instant multivariate screening.",
    "hint": "Inspect 4 numeric columns together.",
    "level": "Advanced",
    "codeExample": "sns.pairplot(df[['hrs','att','internal','score']])"
  },
  {
    "id": 21,
    "question": "Why inspect Spearman correlation alongside Pearson in Student Performance?",
    "shortAnswer": "If gains plateau near 95 marks (diminishing returns), Spearman `rho` stays higher than Pearson `r`.",
    "explanation": "Catches ceiling saturation curves.",
    "hint": "Check Spearman for non-linear plateaus.",
    "level": "Advanced",
    "codeExample": "df[['hrs', 'score']].corr(method='spearman')"
  },
  {
    "id": 22,
    "question": "What would a negative `Hours vs Score` outlier `(hrs=30, score=22)` warrant?",
    "shortAnswer": "Checking attendance or exam malpractice logs — a student studying 30 hrs yet scoring 22 may have been absent from practicals.",
    "explanation": "Cross-checking secondary columns explains anomalous points.",
    "hint": "Investigate multi-column context.",
    "level": "Advanced",
    "codeExample": "# Cross-check attendance when hrs high & score low"
  },
  {
    "id": 23,
    "question": "How should you validate Student Score predictions never exceed `[0, 100]`?",
    "shortAnswer": "Check `y_pred.min()` / `y_pred.max()` during EDA evaluation and clip model outputs cleanly to `[0, 100]` if needed.",
    "explanation": "Enforces valid grading bounds.",
    "hint": "Clip final regression outputs cleanly.",
    "level": "Advanced",
    "codeExample": "np.clip(y_pred, 0, 100)"
  },
  {
    "id": 24,
    "question": "Why plot Mock Score vs Final Score colored by Previous Year vs Current Year?",
    "shortAnswer": "Verifies curriculum drift — shifts in difficulty shift baselines across cohorts.",
    "explanation": "Guards against temporal dataset drift.",
    "hint": "Color by cohort year.",
    "level": "Advanced",
    "codeExample": "# Check year-over-year stability"
  },
  {
    "id": 25,
    "question": "Summarize the single biggest takeaway from Worked Example 1.",
    "shortAnswer": "Four minutes of structured EDA (fixing `108` typo, imputing missing `hrs` safely, ranking `r`) prevented bad predictions before writing 1 line of ML code.",
    "explanation": "EDA delivers higher ROI than blind hyperparameter search.",
    "hint": "# Clean data > Fancy model",
    "level": "Advanced"
  }
];

export default questions;
