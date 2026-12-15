/**
 * Topic 3: MinPts
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What does `MinPts` (`min_samples`) explicitly measure?",
    "shortAnswer": "Minimum number of points (`including p itself!`) required within radius `ε` for `p` to qualify as a **Core Point**.",
    "explanation": "Minimum number of points (`including p itself!`) required within radius `ε` for `p` to qualify as a **Core Point**.",
    "hint": "Self-inclusive crowding quorum.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"count_N_eps >= MinPts\""
  },
  {
    "id": 2,
    "question": "What goes wrong if `MinPts = 1`?",
    "shortAnswer": "Every single isolated point trivially satisfies `|N_ε(p)| >= 1`, turning outliers into standalone 1-point clusters (`0 Noise`).",
    "explanation": "Every single isolated point trivially satisfies `|N_ε(p)| >= 1`, turning outliers into standalone 1-point clusters (`0 Noise`).",
    "hint": "Breaks outlier detection completely.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"minpts_1_broken\""
  },
  {
    "id": 3,
    "question": "Why is `MinPts = 2` vulnerable across sparse noise bridges?",
    "shortAnswer": "Any stepping-stone pairs `<= ε` apart promote to Cores and link distinct islands just like Single-Linkage chaining.",
    "explanation": "Any stepping-stone pairs `<= ε` apart promote to Cores and link distinct islands just like Single-Linkage chaining.",
    "hint": "Minimum robust threshold is `>= 3`.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"minpts_2_chains\""
  },
  {
    "id": 4,
    "question": "State the standard dimensional rule-of-thumb for picking `MinPts` (`Sander et al.`).",
    "shortAnswer": "Set **`MinPts >= d + 1`** minimally, and commonly **`MinPts = 2 * d`** on noisy `d`-dimensional data (always `>= 4`).",
    "explanation": "Set **`MinPts >= d + 1`** minimally, and commonly **`MinPts = 2 * d`** on noisy `d`-dimensional data (always `>= 4`).",
    "hint": "Balances dimensionality noise.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"minpts_2d\""
  },
  {
    "id": 5,
    "question": "Why pick `MinPts` BEFORE tuning `ε`?",
    "shortAnswer": "Because the `k`-distance Knee plot requires choosing `k = MinPts - 1` first cleanly (`increasing MinPts shifts optimal ε upward!`).",
    "explanation": "Because the `k`-distance Knee plot requires choosing `k = MinPts - 1` first cleanly (`increasing MinPts shifts optimal ε upward!`).",
    "hint": "Anchor MinPts before scanning k-dist.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"minpts_then_eps\""
  },
  {
    "id": 6,
    "question": "Explain the **Monotonic Core Shrinking Law** when raising `MinPts` at fixed `ε`.",
    "shortAnswer": "Every Core under `MinPts = 6` was ALREADY a Core under `MinPts = 4` (`Cores(6) ⊆ Cores(4)`)—raising MinPts strictly shrinks Cores.",
    "explanation": "Every Core under `MinPts = 6` was ALREADY a Core under `MinPts = 4` (`Cores(6) ⊆ Cores(4)`)—raising MinPts strictly shrinks Cores.",
    "hint": "Higher MinPts -> fewer or equal Cores.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"core_subset_monotonic\""
  },
  {
    "id": 7,
    "question": "What risk occurs if `MinPts = 50` on a dataset containing an authentic tiny 15-point sub-cluster?",
    "shortAnswer": "**Micro-Cluster Erasure**: valid tiny dense sub-cluster fails `MinPts=50` completely and disappears into `-1 Noise`!",
    "explanation": "**Micro-Cluster Erasure**: valid tiny dense sub-cluster fails `MinPts=50` completely and disappears into `-1 Noise`!",
    "hint": "Keep MinPts <= min authentic group.",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"avoid_overhigh_minpts\""
  },
  {
    "id": 8,
    "question": "If `d = 60` dimensions (`post-OHE`), why does `2 * d = 120` break DBSCAN poorly?",
    "shortAnswer": "60D Euclidean sparsity ruins spherical neighborhoods long before `120`—run **PCA / Selection down to ~5–12 dims FIRST**!",
    "explanation": "60D Euclidean sparsity ruins spherical neighborhoods long before `120`—run **PCA / Selection down to ~5–12 dims FIRST**!",
    "hint": "Compress high-D before `2*d` rule!",
    "level": "Basic",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"reduce_d_before_minpts\""
  },
  {
    "id": 9,
    "question": "How does raising `MinPts` smooth noisy edges around clusters?",
    "shortAnswer": "Converts loose edge spokes from Core status down cleanly into passive Borders or pruned Noise `-1`.",
    "explanation": "Converts loose edge spokes from Core status down cleanly into passive Borders or pruned Noise `-1`.",
    "hint": "Trims ragged dendritic edges.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"smooths_noisy_edges\""
  },
  {
    "id": 10,
    "question": "In fraud/bot defense (`where 4 exact clones sit at identical coordinates`), how can `MinPts` protect clusters cleanly?",
    "shortAnswer": "Require `MinPts > expected duplicate noise size` (or deduplicate exact rows first) so retries don't spawn false Core islands.",
    "explanation": "Require `MinPts > expected duplicate noise size` (or deduplicate exact rows first) so retries don't spawn false Core islands.",
    "hint": "Set above accidental retry bursts.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"anti_duplicate_cluster\""
  },
  {
    "id": 11,
    "question": "Can two separate clusters ever share different `MinPts` settings inside single classic DBSCAN?",
    "shortAnswer": "No—classic DBSCAN fixes ONE global `(ε, MinPts)` everywhere (`HDBSCAN / OPTICS` relax rigid fixed parameters).",
    "explanation": "No—classic DBSCAN fixes ONE global `(ε, MinPts)` everywhere (`HDBSCAN / OPTICS` relax rigid fixed parameters).",
    "hint": "One global setting in DBSCAN.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"global_minpts_only\""
  },
  {
    "id": 12,
    "question": "If `ε` stays fixed and you double `MinPts`, what happens to `% Noise (-1)`?",
    "shortAnswer": "Monotonically increases (or stays equal) as outer Border points lose support from downgraded edge Cores!",
    "explanation": "Monotonically increases (or stays equal) as outer Border points lose support from downgraded edge Cores!",
    "hint": "Higher MinPts -> >= Noise %.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"noise_grows_with_minpts\""
  },
  {
    "id": 13,
    "question": "What does `DBSCAN(min_samples=5)` require around `p` besides `p` itself?",
    "shortAnswer": "At least **4 OTHER distinct points** within `ε`, plus `p` itself (`total = 5`).",
    "explanation": "At least **4 OTHER distinct points** within `ε`, plus `p` itself (`total = 5`).",
    "hint": "Count `1 + 4 = 5`.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"self_plus_4\""
  },
  {
    "id": 14,
    "question": "When plotting the `k`-distance graph for `MinPts = 5`, why inspect `k = 4` (`MinPts - 1`)?",
    "shortAnswer": "A point's distance to its 4th closest *other* neighbor ensures 5 points (`4 others + self`) fit within radius `d_4`!",
    "explanation": "A point's distance to its 4th closest *other* neighbor ensures 5 points (`4 others + self`) fit within radius `d_4`!",
    "hint": "Exact count mapping.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"k_eq_minpts_minus_1\""
  },
  {
    "id": 15,
    "question": "Can raising `MinPts` slightly split two touching clusters connected by a narrow bottleneck neck?",
    "shortAnswer": "**Yes!** Narrow bottlenecks (`< MinPts` wide) downgrade cleanly into Border/Noise, separating both thick clusters!",
    "explanation": "**Yes!** Narrow bottlenecks (`< MinPts` wide) downgrade cleanly into Border/Noise, separating both thick clusters!",
    "hint": "Cleaves narrow bridges cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"neck_cleavage\""
  },
  {
    "id": 16,
    "question": "When working on a huge `N = 500,000` sample cloud of `2D GPS`, should `MinPts` stay `4`?",
    "shortAnswer": "No—dense million-point streets contain accidental 4-person coincidences anywhere! Scale `MinPts` larger (`e.g. 25–100`) to isolate real hubs.",
    "explanation": "No—dense million-point streets contain accidental 4-person coincidences anywhere! Scale `MinPts` larger (`e.g. 25–100`) to isolate real hubs.",
    "hint": "Scale MinPts upward on dense big N.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"scale_minpts_with_N\""
  },
  {
    "id": 17,
    "question": "What happens if `MinPts > N` (`dataset has 50 rows, MinPts = 60`)?",
    "shortAnswer": "Impossible for ANY neighborhood to contain 60 points -> 100% of dataset labels `-1 Noise` cleanly (`0 clusters`).",
    "explanation": "Impossible for ANY neighborhood to contain 60 points -> 100% of dataset labels `-1 Noise` cleanly (`0 clusters`).",
    "hint": "Must satisfy `MinPts <= N`.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"minpts_gt_N_all_noise\""
  },
  {
    "id": 18,
    "question": "Are Core Points inside dense areas invariant (`safe`) across small `MinPts` bumps, or do they move centers like K-Means?",
    "shortAnswer": "Dense interior Cores stay completely anchored identically until threshold passes their neighborhood count—zero centroid drifting!",
    "explanation": "Dense interior Cores stay completely anchored identically until threshold passes their neighborhood count—zero centroid drifting!",
    "hint": "No centroid drift.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"no_centroid_drift\""
  },
  {
    "id": 19,
    "question": "Does `min_samples` impact runtime directly once `Adj` lists exist, or mainly spatial radius `ε`?",
    "shortAnswer": "Radius `ε` governs how big neighborhood candidate lists grow cleanly; `MinPts` checks `len(list) >= MinPts` in `O(1)` time!",
    "explanation": "Radius `ε` governs how big neighborhood candidate lists grow cleanly; `MinPts` checks `len(list) >= MinPts` in `O(1)` time!",
    "hint": "Length check is `O(1)` instant.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"len_check_O1\""
  },
  {
    "id": 20,
    "question": "How can **Weighted DBSCAN** handle weighted transactions (`e.g. each point carries dollar count weight`)?",
    "shortAnswer": "Replaces raw point count `|N_ε(p)| >= MinPts` with weighted local sum **`sum_{q in N_ε(p)} w_q >= MinWeight`**!",
    "explanation": "Replaces raw point count `|N_ε(p)| >= MinPts` with weighted local sum **`sum_{q in N_ε(p)} w_q >= MinWeight`**!",
    "hint": "Supports weighted spatial density.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"weighted_minpts\""
  },
  {
    "id": 21,
    "question": "Why check `% Core`, `% Border`, `% Noise` breakdown (`not just K!`) while sweeping `MinPts`?",
    "shortAnswer": "If `% Border` exceeds `% Core` wildly (`e.g. 60% Border`), clusters sit precariously fragile near threshold collapse!",
    "explanation": "If `% Border` exceeds `% Core` wildly (`e.g. 60% Border`), clusters sit precariously fragile near threshold collapse!",
    "hint": "Healthy clusters have solid Core backbone.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"core_vs_border_ratio\""
  },
  {
    "id": 22,
    "question": "What happens if a Border point loses its sole adjacent Core when `MinPts` bumps `4 -> 5`?",
    "shortAnswer": "That Border point immediately downgrades to **`Noise (-1)`** (`unless another remaining Core reaches it`)!",
    "explanation": "That Border point immediately downgrades to **`Noise (-1)`** (`unless another remaining Core reaches it`)!",
    "hint": "Border -> Noise upon Core downgrade.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"border_to_noise_drop\""
  },
  {
    "id": 23,
    "question": "Why shouldn't `MinPts` be treated as an afterthought fixed at `sklearn`'s default `min_samples=5` blindly?",
    "shortAnswer": "On 15D data, `min_samples=5` falls way below `d + 1 = 16`, failing to filter sparse noise bridges!",
    "explanation": "On 15D data, `min_samples=5` falls way below `d + 1 = 16`, failing to filter sparse noise bridges!",
    "hint": "Adapt `MinPts` to dimensions & noise!",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"adapt_minpts_to_d\""
  },
  {
    "id": 24,
    "question": "Can cross-validation optimize `MinPts` cleanly via target `y`?",
    "shortAnswer": "Only indirectly if clustering feeds downstream tasks—for pure unsupervised structure, inspect `(Core%, Noise%, bridge separation, stability)`!",
    "explanation": "Only indirectly if clustering feeds downstream tasks—for pure unsupervised structure, inspect `(Core%, Noise%, bridge separation, stability)`!",
    "hint": "Inspect unsupervised stability & bridge splits.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"unsupervised_minpts_eval\""
  },
  {
    "id": 25,
    "question": "Summarize `MinPts` mastery cleanly:",
    "shortAnswer": "Quorum `>= 3` (`~2*d`), bounds `<=` smallest genuine group, blocks thin noise bridges, & sets `k = MinPts - 1` for `ε` tuning!",
    "explanation": "Quorum `>= 3` (`~2*d`), bounds `<=` smallest genuine group, blocks thin noise bridges, & sets `k = MinPts - 1` for `ε` tuning!",
    "hint": "Shield against bridges and noise.",
    "level": "Advanced",
    "codeExample": "# Topic 3: MinPts\n# Key Concept Check\nrule_check = \"quorum_anti_chain\""
  }
];

export default questions;
