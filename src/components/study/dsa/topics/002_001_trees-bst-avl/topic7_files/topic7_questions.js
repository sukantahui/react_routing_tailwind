const questions = [
  {
    id: 1,
    question: "What is the exact mathematical formula for the Balance Factor (BF) of a node N in an AVL tree?",
    options: [
      "BF(N) = height(N->left) - height(N->right)",
      "BF(N) = height(N->left) + height(N->right)",
      "BF(N) = count(N->left) - count(N->right)",
      "BF(N) = N->key - N->left->key"
    ],
    answer: "BF(N) = height(N->left) - height(N->right)",
    explanation: "The Balance Factor of a node is defined as the height of its left subtree minus the height of its right subtree. It measures whether the node is left-heavy (positive), right-heavy (negative), or equal in height (zero)."
  },
  {
    id: 2,
    question: "Which set of Balance Factor values is permitted at every node in a valid AVL tree?",
    options: [
      "{ -1, 0, +1 }",
      "{ -2, -1, 0, +1, +2 }",
      "{ 0, +1 }",
      "Any integer as long as the inorder traversal is sorted"
    ],
    answer: "{ -1, 0, +1 }",
    explanation: "An AVL tree enforces the strict height-balance invariant |BF(N)| <= 1 at every node. As soon as any node reaches BF = +2 or BF = -2, a rotation is required to restore balance."
  },
  {
    id: 3,
    question: "If we use 1-based node height (where height(NULL) = 0 and height(leaf) = 1), what is the Balance Factor of a single-node leaf?",
    options: [
      "0",
      "1",
      "-1",
      "2"
    ],
    answer: "0",
    explanation: "A leaf node has left = NULL (height 0) and right = NULL (height 0). Therefore BF = 0 - 0 = 0. Note that even under 0-based edge height (NULL = -1), BF = (-1) - (-1) = 0."
  },
  {
    id: 4,
    question: "A node z has left subtree height 3 and right subtree height 1. What is BF(z) and what does it indicate?",
    options: [
      "BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation",
      "BF(z) = -2, indicating a critical right-heavy imbalance requiring RR or RL rotation",
      "BF(z) = +1, indicating the node is still AVL balanced",
      "BF(z) = +4, indicating the tree must be rebuilt from scratch"
    ],
    answer: "BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation",
    explanation: "BF(z) = height(left) - height(right) = 3 - 1 = +2. Because |BF(z)| > 1 and the sign is positive, the left side is too tall by 2 levels, triggering either an LL or LR rotation."
  },
  {
    id: 5,
    question: "Which imbalance case occurs when keys 30, 20, 10 are inserted in that order into an initially empty AVL tree?",
    options: [
      "LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation",
      "RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation",
      "LR (Left-Right) imbalance at node 30, fixed by a Double Rotation",
      "RL (Right-Left) imbalance at node 30, fixed by a Double Rotation"
    ],
    answer: "LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation",
    explanation: "20 becomes left child of 30, and 10 becomes left child of 20. Node 30 gets BF = 2 - 0 = +2 with 10 inserted in the Left subtree of its Left child (LL). A single rotateRight(30) lifts 20 to the root."
  },
  {
    id: 6,
    question: "Which imbalance case occurs when keys 10, 20, 30 are inserted sequentially into an empty AVL tree?",
    options: [
      "RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation",
      "LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation",
      "RL (Right-Left) imbalance at node 10, fixed by a Double Rotation",
      "No imbalance occurs because 3 nodes always form a valid AVL tree"
    ],
    answer: "RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation",
    explanation: "20 goes to the right of 10, and 30 goes to the right of 20. Node 10 gets BF = 0 - 2 = -2 (Right-Right chain). Calling rotateLeft(10) promotes 20 as root with 10 on its left and 30 on its right."
  },
  {
    id: 7,
    question: "In a Single Right Rotation rotateRight(z) where y = z->left, what happens to y->right (subtree T3)?",
    options: [
      "T3 is reattached as z->left before y->right becomes z",
      "T3 is deleted and freed from heap memory",
      "T3 becomes the new root of the entire tree",
      "T3 is moved to z->right"
    ],
    answer: "T3 is reattached as z->left before y->right becomes z",
    explanation: "All keys in T3 are strictly greater than y and strictly less than z (y < T3 < z). When z moves down to become y->right, z->left becomes available and safely adopts T3, preserving the BST ordering invariant."
  },
  {
    id: 8,
    question: "In a Single Left Rotation rotateLeft(z) where y = z->right, where is y->left (subtree T2) placed?",
    options: [
      "z->right = T2, and then y->left = z",
      "z->left = T2, and then y->right = z",
      "T2 is attached as y->right",
      "T2 is discarded during height recalculation"
    ],
    answer: "z->right = T2, and then y->left = z",
    explanation: "Because T2 sits between z and y in sorted order (z < T2 < y), moving z down to y->left leaves z->right open to adopt T2 cleanly."
  },
  {
    id: 9,
    question: "Why must updateHeight(z) be called BEFORE updateHeight(y) at the end of rotateRight(z)?",
    options: [
      "Because z is now a child of y, so y's new height depends on z's updated height",
      "Because C compilers forbid updating parent structs after child structs",
      "Because z is freed immediately after updateHeight(z)",
      "The order does not matter because heights never change during rotation"
    ],
    answer: "Because z is now a child of y, so y's new height depends on z's updated height",
    explanation: "After rotation, y is the new subtree root and z is y's child. If you computed y's height first, it would read z's old pre-rotation height and store an incorrect height in y."
  },
  {
    id: 10,
    question: "Which pair of single rotations correctly fixes an LR (Left-Right) imbalance at node z?",
    options: [
      "First rotateLeft(z->left), then rotateRight(z)",
      "First rotateRight(z->left), then rotateLeft(z)",
      "First rotateRight(z), then rotateLeft(z->right)",
      "A single rotateRight(z) alone fixes LR imbalance"
    ],
    answer: "First rotateLeft(z->left), then rotateRight(z)",
    explanation: "In an LR zig-zag (z -> left y -> right x), rotating left on child y straightens the zig-zag into an LL shape at z. Then rotating right on z promotes x to the subtree root and balances both sides."
  },
  {
    id: 11,
    question: "Which pair of single rotations correctly fixes an RL (Right-Left) imbalance at node z?",
    options: [
      "First rotateRight(z->right), then rotateLeft(z)",
      "First rotateLeft(z->right), then rotateRight(z)",
      "First rotateLeft(z), then rotateRight(z->left)",
      "Two consecutive rotateLeft(z) calls"
    ],
    answer: "First rotateRight(z->right), then rotateLeft(z)",
    explanation: "In an RL zig-zag (z -> right y -> left x), rotating right on y transforms the shape into an RR chain at z. Rotating left on z then promotes x to become the balanced root."
  },
  {
    id: 12,
    question: "Suppose keys 30, 10, 20 are inserted in order into an empty AVL tree. Which node becomes the final root after rebalancing?",
    options: [
      "20",
      "30",
      "10",
      "NULL"
    ],
    answer: "20",
    explanation: "Inserting 30, 10, 20 creates an LR zig-zag at 30 (BF = +2, left child 10 has BF = -1). Step 1: rotateLeft(10) makes 20 the left child of 30. Step 2: rotateRight(30) promotes 20 as root with 10 on left and 30 on right."
  },
  {
    id: 13,
    question: "Suppose keys 10, 30, 20 are inserted in order into an empty AVL tree. What imbalance case is triggered at node 10?",
    options: [
      "RL (Right-Left) imbalance",
      "LR (Left-Right) imbalance",
      "RR (Right-Right) imbalance",
      "LL (Left-Left) imbalance"
    ],
    answer: "RL (Right-Left) imbalance",
    explanation: "30 is right of 10, and 20 is left of 30. Node 10 has BF = -2 and its right child 30 has BF = +1. That is an RL zig-zag fixed by rotateRight(30) followed by rotateLeft(10)."
  },
  {
    id: 14,
    question: "Why does a single Right Rotation on z fail to balance an LR zig-zag (30 -> left 10 -> right 20)?",
    options: [
      "It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing",
      "It violates the BST property by putting 30 on the left of 10",
      "It causes an infinite recursion loop in C",
      "It deletes the middle node 20"
    ],
    answer: "It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing",
    explanation: "If you directly rotateRight(30), 10 becomes root with 30 on its right and 20 hanging as 30->left. Now node 10 has left height 0 and right height 2 (BF = -2), merely trading an LR problem for an RL problem!"
  },
  {
    id: 15,
    question: "Which statement is ALWAYS true about the Inorder Traversal before and after any AVL rotation (LL, RR, LR, or RL)?",
    options: [
      "The Inorder Traversal sequence remains 100% identical before and after rotation",
      "The Inorder Traversal reverses from ascending to descending",
      "The root always becomes the first element of the Inorder Traversal",
      "Subtrees T2 and T3 swap their sorted positions"
    ],
    answer: "The Inorder Traversal sequence remains 100% identical before and after rotation",
    explanation: "AVL rotations only restructure vertical parent-child links while strictly preserving horizontal left-to-right order. Therefore, an AVL tree remains a valid BST at all times."
  },
  {
    id: 16,
    question: "What is the time complexity of performing a single rotation (LL or RR) or a double rotation (LR or RL) once the imbalanced node z is identified?",
    options: [
      "O(1) constant time",
      "O(log N) logarithmic time",
      "O(N) linear time",
      "O(N log N) time"
    ],
    answer: "O(1) constant time",
    explanation: "Each rotation only reassigns 2 to 4 local child pointers and updates 2 to 3 stored node heights. It never traverses subtrees, so the rotation itself is strictly O(1)."
  },
  {
    id: 17,
    question: "During AVL insertion, if an ancestor becomes imbalanced (|BF| = 2), how many rotation operations (counting a double rotation as one logical fix) are needed at most to rebalance the ENTIRE tree?",
    options: [
      "At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor",
      "Up to N rotations across every leaf node",
      "Always log2(N) rotations walking up to the root",
      "Exactly 4 rotations per insertion"
    ],
    answer: "At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor",
    explanation: "Rotating the lowest imbalanced ancestor restores its subtree height to what it was BEFORE the insertion occurred. Therefore, all higher ancestors automatically return to their original valid Balance Factors!"
  },
  {
    id: 18,
    question: "How does AVL deletion differ from AVL insertion regarding the number of rotations required?",
    options: [
      "Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root",
      "Deletion never causes imbalances in an AVL tree",
      "Deletion always requires exactly 0 rotations",
      "Deletion only ever uses RR rotations"
    ],
    answer: "Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root",
    explanation: "Unlike insertion, fixing an imbalance after deletion can reduce the rotated subtree's height by 1, which can cascade a new |BF| = 2 imbalance to its parent all the way up to the root."
  },
  {
    id: 19,
    question: "When checking Balance Factors during AVL deletion (where you don't have an inserted key to compare), how do you distinguish LL from LR when BF(z) > 1?",
    options: [
      "Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR",
      "Check BF(z->right): if BF(z->right) > 0 it is LL",
      "Always apply LR regardless of child balance factor",
      "Compare z->key with 0"
    ],
    answer: "Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR",
    explanation: "Using child Balance Factors works for BOTH insertion and deletion! Notice the >= 0 check: if z->left has BF == 0 (which can happen after deletion), a single Right Rotation (LL) cleanly balances z."
  },
  {
    id: 20,
    question: "What is the asymptotic worst-case height h of an AVL tree containing N nodes?",
    options: [
      "O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)",
      "O(N), same as a skewed plain BST",
      "O(sqrt(N))",
      "O(N log N)"
    ],
    answer: "O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)",
    explanation: "Using Fibonacci tree bounds (minimum nodes for height h is N(h) = F(h+3) - 1), the height of an AVL tree grows logarithmically with N, never exceeding ~1.44 * log2(N + 2)."
  },
  {
    id: 21,
    question: "What happens if an AVL implementation forgets to check `if (node == NULL) return 0;` inside `getHeight(node)`?",
    options: [
      "Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers",
      "The compiler automatically substitutes 0 for NULL->height",
      "The tree converts itself into a Red-Black tree",
      "Balance factors simply shift by +1 without crashing"
    ],
    answer: "Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers",
    explanation: "In C, every leaf node has left == NULL and right == NULL. Accessing node->height without checking for NULL dereferences address 0x0 and crashes immediately."
  },
  {
    id: 22,
    question: "Why does `struct AVLNode` store an `int height` field instead of computing height recursively inside `getBalanceFactor` every time?",
    options: [
      "Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check",
      "Because recursive height functions cannot return integers in C",
      "Because C structs require at least two int fields to compile",
      "Storing height eliminates the need for left and right pointers"
    ],
    answer: "Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check",
    explanation: "If height were recomputed recursively from scratch at each node during insertion, each insertion would degrade to O(N) instead of O(log N). Caching height keeps each BF check strictly O(1)."
  },
  {
    id: 23,
    question: "Which of the four AVL rotation cases does NOT exist when inserting strictly ascending keys 1, 2, 3, 4, 5, 6, 7 into an empty AVL tree?",
    options: [
      "LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case",
      "RR never occurs",
      "LR and RL occur on every single insert",
      "Every insert triggers an LL imbalance"
    ],
    answer: "LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case",
    explanation: "Each newly inserted key is larger than all existing keys, so it always lands at the rightmost leaf. Thus every resulting imbalance is strictly Right-Right (RR), resolved by Single Left Rotations."
  },
  {
    id: 24,
    question: "When freeing an entire AVL tree in C, which traversal order must `freeAVLTree` use to avoid use-after-free bugs?",
    options: [
      "Postorder traversal (free left, free right, then free(root))",
      "Preorder traversal (free(root), then free left, then free right)",
      "Level-order without storing child pointers",
      "Only free(root) is needed because C automatically frees child structs"
    ],
    answer: "Postorder traversal (free left, free right, then free(root))",
    explanation: "If you call free(root) before freeing root->left and root->right, reading root->left afterward accesses freed memory (undefined behavior). Postorder safely deallocates children before the parent."
  },
  {
    id: 25,
    question: "In a double rotation (LR or RL), which node from the original `z -> y -> x` triple ends up as the new local root of that 3-node group?",
    options: [
      "x (the grandchild node)",
      "z (the original imbalanced ancestor)",
      "y (the middle child node)",
      "T1 (the leftmost leaf subtree)"
    ],
    answer: "x (the grandchild node)",
    explanation: "In both LR and RL double rotations, the grandchild x sits strictly between y and z in sorted order (either y < x < z or z < x < y). Lifting x to the top puts y and z symmetrically as its left and right children."
  },
  {
    id: 26,
    question: "In standard AVL Deletion, after rebalancing node z and performing a rotation, why must the algorithm continue walking UP to the root?",
    options: [
      "Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root",
      "Because AVL deletion always converts the tree into a min-heap",
      "Because `left` and `right` pointers are reversed at every odd level",
      "Because C `free()` automatically resets ancestor heights to zero"
    ],
    answer: "Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root",
    explanation: "Insertion restores the pre-insert subtree height after a single fix, stopping propagation. Deletion can decrease a rebalanced subtree's height by 1, triggering cascading rotations up to O(log N) ancestors."
  },
  {
    id: 27,
    question: "What is the MINIMUM number of nodes `N(h)` required to build an AVL tree of height `h` (using edge-based height where leaf has height 0, NULL = -1; or node-count height where leaf = 1, NULL = 0)?",
    options: [
      "Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)",
      "Exact powers of 2: N(h) = 2^h",
      "Strictly linear: N(h) = h + 1",
      "Factorial growth: N(h) = h!"
    ],
    answer: "Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)",
    explanation: "To maximize height for as few nodes as possible while keeping |BF| <= 1 at every node, one child takes height h-1 and the other takes minimum height h-2, yielding sparse Fibonacci-AVL trees."
  },
  {
    id: 28,
    question: "If you insert the 7 keys [50, 25, 75, 10, 30, 60, 80] in that order into an empty AVL tree, how many rotations are performed?",
    options: [
      "0 rotations (the tree stays naturally balanced at every step)",
      "1 LL rotation",
      "2 LR rotations",
      "4 rotations"
    ],
    answer: "0 rotations (the tree stays naturally balanced at every step)",
    explanation: "This insertion sequence fills level by level as a complete 7-node binary tree where every node has BF in {-1, 0, +1}, so no rotation triggers."
  },
  {
    id: 29,
    question: "After inserting keys [20, 10, 30, 5, 15, 2] into an initially empty AVL tree, which node becomes unbalanced (|BF| = 2) upon inserting 2, and which rotation fixes it?",
    options: [
      "Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20",
      "Node 10 becomes unbalanced (BF = +2), triggering an LR rotation",
      "Node 5 becomes unbalanced (BF = +2), triggering an RR rotation",
      "No node becomes unbalanced"
    ],
    answer: "Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20",
    explanation: "Before inserting 2: height(10)=2 (left=5, right=15), height(30)=1 -> BF(20)=+1. Inserting 2 as 5->left raises height(5)=2 and height(10)=3, so BF(20)=3-1=+2 and 2 < 10 -> LL Single Right Rotation makes 10 the new root."
  },
  {
    id: 30,
    question: "How do AVL Trees compare to Red-Black Trees in typical textbook/interview complexity trade-offs?",
    options: [
      "AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates",
      "Red-Black trees forbid rotations during deletion whereas AVL allows them",
      "AVL trees have O(N) search time whereas Red-Black trees are O(1)",
      "AVL trees cannot store integer keys"
    ],
    answer: "AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates",
    explanation: "AVL's strict |BF| <= 1 keeps search paths shorter for read-heavy workloads, while Red-Black trees bound rotations per deletion to O(1) amortized/worst-case (at most 3 rotations), favoring write-heavy structures like OS kernel maps."
  }
];

export default questions;
