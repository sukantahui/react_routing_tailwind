/**
 * Topic 7: Cluster formation
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Define **Directly Density-Reachable** precisely.",
    "shortAnswer": "`q` is directly density-reachable from `p` iff `p` is a **Core Point** AND `dist(p, q) <= ε`.",
    "explanation": "`q` is directly density-reachable from `p` iff `p` is a **Core Point** AND `dist(p, q) <= ε`.",
    "hint": "Requires source `p` to be Core.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"p_core_and_q_in_eps\""
  },
  {
    "id": 2,
    "question": "Why is **Directly Density-Reachable** symmetric strictly between two Cores yet asymmetric to a Border?",
    "shortAnswer": "Between two Cores both hold quorum (`p -> q` and `q -> p`), whereas a Border lacks quorum so it cannot originate edges back (`q -> p` false!).",
    "explanation": "Between two Cores both hold quorum (`p -> q` and `q -> p`), whereas a Border lacks quorum so it cannot originate edges back (`q -> p` false!).",
    "hint": "Source must hold MinPts.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"symmetric_on_cores_only\""
  },
  {
    "id": 3,
    "question": "Define **Density-Reachable (`p ~> q`)**.",
    "shortAnswer": "Exists a chain `p = p1, p2, ..., pk = q` where every `p_{i+1}` is directly density-reachable from `p_i` (`p1..pk-1` ALL Cores!).",
    "explanation": "Exists a chain `p = p1, p2, ..., pk = q` where every `p_{i+1}` is directly density-reachable from `p_i` (`p1..pk-1` ALL Cores!).",
    "hint": "Transitive extension across Cores.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"core_chain_reach\""
  },
  {
    "id": 4,
    "question": "Define **Density-Connected (`p ~ q`)** cleanly.",
    "shortAnswer": "Points `p` and `q` are density-connected iff there exists a Core point `o` that density-reaches BOTH `p` AND `q` (`o ~> p` and `o ~> q`).",
    "explanation": "Points `p` and `q` are density-connected iff there exists a Core point `o` that density-reaches BOTH `p` AND `q` (`o ~> p` and `o ~> q`).",
    "hint": "Symmetric across entire cluster.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"shared_core_ancestor\""
  },
  {
    "id": 5,
    "question": "Is **Density-Connectivity** transitive across ALL points (`if b1~c1 and c1~b2 then b1~b2`)?",
    "shortAnswer": "Watch carefully: across **Cores** yes; across Borders touching TWO *separate* clusters (`Cluster 0 Border b shared with Cluster 1`), Border `b` fails transitively bridging separate Core groups!",
    "explanation": "Watch carefully: across **Cores** yes; across Borders touching TWO *separate* clusters (`Cluster 0 Border b shared with Cluster 1`), Border `b` fails transitively bridging separate Core groups!",
    "hint": "Transitivity holds across Core interiors.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"not_bridge_across_border\""
  },
  {
    "id": 6,
    "question": "What are Ester et al.'s **Two Defining Cluster Criteria (`Maximality & Connectivity`)**?",
    "shortAnswer": "Maximality (`reachable points must belong to same C`) and Connectivity (`every pair in C stays mutually density-connected`).",
    "explanation": "Maximality (`reachable points must belong to same C`) and Connectivity (`every pair in C stays mutually density-connected`).",
    "hint": "Formal mathematical definition.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"max_and_conn\""
  },
  {
    "id": 7,
    "question": "How can **Union-Find (Disjoint Set Union)** compute Core components cleanly?",
    "shortAnswer": "Scan pairs of Cores `(c1, c2)` within `dist <= ε` executing `union(c1, c2)`, then assign Borders to any adjacent Core's component!",
    "explanation": "Scan pairs of Cores `(c1, c2)` within `dist <= ε` executing `union(c1, c2)`, then assign Borders to any adjacent Core's component!",
    "hint": "Parallelizable alternative to BFS.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"union_find_cores\""
  },
  {
    "id": 8,
    "question": "Why can a long spiral curve span `40 * ε` end-to-end and stay one cluster cleanly?",
    "shortAnswer": "Every overlapping Core hop `< ε` passes Density-Reachability smoothly along the curve.",
    "explanation": "Every overlapping Core hop `< ε` passes Density-Reachability smoothly along the curve.",
    "hint": "Multi-hop reachability follows manifolds.",
    "level": "Basic",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"curve_chaining_cores\""
  },
  {
    "id": 9,
    "question": "What causes two distinct dense islands (`C1` and `C2`) to fuse unexpectedly into 1 unified cluster?",
    "shortAnswer": "Either a bottleneck bridge between them reached `>= MinPts` density (`Core bridge!`) OR `ε` spanned directly across their gap.",
    "explanation": "Either a bottleneck bridge between them reached `>= MinPts` density (`Core bridge!`) OR `ε` spanned directly across their gap.",
    "hint": "Raise MinPts or shrink ε slightly.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"core_bridge_fusion\""
  },
  {
    "id": 10,
    "question": "If Border `b` sits directly inside Cluster 0 and `q` is isolated (`0 Cores within ε`), can Cluster Formation attach `q` through `b`?",
    "shortAnswer": "**No!** Chains stop cleanly at `b` because `b` lacks Core status.",
    "explanation": "**No!** Chains stop cleanly at `b` because `b` lacks Core status.",
    "hint": "BFS never pops neighbors of Borders.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"border_stops_chain\""
  },
  {
    "id": 11,
    "question": "Can one empty cluster (`size = 0`) ever form during DBSCAN Cluster Formation?",
    "shortAnswer": "**No**—every seeded cluster requires at least ONE verified Core containing `>= MinPts` points (`size >= MinPts >= 3`)!",
    "explanation": "**No**—every seeded cluster requires at least ONE verified Core containing `>= MinPts` points (`size >= MinPts >= 3`)!",
    "hint": "Guaranteed minimum cluster size >= MinPts.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"min_size_ge_minpts\""
  },
  {
    "id": 12,
    "question": "Wait—is EVERY DBSCAN cluster size guaranteed `>= MinPts`?",
    "shortAnswer": "**YES (`>= MinPts`)!** Every cluster starts from >= 1 Core point `p` whose `ε`-neighborhood already brings `>= MinPts` distinct points directly into that cluster!",
    "explanation": "**YES (`>= MinPts`)!** Every cluster starts from >= 1 Core point `p` whose `ε`-neighborhood already brings `>= MinPts` distinct points directly into that cluster!",
    "hint": "Minimum cluster cardinality theorem!",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"card_ge_minpts\""
  },
  {
    "id": 13,
    "question": "Verify: What if 1 cluster starts with 1 Core (`+ 3 Borders` around it at `MinPts = 4`)? Total cluster size?",
    "shortAnswer": "`1 Core + 3 Borders = 4 == MinPts`—never `< MinPts` (`except degenerate tie-stealing between 2 adjacent Cores sharing Borders?` Wait: if a Core `c` has `>= MinPts` neighbors, can other clusters steal all `MinPts - 1` of its Borders leaving `c` smaller? Let's check!).",
    "explanation": "`1 Core + 3 Borders = 4 == MinPts`—never `< MinPts` (`except degenerate tie-stealing between 2 adjacent Cores sharing Borders?` Wait: if a Core `c` has `>= MinPts` neighbors, can other clusters steal all `MinPts - 1` of its Borders leaving `c` smaller? Let's check!).",
    "hint": "Ooh great subtle corner case: what if `c`'s neighbor is another Core? It merges! So stolen neighbors MUST be Borders touched by Cluster A Core `cA` FIRST (`if cA reaches B1, B2, B3 before cB reaches its own borders`)—making `cB` occasionally hold `< MinPts` total members (`still >= 1 Core!`).",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"border_steal_edge_case\""
  },
  {
    "id": 14,
    "question": "Wow—explain that subtle `'Border Stealing'` edge case clearly!",
    "shortAnswer": "If Cluster 0 claims shared Borders `B1, B2` BEFORE Core `C1` runs later (`and C1's distance to Cluster 0 Core > ε`), Cluster 1 ends with Core `C1` (`1 Core + 1 un-stolen Border < MinPts`)! Doesn't happen in `DBSCAN*`!",
    "explanation": "If Cluster 0 claims shared Borders `B1, B2` BEFORE Core `C1` runs later (`and C1's distance to Cluster 0 Core > ε`), Cluster 1 ends with Core `C1` (`1 Core + 1 un-stolen Border < MinPts`)! Doesn't happen in `DBSCAN*`!",
    "hint": "Classic advanced exam insight!",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"stolen_border_corner_case\""
  },
  {
    "id": 15,
    "question": "Why start BFS loops strictly on UNVISITED points (`skipping already clustered or Noise`)?",
    "shortAnswer": "Guarantees each vertex's `ε`-neighborhood list is inspected at most once cleanly (`preserving linear O(N) graph traversal cost`).",
    "explanation": "Guarantees each vertex's `ε`-neighborhood list is inspected at most once cleanly (`preserving linear O(N) graph traversal cost`).",
    "hint": "Avoid redundant scans.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"visited_flag_efficiency\""
  },
  {
    "id": 16,
    "question": "Does starting BFS at Core A vs Core Z inside the exact same connected island produce identical Core clusters?",
    "shortAnswer": "**YES (`100%`)**—breadth-first vs depth-first traversal over connected Core vertices visits identical components!",
    "explanation": "**YES (`100%`)**—breadth-first vs depth-first traversal over connected Core vertices visits identical components!",
    "hint": "BFS vs DFS invariant on Cores.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"bfs_dfs_equivalent\""
  },
  {
    "id": 17,
    "question": "Can `DBSCAN` split a uniform wide ring into 2 halves cleanly just because it sits wide (`100 units` across)?",
    "shortAnswer": "No—provided density around the circumference stays `>= MinPts` within steps `<= ε`, the entire ring connects as ONE single cluster!",
    "explanation": "No—provided density around the circumference stays `>= MinPts` within steps `<= ε`, the entire ring connects as ONE single cluster!",
    "hint": "Topology connectivity over geometry size.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"topology_closure\""
  },
  {
    "id": 18,
    "question": "What stops DBSCAN from needing random `k-means++` restarts?",
    "shortAnswer": "Cluster formation relies on deterministic graph reachability rather than random centroid sampling (`zero K-Means seed variance`).",
    "explanation": "Cluster formation relies on deterministic graph reachability rather than random centroid sampling (`zero K-Means seed variance`).",
    "hint": "Deterministic Core skeleton.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"no_random_restarts\""
  },
  {
    "id": 19,
    "question": "Why do cluster IDs (`0, 1, 2`) strictly have NO numeric ranking meaning (`Cluster 2 != 2x Cluster 1`)?",
    "shortAnswer": "IDs solely reflect arbitrary integer increment order during table scan.",
    "explanation": "IDs solely reflect arbitrary integer increment order during table scan.",
    "hint": "Categorical cluster indices only.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"arbitrary_cid_order\""
  },
  {
    "id": 20,
    "question": "How do overlapping clusters behave in DBSCAN (`can a Core belong to Cluster 0 AND 1?`)?",
    "shortAnswer": "Disjoint partitioning strictly forbids overlap: touching Cores fuse permanently; touching Borders pick one cluster.",
    "explanation": "Disjoint partitioning strictly forbids overlap: touching Cores fuse permanently; touching Borders pick one cluster.",
    "hint": "Strictly disjoint clustering.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"disjoint_clusters\""
  },
  {
    "id": 21,
    "question": "What visual intuition best summarizes DBSCAN Cluster Formation?",
    "shortAnswer": "Inflate `ε`-discs around crowded points (`>= MinPts`), link intersecting discs whose centers fall `<= ε` (`Cores`), and wrap peripheral neighbors!",
    "explanation": "Inflate `ε`-discs around crowded points (`>= MinPts`), link intersecting discs whose centers fall `<= ε` (`Cores`), and wrap peripheral neighbors!",
    "hint": "Connected crowded discs.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"connected_core_discs\""
  },
  {
    "id": 22,
    "question": "Can weighted graph reachability edges replace raw Euclidean threshold cleanly (`e.g. Cosine similarity >= 0.85`)?",
    "shortAnswer": "Yes—transform similarity `s` into bounded distance `d = 1 - s <= ε` cleanly!",
    "explanation": "Yes—transform similarity `s` into bounded distance `d = 1 - s <= ε` cleanly!",
    "hint": "Similarity maps natively to `d <= ε`.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"cosine_reachability\""
  },
  {
    "id": 23,
    "question": "Why does Single-Linkage Dendrogram cut WITHOUT `MinPts` fail compared to DBSCAN Cluster Formation?",
    "shortAnswer": "Single Linkage merges single outlier stepping-stones (`MinPts = 2`), whereas DBSCAN blocks bridges lacking local density `>= MinPts`!",
    "explanation": "Single Linkage merges single outlier stepping-stones (`MinPts = 2`), whereas DBSCAN blocks bridges lacking local density `>= MinPts`!",
    "hint": "MinPts blocks chaining artifacts.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"minpts_beats_single_link\""
  },
  {
    "id": 24,
    "question": "In scikit-learn, does `DBSCAN` internally expand BFS or Union-Find / Depth-First stack?",
    "shortAnswer": "Precomputes neighborhood lists cleanly via BallTree/KDTree and executes fast Cython iterative inner stack/queue traversal over Core indices (`producing canonical Ester-96 order semantics!`).",
    "explanation": "Precomputes neighborhood lists cleanly via BallTree/KDTree and executes fast Cython iterative inner stack/queue traversal over Core indices (`producing canonical Ester-96 order semantics!`).",
    "hint": "Precomputed neighbors + Cython traversal.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"sklearn_inner_traversal\""
  },
  {
    "id": 25,
    "question": "Summarize Cluster Formation cleanly:",
    "shortAnswer": "Direct Core->Neighbor -> Transitive Core Chain -> Symmetric Ancestor Connectedness -> Maximal Cluster Closure!",
    "explanation": "Direct Core->Neighbor -> Transitive Core Chain -> Symmetric Ancestor Connectedness -> Maximal Cluster Closure!",
    "hint": "Graph theory meets spatial density.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Cluster formation\n# Key Concept Check\nrule_check = \"reach_connect_closure\""
  }
];

export default questions;
