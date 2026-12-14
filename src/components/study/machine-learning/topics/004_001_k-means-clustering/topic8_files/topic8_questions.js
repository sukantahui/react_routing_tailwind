const questions = [
  {
    "id": "km-t8-q1",
    "question": "Write the Centroid Update equation for Cluster `k`.",
    "shortAnswer": "`μ_k = (1 / |C_k|) Σ_{x_i ∈ C_k} x_i` (coordinate-wise arithmetic average).",
    "explanation": "Computes mean separately for every column `1..d`.",
    "hint": "Mean of assigned points!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q2",
    "question": "State the computational complexity of ONE full Centroid Update pass across ALL K clusters.",
    "shortAnswer": "`O(N · d)` (every observation contributes to strictly ONE cluster sum!).",
    "explanation": "Even cheaper than Assignment's `O(N·K·d)`.",
    "hint": "Linear O(N*d)!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q3",
    "question": "State Steiner's WCSS reduction identity when moving centroid `μ_old -> μ_new` across `|C|` fixed points.",
    "shortAnswer": "`WCSS_old − WCSS_new = |C| · ||μ_new − μ_old||² >= 0`.",
    "explanation": "Proves strictly positive drop whenever centroid actually moves!",
    "hint": "Cluster count × squared shift!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q4",
    "question": "Compute updated centroid for `C = [(1, 2, 3), (3, 4, 9), (5, 6, 3)]`.",
    "shortAnswer": "`(9/3, 12/3, 15/3) = (3.0, 4.0, 5.0)`.",
    "explanation": "Average X, Y, Z independently.",
    "hint": "(3, 4, 5)!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q5",
    "question": "Why does `centroid_update` divide by `|C_k|` instead of total dataset `N`?",
    "shortAnswer": "Each centroid represents the center strictly of ITS assigned subgroup `C_k`, not all `N` rows!",
    "explanation": "Dividing by N shrinks centroids falsely toward zero.",
    "hint": "Cluster size |C_k|, NOT N!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q6",
    "question": "What happens if an update step leaves `μ_new == μ_old` identically for ALL K clusters?",
    "shortAnswer": "Next Assignment step cannot switch any points—K-Means has reached exact convergence and halts cleanly!",
    "explanation": "Termination equilibrium.",
    "hint": "Zero movement -> Converged!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q7",
    "question": "How does `tol` inside `sklearn.cluster.KMeans(tol=1e-4)` act as a stopping trigger during updates?",
    "shortAnswer": "Halts early once Frobenius norm of centroid shift `||μ_new − μ_old||²` drops smaller than `tol`.",
    "explanation": "Saves tiny sub-pixel micro-iterations on continuous floats.",
    "hint": "Shift below `tol` stops loop!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q8",
    "question": "If a cluster holds `1` single outlier point `(90, 90)`, what happens on Centroid Update?",
    "shortAnswer": "Updated centroid snaps straight onto `(90, 90)` giving zero intra-cluster shift on next step.",
    "explanation": "Singleton owns its center.",
    "hint": "1-point mean equals itself!",
    "level": "Basic",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q9",
    "question": "How does `MiniBatchKMeans` execute updates without scanning all `N` points?",
    "shortAnswer": "Maintains running per-cluster counters `v_k` and nudges `μ_k` smoothly toward each mini-batch mean using shrinking step `η = batch_size / v_k`.",
    "explanation": "Converges cleanly in streaming memory.",
    "hint": "Running count weighted update!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q10",
    "question": "Verify what happens if someone mistakenly updates centroids using Coordinate **Medians** with Euclidean Assignment.",
    "shortAnswer": "Becomes inconsistent objective (`L2 assign` vs `L1 update`)—can cycle endlessly on tiny edge ties! Pair Mean with Squared L2, Median with L1.",
    "explanation": "Both E and M steps must optimize the SAME objective function!",
    "hint": "Match Mean <-> L2²; Median <-> L1!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q11",
    "question": "Compute exact WCSS drop when moving a `12`-point cluster centroid by Euclidean shift `3.0` units.",
    "shortAnswer": "`12 × 3² = 12 × 9 = 108.0` exact WCSS reduction!",
    "explanation": "Steiner Parallel Axis Law.",
    "hint": "12 * 9 = 108.",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q12",
    "question": "What exception or bug hits custom Python update code if Cluster 2 became empty during Assignment (`|C_2| = 0`)?",
    "shortAnswer": "`ZeroDivisionError` (`0 / 0` mean)! Always guard `if members:` and relocate empty centroids onto the farthest worst-error point.",
    "explanation": "Standard defensive engineering check.",
    "hint": "Guard `len(members) == 0`!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q13",
    "question": "Does updating centroids EVER assign a point to a new cluster right inside Step 8?",
    "shortAnswer": "NO! Labels `c(i)` stay frozen during Update; only centroid coordinates `μ_k` move. Point re-assignments wait until next Iteration's Step 7!",
    "explanation": "Clean separation of E-step and M-step.",
    "hint": "Update moves centers only; Assign changes labels next!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q14",
    "question": "Wait — why COULD moving `μ_k` cause points to flip next iteration even though WCSS just dropped cleanly?",
    "shortAnswer": "Because moving `μ_k` toward its members shifted the perpendicular Voronoi border between `μ_k` and neighbors—pulling new points across during next Assignment!",
    "explanation": "Drives iterative refinement step-by-step.",
    "hint": "Center shifts move Voronoi walls!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q15",
    "question": "Why is batch Centroid Update completely immune to dataset row shuffling?",
    "shortAnswer": "Addition `Σ x_i` commutes regardless of row ordering.",
    "explanation": "Repeatable deterministic update.",
    "hint": "Sum commutes!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q16",
    "question": "Suppose binary gender `{0, 1}` appeared after encoding inside a cluster containing `3` ones and `1` zero. What does updated centroid coordinate `0.75` mean?",
    "shortAnswer": "Cluster is `75%` category `1` and `25%` category `0`!",
    "explanation": "Clean proportion interpretation.",
    "hint": "0/1 average = fraction of 1s!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q17",
    "question": "Check: What happens to `cluster_centers_` precision when working with float16 vs float64 on huge datasets?",
    "shortAnswer": "Summing millions of floats in float16 loses tail precision; keep `float64` (sklearn default) for accurate centroid accumulation!",
    "explanation": "Avoid float16 summation underflow/rounding.",
    "hint": "Use float64 sums!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q18",
    "question": "If a cluster's members shift `[ (1,2), (3,4) ] -> mean (2,3)`, what is the sum of signed vector residuals `Σ(x_i - μ)`?",
    "shortAnswer": "`(-1,-1) + (+1,+1) = (0, 0)` identically!",
    "explanation": "Center of mass force equilibrium check.",
    "hint": "Deviations around Mean ALWAYS sum to zero!",
    "level": "Intermediate",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q19",
    "question": "Wait — use that residual sum check! If `Σ(x_i - μ)` prints `!= 0`, what happened?",
    "shortAnswer": "Your updated centroid mean has an arithmetic mistake—catch immediately!",
    "explanation": "Instant zero-sum verification.",
    "hint": "Residuals sum strictly to 0!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q20",
    "question": "How does `sample_weight` inside `KMeans.fit(X, sample_weight=w)` alter Centroid Update?",
    "shortAnswer": "Computes weighted arithmetic mean `Σ w_i x_i / Σ w_i` (allowing e.g. population or transaction-volume weighted store centers!).",
    "explanation": "Built-in sklearn feature!",
    "hint": "Weighted average centroid!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q21",
    "question": "Name a real retail application of `sample_weight` inside K-Means Centroid Updates.",
    "shortAnswer": "Placing 3 warehouses centered weighted by each town's **monthly parcel volume** instead of unweighted map dots!",
    "explanation": "Heavy towns pull warehouses closer automatically.",
    "hint": "Weight centers by demand volume!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q22",
    "question": "In Python NumPy, compute new centroid for label `k` in 1 crisp vectorized expression.",
    "shortAnswer": "`X[labels == k].mean(axis=0)`!",
    "explanation": "`axis=0` averages cleanly vertically across cluster rows.",
    "hint": "Boolean mask + `.mean(axis=0)`!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q23",
    "question": "What triggers `X[labels == k].mean(axis=0)` returning `[NaN, NaN]` in NumPy?",
    "shortAnswer": "Empty cluster (`np.sum(labels == k) == 0`)! Guard before calling `.mean()`.",
    "explanation": "Verify `np.any(labels == k)` first.",
    "hint": "Empty cluster warning!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q24",
    "question": "True or False: After updating centroids to exact means, `inertia` is STILL guaranteed lower or equal than before.",
    "shortAnswer": "True — proven by Steiner identity `Δ = Σ |C_k| · ||Δμ_k||² >= 0`.",
    "explanation": "Monotonic guarantee holds strictly.",
    "hint": "Always `<=`!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  },
  {
    "id": "km-t8-q25",
    "question": "Link Topic 8 smoothly to Topic 9 (`Iteration and convergence`).",
    "shortAnswer": "Alternating Topic 7 (`Assign`) and Topic 8 (`Update`) repeats iteratively until WCSS stops dropping and centroids settle cleanly at equilibrium—examined deeply in Topic 9!",
    "explanation": "Next: convergence behavior, local traps & stopping criteria.",
    "hint": "Next: Convergence Mechanics!",
    "level": "Advanced",
    "codeExample": "# Topic 8"
  }
];

export default questions;
