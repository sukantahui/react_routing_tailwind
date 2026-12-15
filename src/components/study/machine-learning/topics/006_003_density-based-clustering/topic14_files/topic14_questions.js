/**
 * Topic 14: Practice Problems
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Verify the Compass Star (`(0,0), (±1,0), (0,±1)`) at `ε = 1.05, MinPts = 5`:",
    "shortAnswer": "`(0,0)` counts all 5 (`Core`), whereas `(1,0)` only reaches `{(0,0), (1,0)}` (`1.414 > 1.05` misses orthogonal arms -> `4 Borders`!).",
    "explanation": "`(0,0)` counts all 5 (`Core`), whereas `(1,0)` only reaches `{(0,0), (1,0)}` (`1.414 > 1.05` misses orthogonal arms -> `4 Borders`!).",
    "hint": "Disproves `'every Core needs Core neighbors'`.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"compass_1core_4borders\""
  },
  {
    "id": 2,
    "question": "What changes in the Compass Star if `ε` grows from `1.05` -> `1.45` (`>= sqrt(2)`)?",
    "shortAnswer": "Every orthogonal pair `(1,0)-(0,1)` (`1.414 <= 1.45`) now links, bumping ALL 4 outer arms to **count 4 (`still < 5` -> wait! `(1,0)` touches `(0,0), (0,1), (0,-1)` = 4 (`still < 5`!); only at `ε >= 2.0` do opposite `(1,0)-(-1,0)` link reaching 5 Cores!**).",
    "explanation": "Every orthogonal pair `(1,0)-(0,1)` (`1.414 <= 1.45`) now links, bumping ALL 4 outer arms to **count 4 (`still < 5` -> wait! `(1,0)` touches `(0,0), (0,1), (0,-1)` = 4 (`still < 5`!); only at `ε >= 2.0` do opposite `(1,0)-(-1,0)` link reaching 5 Cores!**).",
    "hint": "Neat double-check (`sqrt(2) -> count 4; 2.0 -> count 5`)!",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"compass_eps_145_vs_20\""
  },
  {
    "id": 3,
    "question": "Verify `K` and `Noise %` when `labels_ = np.array([-1, -1, 0, 0, 1, 1, 1])`:",
    "shortAnswer": "`K = 2` clusters (`{0, 1}`), `Noise = 2/7 = 28.6%`, `Coverage = 5/7 = 71.4%`.",
    "explanation": "`K = 2` clusters (`{0, 1}`), `Noise = 2/7 = 28.6%`, `Coverage = 5/7 = 71.4%`.",
    "hint": "Exclude `-1` from cluster total K.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"k2_cov71\""
  },
  {
    "id": 4,
    "question": "How do you convert **2.5 km radius** into scikit-learn `DBSCAN(metric='haversine', algorithm='ball_tree')`?",
    "shortAnswer": "`eps = 2.5 / 6371.0088 ≈ 0.0003924 rad`, passing `np.radians(df[['lat', 'lon']])`!",
    "explanation": "`eps = 2.5 / 6371.0088 ≈ 0.0003924 rad`, passing `np.radians(df[['lat', 'lon']])`!",
    "hint": "Kilometers / Earth radius.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"25km_haversine\""
  },
  {
    "id": 5,
    "question": "Why shouldn't a naive `eps` sweep crown `ε = 0.02` merely because `Clean Silhouette(X[lbl>=0]) = 0.94`?",
    "shortAnswer": "Check `Coverage %`: tiny `ε` often leaves 90% of points in `-1 Noise`, leaving only 2 ultra-tight tiny fragments cleanly separated!",
    "explanation": "Check `Coverage %`: tiny `ε` often leaves 90% of points in `-1 Noise`, leaving only 2 ultra-tight tiny fragments cleanly separated!",
    "hint": "Audit Coverage % beside Clean Sil.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"coverage_stops_eps_gaming\""
  },
  {
    "id": 6,
    "question": "Compute `|N_ε(P)|` on a 1D grid `[0, 1, 2, 5, 6]` with `ε = 1.2, MinPts = 3`:",
    "shortAnswer": "`0:{0,1}(2)`, `1:{0,1,2}(3->CORE)`, `2:{1,2}(2)`, `5:{5,6}(2)`, `6:{5,6}(2)` -> Cluster `0 = {0,1,2}` (`1 Core + 2 Borders`), `{5,6}` = **Noise (`-1`)**!",
    "explanation": "`0:{0,1}(2)`, `1:{0,1,2}(3->CORE)`, `2:{1,2}(2)`, `5:{5,6}(2)`, `6:{5,6}(2)` -> Cluster `0 = {0,1,2}` (`1 Core + 2 Borders`), `{5,6}` = **Noise (`-1`)**!",
    "hint": "Clear 1D hand trace.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"grid_1d_trace\""
  },
  {
    "id": 7,
    "question": "If point `X(3, 4)` and `Y(0, 0)` sit at `ε = 5.0`, does `Y` belong inside `N_ε(X)`?",
    "shortAnswer": "**YES**—`sqrt(3^2 + 4^2) = 5.0 <= 5.0` holds inclusively!",
    "explanation": "**YES**—`sqrt(3^2 + 4^2) = 5.0 <= 5.0` holds inclusively!",
    "hint": "Exact boundary `<=` includes `3-4-5` triangle.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"triangle_3_4_5_inclusive\""
  },
  {
    "id": 8,
    "question": "In `C1(0,0)` Core (`size >= 4`) and `C2(1.9,0)` Core (`size >= 4`) with `ε = 1.0, MinPts = 4` and midpoint `M(0.95, 0)`: classify `M` and count clusters.",
    "shortAnswer": "`M` touches `C1` & `C2` (`|N_ε(M)| = 3 < 4 -> BORDER`), `d(C1,C2) = 1.9 > 1.0` -> **`2 SEPARATE Clusters`**, and `M` joins first-visited!",
    "explanation": "`M` touches `C1` & `C2` (`|N_ε(M)| = 3 < 4 -> BORDER`), `d(C1,C2) = 1.9 > 1.0` -> **`2 SEPARATE Clusters`**, and `M` joins first-visited!",
    "hint": "Classic Border non-merging proof.",
    "level": "Basic",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"border_midpoint_2_clusters\""
  },
  {
    "id": 9,
    "question": "What flips immediately in the above midpoint problem if we add ONE extra duplicate/neighbor point right next to `M(0.95, 0.1)` (`size becomes 4`)?",
    "shortAnswer": "`M` elevates from Border -> **Core** (`now touching C1 AND C2 Cores <= 1.0`)—**fusing both into 1 Cluster `0`**!",
    "explanation": "`M` elevates from Border -> **Core** (`now touching C1 AND C2 Cores <= 1.0`)—**fusing both into 1 Cluster `0`**!",
    "hint": "1 extra point tips Border -> Core bridge.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"extra_pt_fuses_bridge\""
  },
  {
    "id": 10,
    "question": "With `d = 8` normalized numeric features, what `min_samples` baseline should you start from?",
    "shortAnswer": "`min_samples >= 9` (`d + 1`), typically **`16`** (`2 * d`) for noisy continuous tables (`provided smallest valid group >= 16`).",
    "explanation": "`min_samples >= 9` (`d + 1`), typically **`16`** (`2 * d`) for noisy continuous tables (`provided smallest valid group >= 16`).",
    "hint": "Apply Sander `2*d` rule safely.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"min_samples_16_on_8d\""
  },
  {
    "id": 11,
    "question": "What happens if `X` contains `[Age (20..60), NetWorth_INR (50000..50000000)]` unscaled at `ε = 1.0`?",
    "shortAnswer": "Zero neighbors fall inside `ε = 1.0` along NetWorth -> **~100% Noise `-1`!** Prepend `RobustScaler` first.",
    "explanation": "Zero neighbors fall inside `ε = 1.0` along NetWorth -> **~100% Noise `-1`!** Prepend `RobustScaler` first.",
    "hint": "Always scale disparate units.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"unscaled_networth_collapse\""
  },
  {
    "id": 12,
    "question": "Can Manhattan (`L1`) distance EVER be strictly smaller than Euclidean (`L2`) distance between two points?",
    "shortAnswer": "**NEVER!** `|dx| + |dy| >= sqrt(dx^2 + dy^2)` holds identically everywhere (`equality strictly along axes`).",
    "explanation": "**NEVER!** `|dx| + |dy| >= sqrt(dx^2 + dy^2)` holds identically everywhere (`equality strictly along axes`).",
    "hint": "L1 >= L2 universal inequality.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"l1_ge_l2_universal\""
  },
  {
    "id": 13,
    "question": "If `X_train` fits `DBSCAN` cleanly yielding 120 Core points, how classify query `q` (`dist to nearest Core = 1.2`, `eps = 1.0`)?",
    "shortAnswer": "**`Noise (-1)`** (`1.2 > eps = 1.0`)—even if `q` sits `0.4` away from a stored *Border* point!",
    "explanation": "**`Noise (-1)`** (`1.2 > eps = 1.0`)—even if `q` sits `0.4` away from a stored *Border* point!",
    "hint": "Check strictly Core radius `<= eps`.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"match_core_only_query\""
  },
  {
    "id": 14,
    "question": "When `algorithm='kd_tree'` is selected alongside `metric='haversine'`, what happens in scikit-learn?",
    "shortAnswer": "Raises `ValueError`! Haversine requires **`algorithm='ball_tree'`** (`or brute`).",
    "explanation": "Raises `ValueError`! Haversine requires **`algorithm='ball_tree'`** (`or brute`).",
    "hint": "Ball-Tree mandatory for Haversine.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"ball_tree_for_haversine_sklearn\""
  },
  {
    "id": 15,
    "question": "How fast is brute-force distance matrix memory at `N = 40,000` `float64` points?",
    "shortAnswer": "`40,000^2 * 8 bytes = 12.8 GB RAM` (`use spatial tree queries instead!`).",
    "explanation": "`40,000^2 * 8 bytes = 12.8 GB RAM` (`use spatial tree queries instead!`).",
    "hint": "Avoid explicit NxN on big N.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"nxn_memory_limit\""
  },
  {
    "id": 16,
    "question": "Why does **`min_samples = 1`** always print `len(set(labels)) == N`? Wait—unless duplicate coordinates exist!",
    "shortAnswer": "With distinct coordinates, every point forms its own 1-point Core Cluster (`K = N`, zero `-1`), making DBSCAN completely useless.",
    "explanation": "With distinct coordinates, every point forms its own 1-point Core Cluster (`K = N`, zero `-1`), making DBSCAN completely useless.",
    "hint": "Never set `min_samples=1`.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"min1_k_equals_n\""
  },
  {
    "id": 17,
    "question": "Check: On `[0, 0], [0, 0], [0, 0], [9, 9]` with `ε = 0.001, MinPts = 3`: how does DBSCAN behave?",
    "shortAnswer": "Three stacked duplicates at `[0,0]` (`dist=0 <= 0.001`) form **Cluster `0` (`3 Cores`)** while `[9,9]` stays **`Noise (-1)`**!",
    "explanation": "Three stacked duplicates at `[0,0]` (`dist=0 <= 0.001`) form **Cluster `0` (`3 Cores`)** while `[9,9]` stays **`Noise (-1)`**!",
    "hint": "Zero-distance clones trigger Core quorum!",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"stacked_dup_forms_cluster\""
  },
  {
    "id": 18,
    "question": "Compare OPTICS vs HDBSCAN vs DBSCAN when asked `'How fix varying densities?'`",
    "shortAnswer": "OPTICS yields reachability plots across all `ε`; **HDBSCAN** extracts crisp multi-density flat clusters automatically maximizing stability.",
    "explanation": "OPTICS yields reachability plots across all `ε`; **HDBSCAN** extracts crisp multi-density flat clusters automatically maximizing stability.",
    "hint": "HDBSCAN for auto flat multi-density.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"hdbscan_optics_summary\""
  },
  {
    "id": 19,
    "question": "In 3D (`d = 3`), what cell side length `w` guarantees all points inside one grid cell lie `<= ε` apart?",
    "shortAnswer": "`w = ε / sqrt(3)` (`3D diagonal = sqrt(3 * w^2) = ε`).",
    "explanation": "`w = ε / sqrt(3)` (`3D diagonal = sqrt(3 * w^2) = ε`).",
    "hint": "Grid cell width `eps / sqrt(d)`.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"cell_width_eps_sqrt_d\""
  },
  {
    "id": 20,
    "question": "If `N = 50` uniform points scatter cleanly on a unit square `[0,1]^2`, and you pick `ε = 0.35, MinPts = 6` vs `KMeans(K=3)`: which behaves more honestly?",
    "shortAnswer": "DBSCAN (`returns mostly -1 Noise / honest low structure`), whereas K-Means forces 3 arbitrary Voronoi pieces onto random dust!",
    "explanation": "DBSCAN (`returns mostly -1 Noise / honest low structure`), whereas K-Means forces 3 arbitrary Voronoi pieces onto random dust!",
    "hint": "No hallucinated noise clusters.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"dbscan_no_hallucination\""
  },
  {
    "id": 21,
    "question": "Which external metric compares two clusterings cleanly invariant to arbitrary label numbers (`[0,1]` vs `[1,0]`)?",
    "shortAnswer": "**Adjusted Rand Index (`ARI`)** or **Normalized Mutual Information (`NMI`)**.",
    "explanation": "**Adjusted Rand Index (`ARI`)** or **Normalized Mutual Information (`NMI`)**.",
    "hint": "Permutation-invariant agreement scores.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"ari_nmi\""
  },
  {
    "id": 22,
    "question": "How do you inspect **Noise Ratio (`% -1`)** across a parameter grid cleanly?",
    "shortAnswer": "Print 2D grid table `(eps × min_samples) -> (K_clusters, Noise_pct, Core_pct)` checking stable plateau zones!",
    "explanation": "Print 2D grid table `(eps × min_samples) -> (K_clusters, Noise_pct, Core_pct)` checking stable plateau zones!",
    "hint": "Grid table shows stable plateaus.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"param_plateau_grid\""
  },
  {
    "id": 23,
    "question": "What tells you a `DBSCAN` clustering result has unstable razor-edge `ε`?",
    "shortAnswer": "Nudging `ε` by just `+5%` jumps cluster count wildly from `K = 6` -> `K = 1` (`fragile saddle merge — check OPTICS/HDBSCAN!`).",
    "explanation": "Nudging `ε` by just `+5%` jumps cluster count wildly from `K = 6` -> `K = 1` (`fragile saddle merge — check OPTICS/HDBSCAN!`).",
    "hint": "Check ±5–10% `ε` stability.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"brittle_eps_check\""
  },
  {
    "id": 24,
    "question": "If a 2D two-moons dataset gets 5% uniformly distributed outliers added, which stays cleaner: Single-Linkage, K-Means, or DBSCAN?",
    "shortAnswer": "**DBSCAN (`MinPts >= 4`)** cleanly blocks 1-point bridge outliers AND preserves arbitrary curved crescent shapes!",
    "explanation": "**DBSCAN (`MinPts >= 4`)** cleanly blocks 1-point bridge outliers AND preserves arbitrary curved crescent shapes!",
    "hint": "MinPts blocks bridges + arbitrary shapes.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"dbscan_wins_moons_plus_noise\""
  },
  {
    "id": 25,
    "question": "Summarize Practice Problem strategy cleanly:",
    "shortAnswer": "Standardize -> Compute Inclusive `N_eps` (`dx^2+dy^2 <= eps^2`) -> Remember Borders halt & `-1` excludes from `K`/Sil!",
    "explanation": "Standardize -> Compute Inclusive `N_eps` (`dx^2+dy^2 <= eps^2`) -> Remember Borders halt & `-1` excludes from `K`/Sil!",
    "hint": "Crisp accuracy on every drill.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Practice Problems\n# Key Concept Check\nrule_check = \"five_drills_mastered\""
  }
];

export default questions;
