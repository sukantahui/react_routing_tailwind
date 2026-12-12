/**
 * Topic 3: Euclidean distance
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t3-q1",
    "question": "Write the Euclidean distance formula between 2D points (x₁, y₁) and (x₂, y₂).",
    "shortAnswer": "d = sqrt((x₂ - x₁)² + (y₂ - y₁)²).",
    "explanation": "Directly applies Pythagoras on horizontal and vertical leg differences.",
    "hint": "Square-sum-root!",
    "level": "Basic",
    "codeExample": "d = math.hypot(x2 - x1, y2 - y1)"
  },
  {
    "id": "knn-t3-q2",
    "question": "Extend Euclidean formula to general d dimensions.",
    "shortAnswer": "d(a, b) = sqrt(sum((a_j - b_j)**2 for j in range(d))).",
    "explanation": "Simply accumulates one squared term per feature dimension.",
    "hint": "Sum squares across all d columns.",
    "level": "Basic",
    "codeExample": "d = math.sqrt(sum((x - y)**2 for x, y in zip(a, b)))"
  },
  {
    "id": "knn-t3-q3",
    "question": "Why MUST you square BEFORE summing rather than summing differences and squaring once at the end?",
    "shortAnswer": "Canceling `+5` on x₁ and `-5` on x₂ gives `(5 - 5)² = 0` — falsely labeling wildly different vectors `(0,5)` and `(5,0)` as distance ZERO!",
    "explanation": "Squaring each component guarantees strictly non-negative term contributions.",
    "hint": "Never let opposite coordinates cancel out!",
    "level": "Intermediate",
    "codeExample": "# WRONG: sum(dx)**2 | RIGHT: sum(dx**2)"
  },
  {
    "id": "knn-t3-q4",
    "question": "Why does Euclidean distance satisfy Symmetry `d(A, B) == d(B, A)`?",
    "shortAnswer": "Because `(a_j - b_j)² == (b_j - a_j)²` regardless of subtraction order!",
    "explanation": "Reversing point order flips sign inside squares, leaving result identical.",
    "hint": "(-k)^2 == (+k)^2.",
    "level": "Basic",
    "codeExample": "assert math.hypot(3-1, 6-2) == math.hypot(1-3, 2-6)"
  },
  {
    "id": "knn-t3-q5",
    "question": "Why can a high-speed KNN sorter drop `math.sqrt()` while picking top-K indices?",
    "shortAnswer": "Because `sqrt(x)` is strictly increasing for `x >= 0`, so ranking by `d²` preserves exact nearest-neighbor order while saving CPU cycles.",
    "explanation": "Apply `sqrt()` afterwards ONLY if reporting human distances or computing `1/d` weights!",
    "hint": "Careful: 1/d vs 1/d² weighting changes slightly though!",
    "level": "Intermediate",
    "codeExample": "# Note: rank order matches; 1/d vs 1/d^2 weights differ!"
  },
  {
    "id": "knn-t3-q6",
    "question": "Wait — check that nuance: Does skipping `sqrt()` change Uniform Voting vs Distance-Weighted `1/d` Voting?",
    "shortAnswer": "Uniform voting stays 100% IDENTICAL; Distance-weighted `1/d` vs `1/d²` DOES change weight decay steepness slightly!",
    "explanation": "Important catch when optimizing weighted KNN.",
    "hint": "Uniform unaffected; 1/d requires exact root (unless intending inverse-square).",
    "level": "Advanced",
    "codeExample": "# Keep sqrt() before computing exact 1/d weights!"
  },
  {
    "id": "knn-t3-q7",
    "question": "Compute Euclidean distance between `(0, 0)` and `(5, 12)` mentally.",
    "shortAnswer": "13.0 (5-12-13 right triangle!).",
    "explanation": "5² + 12² = 25 + 144 = 169 = 13².",
    "hint": "Classic Pythagorean triple.",
    "level": "Basic",
    "codeExample": "assert math.hypot(5, 12) == 13.0"
  },
  {
    "id": "knn-t3-q8",
    "question": "In 1D (`d = 1`), what does Euclidean distance reduce to?",
    "shortAnswer": "Absolute difference `|x₁ - x₂|`.",
    "explanation": "Since sqrt(Δx²) = |Δx|, 1D Euclidean and 1D Manhattan are identical!",
    "hint": "1D L1 == 1D L2!",
    "level": "Basic",
    "codeExample": "assert math.hypot(4 - 10) == abs(4 - 10)"
  },
  {
    "id": "knn-t3-q9",
    "question": "What does Rotation Invariance mean for Euclidean distance?",
    "shortAnswer": "Rotating feature axes (e.g., via PCA rotation) keeps every pairwise Euclidean distance completely identical!",
    "explanation": "Manhattan L₁ changes slightly under axis rotation; Euclidean L₂ stays rock-steady.",
    "hint": "Circular symmetry in geometry.",
    "level": "Advanced",
    "codeExample": "# Orthogonal PCA preserves all Euclidean distances identically!"
  },
  {
    "id": "knn-t3-q10",
    "question": "Why does `math.hypot(*deltas)` in Python 3.8+ offer extra numerical safety over `math.sqrt(sum(x*x))`?",
    "shortAnswer": "Avoids intermediate float overflow/underflow by scaling internally by max element before squaring.",
    "explanation": "Great defensive habit on extreme astronomical or microscopic coordinates.",
    "hint": "Built-in overflow-safe Euclidean norm!",
    "level": "Intermediate",
    "codeExample": "d = math.hypot(*(a - b for a, b in zip(p, q)))"
  },
  {
    "id": "knn-t3-q11",
    "question": "Explain why distance `1.414` on `[0, 1]` vs `[1, 0]` appears for orthogonal binary vectors.",
    "shortAnswer": "Δ = (-1, +1) => sqrt(1 + 1) = sqrt(2) ≈ 1.4142.",
    "explanation": "Every pair of distinct One-Hot categories shares exact √2 Euclidean spacing.",
    "hint": "Diagonal of unit square!",
    "level": "Basic",
    "codeExample": "round(math.hypot(1, 1), 4)  # 1.4142"
  },
  {
    "id": "knn-t3-q12",
    "question": "What happens to pairwise Euclidean distances if you shift EVERY point by constant `+100`?",
    "shortAnswer": "Zero change! Differences `(a+100) - (b+100)` cancel `+100` completely.",
    "explanation": "Euclidean distance is 100% translation-invariant.",
    "hint": "Centering (`x - mean`) alone doesn't shift relative distances until scaled by `std`!",
    "level": "Intermediate",
    "codeExample": "# Centering preserves all distances; dividing by std changes mixed axes"
  },
  {
    "id": "knn-t3-q13",
    "question": "Wait: If Mean-Centering (`x - mean`) doesn't change Euclidean distances, what DOES?",
    "shortAnswer": "Dividing columns by DIFFERENT feature spreads (`std_j` or `range_j`)!",
    "explanation": "Dividing Income by ₹25,000 while dividing Age by 10 yrs drastically re-balances relative distances!",
    "hint": "Scaling (`1/std`) alters relative feature importance!",
    "level": "Advanced",
    "codeExample": "# Translation invariant; per-feature scale sensitive!"
  },
  {
    "id": "knn-t3-q14",
    "question": "How does the Gram Matrix identity `||A-B||² = ||A||² + ||B||² - 2 A B^T` help NumPy/sklearn?",
    "shortAnswer": "Computes pairwise distances across thousands of points in one fast C-level BLAS matrix multiply without slow Python nested loops.",
    "explanation": "Can suffer slight floating-point cancellation near `d ≈ 0` if values are huge unless clamped `max(..., 0)`.",
    "hint": "Matrix speedup with zero-clamp guard.",
    "level": "Intermediate",
    "codeExample": "# Always clamp Gram formula >= 0 before sqrt()!"
  },
  {
    "id": "knn-t3-q15",
    "question": "Why can one noisy feature gap of `5.0` overshadow ten accurate differences of `0.5` under Euclidean?",
    "shortAnswer": "Because `5² = 25` dwarfs `10 × 0.5² = 2.5` by 10× under squared summation!",
    "explanation": "Reason to standardize, clean outliers, or test Manhattan `p=1`.",
    "hint": "Squaring exaggerates single mismatches.",
    "level": "Intermediate",
    "codeExample": "# 5^2 (25) vs 10 * 0.5^2 (2.5)!"
  },
  {
    "id": "knn-t3-q16",
    "question": "Check: Compute Euclidean distance between P(2, 3, -1) and Q(-1, 7, -1).",
    "shortAnswer": "Δ = (3, -4, 0) => √(9 + 16 + 0) = 5.0.",
    "explanation": "Watch double minus sign on `2 - (-1) = 3` and `-1 - (-1) = 0` carefully!",
    "hint": "Mind signs cleanly before squaring.",
    "level": "Basic",
    "codeExample": "math.hypot(2 - (-1), 3 - 7, -1 - (-1))"
  },
  {
    "id": "knn-t3-q17",
    "question": "What does `d_E(x, 0)` measure geometrically?",
    "shortAnswer": "The vector's distance from the coordinate origin (its L₂ vector length `||x||₂`).",
    "explanation": "Measures overall magnitude away from zero baseline.",
    "hint": "Norm from origin.",
    "level": "Basic",
    "codeExample": "norm = math.hypot(*x)"
  },
  {
    "id": "knn-t3-q18",
    "question": "Compare KNN with Euclidean on standardized text counts vs TF-IDF unit vectors.",
    "shortAnswer": "Unit-normalized TF-IDF turns Euclidean ranking identical to Cosine Similarity ordering, fixing document-length distortion!",
    "explanation": "Clever trick turning Euclidean into angular text matching.",
    "hint": "Normalize rows to L2=1 first for text!",
    "level": "Advanced",
    "codeExample": "# L2-normalized rows: smaller Euclidean <=> larger Cosine similarity"
  },
  {
    "id": "knn-t3-q19",
    "question": "If two features carry duplicate identical copies (`x2 == x1` always), how does that affect Euclidean KNN?",
    "shortAnswer": "Doubles squared weight `(x1-q1)²` inside the sum, effectively giving that single column `√2×` extra influence over other features!",
    "explanation": "Drop exact duplicate / redundant collinear columns before KNN so distances stay balanced!",
    "hint": "Collinear duplicates secretly double feature weight in distance!",
    "level": "Advanced",
    "codeExample": "# Redundant correlated copies inflate effective weight in Euclidean sum!"
  },
  {
    "id": "knn-t3-q20",
    "question": "Why might dropping exact duplicates BEFORE KNN matter even more than in Logistic Regression?",
    "shortAnswer": "5 identical copied rows sitting near query Q hijack K=5 voting 5–0 alone! Always deduplicate identical data artifacts unless frequency reflects true population prior.",
    "explanation": "Important data hygiene check before fitting instance stores.",
    "hint": "Duplicate rows dominate K neighborhoods cleanly!",
    "level": "Intermediate",
    "codeExample": "# Audit training rows for artificial scrape duplicates!"
  },
  {
    "id": "knn-t3-q21",
    "question": "Check numeric exercise: P(1, 1) to A(4, 5) vs B(5, 1). Which is closer to P?",
    "shortAnswer": "d(P, A) = sqrt(3²+4²) = 5.0; d(P, B) = sqrt(4²+0²) = 4.0 -> B is strictly closer!",
    "explanation": "Horizontal gap 4 < diagonal 5.",
    "hint": "Check quickly: 4²=16 < 3²+4²=25.",
    "level": "Basic",
    "codeExample": "# d(P,B)=4 < d(P,A)=5"
  },
  {
    "id": "knn-t3-q22",
    "question": "Can Euclidean distance ever return a negative number?",
    "shortAnswer": "Never — squared real numbers are always >= 0 and principal square root >= 0.",
    "explanation": "If custom code emits negative values, check for integer overflow or Gram cancellation bugs.",
    "hint": "Non-negativity axiom holds strictly.",
    "level": "Basic",
    "codeExample": "# Always >= 0.0"
  },
  {
    "id": "knn-t3-q23",
    "question": "What scikit-learn settings match standard Euclidean KNN explicitly?",
    "shortAnswer": "`KNeighborsClassifier(n_neighbors=5, metric='minkowski', p=2)` or simply `metric='euclidean'`.",
    "explanation": "Both resolve identically in sklearn.",
    "hint": "p=2 equals Euclidean.",
    "level": "Basic",
    "codeExample": "KNeighborsClassifier(n_neighbors=5, metric='euclidean')"
  },
  {
    "id": "knn-t3-q24",
    "question": "In Ichapur orchard sorting, why verify weight (g) & width (cm) scales BEFORE Euclidean matching?",
    "shortAnswer": "30 g weight difference squared = 900 while 1 cm width difference squared = 1 — raw grams crush centimeters 900:1!",
    "explanation": "Scaling restores fair balanced importance between dimensions.",
    "hint": "900 vs 1 imbalance!",
    "level": "Basic",
    "codeExample": "# Scale both weight and width before Euclidean calculation"
  },
  {
    "id": "knn-t3-q25",
    "question": "Recap invariant: What 3 arithmetic operations define Euclidean distance in exact sequence?",
    "shortAnswer": "1) Subtract coordinate-wise `(a_j - b_j)`, 2) Square and sum all terms `Σ Δ²`, 3) Take square root `√Sum`.",
    "explanation": "Simple, memorable, and foolproof.",
    "hint": "Subtract -> Square & Sum -> Root.",
    "level": "Basic",
    "codeExample": "math.sqrt(sum((a - b) ** 2 for a, b in zip(x, y)))"
  }
];

export default questions;
