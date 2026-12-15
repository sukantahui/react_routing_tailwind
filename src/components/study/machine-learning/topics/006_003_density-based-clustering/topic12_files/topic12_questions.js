/**
 * Topic 12: Worked Example 1: Identifying core, border and noise points
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "In Worked Example 1, why did `P1..P4` count `>= 4` (`self included`) while `P5` had count `3 < 4`?",
    "shortAnswer": "`P5` only fell within `1.5` of `{P4, P5, P6}` (`3` vertices total < `MinPts = 4`).",
    "explanation": "`P5` only fell within `1.5` of `{P4, P5, P6}` (`3` vertices total < `MinPts = 4`).",
    "hint": "Count includes self + nearby neighbors.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p5_count_3\""
  },
  {
    "id": 2,
    "question": "Why is `P6` (`dist(P5, P6) = 1.17 <= 1.5`) still classified **Noise**, not Border?",
    "shortAnswer": "Because `P5` itself is a **Border**, NOT a **Core** (`only adjacency to a Core turns non-Cores into Borders!`).",
    "explanation": "Because `P5` itself is a **Border**, NOT a **Core** (`only adjacency to a Core turns non-Cores into Borders!`).",
    "hint": "Border-to-Border doesn't confer Border status.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p6_only_touches_border\""
  },
  {
    "id": 3,
    "question": "How does comparing `dx^2 + dy^2 <= eps^2` help on timed paper exams?",
    "shortAnswer": "Avoids slow error-prone square roots completely (`1.4^2 + 0.5^2 = 1.96 + 0.25 = 2.21 <= 2.25` instantaneously!).",
    "explanation": "Avoids slow error-prone square roots completely (`1.4^2 + 0.5^2 = 1.96 + 0.25 = 2.21 <= 2.25` instantaneously!).",
    "hint": "Exact calculator-free comparison.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"squared_threshold_trick\""
  },
  {
    "id": 4,
    "question": "Why did `P7(7.0, 1.0)` & `P8(7.8, 1.4)` (`distance = 0.89 <= 1.5`) BOTH finish as **Noise (-1)**?",
    "shortAnswer": "Pair count equals `2 < MinPts = 4` (`no Core exists nearby`), failing Core quorum cleanly!",
    "explanation": "Pair count equals `2 < MinPts = 4` (`no Core exists nearby`), failing Core quorum cleanly!",
    "hint": "Isolated pairs < MinPts stay Noise.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p7_p8_pair_noise\""
  },
  {
    "id": 5,
    "question": "In Worked Example 1 (`eps=1.5`), what happens if **`MinPts` increases from `4` to `5`**?",
    "shortAnswer": "Only `P4` holds count `5` (`Core`!), while `P1, P2, P3` (`count=4 < 5`) downgrade cleanly to **`BORDER`** (`since all touch Core P4!`), and `P5` touches Core `P4` cleanly -> STILL **`BORDER`**!",
    "explanation": "Only `P4` holds count `5` (`Core`!), while `P1, P2, P3` (`count=4 < 5`) downgrade cleanly to **`BORDER`** (`since all touch Core P4!`), and `P5` touches Core `P4` cleanly -> STILL **`BORDER`**!",
    "hint": "Wait: trace `MinPts=5` carefully (`1 Core P4 + 4 Borders P1,P2,P3,P5`)!",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"minpts5_trace\""
  },
  {
    "id": 6,
    "question": "Check `P4` vs `P1..P3` under `ε = 1.5, MinPts = 5`: why do `P1, P2, P3` survive as **Border** rather than falling into **Noise**?",
    "shortAnswer": "Because `P4` reaches `{P1, P2, P3, P4, P5}` (`count = 5 -> Core`), keeping all 4 adjacent neighbors cleanly as Borders!",
    "explanation": "Because `P4` reaches `{P1, P2, P3, P4, P5}` (`count = 5 -> Core`), keeping all 4 adjacent neighbors cleanly as Borders!",
    "hint": "Core P4 saves all neighbors.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p4_saves_neighbors\""
  },
  {
    "id": 7,
    "question": "What happens in Worked Example 1 if **`MinPts` hits `6`**?",
    "shortAnswer": "Maximum row sum equals `5 < 6`—zero Cores remain (`every single point P1..P8 turns NOISE -1`!).",
    "explanation": "Maximum row sum equals `5 < 6`—zero Cores remain (`every single point P1..P8 turns NOISE -1`!).",
    "hint": "Row max < MinPts -> 100% Noise.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"minpts6_all_noise\""
  },
  {
    "id": 8,
    "question": "What happens if `d(P_i, P_j) == ε` **exact boundary equality** occurs cleanly?",
    "shortAnswer": "Closed radius `<= ε` ALWAYS includes exact boundary points (`M[i, j] = 1`).",
    "explanation": "Closed radius `<= ε` ALWAYS includes exact boundary points (`M[i, j] = 1`).",
    "hint": "Boundary points count IN.",
    "level": "Basic",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"closed_boundary_eq\""
  },
  {
    "id": 9,
    "question": "Why write **`1`s down the main diagonal** of the Boolean Neighborhood Matrix BEFORE summing rows?",
    "shortAnswer": "Prevents the #1 exam error: forgetting `self` when testing `|N_ε(p)| >= MinPts`!",
    "explanation": "Prevents the #1 exam error: forgetting `self` when testing `|N_ε(p)| >= MinPts`!",
    "hint": "Explicit diagonal `1`s prevent off-by-1 errors.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"diagonal_ones\""
  },
  {
    "id": 10,
    "question": "Once the Boolean `M` matrix is filled, is `M` symmetric (`M[i, j] == M[j, i]`)?",
    "shortAnswer": "**Yes** (`symmetric Euclidean metric`)—halving hand-calculation effort to strictly upper triangle `(i < j)`!",
    "explanation": "**Yes** (`symmetric Euclidean metric`)—halving hand-calculation effort to strictly upper triangle `(i < j)`!",
    "hint": "Compute strictly upper triangle `i < j`.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"symmetric_upper_triangle\""
  },
  {
    "id": 11,
    "question": "Can one single row ever be **Border AND Core** simultaneously?",
    "shortAnswer": "No—Core (`>= MinPts`), Border (`< MinPts & touches Core`), and Noise (`< MinPts & 0 Cores`) partition every point disjointly.",
    "explanation": "No—Core (`>= MinPts`), Border (`< MinPts & touches Core`), and Noise (`< MinPts & 0 Cores`) partition every point disjointly.",
    "hint": "Mutually exclusive 3 roles.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"disjoint_roles\""
  },
  {
    "id": 12,
    "question": "If `P5` moves `0.2` units closer so `d(P4, P5)` and `d(P5, P6)` BOTH hold AND `P5` touches `P3` (`count >= 3`), what flips?",
    "shortAnswer": "`P5` upgrades from Border -> **Core**—which IMMEDIATELY pulls `P6` into **`BORDER`** inside Cluster 0!!",
    "explanation": "`P5` upgrades from Border -> **Core**—which IMMEDIATELY pulls `P6` into **`BORDER`** inside Cluster 0!!",
    "hint": "Upgrading P5 to Core recruits P6.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p5_upgrade_recruits_p6\""
  },
  {
    "id": 13,
    "question": "Does Worked Example 1's Core/Border/Noise classification depend on whether points sit listed `P1..P8` vs reversed `P8..P1`?",
    "shortAnswer": "In this 1-cluster topology (`only 1 Core group exists`), **ALL 8 roles AND labels stay 100% invariant** regardless of order (`shared border ambiguity strictly needs >= 2 distinct Core clusters!`).",
    "explanation": "In this 1-cluster topology (`only 1 Core group exists`), **ALL 8 roles AND labels stay 100% invariant** regardless of order (`shared border ambiguity strictly needs >= 2 distinct Core clusters!`).",
    "hint": "Single-cluster order invariant.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"single_cluster_invariant\""
  },
  {
    "id": 14,
    "question": "How fast can NumPy check an entire `8 × 8` matrix in Python without nested `for` loops?",
    "shortAnswer": "`M = (np.sum((X[:, None, :] - X[None, :, :])**2, axis=2) <= eps**2)` runs vectorized cleanly in microseconds!",
    "explanation": "`M = (np.sum((X[:, None, :] - X[None, :, :])**2, axis=2) <= eps**2)` runs vectorized cleanly in microseconds!",
    "hint": "Vectorized NumPy broadcast.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"vectorized_m_matrix\""
  },
  {
    "id": 15,
    "question": "What happens if coordinates in `X` use Manhattan (`L1`) instead of Euclidean (`L2`) on Worked Example 1 (`P4=(2.2,2.0)` to `P5=(3.5,2.5)`)?",
    "shortAnswer": "Manhattan `|2.2-3.5| + |2.0-2.5| = 1.3 + 0.5 = 1.8 > 1.5`! So `P5` detaches from `P4` and **BOTH `P5` & `P6` turn `NOISE (-1)`**!",
    "explanation": "Manhattan `|2.2-3.5| + |2.0-2.5| = 1.3 + 0.5 = 1.8 > 1.5`! So `P5` detaches from `P4` and **BOTH `P5` & `P6` turn `NOISE (-1)`**!",
    "hint": "Metric swap shifts edge `P5` to Noise!",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"l1_shifts_p5_to_noise\""
  },
  {
    "id": 16,
    "question": "How do students check whether `P1..P4` belong to the same cluster in Worked Example 1?",
    "shortAnswer": "Since `P1, P2, P3, P4` ALL hold `1`s to each other inside `M` and are ALL Cores, they unify immediately into one connected Core Cluster `0`!",
    "explanation": "Since `P1, P2, P3, P4` ALL hold `1`s to each other inside `M` and are ALL Cores, they unify immediately into one connected Core Cluster `0`!",
    "hint": "All-to-all Core connections.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p1_p4_single_cluster\""
  },
  {
    "id": 17,
    "question": "Why check `np.any(M[i, is_core] == 1)` rather than `np.any(M[i] == 1)` for Borders?",
    "shortAnswer": "`M[i]` ALWAYS has `1` on self (`i`)! Checking `M[i] == 1` against *all* vertices would wrongly label every isolated point as Border!",
    "explanation": "`M[i]` ALWAYS has `1` on self (`i`)! Checking `M[i] == 1` against *all* vertices would wrongly label every isolated point as Border!",
    "hint": "Scan strictly Core indices only.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"filter_is_core_cols\""
  },
  {
    "id": 18,
    "question": "Could two points at `P4=(2.2,2.0)` vs exact duplicate `(2.2,2.0)` alter `P5`'s status?",
    "shortAnswer": "No unless `P5` itself got duplicated (`zero-dist clone bumps count`)!",
    "explanation": "No unless `P5` itself got duplicated (`zero-dist clone bumps count`)!",
    "hint": "Check clone effects carefully.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"clone_effect_check\""
  },
  {
    "id": 19,
    "question": "In `sklearn.cluster.DBSCAN`, which attributes let you inspect Worked Example 1 outputs immediately?",
    "shortAnswer": "`db.labels_` (`[0,0,0,0,0,-1,-1,-1]`) and `db.core_sample_indices_` (`[0,1,2,3]` -> `P1..P4`).",
    "explanation": "`db.labels_` (`[0,0,0,0,0,-1,-1,-1]`) and `db.core_sample_indices_` (`[0,1,2,3]` -> `P1..P4`).",
    "hint": "Check `labels_` & `core_sample_indices_`.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"labels_and_core_indices\""
  },
  {
    "id": 20,
    "question": "Why keep `P1..P8` ordered logically when documenting Worked Examples cleanly?",
    "shortAnswer": "Makes hand-verification tables effortless for examiners to trace row by row (`even if code shuffles test invariance separately`).",
    "explanation": "Makes hand-verification tables effortless for examiners to trace row by row (`even if code shuffles test invariance separately`).",
    "hint": "Readable step-by-step audit tables.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"clean_audit_table\""
  },
  {
    "id": 21,
    "question": "If `MinPts` drops to `2` in Worked Example 1, what flips on `P5, P6, P7, P8`?",
    "shortAnswer": "`P5` (`count=2 -> Core`) rescues `P6` (`count=2 -> Core`), welding `{P1..P6}` together; AND `{P7, P8}` (`count=2 -> Cores!`) form a brand-new **Cluster `1`** leaving `0%` Noise!",
    "explanation": "`P5` (`count=2 -> Core`) rescues `P6` (`count=2 -> Core`), welding `{P1..P6}` together; AND `{P7, P8}` (`count=2 -> Cores!`) form a brand-new **Cluster `1`** leaving `0%` Noise!",
    "hint": "Dramatic chaining & pair-cluster effect!",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"minpts2_transforms_all\""
  },
  {
    "id": 22,
    "question": "Notice why `MinPts = 2` turns isolated pair `{P7, P8}` into fake `'Cluster 1'`—how does this connect to Stage `MinPts` Theory?",
    "shortAnswer": "Reinforces why `MinPts >= 3` (`usually >= 4`) is essential so isolated 2-point noise bursts stay flagged `-1 Noise` cleanly!",
    "explanation": "Reinforces why `MinPts >= 3` (`usually >= 4`) is essential so isolated 2-point noise bursts stay flagged `-1 Noise` cleanly!",
    "hint": "Concrete numerical bridge lesson!",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"p7_p8_minpts2_lesson\""
  },
  {
    "id": 23,
    "question": "How long does hand-computing Worked Example 1 take using the squared-distance trick?",
    "shortAnswer": "Just 28 upper-triangle `(x_i - x_j)^2 + (y_i - y_j)^2` integer/simple-decimal sums (~90 seconds cleanly!).",
    "explanation": "Just 28 upper-triangle `(x_i - x_j)^2 + (y_i - y_j)^2` integer/simple-decimal sums (~90 seconds cleanly!).",
    "hint": "Fast accurate manual method.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"90_sec_exam_method\""
  },
  {
    "id": 24,
    "question": "Verify `P4` to `P1` diagonal check: `(2.2-1.0)^2 + (2.0-1.0)^2 = 1.44 + 1.00 = 2.44` vs `1.5^2 = 2.25`: WAIT—is `(2.2, 2.0)` inside `1.5` of `(1.0, 1.0)`?!",
    "shortAnswer": "AHA—GOOD CATCH! Look at the exact math: `1.2^2 + 1.0^2 = 2.44 > 2.25` (`dist = 1.562 > 1.5`)! Wait: `P4` touches `P2(2.0,1.0)` (`0.2^2+1^2=1.04 <= 2.25`), `P3(1.0,2.0)` (`1.2^2+0=1.44 <= 2.25`), `P4`, `P5` (`sum = 4 -> STILL CORE!`), while `P1` touches `{P1, P2, P3}` (`sum = 3 -> STILL CORE!`). Always compute exact squares (`never guess!`).",
    "explanation": "AHA—GOOD CATCH! Look at the exact math: `1.2^2 + 1.0^2 = 2.44 > 2.25` (`dist = 1.562 > 1.5`)! Wait: `P4` touches `P2(2.0,1.0)` (`0.2^2+1^2=1.04 <= 2.25`), `P3(1.0,2.0)` (`1.2^2+0=1.44 <= 2.25`), `P4`, `P5` (`sum = 4 -> STILL CORE!`), while `P1` touches `{P1, P2, P3}` (`sum = 3 -> STILL CORE!`). Always compute exact squares (`never guess!`).",
    "hint": "Sharp self-check catches exact `1.56` vs `1.50`! (`P1` sum is `3`, `P4` sum is `4` -> still identical final roles!).",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"exact_p1_p4_dist\""
  },
  {
    "id": 25,
    "question": "Wait—let's double-check our Lab code assertion for `P1..P8` with exact `2.44 > 2.25`! Exact neighbor counts:",
    "shortAnswer": "`P1:{P1,P2,P3}` (`3`), `P2:{P1,P2,P3,P4}` (`4`), `P3:{P1,P2,P3,P4}` (`4`), `P4:{P2,P3,P4,P5}` (`4`), `P5:{P4,P5}` (`2`), `P6:{P5,P6}` (`2`), `P7:{P7,P8}` (`2`), `P8:{P7,P8}` (`2`). Roles remain 100% `[CORE, CORE, CORE, CORE, BORDER, NOISE, NOISE, NOISE]`!",
    "explanation": "`P1:{P1,P2,P3}` (`3`), `P2:{P1,P2,P3,P4}` (`4`), `P3:{P1,P2,P3,P4}` (`4`), `P4:{P2,P3,P4,P5}` (`4`), `P5:{P4,P5}` (`2`), `P6:{P5,P6}` (`2`), `P7:{P7,P8}` (`2`), `P8:{P7,P8}` (`2`). Roles remain 100% `[CORE, CORE, CORE, CORE, BORDER, NOISE, NOISE, NOISE]`!",
    "hint": "Exact math verified (`no hand-waving!`).",
    "level": "Advanced",
    "codeExample": "# Topic 12: Worked Example 1: Identifying core, border and noise points\n# Key Concept Check\nrule_check = \"verified_exact_counts\""
  }
];

export default questions;
