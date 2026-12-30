const questions = [
  {
    q: "Why does finding the k-th smallest element in a plain un-augmented AVL tree take O(k) or O(N) instead of O(log N)?",
    options: [
      "Because plain AVL nodes lack pointers to leaf nodes",
      "Because without storing subtree `size`, you must traverse the left subtree via Inorder to count how many elements exist before deciding whether to go left or right",
      "Because AVL trees are not ordered by key",
      "Because rotations shuffle sorted order",
    ],
    ans: 1,
    exp: "Without `node->size`, you cannot know in O(1) whether the left subtree contains fewer than k or at least k items, forcing linear Inorder scanning.",
  },
  {
    q: "In an Order-Statistic AVL Tree, what is the exact recurrence formula for updating `node->size`?",
    options: [
      "size = 1 + max(size(left), size(right))",
      "size = size(left) + size(right)",
      "size = 1 + size(left) + size(right)",
      "size = 2 * height(node)",
    ],
    ans: 2,
    exp: "Each subtree contains the current node (1) plus all nodes in its left child plus all nodes in its right child.",
  },
  {
    q: "When querying `kthSmallest(root, k)` at a node where `leftSize = size(root->left)`, what happens if `k > leftSize + 1`?",
    options: [
      "Recurse right with `k` unchanged",
      "Recurse right with `k - (leftSize + 1)`",
      "Recurse left with `k - 1`",
      "Return `-1` immediately",
    ],
    ans: 1,
    exp: "You already skipped `leftSize + 1` smaller elements (the entire left subtree plus the current root), so you subtract `leftSize + 1` when descending right!",
  },
  {
    q: "Inside `rotateRight(z)` where `y = z->left` rises above `z`, in what strict order MUST `updateStats` be called?",
    options: [
      "Update parent `y` first, then child `z`",
      "Update child `z` first, then parent `y`",
      "Order does not matter for `size`",
      "Only update `y` because `z` never changes size",
    ],
    ans: 1,
    exp: "Because `z` becomes the new right child of `y` (absorbing `T3`), `y->size` depends on `z->size` and `y->height` depends on `z->height`. Always update child `z` first, then parent `y`!",
  },
  {
    q: "What is the time complexity of `countInRange(root, L, R)` using `getRank(root, R) - getRank(root, L - 1)` on an Order-Statistic AVL tree?",
    options: ["O(1)", "O(log N)", "O(R - L)", "O(N)"],
    ans: 1,
    exp: "Each `getRank()` call makes at most O(h) = O(log N) downward steps, so subtracting two rank queries counts arbitrary ranges in strict O(log N) regardless of range width!",
  },
  {
    q: "Does augmenting each `AVLNode` with an `int size` field change the worst-case height bound of the AVL Tree?",
    options: [
      "Yes, height doubles to 2.88 log2 N",
      "No — height stays strictly <= 1.44 log2(N+2) because Balance Factor still depends purely on heights",
      "Yes, it disables LR/RL double rotations",
      "Only during deletion",
    ],
    ans: 1,
    exp: "Tree structure, heights, and rotations depend solely on `height` and keys; `size` is maintained passively in O(1) per visited node.",
  },
];

export default questions;
