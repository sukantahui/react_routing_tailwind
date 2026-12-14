const questions = [
  {
    "id": "km-t6-q1",
    "question": "Explain why poor centroid initialization traps K-Means inside suboptimal splits.",
    "shortAnswer": "Lloyd's moves strictly downhill locally; placing two seeds in one cluster and one between two others locks a distorted Voronoi boundary!",
    "explanation": "Multiple restarts break local valley traps.",
    "hint": "Local convergence depends on starting hills!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q2",
    "question": "State the exact 4-step **K-Means++** seed initialization procedure.",
    "shortAnswer": "1) Pick `μ_1` uniformly at random; 2) Compute `D(x_i)²` to nearest chosen seed; 3) Sample next seed with `P(x_i) = D(x_i)² / Σ D²`; 4) Repeat until K seeds chosen.",
    "explanation": "Weighted by squared distance.",
    "hint": "Uniform #1, then D² proportional!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q3",
    "question": "Suppose Seed #1 is at `(0,0)`. Point A is distance `3` (`D²=9`), Point B is distance `9` (`D²=81`). How much likelier is B chosen?",
    "shortAnswer": "`81 / 9 = 9×` more probable!",
    "explanation": "3× farther -> 9× higher probability weight.",
    "hint": "Probability scales with distance SQUARED!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q4",
    "question": "Why does `K-Means++` resist single noisy outliers better than deterministic `Maximin` (`pick max D`)?",
    "shortAnswer": "100 dense cluster points share cumulative `100 × D²` mass easily outvoting 1 isolated outlier spike probabilistically!",
    "explanation": "Group mass beats solo extreme.",
    "hint": "Sum of dense cluster D² beats 1 outlier!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q5",
    "question": "Describe **Random Partition** initialization and why it tends to converge slowly.",
    "shortAnswer": "Assigns random labels `0..K-1` across all rows first; by Law of Large Numbers, all K starting means cluster tightly right at the dataset center!",
    "explanation": "Centroids must fight slowly outward from dead center.",
    "hint": "All K starts near global mean!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q6",
    "question": "What is **Forgy** initialization in sklearn (`init='random'`)?",
    "shortAnswer": "Selects K distinct rows uniformly at random straight from dataset `X` as initial centroids.",
    "explanation": "Simple fast baseline prone to local traps if `n_init` is tiny.",
    "hint": "Pick K random data rows!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q7",
    "question": "What does `n_init=10` do cleanly inside `sklearn.cluster.KMeans`?",
    "shortAnswer": "Executes 10 complete K-Means++ runs with different random seeds and keeps the single model yielding **lowest `inertia_`**!",
    "explanation": "Balances speed with robust global coverage.",
    "hint": "Best out of 10 runs!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q8",
    "question": "What happens if you pass a manual `(K, d)` matrix `init=my_array` alongside `n_init=10` in sklearn?",
    "shortAnswer": "Sklearn prints a warning and automatically overrides `n_init=1` because explicit seeds are deterministic!",
    "explanation": "Handy when testing exact textbook initial seeds.",
    "hint": "Explicit matrix -> deterministic 1 run!",
    "level": "Basic",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q9",
    "question": "Why must `random_state` be set explicitly in production K-Means pipelines?",
    "shortAnswer": "Guarantees repeatable cluster IDs (`0, 1, 2`) and seed sequences across notebook re-runs and automated tests.",
    "explanation": "Without it, Cluster `'0'` and `'1'` flip randomly.",
    "hint": "Reproducible seed!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q10",
    "question": "What is the computational Big-O cost of running K-Means++ initialization alone?",
    "shortAnswer": "`O(K · N · d)` — comparable roughly to ONE iteration of Lloyd's loop!",
    "explanation": "Fast payoff via quicker convergence (`lower n_iter_`).",
    "hint": "Roughly 1 extra pass!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q11",
    "question": "In Topic 6 lab, why did Cluster 2 around `(10, 0)` hold `400` total `D²` vs `(20, 0)` outlier holding `400`?",
    "shortAnswer": "4 points × 100 (`400`) tied 1 extreme outlier (`400`); with 50 real cluster points (`5,000`), dense Cluster 2 wins `92.6%` of selections!",
    "explanation": "Shows exact quantitative tug between density and outlier distance.",
    "hint": "Count × D²!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q12",
    "question": "Can K-Means++ select the exact same data point twice as two centroids (`when distinct points > K`)?",
    "shortAnswer": "No! Already-selected seed has nearest distance `D(x_i) = 0`, giving selection probability `0 / Σ = 0.0` automatically!",
    "explanation": "Self-preventing duplicate seed probability.",
    "hint": "D=0 => prob 0!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q13",
    "question": "If `D(x) = 0` for every point (`all points identical!`), what happens cleanly?",
    "shortAnswer": "Returns repeated identical centroid safely (no real distinct clusters exist).",
    "explanation": "Trivial degenerate data.",
    "hint": "Zero spread!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q14",
    "question": "How does `Bisecting K-Means` (`BisectingKMeans` in sklearn) avoid bad random global starts?",
    "shortAnswer": "Starts from `K=1` and repeatedly splits the highest-SSE cluster cleanly into 2 pieces until reaching `K` clusters!",
    "explanation": "Hierarchical top-down alternative.",
    "hint": "Recursive binary splits!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q15",
    "question": "How does **Parallel K-Means||** (`Scalable K-Means++`) improve initialization on massive distributed sparks/clusters?",
    "shortAnswer": "Oversamples ~`O(K)` candidate points in only `O(log N)` MapReduce rounds before reducing down to K seeds locally!",
    "explanation": "Eliminates sequential K roundtrips on billion-row datasets.",
    "hint": "Batch oversampling for Spark/distributed ML!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q16",
    "question": "Why should features STILL be standardized before K-Means++ (`init='k-means++'`)?",
    "shortAnswer": "Unscaled `Income ₹` inflates `D²` purely along rupees, picking initial seeds only along income spread!",
    "explanation": "Distance distortion breaks init too.",
    "hint": "Scale before K-Means++!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q17",
    "question": "Notice: If `KMeans(n_clusters=3, n_init=1, init='random')` yields `inertia_ = 95`, and `n_init=10` yields `42`, which run did `n_init=1` land in?",
    "shortAnswer": "A high-error local minimum trap where initial random seeds missed natural cluster centers!",
    "explanation": "Keep `n_init >= 10`.",
    "hint": "Local trap vs cleaner optimum!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q18",
    "question": "True or False: Increasing `n_init` from `10` to `50` guarantees `inertia_` never gets *worse*.",
    "shortAnswer": "True — taking minimum across a strict superset of 50 starts can only equal or improve the minimum across 10!",
    "explanation": "Best-of-N monotonic guarantee.",
    "hint": "Min over larger set <= min over smaller set!",
    "level": "Intermediate",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q19",
    "question": "If two points are `D=2` and `D=4`, verify probability shares under `D²` if only those 2 remain.",
    "shortAnswer": "`4 / (4+16) = 20%` and `16 / 20 = 80%`.",
    "explanation": "4 + 16 = 20.",
    "hint": "2² vs 4².",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q20",
    "question": "What happens in K-Means++ if you pass `k = 1`?",
    "shortAnswer": "Picks 1 seed (`Seed #1`) uniformly—Wait: after Assignment & Update Iteration 1, every point shifts centroid directly to the **exact global mean** regardless of Seed #1!",
    "explanation": "`K = 1` ALWAYS finds exact global mean in 1 step!",
    "hint": "K=1 has zero local minima!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q21",
    "question": "How can **Hierarchical Centroids** initialize K-Means deterministically (`0` randomness!)?",
    "shortAnswer": "Run Ward Agglomerative clustering on a small subsample (`N=500`), compute K cluster means, and pass them cleanly into `KMeans(init=sub_means, n_init=1)`!",
    "explanation": "Combines Ward precision with K-Means linear speed.",
    "hint": "Ward init -> K-Means refine!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q22",
    "question": "Why didn't Topic 6 pick `D¹` linear distance weighting instead of `D²`?",
    "shortAnswer": "Theoretical `O(log K)` optimality approximation proof holds strictly under squared Euclidean `D²` weighting (`aligned cleanly with WCSS`).",
    "explanation": "Matches objective geometry.",
    "hint": "Squared distance matches squared error!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q23",
    "question": "Verify what `init='k-means++'` produces in `KMeans` when `K = 2` on `[1, 2]` vs `[100, 101]`.",
    "shortAnswer": "If Seed #1 picks `1`, Seed #2 picks from `{100, 101}` with `>99.98%` probability (`100² vs 1²` = 10,000:1 odds)!",
    "explanation": "Virtually guarantees separating the two groups.",
    "hint": "10,000 : 1 ratio!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q24",
    "question": "What happens if `n_clusters > n_samples` during initialization?",
    "shortAnswer": "Raises `ValueError` immediately before running.",
    "explanation": "Cannot draw more unique seeds than existing points.",
    "hint": "Must have K <= N!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  },
  {
    "id": "km-t6-q25",
    "question": "Link Topic 6 cleanly to Topics 7 and 8 (`Assignment` & `Centroid Update`).",
    "shortAnswer": "Once Topic 6 places initial seeds cleanly, Topic 7 **Assigns** every point to its nearest centroid, and Topic 8 **Updates** each centroid to its cluster mean!",
    "explanation": "Next two alternating steps of Lloyd's loop.",
    "hint": "Init done -> Assign & Update!",
    "level": "Advanced",
    "codeExample": "# Topic 6"
  }
];

export default questions;
