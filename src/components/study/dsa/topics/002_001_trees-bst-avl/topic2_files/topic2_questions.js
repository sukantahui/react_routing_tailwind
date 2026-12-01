const questions = [
  {
    id: 1,
    level: "basic",
    question: "What is the exact global ordering invariant that defines a Binary Search Tree (BST)?",
    shortAnswer: "For EVERY node N, every key in N's entire left subtree is strictly smaller than N.key, and every key in N's entire right subtree is strictly larger than N.key.",
    explanation: "Notice the word 'entire'. Comparing N only against its direct left and right children is a common mistake that fails when a grandchild crosses an ancestor's boundary.",
    hint: "Think about descendants 2 or 3 levels deep inside the left subtree — must they all stay smaller than the root?"
  },
  {
    id: 2,
    level: "moderate",
    question: "Why is checking ONLY `node->left->data < node->data && node->right->data > node->data` at every node WRONG for validating a BST?",
    shortAnswer: "It misses multi-level boundary violations — for example, a right child of the left child (like 60 under 30 under Root 50) can be > 30 locally while violating < 50 globally!",
    explanation: "In tree [Root=50, Left=30, Right=70, 30->right=60], node 30 satisfies 20 < 30 < 60 locally. However, 60 sits in Root 50's LEFT subtree even though 60 > 50! Searching for 60 starting at 50 goes right to 70 and FAILS to find 60.",
    hint: "Trace Search(60) from Root 50: 60 > 50 goes RIGHT, missing 60 hidden on the left!",
    codeExample: "bool isValid(BSTNode* r, long minB, long maxB) {\n  if (!r) return true;\n  if (r->data <= minB || r->data >= maxB) return false;\n  return isValid(r->left, minB, r->data) && isValid(r->right, r->data, maxB);\n}"
  },
  {
    id: 3,
    level: "basic",
    question: "Which tree traversal ALWAYS yields the elements of a valid BST in strictly sorted ascending order?",
    shortAnswer: "Inorder Traversal (Left -> Root -> Right).",
    explanation: "Because every left key is less than Root and every right key is greater than Root recursively, visiting Left, printing Root, and visiting Right emits keys from smallest to largest in O(N) time.",
    hint: "In BSTs: Left < Root < Right matches Left -> Root -> Right!"
  },
  {
    id: 4,
    level: "basic",
    question: "What is the height and time complexity of a Worst-Case Skewed BST with N nodes?",
    shortAnswer: "Height = N (using node count) or N - 1 (edges), causing Search/Insert/Delete to degrade to O(N) linear time.",
    explanation: "When sorted values like [10, 20, 30, 40, 50] are inserted in sequence into an unbalanced BST, every new node attaches to the right pointer, forming a singly linked list of length N.",
    hint: "What shape does inserting 1, 2, 3, 4, 5 in order create?"
  },
  {
    id: 5,
    level: "moderate",
    question: "If you trace Inorder Traversal of a Binary Tree and get [10, 20, 45, 40, 50], is that tree a valid BST?",
    shortAnswer: "NO! Because 40 appears AFTER 45, violating strictly ascending order.",
    explanation: "A tree is a valid BST with unique keys if and only if its Inorder sequence is strictly increasing. Notice 45 > 40 proves a node is misplaced.",
    hint: "Check whether 10 < 20 < 45 < 40 < 50 holds."
  },
  {
    id: 6,
    level: "basic",
    question: "What is the minimum and maximum height possible for a valid BST containing 15 nodes (using 1-based level count)?",
    shortAnswer: "Minimum height = 4 levels (perfectly balanced: 2^4 - 1 = 15 nodes); Maximum height = 15 levels (skewed chain).",
    explanation: "A binary tree of height h holds at most 2^h - 1 nodes. For N = 15, floor(log2(15)) + 1 = 4 levels minimum, and a skewed chain stretches to 15 levels.",
    hint: "1 + 2 + 4 + 8 = 15."
  },
  {
    id: 7,
    level: "moderate",
    question: "Using the [Min, Max] pen-and-paper window method, if node 40 has window (20, 50), what are the exact windows passed to 40->left and 40->right?",
    shortAnswer: "40->left gets (20, 40), and 40->right gets (40, 50).",
    explanation: "Moving left keeps the inherited lower bound (20) and tightens the upper bound to 40. Moving right keeps the inherited upper bound (50) and tightens the lower bound to 40.",
    hint: "Left step tightens the ceiling (max); Right step tightens the floor (min)."
  },
  {
    id: 8,
    level: "basic",
    question: "How many bytes does a standard `struct BSTNode { int data; struct BSTNode *left, *right; };` occupy on a 64-bit system?",
    shortAnswer: "24 bytes (4 bytes for int data + 4 bytes alignment padding + 8 bytes left + 8 bytes right).",
    explanation: "Because pointers require 8-byte alignment on 64-bit architectures, the compiler inserts 4 padding bytes after the 4-byte int before placing the 8-byte `left` pointer.",
    hint: "Add pointer sizes (8 + 8) plus aligned int block (8)."
  },
  {
    id: 9,
    level: "moderate",
    question: "Why do standard textbooks state BSTs store DISTINCT keys by default?",
    shortAnswer: "Strict inequalities (`Left < Root < Right`) keep Inorder strictly increasing and prevent ambiguity on where duplicates belong.",
    explanation: "When duplicates are needed in real applications, engineers either add an `int count;` field inside `BSTNode`, store a linked list of records per key, or adopt a consistent tie-breaking rule (`<=` goes left or right) while documenting that Search must check duplicates carefully.",
    hint: "What happens to `[Min, Max]` strict inequality if two identical keys appear?"
  },
  {
    id: 10,
    level: "advanced",
    question: "Can two DIFFERENT BST tree structures produce the EXACT SAME Inorder traversal?",
    shortAnswer: "YES! Inserting [20, 10, 30] vs [10, 20, 30] produce totally different BST shapes, yet both have Inorder [10, 20, 30].",
    explanation: "Inorder alone does NOT uniquely determine a BST's shape (though Preorder + Inorder DOES, and in a BST Preorder alone ALSO uniquely determines the BST!).",
    hint: "Think about inserting keys in sorted order vs median-first order."
  },
  {
    id: 11,
    level: "moderate",
    question: "Given ONLY the Preorder traversal of a valid BST [50, 30, 20, 40, 70, 60, 80], why can you uniquely reconstruct the BST without needing Inorder?",
    shortAnswer: "Because sorting the Preorder array gives the Inorder array automatically — or you can simply insert the Preorder elements left-to-right into an empty BST!",
    explanation: "Unlike general binary trees where Preorder alone is ambiguous, BST ordering pins down which values belong to the left (< root) and right (> root) subtrees.",
    hint: "First element of Preorder is always the Root!"
  },
  {
    id: 12,
    level: "basic",
    question: "In a Binary Search Tree, can you retrieve keys in DESCENDING (largest-to-smallest) order in O(N) time without sorting?",
    shortAnswer: "YES — run Reverse Inorder Traversal (Right -> Root -> Left)!",
    explanation: "Just as Left -> Root -> Right walks from smallest to largest, visiting Right subtree first, then Root, then Left subtree outputs keys in descending order.",
    hint: "Swap the left and right calls inside `inorder()`."
  },
  {
    id: 13,
    level: "moderate",
    question: "How is BST structural balance restored in production databases/kernels when insertion order causes skewness?",
    shortAnswer: "Using Self-Balancing BSTs like AVL Trees (strict height difference <= 1) or Red-Black Trees (color-balanced, faster inserts).",
    explanation: "Standard BSTs have no automatic rebalancing mechanism, so sorted inserts turn them into O(N) chains. Self-balancing variants guarantee O(log N) height regardless of input order.",
    hint: "Look ahead to AVL Self-Balancing Trees in Topic 3!"
  },
  {
    id: 14,
    level: "basic",
    question: "Compare BST vs Sorted Array for dynamic workloads with frequent insertions and deletions:",
    shortAnswer: "Sorted Array needs O(N) element shifting on insert/delete; a balanced BST supports O(log N) search, insert, and delete without shifting memory.",
    explanation: "Both give O(log N) search, and Sorted Array uses less memory (no 16 bytes of pointers per item), but arrays pay O(N) contiguous memmove() cost whenever elements are added/removed in the middle.",
    hint: "What happens when you insert a number at index 0 of a sorted array of 1,000,000 items?"
  },
  {
    id: 15,
    level: "moderate",
    question: "Which single line inside `isValidBSTHelper` causes a bug if you pass `INT_MIN` and `INT_MAX` and the tree legitimately contains `INT_MAX`?",
    shortAnswer: "Strict inequality `r->data >= INT_MAX` rejects valid nodes holding `INT_MAX`! Using `LONG_MIN`/`LONG_MAX` (or `BSTNode*` min/max pointers) fixes the boundary bug.",
    explanation: "In 32-bit C `int`, `INT_MAX` is valid node data. Widening the guard bounds to `long` (`LONG_MIN`, `LONG_MAX`) or tracking `prev` pointer during Inorder avoids overflowing integer limits.",
    hint: "Use 64-bit `long` sentinels when keys are 32-bit `int`."
  },
  {
    id: 16,
    level: "basic",
    question: "If a Binary Search Tree contains N = 1,023 nodes and is perfectly balanced (complete), what is the exact number of comparisons in the worst case to search for a key?",
    shortAnswer: "At most 10 comparisons (since height levels = log2(1023 + 1) = 10).",
    explanation: "Each level eliminates roughly half of the remaining keys. A 10-level full binary tree holds 2^10 - 1 = 1,023 nodes, so root-to-leaf descent inspects at most 10 nodes.",
    hint: "Use 2^h - 1 = 1023 to find the number of levels h."
  },
  {
    id: 17,
    level: "moderate",
    question: "How many structurally distinct Binary Search Trees can be formed using 3 distinct keys {10, 20, 30}?",
    shortAnswer: "5 distinct BSTs (the 3rd Catalan number C_3 = (1 / 4) * C(6, 3) = 5).",
    explanation: "In general, the number of structurally different BSTs with N distinct keys is the N-th Catalan number: C_N = (2N)! / ((N + 1)! * N!). For N = 3: two trees rooted at 10, one balanced tree rooted at 20, and two trees rooted at 30.",
    hint: "Apply the Catalan formula C_n for n = 3."
  },
  {
    id: 18,
    level: "moderate",
    question: "In an N-node Binary Search Tree, what is the MAXIMUM number of leaves possible, and what is the MINIMUM number of leaves possible?",
    shortAnswer: "Minimum leaves = 1 (in a completely skewed chain); Maximum leaves = ceil(N / 2) = floor((N + 1) / 2) (in a full/complete tree).",
    explanation: "A single root-to-tail skewed chain has just 1 leaf at the bottom. Conversely, in a full binary tree with L leaves and L - 1 internal nodes (N = 2L - 1), slightly over half the nodes are leaves.",
    hint: "Compare a straight chain vs a complete binary tree."
  },
  {
    id: 19,
    level: "moderate",
    question: "Given ANY valid BST, if you traverse it in Postorder [15, 35, 25, 65, 85, 75, 50], how can you reconstruct the BST uniquely without Inorder?",
    shortAnswer: "The last element (50) is the root; all preceding keys < 50 ([15, 35, 25]) form the left subtree and keys > 50 ([65, 85, 75]) form the right subtree, solved recursively.",
    explanation: "Just like Preorder reconstructs top-down from index 0, Postorder reconstructs from right-to-left (Root -> Right -> Left) using `(min, max)` bounds in O(N) time.",
    hint: "In Postorder (Left, Right, Root), the root is always the LAST value!"
  },
  {
    id: 20,
    level: "advanced",
    question: "How can you validate whether a binary tree is a valid BST using ONLY Inorder Traversal and O(h) stack space (NO `(min, max)` bounds)?",
    shortAnswer: "Maintain a `static` or reference `prev` pointer (`BSTNode **prev`) and verify that at every visited node `(*prev)->data < curr->data`, failing immediately otherwise.",
    explanation: "Since Inorder traversal of a valid BST produces a strictly increasing sequence, checking each adjacent pair during the traversal catches any global ordering violation in O(N) time.",
    hint: "Check strictly ascending order pair-by-pair against the previously visited Inorder node."
  },
  {
    id: 21,
    level: "basic",
    question: "In a Binary Search Tree, where are the smallest and second-smallest elements located? Is the smallest element ALWAYS at a leaf?",
    shortAnswer: "Keep moving `left` until `curr->left == NULL` to find the smallest key; NO, it need NOT be a leaf because it may still have a `right` child!",
    explanation: "The minimum node has `left == NULL`, so its right subtree can contain larger keys (the second-smallest key is either `minNode->parent` if `minNode->right == NULL`, or `findMin(minNode->right)`!).",
    hint: "Consider tree: Root 10 with right child 20 and left == NULL. Node 10 is minimum, yet not a leaf!"
  },
  {
    id: 22,
    level: "moderate",
    question: "What is the exact number of NULL pointers inside an N-node Binary Search Tree (using standard `left` and `right` child fields)?",
    shortAnswer: "Exactly N + 1 NULL pointers.",
    explanation: "Total child pointer slots = 2N. Exactly N - 1 nodes have an incoming parent link (every node except the root), leaving 2N - (N - 1) = N + 1 pointers equal to NULL.",
    hint: "Total pointers = 2N; non-NULL edges in any N-node tree = N - 1."
  },
  {
    id: 23,
    level: "moderate",
    question: "When converting a sorted array of N keys into a height-balanced BST, what is the optimal time complexity?",
    shortAnswer: "O(N) time (using divide-and-conquer at `mid = low + (high - low) / 2`).",
    explanation: "Picking the middle element as root recursively touches every array element once in O(1) per node, building a perfectly balanced BST in O(N) total time — faster than calling `insert()` N times (O(N log N)).",
    hint: "Middle element is root; left half is left subtree; right half is right subtree."
  },
  {
    id: 24,
    level: "advanced",
    question: "What is a 'Threaded Binary Search Tree' and what real-world problem does it solve?",
    shortAnswer: "A BST that replaces wasted NULL `right` (or `left`) pointers with pointers ('threads') to the node's Inorder Successor (or Predecessor), enabling stack-free O(1)-space Inorder traversal.",
    explanation: "Because N + 1 child pointers are normally NULL, threading reuses those pointers with 1-bit flags (`isThreaded`) so sequential iteration does not need recursion or an explicit stack.",
    hint: "Half of all pointer fields in a BST are NULL — thread them to neighbors in sorted order!"
  },
  {
    id: 25,
    level: "basic",
    question: "Which property differentiates a Binary Search Tree from a Binary Max-Heap?",
    shortAnswer: "A BST orders keys globally left < parent < right for fast O(log N) arbitrary search and sorted iteration; a Max-Heap only guarantees parent >= both children for O(1) max lookup and O(log N) priority extraction.",
    explanation: "Finding an arbitrary key or printing all keys sorted takes O(N) / O(N log N) in a Heap, whereas a balanced BST supports search, range queries, successor, and sorted scan natively.",
    hint: "Compare horizontal sibling ordering in BST vs vertical parent-child ordering in Heap."
  },
  {
    id: 26,
    level: "moderate",
    question: "Suppose two nodes in a BST are accidentally swapped, breaking the BST invariant. How do you detect and fix the two swapped nodes in O(N) time?",
    shortAnswer: "Run Inorder traversal: record the first and second inversions where `prev->data > curr->data` (either two non-adjacent drops or one adjacent pair), then swap those two nodes' `data` values.",
    explanation: "In a sorted list with two swapped items `[10, 50, 30, 40, 20, 60]`, the first wrong element is `prev` of the first drop (`50`) and the second wrong element is `curr` of the last drop (`20`).",
    hint: "Think about what happens to a sorted array when two numbers exchange positions."
  },
  {
    id: 27,
    level: "advanced",
    question: "How does an 'Order-Statistic Tree' augment a standard BST/AVL node to support `k-th smallest` and `rank(x)` in O(log N) time?",
    shortAnswer: "Each node stores `int size;` equal to `1 + size(left) + size(right)` (total nodes in its subtree), updated along insertion/deletion paths and rotations.",
    explanation: "Comparing `k` against `size(root->left) + 1` lets you step directly left or right without scanning all `k` elements via Inorder traversal.",
    hint: "Cache subtree node count inside every node, just like AVL caches `height`."
  },
  {
    id: 28,
    level: "moderate",
    question: "Why does `struct BSTNode` in C perform worse on CPU L1 cache hit rates than a contiguous sorted array or B-Tree node when scanning large ranges?",
    shortAnswer: "Each `malloc` allocates nodes at scattered heap addresses (pointer chasing), causing frequent CPU cache misses compared to contiguous memory blocks.",
    explanation: "Database engines use B+ Trees (packing hundreds of sorted keys into contiguous 4KB/16KB pages) to exploit spatial locality and minimize RAM/disk fetches.",
    hint: "Think about spatial locality vs scattered `malloc()` heap pointers."
  },
  {
    id: 29,
    level: "basic",
    question: "What is the expected (average-case) height of a BST constructed by inserting N keys in uniformly RANDOM permutation order?",
    shortAnswer: "O(log N) — specifically asymptotic average height ≈ 4.311 ln(N) ≈ 2.99 log2(N).",
    explanation: "Even without rotations, random insertion orders mimic QuickSort's random pivots and avoid degenerate O(N) chains with overwhelming probability.",
    hint: "Think of Random BST construction as isomorphic to randomized QuickSort recursion depth."
  },
  {
    id: 30,
    level: "moderate",
    question: "When checking if a BST is 'Height-Balanced' (AVL property) vs 'Valid BST' (ordering invariant), are those two independent checks?",
    shortAnswer: "Yes! A valid BST can be horribly unbalanced (a skewed chain), and a perfectly balanced binary tree can violate BST ordering! Both conditions must be verified separately.",
    explanation: "Ordering checks key values (`left < node < right`), whereas balance checks topology (`|height(left) - height(right)| <= 1`). Production verification tests both invariants.",
    hint: "Ordering = keys; Balance = shape."
  }
];

export default questions;
