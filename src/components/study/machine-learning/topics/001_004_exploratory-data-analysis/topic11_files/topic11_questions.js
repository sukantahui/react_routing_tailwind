/**
 * Topic 11: Box plot
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What five values define a Box-and-Whisker Plot?",
    "shortAnswer": "Minimum inlier (lower whisker), Q1 (25th percentile), Median (50th), Q3 (75th), and Maximum inlier (upper whisker) — plus points beyond fences.",
    "explanation": "Compresses distributional location, spread, skew, and outliers visually.",
    "hint": "5-number summary + outlier points.",
    "level": "Basic",
    "codeExample": "sns.boxplot(x='campus', y='score', data=df)"
  },
  {
    "id": 2,
    "question": "What percentage of ordered data always lies inside the central rectangular box (`Q1` to `Q3`)?",
    "shortAnswer": "Exactly 50% (the Interquartile Range spanning from 25th to 75th percentile).",
    "explanation": "25% lies below Q1 and 25% lies above Q3.",
    "hint": "Middle half = IQR.",
    "level": "Basic",
    "codeExample": "iqr = q3 - q1"
  },
  {
    "id": 3,
    "question": "Why is the line inside the box the Median rather than the Mean?",
    "shortAnswer": "Median resists outlier pull and cleanly marks the exact 50% partition alongside Q1 (25%) and Q3 (75%).",
    "explanation": "Use `showmeans=True` in Matplotlib/Seaborn if you also want Mean marked.",
    "hint": "Box lines are strictly quantiles.",
    "level": "Basic",
    "codeExample": "sns.boxplot(data=df, y='price', showmeans=True)"
  },
  {
    "id": 4,
    "question": "Do Box Plot whiskers always reach `Q1 - 1.5*IQR` and `Q3 + 1.5*IQR`?",
    "shortAnswer": "No! Fences set the maximum allowed limit, while whiskers stop at the **farthest observed actual data point** still inside those limits.",
    "explanation": "If `Upper Fence = 95` and `max(data) = 80`, upper whisker stops at `80`.",
    "hint": "Stops at last actual inlier.",
    "level": "Basic",
    "codeExample": "# Whisker max = max([x for x <= fence_hi])"
  },
  {
    "id": 5,
    "question": "How does a Box Plot reveal positive (right) skewness visually?",
    "shortAnswer": "Median line sits closer to Q1, upper half of box `(Q3 - Q2)` exceeds `(Q2 - Q1)`, upper whisker stretches longer, and outliers cluster above.",
    "explanation": "Asymmetric box + longer upper whisker = right skew.",
    "hint": "Look for longer upper arm + dots.",
    "level": "Basic",
    "codeExample": "# Q3-Q2 >> Q2-Q1 and upper tail dots"
  },
  {
    "id": 6,
    "question": "Why does Tukey's `1.5 * IQR` rule correspond roughly to `±2.7σ` on a Normal curve?",
    "shortAnswer": "For Standard Normal, Q1 = -0.6745σ and Q3 = +0.6745σ ⇒ `IQR ≈ 1.35σ` ⇒ `Q3 + 1.5*IQR = 2.698σ`.",
    "explanation": "Flags only ~0.7% outer tails cleanly when data is bell-shaped.",
    "hint": "Math link: 0.675 + 1.5*1.35 = 2.7σ.",
    "level": "Basic",
    "codeExample": "# ~0.7% false-positive rate on Normal"
  },
  {
    "id": 7,
    "question": "What major structural flaw can a standalone Box Plot hide?",
    "shortAnswer": "Bimodality or gaps — two tightly separated clusters (peaks at 45 and 85) look like a single wide rectangular box.",
    "explanation": "Overlay a `stripplot` or switch to `violinplot` to confirm single vs multiple peaks.",
    "hint": "Quartiles cannot see dips inside [Q1, Q3].",
    "level": "Basic",
    "codeExample": "sns.violinplot(data=df, x='batch', y='marks')"
  },
  {
    "id": 8,
    "question": "What does a Notched Box Plot (`notch=True`) indicate?",
    "shortAnswer": "Draws an indented notch showing the ~95% confidence interval around the Median.",
    "explanation": "If two boxes' notches do not overlap, their medians likely differ significantly.",
    "hint": "Visual median significance comparison.",
    "level": "Basic",
    "codeExample": "plt.boxplot(data_groups, notch=True)"
  },
  {
    "id": 9,
    "question": "When comparing 8 groups across categories, why are Grouped Box Plots superior to 8 overlaid Histograms?",
    "shortAnswer": "Overlaid histograms overlap colors illegibly; side-by-side Box Plots align 8 medians, spreads, and outliers cleanly without collision.",
    "explanation": "Unmatched multi-group readability.",
    "hint": "Side-by-side category distributions.",
    "level": "Basic",
    "codeExample": "sns.boxplot(data=df, x='locality', y='price')"
  },
  {
    "id": 10,
    "question": "Why use Horizontal Box Plots (`y='locality', x='price'`) for geographic categories?",
    "shortAnswer": "Keeps long category labels horizontal and easy to scan while preserving numeric axis comparison.",
    "explanation": "Same readability gain as horizontal bars.",
    "hint": "Prevent cramped angled X labels.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(data=df, y='locality', x='price')"
  },
  {
    "id": 11,
    "question": "How should you interpret points plotted past `1.5 * IQR` in heavily right-skewed ₹ prices?",
    "shortAnswer": "Don't blindly label them 'errors'! Skewed distributions naturally cross fixed 1.5xIQR fences even when points are 100% genuine.",
    "explanation": "Apply `log1p()` transform first or inspect `whis=3.0` extreme fences.",
    "hint": "Skew causes false-positive mild outliers.",
    "level": "Intermediate",
    "codeExample": "# Transform skew or check domain validity"
  },
  {
    "id": 12,
    "question": "What happens if `Q1 == Q3` (`IQR = 0`) on discrete low-cardinality integers?",
    "shortAnswer": "Because `IQR = 0`, fences collapse to `[Median, Median]`, flagging EVERY differing observation as an outlier dot!",
    "explanation": "Discrete integers (like rating 1..5 where 60% chose 5) break box plots; use Count/Bar chart instead.",
    "hint": "Zero IQR flags all non-median values.",
    "level": "Intermediate",
    "codeExample": "# Never box-plot sparse integers with IQR=0"
  },
  {
    "id": 13,
    "question": "What does `sns.boxplot` + `sns.stripplot` combined accomplish?",
    "shortAnswer": "Displays both clean 5-number summary AND every underlying sample dot (exposing sample size `N` and gaps).",
    "explanation": "Avoids hiding tiny `N = 4` vs `N = 400` group disparities.",
    "hint": "Summary + raw point visibility.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(x=c, y=v); sns.stripplot(x=c, y=v, color='k', alpha=0.4)"
  },
  {
    "id": 14,
    "question": "Why is `IQR` a 25%-breakdown statistic whereas Mean/Range have 0% breakdown?",
    "shortAnswer": "Up to 25% of observations at either extreme can become arbitrarily huge before touching Q1 or Q3.",
    "explanation": "Making IQR and Median essential for noisy dirty tables.",
    "hint": "Outer quarters don't shift Q1/Q3.",
    "level": "Intermediate",
    "codeExample": "# 25% tail corruption tolerance"
  },
  {
    "id": 15,
    "question": "What is `RobustScaler` in scikit-learn relative to Box Plots?",
    "shortAnswer": "Centers features by subtracting Median and scales by dividing by Box width (`IQR = Q3 - Q1`).",
    "explanation": "Directly embeds Box Plot geometry into feature scaling.",
    "hint": "(x - Q2) / (Q3 - Q1).",
    "level": "Intermediate",
    "codeExample": "from sklearn.preprocessing import RobustScaler"
  },
  {
    "id": 16,
    "question": "What do the widths of multiple Box Plots signify unless `width` / `varwidth` is toggled?",
    "shortAnswer": "Default box widths are identical constants and do NOT encode subgroup sample size N.",
    "explanation": "Set `varwidth=True` or print `n=...` counts below groups.",
    "hint": "Equal widths hide unequal group sizes.",
    "level": "Intermediate",
    "codeExample": "# Check sample count N per box"
  },
  {
    "id": 17,
    "question": "How does `sns.boxenplot` (Letter-Value Plot) improve Box Plots on large datasets (N > 10,000)?",
    "shortAnswer": "Draws nested quantile boxes down to octiles, sixteenths, etc., accurately showing heavy-tail decay without flooding thousands of outlier dots.",
    "explanation": "Clean multi-quantile summary for huge N.",
    "hint": "Replaces dense outlier dot soup on big N.",
    "level": "Intermediate",
    "codeExample": "sns.boxenplot(data=df, x='city', y='tx_amt')"
  },
  {
    "id": 18,
    "question": "Why sort side-by-side category boxes by Median rather than alphabetically?",
    "shortAnswer": "Ordering categories by increasing or decreasing Median reveals regional ranking trends instantaneously.",
    "explanation": "Pareto-style visual hierarchy.",
    "hint": "Sort groups by median descending.",
    "level": "Intermediate",
    "codeExample": "order = df.groupby('city')['price'].median().sort_values().index"
  },
  {
    "id": 19,
    "question": "What happens when a single value equals the Upper Fence (`x == Q3 + 1.5*IQR`)?",
    "shortAnswer": "It lies ON the inclusive boundary `[Fence_Low, Fence_High]` and remains an inlier anchored to the whisker.",
    "explanation": "Strictly outside (`>` / `<`) triggers outlier plotting.",
    "hint": "Inclusive fence bounds.",
    "level": "Advanced",
    "codeExample": "# Inlier iff fence_lo <= x <= fence_hi"
  },
  {
    "id": 20,
    "question": "How can Box Plots help detect Data Drift between Train and Test splits?",
    "shortAnswer": "Plotting Train vs Test Box Plots side-by-side highlights median shifts, expanded IQR spread, or unseen test spikes immediately.",
    "explanation": "Visual covariate shift check.",
    "hint": "Train vs Test distribution audit.",
    "level": "Advanced",
    "codeExample": "# Compare train/test box alignment"
  },
  {
    "id": 21,
    "question": "Why shouldn't you use Box Plots if `N < 6` observations per group?",
    "shortAnswer": "With 3–5 points, calculating Q1, Median, Q3 from sparse samples adds artificial summary clutter; plot raw strip/dot points instead.",
    "explanation": "Show raw values directly when tiny N.",
    "hint": "# N < 6 -> plot raw points",
    "level": "Advanced"
  },
  {
    "id": 22,
    "question": "How does transforming `y = log(x)` visibly change a right-skewed Box Plot?",
    "shortAnswer": "Compresses the elongated upper whisker and brings skewed luxury dots back toward symmetric whisker balance.",
    "explanation": "Visual proof that log transform normalized spread.",
    "hint": "Restores box symmetry.",
    "level": "Advanced",
    "codeExample": "sns.boxplot(x=np.log1p(df['price']))"
  },
  {
    "id": 23,
    "question": "What does zero lower whisker (`Lower Whisker == Q1`) mean?",
    "shortAnswer": "At least 25% of observations share the exact minimum boundary value (e.g., 30% zero spend).",
    "explanation": "Flat bottom floor floor spike visible at Q1.",
    "hint": "Boundary clumping at minimum.",
    "level": "Advanced",
    "codeExample": "# Minimum == Q1 (25%+ tied at floor)"
  },
  {
    "id": 24,
    "question": "Can Box Plots detect missing values directly?",
    "shortAnswer": "No — Matplotlib/Pandas silently drop NaNs before computing quartiles (`dropna`), so report null counts alongside plots.",
    "explanation": "Always audit `isna().sum()` separately.",
    "hint": "NaNs omitted before quartile math.",
    "level": "Advanced",
    "codeExample": "# Plot null bars separately"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore delivery-time example resolved by Box Plot EDA.",
    "shortAnswer": "Side-by-side delivery Box Plots by rider shift showed Evening shift Q3 = 52 mins (3 extreme 95m dots) vs Morning Q3 = 26 mins.",
    "explanation": "Pinpointed exact shift needing backup riders.",
    "hint": "# Shift comparison via grouped boxplot",
    "level": "Advanced"
  }
];

export default questions;
