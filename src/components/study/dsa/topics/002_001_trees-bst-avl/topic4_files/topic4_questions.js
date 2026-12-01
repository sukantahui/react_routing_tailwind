const questions = [
  {
    id: 1,
    level: "basic",
    question: "Why does iterative BST Search use O(1) auxiliary space while recursive BST Search uses O(h) space?",
    shortAnswer: "Iterative search reuses a single `curr` pointer inside a `while` loop, whereas recursion pushes a stack frame for every ancestor visited.",
    explanation: "Because BST Search only ever follows ONE path downward (never backtracking to both left and right children), it is strictly tail-recursive and compiles cleanly into an O(1)-space loop.",
    hint: "How many child branches do we follow at each comparison step: 1 or 2?"
  },
  {
    id: 2,
    level: "basic",
    question: "How do you find the MINIMUM and MAXIMUM keys inside any valid non-empty BST?",
    shortAnswer: "Minimum: follow `left` pointers until `left == NULL`. Maximum: follow `right` pointers until `right == NULL`.",
    explanation: "You do NOT need to check every node! Smaller keys always sit left and larger keys always sit right, so both take O(h) time.",
    hint: "Does the Minimum node EVER have a left child?",
    codeExample: "while (curr->left != NULL) curr = curr->left; // Min"
  },
  {
    id: 3,
    level: "moderate",
    question: "What is the maximum number of node comparisons needed to search for a key in a perfectly balanced BST of 1,000,000 nodes?",
    shortAnswer: "At most 20 comparisons! (Because 2^20 = 1,048,576).",
    explanation: "Each comparison cuts the remaining search space in half. Even with 1 million elements, height is ~20 levels — compared to 1,000,000 checks in an unsorted linked list!",
    hint: "Calculate ceil(log2(1,000,000))."
  },
  {
    id: 4,
    level: "moderate",
    question: "If you search for key 65 in BST [50, 30, 70, 20, 40, 60, 80], trace the exact sequence of nodes visited and state why search stops.",
    shortAnswer: "50 -> 70 -> 60 -> NULL (3 comparisons, NOT FOUND).",
    explanation: "65 > 50 (right to 70) -> 65 < 70 (left to 60) -> 65 > 60 (right hits NULL -> Search Miss!).",
    hint: "Notice we never look at 30, 20, 40, or 80!"
  },
  {
    id: 5,
    level: "moderate",
    question: "In GATE/University MCQs: Which of these node-visit sequences CANNOT be a valid BST search path for key 363?",
    shortAnswer: "Any sequence where a later node violates a previously established bound (e.g., [925, 202, 911, 240, 912, 245, 363] — wait: 912 > 911 violates going left at 911!).",
    explanation: "Every left turn (`target < X`) sets an upper ceiling `X` on ALL future visited nodes; every right turn (`target > Y`) sets a lower floor `Y` on ALL future nodes. If any later number leaves `(floor, ceiling)`, that trace is impossible!",
    hint: "At 911, 363 < 911 so we went LEFT — therefore every node visited after 911 MUST stay < 911!"
  },
  {
    id: 6,
    level: "moderate",
    question: "Define Floor(x) and Ceil(x) in a BST and trace Floor(58) and Ceil(58) on [50, 30, 70, 20, 40, 55, 60, 80].",
    shortAnswer: "Floor(58) = 55 (largest key <= 58); Ceil(58) = 60 (smallest key >= 58).",
    explanation: "Searching 58 visits 50 (50<58 -> floor=50, go right), 70 (70>58 -> ceil=70, go left), 60 (60>58 -> ceil=60, go left), 55 (55<58 -> floor=55, go right -> NULL).",
    hint: "Update Floor whenever going right from a smaller node; update Ceil whenever going left from a larger node!"
  },
  {
    id: 7,
    level: "basic",
    question: "When `curr->data == key` is checked FIRST inside the `while` loop, how many comparisons does finding the Root take?",
    shortAnswer: "Exactly 1 comparison!",
    explanation: "Root is examined on iteration 1 (`curr == root`). If `key == root->data`, we return immediately.",
    hint: "Best case of BST Search is O(1) at the Root!"
  },
  {
    id: 8,
    level: "basic",
    question: "What is the WORST-CASE time complexity of searching a BST, and when does it occur?",
    shortAnswer: "O(N) comparisons — when the BST is completely skewed (like a sorted chain of N nodes) and the target is at the bottom or missing.",
    explanation: "If height h == N, stepping from node to node checks all N nodes before hitting the bottom leaf or NULL.",
    hint: "Search time is always proportional to Height h."
  },
  {
    id: 9,
    level: "moderate",
    question: "Does the Minimum node of a BST HAVE to be a leaf node (0 children)?",
    shortAnswer: "NO! It is guaranteed to have `left == NULL`, NOT `right == NULL` — it can still have a right child!",
    explanation: "Consider [50, 30, 40, 70]. The minimum key is 30 (`30->left == NULL`), yet 30 has a right child 40! So `findMin` stops at `curr->left == NULL`, NOT at leaf!",
    hint: "What if the minimum element is the root of a right-skewed chain [10 -> 20 -> 30]?"
  },
  {
    id: 10,
    level: "advanced",
    question: "How do you find the Inorder Successor of an arbitrary key X inside a BST in O(h) time WITHOUT parent pointers?",
    shortAnswer: "If X has a right subtree, take `findMin(X->right)`. Otherwise, search from Root recording `succ = curr` every time you step LEFT (`X < curr->data`)!",
    explanation: "Even when X has no right child, its Inorder Successor is the deepest ancestor whose LEFT branch contains X! Walking down from Root naturally captures that ancestor.",
    hint: "It works identically to finding `Ceil` for `X + 1`!"
  },
  {
    id: 11,
    level: "basic",
    question: "Why does `searchRecursive(root->left, key)` never return to inspect `root->right`?",
    shortAnswer: "Because all keys in `root->right` are strictly `> root->data`, whereas `key < root->data` guarantees `key` cannot exist on the right side.",
    explanation: "This pruning of half the tree on each comparison is the core efficiency advantage of BSTs over general Binary Trees (which must search BOTH left and right in O(N) time!).",
    hint: "Compare O(h) BST Search vs O(N) General Binary Tree Search!"
  },
  {
    id: 12,
    level: "moderate",
    question: "If you store `[10, 20, 30, 40, 50]` in a right-skewed BST and search for 5, how many comparisons happen?",
    shortAnswer: "Only 1 comparison! (5 < 10 -> steps left -> immediately hits NULL!).",
    explanation: "A skewed tree is slow ONLY on the skewed direction! Since 10->left is NULL, searching anything smaller than 10 misses in O(1) time!",
    hint: "Where does `curr` step on 5 < 10?"
  },
  {
    id: 13,
    level: "advanced",
    question: "In C, why do `findMin(NULL)` and `findMax(NULL)` require a guard `if (root == NULL) return NULL;` before dereferencing `root->left`?",
    shortAnswer: "Calling `NULL->left` inside `while (root->left != NULL)` immediately triggers a Segmentation Fault (SIGSEGV) on an empty tree!",
    explanation: "Always check `root != NULL` before reading `root->left` or `root->data`.",
    hint: "Think about what happens when the tree is empty."
  },
  {
    id: 14,
    level: "basic",
    question: "Between Hash Tables (O(1) average lookup) and BSTs (O(log N) lookup), why do databases still rely heavily on search trees?",
    shortAnswer: "Search trees keep keys in sorted order, enabling O(log N + K) Range Queries (`BETWEEN low AND high`), Min/Max, Floor/Ceil, and sorted scans — which Hash Tables cannot do!",
    explanation: "A hash table scrambles key order, making `SELECT * WHERE salary BETWEEN 40000 AND 60000` require an O(N) scan, whereas search trees jump straight to 40000 and walk sorted links.",
    hint: "Can a Hash Table find Floor(x) or Range [L, R] without scanning everything?"
  },
  {
    id: 15,
    level: "moderate",
    question: "Suppose we search for key K inside a BST. When `K < curr->data`, what happens to all keys inside `curr->right`?",
    shortAnswer: "Every key in `curr->right` (including `curr` itself) is strictly eliminated from consideration in O(1) time.",
    explanation: "Since all right-subtree keys are `> curr->data > K`, none of them can possibly equal K.",
    hint: "Transitivity of `<`: if K < curr and curr < right_key, then K < right_key."
  },
  {
    id: 16,
    level: "moderate",
    question: "How do you compute the Inorder PREDECESSOR of an arbitrary key X inside a BST in O(h) time WITHOUT parent pointers?",
    shortAnswer: "Mirror of Successor: if X has a `left` child, return `findMax(X->left)`; otherwise walk from root tracking the deepest ancestor where `curr->data < X` (whenever moving right).",
    explanation: "An ancestor `curr` is smaller than X only at turns where X goes into `curr->right`. Updating `pred = curr` on every right turn guarantees `pred` ends as the largest key `< X`.",
    hint: "Symmetry: Successor saves last LEFT turn; Predecessor saves last RIGHT turn."
  },
  {
    id: 17,
    level: "moderate",
    question: "How can you perform a Range Search (`print all keys K such that L <= K <= R`) in a BST efficiently without scanning the entire tree?",
    shortAnswer: "Pruned Inorder DFS: recurse into `root->left` ONLY if `root->data > L`, print `root->data` if `L <= root->data <= R`, and recurse into `root->right` ONLY if `root->data < R`.",
    explanation: "Pruning subtrees outside `[L, R]` skips irrelevant branches cleanly, achieving `O(h + k)` time where `k` is the number of matching keys output in sorted order!",
    hint: "If `root->data <= L`, can any key smaller than `root->data` be >= L?"
  },
  {
    id: 18,
    level: "advanced",
    question: "Suppose we search for a key `x` that does NOT exist in a BST, and the search path terminates at leaf `p` (actually hitting `NULL` below `p`). What is the relationship between `p` and `x`?",
    shortAnswer: "The last visited node `p` MUST be either `Floor(x)` (if search stepped right from `p`) or `Ceil(x)` (if search stepped left from `p`)!",
    explanation: "Every turn left establishes a tighter upper bound (`Ceil`) and every turn right establishes a tighter lower bound (`Floor`). The final node reached before `NULL` is immediately adjacent to `x` in sorted order!",
    hint: "Think about where `x` would be inserted if you ran `insert(x)` immediately after the failed search."
  },
  {
    id: 19,
    level: "basic",
    question: "Why is `findMax(root)` in an arbitrary BST NOT guaranteed to visit the right-most leaf at the deepest level of the tree?",
    shortAnswer: "Because `findMax` simply follows `right` pointers until `curr->right == NULL`; deeper leaves can exist inside left subtrees if those subtrees grew taller.",
    explanation: "The maximum key is the node with `right == NULL` along the spine starting at root (`root -> right -> right...`), regardless of depth elsewhere in the tree.",
    hint: "Compare depth of `100` in `[50, 20, 100, 10, 5, 1]`."
  },
  {
    id: 20,
    level: "moderate",
    question: "In the GATE 'valid BST search sequence' rule, suppose we search for 500 and the candidate sequence is `[200, 900, 300, 250, 500]`. Is this sequence valid or invalid?",
    shortAnswer: "INVALID! After seeing 200 -> right to 900 -> left to 300, our search window is strictly `(200, 900)`, and after `300` -> right? No: `250 < 300` goes LEFT of 300, updating upper bound to 300 (`(200, 300)`), which makes target 500 impossible and forbids visiting 500!",
    explanation: "Also: if target is 500 > 300, the search at 300 MUST step right (> 300), NEVER left to 250!",
    hint: "Check the direction taken at 300 when searching for target 500!"
  },
  {
    id: 21,
    level: "moderate",
    question: "How do you find the `k-th` largest element in a BST using O(h + k) time and zero extra array memory?",
    shortAnswer: "Perform Reverse Inorder traversal (`Right -> Root -> Left`) with a counter initialized to `k`, decrementing on each visit and stopping immediately when `count == k`.",
    explanation: "Just as standard Inorder yields ascending elements (`k`-th smallest), Reverse Inorder visits descending elements (`k`-th largest) directly.",
    hint: "Visit Right subtree before Left subtree."
  },
  {
    id: 22,
    level: "basic",
    question: "In C, why does `return (root->data == key) ? root : ...;` fail on an empty tree if you don't check `root == NULL` first?",
    shortAnswer: "Dereferencing `root->data` when `root == NULL` immediately triggers a segmentation fault (undefined behavior).",
    explanation: "Every recursive or iterative search function must check `if (root == NULL) return NULL;` before inspecting `root->data`.",
    hint: "Null guard must always precede pointer dereference `->`."
  },
  {
    id: 23,
    level: "advanced",
    question: "Can you find two keys `(a, b)` in a BST that sum to a target `S` (Two-Sum in BST) in O(N) time and O(h) space without copying all elements into an array?",
    shortAnswer: "YES! Use two synchronized iterative stacks: one running Forward Inorder (from minimum up) and one running Reverse Inorder (from maximum down), converging just like sorted-array Two Pointers!",
    explanation: "Keeping only the active root-to-node paths on two explicit stacks gives O(h) space (instead of O(N) array space) while touching each node at most once in O(N) time.",
    hint: "Simulate a left pointer (next smallest) and right pointer (next largest) with two stacks."
  },
  {
    id: 24,
    level: "moderate",
    question: "If a BST stores floating-point keys (`double`) instead of `int`, what danger arises when testing exact equality `curr->data == key` during search?",
    shortAnswer: "Floating-point rounding error (e.g., `0.1 + 0.2 != 0.3` in IEEE-754) can cause exact `==` comparisons to miss keys; instead use an epsilon tolerance `fabs(curr->data - key) < EPS` carefully.",
    explanation: "Standard integer/string comparators are exact, whereas IEEE-754 floats often require epsilon tolerance or fixed-point integer representations.",
    hint: "Recall IEEE-754 representation precision limits for decimals."
  },
  {
    id: 25,
    level: "moderate",
    question: "Given a BST with N nodes and balanced height `h = ceil(log2(N + 1))`, why is an unsuccessful search often SLIGHTLY slower on average than a successful search?",
    shortAnswer: "A successful search stops as soon as `curr->data == key` (including shallow internal nodes), whereas EVERY unsuccessful search must travel all the way down to a `NULL` leaf slot!",
    explanation: "Over half of all nodes sit near the bottom level anyway, yet internal matches finish early while missed lookups always pay full path length.",
    hint: "Where does a failed search ALWAYS end?"
  },
  {
    id: 26,
    level: "basic",
    question: "In the C function `BSTNode* searchBST(BSTNode *root, int key)`, why should the pointer return `const BSTNode*` (or treat the returned pointer read-only) in pure query APIs?",
    shortAnswer: "To prevent callers from accidentally corrupting the BST invariant by overwriting `foundNode->data = newValue;` directly instead of deleting and re-inserting!",
    explanation: "Mutating `node->data` in place can silently break `left < node < right`, turning future searches into bugs.",
    hint: "Changing a key in place without moving the node violates BST ordering."
  },
  {
    id: 27,
    level: "moderate",
    question: "If a BST is constructed over C strings (`char *`) instead of integers, what replaces `key < curr->data` inside `search()`?",
    shortAnswer: "`int cmp = strcmp(key, curr->key);` — go left if `cmp < 0`, return `curr` if `cmp == 0`, go right if `cmp > 0`.",
    explanation: "Comparing strings with `<` or `==` in C only compares memory addresses (`char *` pointers), NOT characters! `strcmp` compares lexicographical contents and calling it once avoids scanning strings twice.",
    hint: "Save `strcmp()`'s result in an `int` so you don't scan the string twice."
  },
  {
    id: 28,
    level: "advanced",
    question: "Suppose we have a BST where every search key is equally likely, vs a skewed workload where 1 key is searched 95% of the time. Which self-adjusting BST moves frequently searched keys closer to the root automatically?",
    shortAnswer: "A **Splay Tree** — after every search (or access), it rotates ('splays') the accessed node all the way up to the root!",
    explanation: "Unlike static BSTs or strict AVL trees, Splay Trees achieve O(log N) amortized time plus temporal locality speedup (O(1) repeat hits for hot keys) without storing balance factors!",
    hint: "Think of a self-adjusting tree that rotates searched items to the root."
  },
  {
    id: 29,
    level: "moderate",
    question: "Given BST `[50, 25, 75, 10, 35, 60, 90]`, what are `Floor(35)`, `Ceil(35)`, `Floor(40)`, and `Ceil(40)`?",
    shortAnswer: "`Floor(35) = 35`, `Ceil(35) = 35` (exact match); `Floor(40) = 35`, `Ceil(40) = 50`.",
    explanation: "When `x = 35` exists in the tree, both Floor (`<= 35`) and Ceil (`>= 35`) equal `35`. For missing `40`, largest `<= 40` is `35` and smallest `>= 40` is `50`.",
    hint: "Exact match equals both Floor and Ceil!"
  },
  {
    id: 30,
    level: "basic",
    question: "How many nodes in total exist in a Binary Search Tree if `findMin(root)` and `findMax(root)` return the EXACT SAME node pointer?",
    shortAnswer: "Exactly 1 node (`root`). Any 1-node tree has `findMin(root) == findMax(root) == root`; conversely, if `root` had any child with a distinct key, `min` and `max` would differ.",
    explanation: "Because standard BST keys are distinct, any child below `root` would be strictly `< root` or `> root`, forcing `findMin != findMax`. Therefore `findMin(root) == findMax(root)` (non-NULL) guarantees `N == 1`.",
    hint: "If root has either a left or right child, min and max cannot be the same node."
  }
];

export default questions;
