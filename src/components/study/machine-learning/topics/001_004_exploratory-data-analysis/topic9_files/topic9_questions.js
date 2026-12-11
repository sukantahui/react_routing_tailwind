/**
 * Topic 9: Bar chart
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What is the primary distinction between a Bar Chart and a Histogram?",
    "shortAnswer": "Bar charts compare discrete categories separated by spaces; Histograms show continuous numeric intervals touching with no spaces.",
    "explanation": "Bar categories can be freely sorted; Histogram bin order cannot.",
    "hint": "Discrete gaps vs touching intervals.",
    "level": "Basic",
    "codeExample": "sns.countplot(data=df, y='campus')"
  },
  {
    "id": 2,
    "question": "Why is the Zero-Baseline Rule mandatory for Bar Charts?",
    "shortAnswer": "Human perception equates bar length directly to quantity ratio; omitting zero artificially magnifies minor gaps.",
    "explanation": "Always inspect `ylim(0, ...)` before publishing.",
    "hint": "Length encodes magnitude from 0.",
    "level": "Basic",
    "codeExample": "ax.set_ylim(0, max_v * 1.15)"
  },
  {
    "id": 3,
    "question": "When should you choose a Horizontal Bar Chart (`barh`) over a Vertical one?",
    "shortAnswer": "Whenever category names are long strings (e.g., localities, course names) or there are more than ~6–8 categories.",
    "explanation": "Eliminates awkward vertical or 45-degree text cramping.",
    "hint": "Clean horizontal label readability.",
    "level": "Basic",
    "codeExample": "plt.barh(names, counts)"
  },
  {
    "id": 4,
    "question": "What is the difference between Seaborn `countplot` and `barplot`?",
    "shortAnswer": "`countplot` plots raw row counts per category; `barplot` computes an estimator (mean by default) of a numeric column per category.",
    "explanation": "Use `estimator=np.median` on `barplot` for skewed Rupee metrics!",
    "hint": "Counts vs numeric aggregations.",
    "level": "Basic",
    "codeExample": "sns.barplot(data=df, x='city', y='price', estimator=np.median)"
  },
  {
    "id": 5,
    "question": "How should nominal categories vs ordinal categories be ordered on a Bar Chart?",
    "shortAnswer": "Nominal categories sort descending by value (Pareto); ordinal categories preserve natural rank (`Low -> Medium -> High` or `Jan -> Dec`).",
    "explanation": "Preserves semantic flow where order matters.",
    "hint": "Sort nominal by height; keep ordinal order.",
    "level": "Basic",
    "codeExample": "order=df['city'].value_counts().index"
  },
  {
    "id": 6,
    "question": "How do you prevent clutter when a categorical column has 50 rare levels?",
    "shortAnswer": "Keep only the Top 8–10 most frequent levels and aggregate all tiny tail categories into a single `'Other'` bar.",
    "explanation": "Focuses attention on high-impact categories cleanly.",
    "hint": "Top-K + Other bucket.",
    "level": "Basic",
    "codeExample": "# Keep top 10 + Other"
  },
  {
    "id": 7,
    "question": "Why can Mean Bar Charts (`barplot`) be dangerously misleading on skewed subgroups?",
    "shortAnswer": "A bar chart hides internal variance, bimodality, and outliers inside a flat rectangular height ('dynamite plot fallacy').",
    "explanation": "Replace or supplement aggregated bars with Box Plots or Violin Plots.",
    "hint": "Same mean bar can hide wildly different spreads.",
    "level": "Basic",
    "codeExample": "# Prefer Box/Violin plots for full subgroup spread"
  },
  {
    "id": 8,
    "question": "When use a Grouped Bar Chart vs a Stacked Bar Chart?",
    "shortAnswer": "Grouped compares subgroup heights side-by-side against 0; Stacked shows grand totals plus composition (though middle segments float without 0 anchor).",
    "explanation": "Never put >4 hue groups inside one grouped bar cluster.",
    "hint": "Grouped = direct comparison; Stacked = part-to-whole total.",
    "level": "Basic",
    "codeExample": "sns.countplot(data=df, x='campus', hue='placed')"
  },
  {
    "id": 9,
    "question": "What is a 100% Stacked Bar Chart used for?",
    "shortAnswer": "Standardizes every category bar to 100% height so relative class proportions can be compared across unequal group counts.",
    "explanation": "Ideal for comparing `Pass %` vs `Fail %` across differently sized campuses.",
    "hint": "Proportions only (loses absolute N).",
    "level": "Basic",
    "codeExample": "pd.crosstab(x, y, normalize='index').plot(kind='bar', stacked=True)"
  },
  {
    "id": 10,
    "question": "How do you add crisp value annotations above each Matplotlib bar?",
    "shortAnswer": "Call `ax.bar_label(ax.containers[0], padding=3)` in modern Matplotlib (>=3.4).",
    "explanation": "Improves precision without forcing readers to eyeball grid ticks.",
    "hint": "Direct numeric label on bar top.",
    "level": "Intermediate",
    "codeExample": "for c in ax.containers: ax.bar_label(c, fmt='%.0f')"
  },
  {
    "id": 11,
    "question": "What do the vertical black whiskers on Seaborn `barplot` represent by default?",
    "shortAnswer": "95% confidence interval (`errorbar=('ci', 95)`) around the estimated group mean (computed via bootstrapping).",
    "explanation": "Wide bars signal small subgroup N or huge variance.",
    "hint": "Uncertainty interval around group mean.",
    "level": "Intermediate",
    "codeExample": "sns.barplot(..., errorbar='sd')"
  },
  {
    "id": 12,
    "question": "Why does Bar Width remain uniform across all categories?",
    "shortAnswer": "Bar charts encode magnitude strictly via bar height/length — varying bar width introduces deceptive 2D area bias.",
    "explanation": "Keep constant `width=0.6`–`0.8`.",
    "hint": "Equal width prevents area illusion.",
    "level": "Intermediate",
    "codeExample": "plt.bar(cats, vals, width=0.65)"
  },
  {
    "id": 13,
    "question": "How can color highlighting improve categorical Bar Charts?",
    "shortAnswer": "Paint all baseline bars muted slate gray and color only the focal category (e.g., `'Barrackpore'`) in vibrant cyan or indigo.",
    "explanation": "Directs executive attention instantly without heavy rainbow overload.",
    "hint": "Pre-attentive accent highlight.",
    "level": "Intermediate",
    "codeExample": "colors = ['#38bdf8' if c=='Barrackpore' else '#475569' for c in cats]"
  },
  {
    "id": 14,
    "question": "Why avoid Pie Charts when comparing 6+ category bars?",
    "shortAnswer": "Human eyes fail to distinguish slight angular differences across >4 wedges, whereas aligned Bar Charts clarify exact gaps effortlessly.",
    "explanation": "Bars beat pies for multi-category precision.",
    "hint": "# Replace >4 slice pie with barh",
    "level": "Intermediate"
  },
  {
    "id": 15,
    "question": "What is a Diverging Bar Chart?",
    "shortAnswer": "Bars extending positively right and negatively left from a centered `0` baseline (e.g., correlation `r` with target, or YoY % profit/loss).",
    "explanation": "Instantly separates positive and negative drivers.",
    "hint": "Symmetric positive vs negative comparison.",
    "level": "Intermediate",
    "codeExample": "# Ideal for plotting target correlations"
  },
  {
    "id": 16,
    "question": "Can Bar Charts show missing values explicitly alongside categories?",
    "shortAnswer": "Yes — fill NaNs temporarily with `'Missing'` before grouping so missing share appears visually as its own bar.",
    "explanation": "Surfaces data loss immediately.",
    "hint": "Expose Missing count as explicit bar.",
    "level": "Intermediate",
    "codeExample": "df['col'].fillna('Missing').value_counts().plot.bar()"
  },
  {
    "id": 17,
    "question": "What does it mean if a Grouped Bar Chart has unequal bar widths in Matplotlib?",
    "shortAnswer": "Often missing subgroup combinations (count=0) caused Matplotlib/Seaborn alignment differences unless categories are explicit `pd.Categorical`.",
    "explanation": "Convert grouping columns to explicit `Categorical` so zero-count bars stay aligned.",
    "hint": "Fix missing combinations cleanly.",
    "level": "Intermediate",
    "codeExample": "# Use pd.Categorical for consistent groups"
  },
  {
    "id": 18,
    "question": "How does a Pareto Chart combine Bar Chart and Line Chart?",
    "shortAnswer": "Draws sorted descending bars plus a secondary cumulative percentage curve (`0%–100%`) marking the 80/20 threshold.",
    "explanation": "Helps defect triage and category pruning.",
    "hint": "Bars (counts) + Line (cumulative %).",
    "level": "Intermediate",
    "codeExample": "# Vital few vs trivial many"
  },
  {
    "id": 19,
    "question": "Why check absolute counts `N` when viewing a 100% Stacked Bar?",
    "shortAnswer": "A campus with only `N = 2` students shows a 100% full-height bar just like a campus with `N = 500` students.",
    "explanation": "Always display `(n=...)` inside labels when plotting normalized bars.",
    "hint": "Small N causes extreme 0%/100% bars.",
    "level": "Advanced",
    "codeExample": "# Annotate N per category"
  },
  {
    "id": 20,
    "question": "When plotting time months (`Jan..Dec`), should you sort by value height?",
    "shortAnswer": "No! Temporal/ordinal axes must preserve chronological sequence (`Jan -> Feb -> ... -> Dec`) to reveal seasonality.",
    "explanation": "Never break natural chronological order.",
    "hint": "# Keep Jan..Dec fixed order",
    "level": "Advanced"
  },
  {
    "id": 21,
    "question": "How do you wrap long text labels cleanly in Python bar charts?",
    "shortAnswer": "Wrap labels across 2 lines using `textwrap.fill(lbl, 15)` or switch directly to horizontal `barh`.",
    "explanation": "Keeps typography horizontal and legible.",
    "hint": "Readable horizontal text beats 90° vertical rotation.",
    "level": "Advanced",
    "codeExample": "# Prefer barh over 90° vertical text"
  },
  {
    "id": 22,
    "question": "What is `Lollipop Chart` as a high data-ink alternative to dense Bar Charts?",
    "shortAnswer": "Replaces thick rectangular bars with a thin line stem capped by a circle dot (`ax.stem` / `hlines + scatter`).",
    "explanation": "Eliminates heavy visual ink saturation across 15+ categories.",
    "hint": "Minimal ink bar alternative.",
    "level": "Advanced",
    "codeExample": "# Thin stem + marker dot"
  },
  {
    "id": 23,
    "question": "Should you plot negative and positive bars using the same solid color?",
    "shortAnswer": "Better to distinguish negative losses vs positive gains with clear semantic contrast (e.g. coral vs emerald).",
    "explanation": "Immediate polarity cues reduce reading effort.",
    "hint": "# Color-code polarity cleanly",
    "level": "Advanced"
  },
  {
    "id": 24,
    "question": "What happens if you pass unsorted raw IDs `[101, 102, 500]` directly to `plt.bar(x, y)`?",
    "shortAnswer": "Matplotlib treats `x` numerically and leaves huge empty gaps between `102` and `500` unless cast to `str`!",
    "explanation": "Cast numeric category IDs to strings before calling `plt.bar`.",
    "hint": "Strings prevent giant numeric gaps.",
    "level": "Advanced",
    "codeExample": "plt.bar([str(i) for i in ids], counts)"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore academy example using a Grouped Bar Chart.",
    "shortAnswer": "Comparing Pass Rates across Java, Python, and DSA cohorts split by Morning vs Evening batches exposes evening fatigue immediately.",
    "explanation": "Subgroup hue reveals actionable scheduling insight.",
    "hint": "# Course x Batch comparison",
    "level": "Advanced"
  }
];

export default questions;
