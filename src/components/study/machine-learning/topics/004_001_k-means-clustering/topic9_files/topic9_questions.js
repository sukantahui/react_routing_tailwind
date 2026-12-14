const questions = [
  {
    "id": "km-t9-q1",
    "question": "State the exact mathematical reason K-Means cannot run in an infinite loop.",
    "shortAnswer": "Both steps monotonically reduce (or hold) WCSS over finitely many partitions (`< K^N`), preventing any prior state from repeating.",
    "explanation": "Monotonic energy over finite set.",
    "hint": "Finite partitions + strictly dropping energy!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q2",
    "question": "List all three stopping triggers terminating `sklearn.cluster.KMeans`.",
    "shortAnswer": "Zero label changes, centroid shift Frobenius norm `< tol`, OR iteration counter hits `max_iter`.",
    "explanation": "Inspect `model.n_iter_` afterwards.",
    "hint": "Stable labels, `tol`, `max_iter`!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q3",
    "question": "Compare `Local Minimum` convergence vs `Global Minimum`.",
    "shortAnswer": "Lloyd's always reaches a **local minimum** (`no single assign/update helps`), not guaranteed to beat ALL global partitions without multi-starts.",
    "explanation": "Explains `n_init=10` parameter cleanly.",
    "hint": "Local != guaranteed Global!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q4",
    "question": "What happens if `n_iter_` prints `300` (`== max_iter`) right after `.fit()`?",
    "shortAnswer": "Loop hit iteration limit without meeting `tol` cleanly—often fixed by proper scaling (`StandardScaler`) or raising `max_iter` slightly.",
    "explanation": "Convergence warning signal.",
    "hint": "Check scaling + `n_iter_ < max_iter`!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q5",
    "question": "In Topic 9's monotonic descent trace, why was `WCSS(update) <= WCSS(assign)` ALWAYS true?",
    "shortAnswer": "Arithmetic mean minimizes cluster squared distances (`Steiner drop >= 0`) for fixed assignments!",
    "explanation": "Double monotonic guarantee.",
    "hint": "Mean update strictly shrinks or keeps WCSS!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q6",
    "question": "Normally, how many iterations does K-Means need on clean scaled 2D data?",
    "shortAnswer": "Typically just `4 to 20` iterations—very fast (`most gain occurs in Iters 1–3`)!",
    "explanation": "Steep early decline followed by tiny fine-tuning.",
    "hint": "~5–25 passes typically.",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q7",
    "question": "Why does unscaled elliptical data (`1000:1` axis ratio) take more iterations to converge?",
    "shortAnswer": "Narrow skewed contours make Voronoi borders crawl stepwise diagonally instead of settling quickly like spheres.",
    "explanation": "Scaling accelerates convergence too!",
    "hint": "StandardScaler speeds up convergence!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q8",
    "question": "If `wcss` jumps UP from `42.0` to `44.5` inside your from-scratch Python loop, what happened?",
    "shortAnswer": "A clear implementation bug (`e.g. computing wrong Euclidean argmin, dividing mean by N instead of |C_k|, or mixing L1 distance with Mean update!`).",
    "explanation": "Impossible mathematically in bug-free Lloyd's.",
    "hint": "Assert non-increasing WCSS!",
    "level": "Basic",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q9",
    "question": "Wait — can `MiniBatchKMeans` show tiny temporary WCSS wiggles between consecutive batches?",
    "shortAnswer": "Yes! Because each batch sees only a random `b`-row subset (`noisy stochastic gradient estimate`), unlike deterministic full-batch Lloyd's.",
    "explanation": "Smooth stochastic trade-off for big-N speed.",
    "hint": "Batch stochasticity vs full batch!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q10",
    "question": "In our Topic 9 lab (`Run A` vs `Run B`), why did Run B trap at higher WCSS permanently?",
    "shortAnswer": "Putting two seeds `(1,1)` and `(1.4,1.2)` right inside the first corner blob split it internally while `(5,5)` merged the remaining two separated clusters!",
    "explanation": "Classic seed-trap illustration.",
    "hint": "2 seeds trapped in 1 cluster!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q11",
    "question": "How does increasing `n_init` from `1` to `20` stabilize clustering against random convergence traps?",
    "shortAnswer": "Runs 20 full independent initializations and automatically selects the lowest final `inertia_`.",
    "explanation": "Eliminates lucky/unlucky single seed dependency.",
    "hint": "Keep minimum WCSS across 20 runs!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q12",
    "question": "Does K-Means converge strictly to the EXACT same centroids (`to 12 decimals`) regardless of how `X` rows are ordered?",
    "shortAnswer": "Yes for batch Lloyd given fixed identical initial seed coordinates!",
    "explanation": "Row order invariant once seeds are fixed.",
    "hint": "Batch sums commute!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q13",
    "question": "Wait — what if `init='k-means++'` picks Seed #1 using `random_state`: does shuffling `X` rows change Seed #1?",
    "shortAnswer": "Shuffling changes which row falls at index `rng.randint(0, N)`, potentially altering random seed choices—though `n_init=10` converges similarly across clean clusters.",
    "explanation": "Keep fixed `random_state` cleanly on frozen data.",
    "hint": "Row shuffling changes random sampling indices.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q14",
    "question": "What is **Worst-Case** vs **Smoothed** iteration complexity of Lloyd's K-Means?",
    "shortAnswer": "Exponential worst-case on adversarial synthetic point traps (`theoretical curiosity`), while real-world smoothed runtime stays small polynomial / nearly `O(log N)` iterations!",
    "explanation": "Why K-Means feels near-linear in practice.",
    "hint": "Blazingly fast practically despite weird synthetic worst-case.",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q15",
    "question": "Explain `tol` sensitivity: changing `tol=1e-4` to `tol=1e-8` on 100k rows does what?",
    "shortAnswer": "Forces a few extra polishing iterations checking sub-millimeter centroid drift without meaningfully changing cluster labels.",
    "explanation": "Default `1e-4` balances accuracy & speed cleanly.",
    "hint": "Tiny final polish!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q16",
    "question": "Why should students NEVER confuse K-Means Convergence with Logistic Regression Gradient Descent Convergence?",
    "shortAnswer": "Logistic Regression solves a **convex** global loss (`every seed reaches exact same global optimum w*`), whereas K-Means WCSS objective is **non-convex** (`multiple local valleys exist!`).",
    "explanation": "Crucial distinction between Segment 3 LogReg and Segment 4 K-Means!",
    "hint": "LogReg = Convex Global; K-Means = Non-Convex Local!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q17",
    "question": "Confirm that again: why IS K-Means objective `J(C, μ)` non-convex?",
    "shortAnswer": "Permuting cluster labels (`swap μ_1 <-> μ_2`) gives identical minimum WCSS across `K!` distinct symmetry basins with high-energy ridges between them!",
    "explanation": "Multiple disconnected equivalent minima + suboptimal traps.",
    "hint": "Permutation symmetries + ridges = non-convex!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q18",
    "question": "Notice: once assignments stop flipping between Iteration `t` and `t+1`, what MUST `||μ_new − μ_old||` equal?",
    "shortAnswer": "Strictly `0.0000` (`exact zero shift!`).",
    "explanation": "Identical sets have identical arithmetic means.",
    "hint": "Same members = exact same mean!",
    "level": "Intermediate",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q19",
    "question": "What sklearn setting prints live iteration-by-iteration `inertia` progress in console for debugging?",
    "shortAnswer": "`KMeans(n_clusters=3, verbose=1)`.",
    "explanation": "Displays initialization & every loop drop cleanly.",
    "hint": "`verbose=1`!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q20",
    "question": "If Iteration 0 WCSS = `250`, Iteration 1 = `90`, Iteration 2 = `22`, Iteration 3 = `22`, which iteration converged?",
    "shortAnswer": "Converged at **Iteration 3** (`zero net WCSS/label change from Iter 2`).",
    "explanation": "Clean plateau detection.",
    "hint": "Matched previous step!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q21",
    "question": "Can **Simulated Annealing** or **Genetic restarts** further reduce trapped K-Means WCSS?",
    "shortAnswer": "Yes in academic optimization—practical ML relies simply on `K-Means++` + `n_init=10..25` because it's 100× faster and sufficient.",
    "explanation": "Pragmatic industrial trade-off.",
    "hint": "Multiple K-Means++ restarts win practically!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q22",
    "question": "Why must `max_iter` NOT be set smaller than 10 on real datasets?",
    "shortAnswer": "Stops mid-way while centroids are still migrating across features—yielding half-baked sloppy boundaries!",
    "explanation": "Keep default `300` comfortably large.",
    "hint": "Let descent finish naturally!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q23",
    "question": "Verify whether setting `K = 1` ever gets trapped in a local minimum.",
    "shortAnswer": "Never! At `K = 1`, EVERY seed shifts straight to exact global dataset mean `μ_all` in exactly **1 single iteration**!",
    "explanation": "Single global valley at K=1.",
    "hint": "1 iteration -> global mean!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q24",
    "question": "What happens to `n_iter_` when `K` increases sharply toward `N`?",
    "shortAnswer": "Often converges even faster (`2–5 steps`) as small tiny pockets settle fast.",
    "explanation": "Smaller Voronoi patches stabilize locally quickly.",
    "hint": "Small local cells stabilize quick!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  },
  {
    "id": "km-t9-q25",
    "question": "Connect Topic 9 directly to Topic 10 (`Within-cluster variation / WCSS`).",
    "shortAnswer": "The scalar energy `WCSS` minimized monotonically across Topic 9 iterations is studied formally in Topic 10 alongside `BCSS` and `Silhouette`!",
    "explanation": "Turns convergence energy into evaluation tool.",
    "hint": "Next: Exact WCSS mathematics!",
    "level": "Advanced",
    "codeExample": "# Topic 9"
  }
];

export default questions;
