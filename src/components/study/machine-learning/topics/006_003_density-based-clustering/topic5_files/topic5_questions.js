/**
 * Topic 5: Border point
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Define a DBSCAN Border Point precisely.",
    "shortAnswer": "A non-Core point (`|N_ε(b)| < MinPts`) that lies within distance `<= ε` of at least one Core point.",
    "explanation": "A non-Core point (`|N_ε(b)| < MinPts`) that lies within distance `<= ε` of at least one Core point.",
    "hint": "Sparse edge attached to Core.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"noncore_near_core\""
  },
  {
    "id": 2,
    "question": "Can a Border Point expand a cluster to reach another isolated point `q` within `ε`?",
    "shortAnswer": "**NO**—only Core points queue neighbors onward; `q` remains `Noise (-1)` unless reached by a genuine Core.",
    "explanation": "**NO**—only Core points queue neighbors onward; `q` remains `Noise (-1)` unless reached by a genuine Core.",
    "hint": "Halts BFS propagation strictly.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"no_border_expansion\""
  },
  {
    "id": 3,
    "question": "Does a Border Point lying between Cluster 1 Core and Cluster 2 Core fuse both clusters?",
    "shortAnswer": "**NO!** Clusters fuse ONLY when bridged by a Core point—Border bridges stay split, assigning `b` cleanly to one side.",
    "explanation": "**NO!** Clusters fuse ONLY when bridged by a Core point—Border bridges stay split, assigning `b` cleanly to one side.",
    "hint": "Borders never fuse separate groups.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"never_fuses_clusters\""
  },
  {
    "id": 4,
    "question": "Why is Border Point assignment order-dependent across shuffled rows (`only ambiguity in DBSCAN`)?",
    "shortAnswer": "When a Border sits `<= ε` from Cores in Cluster A & Cluster B, whichever Core executes BFS first permanently claims `b`!",
    "explanation": "When a Border sits `<= ε` from Cores in Cluster A & Cluster B, whichever Core executes BFS first permanently claims `b`!",
    "hint": "First-reaching Core wins Border.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"scan_order_border_tie\""
  },
  {
    "id": 5,
    "question": "How can engineers eliminate Border Point order sensitivity deterministically?",
    "shortAnswer": "Post-process non-Core points touching multiple Core clusters by assigning each to its **spatially closest Core**, or adopt **`DBSCAN*`**.",
    "explanation": "Post-process non-Core points touching multiple Core clusters by assigning each to its **spatially closest Core**, or adopt **`DBSCAN*`**.",
    "hint": "Closest-Core tie-break / DBSCAN*.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"closest_core_tiebreak\""
  },
  {
    "id": 6,
    "question": "What differentiates standard Ester-1996 DBSCAN from `DBSCAN*` (Campello et al.) regarding Borders?",
    "shortAnswer": "`DBSCAN*` classifies ALL non-Core vertices strictly as Noise (`-1`), keeping zero Border points.",
    "explanation": "`DBSCAN*` classifies ALL non-Core vertices strictly as Noise (`-1`), keeping zero Border points.",
    "hint": "Drops Borders for strict symmetry.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"dbscan_star_no_borders\""
  },
  {
    "id": 7,
    "question": "Can a point temporarily marked `Noise (-1)` become a Border Point later in the same DBSCAN pass?",
    "shortAnswer": "**YES**—if visited before nearby Cores, it gets provisional `-1`, then converts cleanly into Border when reached by a Core's queue!",
    "explanation": "**YES**—if visited before nearby Cores, it gets provisional `-1`, then converts cleanly into Border when reached by a Core's queue!",
    "hint": "Noise `-1` -> Border flip allowed.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"noise_flips_to_border\""
  },
  {
    "id": 8,
    "question": "Wait: can a temporary `-1` ever flip to a **Core Point** later during BFS?",
    "shortAnswer": "No—Core status depends solely on neighbor count `>= MinPts`, checked immediately whenever any point is evaluated!",
    "explanation": "No—Core status depends solely on neighbor count `>= MinPts`, checked immediately whenever any point is evaluated!",
    "hint": "Core status is fixed upfront.",
    "level": "Basic",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"core_never_changes\""
  },
  {
    "id": 9,
    "question": "Can a Border Point belong to **two clusters simultaneously** in crisp hard DBSCAN?",
    "shortAnswer": "No—DBSCAN partitions vertices disjointly so every Border gets assigned a single integer Cluster ID (`first visitor wins`).",
    "explanation": "No—DBSCAN partitions vertices disjointly so every Border gets assigned a single integer Cluster ID (`first visitor wins`).",
    "hint": "Hard disjoint label assignment.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"single_cluster_only\""
  },
  {
    "id": 10,
    "question": "When `MinPts = 4`, can two adjacent Border points (`b1, b2`) with 1 shared Core neighbor exist cleanly?",
    "shortAnswer": "Yes if `b1` lies `<= ε` of Core `c` (`joins cluster`) while `b2` lies `<= ε` of `b1` ONLY (`too far from Core -> stays -1 Noise!`).",
    "explanation": "Yes if `b1` lies `<= ε` of Core `c` (`joins cluster`) while `b2` lies `<= ε` of `b1` ONLY (`too far from Core -> stays -1 Noise!`).",
    "hint": "Check Core distance directly.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"check_dist_to_core\""
  },
  {
    "id": 11,
    "question": "What happens to Border Points when `ε` shrinks 15%?",
    "shortAnswer": "Outermost Border points sitting near `0.9*ε..1.0*ε` fall out of Core range cleanly -> turning into **Noise (`-1`)**.",
    "explanation": "Outermost Border points sitting near `0.9*ε..1.0*ε` fall out of Core range cleanly -> turning into **Noise (`-1`)**.",
    "hint": "First points shed to Noise.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"borders_shed_first\""
  },
  {
    "id": 12,
    "question": "Why shouldn't saved **Border** coordinates be used when assigning new unseen test points?",
    "shortAnswer": "Extending reachability beyond Borders mimics expanding non-Cores (`chaining`!)—match new test queries strictly against **saved Cores**.",
    "explanation": "Extending reachability beyond Borders mimics expanding non-Cores (`chaining`!)—match new test queries strictly against **saved Cores**.",
    "hint": "Match solely saved Cores.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"ignore_borders_on_predict\""
  },
  {
    "id": 13,
    "question": "In scikit-learn, how can you easily identify all **Border Points** cleanly after `db.fit(X)`?",
    "shortAnswer": "`border_mask = (db.labels_ >= 0) & ~core_mask` (assigned valid cluster ID, NOT in `core_sample_indices_`).",
    "explanation": "`border_mask = (db.labels_ >= 0) & ~core_mask` (assigned valid cluster ID, NOT in `core_sample_indices_`).",
    "hint": "Cluster >= 0 minus Core indices.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"labels_ge0_not_core\""
  },
  {
    "id": 14,
    "question": "Does `Border Point` count vary monotonically with `MinPts` like Core count?",
    "shortAnswer": "Not necessarily monotonically! Raising `MinPts` can downgrade old edge Cores down INTO Border points even while downgrading old Borders into Noise!",
    "explanation": "Not necessarily monotonically! Raising `MinPts` can downgrade old edge Cores down INTO Border points even while downgrading old Borders into Noise!",
    "hint": "Both inflow from Core & outflow to Noise.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"non_monotone_border_count\""
  },
  {
    "id": 15,
    "question": "Is Density-Reachability between Core `c` and Border `b` symmetric?",
    "shortAnswer": "Asymmetric! `b` is density-reachable from `c`, yet `c` is NOT density-reachable from `b` (`since b isn't Core!`).",
    "explanation": "Asymmetric! `b` is density-reachable from `c`, yet `c` is NOT density-reachable from `b` (`since b isn't Core!`).",
    "hint": "Directed asymmetry at Borders.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"reachability_asymmetric\""
  },
  {
    "id": 16,
    "question": "How are two Border Points `b1` and `b2` on opposite edges of the SAME cluster formally related?",
    "shortAnswer": "They are **Density-Connected** cleanly via an internal shared Core `o` (`both reachable from o`).",
    "explanation": "They are **Density-Connected** cleanly via an internal shared Core `o` (`both reachable from o`).",
    "hint": "Symmetric via shared internal Core.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"density_connected_borders\""
  },
  {
    "id": 17,
    "question": "Why check `% Border vs % Core` quality after clustering?",
    "shortAnswer": "Healthy blobs show compact Core backbones (`>= 50–70%`) plus tight Border shells (`10–35%`); `90% Border` signals overly tenuous chaining.",
    "explanation": "Healthy blobs show compact Core backbones (`>= 50–70%`) plus tight Border shells (`10–35%`); `90% Border` signals overly tenuous chaining.",
    "hint": "High Core/Border ratio healthy.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"border_pct_health\""
  },
  {
    "id": 18,
    "question": "If a dataset contains ONLY 1 Core? Wait—can `MinPts = 4` ever yield literally 1 single Core + 3 Borders?",
    "shortAnswer": "NO! If `p` has 3 neighbors within `ε`, they sit close to `p`—only if all 3 other neighbors lie far (`~2*ε` opposite sides of `p`, diameter > `ε`!) can `p` be the lone Core while the 3 points have only `{self, p}` (size 2 < 4) -> YES, 1 Core star (`+`) + 3 Borders IS possible!!",
    "explanation": "NO! If `p` has 3 neighbors within `ε`, they sit close to `p`—only if all 3 other neighbors lie far (`~2*ε` opposite sides of `p`, diameter > `ε`!) can `p` be the lone Core while the 3 points have only `{self, p}` (size 2 < 4) -> YES, 1 Core star (`+`) + 3 Borders IS possible!!",
    "hint": "Wait: nice geometric star example (`+` cross)! Center Core reaches 3 arms while arms miss each other (`size 2 < 4`).",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"star_1core_3borders\""
  },
  {
    "id": 19,
    "question": "Wow—explain that `Star (+)` 1-Core + 3-Border edge geometry cleanly!",
    "shortAnswer": "Place `P` at `(0,0)` and 3 points at `(1,0), (-0.8, 0.6), (-0.8,-0.6)` with `ε=1.05, MinPts=4`: center `P` touches all 3 (`size 4 -> Core!`), while arms sit `>1.6 > ε` apart (`size 2 < 4 -> all 3 Borders!`).",
    "explanation": "Place `P` at `(0,0)` and 3 points at `(1,0), (-0.8, 0.6), (-0.8,-0.6)` with `ε=1.05, MinPts=4`: center `P` touches all 3 (`size 4 -> Core!`), while arms sit `>1.6 > ε` apart (`size 2 < 4 -> all 3 Borders!`).",
    "hint": "Sharp concrete geometry question.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"star_geometry_example\""
  },
  {
    "id": 20,
    "question": "Wait: can `MinPts = 5` yield `1 Core + 4 Borders` similarly?",
    "shortAnswer": "Yes! Place 4 orthogonal compass arms `(±1, 0), (0, ±1)` at `ε=1.1, MinPts=5`: center hits `size=5` (`Core`), while any two arms sit `sqrt(2) = 1.41 > 1.1` apart (`size=2 -> Border!`).",
    "explanation": "Yes! Place 4 orthogonal compass arms `(±1, 0), (0, ±1)` at `ε=1.1, MinPts=5`: center hits `size=5` (`Core`), while any two arms sit `sqrt(2) = 1.41 > 1.1` apart (`size=2 -> Border!`).",
    "hint": "Classic compass-star counterexample!",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"compass_star_minpts5\""
  },
  {
    "id": 21,
    "question": "In visualization colors, why display Core, Border, & Noise distinctly during parameter exploration?",
    "shortAnswer": "Lets analysts verify clusters hold solid Core cores cleanly rather than dangling loosely via sparse Border ties.",
    "explanation": "Lets analysts verify clusters hold solid Core cores cleanly rather than dangling loosely via sparse Border ties.",
    "hint": "Visual density verification.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"color_code_roles\""
  },
  {
    "id": 22,
    "question": "Do Border Points appear inside `db.components_` in scikit-learn?",
    "shortAnswer": "No—`db.components_` copies strictly the **Core sample coordinates** (`not Border points`).",
    "explanation": "No—`db.components_` copies strictly the **Core sample coordinates** (`not Border points`).",
    "hint": "Stores Cores strictly.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"components_cores_only\""
  },
  {
    "id": 23,
    "question": "Why can Border points safely be dropped when clustering strictly for pristine **Prototype Extraction**?",
    "shortAnswer": "Borders lie on sparse noisy outskirts; keeping solely Cores yields tighter representative cluster cores cleanly.",
    "explanation": "Borders lie on sparse noisy outskirts; keeping solely Cores yields tighter representative cluster cores cleanly.",
    "hint": "Cores give purest cluster interiors.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"cores_for_prototypes\""
  },
  {
    "id": 24,
    "question": "When reporting cluster statistics (`Mean Age / Median Spend`), should Borders be included?",
    "shortAnswer": "Yes inside overall segment counts (`labels_ >= 0`), optionally checking median shift with vs without Borders.",
    "explanation": "Yes inside overall segment counts (`labels_ >= 0`), optionally checking median shift with vs without Borders.",
    "hint": "Include in segment profiles (`check stability`).",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"include_in_segment_stats\""
  },
  {
    "id": 25,
    "question": "Summarize Border Point rules cleanly:",
    "shortAnswer": "`< MinPts` yet inside Core `ε` -> Terminal BFS Leaf -> Never fuses 2 clusters -> Order-sensitive ONLY when touching 2 Core groups!",
    "explanation": "`< MinPts` yet inside Core `ε` -> Terminal BFS Leaf -> Never fuses 2 clusters -> Order-sensitive ONLY when touching 2 Core groups!",
    "hint": "Edge absorbers halting expansion.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Border point\n# Key Concept Check\nrule_check = \"leaf_halt_order_tie\""
  }
];

export default questions;
