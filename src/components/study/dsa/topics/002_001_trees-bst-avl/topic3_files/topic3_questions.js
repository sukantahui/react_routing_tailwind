const questions = [
  {
    id: 1,
    level: "basic",
    question: "Where is a newly inserted key ALWAYS placed during standard (unbalanced) BST insertion?",
    shortAnswer: "As a new LEAF node attached to a previously NULL child pointer (we never shift existing nodes).",
    explanation: "Insertion searches down the tree exactly like Lookup until hitting a NULL pointer, then allocates and links the new node directly at that NULL slot.",
    hint: "Does plain BST insertion ever rotate or move old nodes?"
  },
  {
    id: 2,
    level: "basic",
    question: "Given insertion order [50, 30, 70, 20, 40], which node MUST be the Root of the BST?",
    shortAnswer: "50 — the very first element inserted into an empty BST always becomes the Root.",
    explanation: "Before inserting 50, root is NULL, so createNode(50) becomes the root. Every later insertion starts comparing at 50.",
    hint: "When root == NULL, what does `insert(NULL, 50)` return?"
  },
  {
    id: 3,
    level: "moderate",
    question: "Why does inserting N elements in strictly ascending order [1, 2, 3, ..., N] take O(N^2) total time in an unbalanced BST?",
    shortAnswer: "The i-th insertion traverses a chain of length (i - 1) right pointers, summing 0 + 1 + 2 + ... + (N - 1) = N(N-1)/2 = O(N^2).",
    explanation: "Because every new key is larger than all previous keys, the BST degrades into a right-skewed chain of height N instead of O(log N).",
    hint: "How many comparisons does inserting key `i` take when keys `1..i-1` form a single straight chain?"
  },
  {
    id: 4,
    level: "moderate",
    question: "In `insertRecursive(BSTNode *root, int key)`, why must the caller assign `root = insertRecursive(root, key);`?",
    shortAnswer: "When the tree is initially empty (`root == NULL`), the function allocates the new root node and returns its address — ignoring the return value leaves `root == NULL`!",
    explanation: "Because C passes pointers by value, reassigning the local parameter `root` inside `insertRecursive` does not modify the caller's pointer variable unless you return the new pointer (or pass `BSTNode**`).",
    hint: "Think about inserting the very first node into an empty tree.",
    codeExample: "root = insertRecursive(root, 50); // Captures initial root!"
  },
  {
    id: 5,
    level: "basic",
    question: "What advantage does Iterative BST Insertion (`while (curr != NULL)`) have over Recursive Insertion?",
    shortAnswer: "O(1) auxiliary space — it eliminates recursion stack frames, avoiding stack overflow on deeply skewed trees (e.g., N = 100,000).",
    explanation: "Recursive insertion pushes up to `h` stack frames (which can crash with a stack overflow if `h = 100,000` on a skewed tree). Iterative insertion uses just two pointer variables (`curr` and `parent`) in constant O(1) memory.",
    hint: "What happens to the C call stack when inserting 200,000 sorted integers recursively?"
  },
  {
    id: 6,
    level: "moderate",
    question: "When writing `insertIterative`, why is the `parent` pointer necessary once the `while (curr != NULL)` loop finishes?",
    shortAnswer: "When the loop ends, `curr` IS `NULL` — you can no longer read `curr->data` or attach to `curr`, so `parent` tells you which node adopts the new child!",
    explanation: "Before stepping `curr = curr->left` or `curr->right`, we save `parent = curr`. After the loop stops at `curr == NULL`, `key < parent->data` picks `parent->left = newNode` vs `parent->right = newNode`.",
    hint: "If `curr` becomes NULL, how do you step back one level without a parent pointer?"
  },
  {
    id: 7,
    level: "basic",
    question: "Trace on paper: Insert [30, 10, 50, 20, 40] into an empty BST. What is the parent of 40 and on which side does 40 attach?",
    shortAnswer: "Parent is 50, and 40 attaches as 50->left.",
    explanation: "30 is root. 10 < 30 -> 30->left. 50 > 30 -> 30->right. 20 < 30 -> 20 > 10 -> 10->right. 40 > 30 -> 40 < 50 -> 50->left.",
    hint: "Start at 30: 40 > 30 (right to 50), 40 < 50 (left!)."
  },
  {
    id: 8,
    level: "moderate",
    question: "Suppose you want to insert duplicate key 40 into a BST that already contains 40. What happens in `insertIterative` if you forgot to free `newNode` before returning early on duplicate?",
    shortAnswer: "A heap memory leak (`malloc`ed `newNode` is orphaned without any pointer referencing it).",
    explanation: "If you pre-allocate `newNode = createNode(key)` before walking the tree and then encounter `key == curr->data`, you MUST call `free(newNode)` (or only `malloc` after confirming no duplicate exists!).",
    hint: "Look at `malloc` placement inside iterative insertion!"
  },
  {
    id: 9,
    level: "advanced",
    question: "Given a sorted array of 7 elements [10, 20, 30, 40, 50, 60, 70], in what insertion order should you insert them to build a PERFECTLY BALANCED BST without rotations?",
    shortAnswer: "Pick the middle first (40), then medians of left & right halves: [40, 20, 60, 10, 30, 50, 70].",
    explanation: "Inserting the midpoint recursively splits remaining keys evenly at every level, yielding height 3 instead of height 7!",
    hint: "Binary-search-midpoint insertion order creates balanced BSTs!"
  },
  {
    id: 10,
    level: "moderate",
    question: "True or False: If two sequences contain the same set of keys inserted in different orders, they ALWAYS build the same BST.",
    shortAnswer: "FALSE — insertion order strictly determines which key becomes the root and the exact tree shape!",
    explanation: "For instance, [10, 20, 30] puts 10 at root (skewed chain), whereas [20, 10, 30] puts 20 at root (balanced V-shape).",
    hint: "Compare inserting 10 first vs inserting 20 first."
  },
  {
    id: 11,
    level: "moderate",
    question: "In a BST, how many total comparisons does inserting key 25 take in tree [50, 30, 70, 20, 40]?",
    shortAnswer: "3 comparisons (against 50, 30, and 20) before attaching to 20->right.",
    explanation: "25 < 50 (left to 30) -> 25 < 30 (left to 20) -> 25 > 20 (right is NULL -> attach!). Total = 3 node comparisons.",
    hint: "Count every non-NULL node you visit on the root-to-leaf path."
  },
  {
    id: 12,
    level: "basic",
    question: "What is the time complexity of inserting ONE key into a balanced BST of N nodes?",
    shortAnswer: "O(log N) comparisons (and O(h) in general where h is height).",
    explanation: "Each comparison discards half of a balanced subtree, reaching a NULL leaf slot in O(log N) steps.",
    hint: "Equal to the height of the tree."
  },
  {
    id: 13,
    level: "moderate",
    question: "In an exam, if you are asked to build a BST from [25, 15, 50, 10, 22, 35, 70, 18, 24], what should you ALWAYS check after finishing your drawing?",
    shortAnswer: "Count nodes (9) AND read the Inorder traversal (Left-Root-Right) to verify all 9 keys appear in sorted order [10, 15, 18, 22, 24, 25, 35, 50, 70].",
    explanation: "Misplacing a single arrow (e.g. putting 18 as right child of 22 instead of left child) breaks the sorted Inorder sequence immediately.",
    hint: "Count nodes first, then check Inorder!"
  },
  {
    id: 14,
    level: "advanced",
    question: "Can plain BST insertion EVER decrease the height of a tree?",
    shortAnswer: "No — inserting a key only fills an existing NULL slot, so height either stays the same or increases by 1.",
    explanation: "Only self-balancing rotations (AVL/Red-Black) or deletion can reduce tree height; standard BST insertion is purely additive at the frontier.",
    hint: "We never remove or rotate existing nodes during standard insert."
  },
  {
    id: 15,
    level: "moderate",
    question: "If duplicate keys are allowed via the rule 'if key >= root->data, go RIGHT', how does searching for ALL occurrences of a duplicate key change?",
    shortAnswer: "Search cannot stop at the first match! It must continue searching down the right subtree until hitting NULL to find every copy.",
    explanation: "Putting `int count;` inside one node is much cleaner and keeps Search O(h) single-stop!",
    hint: "If duplicates go right, another copy might sit below root->right->left!"
  },
  {
    id: 16,
    level: "moderate",
    question: "Given Preorder traversal [40, 20, 10, 30, 60, 50, 70], if you insert these values one by one in that exact order into an empty BST, what Preorder traversal does the resulting BST have?",
    shortAnswer: "The EXACT SAME Preorder `[40, 20, 10, 30, 60, 50, 70]`!",
    explanation: "Inserting the Preorder sequence of any valid BST into an empty BST always reconstructs that exact BST topology because every parent arrives strictly before its children.",
    hint: "Notice each parent precedes its left and right subtrees in Preorder."
  },
  {
    id: 17,
    level: "basic",
    question: "Does inserting the Postorder traversal of a BST in forward order rebuild the original BST?",
    shortAnswer: "NO! Forward Postorder puts leaves before their parents; instead, inserting Postorder in REVERSE order (which puts Root before Right and Left) rebuilds the original BST!",
    explanation: "Forward Postorder puts leaves first and root last, completely scrambling the shape; reversing Postorder puts the root first so every ancestor is already inserted before its descendants.",
    hint: "In which order must an ancestor arrive relative to its descendants during BST insertion?"
  },
  {
    id: 18,
    level: "moderate",
    question: "In C, if you pass `BSTNode **rootRef` (double pointer) to `void insertVoid(BSTNode **rootRef, int key)`, how does that eliminate returning the new root?",
    shortAnswer: "Walking `BSTNode **curr = rootRef` lets `while (*curr != NULL)` descend directly to the exact `NULL` child pointer slot (`root`, `parent->left`, or `parent->right`) and assign `*curr = createNode(key)` in one loop without a separate `parent` pointer!",
    explanation: "This Linus-Torvalds-style double-pointer idiom treats the root pointer and child pointers uniformly, eliminating the `if (parent == NULL)` special case.",
    hint: "Hold the address of the pointer variable that will receive the new node."
  },
  {
    id: 19,
    level: "basic",
    question: "What happens inside `createNode(int key)` if you forget `node->left = NULL; node->right = NULL;` after calling `malloc(sizeof(BSTNode))`?",
    shortAnswer: "`left` and `right` hold uninitialized garbage addresses from the heap, causing undefined behavior / segmentation faults during future insertions and traversals!",
    explanation: "Unlike `calloc`, `malloc` does NOT zero memory. Leaving child pointers uninitialized means `curr != NULL` keeps descending into invalid memory.",
    hint: "Does `malloc()` zero out allocated heap memory?"
  },
  {
    id: 20,
    level: "moderate",
    question: "Trace on paper: Insert [50, 20, 70, 60, 80, 65] into an empty BST. Which node is the parent of 65 and which pointer holds it?",
    shortAnswer: "Parent is 60; 65 attaches as `60->right` (`50 -> 70 -> 60 -> right(65)`).",
    explanation: "Path for 65: `65 > 50` (right to 70) -> `65 < 70` (left to 60) -> `65 > 60` (right is NULL, attach 65).",
    hint: "Follow comparisons starting at root 50: right, left, right."
  },
  {
    id: 21,
    level: "advanced",
    question: "How many distinct permutations of {1, 2, 3} produce the EXACT SAME balanced 3-node BST (root = 2, left = 1, right = 3)?",
    shortAnswer: "2 permutations: `[2, 1, 3]` and `[2, 3, 1]`.",
    explanation: "The root 2 MUST be inserted first; afterward 1 and 3 are independent subtrees and can be inserted in either relative order (2! / (1! * 1!) = 2 ways).",
    hint: "First element must be 2; count relative orderings of left and right children."
  },
  {
    id: 22,
    level: "moderate",
    question: "Suppose you insert `[10, 50, 20, 40, 30]` sequentially into an empty BST. What shape does the resulting tree take?",
    shortAnswer: "A zig-zagging degenerate chain of height 5 (every node has degree 1 except leaf 30): `10 -> R:50 -> L:20 -> R:40 -> L:30`.",
    explanation: "Alternating minimum and maximum keys (`10, 50, 20, 40, 30`) produces worst-case height `N` just like strictly sorted sequences!",
    hint: "Trace each insertion one by one — every new key enters the remaining sub-interval."
  },
  {
    id: 23,
    level: "basic",
    question: "Which existing node pointers change during a SINGLE unbalanced BST insertion into a non-empty tree?",
    shortAnswer: "ONLY ONE pointer in the entire existing tree changes: either `parent->left` or `parent->right` flips from `NULL` to `newNode`.",
    explanation: "Plain BST insertion never restructures or rotates upper ancestors — it strictly attaches one new leaf at the bottom.",
    hint: "Compare plain BST insertion (1 pointer edit) vs AVL insertion (may rotate ancestors)."
  },
  {
    id: 24,
    level: "moderate",
    question: "What is the time and auxiliary space complexity of Recursive BST Insertion vs Iterative BST Insertion on a balanced tree of N nodes?",
    shortAnswer: "Both take O(log N) time, while Recursive uses O(log N) call-stack space (O(N) if skewed) and Iterative uses strict O(1) auxiliary space.",
    explanation: "Because recursion pushes one stack frame per visited level, iterative insertion avoids stack-overflow risk if N = 1,000,000 sorted keys arrive.",
    hint: "Iterative loops overwrite one local `curr` variable instead of allocating stack frames."
  },
  {
    id: 25,
    level: "moderate",
    question: "If you represent a BST inside a 1-indexed array (heap layout: `left = 2i`, `right = 2i + 1`) and insert `[1, 2, 3, ..., 20]` in ascending order, how large must the array be?",
    shortAnswer: "At least `2^20` (~1,048,576) slots just to store 20 nodes!",
    explanation: "Each right child multiplies index by `2i + 1`, reaching `2^20 - 1` at depth 20 — demonstrating why linked pointer nodes (`malloc`) or self-balancing rotations are essential for BSTs.",
    hint: "Compute the array index of a 20-level right-skewed chain."
  },
  {
    id: 26,
    level: "basic",
    question: "In `insertRecursive`, why must the base case `if (root == NULL) return createNode(key);` precede the `if (key < root->data)` comparison?",
    shortAnswer: "Because accessing `root->data` when `root == NULL` causes an immediate NULL-pointer dereference crash (Segmentation Fault).",
    explanation: "Checking `root == NULL` first both terminates descent safely at empty child slots and handles inserting into an initially empty tree.",
    hint: "Always check for NULL before reading struct members."
  },
  {
    id: 27,
    level: "advanced",
    question: "You insert N elements into an initially empty unbalanced BST and count comparisons. For which insertion pattern does a single `insert(key)` call perform ZERO key comparisons?",
    shortAnswer: "ONLY when inserting the VERY FIRST key into an empty tree (`root == NULL`)!",
    explanation: "Every subsequent insertion must compare at least once against the root, and any key placed at depth `d` performs `d` key comparisons.",
    hint: "How many comparisons occur when `root == NULL`?"
  },
  {
    id: 28,
    level: "moderate",
    question: "If duplicate handling updates an existing node's `frequency` field instead of inserting a second node, what happens to Tree Height and Search Time as 1,000,000 duplicate copies of `42` arrive?",
    shortAnswer: "Tree height stays completely unchanged (just +1 per `node->freq`), avoiding tree bloat and keeping search bounded by distinct keys.",
    explanation: "Aggregating duplicates with a counter preserves strict distinctness of nodes, simplifies deletion (decrement `freq` until `freq == 0`), and prevents skewed chains of equal keys.",
    hint: "Storing `int freq` keeps one node per unique key."
  },
  {
    id: 29,
    level: "moderate",
    question: "Trace on paper: Insert [50, 30, 70, 20, 40, 60, 80, 35] into an empty BST. What is the Inorder traversal and what is the height (node count) of the tree?",
    shortAnswer: "Inorder is `[20, 30, 35, 40, 50, 60, 70, 80]`; height (1-based) is 4 levels (`50 -> 30 -> 40 -> 35`).",
    explanation: "Regardless of insertion sequence, Inorder of any valid BST always equals the sorted set of inserted keys; `35` creates a 4th level under `40->left`.",
    hint: "Sort all numbers for Inorder; trace where 35 lands under 30 and 40."
  },
  {
    id: 30,
    level: "basic",
    question: "What common bug happens in `main()` if a student writes `insertIterative(root, 50);` passing `BSTNode *root` by VALUE when `root == NULL`?",
    shortAnswer: "`insertIterative` allocates node 50 inside its local parameter `root`, returns (or ignores return value), and `main()`'s `root` stays `NULL`, leaking node 50!",
    explanation: "C passes pointers by value! To update an empty tree's `root` in `main()`, either return the updated root (`root = insertIterative(root, 50);`) or pass `&root` (`BSTNode **`).",
    hint: "Remember C call-by-value semantics for pointer parameters."
  }
];

export default questions;
