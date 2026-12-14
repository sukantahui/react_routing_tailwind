const questions = [
  {
    "id": "km-t2-q1",
    "question": "Write Euclidean and Squared Euclidean formulas between point `x` and centroid `μ`.",
    "shortAnswer": "`d = √Σ(x_j − μ_j)²`; `d² = Σ(x_j − μ_j)²`.",
    "explanation": "Squared form skips sqrt while matching WCSS.",
    "hint": "Sum of squared differences!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q2",
    "question": "Why can K-Means omit the square root `√` during point-to-centroid assignment?",
    "shortAnswer": "`√u` increases strictly monotonically, so `d_1² < d_2²` guarantees `d_1 < d_2` identically!",
    "explanation": "Cuts runtime and hand arithmetic cleanly.",
    "hint": "Monotonicity preserves argmin!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q3",
    "question": "Why does arithmetic Mean centroid update require Squared Euclidean rather than Manhattan L1?",
    "shortAnswer": "Derivative of `Σ(x_i - μ)²` sets to zero at the **Mean**, whereas sum of absolute errors `Σ|x_i - m|` minimizes at the **Median** (`K-Medians`)!",
    "explanation": "Mean guarantees monotonic WCSS descent under L2.",
    "hint": "Mean -> L2; Median -> L1!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q4",
    "question": "Prove how L2 row normalization turns Euclidean distance into Cosine similarity.",
    "shortAnswer": "When `||a||_2 = ||b||_2 = 1`, `||a − b||² = ||a||² + ||b||² − 2(a·b) = 2(1 − cos θ)`!",
    "explanation": "Allows sklearn `KMeans` to perform Spherical Cosine text clustering.",
    "hint": "Unit sphere identity!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q5",
    "question": "Contrast `StandardScaler` vs `Normalizer` inside sklearn clustering pipelines.",
    "shortAnswer": "`StandardScaler` standardizes **columns vertically** (`mean=0, std=1`); `Normalizer` scales **each sample row horizontally** to unit length!",
    "explanation": "Column feature balancing vs Document length invariant.",
    "hint": "Vertical cols vs Horizontal rows!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q6",
    "question": "Without scaling, what happens when clustering `MonthlySpend (₹500–₹80,000)` paired with `SupportTickets (0–5)`?",
    "shortAnswer": "`ΔSpend²` dominates `ΔTickets²` by `> 10^8×`, forcing K-Means to partition purely by Spend!",
    "explanation": "Visits/tickets become invisible noise.",
    "hint": "Largest variance axis dominates!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q7",
    "question": "Convert distance `d = 3.0` to a standard bounded similarity score `[0, 1]`.",
    "shortAnswer": "`1 / (1 + 3.0) = 0.25` (equivalently `exp(-γ·d²)` Gaussian similarity).",
    "explanation": "Decreases smoothly from 1.0 as d grows.",
    "hint": "1 / (1 + d).",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q8",
    "question": "When is **K-Medoids (`PAM`)** better than K-Means regarding outliers?",
    "shortAnswer": "Selects an actual existing data point (`medoid`) minimizing sum of arbitrary distances—strongly resistant to extreme salary outliers!",
    "explanation": "Mean shifts wildly toward outliers; medoid stays centered in dense body.",
    "hint": "Actual point medoid resists outliers!",
    "level": "Basic",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q9",
    "question": "Should you compute similarity over duplicate identical columns (`Height_cm` and `Height_m`)?",
    "shortAnswer": "No — duplicates double that dimension's squared weight inside Euclidean sum.",
    "explanation": "Skewed weighting distorts spherical balance.",
    "hint": "Drop redundant unit duplicates!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q10",
    "question": "What distance handles purely nominal category vectors `['Sunny', 'High', 'Weak']` cleanly?",
    "shortAnswer": "Hamming mismatch count paired with **K-Modes** (selecting category Modes instead of arithmetic Means).",
    "explanation": "Cannot compute Euclidean mean of `'Sunny'` and `'Rain'`.",
    "hint": "K-Modes uses Hamming + Mode!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q11",
    "question": "Compute exact squared Euclidean distance between `P(2, 5)` and `μ(6, 2)`.",
    "shortAnswer": "`(2−6)² + (5−2)² = 16 + 9 = 25` (`d = √25 = 5.0` exact Pythagorean triple!).",
    "explanation": "Clean 3-4-5 mental check.",
    "hint": "4² + 3² = 25.",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q12",
    "question": "Suppose text doc `A = (3, 4)` and longer identical-topic doc `B = (6, 8)`. Compare raw L2 distance vs Cosine distance.",
    "shortAnswer": "Raw L2 = `5.0` (looks separated by length!), whereas Cosine dissimilarity = `0.000` (identical angle θ=0°!).",
    "explanation": "Demonstrates why NLP uses unit normalization / Cosine.",
    "hint": "Notice `(6,8) = 2*(3,4)`!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q13",
    "question": "What happens if an extreme `₹50,00,000` bill sits inside an Income column scaled with `MinMaxScaler` vs `StandardScaler` vs `log1p`?",
    "shortAnswer": "`MinMaxScaler` squashes 99% of customers tightly into `[0.00, 0.02]`! Apply `log1p()` or `RobustScaler`/winsorization first!",
    "explanation": "MinMax is ultra-sensitive to single maximum outliers.",
    "hint": "One giant outlier crushes MinMax range!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q14",
    "question": "Why does Euclidean distance become less discriminating in `d = 2,000` noisy dimensions?",
    "shortAnswer": "Curse of Dimensionality: pairwise distances concentrate toward narrow equal ratios unless irrelevant dims are pruned (`PCA` / `SelectKBest`).",
    "explanation": "Run PCA before K-Means on wide continuous tables.",
    "hint": "Reduce high-d noise via PCA first!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q15",
    "question": "Can `KMeans` optimize arbitrary custom distance matrices like Edit Distance or Dynamic Time Warping?",
    "shortAnswer": "Not safely in vanilla mean-based K-Means; use `K-Medoids` (`sklearn_extra` / custom PAM) or Hierarchical Clustering instead.",
    "explanation": "Mean isn't defined on arbitrary metric spaces.",
    "hint": "Use K-Medoids / Hierarchical for custom metrics!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q16",
    "question": "Check: What is **Mahalanobis Distance** conceptually?",
    "shortAnswer": "Elliptical distance rescaled by inverse covariance matrix `Σ^{-1}`—accounting for correlated diagonal features naturally.",
    "explanation": "Standardizes correlations alongside scales.",
    "hint": "Covariance-whitened Euclidean distance!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q17",
    "question": "Wait — how do you easily make `KMeans` respect Mahalanobis structure across correlated cols?",
    "shortAnswer": "Run `PCA(whiten=True)` beforehand! Whitening transforms correlated ellipses straight into unit spheres cleanly.",
    "explanation": "Clever two-step pipeline.",
    "hint": "`PCA(whiten=True)` decorrelates & scales!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q18",
    "question": "In Python `scipy.spatial.distance.cdist(X, centroids, metric='sqeuclidean')`, what matrix shape returns?",
    "shortAnswer": "`(N, K)` matrix holding exact squared distances from all N points to all K centroids cleanly.",
    "explanation": "Vectorizes assignment step via `np.argmin(dists, axis=1)`.",
    "hint": "`(N, K)` pairwise matrix!",
    "level": "Intermediate",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q19",
    "question": "Does swapping column order (`[Income, Visits]` vs `[Visits, Income]`) change Euclidean distance?",
    "shortAnswer": "Never — addition commutes: `(Δ_1)² + (Δ_2)² == (Δ_2)² + (Δ_1)²`.",
    "explanation": "Column permutation invariant.",
    "hint": "Sum commutes!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q20",
    "question": "If `d(x, μ_1) = 4.0` and `d(x, μ_2) = 5.0`, compare their squared distances cleanly.",
    "shortAnswer": "`16` vs `25`—same ordering (`16 < 25`), saving both `√` steps!",
    "explanation": "Safe rank shortcut.",
    "hint": "Square both cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q21",
    "question": "When clustering mixed numerical + categorical columns (`Age, Salary, City`), which algorithm extends K-Means?",
    "shortAnswer": "**K-Prototypes** (combines Squared Euclidean for numerics + γ·Hamming count for categoricals).",
    "explanation": "Huang (1998) industry standard for mixed business tables.",
    "hint": "K-Means + K-Modes = K-Prototypes!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q22",
    "question": "Check `Jaccard Similarity` vs Euclidean on sparse binary clicked-tag sets (`{Python, SQL}` vs `{Python, Java}`).",
    "shortAnswer": "`|∩| / |∪| = 1 / 3 = 0.333` (`Jaccard distance = 0.667`) ignores shared zero absences!",
    "explanation": "Ideal for sparse binary sets where unclicked tags shouldn't bond people together.",
    "hint": "Ignores shared 0-0 zeros!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q23",
    "question": "Why should missing values (`NaN`) NEVER be filled with magic `-999` before K-Means distance?",
    "shortAnswer": "`-999` creates massive fake distances `(x - (-999))² ≈ 10^6`, forming fake `'missing-data clusters'`—impute cleanly with median/mean + indicator if needed!",
    "explanation": "K-Means interprets `-999` literally on metric axes.",
    "hint": "Never encode missingness as `-999` in metric spaces!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q24",
    "question": "What happens if ALL values in one column are constant (`x_j = 5` for every row)?",
    "shortAnswer": "Adds `0` to every distance; `StandardScaler` avoids `0/0` by returning `0` cleanly.",
    "explanation": "Zero-variance column carries zero grouping info.",
    "hint": "Drop constant columns!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  },
  {
    "id": "km-t2-q25",
    "question": "Link Topic 2 cleanly into Topic 3 (`K-Means algorithm`).",
    "shortAnswer": "Armed with Squared Euclidean distance on cleanly scaled features, Topic 3 executes the complete iterative **Initialize -> Assign -> Update -> Repeat until Convergence** K-Means engine!",
    "explanation": "Distance feeds straight into Expectation-Maximization loop.",
    "hint": "Next: Full K-Means Loop!",
    "level": "Advanced",
    "codeExample": "# Topic 2"
  }
];

export default questions;
