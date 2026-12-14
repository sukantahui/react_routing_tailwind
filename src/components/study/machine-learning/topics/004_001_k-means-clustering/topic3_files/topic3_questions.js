const questions = [
  {
    "id": "km-t3-q1",
    "question": "List the 4 sequential stages of Lloyd's K-Means algorithm cleanly.",
    "shortAnswer": "1) Choose K & Initialize centroids; 2) Assign points to closest centroid; 3) Update centroids to cluster means; 4) Repeat 2–3 until convergence.",
    "explanation": "Core loop covered in Topics 4–9.",
    "hint": "Init -> Assign -> Update -> Repeat!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q2",
    "question": "Why can't we brute-force optimal K-Means partitions by trying every combination?",
    "shortAnswer": "Checking all `~K^N / K!` assignments is NP-Hard—exploding past `10^47` possibilities for just `N=100, K=3`!",
    "explanation": "Necessitates Lloyd's fast greedy alternation.",
    "hint": "NP-Hard combinatorial explosion!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q3",
    "question": "State Big-O time complexity of K-Means and name every variable.",
    "shortAnswer": "`O(I · K · N · d)` (`I` iterations, `K` clusters, `N` samples, `d` features).",
    "explanation": "Scales linearly in sample count N!",
    "hint": "Linear in N!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q4",
    "question": "Prove in two sentences why K-Means NEVER loops infinitely.",
    "shortAnswer": "Assignment & Update steps never increase WCSS, and only finitely many partitions (`<= K^N`) exist—strictly descending steps cannot revisit states.",
    "explanation": "Finite strictly decreasing energy stops reliably.",
    "hint": "Monotonic WCSS drop over finite partitions!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q5",
    "question": "Does Lloyd's guarantee the global minimum WCSS across ALL partitions?",
    "shortAnswer": "No — guarantees only a **local minimum**, sensitive to starting seed placements (`n_init` mitigates!).",
    "explanation": "Flat valley vs deepest canyon.",
    "hint": "Local, not guaranteed global!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q6",
    "question": "Contrast Batch K-Means (`Lloyd`) vs `MiniBatchKMeans`.",
    "shortAnswer": "Batch uses all `N` rows per iteration; MiniBatch samples small random batches `b` (`e.g. 1024`), running vastly faster on millions of rows.",
    "explanation": "Negligible WCSS loss for 10× speedup.",
    "hint": "Stochastic subsamples vs full N.",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q7",
    "question": "In sklearn's `KMeans`, what does default `algorithm='lloyd'` vs older `'elkan'` do?",
    "shortAnswer": "`lloyd` uses dense vector distances; `elkan` skips redundant checks via triangle inequality (`faster on well-separated low-d clusters`).",
    "explanation": "Both converge to exact same answer!",
    "hint": "Exact same results, triangle speedups!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q8",
    "question": "Can two points switch centroids in Iteration 2 even after Iteration 1 moved centroids smoothly?",
    "shortAnswer": "Yes — moving a centroid pulls nearby boundary border points across perpendicular Voronoi bisectors into new clusters!",
    "explanation": "Cascades stabilize over 3–15 passes.",
    "hint": "Moving centers shift borders!",
    "level": "Basic",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q9",
    "question": "Wait — what happens if a new centroid assignment leaves ZERO points inside Cluster 2 (`empty cluster`)?",
    "shortAnswer": "Rare with good init; sklearn rescues empty clusters cleanly by relocating that dead centroid onto the point currently farthest from its centroid (`highest error point`)!",
    "explanation": "Prevents zero-division NaNs cleanly.",
    "hint": "Assign farthest point to empty cluster!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q10",
    "question": "Why is setting `K = N` useless even though `WCSS` drops cleanly to `0.0`?",
    "shortAnswer": "Zero generalization/compression—every point becomes its own solo island.",
    "explanation": "Degenerate trivial optimum.",
    "hint": "1 point per cluster = zero compression!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q11",
    "question": "Can K-Means predict cluster membership on brand-new unseen test points WITHOUT refitting?",
    "shortAnswer": "Yes! `.predict(X_new)` assigns each new point directly to its nearest fixed trained `cluster_centers_`.",
    "explanation": "Instant `O(K·d)` inference post-fit!",
    "hint": "Nearest trained centroid lookup!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q12",
    "question": "Notice that `.predict(X_new)` runs in `O(K·d)`! Compare that to `KNN` `O(N·d)`.",
    "shortAnswer": "K-Means replaces all `N` training points with just `K` centroids—scoring unseen queries vastly faster than KNN!",
    "explanation": "Parametric summary advantage.",
    "hint": "K << N!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q13",
    "question": "How does `init='k-means++'` help Lloyd's loop converge faster AND better?",
    "shortAnswer": "Spreads initial seeds smartly across distant dense regions, often converging in half as many iterations toward lower WCSS.",
    "explanation": "Arthur & Vassilvitskii (2007) default.",
    "hint": "Better spread seeds = fewer iterations + better WCSS!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q14",
    "question": "What stopping criteria terminate `KMeans` inside `sklearn`?",
    "shortAnswer": "1) Centroid shift Frobenius norm falls below `tol` (`1e-4`), OR 2) Assignments match identically, OR 3) `max_iter` (`300`) reached.",
    "explanation": "Stops safely at practical precision.",
    "hint": "`tol` OR `max_iter` OR zero swaps!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q15",
    "question": "Does `KMeans` require `StandardScaler` BEFORE `.fit(X)`?",
    "shortAnswer": "Yes — distance calculations depend critically on feature scales (`₹ vs counts`).",
    "explanation": "Scale features uniformly inside Pipeline.",
    "hint": "Scale before distance!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q16",
    "question": "Why do elongated thin crescent moons fail inside standard K-Means regardless of iterations?",
    "shortAnswer": "K-Means Voronoi planes can only slice space into convex straight-sided polyhedra around means—never curved crescents!",
    "explanation": "Structural convexity limitation.",
    "hint": "Voronoi boundaries are straight flat planes!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q17",
    "question": "How do clusters behave if Cluster A has `1,000` dense points and Cluster B has `20` wide sparse points?",
    "shortAnswer": "Equal-radius Euclidean bias steals points from sparse B or splits huge A cleanly unless `GMM` flexible covariances run instead.",
    "explanation": "K-Means prefers balanced spherical variance.",
    "hint": "Bias toward equal cluster radii!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q18",
    "question": "Trace Topic 3's 7-point lab: why did `(3.5, 4.5)` end up with `(5.0, 7.0)` rather than `(1.0, 1.0)`?",
    "shortAnswer": "Distance² to `(5,7)` (`2.25+6.25 = 8.5`) beat distance² to `(1,1)` (`6.25+12.25 = 18.5`) cleanly!",
    "explanation": "Squared Euclidean comparison.",
    "hint": "8.5 < 18.5!",
    "level": "Intermediate",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q19",
    "question": "Is K-Means sensitive to outliers (`e.g., 1 extreme data typo at (999, 999)`)?",
    "shortAnswer": "Highly sensitive! Because arithmetic means pull sharply toward squared extremes—check boxplots/IQR or use K-Medoids!",
    "explanation": "Squaring amplifies outlier leverage heavily.",
    "hint": "Mean pulls toward outliers!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q20",
    "question": "In Python sklearn, which attribute stores exact iteration count before convergence?",
    "shortAnswer": "`model.n_iter_`.",
    "explanation": "Helps verify fast convergence (`< max_iter`).",
    "hint": "`n_iter_`.",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q21",
    "question": "What happens if `KMeans` converges cleanly in `n_iter_ = 3` vs hitting `max_iter = 300`?",
    "shortAnswer": "`n_iter_ = 3` proves clean well-separated stability; hitting `300` signals overlapping fuzzy data or tiny `tol` jitter.",
    "explanation": "Always audit `n_iter_ < max_iter`.",
    "hint": "Check `n_iter_`!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q22",
    "question": "Does K-Means learn supervised class boundaries?",
    "shortAnswer": "No — discovers natural density groupings without labels, though Voronoi centers act like 1-NN prototypes (`nearest centroid classifier`!).",
    "explanation": "Voronoi tessellation.",
    "hint": "Nearest prototype regions.",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q23",
    "question": "How does **Parallel / Vectorized K-Means** execute fast on modern CPUs?",
    "shortAnswer": "Assignment computes pairwise distances via fast BLAS matrix multiplication `(X - μ)²` across all rows simultaneously.",
    "explanation": "Seconds on huge datasets.",
    "hint": "Matrix BLAS vectorization.",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q24",
    "question": "When using `n_init = 10` in sklearn, how does K-Means pick which run wins?",
    "shortAnswer": "Runs 10 complete independent loops and selects the single run achieving **minimum final `inertia_` (`WCSS`)**!",
    "explanation": "Direct inertia minimization across restarts.",
    "hint": "Lowest `inertia_` wins!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  },
  {
    "id": "km-t3-q25",
    "question": "How do Topics 4 through 9 examine each piece of Topic 3 under a microscope?",
    "shortAnswer": "Topic 4 dissects Centroids, Topic 5 picks K, Topic 6 initializes seeds, Topic 7 runs Assignment, Topic 8 runs Centroid Update, and Topic 9 tracks Convergence!",
    "explanation": "Deep mastery of every internal gear.",
    "hint": "One gear per topic!",
    "level": "Advanced",
    "codeExample": "# Topic 3"
  }
];

export default questions;
