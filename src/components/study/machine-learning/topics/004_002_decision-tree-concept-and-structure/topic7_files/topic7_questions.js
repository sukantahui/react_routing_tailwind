const questions = [
  {
    "id": "dt-t7-q1",
    "question": "Describe the high-level recursive steps inside CART tree construction.",
    "shortAnswer": "Check stopping gates -> find highest-gain `(feat, threshold)` -> partition `(Left, Right)` -> recurse independently on children.",
    "explanation": "Clean Divide-and-Conquer pattern.",
    "hint": "Stop check -> Best split -> Recurse.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q2",
    "question": "Why doesn't CART find the provably smallest globally optimal Decision Tree?",
    "shortAnswer": "Optimal tree synthesis is NP-Complete, so CART uses fast greedy top-down local splitting instead.",
    "explanation": "Polynomial speed vs exponential blowup.",
    "hint": "NP-Complete problem.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q3",
    "question": "What happens if TWO features tie to identical floating-point Gain inside `sklearn`?",
    "shortAnswer": "When `splitter='best'`, `random_state` randomly permutes feature check order cleanly so exact ties break deterministically when pinned!",
    "explanation": "Why `random_state` matters even in greedy trees!",
    "hint": "Feature permutation breaks ties.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q4",
    "question": "What is the `'Horizon Effect'` in greedy pre-pruned tree construction?",
    "shortAnswer": "Stopping prematurely because a single Depth-1 split looks weak (`zero gain`), even though a Depth-2 interaction underneath it solves the pattern cleanly!",
    "explanation": "Why deep grow + post-prune often beats strict early stopping.",
    "hint": "Needs 2 steps to shine (`XOR`).",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q5",
    "question": "How does `splitter='random'` (`ExtraTrees`) differ from `splitter='best'` during construction?",
    "shortAnswer": "Draws random thresholds per feature instead of testing EVERY midpoint—much faster and dramatically reduces variance inside ExtraTrees!",
    "explanation": "Trades tiny single-tree sharpness for ensemble variance drop.",
    "hint": "Random cutoffs vs exhaustive scan.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q6",
    "question": "How many child calls follow each internal split in CART vs ID3?",
    "shortAnswer": "Strictly `2` (`binary`) in CART vs `m` (`cardinality`) in ID3.",
    "explanation": "Simpler balanced memory structure.",
    "hint": "2 vs m.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q7",
    "question": "Why does sorting unique values `O(N log N)` speed up finding threshold `t`?",
    "shortAnswer": "Moving cutoff left-to-right only shifts 1 point between Left and Right counters (`O(1)` incremental update vs `O(N)` re-scan!).",
    "explanation": "Drops per-feature split cost from `O(N^2)` down to `O(N log N)`.",
    "hint": "Incremental sliding count.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q8",
    "question": "What happens if an entire remaining subset `D` has identical feature rows (`0` unique values) yet mixed labels?",
    "shortAnswer": "Builder hits zero valid cutoffs (`Gain <= 0`) and immediately freezes a mixed majority Leaf cleanly.",
    "explanation": "Essential infinite-loop base guard.",
    "hint": "Inconsistent labels -> Leaf.",
    "level": "Basic",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q9",
    "question": "Why did `C4.5` introduce `Gain Ratio` over `ID3`'s plain Information Gain?",
    "shortAnswer": "Plain Information Gain unfairly favored multi-way splits on high-cardinality columns like dates or IDs.",
    "explanation": "Gain Ratio penalizes broad branch scatter via `SplitInfo`.",
    "hint": "Normalizes by branch split entropy.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q10",
    "question": "In `DecisionTreeClassifier`, how does `max_leaf_nodes` alter construction order compared to `max_depth`?",
    "shortAnswer": "Expands nodes in **Best-First** order (`highest absolute impurity drop across active frontier`) rather than depth-first!",
    "explanation": "Produces compact asymmetric budgets nicely.",
    "hint": "Global priority queue growth.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q11",
    "question": "Can Decision Trees learn incrementally (`partial_fit`) as new rows trickle in one-by-one cleanly in sklearn?",
    "shortAnswer": "No—standard CART needs batch dataset access; streaming trees (`Hoeffding Tree` in River library) handle streaming updates.",
    "explanation": "Batch global re-sorting limitation.",
    "hint": "Use River/Hoeffding for streaming.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q12",
    "question": "Why compute `(N_L * I_L + N_R * I_R)` directly inside fast split loops instead of computing `Parent_I - (...)`?",
    "shortAnswer": "`Parent_I` is constant for all candidate splits inside the same node—minimizing weighted child sum yields the identical optimal `(j*, t*)` faster!",
    "explanation": "Saves constant work inside inner tight loops.",
    "hint": "Constant parent offset.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q13",
    "question": "Does missing `NaN` filtering happen ONCE globally or INSIDE each candidate feature check (`sklearn >=1.3`)?",
    "shortAnswer": "Evaluates sending all `NaN`s left vs all `NaN`s right right inside each split search cleanly!",
    "explanation": "Learns optimal route per node.",
    "hint": "Tests both missing directions.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q14",
    "question": "Which hyperparameter enforces minimum improvement `ΔI` needed for construction to accept ANY split?",
    "shortAnswer": "`min_impurity_decrease` (weighted by `N_node / N_total` in sklearn!).",
    "explanation": "Notice weighted by node sample fraction!",
    "hint": "Check sklearn `N_t / N` factor!",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q15",
    "question": "Wait—explain that subtle sklearn formula inside `min_impurity_decrease`!",
    "shortAnswer": "`(N_t / N) * (I_t - (N_L/N_t)*I_L - (N_R/N_t)*I_R) >= min_impurity_decrease`—so tiny deep nodes face a proportionally stricter threshold!",
    "explanation": "Prevents insignificant `n=4` noisy splits late in construction.",
    "hint": "Global-scaled improvement check.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q16",
    "question": "How deep can a degenerate un-constrained tree grow on `N = 1,000` distinct noisy points?",
    "shortAnswer": "Up to `Depth = N - 1 = 999` in worst-case skewed chains, or ~`10` if balanced!",
    "explanation": "Worst case linear height.",
    "hint": "Balanced `log2(N)` vs skewed `N-1`.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q17",
    "question": "Why verify base-case order in custom builders (`purity == 0` BEFORE checking `max_depth`)?",
    "shortAnswer": "Checking `purity == 0` stops pure subsets cleanly without wasting checks or adding dummy zero-gain branches.",
    "explanation": "Cleanest exit condition first.",
    "hint": "Already pure -> Stop immediately.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q18",
    "question": "What happens if dataset features contain constant columns (`all values == 5.0`)?",
    "shortAnswer": "Zero candidate thresholds exist (`len(unique) == 1`), so builder skips that constant column harmlessly in `O(1)`!",
    "explanation": "Constant columns add zero split candidates.",
    "hint": "Zero spread -> skipped.",
    "level": "Intermediate",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q19",
    "question": "Does adding duplicate redundant identical column `[Att_copy = Attendance]` hurt construction?",
    "shortAnswer": "Minimal accuracy impact (`splits still identical`), though built-in `feature_importances_` gets split haphazardly 50/50 across the twins!",
    "explanation": "Keep interpretability clean by dropping exact duplicates.",
    "hint": "Splits importance credit across duplicates.",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q20",
    "question": "Why keep numeric IDs (`EmployeeID`) OUT before running `build_cart`?",
    "shortAnswer": "Even in binary CART, numeric ID ranges can accidentally slice random coincidence pockets if `max_depth` is loose.",
    "explanation": "Zero signal features invite spurious variance.",
    "hint": "Garbage feature risks overfit.",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q21",
    "question": "What happens in Regression Tree construction inside `build_cart`?",
    "shortAnswer": "Replace `gini(y)` directly with `np.var(y)` (`MSE`) and output `np.mean(y)` at Leaves!",
    "explanation": "Virtually identical algorithm structure.",
    "hint": "Replace Gini with Variance!",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q22",
    "question": "Why inspect printed trace Depth 0 -> Depth 1 -> Depth 2 while learning?",
    "shortAnswer": "Watches Sample Size `n` shrink and Gain values drop as tree resolves easier rules first, harder edges last.",
    "explanation": "Visual intuition of divide-and-conquer.",
    "hint": "Track `n` shrinking down tree.",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q23",
    "question": "Can CART handle multi-class labels (`0, 1, 2`) right inside `build_cart`?",
    "shortAnswer": "Yes—simply sum `1 - sum((count_c / n)^2)` across all `C` classes instead of binary `p1` alone!",
    "explanation": "Multi-class generalizes cleanly.",
    "hint": "Sum `p_c^2` over all C classes.",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q24",
    "question": "What happens if `max_features=2` out of `10` columns is set during construction?",
    "shortAnswer": "At EVERY node split, samples `2` fresh candidate columns randomly (`building block of Random Forest`).",
    "explanation": "Per-node random feature subsampling!",
    "hint": "Resampled per node, NOT once per tree!",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  },
  {
    "id": "dt-t7-q25",
    "question": "Core summary of Decision Tree construction?",
    "shortAnswer": "Top-down recursive divide-and-conquer picking the steepest weighted impurity drop at each node until stopping gates halt growth.",
    "explanation": "Complete algorithmic blueprint.",
    "hint": "Greedy recursive splitting.",
    "level": "Advanced",
    "codeExample": "# Tree Construction"
  }
];

export default questions;
