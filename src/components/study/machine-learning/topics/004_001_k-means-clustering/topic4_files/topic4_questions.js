const questions = [
  {
    "id": "km-t4-q1",
    "question": "Define a K-Means Centroid precisely.",
    "shortAnswer": "A virtual `d`-dimensional vector equal to the coordinate-wise arithmetic mean of all points assigned to Cluster `k`.",
    "explanation": "Center of mass balancing squared distances.",
    "hint": "Mean of cluster members!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q2",
    "question": "Prove via calculus why the arithmetic mean is used in Centroid updates rather than median or mode.",
    "shortAnswer": "Taking derivative `d/dμ Σ(x_i − μ)² = 0` yields `-2 Σ(x_i - μ) = 0 => μ = (1/n) Σ x_i` uniquely minimizing SSE.",
    "explanation": "Mean guarantees WCSS reduction under Squared Euclidean metric.",
    "hint": "Derivative hits zero strictly at Mean!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q3",
    "question": "Must a K-Means centroid belong to the original dataset `X`?",
    "shortAnswer": "No! It is a virtual computed average (`e.g. Avg Visits = 4.33`)—whereas `K-Medoids` strictly forces actual rows.",
    "explanation": "Centroid != Medoid!",
    "hint": "Virtual float vs real point!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q4",
    "question": "What shape is `kmeans.cluster_centers_` in Scikit-learn?",
    "shortAnswer": "2D NumPy float matrix of shape `(n_clusters, n_features)` = `(K, d)`.",
    "explanation": "Row `k` stores the prototype vector of Cluster `k`.",
    "hint": "K rows × d features!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q5",
    "question": "Suppose `StandardScaler()` scaled columns before `KMeans`. How do you decode `cluster_centers_` back into real Rupees/Marks?",
    "shortAnswer": "Call `scaler.inverse_transform(kmeans.cluster_centers_)` cleanly.",
    "explanation": "Translates Z-scores back to domain units.",
    "hint": "`inverse_transform` on the fitted scaler!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q6",
    "question": "Compute exact centroid of points `(2, 8, 10), (4, 4, 12), (6, 6, 8)`.",
    "shortAnswer": "`((2+4+6)/3, (8+4+6)/3, (10+12+8)/3) = (4.0, 6.0, 10.0)`.",
    "explanation": "Average X, Y, and Z independently.",
    "hint": "12/3, 18/3, 30/3!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q7",
    "question": "How does ONE extreme typo `(999, 999)` affect Cluster `k`'s centroid of 9 normal points around `(5, 5)`?",
    "shortAnswer": "Yanks centroid drastically from `(5, 5)` straight out to `(104.4, 104.4)`—destroying cluster cohesion!",
    "explanation": "Mean has zero outlier resistance.",
    "hint": "(45 + 999) / 10 = 104.4!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q8",
    "question": "In a hollow donut/ring dataset, where does the ring's centroid fall geometrically?",
    "shortAnswer": "Right inside the empty hole at center `(0, 0)`, representing zero real data points!",
    "explanation": "Illustrates convex centroid blind spot on non-convex shapes.",
    "hint": "Falls inside the hole!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q9",
    "question": "What happens in K-Means if a cluster becomes temporarily empty (`0` members)?",
    "shortAnswer": "Mean `0/0` is undefined; sklearn rescues by resetting the centroid onto the sample with maximum squared error!",
    "explanation": "Zero-division safety handler.",
    "hint": "Relocates onto worst-fit point!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q10",
    "question": "Distinguish Centroid (K-Means) from **Prototype / Representative** (K-Medoids).",
    "shortAnswer": "K-Means picks virtual continuous mean; K-Medoids picks the actual real sample minimizing intra-cluster dissimilarity.",
    "explanation": "Medoids allow custom distances & nominal categories too.",
    "hint": "Mean vs Actual Medoid!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q11",
    "question": "If a cluster has `[2, 4, 6]` and an empty dummy coordinate `0` everywhere, what is that coordinate's centroid?",
    "shortAnswer": "`0.0`.",
    "explanation": "Mean of zeros is zero.",
    "hint": "Constant zero stays zero.",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q12",
    "question": "When predicting a brand-new point `q` using `.predict([q])`, what does K-Means compare `q` against?",
    "shortAnswer": "Computes distances ONLY from `q` to the `K` stored centroids in `cluster_centers_` (`O(K·d)`)—zero training rows needed!",
    "explanation": "Fast parametric-like inference.",
    "hint": "K centroids only!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q13",
    "question": "Can arithmetic centroids ever make sense for binary one-hot attributes (`0` and `1`)?",
    "shortAnswer": "Yes! Mean of `[1, 1, 0, 1]` = `0.75`, nicely interpretable as `75%` of members inside Cluster `k` exhibiting that binary trait!",
    "explanation": "Binary averages read cleanly as proportions!",
    "hint": "Binary mean = percentage prevalence!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q14",
    "question": "Compare binary centroid interpretation vs multi-level nominal encoding (`Red=0, Blue=1, Green=2`).",
    "shortAnswer": "Binary `0/1` average reads clearly as `'75% Yes'`, whereas `{0,1,2}` mean `1.0` falsely blends Red and Green into Blue!",
    "explanation": "Use One-Hot (carefully) or K-Modes on multi-level nominal columns.",
    "hint": "0/1 means = % frequency; 0/1/2 means = nonsense!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q15",
    "question": "Wait — how do you compute how tightly members cluster around Centroid `μ_k`?",
    "shortAnswer": "Sum of squared distances `SSE_k = Σ_{x ∈ C_k} ||x − μ_k||²` (or RMS radius `√(SSE_k / |C_k|)`).",
    "explanation": "Cluster contribution to WCSS.",
    "hint": "Per-cluster SSE!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q16",
    "question": "Notice: If Cluster 1 has `20` points and Cluster 2 has `1` outlier point (`singleton`), what is Cluster 2's Centroid and SSE?",
    "shortAnswer": "Centroid equals that exact singleton point `x`, giving `SSE_2 = 0.0`!",
    "explanation": "Watch out for fake zero-SSE singleton outlier clusters!",
    "hint": "1 point -> center = itself -> SSE = 0!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q17",
    "question": "In our Topic 4 lab, why did `(4.0, 4.0)` yield smaller SSE than `(4.0, 6.0)` (which WAS a real point)?",
    "shortAnswer": "Because arithmetic mean uniquely minimizes squared deviations over ALL points in ℝ² (`24.0` vs `36.0`)!",
    "explanation": "Medoid `(4.0, 6.0)` incurs higher SSE than optimal virtual mean.",
    "hint": "Virtual mean beats any single point!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q18",
    "question": "What happens if `KMeans` runs on `PCA`-compressed `(PC1, PC2)` components—how do we interpret centroids in original columns?",
    "shortAnswer": "Invert BOTH in reverse pipeline order: `scaler.inverse_transform(pca.inverse_transform(km.cluster_centers_))`!",
    "explanation": "Recovers approximate human-unit feature profiles cleanly.",
    "hint": "Reverse transform step by step!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q19",
    "question": "How does **Online / Streaming K-Means** update a centroid when 1 new point `x_new` arrives into cluster `k` of count `n_k`?",
    "shortAnswer": "`μ_k ← μ_k + (1 / (n_k + 1)) · (x_new − μ_k)` and increment `n_k += 1`!",
    "explanation": "Exact incremental running mean update without storing historic points.",
    "hint": "Learning rate `1 / (n_k + 1)`!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q20",
    "question": "True or False: Two clusters with different member counts (`n_1 = 50, n_2 = 10`) share equal boundary distance bisector.",
    "shortAnswer": "Yes — standard K-Means splits exactly halfway between `μ_1` and `μ_2` regardless of cluster size (`unlike GMM priors`).",
    "explanation": "Equal-radius bias!",
    "hint": "Perpendicular midpoint bisector ignores cluster population!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q21",
    "question": "Why does splitting halfway between `μ_1` and `μ_2` hurt when Cluster A is giant (`radius 5`) and Cluster B is tiny (`radius 1`)?",
    "shortAnswer": "Halfway slice (`dist 3`) steals outer edges of giant A and mislabels them into tiny Cluster B!",
    "explanation": "Classic unequal-size limitation of crisp K-Means.",
    "hint": "GMM covariance handles asymmetric spreads better!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q22",
    "question": "Verify `SSE` for 1D points `[2, 4, 6]` around mean `4`.",
    "shortAnswer": "`(2-4)² + (4-4)² + (6-4)² = 4 + 0 + 4 = 8.0`.",
    "explanation": "Check perturbation `3`: `1+1+9 = 11 > 8`.",
    "hint": "Mean=4 -> 8.0 min!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q23",
    "question": "In image color quantization (`R, G, B`), what does each Centroid represent visually?",
    "shortAnswer": "One of the K chosen palette colors minimizing total RGB pixel color error!",
    "explanation": "Pixel swaps to its nearest palette centroid color.",
    "hint": "Quantized palette color!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q24",
    "question": "When can centroid drift help detect Concept Drift in customer segments month-over-month?",
    "shortAnswer": "Re-computing monthly cluster centers reveals whether `'High-Spend'` shifted from `₹12k` up to `₹18k` over time.",
    "explanation": "Tracks shifting behavioral baselines.",
    "hint": "Compare centers across months!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "km-t4-q25",
    "question": "Connect Topic 4 (Centroids) to Topic 5 (`Choosing the number of clusters K`).",
    "shortAnswer": "Every centroid creates one region; choosing TOO FEW `K` mixes distinct personas into sloppy averages, while TOO MANY `K` creates empty/redundant micro-centroids!",
    "explanation": "Finding optimal K balances simplicity and cohesion.",
    "hint": "How many centroids K?",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  }
];

export default questions;
