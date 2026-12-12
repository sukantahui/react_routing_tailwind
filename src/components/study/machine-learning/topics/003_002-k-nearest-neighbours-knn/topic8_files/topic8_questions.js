/**
 * Topic 8: Advantages and limitations of KNN
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t8-q1",
    "question": "List 4 major advantages of KNN.",
    "shortAnswer": "1) Intuitive & simple, 2) Zero training loss optimization / no local minima, 3) Naturally non-linear & multiclass, 4) Instant adaptation to new labeled points.",
    "explanation": "Makes KNN an awesome local baseline on compact clean sets.",
    "hint": "Zero train cost + curved boundaries + native multiclass.",
    "level": "Basic",
    "codeExample": "# Simple, Lazy, Non-linear, Multiclass-ready"
  },
  {
    "id": "knn-t8-q2",
    "question": "List 4 major limitations of KNN.",
    "shortAnswer": "1) Slow `O(N·d)` inference latency, 2) Heavy RAM retention, 3) Acute sensitivity to feature scales & irrelevant noise, 4) Curse of Dimensionality in high D.",
    "explanation": "Every real limitation points straight to clear engineering remedies.",
    "hint": "Latency, RAM, Scale/Noise, High-D Curse.",
    "level": "Basic",
    "codeExample": "# Watch N*d latency, RAM, scaling, and Curse of D"
  },
  {
    "id": "knn-t8-q3",
    "question": "Explain the Curse of Dimensionality quantitatively using `f^(1/d)`.",
    "shortAnswer": "Capturing fraction f=0.10 of points requires spanning `0.1^(1/d)` of EVERY coordinate: 31.6% in 2D, 79.4% in 10D, 95.5% in 50D!",
    "explanation": "Neighbors stop looking 'near' across any individual dimension once d grows big.",
    "hint": "Exponential volume forces giant radius!",
    "level": "Intermediate",
    "codeExample": "edge = 0.10 ** (1.0 / d)"
  },
  {
    "id": "knn-t8-q4",
    "question": "Why don't Decision Trees suffer the same way as KNN when 20 irrelevant garbage columns are appended?",
    "shortAnswer": "Decision Trees greedily select only the highest Information Gain column per split, ignoring useless columns completely; KNN weights ALL columns equally inside distances!",
    "explanation": "Huge practical difference in uncleaned tabular pipelines.",
    "hint": "Trees select columns; KNN averages all columns!",
    "level": "Intermediate",
    "codeExample": "# KNN lacks embedded feature selection!"
  },
  {
    "id": "knn-t8-q5",
    "question": "Compare KNN vs Logistic Regression under extreme `N = 5,000,000` rows in production.",
    "shortAnswer": "Logistic Regression predicts in O(d) microseconds using tiny RAM; brute KNN scans millions of vectors per query and eats GBs of RAM.",
    "explanation": "Use Eager models or Approximate Nearest Neighbor (FAISS/HNSW) indices at million-row scale.",
    "hint": "Millions of rows favor Eager or ANN engines.",
    "level": "Basic",
    "codeExample": "# O(d) vs O(N*d)"
  },
  {
    "id": "knn-t8-q6",
    "question": "How can PCA (Principal Component Analysis) rescue a high-dimensional KNN pipeline?",
    "shortAnswer": "Projects correlated noisy features cleanly onto compact orthogonal top components (`d=60 -> d=8`), slashing query cost and curing distance blur simultaneously.",
    "explanation": "Fit PCA strictly inside Pipeline on `X_train` before KNN!",
    "hint": "Shrinks d -> cures Curse of Dimensionality.",
    "level": "Intermediate",
    "codeExample": "# Pipeline([('scaler', ...), ('pca', PCA(n_components=10)), ('knn', ...)])"
  },
  {
    "id": "knn-t8-q7",
    "question": "Why do Random Forests & Logistic Regression preserve training-data privacy better than KNN?",
    "shortAnswer": "KNN retains actual training rows permanently in RAM; tree splits and linear weights store only aggregate rules/coefficients.",
    "explanation": "Critical distinction for HIPAA/GDPR patient scoring apps.",
    "hint": "Stored instances expose raw rows.",
    "level": "Intermediate",
    "codeExample": "# Raw rows live inside knn._fit_X"
  },
  {
    "id": "knn-t8-q8",
    "question": "How does KNN behave on Missing Values (`NaN`) natively?",
    "shortAnswer": "Standard scikit-learn `KNeighborsClassifier` throws `ValueError: Input X contains NaN` unless imputed cleanly first!",
    "explanation": "Always wrap `SimpleImputer` or `KNNImputer` ahead of KNN.",
    "hint": "NaNs break Euclidean subtraction.",
    "level": "Basic",
    "codeExample": "# Pipeline requires Imputer ahead of StandardScaler & KNN"
  },
  {
    "id": "knn-t8-q9",
    "question": "When does KNN struggle severely on Imbalanced Classes (`99% vs 1%`)?",
    "shortAnswer": "Dense majority samples flood K neighborhoods around borderline minority queries, outvoting rare positives easily.",
    "explanation": "Pair `weights='distance'`, smaller odd K, or careful resampling.",
    "hint": "Majority density swallows rare islands.",
    "level": "Intermediate",
    "codeExample": "# Use balanced sampling / distance weights + threshold tuning"
  },
  {
    "id": "knn-t8-q10",
    "question": "Compare `Algorithm Selection` rule: Pick KNN cleanly vs Pick Logistic Regression cleanly.",
    "shortAnswer": "Pick KNN for compact clean low-D non-linear spatial clusters (`d<=15, N<=50k`); pick Logistic Regression for interpretable linear odds, massive N, high-D sparse text, or strict ms SLAs.",
    "explanation": "Right tool for exact data geometry!",
    "hint": "Low-D non-linear clusters -> KNN | Scale & Explainability -> LogReg.",
    "level": "Basic",
    "codeExample": "# Inspect linearity + d + N + SLA together"
  },
  {
    "id": "knn-t8-q11",
    "question": "Why does Distance Contrast `(d_max - d_min) / d_min` collapse toward 0 as `d -> ∞`?",
    "shortAnswer": "By Law of Large Numbers across independent coordinates, every random point lands at nearly constant expected radius √(d·σ²) from query!",
    "explanation": "If closest and farthest neighbor share almost identical distance, voting turns arbitrary!",
    "hint": "All points sit equally far on a high-D shell!",
    "level": "Advanced",
    "codeExample": "# High-D shell concentrates points at almost identical radius"
  },
  {
    "id": "knn-t8-q12",
    "question": "Does increasing N fix the Curse of Dimensionality easily?",
    "shortAnswer": "Covering 10 samples per axis across d=20 dimensions would demand `10^20` (100 quintillion!) training rows — completely impossible physically!",
    "explanation": "Exponential sample starvation cannot be brute-forced by collecting more rows.",
    "hint": "10^d explodes faster than any database on Earth!",
    "level": "Advanced",
    "codeExample": "# Volume grows exponentially O(c^d)!"
  },
  {
    "id": "knn-t8-q13",
    "question": "Can `Feature Weighting` act as a manual advantage fix in KNN?",
    "shortAnswer": "Yes — multiplying verified informative columns by larger scale weights after standardization reduces interference from weak columns.",
    "explanation": "Or use L1/SelectKBest to zero weak features cleanly.",
    "hint": "Keep only informative signal dimensions.",
    "level": "Intermediate",
    "codeExample": "# SelectKBest / MutualInfo filtering boosts KNN immediately"
  },
  {
    "id": "knn-t8-q14",
    "question": "Contrast KNN interpretability (`.kneighbors()`) vs Decision Tree interpretability.",
    "shortAnswer": "KNN shows concrete historical twin rows ('Most similar past applicants'); Decision Tree shows explicit global `IF-THEN` rules ('If CIBIL < 650...').",
    "explanation": "Twin comparisons feel wonderfully intuitive in case management.",
    "hint": "Exemplar twins vs Explicit rules.",
    "level": "Basic",
    "codeExample": "# Twin examples vs Explicit decision rules"
  },
  {
    "id": "knn-t8-q15",
    "question": "Why is KNN naturally immune to non-convergence, vanishing gradients, and learning-rate explosions?",
    "shortAnswer": "Zero gradient descent or iterative optimization exists — distances and top-K sorting are purely algebraic & exact!",
    "explanation": "Never fails with `ConvergenceWarning`!",
    "hint": "Deterministic exact lookup.",
    "level": "Basic",
    "codeExample": "# Zero hyperparameter headaches like learning_rate or epochs!"
  },
  {
    "id": "knn-t8-q16",
    "question": "Check: What happens when training labels update continuously every minute in an online recommendation feed?",
    "shortAnswer": "KNN incorporates fresh clicks immediately via simple row append, whereas parametric trees/neural nets wait for periodic batch retraining.",
    "explanation": "Major agility strength for dynamic catalogs.",
    "hint": "Online append agility.",
    "level": "Basic",
    "codeExample": "# Zero-retrain instant ingestion"
  },
  {
    "id": "knn-t8-q17",
    "question": "What does `Condensed Nearest Neighbour` / `Tomek Links` help mitigate cleanly?",
    "shortAnswer": "Both RAM bloat and query runtime by keeping essential boundary representatives while discarding redundant deep-interior duplicates.",
    "explanation": "Shrinks N cleanly without changing decision boundaries much.",
    "hint": "Prototype pruning reduces N.",
    "level": "Advanced",
    "codeExample": "# Prune redundant interior points to shrink N"
  },
  {
    "id": "knn-t8-q18",
    "question": "Can KNN detect anomalies / out-of-distribution inputs nicely?",
    "shortAnswer": "YES! Unlike Logistic Regression (which calmly outputs 99.9% on bizarre extreme points), checking `min_distance > threshold` catches strange unheard-of inputs immediately!",
    "explanation": "Unique bonus advantage of distance-based neighborhoods!",
    "hint": "Far distance to nearest neighbor = instant anomaly warning!",
    "level": "Intermediate",
    "codeExample": "min_d = dists[0]; is_outlier = min_d > dist_cutoff"
  },
  {
    "id": "knn-t8-q19",
    "question": "Check: Why does `NearestCentroid` run in O(C·d) instead of O(N·d) yet lose KNN's curved shape?",
    "shortAnswer": "Compresses each class into 1 single mean centroid (ultra-fast!), trading away local non-linear islands cleanly for linear Voronoi cells.",
    "explanation": "Fast parametric cousin when linear centroids suffice.",
    "hint": "1 centroid per class vs N instances.",
    "level": "Intermediate",
    "codeExample": "# NearestCentroid compresses each class to 1 average vector"
  },
  {
    "id": "knn-t8-q20",
    "question": "In Ichapur retail data: 120 customers, 3 clean scaled features (`Age`, `Monthly_Spend`, `Visits`), curved VIP pocket. Good fit for KNN?",
    "shortAnswer": "Ideal sweet spot! Small N=120 keeps O(N·d) instant (<0.1ms), low d=3 avoids Curse of D, and curved cluster showcases KNN's exact strength!",
    "explanation": "Textbook home turf for KNN.",
    "hint": "Small d, moderate N, non-linear shape = perfect KNN fit!",
    "level": "Basic",
    "codeExample": "# N=120, d=3 -> ideal KNN domain!"
  },
  {
    "id": "knn-t8-q21",
    "question": "Contrast `Text Spam Filtering (10,000 bag-of-words features)` — should you deploy raw Euclidean KNN?",
    "shortAnswer": "Poor choice! 10,000 sparse word columns hit high-D Curse AND slow O(N·10,000) scanning — Logistic Regression / Multinomial Naive Bayes crush it effortlessly.",
    "explanation": "High-D sparse text favors Linear / Naive Bayes models.",
    "hint": "High-D sparse bag-of-words -> LogReg / Naive Bayes!",
    "level": "Basic",
    "codeExample": "# d=10,000 sparse => avoid raw Euclidean KNN"
  },
  {
    "id": "knn-t8-q22",
    "question": "Why avoid setting `algorithm='kd_tree'` manually without checking `d`?",
    "shortAnswer": "Above d ~ 20, KD-Tree overhead runs SLOWER than vectorized BLAS `algorithm='brute'`! Stick with `'auto'` so sklearn picks smartly.",
    "explanation": "Let sklearn choose brute vs tree automatically based on N and d.",
    "hint": "Trust `algorithm='auto'` by default!",
    "level": "Intermediate",
    "codeExample": "KNeighborsClassifier(n_neighbors=5, algorithm='auto')"
  },
  {
    "id": "knn-t8-q23",
    "question": "Check formula: If `d = 20`, what fraction of every axis is spanned to enclose just `f = 0.01` (1%) of volume?",
    "shortAnswer": "`0.01^(1/20) = 0.794` (~79.4% of EVERY feature's total width just to grab 1% data!).",
    "explanation": "Demonstrates geometrically how sparse 20D space becomes.",
    "hint": "79.4% span for tiny 1% volume!",
    "level": "Intermediate",
    "codeExample": "round(0.01 ** (1.0 / 20), 3)  # 0.794"
  },
  {
    "id": "knn-t8-q24",
    "question": "Explain why KNN struggles with mixed Categorical + Numerical schemas having 15 multi-category strings.",
    "shortAnswer": "One-Hot encoding 15 cities/categories balloons sparse binary columns, pushing d upward and diluting numeric similarity!",
    "explanation": "Prefer Trees/CatBoost or Target/Embedding encoding before KNN on rich categorical tables.",
    "hint": "One-Hot explosion triggers Curse of D!",
    "level": "Intermediate",
    "codeExample": "# Beware high-cardinality One-Hot explosion inside KNN"
  },
  {
    "id": "knn-t8-q25",
    "question": "Summarize the single best decision rule for choosing KNN successfully.",
    "shortAnswer": "Use scaled low-dimensional (`d <= 15`), clean, feature-selected non-linear data with moderate `N`, validated via Cross-Validation!",
    "explanation": "Plays strictly to KNN's strengths while avoiding latency and high-D traps.",
    "hint": "Clean + Scaled + Low-D + Non-linear + Moderate N.",
    "level": "Basic",
    "codeExample": "# Ideal KNN zone: Scaled, Clean, Low-D, Non-linear"
  }
];

export default questions;
