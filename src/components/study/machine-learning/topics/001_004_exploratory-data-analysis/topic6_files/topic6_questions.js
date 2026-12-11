/**
 * Topic 6: Correlation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What does Pearson's correlation coefficient `r` measure?",
    "shortAnswer": "The strength and direction of a strictly linear relationship between two quantitative variables on `[-1, +1]`.",
    "explanation": "`r = +1` indicates a perfect upward line, `-1` a perfect downward line, and `0` zero linear trend.",
    "hint": "Normalized linear slope strength.",
    "level": "Basic",
    "codeExample": "df['hours'].corr(df['score'])"
  },
  {
    "id": 2,
    "question": "Why divide Covariance by `s_x * s_y` to get Pearson `r`?",
    "shortAnswer": "Raw Covariance depends on variable scales (₹ vs meters); dividing by standard deviations makes `r` scale-free and bounded in `[-1, +1]`.",
    "explanation": "Changing units from ₹ Lakhs to Rupees leaves Pearson `r` identical.",
    "hint": "Removes measurement unit bias.",
    "level": "Basic",
    "codeExample": "r = cov / (sx * sy)"
  },
  {
    "id": 3,
    "question": "Why does `r = 0` NOT guarantee statistical independence?",
    "shortAnswer": "Pearson `r` detects only linear relationships; symmetric U-curves like `y = x²` centered at 0 yield `r = 0`.",
    "explanation": "Always check scatter plots alongside correlation matrices.",
    "hint": "Zero linear trend ≠ no pattern.",
    "level": "Basic",
    "codeExample": "# (x, x^2) on [-3..3] -> r = 0"
  },
  {
    "id": 4,
    "question": "When is Spearman's Rank Correlation (`method='spearman'`) preferred over Pearson?",
    "shortAnswer": "When variables follow a monotonic non-linear curve (e.g., exponential growth) or contain tail outliers.",
    "explanation": "Spearman converts values to ranks before running Pearson, neutralizing extreme magnitudes.",
    "hint": "Monotonic rank association.",
    "level": "Basic",
    "codeExample": "df.corr(method='spearman')"
  },
  {
    "id": 5,
    "question": "Explain 'Correlation does not imply Causation' with a real example.",
    "shortAnswer": "Ice cream sales and sunburns correlate strongly because a confounding factor (summer temperature) drives both.",
    "explanation": "Neither variable directly causes the other; correlation captures co-occurrence alone.",
    "hint": "Beware unobserved confounders.",
    "level": "Basic",
    "codeExample": "# Confounder Z -> X and Y"
  },
  {
    "id": 6,
    "question": "What is Multicollinearity and how do you spot it during EDA?",
    "shortAnswer": "When two or more predictor features are tightly correlated (`|r| > 0.85`), creating redundant information.",
    "explanation": "Causes wildly swinging coefficients in Linear/Logistic Regression.",
    "hint": "Inspect off-diagonal cells of feature heatmap.",
    "level": "Basic",
    "codeExample": "corr_matrix = X.corr()"
  },
  {
    "id": 7,
    "question": "How does positive linear scaling (`a*X + b` with `a > 0`) affect Pearson `r`?",
    "shortAnswer": "Leaves `r` completely unchanged; multiplying by negative `a < 0` flips the sign of `r`.",
    "explanation": "Adding offsets or scaling currencies preserves correlation magnitude.",
    "hint": "Invariant to positive affine transforms.",
    "level": "Basic",
    "codeExample": "# corr(2*X + 5, Y) == corr(X, Y)"
  },
  {
    "id": 8,
    "question": "How sensitive is Pearson `r` to a single distant outlier?",
    "shortAnswer": "Extremely sensitive — a lone high-leverage outlier can manufacture `r > 0.9` from uncorrelated scatter noise or crush a true correlation to zero.",
    "explanation": "Check scatter plots for isolated corner leverage points.",
    "hint": "Single corner point hijacks r.",
    "level": "Basic",
    "codeExample": "# Compare r with & without outlier"
  },
  {
    "id": 9,
    "question": "In Simple Linear Regression, how does `R²` relate to Pearson `r`?",
    "shortAnswer": "`R² = r²` — squaring correlation yields the exact proportion of target variance explained by the single predictor.",
    "explanation": "So `r = 0.70` gives `R² = 0.49` (49% variance explained).",
    "hint": "Square Pearson r for R².",
    "level": "Basic",
    "codeExample": "r2 = r ** 2"
  },
  {
    "id": 10,
    "question": "What threshold roughly distinguishes Strong vs Weak linear correlation?",
    "shortAnswer": "Rough heuristics: `|r| >= 0.7` strong, `0.3–0.7` moderate, `< 0.3` weak (always interpret within domain context).",
    "explanation": "In noisy social science, `r = 0.35` may be valuable; in physics `0.99` is expected.",
    "hint": "Context determines threshold.",
    "level": "Intermediate",
    "codeExample": "# Inspect scatter visually"
  },
  {
    "id": 11,
    "question": "Can you compute Pearson correlation on nominal string labels directly?",
    "shortAnswer": "No — nominal categories ('Kolkata', 'Ichapur') lack numeric magnitude; use Cramér's V or ANOVA/chi-square instead.",
    "explanation": "Don't feed arbitrary label-encoded integers `0, 1, 2` into Pearson `r`!",
    "hint": "Cramér's V or point-biserial for categorical.",
    "level": "Intermediate",
    "codeExample": "# Nominal cols need Cramér's V"
  },
  {
    "id": 12,
    "question": "What is Point-Biserial Correlation?",
    "shortAnswer": "Mathematically identical to Pearson `r` computed between one continuous feature and one binary `{0, 1}` target.",
    "explanation": "Useful in binary classification EDA to rank numeric predictors.",
    "hint": "Continuous vs Binary {0,1}.",
    "level": "Intermediate",
    "codeExample": "scipy.stats.pointbiserialr(x, y_bin)"
  },
  {
    "id": 13,
    "question": "Why is the main diagonal of a correlation matrix always `1.0`?",
    "shortAnswer": "Every variable correlates perfectly with itself (`Cov(X, X) / (s_x * s_x) = 1.0`).",
    "explanation": "And the matrix is symmetric because `r(X, Y) == r(Y, X)`.",
    "hint": "Self-correlation equals 1.",
    "level": "Intermediate",
    "codeExample": "np.diag(df.corr())"
  },
  {
    "id": 14,
    "question": "Why do tree models (Random Forest / XGBoost) tolerate multicollinearity better than Linear Regression?",
    "shortAnswer": "Trees split along single thresholds without inverting `(X^T X)`, though redundant features dilute split importance.",
    "explanation": "Correlation pruning still improves interpretability and training speed.",
    "hint": "Linear matrix inversion suffers most.",
    "level": "Intermediate",
    "codeExample": "# Linear models suffer VIF inflation"
  },
  {
    "id": 15,
    "question": "What is Anscombe's Quartet lesson for Correlation?",
    "shortAnswer": "Four visually different scatter datasets all share identical `r = +0.816`.",
    "explanation": "Summary statistics never substitute for plotting.",
    "hint": "Plot first, trust numbers second.",
    "level": "Intermediate",
    "codeExample": "# Anscombe 1973 benchmark"
  },
  {
    "id": 16,
    "question": "What is Partial Correlation intuition?",
    "shortAnswer": "Correlation remaining between `X` and `Y` after statistically removing the linear influence of confounder `Z`.",
    "explanation": "Distinguishes direct links from indirect mediator links.",
    "hint": "Control for confounding third variable.",
    "level": "Intermediate",
    "codeExample": "# Remove shared confounder Z"
  },
  {
    "id": 17,
    "question": "How do Missing NaNs behave inside `df.corr()`?",
    "shortAnswer": "Pandas computes pairwise correlation across valid overlapping non-null pairs per column pair.",
    "explanation": "Small valid pair overlaps (`min_periods`) can produce noisy spurious `±1.0` spikes.",
    "hint": "Pass min_periods guard.",
    "level": "Intermediate",
    "codeExample": "df.corr(min_periods=30)"
  },
  {
    "id": 18,
    "question": "How does `Kendall's tau` compare to Spearman's `rho`?",
    "shortAnswer": "Both measure monotonic rank association; Kendall's tau uses concordant vs discordant pairs and works better on small samples with ties.",
    "explanation": "Both resist skewed outliers.",
    "hint": "Pairwise rank concordance.",
    "level": "Intermediate",
    "codeExample": "df.corr(method='kendall')"
  },
  {
    "id": 19,
    "question": "What does `r(feature, target) ≈ +0.995` often signal in business ML?",
    "shortAnswer": "Check immediately for Target Leakage — a post-event proxy might be hiding inside the predictors!",
    "explanation": "Unless predicting deterministic physics formulas, 0.995 correlation warrants audit.",
    "hint": "Suspect leakage when r approaches 1.",
    "level": "Advanced",
    "codeExample": "# Inspect top correlations with y"
  },
  {
    "id": 20,
    "question": "What is Spurious Correlation across Time Series?",
    "shortAnswer": "Two unrelated non-stationary trending series (e.g., global GDP and local rainfall over 20 years) appear correlated just because both trend upward.",
    "explanation": "Differencing series (`x_t - x_{t-1}`) tests true co-movement rather than shared time trend.",
    "hint": "Detrend time series before correlating.",
    "level": "Advanced",
    "codeExample": "df.diff().corr()"
  },
  {
    "id": 21,
    "question": "How does dropping correlated features affect Variance Inflation Factor (VIF)?",
    "shortAnswer": "Removing one of a tightly correlated pair reduces VIF from >10 back toward 1, stabilizing parameter estimates.",
    "explanation": "Checks multi-variable collinearity beyond simple 2D pairs.",
    "hint": "VIF = 1 / (1 - R²_j).",
    "level": "Advanced",
    "codeExample": "# Drop 1 from each >0.85 pair"
  },
  {
    "id": 22,
    "question": "When two predictors have `r(X1, X2) = +0.92`, which one should you keep?",
    "shortAnswer": "Keep the cleaner feature with higher correlation to target `y`, fewer missing values, or easier domain interpretability.",
    "explanation": "Domain clarity beats arbitrary removal.",
    "hint": "# Keep cleaner predictor",
    "level": "Advanced"
  },
  {
    "id": 23,
    "question": "Can non-linear feature engineering (`x^2`, `log(x)`) boost a weak Pearson `r`?",
    "shortAnswer": "Yes — transforming `x` or `y` linearizes monotonic or quadratic relationships so linear models capture them.",
    "explanation": "Always inspect curved scatter plots for transform clues.",
    "hint": "Log/poly transforms linearize curves.",
    "level": "Advanced",
    "codeExample": "np.log1p(df['price']).corr(df['area'])"
  },
  {
    "id": 24,
    "question": "How do correlation heatmaps order or cluster features cleanly?",
    "shortAnswer": "Using seaborn `heatmap(corr, annot=True, cmap='coolwarm', center=0)` or `clustermap` to group correlated blocks.",
    "explanation": "Symmetry allows masking the upper triangle (`np.triu`) for clean presentation.",
    "hint": "Mask upper triangle to avoid clutter.",
    "level": "Advanced",
    "codeExample": "sns.heatmap(corr, mask=np.triu(np.ones_like(corr, dtype=bool)))"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore student analytics example of Correlation EDA.",
    "shortAnswer": "Analyzing 120 learners shows Weekly Lab Hours correlates `r = +0.84` with Final Marks, whereas Commute Distance shows `r = -0.18`.",
    "explanation": "Feature selection prioritizes lab hours over commute time.",
    "hint": "# +0.84 signal vs -0.18 weak signal",
    "level": "Advanced"
  }
];

export default questions;
