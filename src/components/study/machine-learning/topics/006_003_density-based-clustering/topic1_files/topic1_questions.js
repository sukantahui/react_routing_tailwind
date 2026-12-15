/**
 * Topic 1: DBSCAN
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What does the acronym DBSCAN stand for?",
    "shortAnswer": "Density-Based Spatial Clustering of Applications with Noise (Ester, Kriegel, Sander, Xu — 1996).",
    "explanation": "Density-Based Spatial Clustering of Applications with Noise (Ester, Kriegel, Sander, Xu — 1996).",
    "hint": "Exact formal algorithm name.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"dbscan_acronym\""
  },
  {
    "id": 2,
    "question": "What three roles does DBSCAN partition dataset points into?",
    "shortAnswer": "**Core points** (`>= MinPts`), **Border points** (`< MinPts` near a Core), and **Noise points** (`-1`).",
    "explanation": "**Core points** (`>= MinPts`), **Border points** (`< MinPts` near a Core), and **Noise points** (`-1`).",
    "hint": "Three disjoint classification buckets.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"core_border_noise\""
  },
  {
    "id": 3,
    "question": "Does `|N_ε(p)| >= MinPts` include point `p` itself?",
    "shortAnswer": "**YES** in standard DBSCAN (`dist(p, p) = 0 <= ε`), so `MinPts = 3` needs `p` plus at least 2 neighbors!",
    "explanation": "**YES** in standard DBSCAN (`dist(p, p) = 0 <= ε`), so `MinPts = 3` needs `p` plus at least 2 neighbors!",
    "hint": "Self-inclusive count always.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"include_self_always\""
  },
  {
    "id": 4,
    "question": "Why might a point marked `'Noise (-1)'` midway through DBSCAN finish inside Cluster 0 at the end?",
    "shortAnswer": "When visited early before nearby Cores, it gets provisionally marked `-1`, then later absorbed as a **Border Point** during a Core's BFS!",
    "explanation": "When visited early before nearby Cores, it gets provisionally marked `-1`, then later absorbed as a **Border Point** during a Core's BFS!",
    "hint": "Only non-Cores get rescued later.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"temp_noise_to_border\""
  },
  {
    "id": 5,
    "question": "Why do Border points strictly halt BFS expansion?",
    "shortAnswer": "Stopping expansion at non-Cores blocks sparse 1-point outlier chains from accidentally welding distinct clusters together.",
    "explanation": "Stopping expansion at non-Cores blocks sparse 1-point outlier chains from accidentally welding distinct clusters together.",
    "hint": "Crucial difference vs Single-Linkage.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"borders_dont_expand\""
  },
  {
    "id": 6,
    "question": "Are Core point cluster memberships ever ambiguous across different scan orderings?",
    "shortAnswer": "**NO!** Density-connected Core interiors stay 100% deterministic; ONLY shared Border points touching 2 distinct clusters depend on scan order.",
    "explanation": "**NO!** Density-connected Core interiors stay 100% deterministic; ONLY shared Border points touching 2 distinct clusters depend on scan order.",
    "hint": "Cores invariant; borders order-sensitive.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"deterministic_cores\""
  },
  {
    "id": 7,
    "question": "How is `Direct Density-Reachability` asymmetric vs symmetric?",
    "shortAnswer": "`q` directly reachable from Core `p` holds ONLY one direction if `q` is a Border point (`symmetric strictly when both are Cores!`).",
    "explanation": "`q` directly reachable from Core `p` holds ONLY one direction if `q` is a Border point (`symmetric strictly when both are Cores!`).",
    "hint": "Directed edge from Core -> Neighbor.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"asymmetric_reachability\""
  },
  {
    "id": 8,
    "question": "How does `Density-Connectivity` restore symmetry across two Border points of the SAME cluster?",
    "shortAnswer": "Two points `p, q` are density-connected iff a shared Core `o` exists density-reaching both `p` and `q`!",
    "explanation": "Two points `p, q` are density-connected iff a shared Core `o` exists density-reaching both `p` and `q`!",
    "hint": "Symmetric cluster equivalence relation.",
    "level": "Basic",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"density_connected_via_o\""
  },
  {
    "id": 9,
    "question": "What happens in DBSCAN if `eps` is chosen vastly larger than dataset diameter?",
    "shortAnswer": "Every point hits `>= MinPts` together and the ENTIRE dataset merges blindly into one giant Cluster 0 (`0 noise`).",
    "explanation": "Every point hits `>= MinPts` together and the ENTIRE dataset merges blindly into one giant Cluster 0 (`0 noise`).",
    "hint": "Over-large eps collapses clusters.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"huge_eps_merges_all\""
  },
  {
    "id": 10,
    "question": "What happens in DBSCAN if `eps` sits smaller than closest distinct pair distance (`except duplicates`)?",
    "shortAnswer": "Almost every point fails `MinPts`, tagging 99%+ of the dataset as **`Noise (-1)`** (`collapsed empty clusters!`).",
    "explanation": "Almost every point fails `MinPts`, tagging 99%+ of the dataset as **`Noise (-1)`** (`collapsed empty clusters!`).",
    "hint": "Tiny eps shreds into all-noise.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"tiny_eps_all_noise\""
  },
  {
    "id": 11,
    "question": "How do KD-Trees or Ball-Trees reduce DBSCAN runtime from `O(N^2)`?",
    "shortAnswer": "Spatial range-tree indexing answers `ε`-neighborhood queries cleanly near `O(log N)` in low dimensions -> `O(N log N)` overall!",
    "explanation": "Spatial range-tree indexing answers `ε`-neighborhood queries cleanly near `O(log N)` in low dimensions -> `O(N log N)` overall!",
    "hint": "Fast spatial index on low D.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"kd_tree_speedup\""
  },
  {
    "id": 12,
    "question": "When does KD-Tree spatial indexing degrade back to slow `O(N^2)`?",
    "shortAnswer": "High dimensional spaces (`d > 20–30`) where hyperbox queries overlap all branches (`consider PCA or HDBSCAN/precomputed sparse matrices`).",
    "explanation": "High dimensional spaces (`d > 20–30`) where hyperbox queries overlap all branches (`consider PCA or HDBSCAN/precomputed sparse matrices`).",
    "hint": "High-D breaks tree pruning.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"kd_breaks_high_d\""
  },
  {
    "id": 13,
    "question": "How do you assign brand-new unseen test points (`X_new`) to previously fitted DBSCAN clusters?",
    "shortAnswer": "Classify each new point inside Cluster `c` if its distance to any stored **Core** of Cluster `c` sits `<= ε`, else `-1 Noise` (`never cluster Border->New!`).",
    "explanation": "Classify each new point inside Cluster `c` if its distance to any stored **Core** of Cluster `c` sits `<= ε`, else `-1 Noise` (`never cluster Border->New!`).",
    "hint": "Match new queries against stored Cores.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"predict_via_saved_cores\""
  },
  {
    "id": 14,
    "question": "Compare `DBSCAN` vs `OPTICS` cleanly in one sentence:",
    "shortAnswer": "DBSCAN uses one fixed flat `ε` cutoff; OPTICS produces an ordered reachability-plot hierarchy capturing continuous variable density curves cleanly.",
    "explanation": "DBSCAN uses one fixed flat `ε` cutoff; OPTICS produces an ordered reachability-plot hierarchy capturing continuous variable density curves cleanly.",
    "hint": "OPTICS generalizes multi-eps scans.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"optics_reachability\""
  },
  {
    "id": 15,
    "question": "Does scikit-learn count `self` inside `min_samples`?",
    "shortAnswer": "Yes (`DBSCAN(min_samples=5)` expects point `p` + at least 4 others within `eps`).",
    "explanation": "Yes (`DBSCAN(min_samples=5)` expects point `p` + at least 4 others within `eps`).",
    "hint": "Matches Ester 1996 convention.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"sklearn_self_inclusive\""
  },
  {
    "id": 16,
    "question": "Why wrap `StandardScaler` inside a Pipeline (`or before DBSCAN`)?",
    "shortAnswer": "DBSCAN treats all axes equally with one scalar radius `ε`; unscaled large axes erase smaller-scale proximity completely.",
    "explanation": "DBSCAN treats all axes equally with one scalar radius `ε`; unscaled large axes erase smaller-scale proximity completely.",
    "hint": "Standardize features beforehand.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"scale_before_dbscan\""
  },
  {
    "id": 17,
    "question": "What happens if `min_samples = 1` is passed to DBSCAN?",
    "shortAnswer": "Every isolated point counts itself (`|N_ε(p)| >= 1`), making EVERY singleton a trivial Core cluster (`zero Noise -1 ever!`).",
    "explanation": "Every isolated point counts itself (`|N_ε(p)| >= 1`), making EVERY singleton a trivial Core cluster (`zero Noise -1 ever!`).",
    "hint": "Degenerates into connected-components (`single linkage`)!",
    "level": "Intermediate",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"min_samples_1_degenerate\""
  },
  {
    "id": 18,
    "question": "What happens when `min_samples = 2`?",
    "shortAnswer": "Equivalent to single-linkage clustering pruned at height `ε`, forming 2-point micro-chains and still flagging 1-point islands as `-1`.",
    "explanation": "Equivalent to single-linkage clustering pruned at height `ε`, forming 2-point micro-chains and still flagging 1-point islands as `-1`.",
    "hint": "2-point pairs link freely.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"min_samples_2\""
  },
  {
    "id": 19,
    "question": "Can DBSCAN find 0 clusters (`every label = -1`)?",
    "shortAnswer": "Yes—if no dense neighborhood meets `MinPts` inside `ε`, DBSCAN reports 100% Noise cleanly rather than hallucinating fake clusters!",
    "explanation": "Yes—if no dense neighborhood meets `MinPts` inside `ε`, DBSCAN reports 100% Noise cleanly rather than hallucinating fake clusters!",
    "hint": "Honest empty-structure result.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"zero_clusters_all_noise\""
  },
  {
    "id": 20,
    "question": "What memory hazard arises if precomputing a full `N × N` pairwise distance matrix on `N = 100,000`?",
    "shortAnswer": "Dense `100k x 100k float64` eats **80 GB RAM**! Let KD-Tree/Ball-Tree (`metric='euclidean'`) compute radius queries dynamically instead.",
    "explanation": "Dense `100k x 100k float64` eats **80 GB RAM**! Let KD-Tree/Ball-Tree (`metric='euclidean'`) compute radius queries dynamically instead.",
    "hint": "Avoid blind `N^2` matrix RAM blowup.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"avoid_dense_NxN\""
  },
  {
    "id": 21,
    "question": "How does DBSCAN respond when duplicate copies of identical points sit on top of each other (`5 exact rows`)?",
    "shortAnswer": "Zero-distance clones inflate `|N_ε(p)| >= MinPts` locally at any `ε > 0` (`deduplicate or weight intentionally upfront`).",
    "explanation": "Zero-distance clones inflate `|N_ε(p)| >= MinPts` locally at any `ε > 0` (`deduplicate or weight intentionally upfront`).",
    "hint": "Check exact duplicates early.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"duplicate_stack_risk\""
  },
  {
    "id": 22,
    "question": "Can DBSCAN handle categorical string attributes directly?",
    "shortAnswer": "No—standard Euclidean balls break on arbitrary codes (`requires domain distance like Hamming/Gower precomputed or embeddings`).",
    "explanation": "No—standard Euclidean balls break on arbitrary codes (`requires domain distance like Hamming/Gower precomputed or embeddings`).",
    "hint": "Requires numeric or custom metric.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"needs_continuous_metric\""
  },
  {
    "id": 23,
    "question": "In fraud / sensor logs, why might `-1 Noise` labels carry highest business ROI?",
    "shortAnswer": "Isolating rare structural anomalies explicitly gives analysts exact suspicious outlier cohorts (`zero dilution`).",
    "explanation": "Isolating rare structural anomalies explicitly gives analysts exact suspicious outlier cohorts (`zero dilution`).",
    "hint": "Audit `-1` cohort directly.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"audit_noise_cohort\""
  },
  {
    "id": 24,
    "question": "How do `HDBSCAN` cluster extractions upgrade classic DBSCAN?",
    "shortAnswer": "Eliminates manual `ε` guessing completely and finds clean stable clusters across varying cluster densities!",
    "explanation": "Eliminates manual `ε` guessing completely and finds clean stable clusters across varying cluster densities!",
    "hint": "Auto multi-density clustering.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"hdbscan_upgrade\""
  },
  {
    "id": 25,
    "question": "Summarize DBSCAN cleanly:",
    "shortAnswer": "`(ε, MinPts)` graph BFS: Cores seed & expand -> Borders absorb & halt -> Isolates stay `-1 Noise`.",
    "explanation": "`(ε, MinPts)` graph BFS: Cores seed & expand -> Borders absorb & halt -> Isolates stay `-1 Noise`.",
    "hint": "Non-parametric arbitrary shapes.",
    "level": "Advanced",
    "codeExample": "# Topic 1: DBSCAN\n# Key Concept Check\nrule_check = \"core_bfs_border_stop\""
  }
];

export default questions;
