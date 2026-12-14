const questions = [
  {
    "id": "km-t18-q1",
    "question": "In Euclidean K-Means assignment, do we minimize `d` or `d^2`?",
    "shortAnswer": "Identical! Minimizing `d^2` gives the exact same closest centroid without square roots.",
    "explanation": "Squaring preserves strictly positive order.",
    "hint": "Skip the root sign.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q2",
    "question": "Find updated centroid for `(2,4), (4,2), (6,4), (4,6)`.",
    "shortAnswer": "`(4.0, 4.0)`.",
    "explanation": "`(2+4+6+4)/4 = 4`, `(4+2+4+6)/4 = 4`.",
    "hint": "Average x, average y.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q3",
    "question": "Compute `WCSS` if `C1={(1,1),(1,3)}` and `C2={(5,1),(5,3)}`.",
    "shortAnswer": "`4.0` (`2.0` within `C1` around `(1,2)` + `2.0` within `C2` around `(5,2)`).",
    "explanation": "Each point sits distance `1` from vertical center -> `4 × 1^2 = 4`.",
    "hint": "Four points at distance `1`.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q4",
    "question": "Compute `TSS` on `{ (1,1),(1,3),(5,1),(5,3) }` (`global mean = (3,2)`).",
    "shortAnswer": "`20.0` (`4 × (2^2 + 1^2) = 4 × 5 = 20`).",
    "explanation": "Each corner sits `(±2, ±1)` from `(3,2)`.",
    "hint": "`4 × (4 + 1)`.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q5",
    "question": "Verify `BCSS` on `C1 (size 2, center (1,2))` and `C2 (size 2, center (5,2))`.",
    "shortAnswer": "`2 × 2^2 + 2 × 2^2 = 8 + 8 = 16.0`!",
    "explanation": "And `WCSS(4) + BCSS(16) = 20 = TSS`!",
    "hint": "Multiply by cluster size!",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q6",
    "question": "Why does skipping `|C_k|` size weighting inside BCSS fail the TSS identity?",
    "shortAnswer": "Two centroids of unequal size carry unequal sample weight toward total variance.",
    "explanation": "Large clusters contribute proportionally more global deviation.",
    "hint": "Weight centers by count.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q7",
    "question": "Compute `s(i)` given `a(i) = 1.5` and `b(i) = 6.0`.",
    "shortAnswer": "`+0.750` (`4.5 / 6.0`).",
    "explanation": "Indicates strong intra-cluster match.",
    "hint": "`(b - a) / max(a,b)`.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q8",
    "question": "Compute `s(i)` given `a(i) = 4.0` and `b(i) = 3.0`.",
    "shortAnswer": "`-0.250` (`(3 - 4) / 4 = -0.25`).",
    "explanation": "Negative indicates likely wrong cluster placement!",
    "hint": "Divide by larger term `4.0`.",
    "level": "Basic",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q9",
    "question": "Why divide `a(i)` by `|C| - 1` instead of `|C|`?",
    "shortAnswer": "Distance from point `i` to itself (`0`) must be excluded from average intra distance!",
    "explanation": "Matches scikit-learn exact definition.",
    "hint": "Exclude self-pair.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q10",
    "question": "What is `s(i)` defined to be for a singleton 1-point cluster (`|C_k| = 1`)?",
    "shortAnswer": "`0.0` by convention (`a(i)` undefined without peers).",
    "explanation": "Scikit-learn assigns `0` to singletons.",
    "hint": "Cannot compare to zero peers.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q11",
    "question": "If `s(i) = 0.0` (exact tie `a(i) == b(i)`), where does the point lie?",
    "shortAnswer": "Equidistant on the borderline between two neighboring clusters.",
    "explanation": "Ambiguous overlap boundary.",
    "hint": "Boundary line.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q12",
    "question": "What equals `KMeans(n_clusters=1).fit(X).inertia_` mathematically?",
    "shortAnswer": "Exact Total Sum of Squares (`TSS`) of `X`!",
    "explanation": "Convenient single-line Python check.",
    "hint": "Global scatter baseline.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q13",
    "question": "How do you compute percentage variance explained (`BCSS / TSS`) cleanly in sklearn?",
    "shortAnswer": "`(tss - km.inertia_) / tss`!",
    "explanation": "Directly mirrors regression R²!",
    "hint": "`1 - WCSS/TSS`.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q14",
    "question": "Does multiplying every feature in `X` by `10` change Silhouette score?",
    "shortAnswer": "NO! Distance ratios `(10b - 10a) / max(10a, 10b)` cancel uniform scaling!",
    "explanation": "Silhouette is completely scale-invariant cleanly—unlike WCSS (`100×` increase)!",
    "hint": "Dimensionless ratio.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q15",
    "question": "Check Manhattan vs Euclidean on `P(2,3)` vs `mu1(1,1)` and `mu2(5,4)`: could different `P` flip winners?",
    "shortAnswer": "Yes—try `P(0, 4)` vs `(0,0)` (`d2=16, L1=4`) vs `(3,3)` (`d2=10, L1=4`): Euclidean prefers `(3,3)` while Manhattan ties `4 == 4`!",
    "explanation": "Circular vs diamond ball shapes diverge near corners!",
    "hint": "Test diagonal vs axis.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q16",
    "question": "What is the minimum possible value of WCSS (`inertia_`)?",
    "shortAnswer": "`0.0`—achieved ONLY when `K >= distinct points` so every point sits right on a centroid.",
    "explanation": "Trivial degenerate overfitting.",
    "hint": "Zero when every point is its own center.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q17",
    "question": "Can WCSS EVER increase when `K` increases (assuming optimal global fit)?",
    "shortAnswer": "Never! Adding an extra centroid can only leave or reduce within-cluster distance.",
    "explanation": "Always monotonically non-increasing in `K`.",
    "hint": "Strictly ≤ prev WCSS.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q18",
    "question": "Compute `||x||^2` quickly for point `(3, 4)` from origin `(0, 0)`.",
    "shortAnswer": "`3^2 + 4^2 = 9 + 16 = 25` (`d = 5`).",
    "explanation": "Classic `3-4-5` right triangle.",
    "hint": "Pythagoras check.",
    "level": "Intermediate",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q19",
    "question": "In 3D, compute squared Euclidean distance between `(1,2,3)` and `(3,5,7)`.",
    "shortAnswer": "`2^2 + 3^2 + 4^2 = 4 + 9 + 16 = 29`.",
    "explanation": "Sum squared difference along each coordinate.",
    "hint": "`4+9+16`.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q20",
    "question": "If a cluster holds `{ (0,0), (0,2), (3,1) }`, what is its centroid?",
    "shortAnswer": "`((0+0+3)/3, (0+2+1)/3) = (1.0, 1.0)`!",
    "explanation": "Clean integer coordinates!",
    "hint": "Divide sums by 3.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q21",
    "question": "For `{ (0,0), (0,2), (3,1) }` around centroid `(1,1)`, what is that cluster's exact WCSS?",
    "shortAnswer": "`(1+1) + (1+1) + (4+0) = 2 + 2 + 4 = 8.0`!",
    "explanation": "Direct verification by coordinate offsets.",
    "hint": "`(-1,-1), (-1,1), (2,0)` squared.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q22",
    "question": "Check zero-sum moment on `{ (0,0), (0,2), (3,1) }` around `(1,1)`!",
    "shortAnswer": "`x: (-1)+(-1)+(+2)=0`, `y: (-1)+(+1)+(0)=0`—proves `(1,1)` is exact mean!",
    "explanation": "Fastest exam self-audit!",
    "hint": "Zero vector residual.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q23",
    "question": "How many free pairwise intra distances exist inside a cluster of `m = 10` points?",
    "shortAnswer": "`10 × 9 / 2 = 45` pairs.",
    "explanation": "All-pairs intra distances scale quadratically `O(m^2)` for Silhouette vs `O(m)` for Inertia!",
    "hint": "Reason Silhouette runs slower than Inertia.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q24",
    "question": "Why is Silhouette O(N^2) while K-Means training iteration is O(N·K·d)?",
    "shortAnswer": "Silhouette inspects pairwise point-to-point distances whereas K-Means compares points ONLY to `K` centroids!",
    "explanation": "Subsample Silhouette on massive 500k+ datasets if slow.",
    "hint": "Points-vs-points vs points-vs-K.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  },
  {
    "id": "km-t18-q25",
    "question": "Final numerical mastery checklist?",
    "shortAnswer": "Check units -> compute `d^2` (skip roots) -> check `Σ(x-μ)=0` -> check `WCSS+BCSS=TSS` -> verify `s(i) ∈ [-1,1]`!",
    "explanation": "Zero careless exam slips.",
    "hint": "Full self-audit loop.",
    "level": "Advanced",
    "codeExample": "# Numerical Exercises"
  }
];

export default questions;
