const questions = [
  {
    "id": "km-t1-q1",
    "question": "Define Unsupervised Learning crisply.",
    "shortAnswer": "Machine Learning on unlabeled feature matrices `X` alone (`fit(X)`), discovering latent clusters, manifolds, or anomalies without ground truth `y`.",
    "explanation": "No supervisor answer key provided.",
    "hint": "X only, no y!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q2",
    "question": "Name the 3 principal families of Unsupervised ML.",
    "shortAnswer": "Clustering (`K-Means, DBSCAN`), Dimensionality Reduction (`PCA, t-SNE`), and Anomaly/Outlier Detection (`IsolationForest`).",
    "explanation": "Groups rows, compresses columns, isolates spikes.",
    "hint": "Group, Shrink, Isolate!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q3",
    "question": "Why is Unsupervised ML vital economically?",
    "shortAnswer": "Real data logs arrive predominantly unlabeled; unsupervised methods discover structure before spending Rupees on manual tagging.",
    "explanation": "Eliminates manual annotation bottlenecks.",
    "hint": "Free label discovery!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q4",
    "question": "Compare Clustering vs PCA cleanly.",
    "shortAnswer": "Clustering groups similar **observations (rows)**; PCA merges correlated **features (columns)** into compact orthogonal components.",
    "explanation": "Horizontal vs vertical compression.",
    "hint": "Rows vs Columns!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q5",
    "question": "Why must unique ID numbers (`Customer_ID`) ALWAYS be dropped before `.fit(X)`?",
    "shortAnswer": "Supervised models sometimes ignore IDs via feature weights/splits, whereas K-Means distance treats giant `Customer_ID` variation as primary clustering geometry!",
    "explanation": "Ruins cluster quality silently.",
    "hint": "IDs distort Euclidean distance!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q6",
    "question": "How does Reinforcement Learning differ from BOTH Supervised and Unsupervised ML?",
    "shortAnswer": "RL learns sequential actions via delayed environment reward signals rather than static labeled pairs or unlabeled feature structure.",
    "explanation": "Trial-and-error sequential reward.",
    "hint": "Reward feedback loop.",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q7",
    "question": "Can Unsupervised K-Means generate features for a Supervised classifier (`Semi-Supervised`)?",
    "shortAnswer": "Yes! Cluster ID one-hot indicators or continuous distances to K centroids enrich linear models on non-linear data.",
    "explanation": "Classic feature-engineering pipeline step.",
    "hint": "`KMeans.transform(X)` emits centroid distances!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q8",
    "question": "Wait — what does `kmeans.transform(X)` return in sklearn (`not .predict`)?",
    "shortAnswer": "Returns an `(N, K)` matrix of Euclidean distances from every sample to ALL K cluster centroids!",
    "explanation": "Super useful for outlier checks & supervised feature creation.",
    "hint": "Distances to all K centers!",
    "level": "Basic",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q9",
    "question": "How do you validate clustering models when ground truth `y` doesn't exist?",
    "shortAnswer": "Internal geometric metrics (WCSS/Inertia, Silhouette, Davies-Bouldin, Calinski-Harabasz) + downstream business A/B tests.",
    "explanation": "Measures cohesion & separation directly.",
    "hint": "Internal scores + business ROI!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q10",
    "question": "What triggers Data Leakage if you run `KMeans().fit(X_all)` BEFORE splitting when feeding clusters into Logistic Regression?",
    "shortAnswer": "Test row coordinates influence training centroids & downstream features; fit scaler & KMeans strictly inside CV training splits!",
    "explanation": "Pipeline discipline applies to unsupervised transforms too.",
    "hint": "Fit transforms ONLY on train folds!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q11",
    "question": "What is **Vector Quantization** in relation to K-Means?",
    "shortAnswer": "Replacing thousands of exact vectors `x_i` by just the K discrete prototype IDs `μ_k`, achieving lossy compression (e.g. JPEG color reduction).",
    "explanation": "Signal processing root of K-Means.",
    "hint": "Compress points into K prototypes!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q12",
    "question": "Contrast Generative Unsupervised (`GMM`) vs Discriminative vs Centroid (`K-Means`).",
    "shortAnswer": "GMM estimates soft probabilistic Gaussian densities over `X`, whereas K-Means assigns crisp hard Voronoi boundaries using means.",
    "explanation": "Soft ellipses vs hard spheres.",
    "hint": "Probabilistic density vs Voronoi center.",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q13",
    "question": "If an unlabeled student sheet mixes `Age (years)` and `ParentIncome (₹)`, what preprocessing runs BEFORE `.fit(X)`?",
    "shortAnswer": "`StandardScaler()` or `MinMaxScaler()` inside `Pipeline`.",
    "explanation": "Equalizes numeric unit impact cleanly.",
    "hint": "Scale units first!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q14",
    "question": "When is Semi-Supervised clustering used in medical imaging?",
    "shortAnswer": "Group 50,000 unlabeled scans into 100 clusters -> doctors label 1–2 scans per cluster -> propagate/train supervised classifiers cheaply.",
    "explanation": "Maximizes accuracy per Rupee spent on doctor labeling.",
    "hint": "Cluster -> Label centroids -> Propagate!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q15",
    "question": "Does Unsupervised Learning suffer from **Overfitting**?",
    "shortAnswer": "Yes — in K-Means, setting extreme `K -> N` drops WCSS to 0 by memorizing individual points (`useless on new held-out test queries`)!",
    "explanation": "Checking WCSS/Silhouette on held-out `X_test` catches over-fragmented K.",
    "hint": "Excessive K overfits noise!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q16",
    "question": "Wait — can you split unlabeled `X` into `X_train` and `X_test` and score `kmeans.score(X_test)`?",
    "shortAnswer": "Yes! Measuring negative inertia on held-out `X_test` checks whether discovered clusters generalize stably!",
    "explanation": "Reproducibility check across subsamples.",
    "hint": "Out-of-sample inertia stability!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q17",
    "question": "What does `kmeans.score(X)` return in Scikit-learn (watch the SIGN!)?",
    "shortAnswer": "Returns **negative WCSS (`-inertia_`)** so GridSearchCV (`higher is better`) works properly!",
    "explanation": "Remember `.score()` is negative inertia in sklearn KMeans!",
    "hint": "Negative inertia (`-WCSS`)!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q18",
    "question": "Name one real-world recommendation technique built on Unsupervised Learning.",
    "shortAnswer": "Grouping users by watch history so new shows loved by your cluster get recommended smoothly (`User-Cluster Collaborative Filtering`).",
    "explanation": "Cold-start and cohort recommendations.",
    "hint": "Peer group discovery!",
    "level": "Intermediate",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q19",
    "question": "What is **Association Rule Mining (`Apriori` / Market Basket)** inside Unsupervised ML?",
    "shortAnswer": "Discovers item co-occurrence rules (`{Bread, Butter} -> {Milk}`) from unlabeled store receipts.",
    "explanation": "Sibling unsupervised pattern miner.",
    "hint": "Co-occurring cart items!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q20",
    "question": "How does Anomaly Detection use K-Means centroids?",
    "shortAnswer": "Compute `min_k ||x_i - μ_k||`: samples landing way past the 99th-percentile cluster radius get flagged as anomalies!",
    "explanation": "Distance-to-nearest-centroid outlier threshold.",
    "hint": "Far from every centroid = outlier!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q21",
    "question": "Why does `missing_values (NaN)` crash standard K-Means unless imputed beforehand?",
    "shortAnswer": "Euclidean distances fail on `NaN` floats; run `SimpleImputer()` inside the Pipeline first!",
    "explanation": "Missing data requires imputation.",
    "hint": "Impute + Scale before K-Means!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q22",
    "question": "Does shuffling training row order affect final K-Means clusters cleanly?",
    "shortAnswer": "Wait: random initialization seeds can pick different starting centroids if `random_state` isn't fixed (`Batch K-Means`), while `MiniBatchKMeans` depends on batch order too.",
    "explanation": "Always pass `random_state=42` + `n_init=10`!",
    "hint": "Fix random_state for reproducibility!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q23",
    "question": "Contrast Unsupervised Clustering vs Supervised Multi-Class Classification when classes shift.",
    "shortAnswer": "Supervised classification predicts ONLY classes seen in `y_train`; Clustering adapts to brand-new emerging behaviors dynamically!",
    "explanation": "Great for discovering novel fraud rings or trends.",
    "hint": "Finds unknown new groups!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q24",
    "question": "Explain in 1 sentence why Topic 2 (`Similarity and distance`) must come BEFORE Topic 3 (`K-Means algorithm`).",
    "shortAnswer": "Because without a mathematically well-scaled similarity/distance function (`||x - μ||`), K-Means cannot define 'nearest centroid' or cluster cohesion!",
    "explanation": "Distance geometry dictates cluster shape completely.",
    "hint": "Distance drives every assignment!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  },
  {
    "id": "km-t1-q25",
    "question": "Verify what `.labels_` exposes after running `KMeans(n_clusters=3).fit(X)`.",
    "shortAnswer": "Integer array of length `N` holding cluster index `{0, 1, 2}` assigned to each training row.",
    "explanation": "Paired with `cluster_centers_` and `inertia_`.",
    "hint": "Trained attribute `.labels_`!",
    "level": "Advanced",
    "codeExample": "# Topic 1"
  }
];

export default questions;
