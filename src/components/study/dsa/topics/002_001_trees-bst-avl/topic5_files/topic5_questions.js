const questions = [
  {
    id: 1,
    level: "basic",
    question: "Why can we NOT simply remove a BST node that has two children and free() it directly?",
    shortAnswer: "Removing a degree-2 node directly disconnects two child subtrees while its parent only has one pointer slot to reattach.",
    explanation: "In a binary tree, the parent pointer (either parent->left or parent->right) can hold only ONE address. When a node has 2 non-empty subtrees, neither subtree can simply take over without breaking the BST ordering invariant unless we replace the node's key with its Inorder Successor or Inorder Predecessor.",
    hint: "Think about how many pointers a parent node uses to point to the deleted node: only 1."
  },
  {
    id: 2,
    level: "basic",
    question: "How do you locate the Inorder Successor of a node X that has two children on paper?",
    shortAnswer: "Take 1 step RIGHT into X->right, then go ALL THE WAY LEFT until a node has no left child.",
    explanation: "The Inorder Successor of X is the smallest key strictly greater than X. Every key greater than X lives in X's right subtree, and the minimum key in that subtree is reached by following left pointers until left == NULL.",
    hint: "Remember the mantra: '1 Step Right, Slide All the Way Left.'",
    codeExample: "BSTNode* succ = root->right;\nwhile (succ->left != NULL) succ = succ->left;"
  },
  {
    id: 3,
    level: "basic",
    question: "How do you locate the Inorder Predecessor of a node X that has two children on paper?",
    shortAnswer: "Take 1 step LEFT into X->left, then go ALL THE WAY RIGHT until a node has no right child.",
    explanation: "The Inorder Predecessor of X is the largest key strictly smaller than X. Every smaller key resides in X's left subtree, and the maximum key in that subtree is found by following right pointers until right == NULL.",
    hint: "Remember the mirror mantra: '1 Step Left, Slide All the Way Right.'",
    codeExample: "BSTNode* pred = root->left;\nwhile (pred->right != NULL) pred = pred->right;"
  },
  {
    id: 4,
    level: "moderate",
    question: "Why is the Inorder Successor GUARANTEED to have at most ONE child (never two)?",
    shortAnswer: "Because we walked left until left == NULL, so its left child is strictly NULL — it can only ever have a right child (or no children).",
    explanation: "If the candidate node had a left child, it wouldn't be the minimum node of the right subtree — we would have kept moving left! Therefore succ->left is always NULL. However, succ->right MAY still exist, making it either a leaf (0 children) or a single-right-child node (1 child).",
    hint: "Could there be a smaller number to the left of the minimum node?"
  },
  {
    id: 5,
    level: "moderate",
    question: "Suppose we delete Root 50 in a BST where Right Subtree has 70 -> left 60 -> left 55 -> right 58. After replacing 50 with 55, what happens to 58?",
    shortAnswer: "58 is promoted to become 60's new LEFT child!",
    explanation: "This is Combo 7 (the classic exam trap!). Node 55 has NO left child, so 55 is the Inorder Successor of 50. However, 55 has a right child 58 (where 55 < 58 < 60). When we remove the original node 55, its parent 60 adopts 55's single right child 58 on 60->left.",
    hint: "Check the Inorder sequence: ..., 55, 58, 60, 70. Notice 58 must sit between 55 and 60 (left of 60).",
    codeExample: "// In 60->left:\n// Before: 60->left = 55; 55->right = 58;\n// After:  60->left = 58;"
  },
  {
    id: 6,
    level: "basic",
    question: "What happens when you delete the ONLY node in a BST (a single-node tree with root = 42)?",
    shortAnswer: "The node is freed and the tree's root pointer must become NULL (empty tree).",
    explanation: "In Combo 2 (Singleton Root-Leaf), the root has 0 children. In C, if your function signature is `BSTNode* deleteNode(BSTNode* root, int key)`, returning NULL requires the caller to write `root = deleteNode(root, 42);`. Calling `deleteNode(root, 42)` without reassigning `root` leaves `root` dangling!",
    hint: "Why must C recursive BST functions return `BSTNode*` (or take `BSTNode**`)?",
    codeExample: "root = deleteNode(root, 42); // root is now NULL!"
  },
  {
    id: 7,
    level: "moderate",
    question: "Suppose Root 50 has ONLY a left subtree (left = 30 -> left 20, right 40) and right == NULL. What happens when we delete 50?",
    shortAnswer: "Node 30 becomes the new root of the entire BST (Single-Child Bypass on the Root).",
    explanation: "Many students wrongly assume deleting the root ALWAYS triggers Case 3 (Successor/Predecessor). In reality, if Root 50 only has a left child (right == NULL), it is Case 2 (Degree 1)! There IS no right subtree to find a successor in. Bypassing 50 promotes 30 directly to become the new root.",
    hint: "Always count the children of the node you are deleting — even when it is the Root!"
  },
  {
    id: 8,
    level: "moderate",
    question: "When deleting node 50 (with children 30 and 70), what if 70 has NO left child (70->left == NULL, 70->right == 80)?",
    shortAnswer: "70 ITSELF is the Inorder Successor! Replace 50 with 70, and promote 80 as 70's right child.",
    explanation: "This is Combo 6 (Immediate Right Child is Successor). Stepping right once lands on 70. Stepping left hits NULL immediately. So succ = 70. Copy 70 into the root, then delete the original 70 from the right subtree — which promotes 80 up to become the new right child of the root.",
    hint: "After moving 1 step right, if you can't go left at all, you have ALREADY found the successor!"
  },
  {
    id: 9,
    level: "basic",
    question: "What is the fastest pen-and-paper sanity check to prove your BST deletion drawing is 100% bug-free?",
    shortAnswer: "Write the Inorder traversal (Left-Root-Right) before and after deletion; only the deleted key should disappear while all others stay strictly sorted.",
    explanation: "Because a valid BST's Inorder traversal ALWAYS yields its keys in strictly ascending order, any wrong pointer attachment immediately scrambles the Inorder output (or drops an orphan node like 58!). Taking 10 seconds to write out the Inorder list catches 100% of exam mistakes.",
    hint: "If original Inorder is [20, 30, 40, 50, 58, 60] and you delete 50, your drawn tree's Inorder MUST be [20, 30, 40, 58, 60]."
  },
  {
    id: 10,
    level: "moderate",
    question: "Are the trees produced by Inorder Successor vs Inorder Predecessor identical when deleting a 2-child node?",
    shortAnswer: "No — they can produce two DIFFERENT valid BST shapes, and BOTH are 100% correct in exams!",
    explanation: "Replacing root 50 in [20, 30, 40, 50, 60, 70, 80] via Successor makes 60 the root (leaving 70's left empty). Using Predecessor makes 40 the root (leaving 30's right empty). Both maintain the BST invariant and identical Inorder traversal.",
    hint: "Always check if a question specifies 'using Inorder Successor' or 'Inorder Predecessor'. If unspecified, state clearly which one you chose!"
  },
  {
    id: 11,
    level: "advanced",
    question: "Why does deleting a node with two children and then calling `deleteNode(root->right, succ->data)` never cause infinite recursion?",
    shortAnswer: "Because `succ` lives inside `root->right` and strictly has `succ->left == NULL` (at most 1 child), so the recursive call ALWAYS hits Case 1 or Case 2 and terminates!",
    explanation: "In Case 3, the recursive call does not trigger Case 3 a second time because the successor cannot have two children. Its left child is guaranteed NULL, so the base conditional `if (root->left == NULL)` immediately frees it and returns.",
    hint: "Count the maximum number of Case 3 steps allowed in a single deletion: at most ONE."
  },
  {
    id: 12,
    level: "moderate",
    question: "How many edges (links) change in memory when deleting a leaf node vs a degree-1 node vs a degree-2 node?",
    shortAnswer: "Leaf: 1 pointer change; Single-child: 1 pointer change; Two-child: key copy + 1 pointer change at successor's parent.",
    explanation: "Regardless of whether a node has 0, 1, or 2 children, the recursive structural relinking only rewires ONE parent pointer (either setting parent->left/right to NULL, to the single child, or unlinking the successor/predecessor).",
    hint: "Only the predecessor/successor's original location actually gets unlinked from the tree!"
  },
  {
    id: 13,
    level: "advanced",
    question: "What is 'Hibbard's Deletion Degradation' in standard (unbalanced) BSTs?",
    shortAnswer: "Repeatedly deleting using ONLY Inorder Successor over thousands of operations gradually skews a balanced BST toward the left, degrading height toward Theta(sqrt(N)) or O(N).",
    explanation: "Because always picking the Inorder Successor shrinks the right subtree while leaving the left subtree untouched, asymmetric deletions bias the tree over long workloads. Alternating randomly between Inorder Successor and Predecessor — or using AVL/Red-Black balancing — eliminates this skew.",
    hint: "One side keeps shrinking while the other never donates nodes!"
  },
  {
    id: 14,
    level: "moderate",
    question: "Trace on paper: Insert 45, 25, 65, 15, 35, 55, 75, 30 into an empty BST. What is the tree after deleting 25 via Inorder Successor?",
    shortAnswer: "30 replaces 25 (since 1 step right -> 35, 1 step left -> 30). 35->left becomes NULL.",
    explanation: "At node 25, left child is 15 and right child is 35 (which has left child 30). One step right lands on 35; sliding left lands on 30. Overwrite 25 with 30 and delete leaf 30. Root stays 45, left child of 45 becomes 30 (with left=15, right=35).",
    hint: "Write the Inorder before deleting: 15, 25, 30, 35, 45, 55, 65, 75."
  },
  {
    id: 15,
    level: "basic",
    question: "What happens if you try to delete a key that does NOT exist in the BST (e.g., delete 99 from [20, 30, 50])?",
    shortAnswer: "Search reaches a NULL pointer in O(h) comparisons, hits `if (root == NULL) return NULL;`, and leaves the tree completely untouched.",
    explanation: "You never allocate or free any node when the key isn't found. Wait-free pointer returns simply propagate the unmodified child pointers back up to the root.",
    hint: "Look at the very first line of recursive `deleteNode`."
  },
  {
    id: 16,
    level: "advanced",
    question: "Why does `if (root->left == NULL)` in C code simultaneously solve BOTH Leaf Deletion (0 children) AND Right-Child-Only Deletion (1 child)?",
    shortAnswer: "Because when `root` is a leaf, `root->right` IS `NULL`, so `temp = root->right` evaluates to `NULL` and returns `NULL` after freeing `root`!",
    explanation: "Many beginners write a separate `if (!root->left && !root->right)` block, which is great for clarity, while compact C implementations fold Leaf (0 children) into `if (root->left == NULL)` since `temp = root->right` returns `NULL` for leaves and `root->right` for right-only nodes.",
    hint: "Evaluate `BSTNode* temp = root->right;` when both `left` and `right` are `NULL`."
  },
  {
    id: 17,
    level: "moderate",
    question: "In an iterative (non-recursive) C implementation of BST deletion, what extra pointer variable is mandatory?",
    shortAnswer: "A `parent` pointer (`BSTNode *parent = NULL`) tracking the immediate ancestor of `curr` as you walk down.",
    explanation: "Recursion uses the call stack (`root->left = deleteNode(...)`) to automatically update the parent's child pointer when returning. An iterative loop loses its way back up unless you explicitly maintain `parent` while advancing `curr`.",
    hint: "If `curr` has 0 or 1 child, how does the parent know whether to update `parent->left` or `parent->right`?"
  },
  {
    id: 18,
    level: "advanced",
    question: "In Case 3 optimization (pointer relinking without key copying), why do advanced C systems (when keys are huge structs or referenced by iterators) unlink and swap pointers instead of `root->data = succ->data`?",
    shortAnswer: "Because copying a huge struct is expensive and breaks external pointers pointing to `succ`, whereas pointer-splicing preserves node memory addresses.",
    explanation: "For simple integer keys in exams and standard C labs, `root->data = succ->data` is clean and expected. In kernel trees (like Linux `rbtree`) or large record indexes, `succ` is spliced out via `succParent->left = succ->right` and moved into `root`'s slot using pointers.",
    hint: "What happens if another module cached a `BSTNode*` pointer to `succ`?"
  },
  {
    id: 19,
    level: "basic",
    question: "What is the worst-case time complexity of deleting ANY node in an unbalanced N-node BST?",
    shortAnswer: "O(N) worst case (skewed chain), and O(log N) average case (balanced tree), i.e., O(h) where h is tree height.",
    explanation: "Both searching for the target and walking down to the successor/predecessor stay strictly on a single root-to-leaf path. Hence total work is proportional to the height h of the tree: O(h).",
    hint: "We never visit both left and right subtrees during a single deletion!"
  },
  {
    id: 20,
    level: "moderate",
    question: "If you delete nodes 10, 20, 30, 40, 50 in ascending order from a right-skewed chain [10->20->30->40->50], which deletion case triggers at every single step?",
    shortAnswer: "Case 2 (Single Right Child) on 10, 20, 30, 40, and Combo 2 (Singleton Leaf Root) on 50!",
    explanation: "Each element is at the root with `left == NULL` and `right != NULL` until only 50 remains! Thus none of them trigger Case 3, and every deletion runs in O(1) right at the root!",
    hint: "Draw the right-skewed chain first: 10 is root, 20 is 10->right, 30 is 20->right, ..."
  },
  {
    id: 21,
    level: "moderate",
    question: "Trace on paper: Tree has Root 60 -> (left 30 -> (10, 50 -> left 40), right 80). Delete 60 using Inorder PREDECESSOR, then delete 30 using Inorder SUCCESSOR. What are the root and `30`'s replacement?",
    shortAnswer: "Deleting 60 promotes its Predecessor `50` as new root (attaching `50->left` `40` to `30->right`). Then deleting `30` (now having left 10, right 40) promotes its Successor `40`!",
    explanation: "Notice `50` had single left child `40`, so promoting `50` cleanly re-wires `30->right = 40`. Afterwards `30` has children `(10, 40)`, so its Inorder Successor is `40`.",
    hint: "First find max of left subtree of 60 (`50`), reattach `40`, then replace `30`."
  },
  {
    id: 22,
    level: "basic",
    question: "When deleting a node `temp` in Case 1 (Leaf) or Case 2 (1-child), why MUST you save `BSTNode *child = root->left ? root->left : root->right;` BEFORE calling `free(root);`?",
    shortAnswer: "Because reading `root->left` or `root->right` AFTER calling `free(root)` is a Use-After-Free memory bug (Undefined Behavior)!",
    explanation: "Once `free(root)` releases heap memory, dereferencing `root` is illegal in C. Always copy the surviving child pointer into a local variable first, free `root`, and then return `child`.",
    hint: "Save the child pointer before releasing `root`'s memory."
  },
  {
    id: 23,
    level: "moderate",
    question: "Suppose we delete a node `root` with TWO children using the Inorder Successor `succ = findMin(root->right)`. After `root->data = succ->data;` and `root->right = deleteNode(root->right, succ->data);`, could `root->right` temporarily violate the BST property BEFORE that recursive deletion finishes?",
    shortAnswer: "Yes, for a brief moment `succ->data` appears twice (once at `root` and once in `root->right`), which is immediately cleaned up when `deleteNode(root->right, succ->data)` removes the lower copy!",
    explanation: "Because `succ->data` was the minimum key in `root->right`, it is strictly greater than everything in `root->left` and smaller than all other keys in `root->right`. Removing the original copy restores strict distinctness.",
    hint: "Check where the temporary duplicate sits during those two lines of C code."
  },
  {
    id: 24,
    level: "advanced",
    question: "What happens if a student optimizes Case 3 deletion by manually splicing out `succ` in a single pass with `succParent` instead of calling `deleteNode(root->right, succ->data)` recursively?",
    shortAnswer: "It avoids scanning down from `root->right` a second time! Care is needed for TWO sub-cases: (A) `succParent == root` (`succ` is `root->right`, so `root->right = succ->right`), vs (B) `succParent != root` (`succParent->left = succ->right`), then `root->data = succ->data; free(succ);`.",
    explanation: "Standard textbook recursion (`deleteNode(root->right, succ->data)`) is shorter and less error-prone, while tracking `succParent` saves stack depth and one redundant walk.",
    hint: "Always test when `root->right` itself is the Inorder Successor (`succParent == root`)!"
  },
  {
    id: 25,
    level: "moderate",
    question: "Can deleting a node in an ordinary (unbalanced) BST EVER increase the tree's height?",
    shortAnswer: "No — removing a node from an unbalanced BST either keeps the height unchanged (if deeper leaves still exist on another branch) or decreases the height by 1 (never increases it).",
    explanation: "Case 1 and Case 2 only shorten or remove branches, and Case 3 only removes the Inorder Successor/Predecessor at depth `>= root` without pushing other nodes deeper.",
    hint: "Check all 3 deletion cases: none move any subtree downward!"
  },
  {
    id: 26,
    level: "basic",
    question: "If you call `root = deleteNode(root, x);` on an empty tree (`root == NULL`), what must the function immediately return?",
    shortAnswer: "`return NULL;` immediately before touching `root->data`.",
    explanation: "This base case safely handles both empty trees (`root == NULL` initially) and keys not found after walking off a leaf (`NULL` reached).",
    hint: "Always guard `if (root == NULL) return NULL;` at line 1."
  },
  {
    id: 27,
    level: "moderate",
    question: "How does BST Deletion handle duplicate keys when each node stores an `int count;` frequency counter instead of separate duplicate nodes?",
    shortAnswer: "When `key == root->data` and `root->count > 1`, simply decrement `root->count--` and return `root` without freeing the node or changing any pointers! Only perform structural deletion when `root->count == 1`.",
    explanation: "Using a frequency count makes deleting duplicate copies an O(1) counter decrement with zero pointer relinking!",
    hint: "Decrement the count until the last remaining copy is deleted."
  },
  {
    id: 28,
    level: "moderate",
    question: "Suppose you want to delete ALL nodes in a BST whose keys are strictly less than `L` or greater than `R` (`trimBST(root, L, R)`). Which subtrees can be pruned and freed cleanly?",
    shortAnswer: "If `root->data < L`, discard `root->left` (post-order free) AND `root` itself, returning `trimBST(root->right, L, R)`. Symmetrically if `root->data > R`, discard `root->right` + `root` and return `trimBST(root->left, L, R)`!",
    explanation: "Because every node in `root->left` is `< root->data < L`, the entire left subtree falls outside `[L, R]` and cannot contain any surviving keys!",
    hint: "Don't forget to `free()` pruned subtrees in C to avoid memory leaks!"
  },
  {
    id: 29,
    level: "advanced",
    question: "In an AVL tree, why is Case 3 (two-child node deletion) reduced to Case 1 or Case 2 BEFORE checking balance factors on the way back up?",
    shortAnswer: "Replacing `node->key` with `succ->key` and recursively deleting `succ` from `node->right` guarantees the structurally removed physical node has at most 1 child, and unwinding the recursion re-checks balance factors from `succ`'s parent all the way up to `root`!",
    explanation: "That recursion unwind path automatically updates `height` and runs LL/RR/LR/RL rotations at every affected ancestor along the path to `succ`.",
    hint: "Think about the path from `node` down to `succ` during recursion unwinding."
  },
  {
    id: 30,
    level: "basic",
    question: "When checking your pen-and-paper BST deletion steps for a 2-child node X, why is picking a random leaf from X's right subtree (instead of the MINIMUM node of X->right) WRONG?",
    shortAnswer: "Because any larger leaf in `X->right` would violate BST ordering: nodes in `X->right` smaller than that leaf would incorrectly sit to the RIGHT of the new root!",
    explanation: "ONLY the minimum of `X->right` (Inorder Successor) or maximum of `X->left` (Inorder Predecessor) sits cleanly between all keys in `X->left` and all remaining keys in `X->right`.",
    hint: "The replacement value MUST be `<` every remaining key in `X->right` and `>` every key in `X->left`."
  }
];

export default questions;
