const questions = [
  {
    "id": "km-t7-q1",
    "question": "Define the K-Means Assignment step mathematically.",
    "shortAnswer": "`c(i) = argmin_k ||x_i − μ_k||²` for every point `i = 1..N` while holding centroids `μ_1..μ_K` fixed.",
    "explanation": "Hard Expectation step.",
    "hint": "Nearest fixed centroid wins!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q2",
    "question": "Why does `||x − μ||²` produce identical assignments to Euclidean distance `||x − μ||`?",
    "shortAnswer": "`√()` is strictly monotonic increasing on positive distances, preserving `argmin` identically.",
    "explanation": "Avoids costly square roots.",
    "hint": "Monotonic preservation!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q3",
    "question": "Describe the geometric boundary separating two assigned clusters `A` and `B`.",
    "shortAnswer": "A flat linear hyperplane (`perpendicular bisector` in 2D) bisecting the segment joining `μ_A` and `μ_B`.",
    "explanation": "Creates convex Voronoi polygons.",
    "hint": "Midpoint perpendicular bisector!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q4",
    "question": "Why do `batch` assignments freeze ALL centroids until all N rows pick clusters?",
    "shortAnswer": "Guarantees deterministic result completely independent of training row ordering.",
    "explanation": "Row-permutation invariant.",
    "hint": "Freeze centroids throughout full pass!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q5",
    "question": "Prove in 1 sentence why the Assignment step can never increase WCSS.",
    "shortAnswer": "Switching point `x_i` only happens when `d²_new < d²_old`, so every individual squared distance stays same or drops!",
    "explanation": "Monotonic energy decline.",
    "hint": "Point-wise minimum <= old distance!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q6",
    "question": "What happens at an exact tie (`d²(x, μ_0) == d²(x, μ_1)`)?",
    "shortAnswer": "`argmin` assigns deterministically to the smaller index (`Cluster 0`).",
    "explanation": "Consistent deterministic tie-break.",
    "hint": "Lowest index wins ties!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q7",
    "question": "Assign `P(7, 3)` between `μ_0=(2, 2)` and `μ_1=(8, 4)`.",
    "shortAnswer": "`d_0² = 25 + 1 = 26`; `d_1² = 1 + 1 = 2` -> Cluster `1` (`2 < 26`).",
    "explanation": "Clearly inside Cluster 1's Voronoi zone.",
    "hint": "2 vs 26!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q8",
    "question": "What happens if NO point chooses Centroid `μ_2` (`empty cluster`)?",
    "shortAnswer": "Sklearn detects `|C_2| == 0` and relocates `μ_2` onto the point currently having maximum squared error across dataset!",
    "explanation": "Eliminates dead centroids cleanly.",
    "hint": "Relocate to worst outlier!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q9",
    "question": "Check matrix algebra shortcut: `||x − μ||² = ||x||² + ||μ||² − 2 x·μ`. Why is it faster in NumPy/PyTorch?",
    "shortAnswer": "Uses ultra-fast BLAS `X @ C.T` matrix multiply once instead of materializing an `(N, K, d)` 3D difference tensor!",
    "explanation": "Massive RAM & speed win on large data.",
    "hint": "Avoids 3D temporary arrays!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q10",
    "question": "How does **Elkan's Algorithm** (`algorithm='elkan'`) accelerate Assignment?",
    "shortAnswer": "Tracks upper/lower centroid distance bounds via Triangle Inequality (`|d(x,μ_1) - d(μ_1,μ_2)| <= d(x,μ_2)`), skipping pointless distance evaluations!",
    "explanation": "Produces exact same results faster in low-to-medium d.",
    "hint": "Triangle Inequality pruning!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q11",
    "question": "Notice: once Assignment completes and ZERO points changed cluster compared to previous iteration, what happens?",
    "shortAnswer": "Centroids won't move either -> **K-Means has converged cleanly and stops!**",
    "explanation": "Early termination trigger.",
    "hint": "Zero label swaps = converged!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q12",
    "question": "Can Assignment ever place one point into two clusters (`50% C0, 50% C1`) in K-Means?",
    "shortAnswer": "No — standard K-Means is strictly crisp **Hard Clustering** (`1` integer index per row); Fuzzy C-Means or GMM allows soft membership.",
    "explanation": "One winner per point.",
    "hint": "Crisp hard assignment!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q13",
    "question": "What is Big-O time of ONE complete Assignment pass?",
    "shortAnswer": "`O(N · K · d)`.",
    "explanation": "Linear in N, K, and dimension d.",
    "hint": "N points × K centroids × d coords.",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q14",
    "question": "Compare Assignment (`E-step`) vs KNN test prediction (`.predict(q)`).",
    "shortAnswer": "Same nearest-neighbor lookup—only Assignment scans **K centroids** instead of **N training samples**!",
    "explanation": "K << N makes Assignment ultra-fast.",
    "hint": "1-NN against K prototypes!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q15",
    "question": "Wait — how do you assign NEW unseen customers cleanly AFTER training K-Means?",
    "shortAnswer": "Run `scaler.transform(X_new)` then `kmeans.predict(X_new_scaled)`—literally one Assignment pass against learned frozen `cluster_centers_`!",
    "explanation": "Inference IS one Assignment step!",
    "hint": "`.predict()` = Assignment step on unseen rows!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q16",
    "question": "Verify exact Voronoi equation dividing `μ_0=(0,0)` and `μ_1=(4,0)` in 2D.",
    "shortAnswer": "`x = 2.0` vertical straight line bisecting `(0,0)` and `(4,0)` cleanly!",
    "explanation": "Points with `x < 2` -> C0; `x >= 2` -> C1.",
    "hint": "Midpoint vertical line x = 2!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q17",
    "question": "Verify Voronoi bisector dividing `μ_0=(0,0)` and `μ_1=(4,4)`.",
    "shortAnswer": "`x + y = 4` (`y = 4 - x` perpendicular diagonal bisecting segment `(0,0)-(4,4)` at midpoint `(2,2)`!).",
    "explanation": "Perpendicular slope -1 to slope +1.",
    "hint": "Midpoint (2,2), perp slope -1!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q18",
    "question": "What happens if an axis wasn't scaled (`X in [0..100000], Y in [0..10]`) during Assignment?",
    "shortAnswer": "Bisector leans nearly vertically parallel to Y, grouping completely by X regardless of huge Y differences!",
    "explanation": "Scale distortion warps Voronoi walls!",
    "hint": "Always scale axes first!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q19",
    "question": "Does Assignment change `μ_k` coordinates directly?",
    "shortAnswer": "Never! Modifying `μ_k` belongs strictly to Topic 8 (**Centroid Update Step**).",
    "explanation": "Keep E-step and M-step cleanly separated.",
    "hint": "Assignment freezes centroids; Update moves centroids!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q20",
    "question": "If `Assignment` runs in Iteration 0 directly after K-Means++ puts seeds at `(1,1)` and `(5,7)`, how many clusters are populated if all points lie near `(1,1)`?",
    "shortAnswer": "`1` cluster populated unless seeds spread cleanly—why K-Means++ is crucial!",
    "explanation": "Poor seeds risk empty Cluster 2.",
    "hint": "Good seeds keep all K populated!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q21",
    "question": "Notice: Can a point flip cluster during Assignment `Iteration 2` AFTER staying put in `Iteration 1`? Usually NO—Wait: can moving ANOTHER centroid flip a point?",
    "shortAnswer": "Actually YES! Moving `μ_2` closer to `P` during Iteration 1 Update steals `P` cleanly into `C2` on Iteration 2 Assign!",
    "explanation": "Chain cascades ripple over several iterations.",
    "hint": "Centroids moving in Step 8 reshape Step 7 Voronoi borders!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q22",
    "question": "Why does `kmeans.transform(X)` output all K distances instead of just the winning Assignment index?",
    "shortAnswer": "Gives continuous proximity features `d(x, μ_1)..d(x, μ_K)` useful for anomaly detection & downstream regression/classification!",
    "explanation": "Preserves distance nuances lost by hard label.",
    "hint": "Full `(N, K)` distance features!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q23",
    "question": "Check: Total WCSS immediately after Assignment `Iteration 0` was `42.5`. After Assignment `Iteration 1` (post Update), must it be `<= 42.5`?",
    "shortAnswer": "YES strictly `<= 42.5`! Both Update and Re-Assignment are monotonically non-increasing.",
    "explanation": "Verified invariant across all traces.",
    "hint": "Never increases!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q24",
    "question": "Can Assignment work cleanly with Cosine distance in pure Python?",
    "shortAnswer": "Yes — either pick `argmax_k cos(x_i, μ_k)` or L2-normalize both `x_i` and `μ_k` and run standard `argmin ||x - μ||²`!",
    "explanation": "Spherical K-Means.",
    "hint": "Normalize unit vectors!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "km-t7-q25",
    "question": "Link Topic 7 (Assignment Step) straight to Topic 8 (Centroid Update Step).",
    "shortAnswer": "Once Topic 7 locks down cluster memberships `C_1..C_K`, Topic 8 moves every centroid `μ_k` cleanly to the exact arithmetic center of its newly assigned points!",
    "explanation": "Second half of Lloyd's dance.",
    "hint": "Next: Update means!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  }
];

export default questions;
