/**
 * Topic 13: K-Nearest Neighbours (KNN) Master Quiz Bank (140 Curated MCQs)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */
const questions = [
  {
    "id": "knn-mq-001",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "How do KNN Classification and K-Means Clustering fundamentally differ despite both using the letter 'K'?",
    "options": [
      "KNN is Supervised classification using known labels y; K-Means is Unsupervised clustering on unlabeled data",
      "KNN clusters unlabeled points; K-Means classifies known labels",
      "Both require gradient descent",
      "Both fit linear slopes w"
    ],
    "answerIndex": 0,
    "explanation": "KNN predicts labeled outcomes using K closest training neighbors; K-Means discovers K centroids without labels."
  },
  {
    "id": "knn-mq-002",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "Why is KNN classified strictly as a non-parametric model?",
    "options": [
      "It makes zero fixed algebraic equation assumptions (like a straight plane) and adapts flexibility organically with stored samples",
      "It forbids any hyperparameter tuning",
      "It learns only a bias b",
      "It requires binary targets exclusively"
    ],
    "answerIndex": 0,
    "explanation": "Unlike parametric weights (w, b), non-parametric KNN lets neighborhood clusters shape curved boundaries naturally."
  },
  {
    "id": "knn-mq-003",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "Around Query Q, the 3 nearest neighbors carry labels `[Pass, Fail, Pass]`, while #4 and #5 are both `Fail`. Compare predictions at `K=3` vs `K=5`.",
    "options": [
      "K=3 predicts Pass (2 vs 1); K=5 flips to Fail (3 vs 2)",
      "Both predict Pass",
      "Both predict Fail",
      "KNN averages them to 0.67"
    ],
    "answerIndex": 0,
    "explanation": "Widening voting circle from 3 to 5 incorporates the two extra Fail neighbors cleanly."
  },
  {
    "id": "knn-mq-004",
    "topic": "Topic 0: Concept of KNN",
    "level": "Intermediate",
    "question": "Why can 1-Nearest Neighbour (`K = 1`) NEVER be trusted via Training Accuracy?",
    "options": [
      "Every training point matches itself at exact distance 0.0, yielding a deceptive fake 100.0% training score!",
      "1-NN ignores test queries",
      "K=1 converts targets to continuous floats",
      "1-NN drops bias terms"
    ],
    "answerIndex": 0,
    "explanation": "Self-lookup at d=0 fakes perfection even on pure random labels — validate strictly out-of-sample!"
  },
  {
    "id": "knn-mq-005",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "How does `KNeighborsRegressor` alter the final aggregation step compared to `KNeighborsClassifier`?",
    "options": [
      "Averages numeric target values `(1/K) Σ y_i` across the K closest peers instead of taking categorical majority mode",
      "Uses Sigmoid probabilities",
      "Maximizes Log-Loss",
      "Sorts in descending order"
    ],
    "answerIndex": 0,
    "explanation": "Both retrieve the identical K neighbors; classification uses mode while regression takes numeric mean."
  },
  {
    "id": "knn-mq-006",
    "topic": "Topic 0: Concept of KNN",
    "level": "Intermediate",
    "question": "What resolution steps can uniform binary `.predict_proba()` take when `n_neighbors = 5`?",
    "options": [
      "Strictly multiples of 0.20 (`0.0, 0.2, 0.4, 0.6, 0.8, 1.0`)",
      "Any smooth decimal between 0 and 1",
      "Only 0.0 and 1.0",
      "Multiples of 0.50"
    ],
    "answerIndex": 0,
    "explanation": "Uniform K=5 probability equals `vote_count / 5`."
  },
  {
    "id": "knn-mq-007",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "How does KNN classify K_classes >= 3 targets (e.g., Apple, Orange, Mango) natively?",
    "options": [
      "Direct neighborhood majority mode across all present labels without needing One-vs-Rest decomposition",
      "Requires K*(K-1)/2 binary models",
      "Requires Softmax matrix multiplication",
      "Only supports K_classes=2"
    ],
    "answerIndex": 0,
    "explanation": "Tallying labels inside top-K handles any number of classes seamlessly in one step."
  },
  {
    "id": "knn-mq-008",
    "topic": "Topic 0: Concept of KNN",
    "level": "Intermediate",
    "question": "Why can appending 15 noisy irrelevant random columns degrade KNN badly?",
    "options": [
      "All columns contribute equally to Euclidean sums unless removed, so random jitter drowns true signal spacing",
      "KNN sets noisy columns weights to 0 automatically",
      "Random columns crash math.hypot()",
      "Training time becomes cubic"
    ],
    "answerIndex": 0,
    "explanation": "KNN lacks built-in embedded feature selection; noisy features directly pollute distance."
  },
  {
    "id": "knn-mq-009",
    "topic": "Topic 0: Concept of KNN",
    "level": "Advanced",
    "question": "What geometric partition is formed across 2D space by a `1-Nearest Neighbour` (`K=1`) classifier?",
    "options": [
      "A Voronoi diagram dividing space into polygonal cells owned by each individual training seed",
      "One straight linear hyperplane",
      "Smooth Gaussian curves",
      "Axis-aligned rectangular boxes only"
    ],
    "answerIndex": 0,
    "explanation": "Every pixel belongs to whichever single training sample lies closest geometrically."
  },
  {
    "id": "knn-mq-010",
    "topic": "Topic 0: Concept of KNN",
    "level": "Basic",
    "question": "What is scikit-learn's default `n_neighbors` in `KNeighborsClassifier()`?",
    "options": [
      "5",
      "1",
      "3",
      "7"
    ],
    "answerIndex": 0,
    "explanation": "Default parameters are `n_neighbors=5, weights='uniform', metric='minkowski', p=2`."
  },
  {
    "id": "knn-mq-011",
    "topic": "Topic 1: Instance-based learning",
    "level": "Basic",
    "question": "Why is KNN called a 'Lazy Learner' compared to 'Eager' Logistic Regression?",
    "options": [
      "KNN skips learning an equation at `.fit()` and delays all distance computation until `.predict(query)` runs",
      "KNN converges slowly during Gradient Descent",
      "KNN refuses more than 2 features",
      "KNN drops training samples after fit"
    ],
    "answerIndex": 0,
    "explanation": "Lazy learners store data verbatim; eager learners generalize parameters upfront."
  },
  {
    "id": "knn-mq-012",
    "topic": "Topic 1: Instance-based learning",
    "level": "Basic",
    "question": "What is the brute-force time complexity of predicting `M` unseen queries from `N` stored training records in `d` dimensions?",
    "options": [
      "O(M · N · d)",
      "O(M · d)",
      "O(1)",
      "O(N log N) ignoring M"
    ],
    "answerIndex": 0,
    "explanation": "Every single one of M queries compares across d features against all N stored rows."
  },
  {
    "id": "knn-mq-013",
    "topic": "Topic 1: Instance-based learning",
    "level": "Intermediate",
    "question": "Compare RAM memory storage of fitted `LogisticRegression` vs fitted `KNeighborsClassifier` on `N = 500,000, d = 20`.",
    "options": [
      "LogReg keeps ~21 floats (~170 bytes); KNN retains all `500,000 × 20` floats (~80 MB RAM) permanently!",
      "Both retain 80 MB RAM",
      "KNN keeps only K=5 rows",
      "LogReg retains all 500k rows"
    ],
    "answerIndex": 0,
    "explanation": "Instance-based learners carry the entire reference dataset inside model memory."
  },
  {
    "id": "knn-mq-014",
    "topic": "Topic 1: Instance-based learning",
    "level": "Intermediate",
    "question": "Why does deploying a serialized KNN model file pose stricter user-data privacy risk than Logistic Regression?",
    "options": [
      "Inspecting `knn._fit_X` exposes actual historical customer/patient training vectors stored inside memory",
      "KNN outputs print user passwords automatically",
      "LogReg stores all training rows too",
      "KNN uses plain-text HTTP"
    ],
    "answerIndex": 0,
    "explanation": "Parametric weights summarize patterns cleanly; instance stores keep individual records verbatim."
  },
  {
    "id": "knn-mq-015",
    "topic": "Topic 1: Instance-based learning",
    "level": "Basic",
    "question": "Which spatial acceleration tree splits coordinate boxes cleanly to speed up KNN when `d <= 20`?",
    "options": [
      "KD-Tree (or Ball-Tree)",
      "Binary Decision Stump only",
      "Gradient Boosted Tree",
      "Minimum Spanning Tree"
    ],
    "answerIndex": 0,
    "explanation": "Spatial partitioning prunes distant branches, cutting average lookup closer toward O(log N) in low dimensions."
  },
  {
    "id": "knn-mq-016",
    "topic": "Topic 1: Instance-based learning",
    "level": "Advanced",
    "question": "Why do KD-Tree and Ball-Tree slow back down toward brute-force `O(N·d)` in `d = 100` dimensions?",
    "options": [
      "In high dimensions, hypersphere query bounds intersect nearly every partition branch, preventing pruning",
      "Trees only allow integer coordinates",
      "Python caps recursion at d=20",
      "Weights turn uniform"
    ],
    "answerIndex": 0,
    "explanation": "Above ~20–30 dimensions, vectorized BLAS brute scan often beats spatial trees."
  },
  {
    "id": "knn-mq-017",
    "topic": "Topic 1: Instance-based learning",
    "level": "Intermediate",
    "question": "Does changing `leaf_size` inside `KDTree` alter final predicted KNN accuracy?",
    "options": [
      "No — `leaf_size` strictly tunes memory/speed tradeoff inside spatial trees while producing identical exact K neighbors!",
      "Yes — doubles K automatically",
      "Yes — switches Euclidean to Manhattan",
      "Forces 1/d distance weights"
    ],
    "answerIndex": 0,
    "explanation": "Pure algorithmic search tuning parameter with identical exact top-K outputs."
  },
  {
    "id": "knn-mq-018",
    "topic": "Topic 1: Instance-based learning",
    "level": "Basic",
    "question": "What happens when newly labeled records stream into an online recommendation catalog for Instance-Based KNN?",
    "options": [
      "New rows append immediately into memory and influence the next query without full gradient retraining",
      "Must re-optimize 100 gradient epochs first",
      "Old predictions become invalid forever",
      "Requires changing metric to Hamming"
    ],
    "answerIndex": 0,
    "explanation": "Zero-retrain live updating is a flagship advantage of lazy memory stores."
  },
  {
    "id": "knn-mq-019",
    "topic": "Topic 1: Instance-based learning",
    "level": "Advanced",
    "question": "What does `Condensed Nearest Neighbour (CNN)` do to reduce lazy KNN memory bloat?",
    "options": [
      "Discards redundant deep-interior examples far from decision borders while retaining boundary prototypes",
      "Compresses integers into strings",
      "Converts KNN into K-Means",
      "Doubles feature count d"
    ],
    "answerIndex": 0,
    "explanation": "Prototype reduction shrinks N while keeping local decision surfaces intact."
  },
  {
    "id": "knn-mq-020",
    "topic": "Topic 1: Instance-based learning",
    "level": "Basic",
    "question": "Does lazy KNN ever suffer from learning-rate divergence or `ConvergenceWarning` errors?",
    "options": [
      "No — distance ranking has no iterative gradient loss optimization surface",
      "Yes when K > 5",
      "Yes without StandardScaler",
      "Only on odd N"
    ],
    "answerIndex": 0,
    "explanation": "Exact deterministic distance lookup involves zero iterative optimization."
  },
  {
    "id": "knn-mq-021",
    "topic": "Topic 2: Distance concept",
    "level": "Basic",
    "question": "Between `P=(2, 1)` and `Q=(6, 4)`, compute Chebyshev (`L∞`), Euclidean (`L₂`), and Manhattan (`L₁`) distances cleanly.",
    "options": [
      "L∞ = 4, L₂ = 5, L₁ = 7",
      "L∞ = 7, L₂ = 5, L₁ = 4",
      "L∞ = 3, L₂ = 5, L₁ = 7",
      "L∞ = 4, L₂ = 25, L₁ = 7"
    ],
    "answerIndex": 0,
    "explanation": "Δ = (4, 3) -> L∞=max(4,3)=4; L₂=√(16+9)=5; L₁=4+3=7."
  },
  {
    "id": "knn-mq-022",
    "topic": "Topic 2: Distance concept",
    "level": "Intermediate",
    "question": "State the universal inequality relating Chebyshev (`L∞`), Euclidean (`L₂`), and Manhattan (`L₁`) distances.",
    "options": [
      "L∞ <= L₂ <= L₁ always!",
      "L₁ <= L₂ <= L∞",
      "L₂ <= L∞ <= L₁",
      "No fixed relationship"
    ],
    "answerIndex": 0,
    "explanation": "Diagonal path sits cleanly between maximum axis gap and sum of perpendicular grid blocks."
  },
  {
    "id": "knn-mq-023",
    "topic": "Topic 2: Distance concept",
    "level": "Basic",
    "question": "Which Minkowski `p` value configures scikit-learn's `KNeighborsClassifier` to use Manhattan City-Block distance?",
    "options": [
      "p = 1",
      "p = 2",
      "p = 0",
      "p = infinity"
    ],
    "answerIndex": 0,
    "explanation": "Minkowski `(Σ |x_i - y_i|^p)^(1/p)` with `p=1` equals Manhattan L₁; `p=2` equals Euclidean L₂."
  },
  {
    "id": "knn-mq-024",
    "topic": "Topic 2: Distance concept",
    "level": "Intermediate",
    "question": "Why does Manhattan (`L₁`) often handle extreme outlier spikes on one dimension better than Euclidean (`L₂`)?",
    "options": [
      "L₁ grows linearly with coordinate gap rather than squaring large gaps into huge penalties",
      "L₁ drops the outlier feature completely",
      "L₁ ignores negative deltas",
      "L₁ includes target label y"
    ],
    "answerIndex": 0,
    "explanation": "Squaring a gap of 10 turns it into 100 in L₂ vs linearly 10 in L₁."
  },
  {
    "id": "knn-mq-025",
    "topic": "Topic 2: Distance concept",
    "level": "Basic",
    "question": "What geometric shapes correspond to unit-distance contours (`d = 1`) around origin in 2D for `L₁`, `L₂`, and `L∞`?",
    "options": [
      "L₁ draws a rotated diamond, L₂ draws a circle, L∞ draws an axis-aligned square",
      "All three draw circles",
      "L₁ draws a square, L∞ draws a triangle",
      "L₂ draws a diamond"
    ],
    "answerIndex": 0,
    "explanation": "Diamond `|x|+|y|=1` sits strictly inside Circle `x²+y²=1` inside Square `max(|x|,|y|)=1`."
  },
  {
    "id": "knn-mq-026",
    "topic": "Topic 2: Distance concept",
    "level": "Intermediate",
    "question": "Why is Cosine Similarity / Distance strongly preferred for text TF-IDF document matching over raw Euclidean?",
    "options": [
      "Tracks topic angle θ cleanly regardless of whether Article A has 200 words and Article B repeats similar words across 2,000 words",
      "Text cannot use float arrays",
      "Cosine satisfies all Euclidean triangle axioms without normalization",
      "Euclidean requires square matrices"
    ],
    "answerIndex": 0,
    "explanation": "Scaling document length leaves vector direction invariant."
  },
  {
    "id": "knn-mq-027",
    "topic": "Topic 2: Distance concept",
    "level": "Intermediate",
    "question": "Why does Cosine Distance (`1 - cos θ`) FAIL badly between applicant vectors `[Age=25, ₹30k]` and `[Age=50, ₹60k]`?",
    "options": [
      "Doubling both coordinates keeps exact angle θ = 0° (Cosine Distance = 0.0!) despite huge absolute wealth/age difference",
      "Cosine only works on negative numbers",
      "Cosine crashes on even values",
      "Distance becomes infinite"
    ],
    "answerIndex": 0,
    "explanation": "Magnitude-critical tabular features require Euclidean or Manhattan after scaling."
  },
  {
    "id": "knn-mq-028",
    "topic": "Topic 2: Distance concept",
    "level": "Basic",
    "question": "Which metric measures exact position mismatches between two binary/categorical bitstrings like `[1,0,1,1]` and `[1,1,1,0]`?",
    "options": [
      "Hamming Distance (mismatch count = 2)",
      "Euclidean L₂",
      "Chebyshev L∞",
      "Mahalanobis Distance"
    ],
    "answerIndex": 0,
    "explanation": "Hamming specifically counts differing discrete attribute coordinates."
  },
  {
    "id": "knn-mq-029",
    "topic": "Topic 2: Distance concept",
    "level": "Advanced",
    "question": "What extra statistical property does Mahalanobis Distance account for that plain Euclidean ignores?",
    "options": [
      "Feature correlations (off-diagonal covariance matrix Σ⁻¹) alongside per-feature variance scaling",
      "Only positive integer counts",
      "Discrete class target counts",
      "Gradient step momentum"
    ],
    "answerIndex": 0,
    "explanation": "Rescales tilted elliptical correlated clouds cleanly back to circular spheres."
  },
  {
    "id": "knn-mq-030",
    "topic": "Topic 2: Distance concept",
    "level": "Basic",
    "question": "State the 4th Metric Axiom (`Triangle Inequality`) that allows spatial trees to prune distant clusters safely.",
    "options": [
      "d(A, C) <= d(A, B) + d(B, C) for all points A, B, C",
      "d(A, B) >= 0",
      "d(A, B) == d(B, A)",
      "d(A, A) == 0"
    ],
    "answerIndex": 0,
    "explanation": "Bounding distances via intermediate cluster centers cannot underestimate shortest path."
  },
  {
    "id": "knn-mq-031",
    "topic": "Topic 3: Euclidean distance",
    "level": "Basic",
    "question": "Compute exact 3D Euclidean distance between `A=(1, 2, -1)` and `B=(3, 5, 5)`.",
    "options": [
      "√(2² + 3² + 6²) = √49 = 7.0",
      "√(4 + 9 + 16) = 5.39",
      "11.0",
      "49.0"
    ],
    "answerIndex": 0,
    "explanation": "Careful on sign: `5 - (-1) = +6`; Pythagorean quadruple `(2, 3, 6) -> 7`!"
  },
  {
    "id": "knn-mq-032",
    "topic": "Topic 3: Euclidean distance",
    "level": "Intermediate",
    "question": "Spot the fatal flaw in writing `(sum(a - b for a, b in zip(P, Q))) ** 2` for squared Euclidean sum.",
    "options": [
      "Positive and negative coordinate deltas cancel each other out before squaring (making `(0, 5)` vs `(5, 0)` look distance ZERO!)",
      "Python forbids generator squares",
      "Lacks division by N",
      "Raises OverflowError at small counts"
    ],
    "answerIndex": 0,
    "explanation": "Must square EACH coordinate gap individually BEFORE summing: `sum((a - b)**2 ...)`!"
  },
  {
    "id": "knn-mq-033",
    "topic": "Topic 3: Euclidean distance",
    "level": "Intermediate",
    "question": "Can internal Uniform KNN ranking drop `math.sqrt()` and sort purely by squared Euclidean distances `d²`?",
    "options": [
      "Yes! Square root is strictly monotonically increasing on `u >= 0`, preserving exact rank order while saving CPU cycles",
      "No — drops negative coordinates",
      "No — reverses neighbor sorting",
      "Only works for K=1"
    ],
    "answerIndex": 0,
    "explanation": "Wait: remember if reporting exact distances or computing `1/d` weights afterward, restore `sqrt()` on top-K!"
  },
  {
    "id": "knn-mq-034",
    "topic": "Topic 3: Euclidean distance",
    "level": "Basic",
    "question": "In 1-dimensional feature space (`d = 1`), what does Euclidean distance simplify to?",
    "options": [
      "Absolute difference `|x₁ - x₂|`, identical to 1D Manhattan distance",
      "Squared difference `(x₁ - x₂)²`",
      "Always 1.0",
      "Chebyshev squared"
    ],
    "answerIndex": 0,
    "explanation": "√(Δx²) simplifies strictly to |Δx|."
  },
  {
    "id": "knn-mq-035",
    "topic": "Topic 3: Euclidean distance",
    "level": "Basic",
    "question": "Compute Euclidean distance between orthogonal One-Hot vectors `[1, 0, 0]` and `[0, 1, 0]`.",
    "options": [
      "√2 ≈ 1.4142",
      "2.000",
      "1.000",
      "0.000"
    ],
    "answerIndex": 0,
    "explanation": "√(1² + 1² + 0²) = √2 equally across EVERY distinct pair of One-Hot categories!"
  },
  {
    "id": "knn-mq-036",
    "topic": "Topic 3: Euclidean distance",
    "level": "Intermediate",
    "question": "What happens to all pairwise Euclidean distances if you shift EVERY feature coordinate identically by `+500`?",
    "options": [
      "Zero change (100% translation-invariant), because `(a+500) - (b+500) = a - b` cancels `+500` completely",
      "All distances grow by +500",
      "Distances square",
      "Divides distances by 500"
    ],
    "answerIndex": 0,
    "explanation": "Note centering (`- mean`) preserves distances; dividing different columns by unequal spreads changes relative geometry!"
  },
  {
    "id": "knn-mq-037",
    "topic": "Topic 3: Euclidean distance",
    "level": "Advanced",
    "question": "How does the Gram identity `||x - y||² = ||x||² + ||y||² - 2 (x · y)` accelerate sklearn `algorithm='brute'`?",
    "options": [
      "Computes huge `(M × N)` pairwise distance matrices cleanly in ONE C/BLAS matrix multiplication call",
      "Avoids floating point numbers",
      "Turns Euclidean into Cosine",
      "Eliminates feature scaling requirements"
    ],
    "answerIndex": 0,
    "explanation": "Requires clamping tiny negative rounding residuals to `>= 0.0` before `sqrt()`."
  },
  {
    "id": "knn-mq-038",
    "topic": "Topic 3: Euclidean distance",
    "level": "Intermediate",
    "question": "If a dataset accidentally includes an EXACT duplicate copy of Feature `X1` (`X2 == X1`), how does Euclidean KNN react?",
    "options": [
      "Counts `X1` twice in squared sums, silently inflating `X1`'s influence `√2×` over other features!",
      "Ignores identical columns automatically",
      "Throws SingularMatrixError",
      "Cancels X1 out cleanly"
    ],
    "answerIndex": 0,
    "explanation": "Deduplicating collinear / duplicate columns keeps metric weighting fair."
  },
  {
    "id": "knn-mq-039",
    "topic": "Topic 3: Euclidean distance",
    "level": "Basic",
    "question": "Which Python standard library function computes overflow-safe Euclidean length cleanly: `math.hypot(*deltas)`?",
    "options": [
      "`math.hypot` scales by largest absolute delta internally before squaring, avoiding float overflow/underflow",
      "`math.pow`",
      "`math.fabs`",
      "`sum()` alone"
    ],
    "answerIndex": 0,
    "explanation": "Clean built-in helper in Python 3.8+."
  },
  {
    "id": "knn-mq-040",
    "topic": "Topic 3: Euclidean distance",
    "level": "Basic",
    "question": "Why is `d_E(A, B)` guaranteed to equal `d_E(B, A)` for all numeric arrays A and B?",
    "options": [
      "Because `(a_j - b_j)² == (b_j - a_j)²` identically across every coordinate",
      "Python sorts inputs first",
      "Bias term balances signs",
      "MinMax bounds equal 1"
    ],
    "answerIndex": 0,
    "explanation": "Squaring differences makes distance strictly symmetric."
  },
  {
    "id": "knn-mq-041",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Basic",
    "question": "Increasing hyperparameter `K` smoothly shifts KNN along the Bias–Variance tradeoff in which direction?",
    "options": [
      "Variance DECREASES (smoother predictions) while Bias INCREASES (coarser locality)",
      "Both Bias and Variance jump upward",
      "Variance increases while Bias drops to 0",
      "Zero effect on Bias or Variance"
    ],
    "answerIndex": 0,
    "explanation": "Larger neighborhoods average over more samples, trading local crispness for stability."
  },
  {
    "id": "knn-mq-042",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Basic",
    "question": "What happens when you blindly set `K = N` (entire training sample size) on a 70/30 binary dataset?",
    "options": [
      "Every query predicts the global 70% majority class everywhere — total high-bias Underfitting!",
      "Perfect 100% Test Accuracy",
      "Overfits every individual noise point",
      "Throws DivisionError"
    ],
    "answerIndex": 0,
    "explanation": "Locality disappears entirely when all N instances vote on every point."
  },
  {
    "id": "knn-mq-043",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Basic",
    "question": "Why should binary KNN practitioners pick odd values of K (3, 5, 7, ...) when using uniform voting?",
    "options": [
      "Strictly eliminates 50%–50% voting tie deadlocks across 2 classes",
      "Even integers are unsupported in scikit-learn",
      "Odd K improves distance calculation speed",
      "Odd K automatically scales inputs"
    ],
    "answerIndex": 0,
    "explanation": "An odd voter count guarantees a strict majority among two competing classes."
  },
  {
    "id": "knn-mq-044",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Intermediate",
    "question": "True or False: Picking odd `K = 3` guarantees ZERO voting ties in a 3-class (`Apple, Orange, Mango`) problem.",
    "options": [
      "FALSE — votes can split `[1, 1, 1]` evenly across 3 classes even when K is odd!",
      "TRUE — odd K prevents ties across ANY number of classes",
      "TRUE only when features are scaled",
      "TRUE only with Manhattan distance"
    ],
    "answerIndex": 0,
    "explanation": "Odd K guarantees zero ties ONLY when number of classes equals 2!"
  },
  {
    "id": "knn-mq-045",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Intermediate",
    "question": "Suppose a binary dataset of `N = 100` has ONLY 4 minority positives (96 negatives). Why does blindly picking rule-of-thumb `K = √100 ≈ 11` fail badly?",
    "options": [
      "Even if all 4 positives gather nearest the query, 7 negatives still join the K=11 vote and outvote them `7 vs 4` everywhere!",
      "Because 11 is prime",
      "Distances turn infinite",
      "StandardScaler drops Class 1"
    ],
    "answerIndex": 0,
    "explanation": "Never pick uniform `K >= 2 * minority_count` on skewed classes!"
  },
  {
    "id": "knn-mq-046",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Basic",
    "question": "If `K=1` gives Train=100% / Val=72%, `K=5` gives Train=91% / Val=88%, and `K=25` gives Train=77% / Val=76%, pick optimal K.",
    "options": [
      "K = 5 (peak Validation score inside Bias-Variance sweet spot)",
      "K = 1 (highest Training score)",
      "K = 25 (smallest train-val gap)",
      "Average K=15"
    ],
    "answerIndex": 0,
    "explanation": "Highest out-of-sample Validation accuracy wins cleanly."
  },
  {
    "id": "knn-mq-047",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Intermediate",
    "question": "If `K=3` and `K=7` tie identically at `86.5%` Cross-Validation accuracy on slightly noisy clinic records, which should you deploy?",
    "options": [
      "K = 7 — equal validation performance with greater resilience against individual noisy outliers",
      "K = 3 strictly",
      "Drop to K = 1",
      "Set K = N"
    ],
    "answerIndex": 0,
    "explanation": "Larger tied K offers smoother, more noise-tolerant margins."
  },
  {
    "id": "knn-mq-048",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Advanced",
    "question": "How does `Leave-One-Out Cross Validation (LOOCV)` evaluate candidate `K = 1, 3, ..., 25` cleanly on small KNN datasets?",
    "options": [
      "Computes N×N distance matrix once (masking diagonal `i==j`), then slices top-K across all K in milliseconds!",
      "Must refit StandardScaler + gradients N times per K",
      "Identical to evaluating K=1 training error",
      "Requires doubling dataset size"
    ],
    "answerIndex": 0,
    "explanation": "Lazy memorization lets LOOCV sweep all K values extremely quickly."
  },
  {
    "id": "knn-mq-049",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Intermediate",
    "question": "Where MUST optimal K be tuned so reported final Test metrics stay unbiased?",
    "options": [
      "On Validation / Cross-Validation splits ONLY (never tune K using `X_test`)",
      "Using `X_test` accuracy directly",
      "Using `K=1` Training accuracy",
      "Strictly by `√N` without testing"
    ],
    "answerIndex": 0,
    "explanation": "Picking hyperparameters against `X_test` leaks test labels into model selection."
  },
  {
    "id": "knn-mq-050",
    "topic": "Topic 4: Choosing the value of K",
    "level": "Intermediate",
    "question": "Why is `K > N` physically impossible inside `KNeighborsClassifier`?",
    "options": [
      "You cannot select more neighbors than exist inside the stored training dataset (`K <= N` always)",
      "Sklearn caps K at 10",
      "Euclidean distance forbids K > 5",
      "Bias turns negative"
    ],
    "answerIndex": 0,
    "explanation": "Exceeding N triggers `ValueError: Expected n_neighbors <= n_samples_fit`."
  },
  {
    "id": "knn-mq-051",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Basic",
    "question": "How do `weights='uniform'` and `weights='distance'` treat neighbors retrieved at `[d=0.2 (C0), d=2.0 (C1), d=2.5 (C1)]`?",
    "options": [
      "Uniform picks Class 1 (2 vs 1); Distance-Weighted (`1/d`) picks Class 0 (`5.0` vs `0.5 + 0.4 = 0.9`!)",
      "Both pick Class 1",
      "Both pick Class 0",
      "Uniform picks Class 0"
    ],
    "answerIndex": 0,
    "explanation": "Inverse distance strongly prioritizes the extremely close `d=0.2` peer over distant neighbors."
  },
  {
    "id": "knn-mq-052",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Basic",
    "question": "Which runtime crash occurs in naive custom Python `weight = 1.0 / d` when a query hits an identical training point (`d = 0.0`)?",
    "options": [
      "`ZeroDivisionError: float division by zero`",
      "`OverflowError`",
      "`ValueError: NaN labels`",
      "`MemoryError`"
    ],
    "answerIndex": 0,
    "explanation": "Always handle `if d == 0.0` explicitly or add small epsilon `+ 1e-9`."
  },
  {
    "id": "knn-mq-053",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Intermediate",
    "question": "When do `weights='uniform'` and `weights='distance'` produce 100% IDENTICAL outputs on ANY dataset?",
    "options": [
      "Whenever `K = 1` (a single voter takes 100% vote share regardless of scaling factor!)",
      "Whenever `K = 5`",
      "Whenever data is StandardScaled",
      "Whenever Manhattan distance is used"
    ],
    "answerIndex": 0,
    "explanation": "Weighting only redistributes votes across 2 or more neighbors."
  },
  {
    "id": "knn-mq-054",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Intermediate",
    "question": "In `K=4` Uniform deadlock (`2 Approved vs 2 Rejected`) where `Approved` neighbors sit at `d=0.4, 0.6` and `Rejected` sit at `d=2.1, 2.5`, how does `1/d` resolve the tie?",
    "options": [
      "Approved scores `2.50 + 1.67 = 4.17` vs Rejected `0.48 + 0.40 = 0.88` -> Approved wins decisively (~82.6%)!",
      "Remains deadlocked 2–2",
      "Rejected wins",
      "Rejects query as outlier"
    ],
    "answerIndex": 0,
    "explanation": "Continuous `1/d` weights cleanly break even-K deadlocks toward closer consensus."
  },
  {
    "id": "knn-mq-055",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Intermediate",
    "question": "When can `weights='distance'` perform WORSE than `weights='uniform'`?",
    "options": [
      "When a single mislabeled noisy outlier sits right next to query at tiny distance `d = 0.02`, overpowering clean surrounding consensus",
      "When dataset has zero label noise",
      "When N > 1000",
      "When classes are balanced"
    ],
    "answerIndex": 0,
    "explanation": "Uniform limits every noisy sample cleanly to max 1.0 equal vote."
  },
  {
    "id": "knn-mq-056",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Basic",
    "question": "Compute normalized weighted Class-1 probability if Class 1 weights sum to `3.0` and Class 0 weights sum to `1.0`.",
    "options": [
      "3.0 / (3.0 + 1.0) = 0.75 (75%)",
      "0.333",
      "3.00",
      "0.50"
    ],
    "answerIndex": 0,
    "explanation": "Divide winning class weight sum by total weight sum across all K neighbors."
  },
  {
    "id": "knn-mq-057",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Advanced",
    "question": "What advantage does Gaussian RBF kernel weighting `w_i = exp(-d_i² / (2σ²))` hold over `1 / d_i`?",
    "options": [
      "Remains smoothly bounded inside `(0, 1]` with `w = 1.0` at exact match `d = 0`, preventing infinite zero-division blowups completely",
      "Always runs 100x faster than uniform",
      "Eliminates hyperparameter σ",
      "Ignores distance beyond 0"
    ],
    "answerIndex": 0,
    "explanation": "Smooth Gaussian kernel caps weight cleanly at 1.0 for duplicate queries."
  },
  {
    "id": "knn-mq-058",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Intermediate",
    "question": "Does switching between `weights='uniform'` and `weights='distance'` change WHICH K neighbors are retrieved?",
    "options": [
      "NO — neighborhood selection depends strictly on distance metric & K; `weights` alters only vote weighting among those exact K peers",
      "YES — distance weights retrieve completely different indices",
      "Only when K=3",
      "Only for Manhattan distance"
    ],
    "answerIndex": 0,
    "explanation": "Retrieval step precedes aggregation step cleanly."
  },
  {
    "id": "knn-mq-059",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Basic",
    "question": "If all K=5 neighbors around query Q belong strictly to Class 0, compare uniform vs distance-weighted output.",
    "options": [
      "Both output Class 0 with 100.0% (`1.00`) probability unconditionally",
      "Distance gives 0.50",
      "Uniform ties",
      "Throws IndexError"
    ],
    "answerIndex": 0,
    "explanation": "Unanimous consensus stays 100% invariant to weighting scheme."
  },
  {
    "id": "knn-mq-060",
    "topic": "Topic 5: Nearest-neighbour voting",
    "level": "Basic",
    "question": "Even under equal `weights='distance'` (`1/d`), what rare geometric case can STILL tie `A vs B` at `K=2`?",
    "options": [
      "Point A and Point B sit at exact EQUAL distances `d(Q, A) == d(Q, B)`!",
      "Impossible for floats",
      "Only when d=0",
      "Only when scaling failed"
    ],
    "answerIndex": 0,
    "explanation": "Symmetric distances yield equal `1/d` weights too."
  },
  {
    "id": "knn-mq-061",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "Why MUST `StandardScaler` sit INSIDE a `Pipeline` during KNN Cross-Validation rather than running on full `X` beforehand?",
    "options": [
      "Fitting scaler globally beforehand leaks Validation/Test mean & variance into training coordinates!",
      "Sklearn forbids calling StandardScaler separately",
      "Pipelines compute faster CPU distances",
      "KNN rejects NumPy arrays without Pipeline"
    ],
    "answerIndex": 0,
    "explanation": "Atomic `Pipeline` refits scaler strictly inside every CV training fold automatically."
  },
  {
    "id": "knn-mq-062",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "Inside `Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())])`, what dict key tunes `n_neighbors` in `GridSearchCV`?",
    "options": [
      "'knn__n_neighbors'",
      "'n_neighbors'",
      "'knn.n_neighbors'",
      "'scaler__n_neighbors'"
    ],
    "answerIndex": 0,
    "explanation": "Double underscore `<step_name>__<param>` targets nested estimator hyperparameters cleanly."
  },
  {
    "id": "knn-mq-063",
    "topic": "Topic 6: KNN classification",
    "level": "Intermediate",
    "question": "What catastrophic bug happens if an uncleaned `Customer_ID` column (`1001..5000`) stays inside numeric features `X` for KNN?",
    "options": [
      "Arbitrary ID differences dominate Euclidean sums, classifying customers by registration order instead of behavior!",
      "Python crashes on integers > 1000",
      "StandardScaler drops ID columns automatically",
      "Votes flip negative"
    ],
    "answerIndex": 0,
    "explanation": "Always inspect and drop non-predictive IDs and timestamps strictly before pipelines!"
  },
  {
    "id": "knn-mq-064",
    "topic": "Topic 6: KNN classification",
    "level": "Intermediate",
    "question": "Which sklearn method reveals the EXACT historical neighbor indices & distances explaining a prediction?",
    "options": [
      "`knn.kneighbors(X_query_scaled)`",
      "`knn.coef_`",
      "`knn.feature_importances_`",
      "`knn.decision_function()`"
    ],
    "answerIndex": 0,
    "explanation": "Enables intuitive twin-based explanations ('Closest historical twins are Customer #12 and #47!')."
  },
  {
    "id": "knn-mq-065",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "How does `KNeighborsClassifier` solve circular or XOR decision clusters without polynomial feature engineering?",
    "options": [
      "Local neighborhood voting traces jagged or curved islands naturally around local pockets",
      "Transforms inputs automatically via x²",
      "Runs Softmax across linear weights",
      "Divides features by bias"
    ],
    "answerIndex": 0,
    "explanation": "Non-parametric proximity naturally adapts to non-linear cluster geometry."
  },
  {
    "id": "knn-mq-066",
    "topic": "Topic 6: KNN classification",
    "level": "Intermediate",
    "question": "If a medical clinic wants high Recall with `K=5` KNN (`P = 0.40` means 2 of 5 neighbors sick), how can it catch borderline cases without switching classifiers?",
    "options": [
      "Threshold `(pipe.predict_proba(X)[:, 1] >= 0.35)` cleanly on probability outputs!",
      "Drop K=5 to K=0",
      "Set `fit_intercept=False`",
      "Multiply distances by -1"
    ],
    "answerIndex": 0,
    "explanation": "Custom decision thresholds apply directly to KNN `.predict_proba()` just like Logistic Regression."
  },
  {
    "id": "knn-mq-067",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "What error occurs if a serialized `knn` classifier runs on raw unscaled test values because `scaler.pkl` wasn't saved with it?",
    "options": [
      "Silent inaccurate garbage predictions comparing raw inputs (₹50,000) directly against Z-score training rows (-1..+1)!",
      "Python raises TypeError automatically",
      "KNN rescales incoming inputs automatically",
      "Output flips multiclass labels"
    ],
    "answerIndex": 0,
    "explanation": "Always pickle the unified `Pipeline` containing both preprocessing and KNN!"
  },
  {
    "id": "knn-mq-068",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "Why pass `stratify=y` inside `train_test_split(X, y, stratify=y)` for imbalanced KNN?",
    "options": [
      "Preserves identical rare class proportions in Train and Test splits so minority neighborhoods don't disappear randomly",
      "Doubles test samples",
      "Eliminates scaling requirements",
      "Sorts distances automatically"
    ],
    "answerIndex": 0,
    "explanation": "Essential split hygiene for imbalanced classification datasets."
  },
  {
    "id": "knn-mq-069",
    "topic": "Topic 6: KNN classification",
    "level": "Intermediate",
    "question": "What happens if an unseen test city `'Siliguri'` arrives at an `OneHotEncoder` trained without `handle_unknown='ignore'`?",
    "options": [
      "Crashes production inference with `ValueError: Found unknown categories`",
      "Sets city weight to 0.5 silently",
      "Matches nearest alphabetical city `'Shyamnagar'`",
      "Uses Manhattan instead of Euclidean"
    ],
    "answerIndex": 0,
    "explanation": "Set `handle_unknown='ignore'` defensively on all categorical encoders."
  },
  {
    "id": "knn-mq-070",
    "topic": "Topic 6: KNN classification",
    "level": "Basic",
    "question": "When should you compare fitted KNN directly against `LogisticRegression` & `DummyClassifier` on identical folds?",
    "options": [
      "Always! If compact O(d) Logistic Regression ties O(N·d) KNN accuracy cleanly, Logistic Regression is leaner and safer in production",
      "Never compare non-parametric vs parametric",
      "Only on regression problems",
      "Only when N < 20"
    ],
    "answerIndex": 0,
    "explanation": "Always weigh predictive gain against inference latency and memory cost."
  },
  {
    "id": "knn-mq-071",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Basic",
    "question": "Between Decision Trees and KNN, which critically depends on Feature Scaling and why?",
    "options": [
      "KNN strictly requires scaling because distance sums mix different column units directly; Decision Trees split 1 feature at a time cleanly",
      "Decision Trees require scaling while KNN is scale-invariant",
      "Both break without Z-scores identically",
      "Neither uses column magnitudes"
    ],
    "answerIndex": 0,
    "explanation": "Tree thresholds shift transparently with units; cross-axis distance math breaks completely without scaling."
  },
  {
    "id": "knn-mq-072",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Basic",
    "question": "Query `Q=(Age 25, ₹40k)` compares against `A=(Age 25, ₹30k)` and `B=(Age 58, ₹40k)`. Which sits closer under UNSCALED Euclidean?",
    "options": [
      "B (`d = 33.0`) looks vastly closer than A (`d = 10,000.0`) solely because Rupee scale dwarfs Years!",
      "A sits closer unscaled",
      "Exact tie at d=500",
      "Age dominates raw distance"
    ],
    "answerIndex": 0,
    "explanation": "₹10,000 squared = 100,000,000 erases a 33-year age gap (1,089) completely!"
  },
  {
    "id": "knn-mq-073",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Intermediate",
    "question": "When does `StandardScaler` / `RobustScaler` handle heavy financial outliers far better than `MinMaxScaler`?",
    "options": [
      "When one extreme ₹10Cr outlier stretches `max - min`, compressing 99% of normal incomes into a tiny sliver `[0.001, 0.005]` under MinMax",
      "MinMax ignores outliers naturally",
      "StandardScaler bounds outputs strictly inside [0, 1]",
      "RobustScaler drops extreme labels"
    ],
    "answerIndex": 0,
    "explanation": "Extreme min/max bounds squash normal interior resolution severely."
  },
  {
    "id": "knn-mq-074",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Basic",
    "question": "Write the exact `StandardScaler` transformation applied to test observation `x_new`.",
    "options": [
      "`(x_new - μ_train) / σ_train` (strictly using frozen training statistics!)",
      "`(x_new - μ_test) / σ_test`",
      "`(x_new - x_min) / μ_train`",
      "`(x_new) / σ_new`"
    ],
    "answerIndex": 0,
    "explanation": "Using test statistics or calling `.fit_transform` on incoming data leaks/corrupts scale consistency."
  },
  {
    "id": "knn-mq-075",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Intermediate",
    "question": "Does switching from Euclidean (`p=2`) to Manhattan (`p=1`) remove the need for Feature Scaling on mixed `(Years, ₹)` data?",
    "options": [
      "NO! `|₹40k - ₹30k| = 10,000` still overwhelms `|58 - 25| = 33` by 300× under Manhattan L₁ too!",
      "YES — L₁ removes square dominance so units don't matter",
      "Only Chebyshev ignores scaling",
      "Cosine requires MinMax first"
    ],
    "answerIndex": 0,
    "explanation": "All raw multi-axis distance metrics (`L₁`, `L₂`, `L∞`) demand unit scaling."
  },
  {
    "id": "knn-mq-076",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Basic",
    "question": "What happens if a developer accidentally passes discrete target labels `y_train` (`0/1`) into `StandardScaler.fit_transform()`?",
    "options": [
      "Converts discrete labels into floating Z-scores breaking `KNeighborsClassifier` with `Unknown label type: continuous`!",
      "Improves test F1 cleanly",
      "Converts binary into 3-class",
      "Prevents tie votes"
    ],
    "answerIndex": 0,
    "explanation": "Scale feature matrix `X` ONLY; never scale discrete target labels `y`."
  },
  {
    "id": "knn-mq-077",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Intermediate",
    "question": "Why do many beginners falsely conclude 'KNN works fine unscaled' after experimenting strictly on the `Iris` dataset?",
    "options": [
      "All 4 Iris petal/sepal features ALREADY share identical `centimeter` scale (~0.1–7.9 cm)!",
      "Iris has categorical strings",
      "Sklearn scales Iris internally by default",
      "Iris has only 1 feature"
    ],
    "answerIndex": 0,
    "explanation": "Mixed units like Age + Income + Square Feet immediately expose unscaled breakdowns."
  },
  {
    "id": "knn-mq-078",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Advanced",
    "question": "When can blind `StandardScaler` actually HURT KNN accuracy slightly?",
    "options": [
      "When useless high-noise tiny-variance columns (`std=0.01`) get boosted symmetrically up to `std=1.0`, shouting just as loudly as true signal features!",
      "Never — StandardScaler improves every feature mathematically",
      "Only when N < 50",
      "Only with K=3"
    ],
    "answerIndex": 0,
    "explanation": "Why dropping irrelevant noise columns BEFORE scaling keeps scaled neighborhoods sharp."
  },
  {
    "id": "knn-mq-079",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Intermediate",
    "question": "Compute `MinMaxScaler` values for `[10, 20, 30, 50]` on training split, plus unseen test value `x = 60`.",
    "options": [
      "Train `[0.0, 0.25, 0.50, 1.00]`; unseen test `x=60` maps cleanly to `1.25`!",
      "Train `[0, 0.25, 0.5, 1]`; test caps at `1.00`",
      "Test refits max=60",
      "Error: value out of bounds"
    ],
    "answerIndex": 0,
    "explanation": "Frozen `(min=10, max=50)` maps `(60 - 10)/40 = 1.25` cleanly preserving proportional distance outside bounds."
  },
  {
    "id": "knn-mq-080",
    "topic": "Topic 7: Effect of feature scaling on KNN",
    "level": "Basic",
    "question": "Which `RobustScaler` parameters normalize skewed feature columns cleanly?",
    "options": [
      "Subtracts sample `Median` and divides by `IQR (Q3 - Q1)`",
      "Subtracts Mean and divides by Max",
      "Divides by Minimum only",
      "Takes natural log directly"
    ],
    "answerIndex": 0,
    "explanation": "Resistant to extreme tail outliers skewing distance denominator."
  },
  {
    "id": "knn-mq-081",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Intermediate",
    "question": "Quantify the Curse of Dimensionality: In `d = 50` uniform dimensions, capturing 10% (`f = 0.10`) of volume requires spanning what axis edge fraction (`0.10^(1/50)`)?",
    "options": [
      "~95.5% of EVERY axis — neighborhood stops being local completely!",
      "10.0% of every axis",
      "2.0% of every axis",
      "50.0% of every axis"
    ],
    "answerIndex": 0,
    "explanation": "High-D hypercube volume pushes points out toward corners, collapsing distance locality."
  },
  {
    "id": "knn-mq-082",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "Which dimensionality-reduction step inside a Pipeline rescues KNN accuracy on 80 correlated noisy features?",
    "options": [
      "Feature Selection (`SelectKBest`) or `PCA(n_components=10)` fit strictly on `X_train` before KNN",
      "Increasing `n_neighbors` to 99",
      "Switching from StandardScaler to unscaled raw inputs",
      "Setting `leaf_size=500`"
    ],
    "answerIndex": 0,
    "explanation": "Compressing useless noise dimensions restores clean meaningful local neighborhoods."
  },
  {
    "id": "knn-mq-083",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "State KNN's unique diagnostic capability for catching bizarre unheard-of Out-Of-Distribution (OOD) customer inputs.",
    "options": [
      "Checking nearest-neighbor distance `min_dist > radius_threshold` flags unfamiliar anomalies immediately rather than guessing blindly at 99%!",
      "OLS extrapolates smoothly",
      "Sigmoid outputs `NaN` on outliers",
      "Log-Loss rejects inputs automatically"
    ],
    "answerIndex": 0,
    "explanation": "Huge geometric gap from every known training case warns humans directly."
  },
  {
    "id": "knn-mq-084",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "Why does naive KNN fail badly on 10,000-column sparse bag-of-words text classification?",
    "options": [
      "Hits high-D Curse of Dimensionality AND sluggish `O(N·10,000)` vector scans where Multinomial Naive Bayes / Logistic Regression excel easily",
      "Strings cannot convert to TF-IDF",
      "Only supports K=2 on text",
      "Uses too little RAM"
    ],
    "answerIndex": 0,
    "explanation": "High-dimensional sparse NLP domains favor Linear / Naive Bayes classifiers over raw Euclidean KNN."
  },
  {
    "id": "knn-mq-085",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Intermediate",
    "question": "How does `(d_max - d_min) / d_min` behave as independent dimensions `d -> infinity`?",
    "options": [
      "Collapses smoothly toward `0` — closest and farthest neighbors feel almost equally distant!",
      "Grows exponentially toward infinity",
      "Locks strictly at 1.414",
      "Becomes negative"
    ],
    "answerIndex": 0,
    "explanation": "Loss of nearest-vs-farthest distance contrast erodes neighborhood voting reliability."
  },
  {
    "id": "knn-mq-086",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "How should production teams handle Missing Values (`NaN`) before `KNeighborsClassifier`?",
    "options": [
      "Impute missing cells cleanly using frozen train medians (`SimpleImputer` or `KNNImputer`) BEFORE scaling & classification",
      "Let `KNeighborsClassifier` ignore NaNs automatically",
      "Drop the entire column at inference time only",
      "Replace NaN with -999999"
    ],
    "answerIndex": 0,
    "explanation": "Raw distance math throws `ValueError` on `NaN`, and extreme sentinel `-999999` explodes distances!"
  },
  {
    "id": "knn-mq-087",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Intermediate",
    "question": "Compare `LogisticRegression` vs `KNN` when N = 2,000,000 customer rows require < 5 ms live API predictions.",
    "options": [
      "Logistic Regression wins cleanly (`O(d)` sub-millisecond dot product vs slow RAM-heavy `O(N·d)` KNN scans)",
      "KNN wins since `.fit()` takes 0 ms",
      "Both take identical 1 ms",
      "Trees never beat 5 ms"
    ],
    "answerIndex": 0,
    "explanation": "Millions of instances favor Eager parametric models or specialized ANN graph indices (FAISS/HNSW)."
  },
  {
    "id": "knn-mq-088",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "Name an authentic scenario where KNN IS strongly preferred over linear Logistic Regression.",
    "options": [
      "Dense low-dimensional (`d <= 10`) geographic lat/lon zones or multi-island non-linear clusters with `N <= 30,000`",
      "1M sparse text documents",
      "Linear bank scoring needing explicit RBI log-odds weights",
      "Heavy-missing data without imputation"
    ],
    "answerIndex": 0,
    "explanation": "Compact, clean, non-linear spatial geometry plays directly to KNN's natural strength."
  },
  {
    "id": "knn-mq-089",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Advanced",
    "question": "Can `Edited Nearest Neighbours (ENN)` clean dirty boundary labels before serving KNN?",
    "options": [
      "Yes — removes noisy training points misclassified by their own neighbors, sharpening boundaries and trimming N simultaneously",
      "Doubles random label noise",
      "Forces K = 1 everywhere",
      "Converts KNN into K-Means"
    ],
    "answerIndex": 0,
    "explanation": "Cleaning contradictory training outliers makes downstream neighborhoods cleaner & smaller."
  },
  {
    "id": "knn-mq-090",
    "topic": "Topic 8: Advantages and limitations of KNN",
    "level": "Basic",
    "question": "Does KNN support instant incorporation of fresh streaming labeled records without full gradient optimization?",
    "options": [
      "Yes — new labeled rows immediately influence the next query lookup once appended cleanly to the scaled reference bank",
      "No — demands full 1,000-epoch retrain",
      "Only if K=1",
      "Only under L∞ metric"
    ],
    "answerIndex": 0,
    "explanation": "No iterative fitting cycle required."
  },
  {
    "id": "knn-mq-091",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Basic",
    "question": "In Fruit sorting `(Weight 120–170g, Sweetness 3.5–9.0)` with Min-Max bounds, compute scaled Query `(148g, 8.0)`.",
    "options": [
      "w_s = (148-120)/50 = 0.560; s_s = (8.0-3.5)/5.5 = 0.818",
      "(0.560, 0.500)",
      "(148, 8.0)",
      "(0.818, 0.560)"
    ],
    "answerIndex": 0,
    "explanation": "Check `(148 - 120) / (170 - 120) = 28/50 = 0.56` and `(8 - 3.5) / 5.5 = 0.818`."
  },
  {
    "id": "knn-mq-092",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Intermediate",
    "question": "For sweet small Query `(138g, 8.8)`, unscaled Euclidean chooses sour Orange F4 `(140g, 3.5)` (`d=5.66`) over Mango F6 `(125g, 9.0)` (`d=13.00`) because:",
    "options": [
      "13g raw weight gap squared (169) vastly outweighed the 5.3-point sweetness gap squared (28.09) without scaling!",
      "Oranges are naturally sweeter than Mangoes",
      "Query was malformed text",
      "K=3 forces Orange always"
    ],
    "answerIndex": 0,
    "explanation": "Classic vivid numeric proof showing why grams cannot compare unscaled with 1–10 taste ratings."
  },
  {
    "id": "knn-mq-093",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Basic",
    "question": "With scaled top-3 neighbors `#1 F1 Apple (0.186)`, `#2 F2 Apple (0.449)`, `#3 F6 Mango (0.495)`, what do Uniform K=3 and Distance K=3 predict?",
    "options": [
      "Both predict Apple (Uniform 66.7%; Distance-Weighted 79.0%)",
      "Both predict Mango",
      "Uniform Apple, Distance Mango",
      "3-way tie"
    ],
    "answerIndex": 0,
    "explanation": "Closer F1 Apple dominates both counts and 1/d score sums."
  },
  {
    "id": "knn-mq-094",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Intermediate",
    "question": "Wait: At `K = 5` for `(148g, 8.0)` (`F1 Apple, F2 Apple, F6 Mango, F5 Mango, F3 Orange`), what vote dilemma occurs under Uniform voting?",
    "options": [
      "A `2 Apple vs 2 Mango vs 1 Orange` tie occurs EVEN THOUGH `K = 5` is odd!",
      "Unanimous Apple win",
      "Orange wins 3–2",
      "ValueError thrown"
    ],
    "answerIndex": 0,
    "explanation": "Proves clearly why `weights='distance'` matters for multiclass even under odd K!"
  },
  {
    "id": "knn-mq-095",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Basic",
    "question": "Does `KNeighborsClassifier` require One-Hot encoding target strings `['Apple', 'Orange', 'Mango']` inside `y_train`?",
    "options": [
      "No — scikit-learn natively accepts string target arrays in `y_train` directly (only features `X` need numeric scaling/encoding!)",
      "Yes — strings crash `.fit()`",
      "Only integers 0/1 allowed",
      "Must hash fruit strings to floats"
    ],
    "answerIndex": 0,
    "explanation": "Target class names map automatically inside `model.classes_`."
  },
  {
    "id": "knn-mq-096",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Intermediate",
    "question": "How does scikit-learn order `classes_` columns when fitted on `['Orange', 'Apple', 'Mango']`?",
    "options": [
      "Alphabetically: `['Apple', 'Mango', 'Orange']` (note `'Mango'` sits BEFORE `'Orange'`!)",
      "Insertion order `['Orange', 'Apple', 'Mango']`",
      "Sorted by class count descending",
      "Random order per run"
    ],
    "answerIndex": 0,
    "explanation": "Always inspect `model.classes_` before slicing `predict_proba` columns!"
  },
  {
    "id": "knn-mq-097",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Basic",
    "question": "What error fires if you test `K = 7` on the 6-fruit training dataset (`N = 6`)?",
    "options": [
      "`ValueError: Expected n_neighbors <= n_samples_fit` (cannot request 7 neighbors from 6 stored items!)",
      "Returns Global Mode",
      "Repeats F1 twice",
      "Caps silently at 6"
    ],
    "answerIndex": 0,
    "explanation": "Keep `1 <= K <= N` strictly."
  },
  {
    "id": "knn-mq-098",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Intermediate",
    "question": "Suppose a huge `450g` Jackfruit arrives cleanly (`w_s = 6.60`). How can our fruit classifier avoid mislabeling it confidently as an Apple?",
    "options": [
      "Inspect `.kneighbors()` minimum distance — flagging `d_min > 1.5` as `'Unknown / Exotic Fruit'` out-of-distribution alert!",
      "Increase K=6",
      "Refit MinMax bounds to 450g",
      "Switch to Logistic Regression"
    ],
    "answerIndex": 0,
    "explanation": "Proximity distance alerts reject far anomalies cleanly."
  },
  {
    "id": "knn-mq-099",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Basic",
    "question": "When adding nominal fruit `Color = ['Red', 'Orange', 'Yellow']` as a 3rd input feature, encode it cleanly via:",
    "options": [
      "One-Hot binary columns `[is_Red, is_Orange, is_Yellow]` aligned comfortably with `[0, 1]` MinMax numeric scales",
      "Arbitrary integers Red=1, Orange=2, Yellow=3",
      "Alphabetical ASCII sum",
      "Leave raw string inside Euclidean array"
    ],
    "answerIndex": 0,
    "explanation": "Prevents fake ordinal arithmetic while giving identical `√2` spacing across distinct colors."
  },
  {
    "id": "knn-mq-100",
    "topic": "Topic 9: Worked Example 1 (Fruit)",
    "level": "Intermediate",
    "question": "Verify hand calculation: scaled distance between `(0.560, 0.818)` and F2 Apple `(1.000, 0.727)`.",
    "options": [
      "√(0.440² + 0.091²) = √(0.1936 + 0.0083) ≈ 0.449",
      "0.186",
      "0.811",
      "0.531"
    ],
    "answerIndex": 0,
    "explanation": "Matches #2 neighbor distance cleanly."
  },
  {
    "id": "knn-mq-101",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "Compute cohort mean and population std (`ddof=0`) for Barrackpore Study Hours `[2.0, 3.5, 5.5, 6.5, 7.5]`.",
    "options": [
      "μ = 5.0 hrs, σ = √(20/5) = exact 2.00 hrs",
      "μ = 5.0 hrs, σ = 4.00 hrs",
      "μ = 4.5 hrs, σ = 1.50 hrs",
      "μ = 5.5 hrs, σ = 2.50 hrs"
    ],
    "answerIndex": 0,
    "explanation": "Clean variance `20.0 / 5 = 4.0 => σ = 2.00`."
  },
  {
    "id": "knn-mq-102",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "With cohort `μ=(5.0h, 75.4%)` and `σ=(2.00h, 13.57%)`, compute Z-score for Query `(4.8 hrs, 74.0%)`.",
    "options": [
      "(-0.100, -0.103)",
      "(+0.100, +0.103)",
      "(-0.20, -1.40)",
      "(-1.50, -1.50)"
    ],
    "answerIndex": 0,
    "explanation": "Both hours and attendance sit ~0.10 SD just below cohort center."
  },
  {
    "id": "knn-mq-103",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Intermediate",
    "question": "For Query `(4.8h, 74%)` with top-3 Z-score distances `Tuhina Safe (0.565)`, `Debangshu At-Risk (0.931)`, `Abhronila Safe (1.175)`, compare Uniform K=3 vs `1/d` Weighted probability.",
    "options": [
      "Uniform = 66.7% Safe (2 vs 1); Distance-Weighted rises to ~70.9% Safe",
      "Uniform = 33.3%; Weighted = 29.1%",
      "Both 100% Safe",
      "Both predict At-Risk"
    ],
    "answerIndex": 0,
    "explanation": "Closer top neighbor Tuhina (`1/0.565 = 1.77`) elevates confidence gently."
  },
  {
    "id": "knn-mq-104",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Intermediate",
    "question": "Why did UNSCALED KNN falsely pair `(7.5 hrs, 66% Attend)` close to `Debangshu (3.5 hrs, 65% At-Risk)`?",
    "options": [
      "Raw `1%` attendance proximity completely overpowered the 4-hour daily study gap (`4²=16` vs `26²=676` against Mahima `92%`)!",
      "Debangshu studied 7.5 hours",
      "Hours had negative weight",
      "Z-scores invert attendance"
    ],
    "answerIndex": 0,
    "explanation": "Raw range 55–92% dominates 2–7.5 hrs unless Z-scored."
  },
  {
    "id": "knn-mq-105",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "What happens if `K = 5` is used on a 5-student training table?",
    "options": [
      "Every student gets identical global prediction `Safe (3 vs 2 = 60%)` regardless of how zero hours they studied!",
      "Predicts 100% accuracy cleanly",
      "Picks closest twin only",
      "Crashes with DivisionError"
    ],
    "answerIndex": 0,
    "explanation": "K == N collapses completely into ZeroR global majority."
  },
  {
    "id": "knn-mq-106",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Advanced",
    "question": "Wait: Why can `KNeighborsRegressor` predict marks `<= 91` max even for a super-student studying `12 hrs, 100%` when max stored mark is `91`, whereas Linear Regression predicts `98+`?",
    "options": [
      "KNN Regressor averages stored target marks, so predictions can NEVER extrapolate outside `[min(y_train), max(y_train)]`!",
      "KNeighborsRegressor drops high features",
      "Euclidean caps above 10 hours",
      "StandardScaler clips max to 91"
    ],
    "answerIndex": 0,
    "explanation": "Non-extrapolation beyond observed training target extremes is a hallmark trait of tree & KNN regressors!"
  },
  {
    "id": "knn-mq-107",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "What Z-score maps strictly to cohort mean `(5.0 hrs, 75.4%)`?",
    "options": [
      "(0.000, 0.000) centroid origin",
      "(1.000, 1.000)",
      "(-1.000, -1.000)",
      "(5.0, 75.4)"
    ],
    "answerIndex": 0,
    "explanation": "Mean subtracted by mean gives exact zero."
  },
  {
    "id": "knn-mq-108",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Intermediate",
    "question": "Should `Final_Exam_Score` be included among KNN predictors alongside `Study_Hours` to warn struggling learners before finals?",
    "options": [
      "NO — severe post-outcome Target Leakage! Final scores aren't known before finals!",
      "Yes — boosts training R² to 99%",
      "Yes inside StandardScaler only",
      "Only if K >= 5"
    ],
    "answerIndex": 0,
    "explanation": "Strictly use pre-prediction indicators (Mock scores, Attendance, Study logs)."
  },
  {
    "id": "knn-mq-109",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "If a Barrackpore batch wants proactive nudges whenever even `P(At-Risk) >= 0.30` (with K=5), what rule implements it cleanly?",
    "options": [
      "`(pipe.predict_proba(X)[:, at_risk_col] >= 0.30)` flags anyone with `>= 2 out of 5` At-Risk twins!",
      "Lower K=1",
      "Drop Attendance column",
      "Raise K=5 to K=100"
    ],
    "answerIndex": 0,
    "explanation": "Probability thresholding works cleanly atop KNN votes too."
  },
  {
    "id": "knn-mq-110",
    "topic": "Topic 10: Worked Example 2 (Student)",
    "level": "Basic",
    "question": "What practical explanation does `.kneighbors()` give a student scoring 2-Safe vs 1-At-Risk?",
    "options": [
      "Lists the exact historical peer twins matching current habits so mentors suggest concrete target upgrades (e.g., '+0.7 hrs toward Abhronila')",
      "Prints a single weight coefficient `-0.4`",
      "Outputs cryptic gradient tensors",
      "Hides matched profiles"
    ],
    "answerIndex": 0,
    "explanation": "Actionable example-based coaching."
  },
  {
    "id": "knn-mq-111",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "For neighbors `[N1(0.45, C0), N2(0.72, C1), N3(0.85, C1), N4(1.05, C1), N5..N7(1.25..1.80, C0)]`, trace Uniform predictions for `K = 1, 3, 7`.",
    "options": [
      "K=1 -> C0 (0%) | K=3 -> C1 (67%) | K=7 -> C0 (43%) — flips `0 -> 1 -> 0`!",
      "All predict C1",
      "All predict C0",
      "K=1 -> C1, K=3 -> C0, K=7 -> C1"
    ],
    "answerIndex": 0,
    "explanation": "Vivid double-flip connecting noise overfitting (K=1) and outer cluster underfitting (K=7)."
  },
  {
    "id": "knn-mq-112",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Intermediate",
    "question": "Why did Uniform K=5 (`3 vs 2 = 60%`) show stronger resilience against close noisy outlier `N1 (d=0.45, C0)` than `1/d` Weighted K=5 (`53.8%`)?",
    "options": [
      "Because N1 sat very close (`d=0.45`), earning loud weight `1/0.45 = 2.22` in `1/d`, whereas Uniform capped noisy N1 safely at vote `1.0`!",
      "Distance weighting reverses labels",
      "Uniform ignored N1 completely",
      "K=5 had zero weights"
    ],
    "answerIndex": 0,
    "explanation": "Crucial subtlety: close noisy outliers hurt distance-weighted votes disproportionately."
  },
  {
    "id": "knn-mq-113",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "Why did expanding `K = 5 -> 9` drop accuracy cleanly across this example?",
    "options": [
      "Oversized neighborhood radius spilled outward past local Pass cluster bounds into surrounding dense Class-0 peers (High Bias Underfitting)",
      "Too few voters",
      "Float overflow",
      "Curse of dimensionality"
    ],
    "answerIndex": 0,
    "explanation": "Outer opposing cluster bleeds into local votes cleanly."
  },
  {
    "id": "knn-mq-114",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Intermediate",
    "question": "Which setting is expected to score HIGHER Cross-Validation accuracy on a heavily noisy overlapping Gaussian mixture?",
    "options": [
      "Moderately larger odd K (e.g., `K = 15–21`) averaging noisy fluctuations cleanly",
      "K = 1 memorizing individual noise",
      "K = 2 tying at borders",
      "K = N"
    ],
    "answerIndex": 0,
    "explanation": "Noisy overlapping labels need broader smoothing K to approach Bayes optimal boundaries."
  },
  {
    "id": "knn-mq-115",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Intermediate",
    "question": "On a completely noiseless fine checkerboard pattern, which end of `K` typically preserves sharp alternating cells cleanly?",
    "options": [
      "Small K (`K = 1` or `K = 3`), whereas large K blurs across square borders!",
      "K = 25",
      "K = N // 2",
      "Even K = 20"
    ],
    "answerIndex": 0,
    "explanation": "Noiseless high-frequency alternating boundaries demand tight local resolution."
  },
  {
    "id": "knn-mq-116",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "If `K=3` and `K=5` tie evenly on Validation CV at 88%, yet `K=1` scores 81%, what do we call `K=1` here?",
    "options": [
      "Overfit / High-Variance region (despite 100% Train Accuracy!)",
      "Underfit region",
      "Sweet spot",
      "Optimal baseline"
    ],
    "answerIndex": 0,
    "explanation": "Low validation + 100% train accuracy characterizes high variance overfitting."
  },
  {
    "id": "knn-mq-117",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Advanced",
    "question": "What theoretical error bound did Cover & Hart establish for `1-NN` (`K=1`) as `N -> infinity` relative to Bayes Optimal error `E*`?",
    "options": [
      "Asymptotic 1-NN error is guaranteed `<= 2 · E*` (never worse than twice theoretical Bayes error in the infinite limit!)",
      "1-NN error >= 50%",
      "Always equals exact 0%",
      "Strictly equals E* always"
    ],
    "answerIndex": 0,
    "explanation": "While finite-sample noisy data prefers larger K, 1-NN retains a classic <= 2*E* bound asymptotically!"
  },
  {
    "id": "knn-mq-118",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "Compare `RadiusNeighborsClassifier(radius=1.0)` against `KNeighborsClassifier(n_neighbors=5)` in sparse areas.",
    "options": [
      "KNN adapts radius smoothly to always gather 5 peers; RadiusNeighbors risks finding ZERO peers inside sparse pockets unless `outlier_label` is configured",
      "Both always retrieve identical counts",
      "RadiusNeighbors requires no scaling",
      "KNN crashes in sparse deserts"
    ],
    "answerIndex": 0,
    "explanation": "Fixed K adapts radius cleanly across varying density."
  },
  {
    "id": "knn-mq-119",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "Does altering `K` change the individual distances `d(q, x_i)` stored for any training row?",
    "options": [
      "NO — sorted distances remain identical; `K` purely decides where to slice the sorted rank list (`[:K]`)",
      "YES — multiplies all distances by √K",
      "YES — switches L₂ to L₁",
      "YES — clears scaler"
    ],
    "answerIndex": 0,
    "explanation": "Metric ranks rows once; K simply picks how many top ranks vote."
  },
  {
    "id": "knn-mq-120",
    "topic": "Topic 11: Worked Example 3 (Varying K)",
    "level": "Basic",
    "question": "At `K = 9` on `[N1=0, N2..4=1, N5..9=0]`, what `.predict_proba()` tuple emits for `[Class 0, Class 1]`?",
    "options": [
      "`[6/9, 3/9] = [0.667, 0.333]`",
      "`[0.333, 0.667]`",
      "`[0.500, 0.500]`",
      "`[1.000, 0.000]`"
    ],
    "answerIndex": 0,
    "explanation": "6 Class-0 votes and 3 Class-1 votes out of 9."
  },
  {
    "id": "knn-mq-121",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Basic",
    "question": "Compute Chebyshev (`L∞`), Euclidean (`L₂`), and Manhattan (`L₁`) between `P=(3, -2, 6)` and `Q=(0, 2, 6)`.",
    "options": [
      "L∞ = 4, L₂ = 5, L₁ = 7",
      "L∞ = 3, L₂ = 5, L₁ = 7",
      "L∞ = 4, L₂ = 7, L₁ = 12",
      "L∞ = 6, L₂ = 5, L₁ = 7"
    ],
    "answerIndex": 0,
    "explanation": "Δ = (3, -4, 0) -> L∞=4, L₂=√(9+16)=5, L₁=3+4=7."
  },
  {
    "id": "knn-mq-122",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Intermediate",
    "question": "Given `K=3` neighbor distances `[0.5, 1.0, 2.0]` with labels `[Fail, Pass, Pass]`, evaluate `1/d` weighted prediction & `P(Pass)`.",
    "options": [
      "Fail=2.0 vs Pass=1.5 -> Weighted flips to FAIL (P(Pass) = 1.5 / 3.5 ≈ 42.9%!)",
      "Pass wins 57.1%",
      "Pass wins 66.7%",
      "Tie 1.5 vs 1.5"
    ],
    "answerIndex": 0,
    "explanation": "Notice inverse distance flips the 2–1 Uniform Pass majority cleanly to Fail!"
  },
  {
    "id": "knn-mq-123",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Basic",
    "question": "Compute Leave-One-Out `1-NN` honest accuracy on 4 sorted 1D points `[(1, 0), (2, 0), (4, 1), (9, 1)]`.",
    "options": [
      "3 / 4 = 75.0% (Point x=4 matches x=2 at d=2 < x=9 at d=5!)",
      "4 / 4 = 100.0%",
      "2 / 4 = 50.0%",
      "1 / 4 = 25.0%"
    ],
    "answerIndex": 0,
    "explanation": "Excluding self at d=0 exposes Point 4's nearest-peer mismatch honestly."
  },
  {
    "id": "knn-mq-124",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Basic",
    "question": "Estimate scalar feature subtractions needed by brute KNN for `M = 200` queries over `N = 10,000` rows of `d = 5` dims.",
    "options": [
      "200 × 10,000 × 5 = 10,000,000 coordinate diffs",
      "200 × 5 = 1,000",
      "10,000 × 5 = 50,000",
      "200 × 10,000 = 2,000,000"
    ],
    "answerIndex": 0,
    "explanation": "Follows `O(M · N · d)` directly."
  },
  {
    "id": "knn-mq-125",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Intermediate",
    "question": "Compute Min-Max `[0, 1]` scaled value of `x = 45` given frozen train bounds `[min=15, max=65]`, plus out-of-range test `x = 80`.",
    "options": [
      "x=45 -> 0.60; x=80 -> 1.30 cleanly",
      "x=45 -> 0.60; x=80 -> 1.00",
      "x=45 -> 0.70; x=80 -> 1.30",
      "x=45 -> 0.50; x=80 -> 1.60"
    ],
    "answerIndex": 0,
    "explanation": "(45-15)/50 = 30/50 = 0.60; (80-15)/50 = 65/50 = 1.30."
  },
  {
    "id": "knn-mq-126",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Basic",
    "question": "Find Hamming distance between `[0, 1, 1, 0, 1]` and `[0, 0, 1, 1, 1]`.",
    "options": [
      "2 mismatches",
      "1 mismatch",
      "3 mismatches",
      "0 mismatches"
    ],
    "answerIndex": 0,
    "explanation": "Indices 1 and 3 differ."
  },
  {
    "id": "knn-mq-127",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Intermediate",
    "question": "Evaluate Gaussian kernel vote weight `exp(-d² / (2σ²))` with `σ = 1.0` when query hits exact clone `d = 0`.",
    "options": [
      "`exp(0) = 1.0` cleanly with zero crash!",
      "Infinity / ZeroDivisionError",
      "0.0",
      "0.368"
    ],
    "answerIndex": 0,
    "explanation": "RBF kernel caps safely at 1.0 at zero distance."
  },
  {
    "id": "knn-mq-128",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Intermediate",
    "question": "Given Confusion Tally for tuned `K=7` KNN: `TP=36, FP=4, TN=46, FN=14`. Compute Precision and Recall.",
    "options": [
      "Precision = 36/40 = 90.0%; Recall = 36/50 = 72.0%",
      "Precision = 72%; Recall = 90%",
      "Precision = 82%; Recall = 90%",
      "Precision = 36/46 = 78.3%"
    ],
    "answerIndex": 0,
    "explanation": "Verify Precision denominator = TP+FP (40), Recall denominator = TP+FN (50)."
  },
  {
    "id": "knn-mq-129",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Intermediate",
    "question": "For `d = 12` dimensions, roughly what cube edge length covers `f = 0.10` (10%) of uniform volume (`0.10^(1/12)`)?",
    "options": [
      "~0.825 (82.5% of every feature range!)",
      "0.100",
      "0.316",
      "0.500"
    ],
    "answerIndex": 0,
    "explanation": "Already >82% width at just 12 dimensions!"
  },
  {
    "id": "knn-mq-130",
    "topic": "Topic 12: Numerical Exercises",
    "level": "Basic",
    "question": "Check arithmetic invariant: If a student writes `L∞ = 6, L₂ = 5, L₁ = 8`, which value MUST contain a math typo?",
    "options": [
      "Cannot have `L∞ = 6 > L₂ = 5`! Euclidean L₂ is ALWAYS `>= Chebyshev L∞`!",
      "L₁ = 8 is impossible",
      "All three stay valid",
      "L∞ must exceed L₁"
    ],
    "answerIndex": 0,
    "explanation": "Quickly catches squaring/root mistakes on paper exams!"
  },
  {
    "id": "knn-mq-131",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "Arrange the exact leakage-free KNN engineering workflow chronologically: (1) GridSearchCV inside Pipeline for K/weights/p, (2) Stratified Train/Test Split, (3) Drop IDs & Coerce Types, (4) Single locked evaluation on Test.",
    "options": [
      "3 -> 2 -> 1 -> 4",
      "2 -> 3 -> 1 -> 4",
      "1 -> 2 -> 3 -> 4",
      "3 -> 1 -> 2 -> 4"
    ],
    "answerIndex": 0,
    "explanation": "Drop arbitrary IDs first -> Stratified Split -> Tune inside leakage-free Pipeline -> Evaluate Test once."
  },
  {
    "id": "knn-mq-132",
    "topic": "Integrated Synthesis",
    "level": "Advanced",
    "question": "A tabular dataset has 60 noisy/correlated features + 20,000 rows + non-linear islands. Raw unscaled Euclidean KNN gets 58% Val Acc. Pick best upgrade sequence.",
    "options": [
      "Drop IDs -> `StandardScaler` -> `PCA(n_components=10)` or `SelectKBest` -> Tune odd `K` & `p ∈ {1,2}` in CV!",
      "Switch to `K = 1` unscaled",
      "Add duplicate columns",
      "Use `algorithm='kd_tree'` without scaling"
    ],
    "answerIndex": 0,
    "explanation": "Fixes BOTH unit imbalance AND high-D noise Curse simultaneously."
  },
  {
    "id": "knn-mq-133",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "Compare `LogisticRegression` vs `KNN` on two benchmarks: Case A (`x₁ + x₂ >= 10` diagonal linear plane, N=500k); Case B (tight concentric spiral islands, N=2k, d=2). Winner?",
    "options": [
      "Case A: Logistic Regression (linear + blazing O(d) at N=500k); Case B: Scaled KNN (natural curved non-linear contours cleanly!)",
      "KNN wins both",
      "Logistic Regression wins both",
      "Both tie equally"
    ],
    "answerIndex": 0,
    "explanation": "Aligns geometric inductive bias & production complexity accurately."
  },
  {
    "id": "knn-mq-134",
    "topic": "Integrated Synthesis",
    "level": "Basic",
    "question": "Why is tuning KNN by picking `K = 1` purely from Training Score alongside scaling BEFORE `train_test_split` a double error?",
    "options": [
      "`K = 1` fakes 100% training score (self-lookup) AND pre-split scaling leaks test mean/variance into training folds!",
      "Both run too slowly",
      "Causes ZeroDivisionError",
      "Breaks OneHot encoding"
    ],
    "answerIndex": 0,
    "explanation": "Both errors artificially inflate reported scores cleanly away from true real-world performance."
  },
  {
    "id": "knn-mq-135",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "What happens if you predict a live sample `(25, ₹40k)` using `knn` trained on standardized coordinates, EXCEPT your server calls `scaler.fit_transform([[25, 40000]])` on that single user?",
    "options": [
      "Single row becomes `(0.0, 0.0)` regardless of age or income, predicting identically for EVERY live applicant!",
      "Predicts perfectly cleanly",
      "Improves accuracy slightly",
      "Throws DimensionalityError"
    ],
    "answerIndex": 0,
    "explanation": "Calling `fit_transform` on 1 row subtracts the row from itself, wiping all information!"
  },
  {
    "id": "knn-mq-136",
    "topic": "Integrated Synthesis",
    "level": "Advanced",
    "question": "When transforming 1D uniform regression points `[(1, 10), (3, 30), (5, 50)]` with unseen `q = 12`, contrast KNN Regressor vs Linear Regression output.",
    "options": [
      "Linear Regression predicts `120`; `K=2` KNN Regressor caps flat at `(30 + 50)/2 = 40` (zero extrapolation outside seen y!)",
      "Both predict 120",
      "KNN Regressor predicts 240",
      "Linear Regression caps at 50"
    ],
    "answerIndex": 0,
    "explanation": "Linear extrapolation vs bounded training-value interpolation."
  },
  {
    "id": "knn-mq-137",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "Which pair of KNN settings preserves the SAME top-K neighbor selection order while altering ONLY final label confidence & tie breaking?",
    "options": [
      "Keeping `K` & `metric` fixed while switching `weights='uniform'` <-> `weights='distance'`!",
      "Switching `p=1` <-> `p=2`",
      "Changing `StandardScaler` <-> unscaled",
      "Doubling `n_neighbors`"
    ],
    "answerIndex": 0,
    "explanation": "Retrieval depends strictly on metric + K; weights modify aggregation only."
  },
  {
    "id": "knn-mq-138",
    "topic": "Integrated Synthesis",
    "level": "Basic",
    "question": "Why inspect BOTH `Confusion Matrix` + `.predict()` latency when evaluating KNN for an emergency hospital triage kiosk?",
    "options": [
      "Confusion Recall ensures sick cases aren't missed (tune τ if needed), while inference latency checks real-time responsiveness as N grows",
      "Hospital kiosks only check K=1 train acc",
      "Latency equals O(1) always",
      "Confusion matrix measures RAM"
    ],
    "answerIndex": 0,
    "explanation": "Safety + speed both govern clinical production viability."
  },
  {
    "id": "knn-mq-139",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "In Python, what clean sanity check prevents `1 / d` distance-weighted code from crashing on historical exact-duplicate inputs?",
    "options": [
      "Detect exact `d == 0.0` neighbors first (assigning them dominant weight directly) or divide by `(d + 1e-9)` cleanly",
      "Ignore neighbors closer than 1",
      "Add +100 to every coordinate",
      "Set K = 0"
    ],
    "answerIndex": 0,
    "explanation": "Handles zero distance cleanly without distorting normal nonzero weights."
  },
  {
    "id": "knn-mq-140",
    "topic": "Integrated Synthesis",
    "level": "Basic",
    "question": "Summarize KNN's core formula chain cleanly in four words: 'Scale -> Distance -> Sort K -> ...'",
    "options": [
      "'Vote / Weighted Aggregate!'",
      "'Take OLS Normal Equation!'",
      "'Backprop Epochs!'",
      "'Drop K=1 Bounds!'"
    ],
    "answerIndex": 0,
    "explanation": "Clean unifying summary connecting preprocessing, metric geometry, lazy lookup, and class voting."
  }
];

export default questions;
