/**
 * Topic 9: DBSCAN algorithm workflow
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why initialize vertices as `UNVISITED (-2)` separately from `NOISE (-1)`?",
    "shortAnswer": "Allows distinguishing untouched points cleanly from already-tested non-Core vertices during BFS rescue (`preventing duplicate range queries!`).",
    "explanation": "Allows distinguishing untouched points cleanly from already-tested non-Core vertices during BFS rescue (`preventing duplicate range queries!`).",
    "hint": "Three distinct vertex states.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"-2_unvis_vs_-1_noise\""
  },
  {
    "id": 2,
    "question": "Explain the exact `if state[u] == -1:` branch inside DBSCAN's BFS loop:",
    "shortAnswer": "Rescues a previously scanned provisional Noise vertex cleanly into current Cluster as a Border leaf—WITHOUT calling `RangeQuery(u)` again!",
    "explanation": "Rescues a previously scanned provisional Noise vertex cleanly into current Cluster as a Border leaf—WITHOUT calling `RangeQuery(u)` again!",
    "hint": "Already proved `< MinPts` earlier.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"rescue_without_requery\""
  },
  {
    "id": 3,
    "question": "Why check `if len(N_u) >= MinPts:` inside BFS strictly BEFORE adding `N_u` to queue?",
    "shortAnswer": "Guarantees ONLY Core points expand clusters (`halting expansion cleanly at Border points`).",
    "explanation": "Guarantees ONLY Core points expand clusters (`halting expansion cleanly at Border points`).",
    "hint": "Core-only BFS rule.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"expand_cores_only\""
  },
  {
    "id": 4,
    "question": "Why is a `FIFO Queue` (`deque`) vs `Stack (DFS)` functionally identical for Core clusters?",
    "shortAnswer": "Graph search (`BFS` or `DFS`) over connected Core components visits the exact same vertex set (`only Border tie order can differ`).",
    "explanation": "Graph search (`BFS` or `DFS`) over connected Core components visits the exact same vertex set (`only Border tie order can differ`).",
    "hint": "Same Core components everywhere.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"bfs_or_dfs_same_cores\""
  },
  {
    "id": 5,
    "question": "What causes quadratic `O(N^2)` execution if spatial trees aren't used?",
    "shortAnswer": "Checking `N` distances per query across all `N` points takes `N * N = N^2` scalar operations.",
    "explanation": "Checking `N` distances per query across all `N` points takes `N * N = N^2` scalar operations.",
    "hint": "Spatial tree index avoids `N^2`.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"no_tree_O_N2\""
  },
  {
    "id": 6,
    "question": "How fast does `DBSCAN` execute with KD-Tree on low-D `N = 50,000`?",
    "shortAnswer": "`O(N log N)` range scans finish smoothly in ~1 second cleanly without exhausting RAM.",
    "explanation": "`O(N log N)` range scans finish smoothly in ~1 second cleanly without exhausting RAM.",
    "hint": "Low-D sub-quadratic speed.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"kd_O_NlogN\""
  },
  {
    "id": 7,
    "question": "Why use `seen / in_queue` checks before extending BFS queues cleanly?",
    "shortAnswer": "Inside dense clusters (`100` mutually connected points), skips pushing identical already-queued indices thousands of times!",
    "explanation": "Inside dense clusters (`100` mutually connected points), skips pushing identical already-queued indices thousands of times!",
    "hint": "Avoids redundant queue bloat.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"dedup_queue_pushes\""
  },
  {
    "id": 8,
    "question": "At what exact step does cluster counter `cid` increment (`cid += 1`)?",
    "shortAnswer": "Strictly AFTER the BFS queue empties completely for the finished Core cluster (`never increment inside BFS`).",
    "explanation": "Strictly AFTER the BFS queue empties completely for the finished Core cluster (`never increment inside BFS`).",
    "hint": "One cluster per complete BFS.",
    "level": "Basic",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"inc_cid_after_bfs\""
  },
  {
    "id": 9,
    "question": "What happens in outer loop if `state[i] != UNVISITED` (`already -1 or >= 0`)?",
    "shortAnswer": "Skip immediately in `O(1)` (`never re-seed from Borders, Noise, or clustered points!`).",
    "explanation": "Skip immediately in `O(1)` (`never re-seed from Borders, Noise, or clustered points!`).",
    "hint": "Fast constant skip.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"skip_visited_O1\""
  },
  {
    "id": 10,
    "question": "If ALL points in `N(p)` get pushed during `Seed`, why skip `i` itself cleanly?",
    "shortAnswer": "`state[i]` is already set to `cid` (`no need to pop self needlessly`).",
    "explanation": "`state[i]` is already set to `cid` (`no need to pop self needlessly`).",
    "hint": "Exclude seed `i` cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"exclude_seed_self\""
  },
  {
    "id": 11,
    "question": "Can DBSCAN algorithm run recursively cleanly instead of using explicit `deque`?",
    "shortAnswer": "Bad idea on large clusters (`10,000`-hop spiral chains crash Python's `RecursionError` stack limit 1,000!)—always use an iterative queue!",
    "explanation": "Bad idea on large clusters (`10,000`-hop spiral chains crash Python's `RecursionError` stack limit 1,000!)—always use an iterative queue!",
    "hint": "Iterative queue avoids stack overflow.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"iterative_no_recursion\""
  },
  {
    "id": 12,
    "question": "What if `RegionQuery` returns `0` neighbors (`impossible if X[i]` exists!) vs `1` (`only self`)?",
    "shortAnswer": "When `|N(p)| == 1` and `MinPts >= 2`, `p` goes straight to provisional `Noise (-1)`.",
    "explanation": "When `|N(p)| == 1` and `MinPts >= 2`, `p` goes straight to provisional `Noise (-1)`.",
    "hint": "Isolated point has count 1.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"self_count_is_one\""
  },
  {
    "id": 13,
    "question": "Compare `Ester-96 Sequential DBSCAN` vs `Two-Pass (Precompute Core Mask + BFS/Union-Find)`:",
    "shortAnswer": "Two-pass parallelizes `N(p)` distance counts cleanly across CPU cores first, then connects Core skeletons (`mathematically cleaner & identical on Cores!`).",
    "explanation": "Two-pass parallelizes `N(p)` distance counts cleanly across CPU cores first, then connects Core skeletons (`mathematically cleaner & identical on Cores!`).",
    "hint": "Precomputed Core mask parallelizes well.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"two_pass_parallel\""
  },
  {
    "id": 14,
    "question": "What space complexity does DBSCAN hold in memory with KD-Tree vs Precomputed Distance Matrix?",
    "shortAnswer": "Tree index uses compact **`O(N)`** memory; Precomputed Dense `N × N` matrix burns huge **`O(N^2)`** RAM!",
    "explanation": "Tree index uses compact **`O(N)`** memory; Precomputed Dense `N × N` matrix burns huge **`O(N^2)`** RAM!",
    "hint": "O(N) vs O(N^2) RAM footprint.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"space_tree_vs_matrix\""
  },
  {
    "id": 15,
    "question": "During an inner BFS loop, if `state[u] == 0` (`already assigned Cluster 0`) pops from `Cluster 1`'s queue (`wait—can that happen?!`):",
    "shortAnswer": "YES! Only if `u` is a **Shared Border** claimed earlier by Cluster 0, OR wait—if `u` WAS a Core, Cluster 0's Core BFS would ALREADY have expanded through `u` into Cluster 1 (`merging them as ONE Cluster 0`!). So in valid `state[u] == 0`, `u` is strictly a previously claimed Border Point (`simply skip!`)!",
    "explanation": "YES! Only if `u` is a **Shared Border** claimed earlier by Cluster 0, OR wait—if `u` WAS a Core, Cluster 0's Core BFS would ALREADY have expanded through `u` into Cluster 1 (`merging them as ONE Cluster 0`!). So in valid `state[u] == 0`, `u` is strictly a previously claimed Border Point (`simply skip!`)!",
    "hint": "Crucial graph proof insight!",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"already_claimed_border_skip\""
  },
  {
    "id": 16,
    "question": "How do `Scikit-Learn` Cython internals prevent memory blowup during `DBSCAN.fit()` when neighborhoods overlap wildly?",
    "shortAnswer": "Uses `radius_neighbors` chunked queries (`neighborhoods` object array of variable integer lists) plus tight inner Cython loop.",
    "explanation": "Uses `radius_neighbors` chunked queries (`neighborhoods` object array of variable integer lists) plus tight inner Cython loop.",
    "hint": "Chunked sparse neighborhood lists.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"chunked_neighbors\""
  },
  {
    "id": 17,
    "question": "Why NEVER sort `X` blindly inside a preprocessing step BEFORE recording original row indices?",
    "shortAnswer": "Unless mapping back via index permutations, sorting alters row alignment against external targets/IDs cleanly.",
    "explanation": "Unless mapping back via index permutations, sorting alters row alignment against external targets/IDs cleanly.",
    "hint": "Keep original row indexing intact.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"preserve_row_index\""
  },
  {
    "id": 18,
    "question": "How can **Grid-Cell Partitioning (`Grid-DBSCAN` / cell width `ε / sqrt(d)`)** achieve strict linear `O(N)` worst-case in fixed low-D?",
    "shortAnswer": "Points sharing a tiny hypercube cell of diagonal `<= ε` MUST ALL be neighbors (`automatically merging whole cells into Cores in O(1)` without point-by-point distances!).",
    "explanation": "Points sharing a tiny hypercube cell of diagonal `<= ε` MUST ALL be neighbors (`automatically merging whole cells into Cores in O(1)` without point-by-point distances!).",
    "hint": "Grid diagonal <= eps optimization.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"grid_dbscan_O_N\""
  },
  {
    "id": 19,
    "question": "Wait—if `cell width = ε / sqrt(d)`, why is every cell with `>= MinPts` points guaranteed 100% Core?",
    "shortAnswer": "Diagonal of cube side `ε / sqrt(d)` in `d` dimensions is literally **`sqrt(d * (eps^2 / d)) = eps`**—every pair inside sits `<= ε` apart!",
    "explanation": "Diagonal of cube side `ε / sqrt(d)` in `d` dimensions is literally **`sqrt(d * (eps^2 / d)) = eps`**—every pair inside sits `<= ε` apart!",
    "hint": "Clean geometric diagonal theorem!",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"cell_diag_le_eps\""
  },
  {
    "id": 20,
    "question": "What breaks Grid-DBSCAN cleanly beyond `d ~ 10` dimensions?",
    "shortAnswer": "Grid cells explode as `3^d` neighbor cells per check (`reverting to BallTree / PCA`).",
    "explanation": "Grid cells explode as `3^d` neighbor cells per check (`reverting to BallTree / PCA`).",
    "hint": "3^d cell neighborhood blowup.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"grid_breaks_high_d\""
  },
  {
    "id": 21,
    "question": "During manual hand-tracing on exam questions, what step avoids 90% of careless mistakes?",
    "shortAnswer": "First write a full **`N × N` Boolean Adjacency Matrix (`D <= ε`)**, count every row sum (`is_core = sum >= MinPts`), THEN trace BFS cleanly!",
    "explanation": "First write a full **`N × N` Boolean Adjacency Matrix (`D <= ε`)**, count every row sum (`is_core = sum >= MinPts`), THEN trace BFS cleanly!",
    "hint": "Boolean matrix -> row sum -> BFS!",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"manual_boolean_matrix_method\""
  },
  {
    "id": 22,
    "question": "Does `DBSCAN` ever iterate multiple epochs until convergence like K-Means or Gradient Descent?",
    "shortAnswer": "**No!** Exact single non-iterative graph pass computes final labels deterministically in 1 sweep.",
    "explanation": "**No!** Exact single non-iterative graph pass computes final labels deterministically in 1 sweep.",
    "hint": "Single-pass exact graph algorithm.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"single_pass_not_iterative\""
  },
  {
    "id": 23,
    "question": "What guarantees DBSCAN ALWAYS terminates cleanly (`never runs infinitely`)?",
    "shortAnswer": "Every vertex changes from `UNVISITED` at most once (`finite N`), preventing cycles inside `Q` cleanly!",
    "explanation": "Every vertex changes from `UNVISITED` at most once (`finite N`), preventing cycles inside `Q` cleanly!",
    "hint": "Finite monotonic vertex marking.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"finite_termination\""
  },
  {
    "id": 24,
    "question": "Why expose `metric_params` / `p` (`Minkowski`) cleanly inside pipeline dictionaries?",
    "shortAnswer": "Allows systematic parameter parity (`Euclidean vs Manhattan`) in automated experiment scripts.",
    "explanation": "Allows systematic parameter parity (`Euclidean vs Manhattan`) in automated experiment scripts.",
    "hint": "Explicit reproducible metric params.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"explicit_metric_config\""
  },
  {
    "id": 25,
    "question": "Summarize DBSCAN Algorithm Workflow in 4 words:",
    "shortAnswer": "Query -> Count -> Core-BFS -> Label(-1/CID).",
    "explanation": "Query -> Count -> Core-BFS -> Label(-1/CID).",
    "hint": "Exact finite single-pass sweep.",
    "level": "Advanced",
    "codeExample": "# Topic 9: DBSCAN algorithm workflow\n# Key Concept Check\nrule_check = \"query_count_bfs_label\""
  }
];

export default questions;
