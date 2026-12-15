/**
 * Topic 0: Density-based clustering concept
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "How does Density-Based Clustering define a cluster fundamentally?",
    "shortAnswer": "A maximally connected high-density region exceeding `MinPts` per `ε`-neighborhood separated by low-density sparse valleys.",
    "explanation": "A maximally connected high-density region exceeding `MinPts` per `ε`-neighborhood separated by low-density sparse valleys.",
    "hint": "Sea-level islands analogy.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"connected_dense_islands\""
  },
  {
    "id": 2,
    "question": "Why does K-Means fail concentric rings (`donut + dot`) while density clustering passes cleanly?",
    "shortAnswer": "Both concentric rings share the exact same geometric mean centroid `(0,0)`, so linear Voronoi lines slice right across the outer donut.",
    "explanation": "Both concentric rings share the exact same geometric mean centroid `(0,0)`, so linear Voronoi lines slice right across the outer donut.",
    "hint": "Density chains around arcs.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"voronoi_vs_chaining\""
  },
  {
    "id": 3,
    "question": "Does Density Clustering require specifying number of clusters `K` upfront?",
    "shortAnswer": "No! `K` emerges organically from `(ε, MinPts)` topology rather than pre-guessing clusters.",
    "explanation": "No! `K` emerges organically from `(ε, MinPts)` topology rather than pre-guessing clusters.",
    "hint": "Dynamic automatic cluster count.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"no_K_needed\""
  },
  {
    "id": 4,
    "question": "How does Density Clustering treat far outliers compared to K-Means?",
    "shortAnswer": "Explicitly flags uncrowded points as **`Noise (-1)`** instead of forcing them inside clusters or dragging means.",
    "explanation": "Explicitly flags uncrowded points as **`Noise (-1)`** instead of forcing them inside clusters or dragging means.",
    "hint": "Natural anomaly isolation.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"noise_minus_one\""
  },
  {
    "id": 5,
    "question": "Why MUST mixed numeric scales (`Age 20..70 vs Income 10k..50L`) pass `StandardScaler` BEFORE measuring density radius `ε`?",
    "shortAnswer": "Spherical radius `ε` assumes roughly comparable unit sensitivity across axes (`otherwise Income alone destroys Age steps`).",
    "explanation": "Spherical radius `ε` assumes roughly comparable unit sensitivity across axes (`otherwise Income alone destroys Age steps`).",
    "hint": "Standardize axes beforehand.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"scale_before_eps\""
  },
  {
    "id": 6,
    "question": "What two parameters steer canonical density clustering (`DBSCAN`)?",
    "shortAnswer": "Neighborhood radius **`ε` (`eps`)** and minimum neighborhood point threshold **`MinPts`**.",
    "explanation": "Neighborhood radius **`ε` (`eps`)** and minimum neighborhood point threshold **`MinPts`**.",
    "hint": "Distance + local count floor.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"eps_and_minpts\""
  },
  {
    "id": 7,
    "question": "Can non-Euclidean metrics (`Manhattan, Cosine, Haversine GPS km`) work inside density clustering?",
    "shortAnswer": "Yes—neighborhood balls generalize cleanly to any symmetric distance function matching domain geometry!",
    "explanation": "Yes—neighborhood balls generalize cleanly to any symmetric distance function matching domain geometry!",
    "hint": "Haversine km works natively on GPS!",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"domain_distance_metric\""
  },
  {
    "id": 8,
    "question": "Where do density algorithms struggle inherently (`classic weakness`)?",
    "shortAnswer": "Datasets containing simultaneously one tight super-dense cluster AND one wide diffuse cluster under fixed global `(ε, MinPts)`.",
    "explanation": "Datasets containing simultaneously one tight super-dense cluster AND one wide diffuse cluster under fixed global `(ε, MinPts)`.",
    "hint": "Varying densities confuse fixed ε.",
    "level": "Basic",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"varying_density_limit\""
  },
  {
    "id": 9,
    "question": "How do `HDBSCAN` and `OPTICS` improve upon static fixed-`ε` concepts?",
    "shortAnswer": "Adapt across varying density hierarchies (`no single rigid ε cutoff`), discovering multi-scale dense peaks automatically.",
    "explanation": "Adapt across varying density hierarchies (`no single rigid ε cutoff`), discovering multi-scale dense peaks automatically.",
    "hint": "Hierarchical variable-density extensions.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"opt_hdbscan\""
  },
  {
    "id": 10,
    "question": "Why does High Dimensionality (`d > 40`) weaken Euclidean spherical density?",
    "shortAnswer": "Volume concentrates along hyper-shells and distances converge (`Curse of Dimensionality -> max_dist ≈ min_dist`).",
    "explanation": "Volume concentrates along hyper-shells and distances converge (`Curse of Dimensionality -> max_dist ≈ min_dist`).",
    "hint": "Reduce dimensions / project cleanly first.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"curse_of_dim\""
  },
  {
    "id": 11,
    "question": "What happens to empty gaps (`low-density bridges`) between two valid islands if noise accidentally connects them?",
    "shortAnswer": "`Chaining Effect`: single sparse string of bridge points at step `<= ε` merges two blobs (`raise MinPts` to block single-point bridges!).",
    "explanation": "`Chaining Effect`: single sparse string of bridge points at step `<= ε` merges two blobs (`raise MinPts` to block single-point bridges!).",
    "hint": "Raise MinPts against thin bridges.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"prevent_thin_bridge\""
  },
  {
    "id": 12,
    "question": "Why aren't Cluster Centroids natively meaningful summaries for irregular C-shaped density clusters?",
    "shortAnswer": "Average arithmetic center `(mean X, mean Y)` of a hollow crescent sits right out in **empty dead space**!",
    "explanation": "Average arithmetic center `(mean X, mean Y)` of a hollow crescent sits right out in **empty dead space**!",
    "hint": "Inspect hulls / medoids instead of means.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"centroid_misses_concave\""
  },
  {
    "id": 13,
    "question": "In spatial GIS crime/disease analytics, what makes density clustering ideal?",
    "shortAnswer": "Detects real winding street corridors (`not square/circular grid artifacts`) while tagging isolated spurious events as Noise.",
    "explanation": "Detects real winding street corridors (`not square/circular grid artifacts`) while tagging isolated spurious events as Noise.",
    "hint": "True street-level corridor shapes.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"gis_hotspots\""
  },
  {
    "id": 14,
    "question": "How does cluster validation work (`Silhouette` caveats) on winding density clusters?",
    "shortAnswer": "Standard Euclidean Silhouette rewards convex balls unfairly (`penalizes curved crescents!`); prefer **DBCV (`Density-Based Clustering Validation`)** or domain holdout!",
    "explanation": "Standard Euclidean Silhouette rewards convex balls unfairly (`penalizes curved crescents!`); prefer **DBCV (`Density-Based Clustering Validation`)** or domain holdout!",
    "hint": "Beware Silhouette bias vs non-convex shapes!",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"dbcv_over_sil\""
  },
  {
    "id": 15,
    "question": "Can clustering help supervised ML pipelines (`fraud/churn`) safely?",
    "shortAnswer": "Only if cluster membership / local distance maps fit strictly inside Train folds (`or HDBSCAN approximate_predict`).",
    "explanation": "Only if cluster membership / local distance maps fit strictly inside Train folds (`or HDBSCAN approximate_predict`).",
    "hint": "Isolate inside CV Pipeline.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"no_global_cluster_leak\""
  },
  {
    "id": 16,
    "question": "Why verify whether `Noise = -1` holds genuinely useless noise vs valuable minority niche before discarding?",
    "shortAnswer": "Often `-1` outliers in banking/telemetry ARE the exact rare fraud rings you wanted to isolate cleanly!",
    "explanation": "Often `-1` outliers in banking/telemetry ARE the exact rare fraud rings you wanted to isolate cleanly!",
    "hint": "Inspect Noise points explicitly!",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"inspect_minus_one\""
  },
  {
    "id": 17,
    "question": "Compare Hierarchical Single Linkage vs Density Clustering cleanly:",
    "shortAnswer": "Single Linkage joins *every* single closest pair (`vulnerable to single-point noise bridges`), whereas Density enforces `MinPts` local crowding first!",
    "explanation": "Single Linkage joins *every* single closest pair (`vulnerable to single-point noise bridges`), whereas Density enforces `MinPts` local crowding first!",
    "hint": "MinPts blocks 1-point noise chains.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"minpts_blocks_chaining\""
  },
  {
    "id": 18,
    "question": "How fast is exact neighborhood lookup over `N` points?",
    "shortAnswer": "`O(N^2)` naive pairwise scan, accelerated via KD-Tree / Ball-Tree spatial indices to `O(N log N)` on low/medium dimensions!",
    "explanation": "`O(N^2)` naive pairwise scan, accelerated via KD-Tree / Ball-Tree spatial indices to `O(N log N)` on low/medium dimensions!",
    "hint": "Spatial index speeds low-D lookups.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"kd_tree_O_NlogN\""
  },
  {
    "id": 19,
    "question": "What real-world physical data matches Density Clustering natively?",
    "shortAnswer": "LiDAR point clouds (`trees, cars, walls`), seismic earthquake fault lines, cellular bio-microscopy, & customer GPS trajectories.",
    "explanation": "LiDAR point clouds (`trees, cars, walls`), seismic earthquake fault lines, cellular bio-microscopy, & customer GPS trajectories.",
    "hint": "Continuous geometric spatial clouds.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"lidar_gis_bio\""
  },
  {
    "id": 20,
    "question": "Why shouldn't unscaled integer IDs enter `dist(p, q)`?",
    "shortAnswer": "Arbitrary ID increments create artificial neighbor spacing cleanly breaking geometry.",
    "explanation": "Arbitrary ID increments create artificial neighbor spacing cleanly breaking geometry.",
    "hint": "Drop primary IDs strictly.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"drop_id_cols\""
  },
  {
    "id": 21,
    "question": "If `N = 10,000` points cluster cleanly into `K = 3` dense shapes + `4% Noise`, what proportion of total variance did it `'minimize'`?",
    "shortAnswer": "Density clustering optimizes **density reachability connectivity** rather than minimizing squared K-Means WCSS inertia!",
    "explanation": "Density clustering optimizes **density reachability connectivity** rather than minimizing squared K-Means WCSS inertia!",
    "hint": "Connectivity criterion, not squared inertia.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"connectivity_not_wcss\""
  },
  {
    "id": 22,
    "question": "Why check duplicate identical coordinates (`100 rows piled strictly at (0,0)`) carefully?",
    "shortAnswer": "Zero-distance duplicate stacks artificially guarantee `|N_ε(p)| >= MinPts` even at tiny `ε = 0.001` (`creating fake 1-coordinate micro-clusters!`).",
    "explanation": "Zero-distance duplicate stacks artificially guarantee `|N_ε(p)| >= MinPts` even at tiny `ε = 0.001` (`creating fake 1-coordinate micro-clusters!`).",
    "hint": "Audit exact duplicate piles upfront.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"check_duplicate_piles\""
  },
  {
    "id": 23,
    "question": "Does Density Clustering assume equal cluster sizes (`e.g. 50% / 50%`)?",
    "shortAnswer": "No! Cleanly finds one massive dense cluster of 5,000 points alongside a dense island of 25 points smoothly (`so long as density exceeds threshold`).",
    "explanation": "No! Cleanly finds one massive dense cluster of 5,000 points alongside a dense island of 25 points smoothly (`so long as density exceeds threshold`).",
    "hint": "Handles unequal sizes effortlessly.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"size_invariant_dense\""
  },
  {
    "id": 24,
    "question": "How does noise rate `%` act as a fast sanity diagnostic after fitting?",
    "shortAnswer": "0% noise often means `ε` too wide; 85% noise means `ε` too narrow or `MinPts` too strict!",
    "explanation": "0% noise often means `ε` too wide; 85% noise means `ε` too narrow or `MinPts` too strict!",
    "hint": "Aim sensible domain anomaly rate (`~1–15%`).",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"noise_pct_diagnostic\""
  },
  {
    "id": 25,
    "question": "Summarize Density-Based Clustering in one crisp line:",
    "shortAnswer": "Connect overlapping crowded `ε`-balls exceeding `MinPts` -> Arbitrary shapes + Auto `K` + Outlier `-1` isolation!",
    "explanation": "Connect overlapping crowded `ε`-balls exceeding `MinPts` -> Arbitrary shapes + Auto `K` + Outlier `-1` isolation!",
    "hint": "Crowds connect, loners isolate.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Density-based clustering concept\n# Key Concept Check\nrule_check = \"eps_minpts_islands\""
  }
];

export default questions;
