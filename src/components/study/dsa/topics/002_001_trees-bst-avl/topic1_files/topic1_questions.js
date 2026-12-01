const questions = [
  {
    id: 1,
    question: "In what order are nodes visited during a Preorder traversal of a binary tree?",
    options: [
      "Root -> Left Subtree -> Right Subtree",
      "Left Subtree -> Root -> Right Subtree",
      "Left Subtree -> Right Subtree -> Root",
      "Level by level from top to bottom"
    ],
    answer: "Root -> Left Subtree -> Right Subtree",
    explanation: "Preorder processes the current Root node first, then recursively traverses the entire Left subtree, and finally the Right subtree."
  },
  {
    id: 2,
    question: "Which traversal produces keys in strictly non-decreasing (sorted) order when run on a valid Binary Search Tree (BST)?",
    options: [
      "Inorder (Left -> Root -> Right)",
      "Preorder (Root -> Left -> Right)",
      "Postorder (Left -> Right -> Root)",
      "Level-Order (Breadth-First Search)"
    ],
    answer: "Inorder (Left -> Root -> Right)",
    explanation: "Because every key in the left subtree is smaller than the root and every key in the right subtree is larger, visiting Left, then Root, then Right emits BST values in sorted ascending order."
  },
  {
    id: 3,
    question: "Given the 7-node perfect binary tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80), what is its Postorder traversal?",
    options: [
      "20, 40, 30, 60, 80, 70, 50",
      "50, 30, 20, 40, 70, 60, 80",
      "20, 30, 40, 50, 60, 70, 80",
      "50, 30, 70, 20, 40, 60, 80"
    ],
    answer: "20, 40, 30, 60, 80, 70, 50",
    explanation: "Postorder visits Left, then Right, then Root: left subtree gives 20, 40, 30; right subtree gives 60, 80, 70; and root 50 is emitted last."
  },
  {
    id: 4,
    question: "What is the Level-Order traversal of the tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80)?",
    options: [
      "50, 30, 70, 20, 40, 60, 80",
      "50, 30, 20, 40, 70, 60, 80",
      "20, 30, 40, 50, 60, 70, 80",
      "20, 40, 60, 80, 30, 70, 50"
    ],
    answer: "50, 30, 70, 20, 40, 60, 80",
    explanation: "Level-Order (BFS) visits level 0 (50), then level 1 left-to-right (30, 70), then level 2 left-to-right (20, 40, 60, 80)."
  },
  {
    id: 5,
    question: "Which auxiliary data structure is naturally required to implement a Breadth-First Level-Order traversal?",
    options: [
      "A FIFO Queue",
      "A LIFO Stack",
      "A Min-Heap",
      "A Hash Table"
    ],
    answer: "A FIFO Queue",
    explanation: "A First-In First-Out (FIFO) queue ensures shallower nodes enqueued earlier are dequeued and expanded before deeper child nodes."
  },
  {
    id: 6,
    question: "When implementing iterative Preorder traversal using an explicit stack, why must `curr->right` be pushed BEFORE `curr->left`?",
    options: [
      "Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first",
      "Because C structs always store right pointers before left pointers",
      "Because pushing left first causes an infinite loop",
      "Because preorder visits the right subtree before the left subtree"
    ],
    answer: "Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first",
    explanation: "Since a stack pops the most recently pushed item (LIFO), pushing right then left ensures the left child is popped and processed immediately next."
  },
  {
    id: 7,
    question: "Which tree traversal order is the ONLY safe recursive order for calling `free(node)` when deallocating an entire binary tree in C?",
    options: [
      "Postorder (Left -> Right -> Root)",
      "Preorder (Root -> Left -> Right)",
      "Inorder (Left -> Root -> Right)",
      "Level-Order without tracking children"
    ],
    answer: "Postorder (Left -> Right -> Root)",
    explanation: "Freeing a parent before visiting its children creates a Use-After-Free bug when reading `root->left` or `root->right`. Postorder frees both subtrees first, then frees the parent safely."
  },
  {
    id: 8,
    question: "In iterative Inorder traversal (`while (curr != NULL || !isEmpty(st))`), what happens immediately after popping a node `curr` from the stack and printing it?",
    options: [
      "Set `curr = curr->right` to explore its right subtree",
      "Set `curr = curr->left` to re-scan its left subtree",
      "Push `curr` back onto the stack",
      "Reset the stack and terminate the loop"
    ],
    answer: "Set `curr = curr->right` to explore its right subtree",
    explanation: "When a node is popped in iterative Inorder, its entire left subtree has already been processed; printing it completes Left and Root, so control moves to `curr->right`."
  },
  {
    id: 9,
    question: "In single-stack iterative Postorder traversal, what is the purpose of the `lastVisited` pointer?",
    options: [
      "To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited",
      "To count how many leaf nodes exist in the tree",
      "To link sibling nodes together into a circular list",
      "To replace the stack completely with O(1) memory"
    ],
    answer: "To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited",
    explanation: "Without `lastVisited`, returning from a right child to a peeked parent would infinitely re-enter the right subtree instead of popping and printing the parent."
  },
  {
    id: 10,
    question: "What is the time complexity of Preorder, Inorder, Postorder, and Level-Order traversals on a binary tree with N nodes?",
    options: [
      "O(N) for all four traversals",
      "O(N log N) for DFS and O(N) for BFS",
      "O(log N) for balanced trees and O(N) for skewed trees",
      "O(N^2) for recursive traversals and O(N) for iterative traversals"
    ],
    answer: "O(N) for all four traversals",
    explanation: "Every traversal visits each of the N nodes a constant number of times and performs O(1) work per node (push/pop or enqueue/dequeue), yielding Theta(N) time."
  },
  {
    id: 11,
    question: "What is the worst-case auxiliary space complexity of recursive DFS (Preorder/Inorder/Postorder) on a right-skewed binary tree of N nodes?",
    options: [
      "O(N) due to N active stack frames on the call stack",
      "O(log N) regardless of tree shape",
      "O(1) because tail recursion eliminates all frames",
      "O(N^2) due to storing pointers at each level"
    ],
    answer: "O(N) due to N active stack frames on the call stack",
    explanation: "A skewed tree of N nodes has height N - 1, so recursion reaches depth N simultaneously on the call stack before unwinding."
  },
  {
    id: 12,
    question: "What is the maximum number of nodes that can reside in the Level-Order BFS queue at the same time in a Perfect Binary Tree of N nodes?",
    options: [
      "Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)",
      "At most log2(N) nodes",
      "At most 2 nodes",
      "Always exactly 1 node"
    ],
    answer: "Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)",
    explanation: "In a perfect binary tree, the bottom level contains (N + 1) / 2 leaves, and all of them occupy the BFS queue simultaneously before being dequeued."
  },
  {
    id: 13,
    question: "What is the auxiliary space complexity of Level-Order BFS on a skewed (chain) binary tree of N nodes?",
    options: [
      "O(1), because each level contains at most 1 node",
      "O(N), because all ancestors remain in the queue",
      "O(log N), matching the tree height",
      "O(N log N), due to dynamic queue resizing"
    ],
    answer: "O(1), because each level contains at most 1 node",
    explanation: "In a skewed tree, each node has at most one child, so dequeueing a node enqueues at most one child; the queue size never exceeds 1."
  },
  {
    id: 14,
    question: "Why is a dynamic linked-list queue (or dynamically resizable circular queue) preferred over a fixed-size array queue for general Level-Order traversal in C?",
    options: [
      "A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity",
      "A fixed array queue cannot store pointers to TreeNode",
      "A linked-list queue runs in O(1) total time for the entire tree instead of O(N)",
      "A linked-list queue never requires calling free() in C"
    ],
    answer: "A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity",
    explanation: "Because a tree's maximum level width can reach up to ~N/2 nodes, a fixed static buffer risks buffer overflow or truncation, whereas a dynamic queue adapts to any width."
  },
  {
    id: 15,
    question: "In a dynamic linked-list queue in C, what subtle bug occurs in `dequeue()` if the final node is removed and `q->rear` is NOT reset to `NULL`?",
    options: [
      "`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls",
      "The tree nodes themselves are freed prematurely",
      "The queue immediately switches from FIFO to LIFO order",
      "`q->front` automatically points back to the root node"
    ],
    answer: "`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls",
    explanation: "When `q->front` becomes NULL after freeing the last QueueNode, failing to set `q->rear = NULL` leaves `rear` pointing to freed heap memory, causing Undefined Behavior on the next `enqueue`."
  },
  {
    id: 16,
    question: "How do you modify standard Level-Order BFS in C to print nodes grouped strictly level by level (each level on a new line)?",
    options: [
      "Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop",
      "Sort the queue after every dequeue operation",
      "Use two stacks instead of a queue",
      "Restart traversal from the root for each level"
    ],
    answer: "Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop",
    explanation: "Taking `levelCount = q->size` before expanding the level freezes the exact count of nodes belonging to the current depth while children added inside the inner loop belong to the next depth."
  },
  {
    id: 17,
    question: "Which pair of traversals is sufficient to uniquely reconstruct ANY binary tree with distinct node values?",
    options: [
      "Inorder combined with either Preorder or Postorder",
      "Preorder combined with Postorder only",
      "Level-Order combined with Preorder only (without Inorder)",
      "Any single traversal alone"
    ],
    answer: "Inorder combined with either Preorder or Postorder",
    explanation: "Preorder or Postorder identifies the root, while Inorder partitions the remaining nodes into exact Left and Right subtrees. Preorder + Postorder alone is ambiguous when a node has a single child."
  },
  {
    id: 18,
    question: "Why might an engineer replace recursive DFS with an explicit heap-allocated stack in production C systems?",
    options: [
      "To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes",
      "Because C does not support recursive function calls on pointers",
      "To reduce the asymptotic time complexity from O(N) to O(log N)",
      "Because recursive functions cannot return void"
    ],
    answer: "To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes",
    explanation: "The OS call stack is fixed and small (often 1-8 MB). A deeply skewed tree can exhaust stack space, whereas an explicit heap stack grows up to available RAM."
  },
  {
    id: 19,
    question: "Which traversal naturally corresponds to evaluating a postfix (Reverse Polish) mathematical expression tree?",
    options: [
      "Postorder (Left -> Right -> Root)",
      "Preorder (Root -> Left -> Right)",
      "Inorder (Left -> Root -> Right)",
      "Level-Order (BFS)"
    ],
    answer: "Postorder (Left -> Right -> Root)",
    explanation: "To evaluate an operator at the Root, both Left and Right operand subtrees must be evaluated first—which is precisely Postorder."
  },
  {
    id: 20,
    question: "If a binary tree has 1 node (only the root with value 99), how do Preorder, Inorder, Postorder, and Level-Order outputs compare?",
    options: [
      "All four traversals emit the exact same single value: 99",
      "Preorder emits 99 first, while Postorder emits nothing",
      "Level-Order fails because there are no children to enqueue",
      "Inorder emits NULL before 99"
    ],
    answer: "All four traversals emit the exact same single value: 99",
    explanation: "With empty left and right subtrees, visiting Root before, between, or after NULL subtrees—or level 0 only—all produce the single element 99."
  },
  {
    id: 21,
    question: "What happens if `enqueue(q, NULL)` is accidentally called for missing child pointers in Level-Order traversal without a NULL check?",
    options: [
      "Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded",
      "The queue automatically ignores NULL pointers in C",
      "The tree automatically balances itself",
      "It converts BFS into Inorder traversal"
    ],
    answer: "Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded",
    explanation: "Pushing NULL pointers into the queue is unnecessary for standard traversal and crashes on `curr->data` unless `if (curr == NULL) continue;` is checked (a trick used only in completeness checks or serialization)."
  },
  {
    id: 22,
    question: "When resizing an explicit dynamic array stack via `realloc(st->items, newCap * sizeof(TreeNode*))`, what is the safe C coding practice?",
    options: [
      "Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`",
      "Pass `NULL` as the size argument to shrink the stack automatically",
      "Call `free(st->items)` immediately before calling `realloc(st->items, ...)`",
      "Never check the return value because `realloc` cannot fail"
    ],
    answer: "Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`",
    explanation: "If `realloc` fails and returns NULL, assigning directly to `st->items` loses the only pointer to the original buffer, causing a memory leak."
  },
  {
    id: 23,
    question: "Which traversal order can serialize a general binary tree (when NULL markers are recorded) or clone a tree top-down in a single pass?",
    options: [
      "Preorder (Root -> Left -> Right)",
      "Inorder (Left -> Root -> Right)",
      "Postorder only without recursion",
      "Reverse Inorder only"
    ],
    answer: "Preorder (Root -> Left -> Right)",
    explanation: "Preorder processes the Root before creating its Left and Right subtrees, making top-down cloning and serialization with NULL sentinels straightforward."
  },
  {
    id: 24,
    question: "In the 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), how many nodes are pushed onto the stack before the VERY FIRST node is printed in iterative Inorder traversal?",
    options: [
      "3 nodes (50, 30, 20)",
      "1 node (50)",
      "2 nodes (50, 30)",
      "7 nodes (the entire tree)"
    ],
    answer: "3 nodes (50, 30, 20)",
    explanation: "Iterative Inorder drills down the left spine from 50 -> 30 -> 20, pushing all 3 nodes onto the stack before popping and printing 20 first."
  },
  {
    id: 25,
    question: "For the same 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), which node is printed FIRST in Preorder, Inorder, Postorder, and Level-Order respectively?",
    options: [
      "Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50",
      "Preorder: 20, Inorder: 20, Postorder: 50, Level-Order: 50",
      "Preorder: 50, Inorder: 30, Postorder: 20, Level-Order: 20",
      "Preorder: 50, Inorder: 50, Postorder: 50, Level-Order: 50"
    ],
    answer: "Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50",
    explanation: "Preorder and Level-Order begin at root 50. Inorder and Postorder descend to the leftmost leaf 20 before printing any node."
  },
  {
    id: 26,
    question: "How does Reverse Inorder traversal (Right → Root → Left) order keys when executed on a valid Binary Search Tree?",
    options: [
      "Strictly descending order (largest to smallest)",
      "Strictly ascending order (smallest to largest)",
      "Level-by-level top to bottom",
      "Leaves before internal nodes"
    ],
    answer: "Strictly descending order (largest to smallest)",
    explanation: "Standard Inorder (Left → Root → Right) yields ascending sorted keys. Reversing the recursive calls to Right → Root → Left visits the maximum key first and descends to the minimum."
  },
  {
    id: 27,
    question: "Which binary tree traversal technique achieves O(N) time and TRUE O(1) auxiliary space (no recursion stack and no explicit heap stack)?",
    options: [
      "Morris Inorder Traversal using temporary threaded right pointers",
      "Level-Order BFS using a linked-list queue",
      "Two-stack iterative Postorder traversal",
      "Standard recursive Preorder traversal"
    ],
    answer: "Morris Inorder Traversal using temporary threaded right pointers",
    explanation: "Morris Traversal temporarily links each node's inorder predecessor's `right` pointer back to the current node, allowing upward return without storing an explicit or call stack, then restores the `NULL` pointer on the second visit."
  },
  {
    id: 28,
    question: "Given Preorder = [A, B, D, E, C, F] and Inorder = [D, B, E, A, F, C], what is the Postorder traversal of this binary tree?",
    options: [
      "[D, E, B, F, C, A]",
      "[D, B, E, F, C, A]",
      "[A, B, D, E, C, F]",
      "[E, D, B, F, C, A]"
    ],
    answer: "[D, E, B, F, C, A]",
    explanation: "Root is `A` (first in Preorder). Splitting Inorder around `A` gives left subtree [D, B, E] (root `B`, left `D`, right `E`) and right subtree [F, C] (root `C`, left `F`). Visiting Left → Right → Root yields D, E, B, F, C, A."
  },
  {
    id: 29,
    question: "Can Preorder and Postorder traversals ALONE uniquely reconstruct an arbitrary binary tree when every node value is distinct?",
    options: [
      "No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)",
      "Yes — any two traversals always uniquely determine any binary tree",
      "Only if the tree is right-skewed",
      "Yes, provided Level-Order has odd height"
    ],
    answer: "No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)",
    explanation: "If node `X` has a single child `Y`, both `X -> left(Y)` and `X -> right(Y)` produce identical Preorder `[X, Y]` and Postorder `[Y, X]`. Without Inorder (or the Full Binary Tree constraint), single-child direction is ambiguous."
  },
  {
    id: 30,
    question: "In a Zig-Zag (Spiral) Level-Order traversal using two stacks `s1` (left-to-right levels) and `s2` (right-to-left levels), in which order should children be pushed onto `s2` when popping from `s1`?",
    options: [
      "Push `curr->left` FIRST, then `curr->right`",
      "Push `curr->right` FIRST, then `curr->left`",
      "Push `curr->right` only if it is a leaf",
      "Sorting the array before pushing"
    ],
    answer: "Push `curr->left` FIRST, then `curr->right`",
    explanation: "Stacks reverse order (LIFO). Pushing `left` then `right` onto `s2` makes `s2` pop `right` before `left` on the next level, producing right-to-left spiral order."
  }
];

export default questions;
