/**
 * Topic 3: Variance and standard deviation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "Why square deviations `(x_i - x_bar)^2` instead of averaging `(x_i - x_bar)` directly?",
    "shortAnswer": "Signed deviations around the Mean always sum strictly to zero; squaring keeps every deviation non-negative and differentiable.",
    "explanation": "Without squaring or taking absolute values, positive and negative offsets cancel completely.",
    "hint": "Algebraic sum of residuals around mean is 0.",
    "level": "Basic",
    "codeExample": "sum(x - np.mean(x) for x in arr)"
  },
  {
    "id": 2,
    "question": "Why is Standard Deviation usually easier to interpret than Variance?",
    "shortAnswer": "Variance uses squared units (e.g. Rupees², marks²), whereas Standard Deviation uses original data units (₹, marks).",
    "explanation": "Saying marks vary by ±8.4 marks is immediately meaningful compared to 70.56 marks².",
    "hint": "Take sqrt to restore units.",
    "level": "Basic",
    "codeExample": "std = math.sqrt(variance)"
  },
  {
    "id": 3,
    "question": "What is Bessel's Correction (`N - 1`) in sample variance?",
    "shortAnswer": "Dividing the Sum of Squares by `N - 1` rather than `N` when estimating population variance from a sample.",
    "explanation": "Because sample values sit slightly closer to their own sample mean x̄ than to true μ, dividing by N systematically underestimates σ².",
    "hint": "Removes small-sample downward bias.",
    "level": "Basic",
    "codeExample": "np.var(x, ddof=1)"
  },
  {
    "id": 4,
    "question": "What critical default mismatch exists between NumPy `np.std` and Pandas `Series.std`?",
    "shortAnswer": "NumPy defaults to `ddof=0` (population N), whereas Pandas and Python's `statistics` default to `ddof=1` (sample N-1).",
    "explanation": "Ignoring this causes small discrepancies on modest sample sizes.",
    "hint": "Always verify ddof explicitly.",
    "level": "Basic",
    "codeExample": "np.std(arr, ddof=1) == pd.Series(arr).std()"
  },
  {
    "id": 5,
    "question": "What happens to Variance and Std Dev if you add +50 to every observation?",
    "shortAnswer": "Both remain completely invariant (`0` change) because deviations from the shifted mean cancel the shift.",
    "explanation": "Shifting every test score by +10 grace marks changes Mean by +10 without affecting spread.",
    "hint": "Shift invariance of spread metrics.",
    "level": "Basic",
    "codeExample": "# Var(X + c) == Var(X)"
  },
  {
    "id": 6,
    "question": "What happens if you multiply every observation by constant k = 10?",
    "shortAnswer": "Standard Deviation scales by 10 (`|k|`), while Variance scales by 100 (`k²`).",
    "explanation": "Converting meters to centimeters (×100) inflates Variance by 10,000×.",
    "hint": "Quadratic scaling of Variance.",
    "level": "Basic",
    "codeExample": "# Var(k*X) == k^2 * Var(X)"
  },
  {
    "id": 7,
    "question": "What does `std == 0` mean in EDA?",
    "shortAnswer": "All values in the feature are identical constants, carrying zero predictive information.",
    "explanation": "Constant columns should be dropped prior to model fitting and variance thresholding.",
    "hint": "No variation -> drop feature.",
    "level": "Basic",
    "codeExample": "from sklearn.feature_selection import VarianceThreshold"
  },
  {
    "id": 8,
    "question": "How does StandardScaler use Mean and Standard Deviation?",
    "shortAnswer": "Centers each feature at 0 and scales by its standard deviation: `z = (x - mu) / sigma`.",
    "explanation": "Equalizes feature scales before gradient descent, Logistic Regression, SVM, or K-Means.",
    "hint": "Zero mean, unit variance.",
    "level": "Basic",
    "codeExample": "StandardScaler().fit_transform(X_train)"
  },
  {
    "id": 9,
    "question": "How can you flag extreme anomalies using Z-scores?",
    "shortAnswer": "Observations with `|z| > 3.0` lie over 3 standard deviations from the mean.",
    "explanation": "Under Gaussian distributions, less than 0.3% of points exceed |z| > 3.",
    "hint": "Note: extreme skew distorts μ and σ (masking effect).",
    "level": "Basic",
    "codeExample": "outliers = df[np.abs((x - x.mean()) / x.std()) > 3]"
  },
  {
    "id": 10,
    "question": "What is the 'Masking Effect' on Std Dev in outlier detection?",
    "shortAnswer": "One giant outlier inflates both Mean and Std Dev so drastically that moderate outliers end up with |z| < 2!",
    "explanation": "That's why Median + MAD or IQR Box Plots are safer when dirty outliers exist.",
    "hint": "A 1000x spike hides 20x anomalies.",
    "level": "Intermediate",
    "codeExample": "# Use IQR or Modified Z-score with MAD"
  },
  {
    "id": 11,
    "question": "How does Variance Thresholding work as an unsupervised feature filter?",
    "shortAnswer": "Drops numeric features whose training variance falls below a small threshold (e.g., 0.01).",
    "explanation": "Removes constant or near-constant signals without peeking at target `y`.",
    "hint": "Careful: scale differences affect raw variance thresholds.",
    "level": "Intermediate",
    "codeExample": "VarianceThreshold(threshold=0.01)"
  },
  {
    "id": 12,
    "question": "In PCA (Principal Component Analysis), why is maximizing Variance important?",
    "shortAnswer": "Axes capturing largest variance retain the maximum spread and structural signal of high-dimensional data.",
    "explanation": "Always standardize before PCA so raw scale doesn't hijack the top principal component.",
    "hint": "Variance = retained structural information.",
    "level": "Intermediate",
    "codeExample": "# StandardScaler -> PCA"
  },
  {
    "id": 13,
    "question": "What is the Bias-Variance intuition using Variance?",
    "shortAnswer": "High-variance models fluctuate wildly across small changes in training cohorts (overfitting).",
    "explanation": "Regularization and larger datasets dampen estimator variance.",
    "hint": "Low sample variance ≠ low model variance, though noisy targets raise error.",
    "level": "Intermediate",
    "codeExample": "# Ensemble averaging lowers variance"
  },
  {
    "id": 14,
    "question": "How does Coefficient of Variation (`CV = s / x_bar`) help compare disparate units?",
    "shortAnswer": "Dividing Std Dev by Mean produces a unitless ratio comparing relative consistency across ₹ prices vs test scores.",
    "explanation": "Only meaningful for strictly positive ratio-scale quantities (never zero-mean temperatures in °C).",
    "hint": "Std normalized by Mean.",
    "level": "Intermediate",
    "codeExample": "cv_pct = (s / x_bar) * 100"
  },
  {
    "id": 15,
    "question": "How is Standard Error of the Mean (`SE`) different from Standard Deviation (`s`)?",
    "shortAnswer": "`s` measures variability of individual points; `SE = s / sqrt(N)` measures uncertainty of the sample mean estimate.",
    "explanation": "As sample size N quadruples, Std Dev stays roughly constant while Standard Error halves.",
    "hint": "SE shrinks with 1/sqrt(N).",
    "level": "Intermediate",
    "codeExample": "se = np.std(x, ddof=1) / np.sqrt(len(x))"
  },
  {
    "id": 16,
    "question": "Why use one-pass Welford's online algorithm instead of `E[X²] - E[X]²` in large streaming data?",
    "shortAnswer": "Naive `E[X²] - E[X]²` suffers catastrophic floating-point cancellation when Mean is large and Variance is tiny.",
    "explanation": "Welford's incremental update preserves numerical accuracy over millions of streams.",
    "hint": "Avoid subtracting two huge nearly-equal floats.",
    "level": "Intermediate",
    "codeExample": "# Prefer centered sums / Welford"
  },
  {
    "id": 17,
    "question": "Does zero covariance imply zero variance?",
    "shortAnswer": "No — covariance measures co-movement between two variables, whereas variance measures individual spread of one variable (`Cov(X, X) = Var(X)`).",
    "explanation": "Independent variables have Cov = 0 while still having high individual variances.",
    "hint": "Variance is self-covariance.",
    "level": "Intermediate",
    "codeExample": "# Cov(X, X) = Var(X)"
  },
  {
    "id": 18,
    "question": "How does Chebyshev's Inequality bound spread without assuming Normality?",
    "shortAnswer": "At least `1 - 1/k²` of observations lie within `±k` standard deviations for ANY distribution.",
    "explanation": "For k=2, at least 75% of values always lie within μ ± 2σ regardless of skewness.",
    "hint": "Distribution-free guarantee.",
    "level": "Intermediate",
    "codeExample": "# k=3 -> at least 88.9% within 3*sigma"
  },
  {
    "id": 19,
    "question": "Why is Mean Absolute Deviation (MAD) sometimes reported beside Std Dev?",
    "shortAnswer": "MAD avoids squaring outliers, providing a gentler linear view of spread.",
    "explanation": "On Normal data, `Std ≈ 1.253 × MAD`.",
    "hint": "Squaring penalizes distant points quadratically.",
    "level": "Advanced",
    "codeExample": "mad = np.mean(np.abs(x - np.mean(x)))"
  },
  {
    "id": 20,
    "question": "What does `ddof=1` fail on when `N = 1`?",
    "shortAnswer": "Dividing by `N - 1 = 0` throws division-by-zero / returns `NaN` because spread cannot be estimated from a single item.",
    "explanation": "Filter groups with count >= 2 before computing grouped standard deviations.",
    "hint": "Requires at least 2 observations.",
    "level": "Advanced",
    "codeExample": "# N=1 -> sample std is NaN"
  },
  {
    "id": 21,
    "question": "In weighted data (grouped histograms), how is variance approximated?",
    "shortAnswer": "Multiply squared bin-midpoint deviations by bin frequencies `f_i * (m_i - x_bar)²` divided by `(sum(f_i) - 1)`.",
    "explanation": "Lets you estimate spread when only summary tables exist.",
    "hint": "Use class midpoints m_i.",
    "level": "Advanced",
    "codeExample": "# Grouped variance estimate"
  },
  {
    "id": 22,
    "question": "How does Variance influence K-Means clustering?",
    "shortAnswer": "K-Means minimizes within-cluster sum of squared deviations (within-cluster variance).",
    "explanation": "Features with larger raw variance pull cluster boundaries unless scaled first.",
    "hint": "Standardize to equalize feature contributions.",
    "level": "Advanced",
    "codeExample": "# StandardScaler before KMeans"
  },
  {
    "id": 23,
    "question": "Why can Variance NEVER be negative?",
    "shortAnswer": "Because it sums squared real deviations `(x_i - x_bar)² >= 0`.",
    "explanation": "If numerical software prints `-1e-16`, it is solely floating-point rounding near zero.",
    "hint": "Squares of reals are non-negative.",
    "level": "Advanced",
    "codeExample": "# Var >= 0 always"
  },
  {
    "id": 24,
    "question": "How does sample size N affect sample variance vs sample mean?",
    "shortAnswer": "As N grows, `(N-1)/N` approaches 1 and sample `s²` converges smoothly toward true population `σ²`.",
    "explanation": "Large N makes Bessel's difference negligible (e.g., N=1000: 0.1% diff).",
    "hint": "Big N -> ddof=0 vs 1 gap vanishes.",
    "level": "Advanced",
    "codeExample": "# N=1000 -> 999 vs 1000"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore industrial use case for monitoring Std Dev.",
    "shortAnswer": "A Jute/Engineering supplier checks bolt diameters: mean 10.0mm with s = 0.02mm passes ISO quality; s = 0.25mm triggers lathe calibration.",
    "explanation": "Process control focuses directly on shrinking σ.",
    "hint": "# Six Sigma quality targets low σ",
    "level": "Advanced"
  }
];

export default questions;
