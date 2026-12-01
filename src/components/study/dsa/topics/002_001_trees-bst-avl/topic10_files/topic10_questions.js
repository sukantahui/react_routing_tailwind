const questions = [
  {
    id: 1,
    question: "Why do production AVL Tree implementations cache `int height;` inside every `AVLNode` struct instead of computing subtree height dynamically on demand?",
    options: [
      "Caching `node->height` makes `height(node)` and `get_balance(node)` run in `O(1)` time, keeping AVL insertion and deletion strictly `O(log N)` instead of degrading to `O(N)` per operation",
      "Because C forbids recursive helper functions inside binary tree programs",
      "Because `node->height` automatically sorts duplicate keys in `O(1)` time",
      "Because `malloc()` cannot allocate structs smaller than 16 bytes"
    ],
    answer: "Caching `node->height` makes `height(node)` and `get_balance(node)` run in `O(1)` time, keeping AVL insertion and deletion strictly `O(log N)` instead of degrading to `O(N)` per operation",
    explanation: "Without caching, checking the balance factor at each ancestor requires traversing every node in its left and right subtrees, turning an `O(log N)` insert into `O(N)`."
  },
  {
    id: 2,
    question: "What is the time complexity of calling a naive recursive `recalc_height(node)` function inside `get_balance(node)` during a single AVL insertion on an N-node tree?",
    options: [
      "`O(N)` per insertion, because summing subtree traversals along the ancestor path back to the root visits `1 + 3 + ... + N = O(N)` nodes",
      "`O(1)` amortized time",
      "`O(log log N)` time",
      "`O(1)` worst-case time because recursion stops at leaves"
    ],
    answer: "`O(N)` per insertion, because summing subtree traversals along the ancestor path back to the root visits `1 + 3 + ... + N = O(N)` nodes",
    explanation: "At depth `k` from the root, `recalc_height(node)` visits `N / 2^k` nodes; summing the geometric series from leaf to root yields `O(N)` work per insert."
  },
  {
    id: 3,
    question: "If you insert `N` keys sequentially into an AVL tree using naive recursive `recalc_height()` instead of a cached `node->height` field, what does the total build time degrade to?",
    options: [
      "`O(N^2)` quadratic time instead of `O(N log N)`",
      "`O(N)` linear time",
      "`O(log N)` logarithmic time",
      "`O(N log N)` with a 2x constant factor"
    ],
    answer: "`O(N^2)` quadratic time instead of `O(N log N)`",
    explanation: "When each of the `N` insertions costs `O(k)` work for the current tree size `k`, the total sum `1 + 2 + ... + N` explodes to `O(N^2)`."
  },
  {
    id: 4,
    question: "In `right_rotate(AVLNode *y)` (where `x = y->left` becomes the new subtree root and `y` becomes `x->right`), in what exact order MUST `height` be updated?",
    options: [
      "Update `y->height` FIRST, then update `x->height` SECOND",
      "Update `x->height` FIRST, then update `y->height` SECOND",
      "Only update `x->height` because `y->height` never changes",
      "Neither needs updating because rotations preserve total node count"
    ],
    answer: "Update `y->height` FIRST, then update `x->height` SECOND",
    explanation: "After `x->right = y`, `y` is a child of `x`. Since `x->height = 1 + max(height(x->left), height(y))`, `y->height` must already reflect its new children (`T2` and `T3`) before `x->height` is computed."
  },
  {
    id: 5,
    question: "What happens if a programmer accidentally updates `x->height` BEFORE `y->height` inside `right_rotate(AVLNode *y)`?",
    options: [
      "`x->height` reads the stale pre-rotation `y->height`, silently corrupting Balance Factors along the ancestor chain",
      "The C compiler refuses to compile with a syntax error",
      "The tree automatically converts into a Min-Heap",
      "No harm occurs because `x->height` and `y->height` are always equal"
    ],
    answer: "`x->height` reads the stale pre-rotation `y->height`, silently corrupting Balance Factors along the ancestor chain",
    explanation: "Because `y` was previously the parent, its old `y->height` is typically larger than its post-rotation height; reading that stale value poisons `x->height` and all ancestors above `x`."
  },
  {
    id: 6,
    question: "In `left_rotate(AVLNode *x)` (where `y = x->right` rises above `x` so `y->left = x`), which node's height must be recalculated first?",
    options: [
      "`x->height` first (the new child), then `y->height` (the new parent)",
      "`y->height` first, then `x->height`",
      "Only `T2->height` needs recalculation",
      "`x->height` stays unchanged while `y->height` decreases by 2"
    ],
    answer: "`x->height` first (the new child), then `y->height` (the new parent)",
    explanation: "After `left_rotate`, `x` is the left child of `y`, so `y->height` depends directly on the updated `x->height`."
  },
  {
    id: 7,
    question: "Which pair of `AVLNode` field orders minimizes struct padding on a standard 64-bit LP64 Linux/macOS system (4-byte `int`, 8-byte pointers)?",
    options: [
      "`struct AVLNode { int key; int height; struct AVLNode *left; struct AVLNode *right; };` (24 bytes, zero padding)",
      "`struct AVLNode { int key; struct AVLNode *left; struct AVLNode *right; int height; };` (24 bytes, zero padding)",
      "`struct AVLNode { struct AVLNode *left; int key; struct AVLNode *right; int height; };` (24 bytes, zero padding)",
      "All struct field orders occupy exactly 16 bytes on 64-bit systems"
    ],
    answer: "`struct AVLNode { int key; int height; struct AVLNode *left; struct AVLNode *right; };` (24 bytes, zero padding)",
    explanation: "Keeping the two 4-byte `int` fields (`key` and `height`) contiguous lets them share one 8-byte aligned word (4+4+8+8 = 24 bytes). Splitting them around pointers inserts 4 bytes of padding after each `int`, inflating the struct to 32 bytes!"
  },
  {
    id: 8,
    question: "In `answer21.c` and `answer22.c`, `create_avl_node()` initializes `node->height = 1` and `height(NULL)` returns `0`. If a teammate instead uses `height(NULL) = -1` and `leaf->height = 0`, what happens to the Balance Factor `height(left) - height(right)`?",
    options: [
      "Both conventions give the exact same Balance Factor `{-1, 0, +1}`, as long as you never mix `0` and `-1` in the same tree",
      "The `-1` convention reverses the sign of every Balance Factor",
      "The `-1` convention doubles the number of rotations",
      "The `0` convention cannot detect RR imbalances"
    ],
    answer: "Both conventions give the exact same Balance Factor `{-1, 0, +1}`, as long as you never mix `0` and `-1` in the same tree",
    explanation: "Adding a constant `+1` offset to both `height(left)` and `height(right)` cancels out when subtracting `height(left) - height(right)`, so BF is identical provided the convention is consistent everywhere."
  },
  {
    id: 9,
    question: "What bug occurs if `create_avl_node()` sets `height = 0` for a new leaf while `height(NULL)` ALSO returns `0`?",
    options: [
      "A single child and `NULL` both report height `0`, making `1 + max(0, 0) = 1` wrong at the parent and breaking Balance Factor detection for height-2 subtrees",
      "It saves 4 bytes of heap memory per node",
      "It automatically enables O(1) Morris traversal",
      "The tree becomes a valid Red-Black tree"
    ],
    answer: "A single child and `NULL` both report height `0`, making `1 + max(0, 0) = 1` wrong at the parent and breaking Balance Factor detection for height-2 subtrees",
    explanation: "If a leaf has height `0`, then `NULL` MUST return `-1` so `1 + max(-1, -1) = 0`. If `NULL` returns `0`, then a leaf MUST start at `1`."
  },
  {
    id: 10,
    question: "Why does `insert_avl()` perform AT MOST ONE single rotation (LL/RR) or ONE double rotation (LR/RL) per insertion, whereas `delete_avl()` may perform up to `O(log N)` rotations?",
    options: [
      "An insertion increases subtree height by at most 1, so the first rotation restores the subtree's original height; a deletion can shrink a subtree's height even after a rotation, propagating imbalance up to the root",
      "Deletion never updates `node->height`",
      "Insertion always puts new keys at the root",
      "Rotations during insertion are always O(N)"
    ],
    answer: "An insertion increases subtree height by at most 1, so the first rotation restores the subtree's original height; a deletion can shrink a subtree's height even after a rotation, propagating imbalance up to the root",
    explanation: "After fixing the lowest unbalanced ancestor on insert, its height returns to its pre-insert value so no higher ancestor's BF changes. On delete, fixing a node can reduce its height by 1, forcing higher ancestors to rebalance too."
  },
  {
    id: 11,
    question: "In an LR double rotation (`bf > 1 && key > node->left->key`), what two rotations execute and in which order?",
    options: [
      "`node->left = left_rotate(node->left);` followed by `return right_rotate(node);`",
      "`node->right = right_rotate(node->right);` followed by `return left_rotate(node);`",
      "`right_rotate(node)` followed by `left_rotate(node)`",
      "Two consecutive `left_rotate(node)` calls"
    ],
    answer: "`node->left = left_rotate(node->left);` followed by `return right_rotate(node);`",
    explanation: "Rotating the left child left straightens the zig-zag into an LL chain, and rotating the imbalanced ancestor right restores balance—updating all three involved nodes' cached heights along the way."
  },
  {
    id: 12,
    question: "If an ultra-compact AVL implementation wants to eliminate the 4-byte `int height` field completely while still avoiding `O(N)` height recalculation, what can each node store instead?",
    options: [
      "A 2-bit Balance Factor `bf` in `{-1, 0, +1}` (e.g., in a `signed char` or aligned pointer low bits) updated via case analysis during insertion/deletion",
      "The total number of leaves in the entire program",
      "A pointer to the `main()` stack frame",
      "An unsorted linked list of ancestor keys"
    ],
    answer: "A 2-bit Balance Factor `bf` in `{-1, 0, +1}` (e.g., in a `signed char` or aligned pointer low bits) updated via case analysis during insertion/deletion",
    explanation: "Because AVL balance factors only ever take values `-1, 0, +1` (plus temporary `+-2` before rotation), 2 bits suffice—though storing `int height` is far simpler and less bug-prone in C."
  },
  {
    id: 13,
    question: "What is the tight mathematical upper bound on the height `h` of an AVL tree containing `N` nodes?",
    options: [
      "`h < 1.44 * log2(N + 2) - 0.328` (strictly `O(log N)`)",
      "`h <= N` (linear in `N`)",
      "`h = sqrt(N)`",
      "`h <= 2^N`"
    ],
    answer: "`h < 1.44 * log2(N + 2) - 0.328` (strictly `O(log N)`)",
    explanation: "Because the minimum number of nodes in an AVL tree of height `h` grows like Fibonacci numbers `N(h) = N(h-1) + N(h-2) + 1`, height is bounded by `~1.44 log2(N)`."
  },
  {
    id: 14,
    question: "In Project 15 (`check_balance` — checking if an arbitrary Binary Tree is height-balanced in `O(N)` time), why does a bottom-up postorder helper return `-1` instead of calling `get_height()` at every node?",
    options: [
      "Returning `-1` bubbles an imbalance signal upward in a single `O(N)` postorder pass, whereas calling `get_height()` top-down at every node takes `O(N^2)` on skewed trees",
      "Returning `-1` frees all unbalanced nodes automatically",
      "Because `get_height()` cannot measure right subtrees",
      "Because `-1` means the tree is a complete binary tree"
    ],
    answer: "Returning `-1` bubbles an imbalance signal upward in a single `O(N)` postorder pass, whereas calling `get_height()` top-down at every node takes `O(N^2)` on skewed trees",
    explanation: "Bottom-up postorder computes height and checks `|lh - rh| <= 1` in the same recursion frame, visiting each node only once."
  },
  {
    id: 15,
    question: "In `insert_avl(node, key)`, what happens if `key == node->key` (a duplicate key) is encountered?",
    options: [
      "It returns `node` immediately without allocating a new node or triggering rotations",
      "It inserts the duplicate into `node->left` and corrupts `node->height`",
      "It triggers a Double LR rotation",
      "It frees `node` and returns `NULL`"
    ],
    answer: "It returns `node` immediately without allocating a new node or triggering rotations",
    explanation: "Standard BST/AVL sets disallow duplicate keys; returning `node` directly leaves all subtree heights and balance factors untouched."
  },
  {
    id: 16,
    question: "In `answer22.c` (AVL Deletion), after deleting a leaf or 1-child node when `root` becomes `NULL`, what guard MUST appear before `root->height = 1 + max(...)`?",
    options: [
      "`if (!root) return root;` so we never dereference `NULL` when computing `root->height`",
      "`free(root);` a second time",
      "`root->height = -999;`",
      "`left_rotate(root);`"
    ],
    answer: "`if (!root) return root;` so we never dereference `NULL` when computing `root->height`",
    explanation: "When a leaf is deleted, `root` becomes `NULL`. Checking `if (!root) return root;` immediately prevents a `SIGSEGV` when updating `root->height`."
  },
  {
    id: 17,
    question: "In `answer22.c`, why should `delete_avl()` ALSO compute `get_balance(root)` and apply LL/RR/LR/RL rotations right after updating `root->height`?",
    options: [
      "Updating `root->height` alone does not restore `|BF| <= 1`; removing a node can shrink one subtree by 1 and violate the AVL invariant at ancestors",
      "Because `delete_avl()` only deletes from the left subtree",
      "Because `height` is ignored during searches",
      "To convert the tree into a threaded binary tree"
    ],
    answer: "Updating `root->height` alone does not restore `|BF| <= 1`; removing a node can shrink one subtree by 1 and violate the AVL invariant at ancestors",
    explanation: "Deleting from the shorter subtree can raise `|BF|` to `2`. Re-balancing with `left_rotate` / `right_rotate` based on child balance factors (`get_balance(root->left) >= 0`, etc.) restores `O(log N)` height."
  },
  {
    id: 18,
    question: "During AVL deletion, when `get_balance(root) > 1` (left-heavy) and `get_balance(root->left) == 0`, which rotation case applies?",
    options: [
      "LL Case (`right_rotate(root)`), because `get_balance(root->left) >= 0` uses a single right rotation",
      "LR Case (`left_rotate` on left child, then `right_rotate` on root)",
      "RR Case (`left_rotate(root)`)",
      "No rotation is needed when the child's BF is `0`"
    ],
    answer: "LL Case (`right_rotate(root)`), because `get_balance(root->left) >= 0` uses a single right rotation",
    explanation: "Notice the critical `>= 0` (not `> 0`) condition in AVL deletion: when the left child has `BF == 0`, a single `right_rotate(root)` reduces height cleanly and leaves the tree balanced."
  },
  {
    id: 19,
    question: "In Project 10 (Validate BST), why is simply checking `node->left->data < node->data && node->data < node->right->data` at every node INCORRECT?",
    options: [
      "It fails to detect a deeper descendant violating an ancestor's bound (e.g., `25` placed in the right subtree of `15` when both sit inside the left subtree of `20`)",
      "It runs in `O(N^2)` time",
      "It fails when the root has two children",
      "It requires `node->height` to be cached"
    ],
    answer: "It fails to detect a deeper descendant violating an ancestor's bound (e.g., `25` placed in the right subtree of `15` when both sit inside the left subtree of `20`)",
    explanation: "Every node must lie strictly within the global `(min_val, max_val)` range inherited from all ancestors above it."
  },
  {
    id: 20,
    question: "In Project 12 vs Project 13, why is Lowest Common Ancestor (LCA) faster in a balanced BST/AVL tree (`O(log N)`) than in a General Binary Tree (`O(N)`)?",
    options: [
      "Key ordering lets a BST/AVL tree take a single downward path to the split point (`p < root->key && q > root->key`), whereas a general binary tree must search both left and right subtrees",
      "A general binary tree has no root pointer",
      "BST LCA uses a BFS queue of size `N`",
      "AVL rotations automatically merge `p` and `q` into one node"
    ],
    answer: "Key ordering lets a BST/AVL tree take a single downward path to the split point (`p < root->key && q > root->key`), whereas a general binary tree must search both left and right subtrees",
    explanation: "In an AVL/BST, you never backtrack or explore the other branch once you know both targets lie on the same side."
  },
  {
    id: 21,
    question: "In Project 25 (Morris Inorder Traversal), how does it achieve `O(1)` auxiliary space without recursion or an explicit stack?",
    options: [
      "It temporarily threads the rightmost node of each left subtree (`pred->right = curr`) to return back up after visiting the left subtree, then restores `pred->right = NULL`",
      "It stores all `N` keys in a global static array",
      "It overwrites `node->height` with parent addresses",
      "It deletes each node as soon as it is printed"
    ],
    answer: "It temporarily threads the rightmost node of each left subtree (`pred->right = curr`) to return back up after visiting the left subtree, then restores `pred->right = NULL`",
    explanation: "Every edge is traversed at most 3 times (`O(N)` time), and because threads reuse existing `NULL` right pointers, extra space is strictly `O(1)`."
  },
  {
    id: 22,
    question: "What happens if you pass a binary tree with `100,000` sorted ascending integers (`1, 2, ..., 100000`) into an un-balanced BST vs an AVL Tree with cached `node->height`?",
    options: [
      "Unbalanced BST degenerates into a height-100,000 linked chain risking stack overflow and `O(N)` search; AVL keeps height `<= 17` and `O(log N)` search",
      "Both trees stay at height `17` automatically",
      "AVL refuses sorted input",
      "Unbalanced BST uses less time per lookup than AVL"
    ],
    answer: "Unbalanced BST degenerates into a height-100,000 linked chain risking stack overflow and `O(N)` search; AVL keeps height `<= 17` and `O(log N)` search",
    explanation: "Sorted insertion is the worst case for a plain BST (`h = N`), whereas AVL RR-rotations keep height strictly logarithmic (`1.44 * log2(100002) < 24`, typically ~17)."
  },
  {
    id: 23,
    question: "When freeing an entire AVL tree in C via `free_avl_tree(AVLNode **root_ref)`, which traversal order MUST be used?",
    options: [
      "Postorder (`left`, then `right`, then `free(*root_ref)` and `*root_ref = NULL`), so children are freed before the parent pointer holding them is destroyed",
      "Preorder (`free(*root_ref)` first, then recurse on `(*root_ref)->left`)",
      "Inorder (`left`, then `free(*root_ref)`, then `(*root_ref)->right`)",
      "Only `free(*root_ref)` is needed because `free()` recursively frees child pointers"
    ],
    answer: "Postorder (`left`, then `right`, then `free(*root_ref)` and `*root_ref = NULL`), so children are freed before the parent pointer holding them is destroyed",
    explanation: "Freeing the parent before reading its `left` or `right` pointers is a Use-After-Free bug. Postorder guarantees children are deallocated before the parent."
  },
  {
    id: 24,
    question: "In the Barrackpore Lab benchmark (`ClassroomLabDialogueSukantaSirDemo.c`), as `N` grows from `15` to `2,047` sorted insertions, what happens to the ratio `(Naive Height Visits) / (Cached Height Reads)`?",
    options: [
      "It grows rapidly (`2.0x` at `N=15` -> `51.4x` at `N=1023` -> `93.3x` at `N=2047`) because `O(N^2)` outgrows `O(N log N)` linearly with `N / log N`",
      "It stays constant at `2.0x` for all `N`",
      "It shrinks toward `1.0x` as `N` grows larger",
      "Cached reads become slower than naive visits past `N=1000`"
    ],
    answer: "It grows rapidly (`2.0x` at `N=15` -> `51.4x` at `N=1023` -> `93.3x` at `N=2047`) because `O(N^2)` outgrows `O(N log N)` linearly with `N / log N`",
    explanation: "Dividing `O(N^2)` by `O(N log N)` gives `O(N / log N)` slowdown—every doubling of `N` nearly doubles how much slower naive recalculation runs."
  },
  {
    id: 25,
    question: "What is the key engineering takeaway from Sukanta Sir's Barrackpore Lab on AVL Height Tracking?",
    options: [
      "Storing `int height` inside each `AVLNode` is a classic space-time tradeoff: 4 bytes of per-node state unlocks `O(1)` balance checks, provided rotations always update the child's height before the parent's",
      "Never store extra fields in tree structs; always recompute height recursively from leaves",
      "Skip `NULL` checks on `node->left` and `node->right` to keep `get_balance()` fast",
      "Only update `root->height` at the very top of the tree after all insertions finish"
    ],
    answer: "Storing `int height` inside each `AVLNode` is a classic space-time tradeoff: 4 bytes of per-node state unlocks `O(1)` balance checks, provided rotations always update the child's height before the parent's",
    explanation: "Caching `height` locally, keeping `NULL` conventions consistent, updating child before parent on rotation, and freeing postorder are the four pillars of industrial AVL trees in C."
  },
  {
    id: 26,
    question: "In the C macro `#define MAX(a, b) ((a) > (b) ? (a) : (b))`, why can writing `MAX(height(n->left), height(n->right))` cause DOUBLE evaluation bugs if passed an expression with side effects (or extra calls to `height`)?",
    options: [
      "The C preprocessor substitutes arguments textually twice, evaluating the winning expression twice; an `static inline int max_int(int a, int b)` helper evaluates arguments strictly once",
      "Macros cannot return integers in C99",
      "`>` triggers a segmentation fault inside `#define`",
      "Macros always allocate heap memory on each call"
    ],
    answer: "The C preprocessor substitutes arguments textually twice, evaluating the winning expression twice; an `static inline int max_int(int a, int b)` helper evaluates arguments strictly once",
    explanation: "Even for pure functions `height(x)`, macro expansion calls the winning side twice (compounding dramatically if ever paired with a recursive `height`), whereas `static inline int max_int(int a, int b)` is type-safe and evaluates once."
  },
  {
    id: 27,
    question: "In Project 20 (`sortedArrayToAVL`), given a sorted array `arr[0..N-1]`, how can you build a valid minimal-height AVL tree in O(N) time WITHOUT performing ANY rotations?",
    options: [
      "Pick `mid = (low + high) / 2` as root recursively for left `[low..mid-1]` and right `[mid+1..high]`, setting `node->height = 1 + max(h(left), h(right))` bottom-up",
      "Insert `arr[0]` to `arr[N-1]` linearly so AVL does N rotations",
      "Shuffle the array randomly before calling `insert_avl`",
      "Build a linked list and call `right_rotate` once at the end"
    ],
    answer: "Pick `mid = (low + high) / 2` as root recursively for left `[low..mid-1]` and right `[mid+1..high]`, setting `node->height = 1 + max(h(left), h(right))` bottom-up",
    explanation: "Halving at `mid` guarantees the left and right subtree sizes differ by at most 1 everywhere, which guarantees `|BF| <= 1` at every node in O(N) total time with zero rotations."
  },
  {
    id: 28,
    question: "Suppose after deleting a node in `answer22.c`, `get_balance(root) < -1` (right-heavy). How do you choose between RR Single Left Rotation and RL Double Rotation?",
    options: [
      "If `get_balance(root->right) <= 0` perform RR (Single Left Rotation); if `get_balance(root->right) > 0` perform RL (Right Rotate child, then Left Rotate root)",
      "Always perform LL rotation whenever `get_balance(root) < -1`",
      "If `get_balance(root->right) < 0` perform RL; otherwise perform LR",
      "Wait until the next insertion to rebalance"
    ],
    answer: "If `get_balance(root->right) <= 0` perform RR (Single Left Rotation); if `get_balance(root->right) > 0` perform RL (Right Rotate child, then Left Rotate root)",
    explanation: "The `== 0` tie goes to the single rotation (RR when right-heavy, LL when left-heavy) because a single rotation cleanly restores `|BF| <= 1` with half the pointer swaps."
  },
  {
    id: 29,
    question: "In Project 17 (k-th Smallest Element in a BST), how do you find the k-th smallest key in O(k + h) average time using standard Inorder traversal (or O(h) with order-statistic augmentation)?",
    options: [
      "Perform iterative/recursive Inorder traversal with a counter decremented on each visit until reaching 0 (early exit without visiting all N nodes)",
      "Perform Postorder traversal and sort an auxiliary array",
      "Always check `root->left->data` K times",
      "Compute level-order BFS and take the K-th queued element"
    ],
    answer: "Perform iterative/recursive Inorder traversal with a counter decremented on each visit until reaching 0 (early exit without visiting all N nodes)",
    explanation: "Standard Inorder visits keys in ascending sorted order, so stopping at the K-th visit avoids touching the remaining `N - K` nodes; caching `leftSubtreeSize` inside nodes drops it further to O(h)."
  },
  {
    id: 30,
    question: "When checking `malloc` return values in `create_avl_node(int key)` in production C lab code, what should happen if `malloc` returns `NULL`?",
    options: [
      "Guard with `if (!node)` (log to `stderr` and handle/exit cleanly) before dereferencing `node->key = key` to avoid an immediate NULL-pointer dereference crash",
      "Proceed directly to set `node->height = 1` because `calloc` fixes it",
      "Ignore NULL because AVL trees never run out of memory",
      "Cast `malloc` result to `(void)` without assigning"
    ],
    answer: "Guard with `if (!node)` (log to `stderr` and handle/exit cleanly) before dereferencing `node->key = key` to avoid an immediate NULL-pointer dereference crash",
    explanation: "Checking heap allocation failure before writing struct fields is fundamental defensive C programming across all 25 practical lab projects."
  }
];

export default questions;
