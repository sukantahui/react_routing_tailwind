/**
 * Topic 2: Distance concept
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t2-q1",
    "question": "List the 4 mathematical axioms defining a valid Distance Metric.",
    "shortAnswer": "1) Non-negativity d>=0, 2) Identity of indiscernibles d=0 <=> x=y, 3) Symmetry d(x,y)=d(y,x), 4) Triangle Inequality.",
    "explanation": "Required so spatial partitioning trees preserve exact top-K correctness.",
    "hint": "Think positive, exact zero, flip-order equal, shortest path!",
    "level": "Intermediate",
    "codeExample": "# Triangle inequality: d(A,C) <= d(A,B) + d(B,C)"
  },
  {
    "id": "knn-t2-q2",
    "question": "Write Manhattan (L₁) distance formula cleanly.",
    "shortAnswer": "d_1(x, y) = sum(|x_i - y_i|).",
    "explanation": "Sums absolute coordinate deviations without squaring.",
    "hint": "City-block taxi path.",
    "level": "Basic",
    "codeExample": "l1 = sum(abs(a - b) for a, b in zip(x, y))"
  },
  {
    "id": "knn-t2-q3",
    "question": "Write Minkowski general distance formula and name special cases p=1, 2, ∞.",
    "shortAnswer": "(sum |x_i - y_i|^p)^(1/p); p=1 Manhattan, p=2 Euclidean, p->∞ Chebyshev.",
    "explanation": "Single `p=` argument configures all three in sklearn KNN.",
    "hint": "Higher p magnifies largest single coordinate gap.",
    "level": "Basic",
    "codeExample": "mink = sum(abs(a - b)**p for a, b in zip(x, y)) ** (1/p)"
  },
  {
    "id": "knn-t2-q4",
    "question": "What does Chebyshev (L∞) compute?",
    "shortAnswer": "max_i(|x_i - y_i|) — simply the single largest coordinate mismatch across all dimensions.",
    "explanation": "Used when worst-case axis failure dictates tolerance.",
    "hint": "King move distance on chessboards.",
    "level": "Intermediate",
    "codeExample": "l_inf = max(abs(a - b) for a, b in zip(x, y))"
  },
  {
    "id": "knn-t2-q5",
    "question": "Compare Euclidean L₂ vs Manhattan L₁ when one feature contains an outlier spike.",
    "shortAnswer": "L₂ squares the spike `(Δ^2)` inflating total distance dramatically; L₁ absorbs it only linearly.",
    "explanation": "L₁ frequently improves KNN accuracy on noisy high-dimensional tabular data.",
    "hint": "Squaring amplifies outliers!",
    "level": "Intermediate",
    "codeExample": "# Spike 10: L1 adds 10; L2 squares to 100!"
  },
  {
    "id": "knn-t2-q6",
    "question": "State the universal ordering among Chebyshev, Euclidean, and Manhattan distances.",
    "shortAnswer": "L∞(x, y) <= L₂(x, y) <= L₁(x, y) always!",
    "explanation": "Equality holds only when points differ along 1 axis exclusively.",
    "hint": "Max gap <= diagonal <= sum of legs.",
    "level": "Intermediate",
    "codeExample": "assert l_inf <= l2 <= l1"
  },
  {
    "id": "knn-t2-q7",
    "question": "What is Hamming Distance and when does KNN use it?",
    "shortAnswer": "Count (or fraction) of categorical/binary attributes where two vectors differ.",
    "explanation": "Ideal for binary survey tags or gene sequences `[1,0,1,1]` vs `[1,1,1,0]` (Hamming=2).",
    "hint": "Count mismatches across discrete flags.",
    "level": "Basic",
    "codeExample": "hamming = sum(a != b for a, b in zip(x, y))"
  },
  {
    "id": "knn-t2-q8",
    "question": "Explain Cosine Distance vs Cosine Similarity.",
    "shortAnswer": "Cosine Similarity = (x·y) / (||x|| ||y||) ∈ [-1, 1]; Cosine Distance = 1 - Cosine Similarity ∈ [0, 2].",
    "explanation": "Smaller Cosine Distance (0 = identical direction) marks closer neighbors cleanly.",
    "hint": "Similarity 1 <-> Distance 0!",
    "level": "Intermediate",
    "codeExample": "cos_dist = 1.0 - dot(x, y) / (norm(x) * norm(y))"
  },
  {
    "id": "knn-t2-q9",
    "question": "Why shouldn't Cosine Distance compare customer Salary vs Age vectors `[25, ₹30k]` vs `[50, ₹60k]`?",
    "shortAnswer": "Notice `[50, 60k]` is exactly `2 × [25, 30k]` — parallel direction gives Cosine Distance = 0.0 despite double age and double pay!",
    "explanation": "Whenever scale magnitude defines class tiers, stick with scaled Euclidean/Manhattan.",
    "hint": "Parallel scaled vectors have 0 angle!",
    "level": "Advanced",
    "codeExample": "# [25, 30k] and [50, 60k] have Cosine Distance = 0.0!"
  },
  {
    "id": "knn-t2-q10",
    "question": "Why does Manhattan often beat Euclidean in 50+ dimensions (Aggarwal et al. finding)?",
    "shortAnswer": "In high D, L₂ variance ratios shrink slower than L₁, making contrast between nearest and farthest points blur faster under p=2.",
    "explanation": "Switching `metric='manhattan'` or reducing dimensions stabilizes high-D KNN cleanly.",
    "hint": "L1 preserves nearest-vs-farthest contrast better in high D.",
    "level": "Advanced",
    "codeExample": "KNeighborsClassifier(n_neighbors=5, metric='manhattan')"
  },
  {
    "id": "knn-t2-q11",
    "question": "Which metric in sklearn uses `p=2` by default?",
    "shortAnswer": "`metric='minkowski'` with `p=2` (equivalent identically to Euclidean).",
    "explanation": "Passing `p=1` switches transparently to Manhattan.",
    "hint": "Check default docs: minkowski + p=2.",
    "level": "Basic",
    "codeExample": "KNeighborsClassifier(p=1)  # switches to Manhattan"
  },
  {
    "id": "knn-t2-q12",
    "question": "Compute L₁, L₂, L∞ between A(0, 0, 0) and B(2, -3, 6).",
    "shortAnswer": "L₁ = 2 + 3 + 6 = 11; L₂ = sqrt(4 + 9 + 36) = sqrt(49) = 7; L∞ = max(2,3,6) = 6.",
    "explanation": "Notice 6 <= 7 <= 11 cleanly!",
    "hint": "Pythagorean 3D quadruple (2,3,6,7)!",
    "level": "Intermediate",
    "codeExample": "# L_inf=6 <= L2=7 <= L1=11"
  },
  {
    "id": "knn-t2-q13",
    "question": "What happens to similarity vs distance interpretation? Don't mix sorting order!",
    "shortAnswer": "Neighbors minimize DISTANCE (ascending sort) or maximize SIMILARITY (descending sort).",
    "explanation": "Sorting similarity ascending picks your WORST opposite neighbor first!",
    "hint": "Always verify sort direction carefully.",
    "level": "Basic",
    "codeExample": "# Sort distance ASCENDING; similarity DESCENDING"
  },
  {
    "id": "knn-t2-q14",
    "question": "How do you convert `Cosine Distance` cleanly into `Euclidean` on unit vectors?",
    "shortAnswer": "For L₂-normalized unit vectors (||x||=||y||=1), ||x - y||² = 2·(1 - x·y) = 2 × Cosine Distance!",
    "explanation": "Sorting unit-normalized vectors by Euclidean yields exact identical neighbor order as Cosine!",
    "hint": "Handy link between normalized Euclidean & Cosine.",
    "level": "Advanced",
    "codeExample": "# Unit norm makes Euclidean ranking identical to Cosine!"
  },
  {
    "id": "knn-t2-q15",
    "question": "Why can't two points have distance = 0 yet different classes cleanly without noise?",
    "shortAnswer": "If exact duplicate feature coordinates exist with conflicting labels `(y=0, y=1)`, classes overlap stochastically (irreducible Bayes error).",
    "explanation": "Even an oracle cannot beat coin-flip uncertainty at identical inputs.",
    "hint": "Feature duplicates with different labels -> inherent noise.",
    "level": "Intermediate",
    "codeExample": "# Identical feature coordinates => unavoidable Bayes error"
  },
  {
    "id": "knn-t2-q16",
    "question": "What is Mahalanobis Distance conceptually?",
    "shortAnswer": "Distance normalized automatically by feature covariance matrix Σ^(-1), accounting for correlations and variances together.",
    "explanation": "Rescales elliptical correlated clouds cleanly into circular unit spheres.",
    "hint": "Scale + correlation-aware metric.",
    "level": "Advanced",
    "codeExample": "# d_M(x,y) = sqrt((x-y)^T Sigma^-1 (x-y))"
  },
  {
    "id": "knn-t2-q17",
    "question": "Check: Does Triangle Inequality hold for Cosine Distance `(1 - cos θ)`?",
    "shortAnswer": "Strictly NO (`1 - cos` violates triangle inequality slightly unless taking chordal/angular arccos distance θ)!",
    "explanation": "Why tree indices restrict metrics that fail strict metric axioms.",
    "hint": "Angular distance θ satisfies triangle inequality; 1-cos(θ) can bend.",
    "level": "Advanced",
    "codeExample": "# Use metric='brute' safely with cosine distance"
  },
  {
    "id": "knn-t2-q18",
    "question": "If feature coordinates multiply uniformly by 10, how do L₁ and L₂ distances change?",
    "shortAnswer": "Both multiply exactly by 10, leaving top-K neighbor rankings unchanged ONLY if ALL features multiply identically!",
    "explanation": "Scaling unevenly shifts rankings drastically.",
    "hint": "Uniform scaling preserves order; uneven scaling breaks it.",
    "level": "Basic",
    "codeExample": "# Uniform scale k across all features keeps neighbor order"
  },
  {
    "id": "knn-t2-q19",
    "question": "What happens to distance as Minkowski `p` drops below 1 (e.g., `p = 0.5`)?",
    "shortAnswer": "It becomes a fractional quasi-metric violating Triangle Inequality cleanly, though sometimes helpful in ultra-high dimensions.",
    "explanation": "Seldom allowed in tree indices.",
    "hint": "p < 1 breaks convex unit ball.",
    "level": "Advanced",
    "codeExample": "# Metric unit balls stay convex only for p >= 1"
  },
  {
    "id": "knn-t2-q20",
    "question": "Compare unit circles (all points at distance 1 from origin) for L₁, L₂, and L∞ in 2D.",
    "shortAnswer": "L₁ draws a diamond (`|x|+|y|=1`), L₂ draws a standard round circle (`x²+y²=1`), and L∞ draws a square (`max(|x|,|y|)=1`).",
    "explanation": "Famous geometric visualization comparing metric shapes.",
    "hint": "Diamond (L1) inside Circle (L2) inside Square (L_inf)!",
    "level": "Intermediate",
    "codeExample": "# Visualize L1 diamond, L2 circle, L_inf square"
  },
  {
    "id": "knn-t2-q21",
    "question": "When should categorical color features (`Red, Blue, Green`) NOT use `0, 1, 2` inside Euclidean KNN?",
    "shortAnswer": "Never use 0,1,2 because `d(Red, Green)=2` while `d(Red, Blue)=1` invents false geometry!",
    "explanation": "Use One-Hot encoding so every pair of distinct categories sits equally `sqrt(2)` apart!",
    "hint": "One-Hot makes all distinct categories equidistant!",
    "level": "Intermediate",
    "codeExample": "# [1,0,0], [0,1,0], [0,0,1] => pairwise L2 = sqrt(2) equally!"
  },
  {
    "id": "knn-t2-q22",
    "question": "Check: What is distance between One-Hot `[1, 0, 0]` and `[0, 1, 0]` under Euclidean vs Manhattan?",
    "shortAnswer": "Manhattan = 1 + 1 + 0 = 2; Euclidean = sqrt(1² + 1²) = √2 ≈ 1.414.",
    "explanation": "Notice every different One-Hot category pair sits at identical distance!",
    "hint": "Zero ordinal favoritism across nominal categories!",
    "level": "Intermediate",
    "codeExample": "# Equal pairwise spacing across all One-Hot categories"
  },
  {
    "id": "knn-t2-q23",
    "question": "Why might custom weighted Euclidean `sqrt(sum(alpha_i * (x_i - y_i)^2))` improve medical KNN?",
    "shortAnswer": "Domain clinicians can give critical lab vitals (e.g., Troponin) 3× higher metric weight than minor symptoms.",
    "explanation": "Feature weighting sharpens neighborhood relevance.",
    "hint": "Weight distances by verified domain importance.",
    "level": "Intermediate",
    "codeExample": "# d_w = math.sqrt(sum(w * (a-b)**2 for w,a,b in zip(weights,x,y)))"
  },
  {
    "id": "knn-t2-q24",
    "question": "In Chandan Pukur road network, why does taxi route distance exceed straight crow-flight GPS distance?",
    "shortAnswer": "Exact physical parallel to Manhattan L₁ >= Euclidean L₂!",
    "explanation": "Detouring around right angles always costs >= hypotenuse.",
    "hint": "Real geography mirrors vector metric math.",
    "level": "Basic",
    "codeExample": "# L1 >= L2 everywhere!"
  },
  {
    "id": "knn-t2-q25",
    "question": "Final check: If `d(P, Q) = 0`, what does Identity of Indiscernibles guarantee about P and Q?",
    "shortAnswer": "Every single feature coordinate in P equals its matching coordinate in Q (`P == Q`).",
    "explanation": "Zero dissimilarity implies identical input vectors.",
    "hint": "d = 0 <=> P == Q.",
    "level": "Basic",
    "codeExample": "assert all(a == b for a, b in zip(P, Q))"
  }
];

export default questions;
