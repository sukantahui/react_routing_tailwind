/**
 * Topic 4: Minimum and maximum values
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What do Minimum and Maximum values represent mathematically?",
    "shortAnswer": "The smallest order statistic x_(1) and largest order statistic x_(N) observed in a numeric array.",
    "explanation": "They define the closed empirical interval [min, max] spanning every valid observation.",
    "hint": "First and last items after sorting.",
    "level": "Basic",
    "codeExample": "df[col].min(), df[col].max()"
  },
  {
    "id": 2,
    "question": "Why are min and max the fastest initial sanity check in EDA?",
    "shortAnswer": "Impossible values (e.g. negative age, 150% score, date in year 2099) jump out immediately from just two numbers.",
    "explanation": "One glance at min/max prevents corrupted records from silently training models.",
    "hint": "Verify physical possibility of extremes.",
    "level": "Basic",
    "codeExample": "assert (df['pct'] >= 0).all() and (df['pct'] <= 100).all()"
  },
  {
    "id": 3,
    "question": "What do Pandas `idxmin()` and `idxmax()` return compared to `.min()` and `.max()`?",
    "shortAnswer": "`idxmin()`/`idxmax()` return the row index label where the extreme occurred; `.min()`/`.max()` return the extreme value itself.",
    "explanation": "Lets analysts pull up the exact record (`df.loc[df['fee'].idxmax()]`) for root-cause inspection.",
    "hint": "Value vs Index position.",
    "level": "Basic",
    "codeExample": "df.loc[df['price'].idxmax()]"
  },
  {
    "id": 4,
    "question": "How does Min-Max Scaling map values onto `[0, 1]`?",
    "shortAnswer": "Subtracts training min and divides by `(train_max - train_min)`.",
    "explanation": "Neural networks often expect pixel or bounded inputs scaled cleanly to `[0, 1]`.",
    "hint": "Linear shift + range division.",
    "level": "Basic",
    "codeExample": "MinMaxScaler().fit_transform(X_train)"
  },
  {
    "id": 5,
    "question": "Why can Min-Max Scaling ruin features that contain even one extreme outlier?",
    "shortAnswer": "A single 100x outlier expands the denominator 100-fold, squashing 99% of normal points into `[0.00, 0.01]`.",
    "explanation": "Tree splits survive, but linear/KNN/SVM models lose sensitivity across normal variation.",
    "hint": "One outlier crushes everyone else.",
    "level": "Basic",
    "codeExample": "# Inspect histogram before MinMaxScaler"
  },
  {
    "id": 6,
    "question": "How does `MinMaxScaler(feature_range=(-1, 1))` work?",
    "shortAnswer": "Maps train min to `-1` and train max to `+1`, often matching zero-centered activation functions like `tanh`.",
    "explanation": "Useful in symmetric neural inputs.",
    "hint": "Rescales [0, 1] output to [a, b].",
    "level": "Basic",
    "codeExample": "MinMaxScaler(feature_range=(-1, 1))"
  },
  {
    "id": 7,
    "question": "What happens if test data contains values outside `[train_min, train_max]`?",
    "shortAnswer": "Transformed test values fall below `0` or above `1` unless `clip=True` is set.",
    "explanation": "Never re-fit MinMaxScaler on test data just to force [0, 1]!",
    "hint": "Out-of-range test values > 1 are normal.",
    "level": "Basic",
    "codeExample": "MinMaxScaler(clip=True)"
  },
  {
    "id": 8,
    "question": "What causes a `ZeroDivisionError` or constant zero column in Min-Max normalization?",
    "shortAnswer": "When `min == max` (zero variance constant column), denominator `max - min` equals zero.",
    "explanation": "Scikit-learn avoids NaN by setting divisor to 1, yielding all zeros; better to drop constant features.",
    "hint": "Check max > min first.",
    "level": "Basic",
    "codeExample": "if x.max() == x.min(): drop_col"
  },
  {
    "id": 9,
    "question": "How do Range and Midrange relate directly to Min and Max?",
    "shortAnswer": "`Range = max - min`, and `Midrange = (min + max) / 2`.",
    "explanation": "Both inherit extreme vulnerability to even one extreme point.",
    "hint": "Two numbers determine both formulas.",
    "level": "Basic",
    "codeExample": "# midrange = 0.5 * (x.min() + x.max())"
  },
  {
    "id": 10,
    "question": "What is Winsorization relative to Min/Max clipping?",
    "shortAnswer": "Replacing extreme values beyond lower/upper percentiles (e.g. P1 and P99) with those exact percentile thresholds.",
    "explanation": "Clips runaway maxima without dropping whole rows from small datasets.",
    "hint": "Soft cap vs deletion.",
    "level": "Intermediate",
    "codeExample": "df['x'].clip(lower=q01, upper=q99)"
  },
  {
    "id": 11,
    "question": "How can string sorting trick `.min()` and `.max()` if a numeric column was loaded as object/string?",
    "shortAnswer": "Lexicographic string comparison treats `'9'` > `'100'` because `'9' > '1'`!",
    "explanation": "Always verify `dtype` is int64/float64 before inspecting min/max.",
    "hint": "Strings compare left-to-right character codes.",
    "level": "Intermediate",
    "codeExample": "pd.to_numeric(df['col'], errors='coerce')"
  },
  {
    "id": 12,
    "question": "How do min and max apply to `datetime` columns in EDA?",
    "shortAnswer": "They reveal exact start/end timeline bounds and expose unsorted chronological leaks or future dates.",
    "explanation": "Essential before making time-based train/val splits.",
    "hint": "Check earliest and latest event date.",
    "level": "Intermediate",
    "codeExample": "df['timestamp'].agg(['min', 'max'])"
  },
  {
    "id": 13,
    "question": "Why use `np.nanmin` / `np.nanmax` instead of `np.min` / `np.max` in NumPy?",
    "shortAnswer": "`np.min` returns `nan` if even a single NaN exists in the array; `np.nanmin` ignores NaNs cleanly.",
    "explanation": "Prevents silent NaN collapse across NumPy metrics.",
    "hint": "Use nan-safe NumPy reductions.",
    "level": "Intermediate",
    "codeExample": "np.nanmin(arr), np.nanmax(arr)"
  },
  {
    "id": 14,
    "question": "In image ML (CNN), what are typical Min and Max pixel bounds before and after scaling?",
    "shortAnswer": "Raw 8-bit images have `min = 0, max = 255`; dividing by `255.0` normalizes pixels to `[0.0, 1.0]`.",
    "explanation": "Standard image preprocessing relies on known bounded extrema `[0, 255]`.",
    "hint": "Divide uint8 images by 255.0.",
    "level": "Intermediate",
    "codeExample": "X_img = X_raw.astype('float32') / 255.0"
  },
  {
    "id": 15,
    "question": "Why does Tree-based modeling (Random Forest/XGBoost) ignore Min-Max monotonic scaling?",
    "shortAnswer": "Decision trees only evaluate threshold inequalities (`x <= t`), which preserve rank ordering under monotonic transforms.",
    "explanation": "However, checking domain min/max for invalid negative/overflow values remains critical even for trees.",
    "hint": "Thresholds care about order, not scale.",
    "level": "Intermediate",
    "codeExample": "# Trees still break on sentinel -999"
  },
  {
    "id": 16,
    "question": "How do you find per-group min and max (e.g., cheapest and costliest flat per Kolkata locality)?",
    "shortAnswer": "Use `df.groupby('locality')['price'].agg(['min', 'max'])`.",
    "explanation": "Exposes subgroup boundary errors masked by global aggregates.",
    "hint": "Groupby aggregates reveal local extrema.",
    "level": "Intermediate",
    "codeExample": "df.groupby('locality')['price'].agg(['min', 'max'])"
  },
  {
    "id": 17,
    "question": "What is the time complexity of finding Min and Max together in a linear pass?",
    "shortAnswer": "`O(N)` — a single scan comparing current min and max takes no sorting overhead (`O(N log N)`).",
    "explanation": "Much faster than full sorting when only extrema are needed.",
    "hint": "Linear scan vs O(N log N) sort.",
    "level": "Intermediate",
    "codeExample": "# Built-in min()/max() are O(N)"
  },
  {
    "id": 18,
    "question": "How do `quantile(0.01)` and `quantile(0.99)` complement raw Min and Max?",
    "shortAnswer": "Comparing Min vs P1 and Max vs P99 immediately shows whether an extreme is an isolated outlier or part of a smooth tail.",
    "explanation": "Huge gap between P99 and Max signals single extreme anomalies.",
    "hint": "Gap between 99% and 100% flags spikes.",
    "level": "Intermediate",
    "codeExample": "df['x'].quantile([0, 0.01, 0.99, 1.0])"
  },
  {
    "id": 19,
    "question": "Why check Min and Max of model predictions (`y_pred`) beside actual target bounds?",
    "shortAnswer": "Detects linear regression extrapolating impossible negative counts or >100% probabilities.",
    "explanation": "Ensures model outputs obey real domain bounds.",
    "hint": "Verify y_pred stays realistic.",
    "level": "Advanced",
    "codeExample": "print(y_pred.min(), y_pred.max())"
  },
  {
    "id": 20,
    "question": "Can Minimum and Maximum exist on nominal categories?",
    "shortAnswer": "No — nominal categories ('Red', 'Green', 'Blue') have no mathematical magnitude ordering.",
    "explanation": "Alphabetical min/max on strings only checks ASCII order, not statistical extrema.",
    "hint": "Ordinal or Numeric only.",
    "level": "Advanced",
    "codeExample": "# Skip numeric extrema on nominal cols"
  },
  {
    "id": 21,
    "question": "What does `min == 0` paired with positive median often signal in transaction counts?",
    "shortAnswer": "Presence of inactive zero-spend users alongside active buyers.",
    "explanation": "Consider separate zero-activity flag features.",
    "hint": "Inspect exact zero share `(x == 0).mean()`.",
    "level": "Advanced",
    "codeExample": "(df['orders'] == 0).sum()"
  },
  {
    "id": 22,
    "question": "How can you detect sentinel max codes like `999999` or `999`?",
    "shortAnswer": "Compare `max` with 99th percentile and check exact digit-pattern counts via `value_counts()`.",
    "explanation": "Hospital and survey datasets commonly encode 'Not Recorded' as `99` or `999`.",
    "hint": "Repeated nines indicate legacy placeholder codes.",
    "level": "Advanced",
    "codeExample": "df[df['age'] >= 120].value_counts()"
  },
  {
    "id": 23,
    "question": "When converting features to Min-Max `[0, 1]`, what happens to negative values?",
    "shortAnswer": "They map smoothly toward `0` as long as `x >= train_min` (e.g. `train_min = -20` maps `-20` to `0.0`).",
    "explanation": "Shifts origin to `train_min`.",
    "hint": "# (-10 - (-20)) / (20 - (-20)) = 0.25",
    "level": "Advanced"
  },
  {
    "id": 24,
    "question": "Why is `StandardScaler` often preferred over `MinMaxScaler` for general tabular ML?",
    "shortAnswer": "StandardScaler does not rely strictly on the 2 outermost extreme points (min & max), making it slightly less brittle than MinMaxScaler.",
    "explanation": "Or use `RobustScaler` when strong outliers exist.",
    "hint": "Min & Max are 0%-breakdown extrema.",
    "level": "Advanced",
    "codeExample": "# MinMaxScaler is 0% breakdown on 2 bounds"
  },
  {
    "id": 25,
    "question": "Give a West Bengal agriculture/retail example of catching a corrupted Maximum.",
    "shortAnswer": "Checking paddy yield per acre (`min=12, max=4200`) reveals one farmer row entered kg instead of quintals (100 kg).",
    "explanation": "Catching unit mixups saves 100x target distortion.",
    "hint": "# Validate min/max against expected units",
    "level": "Advanced"
  }
];

export default questions;
