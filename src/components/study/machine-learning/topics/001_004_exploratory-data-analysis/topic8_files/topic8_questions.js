/**
 * Topic 8: Histogram
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What type of data does a Histogram visualize?",
    "shortAnswer": "A single continuous (or dense integer) quantitative variable partitioned into adjacent numeric bins.",
    "explanation": "Unlike Bar Charts, X is a true numeric scale, never discrete names.",
    "hint": "1 continuous variable.",
    "level": "Basic",
    "codeExample": "sns.histplot(df['age'], bins='auto')"
  },
  {
    "id": 2,
    "question": "Why do bars in a Histogram touch while bars in a Bar Chart have gaps?",
    "shortAnswer": "Touching bars show continuous contiguous numeric intervals `[a, b)`, whereas gaps visually separate discrete unordered categories.",
    "explanation": "Never add gaps or sort histogram bins by bar height!",
    "hint": "Continuous intervals vs discrete groups.",
    "level": "Basic",
    "codeExample": "# Histogram = touching intervals"
  },
  {
    "id": 3,
    "question": "How does changing bin count `k` alter a Histogram?",
    "shortAnswer": "Too few bins oversmooth bimodal peaks into one block; too many tiny bins create erratic single-point noise spikes.",
    "explanation": "Always inspect 2–3 bin counts or Freedman-Diaconis `'fd'` before drawing conclusions.",
    "hint": "Under-smoothing vs over-smoothing.",
    "level": "Basic",
    "codeExample": "plt.hist(x, bins='fd')"
  },
  {
    "id": 4,
    "question": "What does a Right-Skewed Histogram indicate?",
    "shortAnswer": "Bulk observations cluster on the left while a long tail stretches toward large positive values on the right (`Mean > Median`).",
    "explanation": "Common in housing prices (₹), salaries, and response latencies.",
    "hint": "Long tail points right.",
    "level": "Basic",
    "codeExample": "# Tail right -> log1p transform check"
  },
  {
    "id": 5,
    "question": "What does a Left-Skewed Histogram indicate?",
    "shortAnswer": "Bulk values cluster high on the right while a long tail pulls down to the left (`Mean < Median`).",
    "explanation": "Typical in easy exam score distributions or reliability lifetimes.",
    "hint": "Long tail points left.",
    "level": "Basic",
    "codeExample": "# Tail left -> e.g. marks near 90"
  },
  {
    "id": 6,
    "question": "What usually causes a Bimodal (double-peaked) Histogram?",
    "shortAnswer": "Two distinct subpopulations mixed in one column (e.g., weekday vs weekend traffic or freshers vs seniors).",
    "explanation": "Prompts faceted histograms (`hue=`) to separate the subgroups.",
    "hint": "Two peaks = two mixed groups.",
    "level": "Basic",
    "codeExample": "sns.histplot(data=df, x='score', hue='track')"
  },
  {
    "id": 7,
    "question": "What does `density=True` change on a Histogram's Y-axis?",
    "shortAnswer": "Scales bar heights by `count / (N * bin_width)` so total **area** (not height sum) equals `1.0`.",
    "explanation": "Crucial when comparing datasets of unequal sample sizes or unequal bin widths.",
    "hint": "Area sums to 1.0 probability.",
    "level": "Basic",
    "codeExample": "plt.hist(x, bins=8, density=True)"
  },
  {
    "id": 8,
    "question": "Why is plotting `sns.histplot(..., kde=True)` popular in EDA?",
    "shortAnswer": "Kernel Density Estimation overlays a smooth probability curve that reduces dependence on arbitrary discrete bin edge placement.",
    "explanation": "Helps confirm unimodal vs bimodal peaks cleanly.",
    "hint": "Smooth density curve over bars.",
    "level": "Basic",
    "codeExample": "sns.histplot(df['x'], kde=True)"
  },
  {
    "id": 9,
    "question": "Can Histograms detect missing placeholder codes like `0` or `-1`?",
    "shortAnswer": "Yes — an isolated spike tower far to the left separated by empty zero-bins often reveals sentinel missing codes.",
    "explanation": "Visual gaps isolate corrupt codes faster than spreadsheets.",
    "hint": "Isolated spike far from main hump.",
    "level": "Basic",
    "codeExample": "# Spike at -1 or 999"
  },
  {
    "id": 10,
    "question": "What does an artificial tall bar right at the maximum edge indicate?",
    "shortAnswer": "Right-censoring or upper-cap clipping (e.g., incomes recorded as `'₹25L+'`).",
    "explanation": "Requires special care when modeling continuous upper tails.",
    "hint": "Spike at right ceiling.",
    "level": "Intermediate",
    "codeExample": "# Top-coded cap spike"
  },
  {
    "id": 11,
    "question": "Why is reordering Histogram bins by frequency strictly invalid?",
    "shortAnswer": "Numeric bins represent ordered intervals on the real number line; reordering destroys shape, skewness, and continuity.",
    "explanation": "Only Bar Charts sort by frequency.",
    "hint": "Numeric axis order is sacred.",
    "level": "Intermediate",
    "codeExample": "# Never sort histogram X-axis"
  },
  {
    "id": 12,
    "question": "How does Freedman-Diaconis rule choose optimal bin width?",
    "shortAnswer": "`h = 2 * IQR * N^(-1/3)` scales bin width inversely with cube root of sample size and proportionally to outlier-resistant IQR.",
    "explanation": "Superior to Sturges on heavy-tailed distributions.",
    "hint": "IQR-aware bin width.",
    "level": "Intermediate",
    "codeExample": "np.histogram_bin_edges(x, bins='fd')"
  },
  {
    "id": 13,
    "question": "When comparing Train vs Test feature distributions in EDA, which Histogram parameter prevents unfair scale mismatch?",
    "shortAnswer": "`stat='density'` (or `stat='probability'`) and `common_norm=False` so an 80% train split and 20% test split share equal curve areas.",
    "explanation": "Reveals distribution shift between train and test instantly.",
    "hint": "Normalize area independently.",
    "level": "Intermediate",
    "codeExample": "sns.histplot(x=vals, hue=split, stat='density', common_norm=False)"
  },
  {
    "id": 14,
    "question": "What does a Uniform (flat) Histogram often signify?",
    "shortAnswer": "Equally frequent buckets — often random hashes, percentile ranks, or synthetic uniform features.",
    "explanation": "ID numbers plotted numerically produce flat histograms.",
    "hint": "All bars roughly same height.",
    "level": "Intermediate",
    "codeExample": "# Uniform distribution"
  },
  {
    "id": 15,
    "question": "How do Histograms guide Log-Transformation decisions in regression EDA?",
    "shortAnswer": "If `log1p(X)` turns a badly right-skewed histogram into a clean bell curve, linear/ridge models typically gain accuracy.",
    "explanation": "Verify transformed histogram visually before finalizing.",
    "hint": "Right skew -> test log1p histogram.",
    "level": "Intermediate",
    "codeExample": "sns.histplot(np.log1p(df['price']))"
  },
  {
    "id": 16,
    "question": "What happens if histogram bins have unequal widths and you plot raw `count` instead of `density`?",
    "shortAnswer": "Wider bins visually tower over narrow bins even when density per unit is lower, creating severe perceptual distortion.",
    "explanation": "Always switch to `density=True` whenever passing custom unequal `bins=[...]`.",
    "hint": "Unequal bins MUST use density.",
    "level": "Intermediate",
    "codeExample": "plt.hist(x, bins=[0,20,50,100], density=True)"
  },
  {
    "id": 17,
    "question": "How do 2D Histograms (`hist2d` / `hexbin`) extend 1D Histograms?",
    "shortAnswer": "They partition the `(X, Y)` plane into rectangular or hexagonal grid cells colored by joint observation density.",
    "explanation": "Solves overplotting cleanly for millions of scatter points.",
    "hint": "2D joint binned density.",
    "level": "Intermediate",
    "codeExample": "plt.hexbin(x, y, gridsize=25, cmap='viridis')"
  },
  {
    "id": 18,
    "question": "What subtle flaw appears if discrete integer values (`1, 2, 3, 4`) are plotted with naive continuous bins?",
    "shortAnswer": "Some bins straddle two integers while adjacent bins hold zero integers, creating false spiky gaps ('comb' artifacts).",
    "explanation": "Use explicit centered integer edges `[0.5, 1.5, 2.5, ...]` or discrete `Bar Chart` instead.",
    "hint": "Discrete gaps mimic missing spikes.",
    "level": "Intermediate",
    "codeExample": "plt.hist(ints, bins=np.arange(lo-0.5, hi+1.5, 1))"
  },
  {
    "id": 19,
    "question": "How do you draw Mean and Median reference lines cleanly on a Matplotlib Histogram?",
    "shortAnswer": "`ax.axvline(x.mean(), color='r', linestyle='--')` and `ax.axvline(x.median(), color='g', linestyle='-')`.",
    "explanation": "Visually demonstrates direction of skew instantaneously.",
    "hint": "Vertical reference markers.",
    "level": "Advanced",
    "codeExample": "ax.axvline(s.median(), color='emerald', lw=2)"
  },
  {
    "id": 20,
    "question": "Why might a single huge outlier crush a Histogram into 1 tall bar on the left?",
    "shortAnswer": "Matplotlib spans `[min, max]`; one 100x extreme forces 99% of normal points into the first bin alone.",
    "explanation": "Clip extreme range (`binrange`) or pair with Box Plot.",
    "hint": "Extreme max stretches all bins flat.",
    "level": "Advanced",
    "codeExample": "sns.histplot(x, binrange=(0, p99))"
  },
  {
    "id": 21,
    "question": "What is a Stacked vs Dodged Histogram for 2 classes?",
    "shortAnswer": "Stacked adds class bars vertically; Overlaid (`element='step'` or `alpha=0.5`) shares baseline 0 for easier direct shape comparison.",
    "explanation": "Overlaid transparent or step histograms prevent skewed upper baselines.",
    "hint": "Prefer overlaid/step over stacked.",
    "level": "Advanced",
    "codeExample": "sns.histplot(data=df, x='score', hue='placed', element='step')"
  },
  {
    "id": 22,
    "question": "How does `np.histogram()` work without rendering graphics?",
    "shortAnswer": "Returns two NumPy arrays `(counts, bin_edges)` cleanly for programmatic EDA checks or tests.",
    "explanation": "Great for pipeline checks before plotting.",
    "hint": "Computes bin counts purely in memory.",
    "level": "Advanced",
    "codeExample": "counts, edges = np.histogram(arr, bins='fd')"
  },
  {
    "id": 23,
    "question": "In image processing, what does a Pixel Intensity Histogram diagnose?",
    "shortAnswer": "Underexposure (mass at 0), overexposure/clipping (mass at 255), or low contrast (narrow central lump).",
    "explanation": "Histogram equalization spreads intensities evenly before CV models.",
    "hint": "Pixel brightness distribution.",
    "level": "Advanced",
    "codeExample": "plt.hist(img.ravel(), bins=256, range=(0, 256))"
  },
  {
    "id": 24,
    "question": "How many bins are typically too sparse when `N = 25`?",
    "shortAnswer": "Using >10 bins puts ~2 observations per bin, losing smooth distributional structure; 4–6 bins works best.",
    "explanation": "Match bin granularity to sample size N.",
    "hint": "# Small N -> fewer bins (4-6)",
    "level": "Advanced"
  },
  {
    "id": 25,
    "question": "Give a Kolkata business scenario where Histograms outperform summary tables.",
    "shortAnswer": "Checking e-commerce delivery times revealed 2 peaks: 18 mins (North Zone) and 42 mins (South Bypass), invisible in global 29m average.",
    "explanation": "Histogram peaks directly uncovered geographic routing delay.",
    "hint": "# Bimodal peak -> zone investigation",
    "level": "Advanced"
  }
];

export default questions;
