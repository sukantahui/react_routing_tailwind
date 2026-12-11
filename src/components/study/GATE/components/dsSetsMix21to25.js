// GATE CSE Data Structures Question Sets: Sets 21 to 25 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const DS_SETS_21_TO_25 = [
  // =========================================================================
  // SET 21: Mixed All-Topics Data Structures Practice I
  // =========================================================================
  {
    setIndex: 20,
    title: "Set 21: Mixed All-Topics DS Practice I (Lists, Stacks, Trees, AVL, Heaps, Hashing)",
    subtitle: "Full-syllabus GATE DS mix covering sparse matrix storage, circular queue sizing, stack permutations, binary tree leaf counts, AVL min nodes, heap comparisons, and open-address probing.",
    checklist: [
      "Arrays, sparse matrices, singly/doubly linked lists & circular queues",
      "Stack infix-postfix conversion, binary tree structural bounds & AVL trees",
      "Min/max binary heaps, linear/quadratic probing & adjacency graph costs",
    ],
    traps: [
      "A circular queue of capacity `N` holding sentinel empty slot holds ONLY `N - 1` elements (`(rear + 1) % N == front`), unless a separate `size` counter is maintained!",
      "Minimum nodes in an AVL tree of height `h` (`root height = 0`) is `N(h) = F_{h+3} - 1` (`N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12`).",
    ],
    questions: [
      {
        id: "ds-s21-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Strict Binary Tree Leaves",
        syllabusTopic: "Binary Tree Structural Relations",
        question: "A strict (full) binary tree where every internal node has EXACTLY `2` children has `37` leaves. How many **total nodes** does the tree contain?",
        answer: 73,
        explanation: "In a full binary tree with `L` leaves, internal nodes `I = L - 1 = 36`. Total nodes `N = L + I = 2L - 1 = 2(37) - 1 = 73`."
      },
      {
        id: "ds-s21-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Evaluation Stack Peak",
        syllabusTopic: "Postfix Expression Evaluation",
        question: "Evaluate the postfix expression `6 3 2 + * 8 4 / -` left to right. What is the **final integer value**?",
        answer: 28,
        explanation: "Push `6, 3, 2` -> `+` gives `5` -> `*` gives `6 * 5 = 30`. Next push `8, 4` -> `/` gives `2`. Finally `30 - 2 = 28`."
      },
      {
        id: "ds-s21-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack Realizable Permutation",
        syllabusTopic: "Stack Sortable Permutations",
        question: "Items `1, 2, 3, 4, 5` are pushed onto an initially empty stack in order. Which pop output sequence is **IMPOSSIBLE** to obtain?",
        options: [
          "`3, 2, 1, 5, 4`",
          "`2, 4, 3, 5, 1`",
          "`4, 5, 2, 3, 1`",
          "`1, 3, 5, 4, 2`"
        ],
        answer: 2,
        explanation: "In `4, 5, 2, 3, 1`, popping `4` leaves `{1, 2, 3}` on the stack with `3` on top of `2`, so `2` CANNOT be popped BEFORE `3` (`3-before-2` pattern after `4` is invalid!)."
      },
      {
        id: "ds-s21-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Minimum Nodes AVL Height 5",
        syllabusTopic: "AVL Height Recurrence",
        question: "Using height convention where a single-node tree has `height = 0`, what is the **MINIMUM number of nodes** in an AVL tree of height `5`?",
        answer: 20,
        explanation: "Recurrence `N(h) = 1 + N(h - 1) + N(h - 2)`: `N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7, N(4) = 12, N(5) = 1 + 12 + 7 = 20`."
      },
      {
        id: "ds-s21-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Lower Triangular Row-Major Offset",
        syllabusTopic: "2D Packed Symmetric Arrays",
        question: "A `6 x 6` lower-triangular matrix `L` (`L[i][j] = 0` for `i < j`, 0-indexed `0 <= i, j <= 5`) stores ONLY non-zero lower elements row-by-row in a 1D array `B[0..20]`. At what 0-based index of `B` is **`L[4][2]`** stored?",
        answer: 12,
        explanation: "Rows `0..3` contain `1 + 2 + 3 + 4 = 10` elements (`indices 0..9`). Row `4` starts at index `10`: `L[4][0]` at `10`, `L[4][1]` at `11`, and `L[4][2]` at `12` (`i(i+1)/2 + j = 10 + 2 = 12`)."
      },
      {
        id: "ds-s21-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Singly Linked Tail Delete",
        syllabusTopic: "Linked List Time Complexity",
        question: "You hold ONLY a single pointer `tail` pointing to the **last** node of a `n`-node **singly linked circular** list (`tail->next` is `head`). Which operation CANNOT be performed in `O(1)` time without traversing the list?",
        options: [
          "Insert a new node at the front (`head`)",
          "Insert a new node at the rear (`new tail`)",
          "Delete the front (`head`) node",
          "Delete the **last (`tail`)** node"
        ],
        answer: 3,
        explanation: "Inserting at head/tail and deleting `tail->next` (`head`) only adjust `tail->next` in `O(1)`! Deleting `tail` itself requires finding the second-to-last node (`predecessor of tail`), taking `Theta(n)` traversal."
      },
      {
        id: "ds-s21-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Placement",
        syllabusTopic: "Hash Table Probing",
        question: "Insert keys `{23, 43, 13, 27, 33}` in order into an empty `10`-slot hash table (`indices 0..9`) using `h(k) = k mod 10` and **linear probing** `(h(k) + i) mod 10`. At which slot index is **`33`** placed?",
        answer: 6,
        explanation: "`23 -> 3`; `43` (collides at `3`) `-> 4`; `13` (`3,4` full) `-> 5`; `27 -> 7`; `33` probes `3, 4, 5` (all full) and lands at index `6`."
      },
      {
        id: "ds-s21-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Build-Heap Bottom-Up Swap Bound",
        syllabusTopic: "Binary Min-Heap Insertion & Build",
        question: "A 1-indexed array `H = [0, 20, 15, 30, 5, 10, 2, 1]` (`elements at indices 1..7`) represents a complete binary tree. After running **bottom-up `Build-Min-Heap`** (`from i = 3 down to 1`), what is **`H[2] + H[3]`**?",
        answer: 7,
        explanation: "`i=3` (`30`) swaps with `1` (`H[3]=1, H[7]=30`). `i=2` (`15`) swaps with `5` (`H[2]=5, H[4]=15`). `i=1` (`20`) swaps with `1` (`H[1]=1, H[3]=20`), then `20` sifts past `H[6]=2` (`H[3]=2, H[6]=20`). Final `H[2] = 5` and `H[3] = 2`, giving sum `5 + 2 = 7`."
      },
      {
        id: "ds-s21-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree Reconstruction Uniqueness MSQ",
        syllabusTopic: "Binary Tree Traversals",
        question: "Which pairs of traversals **UNIQUELY determine** a binary tree with distinct node keys? (Choose ALL that apply)",
        options: [
          "Preorder + Inorder (`any binary tree`)",
          "Postorder + Inorder (`any binary tree`)",
          "Preorder + Postorder (`strictly full binary tree where every node has 0 or 2 children`)",
          "Preorder + Postorder (`arbitrary general binary tree allowing degree-1 nodes`)"
        ],
        answer: [0, 1, 2],
        explanation: "Inorder + Pre/Post uniquely determines any binary tree (`A, B`). Pre + Post works ONLY when degree-1 nodes are forbidden (`full binary tree`, `(C)`), failing in general (`D`)."
      },
      {
        id: "ds-s21-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Inorder Successor in BST",
        syllabusTopic: "BST Properties & Postorder",
        question: "Keys `{10, 5, 15, 2, 8, 12, 20}` are inserted in order into an empty BST. What is the sum of the **inorder predecessor of `10`** and the **inorder successor of `15`**?",
        answer: 28,
        explanation: "Sorted inorder sequence is `[2, 5, 8, 10, 12, 15, 20]`. Inorder predecessor of `10` is `8`; inorder successor of `15` is `20`. Sum `8 + 20 = 28`."
      },
      {
        id: "ds-s21-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Last Internal Node",
        syllabusTopic: "Heap Array Indexing",
        question: "In a `0`-indexed complete binary tree stored in an array of length `N = 25` (`indices 0..24`), what is the index of the **parent** of node `i = 18`?",
        options: [
          "`8`",
          "`9`",
          "`7`",
          "`10`"
        ],
        answer: 0,
        explanation: "For 0-based indexing, `parent(i) = floor((i - 1) / 2) = floor(17 / 2) = 8` (`children of 8 are 2*8+1=17 and 2*8+2=18`)."
      },
      {
        id: "ds-s21-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queue Front/Rear Index Math",
        syllabusTopic: "Circular Queue Wraparound",
        question: "A circular queue array of size `8` (`indices 0..7`, initially empty) has `front = 5` and `rear = 2` (`occupied slots: 5, 6, 7, 0, 1, 2`). After `2` dequeues and `1` enqueue, compute `front * 10 + rear`.",
        answer: 73,
        explanation: "Initially occupied `5, 6, 7, 0, 1, 2` (`6` elements). Two dequeues move `front` from `5 -> 6 -> 7`. One enqueue moves `rear` from `2 -> 3`. Output `7 * 10 + 3 = 73`."
      },
      {
        id: "ds-s21-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Catalan Unlabeled BSTs on N Keys",
        syllabusTopic: "BST Structural Enumeration",
        question: "How many structurally distinct Binary Search Trees can be formed using the `4` keys `{10, 20, 30, 40}`?",
        answer: 14,
        explanation: "Count equals 4th Catalan number `C_4 = C(8, 4) / 5 = 70 / 5 = 14`."
      },
      {
        id: "ds-s21-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree vs B Tree Order Comparison",
        syllabusTopic: "B-Trees & Multiway Search Trees",
        question: "Why are **B+ Trees** preferred over standard **B-Trees** for database table indexing on disk?",
        options: [
          "B+ trees store data pointers in internal nodes too, shrinking node fanout",
          "Internal B+ nodes omit record pointers (storing keys + child block pointers only), giving higher **fanout** (shallower height), AND linked leaves support fast sequential **range scans**",
          "B+ trees require no node splitting on overflow",
          "B+ trees use less disk space per leaf key than unordered arrays"
        ],
        answer: 1,
        explanation: "Keeping internal nodes pure index routing maximizes branching factor `p`, reducing disk I/Os, while sequential sibling pointers between leaves allow `O(log_B N + k)` range queries."
      },
      {
        id: "ds-s21-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Union-Find With Union by Size",
        syllabusTopic: "Disjoint-Set Data Structure",
        question: "Eight singletons `{0..7}` perform `union(0,1)`, `union(2,3)`, `union(4,5)`, `union(6,7)`, then `union(0,2)`, `union(4,6)`, then `union(0,4)` using **union by height/rank** (`ties increment height by 1`). What is the **maximum depth** (root-to-leaf edges) of the final tree?",
        answer: 3,
        explanation: "Level 1 pairs give four trees of height `1`. Pairing those gives two trees of height `2`. Final `union(0, 4)` merges equal-height (`2`) trees into height `3`."
      },
      {
        id: "ds-s21-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BFS Tree Distance Sum on Small Graph",
        syllabusTopic: "Graph Representations & BFS",
        question: "In an unweighted undirected graph on vertices `{0, 1, 2, 3, 4}` with edges `(0,1), (0,2), (1,3), (2,3), (3,4)`, compute the **sum of shortest BFS distances** from source `0` to all `5` vertices.",
        answer: 7,
        explanation: "`d(0)=0, d(1)=1, d(2)=1, d(3)=2, d(4)=3`. Sum `0 + 1 + 1 + 2 + 3 = 7`."
      },
      {
        id: "ds-s21-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Chaining Hash Table Average Search",
        syllabusTopic: "Separate Chaining Complexity",
        question: "A hash table with `m = 100` buckets resolves collisions via separate chaining and holds `n = 600` keys under Simple Uniform Hashing (`load factor alpha = 6`). What is the expected number of comparisons in an **unsuccessful** search?",
        options: [
          "`1`",
          "`6` (`= alpha`, plus O(1) bucket header check)",
          "`300`",
          "`log2(600)`"
        ],
        answer: 1,
        explanation: "Expected chain length is `alpha = n / m = 600 / 100 = 6`, so an unsuccessful search inspects all `6` elements of the chain (`Theta(1 + alpha)`)."
      },
      {
        id: "ds-s21-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postorder From Preorder and Inorder",
        syllabusTopic: "Binary Tree Traversal Derivation",
        question: "A binary tree has `Preorder: [4, 2, 1, 3, 6, 5, 7]` and `Inorder: [1, 2, 3, 4, 5, 6, 7]`. What are the **first** and **last** elements of its Postorder traversal (`compute first * 10 + last`)?",
        answer: 14,
        explanation: "Root is `4` (`last in postorder = 4`). Left subtree `Pre=[2,1,3], In=[1,2,3]` has leftmost leaf `1` (`first in postorder = 1`). Output `1 * 10 + 4 = 14`."
      },
      {
        id: "ds-s21-q19",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Heap & BST Complexity MSQ",
        syllabusTopic: "Data Structure Comparisons",
        question: "Which asymptotic worst-case / amortized time bounds are **CORRECT** (`for N elements`)? (Choose ALL that apply)",
        options: [
          "Converting an unsorted array of `N` keys into a binary Min-Heap takes `O(N)` bottom-up.",
          "Finding the **maximum** key inside an arbitrary **Min-Heap** requires `Theta(N)` time in the worst case.",
          "Deleting an arbitrary known node in a **doubly linked list** takes `O(1)` time.",
          "Searching inside a **hash table with linear probing** guarantees `O(1)` worst-case time even when load factor `alpha = 0.99`."
        ],
        answer: [0, 1, 2],
        explanation: "(A) Floyd's `Build-Heap` is `O(N)`. (B) Maximum in a Min-Heap can sit at any of the `ceil(N/2)` leaves (`Omega(N)`). (C) `O(1)` given node pointer. (D) is false: worst-case hash search degrades to `O(N)` (`especially as alpha -> 1`)."
      },
      {
        id: "ds-s21-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Node Count for Dictionary",
        syllabusTopic: "Trie Prefix Sharing",
        question: "How many **total nodes** (including the root empty-string node, counting shared prefixes once) exist in a standard character Trie inserting `{\"cat\", \"car\", \"cart\", \"dog\"}`?",
        answer: 9,
        explanation: "Shared prefixes: `root(1)` -> `'c'(2)` -> `'a'(3)` -> `'t'(4)` AND `'r'(5)` -> `'t'(6)`; plus `'d'(7)` -> `'o'(8)` -> `'g'(9)`. Exact `9` nodes."
      }
    ]
  },

  // =========================================================================
  // SET 22: Mixed All-Topics DS Practice II
  // =========================================================================
  {
    setIndex: 21,
    title: "Set 22: Mixed All-Topics DS Practice II (Queues, Red-Black, B-Trees, Graphs, Hashing)",
    subtitle: "Full-syllabus GATE DS mix covering dynamic array amortization, expression tree depth, RB-tree black height, B-tree split keys, double hashing & max-heap delete traces.",
    checklist: [
      "Amortized dynamic arrays, two-stack queue cost & monotonic stack spans",
      "Red-Black tree height invariants, AVL rotations & B-tree order formulas",
      "Double hashing step size coprimality, DFS edge types & weighted Union-Find",
    ],
    traps: [
      "In a Red-Black tree, the **maximum height** is `2 * log2(N + 1)` (when one path alternates Red-Black while all others are pure Black), whereas AVL is tighter (`~1.44 * log2(N + 2)`).",
      "In double hashing `h(k, i) = (h_1(k) + i * h_2(k)) mod m`, `h_2(k)` MUST NEVER evaluate to `0` AND must be **coprime to `m`** to probe all `m` slots cleanly!",
    ],
    questions: [
      {
        id: "ds-s22-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Amortized Dynamic Array Expansions",
        syllabusTopic: "Dynamic Array Doubling Cost",
        question: "A dynamic array starts at capacity `1` and doubles (`cap -> 2*cap`, copying all existing items on resize) when full. Inserting `17` elements sequentially starting from empty triggers **how many total element copy operations** during resizes?",
        answer: 31,
        explanation: "Copies occur at powers of `2` BEFORE inserting the `2nd, 3rd, 5th, 9th, 17th` element: `1 + 2 + 4 + 8 + 16 = 31` copies."
      },
      {
        id: "ds-s22-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Prefix Expression Evaluation",
        syllabusTopic: "Prefix Arithmetic Parsing",
        question: "Evaluate the prefix expression `- * + 4 3 2 / 12 4` (`scanned right-to-left`). What integer value results?",
        answer: 11,
        explanation: "Right-to-left: `/ 12 4 = 3`; `+ 4 3 = 7`; `* 7 2 = 14`; finally `- 14 3 = 11`."
      },
      {
        id: "ds-s22-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Coloring Violations",
        syllabusTopic: "Red-Black Tree Properties",
        question: "Which statement about a valid Red-Black Tree is **FALSE**?",
        options: [
          "The root is ALWAYS black.",
          "Every red node must have two black children (`no red-red parent-child pair`).",
          "Every simple path from any node to a descendant `NIL` leaf contains the **same number of BLACK nodes**.",
          "A Red-Black tree must have equal lengths (`total red+black nodes`) on every root-to-leaf path."
        ],
        answer: 3,
        explanation: "Only the **black-height** must be identical across paths; longest path can have up to TWICE as many nodes as the shortest path (alternating Black-Red vs all-Black)."
      },
      {
        id: "ds-s22-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Insertion Rotations Count",
        syllabusTopic: "AVL Balance Factors & Rotations",
        question: "Insert keys `{10, 20, 30, 25, 28}` in order into an initially empty AVL tree. Count the **total number of rotation operations** (counting each LL/RR single rotation as `1` and each LR/RL double rotation as **`2`** single rotations). What is the count?",
        answer: 3,
        explanation: "`10, 20, 30` triggers `RR` at `10` (`1` rotation -> root `20`, children `10, 30`). Next `25` balances (`20: -1, 30: +1`). Next `28` attaches as right child of `25`! Balance at `30` becomes `+2`, with left child `25` balanced `-1` (`LR` double rotation = `2` single rotations!). Total single rotations = `1 + 2 = 3`."
      },
      {
        id: "ds-s22-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Two-Stack Queue Push/Pop Moves",
        syllabusTopic: "Queue via Two Stacks",
        question: "Implement a queue using stacks `S1` (inbox) and `S2` (outbox): `enqueue` pushes onto `S1`; `dequeue` pops from `S2` (if `S2` is empty, transfers ALL items from `S1` to `S2` one pop+push each). Execute: `Enq(1), Enq(2), Enq(3), Deq(), Enq(4), Deq(), Deq()`. How many total **POP** operations (across `S1` + `S2`) occur?",
        answer: 6,
        explanation: "`Enq 1,2,3`: `0` pops. First `Deq()`: `S2` empty -> transfers `3` items (`3` pops from `S1`) + `1` pop from `S2` (`4` pops total). `Enq(4)`: `S1={4}`. Second `Deq()`: `S2={2,3}` non-empty -> `1` pop (`5`). Third `Deq()`: `1` pop from `S2` (`6`). Total = `6` pops."
      },
      {
        id: "ds-s22-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Matrix Transpose Complexity",
        syllabusTopic: "Array & Matrix Representations",
        question: "A sparse `M x N` matrix has `K` non-zero entries stored in a 3-tuple `(row, col, val)` array sorted by `(row, col)`. What is the fastest time complexity to compute its transpose in sorted `(row, col)` order (`Fast Transpose`)?",
        options: [
          "`O(M * N)`",
          "`O(N + K)`",
          "`O(K * log K)` minimum always",
          "`O(M * K)`"
        ],
        answer: 1,
        explanation: "Fast Transpose uses bucket counts (`N` column buckets) + prefix sums in `O(N + K)` time (avoiding sorting or scanning empty `M*N` grid)."
      },
      {
        id: "ds-s22-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Max-Heap Extract + Insert Trace",
        syllabusTopic: "Priority Queue Operations",
        question: "Given Max-Heap `[50, 35, 40, 20, 15, 25, 30]` (root `50`): perform **`ExtractMax()`**, then **`Insert(45)`**. What is the **sum of the root and its two children** (`H[1] + H[2] + H[3]` in 1-indexing)?",
        answer: 120,
        explanation: "`ExtractMax`: replaces `50` with last `30` -> sifts down past larger child `40` (`H=[40, 35, 30, 20, 15, 25]`; note `30` > `25` stops). Next `Insert(45)` places `45` at `H[7]` (right child of `30`), bubbles past `30` and then `40` to root! New heap: `H[1]=45, H[2]=35, H[3]=40`. Sum `45 + 35 + 40 = 120`."
      },
      {
        id: "ds-s22-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Double Hashing Collision Step",
        syllabusTopic: "Open Addressing Hash Tables",
        question: "Hash table of size `m = 11` (`0..10`) uses double hashing `h(k, i) = (h_1(k) + i * h_2(k)) mod 11`, where `h_1(k) = k mod 11` and `h_2(k) = 7 - (k mod 7)`. Insert `15`, `26`, and `37` in order (`all have h_1 = 4`!). At which index is **`37`** placed?",
        answer: 9,
        explanation: "`15 -> 4`. `26` (`h_1=4` full): `h_2(26) = 7 - 5 = 2`, probes `4 + 2 = 6` -> placed at `6`. `37` (`h_1=4` full): `h_2(37) = 7 - 2 = 5`, probes `(4 + 5) mod 11 = 9` -> placed at `9`."
      },
      {
        id: "ds-s22-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Singly vs Doubly vs XOR Lists MSQ",
        syllabusTopic: "Linked List Variants",
        question: "Which linked-list properties are **TRUE**? (Choose ALL that apply)",
        options: [
          "Reversing a singly linked list of `n` nodes in-place takes `Theta(n)` time and `O(1)` extra space.",
          "An XOR doubly linked list stores `prev ^ next` in ONE pointer field per node, requiring traversal from an endpoint (or two adjacent nodes) to decode links.",
          "Merging two sorted linked lists of sizes `m` and `n` takes `O(m + n)` time and `O(1)` extra node pointers.",
          "Binary search on a sorted singly linked list runs in `O(log n)` time."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are exact properties. (D) fails because linked lists lack `O(1)` random access to middle nodes, keeping binary search at `Theta(n)` time."
      },
      {
        id: "ds-s22-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Minimum Keys Calculation",
        syllabusTopic: "B-Tree Degree Bounds",
        question: "A B-tree of order `m = 5` (every node has at most `5` children, and non-root internal nodes have at least `ceil(5/2) = 3` children) has height `2` (`root at level 0, internal at level 1, leaves at level 2`). What is the **MINIMUM possible total number of keys** in this B-tree?",
        answer: 17,
        explanation: "Minimum keys: root (`level 0`) has `1` key and `2` children; each of those `2` internal nodes (`level 1`) has `ceil(5/2) - 1 = 2` keys and `3` leaf children (`2 * 3 = 6` leaves at `level 2`); each leaf has minimum `2` keys. Total keys = `1 + 2*(2) + 6*(2) = 1 + 4 + 12 = 17`."
      },
      {
        id: "ds-s22-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Next Greater Element Stack Complexity",
        syllabusTopic: "Monotonic Stack Applications",
        question: "Using a monotonic stack to find the **Next Greater Element** to the right for EVERY element of an array of length `n` runs in worst-case time:",
        options: [
          "`Theta(n^2)`",
          "`Theta(n log n)`",
          "`Theta(n)` (each element is pushed once and popped at most once!)",
          "`Theta(log n)`"
        ],
        answer: 2,
        explanation: "Even with a `while` pop loop inside the `for` loop, each of the `n` indices enters and exits the stack at most ONCE, giving `Theta(n)` total time."
      },
      {
        id: "ds-s22-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Counting Leaf Nodes From Degree Counts",
        syllabusTopic: "General Ordered Tree Degrees",
        question: "In an undirected tree `T`, vertices have degrees ONLY from `{1, 2, 3}`: specifically `5` vertices of degree `3` and `4` vertices of degree `2`. How many vertices of degree `1` (**leaves**) does `T` have?",
        answer: 7,
        explanation: "For any tree, `leaves = 2 + sum_{deg>=2} (deg - 2) * count = 2 + (3 - 2)*5 + (2 - 2)*4 = 2 + 5 = 7`."
      },
      {
        id: "ds-s22-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Threaded Binary Tree Nil Pointers",
        syllabusTopic: "Binary Tree Null Pointers",
        question: "In a standard unthreaded linked representation of a binary tree with `35` nodes (`2` pointer fields `left, right` per node), how many `NULL` pointer fields exist across all nodes?",
        answer: 36,
        explanation: "A `N`-node binary tree has `2N` pointer fields total (`70`), of which exactly `N - 1` (`34`) link parent-to-child, leaving `N + 1 = 36` `NULL` fields (reclaimed by threaded binary trees!)."
      },
      {
        id: "ds-s22-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph DFS Edge Types (DAG)",
        syllabusTopic: "DFS Edge Classification",
        question: "Which edge type in a Depth-First Search traversal of a **directed** graph `G` proves that `G` contains a **directed cycle** if and only if at least one exists?",
        options: [
          "Tree edge",
          "Forward edge",
          "Cross edge",
          "**Back edge** (to an ancestor currently active in the recursion stack)"
        ],
        answer: 3,
        explanation: "White-Gray-Black theorem: a directed graph has a directed cycle **iff** DFS encounters a **back edge** `(u, v)` to a `GRAY` ancestor."
      },
      {
        id: "ds-s22-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · K-Way Merge Using Min-Heap Comparisons",
        syllabusTopic: "Heap Merging Efficiency",
        question: "When merging `K = 8` sorted arrays (`100` items each) using an `8`-element binary Min-Heap, what is the **height** (`root-to-deepest-leaf edges`) of that `8`-element Min-Heap (`indices 1..8`)?",
        answer: 3,
        explanation: "In an `8`-node complete binary tree (`1` at depth 0, `2..3` depth 1, `4..7` depth 2, `8` depth 3), height = `floor(log2 8) = 3`."
      },
      {
        id: "ds-s22-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Cycle Detection Fast-Slow Floyd Distance",
        syllabusTopic: "Linked List Fast/Slow Pointers",
        question: "A singly linked list has a non-cycle prefix of length `4` (`nodes 0..3`) followed by a cycle of length `6` (`4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 4`). Starting BOTH `slow` (1 step/tick) and `fast` (2 steps/tick) at node `0`, after how many ticks `t >= 1` do they FIRST meet inside the cycle?",
        answer: 6,
        explanation: "Once `t >= 4`, both sit on the cycle at distance `(t - 4) mod 6` and `(2t - 4) mod 6`. Meeting requires `(2t - t) === 0 (mod 6) => 6 | t`. Smallest `t >= 4` divisible by `6` is `t = 6` (both meet at node `4 + (6 - 4) = 6`!)."
      },
      {
        id: "ds-s22-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Minimum Spanning / AVL vs BST Height",
        syllabusTopic: "Worst-Case Operations Comparison",
        question: "Which data structure guarantees worst-case **`O(log N)`** lookup WITHOUT any randomization or amortized-only guarantee?",
        options: [
          "Standard unbalanced Binary Search Tree",
          "Splay Tree (worst-case `O(N)` single op, amortized `O(log N)`)",
          "AVL Tree",
          "Open-addressing Hash Table"
        ],
        answer: 2,
        explanation: "An AVL tree enforces `|bf| <= 1` at all times, guaranteeing worst-case height `O(log N)` on EVERY single lookup, insert, and delete."
      },
      {
        id: "ds-s22-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Infix to Postfix Parentheses + Right-Assoc ^",
        syllabusTopic: "Shunting-Yard Operator Precedence",
        question: "Convert infix `A + B * C ^ D ^ E` (`where ^ is RIGHT-associative and highest precedence`) to postfix. How many consecutive operators appear right after `E` at the very end (`total trailing operator count`)?",
        answer: 4,
        explanation: "Right-associative `D ^ E` applies first, then `C ^ (D^E)`, then `B * (...)`, then `A + (...)`: postfix is `A B C D E ^ ^ * +`, ending with **`4`** operators (`^ ^ * +`)."
      },
      {
        id: "ds-s22-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Adjacency Matrix vs List Memory Crossing",
        syllabusTopic: "Graph Space Tradeoff",
        question: "A directed graph has `V = 200` vertices. An adjacency matrix uses `1` bit per entry (`ceil(200^2 / 8) = 5000` bytes). An adjacency list uses `4` bytes per vertex header plus `8` bytes per directed edge (`next ptr + dest id`). What is the **MAXIMUM number of directed edges `E`** for which the adjacency list uses `<=` the `5000` bytes of the bit-matrix?",
        answer: 525,
        explanation: "Header space = `200 * 4 = 800` bytes. Remaining edge budget = `5000 - 800 = 4200` bytes. At `8` bytes per edge, `4200 / 8 = 525` edges."
      },
      {
        id: "ds-s22-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Clustering Comparison",
        syllabusTopic: "Primary vs Secondary Clustering",
        question: "Quadratic probing eliminates **primary clustering** present in linear probing, yet STILL suffers from:",
        options: [
          "Rehashing impossibility",
          "**Secondary clustering** (keys sharing the same initial home slot `h(k)` follow the exact same quadratic probe sequence)",
          "Needing linked list pointers per slot",
          "`Theta(n)` lookup even when empty"
        ],
        answer: 1,
        explanation: "Quadratic probing depends only on `h(k)`, so colliding keys share probe paths (**secondary clustering**). Double hashing eliminates both primary and secondary clustering."
      }
    ]
  },

  // =========================================================================
  // SET 23: Mixed All-Topics DS Practice III
  // =========================================================================
  {
    setIndex: 22,
    title: "Set 23: Mixed All-Topics DS Practice III (Stacks, Heaps, BSTs, Tries, Graphs)",
    subtitle: "Full-syllabus GATE DS mix covering sliding-window deque, BST deletion cases, binary heap second/third smallest, quadratic probing, Morris traversal, and Kruskal DSU.",
    checklist: [
      "Monotonic deque, expression evaluation & stack-based sorting counts",
      "BST deletion (0/1/2 children), AVL imbalance & B+ tree leaf capacities",
      "Min-heap Kth smallest bounds, quadratic probing collisions & BFS/DFS components",
    ],
    traps: [
      "In a Min-Heap, the **2nd smallest** element is ALWAYS at `H[2]` or `H[3]`, and the **3rd smallest** MUST sit among `{H[2..7]}` (`top 3 levels`) — never deeper!",
      "BST deletion of a node with **2 children** replaces its key with EITHER its **inorder predecessor** (max of left subtree) OR **inorder successor** (min of right subtree) — both yield valid BSTs!",
    ],
    questions: [
      {
        id: "ds-s23-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Min-Heap Third Smallest Depth",
        syllabusTopic: "Heap Order Property",
        question: "In a `31`-node distinct-key binary Min-Heap (`indices 1..31`), what is the **MAXIMUM** index `i` (`1..31`) at which the **3rd smallest** element can reside?",
        answer: 7,
        explanation: "1st smallest is at `1`. 2nd smallest is at `2` or `3`. If 2nd smallest is at `3`, 3rd smallest could be at `2` OR a child of `3` (`6` or `7`). Max possible index = `7`."
      },
      {
        id: "ds-s23-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sliding Window Maximum Sum via Deque",
        syllabusTopic: "Monotonic Deque Operations",
        question: "Given array `A = [3, 1, 5, 2, 6, 4, 8]` (`length 7`) and window size `k = 3`, compute the **SUM** of all `5` sliding-window maximums.",
        answer: 30,
        explanation: "Windows of size `3`: `max(3,1,5)=5`, `max(1,5,2)=5`, `max(5,2,6)=6`, `max(2,6,4)=6`, `max(6,4,8)=8`. Sum `5 + 5 + 6 + 6 + 8 = 30`."
      },
      {
        id: "ds-s23-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Deletion Ambiguity",
        syllabusTopic: "Binary Search Tree Deletion",
        question: "After inserting keys into a BST, deleting key `X` (which has two non-empty subtrees) and then immediately re-inserting `X`:",
        options: [
          "ALWAYS restores the exact same tree shape",
          "Can change the tree's structure (`shape/height`), because deleting `X` promoted a leaf/successor while re-inserting `X` places `X` at a new leaf",
          "Deletes all descendants of `X`",
          "Violates the BST invariant unless rotated"
        ],
        answer: 1,
        explanation: "Deletion moves `X`'s predecessor/successor up into `X`'s internal spot, whereas re-insertion always attaches `X` at the bottom as a new leaf — BST delete + reinsert is NOT commutative/invertible in structure!"
      },
      {
        id: "ds-s23-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Quadratic Probing Insertion Sequence",
        syllabusTopic: "Hashing Probing Steps",
        question: "A `7`-slot hash table (`0..6`) uses `h(k, i) = (k mod 7 + i^2) mod 7`. Insert keys `{7, 14, 21, 28}` sequentially (`all mod 7 = 0`). How many **total failed slot checks** (`probes hitting already occupied slots`) occur across all `4` insertions?",
        answer: 6,
        explanation: "`7`: `i=0 -> 0` (`0` fails). `14`: `i=0(0 fail) -> i=1 -> 1` (`1` fail). `21`: `i=0(0 fail), i=1(1 fail) -> i=2 -> 4` (`2` fails). `28`: `i=0(0 fail), i=1(1 fail), i=2(4 fail) -> i=3 (0+9 mod 7 = 2)` (`3` fails). Total fails = `0 + 1 + 2 + 3 = 6`."
      },
      {
        id: "ds-s23-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Complete Ternary (3-ary) Tree Leaves",
        syllabusTopic: "k-ary Tree Relations",
        question: "A full `3`-ary tree (every internal node has EXACTLY `3` children) has `15` internal nodes. How many **leaves** does it have?",
        answer: 31,
        explanation: "For a full `k`-ary tree with `I` internal nodes, leaves `L = (k - 1)*I + 1 = (3 - 1)*15 + 1 = 31`."
      },
      {
        id: "ds-s23-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Morris Inorder Traversal Auxiliary Space",
        syllabusTopic: "Threaded Traversal O(1) Space",
        question: "What auxiliary space complexity (`excluding output`) does **Morris Inorder Traversal** use on an `N`-node binary tree?",
        options: [
          "`O(N)`",
          "`O(log N)`",
          "`O(1)` (`temporarily creates and restores inorder threads from predecessors`)",
          "`O(sqrt(N))`"
        ],
        answer: 2,
        explanation: "Morris traversal modifies leaf right pointers temporarily as threads to their inorder successors and cleans them back up, achieving `O(1)` extra space and `O(N)` time without recursion or an explicit stack."
      },
      {
        id: "ds-s23-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Valid BST Preorder Rejection Test",
        syllabusTopic: "BST Preorder Recognition",
        question: "Keys `{50, 30, 20, 40, 70, 60, 80}` form the preorder traversal of a BST. What is the **left child of `70`** plus the **right child of `30`**?",
        answer: 100,
        explanation: "Root `50`. Left subtree `[30, 20, 40]` has root `30`, left `20`, right `40`. Right subtree `[70, 60, 80]` has root `70`, left `60`, right `80`. Sum `60 + 40 = 100`."
      },
      {
        id: "ds-s23-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Doubly Linked List Pointer Swaps",
        syllabusTopic: "Doubly Linked Insert",
        question: "In a doubly linked list (`with prev and next`), inserting a new node `X` between two adjacent nodes `A` and `B` (`A -> B`) requires updating **how many pointer fields** across `X`, `A`, and `B` (`total pointer assignments`)?",
        answer: 4,
        explanation: "`X->prev = A`, `X->next = B`, `A->next = X`, and `B->prev = X` — exact `4` pointer updates."
      },
      {
        id: "ds-s23-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack-Based Algorithms MSQ",
        syllabusTopic: "Applications of Stacks",
        question: "Which classic problems are naturally solved in `O(N)` time using an explicit **Stack**? (Choose ALL that apply)",
        options: [
          "Balanced bracket matching `()[]{}`",
          "Largest rectangular area under a histogram",
          "Evaluating an arbitrary postfix RPN arithmetic expression",
          "Finding the median of an unsorted stream in `O(1)` per query using ONE stack alone"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are `O(N)` stack algorithms. (D) requires two balanced heaps (Min-Heap + Max-Heap) or an order-statistic tree, NOT a single stack."
      },
      {
        id: "ds-s23-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Leaf Order Block Capacity",
        syllabusTopic: "B+ Tree Indexing Math",
        question: "Suppose a B+ tree disk block is `4096` bytes, each search key is `12` bytes, and each tree block pointer is `8` bytes. What is the **MAXIMUM order `p`** (`maximum child pointers per internal node`) satisfying `p * 8 + (p - 1) * 12 <= 4096`?",
        answer: 205,
        explanation: "`20p - 12 <= 4096 => 20p <= 4108 => p <= 205.4`. Maximum integer order `p = 205`."
      },
      {
        id: "ds-s23-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · 2D Row-Major vs Column-Major Equivalence",
        syllabusTopic: "2D Array Indexing Formulas",
        question: "A `10 x 20` matrix `A` (`indices 0..9, 0..19`, base `1000`, `4` bytes/element) is stored in **Column-Major** order. At what byte address is `A[3][4]`?",
        options: [
          "`1000 + 4 * (3 * 20 + 4) = 1256`",
          "`1000 + 4 * (4 * 10 + 3) = 1172`",
          "`1000 + 4 * (4 * 20 + 3) = 1332`",
          "`1000 + 4 * (3 * 10 + 4) = 1136`"
        ],
        answer: 1,
        explanation: "Column-major scans `4` complete columns of `10` rows each (`4 * 10 = 40`), plus row offset `3` = element index `43`: `1000 + 4 * 43 = 1172`."
      },
      {
        id: "ds-s23-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Single Source Topological / BFS Component Count",
        syllabusTopic: "Graph Connected Components",
        question: "An undirected graph on `9` vertices `{0..8}` has edges `(0,1), (1,2), (2,0), (3,4), (5,6), (6,7), (5,7)`. How many **connected components** does it have (`counting isolated vertices`)?",
        answer: 4,
        explanation: "Components: `{0,1,2}`, `{3,4}`, `{5,6,7}`, and isolated vertex `{8}` -> exact `4` connected components."
      },
      {
        id: "ds-s23-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Heapify Insertions From Scratch vs Floyd",
        syllabusTopic: "Min-Heap Build Comparison",
        question: "Build a **Max-Heap** by inserting `{10, 20, 30, 40, 50}` **one by one** (top-down bubble-up into an initially empty heap). How many **swaps** occur across all `5` insertions?",
        answer: 6,
        explanation: "Swaps per insert (`1`-indexed): `10` (`0`); `20` swaps with `10` (`1`); `30` swaps with `20` (`1`); `40` at idx `4` swaps with `10` then `30` (`2`); `50` at idx `5` swaps with `30` then `40` (`2`). Total swaps = `0 + 1 + 1 + 2 + 2 = 6`."
      },
      {
        id: "ds-s23-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Binary Tree Height Balance Criterion",
        syllabusTopic: "AVL Balance Factor Definition",
        question: "At a node `u` in an AVL tree, let `h_L` and `h_R` be the heights of left and right subtrees (`empty subtree height = -1`). What defines a valid **AVL node**?",
        options: [
          "`h_L == h_R` always",
          "`|h_L - h_R| <= 1`",
          "`|h_L - h_R| <= 2`",
          "`h_L >= h_R`"
        ],
        answer: 1,
        explanation: "AVL balance invariant enforces `balance_factor(u) = h_L - h_R in {-1, 0, +1}` for every node."
      },
      {
        id: "ds-s23-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Polynomial Representation Addition Operations",
        syllabusTopic: "Sparse Polynomials Linked Lists",
        question: "Sparse univariate polynomials `P(x) = 5x^9 + 3x^5 - 2x + 4` (`4` terms) and `Q(x) = -5x^9 + 7x^5 + 6x^2 + 1` (`4` terms) are added into `R(x) = P(x) + Q(x)`. How many **non-zero terms** remain in `R(x)`?",
        answer: 4,
        explanation: "`x^9` terms cancel (`5 - 5 = 0`!). Remaining non-zero terms: `10x^5 + 6x^2 - 2x + 5` -> `4` terms."
      },
      {
        id: "ds-s23-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack-Sorted Permutations Catalan Count",
        syllabusTopic: "Catalan Stack Sequences",
        question: "Given `5` distinct items `{1, 2, 3, 4, 5}` arriving in sequence, how many **distinct output permutations** can be produced using a single stack?",
        answer: 42,
        explanation: "Stack-sortable / realizable permutations of length `n` equal Catalan number `C_n`. For `n = 5`: `C_5 = C(10, 5) / 6 = 252 / 6 = 42`."
      },
      {
        id: "ds-s23-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue via Sorted vs Heap",
        syllabusTopic: "Time Complexity Tradeoffs",
        question: "Suppose an application performs `N` `Insert` operations and ONLY `1` `Find-Max` at the end. Which structure performs best (`without sorting`)?",
        options: [
          "Sorted array (`O(N^2)` total)",
          "Unsorted array tracking running max (`O(N)` total inserts + `O(1)` Find-Max!)",
          "Balanced BST (`O(N log N)` total)",
          "Max-Heap (`O(N log N)` worst-case inserts)"
        ],
        answer: 1,
        explanation: "With only `Insert`s and a single `Find-Max` (no `Delete-Max`), an unsorted list/array maintaining a max pointer takes `O(1)` per insert = `O(N)` total."
      },
      {
        id: "ds-s23-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Deque Operations Trace",
        syllabusTopic: "Double-Ended Queue (Deque)",
        question: "Perform on an initially empty Deque: `push_back(5)`, `push_front(3)`, `push_back(8)`, `push_front(1)`, `pop_back()`, `push_front(9)`, `pop_front()`. What integer equals `front_element * 10 + back_element`?",
        answer: 15,
        explanation: "Trace Deque: `[5] -> [3,5] -> [3,5,8] -> [1,3,5,8]` -> `pop_back`: `[1,3,5]` -> `push_front(9)`: `[9,1,3,5]` -> `pop_front`: `[1,3,5]`. Front = `1`, back = `5`. Output `1 * 10 + 5 = 15`."
      },
      {
        id: "ds-s23-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Expression Tree Leaf vs Operator Count",
        syllabusTopic: "Expression Trees",
        question: "A binary expression tree represents an expression with `9` operand leaves and only binary arithmetic operators (`+, -, *, /`). How many **operator internal nodes** does the tree have?",
        answer: 8,
        explanation: "Every binary operator node has degree `2`, forming a full binary tree where internal operator count `I = L - 1 = 9 - 1 = 8`."
      },
      {
        id: "ds-s23-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree & Graph Traversal Truths MSQ",
        syllabusTopic: "BFS, DFS & Tree Orders",
        question: "Which traversal properties are **TRUE**? (Choose ALL that apply)",
        options: [
          "The **Inorder** traversal of ANY valid Binary Search Tree yields keys in non-decreasing sorted order.",
          "BFS on an unweighted graph finds shortest-path distances (by edge count) from the source.",
          "For a binary tree with all distinct keys and `N >= 2`, the **same node** can appear as BOTH first in Preorder and last in Postorder (`root`).",
          "Deleting from an AVL tree NEVER requires more than `1` rotation (`unlike insertion`? Caution: verify!)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) (`root` is ALWAYS first in Preorder and last in Postorder!) are true. (D) is backwards: **Insertion** requires at most `O(1)` rotation (`1` single or double rotation), whereas **Deletion** in an AVL tree can trigger up to `O(log N)` rotations propagating back to the root!"
      }
    ]
  },

  // =========================================================================
  // SET 24: Mixed All-Topics DS Practice IV
  // =========================================================================
  {
    setIndex: 23,
    title: "Set 24: Mixed All-Topics DS Practice IV (AVL, B-Trees, Hashing, Linked Lists, Heaps)",
    subtitle: "Full-syllabus GATE DS mix featuring AVL LR rotation structure, B-tree order splitting, hash load factor math, d-ary heap parent indices, postfix to infix & singly linked cycle start.",
    checklist: [
      "Linked list cycle start detection (Floyd's algorithm) & reversal invariants",
      "AVL LR/RL double rotation subtrees & Red-Black minimum/maximum node ratios",
      "d-ary heap child formulas, B-tree root splits & universal/double hashing",
    ],
    traps: [
      "In **d-ary heaps** (`0-indexed`), node `i` has parent `floor((i - 1) / d)` and children `d*i + 1` through `d*i + d` (`height ~ log_d N`: faster `Decrease-Key` `O(log_d N)`, slower `Extract-Min` `O(d log_d N)`!).",
      "In Floyd's cycle-entry algorithm, after `slow` and `fast` collide inside the cycle, resetting ONE pointer to `head` and advancing BOTH by `1` step meets strictly at the **cycle entry node**!",
    ],
    questions: [
      {
        id: "ds-s24-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · d-ary Heap Children Indices",
        syllabusTopic: "Generalized d-ary Heaps",
        question: "In a `0`-indexed **`4`-ary Max-Heap**, node at index `i = 3` has `4` children. What is the index of its **last (4th) child**?",
        answer: 16,
        explanation: "For 0-indexed `d`-ary heap, children of `i` sit at `d*i + 1 .. d*i + d`. Here `4 * 3 + 4 = 16`."
      },
      {
        id: "ds-s24-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Stock Span Stack Totals",
        syllabusTopic: "Monotonic Stack Span Problem",
        question: "Stock prices over `5` days are `[100, 80, 60, 70, 90]`. Day `i`'s span is the number of consecutive days up to day `i` (`inclusive`) with price `<= price[i]`. Compute the **SUM** of all `5` daily spans.",
        answer: 9,
        explanation: "Spans: day 0 (`100`) -> `1`; day 1 (`80`) -> `1`; day 2 (`60`) -> `1`; day 3 (`70 >= 60`) -> `2`; day 4 (`90 >= 70,60,80`) -> `4`. Total sum `1 + 1 + 1 + 2 + 4 = 9`."
      },
      {
        id: "ds-s24-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL LR Rotation New Root & Children",
        syllabusTopic: "AVL Double Rotations",
        question: "Suppose node `Z = 30` has left child `X = 10` (`BF(Z) = +2`), and `X` has right child `Y = 20` (`subtrees A, B, C, D` where `Y` has children `B, C`). Performing an **LR rotation** at `Z` leaves which inorder triple `(left_child, root, right_child)` at the top?",
        options: [
          "`(X=10, Z=30, Y=20)`",
          "`(X=10, Y=20, Z=30)` with `B` attached as right child of `X` and `C` as left child of `Z`",
          "`(Y=20, X=10, Z=30)`",
          "`(Z=30, Y=20, X=10)`"
        ],
        answer: 1,
        explanation: "LR rotation first rotates left on `(X, Y)`, then rotates right on `(Z, Y)`: `Y = 20` rises to the top with `X = 10` on its left (`taking B`) and `Z = 30` on its right (`taking C`)."
      },
      {
        id: "ds-s24-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Maximum Nodes in Complete Binary Tree Height h",
        syllabusTopic: "Binary Tree Node Bounds",
        question: "What is the **MAXIMUM** number of nodes in a binary tree of `height = 6` (`root at height 0`), minus the **MINIMUM** number of nodes in a binary tree of `height = 6`?",
        answer: 120,
        explanation: "Max nodes (perfect tree) = `2^(6+1) - 1 = 127`. Min nodes (skewed chain) = `6 + 1 = 7`. Difference `127 - 7 = 120`."
      },
      {
        id: "ds-s24-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Table Deletion Tombstone vs Shift",
        syllabusTopic: "Linear Probing Insert After Delete",
        question: "In a `7`-slot linear-probing hash table (`h(k) = k mod 7`): slots `[0, 1, 2, 3]` hold `[14, 15, 22, 8]` (note `8 mod 7 = 1`, `22 mod 7 = 1`). Key `15` at slot `1` is deleted and replaced with a **TOMBSTONE (`DELETED`)** marker (`not empty`). Next, key `29` (`29 mod 7 = 1`) is **SEARCHED**, then **INSERTED**. How many total slots are inspected during `Search(29)` before finding `NULL` at slot `4` (`count 1..6`)?",
        answer: 4,
        explanation: "`Search(29)` starts at slot `1` (`TOMBSTONE` -> must keep probing!), probes slot `2` (`22`), slot `3` (`8`), and stops at empty slot `4` (`4` slot checks). Inserting `29` can then overwrite the tombstone at slot `1`."
      },
      {
        id: "ds-s24-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack vs Queue in BFS/DFS",
        syllabusTopic: "Graph Traversals Data Structures",
        question: "Which pairing of graph traversal and auxiliary frontier data structure is **STANDARD**?",
        options: [
          "BFS uses LIFO Stack; DFS uses FIFO Queue",
          "BFS uses **FIFO Queue**; DFS uses **LIFO Stack** (explicit or call stack)",
          "Both BFS and DFS use Min-Heaps",
          "BFS uses Priority Queue; DFS uses Circular Queue"
        ],
        answer: 1,
        explanation: "BFS explores level-by-level via a FIFO Queue; DFS explores depth-first via a LIFO Stack (`Dijkstra/Prim use Priority Queues`)."
      },
      {
        id: "ds-s24-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST From Postorder Reconstruction",
        syllabusTopic: "BST Postorder Root & Children",
        question: "The postorder traversal of a BST is `[10, 25, 20, 40, 55, 50, 30]`. What is `left_child(30) + right_child(30)` (`sum of root's immediate children`)?",
        answer: 70,
        explanation: "Root is last element `30`. Left subtree keys `< 30`: `[10, 25, 20]` -> root `20`. Right subtree keys `> 30`: `[40, 55, 50]` -> root `50`. Sum `20 + 50 = 70`."
      },
      {
        id: "ds-s24-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Upper Triangular Row-Major",
        syllabusTopic: "Packed Matrix Indexing",
        question: "An `n x n` (`n = 5`, 0-indexed `0..4`) upper-triangular matrix `U` (`U[i][j] = 0` for `i > j`) packs non-zero elements row-major into `B[0..14]`. At what 0-based index in `B` is **`U[2][3]`** stored?",
        answer: 10,
        explanation: "Row `0` has `5` entries (`0..4`). Row `1` has `4` entries (`5..8`). Row `2` starts at index `9` with `U[2][2]` at `9` and `U[2][3]` at `10`."
      },
      {
        id: "ds-s24-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Black Height Bounds MSQ",
        syllabusTopic: "Red-Black Tree Invariants",
        question: "Let a Red-Black Tree have **black-height `bh = 3`** (`number of black nodes from root to NIL leaves, excluding root or counting NIL` — use standard CLRS: `bh(root) = 3` edges/non-root black nodes down to NIL leaves). Which statements hold? (Choose ALL that apply)",
        options: [
          "Minimum number of internal nodes in a Red-Black tree of black-height `bh` is `2^(bh) - 1` (`2^3 - 1 = 7`).",
          "Maximum possible height of an RB tree with `N` internal nodes is `2 * log2(N + 1)`.",
          "Red-Black trees do strictly MORE rotations per insert/delete in the worst case (`amortized/worst O(1) rotations`) than AVL trees on deletion.",
          "Deleting a RED leaf from a Red-Black tree never violates the black-height property (`0` rotations needed!)."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are exact CLRS theorems. (C) is false: RB deletion needs AT MOST `3` rotations (`O(1)` rotations!), whereas AVL deletion can need `Theta(log N)` rotations!"
      },
      {
        id: "ds-s24-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Min-Heap Decrease-Key + Extract",
        syllabusTopic: "Heap Decrease-Key Steps",
        question: "In 1-indexed Min-Heap `[2, 8, 5, 14, 10, 12, 9]`, call **`DecreaseKey(idx = 5, newVal = 1)`** (`changing 10 -> 1`). How many **swaps** occur to restore the heap, and what is `H[2]` afterward (`swaps * 10 + H[2]`)?",
        answer: 22,
        explanation: "Replacing `H[5] = 10` with `1`: swaps `H[5]` (`1`) with parent `H[2]` (`8`), then swaps `H[2]` (`1`) with parent `H[1]` (`2`). Total `2` swaps; final `H = [1, 2, 5, 14, 8, 12, 9]`, so `H[2] = 2`. Output `2 * 10 + 2 = 22`."
      },
      {
        id: "ds-s24-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Stack Queue Equivalence",
        syllabusTopic: "Implementing Stack via Queues",
        question: "Implementing ONE LIFO Stack using TWO FIFO Queues (`Q1, Q2`) makes either `Push` `O(1)` / `Pop` `O(N)` OR `Push` `O(N)` / `Pop` `O(1)`. What if you use ONLY **ONE Queue** (`cycling N-1 elements to the back on Push`)?",
        options: [
          "Impossible to simulate a stack with 1 queue",
          "Works cleanly! `Push(x)` enqueues `x` then dequeues/re-enqueues `N - 1` older elements (`O(N)` push, `O(1)` pop)",
          "Both `Push` and `Pop` become `O(1)`",
          "Reverses queue order only once"
        ],
        answer: 1,
        explanation: "Rotating the prior `k` elements behind the newly enqueued `x` places `x` at the front of the single queue (`O(N)` push, `O(1)` pop/top)."
      },
      {
        id: "ds-s24-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Maximum Nodes at Given Height",
        syllabusTopic: "Binary Tree Max Nodes",
        question: "What is the **MAXIMUM** number of nodes an AVL tree of `height = 4` (`root height 0`) can contain?",
        answer: 31,
        explanation: "A perfect binary tree satisfies `|bf| = 0 <= 1` at every node, so max AVL nodes equals max binary tree nodes: `2^(4 + 1) - 1 = 31`."
      },
      {
        id: "ds-s24-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Chaining Hash Expected Successful Search",
        syllabusTopic: "Hash Table Performance Formula",
        question: "Under Simple Uniform Hashing, `n = 200` keys are inserted into a chained hash table with `m = 50` slots (`alpha = 4`). Using the approximation `E[successful probes] = 1 + alpha / 2`, compute **`10 * E[successful probes]`**.",
        answer: 30,
        explanation: "With `alpha = 200 / 50 = 4`, `1 + alpha / 2 = 1 + 2 = 3`. Multiplying by `10` gives `30`."
      },
      {
        id: "ds-s24-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List Merge Sort Space",
        syllabusTopic: "Sorting Linked Lists",
        question: "Why is **Merge Sort** generally preferred over **QuickSort** for sorting a singly linked list of `N` nodes?",
        options: [
          "QuickSort cannot partition a linked list",
          "Merge Sort needs NO random access (`splits via fast/slow pointers` and merges nodes sequentially in `O(1)` extra pointers), guaranteeing `O(N log N)` worst-case time",
          "Merge Sort runs in `O(N)` on linked lists",
          "Linked lists lack pointers for QuickSort pivots"
        ],
        answer: 1,
        explanation: "Sequential access fits linked-list Merge Sort cleanly (`relinking next pointers without extra array allocation`) with guaranteed `O(N log N)` worst-case time."
      },
      {
        id: "ds-s24-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree Diameter Edge Count",
        syllabusTopic: "Binary Tree Longest Path",
        question: "Construct a binary tree by taking root `1`, left child `2` (a chain `2 -> 4 -> 6 -> 8` downward), and right child `3` (with left `5`, right `7`, and `7` having right `9`). What is the **diameter** (number of **edges** on the longest simple path between any two nodes)?",
        answer: 7,
        explanation: "Left branch `1 -> 2 -> 4 -> 6 -> 8` has `4` edges; right branch `1 -> 3 -> 7 -> 9` has `3` edges. Longest path from `8` through root `1` to `9` spans `4 + 3 = 7` edges."
      },
      {
        id: "ds-s24-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Splay/BST Search Comparisons Count",
        syllabusTopic: "BST Lookup Trace",
        question: "Keys `{25, 15, 40, 10, 20, 35, 50, 18}` are inserted sequentially into an empty unbalanced BST. How many **key comparisons** (`with equality/branch check counting 1 per visited node`) are made when searching for **`18`**?",
        answer: 4,
        explanation: "Path to `18`: `25` (`1: 18 < 25`) -> `15` (`2: 18 > 15`) -> `20` (`3: 18 < 20`) -> `18` (`4: 18 == 18`). Exact `4` node visits."
      },
      {
        id: "ds-s24-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Split Promotion Behavior",
        syllabusTopic: "B-Tree Insertion",
        question: "When inserting a key into a **full node** of a B-Tree (`say containing 2t - 1 keys`), what happens to the **median key**?",
        options: [
          "Deleted to make space",
          "Duplicated inside both left and right split nodes (`like B+ leaf splits`)",
          "Moves UP (**promoted** without remaining in either child) into the parent node, splitting remaining keys evenly into two `(t - 1)`-key nodes",
          "Moved down to a leaf"
        ],
        answer: 2,
        explanation: "In a standard **B-Tree**, splitting moves the middle key UP into the parent (NOT copied down, unlike **B+ Tree leaf splits** where the split key stays in the right leaf too!)."
      },
      {
        id: "ds-s24-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Bitwise Trie Max XOR Pair",
        syllabusTopic: "Binary Trie Application",
        question: "A 4-bit binary Trie stores `{3 (0011), 5 (0101), 10 (1010)}`. Querying `q = 12 (1100)` greedily picks the opposite bit at each level to maximize `q XOR x`. What is the **maximum XOR value** returned?",
        answer: 15,
        explanation: "Opposite bits of `1100` target `0011 = 3`. Since `3` is inside the Trie, `12 XOR 3 = 15` (`0b1111`)."
      },
      {
        id: "ds-s24-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack Prefix/Postfix Operator Push Count",
        syllabusTopic: "Infix to Postfix Stack Depth",
        question: "Convert `(A + B) * (C - D / E)` using Shunting-Yard. What is the **MAXIMUM number of operators/parentheses simultaneously held on the operator stack** at any point (`including '('`)?",
        answer: 4,
        explanation: "Scan trace: `(` pushes (`size 1`), `+` pushes (`2`), `)` pops `+` and `(` (`0`), `*` pushes (`1`), `(` pushes (`2`), `-` pushes (`3`), `/` pushes (`4`, stack holds `['*', '(', '-', '/']`). Peak stack height = `4`."
      },
      {
        id: "ds-s24-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Union-Find & Heap Optimization MSQ",
        syllabusTopic: "DS Optimization Synthesis",
        question: "Which statements about advanced data structure operations are **TRUE**? (Choose ALL that apply)",
        options: [
          "Combining **Union-by-Rank/Size** with **Path Compression** gives amortized `O(alpha(N))` per operation (`nearly O(1)` inverse Ackermann).",
          "Union by rank WITHOUT path compression still keeps tree height `<= floor(log2 N)` (`O(log N)` worst-case per Find!).",
          "A Min-Heap supports `Find-Min` in `O(1)` and `Delete-Min` in `O(log N)`.",
          "In a Binary Search Tree, finding the **K-th smallest** element without extra subtree-size augmentation takes `O(log N)` worst case."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard DS bounds. (D) is false: without storing `left_subtree_size` in nodes, finding the K-th smallest requires an inorder traversal visiting up to `Theta(K) = O(N)` nodes."
      }
    ]
  },

  // =========================================================================
  // SET 25: Mixed All-Topics DS Practice V
  // =========================================================================
  {
    setIndex: 24,
    title: "Set 25: Mixed All-Topics DS Practice V (Trees, Graphs, Hashing, Arrays, Priority Queues)",
    subtitle: "Full-syllabus GATE DS mix covering BST-from-array height, Fenwick tree parent jumps, circular queue capacity vs wrap, postfix parenthesization, and open-addressing probe lengths.",
    checklist: [
      "Linked lists, circular buffers & doubly-ended queue operations",
      "Binary trees, Catalan symmetries, BSTs, AVL balances & B-tree keys",
      "Min/Max heap swaps, hashing collisions, adjacency representations & DSU",
    ],
    traps: [
      "Given ONLY **Preorder + Inorder**, reconstructing a tree splits Inorder at the root in `O(N)` naive (`O(N^2)` worst case) or `O(1)` using a hash map (`O(N)` total time!).",
      "In a **symmetric matrix** stored compactly (`1D`), `A[i][j] == A[j][i]` — if `(i < j)` when stored lower-triangularly, simply swap `i` and `j` before indexing!",
    ],
    questions: [
      {
        id: "ds-s25-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Binary Tree Degree-1 Nodes Formula",
        syllabusTopic: "Tree Degree Counting",
        question: "A binary tree has `45` total nodes, of which `16` are leaves (`degree 0` children) and `15` have strictly `2` children. How many nodes have **EXACTLY `1` child**?",
        answer: 14,
        explanation: "In any binary tree `N_0 = N_2 + 1` (`16 = 15 + 1`). Remaining nodes = `45 - 16 - 15 = 14` degree-1 nodes."
      },
      {
        id: "ds-s25-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked List Reversal Pointers",
        syllabusTopic: "Linked Lists Operations",
        question: "A circular doubly linked list with sentinel dummy head has `8` data nodes (`9` nodes total including sentinel). How many `next` and `prev` pointers are non-NULL in the entire list (`each node has 2 pointers`)?",
        answer: 18,
        explanation: "Every single node in a circular doubly linked list (`9` nodes) has BOTH `next` and `prev` pointing to valid nodes (`0` NULL pointers), giving `9 * 2 = 18` non-NULL pointers."
      },
      {
        id: "ds-s25-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Parenthesization & Precedence",
        syllabusTopic: "Expression Parsing",
        question: "Which infix expression translates to the postfix string `A B C + * D E / -`?",
        options: [
          "`A * B + C - D / E`",
          "`A * (B + C) - D / E`",
          "`(A * B + C) - D / E`",
          "`A * (B + C - D) / E`"
        ],
        answer: 1,
        explanation: "`B C +` -> `(B + C)`, multiplied by `A` -> `A * (B + C)`, then subtracts `(D / E)` -> `A * (B + C) - D / E`."
      },
      {
        id: "ds-s25-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Queue Reversal + Stack Simulation",
        syllabusTopic: "Queue & Stack Interplay",
        question: "Initially queue `Q` has `[10, 20, 30, 40, 50]` (`front = 10`). Execute: `S.push(Q.deq())` `3` times, then `Q.enq(S.pop())` `2` times, then `Q.deq()`. What integer is at `Q.front()` + `S.top()`?",
        answer: 60,
        explanation: "After `3` `S.push(Q.deq())`: `Q=[40,50]`, `S=[10,20,30]` (`top=30`). After `2` `Q.enq(S.pop())`: pops `30, 20`, leaving `Q=[40,50,30,20]` and `S=[10]` (`top=10`). Then `Q.deq()` removes `40`, leaving `Q.front() = 50`. Sum `50 + 10 = 60`."
      },
      {
        id: "ds-s25-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Max-Heap Delete Arbitrary Node",
        syllabusTopic: "Heap Arbitrary Deletion",
        question: "In 1-indexed Max-Heap `[90, 70, 80, 30, 50, 60, 40]`, delete index `4` (`value 30`) by replacing `H[4]` with the last leaf `H[7] = 40`, shrinking size to `6`, and restoring heap order (`sift-up or sift-down`). What is `H[2] + H[4]` afterward?",
        answer: 110,
        explanation: "Replace `H[4]` (`30`) with `40` -> `[90, 70, 80, 40, 50, 60]`. Check parent `H[2] = 70 > 40` (no sift-up needed) and `H[4]` has no children left (`2*4 = 8 > 6`). So `H[2] = 70`, `H[4] = 40`. Sum `70 + 40 = 110`."
      },
      {
        id: "ds-s25-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Graph Representation Adjacency Degree Query",
        syllabusTopic: "Adjacency Matrix vs Adjacency List",
        question: "Testing whether a specific edge `(u, v)` exists in an undirected graph `G(V, E)` takes worst-case time:",
        options: [
          "`O(deg(u))` in Adjacency Matrix and `O(1)` in Adjacency List",
          "`O(1)` in Adjacency Matrix and `O(min(deg(u), deg(v)))` (`or O(deg(u))`) in Adjacency List",
          "`O(V)` in both representations",
          "`O(E)` in Adjacency Matrix"
        ],
        answer: 1,
        explanation: "Adjacency matrix checks `M[u][v]` directly in `O(1)`; an unsorted adjacency list scans `u`'s neighbors in `O(deg(u))`."
      },
      {
        id: "ds-s25-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Post-Delete Rebalance",
        syllabusTopic: "AVL Balance Verification",
        question: "Keys `{20, 10, 30, 5, 15, 40, 2}` form a valid AVL tree (`root 20: left 10 -> [5->[2], 15]; right 30 -> [null, 40]`). Now **delete `40`**. What becomes the **new root** after AVL rebalancing?",
        answer: 10,
        explanation: "Deleting `40` leaves `30` as a leaf (`height 0`), so right subtree of `20` drops to height `1`, while left subtree `10` has height `2` (`2 -> 5 -> 10` = `3` levels, BF at `20` = `+2`). Child `10` has `BF(10) = h(5)-h(15) = 1 - 0 = +1` (same sign -> single **LL right-rotation** at `20`!). Node `10` becomes the new root!"
      },
      {
        id: "ds-s25-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Circular Wraparound",
        syllabusTopic: "Hash Table Wraparound",
        question: "Hash table of size `8` (`0..7`) uses `h(k) = k mod 8` with linear probing. Currently slots `0, 1, 6, 7` are occupied (`slots 2..5 empty`). Insert `22` (`22 mod 8 = 6`), then `30` (`30 mod 8 = 6`). Compute the **sum of slot indices** assigned to `22` and `30`.",
        answer: 5,
        explanation: "`22` (`mod 8 = 6`) probes `6` (full), `7` (full), `0` (full), `1` (full) -> lands at slot `2`. Next `30` (`mod 8 = 6`) probes `6, 7, 0, 1, 2` -> lands at slot `3`. Sum `2 + 3 = 5`."
      },
      {
        id: "ds-s25-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue / Sorting Equivalences",
        syllabusTopic: "Heap & BST Sorting",
        question: "Which sorting claims using Data Structures are **TRUE** (`for N distinct elements`)? (Choose ALL that apply)",
        options: [
          "Inserting `N` elements into a **Min-Heap** then calling `Extract-Min` `N` times sorts in `O(N log N)` worst-case time (`HeapSort`).",
          "Inserting `N` elements into an **AVL tree** then printing its Inorder traversal sorts in `O(N log N)` worst-case time.",
          "Inserting `N` elements into an **unbalanced BST** then printing Inorder runs in `O(N log N)` **worst-case** time.",
          "Sorting `N` keys in an array takes `Omega(N log N)` comparisons in the comparison model."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) hold cleanly. (C) degrades to `Theta(N^2)` when input arrives already sorted or reverse-sorted!"
      },
      {
        id: "ds-s25-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Max Keys of Given Order & Height",
        syllabusTopic: "B-Tree Upper Bound",
        question: "In a B-tree of order `m = 4` (max `4` children, max `3` keys per node) with levels `0, 1` (`root level 0, leaves level 1`), what is the **MAXIMUM total number of keys** it can store?",
        answer: 15,
        explanation: "Max keys at level `0` (root): `3` keys and `4` leaf children. Each of the `4` leaves at level `1` holds max `3` keys. Total max keys = `3 + 4 * 3 = 15` (`4^(h+1) - 1 = 4^2 - 1 = 15`)."
      },
      {
        id: "ds-s25-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Symmetric Matrix Space Compression",
        syllabusTopic: "Packed Array Indexing",
        question: "An `N x N` symmetric matrix (`A[i][j] = A[j][i]`) needs only its diagonal and lower triangle stored in a 1D array. How many array slots are needed?",
        options: [
          "`N^2 / 2`",
          "`N * (N + 1) / 2`",
          "`N * (N - 1) / 2`",
          "`2 * N - 1`"
        ],
        answer: 1,
        explanation: "`1 + 2 + ... + N = N(N + 1) / 2` elements cover diagonal + strict lower triangle."
      },
      {
        id: "ds-s25-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Fenwick Tree (BIT) Parent Query",
        syllabusTopic: "Binary Indexed Tree Indexing",
        question: "In a 1-indexed Fenwick Tree (`BIT`), `query(i)` sums `BIT[i]` and jumps to `i - (i & -i)` repeatedly (`clearing lowest set bit`). How many `BIT[]` cells are added together to compute **`query(13)`** (`prefix sum 1..13`)?",
        answer: 3,
        explanation: "`13 = 0b1101` (`3` set bits!). Sequence: `13` (`+BIT[13]`) -> `12` (`+BIT[12]`) -> `8` (`+BIT[8]`) -> `0` (stop). Exact `3` cells (`popcount(13) = 3`)."
      },
      {
        id: "ds-s25-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DFS Discovery vs Finish Time Nested Check",
        syllabusTopic: "Parenthesis Theorem in DFS",
        question: "In DFS on a directed graph, vertex `u` has interval `(d[u], f[u]) = (2, 11)` and vertex `v` has `(d[v], f[v]) = (4, 9)`. Is `u` an ancestor of `v` in the DFS forest (`enter 1 for YES, 0 for NO`)?",
        answer: 1,
        explanation: "By the Parenthesis Theorem, `[d[v], f[v]] = [4, 9]` is completely nested inside `[d[u], f[u]] = [2, 11]`, proving `u` is a proper ancestor of `v` (`1`)."
      },
      {
        id: "ds-s25-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Linked Queue Sentinel Head/Tail",
        syllabusTopic: "Queue Pointer Operations",
        question: "In a queue implemented with a singly linked list (`front` pointing to oldest node, `rear` pointing to newest node), inserting at `rear` and deleting from `front` take:",
        options: [
          "`O(1)` enqueue and `O(N)` dequeue",
          "`O(N)` enqueue and `O(1)` dequeue",
          "`O(1)` enqueue and **`O(1)`** dequeue",
          "`O(log N)` for both"
        ],
        answer: 2,
        explanation: "Appending after `rear` (`rear->next = node; rear = node;`) and advancing `front = front->next;` are both `O(1)` (`opposite orientation would take O(N) to find prev(rear)`!)."
      },
      {
        id: "ds-s25-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree Right-View Node Count",
        syllabusTopic: "Level-Order Tree View",
        question: "Insert `{50, 30, 70, 20, 40, 60, 10}` into an empty BST. How many nodes appear in the **Right View** (last node at each depth `0, 1, 2, ...` from top to bottom)?",
        answer: 4,
        explanation: "Levels: depth 0 -> `[50]` (`last: 50`); depth 1 -> `[30, 70]` (`last: 70`); depth 2 -> `[20, 40, 60]` (`last: 60`); depth 3 -> `[10]` (`last: 10`). One node per level -> `4` nodes (`height + 1`)."
      },
      {
        id: "ds-s25-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Infix Evaluation With Operator Stack",
        syllabusTopic: "Expression Parsing Value",
        question: "Compute the exact integer value of `3 + 4 * 2 ^ 3 - 6 / 2` (`^ exponentiation highest, * / equal left-to-right, + - equal left-to-right`).",
        answer: 32,
        explanation: "`2 ^ 3 = 8`; `4 * 8 = 32`; `6 / 2 = 3`. Then left-to-right: `3 + 32 - 3 = 32`."
      },
      {
        id: "ds-s25-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Universal Hashing Guarantee",
        syllabusTopic: "Randomized Hashing",
        question: "What fundamental guarantee does choosing a hash function uniformly at random from a **Universal Hash Family `H`** (`P_{h in H}(h(x) = h(y)) <= 1/m`) provide?",
        options: [
          "Zero collisions guaranteed for all key sets",
          "Even against an adversarial input key set chosen BEFORE `h` is picked, expected collision probability per distinct pair is `<= 1/m` (`expected O(1 + alpha) lookup`)",
          "O(1) worst-case guaranteed without chaining",
          "Eliminates the need for prime table sizes"
        ],
        answer: 1,
        explanation: "Universal hashing randomizes the hash function at runtime so no fixed adversarial dataset can consistently cause `O(N)` worst-case collisions."
      },
      {
        id: "ds-s25-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Segment Tree Array Size Bound",
        syllabusTopic: "Segment Trees",
        question: "For an array of size `N = 10`, a complete binary **Segment Tree** builds over padding to next power of 2 (`16` leaves -> `2 * 16 - 1` nodes). How many nodes exist up to the last allocated leaf index in a `1`-indexed array (`or 2 * 16 - 1`)?",
        answer: 31,
        explanation: "Next power of 2 >= `10` is `16`. A binary tree with `16` leaves has `2 * 16 - 1 = 31` total nodes (upper bounded globally by `4 * N`)."
      },
      {
        id: "ds-s25-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Load Factor Minimum Slots",
        syllabusTopic: "Rehashing Threshold",
        question: "A dynamic open-addressed hash table maintains load factor strictly `<= 0.75` (`rehashes by doubling size m -> 2m whenever n / m > 0.75`). Starting at `m = 16`, how many items can exist **AT MOST** before the first rehash to `32` triggers?",
        answer: 12,
        explanation: "`12 / 16 = 0.75 <= 0.75`. Adding the `13`-th item gives `13 / 16 = 0.8125 > 0.75`, triggering rehash. Thus max before rehash = `12`."
      },
      {
        id: "ds-s25-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Disjoint Set Cycle Detection in Undirected Graph",
        syllabusTopic: "Union-Find Cycle Check",
        question: "You process undirected edges `(u, v)` sequentially with Union-Find (`DSU`). When does edge `(u, v)` prove that adding it creates a **cycle**?",
        options: [
          "Whenever `find(u) != find(v)`",
          "Whenever `find(u) == find(v)` (both endpoints already belong to the same connected component!)",
          "Whenever `rank[u] == rank[v]`",
          "Only when `u == v`"
        ],
        answer: 1,
        explanation: "If `find(u) == find(v)` before unioning, a path between `u` and `v` already exists, so edge `(u, v)` closes a cycle (foundation of Kruskal's MST)."
      }
    ]
  }
];
