/**
 * Topic 4: Core point
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "State the exact mathematical definition of a Core Point in DBSCAN.",
    "shortAnswer": "`| { q in D : dist(p, q) <= ε } | >= MinPts` (closed neighborhood inclusive of `p`).",
    "explanation": "`| { q in D : dist(p, q) <= ε } | >= MinPts` (closed neighborhood inclusive of `p`).",
    "hint": "Self-inclusive count check.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"count_N_eps >= MinPts\""
  },
  {
    "id": 2,
    "question": "How many *other* neighbors does `p` need to become Core if `MinPts = 5`?",
    "shortAnswer": "At least **4 other neighbors** (`plus p itself makes 5`).",
    "explanation": "At least **4 other neighbors** (`plus p itself makes 5`).",
    "hint": "Always subtract 1 for self.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"MinPts - 1 others\""
  },
  {
    "id": 3,
    "question": "Can a Core point ever finish labeled `-1 Noise` at the end of DBSCAN?",
    "shortAnswer": "**NEVER**—every Core either seeds its own cluster or joins an adjacent Core's cluster immediately.",
    "explanation": "**NEVER**—every Core either seeds its own cluster or joins an adjacent Core's cluster immediately.",
    "hint": "Cores always belong to clusters >= 0.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"cores_never_noise\""
  },
  {
    "id": 4,
    "question": "If Core `A` and Core `B` sit `<= ε` apart, can they EVER end in different clusters?",
    "shortAnswer": "**IMPOSSIBLE**—symmetric reachability ensures any two Cores within `ε` merge deterministically inside one cluster.",
    "explanation": "**IMPOSSIBLE**—symmetric reachability ensures any two Cores within `ε` merge deterministically inside one cluster.",
    "hint": "Cores within `ε` fuse permanently.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"cores_within_eps_merge\""
  },
  {
    "id": 5,
    "question": "Why is the Core-Point clustering invariant to CSV input row shuffling?",
    "shortAnswer": "Connected components of an undirected Core Graph depend solely on pairwise distances `<= ε`, completely independent of traversal start index.",
    "explanation": "Connected components of an undirected Core Graph depend solely on pairwise distances `<= ε`, completely independent of traversal start index.",
    "hint": "Graph connectivity invariance.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"core_graph_invariant\""
  },
  {
    "id": 6,
    "question": "What two powers hold EXCLUSIVELY for Core points (`never Border points`)?",
    "shortAnswer": "1) **Seeding** a new Cluster ID; 2) **Pushing** neighbors into the BFS queue.",
    "explanation": "1) **Seeding** a new Cluster ID; 2) **Pushing** neighbors into the BFS queue.",
    "hint": "Seed + Expand belong solely to Cores.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"seed_and_expand\""
  },
  {
    "id": 7,
    "question": "Why do scikit-learn `DBSCAN` models expose `.core_sample_indices_` and `.components_`?",
    "shortAnswer": "Allows saving exact Core coordinates/labels to map future queries (`dist <= ε -> Cluster`) cleanly without re-clustering.",
    "explanation": "Allows saving exact Core coordinates/labels to map future queries (`dist <= ε -> Cluster`) cleanly without re-clustering.",
    "hint": "Enables saved-core prediction.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"core_sample_indices_\""
  },
  {
    "id": 8,
    "question": "When scoring a new unseen point `x_new` cleanly against a fitted DBSCAN model, why test proximity strictly to **Core Points (`not Borders!`)**?",
    "shortAnswer": "Because Border points lack density quorum—linking `x_new` via a Border would cause illegal perimeter chaining!",
    "explanation": "Because Border points lack density quorum—linking `x_new` via a Border would cause illegal perimeter chaining!",
    "hint": "Preserve non-expanding Border rule.",
    "level": "Basic",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"match_cores_not_borders\""
  },
  {
    "id": 9,
    "question": "What does a cluster containing **`95% Border Points + tiny Core spine`** warn?",
    "shortAnswer": "Cluster hangs loosely near breakup (`consider raising ε slightly or inspecting whether it is real noise!`).",
    "explanation": "Cluster hangs loosely near breakup (`consider raising ε slightly or inspecting whether it is real noise!`).",
    "hint": "Check Core-to-Cluster ratio.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"check_core_ratio\""
  },
  {
    "id": 10,
    "question": "Can a single isolated Core (`surrounded strictly by 0 Borders`) form a valid DBSCAN cluster?",
    "shortAnswer": "Possible ONLY if `MinPts` points sit stacked tightly together within `<= ε` (`all qualifying mutually as Cores with 0 Borders`).",
    "explanation": "Possible ONLY if `MinPts` points sit stacked tightly together within `<= ε` (`all qualifying mutually as Cores with 0 Borders`).",
    "hint": "Dense tight ball has 100% Cores, 0 Borders.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"pure_core_cluster\""
  },
  {
    "id": 11,
    "question": "Does raising `MinPts` ever create brand-new Core points?",
    "shortAnswer": "**No!** Core sets strictly shrink or stay equal as `MinPts` rises (`Cores(k+1) ⊆ Cores(k)`).",
    "explanation": "**No!** Core sets strictly shrink or stay equal as `MinPts` rises (`Cores(k+1) ⊆ Cores(k)`).",
    "hint": "Monotonic shrink law.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"cores_shrink_monotone\""
  },
  {
    "id": 12,
    "question": "What happens if you widen `ε` monotonically at fixed `MinPts`?",
    "shortAnswer": "Core set grows monotonically (`Cores(eps_1) ⊆ Cores(eps_2)` for `eps_1 < eps_2`).",
    "explanation": "Core set grows monotonically (`Cores(eps_1) ⊆ Cores(eps_2)` for `eps_1 < eps_2`).",
    "hint": "Wider ball captures >= points.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"cores_grow_with_eps\""
  },
  {
    "id": 13,
    "question": "Can two Cores connected by a long chain of 20 intermediate Cores sit `50 * ε` apart yet belong to the same Cluster?",
    "shortAnswer": "**YES**—that transitive density-reachability chain is precisely how curved moons and snakes form one cluster!",
    "explanation": "**YES**—that transitive density-reachability chain is precisely how curved moons and snakes form one cluster!",
    "hint": "Transitive multi-hop reachability.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"transitive_core_chain\""
  },
  {
    "id": 14,
    "question": "What happens when exact duplicate rows sit at identical coordinate `(2.0, 3.0)` (`5 exact clones`)?",
    "shortAnswer": "Distance `0 <= ε` makes all 5 clones qualify mutually as Core points trivially even at tiny `ε = 1e-6` (`check duplicates early!`).",
    "explanation": "Distance `0 <= ε` makes all 5 clones qualify mutually as Core points trivially even at tiny `ε = 1e-6` (`check duplicates early!`).",
    "hint": "Duplicate piles spoof Core quorum.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"dup_pile_core_spoof\""
  },
  {
    "id": 15,
    "question": "In HDBSCAN (`density hierarchy`), how do `'Mutual Reachability Distances'` generalize Core points smoothly?",
    "shortAnswer": "Defines **`core_distance_k(p)`** continuously per point (`adapting local radius instead of locking binary eps!`).",
    "explanation": "Defines **`core_distance_k(p)`** continuously per point (`adapting local radius instead of locking binary eps!`).",
    "hint": "Continuous local core distances.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"hdbscan_core_dist\""
  },
  {
    "id": 16,
    "question": "Why does computing **`core_mask`** (`N × N` or KD-Tree count) BEFORE BFS clean up DBSCAN implementation?",
    "shortAnswer": "Vectorized batch count cleanly identifies all Cores upfront so BFS only branches on `if is_core[u]` in `O(1)`!",
    "explanation": "Vectorized batch count cleanly identifies all Cores upfront so BFS only branches on `if is_core[u]` in `O(1)`!",
    "hint": "Clean separation of query vs BFS.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"precompute_is_core\""
  },
  {
    "id": 17,
    "question": "Can one Core point simultaneously sit directly inside `ε` of TWO different clusters (`bridging them`)?",
    "shortAnswer": "If a Core sits `<= ε` from Cores of both sides, they aren't two clusters—that bridging Core fuses them **deterministically into ONE unified cluster**!",
    "explanation": "If a Core sits `<= ε` from Cores of both sides, they aren't two clusters—that bridging Core fuses them **deterministically into ONE unified cluster**!",
    "hint": "Shared Core merges both cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"bridge_core_merges\""
  },
  {
    "id": 18,
    "question": "What happens to `labels_` if ALL points fail `is_core`?",
    "shortAnswer": "Every point stays `-1 Noise`, and `core_sample_indices_` returns empty `array([])`.",
    "explanation": "Every point stays `-1 Noise`, and `core_sample_indices_` returns empty `array([])`.",
    "hint": "Zero Cores -> Zero clusters.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"empty_cores_zero_clusters\""
  },
  {
    "id": 19,
    "question": "In scikit-learn, how fast do you retrieve fitted Core masks cleanly (`is_core` array)?",
    "shortAnswer": "`is_core = np.zeros(len(X), bool); is_core[db.core_sample_indices_] = True`.",
    "explanation": "`is_core = np.zeros(len(X), bool); is_core[db.core_sample_indices_] = True`.",
    "hint": "2-line boolean Core mask.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"mask_from_indices\""
  },
  {
    "id": 20,
    "question": "Why shouldn't sparse Border counts trigger panic if dense cluster cores are small crisp rings?",
    "shortAnswer": "Thin 1D filaments (`e.g. a narrow circle curve`) naturally hold mostly Cores along the path with edges falling cleanly into Border.",
    "explanation": "Thin 1D filaments (`e.g. a narrow circle curve`) naturally hold mostly Cores along the path with edges falling cleanly into Border.",
    "hint": "Filament shapes hold smooth Cores too.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"curve_core_paths\""
  },
  {
    "id": 21,
    "question": "Can Core points sit on the outer edge of a cluster?",
    "shortAnswer": "**Yes!** Any edge point still surrounded on one side by `>= MinPts - 1` neighbors within `ε` qualifies smoothly as Core!",
    "explanation": "**Yes!** Any edge point still surrounded on one side by `>= MinPts - 1` neighbors within `ε` qualifies smoothly as Core!",
    "hint": "Boundary points can be dense too.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"edge_can_be_core\""
  },
  {
    "id": 22,
    "question": "How does `metric='cosine'` evaluate Core density on unit-normalized text embeddings?",
    "shortAnswer": "Normalized TF-IDF vectors compute angular cosine distance `1 - cos(θ) <= ε`, finding dense topic hubs regardless of document length.",
    "explanation": "Normalized TF-IDF vectors compute angular cosine distance `1 - cos(θ) <= ε`, finding dense topic hubs regardless of document length.",
    "hint": "Cosine density finds topic hubs.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"cosine_core_text\""
  },
  {
    "id": 23,
    "question": "Why inspect **Cluster Core Medoids** (`median/closest core to center`) rather than arithmetic cluster mean on moon clusters?",
    "shortAnswer": "Every real Core medoid sits GUARANTEED inside genuine observed high-density support, never inside empty donut holes.",
    "explanation": "Every real Core medoid sits GUARANTEED inside genuine observed high-density support, never inside empty donut holes.",
    "hint": "Medoid/Core stays inside support.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"core_medoid_representative\""
  },
  {
    "id": 24,
    "question": "Does increasing CPU threads change Core point identification?",
    "shortAnswer": "No—neighborhood counts (`dist <= eps`) remain 100% deterministic across multi-core spatial indexes.",
    "explanation": "No—neighborhood counts (`dist <= eps`) remain 100% deterministic across multi-core spatial indexes.",
    "hint": "Order-free deterministic count.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"thread_safe_cores\""
  },
  {
    "id": 25,
    "question": "Summarize Core Point mastery in 3 rules:",
    "shortAnswer": "Count self in `|N_eps(p)| >= MinPts` -> Sole Seeds & BFS Expanders -> Order-invariant backbone.",
    "explanation": "Count self in `|N_eps(p)| >= MinPts` -> Sole Seeds & BFS Expanders -> Order-invariant backbone.",
    "hint": "The structural spine of DBSCAN.",
    "level": "Advanced",
    "codeExample": "# Topic 4: Core point\n# Key Concept Check\nrule_check = \"quorum_expand_invariant\""
  }
];

export default questions;
