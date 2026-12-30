const questions = [
  {
    level: "basic",
    question: "Why is calling `updateHeight(y)` BEFORE `updateHeight(z)` inside `rotateRight(z)` (where `y = z->left`) a critical bug?",
    shortAnswer: "Because `z` is now a child of `y`, updating `y` first forces `y` to read `z`'s stale pre-rotation height.",
    explanation: "After `y->right = z`, `z` sits lower than `y`. Always recalculate the lowered child (`z`) FIRST so the lifted root (`y`) reads exact post-rotation child heights.",
  },
  {
    level: "moderate",
    question: "A student writes `getHeight(n)` recursively inside `getBF()` instead of caching `n->height`. What happens to AVL insertion complexity?",
    shortAnswer: "It degrades from O(log N) to O(N log N) per insertion.",
    explanation: "Every ancestor along the O(log N) unwind path walks its entire O(N) subtree again. Caching `int height` on every node keeps `getHeight()` and `getBF()` strictly O(1).",
  },
  {
    level: "moderate",
    question: "If textbook A defines `NULL height = -1, Leaf = 0` while textbook B defines `NULL = 0, Leaf = 1`, do Balance Factors change?",
    shortAnswer: "No — `BF = h(left) - h(right)` cancels any constant +1 offset as long as one convention is used consistently.",
    explanation: "Both conventions produce identical Balance Factors, rotations, and tree shapes, provided you never mix `NULL = 0` and `Leaf = 0` in the same file!",
  },
  {
    level: "advanced",
    question: "During AVL deletion, why must rebalancing continue climbing upward even AFTER fixing one unbalanced ancestor?",
    shortAnswer: "Fixing one subtree can shrink its overall height by 1, propagating new `|BF| = 2` imbalances up to higher ancestors.",
    explanation: "Insertion needs at most 1 single or double rotation because restoring height returns the subtree to its original pre-insert height; deletion can require O(log N) cascading rotations all the way to the root.",
  },
  {
    level: "advanced",
    question: "In `if (bf > 1 && key > node->left->key)`, why is dereferencing `node->left->key` guaranteed safe without an extra NULL check?",
    shortAnswer: "Because `bf = h(left) - h(right) > 1` mathematically forces `h(left) >= 2`, proving `node->left` is non-NULL.",
    explanation: "Even when `node->right` is NULL (`h = 0`), `h(left) - 0 >= 2` guarantees `node->left` exists and even has at least one non-NULL child.",
  },
  {
    level: "moderate",
    question: "Which audit verifies EVERY node invariant (`BST ordering`, `cached height`, and `|BF| <= 1`) after any rotation bug?",
    shortAnswer: "A post-order recursive audit checking `min < node->key < max`, `node->height == 1 + max(hL, hR)`, and `abs(hL - hR) <= 1` at every node.",
    explanation: "Inspecting only the root's Balance Factor hides stale heights or invalid BST splits deeper inside subtrees.",
  },
];

export default questions;
