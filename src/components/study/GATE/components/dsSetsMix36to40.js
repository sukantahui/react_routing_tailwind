// GATE CSE Data Structures Question Sets: Sets 36 to 40 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const DS_SETS_36_TO_40 = [
  // =========================================================================
  // SET 36: Mixed All-Topics DS Practice XVI
  // =========================================================================
  {
    setIndex: 35,
    title: "Set 36: Mixed All-Topics DS Practice XVI (Trees, Hashing, Heaps, Queues, Stacks)",
    subtitle: "Full-syllabus GATE DS mix covering BST deletion/predecessor sums, AVL insertion traces, heapify swaps, open addressing quadratic/double collisions & linked-list middle splits.",
    checklist: [
      "Sparse arrays, linked-list reversal/middle & stack/queue invariants",
      "Binary trees, Catalan sequences, BSTs, AVL, Red-Black & B+ Trees",
      "Min/Max binary & d-ary heaps, hashing probes, Tries & Graph traversals",
    ],
    traps: [
      "Rebuilding a BST from **Postorder + sorted Inorder** reads Postorder strictly **right-to-left** (`root, right subtree, left subtree`)!",
      "In a **complete binary tree** of `N` nodes, height is ALWAYS `floor(log2 N)` (`never linear`), unlike arbitrary binary trees!",
    ],
    questions: [
      {
        id: "ds-s36-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Last Internal Node Children",
        syllabusTopic: "Heap Array Structural Bounds",
        question: "In a `1`-indexed complete binary tree with `N = 75` nodes (`indices 1..75`), what is the index of the **ONLY child** of node `37` (`or does 37 have 2 children?`): compute `left_child(37) + right_child(37)` (`both <= 75!`).",
        answer: 149,
        explanation: "Left child of `37` is `2*37 = 74 <= 75`. Right child of `37` is `2*37 + 1 = 75 <= 75`. Sum `74 + 75 = 149` (node `37` has 2 children!)."
      },
      {
        id: "ds-s36-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack Permutation Evaluation & Depth",
        syllabusTopic: "Postfix Stack Trace",
        question: "Evaluate postfix `9 3 / 4 2 * + 5 - 2 ^` left-to-right.",
        answer: 36,
        explanation: "`9 / 3 = 3`; `4 * 2 = 8`; `3 + 8 = 11`; `11 - 5 = 6`; `6 ^ 2 = 36`."
      },
      {
        id: "ds-s36-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List Loop Length Discovery",
        syllabusTopic: "Floyd's Fast-Slow Pointers",
        question: "Once Floyd's `slow` and `fast` pointers collide inside a linked-list cycle at node `M`, keeping `p` fixed at `M` and advancing `q = M->next` 1 step at a time until `q == M` computes:",
        options: [
          "The cycle's entry node",
          "The non-cycle prefix length",
          "The exact **cycle length `L`** in `O(L)` time and `O(1)` space",
          "Total length of the entire list"
        ],
        answer: 2,
        explanation: "Walking around the cycle once from `M` back to `M` directly counts `L` edges inside the cycle."
      },
      {
        id: "ds-s36-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Insertion With RL Rotation",
        syllabusTopic: "AVL Balance Verification",
        question: "Insert `{25, 10, 40, 30, 50, 35}` sequentially into an initially empty AVL tree. What becomes the **new root key** after AVL rebalancing completes?",
        answer: 30,
        explanation: "`25, 10, 40, 30, 50` gives balanced tree: root `25` (`height 2`: left `10(0)`, right `40->{30, 50}(1)` -> `BF(25) = -1`). Inserting `35` (`right of 30`) raises `h(40) = 2` (`40->30->35`), making `BF(25) = 0 - 2 = -2` with `BF(40) = 1 - 0 = +1` -> triggers **RL double rotation** at `25`, promoting **`30`** up to the new root!"
      },
      {
        id: "ds-s36-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Removal Reinsert Steps",
        syllabusTopic: "Hash Table Probing Sequence",
        question: "In an empty `8`-slot hash table (`h(k) = k mod 8`, linear probing), insert `{16, 24, 32, 9, 17}` sequentially (`note 16,24,32 mod 8 = 0; 9,17 mod 8 = 1`). At which slot index is **`17`** placed?",
        answer: 4,
        explanation: "`16 -> 0`, `24 -> 1`, `32 -> 2`. Next `9` (`mod 8 = 1`) probes `1, 2` (full) -> lands at `3`. Next `17` (`mod 8 = 1`) probes `1, 2, 3` (full) -> lands at `4`."
      },
      {
        id: "ds-s36-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · BST Time Complexity Best/Avg/Worst",
        syllabusTopic: "Search Tree Complexities",
        question: "Searching for a random key in a randomly constructed Binary Search Tree (`all N! insertion orders equally likely`) takes expected time:",
        options: [
          "`O(1)`",
          "`O(log N)` (expected height `~2.99 log2 N`)",
          "`Theta(N)`",
          "`O(N log N)`"
        ],
        answer: 1,
        explanation: "A randomly ordered BST mirrors QuickSort's recursion tree, having expected height `O(log N)` and expected search cost `O(log N)`."
      },
      {
        id: "ds-s36-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Delete Min + Increase Key",
        syllabusTopic: "Heap Structural Maintenance",
        question: "Start with 1-indexed Min-Heap `[4, 10, 7, 15, 20, 12, 9]`. Replace `H[1] = 4` with **`18`** (`Increase-Key` at root!) and `siftDown` to restore Min-Heap order. What is **`H[1] + H[3]`** afterward?",
        answer: 16,
        explanation: "`18` at `H[1]` compares children `10` (`H[2]`) and `7` (`H[3]`): swaps with `7` (`H[1]=7, H[3]=18`). Next `18` at `H[3]` compares `12` (`H[6]`) and `9` (`H[7]`): swaps with `9` (`H[3]=9, H[7]=18`). Final `H[1] = 7, H[3] = 9`. Sum `7 + 9 = 16`."
      },
      {
        id: "ds-s36-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · 2D Sparse Asymmetric Matrix Row Offsets",
        syllabusTopic: "CSR Representation Arrays",
        question: "In Compressed Sparse Row (`CSR`) storage for an `M x N` sparse matrix with `K` non-zeros (`0-based row_ptr[0..M]`), `row_ptr[0] = 0` and `row_ptr[i]` counts cumulative non-zeros in rows `0..i-1`. If `row_ptr = [0, 3, 5, 5, 9, 12]` (`5 x 5` matrix), how many non-zero elements sit in **row `2`** PLUS **row `3`**?",
        answer: 4,
        explanation: "Row `2` count = `row_ptr[3] - row_ptr[2] = 5 - 5 = 0`. Row `3` count = `row_ptr[4] - row_ptr[3] = 9 - 5 = 4`. Sum `0 + 4 = 4`."
      },
      {
        id: "ds-s36-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing Properties MSQ",
        syllabusTopic: "Hashing Design & Complexity",
        question: "Which hashing statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Separate chaining remains functional even when load factor `alpha > 1`, whereas open addressing strictly requires `alpha <= 1` (`table size >= item count`).",
          "Double hashing avoids BOTH primary clustering and secondary clustering.",
          "A good cryptographic/table hash distributes similar consecutive keys (`e.g. \"item1\", \"item2\"`) across independent buckets.",
          "Doubling hash table capacity simply moves existing keys directly to identical indices without re-computing `k mod new_m`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental hashing rules. (D) is false: resizing (`m -> 2m`) MUST rehash every element (`k mod 2m`) into its new slot."
      },
      {
        id: "ds-s36-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Maximum Children & Keys per Node",
        syllabusTopic: "B-Tree Indexing Specs",
        question: "A B-tree node has `17` keys inside an order-`25` B-tree (`max 24 keys per node`). How many **child block pointers** leave this node?",
        answer: 18,
        explanation: "Any internal B-tree node storing `k` keys always points to `k + 1` child subtrees -> `17 + 1 = 18` children."
      },
      {
        id: "ds-s36-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Deque Sliding Window Minimum Time Complexity",
        syllabusTopic: "Monotonic Deque Optimization",
        question: "Finding the minimum of every contiguous subarray of size `k` across an `N`-element array using a **monotonic deque** runs in time:",
        options: [
          "`O(N * k)`",
          "`O(N log k)`",
          "**`Theta(N)`** (each array index enters the deque back once and exits from front or back at most once!)",
          "`Theta(N log N)`"
        ],
        answer: 2,
        explanation: "Each element is pushed onto and popped off the monotonic deque at most once, beating the `O(N log k)` sliding-window heap/BST approach in `Theta(N)` time."
      },
      {
        id: "ds-s36-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Preorder + Inorder Right Subtree Height",
        syllabusTopic: "Binary Tree Reconstruction",
        question: "A binary tree has `Preorder: [1, 2, 4, 5, 3, 6, 7, 8]` and `Inorder: [4, 2, 5, 1, 6, 3, 8, 7]`. What is the **depth (`root depth = 0`) of node `8`**?",
        answer: 3,
        explanation: "Root `1` -> right subtree Pre `[3, 6, 7, 8]`, In `[6, 3, 8, 7]`: root `3` (`depth 1`), left `6`, right Pre `[7, 8]` + In `[8, 7]` -> `7` (`depth 2`), left leaf `8` (`depth 3`)."
      },
      {
        id: "ds-s36-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queue Occupancy Tracking",
        syllabusTopic: "Circular Buffer Simulation",
        question: "Circular queue `Q[0..6]` (`capacity 7` with explicit `size` counter) starts empty (`front = 0, rear = -1, size = 0`). Execute `Enq` `5` times, `Deq` `3` times, `Enq` `4` times, `Deq` `2` times. Compute `front * 10 + size` (`front advances mod 7 on each Deq`).",
        answer: 54,
        explanation: "Enqueues total `5 + 4 = 9`; dequeues total `3 + 2 = 5`. Final `size = 9 - 5 = 4`. `5` dequeues move `front` from `0` to `5`. Output `5 * 10 + 4 = 54`."
      },
      {
        id: "ds-s36-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Red-Black Tree Root Deletion Case",
        syllabusTopic: "Red-Black Root Invariant",
        question: "Whenever an RB-tree rebalance rotation/recoloring temporarily colors the global root node `RED`, what trivial final step restores Property 2?",
        options: [
          "Rotate root left",
          "Simply recolor the root `BLACK` (which cleanly increments the black-height of EVERY root-to-leaf path identically by `+1`!)",
          "Delete the root",
          "Invert colors of all leaves"
        ],
        answer: 1,
        explanation: "Painting a RED root BLACK affects every path through the root equally, never breaking black-height balance."
      },
      {
        id: "ds-s36-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Shared Character Edges",
        syllabusTopic: "Trie Edge Counting",
        question: "Insert `{\"ant\", \"and\", \"any\", \"bag\", \"bat\"}` into a character Trie (`1 edge per character step`). How many **edges** (`equivalent to non-root nodes`) exist in this Trie?",
        answer: 9,
        explanation: "Tree edges from root: `'a'(1) -> 'n'(2) -> {'t'(3), 'd'(4), 'y'(5)}` (`5` edges) plus `'b'(6) -> 'a'(7) -> {'g'(8), 't'(9)}` (`4` edges). Total = `5 + 4 = 9` edges."
      },
      {
        id: "ds-s36-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Adjacency List Degree Sum Identity",
        syllabusTopic: "Undirected Graph Lists",
        question: "In an undirected graph with `10` vertices, the lengths of the `10` adjacency lists are `[3, 2, 4, 1, 3, 5, 2, 2, 4, 2]`. How many **edges** does the graph have?",
        answer: 14,
        explanation: "Sum of list lengths = `3+2+4+1+3+5+2+2+4+2 = 28 = 2 * |E| => |E| = 14`."
      },
      {
        id: "ds-s36-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Two-Stack Queue Worst-Case Single Dequeue",
        syllabusTopic: "Amortized vs Worst-Case Stack-Queue",
        question: "In the standard Two-Stack Queue implementation (`S1` push inbox, `S2` pop outbox), what are the **worst-case single-operation** vs **amortized** complexities of `Dequeue()`?",
        options: [
          "Worst-case `O(1)`, Amortized `O(1)`",
          "Worst-case `Theta(N)` (`when S2 is empty and N items move from S1 to S2`), Amortized **`O(1)`**",
          "Worst-case `Theta(N)`, Amortized `Theta(N)`",
          "Worst-case `O(log N)`, Amortized `O(1)`"
        ],
        answer: 1,
        explanation: "Individual `Dequeue` stalls `Theta(N)` during transfer, yet each item transfers between `S1` and `S2` at most ONCE (`O(1)` amortized)."
      },
      {
        id: "ds-s36-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Minimum Comparisons Unsuccessful Lookup",
        syllabusTopic: "Balanced BST Lookup Bounds",
        question: "In a completely full `15`-node balanced BST (`keys 1..15`, height `3`), what is the **EXACT number of node comparisons** needed for an unsuccessful search for key **`6.5`**?",
        answer: 4,
        explanation: "Path descends root `8` (`1`) -> `4` (`2`) -> `6` (`3`) -> `7` (`4`) -> `NULL` (`missing`). Exact `4` node visits."
      },
      {
        id: "ds-s36-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Union-Find Weighted Tree Height",
        syllabusTopic: "DSU Union by Size Bound",
        question: "For `N = 64` elements using **Union-by-Size** (`attaches smaller tree directly under larger tree root`), what is the **MAXIMUM possible height** (`edges from deepest node to root`) any set tree can ever reach?",
        answer: 6,
        explanation: "Under Union-by-Size (`without path compression`), max tree height is `floor(log2 N) = floor(log2 64) = 6`."
      },
      {
        id: "ds-s36-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Heap, Stack & Hashing Review MSQ",
        syllabusTopic: "All-Topics Review",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "In a `d`-ary Min-Heap, the minimum key ALWAYS sits at `H[0]` (`0-indexed`).",
          "In a Stack, the last element pushed is always the first popped (`LIFO`).",
          "Adding a dummy head node to a singly linked list simplifies empty-list and front-deletion edge cases.",
          "Both BFS and DFS find unweighted shortest-path distances identically from any source vertex `s`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold cleanly. (D) is false: BFS finds shortest paths (`edge count`), whereas DFS can explore long meandering paths first!"
      }
    ]
  },

  // =========================================================================
  // SET 37: Mixed All-Topics DS Practice XVII
  // =========================================================================
  {
    setIndex: 36,
    title: "Set 37: Mixed All-Topics DS Practice XVII (Stacks, B+ Trees, Hashing, Graphs, Heaps)",
    subtitle: "Full-syllabus GATE DS mix covering stack infix-prefix conversion, AVL deletion rotations, B+ internal separator math, circular list skips & open addressing.",
    checklist: [
      "Linked lists, circular buffers & polynomial/sparse matrix layouts",
      "Expression trees, BST rotations, AVL heights & B/B+ tree orders",
      "Binary/d-ary heaps, hash probing chains, Fenwick/Segment trees & DFS",
    ],
    traps: [
      "Deleting a key from a **2-3 tree / B-tree** leaf causing underflow FIRST tries to **borrow (redistribute)** a key via parent from an immediate sibling before **merging**!",
      "In a **BST**, replacing an internal node by its successor/predecessor is guaranteed NOT to create a 2-child deletion again!",
    ],
    questions: [
      {
        id: "ds-s37-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Null vs Internal",
        syllabusTopic: "Tree Node Accounting",
        question: "A binary tree has `19` nodes with degree `2` (`two children`) and `7` nodes with degree `1`. How many **total nodes** does this binary tree contain?",
        answer: 46,
        explanation: "Leaves `N_0 = N_2 + 1 = 19 + 1 = 20`. Total nodes `N = N_0 + N_1 + N_2 = 20 + 7 + 19 = 46`."
      },
      {
        id: "ds-s37-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Expression Multi-Step Trace",
        syllabusTopic: "Postfix Stack Evaluation",
        question: "Evaluate postfix `8 2 / 3 + 4 * 10 - 3 %`.",
        answer: 0,
        explanation: "`8 / 2 = 4`; `4 + 3 = 7`; `7 * 4 = 28`; `28 - 10 = 18`; `18 % 3 = 0`."
      },
      {
        id: "ds-s37-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Function Design Good vs Bad",
        syllabusTopic: "Division Method Hash Pitfalls",
        question: "Using division hashing `h(k) = k mod m`, why is choosing `m = 2^p` (`power of 2`) or a multiple of `10` generally **POOR** for structured integer keys?",
        options: [
          "Modulo by `2^p` is slower than primes",
          "`k mod 2^p` depends ONLY on the **lowest `p` bits** of `k`, ignoring higher-order bits and causing massive clustering when lower bits carry patterns (`like aligned pointer addresses or even IDs`)",
          "Causes negative hash residues",
          "Limits load factor strictly below `0.1`"
        ],
        answer: 1,
        explanation: "Primes not close to exact powers of `2` mix all key bits uniformly; powers of `2` discard all upper bits cleanly."
      },
      {
        id: "ds-s37-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked List Reversal Without Copying",
        syllabusTopic: "Doubly Linked Swaps",
        question: "How many pointer fields (`prev` and `next` combined) are updated in total when reversing a non-circular doubly linked list of `12` nodes in-place (`swapping node->prev and node->next at each node, plus updating head/tail pointers` — count ONLY `next`+`prev` fields inside the `12` nodes)?",
        answer: 24,
        explanation: "Every node swaps its `prev` and `next` (`2` pointer writes per node across `12` nodes = `24` node-pointer assignments)."
      },
      {
        id: "ds-s37-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Build + Extract Min Combined",
        syllabusTopic: "Heap Operations Trace",
        question: "Array `[0, 18, 12, 24, 6, 10, 8, 14]` (`1`-indexed at `1..7`) runs `Build-Min-Heap`, followed by ONE `ExtractMin()`. Compute **`H[1] + H[2] + H[3]`** right after `ExtractMin()`.",
        answer: 32,
        explanation: "Build-Min-Heap yields `[6, 10, 8, 12, 18, 24, 14]`. Next `ExtractMin()` removes `6`, places `14` at `H[1]`, and swaps `14` with `8` (`H[1]=8, H[3]=14 < H[6]=24`). Final `[8, 10, 14, 12, 18, 24]`. Sum `8 + 10 + 14 = 32`."
      },
      {
        id: "ds-s37-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Queue Underflow Guard",
        syllabusTopic: "Queue Edge Conditions",
        question: "In an empty queue implemented with `front = -1, rear = -1`, if you delete the ONLY element (`when front == rear != -1`), how should `Dequeue()` reset pointers?",
        options: [
          "`front++` only",
          "Reset BOTH `front = -1` and `rear = -1` to mark queue empty cleanly",
          "`rear = 0`",
          "Decrement `front`"
        ],
        answer: 1,
        explanation: "Removing the sole remaining element (`front == rear`) leaves an empty queue, cleanly resetting both indices to `-1` (`empty sentinel`)."
      },
      {
        id: "ds-s37-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Minimum Nodes Height 7",
        syllabusTopic: "AVL Height Formula",
        question: "Using `N(0) = 1, N(1) = 2, N(h) = 1 + N(h - 1) + N(h - 2)`, compute the **minimum number of nodes** in an AVL tree of height `7`.",
        answer: 54,
        explanation: "`N(2)=4, N(3)=7, N(4)=12, N(5)=20, N(6)=33, N(7) = 1 + 33 + 20 = 54`."
      },
      {
        id: "ds-s37-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Double Hashing Complete Table Coverage",
        syllabusTopic: "Double Hashing Coprimality",
        question: "A `12`-slot hash table (`0..11`) uses double hashing `h(k, i) = (h_1(k) + i * h_2(k)) mod 12`. If `h_1(k) = 5` and `h_2(k) = 4`, how many **DISTINCT slots** out of `12` are visited by probing `i = 0, 1, 2, ..., 100`?",
        answer: 3,
        explanation: "Because `gcd(h_2, m) = gcd(4, 12) = 4`, probing only covers `m / gcd(h_2, m) = 12 / 4 = 3` distinct slots (`{5, 9, 1}` cycling forever!)."
      },
      {
        id: "ds-s37-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack-Queue & Tree Invariants MSQ",
        syllabusTopic: "DS Theory Check",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "In a BST with distinct keys, the **Preorder** sequence of keys in any subtree forms a single contiguous subarray inside the global Preorder.",
          "In a **complete** binary tree stored in an array (`1`-indexed), the sibling of even-indexed node `2k` (`assuming 2k + 1 <= N`) is `2k + 1`.",
          "Deleting an element from a **Binary Max-Heap** takes `O(log N)` worst-case time (`given its index`).",
          "Reversing a Queue can ONLY be done using another Queue (`impossible with a Stack`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly. (D) is false: dequeuing all elements onto a Stack and popping back onto the Queue trivially reverses a Queue in `O(N)`."
      },
      {
        id: "ds-s37-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Order Size Calculation From Block",
        syllabusTopic: "B-Tree Disk Block Packing",
        question: "A **B-Tree** internal node (`not B+!`) disk block is `2048` bytes. Each child block pointer = `8` bytes, each key = `10` bytes, and each record data pointer (`stored alongside every key in B-Tree`) = `6` bytes (`so 16 bytes per key+record pair`). What is the **MAXIMUM order `p`** (`p child pointers and p - 1 keys+data`) satisfying `p * 8 + (p - 1) * 16 <= 2048`?",
        answer: 86,
        explanation: "`24p - 16 <= 2048 => 24p <= 2064 => p <= 86.0` -> maximum order `p = 86`."
      },
      {
        id: "ds-s37-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Edge List vs Adjacency List Degree Scan",
        syllabusTopic: "Graph Storage Complexity",
        question: "Iterating over ALL neighbors adjacent to a specific vertex `u` takes what time in (1) Adjacency Matrix, (2) Adjacency List, and (3) Unsorted Edge List?",
        options: [
          "`O(V)`, `O(1 + deg(u))`, `O(E)`",
          "`O(1)`, `O(V)`, `O(E)`",
          "`O(V)`, `O(V)`, `O(E)`",
          "`O(E)`, `O(deg(u))`, `O(V)`"
        ],
        answer: 0,
        explanation: "Matrix scans `V` columns of row `u`; Adjacency list visits exact `deg(u)` neighbors; Edge list scans all `E` edge pairs."
      },
      {
        id: "ds-s37-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Upper Triangular 1D Sum",
        syllabusTopic: "Matrix Compact Indexing",
        question: "A `7 x 7` **strictly** upper-triangular matrix (`A[i][j] = 0` whenever `i >= j`, 0-indexed `0..6`) stores ONLY non-zero entries (`i < j`) row-by-row in a 1D array `B[0..20]`. At what 0-based index of `B` is **`A[2][5]`** stored?",
        answer: 13,
        explanation: "Row `0` (`j=1..6`): `6` entries (`0..5`). Row `1` (`j=2..6`): `5` entries (`6..10`). Row `2` starts at `11` (`j=3` at `11`, `j=4` at `12`, `j=5` at `13`)."
      },
      {
        id: "ds-s37-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Construction Total Comparisons Sum",
        syllabusTopic: "BST Insertion Comparisons",
        question: "Insert `{20, 10, 30, 5, 15, 25, 35}` sequentially into an empty BST. Each insertion makes `depth(node)` key comparisons against ancestors (`0` for root `20`). How many **total key comparisons** occur across all `7` insertions?",
        answer: 10,
        explanation: "`20` (`0`), `10` (`1`), `30` (`1`), `5` (`2`), `15` (`2`), `25` (`2`), `35` (`2`). Total `0 + 1 + 1 + 2 + 2 + 2 + 2 = 10` comparisons."
      },
      {
        id: "ds-s37-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Stack Balancing Empty Stack Trap",
        syllabusTopic: "Parentheses Validation",
        question: "When checking balanced brackets with a stack on `\"())\"`, what fails on the 3rd character `')'`?",
        options: [
          "Stack has extra elements remaining at EOF",
          "Stack is **EMPTY (`underflow`)** when trying to pop matching `'('` for `')'`",
          "Bracket type mismatch",
          "Nothing fails — `\"())\"` is balanced"
        ],
        answer: 1,
        explanation: "`(` pushes, first `)` pops, leaving empty stack; encountering second `)` sees empty stack and immediately rejects."
      },
      {
        id: "ds-s37-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Segment Tree Lazy / Node Query Cost",
        syllabusTopic: "Segment Tree Query Operations",
        question: "A Segment Tree on `N = 8` leaves (`nodes 1..15`, height `3`) answers `query(l, r)` recursively. On a single range `[1..8]`, root `1` matches immediately (`1` node visited). How many nodes are visited (`recursive calls`) when querying **`[1..7]`** (`root splits [1..4] matched, [5..8] splits [5..6] matched + [7..8] splits [7] matched & [8] out-of-range`)?",
        answer: 7,
        explanation: "Calls visited: `[1..8]` (`1`), `[1..4]` (`2`: stops/matches!), `[5..8]` (`3`), `[5..6]` (`4`: matches!), `[7..8]` (`5`), `[7..7]` (`6`: matches!), `[8..8]` (`7`: disjoint base return). Total `7` visited tree nodes."
      },
      {
        id: "ds-s37-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Black Nodes Lower Bound",
        syllabusTopic: "RB-Tree Coloring Bounds",
        question: "In a valid Red-Black tree with `10` internal nodes where `3` internal nodes are **RED**, how many internal nodes are **BLACK**?",
        answer: 7,
        explanation: "Every internal node is colored either RED or BLACK (`10 - 3 = 7` black internal nodes)."
      },
      {
        id: "ds-s37-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue Decrease-Key Application",
        syllabusTopic: "Dijkstra & Prim Heap Ops",
        question: "When Dijkstra's algorithm on `G(V, E)` relaxes an edge `(u, v)` (`updating dist[v]`), which priority-queue operation is triggered (`or simulated via lazy duplicate push`)?",
        options: [
          "`Extract-Max`",
          "`Decrease-Key(v, newDist)` (`bubbles v UP toward the root of the Min-Heap in O(log V)`)",
          "`Build-Heap` from scratch",
          "`Reverse-Queue`"
        ],
        answer: 1,
        explanation: "Lowering a vertex's key in a Min-Heap calls `Decrease-Key` (`siftUp`), costing `O(log V)` in binary heaps (`O(1)` amortized in Fibonacci heaps)."
      },
      {
        id: "ds-s37-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Singly List Skip Elimination",
        syllabusTopic: "Linked List Pointer Trace",
        question: "Four nodes `10 -> 20 -> 30 -> 40 -> 10` form a circular singly linked list. Start `p` at `10`: in step `1`, delete `p->next` (`20`) and move `p = p->next` (`to 30`); in step `2`, delete `p->next` (`40`) and move `p = p->next` (`to 10`). What is the sum of node values remaining (`excluding deleted nodes`)?",
        answer: 40,
        explanation: "Remaining nodes are `10` and `30`. Sum `10 + 30 = 40`."
      },
      {
        id: "ds-s37-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postorder Reconstruction Leaf Count",
        syllabusTopic: "Tree Reconstruction",
        question: "A binary tree has `Inorder: [4, 2, 1, 5, 3, 6]` and `Preorder: [1, 2, 4, 3, 5, 6]`. How many **leaves** (`nodes with zero children`) exist?",
        answer: 3,
        explanation: "Tree: `1` -> left `2` (left child `4`), right `3` (children `5, 6`). Leaves are `{4, 5, 6}` -> `3` leaves."
      },
      {
        id: "ds-s37-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Complexity Bounds Across DS MSQ",
        syllabusTopic: "Data Structure Complexities",
        question: "Which worst-case time bounds hold for standard textbook implementations? (Choose ALL that apply)",
        options: [
          "Lookup in an AVL tree of `N` keys: `O(log N)`",
          "Concatenating two circular doubly linked lists (given tail pointers): `O(1)`",
          "`Build-Max-Heap` on an unsorted array of size `N`: `O(N)`",
          "Inserting a key into a sorted array of size `N` (preserving sorted order): `O(log N)`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly. (D) is false: binary search locates position in `O(log N)`, YET shifting elements right takes `Theta(N)` worst case!"
      }
    ]
  },

  // =========================================================================
  // SET 38: Mixed All-Topics DS Practice XVIII
  // =========================================================================
  {
    setIndex: 37,
    title: "Set 38: Mixed All-Topics DS Practice XVIII (Heaps, AVL, Hashing, Linked Lists, Tries)",
    subtitle: "Full-syllabus GATE DS mix featuring circular buffer index math, BST deletion ambiguity, AVL double rotations, open-address probe clusters, B+ tree bounds & DSU compression.",
    checklist: [
      "Linked lists, circular queues, monotonic stacks & expression trees",
      "BST traversals, AVL rotations, Red-Black & B+ Tree index math",
      "Binary/d-ary heaps, hash probing chains, Tries & BFS/DFS forests",
    ],
    traps: [
      "A binary tree's `Preorder` matches DFS pre-visit order, and `Postorder` matches DFS finish order!",
      "In a binary **Max-Heap**, any leaf index sits strictly in `floor(N/2)+1 .. N`, whereas the **minimum** key MUST reside at one of those leaves!",
    ],
    questions: [
      {
        id: "ds-s38-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Internal Nodes",
        syllabusTopic: "Heap Array Node Types",
        question: "In a complete binary tree with `N = 55` nodes, how many **internal nodes** (nodes with at least `1` child) exist?",
        answer: 27,
        explanation: "Internal nodes sit at `1 .. floor(N / 2) = 1 .. 27`, totaling `27` internal nodes (and `28` leaves)."
      },
      {
        id: "ds-s38-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Infix Evaluation Stack Peak Operands",
        syllabusTopic: "Stack Evaluation",
        question: "Evaluate the postfix expression `3 4 + 2 * 7 / 5 1 - +`.",
        answer: 6,
        explanation: "`3 + 4 = 7`; `7 * 2 = 14`; `14 / 7 = 2`; `5 - 1 = 4`; `2 + 4 = 6`."
      },
      {
        id: "ds-s38-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Predecessor vs Successor Symmetry",
        syllabusTopic: "Binary Search Trees",
        question: "If node `X` in a BST has **NO right child**, where MUST its **inorder successor** (`next larger key`, assuming `X` is not the global maximum) reside?",
        options: [
          "Inside `X`'s left subtree",
          "The **lowest ancestor** of `X` whose **LEFT child** is also an ancestor of `X` (`first parent where we last turned left`)",
          "Always the global root",
          "Cannot exist if `X->right == NULL`"
        ],
        answer: 1,
        explanation: "Walking up parent pointers until moving from a **left** child to its parent locates the exact lowest ancestor strictly greater than `X`."
      },
      {
        id: "ds-s38-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Wraparound + Load",
        syllabusTopic: "Linear Probing Trace",
        question: "Insert `{17, 27, 7, 18}` sequentially into a `10`-slot hash table (`h(k) = k mod 10`, linear probing). At which slot index (`0..9`) is **`18`** placed?",
        answer: 0,
        explanation: "`17 -> 7`. `27` (`7` full) `-> 8`. `7` (`7, 8` full) `-> 9`. Next `18` (`mod 10 = 8`) probes `8` (full), `9` (full), wraps around modulo `10` to slot `0` (empty -> lands at `0`)."
      },
      {
        id: "ds-s38-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Max-Heap Insertion Sift-Up Count",
        syllabusTopic: "Max-Heap Insert Trace",
        question: "Start with 1-indexed Max-Heap `[50, 40, 30, 20, 10]`. Insert `45` at `H[6]`, then insert `60` at `H[7]`. Compute **`H[1] + H[3]`** after both insertions.",
        answer: 110,
        explanation: "Insert `45` at `H[6]`: swaps `45 <-> 30` (`H[3]=45`). Insert `60` at `H[7]`: swaps `60 <-> 45`, then `60 <-> 50` (`H[1]=60, H[3]=50, H[7]=45`). Sum `60 + 50 = 110`."
      },
      {
        id: "ds-s38-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Singly Linked List Reverse Space",
        syllabusTopic: "Linked List Reversal",
        question: "Compare **iterative** vs **recursive** reversal of an `N`-node singly linked list in auxiliary memory usage:",
        options: [
          "Iterative `O(N)`, Recursive `O(1)`",
          "Iterative `O(1)` (`3 pointers prev/cur/next`), Recursive **`Theta(N)`** (`N call-stack frames`)",
          "Both `O(1)`",
          "Both `O(N log N)`"
        ],
        answer: 1,
        explanation: "Iterative reversal uses 3 scalar pointers (`O(1)` auxiliary space), while non-tail recursive reversal pushes `N` activation records onto the call stack (`Theta(N)` space)."
      },
      {
        id: "ds-s38-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Balance Factor Sum Zero Check",
        syllabusTopic: "AVL Balance Factors",
        question: "Keys `{40, 20, 60, 10, 30, 70, 5}` form a valid AVL tree (`root 40`, left `20 -> {10->{5}, 30}`, right `60 -> {null, 70}`). Now insert **`15`** (`right child of 10`). How many rotations (`0` if tree remains balanced, `1` or `2` otherwise) are needed?",
        answer: 0,
        explanation: "Before `15`: `h(10) = 1`, `h(20) = 2`, `h(60) = 1`, so `BF(40) = +1`. Inserting `15` as right child of `10` keeps `h(10) = 1` unchanged, preserving balance at every ancestor (`0` rotations)."
      },
      {
        id: "ds-s38-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queue Remaining Elements",
        syllabusTopic: "Circular Buffer Mechanics",
        question: "A circular queue array `Q[0..9]` (`10` slots, explicit `count` tracking) holds `front = 6`, `rear = 2` (`occupied: 6, 7, 8, 9, 0, 1, 2` = `7` items). If `4` elements are dequeued and `1` element is enqueued (`front` advances mod `10`, `rear` advances mod `10`), compute `(front + rear) * count`.",
        answer: 12,
        explanation: "`front` advances `(6 + 4) mod 10 = 0`. `rear` advances `(2 + 1) mod 10 = 3`. Count = `7 - 4 + 1 = 4`. Output `(0 + 3) * 4 = 12`."
      },
      {
        id: "ds-s38-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Representations & Heaps MSQ",
        syllabusTopic: "Data Structures Review MSQ",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "An undirected connected graph with `V` vertices and `V - 1` edges has `0` cycles (`it is a tree`).",
          "A Min-Heap of size `N` can be searched for an arbitrary non-minimum key `x` in `O(1)` time.",
          "Using an adjacency matrix, checking if `(u, v)` is an edge runs in `O(1)` time.",
          "In an unweighted graph, BFS computes minimum hop count from start `s` to every reachable vertex."
        ],
        answer: [0, 2, 3],
        explanation: "(A), (C), and (D) hold strictly. (B) is false: Min-Heaps do not support fast `O(1)` key search (`Theta(N)` worst case)."
      },
      {
        id: "ds-s38-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Root-to-Leaf Search Block Reads",
        syllabusTopic: "B+ Tree Search I/O Cost",
        question: "A B+ tree of order `100` (`max 100 children per node`) has height `3` (`root at level 0, two internal levels 1 & 2, leaves at level 3`) and stores `10^6` records. Assuming **ONLY the root block** is pinned in RAM (`0` disk I/O for root; levels `1, 2, 3` sit on disk), how many **disk block reads** occur to fetch a single record by key?",
        answer: 3,
        explanation: "Root (`level 0`) is cached in RAM (`0` I/O), followed by 1 read each at `level 1`, `level 2`, and leaf `level 3` -> `3` disk reads."
      },
      {
        id: "ds-s38-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack-Sortable Input Validation",
        syllabusTopic: "Permutation Stack Realizability",
        question: "If `1, 2, 3, 4` are pushed onto a stack in that order (`interleaved with pops`), how many valid output permutations are **NOT** realizable out of all `4! = 24` permutations?",
        options: [
          "`14`",
          "`10` (`24 - C_4 = 24 - 14 = 10`)",
          "`8`",
          "`16`"
        ],
        answer: 1,
        explanation: "Exact `C_4 = C(8,4)/5 = 14` permutations are stack-realizable, leaving `24 - 14 = 10` impossible permutations."
      },
      {
        id: "ds-s38-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postorder & Inorder Subtree Depth",
        syllabusTopic: "Tree Reconstruction",
        question: "A binary tree has `Inorder: [10, 20, 30, 40, 50, 60]` and `Postorder: [10, 30, 20, 60, 50, 40]`. What is **`root + left_child(root) + right_child(root)`**?",
        answer: 110,
        explanation: "Root is `40`. Left subtree `[10, 20, 30]` (`Post [10, 30, 20]`) has root `20`. Right subtree `[50, 60]` (`Post [60, 50]`) has root `50`. Sum `40 + 20 + 50 = 110`."
      },
      {
        id: "ds-s38-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Diagonal Sum Compact Array",
        syllabusTopic: "Matrix Compact Indexing",
        question: "A `6 x 6` symmetric matrix `S` (`0-indexed`) stores only `S[i][j]` (`i >= j`) row-by-row into 1D `B[0..20]`. At what 0-based index of `B` is **`S[2][5]`** (`using symmetry S[2][5] == S[5][2]`) stored?",
        answer: 17,
        explanation: "Look up `S[5][2]`: rows `0..4` hold `1 + 2 + 3 + 4 + 5 = 15` elements (`indices 0..14`). Row `5` starts at `15`, so `j = 2` sits at `15 + 2 = 17`."
      },
      {
        id: "ds-s38-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Binary Search Tree Duplicate Keys Rule",
        syllabusTopic: "BST Variations",
        question: "If duplicate keys ARE permitted inside a Binary Search Tree, which convention keeps Inorder traversal sorted and search correct?",
        options: [
          "Drop duplicates or ignore them",
          "Either attach a **frequency counter `count`** inside each node OR consistently route `<=` strictly to one side (`e.g. left`) without mixing!",
          "Always place duplicates randomly left or right",
          "Convert the tree into a Min-Heap"
        ],
        answer: 1,
        explanation: "Storing a frequency count per key (or strictly putting equal keys consistently left or right while scanning through matches) preserves invariants cleanly (`putting them arbitrarily breaks delete/search`)."
      },
      {
        id: "ds-s38-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing Expected Empty Buckets Count",
        syllabusTopic: "Probability in Hashing",
        question: "`2` balls (keys) are tossed independently and uniformly into `3` buckets (`m = 3`). Compute **`9 * expected number of empty buckets`** (`since each bucket stays empty with prob (2/3)^2 = 4/9`).",
        answer: 12,
        explanation: "Each of the `3` buckets stays empty with probability `(1 - 1/3)^2 = 4 / 9`. By linearity of expectation, `E[empty] = 3 * (4 / 9) = 12 / 9`. Multiplying by `9` gives `12`."
      },
      {
        id: "ds-s38-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Monotonic Stack Histogram Largest Rectangle",
        syllabusTopic: "Histogram Stack Area",
        question: "Find the **LARGEST rectangular area** under the histogram with bar heights `[2, 1, 5, 6, 2, 3]` (`each bar has width 1`).",
        answer: 10,
        explanation: "Bars `5` and `6` (indices `2..3`, width `2`, min height `5`) form a rectangle of area `2 * 5 = 10` (`surpassing [5,6,2,3] width 4 * 2 = 8`)."
      },
      {
        id: "ds-s38-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Black Height Definition",
        syllabusTopic: "RB-Tree Invariants",
        question: "If a Red-Black tree has NO red nodes (`every internal node is black`), what structural shape MUST it have?",
        options: [
          "Any balanced binary tree",
          "A **perfect binary tree** (every external `NIL` leaf sits at identical depth `bh`!)",
          "A completely skewed chain",
          "An unbalanced tree of height `2 * log N`"
        ],
        answer: 1,
        explanation: "Because EVERY path to a `NIL` leaf has the identical black-height `bh`, having zero red nodes forces every leaf to have exact depth `bh`, forming a perfect binary tree (`2^bh - 1` nodes)."
      },
      {
        id: "ds-s38-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Suffix vs Prefix Count",
        syllabusTopic: "Trie Structure",
        question: "How many **leaf nodes** (`nodes with 0 outgoing children`) exist in a Trie storing `{\"car\", \"card\", \"care\", \"cat\", \"dog\"}`?",
        answer: 4,
        explanation: "Notice `\"car\"` ends at an internal node (`with children 'd' and 'e'`)! Only words that are NOT strict prefixes of another stored word end at leaves: `\"card\"`, `\"care\"`, `\"cat\"`, and `\"dog\"` -> exact `4` leaf nodes."
      },
      {
        id: "ds-s38-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DSU Connected Sets After Merges",
        syllabusTopic: "Union-Find Forest Edges",
        question: "`10` vertices `{0..9}` run unions: `(0,1), (1,2), (3,4), (4,5), (6,7), (2,5), (7,8)`. How many **disjoint sets** remain?",
        answer: 3,
        explanation: "Components: `{0,1,2,3,4,5}`, `{6,7,8}`, and singleton `{9}` -> exact `3` disjoint sets."
      },
      {
        id: "ds-s38-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue Heap Sort In-Place Space",
        syllabusTopic: "HeapSort Properties",
        question: "Unlike Merge Sort (`O(N)` auxiliary array) and QuickSort (`O(log N)` recursion stack), iterative in-place **HeapSort** sorts an array in worst-case time `Theta(N log N)` using what auxiliary space?",
        options: [
          "`Theta(N)`",
          "`Theta(log N)`",
          "**`O(1)`** (uses the input array itself as the binary heap and loops iteratively!)",
          "`Theta(sqrt(N))`"
        ],
        answer: 2,
        explanation: "Iterative `Build-Max-Heap` + `ExtractMax` swaps back into `A[i]` requires `Theta(N log N)` worst-case time and strict `O(1)` auxiliary space."
      }
    ]
  },

  // =========================================================================
  // SET 39: Mixed All-Topics DS Practice XIX
  // =========================================================================
  {
    setIndex: 38,
    title: "Set 39: Mixed All-Topics DS Practice XIX (Pre-Mock Intensive)",
    subtitle: "High-difficulty mixed GATE DS set covering BST construction bounds, AVL height bounds, d-ary heap trade-offs, open addressing clustering, circular queue math & tree diameters.",
    checklist: [
      "Linked lists, circular buffers, sparse grids & monotonic stacks",
      "Tree traversals, Catalan identities, BSTs, AVL, RB & B/B+ Trees",
      "Heaps, hashing collisions, DSU, Segment/Fenwick trees & Graph BFS/DFS",
    ],
    traps: [
      "A binary tree's **Preorder + Postorder** match **uniquely** iff EVERY internal node has degree `2` (`Full Binary Tree`), whereas **Preorder + Inorder** works for **ANY** binary tree!",
      "In a Red-Black tree, **deleting a BLACK leaf** creates a double-black deficit resolved in `<= 3` rotations (`plus O(log N) recoloring`).",
    ],
    questions: [
      {
        id: "ds-s39-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Binary Tree Internal Nodes From Total",
        syllabusTopic: "Full Binary Trees",
        question: "In a strictly full binary tree with `N = 99` nodes, how many **leaves** exist (`every non-leaf has 2 children`)?",
        answer: 50,
        explanation: "`N = 2L - 1 => 99 = 2L - 1 => L = 50` leaves."
      },
      {
        id: "ds-s39-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Stack Output Value",
        syllabusTopic: "Expression Evaluation",
        question: "Evaluate postfix `2 3 4 * + 5 6 + * 10 -`.",
        answer: 144,
        explanation: "`3 * 4 = 12`; `2 + 12 = 14`; `5 + 6 = 11`; `14 * 11 = 154`; `154 - 10 = 144`."
      },
      {
        id: "ds-s39-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List Reverse-Print vs In-Place Reverse",
        syllabusTopic: "Linked Lists Traversal",
        question: "If you need to print elements of an `N`-node singly linked list in **REVERSE order** WITHOUT modifying any `next` pointers and WITHOUT modifying the list itself, a recursive function takes:",
        options: [
          "`O(N)` time, `O(1)` space",
          "`O(N)` time, **`Theta(N)` stack space** (`calls print(head->next) then prints head->val`)",
          "`O(N log N)` time",
          "Impossible for singly linked lists"
        ],
        answer: 1,
        explanation: "Recursion reverses output cleanly without mutating links, spending `Theta(N)` time and `Theta(N)` call-stack space."
      },
      {
        id: "ds-s39-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Lookup Distance Sum",
        syllabusTopic: "Linear Probing Metrics",
        question: "Insert `{10, 20, 30, 12, 22}` sequentially into a `10`-slot table (`h(k) = k mod 10`, linear probing). How many keys end up **displaced (`stored at slot != h(k)`)**?",
        answer: 4,
        explanation: "`10 -> 0` (home). `20 -> 1` (displaced #1). `30 -> 2` (displaced #2). `12 -> 3` (displaced #3). `22 -> 4` (displaced #4). Only `10` sits at its home slot `0`, so `4` keys are displaced."
      },
      {
        id: "ds-s39-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · 3-ary Heap Parent & Siblings Children Count",
        syllabusTopic: "d-ary Heap Structure",
        question: "In a `0`-indexed **`3`-ary Min-Heap** holding `25` elements (`indices 0..24`), what is the index of the **first (`leftmost`) child** of node `i = 6`, PLUS the **parent** of node `j = 23`?",
        answer: 26,
        explanation: "Leftmost child of `6` = `3 * 6 + 1 = 19`. Parent of `23` = `floor((23 - 1) / 3) = floor(22 / 3) = 7`. Sum `19 + 7 = 26`."
      },
      {
        id: "ds-s39-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Buffer Empty vs Full Sentinel",
        syllabusTopic: "Queue Sizing Math",
        question: "A circular queue array of length `N = 10` (`indices 0..9`) uses `1` empty slot to distinguish full from empty (`full when (rear + 1) % 10 == front`). If `front = 4` and `rear = 3`, what is the current state?",
        options: [
          "Empty (`0` items)",
          "**FULL** (under standard sentinel convention `enqueue writes Q[rear]; rear = (rear + 1) % 10`, storing `9` elements in slots `4..9, 0..2` with slot `3` empty)",
          "Holds `1` item only",
          "Corrupted pointers"
        ],
        answer: 1,
        explanation: "With standard `enqueue writes Q[rear]; rear = (rear+1)%10;`, `(rear + 1) % 10 == front` (`3 + 1 == 4`) marks the queue **FULL** storing `9` elements (`slots 4..9, 0..2`, leaving slot `3` empty!)."
      },
      {
        id: "ds-s39-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Deletion Cascades Upward",
        syllabusTopic: "AVL Height & Rotations",
        question: "What is the **MINIMUM number of nodes** in an AVL tree whose `height = 8` (`root at height 0`, `N(0)=1, N(1)=2`)?",
        answer: 88,
        explanation: "`N(6)=33`, `N(7)=54`, `N(8) = 1 + N(7) + N(6) = 1 + 54 + 33 = 88`."
      },
      {
        id: "ds-s39-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree Diameter Passing Leaf Subtrees",
        syllabusTopic: "Tree Diameter Calculation",
        question: "In a `1`-indexed complete binary tree with `N = 10` nodes (`indices 1..10`), what is the **diameter** (`maximum number of EDGES on any simple path between two nodes`)?",
        answer: 5,
        explanation: "Left subtree of root `1` reaches depth `3` (`path 1-2-4-8`), and right subtree reaches depth `2` (`path 1-3-6`). Longest path `8-4-2-1-3-6` spans `3 + 2 = 5` edges."
      },
      {
        id: "ds-s39-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree, Trie & Fenwick Properties MSQ",
        syllabusTopic: "Advanced DS Properties",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Every leaf of a valid B-tree (`or B+ tree`) sits at the exact same distance from the root.",
          "Both `point update` and `prefix sum` in a Fenwick Tree (`BIT`) run in `O(log N)` worst-case time.",
          "A Segment Tree over `N` elements supports range sum AND range minimum queries in `O(log N)`.",
          "Deleting from a B+ tree ALWAYS increases tree height by `1`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly. (D) is false: deletions in B/B+ trees either maintain height or shrink height by `1` when root merges!"
      },
      {
        id: "ds-s39-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Counting Shapes With Specific Root",
        syllabusTopic: "Catalan Subtree Combinations",
        question: "Consider BSTs built from the `5` keys `{1, 2, 3, 4, 5}`. How many distinct BSTs have **`2`** as their **ROOT** (`requiring 1 in left subtree and {3, 4, 5} in right subtree`)?",
        answer: 5,
        explanation: "Left subtree of `2` holds `{1}` (`C_1 = 1` shape). Right subtree holds `{3, 4, 5}` (`C_3 = 5` shapes). Total = `1 * 5 = 5` BSTs."
      },
      {
        id: "ds-s39-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked Insert-Before Edge Case",
        syllabusTopic: "Linked Lists Insertion",
        question: "In a non-circular doubly linked list (`with head`), inserting node `X` immediately BEFORE node `p` requires updating `head = X;` IF AND ONLY IF:",
        options: [
          "`p->next == NULL`",
          "`p == head` (`equivalently p->prev == NULL`)",
          "List has even length",
          "Never updates `head`"
        ],
        answer: 1,
        explanation: "When `p` is the very first node (`p->prev == NULL`), inserting before `p` makes `X` the new `head`."
      },
      {
        id: "ds-s39-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Double Hashing Collision Free Placement",
        syllabusTopic: "Double Hashing Step Trace",
        question: "Table size `m = 11` (`0..10`), `h_1(k) = k mod 11`, `h_2(k) = 1 + (k mod 9)`. Key `33` (`h_1 = 0`) collides (`slots 0, 7, 3, 6 are full`). Find the **slot index** where `33` finally lands (`probe sequence (h_1 + i*h_2) mod 11`).",
        answer: 10,
        explanation: "`h_1(33) = 0`, `h_2(33) = 1 + (33 mod 9) = 7`. Probes: `i=0 -> 0` (full), `i=1 -> 7` (full), `i=2 -> 14 mod 11 = 3` (full), `i=3 -> 21 mod 11 = 10` (empty -> lands at `10`)."
      },
      {
        id: "ds-s39-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Full Tree Reconstruction Pre+Post Leaves",
        syllabusTopic: "Full Binary Tree Reconstruction",
        question: "A **strictly full** binary tree (`every internal node has 2 children`) has `Preorder: [1, 2, 4, 5, 3, 6, 7]` and `Postorder: [4, 5, 2, 6, 7, 3, 1]`. Compute `left_child(2) + right_child(3)`.",
        answer: 11,
        explanation: "Root `1`: left subtree `[2, 4, 5]` (`left=4, right=5`), right subtree `[3, 6, 7]` (`left=6, right=7`). Output `4 + 7 = 11`."
      },
      {
        id: "ds-s39-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Priority Queue via Unsorted vs Min-Heap",
        syllabusTopic: "Heap Operation Complexities",
        question: "Which worst-case time complexity pairing is **CORRECT** for a Binary Min-Heap of `N` keys?",
        options: [
          "`Find-Min: O(1)`, `Delete-Min: O(log N)`, `Insert: O(log N)`",
          "`Find-Min: O(log N)`, `Delete-Min: O(1)`, `Insert: O(1)`",
          "`Find-Min: O(1)`, `Delete-Min: O(1)`, `Insert: O(N)`",
          "`Find-Min: O(N)`, `Delete-Min: O(log N)`, `Insert: O(1)`"
        ],
        answer: 0,
        explanation: "Root holds the minimum in `O(1)`, while `Insert` (`siftUp`) and `Delete-Min` (`siftDown`) run in `O(log N)`."
      },
      {
        id: "ds-s39-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph BFS Tree Cross Edges Undirected",
        syllabusTopic: "BFS Edges Classification",
        question: "An undirected connected graph has `8` vertices and `13` edges. After running BFS (`spanning tree` of `7` edges), how many **non-tree edges** (`creating cycles`) remain?",
        answer: 6,
        explanation: "Any spanning tree on `8` vertices uses `8 - 1 = 7` tree edges, leaving `13 - 7 = 6` non-tree edges."
      },
      {
        id: "ds-s39-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Monotonic Stack Next Greater Elements Count",
        syllabusTopic: "Stack Pop Operations Count",
        question: "Run Next-Greater-Element (`NGE`, left-to-right monotonic decreasing stack) on `[10, 8, 6, 4, 2, 12]`. Right before pushing `12` (`when popping all elements < 12`), how many items are **popped by `12`**?",
        answer: 5,
        explanation: "`10 > 8 > 6 > 4 > 2` all sit stacked cleanly without popping until `12` arrives (`12 > all 5`), popping all `5` elements in one loop!"
      },
      {
        id: "ds-s39-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Internal Node Key Capacity Formula",
        syllabusTopic: "B+ Tree Mechanics",
        question: "In an order-`p` B+ tree (`max p child pointers`), an internal node holding `k` child pointers stores how many separator routing keys?",
        options: [
          "`k` keys",
          "`k - 1` keys",
          "`k + 1` keys",
          "`2 * k` keys"
        ],
        answer: 1,
        explanation: "`k` child subtrees are separated by exact `k - 1` routing keys."
      },
      {
        id: "ds-s39-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Row-Major vs Diagonal Sparse Byte Offset",
        syllabusTopic: "Sparse Diagonal Arrays",
        question: "An `n x n` tridiagonal matrix (`n = 12`) has how many **ZERO** entries (`always zero outside main + upper/lower diagonals`, assuming all `3n - 2` band entries are stored cleanly)? Compute total `12^2 - (3*12 - 2)`.",
        answer: 110,
        explanation: "Total entries `144`. Band holds `3(12) - 2 = 34` entries. Guaranteed zeros = `144 - 34 = 110`."
      },
      {
        id: "ds-s39-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DSU Path Compression Final Parent Count",
        syllabusTopic: "Union-Find Compression Trace",
        question: "In a `6`-node DSU forest, `parent = [0, 0, 1, 2, 3, 4]` (`chain 5 -> 4 -> 3 -> 2 -> 1 -> 0`). Call `Find(5)` with Path Compression. Afterward, how many nodes (`among 1..5`) directly satisfy `parent[i] == 0`?",
        answer: 5,
        explanation: "Every node on path `5 -> 4 -> 3 -> 2 -> 1 -> 0` gets compressed directly to root `0` (`parent[1]=parent[2]=parent[3]=parent[4]=parent[5]=0` -> all `5` nodes!)."
      },
      {
        id: "ds-s39-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Balance Factor Leaves Count",
        syllabusTopic: "AVL Tree Structure",
        question: "Construct the minimal AVL tree of height `3` (`N(3) = 7` nodes, `0`-indexed height: root at depth `0`, deepest leaf at depth `3`). How many **leaves** does this minimal `7`-node AVL tree have?",
        answer: 3,
        explanation: "Fibonacci leaf recurrence for minimal AVL trees `L(h) = L(h-1) + L(h-2)` gives `L(0)=1, L(1)=1, L(2)=2, L(3) = 3` leaves (e.g., root `4` -> left `2(1->0, 3)`, right `5(6)` -> leaves `{0, 3, 6}`)."
      }
    ]
  },

  // =========================================================================
  // SET 40: Mixed All-Topics DS Grand Mock XX (Full DS Mastery Exam)
  // =========================================================================
  {
    setIndex: 39,
    title: "Set 40: Mixed All-Topics DS Grand Mock XX (Full Data Structures Mastery Exam)",
    subtitle: "Grand finale GATE CSE Data Structures mock exam covering arrays, sparse matrices, linked lists, stacks, queues, trees, BST/AVL/RB/B+ trees, heaps, hashing, DSU, Tries & graphs.",
    checklist: [
      "Complete synthesis across Modules 8–10 of Subject 4 (Data Structures)",
      "Precision on 0/1-based tree/heap indexing, rotations & probing offsets",
      "Verify tight time/space complexity & amortized DS trade-offs",
    ],
    traps: [
      "Always verify whether heap or tree height counts **edges** (`single node height = 0`) vs **levels/nodes** (`single node height = 1`) — in standard GATE notation, single node has `height = 0` (`edges`), giving `N(0) = 1`!",
      "In a binary **Min-Heap** vs **BST**: Min-Heap guarantees `parent <= children` ONLY, whereas BST guarantees `left < parent < right` (`never confuse their search/max complexities!`).",
    ],
    questions: [
      {
        id: "ds-s40-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE DS Grand Mock Q1 · Full Binary Tree Nil & Leaf Count",
        syllabusTopic: "Binary Tree Basics",
        question: "A binary tree has `25` leaves (`0 children`) and `11` nodes with strictly `1` child. How many **total nodes** does the tree have?",
        answer: 60,
        explanation: "`N_2 = N_0 - 1 = 25 - 1 = 24`. Total nodes = `N_0 + N_1 + N_2 = 25 + 11 + 24 = 60`."
      },
      {
        id: "ds-s40-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q2 · Postfix Expression With Subtraction & Division",
        syllabusTopic: "Stacks & Expressions",
        question: "Evaluate the postfix expression `20 4 / 3 2 * + 7 - 3 ^`.",
        answer: 64,
        explanation: "`20 / 4 = 5`; `3 * 2 = 6`; `5 + 6 = 11`; `11 - 7 = 4`; `4 ^ 3 = 64`."
      },
      {
        id: "ds-s40-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q3 · Stack-Queue Amortized & Circular Index",
        syllabusTopic: "Queues & Linked Lists",
        question: "If a queue is implemented using a **singly linked list** where `front` points to the head and `rear` points to the tail, which operation takes **`Theta(N)`** ONLY if `rear` and `front` are accidentally swapped (`head = rear, tail = front`)?",
        options: [
          "Nothing changes",
          "**`Dequeue()`** (because unlinking `front` at the tail requires traversing from `head` to find the second-to-last node!)",
          "`isEmpty()`",
          "`size()` with cached counter"
        ],
        answer: 1,
        explanation: "With `front` at list head and `rear` at tail, both `Enqueue` (`rear->next = n`) and `Dequeue` (`front = front->next`) are `O(1)` (`swapping them forces Theta(N) Dequeue`)."
      },
      {
        id: "ds-s40-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q4 · AVL Minimum Nodes Height 6 vs Perfect",
        syllabusTopic: "AVL Height Formula",
        question: "For `height = 4` (`root height 0`), compute **`Max_Nodes(AVL, h=4) - Min_Nodes(AVL, h=4)`** (`i.e. perfect tree minus Fibonacci-AVL bound`).",
        answer: 19,
        explanation: "`Max_Nodes(4) = 2^5 - 1 = 31`. `Min_Nodes(4) = N(4) = 12` (`N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12`). Difference `31 - 12 = 19`."
      },
      {
        id: "ds-s40-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q5 · Build-Max-Heap Root & Child Sum",
        syllabusTopic: "Binary Heaps",
        question: "Convert `1`-indexed array `[0, 7, 12, 5, 19, 3, 25, 14]` (`items at 1..7`) into a **Max-Heap** via bottom-up `Build-Max-Heap`. What is **`H[1] + H[2] + H[3]`**?",
        answer: 58,
        explanation: "`i=3 (5 vs 25,14)`: swaps `5 <-> 25` (`H[3]=25, H[6]=5`). `i=2 (12 vs 19,3)`: swaps `12 <-> 19` (`H[2]=19, H[4]=12`). `i=1 (7 vs 19,25)`: swaps `7 <-> 25` (`H[1]=25, H[3]=7`), then `7` sifts down past `H[7]=14` (`H[3]=14, H[7]=7`). Final `H[1]=25, H[2]=19, H[3]=14`. Sum `25 + 19 + 14 = 58`."
      },
      {
        id: "ds-s40-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q6 · Linear Probing Key Index Trace",
        syllabusTopic: "Hashing Probing",
        question: "Insert `{19, 29, 39, 9, 10}` sequentially into an empty `10`-slot hash table (`h(k) = k mod 10`, linear probing). At which index (`0..9`) is **`10`** placed?",
        answer: 3,
        explanation: "`19 -> 9`. `29 -> 0` (wrapped from 9!). `39 -> 1`. `9 -> 2`. Next `10` (`mod 10 = 0`) probes `0, 1, 2` (all full) -> lands at slot `3`."
      },
      {
        id: "ds-s40-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q7 · Preorder + Inorder Unique Tree Identification",
        syllabusTopic: "Binary Tree Reconstruction",
        question: "Given `Inorder = [G, D, H, B, E, A, F, C]` and `Preorder = [A, B, D, G, H, E, C, F]`, what is the **right child of `B`** and the **left child of `C`**?",
        options: [
          "`D` and `F`",
          "`E` and `F`",
          "`H` and `F`",
          "`E` and `NULL`"
        ],
        answer: 1,
        explanation: "Root `A` splits Inorder: left `[G, D, H, B, E]` (`right of B is E`) and right `[F, C]` (`left of C is F`)."
      },
      {
        id: "ds-s40-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q8 · Row-Major vs Column-Major 2D Offset",
        syllabusTopic: "2D Array Indexing",
        question: "In a `5 x 7` integer matrix (`rows 0..4, cols 0..6`, `sizeof(int) = 4`, base `1000`) stored in **Row-Major** order, what is the byte address of **`M[3][5]`**?",
        answer: 1104,
        explanation: "Offset = `3 * 7 + 5 = 26` integers. Address = `1000 + 26 * 4 = 1104`."
      },
      {
        id: "ds-s40-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q9 · Comprehensive DS Bounds MSQ",
        syllabusTopic: "Trees, Heaps & Hashing",
        question: "Which asymptotic statements are **TRUE** (`for N elements`)? (Choose ALL that apply)",
        options: [
          "Worst-case search time in a **Red-Black tree** is `O(log N)`.",
          "Amortized push time in a **doubling dynamic array** is `O(1)`.",
          "Finding the `minimum` in a **Binary Max-Heap** takes `Theta(N)` worst-case time.",
          "Finding the `maximum` in an **AVL tree** takes `Theta(N)` worst-case time."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly (`minimum in Max-Heap hides in leaves`). (D) is false: following `right` pointers to the rightmost node in an AVL tree takes `O(log N)` worst-case time!"
      },
      {
        id: "ds-s40-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q10 · BST Deletion Predecessor Choice",
        syllabusTopic: "BST Deletion",
        question: "Insert `{50, 25, 75, 10, 40, 60, 90, 35, 45}` into an empty BST. Delete **`50`** using its **inorder predecessor**, then delete **`75`** using its **inorder successor**. Compute **`new_root + new_right_of_root`**.",
        answer: 135,
        explanation: "Inorder predecessor of `50` is `45` (max of left subtree -> `new_root = 45`). Inorder successor of `75` is `90` (min of right subtree `{90}` -> `new_right = 90`). Sum `45 + 90 = 135`."
      },
      {
        id: "ds-s40-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE DS Grand Mock Q11 · Graph DFS Back Edge Implication",
        syllabusTopic: "Graph Traversals & Cycles",
        question: "When DFS runs on an **undirected** connected graph `G`, encountering at least one **back edge** guarantees that `G`:",
        options: [
          "Is a tree",
          "Contains **at least one cycle**",
          "Is bipartite",
          "Has no spanning tree"
        ],
        answer: 1,
        explanation: "In undirected DFS, every non-tree edge is a back edge to an ancestor in the recursion tree, closing a cycle."
      },
      {
        id: "ds-s40-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q12 · B-Tree Max Internal Keys Order",
        syllabusTopic: "B-Trees & Multiway Indexing",
        question: "A B-tree of order `m = 5` (max `4` keys per node) has height `2` (`levels 0, 1, 2`). What is the **MAXIMUM total number of keys** it can store (`5^3 - 1`)?",
        answer: 124,
        explanation: "Level 0: `4` keys (`5` children). Level 1: `5 * 4 = 20` keys (`25` leaf children). Level 2: `25 * 4 = 100` keys. Total `4 + 20 + 100 = 124` (`5^(h+1) - 1`)."
      },
      {
        id: "ds-s40-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q13 · Catalan Stack Realizable Strings",
        syllabusTopic: "Stack Permutations",
        question: "Elements `1, 2, 3` arrive sequentially at a stack. Notice `3, 1, 2` is impossible (`leaving C_3 = 5` valid). How many valid stack-output permutations exist for `4` inputs `{1, 2, 3, 4}` (`C_4`)?",
        answer: 14,
        explanation: "`C_4 = C(8, 4) / 5 = 70 / 5 = 14`."
      },
      {
        id: "ds-s40-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q14 · Hashing Load Factor & Chaining vs Probing",
        syllabusTopic: "Hash Table Bounds",
        question: "Which open-addressing probe strategy achieves closest approximation to uniform hashing while eliminating BOTH primary and secondary clustering?",
        options: [
          "Linear probing `h(k) + i`",
          "Quadratic probing `h(k) + i^2`",
          "**Double hashing** `(h_1(k) + i * h_2(k)) mod m` (with `gcd(h_2, m) = 1`)",
          "Single static modulo with overflow slot `0`"
        ],
        answer: 2,
        explanation: "Double hashing uses two independent hash functions so both initial slot and probe step vary per key, eliminating primary and secondary clustering."
      },
      {
        id: "ds-s40-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q15 · Fenwick Tree Single-Cell Range Coverage",
        syllabusTopic: "Binary Indexed Tree Structure",
        question: "In a `1`-indexed Fenwick Tree (`BIT[1..16]`), `BIT[i]` stores the sum of the trailing `i & -i` elements ending at `i`. How many array elements `A[j]` are summed inside **`BIT[12]`**?",
        answer: 4,
        explanation: "`12 = 0b1100`, so lowest set bit `12 & -12 = 4` (`BIT[12]` covers `A[9..12]`, `4` elements)."
      },
      {
        id: "ds-s40-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q16 · Trie Total Nodes For Numeric Strings",
        syllabusTopic: "Prefix Tree Counting",
        question: "Insert binary strings `{\"00\", \"01\", \"10\", \"11\"}` into a binary Trie (`root + 2-bit edges`). How many **total nodes** (`root + internal + leaves`) are created?",
        answer: 7,
        explanation: "Full 2-level binary tree: `1` (root) + `2` (`\"0\", \"1\"`) + `4` (`\"00\", \"01\", \"10\", \"11\"`) = `7` nodes."
      },
      {
        id: "ds-s40-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q17 · DSU Rank Change Only When",
        syllabusTopic: "Union-by-Rank Rule",
        question: "When performing `Union(u, v)` using **Union-by-Rank**, when does the `rank` of the resulting root increment by `+1`?",
        options: [
          "On every `Union` call",
          "ONLY when the two component roots `r_u != r_v` have **EQUAL rank** (`rank[r_u] == rank[r_v]`)",
          "Whenever `Find` runs path compression",
          "Only when merging two leaves"
        ],
        answer: 1,
        explanation: "Attaching a strictly smaller-rank tree under a larger-rank root leaves the larger root's height/rank unchanged; only merging equal ranks increases rank by `1`."
      },
      {
        id: "ds-s40-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q18 · Linked List Two-Pointer Gap Trick",
        syllabusTopic: "Nth Node From End",
        question: "To find the `4`-th node from the END of a `15`-node singly linked list (`1-indexed 1..15`, where `15` is `1`-st from end and `12` is `4`-th from end), `fast` advances `4` steps ahead (`to node 5`), then both advance until `fast == NULL`. At which node index (`1..15`) does `slow` stop?",
        answer: 12,
        explanation: "When `fast` walks from node `5` past node `15` to `NULL` (`11` hops), `slow` walks `11` hops from node `1` to node `1 + 11 = 12` (`4`-th from end!)."
      },
      {
        id: "ds-s40-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q19 · Priority Queue d-ary Height Difference",
        syllabusTopic: "d-ary Heap Height",
        question: "Compare the height (`edges from root to deepest leaf`) of a **`2`-ary heap** (`binary`) vs a **`4`-ary heap** for `N = 64` nodes (`both 0-indexed`, root at depth `0`). Compute **`height(binary, 64) - height(4-ary, 64)`**.",
        answer: 3,
        explanation: "Binary nodes at depths `0..5` sum to `63` (`depth 6` needed for `64th` node -> height `6`). `4`-ary nodes at depths `0..2` sum to `1 + 4 + 16 = 21`, depth `3` holds `64` more (`total 85 >= 64` -> height `3`). Difference `6 - 3 = 3`."
      },
      {
        id: "ds-s40-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE DS Grand Mock Q20 · All-Modules DS Synthesis MSQ",
        syllabusTopic: "Data Structures Synthesis",
        question: "Which core GATE Data Structures claims are **TRUE**? (Choose ALL that apply)",
        options: [
          "Converting a Binary Search Tree to a sorted doubly linked list in-place runs in `Theta(N)` time (`via inorder threading`).",
          "Checking whether an undirected graph is bipartite takes `Theta(V + E)` time using BFS 2-coloring.",
          "Evaluating a postfix expression takes `Theta(N)` time using one stack.",
          "A Min-Heap guarantees `O(log N)` worst-case lookup for any arbitrary key `k`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly. (D) is false: searching for an arbitrary key `k` inside a Min-Heap requires `Theta(N)` linear scan."
      }
    ]
  }
];
