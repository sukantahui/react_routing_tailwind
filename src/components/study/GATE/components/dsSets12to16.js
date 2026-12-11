// GATE CSE Data Structures Question Sets: Sets 12 to 16 (20 GATE Qs per set = 100 Qs)

export const DS_SETS_12_TO_16 = [
  // =========================================================================
  // SET 12: Binary Search Trees (BST) — Insertion, Search & Order Statistics
  // =========================================================================
  {
    setIndex: 11,
    title: "Set 12: Binary Search Trees (BST) — Search, Insertion & Order Statistics",
    subtitle: "Covers search path validity, worst-case vs average BST heights, leftSize order statistics, BST LCA, and range queries.",
    checklist: [
      "Search path feasibility intervals (`(low, high)` narrowing)",
      "Augmented `leftSize` BST for O(h) `k`-th smallest & rank queries",
      "BST LCA (`O(h)` time, `O(1)` space), Floor/Ceil, and Reverse-Inorder transforms",
    ],
    traps: [
      "Inserting sorted data (`1, 2, ..., n`) into an unbalanced BST creates a height-`(n-1)` chain (`O(n^2)` total build time!).",
      "Randomly permuted insertions into a plain BST yield `O(log n)` expected height (`~2.99 ln n`).",
    ],
    questions: [
      {
        id: "ds-s12-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Classic BST Search Path Validity",
        syllabusTopic: "Bound Narrowing Feasibility Test",
        question: "Suppose searching for key `363` in a Binary Search Tree examines a sequence of keys on its root-to-target probe path. Which probe sequence **CANNOT** occur in ANY valid BST?",
        options: [
          "`2, 252, 401, 398, 330, 344, 397, 363`",
          "`924, 220, 911, 244, 898, 258, 362, 363`",
          "`925, 202, 911, 240, 912, 245, 363`",
          "`2, 399, 387, 219, 266, 382, 381, 278, 363`"
        ],
        answer: 2,
        explanation: "In option C: after `925 -> 202 -> 911`, every subsequent key lies inside `911`'s left subtree (`< 911`), so visiting `912 > 911` violates the BST upper bound!"
      },
      {
        id: "ds-s12-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BST Construction & Height",
        syllabusTopic: "Insertion Order Edge Height",
        question: "Insert keys `50, 30, 70, 20, 40, 60, 80, 10, 35, 65` in exact order into an initially empty BST. What is the resulting edge-height (`root` depth = `0`) of the BST?",
        answer: 3,
        explanation: "Levels: `0:{50}`, `1:{30,70}`, `2:{20,40,60,80}`, `3:{10,35,65}` -> deepest nodes `{10, 35, 65}` sit at depth `3`."
      },
      {
        id: "ds-s12-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Augmented leftSize Order Statistic",
        syllabusTopic: "Kth Smallest Without Inorder",
        question: "An augmented BST stores `leftSize` (total nodes strictly in `node->left`) at each node: `root=50 (leftSize=5)` -> `left=30 (leftSize=2)`, `30->right=40 (leftSize=1)`, `40->left=35 (leftSize=0)`. Calling `kthSmallest(root, 5)` (`1`-indexed) visits nodes before returning which key?",
        answer: 40,
        explanation: "At `50`: `5 < 5+1`, step left (`k=5`). At `30`: `5 > 2+1=3`, subtract `3` -> `k=2`, step right (`40`). At `40`: `leftSize + 1 = 1 + 1 = 2 == k` -> returns `40`!"
      },
      {
        id: "ds-s12-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE BST Core Complexity Facts",
        syllabusTopic: "Average, Worst & Iteration Properties",
        question: "Which properties hold for a standard (unbalanced) Binary Search Tree with `n` distinct keys (`h` = tree height)?",
        options: [
          "The Inorder traversal outputs all `n` keys in strictly sorted ascending order",
          "Finding minimum takes `O(h)` by following `left` pointers unconditionally until `NULL`",
          "Finding Lowest Common Ancestor of two existing keys `u < v` takes `O(h)` time and `O(1)` iterative space",
          "Every operation (`search`, `insert`, `delete`) always runs in `O(log n)` worst-case time"
        ],
        answer: [0, 1, 2],
        explanation: "Unbalanced BSTs can degenerate to height `h = n - 1` (`Theta(n)` worst-case)."
      },
      {
        id: "ds-s12-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE BST Preorder Alone Complexity",
        syllabusTopic: "Linear O(n) Reconstruction",
        question: "Given ONLY the Preorder traversal array `pre[0..n-1]` of a valid BST, what is the optimal worst-case time complexity to rebuild the exact original BST?",
        options: ["O(1)", "O(n)", "O(n log n)", "O(n^2)"],
        answer: 1,
        explanation: "Maintain `(minBound, maxBound)` limits (`O(n)` single pass where each array element is consumed once!) or a monotonic stack -> `Theta(n)` time."
      },
      {
        id: "ds-s12-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Reverse-Inorder Greater Sum BST",
        syllabusTopic: "Right-Root-Left Accumulator",
        question: "A BST holds keys `{2, 4, 6, 8, 10}`. Transform it in-place into a Greater-Sum Tree where every node's key is replaced by the sum of all keys strictly greater than or equal to itself (`Reverse Inorder: R, Root, L`). What is the sum of the NEW values stored in original leaves `{2, 10}`?",
        answer: 40,
        explanation: "New key for `k` = sum(`>= k`): `10 -> 10`, `8 -> 18`, `6 -> 24`, `4 -> 28`, `2 -> 30`. Original `{2, 10}` hold `30 + 10 = 40`."
      },
      {
        id: "ds-s12-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE BST Floor Query",
        syllabusTopic: "Largest Key <= Target",
        question: "While searching iteratively for `floor(x)` (largest key `<= x`) in a BST (`ans = NULL`), when `curr->key < x` you:",
        options: [
          "Return `curr->key` immediately",
          "Record `ans = curr` as a valid candidate, then explore `curr = curr->right` looking for an even closer smaller key",
          "Discard `curr` and move `curr = curr->left`",
          "Perform an inorder traversal of the whole tree"
        ],
        answer: 1,
        explanation: "`curr->key < x` qualifies `curr` as a floor candidate; better (larger) keys `<= x` can only reside in `curr->right`."
      },
      {
        id: "ds-s12-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Balanced BST from Sorted Array",
        syllabusTopic: "Middle-Element Divide & Conquer",
        question: "Insert a sorted array `[1, 2, 3, ..., 31]` recursively by picking `mid = (low + high) / 2` as root at every step (`[1..15]` left, `[17..31]` right). How many nodes lie at `depth 4` (`root` = `16` at `depth 0`)?",
        answer: 16,
        explanation: "`31 = 2^5 - 1` forms a Perfect Binary Tree of height `4` with `2^4 = 16` leaves at depth `4` (`1, 3, 5, ..., 31`)."
      },
      {
        id: "ds-s12-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Two-Sum in BST Space",
        syllabusTopic: "Dual BST Stack Iterators",
        question: "Checking whether two distinct nodes in a balanced BST (`n` nodes, height `h`) sum to target `K` takes what optimal `(Time, Auxiliary Space)` without mutating the tree?",
        options: [
          "`(O(n), O(n))` only",
          "`(O(n), O(h))` using a forward Inorder iterator (`L->R`) and a backward Reverse-Inorder iterator (`R->L`) with two `O(h)` stacks",
          "`(O(n log n), O(n))`",
          "`(O(log n), O(1))`"
        ],
        answer: 1,
        explanation: "Stepping forward/backward iterators two-pointer-style touches each node at most once (`O(n)` time) while only storing active paths (`O(h)` space)."
      },
      {
        id: "ds-s12-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BST Path Distance Sum",
        syllabusTopic: "Shortest Edge Path Between u and v",
        question: "In the BST formed by inserting `[15, 10, 20, 8, 12, 18, 25]`, how many edges lie on the unique simple tree path connecting node `8` to node `25`?",
        answer: 4,
        explanation: "`LCA(8, 25) = 15`. Path `8 -> 10 -> 15 -> 20 -> 25` has `2 + 2 = 4` edges."
      },
      {
        id: "ds-s12-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Distinct Insert Orders & Same BST",
        syllabusTopic: "Order Equivalence Permutations",
        question: "Which key insertion orders produce the **EXACT SAME** 5-node BST (`root=3`, `left=1(R:2)`, `right=5(L:4)`)?",
        options: [
          "`[3, 1, 5, 2, 4]`",
          "`[3, 5, 1, 4, 2]`",
          "`[3, 1, 2, 5, 4]`",
          "`[3, 2, 1, 5, 4]`"
        ],
        answer: [0, 1, 2],
        explanation: "In option D, `2` inserts before `1` so `2` becomes `3->left` (`1` sits under `2`), altering the tree structure!"
      },
      {
        id: "ds-s12-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Minimum & Maximum Comparisons",
        syllabusTopic: "Search Cost Bounds",
        question: "Given a skewed BST of `n = 15` nodes formed by inserting `1, 2, ..., 15` sequentially, how many node-key comparisons occur when searching for `15`?",
        options: ["4", "8", "14", "15"],
        answer: 3,
        explanation: "Searching along the 15-node right-skewed chain examines every node from `1` down to `15` (`15` comparisons)."
      },
      {
        id: "ds-s12-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Insertion Permutations",
        syllabusTopic: "Interleaving Left & Right Subtrees",
        question: "How many distinct permutations of `{1, 2, 3, 4, 5}` build the exact same BST (`root=3`, `left=2(L:1)`, `right=4(R:5)`) when inserted sequentially into an initially empty BST?",
        answer: 6,
        explanation: "Root `3` MUST arrive 1st (`1` way). Inside left `{2, 1}`, `2` precedes `1` (`1` order). Inside right `{4, 5}`, `4` precedes `5` (`1` order). Interleaving two fixed length-2 chains takes `C(2 + 2, 2) = C(4, 2) = 6` ways!"
      },
      {
        id: "ds-s12-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Range Count Query Complexity",
        syllabusTopic: "Printing Keys in [k1, k2]",
        question: "Printing all `m` keys in range `[k1, k2]` inside a balanced BST of `n` nodes (pruning `left` when `key <= k1` and pruning `right` when `key >= k2`) takes worst-case time:",
        options: ["O(n)", "O(m + log n)", "O(m * log n)", "O(log^2 n)"],
        answer: 1,
        explanation: "Output-sensitive complexity visits at most `O(log n)` boundary ancestors + `m` interior nodes (`O(m + h) = O(m + log n)`)."
      },
      {
        id: "ds-s12-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BST Range Sum Numerical",
        syllabusTopic: "Pruning Sum on Sample BST",
        question: "In the BST created by inserting `[10, 5, 15, 3, 7, 18]`, compute the sum of ALL keys `v` satisfying `6 <= v <= 16`:",
        answer: 32,
        explanation: "Keys in `[6, 16]` are `{7, 10, 15}` -> `7 + 10 + 15 = 32`."
      },
      {
        id: "ds-s12-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE BST vs Hash Table Tradeoff",
        syllabusTopic: "Ordered Operations Advantage",
        question: "For which requirement is a Balanced BST strictly superior to an Open-Addressed Hash Table?",
        options: [
          "Worst-case `O(1)` average key lookup",
          "Range queries `[L, R]`, predecessor/successor, and ordered `min`/`max` iteration without extra sorting",
          "Lower memory usage per integer key",
          "Randomized `O(1)` insertion"
        ],
        answer: 1,
        explanation: "Hashing scatters keys across buckets, losing order (`range[L,R]` takes `O(n)`), whereas BSTs answer `O(log n + m)` order queries natively."
      },
      {
        id: "ds-s12-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Worst-Case Asymmetric Partition",
        syllabusTopic: "Nodes Below Root After Insert",
        question: "Insert `[1, 10, 2, 9, 3, 8, 4, 7]` into an empty BST. What is the **longest** root-to-leaf path length (in edges)?",
        answer: 7,
        explanation: "Every inserted item becomes the sole child of the previous node (`1->R:10->L:2->R:9->L:3->R:8->L:4->R:7`), creating a zig-zag chain of `8` nodes -> height `7`!"
      },
      {
        id: "ds-s12-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE BST Minimum Element Location",
        syllabusTopic: "Leftmost Node Child Degree",
        question: "Can the node holding the **minimum** key in a Binary Search Tree have a right child? Can it have a left child?",
        options: [
          "Can have a right child; CANNOT have a left child",
          "Can have both children",
          "Always a leaf (neither child)",
          "Can have a left child only"
        ],
        answer: 0,
        explanation: "A left child would hold a strictly smaller key (impossible for the minimum!), while a right subtree may contain larger keys (`[1, 3, 2]` has root `1` with right child `3`)."
      },
      {
        id: "ds-s12-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Sum of Single-Child BST Nodes",
        syllabusTopic: "Counting Degree-1 Nodes After Inserts",
        question: "Insert `[25, 15, 35, 10, 20, 30]` sequentially into an empty BST. How many nodes have **strictly 1 child**?",
        answer: 1,
        explanation: "`25` has `(15, 35)`; `15` has `(10, 20)`; `35` has ONLY left child `30`. Only `1` node (`35`) has degree `1`."
      },
      {
        id: "ds-s12-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE BST Structural Equivalence",
        syllabusTopic: "Sorted Set vs Topology",
        question: "Which statements about Binary Search Trees are TRUE?",
        options: [
          "Two structurally different BSTs can contain the exact same set of keys and produce identical Inorder traversals",
          "Minimum difference between any two nodes in a BST always occurs between adjacent elements in Inorder",
          "A BST's Postorder last element is always the root",
          "If a BST's keys are inserted in descending order, every node only has a right child"
        ],
        answer: [0, 1, 2],
        explanation: "Inserting keys in descending order creates a strictly **left**-skewed chain (only left children), not right children."
      }
    ]
  },

  // =========================================================================
  // SET 13: BST Deletion, Successor/Predecessor, Catalan Counts & Validity
  // =========================================================================
  {
    setIndex: 12,
    title: "Set 13: BST Deletion, Successor/Predecessor, Catalan Counts & Validity",
    subtitle: "Covers 3-case Hibbard BST deletion, successor lookup without parent pointers, BST validation pitfalls, and subtree counting.",
    checklist: [
      "Hibbard deletion (0, 1, 2 children: Inorder Successor/Predecessor replacement)",
      "Why deleting `x` then inserting `x` (or changing order) alters tree shape",
      "Correct `isBST(root, min, max)` vs broken local-only child check",
    ],
    traps: [
      "Checking `node->left->val < node->val < node->right->val` locally FAILS on subtrees (`[root=10, L=5 -> R=20]` is invalid!).",
      "In Hibbard 2-child deletion, the replacement Inorder Successor `min(right)` NEVER has a left child (`<= 1` child!), guaranteeing non-recursive unlink.",
    ],
    questions: [
      {
        id: "ds-s13-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE BST Validation Trap",
        syllabusTopic: "Local Check Counterexample",
        question: "Why does checking ONLY `root->left->val < root->val && root->val < root->right->val` recursively FAIL to validate a BST?",
        options: [
          "Leaves return `NULL` crash",
          "A right grandchild inside the left subtree (e.g. `10 -> left: 5 -> right: 15`) passes local checks yet violates `15 < 10`",
          "It misses duplicate keys only",
          "It runs in `O(2^n)` time"
        ],
        answer: 1,
        explanation: "Every node must obey ancestor bounds `(min, max)` across ALL descendants (`15` inside `10`'s left subtree exceeds `10`)."
      },
      {
        id: "ds-s13-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BST Deletion Trace",
        syllabusTopic: "2-Child Root Deletion via Successor",
        question: "A BST is built by inserting `[50, 30, 70, 20, 40, 60, 80, 55, 65]`. Now delete root `50` by replacing it with its **Inorder Successor**, then removing the successor from the right subtree. What is `(new_root) + (new_left_child_of_70)`?",
        answer: 115,
        explanation: "Original `70->left = 60` (`60->left=55`, `60->right=65`). Minimum in `50->right` is `55`! `55` moves to root, and `60->left` becomes `NULL`, leaving `70->left = 60`. `55 + 60 = 115`!"
      },
      {
        id: "ds-s13-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Fixed-Root BST Count",
        syllabusTopic: "Combinatorial Subtree Product",
        question: "How many **structurally distinct** Binary Search Trees holding keys `{1, 2, 3, 4, 5, 6, 7}` have `4` strictly at the **root**?",
        answer: 25,
        explanation: "Left subtree receives `{1, 2, 3}` (`C_3 = 5` shapes) and right receives `{5, 6, 7}` (`C_3 = 5` shapes) independently -> `5 * 5 = 25` trees."
      },
      {
        id: "ds-s13-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE BST Hibbard Deletion Invariants",
        syllabusTopic: "Successor & Predecessor Guarantees",
        question: "Regarding Hibbard deletion of a node `X` with BOTH left and right children in a valid BST, which statements are TRUE?",
        options: [
          "The Inorder Successor `S` (`min` in `X->right`) has NO left child (`S->left == NULL`)",
          "The Inorder Predecessor `P` (`max` in `X->left`) has NO right child (`P->right == NULL`)",
          "Deleting `X` and immediately re-inserting `X` is ALWAYS guaranteed to restore the exact original BST topology",
          "Repeatedly deleting using Inorder Successor asymmetrically skews random BSTs (`Theta(sqrt(n))` average height degradation over many ops)"
        ],
        answer: [0, 1, 3],
        explanation: "Deleting root `50` (`[50, 30, 70, 60]`) lifts `60` to root; re-inserting `50` places `50` as `60->left->...`, permanently altering the shape!"
      },
      {
        id: "ds-s13-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Inorder Successor Without Parent",
        syllabusTopic: "Tracking Last Left Turn from Root",
        question: "Suppose node `x` has `x->right == NULL`, and nodes store NO `parent` pointer. How do you find `x`'s **Inorder Successor** from `root` in `O(h)` time?",
        options: [
          "Climb `x->left`",
          "Walk downward from `root` toward `x`: initialize `succ = NULL`, and every time we move LEFT (`x->key < curr->key`), update `succ = curr`",
          "Every left-child node has no successor",
          "Update `succ = curr` whenever moving RIGHT"
        ],
        answer: 1,
        explanation: "The Inorder Successor is the deepest ancestor whose left subtree contains `x`, i.e. the most recent ancestor where search branched left."
      },
      {
        id: "ds-s13-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Successor Value Trace",
        syllabusTopic: "Finding Next Larger Key",
        question: "Insert `[40, 20, 60, 10, 30, 25, 35, 28]` into an empty BST. What is the **Inorder Successor** of key `35`?",
        answer: 40,
        explanation: "`35` has no right child; walking from `root = 40` turns left at `40` (`succ = 40`), then turns right at `20 -> 30 -> 35` -> successor is `40`."
      },
      {
        id: "ds-s13-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Validating Postorder as BST",
        syllabusTopic: "Monotonic Bound Checking",
        question: "How fast can we test whether a given array `post[0..n-1]` is a valid Postorder traversal of SOME BST?",
        options: [
          "`O(n)` using reverse scan (`n-1` down to `0`) with `(min, max)` recursion or monotonic stack",
          "`O(n^2)` minimum",
          "`O(n log n)` minimum",
          "`O(2^n)`"
        ],
        answer: 0,
        explanation: "Scanning `post` backward visits `Root, Right, Left`; an `O(n)` stack/bound checker verifies if all elements fit valid intervals."
      },
      {
        id: "ds-s13-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Recover Swapped BST Nodes",
        syllabusTopic: "Inorder Inversion Sum",
        question: "Exactly two nodes in a BST (`[1, 2, 3, 4, 5, 6]`) were accidentally swapped, changing its Inorder output to `[1, 5, 3, 4, 2, 6]`. What is the product of the two swapped keys?",
        answer: 10,
        explanation: "Adjacent inversions: `(5 > 3)` -> first anomaly = `5`; `(4 > 2)` -> second anomaly = `2`. Swapped pair is `{5, 2}`, product = `10`."
      },
      {
        id: "ds-s13-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Deleting Keys <= K (Trimming BST)",
        syllabusTopic: "Pruning Whole Subtrees O(h)",
        question: "To delete ALL keys outside range `[L, R]` from a BST (`trimBST`), when `root->key < L`, what action preserves correctness in `O(1)` at that node?",
        options: [
          "Return `NULL` discarding both children",
          "Discard `root` AND its entire `left` subtree cleanly (`return trimBST(root->right, L, R)`)",
          "Trim `root->left` and keep `root`",
          "Swap `root` with `min`"
        ],
        answer: 1,
        explanation: "Since `root->key < L`, ALL keys in `root->left` are `< root->key < L`, so only `root->right` can contain valid keys!"
      },
      {
        id: "ds-s13-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential Inserts Minus Deletes",
        syllabusTopic: "Final Root Key Trace",
        question: "Insert `[20, 10, 30, 5, 15, 25, 35]`, then delete `20` (using **Inorder Predecessor** replacement), then delete `15` (new root!). After both deletions, what key sits at the **root** (`20->15->...`)?",
        answer: 10,
        explanation: "1st delete `20`: Predecessor is `15` (`15` moves to root!). 2nd delete `15` (new root!): Predecessor of `15` in left `{10, 5}` is `10` -> `10` becomes root!"
      },
      {
        id: "ds-s13-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Dead-End & Complete BST Check",
        syllabusTopic: "Integer Interval Leaf Constraints",
        question: "Assume a BST contains strictly **positive integers (`>= 1`)**. When does a leaf node `x` represent a **dead end** (no positive integer can EVER be inserted below `x` without breaking BST rules)?",
        options: [
          "When allowed interval `(low, high)` at leaf `x` has `low + 1 == x && x + 1 == high` (e.g., `x = 1` with `high = 2` -> `(0, 2)`!)",
          "When leaf `x = 1` and its parent/root ancestor boundary sets `high = 2` (`low = 0` implied for positive integers)",
          "Whenever `x` is a leaf regardless of ancestor values",
          "Dead ends can be detected in `O(n)` time via single `(low, high)` DFS pass"
        ],
        answer: [0, 1, 3],
        explanation: "An unconstrained leaf (like `100` in `{50, 100}`) can freely accept `99` or `101`; dead ends happen ONLY when `x - min == 1` and `max - x == 1`."
      },
      {
        id: "ds-s13-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Merging Two Balanced BSTs",
        syllabusTopic: "O(m + n) Linear Merge",
        question: "Merging two arbitrary BSTs of sizes `m` and `n` into a single height-balanced BST takes optimal worst-case time:",
        options: [
          "`O(m * n)`",
          "`O((m + n) log(m + n))` minimum",
          "`O(m + n)` (Inorder flatten -> sorted merge -> divide-and-conquer balanced rebuild)",
          "`O(log(m + n))`"
        ],
        answer: 2,
        explanation: "Flatten both to sorted arrays `O(m+n)`, merge sorted `O(m+n)`, and build mid-split balanced BST `O(m+n)`!"
      },
      {
        id: "ds-s13-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Count BST Shapes With Fixed Leaves",
        syllabusTopic: "Catalan Sum With Root Range",
        question: "How many distinct BSTs on `{1, 2, 3, 4}` have a **root value `>= 3`** (`root` is either `3` or `4`)?",
        answer: 7,
        explanation: "`root = 3`: `C_2 * C_1 = 2 * 1 = 2` trees. `root = 4`: `C_3 * C_0 = 5 * 1 = 5` trees. Total = `2 + 5 = 7` trees."
      },
      {
        id: "ds-s13-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Duplicate Key Policy in BST",
        syllabusTopic: "Counter vs Left/Right Convention",
        question: "In practical dictionary BSTs handling duplicate insertions, why is storing an integer **`count`** inside each distinct-key node preferred over inserting duplicate keys into the `left`/`right` subtree?",
        options: [
          "Allows `count = 0` deletion bugs",
          "Avoids inflating tree height `h` and simplifies deletion (just decrement `count` until `0`) and distinct-key Inorder scans",
          "Eliminates comparisons entirely",
          "Forces AVL balance automatically"
        ],
        answer: 1,
        explanation: "Keeping 1 node per distinct key with a `freq` counter prevents `n` equal keys from collapsing the tree into a depth-`n` chain."
      },
      {
        id: "ds-s13-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BST Deletion Pointer Writes",
        syllabusTopic: "0-Child & 1-Child Deletion",
        question: "Insert `[40, 20, 60, 10, 30, 50, 70]`. Delete `10`, delete `30`, then delete `60` (using Successor replacement). What is `(40->left->val) + (40->right->val)`?",
        answer: 90,
        explanation: "`10` & `30` delete cleanly leaving `40->left = 20`. Deleting `60` lifts successor `70` (`70->left = 50`). Root children = `20 + 70 = 90`."
      },
      {
        id: "ds-s13-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Predecessor With Parent Pointers",
        syllabusTopic: "Walking Up Right Ancestors",
        question: "In a BST where every node stores a `parent` pointer, given node `x` with `x->left == NULL`, how is `inorderPredecessor(x)` located?",
        options: [
          "Follow `parent` upward while `curr == curr->parent->left`; when `curr == curr->parent->right`, return `curr->parent`",
          "Return `x->parent` unconditionally",
          "Descend `x->right->left`",
          "Follow `parent` while `curr == curr->parent->right`"
        ],
        answer: 0,
        explanation: "Climbing up while `curr` is a LEFT child skips ancestors larger than `x`; the first step up from a RIGHT child lands on the greatest ancestor `< x`."
      },
      {
        id: "ds-s13-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Largest BST Subtree Size",
        syllabusTopic: "Counting Largest Valid BST Inside Binary Tree",
        question: "Given root `25`: `25->left = 18` (`18->L = 19, 18->R = 20` — invalid!), `25->right = 50` (`50->L = 35` (`L=20, R=40`), `50->R = 60` (`L=55, R=70`)). How many nodes belong to the **largest valid BST subtree**?",
        answer: 7,
        explanation: "The right subtree rooted at `50` (`{50, 35, 60, 20, 40, 55, 70}`) satisfies BST ordering completely and contains `7` nodes (whereas `25` fails due to `18->L = 19 > 18`)."
      },
      {
        id: "ds-s13-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Inorder Validation Space O(1)",
        syllabusTopic: "Morris Inorder BST Check",
        question: "Using **Morris Inorder Traversal** while checking `prev->val < curr->val` at each visited node verifies `isBST(root)` in:",
        options: [
          "`O(n)` time, `O(n)` space",
          "`O(n)` time, `O(1)` auxiliary space",
          "`O(n log n)` time, `O(h)` space",
          "`O(log n)` time, `O(1)` space"
        ],
        answer: 1,
        explanation: "Morris scans Inorder in `O(n)` time and `O(1)` space; tracking `prev` catches any non-increasing pair immediately (`O(1)` space total)."
      },
      {
        id: "ds-s13-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Count BST Nodes With Only Right Child",
        syllabusTopic: "Inserting Reverse Sorted Tail",
        question: "Inserting `[10, 5, 2, 12, 14, 16]` into an empty BST creates how many nodes that have a right child and NO left child?",
        answer: 2,
        explanation: "`10` has both (`5, 12`); `5` has left only (`2`); `12` has right only (`14`); `14` has right only (`16`); `2, 16` are leaves -> `2` nodes (`12` and `14`)."
      },
      {
        id: "ds-s13-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Optimal Binary Search Trees (OBST)",
        syllabusTopic: "Frequency-Weighted Search Cost",
        question: "Which statements about **Optimal Binary Search Trees (OBST)** with known key search probabilities `p_1..p_n` are TRUE?",
        options: [
          "The most frequently searched key is NOT guaranteed to sit at the root if splitting subtrees yields lower expected depth overall",
          "Classic Knuth/Bellman DP computes an OBST in `O(n^3)` (or `O(n^2)` with Knuth's monotonicity optimization)",
          "OBST minimizes expected search cost `sum(p_i * (depth(i) + 1))` while preserving valid BST Inorder ordering",
          "Every OBST is always height-balanced like an AVL tree"
        ],
        answer: [0, 1, 2],
        explanation: "Skewed frequencies (`p_1 = 0.99`) intentionally create heavily unbalanced OBSTs putting high-weight keys near root."
      }
    ]
  },

  // =========================================================================
  // SET 14: AVL Trees — Balance Factors, Rotations & Height Bounds
  // =========================================================================
  {
    setIndex: 13,
    title: "Set 14: AVL Trees — Balance Factors, LL/RR/LR/RL Rotations & Height Bounds",
    subtitle: "Covers exact LL/RR/LR/RL rebalancing traces, insertion vs deletion rotation counts, and Fibonacci min-node bounds.",
    checklist: [
      "AVL Balance Factor `BF = h(L) - h(R)` in `{-1, 0, +1}` invariant",
      "LL/RR single rotations vs LR/RL double rotations on insert",
      "Min nodes `N(h) = N(h-1) + N(h-2) + 1` & cascading `O(log n)` rotations on deletion",
    ],
    traps: [
      "Insertion ALWAYS finishes with AT MOST `1` rotation (single OR double) because height returns to its pre-insert value! Deletion can cascade `O(log n)` rotations up to root.",
      "Careful on double rotation: `LR` executes Left Rotation on child THEN Right Rotation on grandparent (`2` primitive rotations = 1 double rebalance!).",
    ],
    questions: [
      {
        id: "ds-s14-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE AVL Maximum Height for N Keys",
        syllabusTopic: "Fibonacci Threshold Inversion",
        question: "Using edge-height convention (`1`-node tree height = `0`), what is the **MAXIMUM** possible height of an AVL tree containing `N = 25` nodes?",
        answer: 5,
        explanation: "Min nodes `N(h)`: `N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12, N(5)=20, N(6)=33`. Since `20 <= 25 < 33`, height can reach `5` (cannot reach `6`)."
      },
      {
        id: "ds-s14-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE AVL Double Rotation Root Trace",
        syllabusTopic: "LR Imbalance Identification",
        question: "Insert `[30, 10, 20]` sequentially into an empty AVL tree. Which rotation triggers on inserting `20`, and what key ends up as the root?",
        options: [
          "Single `LL` right rotation; root = `10`",
          "Double `LR` rotation (`left-rotate(10)` then `right-rotate(30)`); root = `20`",
          "Double `RL` rotation; root = `20`",
          "Single `RR` left rotation; root = `30`"
        ],
        answer: 1,
        explanation: "`20` lands at `30->left->right` (`10`'s right child -> `LR` case!). `LR` lifts `20` to root with children `10` and `30`."
      },
      {
        id: "ds-s14-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential AVL Insert Rotations",
        syllabusTopic: "Tracing Single vs Double Rebalances",
        question: "Insert keys `[10, 20, 30, 25, 28]` in order into an empty AVL tree. Counting a single rotation (`LL`/`RR`) as `1` and a double rotation (`LR`/`RL`) as `2` primitive pointer rotations, how many TOTAL primitive rotations execute?",
        answer: 3,
        explanation: "`10, 20, 30`: `RR` at `10` (`+1` -> `20(10, 30)`). Insert `25` (`30->L = 25`, balanced). Insert `28` (`25->R = 28`): `BF(30) = +2`, `BF(25) = -1` -> `LR` double rotation at `30` (`+2` primitive ops, lifting `28(25, 30)`). Total = `1 + 2 = 3`!"
      },
      {
        id: "ds-s14-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE AVL Insert vs Delete Behavior",
        syllabusTopic: "Cascading Upward Rebalance",
        question: "Which structural facts distinguish **AVL Insertion** from **AVL Deletion**?",
        options: [
          "AVL insertion restores height to its pre-insert value after fixing the FIRST lowest unbalanced ancestor (`O(1)` rotations max)",
          "AVL deletion may shrink a rebalanced subtree's height by 1, propagating up to `O(log n)` rotations toward the root",
          "Both AVL insertion and deletion maintain `O(log n)` worst-case time complexity",
          "AVL deletion requires `O(n)` rotations in worst case"
        ],
        answer: [0, 1, 2],
        explanation: "Since AVL height is strictly `<= 1.44 log2(N+2)`, deletion walks upward along at most `O(log n)` ancestors."
      },
      {
        id: "ds-s14-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE AVL Worst-Case Height Ratio",
        syllabusTopic: "Golden Ratio Height Bound",
        question: "Using `N(h) >= phi^(h + 2) / sqrt(5) - 1` (`phi = (1 + sqrt(5))/2`), the height `h` of an `N`-node AVL tree is tightly bounded above by:",
        options: [
          "`~1.00 * log2(N)`",
          "`~1.44 * log2(N + 2) - 0.328`",
          "`~2.00 * log2(N + 1)`",
          "`O(sqrt(N))`"
        ],
        answer: 1,
        explanation: "`1 / log2(phi) = 1 / 0.69424... approx 1.44`, giving strict tighter bound than Red-Black's `2.0 * log2(N + 1)`!"
      },
      {
        id: "ds-s14-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE AVL Tree Balance Factors",
        syllabusTopic: "Computing BF = hL - hR",
        question: "Build an AVL tree by inserting `[50, 30, 70, 20, 40, 60, 10]` in order (`BF(x) = h(L) - h(R)` where `h(NULL) = -1`). After all 7 insertions finish, what is `BF(50) + BF(30) + BF(70)`?",
        answer: 3,
        explanation: "`50->L=30(20->L=10, 40)`, `50->R=70(60)`. Heights: `h(30)=2`, `h(70)=1` -> `BF(50) = 2-1 = +1`. `h(20)=1`, `h(40)=0` -> `BF(30) = +1`. `h(60)=0`, `h(NULL)=-1` -> `BF(70) = 0 - (-1) = +1`. Sum = `1 + 1 + 1 = 3`!"
      },
      {
        id: "ds-s14-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE AVL RL Rotation Children Shift",
        syllabusTopic: "Subtree Reattachment on RL",
        question: "During an `RL` double rotation around unbalanced ancestor `Z` (`Z->right = Y`, `Y->left = X`), where do `X`'s original `(left, right)` subtrees `(T2, T3)` reattach after `X` becomes the new local root?",
        options: [
          "`T2` becomes `Z->right` and `T3` becomes `Y->left`",
          "`T2` becomes `Y->left` and `T3` becomes `Z->right`",
          "`T2` attaches to `Z->left`",
          "Both `T2` and `T3` become `Y`'s children"
        ],
        answer: 0,
        explanation: "Sorted order is `Z < T2 < X < T3 < Y`: after `X` rises with `X->left = Z` and `X->right = Y`, `T2` stays `Z->right` and `T3` stays `Y->left`."
      },
      {
        id: "ds-s14-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Nodes AVL Difference",
        syllabusTopic: "N(7) - N(5) Calculation",
        question: "With 1-node tree at height `0`, what is `N(7) - N(5)` where `N(h)` is the minimum number of nodes in an AVL tree of height `h`?",
        answer: 34,
        explanation: "`N(0)=1, 1->2, 2->4, 3->7, 4->12, 5->20, 6->33, 7->54`. `N(7) - N(5) = 54 - 20 = 34`."
      },
      {
        id: "ds-s14-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE AVL vs Red-Black Choice",
        syllabusTopic: "Lookup-Heavy vs Write-Heavy Workloads",
        question: "Why do systems like `std::map` / Linux VFS often pick Red-Black trees while lookup-heavy indexes prefer AVL trees?",
        options: [
          "Red-Black trees use `O(1)` rotations on BOTH insert and delete (`<= 2` on insert, `<= 3` on delete), whereas AVL gives tighter height (`1.44 log n` vs `2 log n`) for faster reads",
          "AVL trees take `O(n)` to search",
          "Red-Black trees never need pointers",
          "AVL trees fail on negative integers"
        ],
        answer: 0,
        explanation: "AVL pays potentially `O(log n)` deletion rotations to enforce stricter balance (faster lookups); RBT caps rotations per deletion at `3` (`O(1)`)."
      },
      {
        id: "ds-s14-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cascading Deletion Rotations",
        syllabusTopic: "Deleting Min-AVL Leaf Node",
        question: "Build an AVL tree by inserting `[5, 3, 6, 2, 4, 7, 1]`, then delete leaf `7`. Deletion triggers an `LL` single right rotation at root `5`. What key becomes the NEW root?",
        answer: 3,
        explanation: "`5` (`BF` reaches `+2` with `3` left-heavy `BF(3)=+1`) undergoes `LL` right-rotation lifting `3` to root (`3(2(1, -), 5(4, 6))`)!"
      },
      {
        id: "ds-s14-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Valid AVL Balance Configurations",
        syllabusTopic: "Legal Rotation Triggers",
        question: "When an AVL subtree rooted at `Z` becomes unbalanced upon **insertion** (`BF(Z) = +2` or `-2`), which conditions trigger a **double** rotation (`LR` or `RL`)?",
        options: [
          "`BF(Z) == +2` AND `BF(Z->left) == -1` (`LR`)",
          "`BF(Z) == -2` AND `BF(Z->right) == +1` (`RL`)",
          "`BF(Z) == +2` AND `BF(Z->left) == +1` (`LL`)",
          "`BF(Z) == -2` AND `BF(Z->right) == -1` (`RR`)"
        ],
        answer: [0, 1],
        explanation: "Opposite-sign balance factors (`+2/-1` or `-2/+1`) mean the newly added node went to an *inner* grandchild, requiring a 2-step double rotation."
      },
      {
        id: "ds-s14-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE AVL Deletion Child-Zero BF Tie-Break",
        syllabusTopic: "BF = +2 with Child BF = 0",
        question: "During **AVL deletion**, if `BF(Z) == +2` and `BF(Z->left) == 0` (possible ONLY during deletion, never insertion!), which rotation balances `Z` and does `Z`'s subtree height shrink?",
        options: [
          "`LR` double rotation; height shrinks",
          "Single Right (`LL`) rotation; subtree height stays unchanged (so upward cascading stops immediately!)",
          "`RL` double rotation",
          "Two `RR` rotations"
        ],
        answer: 1,
        explanation: "A `BF = 0` child absorbs the imbalance with a single `LL` rotation leaving `Z`'s `BF = +1` and child's `BF = -1`, preserving original height and halting further upward fixes!"
      },
      {
        id: "ds-s14-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE AVL Ascending Inserts Rotations",
        syllabusTopic: "Inserting 1..7 Into Empty AVL",
        question: "Insert sorted keys `1, 2, 3, 4, 5, 6, 7` sequentially into an initially empty AVL tree. How many **single `RR` (left) rotations** execute in total?",
        answer: 4,
        explanation: "Rotations at: `3` (`RR` at `1` -> root `2`), `5` (`RR` at `3` -> `2(1,4(3,5))`), `6` (`RR` at `2` -> `4(2(1,3), 5(-,6))`), `7` (`RR` at `5` -> `4(2(1,3), 6(5,7))`). Total = `4` rotations!"
      },
      {
        id: "ds-s14-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE AVL Join / Split Operations",
        syllabusTopic: "AVL Tree Join Complexity",
        question: "Joining two AVL trees `T1` and `T2` (all keys in `T1 < x < T2`) of heights `h1` and `h2` (`h1 >= h2`) takes worst-case time:",
        options: ["`O(n)`", "`O(h1 - h2 + 1) = O(log n)`", "`O(log^2 n)`", "`O(1)` always"],
        answer: 1,
        explanation: "Descend right spine of taller `T1` down to height `h2`, attach `x(sub, T2)`, and rebalance upward -> `O(|h1 - h2| + 1)`!"
      },
      {
        id: "ds-s14-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Exact Pointer Reassignments in Single Rotation",
        syllabusTopic: "Right Rotation Link Count",
        question: "Performing a single Right Rotation on node `y` (lifting `x = y->left` to replace `y`, keeping a `T2 = x->right` child attached to `y->left`, excluding optional `y->parent` pointers) modifies how many child pointers (`y->left`, `x->right`, and `parent`'s child link to `x`)?",
        answer: 3,
        explanation: "3 links rewrite: `y->left = x->right` (`T2`), `x->right = y`, and parent's down-link (root ptr) updates from `y` to `x`."
      },
      {
        id: "ds-s14-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE AVL Memory Per Node",
        syllabusTopic: "Balance Factor Bit Storage",
        question: "What is the MINIMUM number of bits needed per AVL tree node strictly to store its balance factor `BF in {-1, 0, +1}`?",
        options: ["1 bit", "2 bits (handles 3 distinct states cleanly)", "8 bits mandatory", "32 bits mandatory"],
        answer: 1,
        explanation: "Since `BF` only takes 3 values (`-1, 0, +1`), `2` bits suffice instead of storing a full height integer!"
      },
      {
        id: "ds-s14-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE AVL Minimum Leaves at Height h",
        syllabusTopic: "Leaves in Fibonacci AVL Tree",
        question: "In the minimum-node AVL tree of height `4` (`N(4) = 12` nodes, formed recursively by `T(4)` joining `T(3)` (`7` nodes) and `T(2)` (`4` nodes)), how many **leaf nodes** exist (`L(0)=1, L(1)=1, L(h) = L(h-1) + L(h-2)`)?",
        answer: 5,
        explanation: "Leaves satisfy `L(0)=1, L(1)=1, L(2)=2, L(3)=3, L(4)=5` (`Fib(5) = 5` leaves!)."
      },
      {
        id: "ds-s14-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Rotation Preserves Inorder",
        syllabusTopic: "Why Rotations Never Break BST Property",
        question: "After ANY single or double AVL rotation on a BST, which traversal order remains **100% identical** before and after the rotation?",
        options: ["Preorder", "Inorder", "Postorder", "Level-order"],
        answer: 1,
        explanation: "Tree rotations rearrange local depths strictly preserving `Inorder(T)` so sorted BST ordering remains completely intact."
      },
      {
        id: "ds-s14-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Check AVL Max Node Balance",
        syllabusTopic: "Perfect AVL Tree Count",
        question: "A Perfect AVL tree (`BF == 0` at every node) has height `4` (`depth 0..4`). How many nodes does it contain?",
        answer: 31,
        explanation: "`2^(4 + 1) - 1 = 31` nodes."
      },
      {
        id: "ds-s14-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE AVL Global Invariants",
        syllabusTopic: "Height, Complexities & Subtrees",
        question: "Which invariants hold for EVERY non-empty AVL tree `T`?",
        options: [
          "Every subtree of `T` is itself a valid AVL tree",
          "`search(k)`, `insert(k)`, and `delete(k)` run in `O(log n)` worst-case time",
          "Rebalancing does NOT break the BST Inorder sorted property",
          "All leaves in an AVL tree lie at the exact same depth"
        ],
        answer: [0, 1, 2],
        explanation: "Minimum-node Fibonacci AVL trees place leaves at varying depths (height difference between left and right subtrees can be 1 at every ancestor!)."
      }
    ]
  },

  // =========================================================================
  // SET 15: Red-Black Trees, Splay Trees & B-Tree / B+ Tree Indexing
  // =========================================================================
  {
    setIndex: 14,
    title: "Set 15: Red-Black Trees, Splay Trees & B-Tree / B+ Tree Indexing",
    subtitle: "Covers RBT color invariants & black-height bounds, 2-3-4 isometry, Splay amortized bounds, and B-Tree/B+ Tree splits.",
    checklist: [
      "5 Red-Black invariants, black-height bounds (`2^bh - 1` min to `2^(2bh) - 1` max)",
      "2-3-4 B-Tree <-> Red-Black Tree structural correspondence",
      "B-Tree vs B+ Tree split propagation, fill factor & disk block I/O",
    ],
    traps: [
      "Every Red-Black Tree has `h <= 2 * log2(N + 1)` and max longest/shortest root-to-NIL path ratio <= `2:1`.",
      "In a B-Tree, keys + record pointers sit in ALL nodes; in a B+ Tree, ONLY leaf nodes hold data record pointers while internal nodes route strictly with keys -> larger branching factor `p`!",
    ],
    questions: [
      {
        id: "ds-s15-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Red-Black Black-Height Bounds",
        syllabusTopic: "Min/Max Internal Nodes for bh=3",
        question: "Under the CLRS convention (counting black nodes strictly below root down to and including `NIL` leaves), a valid Red-Black Tree has black-height `bh = 3`. What is `(max_internal_nodes - min_internal_nodes)`?",
        answer: 56,
        explanation: "With CLRS `bh = 3`: minimum internal nodes occurs when all levels are black (`2^3 - 1 = 7`), maximum occurs when alternating black/red doubles depth to `2*bh = 6` (`2^6 - 1 = 63`). Difference = `63 - 7 = 56`."
      },
      {
        id: "ds-s15-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Red-Black Recoloring vs Rotation",
        syllabusTopic: "Red Uncle Case 1 Fix",
        question: "Inserting a new RED node `Z` into a Red-Black Tree creates a Red-Red violation (`Z` and its parent `P` are both RED, while grandparent `G` is BLACK). If `Z`'s **uncle `U` is RED**, what action executes?",
        options: [
          "Immediate left/right rotation around `G`",
          "Recolor `P` and `U` to BLACK, recolor `G` to RED, and move `Z = G` upward (no rotation needed!)",
          "Delete `U` and replace with `Z`",
          "Recolor `Z` directly to BLACK"
        ],
        answer: 1,
        explanation: "When Uncle is RED (Case 1), simple color flip (`P=B, U=B, G=R`) preserves `bh` across both sides without rotating; rotations occur ONLY when Uncle is BLACK."
      },
      {
        id: "ds-s15-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE B-Tree Split Insertion Trace",
        syllabusTopic: "Order-4 (2-3-4) B-Tree Height/Splits",
        question: "Start with an empty **Order-4 B-Tree** (`max 3` keys per node, `min 1` key per non-root node). Insert keys `10, 20, 30, 40, 50, 60, 70` in ascending order using standard bottom-up overflow splitting (promoting median of a 4-key overflow). How many total **node splits** execute across all 7 insertions?",
        answer: 2,
        explanation: "`10, 20, 30` fill root `[10, 20, 30]`. `40` overflows and splits root into height-1 (`Split #1`). `50, 60` fill the right child `[40, 50, 60]` (or `[30, 40, 50]`), and `70` overflows the right child (`Split #2`). Total = `2` splits."
      },
      {
        id: "ds-s15-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Red-Black Tree Global Invariants",
        syllabusTopic: "CLRS 5 Properties Check",
        question: "Which properties are ALWAYS satisfied by EVERY valid Red-Black Tree?",
        options: [
          "Root is always BLACK",
          "Every RED node's children are both BLACK (no two consecutive RED nodes on any root-to-NIL path)",
          "Every simple path from any node `x` down to a descendant `NIL` leaf contains the EXACT same number of BLACK nodes",
          "Every Red-Black tree satisfies the strict AVL height invariant `|hL - hR| <= 1`"
        ],
        answer: [0, 1, 2],
        explanation: "RBT only bounds path lengths within a `2:1` factor (`|hL - hR|` can exceed `1`)."
      },
      {
        id: "ds-s15-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Splay Tree Bounds",
        syllabusTopic: "Amortized vs Worst-Case Splay",
        question: "What are the **Amortized** and **Single-Operation Worst-Case** time complexities respectively of `search` / `insert` / `delete` in an `n`-node **Splay Tree**?",
        options: [
          "Amortized `O(1)`, Worst-case `O(log n)`",
          "Amortized `O(log n)`, Worst-case `O(n)`",
          "Amortized `O(log n)`, Worst-case `O(log n)`",
          "Amortized `O(n)`, Worst-case `O(n)`"
        ],
        answer: 1,
        explanation: "A single access along a skewed chain can visit `O(n)` nodes, YET `zig-zig` rotations halve path depths giving `O(log n)` amortized across any `m` ops!"
      },
      {
        id: "ds-s15-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE B+ Tree Range Scan Block I/Os",
        syllabusTopic: "Leaf-Linked Sequential Scan",
        question: "A B+ Tree of height `3` (`root` at level 0, leaves at level 3 -> `4` levels total, including root & leaf) holds `30` keys per leaf block (`100`% full). To query ALL `150` contiguous records `k in [1000..1149]`, how many leaf blocks are read AFTER traversing down from root to the first leaf block (counting that first leaf block PLUS subsequent chained leaf blocks)?",
        answer: 5,
        explanation: "`150` consecutive keys packed `30` per leaf occupy `150 / 30 = 5` leaf blocks (`1` first leaf + `4` next-sibling leaf hops via linked leaves = `5` leaf reads total; no re-traversal from root needed!)."
      },
      {
        id: "ds-s15-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Why Databases Prefer B+ Trees",
        syllabusTopic: "Internal Fanout Advantage",
        question: "Why do disk-based databases (InnoDB, PostgreSQL, NTFS) strictly prefer **B+ Trees** over classic B-Trees?",
        options: [
          "B-Trees cannot support deletes",
          "Omitting record pointers from B+ internal nodes packs MORE keys per disk page (higher branching factor -> shallower tree) AND chaining leaves enables fast range scans",
          "B+ trees fit strictly in CPU L1 cache",
          "B-Trees have height `O(n)`"
        ],
        answer: 1,
        explanation: "Higher internal fanout shrinks tree height (fewer random disk seeks), and linked leaf pages eliminate backtracking during `BETWEEN` scans."
      },
      {
        id: "ds-s15-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Keys in B-Tree Height h",
        syllabusTopic: "Order-4 Height-2 Capacity",
        question: "An Order-`4` B-Tree (max `4` children, max `3` keys per node) has height `2` (levels `0, 1, 2`). What is the **MAXIMUM** total number of keys it can store?",
        answer: 63,
        explanation: "Level 0: `1` node * `3` keys (`3`); Level 1: `4` nodes * `3` keys (`12`); Level 2: `16` nodes * `3` keys (`48`). Total = `3 + 12 + 48 = 63` (`4^3 - 1 = 63`!)."
      },
      {
        id: "ds-s15-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE RBT 2-3-4 Tree Correspondence",
        syllabusTopic: "Absorbing Red Nodes Into Parent",
        question: "When converting a Red-Black Tree into its isometric **2-3-4 B-Tree** by collapsing each RED child horizontally into its BLACK parent:",
        options: [
          "A Black node with 2 RED children becomes a `4`-node (`3` keys, `4` children), 1 RED child becomes a `3`-node, and 0 RED children becomes a `2`-node",
          "Red nodes become separate deeper levels",
          "Black-height changes across branches",
          "Only height-1 trees convert cleanly"
        ],
        answer: 0,
        explanation: "Absorbing red links horizontally collapses the RBT into a perfectly balanced `2-3-4` tree where every leaf has identical depth = `bh`!"
      },
      {
        id: "ds-s15-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Worst-Case Splay Tree Height",
        syllabusTopic: "Zig-Zig vs Zig-Zag Depth Halving",
        question: "What is the MAXIMUM possible depth (in edges from root `depth = 0`) of an internal node in a valid Red-Black Tree containing strictly `7` internal nodes?",
        answer: 3,
        explanation: "With black-height `bh = 2`: root (B) -> `L`(B), `R`(R) -> `R` has two B children -> left B child has two R internal children (`1 + 1 + 1 + 2 + 2 = 7` internal nodes). Deepest internal path `B -> R -> B -> R` spans `3` edges."
      },
      {
        id: "ds-s15-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE B-Tree & B+ Tree Rules",
        syllabusTopic: "Internal Keys, Splitting & Leaf Links",
        question: "Which B-Tree and B+ Tree structural statements are TRUE (`order p` = max children)?",
        options: [
          "Every non-root internal node in a B-Tree of order `p` holds at least `ceil(p / 2)` child pointers and `ceil(p / 2) - 1` keys",
          "In a B+ Tree, deleting a key from a leaf sometimes leaves a routing copy of that key inside an internal guide node safely",
          "All leaf nodes in a B-Tree and in a B+ Tree reside at the EXACT same depth from the root",
          "In a B+ Tree, a key appearing in an internal node NEVER appears inside any leaf node"
        ],
        answer: [0, 1, 2],
        explanation: "In a B+ Tree, internal keys are strictly routing dividers (`<=` / `>`) and EVERY data key must still appear inside the leaves!"
      },
      {
        id: "ds-s15-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Red-Black Rotation Upper Bound",
        syllabusTopic: "Worst-Case Rotations Per Operation",
        question: "Unlike AVL deletion (`O(log n)` worst-case rotations), a Red-Black Tree executes AT MOST how many structural rotations during `(insertion, deletion)` respectively?",
        options: [
          "`(O(log n), O(log n))`",
          "`(2, 3)` (`O(1)` worst-case rotations!)",
          "`(1, 1)`",
          "`(log n, 2)`"
        ],
        answer: 1,
        explanation: "Color fixes propagate up in `O(log n)`, yet structural rotations terminate immediately: at most `2` on insert (Case 2+3) and at most `3` on delete!"
      },
      {
        id: "ds-s15-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE B+ Tree Leaf Order Calculation",
        syllabusTopic: "Max Leaf Keys Per 512-B Block",
        question: "A B+ Tree uses `512`-byte disk blocks, `10`-byte search keys, `8`-byte record pointers (`Pr`), and `4`-byte leaf-chain block pointer (`Pb`). What is the MAXIMUM number of `(key, record_ptr)` pairs `p_leaf` that fit inside a single leaf block (`p_leaf * (10 + 8) + 4 <= 512`)?",
        answer: 28,
        explanation: "`18 * p_leaf <= 508 => p_leaf = floor(508 / 18) = 28` (`28 * 18 + 4 = 508 <= 512`)."
      },
      {
        id: "ds-s15-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Splay Zig-Zig vs Two Zigs",
        syllabusTopic: "Why Single Zigs Alone Fail O(log n)",
        question: "Why does Splay Tree insertion/lookup use `zig-zig` (rotate grandparent FIRST, then parent) instead of naive repeated single rotate-to-root (`zig` at parent up to root)?",
        options: [
          "Single-rotate-to-root (`zig` only) suffers `Omega(n^2)` total time on sequential access `1..n` (`Theta(n)` amortized!), whereas `zig-zig` halves path lengths giving `O(log n)` amortized",
          "`zig` only cannot rotate left children",
          "`zig-zig` keeps the tree strictly balanced like AVL",
          "`zig-zig` requires parent color bits"
        ],
        answer: 0,
        explanation: "Repeated single-rotations keep linear chains nearly flat along the spine (`O(n)` amortized!), whereas `zig-zig` balances ancestors cleanly."
      },
      {
        id: "ds-s15-q15",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Order-5 B-Tree Minimum Children",
        syllabusTopic: "Root vs Non-Root Branching",
        question: "In a B-Tree of order `p = 7` containing `500` keys, what is the `(min keys in root) + (min keys in non-root internal node)`?",
        answer: 4,
        explanation: "Root (non-leaf since `500` keys) holds min `1` key (`2` children). Non-root internal nodes hold min `ceil(7/2) - 1 = 4 - 1 = 3` keys. `1 + 3 = 4`."
      },
      {
        id: "ds-s15-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dynamic Spatial & Cache Advantage",
        syllabusTopic: "Locality Property of Splay Trees",
        question: "In an `n`-node **Splay Tree**, if `k <= n` distinct keys are queried repeatedly with non-uniform skew (e.g. Zipfian distribution / Working-Set property), accessing recently used keys achieves:",
        options: [
          "Static worst-case `O(n)` every time",
          "Amortized `O(log t)` where `t` is the number of distinct keys accessed since the previous access to `x` (Working-Set Theorem)",
          "`O(k)` per access",
          "Requires rebuilding tree every 100 queries"
        ],
        answer: 1,
        explanation: "Splaying pushes hot items right to the root so repeated working-set queries stay near top in `O(log t)` amortized!"
      },
      {
        id: "ds-s15-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE B+ Tree 2-Level Record Capacity",
        syllabusTopic: "Internal Pointers x Leaf Keys",
        question: "A B+ Tree has root internal node capacity `40` block pointers (completely full), pointing to `40` leaf nodes, each packed full with `30` data keys. How many TOTAL data keys are stored in the tree?",
        answer: 1200,
        explanation: "`40` leaves × `30` keys/leaf = `1200` data records."
      },
      {
        id: "ds-s15-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Newly Inserted RBT Node Color",
        syllabusTopic: "Why Insert RED Not BLACK",
        question: "Why are newly inserted leaf nodes in a Red-Black Tree ALWAYS colored **RED** initially instead of BLACK?",
        options: [
          "Because inserting BLACK immediately breaks the global equal-black-height (`bh`) invariant on one path, whereas inserting RED preserves `bh` everywhere",
          "Because root must be RED",
          "Because BLACK nodes cannot have NIL children",
          "Because RED saves 1 pointer"
        ],
        answer: 0,
        explanation: "Adding RED preserves every path's black-height automatically and can only trigger a local Red-Red parent conflict fixable in `O(log n)`."
      },
      {
        id: "ds-s15-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE B-Tree Deletion Underflow Borrow",
        syllabusTopic: "Minimum Keys Before Redistribution",
        question: "An order-`6` B-Tree allows at most `5` keys per node (`6` children). When deleting a key causes a non-root node to drop to `1` key (below minimum `ceil(6/2) - 1 = 2`), underflow occurs. What must its immediate sibling hold AT LEAST in order to lend 1 key via **redistribution (rotation)** instead of merging?",
        answer: 3,
        explanation: "A sibling must stay valid (`>= 2` keys) AFTER losing 1 key, so it must hold at least `2 + 1 = 3` keys before lending!"
      },
      {
        id: "ds-s15-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Balanced Tree Structures Summary",
        syllabusTopic: "AVL, RBT, Splay & B+ Trees",
        question: "Which comparative statements across self-balancing trees are TRUE?",
        options: [
          "Both AVL and Red-Black Trees support worst-case `O(log n)` search, insert, and delete",
          "Splay Trees store ZERO explicit balance/color/height metadata inside nodes",
          "B+ Trees store ALL satellite data/record pointers strictly in leaves and link leaves in sorted order",
          "B-Trees allow only binary `2`-way branching (`p = 2`)"
        ],
        answer: [0, 1, 2],
        explanation: "B-Trees use large branching factors `p` (hundreds/thousands) tailored to disk page/cache line sizes."
      }
    ]
  },

  // =========================================================================
  // SET 16: Binary Heaps — Min/Max Heapify, O(N) Build-Heap & Priority Queues
  // =========================================================================
  {
    setIndex: 15,
    title: "Set 16: Binary Heaps — Min/Max Heapify, O(N) Build-Heap & Priority Queues",
    subtitle: "Covers Floyd's O(N) Build-Heap proof, valid heap array checks, min-in-max-heap bounds, heapify traces, and counting distinct heaps.",
    checklist: [
      "Bottom-up `BuildMaxHeap` O(N) vs naive top-down `N` insertions O(N log N)",
      "Exact swap counts during `BuildHeap` on reverse-sorted / ascending inputs",
      "Finding minimum in a Max-Heap (`Theta(N)`) & counting distinct heaps of size `N`",
    ],
    traps: [
      "In an `N`-element Binary Max-Heap, the minimum key lies strictly among the `ceil(N / 2)` leaves — finding it takes `Theta(N)` worst-case, NOT `O(log N)`!",
      "Inserting `N` elements sequentially one-by-one into an initially empty heap takes `Theta(N log N)` worst-case, whereas bottom-up `BuildHeap` takes `Theta(N)`!",
    ],
    questions: [
      {
        id: "ds-s16-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Distinct Min-Heaps",
        syllabusTopic: "Exact Recurrence for N = 7",
        question: "How many **distinct** binary Min-Heaps (`1`-indexed complete tree arrays) can be constructed from the 7 distinct numbers `{1, 2, 3, 4, 5, 6, 7}`?",
        answer: 80,
        explanation: "Root = `1`. Left & right subtrees both have size `3` (`T(3) = 2` since root-of-3 is min and 2 leaves swap freely). Split remaining `6` items: `C(6, 3) * 2 * 2 = 20 * 4 = 80`."
      },
      {
        id: "ds-s16-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Min Element in Max-Heap",
        syllabusTopic: "Worst-Case Search Complexity",
        question: "Given a Binary **Max-Heap** containing `n` elements (`1..n`), what is the tightest worst-case time complexity to find the **minimum** element?",
        options: ["O(1)", "O(log n)", "Theta(n)", "O(n log n)"],
        answer: 2,
        explanation: "No ordering relation exists among leaves; the minimum can sit at ANY of the `ceil(n / 2)` leaf slots (`n/2 + 1 .. n`), requiring `Theta(n)` scan."
      },
      {
        id: "ds-s16-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BuildMaxHeap Exact Swap Count",
        syllabusTopic: "Ascending Array Into Max-Heap",
        question: "Build a **Max-Heap** on `A = [1, 2, 3, 4, 5, 6, 7]` (`1`-indexed, start bottom-up `maxHeapify` from `i = 3` down to `1`). How many total element **swaps** occur?",
        answer: 4,
        explanation: "`i=3`: `3` swaps with `7` (`+1`: `[1,2,7,4,5,6,3]`). `i=2`: `2` swaps with `5` (`+1`: `[1,5,7,4,2,6,3]`). `i=1`: `1` swaps with `7` (`+1`: `[7,5,1,4,2,6,3]`), then `1` swaps with `6` (`+1`: `[7,5,6,4,2,1,3]`). Total = `1 + 1 + 2 = 4` swaps!"
      },
      {
        id: "ds-s16-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Binary Heap Properties",
        syllabusTopic: "Structure, O(N) Build & Array Layout",
        question: "Which statements about Binary Heaps are TRUE?",
        options: [
          "Every Binary Heap is structurally a **Complete Binary Tree**, allowing zero-pointer array storage",
          "Floyd's bottom-up `BuildHeap` runs in `Theta(N)` worst-case time",
          "In a `1`-indexed array `[A[1..N]]`, nodes `floor(N/2) + 1 .. N` are all leaves requiring zero `heapify` calls",
          "Deleting an arbitrary known-value key (via search + delete) in a Binary Heap runs in `O(log N)`"
        ],
        answer: [0, 1, 2],
        explanation: "Locating an arbitrary value without an index map requires `O(N)` search across the heap array before `O(log N)` removal."
      },
      {
        id: "ds-s16-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Max-Heap Sequence Validation",
        syllabusTopic: "Parent >= Child Array Check",
        question: "Which 0-indexed array does **NOT** represent a valid Binary Max-Heap?",
        options: [
          "`[90, 80, 70, 50, 60, 40, 30]`",
          "`[50, 45, 30, 40, 20, 25, 10]`",
          "`[60, 50, 40, 30, 55, 20, 10]`",
          "`[100, 50, 80, 40, 45, 70, 60]`"
        ],
        answer: 2,
        explanation: "In C (`[60, 50, 40, 30, 55, ...]`), parent index `1` (`50`) is smaller than its right child index `4` (`55`) — violating Max-Heap property!"
      },
      {
        id: "ds-s16-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Top-Down vs Bottom-Up Insert Diff",
        syllabusTopic: "4-Node BuildMaxHeap Swaps",
        question: "Compare top-down insertion (starting empty, `insert(10), insert(20), insert(30), insert(40)`) vs bottom-up `BuildMaxHeap([10, 20, 30, 40])`. How many total element swaps does the **top-down** sequence make?",
        answer: 4,
        explanation: "`insert(10)`: 0; `insert(20)`: 1 (`[20,10]`); `insert(30)`: 1 (`[30,10,20]`); `insert(40)`: bubbles `4 -> 2 -> 1` (`2` swaps -> `[40,30,20,10]`). Total = `0 + 1 + 1 + 2 = 4` swaps."
      },
      {
        id: "ds-s16-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Floyd BuildHeap Tight Proof",
        syllabusTopic: "Why O(N) Not O(N log N)",
        question: "Why does calling `maxHeapify()` on `N / 2` internal nodes take `Theta(N)` total time instead of `Theta(N log N)`?",
        options: [
          "Because half of all nodes sit at height 0 (leaves), a quarter at height 1, and only 1 node at root height `log N`, converging `sum(h / 2^(h+1)) <= 1`",
          "Because `maxHeapify()` is `O(1)` at the root",
          "Because `N / 2` nodes are skipped during sorting",
          "Because arrays auto-sort in cache"
        ],
        answer: 0,
        explanation: "Work per height `h` decays exponentially faster (`N / 2^(h+1)`) than height grows (`O(h)`), summing `N * sum_{h=1..inf} h / 2^(h+1) = N` (`O(N)`!)."
      },
      {
        id: "ds-s16-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Converting Min-Heap to Max-Heap",
        syllabusTopic: "Direct In-Place Conversion Swaps",
        question: "Given a valid Min-Heap `[1, 2, 3, 4, 5, 6]`, run bottom-up `BuildMaxHeap` starting from `i = 3` down to `1`. What array occupies `[0..2]` (enter `A[0]*100 + A[1]*10 + A[2]`)?",
        answer: 653,
        explanation: "`i=3`: `3` swaps with `6` (`[1,2,6,4,5,3]`). `i=2`: `2` swaps with `5` (`[1,5,6,4,2,3]`). `i=1`: `1` swaps with `6`, then `3` (`[6,5,3,4,2,1]`). First 3 elements = `6, 5, 3` -> `653`!"
      },
      {
        id: "ds-s16-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Heap Stability",
        syllabusTopic: "Is Heap Sort Stable?",
        question: "Why is standard **Heap Sort** (`BuildMaxHeap` + `N - 1` extract-max swaps) NOT stable?",
        options: [
          "It uses `O(n)` auxiliary array",
          "Swapping the root (`A[0]`) to the unsorted tail jumps equal keys over unrelated intervening elements, inverting relative input order",
          "It cannot sort duplicate integers",
          "`maxHeapify` fails when children tie"
        ],
        answer: 1,
        explanation: "Long-range root-to-end swaps disrupt equal keys' original ordering (can only be made stable by pairing values with original array index `(val, idx)`)."
      },
      {
        id: "ds-s16-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Kth Largest With Min-Heap",
        syllabusTopic: "Streaming Top-K Trace",
        question: "To maintain the **3rd largest** score on stream `[12, 5, 8, 20, 15, 25, 18]` using a Min-Heap of max size `k = 3`, what is the `root` of the `3`-element Min-Heap after processing the entire stream?",
        answer: 18,
        explanation: "Top 3 largest seen are `{25, 20, 18}`; a `3`-element Min-Heap storing top 3 keeps the 3rd largest (`18`) directly at `root`!"
      },
      {
        id: "ds-s16-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Priority Queue Variants",
        syllabusTopic: "Min-Heap, Max-Heap & Binary Heap Bounds",
        question: "Which heap facts are TRUE?",
        options: [
          "A Min-Heap's root holds the global minimum element in `O(1)` time",
          "Both Max-Heap and Min-Heap are simultaneously realized cleanly in a Min-Max Heap (`even depth = min`, `odd depth = max`) supporting `O(log n)` `extractMin` and `extractMax`",
          "Finding the `2nd` largest key in an `n`-element Max-Heap takes `O(1)` (check the max of `root->left` and `root->right`)",
          "In a Max-Heap, the largest leaf is always the 2nd largest element in the entire heap"
        ],
        answer: [0, 1, 2],
        explanation: "The 2nd largest element is always one of root's `<= 2` children (`O(1)`), NOT necessarily a leaf!"
      },
      {
        id: "ds-s16-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Third Largest in Max-Heap",
        syllabusTopic: "Candidate Depth Inspection",
        question: "Which nodes in an `n >= 7`-element Binary Max-Heap can possibly hold the **3rd largest** element (assuming distinct keys)?",
        options: [
          "Only depth-1 children (`2` candidates)",
          "Depth-1 children AND Depth-2 grandchildren of root (`2 + 4 = 6` candidates max -> still `O(1)`!)",
          "Only leaves at bottom level",
          "Any of the `n - 1` non-root elements"
        ],
        answer: 1,
        explanation: "The 3rd largest could sit at the other depth-1 child OR under the 2nd-largest depth-1 child (depth 2) — checking depths `1..2` (`<= 6` nodes) finds it in `O(1)`!"
      },
      {
        id: "ds-s16-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Distinct Min-Heaps Size 5",
        syllabusTopic: "Subtree Recurrence N=5",
        question: "How many **distinct** binary Min-Heaps can be formed using the 5 distinct integers `{1, 2, 3, 4, 5}`?",
        answer: 8,
        explanation: "In a 5-node complete tree, root = `1`, left subtree has `3` nodes (`T(3) = 2`), right subtree has `1` node (`T(1) = 1`). Ways = `C(4, 3) * 2 * 1 = 8`."
      },
      {
        id: "ds-s16-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Check Heap Valid Recursively",
        syllabusTopic: "Subtree Completeness + Order",
        question: "Testing whether a linked `Node {val, left, right}` binary tree (NOT an array!) is a valid Binary Max-Heap requires verifying BOTH:",
        options: [
          "`node->val >= children` only",
          "Completeness (`every node index < totalNodes` in 0-indexed traversal) AND `node->val >= child->val` everywhere (`O(n)` total)",
          "Inorder traversal is descending",
          "`BF` between `-1` and `+1`"
        ],
        answer: 1,
        explanation: "A tree obeying `parent >= child` fails heap validity if it has structural gaps (violating completeness); indexing nodes `0, 2i+1, 2i+2 < n` checks both in `O(n)`!"
      },
      {
        id: "ds-s16-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Max-Heapify Percolate Down Comparisons",
        syllabusTopic: "Worst-Case Compares in heapify",
        question: "In a `1`-indexed Max-Heap of height `5` (`63` nodes), calling `maxHeapify(1)` when the root must sink all the way to depth `5` performs AT MOST how many key comparisons (each non-leaf level compares `left vs right` + `largerChild vs parent`)?",
        answer: 10,
        explanation: "At each of the `5` levels descending from root `0` to `5`, 2 comparisons pick the max child and test against parent -> `2 * 5 = 10` comparisons!"
      },
      {
        id: "ds-s16-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE BuildHeap Ascending vs Descending",
        syllabusTopic: "Already Max-Heap Input",
        question: "How many total **swaps** does `BuildMaxHeap` perform if the input array is ALREADY sorted in strictly **descending** order `[100, 90, 80, ..., 10]`?",
        options: ["0 swaps (`O(n)` comparisons still occur checking children)", "O(n) swaps", "O(n log n) swaps", "O(n^2) swaps"],
        answer: 0,
        explanation: "Every `A[i]` already dominates `A[2i]` and `A[2i+1]`, so each `maxHeapify(i)` terminates after 2 comparisons with **0** swaps!"
      },
      {
        id: "ds-s16-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K Largest Elements Complexity / Extraction",
        syllabusTopic: "Top-K From Heap",
        question: "Given a valid Max-Heap `[95, 80, 75, 40, 60, 50, 70]`, perform `extractMax()` twice cleanly. What is the NEW root (`A[0]`) after both extractions finish?",
        answer: 75,
        explanation: "1st `extractMax` pops `95`, swaps `70` down (`[80, 70, 75, 40, 60, 50]`). 2nd `extractMax` pops `80`, moves `50` to root, and swaps with `75` (`[75, 70, 50, 40, 60]`), leaving new root `75`."
      },
      {
        id: "ds-s16-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Merge Two Heaps Complexity",
        syllabusTopic: "Disjoint Binary Heaps Merge",
        question: "Given two separate Binary Max-Heaps stored as arrays of sizes `m` and `n`, what is the optimal worst-case time complexity to combine them into ONE single Binary Max-Heap?",
        options: [
          "`O(m + n)` (concatenate arrays and run bottom-up `BuildMaxHeap`)",
          "`O((m + n) log(m + n))`",
          "`O(m * n)`",
          "`O(1)`"
        ],
        answer: 0,
        explanation: "Simply append one array after the other (`O(m+n)`) and call Floyd's `O(m+n)` `BuildMaxHeap`!"
      },
      {
        id: "ds-s16-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Last Non-Leaf Index Formula",
        syllabusTopic: "0-Indexed BuildHeap Start",
        question: "When calling `BuildMaxHeap` on a `0`-indexed array of `N = 57` elements (`0..56`), what is the index `i` of the FIRST node passed to `maxHeapify(i)` (i.e., last non-leaf parent)?",
        answer: 27,
        explanation: "Last element is `56`; its parent is `floor((56 - 1) / 2) = floor(55 / 2) = 27` (`floor(N/2) - 1 = 28 - 1 = 27`)."
      },
      {
        id: "ds-s16-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Heap Sort Analysis",
        syllabusTopic: "In-Place Time/Space Properties",
        question: "Which statements accurately characterize **Heap Sort**?",
        options: [
          "Worst-case, average-case, and best-case (for distinct keys) time complexities are all `Theta(n log n)`",
          "Runs strictly in-place using `O(1)` auxiliary memory (if `heapify` is iterative)",
          "Not cache-friendly compared to Quicksort because parent-child stride `2i` jumps far across memory",
          "Requires `Theta(n)` auxiliary array like Merge Sort"
        ],
        answer: [0, 1, 2],
        explanation: "Heap Sort mutates the array in-place in `O(1)` extra space (requiring zero `O(n)` merge buffers)."
      }
    ]
  }
];
