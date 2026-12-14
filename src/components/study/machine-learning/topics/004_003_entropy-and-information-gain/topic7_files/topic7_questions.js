const questions = [
  {
    "id": "ent-t7-q1",
    "question": "Describe the two stages of Selecting the Best Split across multiple continuous features.",
    "shortAnswer": "First scan sorted midpoints per numeric column to find that column's top `(t*, IG)`; next elect the column achieving highest `IG` overall!",
    "explanation": "Per-column tournament followed by cross-column playoff.",
    "hint": "Best cutoff per column -> best column overall.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q2",
    "question": "Why test adjacent midpoints (`0.5*(v_i + v_{i+1})`) rather than trying just mean or median?",
    "shortAnswer": "Optimal threshold can sit near any cluster edge (`e.g. 74.5% Attendance` cleanly below median!).",
    "explanation": "Exhaustive boundary scan avoids arbitrary guesses.",
    "hint": "Every gap is tested.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q3",
    "question": "What does the Fayyad-Irani Boundary Lemma allow split engines to skip safely?",
    "shortAnswer": "Midpoints separating two adjacent samples carrying the **SAME** target label (`can mathematically never maximize IG cleanly!`).",
    "explanation": "Only label-change boundary gaps need evaluation.",
    "hint": "Test strictly class-transition gaps.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q4",
    "question": "How does `Selecting the Best Split` handle an exact `Gain == 0.0` across ALL available attributes?",
    "shortAnswer": "Stops recursion immediately cleanly and freezes the current node into a majority Leaf (`zero informative splits exist!`).",
    "explanation": "Prevents pointless meaningless branches.",
    "hint": "Zero gain -> stop.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q5",
    "question": "Does `argmin(Weighted Child Entropy)` ALWAYS select the exact same split as `argmax(Information Gain)`?",
    "shortAnswer": "YES! Since `H(Parent)` is constant for all candidate splits inside the same node, subtracting from a fixed constant preserves exact inverse ordering.",
    "explanation": "Identical decision rule.",
    "hint": "Max (C - X) == Min (X).",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q6",
    "question": "In `Topic 7` Python lab (`Attendance`, `Fees_INR`, `StudyHrs`), both `Attendance <= 74.5` AND `StudyHrs <= 3.75` scored `+1.0000` bit Gain! What broke the tie?",
    "shortAnswer": "In Python `max()` / first column order, first equal maximum (`Attendance%`) stayed winner; `sklearn` `random_state` randomly permutes equal-gain ties deterministically!",
    "explanation": "Why identical clean splits depend on seed or column order.",
    "hint": "Pinned tie-break.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q7",
    "question": "Why didn't `Fees_INR` (`2000..3500`, giant numbers!) fool `Best Split` over small `StudyHrs (1.5..7.5)`?",
    "shortAnswer": "Because Entropy & IG only examine sorted ranks & target class proportions `y`, completely ignoring numerical magnitude (`₹ vs hrs`)!",
    "explanation": "Exact scale invariance.",
    "hint": "Numbers sizes don't sway Gini/Entropy.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q8",
    "question": "When using C4.5 **Gain Ratio**, what extra filter prevents tiny outlier branches from dividing small IG by near-zero `SplitInfo`?",
    "shortAnswer": "Filter candidates keeping ONLY features whose `IG >= average(all candidates' IG)` first (`Quinlan's Rule`)!",
    "explanation": "Prevents spurious high-ratio singletons.",
    "hint": "Mean-IG pre-filter.",
    "level": "Basic",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q9",
    "question": "How does **CART** cleanly evaluate a nominal categorical feature with `m` categories (`e.g. City ∈ {Kol, Hwh, Bkp, Nai}`)?",
    "shortAnswer": "Searches binary subset partitions `S_A vs S_notA` (`for 2..k classes, sorting categories by target positive class proportion drops search from 2^m down to O(m log m) exact!!`).",
    "explanation": "Amazing CART optimization (`Breiman's theorem` sorting categories by class mean!).",
    "hint": "Binary subset sort optimization.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q10",
    "question": "Whoa—check that Breiman Theorem! Can binary categorical sorting beat brute-force `2^m` subsets?",
    "shortAnswer": "Yes—in binary classification & regression, ordering categories by positive fraction `P(y=1 | cat)` guarantees optimal `2^(m-1) - 1` subset sits among just `m - 1` cuts (`identical to LightGBM/XGBoost optimal categorical binning!`)!",
    "explanation": "Industry secret behind blazing categorical tree training!",
    "hint": "Sort categories by `p(y=1)`!",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q11",
    "question": "How many candidate midpoints are tested on `100` unique float values in 1 feature?",
    "shortAnswer": "`99` (`at most`).",
    "explanation": "`N - 1` adjacent pairs.",
    "hint": "`unique - 1`.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q12",
    "question": "Suppose a column contains `500` rows across ONLY `4` distinct values (`1, 2, 3, 4`). How many midpoints get tested?",
    "shortAnswer": "Only **`3`** (`1.5, 2.5, 3.5`)! Duplicate identical values cannot be split apart cleanly.",
    "explanation": "`unique - 1`, NOT `N - 1`!",
    "hint": "Duplicates collapse.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q13",
    "question": "Does best-split selection look globally across the whole depth-5 tree (`NP-complete lookahead`)?",
    "shortAnswer": "No—strictly **1-level greedy locally optimal** choice at the current node.",
    "explanation": "Fast tractable heuristic.",
    "hint": "Greedy 1-step horizon.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q14",
    "question": "What happens in `sklearn` when `max_features = 'sqrt'` is active during Best Split search?",
    "shortAnswer": "Instead of checking ALL `d` features at this node, samples `sqrt(d)` random features to compete (`reducing tree correlation inside Random Forests`).",
    "explanation": "Random feature subspace per node.",
    "hint": "Subsampled competition.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q15",
    "question": "Can continuous features rejected at Depth 0 still win Best Split down at Depth 2?",
    "shortAnswer": "Frequently yes! Conditional subgroups unlock interactions (`LabsDone` didn't win Root, yet dominated Depth 2!).",
    "explanation": "Evaluated freshly on every local subset.",
    "hint": "Subgroup re-competition.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q16",
    "question": "What stops a candidate best split from winning if its resulting child leaf has only `1` observation when `min_samples_leaf = 5`?",
    "shortAnswer": "Pre-pruning guard skips any midpoint `t` violating `count_L >= 5 AND count_R >= 5` right inside the split loop!",
    "explanation": "Filters invalid tail cuts automatically.",
    "hint": "Child size feasibility check.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q17",
    "question": "Why does scanning sorted values sequentially compute Entropy Gain in `O(N)` (`instead of O(N^2)`)?",
    "shortAnswer": "Moving threshold 1 element right shifts ONLY that 1 record's class count `[L += 1, R -= 1]` incrementally in `O(1)` time!",
    "explanation": "Streaming cumulative histograms.",
    "hint": "Incremental counts.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q18",
    "question": "What does `min_impurity_decrease` require from the elected Best Split winner before accepting it?",
    "shortAnswer": "Scaled Gain `(N_t / N_total) * IG_winner` must strictly reach `>= min_impurity_decrease`!",
    "explanation": "Rejects statistically trivial gains cleanly.",
    "hint": "Minimum required improvement.",
    "level": "Intermediate",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q19",
    "question": "Compare Best Split selection between `Gini` and `Entropy` on clean tabular data.",
    "shortAnswer": "`98%+` of elected splits match identically; rare borderline splits differ subtly near class extremes.",
    "explanation": "Almost interchangeable.",
    "hint": "High agreement.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q20",
    "question": "How do histogram-based GBDT libraries (`LightGBM`, `HistGradientBoostingClassifier`) speed up numeric Best Split search across 10 million rows?",
    "shortAnswer": "Bucket continuous floats upfront into `256` discrete histogram bins (`checking strictly <= 255 thresholds per column in O(bins) instead of sorting 10M floats at every node!!`).",
    "explanation": "100x+ speed breakthrough for massive tables.",
    "hint": "256 binned cutoffs max.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q21",
    "question": "Could a constant dummy column (`all values == 0`) ever win Best Split?",
    "shortAnswer": "Zero unique gaps (`0` candidate cutoffs), immediately skipped cleanly.",
    "explanation": "Contributes no candidates.",
    "hint": "Constant = 0 cuts.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q22",
    "question": "If Best Split elects `Humidity <= 82.5` cleanly inside `Subtree Sunny`, does `Subtree Rain` HAVE to split on `Humidity` too?",
    "shortAnswer": "No—`Subtree Rain` independently evaluates ALL candidate splits (`like Windy`) on Rain's subset alone!",
    "explanation": "Independent local competitions.",
    "hint": "Each branch chooses its own best.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q23",
    "question": "Why check both `IG` AND child purity counts when reviewing a selected Root split?",
    "shortAnswer": "Seeing one pure child (`Overcast [4,0]`) confirms tangible real-world usefulness beyond opaque decimals.",
    "explanation": "Interpretability + confidence check.",
    "hint": "Inspect resulting pockets.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q24",
    "question": "What happens if `best_split` returns `None` (`all splits yield 0 Gain` or blocked by `min_samples_leaf`)?",
    "shortAnswer": "Node stops cleanly as a terminal Leaf outputting current majority vote.",
    "explanation": "Safe fallback halt.",
    "hint": "Turn into Leaf.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  },
  {
    "id": "ent-t7-q25",
    "question": "One-line takeaway on Selecting the Best Split?",
    "shortAnswer": "Sweep ordered midpoints (or categorical bins) cleanly across available columns, reject invalid/tiny tails, and elect the valid split maximizing Information Gain!",
    "explanation": "Complete splitting decision loop.",
    "hint": "Scan cutoffs -> Pick max IG.",
    "level": "Advanced",
    "codeExample": "# Selecting Best Split"
  }
];

export default questions;
