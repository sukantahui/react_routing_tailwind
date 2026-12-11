/**
 * Topic 2: Mean, median, mode and range
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "How is the Arithmetic Mean computed mathematically?",
    "shortAnswer": "Sum all N values and divide by N: x_bar = (1/N) * sum(x_i).",
    "explanation": "The mean represents the physical center of mass where negative and positive deviations sum to zero.",
    "hint": "Balance point of all data.",
    "level": "Basic",
    "codeExample": "np.mean(arr)"
  },
  {
    "id": 2,
    "question": "Why must a dataset be sorted before computing Median?",
    "shortAnswer": "Median depends on positional rank order (50th percentile), not raw appearance order.",
    "explanation": "Picking the middle index of an unsorted list returns an arbitrary number.",
    "hint": "Always sort ascending first.",
    "level": "Basic",
    "codeExample": "sorted_x = sorted(x)"
  },
  {
    "id": 3,
    "question": "How do you compute Median when N is even?",
    "shortAnswer": "Take the arithmetic average of the two middle elements at 0-based indices N/2 - 1 and N/2.",
    "explanation": "For 4 sorted elements [10, 20, 30, 50], median = (20 + 30) / 2 = 25.",
    "hint": "Average the middle pair.",
    "level": "Basic",
    "codeExample": "np.median([10, 20, 30, 50])"
  },
  {
    "id": 4,
    "question": "Why does Mean shift under a single huge outlier while Median remains stable?",
    "shortAnswer": "Mean includes the exact numerical magnitude of every observation in its numerator; Median only counts positional rank.",
    "explanation": "Increasing max from 80 to 8000 adds 7920/N to Mean while leaving Median unchanged.",
    "hint": "Magnitude vs Rank.",
    "level": "Basic",
    "codeExample": "# Try dragging x9 in the studio above"
  },
  {
    "id": 5,
    "question": "What is the Mode of a dataset, and when can multiple modes exist?",
    "shortAnswer": "Mode is the value with highest frequency; ties create bimodal (2 modes) or multimodal datasets.",
    "explanation": "If every element occurs exactly once, no meaningful unique mode exists.",
    "hint": "Counter.most_common() lists all peak counts.",
    "level": "Basic",
    "codeExample": "df['city'].mode()[0]"
  },
  {
    "id": 6,
    "question": "Why is Mode the only valid central tendency measure for nominal categories?",
    "shortAnswer": "Nominal categories (e.g., 'Kolkata', 'Barrackpore') cannot be summed or numerically ranked.",
    "explanation": "Frequency is well-defined on arbitrary text labels.",
    "hint": "No order or addition for strings.",
    "level": "Basic",
    "codeExample": "Counter(labels).most_common(1)"
  },
  {
    "id": 7,
    "question": "What is Range and what major limitation does it have?",
    "shortAnswer": "Range = max(X) - min(X); it depends exclusively on two extreme points and ignores everything between.",
    "explanation": "A single typo doubles Range without telling anything about typical clustering.",
    "hint": "Two datasets can have equal Range with very different spreads.",
    "level": "Basic",
    "codeExample": "np.ptp(arr)  # peak-to-peak"
  },
  {
    "id": 8,
    "question": "What happens if you add a constant c to every observation?",
    "shortAnswer": "Mean, Median, and Mode all shift by +c; Range remains completely unchanged.",
    "explanation": "Adding ₹500 bonus to every salary shifts location by +500 while min-max gap stays identical.",
    "hint": "Translation shifts center, preserves spread.",
    "level": "Basic",
    "codeExample": "# new_mean = old_mean + c; new_range = old_range"
  },
  {
    "id": 9,
    "question": "What happens if you multiply every observation by k > 0?",
    "shortAnswer": "Mean, Median, Mode, and Range all scale by factor k.",
    "explanation": "Converting ₹ Lakhs to Rupees (×100,000) multiplies all four metrics by 100,000.",
    "hint": "Scaling multiplies both center and spread.",
    "level": "Basic",
    "codeExample": "# new_range = k * old_range"
  },
  {
    "id": 10,
    "question": "Why is Median preferred for skew-heavy income and real estate data?",
    "shortAnswer": "Incomes and property prices have long right tails where high outliers inflate the Mean above most earners.",
    "explanation": "Median reflects what a 50th-percentile household actually experiences.",
    "hint": "Mean overstates typical skewed prices.",
    "level": "Intermediate",
    "codeExample": "df['price'].median()"
  },
  {
    "id": 11,
    "question": "What is the sum of deviations from the Mean for any dataset?",
    "shortAnswer": "Always identically zero: sum(x_i - x_bar) = 0.",
    "explanation": "Positive residuals above the mean balance negative residuals below it.",
    "hint": "Reason why variance squares deviations instead of summing them raw.",
    "level": "Intermediate",
    "codeExample": "round(sum(x - np.mean(x) for x in arr), 9) == 0"
  },
  {
    "id": 12,
    "question": "Which measure minimizes Mean Squared Error (L2 loss) as a constant predictor?",
    "shortAnswer": "The Arithmetic Mean.",
    "explanation": "Setting d/dc sum((x_i - c)^2) = 0 solves directly for c = mean(X).",
    "hint": "Calculus derivative yields x_bar.",
    "level": "Intermediate",
    "codeExample": "# Constant baseline minimizing MSE = mean"
  },
  {
    "id": 13,
    "question": "Which measure minimizes Mean Absolute Error (L1 loss) as a constant predictor?",
    "shortAnswer": "The Median.",
    "explanation": "Equal numbers of positive and negative slopes balance at the 50th percentile rank.",
    "hint": "Constant baseline minimizing MAE = median.",
    "level": "Intermediate",
    "codeExample": "# Constant baseline minimizing MAE = median"
  },
  {
    "id": 14,
    "question": "What does it imply if Mode < Median < Mean?",
    "shortAnswer": "Usually positive (right) skewness with a long high-value tail.",
    "explanation": "Right tail drags Mean highest, Median middle, and Mode near the lower hump.",
    "hint": "Mode -> Median -> Mean ascending order.",
    "level": "Intermediate",
    "codeExample": "# Positive skew order"
  },
  {
    "id": 15,
    "question": "When might Mean be superior to Median on small clean normal samples?",
    "shortAnswer": "Mean uses information from every observation and has lower sampling variance under Normality.",
    "explanation": "When zero outliers exist and data is Gaussian, Mean is the minimum-variance unbiased estimator.",
    "hint": "Higher statistical efficiency when clean.",
    "level": "Intermediate",
    "codeExample": "# Clean Gaussian -> Mean preferred"
  },
  {
    "id": 16,
    "question": "How should ties be handled when reporting Mode in Python `statistics`?",
    "shortAnswer": "Python's `statistics.mode()` returns the first encountered tie; `statistics.multimode()` returns all tied modes.",
    "explanation": "Using `multimode()` avoids silently hiding bimodal cohorts.",
    "hint": "Check multimode when data may have multiple peaks.",
    "level": "Intermediate",
    "codeExample": "import statistics; statistics.multimode(data)"
  },
  {
    "id": 17,
    "question": "Can Weighted Mean differ from Simple Mean?",
    "shortAnswer": "Yes; Weighted Mean multiplies each x_i by importance weight w_i before dividing by sum(w_i).",
    "explanation": "Useful when combining class averages across unequal campus batch sizes.",
    "hint": "Don't average two group means without weighting by group size.",
    "level": "Intermediate",
    "codeExample": "np.average(scores, weights=batch_sizes)"
  },
  {
    "id": 18,
    "question": "Why is the 'average of averages' dangerous without batch weights?",
    "shortAnswer": "Treating a 5-student cohort equally with a 200-student cohort biases the overall average.",
    "explanation": "Always compute total sum / total count or weighted average.",
    "hint": "Simpson-style aggregation bug.",
    "level": "Intermediate",
    "codeExample": "# Weighted mean preserves exact total"
  },
  {
    "id": 19,
    "question": "What does a Zero Range indicate?",
    "shortAnswer": "All observations are identical (`min == max`), meaning zero variance and no predictive feature variation.",
    "explanation": "Zero-range columns carry zero information for ML splitting.",
    "hint": "Drop features with range == 0.",
    "level": "Advanced",
    "codeExample": "if arr.max() == arr.min(): print('Constant')"
  },
  {
    "id": 20,
    "question": "How does Geometric Mean differ from Arithmetic Mean?",
    "shortAnswer": "Geometric mean is the N-th root of the product, ideal for multiplicative growth rates and ratios.",
    "explanation": "Averaging +50% and -50% investment returns gives 0% arithmetic mean vs true -13.4% compounded geometric return.",
    "hint": "Use geometric mean for compounded % growth.",
    "level": "Advanced",
    "codeExample": "math.prod(rates) ** (1/len(rates))"
  },
  {
    "id": 21,
    "question": "How is Harmonic Mean used in ML evaluation (F1 score)?",
    "shortAnswer": "Harmonic mean heavily penalizes imbalance between two rates (`2 * P * R / (P + R)`).",
    "explanation": "F1 score won't stay high if Recall is 0.05 even when Precision is 1.0.",
    "hint": "Reciprocal average prevents gaming one metric.",
    "level": "Advanced",
    "codeExample": "f1 = 2 * prec * rec / (prec + rec)"
  },
  {
    "id": 22,
    "question": "Why is binning continuous data needed before computing a continuous Mode?",
    "shortAnswer": "Continuous floating-point measurements rarely repeat identically (e.g., 72.14 vs 72.19).",
    "explanation": "Histogram modal bin reveals the density peak even when exact floats are unique.",
    "hint": "Discretize continuous data into bins first.",
    "level": "Advanced",
    "codeExample": "np.histogram(continuous_vals, bins=6)"
  },
  {
    "id": 23,
    "question": "What does Range / 4 estimate roughly for Normal data?",
    "shortAnswer": "Rule-of-thumb quick check of Standard Deviation (`σ ≈ Range / 4` when N ≈ 30).",
    "explanation": "Since ~95% lies inside μ ± 2σ (4σ width), dividing clean Range by 4 sanity-checks computed std.",
    "hint": "4-sigma coverage span.",
    "level": "Advanced",
    "codeExample": "# Quick sanity check: std ~= Range / 4"
  },
  {
    "id": 24,
    "question": "When imputing missing values in production pipelines, should you store training Median/Mode?",
    "shortAnswer": "Yes — compute Median/Mode on `X_train` and persist them inside a Transformer for transforming `X_test` and live records.",
    "explanation": "Recomputing medians on live single requests or test splits breaks consistency and causes leakage.",
    "hint": "Fit imputer on train, transform test.",
    "level": "Advanced",
    "codeExample": "SimpleImputer(strategy='median').fit(X_train)"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore business example where Range misleads without Mean/Median.",
    "shortAnswer": "Daily shop revenue ranges ₹2,000 to ₹85,000 due to one festival eve, while typical weekday median revenue is ₹4,500.",
    "explanation": "Staffing and inventory must rely on Median/IQR while keeping cash buffer for festival peaks.",
    "hint": "Separate typical day from peak day.",
    "level": "Advanced",
    "codeExample": "# Festival peak stretches Range cleanly"
  }
];

export default questions;
