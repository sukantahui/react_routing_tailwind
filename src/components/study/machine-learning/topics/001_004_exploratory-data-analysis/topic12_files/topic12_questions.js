/**
 * Topic 12: Interpreting patterns and relationships
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "What are the four structural traits to inspect in any bivariate scatter pattern?",
    "shortAnswer": "Direction (positive/negative), Form (linear/curved/clustered), Strength (tightness of scatter), and Unusual Deviations (outliers/leverage).",
    "explanation": "Gives a systematic checklist instead of vague visual guesses.",
    "hint": "D-F-S-O checklist.",
    "level": "Basic",
    "codeExample": "# Direction, Form, Strength, Outliers"
  },
  {
    "id": 2,
    "question": "What is Simpson's Paradox in Exploratory Data Analysis?",
    "shortAnswer": "A statistical reversal where a trend inside every subgroup flips upside-down when subgroups are pooled together.",
    "explanation": "Occurs when an unequal lurking confounder shifts subgroup baselines.",
    "hint": "Subgroup slopes != Aggregate slope.",
    "level": "Basic",
    "codeExample": "# Facet by group to uncover Simpson's Paradox"
  },
  {
    "id": 3,
    "question": "How do you detect Simpson's Paradox visually during EDA?",
    "shortAnswer": "Re-plot scatter points with `hue='subgroup'` or `sns.lmplot(..., hue='subgroup')` to inspect within-group regression slopes separately.",
    "explanation": "Immediately reveals parallel/offset subgroup stripes.",
    "hint": "Color and fit separate lines per group.",
    "level": "Basic",
    "codeExample": "sns.lmplot(data=df, x='hrs', y='score', hue='track')"
  },
  {
    "id": 4,
    "question": "What differentiates a Mediator variable from a Confounder variable?",
    "shortAnswer": "A Confounder (`Z`) causes both `X` and `Y` independently; a Mediator (`M`) sits on the causal pathway between `X -> M -> Y`.",
    "explanation": "Adjusting for confounders prevents spurious correlation; adjusting away mediators hides real total effect.",
    "hint": "Confounder = common cause; Mediator = middle step.",
    "level": "Basic",
    "codeExample": "# Confounder Z -> X & Z -> Y"
  },
  {
    "id": 5,
    "question": "When a scatter plot shows an exponential curve (`Y` explodes at large `X`), which feature/target fix linearizes it?",
    "shortAnswer": "Apply `np.log1p(Y)` so multiplicative exponential growth turns into a clean linear trend.",
    "explanation": "Also stabilizes variance in heteroscedastic fans.",
    "hint": "Log Y turns exponential into line.",
    "level": "Basic",
    "codeExample": "df['log_y'] = np.log1p(df['y'])"
  },
  {
    "id": 6,
    "question": "When a scatter plot rises quickly then plateaus horizontally, what does it indicate?",
    "shortAnswer": "Saturation / diminishing returns (logarithmic curve).",
    "explanation": "Engineering `log1p(X)` captures flattening slope cleanly in linear models.",
    "hint": "Rapid start then flat ceiling.",
    "level": "Basic",
    "codeExample": "df['log_x'] = np.log1p(df['x'])"
  },
  {
    "id": 7,
    "question": "What visual signature reveals a Feature Interaction (`X1 * X2`)?",
    "shortAnswer": "When subgroup trend lines on `X1 vs Y` have noticeably different slopes or cross each other (`non-parallel lines`).",
    "explanation": "Adding interaction `X1 * X2` enables linear models to bend slope per group.",
    "hint": "Crossing or diverging group slopes.",
    "level": "Basic",
    "codeExample": "df['area_x_saltlake'] = df['area'] * df['is_saltlake']"
  },
  {
    "id": 8,
    "question": "Why inspect residual plots (`y_true - y_pred` vs `X`) even after getting high `R²`?",
    "shortAnswer": "Even `R² = 0.90` can hide clean sinusoidal or quadratic curvature in residuals, revealing unmodeled non-linear structure.",
    "explanation": "Healthy residuals form pure structureless horizontal band noise around 0.",
    "hint": "Residuals expose leftover hidden patterns.",
    "level": "Basic",
    "codeExample": "sns.residplot(x='area', y='price', data=df)"
  },
  {
    "id": 9,
    "question": "What does distinct clustering into 2 or 3 isolated blobs on a scatter plot suggest?",
    "shortAnswer": "Multiple latent subpopulations (e.g. commercial vs residential properties, or distinct user personas).",
    "explanation": "Motivates clustering features, mixture models, or separate sub-models.",
    "hint": "Separated islands = latent types.",
    "level": "Basic",
    "codeExample": "# Inspect categorical traits of each blob"
  },
  {
    "id": 10,
    "question": "How do you recognize a Threshold / Step relationship visually?",
    "shortAnswer": "Flat constant level below a cutoff `X < c` followed by a sudden jump step above `X >= c`.",
    "explanation": "Tree models handle step jumps natively; linear models need indicator dummy `X >= c`.",
    "hint": "Sudden step discontinuity.",
    "level": "Intermediate",
    "codeExample": "df['above_cutoff'] = (df['x'] >= c).astype(int)"
  },
  {
    "id": 11,
    "question": "What does ecological fallacy warn about when interpreting grouped averages?",
    "shortAnswer": "Relationships seen across aggregated city/district averages do NOT automatically hold for individual people inside those cities.",
    "explanation": "Always verify trends at the individual unit level if predicting individuals.",
    "hint": "Group averages != individual truths.",
    "level": "Intermediate",
    "codeExample": "# Don't extrapolate district stats to people"
  },
  {
    "id": 12,
    "question": "How can seasonal periodicity masquerade as noise in raw cross-sectional plots?",
    "shortAnswer": "If timestamps aren't inspected, summer peak prices and winter off-peak prices blur together vertically.",
    "explanation": "Plotting by month/season separates cyclic seasonal oscillation clearly.",
    "hint": "Extract month/day-of-week first.",
    "level": "Intermediate",
    "codeExample": "sns.lineplot(data=df, x='month', y='sales')"
  },
  {
    "id": 13,
    "question": "Why is Checking `Pairwise` scatter alongside `Pearson r` essential for U-shaped features?",
    "shortAnswer": "Linear `r ≈ 0` would falsely reject a strongly predictive symmetric U-curve (e.g. engine failure at extreme low OR extreme high RPM).",
    "explanation": "U-curves gain instant signal via `x²` or Tree models.",
    "hint": "Zero linear correlation hides quadratic signal.",
    "level": "Intermediate",
    "codeExample": "# Add (x - mean)**2 feature"
  },
  {
    "id": 14,
    "question": "What does vertical striping in a continuous X vs Y scatter plot mean?",
    "shortAnswer": "X is discrete/quantized (e.g. rounded to 0.5 or integers) or imputed with a constant mean/median value!",
    "explanation": "Noticeable vertical stripe at exact `X = 50.0` exposes naive mean imputation spikes!",
    "hint": "Single-value imputation creates vertical stacks.",
    "level": "Intermediate",
    "codeExample": "# Spike stripe = naive mean fill"
  },
  {
    "id": 15,
    "question": "How does Mutual Information complement correlation heatmaps when exploring non-linear relationships?",
    "shortAnswer": "Mutual Information `I(X; Y)` detects ANY statistical dependence (linear, U-shaped, periodic, categorical) >= 0.",
    "explanation": "Ranks both linear and complex non-linear predictors cleanly.",
    "hint": "Zero iff truly independent.",
    "level": "Intermediate",
    "codeExample": "mutual_info_regression(X, y)"
  },
  {
    "id": 16,
    "question": "When two features plot in a tight diagonal straight band `X2 ≈ 2*X1`, what relationship exists?",
    "shortAnswer": "Strong collinearity / near-deterministic redundancy.",
    "explanation": "Drop one or combine via ratio/PCA to avoid unstable regression coefficients.",
    "hint": "Near-exact linear dependence.",
    "level": "Intermediate",
    "codeExample": "# Drop redundant collinear feature"
  },
  {
    "id": 17,
    "question": "How do conditional density plots distinguish Signal from Sample Size Noise?",
    "shortAnswer": "Bootstrap confidence intervals (`ci=95`) widen drastically in sparse X tails, warning analysts not to over-interpret 3 isolated dots.",
    "explanation": "Wide shadow bands mean low certainty.",
    "hint": "Trust trends inside dense intervals.",
    "level": "Intermediate",
    "codeExample": "sns.regplot(x='x', y='y', data=df)"
  },
  {
    "id": 18,
    "question": "What can sharp vertical walls or diagonal cutoffs inside a scatter cloud reveal?",
    "shortAnswer": "Deterministic algebraic bounds or hard filtering constraints (e.g., `x + y <= 100` or budget cap `spend <= credit_limit`).",
    "explanation": "Domain constraints explain rigid edges.",
    "hint": "Sharp straight cutoffs = hard rules.",
    "level": "Intermediate",
    "codeExample": "# Domain constraint wall"
  },
  {
    "id": 19,
    "question": "Why test subgroup relationships using `groupby` medians alongside scatter plots?",
    "shortAnswer": "Numeric medians confirm visual impressions across 5–10 subgroups without subjectivity.",
    "explanation": "Combine visual inspection + numeric check.",
    "hint": "Visual cue + grouped summary confirmation.",
    "level": "Advanced",
    "codeExample": "df.groupby('campus')[['hrs', 'score']].corr()"
  },
  {
    "id": 20,
    "question": "What happens when a linear trend flattens past a measurement cap (e.g. marks max 100)?",
    "shortAnswer": "Ceiling effect attenuates correlation and biases fitted slopes flatter than true underlying growth.",
    "explanation": "Inspect ceiling saturation carefully before linear extrapolation.",
    "hint": "Boundary cap clips upper slope.",
    "level": "Advanced",
    "codeExample": "# Check ceiling density at max"
  },
  {
    "id": 21,
    "question": "How does `Lowess` smoothing expose subtle structural breaks?",
    "shortAnswer": "Locally weighted regression adapts gently across X neighborhoods, bending wherever slope shifts.",
    "explanation": "Reveals piecewise slope knees cleanly.",
    "hint": "Data-driven local trend curve.",
    "level": "Advanced",
    "codeExample": "sns.regplot(x='x', y='y', data=df, lowess=True)"
  },
  {
    "id": 22,
    "question": "Why avoid fitting high-degree polynomials blindly just to chase curved scatter trends?",
    "shortAnswer": "Degree-7 polynomials oscillate wildly between points (Runge's phenomenon) and fail catastrophically when extrapolating.",
    "explanation": "Prefer simple `log`, `sqrt`, degree-2 quadratic, or piecewise splines.",
    "hint": "Keep curve complexity minimal.",
    "level": "Advanced",
    "codeExample": "# Degree 2 or log beats degree 8"
  },
  {
    "id": 23,
    "question": "How do you check whether a relationship changed over time (Concept Drift)?",
    "shortAnswer": "Compare 2024 vs 2026 scatter slopes colored by `year` — diverging slopes warn historical weights are stale!",
    "explanation": "Temporal validation prevents production decay.",
    "hint": "Check slope stability across time.",
    "level": "Advanced",
    "codeExample": "sns.lmplot(data=df, x='area', y='price', hue='year')"
  },
  {
    "id": 24,
    "question": "In multiclass classification, why inspect class-conditioned density ridges?",
    "shortAnswer": "Reveals which features shift cleanly per class vs completely overlap, predicting classifier separability before model fitting.",
    "explanation": "High overlap signals additional engineered features are needed.",
    "hint": "Class separation predicts accuracy ceiling.",
    "level": "Advanced",
    "codeExample": "sns.kdeplot(data=df, x='score', hue='grade')"
  },
  {
    "id": 25,
    "question": "Give a Barrackpore student analytics relationship showing Interaction.",
    "shortAnswer": "Attendance boost helps Beginners gain +1.8 marks/%, whereas Toppers already near 92% show diminishing +0.3 marks/% slope — clear subgroup slope difference!",
    "explanation": "Modeling tier interaction captures saturation faithfully.",
    "hint": "# Subgroup slope difference = interaction",
    "level": "Advanced"
  }
];

export default questions;
