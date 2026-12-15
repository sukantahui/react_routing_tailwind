/**
 * Topic 10: DBSCAN vs K-Means
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Summarize the single biggest geometric advantage of **DBSCAN** over **K-Means**.",
    "shortAnswer": "Follows arbitrary non-convex curves (`rings, crescent moons, winding GPS roads`) without assuming spherical centroids.",
    "explanation": "Follows arbitrary non-convex curves (`rings, crescent moons, winding GPS roads`) without assuming spherical centroids.",
    "hint": "Non-convex density connectivity.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"arbitrary_shapes_over_voronoi\""
  },
  {
    "id": 2,
    "question": "What is the single biggest advantage of **K-Means** over **DBSCAN**?",
    "shortAnswer": "Handles clusters of **varying densities**, scales linearly to giant/high-D datasets (`O(N·K·d)`), and supports fast `predict(X_new)`!",
    "explanation": "Handles clusters of **varying densities**, scales linearly to giant/high-D datasets (`O(N·K·d)`), and supports fast `predict(X_new)`!",
    "hint": "Scale + multi-density + predict.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"varying_density_and_speed\""
  },
  {
    "id": 3,
    "question": "Why shouldn't you use Euclidean `silhouette_score` alone to declare K-Means better than DBSCAN?",
    "shortAnswer": "Silhouette rewards spherical compactness (`penalizing thin rings even when DBSCAN recovered ground truth 100% cleanly!`).",
    "explanation": "Silhouette rewards spherical compactness (`penalizing thin rings even when DBSCAN recovered ground truth 100% cleanly!`).",
    "hint": "Use DBCV or ground-truth ARI.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"sil_favors_convex\""
  },
  {
    "id": 4,
    "question": "Does DBSCAN require fewer `'guesses'` than K-Means?",
    "shortAnswer": "It swaps guessing `K` (`1 integer`) for tuning TWO coupled parameters **`ε` AND `MinPts`** (`which are sensitive cleanly to feature scale`).",
    "explanation": "It swaps guessing `K` (`1 integer`) for tuning TWO coupled parameters **`ε` AND `MinPts`** (`which are sensitive cleanly to feature scale`).",
    "hint": "Trades K for (eps, MinPts).",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"trades_params\""
  },
  {
    "id": 5,
    "question": "How does K-Means behave on **100% pure uniform random noise** (`zero clusters`) vs DBSCAN?",
    "shortAnswer": "K-Means arbitrarily slices random cloud cleanly into `K` fake segments (`hallucination`), whereas DBSCAN honestly returns **`100% Noise (-1)`**!",
    "explanation": "K-Means arbitrarily slices random cloud cleanly into `K` fake segments (`hallucination`), whereas DBSCAN honestly returns **`100% Noise (-1)`**!",
    "hint": "DBSCAN avoids hallucinating fake structure.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"honest_no_cluster\""
  },
  {
    "id": 6,
    "question": "Compare outlier sensitivity directly between both algorithms.",
    "shortAnswer": "Outliers violently yank K-Means arithmetic centroids off-center; DBSCAN cleanly excludes outliers under `-1 Noise`.",
    "explanation": "Outliers violently yank K-Means arithmetic centroids off-center; DBSCAN cleanly excludes outliers under `-1 Noise`.",
    "hint": "Explicit noise isolation.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"noise_resistance\""
  },
  {
    "id": 7,
    "question": "Which algorithm natively generalizes out-of-the-box via `.predict(X_new)` (`new customer score`) cleanly?",
    "shortAnswer": "**K-Means** (`nearest centroid`); DBSCAN requires secondary Core-proximity logic (`dist(x_new, saved_Cores) <= ε`).",
    "explanation": "**K-Means** (`nearest centroid`); DBSCAN requires secondary Core-proximity logic (`dist(x_new, saved_Cores) <= ε`).",
    "hint": "Parametric centroids vs Core matching.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"kmeans_native_predict\""
  },
  {
    "id": 8,
    "question": "How can **DBSCAN** and **K-Means** combine cleanly inside ONE production preprocessing pipeline?",
    "shortAnswer": "Step 1: Run conservative DBSCAN flagging extreme outliers as `-1` cleanly; Step 2: Fit crisp `K-Means` on verified normal `labels >= 0` cohorts!",
    "explanation": "Step 1: Run conservative DBSCAN flagging extreme outliers as `-1` cleanly; Step 2: Fit crisp `K-Means` on verified normal `labels >= 0` cohorts!",
    "hint": "DBSCAN anomaly filter -> clean K-Means.",
    "level": "Basic",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"hybrid_scrub_then_kmeans\""
  },
  {
    "id": 9,
    "question": "What breaks **BOTH** K-Means AND DBSCAN identically if skipped before `.fit()`?",
    "shortAnswer": "Omitting **`StandardScaler / RobustScaler`** on mixed numeric scales (`Rupees vs Years`)!",
    "explanation": "Omitting **`StandardScaler / RobustScaler`** on mixed numeric scales (`Rupees vs Years`)!",
    "hint": "Both depend completely on metric scales.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"both_need_scaling\""
  },
  {
    "id": 10,
    "question": "How does initialization variance differ cleanly?",
    "shortAnswer": "K-Means depends on random starting seeds (`mitigated via k-means++, n_init=20`); DBSCAN's Core skeleton stays 100% deterministic.",
    "explanation": "K-Means depends on random starting seeds (`mitigated via k-means++, n_init=20`); DBSCAN's Core skeleton stays 100% deterministic.",
    "hint": "Zero seed variance for DBSCAN Cores.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"no_seed_lottery\""
  },
  {
    "id": 11,
    "question": "Why does DBSCAN collapse faster than K-Means cleanly as dimensions grow past `d = 40`?",
    "shortAnswer": "Spherical hypervolume `ε^d` sparsity erases `k`-dist knees (`curse of dimensionality`), whereas K-Means dot products still separate linear directions cleanly.",
    "explanation": "Spherical hypervolume `ε^d` sparsity erases `k`-dist knees (`curse of dimensionality`), whereas K-Means dot products still separate linear directions cleanly.",
    "hint": "K-Means survives higher-D cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"kmeans_higher_d\""
  },
  {
    "id": 12,
    "question": "In RFM retail customer segmentation (`1% whales + wide everyday tiers`), which typically fits cleaner?",
    "shortAnswer": "Scaled **`log1p + Z` K-Means (`or HDBSCAN`)**, because loose everyday buyers differ `5x` in density from tight Champion whales!",
    "explanation": "Scaled **`log1p + Z` K-Means (`or HDBSCAN`)**, because loose everyday buyers differ `5x` in density from tight Champion whales!",
    "hint": "Multi-density retail suits K-Means/HDBSCAN.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"rfm_prefers_kmeans_or_hdbscan\""
  },
  {
    "id": 13,
    "question": "Which algorithm works natively for **Geospatial Accident / Crime Hotspot Detection** (`GPS points`)?",
    "shortAnswer": "**DBSCAN (`Haversine metric`)** — finds irregular highway & street blocks without forced circular grids and drops spurious mis-pings as `-1`.",
    "explanation": "**DBSCAN (`Haversine metric`)** — finds irregular highway & street blocks without forced circular grids and drops spurious mis-pings as `-1`.",
    "hint": "Irregular street corridors + noise.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"gis_prefers_dbscan\""
  },
  {
    "id": 14,
    "question": "Can K-Means yield unequal cluster counts (`5,000 vs 20`), or does it prefer equal Voronoi spreads?",
    "shortAnswer": "K-Means tends to split large sparse blobs awkwardly into roughly similar-radius Voronoi territories (`whereas DBSCAN handles 5,000 vs 25 effortlessly if densities match!`).",
    "explanation": "K-Means tends to split large sparse blobs awkwardly into roughly similar-radius Voronoi territories (`whereas DBSCAN handles 5,000 vs 25 effortlessly if densities match!`).",
    "hint": "K-Means prefers balanced spreads.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"size_balance_bias\""
  },
  {
    "id": 15,
    "question": "How fast is `DBSCAN` vs `MiniBatchKMeans` at `N = 1,000,000` rows in `20D`?",
    "shortAnswer": "`MiniBatchKMeans` runs in seconds cleanly (`O(batch · K · d)`); `20D` DBSCAN slows severely (`KD-tree degrades toward O(N^2)`).",
    "explanation": "`MiniBatchKMeans` runs in seconds cleanly (`O(batch · K · d)`); `20D` DBSCAN slows severely (`KD-tree degrades toward O(N^2)`).",
    "hint": "MiniBatchKMeans dominates 1M × 20D.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"minibatch_speed\""
  },
  {
    "id": 16,
    "question": "What metric evaluates DBSCAN without biasing toward spheres like Silhouette (`Density-Based`)?",
    "shortAnswer": "**DBCV (`Density-Based Clustering Validation`)** comparing minimum intra-cluster edge density against widest separation valley (`or HDBSCAN validity index`).",
    "explanation": "**DBCV (`Density-Based Clustering Validation`)** comparing minimum intra-cluster edge density against widest separation valley (`or HDBSCAN validity index`).",
    "hint": "Use DBCV for arbitrary curves.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"dbcv_metric\""
  },
  {
    "id": 17,
    "question": "Why can K-Means produce different results across two identical runs without `random_state`?",
    "shortAnswer": "Unlucky initial centroids fall into distinct local WCSS minima (`unlike deterministic DBSCAN Cores`).",
    "explanation": "Unlucky initial centroids fall into distinct local WCSS minima (`unlike deterministic DBSCAN Cores`).",
    "hint": "Local minima vs graph connectivity.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"kmeans_local_minima\""
  },
  {
    "id": 18,
    "question": "Which handles **precomputed custom non-Euclidean metrics (`Edit Distance / DTW / Gower`)** natively?",
    "shortAnswer": "**DBSCAN (`metric='precomputed'`)**! Standard K-Means strictly requires Euclidean vector means (`undefined for arbitrary string/Gower matrices unless using K-Medoids`).",
    "explanation": "**DBSCAN (`metric='precomputed'`)**! Standard K-Means strictly requires Euclidean vector means (`undefined for arbitrary string/Gower matrices unless using K-Medoids`).",
    "hint": "DBSCAN accepts arbitrary precomputed metrics.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"dbscan_precomputed\""
  },
  {
    "id": 19,
    "question": "Why can DBSCAN label `0 clusters` cleanly (`100% -1`) while `KMeans(n_clusters=3)` ALWAYS outputs 3 labels?",
    "shortAnswer": "DBSCAN validates density sufficiency; K-Means optimizes `WCSS` unconditionally partitioning any array into `K` buckets.",
    "explanation": "DBSCAN validates density sufficiency; K-Means optimizes `WCSS` unconditionally partitioning any array into `K` buckets.",
    "hint": "Enforced K vs validated density.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"enforced_K_vs_density\""
  },
  {
    "id": 20,
    "question": "When `K` is unknown (`e.g. 'How many fraud rings exist this week?'`), how do both compare?",
    "shortAnswer": "DBSCAN discovers `K` dynamically cleanly above density quorum; K-Means forces running Elbow/Silhouette sweeps across `K=2..12`.",
    "explanation": "DBSCAN discovers `K` dynamically cleanly above density quorum; K-Means forces running Elbow/Silhouette sweeps across `K=2..12`.",
    "hint": "Auto-K discovery advantage.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"unknown_K_dbscan\""
  },
  {
    "id": 21,
    "question": "If you compress `50D` embeddings down cleanly via **UMAP / PCA (`5D`)**, why does DBSCAN suddenly work cleanly?",
    "shortAnswer": "Low-D manifold projection restores tight local neighborhood separation (`making DBSCAN / HDBSCAN shine on compressed text embeddings!`).",
    "explanation": "Low-D manifold projection restores tight local neighborhood separation (`making DBSCAN / HDBSCAN shine on compressed text embeddings!`).",
    "hint": "Embed -> UMAP/PCA 5D -> HDBSCAN/DBSCAN.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"umap_then_dbscan\""
  },
  {
    "id": 22,
    "question": "Can both K-Means AND DBSCAN fail cleanly on categorical One-Hot matrices?",
    "shortAnswer": "Yes (`high-dim OHE sparse binary vectors distort both Euclidean inertia & ε-balls`); compress or choose category ratios / Gower.",
    "explanation": "Yes (`high-dim OHE sparse binary vectors distort both Euclidean inertia & ε-balls`); compress or choose category ratios / Gower.",
    "hint": "Prune raw huge OHE first.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"avoid_raw_big_ohe\""
  },
  {
    "id": 23,
    "question": "Does K-Means have any concept comparable to **Border Point ambiguity**?",
    "shortAnswer": "Points sitting strictly equidistant along a Voronoi boundary tie negligibly (`floating-point exactness`), unlike DBSCAN's wide shared Border zones.",
    "explanation": "Points sitting strictly equidistant along a Voronoi boundary tie negligibly (`floating-point exactness`), unlike DBSCAN's wide shared Border zones.",
    "hint": "Tiny tie boundary vs shared `ε` zone.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"boundary_comparison\""
  },
  {
    "id": 24,
    "question": "In Image Color Quantization (`compressing RGB palette cleanly down to 16 colors`), pick cleanly:",
    "shortAnswer": "**K-Means (`K=16`)**—wants exact 16 nearest centroid colors covering ALL pixels (`never dropping 10% pixels to -1 transparent noise!`).",
    "explanation": "**K-Means (`K=16`)**—wants exact 16 nearest centroid colors covering ALL pixels (`never dropping 10% pixels to -1 transparent noise!`).",
    "hint": "Quantization demands 100% coverage (`no -1`).",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"quantization_needs_kmeans\""
  },
  {
    "id": 25,
    "question": "Summarize `DBSCAN vs K-Means` in one golden heuristic:",
    "shortAnswer": "Curved / noisy / unknown-K spatial manifolds -> **DBSCAN**; Large / high-D / multi-density tiers / online scoring -> **K-Means**!",
    "explanation": "Curved / noisy / unknown-K spatial manifolds -> **DBSCAN**; Large / high-D / multi-density tiers / online scoring -> **K-Means**!",
    "hint": "Right geometry tool per task.",
    "level": "Advanced",
    "codeExample": "# Topic 10: DBSCAN vs K-Means\n# Key Concept Check\nrule_check = \"geometry_choice_rule\""
  }
];

export default questions;
