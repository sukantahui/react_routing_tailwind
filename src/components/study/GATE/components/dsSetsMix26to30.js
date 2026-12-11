// GATE CSE Data Structures Question Sets: Sets 26 to 30 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const DS_SETS_26_TO_30 = [
  // =========================================================================
  // SET 26: Mixed All-Topics DS Practice VI
  // =========================================================================
  {
    setIndex: 25,
    title: "Set 26: Mixed All-Topics DS Practice VI (Trees, Heaps, Hashing, Linked Lists, Stacks)",
    subtitle: "Full-syllabus GATE DS mix covering skip/XOR lists, expression trees, double-ended queues, AVL RL rotations, B-tree order splitting, Max-Heap leaves, and double hashing cycles.",
    checklist: [
      "Sparse tri-diagonal arrays, singly/doubly linked lists & stack/deque invariants",
      "Binary tree height-to-leaves, BST uniqueness, AVL RL rotations & B-trees",
      "Heap array properties, open-addressing probe lengths & DFS ancestor rules",
    ],
    traps: [
      "In a 1-indexed binary heap of size `N`, ALL indices from `floor(N/2) + 1` to `N` (`ceil(N/2)` nodes!) are strictly **leaf nodes**!",
      "Deleting from a B+ tree leaf keeps internal routing separator keys valid even if a deleted leaf key stays as an internal guide (`only underflow triggers borrow/merge`)!",
    ],
    questions: [
      {
        id: "ds-s26-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Heap Leaves Count",
        syllabusTopic: "Heap Array Structural Bounds",
        question: "In a `1`-indexed binary Max-Heap holding `N = 63` elements (`indices 1..63`), how many elements are **leaves** (`nodes with zero children`)?",
        answer: 32,
        explanation: "Leaves sit at indices `floor(63/2) + 1 .. 63 = 32..63`: total `63 - 31 = 32` leaves (`ceil(N / 2)`)."
      },
      {
        id: "ds-s26-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Tridiagonal Matrix Compact Storage Index",
        syllabusTopic: "Packed Sparse Matrix Indexing",
        question: "An `8 x 8` tridiagonal matrix `T` (`non-zero iff |i - j| <= 1`, 0-indexed `0..7`) stores ONLY its main diagonal and immediate upper/lower subdiagonals row-by-row in a 1D array `B[0..21]`. At what 0-based index in `B` is **`T[5][4]`** stored?",
        answer: 14,
        explanation: "Row `0` has `2` elements (`0..1`: cols `0,1`). Rows `1, 2, 3, 4` have `3` elements each (`4 * 3 = 12` elements at `2..13`). Row `5` starts at `14` (`T[5][4]` is first non-zero in row `5` -> index `14`)."
      },
      {
        id: "ds-s26-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Evaluating Postfix With Right-Associative ^",
        syllabusTopic: "Postfix Arithmetic Rules",
        question: "What does the postfix expression `2 3 2 ^ ^ 10 -` evaluate to (`note: a b ^ means a^b`)?",
        options: [
          "`54` (`64 - 10`)",
          "`502` (`512 - 10`)",
          "`6`",
          "`-2`"
        ],
        answer: 1,
        explanation: "Stack pops `2` then `3` for `^`: computes `3 ^ 2 = 9`. Next pops `9` then `2` for `^`: computes `2 ^ 9 = 512`. Finally `512 - 10 = 502`."
      },
      {
        id: "ds-s26-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Double Stack in Single Array Overflow Check",
        syllabusTopic: "Two Stacks in One Array",
        question: "An array `A[0..19]` (`20` slots) stores Stack 1 growing upward from `0` (`initially top1 = -1`) and Stack 2 growing downward from `19` (`initially top2 = 20`). After `8` pushes to Stack 1 and `7` pushes to Stack 2 (`and 2 pops from Stack 1`), how many empty slots remain before overflow (`top1 + 1 == top2`)?",
        answer: 7,
        explanation: "Stack 1 holds `8 - 2 = 6` elements (`top1 = 5`). Stack 2 holds `7` elements (`top2 = 13`). Empty slots between them = `top2 - top1 - 1 = 13 - 5 - 1 = 7` slots."
      },
      {
        id: "ds-s26-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Preorder + Postorder Count of Ambiguous Trees",
        syllabusTopic: "Tree Reconstruction Count",
        question: "If a binary tree has Preorder `[A, B, C]` and Postorder `[C, B, A]` (`allowing degree-1 internal nodes`), how many **structurally distinct binary trees** share BOTH traversals?",
        answer: 4,
        explanation: "`A` is root (`1` single subtree `[B, C]` which could be LEFT or RIGHT of `A`: `2` choices). Inside `[B, C]`, `B` is parent of leaf `C`, which again could be LEFT or RIGHT of `B` (`2` choices). Total `2 * 2 = 4` trees."
      },
      {
        id: "ds-s26-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Valid B-Tree Root Minimum Children",
        syllabusTopic: "B-Tree Definition",
        question: "For a non-empty B-Tree of order `m = 7` (`max 7 children per node`) with at least `2` levels, what is the **MINIMUM** number of children the **ROOT** node may have?",
        options: [
          "`1`",
          "`2`",
          "`4` (`ceil(7/2)`)",
          "`7`"
        ],
        answer: 1,
        explanation: "Unlike non-root internal nodes (which require `>= ceil(m/2)` children), the B-tree root only needs at least **`2`** children whenever it is not a leaf."
      },
      {
        id: "ds-s26-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST K-th Largest Key Lookup",
        syllabusTopic: "BST Order Statistics",
        question: "Keys `{35, 18, 52, 12, 24, 44, 65, 20, 30}` are stored in a BST. What is the **sum** of the `3`-rd smallest key and the `2`-nd largest key?",
        answer: 72,
        explanation: "Sorted order: `[12, 18, 20, 24, 30, 35, 44, 52, 65]`. 3rd smallest = `20`. 2nd largest = `52`. Sum `20 + 52 = 72`."
      },
      {
        id: "ds-s26-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Expected Unsuccessful Check (Small Table)",
        syllabusTopic: "Hash Probing Count",
        question: "Hash table of size `9` (`0..8`) uses `h(k) = k mod 9` with linear probing. Slots `2, 3, 4, 7` are currently occupied (`remaining 0, 1, 5, 6, 8 empty`). Key `k` is queried uniformly among residues `0..8` (`prob 1/9 each`). Compute **`9 * expected probes in unsuccessful search`** (`where hitting an empty slot immediately counts as 1 probe!`).",
        answer: 16,
        explanation: "Probes until hitting an empty slot from each home `0..8`: `0->1`, `1->1`, `2->4 (2,3,4,5)`, `3->3 (3,4,5)`, `4->2 (4,5)`, `5->1`, `6->1`, `7->2 (7,8)`, `8->1`. Sum `1 + 1 + 4 + 3 + 2 + 1 + 1 + 2 + 1 = 16`."
      },
      {
        id: "ds-s26-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue Variants MSQ",
        syllabusTopic: "Binary, Fibonacci & Binomial Heaps",
        question: "Which worst-case / amortized bounds for priority queues are **TRUE**? (Choose ALL that apply)",
        options: [
          "Binary Heap: `Find-Min` in `O(1)`, `Insert` in `O(log N)`, `Decrease-Key` in `O(log N)`.",
          "Binomial Heap: `Merge (Union)` of two heaps of total size `N` in `O(log N)` worst case.",
          "Fibonacci Heap: `Insert`, `Union`, and `Decrease-Key` all run in **`O(1)` amortized** time.",
          "Fibonacci Heap reduces `Extract-Min` to `O(1)` worst-case time."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are classic bounds. (D) is false: `Extract-Min` in a Fibonacci heap takes `O(log N)` amortized (and `O(N)` worst-case before cascading cuts)."
      },
      {
        id: "ds-s26-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DFS Parenthesis Forest Cross/Forward/Back Check",
        syllabusTopic: "Directed DFS Edge Classification",
        question: "In directed DFS, edge `(u, v)` connects two nodes with discovery/finish intervals: `u: (1, 10)`, `v: (3, 6)`. What edge type is `(u, v)` (`enter 1=Tree/Forward, 2=Back, 3=Cross`)?",
        answer: 1,
        explanation: "Because `[3, 6]` is nested strictly inside `[1, 10]`, `v` is a descendant of `u` discovered while `u` was active — so `(u, v)` is either a **Tree** edge or a **Forward** edge (`1`)."
      },
      {
        id: "ds-s26-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked Insert Before Given Pointer",
        syllabusTopic: "Doubly Linked List Symmetry",
        question: "Unlike a singly linked list, given ONLY a direct pointer `p` to an interior node in a **doubly linked list**, inserting a new node `X` **immediately BEFORE `p`** takes:",
        options: [
          "`Theta(N)` traversal from `head`",
          "`Theta(log N)`",
          "`O(1)` time (`via p->prev->next = X; ...`)",
          "Impossible without `head`"
        ],
        answer: 2,
        explanation: "A doubly linked list grants direct `O(1)` access to `p->prev`, allowing insertion both before AND after `p` in constant time."
      },
      {
        id: "ds-s26-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queue Capacity Full Detection",
        syllabusTopic: "Circular Buffer Capacity",
        question: "An array `Q[0..11]` (`12` slots) implements a circular queue using the standard `(rear + 1) % 12 == front` full-check (`leaving 1 sentinel slot empty`). Currently `front = 9` and `rear = 4`. How many **more** elements can be enqueued before `isFull()` becomes true?",
        answer: 3,
        explanation: "Occupied slots `9, 10, 11, 0, 1, 2, 3, 4` = `8` items. Maximum storable items with sentinel slot = `12 - 1 = 11`. Remaining capacity = `11 - 8 = 3` items (`rear` advances `4 -> 5 -> 6 -> 7`, leaving `8` as sentinel before `front=9`)."
      },
      {
        id: "ds-s26-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Max-Element Scan Position",
        syllabusTopic: "Heap Structure Constraints",
        question: "A 1-indexed binary **Min-Heap** has `20` distinct keys (`indices 1..20`). What is the **SMALLEST possible array index** (`1..20`) where the **maximum** key of the heap can sit?",
        answer: 11,
        explanation: "Every child in a Min-Heap is larger than its parent, so the global maximum can never have any child and must reside at a leaf. First leaf in a `20`-node heap is `floor(20 / 2) + 1 = 11`."
      },
      {
        id: "ds-s26-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · B+ Tree vs Hash Table Indexing Choice",
        syllabusTopic: "DBMS Index Data Structures",
        question: "For SQL range queries like `SELECT * FROM emp WHERE salary BETWEEN 50000 AND 90000;`, which index structure drastically outperforms Static Hashing?",
        options: [
          "Hash table with chaining",
          "**B+ Tree** (sorted linked leaves support sequential range scan)",
          "Min-Heap alone",
          "Unsorted Array"
        ],
        answer: 1,
        explanation: "Hashing scatters nearby keys across random buckets (unsuitable for range queries), while B+ trees preserve sorted key order along doubly-linked leaves."
      },
      {
        id: "ds-s26-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Insertion Balance Factor Shift",
        syllabusTopic: "AVL Height & Rotations",
        question: "An AVL tree stores keys `{20, 10, 30, 5, 25, 35, 22}`. What is the absolute balance factor `|h_L - h_R|` at root **`20`** (`height(empty) = -1`)?",
        answer: 1,
        explanation: "Left subtree `{10 -> {5}}` has height `1`. Right subtree `{30 -> {25 -> {22}, 35}}` has height `2`. Balance difference `|1 - 2| = 1`."
      },
      {
        id: "ds-s26-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Expression Tree Evaluation Trace",
        syllabusTopic: "Binary Expression Trees",
        question: "A binary expression tree has root `-`, left child `*` (with children `3` and `+` -> `(2, 5)`), and right child `/` (with children `24` and `4`). What integer value does the tree evaluate to?",
        answer: 15,
        explanation: "Left subtree: `3 * (2 + 5) = 3 * 7 = 21`. Right subtree: `24 / 4 = 6`. Root: `21 - 6 = 15`."
      },
      {
        id: "ds-s26-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Disjoint Set Reverse Compression",
        syllabusTopic: "DSU Path Compression",
        question: "After calling `Find(x)` with **Path Compression** on a DSU chain `x -> p1 -> p2 -> p3 -> root`, what happens to nodes along that path?",
        options: [
          "Only `x`'s parent changes to `root`",
          "Every node visited along the path (`x, p1, p2, p3`) has its `parent` pointer updated directly to **`root`**",
          "Tree height doubles",
          "All leaves in the entire set are detached"
        ],
        answer: 1,
        explanation: "Path compression flattens every intermediate node visited during recursive `Find` so they all point straight to `root`."
      },
      {
        id: "ds-s26-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Prefix Frequency Sum",
        syllabusTopic: "Trie Data Structure",
        question: "Insert words `{\"app\", \"apple\", \"apt\", \"bat\", \"ball\"}` into a compressed prefix count Trie where each node stores `count` = number of words sharing that prefix. What is the **sum** of `count` across the `2` root children (`node['a']` and `node['b']`)?",
        answer: 5,
        explanation: "`node['a']` tracks `{\"app\", \"apple\", \"apt\"}` (`count = 3`). `node['b']` tracks `{\"bat\", \"ball\"}` (`count = 2`). Sum `3 + 2 = 5` (partitions total dictionary words)."
      },
      {
        id: "ds-s26-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack Balanced Expression Max Nesting Depth",
        syllabusTopic: "Stack Parentheses Nesting",
        question: "Scan the bracket string `\"({[()]()}){[()]}\"` left-to-right using a stack. What is the **MAXIMUM stack size** reached during the scan?",
        answer: 4,
        explanation: "Peak occurs inside `\"({[()]}\"` at `'('`: `['(', '{', '[', '(']` = `4` open delimiters (`after ')' pops to 3`, `']' -> 2`, `'('` -> 3, `')'` -> 2, `'}'` -> 1, `')'` -> 0, etc.). Max size = `4`."
      },
      {
        id: "ds-s26-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Adjacency List Traversal Complexity",
        syllabusTopic: "Graph Traversals Complexity",
        question: "Running BFS or DFS over ALL connected components of a graph `G = (V, E)` represented via **Adjacency List** vs **Adjacency Matrix** takes time:",
        options: [
          "`Theta(V + E)` for Adjacency List; `Theta(V^2)` for Adjacency Matrix",
          "`Theta(V * E)` for Adjacency List; `Theta(V + E)` for Adjacency Matrix",
          "`Theta(V^2)` for both",
          "`Theta(E log V)` for Adjacency List"
        ],
        answer: 0,
        explanation: "Adjacency list scans each vertex once and each incident edge once (`Theta(V + E)`). Adjacency matrix scans an entire row of length `V` for every visited vertex (`Theta(V^2)`)."
      }
    ]
  },

  // =========================================================================
  // SET 27: Mixed All-Topics DS Practice VII
  // =========================================================================
  {
    setIndex: 26,
    title: "Set 27: Mixed All-Topics DS Practice VII (Stacks, BSTs, Hashing, Graphs, Heaps)",
    subtitle: "Full-syllabus GATE DS mix covering BST deletion successor, AVL double rotation, heap merge cost, circular linked middle element, postfix stack size & open-address clustering.",
    checklist: [
      "Sparse arrays, linked-list palindrome/middle & circular queues",
      "Stack parenthesis validity, BST inorder predecessor/successor & AVL heights",
      "Heapify comparisons, hashing load factors & graph BFS/DFS trees",
    ],
    traps: [
      "Reversing only the second half of a linked list found via fast/slow pointers checks palindromes in **`O(N)` time and `O(1)` extra space**!",
      "In a **BST**, inserting keys `sorted ascending` (`1, 2, ..., N`) produces a right-skewed chain of height `N - 1` (`Theta(N)` search!), whereas balanced insertion yields `Theta(log N)`.",
    ],
    questions: [
      {
        id: "ds-s27-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Binary Tree Minimum Height From Nodes",
        syllabusTopic: "Binary Tree Height Bounds",
        question: "What is the **MINIMUM possible height** (`number of edges on root-to-deepest-leaf path`) of a binary tree containing `50` nodes?",
        answer: 5,
        explanation: "Height `h` accommodates up to `2^(h+1) - 1` nodes: `h = 4 -> 31 < 50`, `h = 5 -> 63 >= 50`. Minimum height = `floor(log2 50) = 5`."
      },
      {
        id: "ds-s27-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Construction Comparison Count",
        syllabusTopic: "BST Insertion Complexity",
        question: "Insert `{10, 20, 30, 5, 15, 25}` sequentially into an empty BST. Compute the **sum of depths (`root depth = 0`)** of all `6` nodes.",
        answer: 9,
        explanation: "Depths: `10` (`0`), `5` (`1`), `20` (`1`), `15` (`2`), `30` (`2`), `25` (`3`). Sum = `0 + 1 + 1 + 2 + 2 + 3 = 9`."
      },
      {
        id: "ds-s27-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Detecting Loop & Intersection in Lists",
        syllabusTopic: "Singly Linked Lists Algorithms",
        question: "Given two Y-shaped singly linked lists of unknown lengths `L1` and `L2` merging into a shared tail before ending at `NULL`, how can you find their **first intersection node** in `O(L1 + L2)` time and `O(1)` extra space?",
        options: [
          "Sort both linked lists first",
          "Either compute `|L1 - L2|` and pre-advance the longer head, OR traverse `pA`/`pB` wrapping `NULL -> headB` and `NULL -> headA` until `pA == pB`!",
          "Use a hash set of all visited node pointers (`O(1)` space!)",
          "Impossible in `O(1)` extra space"
        ],
        answer: 1,
        explanation: "Wrapping two pointers across both lists aligns them after traversing `L1 + L2` nodes, guaranteeing they meet strictly at the merge node in `O(1)` extra memory (`option C uses O(L1) space`)."
      },
      {
        id: "ds-s27-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Build Worst-Case Comparisons",
        syllabusTopic: "Heapify Operations Count",
        question: "What is the **MAXIMUM number of element-to-element comparisons** needed during `Extract-Min()` on a 1-indexed binary Min-Heap of `31` nodes (`height = 4`, 2 children compared + child-vs-parent at each of the `4` down-levels)?",
        answer: 8,
        explanation: "At each of the `4` internal levels (`1 -> 2/3 -> ... -> leaf`), sifting down makes at most `2` comparisons (`between left and right child`, plus `smaller child vs parent`), totaling `2 * 4 = 8` comparisons."
      },
      {
        id: "ds-s27-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Deletion & Shift",
        syllabusTopic: "Backward Shift Deletion in Linear Probing",
        question: "A `10`-slot hash table (`h(k) = k mod 10`, linear probing, **no tombstones — uses backward shift/reinsert**) holds `{12 at 2, 22 at 3, 33 at 4, 42 at 5}` (note `33 mod 10 = 3`). If `22` at slot `3` is **DELETED**, which key moves into slot `3` to preserve search invariants?",
        answer: 33,
        explanation: "When `22` at slot `3` is removed, scanning rightward examines slot `4` (`33`, home slot `3`), which shifts backward into slot `3` (`followed by 42 shifting into slot 4`). Key `33` moves into slot `3`."
      },
      {
        id: "ds-s27-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Postfix Operator Precedence Stack",
        syllabusTopic: "Postfix vs Infix",
        question: "In standard left-to-right scanning of a **Postfix** expression, how many times do you need parentheses `()` to resolve precedence?",
        options: [
          "Same number as infix",
          "One pair per binary operator",
          "**Zero** (`postfix and prefix are completely parenthesis-free and unambiguous!`)",
          "Only when unary minus appears"
        ],
        answer: 2,
        explanation: "Postfix/prefix Polish notations encode operator binding strictly via operator placement, eliminating parentheses completely."
      },
      {
        id: "ds-s27-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Splitting Internal Keys Count",
        syllabusTopic: "B-Tree Splitting Mechanics",
        question: "A B-tree has minimum degree `t = 4` (every non-root node holds between `t - 1 = 3` and `2t - 1 = 7` keys). When a leaf holds `7` keys and a `8`-th key causes it to split, how many keys remain in the **LEFT** split leaf (`excluding promoted median`)?",
        answer: 3,
        explanation: "In standard CLRS B-tree splitting (`2t - 1 = 7` keys before inserting, or eager split before descending): splitting a full `7`-key node keeps `t - 1 = 3` keys in the left node, promotes the `4`-th key upward, and puts `t - 1 = 3` keys in the right node (`3 + 1 + 3 = 7`). (Or inserting 8th gives `3 + 1 + 4`: either way left node strictly gets `t - 1 = 3` keys!)."
      },
      {
        id: "ds-s27-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DFS Finish Time Ordering on DAG",
        syllabusTopic: "Topological Sort via DFS",
        question: "A 5-vertex DAG has directed edges `0->2, 1->2, 2->3, 2->4, 3->4`. Under standard DFS-based topological sort (ordering vertices in **DECREASING** order of DFS finish time `f[v]`), what is the **1-based position** (`1..5`) of vertex **`3`**?",
        answer: 4,
        explanation: "Every topological sort must place `{0, 1}` in positions `1..2`, vertex `2` at position `3`, vertex `3` at position `4`, and vertex `4` at position `5`."
      },
      {
        id: "ds-s27-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Arrays & Memory Structures MSQ",
        syllabusTopic: "Array / Linked Memory Layout",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Row-major storage (`C`) accesses sequential elements across a row `A[i][0], A[i][1], ...` with superior spatial cache locality compared to scanning down a column.",
          "An XOR linked list cannot be easily traversed in reverse unless you start at the tail pointer too.",
          "Deleting an arbitrary element from an unsorted array (if order need NOT be preserved) takes `O(1)` by swapping with the last element.",
          "A standard FIFO queue implemented cleanly with a circular array wastes 50% of slots (`only half full max`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are accurate DS facts. (D) is false: circular queue wastes at most `1` slot (or `0` slots with a `size` field)."
      },
      {
        id: "ds-s27-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Minimum Nodes Difference",
        syllabusTopic: "AVL Height Formula",
        question: "Compute `N(6) - N(4)`, where `N(h)` is the minimum number of nodes in an AVL tree of height `h` (`N(0) = 1, N(1) = 2`).",
        answer: 21,
        explanation: "`N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12, N(5)=20, N(6)=1+20+12 = 33`. Difference `N(6) - N(4) = 33 - 12 = 21`."
      },
      {
        id: "ds-s27-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing Expected Comparisons Birthday Bound",
        syllabusTopic: "Hashing Collisions Intuition",
        question: "Suppose you insert `n` random keys uniformly into `m` slots. By the Birthday Paradox threshold, the first hash collision becomes expected (`~50% probability`) as soon as `n` reaches roughly:",
        options: [
          "`m / 2`",
          "`O(sqrt(m))` (`specifically ~1.18 * sqrt(m)`)",
          "`log2(m)`",
          "`m`"
        ],
        answer: 1,
        explanation: "Collision probability crosses `50%` at `n ≈ sqrt(2 m ln 2) ≈ 1.18 sqrt(m)`."
      },
      {
        id: "ds-s27-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Complete Binary Tree Last Level Leaves",
        syllabusTopic: "Complete Binary Trees",
        question: "A complete binary tree has `42` total nodes (`1`-indexed `1..42`). How many **nodes lie at the deepest level** (`level 5`, indices `32..63`)?",
        answer: 11,
        explanation: "Levels `0..4` (`1 + 2 + 4 + 8 + 16 = 31` nodes) are completely filled (`indices 1..31`). Remaining nodes at level `5`: `42 - 31 = 11` nodes."
      },
      {
        id: "ds-s27-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Reverse First K Elements of Queue",
        syllabusTopic: "Queue & Stack Manipulation",
        question: "Queue `Q = [1, 2, 3, 4, 5, 6]` (`front = 1`) reverses its **first `k = 4` elements** using a temporary stack (`leaving trailing elements in relative order`, giving `[4, 3, 2, 1, 5, 6]`). How many total **`Q.enqueue()`** operations (into `Q`, excluding initial creation) occur?",
        answer: 6,
        explanation: "Standard algorithm: dequeue `k=4` into Stack, pop all `4` from Stack back into `Q` (`4` enqueues -> `[5, 6, 4, 3, 2, 1]`), then dequeue remaining `n - k = 2` items (`5, 6`) and re-enqueue them at back (`2` enqueues -> `[4, 3, 2, 1, 5, 6]`). Total `Q.enqueue()` calls = `4 + 2 = 6`."
      },
      {
        id: "ds-s27-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Union-Find Worst-Case Without Any Heuristic",
        syllabusTopic: "DSU Complexity Bounds",
        question: "What is the worst-case time per `Find(x)` operation in Union-Find if you use **NEITHER Union-by-Rank/Size NOR Path Compression**?",
        options: [
          "`O(1)`",
          "`O(log N)`",
          "`Theta(N)` (trees can degenerate into a skewed chain of length `N`)",
          "`O(alpha(N))`"
        ],
        answer: 2,
        explanation: "Naive `Union(a, b)` attaching arbitrarily can form a `N`-node linear path, causing `O(N)` per `Find`."
      },
      {
        id: "ds-s27-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Search Tree Valid Preorder Bound Check",
        syllabusTopic: "BST Insertion Path Bounds",
        question: "While searching key `K` in a BST, one visits node keys `[10, 40, 20, 35, 28, 32]`. What is the sum of the **valid lower bound and valid upper bound** (`open interval (lo, hi)`) remaining on `K` right AFTER inspecting `28` (before visiting `32`)?",
        answer: 63,
        explanation: "After `10` (`>10`), `40` (`10..40`), `20` (`20..40`), `35` (`20..35`), `28` (`28..35`, since next visited `32 > 28` goes right!). So `(lo, hi) = (28, 35)` -> `28 + 35 = 63`."
      },
      {
        id: "ds-s27-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Expression Conversion Postfix Operator Count",
        syllabusTopic: "Infix to Postfix",
        question: "In the postfix equivalent of `(A + B * C) - (D / E + F) * G`, what is the **1-based position** (`1..13`) of the subtraction operator `-`?",
        answer: 13,
        explanation: "`(A + B * C)` -> `A B C * +`. `(D / E + F) * G` -> `D E / F + G *`. Top-level `-` joins them at the very end: `A B C * + D E / F + G * -` (`13` tokens total -> `-` is at position `13`)."
      },
      {
        id: "ds-s27-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Linked List Splitting Time",
        syllabusTopic: "Linked List Operations",
        question: "Splitting an `N`-node circular singly linked list into two equal circular halves takes time:",
        options: [
          "`O(1)`",
          "`O(log N)`",
          "`Theta(N)` (using fast/slow pointers to locate midpoint and tail)",
          "`Theta(N^2)`"
        ],
        answer: 2,
        explanation: "Fast/slow traversal locates the middle node and tail in one `Theta(N)` pass before relinking two circular loops in `O(1)`."
      },
      {
        id: "ds-s27-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Open-Addressing Double Hashing Sequence",
        syllabusTopic: "Double Hashing Trace",
        question: "Hash table of size `m = 10` (`0..9`) uses `h_1(k) = k mod 10` and `h_2(k) = 3` (coprime to `10`!). Note `25 -> 5` (`occupied`), `35 -> ?` (`occupied` at `5, 8, 1`!). Insert `55` starting from `5`: probing `(5 + 3i) mod 10`, which **empty slot index (`0..9`)** does `55` occupy (`assuming 5, 8, 1, 4 are currently full`)?",
        answer: 7,
        explanation: "Probes: `i=0 -> 5` (full), `i=1 -> 8` (full), `i=2 -> (5+6)%10 = 1` (full), `i=3 -> (5+9)%10 = 4` (full), `i=4 -> (5+12)%10 = 7` (empty -> lands at `7`)."
      },
      {
        id: "ds-s27-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Inorder Successor Cost Sum",
        syllabusTopic: "Threaded vs Plain Binary Trees",
        question: "In an `8`-node perfect/complete BST (`keys 1..7`, balanced: root `4`, children `2, 6`, leaves `1, 3, 5, 7`), how many nodes have a **non-NULL inorder successor**?",
        answer: 6,
        explanation: "Every node EXCEPT the largest element (`key 7`) has an inorder successor -> `7 - 1 = 6` nodes (`for a 7-node BST`)."
      },
      {
        id: "ds-s27-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Segment Tree vs Fenwick Tree Scope",
        syllabusTopic: "Range Query Data Structures",
        question: "For an array of `N` elements with frequent point updates, which range query CANNOT be answered directly by a standard single Fenwick Tree (`BIT`, without tricking/decomposition) yet IS answered cleanly in `O(log N)` by a **Segment Tree**?",
        options: [
          "Prefix sum `sum(1..r)`",
          "Range sum `sum(l..r)`",
          "Arbitrary **Range Minimum Query (`min(l..r)`)** (since `min` lacks an inverse subtraction operator!)",
          "Single-element point update `A[i] += delta`"
        ],
        answer: 2,
        explanation: "Standard BIT relies on an invertible group operation (`prefix(r) - prefix(l - 1)` for `+` or `XOR`). Since `min` has no inverse, Segment Trees handle `O(log N)` arbitrary Range-Min queries cleanly."
      }
    ]
  },

  // =========================================================================
  // SET 28: Mixed All-Topics DS Practice VIII
  // =========================================================================
  {
    setIndex: 27,
    title: "Set 28: Mixed All-Topics DS Practice VIII (Graphs, Heaps, Trees, Hashing, Stacks)",
    subtitle: "Full-syllabus GATE DS mix covering heap merge steps, stack-only Min retrieval, DFS bridge/cut intuition, binary tree internal path length, B-tree order & RB-tree properties.",
    checklist: [
      "Min-Stack `O(1)` getMin design & two-queue stack costs",
      "Binary tree Internal Path Length (IPL) & leaf External Path Length (EPL)",
      "Min-Heap vs BST build, open addressing & graph degree/matrix bounds",
    ],
    traps: [
      "In ANY binary tree with `N` internal nodes, **External Path Length `E` and Internal Path Length `I`** obey `E = I + 2*N`!",
      "Getting `O(1)` worst-case `getMin()` in a Stack stores `(val, current_min)` pairs (or auxiliary min-stack / `2*val - min` encoded difference)!",
    ],
    questions: [
      {
        id: "ds-s28-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Internal vs External Path Length Identity",
        syllabusTopic: "Extended Binary Tree Path Lengths",
        question: "An extended binary tree (`each internal node has 2 children, external leaf squares represent NIL`) has `12` internal nodes and Internal Path Length `I = 28` (`sum of depths of all 12 internal nodes`). What is its **External Path Length `E`**?",
        answer: 52,
        explanation: "Fundamental tree identity: `E = I + 2N = 28 + 2(12) = 52`."
      },
      {
        id: "ds-s28-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Stack Trace Auxiliary Minimum",
        syllabusTopic: "Stack With O(1) getMin",
        question: "A Min-Stack (`supporting O(1) push, pop, getMin`) executes: `push(8), push(5), push(7), push(3), pop(), push(4), pop(), getMin(), pop(), getMin()`. Compute the **sum of the two returned `getMin()` values**.",
        answer: 10,
        explanation: "States: `[8](min 8) -> [8,5](min 5) -> [8,5,7](min 5) -> [8,5,7,3](min 3)` -> `pop` (`[8,5,7]`, min `5`) -> `push(4)` (`min 4`) -> `pop` (`[8,5,7]`, min `5`). 1st `getMin()` = `5`. Next `pop` removes `7` -> `[8,5]`. 2nd `getMin()` = `5`. Sum `5 + 5 = 10`."
      },
      {
        id: "ds-s28-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree From Preorder Alone?",
        syllabusTopic: "Tree Reconstruction Rules",
        question: "For which special type of binary tree does **Preorder traversal ALONE** (`WITHOUT Inorder or NULL markers`) suffice to reconstruct the unique tree?",
        options: [
          "Any complete binary tree with distinct keys",
          "Any **Binary Search Tree (`BST`)** with distinct keys",
          "Any AVL tree without keys",
          "Any full binary tree with distinct keys (`no BST ordering`)"
        ],
        answer: 1,
        explanation: "Because keys in a **BST** have known **Inorder** order (`sorted ascending!`), Preorder + sorted-Inorder reconstructs the exact unique BST (`whereas an unordered full tree needs Pre + Post`)."
      },
      {
        id: "ds-s28-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Build-Max-Heap Trace Index Query",
        syllabusTopic: "Bottom-Up Build-Max-Heap",
        question: "Convert `1`-indexed array `[0, 4, 1, 3, 2, 16, 9, 10]` (`items at 1..7`) into a **Max-Heap** via bottom-up `Build-Max-Heap` (`i = 3 down to 1`). What is **`H[1] + H[3]`** in the final Max-Heap?",
        answer: 26,
        explanation: "`i=3` (`3` vs `9, 10`) swaps `3` with `10` (`H[3]=10, H[7]=3`). `i=2` (`1` vs `2, 16`) swaps `1` with `16` (`H[2]=16, H[5]=1`). `i=1` (`4` vs `16, 10`) swaps `4` with `16` (`H[1]=16, H[2]=4 > 2, 1`). Thus `H[1] = 16` and `H[3] = 10`, summing to `26`."
      },
      {
        id: "ds-s28-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Order Sensitivity",
        syllabusTopic: "Hash Table Insertion Permutations",
        question: "Insert `{10, 20, 30}` into a `5`-slot hash table (`h(k) = k mod 5 = 0`, linear probing). All `3` keys collide at slot `0` and occupy slots `0, 1, 2`. Out of all `3! = 6` insertion permutations, how many leave **`30`** at index `2`?",
        answer: 2,
        explanation: "`30` lands at slot `2` iff `30` is inserted **LAST** (`after the other two fill slots 0 and 1`). Number of permutations ending in `30` = `2! = 2` (`(10, 20, 30)` and `(20, 10, 30)`)."
      },
      {
        id: "ds-s28-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Queue Wraparound Arithmetic",
        syllabusTopic: "Queue Indexing",
        question: "In an array of size `M` (`0..M-1`) storing a circular queue (`front` points to front element, `rear` points to last element, `count` items), how do you advance `rear` and `count` cleanly on `Enqueue`?",
        options: [
          "`rear = (rear + 1) % M; count++;`",
          "`rear = (rear - 1 + M) % M; count++;`",
          "`front = (front + 1) % M; count++;`",
          "`rear = rear + 1;`"
        ],
        answer: 0,
        explanation: "Clockwise insertion wraps modulo `M`: `rear = (rear + 1) % M`, incrementing `count`."
      },
      {
        id: "ds-s28-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked List Reversal Steps",
        syllabusTopic: "Linked List Operations",
        question: "In a circular linked list of `N = 10` nodes (`labeled 1..10`), every `k = 2`-nd remaining node is eliminated sequentially (`2, 4, 6, ...`). Which node label (`1..10`) is the **Josephus survivor**?",
        answer: 5,
        explanation: "Classic `k = 2` Josephus formula: write `N = 2^m + L` (`10 = 8 + 2 -> L = 2`). Survivor = `2L + 1 = 2(2) + 1 = 5`!"
      },
      {
        id: "ds-s28-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Maximum Height Upper Bound",
        syllabusTopic: "B-Tree Height Theorem",
        question: "A B-tree has minimum degree `t = 3` (each non-root node has at least `3` children and `2` keys; root has at least `1` key) and holds `n = 100` keys total. What is the **MAXIMUM possible height `h`** (`root level 0`, satisfying `n >= 2*t^h - 1`)?",
        answer: 3,
        explanation: "Minimum keys at height `h`: `N_min(h) = 2 * t^h - 1`. With `t = 3`: `h=0 -> 1`, `h=1 -> 5`, `h=2 -> 17`, `h=3 -> 53 <= 100`, `h=4 -> 161 > 100`. Max integer height `h = 3`."
      },
      {
        id: "ds-s28-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie vs Hash Table Tradeoffs MSQ",
        syllabusTopic: "Strings Data Structures",
        question: "Which advantages does a **Trie (Prefix Tree)** have over a standard **Hash Table** for string dictionaries (`average word length L, N words`)? (Choose ALL that apply)",
        options: [
          "Worst-case lookup time is strictly `O(L)` without any hash collisions.",
          "Supports lexicographically sorted iteration and fast **autocomplete / longest prefix** matching.",
          "Does not require resizing or rehashing the entire table as `N` grows.",
          "Always consumes strictly less memory than a chained hash table even for sparse long strings (`L = 1000`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are key Trie strengths. (D) is false: uncompacted Tries allocate `|Sigma|` pointer slots per character node, taking huge memory for long unshared strings."
      },
      {
        id: "ds-s28-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree Minimum Height vs Max Height Diff",
        syllabusTopic: "Full Binary Tree Levels",
        question: "A strictly full binary tree (`every internal node has 2 children`) has `17` nodes total. Compute **`max_possible_height - min_possible_height`** (`height in edges`).",
        answer: 4,
        explanation: "`17` nodes -> `8` internal + `9` leaves (`since 2*8 + 1 = 17`). Max height strict binary tree puts 1 internal + 1 leaf at each level down (`height = (17 - 1)/2 = 8`). Min height (`complete binary tree` on 17 nodes): `floor(log2 17) = 4`. Difference `8 - 4 = 4`."
      },
      {
        id: "ds-s28-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Insertion Recolor vs Rotate",
        syllabusTopic: "Red-Black Rebalancing Cases",
        question: "In CLRS Red-Black insertion, when a newly inserted RED node `z` has a RED parent AND a **RED uncle**, how is the red-red violation resolved?",
        options: [
          "Immediate left-right rotation at grandparent",
          "**Recoloring ONLY**: parent and uncle become BLACK, grandparent becomes RED, and violation check moves up to grandparent",
          "Delete `z` immediately",
          "Flip `z` to BLACK (`breaking black-height`)"
        ],
        answer: 1,
        explanation: "Case 1 (`RED uncle`): pure **recoloring** preserves black-height locally and pushes any potential violation two levels up (`O(log N)` recolors, while Case 2/3 rotations terminate immediately in `<= 2` rotations!)."
      },
      {
        id: "ds-s28-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Adjacency Matrix Trace Squared",
        syllabusTopic: "Adjacency Matrix Powers",
        question: "For the `4`-cycle undirected graph `0-1-2-3-0` with adjacency matrix `A`, what is the sum of ALL `4` diagonal entries `(A^2)_{0,0} + (A^2)_{1,1} + (A^2)_{2,2} + (A^2)_{3,3}` (`trace(A^2)`)?",
        answer: 8,
        explanation: "Diagonal `(A^2)_{i, i}` counts closed walks of length 2 from `i`, which equals `deg(i)`. Since each of the `4` vertices in `C_4` has degree `2`, `trace(A^2) = sum deg(i) = 2|E| = 8`."
      },
      {
        id: "ds-s28-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Deletion Exact Replacement Sum",
        syllabusTopic: "BST Delete 2-Child Node",
        question: "In the BST formed by inserting `{40, 20, 60, 10, 30, 50, 70, 25, 35}`, delete root `40` by replacing it with its **inorder predecessor** (`max of left subtree`). What is the sum of the new root key and `40`'s **inorder successor** (`which was NOT promoted`)?",
        answer: 85,
        explanation: "Inorder predecessor of `40` is `35` (`max of {10,20,25,30,35}`). Inorder successor of `40` is `50`. Sum `35 + 50 = 85`."
      },
      {
        id: "ds-s28-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Postfix Space Stack Overhead",
        syllabusTopic: "Evaluating Expressions",
        question: "When converting an `N`-token balanced Infix expression (`operands + operators + parens`) to Postfix via Shunting-Yard, what is the worst-case time complexity?",
        options: [
          "`O(N^2)`",
          "`O(N log N)`",
          "`Theta(N)` (each token enters and exits the operator stack at most once)",
          "`O(log N)`"
        ],
        answer: 2,
        explanation: "Shunting-Yard runs in `Theta(N)` amortized/total time because every operator/paren pushes and pops at most once."
      },
      {
        id: "ds-s28-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Heap Merge Two Sorted Arrays vs Binary Heap Union",
        syllabusTopic: "Merging Two Heaps",
        question: "Two disjoint binary Min-Heaps of sizes `N = 12` and `M = 13` (`total 25 elements`) are merged into one Min-Heap by concatenating their arrays and calling `Build-Min-Heap`. How many **non-leaf nodes** (`indices floor(25/2) down to 1`) run `siftDown` during `Build-Min-Heap`?",
        answer: 12,
        explanation: "`floor(25 / 2) = 12` internal nodes run `siftDown` (`in O(N + M) = O(25)` total time)."
      },
      {
        id: "ds-s28-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Load Factor Chaining vs Open Addressing",
        syllabusTopic: "Load Factor Constraints",
        question: "A hash table of `m = 20` slots stores `n = 15` keys using Open Addressing (`no external chains`). What is `100 * alpha` (load factor percentage)?",
        answer: 75,
        explanation: "`alpha = n / m = 15 / 20 = 0.75`. Multiplying by `100` gives `75`."
      },
      {
        id: "ds-s28-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · DFS vs BFS Cycle Detection Memory & Depth",
        syllabusTopic: "Traversal Space Complexity",
        question: "Consider traversing a complete balanced binary tree with `N = 1,048,575` (`height 19`). Compare peak working space of recursive **DFS** vs level-order **BFS Queue**:",
        options: [
          "DFS uses `Theta(N)` space; BFS uses `Theta(log N)` space",
          "DFS uses `Theta(log N)` (`~20` call frames); BFS uses **`Theta(N)`** (`last level holds ~524,288 nodes in Queue!`)",
          "Both use `Theta(1)` space",
          "Both use `Theta(log N)` space"
        ],
        answer: 1,
        explanation: "On balanced trees (`huge branching width, small height`), DFS stack depth is `O(log N)`, whereas BFS queue expands to `Theta(N / 2) = Theta(N)` at the bottom level!"
      },
      {
        id: "ds-s28-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Balance After Multiple Deletions Check",
        syllabusTopic: "AVL Minimum Nodes Check",
        question: "An AVL tree has `12` nodes. What is the **MAXIMUM possible height** (`in edges, root height 0`) it can have?",
        answer: 4,
        explanation: "Since minimum nodes for height `4` is `N(4) = 12`, and `N(5) = 20 > 12`, a `12`-node AVL tree can have height at most `4`."
      },
      {
        id: "ds-s28-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Triplet Non-Zero Density Threshold",
        syllabusTopic: "Sparse Matrix Storage Crossover",
        question: "A `10 x 10` matrix (`100` integers) is stored either densely (`100` ints) or as `(row, col, val)` triplets (`3` ints per non-zero plus `1` header triplet = `3k + 3` ints). What is the **MAXIMUM number of non-zero entries `k`** for which the sparse triplet representation uses strictly FEWER ints (`< 100`)?",
        answer: 32,
        explanation: "Require `3k + 3 < 100 <=> 3k <= 96 <=> k <= 32`."
      },
      {
        id: "ds-s28-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Disjoint-Set & Tree Concepts MSQ",
        syllabusTopic: "Data Structures Review MSQ",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Union-by-Rank keeps track of an upper bound on subtree height rather than scanning actual height on every union.",
          "In a complete binary tree (`1`-indexed), the left child of `i` is `2i` and right child is `2i + 1`.",
          "A Min-Heap's `Inorder` traversal always outputs all elements in sorted ascending order.",
          "Level-order traversal of a tree visits nodes in exact BFS discovery order from the root."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are exact facts. (C) is false: Min-Heap only constrains parent-vs-child (`NOT left < parent < right`), so its Inorder output is NOT sorted!"
      }
    ]
  },

  // =========================================================================
  // SET 29: Mixed All-Topics DS Practice IX
  // =========================================================================
  {
    setIndex: 28,
    title: "Set 29: Mixed All-Topics DS Practice IX (BST, AVL, B+, Heaps, Hashing, Linked Lists)",
    subtitle: "Full-syllabus GATE DS mix featuring AVL root updates, B+ leaf vs internal splitting, stack-based infix conversions, open addressing cycle length & circular queue shifts.",
    checklist: [
      "AVL insertions/deletions, B+ tree split promotions & BST bounds",
      "Binary heap swaps, kth order bounds & hashing prime table benefits",
      "Stack permutations, circular deque & linked list k-group reversal",
    ],
    traps: [
      "Reversing a linked list in groups of size `k` runs in **`O(N)` time and `O(1)` space** iteratively (`each node's next pointer flips once`)!",
      "In a **BST**, the minimum key sits at the **leftmost** descendant (`follow left while left != NULL`), NOT necessarily at a leaf (`it could have a right child!`)!",
    ],
    questions: [
      {
        id: "ds-s29-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · BST Minimum Node Children Trap",
        syllabusTopic: "BST Min/Max Location",
        question: "Insert `{50, 20, 70, 30, 25}` sequentially into an empty BST. What is the **depth (`root depth = 0`) of the MINIMUM key** (`20`), which has a non-empty right subtree?",
        answer: 1,
        explanation: "`20` is the minimum key (`no smaller key exists`) yet is NOT a leaf (`its right child is 30 -> 25`). Its depth is `1`."
      },
      {
        id: "ds-s29-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Sequential Sorted Insertion Cost",
        syllabusTopic: "AVL Ascending Sequence Rotations",
        question: "Insert keys `{1, 2, 3, 4, 5, 6, 7}` in strictly ascending order into an initially empty AVL tree. How many single `RR` (left) rotations occur in total across all `7` insertions?",
        answer: 4,
        explanation: "`1, 2, 3`: RR at `1` (`rot #1 -> root 2`). `+4` (balanced). `+5`: RR at `3` (`rot #2 -> 2's right becomes 4`). `+6`: RR at `2` (`rot #3 -> root becomes 4, left=2(1,3), right=5(null,6)`). `+7`: RR at `5` (`rot #4 -> balanced perfect tree rooted at 4`). Exact `4` single RR rotations!"
      },
      {
        id: "ds-s29-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Stack Permutation Catalan Verification",
        syllabusTopic: "Valid vs Invalid Stack Output",
        question: "Elements `1, 2, 3, 4, 5, 6` enter a stack sequentially. Which pop sequence is **VALID**?",
        options: [
          "`3, 1, 2, 4, 5, 6`",
          "`4, 2, 3, 5, 6, 1`",
          "`2, 5, 4, 6, 3, 1`",
          "`5, 3, 4, 2, 1, 6`"
        ],
        answer: 2,
        explanation: "Trace `(C)`: push 1,2 -> pop `2`; push 3,4,5 -> pop `5`, pop `4`; push 6 -> pop `6`; pop `3`; pop `1` -> exact valid trace! In (A), 1 precedes 2 after 3; in (B), 2 precedes 3 after 4; in (D), 3 precedes 4 after 5."
      },
      {
        id: "ds-s29-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Primary Cluster Length",
        syllabusTopic: "Open Addressing Probe Trace",
        question: "A `10`-slot hash table (`h(k) = k mod 10`, linear probing) inserts `{10, 21, 31, 42, 11, 50}` in order. Compute the **total number of probes** (`comparisons of slot occupancy`) across all `6` insertions (`1 probe when initial slot is free`).",
        answer: 16,
        explanation: "Probes per insertion: `10->0` (`1`), `21->1` (`1`), `31->2` (`2`), `42->3` (`2`), `11->4` (`4`: checks `1,2,3,4`), `50->5` (`6`: checks `0,1,2,3,4,5`). Total `1 + 1 + 2 + 2 + 4 + 6 = 16`."
      },
      {
        id: "ds-s29-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Max-Heap Delete Max Multiple Steps",
        syllabusTopic: "HeapSort Step Trace",
        question: "Start with 1-indexed Max-Heap `[60, 45, 50, 20, 35, 30, 10]`. Perform `ExtractMax()` TWICE. What is the **root `H[1]`** remaining (`after 2 removals`)?",
        answer: 45,
        explanation: "1st `ExtractMax` removes `60` -> puts `10` at root, sifts down past `50` and `30` (`[50, 45, 30, 20, 35, 10]`). 2nd `ExtractMax` removes `50` -> puts `10` at root, sifts down past `45` and `35` (`[45, 35, 30, 20, 10]`). Remaining root `H[1] = 45`."
      },
      {
        id: "ds-s29-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Why Prime Table Size in Quadratic/Double Hashing?",
        syllabusTopic: "Hash Function Modular Arithmetic",
        question: "When using quadratic probing `h(k, i) = (h(k) + i^2) mod m`, why is choosing table size **`m` prime** (with load factor `alpha < 0.5`) crucial?",
        options: [
          "Makes `h(k)` constant time only for primes",
          "Guarantees the first `ceil(m / 2)` quadratic probes visit **distinct** slots, ensuring insertion ALWAYS succeeds whenever `<= m / 2` slots are occupied!",
          "Eliminates secondary clustering",
          "Prevents integer overflow"
        ],
        answer: 1,
        explanation: "If `i^2 === j^2 (mod p)` for prime `p` and `0 <= i, j < p/2`, then `p | (i - j)(i + j)` forces `i = j`, guaranteeing `>= (p + 1)/2` distinct probe locations."
      },
      {
        id: "ds-s29-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Complete Binary Tree Preorder vs Inorder",
        syllabusTopic: "Perfect Binary Tree Index Mapping",
        question: "In a `7`-node perfect binary tree whose `Level-order` is `[1, 2, 3, 4, 5, 6, 7]`, compute the **sum** of the `4`-th element in **Preorder** and the `4`-th element in **Postorder** (`1-indexed`).",
        answer: 11,
        explanation: "Preorder: `[1, 2, 4, 5, 3, 6, 7]` (`4th = 5`). Postorder: `[4, 5, 2, 6, 7, 3, 1]` (`4th = 6`). Sum `5 + 6 = 11`."
      },
      {
        id: "ds-s29-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List K-Group Reverse Count",
        syllabusTopic: "Singly Linked Lists Algorithms",
        question: "A singly linked list `[1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7]` reverses consecutive chunks of size `k = 3` (`leaving remainder < k intact`), giving `[3 -> 2 -> 1 -> 6 -> 5 -> 4 -> 7]`. What is the sum of the values at positions `1, 4, 7` (`1-based`)?",
        answer: 16,
        explanation: "Position 1 = `3`, position 4 = `6`, position 7 = `7`. Sum `3 + 6 + 7 = 16`."
      },
      {
        id: "ds-s29-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree & B+ Tree Properties MSQ",
        syllabusTopic: "B-Trees Comparison",
        question: "Which statements accurately compare **B-Trees** and **B+ Trees**? (Choose ALL that apply)",
        options: [
          "In a B+ tree, **every** record / data key resides at the leaf level (`even if separator keys appear in internal nodes`).",
          "In a standard B-tree, searching may terminate early at an internal node if the key is found there.",
          "All leaves in BOTH B-trees and B+ trees sit at the **EXACT SAME depth** (`height-balanced multiway trees`).",
          "Deletion in a B-tree NEVER merges sibling nodes."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental B/B+ tree definitions. (D) is false: underflow (`< t - 1` keys) triggers borrowing from a sibling or merging two siblings together."
      },
      {
        id: "ds-s29-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Skew-Symmetric Compact Size",
        syllabusTopic: "Sparse Array Dimensions",
        question: "An `8 x 8` **skew-symmetric** matrix (`A[i][j] = -A[j][i]`, forcing `A[i][i] = 0` on the diagonal!) stores ONLY its strictly lower triangle (`i > j`) in a 1D array. How many array slots are needed?",
        answer: 28,
        explanation: "Since diagonal is identically `0`, only `N(N - 1) / 2 = 8 * 7 / 2 = 28` independent elements need storage."
      },
      {
        id: "ds-s29-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Two-Pointer Middle Node of Even List",
        syllabusTopic: "Fast & Slow Pointer Mechanics",
        question: "Given an `8`-node singly linked list `n1 -> n2 -> ... -> n8 -> NULL`, initialize `slow = n1, fast = n1`. Loop `while (fast != NULL && fast->next != NULL) { slow = slow->next; fast = fast->next->next; }`. Where does `slow` stop?",
        options: [
          "`n4`",
          "`n5` (`second of the two middle nodes`)",
          "`n8`",
          "`NULL`"
        ],
        answer: 1,
        explanation: "Trace: start `(n1, n1)` -> `(n2, n3)` -> `(n3, n5)` -> `(n4, n7)` -> `(n5, NULL)` -> `fast == NULL` terminates with `slow = n5` (`to stop at n4, initialize fast = n1->next`)."
      },
      {
        id: "ds-s29-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Prefix Symmetry Evaluation",
        syllabusTopic: "Prefix Expression Evaluation",
        question: "Evaluate the prefix expression `+ * 3 + 2 4 / 15 3`.",
        answer: 23,
        explanation: "`+ 2 4 = 6`; `* 3 6 = 18`; `/ 15 3 = 5`; `+ 18 5 = 23`."
      },
      {
        id: "ds-s29-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Adjacency List Total Nodes Space",
        syllabusTopic: "Graph Representation Counting",
        question: "An **undirected** simple graph has `12` vertices and `19` edges. In a standard linked-list Adjacency List representation (`1` list node per directed edge endpoint), how many **list nodes** exist across all `12` adjacency lists?",
        answer: 38,
        explanation: "In an undirected graph, each edge `(u, v)` appears twice (`once in adj[u] and once in adj[v]`), totaling `2 * |E| = 2 * 19 = 38` adjacency list nodes."
      },
      {
        id: "ds-s29-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Splay Tree Amortized Guarantees",
        syllabusTopic: "Self-Adjusting Search Trees",
        question: "What is the key hallmark of a **Splay Tree** compared to an AVL tree?",
        options: [
          "Stores explicit height balance factor `-1/0/+1` in every node",
          "Stores NO balance/color metadata; every access performs **zig/zig-zig/zig-zag** splays bringing the accessed node to the root, giving `O(log N)` **amortized** time (`yet O(N) single-op worst case`)",
          "Guarantees worst-case `O(log N)` per operation without amortization",
          "Rebalances only on deletion"
        ],
        answer: 1,
        explanation: "Splay trees save metadata bits and achieve `O(log N)` amortized time (`plus static optimality & working-set properties`), though individual operations can still hit `O(N)`."
      },
      {
        id: "ds-s29-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · DSU Union-by-Size Final Parent Count",
        syllabusTopic: "Disjoint-Set Size Heuristic",
        question: "Six singletons `{0, 1, 2, 3, 4, 5}` execute `union(0, 1)` (`root 0, size 2`), `union(2, 3)` (`root 2, size 2`), `union(4, 5)` (`root 4, size 2`), `union(0, 2)` (`root 0, size 4`), and finally **`union(4, 0)`** using **Union-by-Size** (always attaches smaller-size tree directly under larger-size root). How many nodes have **`parent == 0`** (`direct children of 0, NOT counting 0 itself`)?",
        answer: 3,
        explanation: "`union(0, 1)` -> `1`'s parent is `0`. `union(0, 2)` -> `2`'s parent is `0` (`3` stays under `2`). Finally `union(4, 0)` attaches smaller tree `4` (`size 2`) under larger tree `0` (`size 4`) -> `4`'s parent becomes `0` (`5` stays under `4`). Direct children of `0`: `{1, 2, 4}` -> `3` nodes."
      },
      {
        id: "ds-s29-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Inorder & Postorder Parent Finding",
        syllabusTopic: "Tree Reconstruction Parent Query",
        question: "A binary tree has `Inorder: [8, 4, 9, 2, 5, 1, 6, 3, 7]` and `Postorder: [8, 9, 4, 5, 2, 6, 7, 3, 1]`. Compute `left_child(2) + right_child(3)`.",
        answer: 11,
        explanation: "Root is `1`. Left subtree In `[8,4,9,2,5]`, Post `[8,9,4,5,2]` -> root `2`, left subtree In `[8,4,9]`, Post `[8,9,4]` -> `left_child(2) = 4`. Right subtree of `1` has root `3`, right child `7`. Sum `4 + 7 = 11`."
      },
      {
        id: "ds-s29-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Doubly Ended Queue Input/Output Restrictions",
        syllabusTopic: "Deque Classification",
        question: "An **output-restricted Deque** allows:",
        options: [
          "Insertions at BOTH ends, deletions at ONLY ONE end",
          "Deletions at BOTH ends, insertions at ONLY ONE end",
          "Insertions and deletions at both ends freely",
          "Deletions only from the middle"
        ],
        answer: 0,
        explanation: "Input-restricted Deque restricts insertions to 1 end (allows deletions at both); Output-restricted Deque restricts deletions to 1 end (allows insertions at both)."
      },
      {
        id: "ds-s29-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Search Tree Max Height Unbalanced Insert",
        syllabusTopic: "BST Worst-Case Shapes",
        question: "Out of `4!` (`24`) permutations of `{1, 2, 3, 4}` inserted into an empty BST, how many permutations yield a tree of the **MAXIMUM possible height `3`** (`a pure 4-node single branch with zero forks`)?",
        answer: 8,
        explanation: "To have height `3` (`zero branching`), each inserted element (`first 3 decisions`) MUST be either the current minimum or maximum of the remaining suffix: `2 * 2 * 2 * 1 = 8` permutations (`2^(n-1)`)."
      },
      {
        id: "ds-s29-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Dynamic Array Shrink/Expand Cost Check",
        syllabusTopic: "Amortized Potential Method",
        question: "A dynamic array starts at capacity `2` and doubles whenever size exceeds capacity (`copied when 3rd, 5th, 9th, 17th elements insert`). If we insert `20` elements total (`20` writes + resize copies), compute the **total writes** (new writes + resize copies) across all `20` insertions.",
        answer: 50,
        explanation: "Copies during resizes at sizes `2, 4, 8, 16`: `2 + 4 + 8 + 16 = 30` copy writes. Plus `20` direct element writes = `50` total writes."
      },
      {
        id: "ds-s29-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing & Trees Summary MSQ",
        syllabusTopic: "All-Topics Review",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "In open addressing, **linear probing** suffers from primary clustering (`long contiguous runs grow faster`).",
          "Every binary heap is necessarily a **complete** binary tree.",
          "In a BST, deleting a leaf never decreases the number of internal nodes by more than `1`.",
          "Two keys `k_1 != k_2` with `h(k_1) == h(k_2)` cannot coexist in a chained hash table."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are exact DS truths. (D) is false: chained hash tables store all colliding keys cleanly in the same bucket's linked list."
      }
    ]
  },

  // =========================================================================
  // SET 30: Mixed All-Topics DS Practice X
  // =========================================================================
  {
    setIndex: 29,
    title: "Set 30: Mixed All-Topics DS Practice X (Comprehensive DS Grand Assessment)",
    subtitle: "Full-syllabus GATE DS mix featuring circular queue count formulas, BST-from-sorted build, AVL height verification, Min/Max dual heaps, double hashing & BFS distances.",
    checklist: [
      "Array packing, circular buffers, linked lists & dual-stack/queue structures",
      "Binary trees, Catalan identities, BSTs, AVL, Red-Black & B/B+ trees",
      "Heaps, hashing collisions, DSU, Tries & graph traversal structures",
    ],
    traps: [
      "Reconstructing a tree from **Preorder + Postorder** CANNOT disambiguate whether a lone single child hangs LEFT or RIGHT — only **Full Binary Trees** (`0 or 2 children`) make Pre + Post unique!",
      "In a **BST**, replacing an internal node with its **inorder predecessor** is guaranteed valid because the predecessor has **AT MOST ONE child** (`a left child only — zero right child!`).",
    ],
    questions: [
      {
        id: "ds-s30-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Null Links",
        syllabusTopic: "Tree Pointer Counts",
        question: "In a binary tree with `100` total nodes (`each holding left and right pointers`), how many **non-NULL child pointers** exist?",
        answer: 99,
        explanation: "Every node except the root has exactly `1` incoming non-NULL parent-to-child pointer, so exact `N - 1 = 99` non-NULL child pointers exist (`leaving 101 NULL pointers`)."
      },
      {
        id: "ds-s30-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Stack Trace Maximum Depth",
        syllabusTopic: "Stack Evaluation Depth",
        question: "While evaluating the valid postfix expression `5 2 3 * + 9 3 / - 4 +` left to right on a value stack, what is the **MAXIMUM stack size** reached?",
        answer: 3,
        explanation: "Trace stack: `[5] -> [5,2] -> [5,2,3]` (`size 3!`) -> `*`: `[5,6]` -> `+`: `[11]` -> `[11,9] -> [11,9,3]` (`size 3`) -> `/`: `[11,3]` -> `-`: `[8]` -> `[8,4]` -> `+`: `[12]`. Max size = `3`."
      },
      {
        id: "ds-s30-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Predecessor Child Property in BST",
        syllabusTopic: "BST Deletion Guarantee",
        question: "Why can the **inorder predecessor** of a two-child BST node `X` NEVER have a right child?",
        options: [
          "Because every BST leaf has zero children",
          "Because the inorder predecessor is the **rightmost** node in `X`'s left subtree — if it had a right child, that right child would be strictly larger and closer to `X`!",
          "Because BSTs forbid right children in left subtrees",
          "Only true for balanced AVL trees"
        ],
        answer: 1,
        explanation: "By walking `left` once then `right` as far as possible, the predecessor stops specifically where `node->right == NULL`, guaranteeing at most 1 child (its left subtree)."
      },
      {
        id: "ds-s30-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing Expected Collisions Pairwise",
        syllabusTopic: "Hashing Pairwise Collisions",
        question: "Hash `10` distinct keys independently and uniformly into `m = 10` buckets (`each key maps with probability 1/10`). By linearity of expectation (`C(10, 2) = 45` unordered pairs), compute **`10 * expected number of colliding unordered pairs`**.",
        answer: 45,
        explanation: "Each pair `(x, y)` collides with probability `1 / m = 1 / 10`. Over `C(10, 2) = 45` pairs, `E[colliding pairs] = 45 * (1 / 10) = 4.5`. Multiplying by `10` gives `45`."
      },
      {
        id: "ds-s30-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Heap Min & Max Combined (Min-Max Heap / Dual)",
        syllabusTopic: "Heapify Comparisons Exact Count",
        question: "A Min-Heap of `15` nodes (`indices 1..15`, height `3`) undergoes `DeleteMin()` (`replacing root with H[15] and sifting down through levels 0->1->2->3`). How many **node swaps** occur in the worst case (`swaps down to leaf level 3`)?",
        answer: 3,
        explanation: "Moving `H[15]` from root (`depth 0`) down to level `3` executes `3` swaps (`0->1, 1->2, 2->3`)."
      },
      {
        id: "ds-s30-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Buffer Index Count Formula",
        syllabusTopic: "Circular Queue Math",
        question: "In a non-empty circular array queue of capacity `M` (`0..M-1`) using `front` and `rear` (both valid item indices), how many elements are currently stored?",
        options: [
          "`rear - front`",
          "`(rear - front + M) % M + 1`",
          "`(front - rear) % M`",
          "`(rear + front) % M`"
        ],
        answer: 1,
        explanation: "`(rear - front + M) % M` gives distance from `front` to `rear`; adding `+ 1` includes both endpoints (`e.g. front == rear => 0 + 1 = 1` item)."
      },
      {
        id: "ds-s30-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Column-Major Offset Calculation",
        syllabusTopic: "2D Array Indexing",
        question: "Given `double M[6][8];` (`sizeof(double) = 8`, 0-indexed, base address `2000`) stored in **Row-Major** order vs **Column-Major** order: compute `|Addr_RowMajor(M[4][2]) - Addr_ColMajor(M[4][2])|` (`absolute byte difference`).",
        answer: 144,
        explanation: "Row-major index = `4 * 8 + 2 = 34`. Col-major index = `2 * 6 + 4 = 16`. Index difference = `34 - 16 = 18` doubles = `18 * 8 = 144` bytes."
      },
      {
        id: "ds-s30-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Insertion Balance Sequence",
        syllabusTopic: "AVL Rotations & Root Tracking",
        question: "Insert `{50, 20, 60, 10, 30, 5}` into an initially empty AVL tree (`check whether 5 triggers any rotation!`), then insert **`25`**, then **`27`**. How many total rotations (`LL/RR=1, LR/RL=2`) occurred across all `8` insertions?",
        answer: 3,
        explanation: "`50, 20, 60, 10, 30` is balanced (`BF(50)=+1`). Inserting `5` makes `BF(50)=+2, BF(20)=+1`, triggering an `LL` single rotation (`1` rotation -> new root `20`, right subtree `50 -> {30, 60}`). Next inserting `25` (`left of 30`) and `27` (`right of 25`) gives `BF(30)=+2, BF(25)=-1`, triggering an `LR` double rotation (`2` single rotations) at `30`. Total = `1 + 2 = 3` single rotations."
      },
      {
        id: "ds-s30-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Representations & DFS Trees MSQ",
        syllabusTopic: "Graph Data Structures",
        question: "For an undirected connected graph `G(V, E)` (`|V| = n, |E| = m`), which DFS/BFS statements hold? (Choose ALL that apply)",
        options: [
          "Every edge in `G` is EITHER a **Tree edge** OR a **Back edge** during undirected DFS (`zero forward or cross edges!`).",
          "Any BFS tree edge connects vertices whose distances from source `s` differ by exactly `1`.",
          "An undirected **non-tree** edge `(u, v)` in BFS can connect two vertices at the SAME level (`d[u] == d[v]`) ONLY when `G` has an odd cycle (not bipartite).",
          "Adjacency matrix representation requires `Theta(n + m)` memory."
        ],
        answer: [0, 1, 2],
        explanation: "(A) Undirected DFS never creates forward or cross edges. (B) & (C) BFS same-level cross edges create odd cycles (`non-bipartite`). (D) is false: adjacency matrix ALWAYS requires `Theta(n^2)` memory regardless of `m`."
      },
      {
        id: "ds-s30-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Split Cascade Root Growth",
        syllabusTopic: "B-Tree Height & Nodes",
        question: "Insert `{10, 20, 30, 40, 50}` sequentially into an initially empty B-tree of order `m = 3` (`2-3 tree`: max `2` keys per node, splits when a 3rd key enters). How many **leaf nodes** exist after inserting all `5` keys?",
        answer: 3,
        explanation: "`10, 20`: single leaf `[10, 20]`. `+30`: splits into root `[20]`, leaves `[10]` and `[30]`. `+40`: right leaf `[30, 40]`. `+50`: right leaf splits `[30, 40, 50] -> promotes 40`, making root `[20, 40]` with `3` leaves `[10], [30], [50]`."
      },
      {
        id: "ds-s30-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Next Smaller Element Stack Behavior",
        syllabusTopic: "Monotonic Increasing Stack",
        question: "To compute the **Previous Smaller Element** (nearest element strictly smaller to the left) for each element scanning left-to-right, what invariant does the stack maintain?",
        options: [
          "Strictly **increasing** order from bottom to top (`pop elements >= current`)",
          "Strictly **decreasing** order from bottom to top",
          "Unsorted LIFO order",
          "Sorted descending with duplicates"
        ],
        answer: 0,
        explanation: "Before pushing `a[i]`, popping every element `>= a[i]` removes dominated values and leaves the nearest strictly smaller value directly on top, maintaining an increasing stack."
      },
      {
        id: "ds-s30-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked Palindrome / Cycle Entry",
        syllabusTopic: "Floyd's Cycle Entry Math",
        question: "A singly linked list has `5` nodes before a cycle (`nodes 0..4`) and `7` nodes inside the cycle (`5..11 -> 5`). Starting at node `0`, `slow` and `fast` collide first at step `t = 7` (`inside cycle at offset 2`). After resetting one pointer to `0`, how many **more single-step hops** do BOTH pointers advance until they meet at the **cycle entry node `5`**?",
        answer: 5,
        explanation: "Resetting `p1 = 0` (`distance 5 from cycle start`) and stepping both `p1` and `p2` (from cycle offset `2`, wrapping `+5 -> (2+5) mod 7 = 0`, entry!) collides at node `5` after exact `5` hops (= prefix length!)."
      },
      {
        id: "ds-s30-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Preorder Valid Tree Check",
        syllabusTopic: "BST Subtree Boundaries",
        question: "Given BST Preorder `[15, 10, 5, 12, 25, 20, 30]`, compute the **sum** of all leaf keys in this BST.",
        answer: 67,
        explanation: "Root `15` -> `10` (leaves `5, 12`) and `25` (leaves `20, 30`). Sum of leaves = `5 + 12 + 20 + 30 = 67`."
      },
      {
        id: "ds-s30-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Heap vs Balanced BST for Dynamic Median",
        syllabusTopic: "Dual Heap Stream Median",
        question: "Maintaining the running **median** of a dynamic integer stream (`Insert(x)` and `FindMedian()`) takes `O(log N)` insert and `O(1)` FindMedian using:",
        options: [
          "One Min-Heap",
          "A **Max-Heap** (for the lower half `<= median`) paired with a **Min-Heap** (for the upper half `>= median`), balanced within `+-1` size",
          "One FIFO Queue",
          "One Open-Addressed Hash Table"
        ],
        answer: 1,
        explanation: "Splitting around the median via lower Max-Heap + upper Min-Heap keeps the median elements directly at the two `O(1)` heap roots."
      },
      {
        id: "ds-s30-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hashing Expected Chains Count",
        syllabusTopic: "Empty Buckets Probability Expectation",
        question: "`n = 3` keys hash uniformly and independently into `m = 2` buckets (`0, 1`). What is the probability (`multiplied by 8`, exact integer count out of `8`) that bucket `0` stays completely **EMPTY**?",
        answer: 1,
        explanation: "All `3` keys must independently land in bucket `1`: probability `(1/2)^3 = 1/8`. Multiplying by `8` gives `1`."
      },
      {
        id: "ds-s30-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Bit-Indexed / Segment Tree Leaf Depth",
        syllabusTopic: "Segment Tree Updates",
        question: "A complete Segment Tree sits on `16` leaf elements (`height = 4`, levels `0..4`). A point update at leaf `9` updates how many **nodes** (`along root-to-leaf path inclusive`) in the Segment Tree?",
        answer: 5,
        explanation: "Root-to-leaf path of height `4` traverses `4 + 1 = 5` nodes."
      },
      {
        id: "ds-s30-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Rotation Preservation Property",
        syllabusTopic: "BST Order Under Rotations",
        question: "Performing ANY single (`LL/RR`) or double (`LR/RL`) AVL rotation preserves:",
        options: [
          "Exact subtree heights of all nodes",
          "The **Inorder traversal sequence** (`sorted BST ordering`) while reducing height imbalance",
          "The Preorder traversal sequence",
          "The Postorder traversal sequence"
        ],
        answer: 1,
        explanation: "Tree rotations change parent-child links (changing Preorder and Postorder) while keeping the **left-to-right Inorder sequence** 100% invariant."
      },
      {
        id: "ds-s30-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Infix to Prefix Manual Check",
        syllabusTopic: "Polish Prefix Notation",
        question: "In the prefix form of `(A - B) * (C + D / E)`, count how many **operators** precede the very first operand `'A'` (`exact integer count`).",
        answer: 2,
        explanation: "`(A - B)` -> `- A B`. `(C + D / E)` -> `+ C / D E`. Joined by `*`: `* - A B + C / D E`. Exact `2` operators (`*` and `-`) precede `'A'`."
      },
      {
        id: "ds-s30-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Minimum Degree Nodes in Complete Binary Tree",
        syllabusTopic: "Tree Node Counts",
        question: "In a `1`-indexed complete binary tree with `N = 10` nodes (`indices 1..10`), how many nodes have **EXACTLY `1` child**?",
        answer: 1,
        explanation: "Indices `1..4` (`2*4+1=9, 2*4+2=10`) all have `2` children. Node `5` has ONLY left child `10` (`1` child!). Nodes `6..10` are leaves. A complete binary tree NEVER has more than `1` node of degree `1`: exact `1` (`only when N is even!`)."
      },
      {
        id: "ds-s30-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Full Module Synthesis MSQ",
        syllabusTopic: "Comprehensive DS Comparison",
        question: "Which asymptotic statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Converting a sorted array of `N` keys into a height-balanced BST takes `O(N)` time.",
          "Deleting an arbitrary element from a singly linked list given ONLY a pointer to that node (`assuming it is NOT the tail node!`) can be done in `O(1)` by copying `next->data` and bypassing `next`.",
          "In a `d`-ary Min-Heap, increasing `d` makes `Decrease-Key` asymptotically faster (`O(log_d N)`) while slowing down `Extract-Min` (`O(d log_d N)`).",
          "Linear probing stays `O(1)` average probes even at `100%` load factor (`alpha = 1`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A) Recursively choosing midpoint takes `T(N) = 2T(N/2) + O(1) = O(N)`. (B) Classic `O(1)` single-node trick (`cannot work for tail node`). (C) Exact `d`-ary tradeoff. (D) is false: as `alpha -> 1`, expected probes blow up to `Theta(N)`."
      }
    ]
  }
];
