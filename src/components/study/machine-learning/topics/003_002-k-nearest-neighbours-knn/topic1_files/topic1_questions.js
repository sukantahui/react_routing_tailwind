/**
 * Topic 1: Instance-based learning
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t1-q1",
    "question": "Why is KNN nicknamed a 'Lazy Learner'?",
    "shortAnswer": "Because it postpones actual computation until test queries arrive instead of building a global equation during training.",
    "explanation": "At `.fit()` time it merely stores (or spatial-indexes) the training instances.",
    "hint": "No eager generalization during training!",
    "level": "Basic",
    "codeExample": "# .fit() stores array; .predict() computes distances"
  },
  {
    "id": "knn-t1-q2",
    "question": "Contrast Lazy Learning vs Eager Learning cleanly.",
    "shortAnswer": "Eager learns compact weights upfront (slow train, fast serve); Lazy skips upfront math (zero train, slow serve).",
    "explanation": "Examples: Logistic Regression / Decision Tree (Eager) vs KNN (Lazy).",
    "hint": "Pay compute upfront vs pay compute per query.",
    "level": "Basic",
    "codeExample": "# Eager: pay once at fit | Lazy: pay every query"
  },
  {
    "id": "knn-t1-q3",
    "question": "What does `.fit(X, y)` inside `KNeighborsClassifier(algorithm='brute')` actually do?",
    "shortAnswer": "Stores references/copies of scaled X and labels y in memory — zero optimization iterations!",
    "explanation": "Explains why `.fit()` completes nearly instantaneously.",
    "hint": "Pure memorization step.",
    "level": "Basic",
    "codeExample": "# Fit time complexity O(1) for brute array reference"
  },
  {
    "id": "knn-t1-q4",
    "question": "Compare inference complexity of Brute KNN vs Logistic Regression for 1 query.",
    "shortAnswer": "Brute KNN costs O(N·d) operations; Logistic Regression costs O(d) operations.",
    "explanation": "On N = 100,000 rows, KNN executes 100,000× more arithmetic per single prediction!",
    "hint": "Depends on N vs independent of N.",
    "level": "Intermediate",
    "codeExample": "# KNN O(N*d) vs LogReg O(d)"
  },
  {
    "id": "knn-t1-q5",
    "question": "Why can an Eager model throw away raw training CSV rows after `.fit()` while KNN cannot?",
    "shortAnswer": "Eager compresses patterns into weights/splits; KNN has NO model outside the raw memorized instances!",
    "explanation": "Deleting training instances breaks KNN inference completely.",
    "hint": "The data IS the model in instance-based learning.",
    "level": "Intermediate",
    "codeExample": "# KNN model artifact size includes full X_train + y_train"
  },
  {
    "id": "knn-t1-q6",
    "question": "Explain the privacy hazard of exporting a pickled KNN model to mobile apps.",
    "shortAnswer": "Anyone inspecting `knn._fit_X` recovers exact raw training features (salaries, health metrics) of past users!",
    "explanation": "Parametric models only expose aggregate weights rather than individual records.",
    "hint": "Memorized instances risk training-data extraction.",
    "level": "Intermediate",
    "codeExample": "# Shipping KNN ships historical customer feature rows!"
  },
  {
    "id": "knn-t1-q7",
    "question": "How does appending new labeled records work in Instance-Based vs Eager learners?",
    "shortAnswer": "Instance-based adds new rows in O(1) instantly for live inference; Eager models usually require retraining or partial SGD updates.",
    "explanation": "Big advantage for fast-changing recommendation inventories.",
    "hint": "Immediate ingestion without gradient epochs.",
    "level": "Basic",
    "codeExample": "# New labeled point immediately participates in next vote!"
  },
  {
    "id": "knn-t1-q8",
    "question": "What does `algorithm='kd_tree'` do in scikit-learn KNN?",
    "shortAnswer": "Organizes training space recursively into axis-aligned binary splits to prune distant boxes during neighbor queries.",
    "explanation": "Reduces average query time closer to O(d log N) when d is small.",
    "hint": "Spatial indexing for faster neighbor lookup.",
    "level": "Intermediate",
    "codeExample": "KNeighborsClassifier(n_neighbors=5, algorithm='kd_tree')"
  },
  {
    "id": "knn-t1-q9",
    "question": "When does `BallTree` outperform `KDTree`?",
    "shortAnswer": "In moderate dimensions (`d ≈ 10–30`) or generalized metrics where hypersphere bounds prune tighter than rectangular boxes.",
    "explanation": "Handles curved boundary spaces better than axis boxes.",
    "hint": "Nested spheres vs axis-aligned rectangles.",
    "level": "Advanced",
    "codeExample": "KNeighborsClassifier(algorithm='ball_tree')"
  },
  {
    "id": "knn-t1-q10",
    "question": "Why do both KD-Tree and Ball-Tree slow back down to O(N·d) when d = 200?",
    "shortAnswer": "In 200D space, nearly all points look roughly equidistant and search balls intersect almost every branch ('Curse of Dimensionality').",
    "explanation": "Above ~20–30 dimensions, brute-force vectorized matrix math actually beats tree pointers!",
    "hint": "Vectorized brute beats trees in high D!",
    "level": "Advanced",
    "codeExample": "# Use brute BLAS matrix ops or PCA reduction in high D"
  },
  {
    "id": "knn-t1-q11",
    "question": "What does `leaf_size=30` control inside KD-Tree / Ball-Tree?",
    "shortAnswer": "Number of points stored inside leaf blocks before switching to brute scan — tunes speed/memory balance without changing exact predictions!",
    "explanation": "Pure speed optimization parameter; accuracy remains identical.",
    "hint": "Controls tree stopping depth.",
    "level": "Intermediate",
    "codeExample": "KNeighborsClassifier(leaf_size=30)"
  },
  {
    "id": "knn-t1-q12",
    "question": "Compare space complexity of Eager vs Instance-Based classifiers when N = 10^6 rows, d = 50.",
    "shortAnswer": "LogReg uses ~400 bytes; KNN uses 10^6 × 50 × 8 bytes ≈ 400 MB RAM!",
    "explanation": "Large RAM consumption slows horizontal microservice scaling.",
    "hint": "400 Bytes vs 400 MB!",
    "level": "Intermediate",
    "codeExample": "ram_bytes = N * d * 8  # float64 memory footprint"
  },
  {
    "id": "knn-t1-q13",
    "question": "What is Condensed Nearest Neighbour (CNN) prototype editing?",
    "shortAnswer": "Heuristic dropping redundant interior training rows far from decision boundaries so fewer instances remain without hurting accuracy.",
    "explanation": "Direct memory/speed compression technique for instance stores.",
    "hint": "Keep boundary prototypes, prune deep interior redundancy.",
    "level": "Advanced",
    "codeExample": "# Prototype selection reduces N without altering boundary!"
  },
  {
    "id": "knn-t1-q14",
    "question": "What is Edited Nearest Neighbours (ENN) preprocessing?",
    "shortAnswer": "Deletes noisy training examples whose label disagrees with their own neighborhood, cleaning dirty boundaries before deployment.",
    "explanation": "Improves both accuracy and query footprint.",
    "hint": "Denoise training store via local peer audit.",
    "level": "Advanced",
    "codeExample": "# Remove mislabeled training outliers before serving KNN"
  },
  {
    "id": "knn-t1-q15",
    "question": "Can `Locally Weighted Regression` also be classified as Instance-Based Lazy Learning?",
    "shortAnswer": "Yes! It keeps all points and fits a tiny weighted linear line centered freshly around every query point.",
    "explanation": "Generalizes KNN concept beyond uniform averaging.",
    "hint": "Dynamic local weighting at query time.",
    "level": "Intermediate",
    "codeExample": "# Weights decay smoothly via exp(-dist^2 / (2 * tau^2))"
  },
  {
    "id": "knn-t1-q16",
    "question": "Why must `.fit()` scaler parameters STILL freeze in Instance-Based learning even though no weights exist?",
    "shortAnswer": "Query rows must scale cleanly by exact training mean/std matching the stored `X_train_scaled` coordinates!",
    "explanation": "Mismatching scales makes query and stored neighbors live in incompatible units.",
    "hint": "Always scale stored instances & new queries identically!",
    "level": "Basic",
    "codeExample": "# Transform X_train -> store; Transform X_new with SAME scaler!"
  },
  {
    "id": "knn-t1-q17",
    "question": "If you predict 5,000 test queries at once (`M=5000`), what total brute-force distance checks occur on `N=10,000`?",
    "shortAnswer": "5,000 × 10,000 = 50,000,000 distance evaluations across d dimensions!",
    "explanation": "Why batch benchmarking test speed is mandatory for production SLAs.",
    "hint": "M * N pairwise distances!",
    "level": "Basic",
    "codeExample": "# Pairwise matrix shape (M_queries, N_train)"
  },
  {
    "id": "knn-t1-q18",
    "question": "What are Approximate Nearest Neighbours (ANN) like FAISS / HNSW used for at Google/Netflix scale?",
    "shortAnswer": "Trade 1% exactness cleanly for 1000× query speedup across billion-vector embeddings using quantized graphs.",
    "explanation": "Modern vector databases (Pinecone/FAISS) scale lazy KNN concepts cleanly to web scale!",
    "hint": "Exact precision -> lightning approximate graph hops.",
    "level": "Advanced",
    "codeExample": "# Vector DBs scale KNN principles cleanly to 1B embeddings"
  },
  {
    "id": "knn-t1-q19",
    "question": "Does lazy KNN suffer from 'Local Minima' optimization traps?",
    "shortAnswer": "No! There is zero gradient loss surface optimization — distance sorting is 100% deterministic!",
    "explanation": "No learning-rate or epoch convergence warnings ever occur.",
    "hint": "Deterministic search, zero optimization traps.",
    "level": "Basic",
    "codeExample": "# Zero ConvergenceWarnings in KNN!"
  },
  {
    "id": "knn-t1-q20",
    "question": "Check: Why can deleting ONE single noisy training row change 1-NN predictions permanently while changing Logistic Regression barely at all?",
    "shortAnswer": "Because Logistic Regression averages across all N samples into global weights, whereas 1-NN delegates local regions wholly to single stored instances.",
    "explanation": "Local instance sensitivity = high variance for small K.",
    "hint": "One stored instance owns its Voronoi neighborhood!",
    "level": "Intermediate",
    "codeExample": "# Small-K instance stores react sharply to local noise"
  },
  {
    "id": "knn-t1-q21",
    "question": "What happens to KNN inference speed if `n_jobs=-1` is passed to scikit-learn?",
    "shortAnswer": "Parallelizes brute/tree query batch calculations across all CPU cores simultaneously.",
    "explanation": "Does not change mathematical outputs — speeds batch test scoring cleanly.",
    "hint": "Multi-core CPU batch parallelization.",
    "level": "Basic",
    "codeExample": "KNeighborsClassifier(n_neighbors=5, n_jobs=-1)"
  },
  {
    "id": "knn-t1-q22",
    "question": "In Chandan Pukur library tracker, why did switching from brute KNN on 80k records to Logistic Regression drop CPU load by 95%?",
    "shortAnswer": "Eliminated 80,000 pairwise feature subtractions + squares per web page load down to 5 multiplications.",
    "explanation": "Eager compression wins under high request concurrency.",
    "hint": "Compact dot product crushes repeated full scans.",
    "level": "Basic",
    "codeExample": "# Compare serving latency under load before launching KNN"
  },
  {
    "id": "knn-t1-q23",
    "question": "Can Instance-Based learning adapt instantly if a local region suddenly gets new training samples without touching far clusters?",
    "shortAnswer": "Yes — local neighborhood updates affect only queries falling near those newly added points, leaving distant Voronoi regions untouched!",
    "explanation": "Complete locality of updates without global weight drift.",
    "hint": "Local memory edits stay strictly local.",
    "level": "Intermediate",
    "codeExample": "# Zero catastrophic forgetting on distant regions!"
  },
  {
    "id": "knn-t1-q24",
    "question": "Check: What is training time vs inference time trade-off summary for KNN?",
    "shortAnswer": "O(1) Train Time / O(N·d) Inference Time / O(N·d) Space.",
    "explanation": "Exact opposite profile of Parametric Logistic Regression!",
    "hint": "Zero train -> heavy query.",
    "level": "Basic",
    "codeExample": "# Brute KNN: Fit=O(1), Predict=O(N*d), Memory=O(N*d)"
  },
  {
    "id": "knn-t1-q25",
    "question": "Final recap: When should an ML engineer choose an Eager Parametric model over Instance-Based KNN?",
    "shortAnswer": "When production latency must stay sub-millisecond across millions of rows, feature dimensionality d > 30, or data privacy forbids storing training points.",
    "explanation": "Know when to compress patterns vs retain examples.",
    "hint": "Large N, High d, Strict SLA/Privacy -> Eager!",
    "level": "Basic",
    "codeExample": "# Use Eager Logistic/Trees at scale; KNN for compact local clusters"
  }
];

export default questions;
