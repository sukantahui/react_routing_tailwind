const questions = [
  {
    "id": "km-t0-q1",
    "question": "Define Clustering and state its two simultaneous geometric goals.",
    "shortAnswer": "Partitioning unlabeled instances so within-cluster points show high similarity (cohesion) and across-cluster points show clear separation.",
    "explanation": "Tight inside, apart between.",
    "hint": "Cohesion & Separation!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q2",
    "question": "Distinguish KNN (`Segment 3`) cleanly from K-Means (`Segment 4`).",
    "shortAnswer": "KNN is Supervised (predicts known labels using K neighbors); K-Means is Unsupervised (groups unlabeled points around K centroids).",
    "explanation": "Opposite supervision paradigms despite sharing letter `'K'`.",
    "hint": "Labels present vs unlabeled!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q3",
    "question": "State the Total Sum of Squares variance identity (`TSS = WCSS + BCSS`).",
    "shortAnswer": "Total fixed variance `TSS` splits cleanly into Intra-cluster `WCSS` plus Inter-cluster `BCSS`.",
    "explanation": "Minimizing `WCSS` automatically maximizes `BCSS`!",
    "hint": "Fixed sum = Intra + Inter!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q4",
    "question": "Differentiate Hard Clustering vs Soft Clustering.",
    "shortAnswer": "Hard assigns every record strictly to 1 cluster (`K-Means`); Soft outputs membership probabilities across clusters (`GMM`).",
    "explanation": "Hard partitions are mutually exclusive.",
    "hint": "1 cluster vs fractional shares.",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q5",
    "question": "What geometric region defines a K-Means cluster boundary in 2D?",
    "shortAnswer": "Voronoi cells bounded by straight perpendicular bisectors between adjacent centroids.",
    "explanation": "Convex polygonal partitions.",
    "hint": "Voronoi diagram!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q6",
    "question": "Why are K-Means Cluster IDs `[0, 1, 2]` considered arbitrary permutations?",
    "shortAnswer": "Swapping random initialization seed can label exact same group `'2'` instead of `'0'`—only centroid profiles carry meaning!",
    "explanation": "Zero natural label order exists.",
    "hint": "IDs hold no class semantics!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q7",
    "question": "How does `Silhouette Score s(i)` score point `i`?",
    "shortAnswer": "`(b(i) − a(i)) / max(a(i), b(i))` where `a` = own-cluster distance, `b` = nearest neighboring cluster distance (`∈ [-1, +1]`).",
    "explanation": "Values near `+1` indicate tight well-separated assignment.",
    "hint": "Near +1 good, < 0 misassigned!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q8",
    "question": "What does a negative Silhouette score (`s(i) < 0`) indicate?",
    "shortAnswer": "Point `i` sits closer on average to a NEIGHBORING cluster than to members inside its assigned cluster!",
    "explanation": "Strong warning of poor K or non-spherical overlap.",
    "hint": "a(i) > b(i)!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q9",
    "question": "Why is sorting along a single column (e.g. Spend quartiles) weaker than clustering?",
    "shortAnswer": "1D quartiles slice arbitrarily without capturing 2D/multi-dimensional interactions (`High Freq + Low Basket` vs `Low Freq + High Basket`).",
    "explanation": "Multi-feature discovery reveals true behavioral personas.",
    "hint": "Multidimensional structure!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q10",
    "question": "Name two practical non-marketing applications of clustering.",
    "shortAnswer": "Image color palette quantization (`compressing RGB pixels to K colors`) and Anomaly/Outlier triage (flagging points distant from centroids).",
    "explanation": "Wide engineering applicability.",
    "hint": "Compression & Outlier detection!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q11",
    "question": "Can clustering run on datasets that lack a target column `y` completely?",
    "shortAnswer": "Yes — clustering operates strictly on input feature matrix `X` alone.",
    "explanation": "Hallmark of unsupervised learning.",
    "hint": "Only `.fit(X)` needed!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q12",
    "question": "When would DBSCAN beat K-Means clustering cleanly?",
    "shortAnswer": "When natural data forms crescents, concentric rings, arbitrary shapes, or heavy isolated noise points.",
    "explanation": "K-Means forces convex Voronoi spheres.",
    "hint": "Non-spherical densities!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q13",
    "question": "How does Hierarchical Agglomerative Clustering differ from K-Means visually?",
    "shortAnswer": "Builds a nested merge tree (**Dendrogram**) bottom-up without needing K upfront.",
    "explanation": "Cut tree at any height to inspect K.",
    "hint": "Tree dendrogram vs flat K partitions.",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q14",
    "question": "Verify what happens to `WCSS` vs `BCSS` in Topic 0 lab's `'Scrambled'` partition.",
    "shortAnswer": "`WCSS` jumped massively while `BCSS` shrank almost to zero—summing cleanly to identical `TSS`!",
    "explanation": "Total dataset spread stays constant.",
    "hint": "Check TSS = WCSS + BCSS!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q15",
    "question": "Why can't raw Accuracy evaluate clustering directly?",
    "shortAnswer": "No ground-truth `y_true` exists AND cluster IDs `{0, 1}` might swap relative to `{1, 0}`!",
    "explanation": "Even if external labels exist later, use Adjusted Rand Index (`ARI`), never plain Accuracy.",
    "hint": "Use WCSS / Silhouette (internal) or ARI (external).",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q16",
    "question": "What is Adjusted Rand Index (`ARI`) when external validation labels DO exist offline?",
    "shortAnswer": "Measures pair-agreement between discovered clusters and true tags corrected for random chance (`0 = random, 1 = identical`, immune to `[0,1]` vs `[1,0]` ID flips!).",
    "explanation": "Permutation-invariant external validator.",
    "hint": "Immune to cluster label ID swaps!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q17",
    "question": "Why is Feature Scaling critical before measuring cluster cohesion?",
    "shortAnswer": "Unscaled ₹1,00,000 Income overrides 5 StoreVisits (`1e10 vs 25`), collapsing multi-D clusters into 1D bands.",
    "explanation": "Equalizes coordinate variance before Euclidean distance.",
    "hint": "StandardScaler / MinMaxScaler first!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q18",
    "question": "Can categorical text features (`City = ['Kolkata', 'Delhi']`) enter standard K-Means directly?",
    "shortAnswer": "Not cleanly — Euclidean averages fail on arbitrary one-hot/ordinal strings; prefer **K-Modes** / **K-Prototypes** for categorical/mixed tables.",
    "explanation": "Mean of `{0, 2} = 1` has no nominal sense.",
    "hint": "K-Means expects continuous numeric metrics!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q19",
    "question": "How can K-Means pre-process unlabeled medical scans to cut doctor labeling cost by 80%?",
    "shortAnswer": "Cluster 10,000 unlabeled scans into 50 cohesive groups first, label representative centroids/borderlines, then train supervised models (`Semi-Supervised Workflow`)!",
    "explanation": "Smart hybrid labeling accelerator.",
    "hint": "Cluster first -> smart human labeling!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q20",
    "question": "What happens if every observation gets placed inside its own 1-point cluster (`K = N`)?",
    "shortAnswer": "`WCSS = 0.0` (zero cohesion error!), yet zero compression or insight was achieved!",
    "explanation": "Explains why minimizing WCSS alone always chooses `K = N`—we need the Elbow!",
    "hint": "K=N trivial overfit!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q21",
    "question": "Check: What happens at the opposite extreme (`K = 1`)?",
    "shortAnswer": "`WCSS == TSS` and `BCSS == 0.0` (one giant cluster centered at global mean).",
    "explanation": "Zero segmentation.",
    "hint": "K=1 => 1 global group!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q22",
    "question": "Does clustering always guarantee globally optimal unique groups?",
    "shortAnswer": "No — K-Means can settle into slightly different local optima depending on initial centroid seeds unless run with `K-Means++` + multiple restarts (`n_init`).",
    "explanation": "Explores global convergence topics ahead.",
    "hint": "Local minima dependency!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q23",
    "question": "How is cluster engineering useful BEFORE running linear regression on complex heterogeneous customers?",
    "shortAnswer": "Segment customers cleanly first (`K=3` personas), or add cluster distance features, capturing non-linear local behavior cleanly!",
    "explanation": "Clustering as Feature Engineering!",
    "hint": "Segment-aware downstream models!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q24",
    "question": "In Python `sklearn`, check `.fit(X)` vs `.fit_predict(X)`.",
    "shortAnswer": "`.fit(X)` learns `cluster_centers_` and `labels_`; `.fit_predict(X)` learns and returns integer cluster assignment array directly.",
    "explanation": "Notice `.fit(X)` takes zero `y` argument!",
    "hint": "Single argument `X`!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "km-t0-q25",
    "question": "How do Topics 1–4 progress logically after understanding Clustering Concept?",
    "shortAnswer": "Topic 1 frames **Unsupervised Learning** broadly, Topic 2 formalizes **Similarity & Distance**, Topic 3 outlines the full **K-Means Algorithm**, and Topic 4 details **Centroids**.",
    "explanation": "Smooth bottom-up algorithmic roadmap.",
    "hint": "Concept -> Unsupervised -> Distance -> K-Means!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  }
];

export default questions;
