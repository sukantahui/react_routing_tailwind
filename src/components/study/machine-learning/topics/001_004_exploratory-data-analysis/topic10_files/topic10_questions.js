/**
 * Topic 10: Scatter plot
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What kind of variables belong on a standard Scatter Plot?",
    "shortAnswer": "Two continuous (or quantitative numeric) variables mapped onto orthogonal X and Y Cartesian axes.",
    "explanation": "Shows exact joint distribution without grouping into arbitrary bins.",
    "hint": "2 continuous numeric features.",
    "level": "Basic",
    "codeExample": "plt.scatter(df['area'], df['price'])"
  },
  {
    "id": 2,
    "question": "Why can a Scatter Plot detect a bivariate outlier that both 1D Box Plots miss?",
    "shortAnswer": "A point like `(Area=600 sq.ft., Price=₹2.5Cr)` falls inside normal univariate range of small flats and normal luxury prices individually, yet violates their joint line.",
    "explanation": "Joint coordinate distance reveals out-of-trend points.",
    "hint": "Normal singly, impossible jointly.",
    "level": "Basic",
    "codeExample": "# Check residuals from fitted scatter trend"
  },
  {
    "id": 3,
    "question": "What is Heteroscedasticity on a Scatter Plot?",
    "shortAnswer": "When vertical point spread expands like a megaphone/cone as X grows larger.",
    "explanation": "Violates constant-variance regression assumption; `log(y)` often restores even spread.",
    "hint": "Fan/cone shape spread.",
    "level": "Basic",
    "codeExample": "# Widening residuals as X grows"
  },
  {
    "id": 4,
    "question": "How does adding `hue='category'` transform a 2D Scatter Plot?",
    "shortAnswer": "Colors dots by group label, revealing clusters or opposite subgroup trends (Simpson's Paradox).",
    "explanation": "Turns 2D scatter into a powerful 3-variable diagnostic tool.",
    "hint": "Color encodes 3rd categorical feature.",
    "level": "Basic",
    "codeExample": "sns.scatterplot(data=df, x='hrs', y='score', hue='campus')"
  },
  {
    "id": 5,
    "question": "What is a Bubble Plot?",
    "shortAnswer": "A Scatter Plot that maps a 3rd numeric feature to marker area (`s` parameter) and optionally a 4th to color (`hue`).",
    "explanation": "Keep dot area proportional to value (not radius!), and limit point count to avoid heavy overlap.",
    "hint": "Scatter + size dimension.",
    "level": "Basic",
    "codeExample": "sns.scatterplot(data=df, x='x', y='y', size='pop', hue='zone')"
  },
  {
    "id": 6,
    "question": "How do you prevent Overplotting when scattering 50,000 points?",
    "shortAnswer": "Decrease dot opacity (`alpha=0.15`), shrink dot area (`s=5`), sample randomly, or plot a `hexbin` / 2D KDE density contour.",
    "explanation": "Reveals dense inner cores invisible behind solid opaque overlap.",
    "hint": "Transparency or hexbin aggregation.",
    "level": "Basic",
    "codeExample": "plt.hexbin(x, y, gridsize=30, cmap='magma')"
  },
  {
    "id": 7,
    "question": "What is Jittering and when is it needed in Scatter Plots?",
    "shortAnswer": "Adding tiny random horizontal/vertical noise (`±0.2`) so overlapping discrete integers (e.g., 1..5 rating vs score) spread into readable clouds.",
    "explanation": "Used only visually — never overwrite actual clean data!",
    "hint": "Tiny visual offset for integer collisions.",
    "level": "Basic",
    "codeExample": "sns.stripplot(x='bhk', y='price', jitter=0.25)"
  },
  {
    "id": 8,
    "question": "What does `sns.regplot` add on top of a standard Scatter Plot?",
    "shortAnswer": "Computes and overlays an Ordinary Least Squares linear (or polynomial/lowess) regression line plus 95% confidence band.",
    "explanation": "Instantly shows whether residuals curve systematically around the straight fit.",
    "hint": "Scatter + fitted trend line.",
    "level": "Basic",
    "codeExample": "sns.regplot(x='x', y='y', data=df, lowess=True)"
  },
  {
    "id": 9,
    "question": "How does a High-Leverage point differ from a plain vertical Outlier on a Scatter Plot?",
    "shortAnswer": "A high-leverage point sits far out horizontally on X, exerting disproportionate rotational torque on the regression slope.",
    "explanation": "Can single-handedly flip Pearson `r` sign.",
    "hint": "Extreme X coordinate pulls slope.",
    "level": "Basic",
    "codeExample": "# Inspect Cook's distance & far-X points"
  },
  {
    "id": 10,
    "question": "Why is `sns.pairplot` computationally expensive on 40 columns?",
    "shortAnswer": "It generates `40 × 40 = 1,600` subplots! Always slice top 5–8 selected columns (`vars=[...]`) before calling `pairplot`.",
    "explanation": "Targeted slicing keeps pair plots crisp and fast.",
    "hint": "Slice <= 8 numeric columns.",
    "level": "Intermediate",
    "codeExample": "sns.pairplot(df[['area','bhk','dist','price']], corner=True)"
  },
  {
    "id": 11,
    "question": "What does passing `corner=True` in Seaborn `pairplot` accomplish?",
    "shortAnswer": "Drops the redundant mirrored upper triangle of scatter plots, cutting visual clutter and render time nearly in half.",
    "explanation": "Clean lower-triangular presentation.",
    "hint": "Keep lower triangle only.",
    "level": "Intermediate",
    "codeExample": "sns.pairplot(df[cols], corner=True)"
  },
  {
    "id": 12,
    "question": "How can a Scatter Plot confirm cluster separability before K-Means?",
    "shortAnswer": "Visually shows distinct spatial blobs or whether clusters form elongated crescents (where DBSCAN outperforms spherical K-Means).",
    "explanation": "Guides cluster algorithm choice.",
    "hint": "Blobs vs rings vs crescents.",
    "level": "Intermediate",
    "codeExample": "# Inspect cluster geometry first"
  },
  {
    "id": 13,
    "question": "In classification EDA, how do you inspect feature separability on a 2D Scatter Plot?",
    "shortAnswer": "Plot Top-2 continuous features colored by binary target `hue='class'` to inspect linear or non-linear decision boundaries.",
    "explanation": "Clean color separation promises high classification accuracy.",
    "hint": "Color points by ground-truth label y.",
    "level": "Intermediate",
    "codeExample": "sns.scatterplot(x='f1', y='f2', hue='target', data=df)"
  },
  {
    "id": 14,
    "question": "What does a completely circular random cloud on a Scatter Plot mean?",
    "shortAnswer": "Weak or zero association between X and Y (`r ≈ 0`), suggesting X contributes little standalone linear signal for Y.",
    "explanation": "Still check interactions with a 3rd feature before discarding.",
    "hint": "No directional structure.",
    "level": "Intermediate",
    "codeExample": "# Random round cloud -> near-zero r"
  },
  {
    "id": 15,
    "question": "How can you detect duplicate coordinates stacked identically at one pixel?",
    "shortAnswer": "Even low `alpha=0.2` renders darkest where 20 identical dots stack on the exact same pixel.",
    "explanation": "Combining `alpha` + summary duplicate checks exposes rounded/repeated entries.",
    "hint": "Dark overlapping dots show stacking.",
    "level": "Intermediate",
    "codeExample": "# Check df[['x','y']].duplicated().sum()"
  },
  {
    "id": 16,
    "question": "Why shouldn't you map too many (>6) categories onto `hue` colors in a Scatter Plot?",
    "shortAnswer": "Human eyes struggle to track >6 distinct hues reliably; aggregate rare groups or use `FacetGrid` subplots instead.",
    "explanation": "Subplots beat rainbow dot soup.",
    "hint": "Limit hue to <= 5-6 categories.",
    "level": "Intermediate",
    "codeExample": "sns.relplot(x='x', y='y', col='region', data=df)"
  },
  {
    "id": 17,
    "question": "What does a horizontal striped banding pattern on a Scatter Plot indicate?",
    "shortAnswer": "Y values are discrete, quantized, or rounded to fixed steps (e.g., 5-mark rounding intervals).",
    "explanation": "Immediately reveals quantization granularity in targets.",
    "hint": "Horizontal stripes = discrete Y steps.",
    "level": "Intermediate",
    "codeExample": "# Discrete Y shows parallel rows"
  },
  {
    "id": 18,
    "question": "How does `loess=True` in `regplot` improve scatter exploration?",
    "shortAnswer": "Fits a flexible local smooth curve rather than a rigid straight line, letting curvature jump out visually.",
    "explanation": "Catches subtle parabolic or saturation bends.",
    "hint": "Local non-parametric smooth fit.",
    "level": "Intermediate",
    "codeExample": "sns.regplot(x='x', y='y', data=df, lowess=True)"
  },
  {
    "id": 19,
    "question": "In Residuals vs Predicted scatter diagnostics, what indicates a healthy linear fit?",
    "shortAnswer": "A flat, random cloud evenly scattered around the horizontal zero line with no curvature or funnel shape.",
    "explanation": "U-curves mean missing non-linear features; cones mean heteroscedasticity.",
    "hint": "Random zero-centered cloud.",
    "level": "Advanced",
    "codeExample": "sns.residplot(x=y_pred, y=y_true - y_pred)"
  },
  {
    "id": 20,
    "question": "Can Scatter Plots compare actual vs predicted model outputs?",
    "shortAnswer": "Yes — plotting `y_true` vs `y_pred` alongside the 45-degree diagonal `y = x` directly highlights over-prediction and under-prediction bands.",
    "explanation": "Points tightly hugging `y = x` prove strong regression calibration.",
    "hint": "Plot y_true vs y_pred + diagonal y=x.",
    "level": "Advanced",
    "codeExample": "plt.plot([lo, hi], [lo, hi], 'r--')"
  },
  {
    "id": 21,
    "question": "Why place Predictor `X` on the horizontal axis and Target `Y` on the vertical axis by convention?",
    "shortAnswer": "Matches mathematical convention `y = f(x)` so slopes read naturally as change in target per unit predictor.",
    "explanation": "Standardized orientation speeds peer code review.",
    "hint": "Independent X horizontal; Dependent Y vertical.",
    "level": "Advanced",
    "codeExample": "# X=predictor, Y=target"
  },
  {
    "id": 22,
    "question": "What happens if X contains `inf` or extreme `1e9` outliers during auto-scaling?",
    "shortAnswer": "Axes zoom out to `1e9`, compressing every genuine point onto a single vertical margin line on the left.",
    "explanation": "Filter/clip infinities before plotting scatter.",
    "hint": "Extreme spikes flatten all other points.",
    "level": "Advanced",
    "codeExample": "df.replace([np.inf, -np.inf], np.nan)"
  },
  {
    "id": 23,
    "question": "How do joint plots (`sns.jointplot`) enrich Scatter Plots?",
    "shortAnswer": "Pairs the central `(X, Y)` scatter plot with marginal 1D histograms/KDEs for `X` (top) and `Y` (right).",
    "explanation": "Gives univariate and bivariate views simultaneously in one compact figure.",
    "hint": "Scatter + marginal X/Y histograms.",
    "level": "Advanced",
    "codeExample": "sns.jointplot(data=df, x='area', y='price', kind='scatter')"
  },
  {
    "id": 24,
    "question": "Why use marker shape (`style=`) alongside color (`hue=`) for presentations?",
    "shortAnswer": "Dual-encoding color + shape ensures figures remain readable even for colorblind viewers or black-and-white printouts.",
    "explanation": "Accessible visual design best practice.",
    "hint": "Color + shape dual encoding.",
    "level": "Advanced",
    "codeExample": "sns.scatterplot(x='x', y='y', hue='grp', style='grp')"
  },
  {
    "id": 25,
    "question": "Give a West Bengal agriculture/commerce scatter scenario.",
    "shortAnswer": "Plotting Store Footfall vs Daily Revenue across Ichapur vs Salt Lake colored by `hue='zone'` showed Salt Lake earned double per visitor.",
    "explanation": "Revealed higher average basket size per zone.",
    "hint": "# Zone hue separates revenue slopes",
    "level": "Advanced"
  }
];

export default questions;
