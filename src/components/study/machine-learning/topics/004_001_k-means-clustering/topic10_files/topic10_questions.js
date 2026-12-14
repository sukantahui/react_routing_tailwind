const questions = [
  {
    "id": "km-t10-q1",
    "question": "Write the exact mathematical formula for Within-Cluster Variation (`WCSS` / `Inertia`).",
    "shortAnswer": "`Σ_{k=1..K} Σ_{x_i ∈ C_k} ||x_i − μ_k||²` (sum of squared Euclidean distances to own centroid).",
    "explanation": "Measures total intra-cluster dispersion.",
    "hint": "Sum of squared distances within clusters!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q2",
    "question": "What sklearn attribute stores `WCSS` post-fit, and how does `.score(X)` relate?",
    "shortAnswer": "`km.inertia_` stores `WCSS >= 0`; `km.score(X)` returns `-WCSS <= 0`.",
    "explanation": "Negative score aligns with higher-is-better GridSearch conventions.",
    "hint": "inertia_ positive; score negative!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q3",
    "question": "Compute `WCSS` for `[1, 3]` around `2` and `[8, 10, 12]` around `10`.",
    "shortAnswer": "`((1-2)²+(3-2)²) + ((8-10)²+(10-10)²+(12-10)²) = (1+1) + (4+0+4) = 2 + 8 = 10.0`.",
    "explanation": "Do NOT forget to square deviations!",
    "hint": "2 + 8 = 10!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q4",
    "question": "State the ANOVA conservation equation connecting `TSS`, `WCSS`, and `BCSS`.",
    "shortAnswer": "`TSS = WCSS + BCSS`.",
    "explanation": "Total variance stays constant for fixed `X`; cutting WCSS lifts BCSS identically.",
    "hint": "Within + Between = Total!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q5",
    "question": "Compute `% Variance Explained` if `TSS = 400` and `WCSS = 60`.",
    "shortAnswer": "`(400 - 60) / 400 = 340 / 400 = 85.0%`.",
    "explanation": "3 centroids explain 85% of overall dataset dispersion.",
    "hint": "BCSS / TSS.",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q6",
    "question": "At `K = 1` vs `K = N` (distinct points), state exact values of `WCSS` and `BCSS`.",
    "shortAnswer": "At `K=1`: `WCSS = TSS, BCSS = 0`. At `K=N`: `WCSS = 0, BCSS = TSS`.",
    "explanation": "Boundary limits of K-Means energy.",
    "hint": "All WCSS at 1; zero WCSS at N!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q7",
    "question": "Why is `WCSS` always monotonically non-increasing as `K` rises from `1` up to `N`?",
    "shortAnswer": "Splitting any non-zero cluster adds a new center that strictly matches or reduces existing squared distances cleanly.",
    "explanation": "Cannot go up when optimal local min is found!",
    "hint": "More centers -> closer points!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q8",
    "question": "Convert `WCSS = 180` across `N = 20` points into **RMS Cluster Radius**.",
    "shortAnswer": "`√(180 / 20) = √9 = 3.0` standard distance units.",
    "explanation": "Normalizes out sample size `N` cleanly.",
    "hint": "sqrt(WCSS / N)!",
    "level": "Basic",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q9",
    "question": "Why is comparing raw `WCSS = 45` (`StandardScaler`) directly against `WCSS = 10^9` (`unscaled INR`) meaningless?",
    "shortAnswer": "Changing measurement units scales squared distances by `scale_factor²` (`10^8`×) without improving clusters!",
    "explanation": "Compare WCSS only on IDENTICALLY transformed feature matrices.",
    "hint": "Units squared skew raw inertia!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q10",
    "question": "How does `WCSS` behave when you duplicate all rows of a dataset `X` identically (`2×N`)?",
    "shortAnswer": "Centroids stay unchanged while total `WCSS` doubles cleanly (`2 × old_WCSS`), whereas `RMS Radius = √(WCSS/N)` stays invariant!",
    "explanation": "Why `WCSS/N` beats raw WCSS across unequal test sizes.",
    "hint": "WCSS scales linearly with N!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q11",
    "question": "Using 1D variance shortcut `SSE_k = m · var_k`, compute SSE for 5 points having variance `4.0`.",
    "shortAnswer": "`5 × 4.0 = 20.0`.",
    "explanation": "Population `ddof=0` variance × count = exact SSE.",
    "hint": "m * var(ddof=0)!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q12",
    "question": "Why do outliers inflate `WCSS` far faster than Manhattan error?",
    "shortAnswer": "Squaring error `(x - μ)²` multiplies a 10-SD outlier `100×` instead of `10×`—pulling means & dominating inertia.",
    "explanation": "Quadratic sensitivity to extreme points.",
    "hint": "Squaring amplifies tail extremes!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q13",
    "question": "Notice: Can Cluster 0 have `SSE_0 = 2.0` (`n=20`) while Cluster 1 has `SSE_1 = 80.0` (`n=20`) inside same WCSS `82.0`?",
    "shortAnswer": "Yes! Aggregate `WCSS` can hide one huge sloppy noisy cluster beside tight clean ones—inspect individual `SSE_k` & per-cluster radii!",
    "explanation": "Per-cluster diagnostics prevent blind aggregation.",
    "hint": "Audit each cluster SSE individually!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q14",
    "question": "What happens if `KMeans(K=3)` produces a `1`-point cluster (`singleton`) because of an isolated outlier?",
    "shortAnswer": "That singleton gets `SSE = 0.0`, wasting an entire cluster slot on 1 weird point while squeezing two real clusters together!",
    "explanation": "Detect outliers beforehand via IQR / IsolationForest.",
    "hint": "Outliers steal centroid slots!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q15",
    "question": "Verify `BCSS` formula directly: `Σ_{k=1..K} |C_k| · ||μ_k − μ_global||²`. Why multiply by `|C_k|`?",
    "shortAnswer": "Because a cluster containing `100` customers displaced by distance `d` accounts for `100` shifted points vs a `5`-point cluster!",
    "explanation": "Matches ANOVA sample-weighted variance decomposition exactly.",
    "hint": "Weighted by cluster member count `|C_k|`!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q16",
    "question": "Test that formula! 2 equal clusters of `10` points each centered at `(-3, 0)` and `(+3, 0)`, global mean `(0, 0)`. Compute `BCSS`!",
    "shortAnswer": "`10 × 3² + 10 × 3² = 90 + 90 = 180.0`!",
    "explanation": "Matches total shift squared cleanly.",
    "hint": "10*9 + 10*9!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q17",
    "question": "What happens to `WCSS` if an added dummy feature has constant `0` everywhere?",
    "shortAnswer": "Adds `0` everywhere (`WCSS` stays completely unchanged).",
    "explanation": "Constant columns add zero variance.",
    "hint": "(0-0)^2 = 0.",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q18",
    "question": "What happens to `WCSS` if you add an independent Gaussian noise feature (`mean=0, var=1`)?",
    "shortAnswer": "Every cluster absorbs extra noise `~N × 1`, lifting total `WCSS` by `~ +N` and muddying Elbow sharpness!",
    "explanation": "Prune irrelevant noise columns before clustering.",
    "hint": "Noise columns inflate WCSS floor!",
    "level": "Intermediate",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q19",
    "question": "In Python `KMeans`, how can you compute squared distance from EVERY point to its assigned centroid cleanly?",
    "shortAnswer": "`np.min(kmeans.transform(X)**2, axis=1)` (and summing that array equals `kmeans.inertia_` identically!).",
    "explanation": "Great way to spot per-point outlier distances cleanly.",
    "hint": "`transform(X)**2` -> row min -> sum == `inertia_`!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q20",
    "question": "Check `Sum of Squares`: If `TSS = 100`, `K=1` -> `WCSS=100`; `K=2` -> `WCSS=35`; `K=3` -> `WCSS=30`. Compute `BCSS` at `K=2` and marginal gain from `K=2 -> 3`.",
    "shortAnswer": "At `K=2`, `BCSS = 65` (`65%` variance explained); moving `K=2 -> 3` captures only `+5%` more (`WCSS 35 -> 30`)!",
    "explanation": "Clear Elbow at `K = 2`!",
    "hint": "100 - 35 = 65; 35 - 30 = 5!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q21",
    "question": "Does `BCSS` increase monotonically as `K` increases (`since TSS = WCSS + BCSS`)?",
    "shortAnswer": "Yes! Whenever `WCSS` decreases strictly, `BCSS = TSS − WCSS` increases by that exact same amount!",
    "explanation": "Mirror complement of WCSS.",
    "hint": "Fixed TSS -> falling WCSS means rising BCSS!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q22",
    "question": "Why does `K-Medians` NOT minimize standard `WCSS` (`L2²`) cleanly?",
    "shortAnswer": "K-Medians minimizes **WCSD (`Σ |x_i − median|` L1 sum)** rather than squared L2 variance.",
    "explanation": "Each center type matches its distance norm.",
    "hint": "L1 norm goes with Median, L2² goes with Mean!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q23",
    "question": "If `RMS Radius` of Cluster 0 is `0.4` (`Z-score units`) while Cluster 1 has `2.1`, which cluster is much tighter & homogeneous?",
    "shortAnswer": "Cluster 0 (`0.4 << 2.1`) is dramatically denser and more cohesive!",
    "explanation": "Cluster 1 likely mixes diverse fringe items or outliers.",
    "hint": "Smaller RMS radius = tighter cohesion!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q24",
    "question": "Why does WCSS naturally shift upward when feature dimension `d` increases (`say d=2 vs d=20`)?",
    "shortAnswer": "Summing squared deviations across `20` coordinates instead of `2` multiplies expected squared Euclidean distance roughly `10×` (`divide by N·d` to compare per-dimension spread!).",
    "explanation": "WCSS scales linearly with dimensionality d!",
    "hint": "Scale inertia by `N * d` across feature sets!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  },
  {
    "id": "km-t10-q25",
    "question": "Link Topic 10 (`WCSS`) directly into Topic 11 (`Elbow method`).",
    "shortAnswer": "Topic 11 sweeps `K = 1, 2, 3, ..., 10` plotting `WCSS(K)` vs `K` to pinpoint the sharp **Elbow knee** where adding more clusters stops capturing real structural variance!",
    "explanation": "Visual optimization of `WCSS(K)`.",
    "hint": "Plot WCSS vs K -> Spot the Elbow!",
    "level": "Advanced",
    "codeExample": "# Topic 10"
  }
];

export default questions;
