const questions = [
  {
    level: "basic",
    question: "Why does finding the k-th smallest element in a plain un-augmented AVL tree take O(k) or O(N) instead of O(log N)?",
    shortAnswer: "Without storing subtree `size` on every node, you must Inorder-scan left subtrees to count elements before knowing which branch holds rank k.",
    explanation: "Augmenting each AVLNode with `int size` lets any node report `leftSize = size(node->left)` in O(1), turning `kthSmallest(root, k)` into a single root-to-node walk in O(h) = O(log N).",
  },
  {
    level: "basic",
    question: "In an Order-Statistic AVL Tree, what is the exact recurrence formula for updating `node->size`?",
    shortAnswer: "size(node) = 1 + size(node->left) + size(node->right)",
    explanation: "Every subtree holds the node itself (`1`) plus every descendant in its left child and right child, treating `NULL` as size `0`.",
  },
  {
    level: "moderate",
    question: "When querying `kthSmallest(root, k)` at a node where `leftSize = size(root->left)`, what happens if `k > leftSize + 1`?",
    shortAnswer: "Recurse right with `k - (leftSize + 1)`.",
    explanation: "You already skipped `leftSize + 1` smaller elements (the entire left subtree plus the current root), so decrementing `k` by `leftSize + 1` maps the query cleanly into the right subtree's local ranks.",
  },
  {
    level: "moderate",
    question: "Inside `rotateRight(z)` where `y = z->left` rises above `z`, in what strict order MUST `updateStats` (`height` and `size`) be called?",
    shortAnswer: "Update child `z` FIRST, then parent `y` SECOND.",
    explanation: "Because `z` becomes the new right child of `y` (absorbing `T3`), `y->size` and `y->height` directly read `z->size` and `z->height`. Updating `y` first reads stale values!",
  },
  {
    level: "advanced",
    question: "What is the time complexity of `countInRange(root, L, R)` using `getRank(root, R) - getRank(root, L - 1)` on an Order-Statistic AVL tree?",
    shortAnswer: "Strictly O(log N), independent of how large `R - L` is.",
    explanation: "Each `getRank()` call performs at most `h <= 1.44 log2(N+2)` downward steps, so subtracting two rank queries counts arbitrary intervals without scanning nodes.",
  },
  {
    level: "basic",
    question: "Does augmenting each `AVLNode` with an `int size` field change the worst-case height bound of the AVL Tree?",
    shortAnswer: "No — worst-case height stays strictly <= 1.44 log2(N + 2).",
    explanation: "Balance Factors and rotations depend purely on subtree `height`; `size` is maintained passively in O(1) per visited node without altering tree topology.",
  },
];

export default questions;
