const questions = [
  {
    "id": "km-t11-q1",
    "question": "Explain the intuitive idea behind the Elbow Method for choosing K.",
    "shortAnswer": "Plot WCSS against `K=1..10` and choose the `'knee/elbow'` point where adding further clusters produces sharply diminishing reductions in inertia.",
    "explanation": "Balances model compactness vs simplicity.",
    "hint": "Look for the sharp bend!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q2",
    "question": "Why do `WCSS` drops shrink dramatically AFTER passing true cluster count `K_true`?",
    "shortAnswer": "Before `K_true`, extra centroids separate whole distinct groups; after `K_true`, new centroids merely slice homogeneous tight clusters internally.",
    "explanation": "Diminishing returns law.",
    "hint": "Merging true clusters -> big gain; splitting 1 blob -> tiny gain!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q3",
    "question": "Given `WCSS(1..5) = [300, 120, 40, 35, 31]`, compute marginal drops `d1(K)` and identify the Elbow.",
    "shortAnswer": "Drops = `[-, -180, -80, -5, -4]`: Elbow sits cleanly at **`K = 3`** (`Bend(3) = 80 - 5 = +75` vs `Bend(2) = 180 - 80 = +100`—wait check both `K=2` & `K=3` with Silhouette!).",
    "explanation": "Notice checking `80 -> 5` flattening (`16× drop`) strongly favors `K=3` (`86.7%` explained vs `60%` at `K=2`).",
    "hint": "Look where drops collapse toward flat!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q4",
    "question": "Why should your Elbow loop start at `K = 1` instead of `K = 2`?",
    "shortAnswer": "Provides baseline `WCSS(1) = TSS`, revealing how huge the `1 -> 2` jump was relative to `2 -> 3`!",
    "explanation": "Essential context for bend angle.",
    "hint": "Anchor scale at TSS!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q5",
    "question": "Why can plotting WCSS with a truncated Y-axis (`y_min = 40`) mislead beginners?",
    "shortAnswer": "Visual magnification turns mild `5`-unit drops into fake cliffs; start Y-axis cleanly from `0`!",
    "explanation": "Honest visual scale.",
    "hint": "Zero-baseline Y-axis!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q6",
    "question": "What causes a jagged upward spike `WCSS(4) > WCSS(3)` inside a student's Elbow curve?",
    "shortAnswer": "Setting `n_init=1` + `init='random'` caused `K=4` to converge into an unlucky poor local minimum trap!",
    "explanation": "Fix by setting `init='k-means++', n_init=10`.",
    "hint": "Higher n_init restores monotonic curve!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q7",
    "question": "Which metric best complements an ambiguous blurry Elbow curve?",
    "shortAnswer": "**Mean Silhouette Score (`silhouette_score`)**—peaks distinctly at best cohesion + separation instead of merely decreasing forever!",
    "explanation": "Standard dual diagnostic panel.",
    "hint": "Elbow + Silhouette together!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q8",
    "question": "Write out 2nd-difference curvature formula quantifying Elbow sharpness at `K`.",
    "shortAnswer": "`Bend(K) = WCSS(K-1) − 2·WCSS(K) + WCSS(K+1)` (`= Δ_1(K) − Δ_1(K+1)`).",
    "explanation": "Matches Topic 11 lab calculation.",
    "hint": "Drop before K minus drop after K!",
    "level": "Basic",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q9",
    "question": "What is the **Kneedle Algorithm** conceptually?",
    "shortAnswer": "Automates Elbow detection by normalizing `(K, WCSS)` into `[0,1]×[0,1]` and selecting `K` maximizing perpendicular distance away from the straight line connecting `(1,1)` and `(K_max, 0)`!",
    "explanation": "Geometric knee-finder implemented in `kneed` Python package.",
    "hint": "Furthest point from chord diagonal!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q10",
    "question": "Check `Kneedle` intuition cleanly: why normalize X and Y into `[0, 1]` before measuring perpendicular distance?",
    "shortAnswer": "Otherwise huge `WCSS = 50,000` vs tiny `K = 1..10` units skew geometric distance completely toward Y!",
    "explanation": "Scale invariance strikes even Elbow geometry!",
    "hint": "Normalize `[0,1]×[0,1]` first!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q11",
    "question": "Does the Elbow Method work on DBSCAN or Agglomerative Hierarchical clustering?",
    "shortAnswer": "Not natively—DBSCAN doesn't minimize centroid WCSS (`check k-distance knee for eps` instead!), and Hierarchical uses Dendrogram jump distances!",
    "explanation": "Specifically tied to centroid WCSS inertia.",
    "hint": "K-Means inertia heuristic (though eps uses k-dist elbow!).",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q12",
    "question": "What happens to the Elbow curve if you forget `StandardScaler()` before sweeping `K=1..8`?",
    "shortAnswer": "Finds the Elbow strictly along the **single widest-unit column** (`e.g. Salary ₹ tiers`) while ignoring all other customer habits!",
    "explanation": "Must scale BEFORE sweeping Elbow.",
    "hint": "Scale once inside loop / pipeline!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q13",
    "question": "Should you recompute `StandardScaler` separately for every `K` inside an Elbow loop?",
    "shortAnswer": "No! Fit `StandardScaler` cleanly ONCE on `X_train` and reuse the exact same `X_scaled` across `K = 1..10` so inertias compare fairly!",
    "explanation": "Identical feature coordinates across all K.",
    "hint": "Same `X_scaled` across all K!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q14",
    "question": "Notice: If `% Variance Explained` reaches `90%` at `K = 3` and `92%` at `K = 4`, why prefer `K = 3`?",
    "shortAnswer": "Gain of `+2%` variance doesn't justify splitting a natural group and maintaining extra campaign/persona complexity.",
    "explanation": "Occam's Razor parsimony.",
    "hint": "Minimal gain after knee!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q15",
    "question": "What does a completely straight diagonal line from `K=1` to `K=10` indicate on an Elbow plot?",
    "shortAnswer": "Strong warning that data lacks any meaningful multi-cluster blobs (`near-uniform distribution`)!",
    "explanation": "Zero sharp knee -> data has no distinct spherical clusters!",
    "hint": "Straight line = uniform noise / no clusters!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q16",
    "question": "In uniform 2D random noise, why does WCSS curve STILL bend smoothly downward (`1/K` decay roughly)?",
    "shortAnswer": "Even in 1D/2D uniform squares, dividing segments `1 -> 2 -> 3` cuts average squared width roughly proportional to `1/K²`—creating gentle optical curve illusions!",
    "explanation": "Why Gap Statistic (`comparing log WCSS to random null`) exists!",
    "hint": "1/K geometry bends smoothly even in uniform noise!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q17",
    "question": "How much runtime does testing `K = 1..10` cost if `N = 50,000`?",
    "shortAnswer": "Usually just a couple seconds total (or subsample / use `MiniBatchKMeans` cleanly for `N > 500k`!).",
    "explanation": "Linear scaling keeps sweeps fast.",
    "hint": "Very fast sweeps!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q18",
    "question": "Can **Silhouette Scores** and **Elbow Curves** occasionally disagree (`e.g. Silhouette picks K=2, Elbow bends at K=4`)?",
    "shortAnswer": "Yes when two tight pairs sit relatively close (`hierarchical sub-clusters`)! Inspect BOTH `K=2` macro segments and `K=4` micro personas visually!",
    "explanation": "Multi-scale cluster hierarchy is common.",
    "hint": "Check domain actionability at both scales!",
    "level": "Intermediate",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q19",
    "question": "Verify exact sklearn loop storing both `inertia_` and `silhouette_score` cleanly.",
    "shortAnswer": "Run `km = KMeans(k, n_init=10, random_state=42).fit(Xs)` for `k in range(2, 10)` appending `km.inertia_` and `silhouette_score(Xs, km.labels_)`.",
    "explanation": "Clean 4-line diagnostic check.",
    "hint": "Collect both arrays cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q20",
    "question": "When `WCSS` drops `[-155.8, -94.2, -4.3]`, calculate percentage drop comparing Step `K=3` vs Step `K=4`.",
    "shortAnswer": "Drop shrinks by `94.2 / 4.3 ≈ 21.9×` abruptly after `K=3`!",
    "explanation": "Huge quantitative confirmation of Elbow at `3`.",
    "hint": "94.2 vs 4.3!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q21",
    "question": "Why is `K = 1` Silhouette undefined inside your Elbow script?",
    "shortAnswer": "`silhouette_score` requires `>= 2` clusters; catch `if k >= 2:` before computing Silhouette!",
    "explanation": "Prevents `ValueError: Number of labels is 1` crash.",
    "hint": "Start Silhouette loop at `k=2`!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q22",
    "question": "What happens if an extreme `₹5 Crore` outlier sits inside `X` during your Elbow sweep?",
    "shortAnswer": "At `K=2`, Centroid 2 chases that single outlier immediately causing a fake gigantic drop (`K=1 -> K=2`), hiding true `K=3,4` drops among regular customers!",
    "explanation": "Always detect/remove gross outliers before Elbow sweeps!",
    "hint": "1 outlier hijacks the K=2 elbow drop!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q23",
    "question": "Fix for outlier-hijacked Elbow curves?",
    "shortAnswer": "Inspect boxplots/IQR beforehand, apply `log1p()` on skewed monetary columns, or temporarily isolate extreme `>4 SD` anomalies.",
    "explanation": "Restores crisp cluster geometry among normal data.",
    "hint": "Handle extreme outliers before running KMeans!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q24",
    "question": "True or False: Increasing `random_state` doesn't change the converged Elbow curve when `n_init = 20` on cleanly separated data.",
    "shortAnswer": "True — 20 K-Means++ restarts reliably discover exact same global WCSS per K regardless of seed.",
    "explanation": "Confirms geometric robustness.",
    "hint": "Multi-starts wash out seed luck!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  },
  {
    "id": "km-t11-q25",
    "question": "Connect Topic 11 (`Elbow Method`) cleanly forward to Topic 12 (`Cluster interpretation`).",
    "shortAnswer": "Once Topic 11 locks in `K* = 3` cleanly, Topic 12 translates raw integer cluster numbers (`0, 1, 2`) and scaled centers into **meaningful domain personas, radar profiles, and actionable business strategies**!",
    "explanation": "Turns unsupervised numbers into human decisions.",
    "hint": "K picked -> Interpret & Name Personas!",
    "level": "Advanced",
    "codeExample": "# Topic 11"
  }
];

export default questions;
