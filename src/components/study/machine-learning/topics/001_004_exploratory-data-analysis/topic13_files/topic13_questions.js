/**
 * Topic 13: Detecting unusual observations
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "Why does Samuelson's Inequality prove plain Z-scores `|z| > 3` ALWAYS miss outliers when `N <= 10`?",
    "shortAnswer": "Mathematically, for ANY set of N numbers, the maximum possible sample Z-score is strictly bounded by `(N - 1) / sqrt(N)` (below 3.0 when N <= 10)!",
    "explanation": "A single huge 5000 spike on N=7 only reaches `z ≈ +2.27`, hiding completely under `|z| > 3`!",
    "hint": "Use Modified Z-score (MAD) or IQR on small N.",
    "level": "Basic",
    "codeExample": "# max |z| <= (N-1)/sqrt(N)"
  },
  {
    "id": 2,
    "question": "What is the Masking Effect in outlier detection?",
    "shortAnswer": "When multiple clustered or extreme outliers drag Mean and Std Dev upward so drastically that anomalies appear inside `±3σ`.",
    "explanation": "Breaks Z-score pipelines whenever data isn't pre-cleaned.",
    "hint": "Extreme values hide behind inflated σ.",
    "level": "Basic",
    "codeExample": "# Masked -> use Median & MAD"
  },
  {
    "id": 3,
    "question": "What is the Modified Z-Score (`M_i`) formula and standard threshold?",
    "shortAnswer": "`M_i = 0.6745 * (x_i - Median) / MAD`, flagging observations where `|M_i| > 3.5`.",
    "explanation": "Because Median and MAD tolerate up to 50% tail corruption, spikes cannot inflate the denominator.",
    "hint": "Robust alternative to (x-μ)/σ.",
    "level": "Basic",
    "codeExample": "mad = np.median(np.abs(x - np.median(x)))"
  },
  {
    "id": 4,
    "question": "What causes `MAD = 0` in Modified Z-Score calculations?",
    "shortAnswer": "When >50% of values in the column tie at the exact same constant (e.g., 60% zero transactions).",
    "explanation": "Replace `MAD == 0` fallback with `1.253 * MeanAD` before computing `M_i`.",
    "hint": "Zero MAD triggers divide-by-zero.",
    "level": "Basic",
    "codeExample": "# Fallback to MeanAD if MAD == 0"
  },
  {
    "id": 5,
    "question": "Differentiate Point, Contextual, and Collective Anomalies.",
    "shortAnswer": "Point = isolated rare extreme (`₹50L laptop`); Contextual = normal value in wrong context (`38°C in Dec Kolkata`); Collective = abnormal consecutive pattern (flat sensor for 4 hrs).",
    "explanation": "Time-series anomalies are frequently contextual or collective.",
    "hint": "Individual vs context vs sequence.",
    "level": "Basic",
    "codeExample": "# Check timestamp/context before flagging"
  },
  {
    "id": 6,
    "question": "What is a Multivariate / Bivariate Outlier?",
    "shortAnswer": "A record whose individual column values stay completely normal (`Area=850`, `Price=₹1.8Cr`), yet their combination violates domain correlation.",
    "explanation": "Detected via Scatter plots, Residual analysis, Isolation Forest, or Mahalanobis Distance.",
    "hint": "1D fences miss multi-column conflicts.",
    "level": "Basic",
    "codeExample": "IsolationForest(contamination=0.02).fit_predict(X)"
  },
  {
    "id": 7,
    "question": "When should an outlier NEVER be deleted from a dataset?",
    "shortAnswer": "When it represents valid high-impact rare reality — such as credit card fraud, equipment failure, VIP spenders, or hospital emergency peaks.",
    "explanation": "Deleting genuine tail events destroys recall on the very cases you want predicted.",
    "hint": "Audit validity before removal.",
    "level": "Basic",
    "codeExample": "# Fraud / Medical anomalies = Signal!"
  },
  {
    "id": 8,
    "question": "How does Isolation Forest detect multi-dimensional unusual observations?",
    "shortAnswer": "Repeatedly picks a random feature and random split threshold; isolated anomalous points separate near the tree root in far fewer splits than dense normal points.",
    "explanation": "Scales cleanly across tabular features without needing Euclidean distance.",
    "hint": "Shorter average path length = outlier.",
    "level": "Basic",
    "codeExample": "from sklearn.ensemble import IsolationForest"
  },
  {
    "id": 9,
    "question": "What is Swamping vs Masking in anomaly detection?",
    "shortAnswer": "Masking misses true outliers (false negatives); Swamping wrongly flags innocent normal points as anomalies (false positives).",
    "explanation": "Applying Tukey 1.5*IQR to naturally skewed revenue logs swamps top legitimate buyers.",
    "hint": "False Negatives vs False Positives.",
    "level": "Basic",
    "codeExample": "# Swamping = normal points falsely flagged"
  },
  {
    "id": 10,
    "question": "Why inspect Tukey fences AFTER `np.log1p(x)` on right-skewed positive features?",
    "shortAnswer": "Log compression symmetrizes heavy right tails so extreme upper values aren't wrongly swamped as broken errors.",
    "explanation": "Reveals true exponential anomalies above log-normal expectation.",
    "hint": "Log first, then apply IQR fences.",
    "level": "Intermediate",
    "codeExample": "iqr_outliers(np.log1p(df['price']))"
  },
  {
    "id": 11,
    "question": "How does Winsorization (capping) handle confirmed extreme numerical spikes?",
    "shortAnswer": "Replaces values above e.g. 99th percentile with the exact 99th percentile value rather than dropping the entire row.",
    "explanation": "Preserves row counts while bounding linear/distance distortion.",
    "hint": "Cap instead of delete.",
    "level": "Intermediate",
    "codeExample": "df[col] = df[col].clip(lower=p01, upper=p99)"
  },
  {
    "id": 12,
    "question": "Why add a binary `is_outlier_or_capped` feature before Winsorizing?",
    "shortAnswer": "Preserves a flag letting tree or linear models still know which accounts experienced extreme spikes.",
    "explanation": "Retains signal while stabilizing continuous magnitude.",
    "hint": "Flag + Cap preserves info.",
    "level": "Intermediate",
    "codeExample": "df['high_amt_flag'] = (df['amt'] > p99).astype(int)"
  },
  {
    "id": 13,
    "question": "How do Linear Regression, KNN, and Decision Trees differ in sensitivity to input X outliers?",
    "shortAnswer": "Linear Regression & KNN distance explode under extreme X leverage; Decision Trees isolate extreme values in a single edge leaf without distorting inner splits!",
    "explanation": "Tree splits only depend on rank order thresholds.",
    "hint": "Trees resist input X spikes best.",
    "level": "Intermediate",
    "codeExample": "# Linear/KNN hurt worst; Trees tolerate X spikes"
  },
  {
    "id": 14,
    "question": "Wait — how do Decision Trees / MSE Regression react to TARGET `y` outliers?",
    "shortAnswer": "Minimizing Squared Error (`MSE`) penalizes large `y` errors quadratically — pulling even Random Forests/GBDT leaves heavily toward extreme `y` values! Switching to `MAE`/Huber helps.",
    "explanation": "Don't confuse input X robustness with target y sensitivity.",
    "hint": "L1/Huber loss resists y outliers.",
    "level": "Intermediate",
    "codeExample": "# HuberRegressor / L1 loss for y spikes"
  },
  {
    "id": 15,
    "question": "How does Cook's Distance measure Influential Observations in regression?",
    "shortAnswer": "Quantifies how much ALL fitted predictions change when observation `i` is removed from the model.",
    "explanation": "Observations with `D_i > 4 / N` deserve manual data audit.",
    "hint": "Measures actual slope/prediction impact.",
    "level": "Intermediate",
    "codeExample": "# OLSResults.get_influence().cooks_distance"
  },
  {
    "id": 16,
    "question": "How can you spot disguised anomalies inside categorical columns?",
    "shortAnswer": "Check rare categories (`freq == 1`), unexpected capitalization/typos, leading whitespace, or numeric strings inside text columns.",
    "explanation": "Text frequency audits catch categorical anomalies effortlessly.",
    "hint": "Inspect rare categories & regex match.",
    "level": "Intermediate",
    "codeExample": "df['city'].value_counts().tail(10)"
  },
  {
    "id": 17,
    "question": "Why use `Local Outlier Factor (LOF)` when clusters have uneven densities?",
    "shortAnswer": "Global distance thresholds fail if Cluster A is tight and Cluster B is spread; LOF compares a point's local density strictly against its `k` nearest neighbors.",
    "explanation": "Ideal for multi-density spatial/customer clusters.",
    "hint": "Local density ratio vs neighbors.",
    "level": "Intermediate",
    "codeExample": "from sklearn.neighbors import LocalOutlierFactor"
  },
  {
    "id": 18,
    "question": "What silent danger happens if you remove outliers BEFORE train-test splitting?",
    "shortAnswer": "If future real-world inference inputs still arrive with extreme values, evaluating only on pre-cleaned test data hides real production failures!",
    "explanation": "Keep natural real-world anomalies inside test validation splits (only clean genuine schema bugs uniformly).",
    "hint": "Never sanitize rare reality out of test.",
    "level": "Intermediate",
    "codeExample": "# Keep true extremes in test evaluation"
  },
  {
    "id": 19,
    "question": "How do duplicate exact extreme rows break `1.5*IQR` rules?",
    "shortAnswer": "If 26% identical corrupted rows (`999`) enter the data, Q3 becomes `999` and `IQR` collapses or stretches abnormally!",
    "explanation": "Always deduplicate rows BEFORE running percentile outlier checks.",
    "hint": "Deduplicate before IQR quantiles.",
    "level": "Advanced",
    "codeExample": "df = df.drop_duplicates()"
  },
  {
    "id": 20,
    "question": "In time series sensors, how can a simple Rolling Median filter flag momentary glitch spikes?",
    "shortAnswer": "Comparing each point `x_t` against `rolling(window=7).median()` flags single-tick impossible jumps immediately.",
    "explanation": "Rolling mean gets dragged by spikes; rolling median stays immune.",
    "hint": "Temporal local median baseline.",
    "level": "Advanced",
    "codeExample": "(df['val'] - df['val'].rolling(7).median()).abs() > thresh"
  },
  {
    "id": 21,
    "question": "Why avoid replacing detected corrupted outliers with `0`?",
    "shortAnswer": "Replacing invalid `age = 240` with `0` creates a new impossible outlier (`age = 0`) that drags down averages!",
    "explanation": "Replace corrupted values with `NaN` so proper imputer rules handle them later.",
    "hint": "Corrupted -> NaN, never arbitrary 0.",
    "level": "Advanced",
    "codeExample": "df.loc[df['age'] > 110, 'age'] = np.nan"
  },
  {
    "id": 22,
    "question": "How does HuberScaler / QuantileTransformer handle heavy multi-outliers cleanly?",
    "shortAnswer": "`QuantileTransformer(output_distribution='normal')` maps every rank quantile smoothly onto a Gaussian curve, taming extreme gaps cleanly.",
    "explanation": "Preserves monotonic rank while removing distance spikes.",
    "hint": "Non-linear quantile mapping.",
    "level": "Advanced",
    "codeExample": "QuantileTransformer(output_distribution='normal')"
  },
  {
    "id": 23,
    "question": "How do you check whether an unusual row is simply a Unit Entry Mistake?",
    "shortAnswer": "Compare suspicious row ratios (`Price / Area`) against group median; `₹390 / sq.ft.` vs `₹4,200 / sq.ft.` proves a missing zero (10x entry typo)!",
    "explanation": "Cross-feature domain ratios expose 10x/100x entry typos instantly.",
    "hint": "Audit domain ratio x/y.",
    "level": "Advanced",
    "codeExample": "# Check price_per_sqft across localities"
  },
  {
    "id": 24,
    "question": "What checklist should precede deleting ANY row during EDA?",
    "shortAnswer": "(1) Is it impossible? (2) Is it duplicate? (3) Is it measurement corruption vs valid rarity? (4) Record removal rule deterministically for production.",
    "explanation": "Disciplined audit avoids accidental bias.",
    "hint": "# Document every row drop reason",
    "level": "Advanced"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore student record anomaly caught by cross-checking features.",
    "shortAnswer": "Debangshu logged `Attendance = 98%`, `MockScore = 92`, yet `FinalScore = 8`. Cross-checking revealed missing digit (`8` instead of `88`), corrected via exam ledger audit!",
    "explanation": "Cross-feature consistency flags clerical typos cleanly.",
    "hint": "# Compare residuals against peer cohorts",
    "level": "Advanced"
  }
];

export default questions;
