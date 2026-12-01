const questions = [
  {
    id: 1,
    question: "Why can you NOT simply dump raw C TreeNode structs containing `left` and `right` pointers directly to disk with `fwrite` and reload them with `fread` later?",
    options: [
      "Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers",
      "The `fwrite` function refuses to write structs that contain pointer fields in C",
      "Pointers automatically convert to integer zero whenever written to binary files",
      "TreeNode structs cannot be allocated on the heap in standard C"
    ],
    answer: "Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers",
    explanation: "Because of Address Space Layout Randomization (ASLR) and dynamic heap allocation, memory addresses from one run will not point to valid TreeNodes in another run or on another computer."
  },
  {
    id: 2,
    question: "Why is a standard Preorder traversal without null markers (e.g., `10, 20, 30`) insufficient to reconstruct an arbitrary binary tree?",
    options: [
      "Multiple structurally distinct binary trees can produce the exact same Preorder sequence",
      "Preorder traversal skips leaf nodes during recursion",
      "Preorder traversal takes O(N^2) time on balanced trees",
      "Preorder traversal only works on Binary Search Trees"
    ],
    answer: "Multiple structurally distinct binary trees can produce the exact same Preorder sequence",
    explanation: "Without null markers (`#`), you cannot tell whether `30` is the left child of `20`, the right child of `20`, or the right child of `10`."
  },
  {
    id: 3,
    question: "In any binary tree containing N non-null nodes, how many `#` null sentinel markers are emitted by Preorder + `#` serialization?",
    options: [
      "Exactly N + 1 null markers",
      "Exactly N - 1 null markers",
      "Exactly 2N null markers",
      "It depends on whether the tree is left-skewed or balanced"
    ],
    answer: "Exactly N + 1 null markers",
    explanation: "N nodes possess 2N total child pointer slots. Exactly N - 1 slots hold edges to non-null children (all nodes except root), leaving 2N - (N - 1) = N + 1 NULL pointers."
  },
  {
    id: 4,
    question: "For a binary tree with N = 6 nodes, what is the exact total number of tokens (node values + `#` markers) in its Preorder + `#` serialized stream?",
    options: [
      "13 tokens (6 values and 7 `#` markers)",
      "12 tokens (6 values and 6 `#` markers)",
      "11 tokens (6 values and 5 `#` markers)",
      "15 tokens (6 values and 9 `#` markers)"
    ],
    answer: "13 tokens (6 values and 7 `#` markers)",
    explanation: "Total tokens = N + (N + 1) = 2N + 1. For N = 6, there are 6 node values and 7 `#` sentinels, giving 13 tokens."
  },
  {
    id: 5,
    question: "What is the exact Preorder + `#` serialized stream for a binary tree where Root = 10, Left = 5, Right = 20, and node 5 has a single Right child = 8?",
    options: [
      "10,5,#,8,#,#,20,#,#",
      "10,5,8,#,#,#,20,#,#",
      "10,5,20,#,8,#,#,#,#",
      "#,5,#,8,#,10,#,20,#"
    ],
    answer: "10,5,#,8,#,#,20,#,#",
    explanation: "Visiting Root -> Left -> Right: emit 10, go left to 5, go left (`#`), go right to 8 (leaves `#,#`), then return to 10's right child 20 (leaves `#,#`)."
  },
  {
    id: 6,
    question: "Why can Inorder + `#` serialization STILL NOT uniquely reconstruct an arbitrary binary tree?",
    options: [
      "Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront",
      "Inorder traversal never visits NULL pointers",
      "Inorder traversal requires O(N^2) space to store `#` markers",
      "Inorder + `#` loses all leaf node values"
    ],
    answer: "Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront",
    explanation: "For example, `1` with right child `2` and `2` with left child `1` both produce the identical Inorder + `#` stream `#,1,#,2,#`."
  },
  {
    id: 7,
    question: "Why does Preorder + `#` allow clean top-down recursive deserialization in a single pass?",
    options: [
      "The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree",
      "The `#` markers always appear grouped together at the end of the stream",
      "It sorts all node values in ascending order before creating pointers",
      "It requires only one recursive call per level instead of two"
    ],
    answer: "The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree",
    explanation: "Because Root precedes Left which precedes Right, `deserialize` allocates the current root immediately, lets the left recursive call consume all left tokens until its matching `#` boundaries finish, and then builds the right child from the next token."
  },
  {
    id: 8,
    question: "In C, why must `deserializePreorder` pass the stream cursor as `const char **cursor` (or `int *index`) rather than `int index` by value?",
    options: [
      "Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token",
      "Passing an `int` by value causes a segmentation fault in C99",
      "C functions cannot return pointers if any parameter is passed by value",
      "Passing a double pointer halves the number of heap allocations"
    ],
    answer: "Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token",
    explanation: "If `index` were passed by value, advancing `index` inside `node->left = deserialize(...)` would be lost when returning to build `node->right`, causing `node->right` to re-read the left subtree's tokens."
  },
  {
    id: 9,
    question: "What does an empty binary tree (`root == NULL`) serialize to in Preorder + `#` format?",
    options: [
      "A single sentinel token `#`",
      "Two sentinel tokens `#,#`",
      "An empty zero-length array with no tokens",
      "The string `0,#,#`"
    ],
    answer: "A single sentinel token `#`",
    explanation: "By the N + 1 formula with N = 0, there are 0 + 1 = 1 `#` markers. When `deserialize` reads `#`, it immediately returns `NULL`."
  },
  {
    id: 10,
    question: "What is the Preorder + `#` serialized output for a single-node binary tree whose root has value 42?",
    options: [
      "42,#,#",
      "42,#",
      "#,42,#",
      "42"
    ],
    answer: "42,#,#",
    explanation: "Root 42 is emitted first, followed by its NULL left child (`#`) and its NULL right child (`#`), matching 2N + 1 = 3 tokens."
  },
  {
    id: 11,
    question: "Why is choosing `-1` as the null sentinel dangerous for general integer binary trees?",
    options: [
      "If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree",
      "The `strtol` function in C cannot parse negative numbers",
      "Using `-1` doubles the height of the reconstructed tree",
      "Negative numbers cannot be stored in a 32-bit `int` field"
    ],
    answer: "If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree",
    explanation: "Sentinels must lie completely outside the domain of valid node values. A non-numeric symbol like `#` or `N` never collides with negative or zero integer keys."
  },
  {
    id: 12,
    question: "Why is a delimiter (such as `,` or space) mandatory between tokens in a text serialization stream?",
    options: [
      "Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous",
      "Delimiters are required so that `malloc` knows how many bytes each `TreeNode` needs",
      "Without commas, C strings are not null-terminated",
      "Delimiters reduce the asymptotic time complexity from O(N log N) to O(N)"
    ],
    answer: "Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous",
    explanation: "Both `(1, 23)` and `(12, 3)` would concatenate to `123` without a separator. A delimiter cleanly isolates each number and `#` marker."
  },
  {
    id: 13,
    question: "What is the time complexity of Preorder + `#` serialization and deserialization for a binary tree with N nodes?",
    options: [
      "O(N) for serialization and O(N) for deserialization",
      "O(N log N) for serialization and O(N) for deserialization",
      "O(N) for serialization and O(N^2) for deserialization",
      "O(log N) for both operations on all binary trees"
    ],
    answer: "O(N) for serialization and O(N) for deserialization",
    explanation: "Every one of the 2N + 1 tokens (N nodes and N + 1 null sentinels) is visited and processed in O(1) amortized work exactly once, yielding O(N) time."
  },
  {
    id: 14,
    question: "What is the auxiliary call-stack space complexity of recursive Preorder + `#` serialization/deserialization on a tree of height H and N nodes?",
    options: [
      "O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees",
      "Strictly O(1) regardless of tree height",
      "Always O(N^2) due to string concatenation",
      "Always O(2^H) even for skewed trees"
    ],
    answer: "O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees",
    explanation: "Recursion depth follows the longest root-to-leaf path (H + 1 frames). Balanced trees keep H = O(log N), while a skewed chain reaches O(N) stack frames."
  },
  {
    id: 15,
    question: "What advantage does Preorder + `#` encoding have over saving a pair of `(Preorder + Inorder)` traversals?",
    options: [
      "Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates",
      "Preorder + `#` runs in O(1) time instead of O(N)",
      "Preorder + Inorder cannot reconstruct balanced trees",
      "Preorder + `#` uses zero `#` or null markers"
    ],
    answer: "Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates",
    explanation: "Reconstructing from Preorder + Inorder relies on locating the root's unique value inside the Inorder array to split left and right subtrees—which becomes ambiguous when duplicate values exist."
  },
  {
    id: 16,
    question: "Why is heap-index array encoding (`left = 2i + 1`, `right = 2i + 2`) poorly suited for serializing a right-skewed binary tree of N = 30 nodes?",
    options: [
      "It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens",
      "Heap-index encoding cannot represent right children",
      "Heap-index encoding only works for trees with negative values",
      "Heap-index encoding takes O(N^3) time to serialize"
    ],
    answer: "It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens",
    explanation: "A right-skewed chain of 30 nodes reaches index 2^30 - 2 in an implicit complete-tree array, wasting exponential space. Preorder + `#` stays strictly linear at 2N + 1 tokens."
  },
  {
    id: 17,
    question: "In Level-Order (BFS) serialization with `#` markers, which auxiliary data structure is used during BOTH serialization and deserialization?",
    options: [
      "A FIFO Queue holding TreeNode pointers",
      "A Min-Heap priority queue sorted by node depth",
      "A Hash Table mapping values to parent pointers",
      "A Doubly Linked List sorted in descending order"
    ],
    answer: "A FIFO Queue holding TreeNode pointers",
    explanation: "During BFS serialization, dequeued non-null nodes enqueue their `left` and `right` pointers (including NULLs). During BFS deserialization, each dequeued parent reads the next two tokens to attach its `left` and `right` children."
  },
  {
    id: 18,
    question: "When serializing a Binary Search Tree (BST) with strictly DISTINCT keys, how can you omit `#` null markers and still reconstruct the exact same BST?",
    options: [
      "Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds",
      "Use Inorder traversal alone during serialization and rebuild from the middle element",
      "Use Postorder traversal without bounds by placing every key on the left",
      "A BST can never be reconstructed without `#` markers"
    ],
    answer: "Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds",
    explanation: "Because every key in a BST's left subtree is `< root` and right subtree is `> root`, the deserializer simply stops a subtree whenever the next token falls outside `(min, max)`."
  },
  {
    id: 19,
    question: "How would you reconstruct a binary tree if you were given a Postorder + `#` stream (e.g. `#,#,10,#,#,30,20`) instead of Preorder + `#`?",
    options: [
      "Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree",
      "Read tokens from left to right and attach every node as a left child",
      "Postorder + `#` cannot reconstruct a binary tree",
      "Sort the tokens before reading them"
    ],
    answer: "Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree",
    explanation: "Postorder visits `Left -> Right -> Root`. Reversing the stream yields `Root -> Right -> Left`, so consuming from the back builds `node`, then `node->right`, then `node->left`."
  },
  {
    id: 20,
    question: "In C, if `deserializePreorder` detects a truncated/malformed stream (such as `10,20,#`) after already allocating nodes `10` and `20`, what must it do before returning `NULL`?",
    options: [
      "Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked",
      "Return the partially constructed tree silently without freeing anything",
      "Call `free` only on the root node `10` and leave `20` on the heap",
      "Overwrite the remaining buffer with zeros and continue"
    ],
    answer: "Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked",
    explanation: "Error-path leaks are common in C recursive parsers. Checking an `ok` flag after each subtree call and calling `freeTree(&node)` guarantees zero leaks on malformed input."
  },
  {
    id: 21,
    question: "What happens if a serialized Preorder + `#` stream has extra leftover tokens at the end (e.g., `10,#,#,99`) and the deserializer does not check `*cursor == '\\0'`?",
    options: [
      "The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream",
      "The compiler refuses to compile `strtol`",
      "Node 99 is automatically attached as the parent of node 10",
      "All `#` markers are deleted from the string"
    ],
    answer: "The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream",
    explanation: "A valid Preorder + `#` stream is consumed completely when the root call returns. Checking `*cursor == '\\0'` catches trailing garbage or concatenated streams."
  },
  {
    id: 22,
    question: "Reconstruct the tree from the Preorder + `#` stream `1,#,2,#,3,#,#`. What is the shape of the resulting tree?",
    options: [
      "A right-skewed chain: 1 -> right(2) -> right(3)",
      "A left-skewed chain: 1 -> left(2) -> left(3)",
      "A balanced tree with root 1, left 2, and right 3",
      "A tree with root 2, left 1, and right 3"
    ],
    answer: "A right-skewed chain: 1 -> right(2) -> right(3)",
    explanation: "Root 1 reads `#` for its left child (`NULL`), then reads `2` for its right child; node 2 reads `#` for left (`NULL`), then `3` for right; node 3 reads `#,#` for both leaves."
  },
  {
    id: 23,
    question: "Why does `sbEnsure` in our dynamic C string buffer double capacity (`newCap *= 2`) instead of calling `realloc` by 1 byte on every token?",
    options: [
      "Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)",
      "Doubling capacity prevents the C compiler from inserting struct padding",
      "The `realloc` function fails if asked to grow by fewer than 64 bytes",
      "Doubling capacity eliminates the need for a null terminator `'\\0'`"
    ],
    answer: "Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)",
    explanation: "Growing by a constant amount copies the whole string on nearly every token (1 + 2 + ... + N = O(N^2)). Geometric doubling ensures O(N) total byte copies."
  },
  {
    id: 24,
    question: "What is the safest order to free a deserialized binary tree in C when cleaning up heap memory?",
    options: [
      "Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent",
      "Pre-order (`free(node)` first, then `freeTree(node->left)`) to save stack frames",
      "Free only the root pointer, which automatically frees all child allocations in C",
      "Inorder (`freeTree(left)`, `free(node)`, `freeTree(right)`)"
    ],
    answer: "Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent",
    explanation: "Freeing a parent before reading `node->right` (as in naive Preorder or Inorder) causes a Use-After-Free undefined behavior bug. Post-order frees children first and sets the pointer to `NULL`."
  },
  {
    id: 25,
    question: "Which real-world engineering task directly relies on tree serialization and deserialization?",
    options: [
      "Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs",
      "Sorting a primitive integer array in place with QuickSort",
      "Swapping two CPU registers using XOR instructions",
      "Computing the bitwise AND of two 32-bit integers"
    ],
    answer: "Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs",
    explanation: "Compilers, RPC frameworks, distributed databases, and UI snapshot tools serialize pointer-based trees into linear byte/text streams for storage or network transport and deserialize them back into memory."
  },
  {
    id: 26,
    question: "If a binary tree with N = 50 nodes is serialized via Preorder + `#` where each `#` marker is followed by `,` (2 bytes per null token), how many bytes do ONLY the `#` null tokens occupy?",
    options: [
      "2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)",
      "2 * N = 100 bytes",
      "2 * log2(N) bytes",
      "Only 2 bytes for the root"
    ],
    answer: "2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)",
    explanation: "An N-node binary tree has 2N child fields in total, of which N - 1 point to non-root nodes, leaving 2N - (N - 1) = N + 1 null child links — 51 `#` markers for N = 50."
  },
  {
    id: 27,
    question: "When deserializing a binary tree from a `char *` comma-separated string in C using `strtol()`, how can you advance the cursor safely past each integer token and handle negative numbers like `-42`?",
    options: [
      "Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`",
      "Use `atoi()` directly and always add 2 to `*cursor`",
      "Reject any token starting with `'-'` because tree keys cannot be negative",
      "Scan backwards from `'\\0'` using `strlen()` on every recursive call"
    ],
    answer: "Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`",
    explanation: "`strtol` natively handles multi-digit numbers, leading `-` signs, and reports the exact stopping byte via `&endPtr` in O(digits) time without modifying the input string (unlike `strtok`)."
  },
  {
    id: 28,
    question: "Why is `strtok()` generally discouraged inside modular library functions that deserialize strings?",
    options: [
      "It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing",
      "It can only parse floating-point numbers",
      "It allocates a brand-new linked list for every character",
      "It fails whenever strings exceed 16 characters"
    ],
    answer: "It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing",
    explanation: "Using `strtok_r` (POSIX) or an explicit `const char **cursor` parameter keeps parsing pure, thread-safe, and compatible with read-only string literals."
  },
  {
    id: 29,
    question: "If you serialize a binary tree into JSON format (`{\"val\":10,\"left\":null,\"right\":...}`), why is that format noticeably larger on disk than compact Preorder + `#` (`10,#,...`), and when is JSON still preferred?",
    options: [
      "JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems",
      "JSON cannot represent null pointers",
      "Compact Preorder + `#` takes O(N^2) space per node",
      "JSON requires fixed-width 64-byte keys"
    ],
    answer: "JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems",
    explanation: "Compact token streams minimize bandwidth and memory for IPC/checkpoints, whereas JSON trades extra bytes for schema readability and universal language tooling."
  },
  {
    id: 30,
    question: "To verify round-trip correctness in unit tests after writing `serialize()` and `deserialize()`, what invariant should pass for EVERY valid test tree `T`?",
    options: [
      "`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`",
      "`deserialize(serialize(T))` only has the same root value as `T`",
      "`T` and `T2` share the exact same heap memory addresses (`T == T2`)",
      "The node count differs by 1 because `#` adds a dummy node"
    ],
    answer: "`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`",
    explanation: "Reconstructed nodes sit at fresh `malloc` addresses so pointer equality `T == T2` is false, while value + topology (`isSameTree`) and re-serialized byte streams must match identically."
  }
];

export default questions;
