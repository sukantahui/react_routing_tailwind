const questions = [
  {
    "id": "dt-t3-q1",
    "question": "What defines an Internal Node inside a Decision Tree?",
    "shortAnswer": "Any node with at least 1 parent branch AND at least 2 child branches (intermediate conditional test).",
    "explanation": "Neither Root apex nor terminal Leaf.",
    "hint": "Middle decision gate.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q2",
    "question": "Do Internal Nodes examine the entire training set or only a filtered subgroup?",
    "shortAnswer": "Strictly the local filtered subset routed down from ancestor branches above it!",
    "explanation": "Enables context-specific sub-splits.",
    "hint": "Conditional data slice.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q3",
    "question": "Can the exact same feature tested at Root be tested again at an Internal Node?",
    "shortAnswer": "Yes for continuous features (`e.g. Mock >= 50` at D1, `Mock >= 80` at D2); meaningless for already-exhausted binary `0/1` features!",
    "explanation": "Continuous features have multiple thresholds.",
    "hint": "Refines intervals.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q4",
    "question": "What is the exact relationship between Split Nodes (`Root + Internal`) and Leaf Nodes in any binary tree?",
    "shortAnswer": "`Num_Leaves = Num_Split_Nodes + 1`.",
    "explanation": "Every binary split turns 1 node into 2 children (`net +1 leaf`).",
    "hint": "Splits + 1.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q5",
    "question": "Suppose Root creates a pure Leaf on its right branch and an Internal Node on its left branch. Is the tree balanced?",
    "shortAnswer": "No—Decision Trees naturally grow asymmetrically based on where purity lands early!",
    "explanation": "Pure branches terminate immediately while mixed ones continue.",
    "hint": "Asymmetric depth is normal.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q6",
    "question": "How many incoming parent branches can an Internal Node possess in a standard Decision Tree?",
    "shortAnswer": "Strictly ONE (`trees are acyclic directed hierarchies with single parents`).",
    "explanation": "Never multiple parents merging (unlike general DAGs).",
    "hint": "Strict tree hierarchy.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q7",
    "question": "Why does `Feature X` sometimes have low Gini Gain globally yet HUGE Gini Gain at a Depth-2 Internal Node?",
    "shortAnswer": "Interaction effect: `Feature X` matters specifically INSIDE one niche subgroup (`e.g., Labs matter once Mock < 50`).",
    "explanation": "Trees shine at local subgroup discovery.",
    "hint": "Conditional interaction.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q8",
    "question": "What prevents an Internal Node from splitting forever down to single-sample pockets?",
    "shortAnswer": "Stopping constraints (`max_depth`, `min_samples_split`, `min_samples_leaf`, `min_impurity_decrease`) or pure labels.",
    "explanation": "Controls variance cleanly.",
    "hint": "Regularization gates.",
    "level": "Basic",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q9",
    "question": "In an Internal Node testing binary flag `Has_Collateral in {0, 1}`, can children split on `Has_Collateral` again below?",
    "shortAnswer": "Never productively—all left children already share `0` and all right share `1` (`zero variance left`).",
    "explanation": "Binary variable completely exhausted in 1 split.",
    "hint": "0 entropy left in column.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q10",
    "question": "How do `scikit-learn` arrays represent Internal Nodes vs Leaves cleanly inside `tree_.children_left`?",
    "shortAnswer": "Internal Nodes point to child indices `>= 0`; terminal Leaves hold sentinel `-1`!",
    "explanation": "Clean flat C-array tree traversal structure.",
    "hint": "Sentinel `-1` means Leaf.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q11",
    "question": "What information does each Internal Node store cleanly after `.fit()`?",
    "shortAnswer": "Winning `(feature_index, threshold)`, sample count `n`, impurity, and left/right child pointers.",
    "explanation": "Lightweight memory footprint.",
    "hint": "Column index + cutoff.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q12",
    "question": "If an Internal Node has `n = 12` samples, `[12 PASS, 0 FAIL]`, why didn't CART split it further?",
    "shortAnswer": "Impurity is already `0.000` (`pure!`), so no possible split achieves positive gain.",
    "explanation": "Automatic purity stop.",
    "hint": "Already homogeneous.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q13",
    "question": "How many Internal Nodes exist in a full balanced binary tree of exact depth `3`?",
    "shortAnswer": "`2^0 + 2^1 + 2^2 = 1 + 2 + 4 = 7` total split nodes (`1` Root + `6` Internal), feeding `8` Leaves!",
    "explanation": "Check binary powers!",
    "hint": "Geometric sum `2^d - 1` minus Root.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q14",
    "question": "Does missing a value in an Internal Node's feature crash prediction?",
    "shortAnswer": "If unhandled NaNs exist in `sklearn <1.3`, yes; modern trees route NaNs via learned child direction.",
    "explanation": "Clean data or version check.",
    "hint": "NaN routing.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q15",
    "question": "Why avoid naming a Root Node an 'Internal Node' in exams when counting strictly?",
    "shortAnswer": "Most textbooks distinguish Root (`Depth 0`) from Internal (`Depth >= 1`) and Leaf (`terminal`), though graph theory sometimes groups Root inside non-leaves.",
    "explanation": "Mention `'Root + Internal = Total Decision/Split Nodes'` clearly!",
    "hint": "State terminology crisply.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q16",
    "question": "What happens if left and right branches below an Internal Node both predict the EXACT same majority class (`e.g. PASS` & `PASS`)?",
    "shortAnswer": "Still improves probability confidence (`0.60 -> 0.95` & `0.55`!), OR gets collapsed back up by post-pruning (`ccp_alpha`) if accuracy doesn't improve!",
    "explanation": "Splits tighten calibration even before majority changes.",
    "hint": "Probability refinement vs pruning.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q17",
    "question": "Why check `n` sample counts inside deep Internal Nodes when debugging?",
    "shortAnswer": "Splits made on `< 10` observations rarely generalize to unseen test batches.",
    "explanation": "Spot statistical noise splits.",
    "hint": "Check small subgroup counts.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q18",
    "question": "Can an Internal Node at Depth 2 have depth 2 AND sit sibling to a Leaf at Depth 2?",
    "shortAnswer": "Yes! Notice in our Topic 0 tree: Depth 2 has `Leaf PASS (19 students)` on left and `Internal Node Labs>=6 (10 students)` on right!",
    "explanation": "Completely valid asymmetric tree.",
    "hint": "Uneven branches normal.",
    "level": "Intermediate",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q19",
    "question": "Does swapping Left and Right children change any rule predictions?",
    "shortAnswer": "No—provided branch Boolean directions (`<=` vs `>`) invert correspondingly!",
    "explanation": "Pure orientation mirror symmetry.",
    "hint": "Flip arrow + inequality sign.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q20",
    "question": "Why is traversal runtime only `O(depth)` instead of scanning ALL Internal Nodes in the tree?",
    "shortAnswer": "Each test point travels down strictly ONE root-to-leaf path, skipping the opposite sibling sub-trees completely!",
    "explanation": "Blazing inference efficiency!",
    "hint": "Ignores unvisited branches.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q21",
    "question": "In our Topic 3 Python lab (`sub_X`), why did `MockScore <= 49.5` win Internal Node 1 before `LabsDone <= 5.5` won Internal Node 2?",
    "shortAnswer": "`MockScore` partitioned all high-mock passes cleanly off first (`higher conditional Gini drop`), then `LabsDone` rescued borderline failures!",
    "explanation": "Greedy highest conditional drop wins each level.",
    "hint": "Stagewise best subgroup gain.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q22",
    "question": "Can DecisionTreeRegressor Internal Nodes contain categorical string splits natively in `sklearn`?",
    "shortAnswer": "Only after encoding categories cleanly to numeric integers/one-hot floats.",
    "explanation": "NumPy numeric arrays underneath.",
    "hint": "Numeric feature matrix.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q23",
    "question": "What happens when `min_samples_split = 20` on an Internal Node holding `14` mixed rows?",
    "shortAnswer": "Split is blocked! Node immediately freezes as a Leaf predicting majority class across those 14 rows.",
    "explanation": "Pre-pruning guard stops fragmentation.",
    "hint": "Blocked by threshold `20`.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q24",
    "question": "When drawing trees cleanly in diagrams, what shapes commonly distinguish Internal Nodes from Leaves?",
    "shortAnswer": "Rectangles/ovals with splitting inequality `Feature <= t` for Internal Nodes, bold shaded pills/boxes with class label for Leaves.",
    "explanation": "Visual clarity in architecture diagrams.",
    "hint": "Test predicate vs final verdict.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  },
  {
    "id": "dt-t3-q25",
    "question": "Core summary of an Internal Node?",
    "shortAnswer": "Subgroup decision gate (`Depth >= 1`) testing local features on filtered records to drive impurity closer to zero.",
    "explanation": "Engine of hierarchical rule refinement.",
    "hint": "Subgroup conditional splitter.",
    "level": "Advanced",
    "codeExample": "# Internal Node"
  }
];

export default questions;
