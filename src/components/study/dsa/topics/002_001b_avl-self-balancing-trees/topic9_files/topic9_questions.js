const questions = [
  {
    q: "Why is calling `updateHeight(y)` BEFORE `updateHeight(z)` inside `rotateRight(z)` (where `y = z->left`) a critical bug?",
    options: [
      "It causes a memory leak",
      "Because `z` is now a child of `y`, `y` reads `z`'s OLD stale height instead of its updated post-rotation height",
      "It flips the BST ordering invariant",
      "C compilers forbid updating `y` first",
    ],
    ans: 1,
    exp: "After `y->right = z`, node `z` sits below `y`. Always update the lowered child (`z`) FIRST, then the lifted root (`y`).",
  },
  {
    q: "A student writes `int getHeight(Node* n) { return n ? 1 + max(getHeight(n->left), getHeight(n->right)) : 0; }` inside `getBF()` without storing `n->height`. What happens to AVL insertion complexity?",
    options: [
      "Remains O(log N)",
      "Degrades to O(N log N) per insertion because every ancestor recomputes full subtree heights recursively!",
      "Becomes O(1)",
      "Crashes on empty trees",
    ],
    ans: 1,
    exp: "AVL trees MUST store `int height` on every node so `height(n)` and `getBF(n)` run in strictly O(1) time.",
  },
  {
    q: "If textbook A defines NULL height as `-1` and Leaf height as `0`, whereas textbook B defines NULL as `0` and Leaf as `1`, do the Balance Factors `BF(N)` change?",
    options: [
      "Yes, every BF shifts by +1",
      "No — BF = height(Left) - height(Right) cancels any constant offset EXCEPT when comparing NULL vs Leaf consistently!",
      "Only for negative numbers",
      "Only for RL double rotations",
    ],
    ans: 1,
    exp: "Both conventions yield IDENTICAL Balance Factors as long as you never mix NULL=0 and Leaf=0 inside the same codebase!",
  },
  {
    q: "During AVL deletion, why must rebalancing continue climbing upward even AFTER fixing one unbalanced ancestor?",
    options: [
      "Deletion can shrink a subtree's height by 1 (`L+1` / `L-1` / `R-1` / `R+1`), propagating new `|BF|=2` imbalances to higher ancestors all the way to the root",
      "Rotations always unbalance the root",
      "Inorder successor creates duplicate nodes",
      "C recursion cannot return early",
    ],
    ans: 0,
    exp: "Unlike insertion (which needs at most 1 single/double rotation), deletion can trigger O(log N) cascading rotations up to the root.",
  },
  {
    q: "In `if (bf > 1 && key > node->left->key)`, why is accessing `node->left->key` guaranteed safe without a NULL check?",
    options: [
      "C automatically handles NULL pointers",
      "Because `bf = h(left) - h(right) > 1` mathematically forces `h(left) >= 2`, meaning `node->left` MUST be non-NULL!",
      "Because AVL trees have no leaves",
      "Only when `key` is positive",
    ],
    ans: 1,
    exp: "Even if `right` is NULL (`h=0`), `h(left) - 0 >= 2` proves `node->left` exists and even has at least one child!",
  },
  {
    q: "Which test sequence verifies EVERY node invariant (`BST ordering`, `cached height`, and `|BF| <= 1`) after any rotation bug?",
    options: [
      "Checking only root->height",
      "Post-order audit checking `min < node->key < max`, `node->height == 1 + max(hL, hR)`, and `abs(hL - hR) <= 1` on EVERY node",
      "Checking only leaf nodes",
      "Counting total rotations",
    ],
    ans: 1,
    exp: "Root BF can look valid even when a deeper subtree violates `|BF| <= 1` or stores a stale height!",
  },
];

export default questions;
