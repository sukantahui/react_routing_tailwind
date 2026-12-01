const questions = [
  {
    "id": 1,
    "question": "In a rooted binary tree, what is the formal definition of the Lowest Common Ancestor (LCA) of two nodes p and q?",
    "options": [
      "The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)",
      "The node closest to the root with the smallest numerical key",
      "The midpoint node along an inorder traversal between p and q",
      "The direct parent of whichever node has smaller depth"
    ],
    "answer": "The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)",
    "explanation": "LCA is the lowest (deepest / farthest from root) node that sits on the paths from the root to both p and q, allowing a node to count as its own ancestor."
  },
  {
    "id": 2,
    "question": "What key property of a Binary Search Tree (BST) allows LCA to be computed in O(h) time instead of O(N)?",
    "options": [
      "Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both",
      "Every BST is guaranteed to be a complete binary tree",
      "BST nodes store direct pointers to their ancestors by default",
      "BSTs forbid nodes from having more than one child"
    ],
    "answer": "Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both",
    "explanation": "Because all left descendants are < root->data and all right descendants are > root->data, comparing p and q against root->data immediately eliminates an entire subtree."
  },
  {
    "id": 3,
    "question": "During BST LCA traversal at node curr, when do we know curr is the split point (LCA)?",
    "options": [
      "When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)",
      "Only when curr->left == p and curr->right == q directly",
      "Whenever curr is a leaf node",
      "Only when curr->data equals the arithmetic mean of p and q"
    ],
    "answer": "When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)",
    "explanation": "If one target is <= curr->data and the other is >= curr->data, their search paths diverge at curr (or one equals curr), making curr the deepest common ancestor."
  },
  {
    "id": 4,
    "question": "Why can the iterative BST LCA algorithm run in O(1) auxiliary space while the recursive General Binary Tree LCA needs O(h) space?",
    "options": [
      "BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack",
      "C compilers automatically convert all general binary trees into arrays",
      "Iterative BST LCA modifies node values in place to erase visited paths",
      "General Binary Tree LCA requires sorting all nodes in a hash table first"
    ],
    "answer": "BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack",
    "explanation": "In a BST, a single `curr` pointer walks down one root-to-LCA path in a `while` loop. In an unordered binary tree, recursion must backtrack after searching the left subtree to inspect the right subtree."
  },
  {
    "id": 5,
    "question": "In a BST containing root 50, left child 30 (with children 20 and 40), and right child 70, what is LCA(20, 40) and how many nodes does iterative BST LCA inspect?",
    "options": [
      "LCA is 30; it inspects 2 nodes (50 -> 30)",
      "LCA is 50; it inspects 1 node (50)",
      "LCA is 30; it inspects all 5 nodes",
      "LCA is 20; it inspects 3 nodes (50 -> 30 -> 20)"
    ],
    "answer": "LCA is 30; it inspects 2 nodes (50 -> 30)",
    "explanation": "At 50, both 20 and 40 are < 50 so we move left to 30. At 30, 20 < 30 < 40 (split!), so we immediately return 30."
  },
  {
    "id": 6,
    "question": "Suppose node 30 is the direct parent of node 45 in a BST (with root 50). What is LCA(30, 45)?",
    "options": [
      "30, because a node is considered a descendant/ancestor of itself",
      "50, because the common ancestor must be strictly above both nodes",
      "45, because 45 is deeper than 30",
      "NULL, because an ancestor cannot be one of the query nodes"
    ],
    "answer": "30, because a node is considered a descendant/ancestor of itself",
    "explanation": "By definition, every node is an ancestor of itself. At 30, p=30 matches curr->data while q=45 > 30, so the split condition triggers and returns 30."
  },
  {
    "id": 7,
    "question": "What happens if you run the BST split comparison algorithm on a General Binary Tree whose keys are NOT ordered as a BST?",
    "options": [
      "It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL",
      "It still returns the exact LCA, just in O(N) time",
      "It automatically rebalances the tree into a BST",
      "It causes a compile-time error in C"
    ],
    "answer": "It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL",
    "explanation": "Without the BST invariant, `p < root->data` does NOT mean `p` is in `root->left`. Stepping left blindly misses nodes placed in the right subtree."
  },
  {
    "id": 8,
    "question": "In the classic General Binary Tree recursive LCA, if the left recursive call returns non-NULL and the right recursive call ALSO returns non-NULL for a node `root`, what does that prove?",
    "options": [
      "One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor",
      "Both p and q were found inside root->left",
      "Neither p nor q exists in the tree",
      "The tree contains duplicate keys"
    ],
    "answer": "One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor",
    "explanation": "Because bottom-up recursion returns non-NULL only when at least one target exists in that subtree, both sides returning non-NULL proves `root` is the exact point where their paths split."
  },
  {
    "id": 9,
    "question": "What bug occurs in the naive 6-line General Binary Tree LCA (`if (!root || root->data == p || root->data == q) return root;`) when `p` is in the tree but `q` is NOT in the tree?",
    "options": [
      "It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree",
      "It enters an infinite loop and crashes with stack overflow",
      "It always returns NULL",
      "It deletes `p` from the tree"
    ],
    "answer": "It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree",
    "explanation": "The short-circuit `if (root->data == p) return root` stops exploring `root`'s subtrees and assumes `q` exists elsewhere; if `q` is absent, `p` bubbles all the way up as a false positive."
  },
  {
    "id": 10,
    "question": "How do you safely handle the missing-key corner case in General Binary Tree LCA?",
    "options": [
      "Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true",
      "Assume `root` is the LCA whenever `leftRes == NULL && rightRes == NULL`",
      "Replace `NULL` returns with `-1` integer literals",
      "Skip checking `root->right` whenever `root->left` is non-empty"
    ],
    "answer": "Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true",
    "explanation": "Visiting both subtrees even after hitting `p` guarantees we still discover `q` if `q` is a descendant of `p`, and checking `foundP && foundQ` at the top rejects missing keys."
  },
  {
    "id": 11,
    "question": "How do you handle the missing-key corner case in the iterative BST LCA algorithm?",
    "options": [
      "Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node",
      "No extra check is needed; BST split always returns NULL if a key is missing",
      "Sort the tree into an array first",
      "Only check whether `p < q`"
    ],
    "answer": "Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node",
    "explanation": "If `p = 20` exists on the left of `50` and `q = 999` is absent, `50` sees `20 < 50 < 999` and would falsely claim `50` is the LCA unless existence is verified!"
  },
  {
    "id": 12,
    "question": "What is the worst-case time complexity of BST LCA when nodes are inserted in strictly ascending order (creating a right-skewed tree of N nodes)?",
    "options": [
      "O(N), because the tree height h degrades to N - 1",
      "O(log N), because BSTs are always balanced",
      "O(1), because the root is always the LCA",
      "O(N log N)"
    ],
    "answer": "O(N), because the tree height h degrades to N - 1",
    "explanation": "BST LCA runs in O(h) time. In an unbalanced skewed BST, h = N - 1, so finding the split point can traverse up to N nodes. In an AVL tree, h = O(log N)."
  },
  {
    "id": 13,
    "question": "Why is an iterative BST LCA preferred over a recursive BST LCA in production C systems when handling very deep unbalanced trees?",
    "options": [
      "Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands",
      "Iterative LCA has asymptotically faster O(1) time complexity",
      "Recursive BST LCA cannot handle negative integers",
      "C99 forbids tail recursion on struct pointers"
    ],
    "answer": "Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands",
    "explanation": "Each recursive call pushes a stack frame (~32-64 bytes). On a skewed tree of 500,000 nodes, recursion can overflow the OS thread stack, whereas an iterative loop uses zero stack growth."
  },
  {
    "id": 14,
    "question": "In the Path Comparison method for General Binary Tree LCA, if path(p) = [10, 30, 20, 50] and path(q) = [10, 30, 40], what is LCA(p, q)?",
    "options": [
      "30, because it is the last common node before the paths diverge at index 2 (20 vs 40)",
      "10, because it is the first node in both paths",
      "20, because path(p) is longer",
      "40, because it is the last element of path(q)"
    ],
    "answer": "30, because it is the last common node before the paths diverge at index 2 (20 vs 40)",
    "explanation": "Comparing prefixes: index 0 matches (10), index 1 matches (30), index 2 differs (20 != 40). The last matching element (30) is the deepest common ancestor."
  },
  {
    "id": 15,
    "question": "Given the depths of nodes p, q, and their LCA v, what is the exact formula for the shortest path distance (in edges) between p and q in a binary tree?",
    "options": [
      "depth(p) + depth(q) - 2 * depth(v)",
      "depth(p) + depth(q) - depth(v)",
      "|depth(p) - depth(q)|",
      "depth(p) * depth(q) - depth(v)"
    ],
    "answer": "depth(p) + depth(q) - 2 * depth(v)",
    "explanation": "Walking from p up to LCA(p, q) takes depth(p) - depth(v) edges, and walking from LCA down to q takes depth(q) - depth(v) edges; summing gives depth(p) + depth(q) - 2 * depth(v)."
  },
  {
    "id": 16,
    "question": "If every node in a binary tree stores a `parent` pointer, how can you find LCA(p, q) in O(h) time and O(1) auxiliary space without knowing node keys?",
    "options": [
      "Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`",
      "Perform a level-order BFS using a dynamic queue",
      "Convert the tree into an adjacency matrix",
      "Use preorder traversal from the root"
    ],
    "answer": "Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`",
    "explanation": "Just like finding the intersection of two linked lists, redirecting each pointer upon hitting NULL equalizes their remaining path lengths so both meet at the LCA in at most 2h steps."
  },
  {
    "id": 17,
    "question": "In an AVL self-balancing BST with N = 1,048,575 nodes, approximately how many comparisons does BST LCA perform in the worst case vs General Binary Tree LCA?",
    "options": [
      "BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))",
      "Both inspect ~20 nodes",
      "Both inspect all ~1,048,575 nodes",
      "BST LCA inspects ~1,048,575 nodes while General Binary Tree LCA inspects ~20"
    ],
    "answer": "BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))",
    "explanation": "log2(1,048,576) = 20. An AVL tree caps height at O(log N), making BST LCA roughly 50,000x fewer node visits than an O(N) unordered tree scan."
  },
  {
    "id": 18,
    "question": "In the General Binary Tree post-order LCA, why must we check `root->data == p` AFTER recursing into `root->left` and `root->right` when tracking `foundP` and `foundQ`?",
    "options": [
      "So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`",
      "Because C forbids reading `root->data` before recursive calls",
      "To reverse the order of nodes in the output",
      "To convert post-order into level-order traversal"
    ],
    "answer": "So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`",
    "explanation": "If you return immediately on `root->data == p`, any descendant `q` hiding below `p` is never visited, leaving `foundQ == false` and causing a false NULL result!"
  },
  {
    "id": 19,
    "question": "Which real-world developer tool directly relies on the Lowest Common Ancestor concept when merging two branches?",
    "options": [
      "Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge",
      "The `chmod` file permission utility",
      "A TCP checksum generator",
      "A single-pass lexical scanner"
    ],
    "answer": "Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge",
    "explanation": "Git finds the merge base (LCA in the commit history graph) between two branches so it can compare both branches against their shared starting snapshot."
  },
  {
    "id": 20,
    "question": "Suppose `p == q` and `p` exists in the tree. What should `LCA(root, p, p)` return?",
    "options": [
      "The node containing `p` itself",
      "The parent of `p`",
      "The root of the entire tree",
      "NULL"
    ],
    "answer": "The node containing `p` itself",
    "explanation": "Since a node is an ancestor of itself, the deepest node that is an ancestor of both `p` and `p` is `p` itself."
  },
  {
    "id": 21,
    "question": "In the C implementation of `lcaBSTIterative(const TreeNode *root, int p, int q)`, why is `const TreeNode *` used for the parameter and return type?",
    "options": [
      "It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data",
      "It moves the tree from heap RAM to CPU ROM",
      "It doubles the size of each pointer on 64-bit systems",
      "It prevents `curr = curr->left` from compiling"
    ],
    "answer": "It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data",
    "explanation": "`const TreeNode *` declares a mutable pointer to a constant `TreeNode`, allowing `curr` to traverse down the tree while preventing accidental writes to `curr->data` or child links."
  },
  {
    "id": 22,
    "question": "What happens if a BST allows duplicate keys and `p` and `q` both equal a duplicated key located at different depths?",
    "options": [
      "Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed",
      "Standard BST split logic automatically returns the deeper copy",
      "Duplicate keys cannot exist in C structs",
      "The time complexity improves to O(1)"
    ],
    "answer": "Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed",
    "explanation": "Unique-key BST split assumes at most one node matches `p` or `q`. With duplicates, the upper matching node breaks early, so node-pointer identity (not just value) matters."
  },
  {
    "id": 23,
    "question": "When comparing General Binary Tree LCA approaches, what is the advantage of Bottom-Up Post-Order Recursion over the Two-Path Array Comparison approach?",
    "options": [
      "Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)",
      "Bottom-Up recursion runs in O(log N) time on arbitrary unordered trees",
      "Bottom-Up recursion uses O(1) space even on skewed trees",
      "Path Comparison cannot find the LCA when one node is an ancestor of the other"
    ],
    "answer": "Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)",
    "explanation": "Path Comparison traverses the tree up to twice and needs two auxiliary O(h) buffers, whereas post-order recursion resolves the LCA in one pass using only the call stack."
  },
  {
    "id": 24,
    "question": "When freeing both the BST and General Binary Tree at the end of a C program, which traversal order must `freeTree(TreeNode *root)` use?",
    "options": [
      "Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed",
      "Pre-order (free root first, then read root->left and root->right)",
      "Level-order without a queue",
      "Only free the root node; the OS frees children immediately on `free(root)`"
    ],
    "answer": "Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed",
    "explanation": "Freeing a parent before reading `root->left` and `root->right` causes a Use-After-Free bug. Post-order guarantees every child is deallocated before its parent."
  },
  {
    "id": 25,
    "question": "What is the key architectural lesson Sukanta Sir emphasizes when comparing BST LCA vs General Binary Tree LCA?",
    "options": [
      "Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent",
      "General binary tree algorithms should always be preferred because they are shorter",
      "BST LCA is always O(1) regardless of tree height",
      "Recursion is always faster than iteration in C"
    ],
    "answer": "Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent",
    "explanation": "Understanding *why* BST allows pruning half the tree at every step while an unordered tree forces visiting both subtrees is the core lesson connecting structure invariants to asymptotic speed."
  },
  {
    "id": 26,
    "question": "Suppose in a General Binary Tree, `LCA(root, p, q)` must support K = 1,000,000 queries on the SAME static tree of N = 100,000 nodes. Why do production algorithms replace repeated O(N) DFS with Binary Lifting (sparse table of 2^k ancestors) or Euler Tour + RMQ?",
    "options": [
      "Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)",
      "Because Binary Lifting automatically turns a General Tree into an AVL BST",
      "Because standard DFS cannot run more than 100 times in C",
      "Because Euler Tour deletes unused leaves after the first query"
    ],
    "answer": "Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)",
    explanation: "Running O(N) per query on 10^6 queries costs 10^11 steps (~minutes). Binary Lifting stores `up[v][j]` (the 2^j-th ancestor) so each query jumps in O(log N), yielding < 20 steps per query."
  },
  {
    "id": 27,
    "question": "In a Binary Tree with root 50 -> (30 -> (20, 40), 70 -> (60, 80)), what is the shortest edge distance between node 20 and node 60 computed via LCA?",
    "options": [
      "4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)",
      "2 edges",
      "3 edges",
      "5 edges"
    ],
    "answer": "4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)",
    explanation: "LCA(20, 60) = 50 (depth 0). depth(20) = 2, depth(60) = 2. Distance = depth(20) + depth(60) - 2 * depth(50) = 2 + 2 - 0 = 4 edges."
  },
  {
    "id": 28,
    "question": "If you are finding the LCA of THREE nodes `(p, q, r)` in a Binary Search Tree with distinct keys, how can you find it in ONE single O(h) top-down pass?",
    "options": [
      "Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!",
      "You must visit all N nodes using level-order BFS",
      "Take the median of p, q, r and always move right",
      "Run AVL rotations until p, q, r share the same depth"
    ],
    "answer": "Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!",
    explanation: "In a BST, all keys between `lo` and `hi` lie below their split point, and the split point where `lo <= curr <= hi` separates `lo` and `hi` (and contains any intermediate key `mid` either on the root or in one branch, making `LCA(lo, hi)` equal to `LCA(p, q, r)`!)."
  },
  {
    "id": 29,
    "question": "Using the parent-pointer two-pointer technique (without extra memory) to find LCA(p, q), why does resetting `a = (a == NULL) ? q : a->parent` and `b = (b == NULL) ? p : b->parent` guarantee meeting at the exact LCA?",
    "options": [
      "Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA",
      "It sorts all ancestors alphabetically before comparing",
      "Switching pointers flips left and right subtrees",
      "It always stops at the root of the tree"
    ],
    "answer": "Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA",
    explanation: "If `p` is at distance `d1` from LCA and `q` is at `d2`, after traversing their own branch to root and switching to the other start node, both reach the LCA after `d1 + common + d2` steps — identical to the classic Y-shaped linked list intersection trick."
  },
  {
    "id": 30,
    "question": "When running iterative BST LCA on keys `p = 15, q = 35` in a tree where `curr->data == 20`, what exact comparison guides the next iteration?",
    "options": [
      "Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!",
      "Move `curr = curr->left` because `p < 20`",
      "Move `curr = curr->right` because `q > 20`",
      "Recurse into both `curr->left` and `curr->right`"
    ],
    "answer": "Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!",
    explanation: "Iterative BST LCA only steps left when BOTH `p < curr->data && q < curr->data`, and steps right when BOTH `p > curr->data && q > curr->data`. As soon as they diverge (or hit `p` or `q`), `curr` is the LCA (assuming both keys exist)."
  }
];

export default questions;
