/**
 * Topic 17: Practice Problems
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "Problem 1: Compute Mean, Median, Mode, and Range for `[8, 12, 12, 16, 42]`.",
    "shortAnswer": "Mean = 18.0, Median = 12, Mode = 12, Range = 34.",
    "explanation": "Notice how single extreme `42` drags Mean 50% above Median (`18` vs `12`).",
    "hint": "Sum = 90; 90/5 = 18.",
    "level": "Basic",
    "codeExample": "np.mean([8,12,12,16,42]), np.median([8,12,12,16,42])"
  },
  {
    "id": 2,
    "question": "Problem 2: Compute Population Variance (`σ²`) vs Sample Variance (`s²`) of `[2, 4, 6, 8, 10]`.",
    "shortAnswer": "`σ² = 40/5 = 8.0`; `s² = 40/4 = 10.0`.",
    "explanation": "Always check whether problem asks for sample (`N-1`) or population (`N`).",
    "hint": "Sum of squares = 16+4+0+4+16 = 40.",
    "level": "Basic",
    "codeExample": "np.var([2,4,6,8,10], ddof=1)"
  },
  {
    "id": 3,
    "question": "Problem 3: Adding `+15` to every student score shifts which statistics?",
    "shortAnswer": "Shifts Mean, Median, Mode, Q1, Q3, Min, and Max by `+15`; leaves Range, IQR, Variance, Std Dev, and Pearson `r` unchanged.",
    "explanation": "Pure translation preserves every spread shape.",
    "hint": "Shift moves center, not width.",
    "level": "Basic",
    "codeExample": "# Spread metrics are shift-invariant"
  },
  {
    "id": 4,
    "question": "Problem 4: Multiplying every feature in inches by `2.54` to convert to cm scales Variance by what factor?",
    "shortAnswer": "`2.54² = 6.4516`!",
    "explanation": "Std Dev and IQR scale linearly (`2.54×`); Variance scales quadratically (`2.54²×`).",
    "hint": "Square factor for Variance.",
    "level": "Basic",
    "codeExample": "# Var(2.54*X) = 6.4516 * Var(X)"
  },
  {
    "id": 5,
    "question": "Problem 5: Given `Q1 = 30` and `Q3 = 50`, find the Mild (`1.5×`) and Extreme (`3.0×`) Upper Fences.",
    "shortAnswer": "`IQR = 20`; Mild Upper Fence = `50 + 30 = 80`; Extreme Upper Fence = `50 + 60 = 110`.",
    "explanation": "Any score between 80 and 110 is Mild; above 110 is Extreme.",
    "hint": "IQR * 1.5 = 30; IQR * 3.0 = 60.",
    "level": "Basic",
    "codeExample": "# Mild=80, Extreme=110"
  },
  {
    "id": 6,
    "question": "Problem 6: Sorted array ends `[..., 64, 72, 95]` with Upper Fence = `80`. Where is the Upper Whisker drawn?",
    "shortAnswer": "At `72` — the largest observed value `<= 80`; `95` is plotted as an isolated outlier dot.",
    "explanation": "Never draw whisker to `80`.",
    "hint": "Farthest inlier inside fence.",
    "level": "Basic",
    "codeExample": "# Whisker stops on 72"
  },
  {
    "id": 7,
    "question": "Problem 7: Why does `Y = -2*X + 10` yield Pearson `r(X, Y) = -1.000`?",
    "shortAnswer": "Exact straight line with negative slope `-2 < 0` produces perfect inverse linear correlation `-1`.",
    "explanation": "Only slope sign matters for `r` magnitude `1.0`.",
    "hint": "Perfect negative line => r = -1.",
    "level": "Basic",
    "codeExample": "# Perfect inverse linear line"
  },
  {
    "id": 8,
    "question": "Problem 8: Points `(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)` follow `y = x²`. Find Pearson `r`.",
    "shortAnswer": "`r = 0.0` exactly because positive and negative `x * y` terms cancel symmetrically.",
    "explanation": "Shows why Scatter Plots catch non-linear links invisible to `r`.",
    "hint": "Symmetric U-curve gives zero r.",
    "level": "Basic",
    "codeExample": "# Sum((-2*4)+(-1*1)+0+(1*1)+(2*4)) = 0"
  },
  {
    "id": 9,
    "question": "Problem 9: Batch 1 (`N=10`, mean=60) and Batch 2 (`N=40`, mean=80) merge. What is combined Mean?",
    "shortAnswer": "`(10*60 + 40*80) / 50 = (600 + 3200) / 50 = 76.0`, NOT `(60+80)/2 = 70`!",
    "explanation": "Weight means by sample sizes!",
    "hint": "Total sum / Total N.",
    "level": "Basic",
    "codeExample": "(10*60 + 40*80) / 50"
  },
  {
    "id": 10,
    "question": "Problem 10: A column has `mean = 45`, `median = 45`, `std = 0`. What are ALL elements?",
    "shortAnswer": "Every element equals exact constant `45`.",
    "explanation": "Zero spread (`std = 0`) forces all entries identical; drop as constant feature.",
    "hint": "Zero std = constant column.",
    "level": "Intermediate",
    "codeExample": "# All items == 45"
  },
  {
    "id": 11,
    "question": "Problem 11: Which plot best checks whether `Commute_Minutes` is unimodal or bimodal?",
    "shortAnswer": "Histogram (with KDE overlay) — box plots hide inner double peaks.",
    "explanation": "Histograms reveal peaks and dips directly.",
    "hint": "Continuous distribution -> Histogram.",
    "level": "Intermediate",
    "codeExample": "sns.histplot(df['commute'], kde=True)"
  },
  {
    "id": 12,
    "question": "Problem 12: Which plot best compares `Median Price (₹)` across 8 Kolkata neighborhoods?",
    "shortAnswer": "Sorted Grouped Horizontal Box Plot (`y='locality', x='price'`).",
    "explanation": "Avoids bar chart mean distortion and keeps neighborhood names readable.",
    "hint": "Grouped horizontal boxplot.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(data=df, y='locality', x='price')"
  },
  {
    "id": 13,
    "question": "Problem 13: What flaw exists if you normalize `df['area']` using global `(min, max)` BEFORE train/test split?",
    "shortAnswer": "Data Leakage — if test holds a 5,000 sq.ft. mansion exceeding train's 2,400 sq.ft., test `max` leaked into training feature scales.",
    "explanation": "Always fit `MinMaxScaler` / `StandardScaler` on `X_train` only!",
    "hint": "Fit scalers on train split only.",
    "level": "Intermediate",
    "codeExample": "scaler.fit(X_train)"
  },
  {
    "id": 14,
    "question": "Problem 14: If `60%` of values in `late_fee` are `0`, what happens to `MAD`?",
    "shortAnswer": "`MAD = median(|x - 0|) = 0`! Modified Z-score breaks unless checking `MAD == 0` fallback.",
    "explanation": "Use MeanAD or zero-flag separation on zero-inflated features.",
    "hint": "Over 50% identical ties => MAD = 0.",
    "level": "Intermediate",
    "codeExample": "# Handle MAD == 0 cleanly"
  },
  {
    "id": 15,
    "question": "Problem 15: A feature has `df['score'].dtype == 'object'` due to one `'N/A'` string. What does `df.describe()` do?",
    "shortAnswer": "Omits `'score'` from default numeric summary completely unless fixed with `pd.to_numeric(..., errors='coerce')`!",
    "explanation": "Always audit `dtypes` before calling `.describe()`.",
    "hint": "Object type skips numeric stats.",
    "level": "Intermediate",
    "codeExample": "pd.to_numeric(df['score'], errors='coerce')"
  },
  {
    "id": 16,
    "question": "Problem 16: Calculate Z-score of `x = 85` when `Mean = 70` and `Std Dev = 5`.",
    "shortAnswer": "`z = (85 - 70) / 5 = +3.0` standard deviations above mean.",
    "explanation": "Exact `+3σ` right-tail boundary.",
    "hint": "(x - mu) / sigma.",
    "level": "Intermediate",
    "codeExample": "(85 - 70) / 5"
  },
  {
    "id": 17,
    "question": "Problem 17: If `r(Study, Score) = +0.80` in Simple OLS, what % of variance in Score is explained by Study?",
    "shortAnswer": "`R² = (0.80)² = 0.64 = 64%`!",
    "explanation": "Remaining 36% stems from other factors and noise.",
    "hint": "Square Pearson r.",
    "level": "Intermediate",
    "codeExample": "0.80 ** 2"
  },
  {
    "id": 18,
    "question": "Problem 18: Why should Bar Charts start at `0` even when all campaign rates are between `91%` and `96%`?",
    "shortAnswer": "Cropping `[90, 98]` makes `96` appear `6x` taller than `91` instead of true `1.05x`; switch to Dot/Line plot if zooming.",
    "explanation": "Preserve zero baseline on Bar Charts.",
    "hint": "Bar length must start at 0.",
    "level": "Intermediate",
    "codeExample": "ax.set_ylim(0, 100)"
  },
  {
    "id": 19,
    "question": "Problem 19: Dataset `[10, 12, 13, 14, 15, 900]` has N=6. Why does plain `|z| > 3` miss `900`?",
    "shortAnswer": "By Samuelson's Inequality, max `|z|` for N=6 cannot exceed `5/sqrt(6) ≈ 2.04 < 3.0`!",
    "explanation": "Modified Z-score or IQR catches `900` effortlessly.",
    "hint": "N <= 10 can never hit |z| > 3!",
    "level": "Advanced",
    "codeExample": "# (N-1)/sqrt(N) bound"
  },
  {
    "id": 20,
    "question": "Problem 20: Which transformation linearizes multiplicative exponential growth `Y = 2 * e^(0.5*X)`?",
    "shortAnswer": "Take `log(Y) = log(2) + 0.5 * X`!",
    "explanation": "Logs convert exponential curves into clean straight lines.",
    "hint": "Apply log(Y).",
    "level": "Advanced",
    "codeExample": "np.log(y)"
  },
  {
    "id": 21,
    "question": "Problem 21: In a 4-bin Histogram covering `[0, 100)`, counts are `[5, 15, 20, 10]`. Find Relative Freq & Cumulative % of bin 3 (`[50, 75)`).",
    "shortAnswer": "Total `N = 50`. Bin 3 Rel Freq = `20/50 = 40%`; Cumulative count = `5+15+20 = 40 ⇒ 80%`.",
    "explanation": "80% of data lies `< 75`.",
    "hint": "CF includes all preceding bins.",
    "level": "Advanced",
    "codeExample": "# 40 / 50 = 80%"
  },
  {
    "id": 22,
    "question": "Problem 22: Why inspect `df.duplicated()` BEFORE computing percentiles?",
    "shortAnswer": "25% cloned junk rows shift Q1, Median, and Q3 artificially toward the duplicated record!",
    "explanation": "Always deduplicate prior to statistics.",
    "hint": "Duplicates bias quantiles.",
    "level": "Advanced",
    "codeExample": "df.drop_duplicates()"
  },
  {
    "id": 23,
    "question": "Problem 23: Two batches both show `r(X, Y) = +0.90`, yet combined pooled `r = -0.30`. What is happening?",
    "shortAnswer": "Simpson's Paradox due to shifted baseline offsets between Batch 1 and Batch 2.",
    "explanation": "Color scatter by `batch` to see parallel upward bands.",
    "hint": "Subgroup shifts reverse aggregate slope.",
    "level": "Advanced",
    "codeExample": "# Plot with hue='batch'"
  },
  {
    "id": 24,
    "question": "Problem 24: In House Prices EDA, Area = `120` and Price = `₹60L` yields `₹50,000/sqft`. What unit bug occurred?",
    "shortAnswer": "`120` was recorded in **square meters** instead of square feet (`~1,291 sq.ft.`).",
    "explanation": "Derived ratios (`Price / Area`) flag unit mismatches reliably.",
    "hint": "1 sq.m = 10.764 sq.ft.",
    "level": "Advanced",
    "codeExample": "# Convert sq.m * 10.764 -> sq.ft"
  },
  {
    "id": 25,
    "question": "Problem 25: What is your final readiness check before moving to Topic 18 Master Quiz?",
    "shortAnswer": "Confirm schema audits, robust vs fragile measures (`Median/IQR` vs `Mean/Std`), all 4 basic plots, Simpson's Paradox, and Tukey fences are mastered.",
    "explanation": "All 18 foundational blocks lock together cleanly.",
    "hint": "# Ready for Topic 18 Assessment!",
    "level": "Advanced"
  }
];

export default questions;
