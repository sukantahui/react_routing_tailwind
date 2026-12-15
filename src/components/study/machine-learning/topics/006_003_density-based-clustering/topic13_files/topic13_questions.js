/**
 * Topic 13: Worked Example 2: Simple DBSCAN clustering
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why was Border `A` placed intentionally at index `0` in Worked Example 2?",
    "shortAnswer": "Tests the classic provisional `-1` rescue branch (`A` hits `-1` at step 0, then joins Cluster `0` when Core `B` runs BFS!).",
    "explanation": "Tests the classic provisional `-1` rescue branch (`A` hits `-1` at step 0, then joins Cluster `0` when Core `B` runs BFS!).",
    "hint": "Tests Border rescue behavior explicitly.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"test_border_at_idx_0\""
  },
  {
    "id": 2,
    "question": "After `B` seeds Cluster `0`, why does `A` NOT enqueue new neighbors after flipping `-1 -> 0`?",
    "shortAnswer": "`A` was already evaluated (`|N_ε(A)| = 2 < 3`) and confirmed non-Core earlier—so flipping `-1 -> 0` terminates its branch immediately!",
    "explanation": "`A` was already evaluated (`|N_ε(A)| = 2 < 3`) and confirmed non-Core earlier—so flipping `-1 -> 0` terminates its branch immediately!",
    "hint": "Terminal Border leaf rule.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"no_reexpand_rescued_border\""
  },
  {
    "id": 3,
    "question": "Why did `cid` jump smoothly from Cluster `0` directly to Cluster `1` (`G..J`) without skipping a number on `F` (`Noise`)?",
    "shortAnswer": "Outlier `F` failed `MinPts`, setting `state[F] = -1` cleanly without seeding any cluster or bumping `cid`.",
    "explanation": "Outlier `F` failed `MinPts`, setting `state[F] = -1` cleanly without seeding any cluster or bumping `cid`.",
    "hint": "Only Core seeds increment `cid`.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"noise_doesnt_bump_cid\""
  },
  {
    "id": 4,
    "question": "What confirms `0` leftover unvisited points at completion of Worked Example 2?",
    "shortAnswer": "`assert not np.any(state == -2)` confirms every input row resolved cleanly into either `>= 0` or `-1`.",
    "explanation": "`assert not np.any(state == -2)` confirms every input row resolved cleanly into either `>= 0` or `-1`.",
    "hint": "Full accounting check.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"assert_no_unvisited\""
  },
  {
    "id": 5,
    "question": "Did reversing input order (`9 -> 0`) break Cluster 0 or Cluster 1 in Worked Example 2?",
    "shortAnswer": "Only swapped numeric label names (`G..J` became `0`, `B..E` became `1`), leaving **pairwise partition equivalence 100% identical** (`no shared Border between C0 & C1!`).",
    "explanation": "Only swapped numeric label names (`G..J` became `0`, `B..E` became `1`), leaving **pairwise partition equivalence 100% identical** (`no shared Border between C0 & C1!`).",
    "hint": "100% invariant partition here.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"reverse_order_100pct\""
  },
  {
    "id": 6,
    "question": "What `distance` separates `A(0.5, 4.4)` from `B(1.8, 4.5)` cleanly at `ε = 1.6`?",
    "shortAnswer": "`sqrt(1.3^2 + 0.1^2) = sqrt(1.70) = 1.304 <= 1.6` -> safely inside Core `B`'s `ε`-neighborhood!",
    "explanation": "`sqrt(1.3^2 + 0.1^2) = sqrt(1.70) = 1.304 <= 1.6` -> safely inside Core `B`'s `ε`-neighborhood!",
    "hint": "Explicit Euclidean distance check.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"dist_ab_1_304\""
  },
  {
    "id": 7,
    "question": "What separates `B(1.8, 4.5)` from `E(2.9, 4.3)` cleanly?",
    "shortAnswer": "`sqrt(1.1^2 + 0.2^2) = 1.12 <= 1.6` -> directly density-reachable!",
    "explanation": "`sqrt(1.1^2 + 0.2^2) = 1.12 <= 1.6` -> directly density-reachable!",
    "hint": "Directly connected inside Cluster 0.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"dist_be_1_12\""
  },
  {
    "id": 8,
    "question": "Could `F(5.2, 1.5)` reach Cluster 0 (`closest E(2.9, 4.3)`) or Cluster 1 (`closest I(7.5, 5.5)`)?",
    "shortAnswer": "No: `d(E, F) = sqrt(2.3^2 + 2.8^2) = 3.62 >> 1.6` and `d(I, F) = 4.61 >> 1.6` (`isolated cleanly as -1 Noise`).",
    "explanation": "No: `d(E, F) = sqrt(2.3^2 + 2.8^2) = 3.62 >> 1.6` and `d(I, F) = 4.61 >> 1.6` (`isolated cleanly as -1 Noise`).",
    "hint": "Far past ε on all sides.",
    "level": "Basic",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"f_far_from_all\""
  },
  {
    "id": 9,
    "question": "Why avoid checking `v not in q` lazily on giant `N=100k` graphs (`use boolean queued_mask[N] instead!`)?",
    "shortAnswer": "`v not in deque` runs `O(|Q|)` linear scan whereas `queued_mask[v]` checks `O(1)` instant array bit!",
    "explanation": "`v not in deque` runs `O(|Q|)` linear scan whereas `queued_mask[v]` checks `O(1)` instant array bit!",
    "hint": "Use `O(1)` boolean queued array at scale.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"o1_queued_mask\""
  },
  {
    "id": 10,
    "question": "Wait: in `Cluster 1` (`G..J`), why did all 4 points `(7.2,6.2), (7.9,6.7), (7.5,5.5), (8.3,6.0)` unify cleanly into one single Cluster `1`?",
    "shortAnswer": "Pairwise distances sit `~0.6..1.1 <= 1.6` cleanly forming a 4-Core clique (`all |N| = 4 >= 3`!).",
    "explanation": "Pairwise distances sit `~0.6..1.1 <= 1.6` cleanly forming a 4-Core clique (`all |N| = 4 >= 3`!).",
    "hint": "Complete 4-Core cluster.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"cluster1_all_cores\""
  },
  {
    "id": 11,
    "question": "What happens in Worked Example 2 if `ε` jumps wildly from `1.6` -> `5.0`?",
    "shortAnswer": "`d(E, F)=3.62 <= 5.0` AND `d(E, G)=4.71 <= 5.0`, collapsing `Cluster 0 + F + Cluster 1` blindly into Cluster `0` (`0 Noise`)!",
    "explanation": "`d(E, F)=3.62 <= 5.0` AND `d(E, G)=4.71 <= 5.0`, collapsing `Cluster 0 + F + Cluster 1` blindly into Cluster `0` (`0 Noise`)!",
    "hint": "Over-wide ε merges everything.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"eps_5_merges_all\""
  },
  {
    "id": 12,
    "question": "What happens if `ε` drops sharply from `1.6` -> `0.5`?",
    "shortAnswer": "Closest neighbor spacing exceeds `0.5` (`even inside B..E`!), turning **ALL 10 points into `-1 Noise` (`0 clusters`)**!",
    "explanation": "Closest neighbor spacing exceeds `0.5` (`even inside B..E`!), turning **ALL 10 points into `-1 Noise` (`0 clusters`)**!",
    "hint": "Too tight ε collapses all clusters.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"eps_05_all_noise\""
  },
  {
    "id": 13,
    "question": "How would `DBSCAN` label a newly incoming query `Q(7.6, 6.1)` cleanly against Worked Example 2?",
    "shortAnswer": "Check distance to saved Core points (`<= 1.6`): hits Cluster `1` Core `G/H/I/J` cleanly -> predicted **`Cluster 1`**!",
    "explanation": "Check distance to saved Core points (`<= 1.6`): hits Cluster `1` Core `G/H/I/J` cleanly -> predicted **`Cluster 1`**!",
    "hint": "Saved-Core radius match.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"predict_q_cluster1\""
  },
  {
    "id": 14,
    "question": "And what label would a newly incoming anomaly `Q_bad(0.0, 0.0)` receive cleanly against saved Cores?",
    "shortAnswer": "Minimum distance to any saved Core > `1.6` -> predicted **`Noise (-1)`**!",
    "explanation": "Minimum distance to any saved Core > `1.6` -> predicted **`Noise (-1)`**!",
    "hint": "Outside all saved Cores -> `-1`.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"predict_qbad_noise\""
  },
  {
    "id": 15,
    "question": "Why did Worked Example 2 NOT need `StandardScaler` on `(x, y)`?",
    "shortAnswer": "Because raw `x` and `y` already shared uniform geometric spatial coordinates (`[0..9]`)—in mixed real tabular tables ALWAYS standardize first!",
    "explanation": "Because raw `x` and `y` already shared uniform geometric spatial coordinates (`[0..9]`)—in mixed real tabular tables ALWAYS standardize first!",
    "hint": "Uniform 2D geometry vs mixed tabular.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"uniform_2d_coords\""
  },
  {
    "id": 16,
    "question": "In scikit-learn `DBSCAN(eps=1.6, min_samples=3).fit(pts)`, do `db.labels_` match `[0, 0, 0, 0, 0, -1, 1, 1, 1, 1]`?",
    "shortAnswer": "**Exact match!** Both `state == -1` rescue and sequential `0, 1` Core IDs mirror standard sklearn Cython output 100% identically.",
    "explanation": "**Exact match!** Both `state == -1` rescue and sequential `0, 1` Core IDs mirror standard sklearn Cython output 100% identically.",
    "hint": "Exact parity with sklearn.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"matches_sklearn_exact\""
  },
  {
    "id": 17,
    "question": "Why check **`Pairwise Equivalence Matrix (fwd[:,None] == fwd[None,:])`** when comparing shuffled clustering?",
    "shortAnswer": "Cluster numeric IDs (`0` vs `1`) can permute cleanly (`Cluster 0` renamed `Cluster 1`) while representing the EXACT same clustering partition!",
    "explanation": "Cluster numeric IDs (`0` vs `1`) can permute cleanly (`Cluster 0` renamed `Cluster 1`) while representing the EXACT same clustering partition!",
    "hint": "Cluster IDs are permutation-invariant labels.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"pairwise_equiv_invariant\""
  },
  {
    "id": 18,
    "question": "What is the **Adjusted Rand Index (`ARI`)** between `fwd` and `rev` in Worked Example 2?",
    "shortAnswer": "**`1.000`** (perfect permutation-invariant match across all 10 points!).",
    "explanation": "**`1.000`** (perfect permutation-invariant match across all 10 points!).",
    "hint": "Exact `ARI = 1.0`.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"ari_equals_1\""
  },
  {
    "id": 19,
    "question": "Can Worked Example 2's queue run Depth-First (`stack.pop()`) instead of Breadth-First (`deque.popleft()`) cleanly?",
    "shortAnswer": "Yes on Core skeleton connectivity (`same Cluster 0 & Cluster 1 components`); FIFO BFS simply expands radially level-by-level intuitively.",
    "explanation": "Yes on Core skeleton connectivity (`same Cluster 0 & Cluster 1 components`); FIFO BFS simply expands radially level-by-level intuitively.",
    "hint": "Both visit exact same components.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"bfs_or_dfs\""
  },
  {
    "id": 20,
    "question": "What check verifies `len(Ni) >= min_pts` includes `i` itself inside our `np.where(D[i] <= eps)` expression?",
    "shortAnswer": "Since `D[i, i] == 0.0 <= eps`, `i` automatically appears inside `np.where(D[i] <= eps)[0]` cleanly!",
    "explanation": "Since `D[i, i] == 0.0 <= eps`, `i` automatically appears inside `np.where(D[i] <= eps)[0]` cleanly!",
    "hint": "`D[i,i]=0` self inclusion guaranteed.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"self_included_npwhere\""
  },
  {
    "id": 21,
    "question": "Why check `D[i] <= eps` once per vertex ahead of BFS in precompute wrappers (`adj = ...`)?",
    "shortAnswer": "Avoids repeating `np.where` inside loops, making small/medium pure-NumPy clustering fast and ultra-clean.",
    "explanation": "Avoids repeating `np.where` inside loops, making small/medium pure-NumPy clustering fast and ultra-clean.",
    "hint": "Precompute neighbor lists cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"precompute_adj_clean\""
  },
  {
    "id": 22,
    "question": "If `E` shifted `1.5` units east toward `G`, when would Cluster 0 & Cluster 1 merge?",
    "shortAnswer": "Only once at least ONE **Core** of Cluster 0 sits `<= 1.6` from a **Core** of Cluster 1 (`not merely sharing one non-Core Border!`).",
    "explanation": "Only once at least ONE **Core** of Cluster 0 sits `<= 1.6` from a **Core** of Cluster 1 (`not merely sharing one non-Core Border!`).",
    "hint": "Core-to-Core <= ε triggers merge.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"core_merge_rule\""
  },
  {
    "id": 23,
    "question": "How do students check hand-traced DBSCAN answers cleanly before submitting exams?",
    "shortAnswer": "Confirm: `1) Counted self in N_eps`; `2) Rescued temp -1 Borders touching Cores`; `3) Never expanded Borders`; `4) Ignored -1 in cluster total K`.",
    "explanation": "Confirm: `1) Counted self in N_eps`; `2) Rescued temp -1 Borders touching Cores`; `3) Never expanded Borders`; `4) Ignored -1 in cluster total K`.",
    "hint": "4-point final exam check.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"exam_4point_audit\""
  },
  {
    "id": 24,
    "question": "Does Worked Example 2 need `K` supplied anywhere in `full_dbscan_trace`?",
    "shortAnswer": "Zero `K` passed anywhere—`K = 2` emerged organically purely from `(eps=1.6, MinPts=3)` density connectivity!",
    "explanation": "Zero `K` passed anywhere—`K = 2` emerged organically purely from `(eps=1.6, MinPts=3)` density connectivity!",
    "hint": "Zero K hyperparameter.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"emergent_k2\""
  },
  {
    "id": 25,
    "question": "Summarize Worked Example 2 cleanly:",
    "shortAnswer": "Border `A` rescues cleanly `-1 -> 0` inside Core `B` BFS -> `F` stays `-1` -> `G..J` form Cluster `1` -> `K = 2 Clusters, 1 Noise`!",
    "explanation": "Border `A` rescues cleanly `-1 -> 0` inside Core `B` BFS -> `F` stays `-1` -> `G..J` form Cluster `1` -> `K = 2 Clusters, 1 Noise`!",
    "hint": "Complete end-to-end BFS mastery.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Worked Example 2: Simple DBSCAN clustering\n# Key Concept Check\nrule_check = \"rescue_drain_two_clusters\""
  }
];

export default questions;
