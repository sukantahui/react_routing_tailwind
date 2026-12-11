/**
 * Topic 16: Worked Example 3: Detecting an outlier using a box plot
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is Step 1 before computing ANY quartile or box plot fence?",
    "shortAnswer": "Sort the raw observations strictly in ascending order from smallest to largest.",
    "explanation": "Percentiles depend strictly on rank position.",
    "hint": "Sort ascending first!",
    "level": "Basic",
    "codeExample": "s = sorted(raw)"
  },
  {
    "id": 2,
    "question": "Why can NumPy `np.percentile` and textbook Tukey Hinges give slightly different Q1/Q3 on odd `N`?",
    "shortAnswer": "Tukey Hinges take exact half-list medians whereas NumPy/Matplotlib interpolate linearly at `pos = (N-1)*q`.",
    "explanation": "As N grows, both converge rapidly; specify method explicitly in code (`method='linear'` vs `'midpoint'`).",
    "hint": "Different small-N interpolation rules.",
    "level": "Basic",
    "codeExample": "np.quantile(s, [0.25, 0.75])"
  },
  {
    "id": 3,
    "question": "Walk through computing `IQR` when `Q1 = 17` and `Q3 = 24.5`.",
    "shortAnswer": "`IQR = Q3 - Q1 = 24.5 - 17.0 = 7.5`.",
    "explanation": "Represents exact span covering the middle 50% of observations.",
    "hint": "Subtract Q1 from Q3.",
    "level": "Basic",
    "codeExample": "iqr = q3 - q1"
  },
  {
    "id": 4,
    "question": "Using `Q1 = 17, Q3 = 24.5, IQR = 7.5`, calculate the 1.5× Tukey Lower and Upper Fences.",
    "shortAnswer": "`Lower = 17 - 1.5*(7.5) = 5.75`; `Upper = 24.5 + 1.5*(7.5) = 35.75`.",
    "explanation": "Points below 5.75 or above 35.75 are marked as outlier dots.",
    "hint": "Add/subtract 1.5 * IQR.",
    "level": "Basic",
    "codeExample": "lo, hi = q1 - 1.5*iqr, q3 + 1.5*iqr"
  },
  {
    "id": 5,
    "question": "Why doesn't the Upper Whisker end at `35.75` if the sorted data ends `[..., 25, 28, 62]`?",
    "shortAnswer": "Whiskers must land on actual observed data points inside the fence — here `28` is the largest value `<= 35.75`, while `62` becomes an outlier circle.",
    "explanation": "Whiskers never point into empty numeric air.",
    "hint": "Whisker stops at max inlier.",
    "level": "Basic",
    "codeExample": "max(x for x in s if x <= hi)"
  },
  {
    "id": 6,
    "question": "In that same example (`Q3 = 24.5, IQR = 7.5`), where does the `3.0×` Extreme Upper Fence sit?",
    "shortAnswer": "`24.5 + 3.0*(7.5) = 24.5 + 22.5 = 47.0` — so `62 > 47.0` qualifies as an Extreme Outlier!",
    "explanation": "Flagged extreme points demand urgent verification.",
    "hint": "Use 3.0 * IQR for extreme gate.",
    "level": "Basic",
    "codeExample": "ext_hi = q3 + 3.0 * iqr"
  },
  {
    "id": 7,
    "question": "What if a lower dataset value is `8` while `Lower Fence = 5.75`?",
    "shortAnswer": "Since `8 >= 5.75`, `8` is NOT a lower outlier; the lower whisker extends cleanly down to `8`.",
    "explanation": "Inside inclusive fences => valid whisker point.",
    "hint": "Compare value >= Lower Fence.",
    "level": "Basic",
    "codeExample": "# 8 >= 5.75 -> valid inlier"
  },
  {
    "id": 8,
    "question": "How does Matplotlib's `whis` argument let analysts customize Tukey Box Plots?",
    "shortAnswer": "Passing `whis=3.0` sets fences to `3×IQR`, or `whis=(5, 95)` anchors whiskers at the 5th and 95th percentiles.",
    "explanation": "Useful when working with moderately skewed metrics.",
    "hint": "Customize whisker multiplier or percentiles.",
    "level": "Basic",
    "codeExample": "plt.boxplot(x, whis=3.0)"
  },
  {
    "id": 9,
    "question": "Can a Box Plot have NO outliers at all?",
    "shortAnswer": "Yes — whenever every observation falls cleanly inside `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]`, whiskers reach exact `min(X)` and `max(X)` with zero dots.",
    "explanation": "Happens cleanly on uniform or tight compact data.",
    "hint": "All points inside fences = 0 dots.",
    "level": "Basic",
    "codeExample": "# No dots outside whiskers"
  },
  {
    "id": 10,
    "question": "Why might a lower whisker vanish completely (`Lower Whisker == Q1`)?",
    "shortAnswer": "When `min(X) == Q1` (at least 25% of records tie at the minimum floor, e.g., `0`).",
    "explanation": "Common in zero-inflated metrics like purchase amounts or late penalties.",
    "hint": "Zero lower arm length.",
    "level": "Intermediate",
    "codeExample": "# 25%+ tied at floor value"
  },
  {
    "id": 11,
    "question": "How do you retrieve the exact outlier points directly in Python using `boxplot()` return dict?",
    "shortAnswer": "`bp = plt.boxplot(x); bp['fliers'][0].get_ydata()` returns the exact NumPy array of plotted outlier values.",
    "explanation": "Matches plotted circles programmatically.",
    "hint": "Inspect `fliers` artist data.",
    "level": "Intermediate",
    "codeExample": "outliers = plt.boxplot(x)['fliers'][0].get_ydata()"
  },
  {
    "id": 12,
    "question": "If `N = 10` numbers are `[10, 10, 10, 10, 10, 10, 10, 10, 10, 99]`, what happens to IQR?",
    "shortAnswer": "Both Q1 and Q3 equal `10`, so `IQR = 0`, fences collapse to `[10, 10]`, and `99` flags cleanly — though ANY `11` would also flag!",
    "explanation": "Tiny variance causes `IQR = 0` sensitivity.",
    "hint": "Zero IQR flags every different value.",
    "level": "Intermediate",
    "codeExample": "# Beware IQR == 0 on constant bulk"
  },
  {
    "id": 13,
    "question": "Why inspect BOTH the Upper and Lower Fences even when only high values look suspect?",
    "shortAnswer": "Negative glitches (`-1` or `0` in positive price data) often violate the Lower Fence silently alongside high spikes.",
    "explanation": "Check both tails consistently.",
    "hint": "Two-sided fence audit.",
    "level": "Intermediate",
    "codeExample": "(df[c] < lo) | (df[c] > hi)"
  },
  {
    "id": 14,
    "question": "How does adding one mild outlier change `Q1, Q3, IQR` vs `Mean, Std`?",
    "shortAnswer": "Adding a single value moves Q1/Q3 by at most half an index gap while `Mean` and `Std` can jump 10x.",
    "explanation": "Box-plot quartiles resist corruption smoothly.",
    "hint": "Quartiles shift by tiny rank increments.",
    "level": "Intermediate",
    "codeExample": "# High breakdown resistance"
  },
  {
    "id": 15,
    "question": "In a horizontal Box Plot, what flips relative to a vertical Box Plot?",
    "shortAnswer": "Numeric scale sits on X-axis; Q1 is left edge, Median inside, Q3 is right edge, and right-tail outliers appear as dots on the right.",
    "explanation": "Exact same math rotated 90°.",
    "hint": "Left=Q1, Right=Q3.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(x=df['marks'])"
  },
  {
    "id": 16,
    "question": "When checking outliers across 5 campuses, should Tukey fences be computed globally OR per campus?",
    "shortAnswer": "Compute per campus (`groupby`)! A ₹95L Salt Lake flat is normal in Salt Lake yet an outlier in Barrackpore.",
    "explanation": "Contextual subgroup fences prevent false alarms.",
    "hint": "Compute fences within natural peer groups.",
    "level": "Intermediate",
    "codeExample": "df.groupby('campus')['price'].transform(...)"
  },
  {
    "id": 17,
    "question": "What happens if `NaN` values remain in a Series passed to `np.quantile` vs `pd.Series.quantile`?",
    "shortAnswer": "`np.quantile` returns `nan` across ALL quartiles unless `np.nanquantile` is used; Pandas `.quantile()` ignores NaNs automatically.",
    "explanation": "Always use `np.nanquantile` or clean NaNs explicitly.",
    "hint": "Nan-safe quantile functions.",
    "level": "Intermediate",
    "codeExample": "np.nanquantile(arr, [0.25, 0.75])"
  },
  {
    "id": 18,
    "question": "How does Winsorizing at `[Fence_Low, Fence_High]` differ from deleting flagged rows?",
    "shortAnswer": "Retains row index and other clean columns while capping the anomalous feature value gently at the fence boundary.",
    "explanation": "Important when dropping rows discards 15% of rare categories.",
    "hint": "Cap rather than delete.",
    "level": "Intermediate",
    "codeExample": "df[c] = df[c].clip(lo, hi)"
  },
  {
    "id": 19,
    "question": "If 35% of observations sit on a long exponential tail beyond `1.5*IQR`, why is the Box Plot rule inappropriate raw?",
    "shortAnswer": "Because `1.5*IQR` assumes approximate symmetry; 35% flagged points means the distribution shape is skew-normal/exponential rather than dirty.",
    "explanation": "Run `log1p()` first before outlier screening.",
    "hint": "Log-transform heavy right skew.",
    "level": "Advanced",
    "codeExample": "# Right skew breaks raw 1.5*IQR"
  },
  {
    "id": 20,
    "question": "Can a Box Plot detect an erroneous value sitting RIGHT AT THE MEDIAN?",
    "shortAnswer": "No — if a missing student mark was wrongly imputed with Median, that artificial spike sits right inside Q2 and looks invisible to fences!",
    "explanation": "Histograms or scatter vertical stripes reveal mean/median imputation spikes.",
    "hint": "Box plots only flag outer tails.",
    "level": "Advanced",
    "codeExample": "# Histograms catch inner spikes"
  },
  {
    "id": 21,
    "question": "How do you write a clean Python test verifying whisker bounds never exceed Tukey fences?",
    "shortAnswer": "Assert `lower_whisker >= q1 - 1.5*iqr` and `upper_whisker <= q3 + 1.5*iqr` and both exist inside sorted data.",
    "explanation": "Guarantees valid box plot implementation.",
    "hint": "Check membership + fence bounds.",
    "level": "Advanced",
    "codeExample": "assert hi_w in data and hi_w <= mild_hi"
  },
  {
    "id": 22,
    "question": "In exam questions, how should you write out a Box Plot outlier proof for full credit?",
    "shortAnswer": "(1) Sort list; (2) Show Q1, Q2, Q3 explicitly; (3) Compute IQR; (4) Compute Lower & Upper Fences; (5) Identify whisker endpoints and list exact outlier values.",
    "explanation": "Structured 5-line derivation earns 100% step marking.",
    "hint": "Show all 5 explicit steps.",
    "level": "Advanced",
    "codeExample": "# Sort -> Q1/Med/Q3 -> IQR -> Fences -> Outliers"
  },
  {
    "id": 23,
    "question": "Why is `plt.boxplot(x, showfliers=False)` dangerous during EDA?",
    "shortAnswer": "Hiding outlier dots masks potential data corruptions and distorts axis perspective!",
    "explanation": "Only suppress fliers when plotting zoomed inner boxes WITH explicit annotation.",
    "hint": "Never hide anomalies silently in EDA.",
    "level": "Advanced",
    "codeExample": "# Keep showfliers=True during EDA"
  },
  {
    "id": 24,
    "question": "What is the relationship between IQR and Standard Deviation for a clean Uniform distribution `[0, 1]`?",
    "shortAnswer": "For `U(0, 1)`: `Q1 = 0.25, Q3 = 0.75 ⇒ IQR = 0.50`, whereas `σ = 1/sqrt(12) ≈ 0.289` (`IQR ≈ 1.73σ`).",
    "explanation": "Tukey `1.5*IQR` fences sit at `-0.50` and `+1.50` — flagging zero points cleanly.",
    "hint": "No outliers in bounded uniform `[0, 1]`.",
    "level": "Advanced",
    "codeExample": "# Uniform [0,1] -> Fences [-0.5, 1.5]"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore delivery-time audit summary from Worked Example 3.",
    "shortAnswer": "Latencies `[12..28]` ms formed clean box (`Q1=17, Med=21, Q3=24.5, IQR=7.5, UpperFence=35.75`), while `62 ms` flagged clearly above `3.0*IQR=47.0` as a cold-start anomaly.",
    "explanation": "Root-cause trace kept normal SLA tight and isolated cold-start spike cleanly.",
    "hint": "# Cold-start latency isolated",
    "level": "Advanced"
  }
];

export default questions;
