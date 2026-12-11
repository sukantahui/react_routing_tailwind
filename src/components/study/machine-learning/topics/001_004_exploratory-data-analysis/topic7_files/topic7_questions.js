/**
 * Topic 7: Basic data visualisation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is the primary purpose of Data Visualization in Machine Learning EDA?",
    "shortAnswer": "Transforming tabular records into visual patterns so distributions, correlations, subgroups, and corrupted anomalies become obvious at a glance.",
    "explanation": "Visualization accelerates hypothesis formation before feature engineering.",
    "hint": "Reveals structure missed by summary numbers.",
    "level": "Basic",
    "codeExample": "fig, ax = plt.subplots(figsize=(8, 4))"
  },
  {
    "id": 2,
    "question": "Why do Cleveland & McGill rank Position along a common scale above Area and Angle?",
    "shortAnswer": "Human eyes estimate aligned bar heights or scatter coordinates with roughly 3–5x lower error than pie angles or bubble areas.",
    "explanation": "Explains why Bar Charts consistently outperform Pie Charts.",
    "hint": "Aligned length beats angle/area.",
    "level": "Basic",
    "codeExample": "# Prefer Bar Chart over Pie Chart"
  },
  {
    "id": 3,
    "question": "Why is truncating the Y-axis on a Bar Chart considered misleading?",
    "shortAnswer": "Because a bar's physical height directly encodes total magnitude from zero; cropping below 0 visually stretches minor differences.",
    "explanation": "Starting at 95 makes 100 look five times larger than 96!",
    "hint": "Bar baselines must always anchor at 0.",
    "level": "Basic",
    "codeExample": "ax.set_ylim(bottom=0)"
  },
  {
    "id": 4,
    "question": "When is a truncated axis acceptable on a Line Chart?",
    "shortAnswer": "When showing fine relative variation over time (e.g., hourly body temperature 36.5–38.5°C) where trend slope matters more than absolute bar height.",
    "explanation": "Always announce the zoomed window clearly in the axis/title.",
    "hint": "Zoomed line charts emphasize trend changes.",
    "level": "Basic",
    "codeExample": "# OK for Line slope, BAD for Bars"
  },
  {
    "id": 5,
    "question": "What is Overplotting and how do you eliminate it?",
    "shortAnswer": "Points piling on top of each other when N > 5,000, hiding where data is truly dense.",
    "explanation": "Lower marker `alpha` (e.g., 0.1–0.3), shrink dot size `s`, or aggregate into a 2D `hexbin` heatmap.",
    "hint": "Use transparency or density bins.",
    "level": "Basic",
    "codeExample": "ax.scatter(x, y, alpha=0.2, s=12)"
  },
  {
    "id": 6,
    "question": "Why should Line Plots NEVER be used on unordered categorical variables?",
    "shortAnswer": "Connecting nominal bars like ['Barrackpore', 'Kolkata', 'Ichapur'] with lines falsely implies intermediate transition values between cities.",
    "explanation": "Use discrete Bar Charts unless the X-axis has continuous or temporal ordering.",
    "hint": "Lines imply sequence/interpolation.",
    "level": "Basic",
    "codeExample": "# Line -> ordered/time only"
  },
  {
    "id": 7,
    "question": "What is Edward Tufte's Data-Ink Ratio principle?",
    "shortAnswer": "Maximize the share of ink displaying real data while removing non-informative borders, heavy shadows, 3D tilts, and background gradients.",
    "explanation": "Cleaner graphics draw attention directly to insights.",
    "hint": "Less clutter, clearer signal.",
    "level": "Basic",
    "codeExample": "ax.spines[['top', 'right']].set_visible(False)"
  },
  {
    "id": 8,
    "question": "How do Matplotlib's Object-Oriented (`fig, ax`) and `pyplot` (`plt.`) APIs differ?",
    "shortAnswer": "`fig, ax = plt.subplots()` gives explicit control over multi-panel grids without fragile global state.",
    "explanation": "OO API scales cleanly into production scripts and dashboards.",
    "hint": "Prefer ax.* methods over plt.*.",
    "level": "Basic",
    "codeExample": "fig, axes = plt.subplots(1, 2)"
  },
  {
    "id": 9,
    "question": "Why avoid rainbow (`jet`) colormaps in scientific heatmaps?",
    "shortAnswer": "Rainbow scales create artificial brightness boundaries (yellow bands) and fail colorblind readers.",
    "explanation": "Use perceptually uniform palettes like `viridis`, `cividis`, or diverging `coolwarm` centered at zero.",
    "hint": "Viridis preserves luminance monotonicity.",
    "level": "Basic",
    "codeExample": "sns.heatmap(corr, cmap='coolwarm', center=0)"
  },
  {
    "id": 10,
    "question": "When is a Logarithmic axis (`ax.set_yscale('log')`) justified?",
    "shortAnswer": "When values span multiple orders of magnitude (e.g., property prices ₹10L to ₹10Cr or city populations).",
    "explanation": "Converts multiplicative factors into readable equal visual spacing — annotate axis clearly as log-scale!",
    "hint": "Use for multi-decade positive spans.",
    "level": "Intermediate",
    "codeExample": "ax.set_yscale('log')"
  },
  {
    "id": 11,
    "question": "What differentiates Univariate, Bivariate, and Faceted Small Multiples plots?",
    "shortAnswer": "Univariate plots 1 feature; Bivariate plots pairs; Small Multiples repeat identical axes across subgroup panels.",
    "explanation": "Faceting by city or gender exposes hidden Simpson trends without cramming 10 colors onto one axis.",
    "hint": "Grid of subgroup subplots.",
    "level": "Intermediate",
    "codeExample": "sns.FacetGrid(df, col='campus').map(sns.histplot, 'score')"
  },
  {
    "id": 12,
    "question": "Why are 3D Pie and 3D Bar Charts discouraged in technical EDA?",
    "shortAnswer": "Perspective foreshortening makes foreground slices look systematically larger than equal-value background slices.",
    "explanation": "Stick strictly to flat 2D projections.",
    "hint": "Perspective skews value estimation.",
    "level": "Intermediate",
    "codeExample": "# Avoid 3D projections on 2D screens"
  },
  {
    "id": 13,
    "question": "How does Seaborn relate to Matplotlib?",
    "shortAnswer": "Seaborn is a high-level statistical visualization wrapper built directly atop Matplotlib Figures and Axes.",
    "explanation": "Ideal for one-line histograms, box plots, violin plots, and pair plots.",
    "hint": "High-level stats wrapper over Matplotlib.",
    "level": "Intermediate",
    "codeExample": "sns.boxplot(data=df, x='city', y='salary')"
  },
  {
    "id": 14,
    "question": "What essential metadata must accompany every EDA figure?",
    "shortAnswer": "Clear descriptive title, axis variable names with exact units (`₹`, `%`, `mins`), and legible tick labels.",
    "explanation": "A figure missing units leaves stakeholders guessing whether prices are ₹ Thousands or ₹ Lakhs.",
    "hint": "Title + Labels + Units + Legend.",
    "level": "Intermediate",
    "codeExample": "ax.set_xlabel('Area (sq.ft.)'); ax.set_ylabel('Price (₹ Lakhs)')"
  },
  {
    "id": 15,
    "question": "When is a Dual Y-Axis chart risky?",
    "shortAnswer": "Matching two arbitrary left/right vertical scales can create illusory intersections or fake slope parallels.",
    "explanation": "Use stacked aligned vertical subplots sharing the same X-axis instead.",
    "hint": "Dual Y scales allow visual manipulation.",
    "level": "Intermediate",
    "codeExample": "# Prefer 2 stacked subplots sharing X"
  },
  {
    "id": 16,
    "question": "How do you visualize missingness patterns visually in tabular EDA?",
    "shortAnswer": "Missingness indicator heatmaps (`df.isna()`) or bar charts sorted by null % per column.",
    "explanation": "Exposes whether two columns always go missing together (MCAR vs MAR clues).",
    "hint": "Plot null matrix directly.",
    "level": "Intermediate",
    "codeExample": "sns.heatmap(df.isna(), cbar=False)"
  },
  {
    "id": 17,
    "question": "What is a Pair Plot (`sns.pairplot`) in multivariate EDA?",
    "shortAnswer": "An N x N grid plotting pairwise scatter plots off-diagonal and univariate histograms/KDEs on the diagonal.",
    "explanation": "Rapidly scans 4–6 numeric features for linear trends, clusters, and outliers in one view.",
    "hint": "All pairwise combinations at once.",
    "level": "Intermediate",
    "codeExample": "sns.pairplot(df[cols], hue='target')"
  },
  {
    "id": 18,
    "question": "Why export publication or printed EDA reports in SVG/PDF instead of low-res PNG?",
    "shortAnswer": "Vector graphics stay infinitely crisp at any zoom or print DPI, whereas raster PNG pixelates on zoom.",
    "explanation": "Use SVG for clean vector UI diagrams and >=300 DPI PNG for dense scatter grids.",
    "hint": "Vector scales cleanly; raster blurs.",
    "level": "Intermediate",
    "codeExample": "fig.savefig('eda_chart.svg', bbox_inches='tight')"
  },
  {
    "id": 19,
    "question": "How does Aspect Ratio (banking to 45 degrees) affect perceived slope?",
    "shortAnswer": "Stretching width flattens a steep trend; stretching height makes flat noise look dramatic.",
    "explanation": "Keep balanced aspect ratios (`figsize=(8, 5)`) when comparing growth curves.",
    "hint": "Shape of box changes apparent slope.",
    "level": "Advanced",
    "codeExample": "# Choose honest aspect proportions"
  },
  {
    "id": 20,
    "question": "When should a Violin Plot replace or supplement a Box Plot?",
    "shortAnswer": "When data might be bimodal — box plots flatten two humps into one box, while violin plots display both peaks via mirrored KDE density.",
    "explanation": "Reveals hidden multi-modal subgroups inside a single box.",
    "hint": "Box + mirrored KDE density.",
    "level": "Advanced",
    "codeExample": "sns.violinplot(data=df, x='batch', y='marks')"
  },
  {
    "id": 21,
    "question": "How do you sort bars intelligently in categorical visualizations?",
    "shortAnswer": "Sort nominal categories by descending value (Pareto priority), while keeping ordinal/time categories in natural sequence.",
    "explanation": "Alphabetical sorting hides ranking insights.",
    "hint": "Nominal -> value order; Ordinal -> semantic order.",
    "level": "Advanced",
    "codeExample": "order = df['city'].value_counts().index"
  },
  {
    "id": 22,
    "question": "What is `fig.tight_layout()` used for in Matplotlib?",
    "shortAnswer": "Automatically adjusts subplot padding so axis tick labels and titles never collide or clip at borders.",
    "explanation": "Eliminates clipped X labels when saving figures.",
    "hint": "Prevents overlapping labels.",
    "level": "Advanced",
    "codeExample": "plt.tight_layout()"
  },
  {
    "id": 23,
    "question": "Why use rotated tick labels carefully or switch to horizontal bar charts?",
    "shortAnswer": "Horizontal bar charts (`barh`) let long West Bengal locality names stay completely horizontal and legible without neck-tilting.",
    "explanation": "Cleaner readability when category names exceed 6–8 characters.",
    "hint": "Horizontal bars read effortlessly.",
    "level": "Advanced",
    "codeExample": "sns.barplot(data=df, y='locality', x='price')"
  },
  {
    "id": 24,
    "question": "How does adding regression confidence bands (`sns.regplot`) aid EDA?",
    "shortAnswer": "Shows both average linear slope AND sampling uncertainty widening near sparse extremes.",
    "explanation": "Wide shaded intervals warn against extrapolating sparse regions.",
    "hint": "Trend + uncertainty band.",
    "level": "Advanced",
    "codeExample": "sns.regplot(x='hours', y='marks', data=df)"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore student cohort scenario where a visualization immediately corrected a mistake.",
    "shortAnswer": "Plotting raw vs log marks histogram revealed 4 absent entries encoded as 0, skewing the batch report until filtered as NaN.",
    "explanation": "Plots spot boundary contamination instantly.",
    "hint": "# Visual check before reporting metrics",
    "level": "Advanced"
  }
];

export default questions;
