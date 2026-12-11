// GATE CSE Data Structures Question Sets: Sets 31 to 35 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const DS_SETS_31_TO_35 = [
  // =========================================================================
  // SET 31: Mixed All-Topics DS Practice XI
  // =========================================================================
  {
    setIndex: 30,
    title: "Set 31: Mixed All-Topics DS Practice XI (Hashing, AVL, Heaps, Queues, Graphs)",
    subtitle: "Full-syllabus GATE DS mix covering multiway tree pointers, Red-Black node ratios, heap Kth smallest extraction, circular queue resizing, stack spans & open-address clustering.",
    checklist: [
      "B-Tree / B+ Tree order formulas, AVL min/max heights & Red-Black bounds",
      "Min-Heap vs Max-Heap selection, circular buffers & stack simulations",
      "Chained/probed hashing, graph degree-list traversal & Union-Find compression",
    ],
    traps: [
      "A binary tree with `L` leaves where internal nodes can have degree `1` OR `2` can have arbitrarily many degree-1 nodes (`no N <= 2L - 1 upper bound without strictness!`), YET `N_2 = L - 1` ALWAYS holds!",
      "In a **complete binary tree** (`1`-indexed), node `i` is a leaf iff `2 * i > N` (`i > floor(N / 2)`).",
    ],
    questions: [
      {
        id: "ds-s31-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete Binary Tree Last Parent Index",
        syllabusTopic: "Heap Array Structural Bounds",
        question: "In a `1`-indexed binary heap of `N = 100` elements (`indices 1..100`), what is the **index of the parent** of the very last leaf `H[100]`?",
        answer: 50,
        explanation: "`parent(100) = floor(100 / 2) = 50` (the last internal node having at least one child)."
      },
      {
        id: "ds-s31-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Parenthesis + Modulo Arithmetic",
        syllabusTopic: "Postfix Stack Evaluation",
        question: "Evaluate the postfix expression `15 4 % 6 * 8 2 / +` left-to-right (`% is modulo remainder`). What integer value results?",
        answer: 22,
        explanation: "`15 % 4 = 3`; `3 * 6 = 18`; `8 / 2 = 4`; `18 + 4 = 22`."
      },
      {
        id: "ds-s31-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Leaf Splitting Separator Promotion",
        syllabusTopic: "B+ Tree Insertion Rules",
        question: "When a **B+ Tree leaf node** splits (`order p`), what happens to the separator key sent UP to the parent internal node?",
        options: [
          "Removed completely from both leaves (`moved upward only`)",
          "**COPIED** (`duplicated`) into the parent as a routing guide while ALSO staying inside the right leaf (`so leaves still hold every record key`)",
          "Inserted into the left sibling only",
          "Deleted if leaf is root"
        ],
        answer: 1,
        explanation: "Because B+ tree leaves store all data records in sequence, leaf splits **copy** the separator key upward (`unlike internal B+ splits or B-tree splits, which move the separator upward`)."
      },
      {
        id: "ds-s31-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Minimum Keys for Given AVL Height",
        syllabusTopic: "AVL Minimum Height Bound",
        question: "An AVL tree has `N = 25` nodes. What is the **MAXIMUM possible height** (`in edges, root height 0`) this AVL tree can have?",
        answer: 5,
        explanation: "Minimum AVL nodes: `N(4) = 12`, `N(5) = 20`, `N(6) = 33 > 25`. Thus a `25`-node AVL tree can reach height `5` (and never `6`)."
      },
      {
        id: "ds-s31-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked Circular List Merge Cost",
        syllabusTopic: "Linked Lists Concatenation",
        question: "Concatenating two non-empty **circular doubly linked lists** (`pointers head1, head2`) in `O(1)` time (`without scanning either list`) modifies how many `next` and `prev` pointer fields across the two boundary pairs `(tail1, head2)` and `(tail2, head1)`?",
        answer: 4,
        explanation: "Since `tail1 = head1->prev` and `tail2 = head2->prev` in `O(1)`, you update `tail1->next = head2`, `head2->prev = tail1`, `tail2->next = head1`, and `head1->prev = tail2`: `4` pointer assignments."
      },
      {
        id: "ds-s31-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Separate Chaining vs Linear Probing Cache Locality",
        syllabusTopic: "Hash Table Implementations",
        question: "Why can **Open Addressing (Linear Probing)** often beat **Separate Chaining** in real-world lookup speed at moderate load factor (`alpha <= 0.5`)?",
        options: [
          "Linear probing allows `alpha > 2.0` cleanly",
          "Contiguous slot storage avoids pointer chasing and `malloc` per node, yielding superior **CPU cache-line locality**",
          "Linear probing avoids all hash functions",
          "Separate chaining requires `O(log N)` comparisons even when bucket has 1 key"
        ],
        answer: 1,
        explanation: "Linear probing scans consecutive array addresses inside the same 64-byte cache line without pointer dereferencing or heap node allocations."
      },
      {
        id: "ds-s31-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Construction Total Edges & Height",
        syllabusTopic: "BST Insertion Trace",
        question: "Insert `{15, 25, 20, 22, 10, 12}` in order into an empty BST. What is the **depth (`root depth = 0`) of node `22`**?",
        answer: 3,
        explanation: "Path to `22`: `15 (0)` -> right `25 (1)` -> left `20 (2)` -> right `22 (3)`. Depth = `3`."
      },
      {
        id: "ds-s31-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Kth Smallest in Union of Two Min-Heaps vs Extract",
        syllabusTopic: "Min-Heap Extract Operations",
        question: "Start with 1-indexed Min-Heap `[3, 7, 5, 12, 9, 8, 6]`. Call **`ExtractMin()` TWICE** (`removing 3, then 5`). What is the **new root `H[1]`** afterward?",
        answer: 6,
        explanation: "1st extract removes `3`: moves last `6` to `H[1]`, swaps down past `5` -> `[5, 7, 6, 12, 9, 8]` (`6 < 8` stops!). 2nd extract removes `5`: moves last `8` to `H[1]`, swaps down past `6` (`[6, 7, 8, 12, 9]`). Remaining root `H[1] = 6`."
      },
      {
        id: "ds-s31-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph Representations & Degrees MSQ",
        syllabusTopic: "Graphs Adjacency Structures",
        question: "Let `D = (V, E)` be a **directed** graph stored as out-neighbor Adjacency Lists (`each node stores only outgoing arcs`). Which operations take **`O(1 + out_deg(u))`** time without scanning other vertices? (Choose ALL that apply)",
        options: [
          "Computing `out_deg(u)` (`scan adj[u] or O(1) if length cached`)",
          "Enumerating all vertices reachable in `1` hop from `u`",
          "Computing `in_deg(u)` (`number of incoming arcs into u`)",
          "Checking whether directed arc `(u -> v)` exists"
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) inspect only `adj[u]`. Computing `in_deg(u)` `(C)` requires scanning ALL `|V|` adjacency lists (`Theta(V + E)` unless a reverse adjacency list is maintained!)."
      },
      {
        id: "ds-s31-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Quadruple / Circular Queue Operations Count",
        syllabusTopic: "Circular Queue Trace",
        question: "A circular queue of capacity `5` (`slots 0..4`) starts empty at `front = 0, rear = 0`, where `Enq(x)` places at `rear` and sets `rear = (rear + 1) % 5` while `Deq()` advances `front = (front + 1) % 5`. Perform `Enq(10), Enq(20), Enq(30), Deq(), Enq(40), Enq(50), Deq()`. What integer equals `front * 10 + rear`?",
        answer: 20,
        explanation: "`5` enqueues advance `rear` mod `5`: `0 -> 1 -> 2 -> 3 -> 4 -> 0`. `2` dequeues advance `front`: `0 -> 1 -> 2`. Thus `front * 10 + rear = 2 * 10 + 0 = 20`."
      },
      {
        id: "ds-s31-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Insertion Worst-Case Rotations",
        syllabusTopic: "Red-Black vs AVL Rotations",
        question: "In standard Red-Black Tree **insertion** (`after attaching new RED leaf`), what is the **MAXIMUM number of structural tree rotations** (`left or right rotations, NOT recolors`) performed to rebalance the tree?",
        options: [
          "`1`",
          "`2` (at most one zig-zag fix + one grandparent rotation)",
          "`log2(N)`",
          "`N`"
        ],
        answer: 1,
        explanation: "While Case 1 (`RED uncle`) can cascade recolorings up the path `O(log N)` times, once Case 2/3 (`BLACK uncle`) hits, AT MOST **2** rotations finish rebalancing completely!"
      },
      {
        id: "ds-s31-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Preorder + Inorder Unique Tree Leaf Sum",
        syllabusTopic: "Binary Tree Traversals",
        question: "A binary tree has `Preorder: [10, 5, 2, 7, 15, 20]` and `Inorder: [2, 5, 7, 10, 15, 20]`. What is the **SUM** of all leaf keys?",
        answer: 29,
        explanation: "Tree: root `10`, left `5` -> leaves `2, 7`; right `15` -> only right leaf `20`. Leaves are `{2, 7, 20}` -> sum `2 + 7 + 20 = 29`."
      },
      {
        id: "ds-s31-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Quadratic Probing Collision Offset Wrap",
        syllabusTopic: "Quadratic Probing Trace",
        question: "Hash table of size `11` (`0..10`) uses `h(k, i) = (k mod 11 + i^2) mod 11`. Currently slots `3, 4, 7` are full. Insert key `25` (`25 mod 11 = 3`). At what slot index does `25` land?",
        answer: 1,
        explanation: "`i=0 -> 3` (full). `i=1 -> 3+1 = 4` (full). `i=2 -> 3+4 = 7` (full). `i=3 -> (3 + 9) mod 11 = 12 mod 11 = 1` (empty -> lands at `1`)."
      },
      {
        id: "ds-s31-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Reverse Stack Recursion Auxiliary Space",
        syllabusTopic: "Stack Manipulation Complexity",
        question: "Reversing a `N`-element stack **without** any extra explicit data structure (using ONLY recursive calls + `insertAtBottom`) uses what total time and recursion-stack space?",
        options: [
          "`O(N)` time, `O(1)` space",
          "`O(N^2)` time (`each insertAtBottom pops & re-pushes O(N)`), `O(N)` recursion stack space",
          "`O(N log N)` time, `O(log N)` space",
          "`O(N^2)` time, `O(1)` space"
        ],
        answer: 1,
        explanation: "`insertAtBottom` takes `Theta(k)` time on stack height `k`, summing `1 + 2 + ... + N = Theta(N^2)` time and `O(N)` stack frames."
      },
      {
        id: "ds-s31-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Suffix Edge / Leaf Count",
        syllabusTopic: "Trie Data Structure",
        question: "Insert all **non-empty suffixes** of the string `\"banana\"` (`\"banana\", \"anana\", \"nana\", \"ana\", \"na\", \"a\"`) into a standard uncompacted character Trie (`NOT compressed suffix tree`). How many **nodes** (`including root`) exist in the Trie?",
        answer: 16,
        explanation: "Shared prefix chains from root (`1`): `'b'-'a'-'n'-'a'-'n'-'a'` (`6`), `'a'-'n'-'a'-'n'-'a'` (`5`, shared `'a'-'n'-'a'` with `\"ana\"`, `'a'`), `'n'-'a'-'n'-'a'` (`4`, shared `'n'-'a'` with `\"na\"`). Total = `1 + 6 + 5 + 4 = 16` nodes!"
      },
      {
        id: "ds-s31-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Internal Split Height Increment",
        syllabusTopic: "B-Tree Splitting Properties",
        question: "In a B-tree of order `4` (max `3` keys per node, min `1` key non-root / `1` key root), what is the **MINIMUM** number of keys needed to reach **height `2`** (`3` levels: root at 0, internal at 1, leaves at 2)?",
        answer: 7,
        explanation: "Min structure for order `m = 4` (`min children = ceil(4/2) = 2`, min keys per non-root node = `1`): root has `1` key + `2` children (`level 1`), each level-1 node has `1` key + `2` leaves (`4` leaves at `level 2`), each leaf has `1` key. Total = `1 + 2 + 4 = 7` keys (`2^(2+1) - 1`)."
      },
      {
        id: "ds-s31-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Band Matrix Zero Check",
        syllabusTopic: "Band Matrix Compact Indexing",
        question: "How many non-zero elements at most exist in an `N x N` **band matrix** with lower bandwidth `1` and upper bandwidth `2` (`entry (i, j)` nonzero only if `-1 <= j - i <= 2`, assuming `N >= 4`)?",
        options: [
          "`4*N`",
          "`4*N - 4`",
          "`3*N - 2`",
          "`4*N - 3`"
        ],
        answer: 1,
        explanation: "Main diagonal (`N`), 1st subdiagonal (`N - 1`), 1st superdiagonal (`N - 1`), 2nd superdiagonal (`N - 2`). Sum `N + (N-1) + (N-1) + (N-2) = 4N - 4`."
      },
      {
        id: "ds-s31-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Union-Find Path Compression Edge Reduction",
        syllabusTopic: "DSU Parent Pointer Jumps",
        question: "In a Union-Find forest, path `1 -> 2 -> 3 -> 4 -> 5` (`5` is root with `parent[5] = 5`). Call `Find(1)` **with Path Compression**, and then call `Find(2)`. Across BOTH `Find` calls combined, how many **total upward parent-child hops** (`steps x -> parent[x] where x != root`) occur?",
        answer: 5,
        explanation: "`Find(1)` jumps `1->2->3->4->5` (`4` hops) and compresses `parent[1..4] = 5`. Next `Find(2)` follows `2 -> 5` in `1` hop. Total `4 + 1 = 5` upward hops."
      },
      {
        id: "ds-s31-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Infix Evaluation Right-Associative ^ Priority",
        syllabusTopic: "Operator Precedence Tree",
        question: "Evaluate `2 ^ 2 ^ 3 - 5 * 4` (`where ^ is right-associative`).",
        answer: 236,
        explanation: "`2 ^ (2 ^ 3) = 2 ^ 8 = 256`. Subtract `5 * 4 = 20` -> `256 - 20 = 236`."
      },
      {
        id: "ds-s31-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Balanced Trees Comparison MSQ",
        syllabusTopic: "AVL vs RB vs B-Tree MSQ",
        question: "Which comparative statements about balanced search trees are **TRUE**? (Choose ALL that apply)",
        options: [
          "AVL trees maintain stricter height balance than Red-Black trees (`~1.44 log N` vs `2 log N`), making pure lookup workloads slightly faster on AVL.",
          "Red-Black trees perform `O(1)` rotations in the worst case for BOTH insertion AND deletion (`better for write-heavy maps like C++ std::map`).",
          "B-Trees optimize disk block I/O by maximizing node fanout to match page size (`e.g. 4 KB`).",
          "Every AVL tree is a valid Binary Max-Heap."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard architecture rationales for choosing AVL vs RB vs B-Tree. (D) is false: BST ordering puts larger keys to the right, violating Heap max-at-root order."
      }
    ]
  },

  // =========================================================================
  // SET 32: Mixed All-Topics DS Practice XII
  // =========================================================================
  {
    setIndex: 31,
    title: "Set 32: Mixed All-Topics DS Practice XII (Trees, Heaps, Graphs, Linked Lists, Hashing)",
    subtitle: "Full-syllabus GATE DS mix covering BST deletion with two choices, heapifying random permutations, circular queue capacity, hash collision chains & BFS tree levels.",
    checklist: [
      "Sparse matrices, doubly linked reversal & queue capacity bounds",
      "Binary tree height-vs-leaf sums, BST reconstruction & AVL rotations",
      "Min/max heaps, hashing expected probe lengths & BFS/DFS edge properties",
    ],
    traps: [
      "An AVL tree's worst-case height (`1.44 log2(N+2)`) occurs ONLY when subtrees follow exact Fibonacci counts (`N(h-1), N(h-2)`).",
      "In a binary tree, the **maximum width** (max nodes on any level) can be `Theta(N)`, while height can be anywhere from `floor(log2 N)` to `N - 1`.",
    ],
    questions: [
      {
        id: "ds-s32-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Perfect Binary Tree Internal Nodes",
        syllabusTopic: "Perfect Binary Tree Counts",
        question: "A perfect binary tree has height `6` (`root at level 0`, leaves at level `6`). How many **internal (non-leaf)** nodes does it have?",
        answer: 63,
        explanation: "Leaves sit at level `6` (`2^6 = 64` leaves). Internal nodes occupy levels `0..5`: `2^6 - 1 = 63` internal nodes (`total 127`)."
      },
      {
        id: "ds-s32-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Prefix Symmetry Check",
        syllabusTopic: "Polish Expression Evaluation",
        question: "Evaluate the postfix expression `7 2 3 * - 4 ^ 9 3 / +` (`^ is exponentiation`).",
        answer: 4,
        explanation: "`2 * 3 = 6`; `7 - 6 = 1`; `1 ^ 4 = 1`; `9 / 3 = 3`; `1 + 3 = 4`."
      },
      {
        id: "ds-s32-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Valid Heap Property Array Verification",
        syllabusTopic: "Heap Order Verification",
        question: "Which 1-indexed array represents a valid **Min-Heap**?",
        options: [
          "`[10, 20, 15, 25, 30, 12, 18]`",
          "`[10, 15, 20, 25, 30, 22, 28]`",
          "`[10, 20, 15, 18, 30, 25, 22]`",
          "`[10, 25, 15, 20, 30, 18, 22]`"
        ],
        answer: 1,
        explanation: "In (A), child `12` < parent `15` (`H[6] < H[3]`). In (C), child `18` < parent `20` (`H[4] < H[2]`). In (D), child `20` < parent `25`. In (B): `10 <= {15, 20}`, `15 <= {25, 30}`, `20 <= {22, 28}` — every parent `<=` children!"
      },
      {
        id: "ds-s32-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Function Collision Count Modulo",
        syllabusTopic: "Hashing Distribution",
        question: "Insert `{11, 22, 33, 44, 55, 66, 77}` into a **chained** hash table of size `m = 7` using `h(k) = k mod 7`. How many **buckets contain at least 1 key**, AND what is the **maximum chain length** (`buckets * 10 + max_chain`)?",
        answer: 71,
        explanation: "Because `gcd(11, 7) = 1`, `11*1, ..., 11*7 (mod 7)` hit all `7` distinct residues `{4, 1, 5, 2, 6, 3, 0}` (`7` occupied buckets, max chain length `1`). Output `7 * 10 + 1 = 71`."
      },
      {
        id: "ds-s32-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List Odd-Even Reorder Index",
        syllabusTopic: "Linked List Rearrangement",
        question: "Given linked list `[10, 20, 30, 40, 50, 60]` (`positions 1..6`), grouping all odd-positioned nodes before all even-positioned nodes yields `[10, 30, 50, 20, 40, 60]`. What is the sum of elements at **1-based positions `3` and `4`** in the reordered list?",
        answer: 70,
        explanation: "Position 3 holds `50`, position 4 holds `20`. Sum `50 + 20 = 70`."
      },
      {
        id: "ds-s32-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Stack Permutation Impossible Pattern",
        syllabusTopic: "312 Stack Pattern Check",
        question: "In general, a permutation of `{1, 2, ..., N}` pushed onto a stack in order `1..N` is realizable IF AND ONLY IF it avoids which forbidden subsequence pattern (`indices i < j < k`)?",
        options: [
          "`1 - 2 - 3` (`ascending triple`)",
          "`2 - 3 - 1` (`medium popped before large, then small popped last`)",
          "`3 - 1 - 2` (`large value first, then small value BEFORE medium value!`)",
          "`3 - 2 - 1` (`strictly descending`)"
        ],
        answer: 2,
        explanation: "Knuth's stack-permutation theorem: a permutation is stack-generable iff it avoids the **`3-1-2` pattern** (once `c > b > a` has `c` popped, `a` sits deeper than `b` inside the stack, so `a` cannot emerge before `b`)."
      },
      {
        id: "ds-s32-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Deletion Triggering RL Rotation",
        syllabusTopic: "AVL Double Rotations",
        question: "Keys `{15, 10, 25, 20, 30}` form a balanced AVL tree (`root 15, left 10, right 25->{20, 30}`). After **deleting `10`**, rebalancing moves which key up to become the **new root**?",
        answer: 25,
        explanation: "Deleting `10` leaves `BF(15) = -1 - 1 = -2` (`right child 25 has BF(25) = 0`), triggering a single **RR left rotation** at `15`, moving `25` to root (with left `15->{null, 20}` and right `30`)!"
      },
      {
        id: "ds-s32-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Complete Binary Tree Preorder Subtree Size",
        syllabusTopic: "Tree Subtree Counting",
        question: "In a `1`-indexed complete binary tree with `N = 12` nodes (`indices 1..12`), how many nodes belong to the **left subtree of root `1`** (i.e., rooted at node `2`)?",
        answer: 7,
        explanation: "Subtree of `2` contains `{2}`, `{4, 5}`, and `{8, 9, 10, 11}`, totaling `1 + 2 + 4 = 7` nodes (while `3` has `{3, 6, 7, 12}` = `4` nodes)."
      },
      {
        id: "ds-s32-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queues, Stacks & Linked Lists MSQ",
        syllabusTopic: "Linear Data Structures",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "A circular linked list can implement BOTH a Stack (`O(1)` push/pop at `tail->next`) AND a Queue (`O(1)` enqueue at `tail`, `O(1)` dequeue at `tail->next`) using only ONE `tail` pointer.",
          "Evaluating a postfix expression requires pushing operands onto a stack and popping 2 operands per binary operator.",
          "Linked lists allocate contiguous RAM blocks enabling `O(1)` random access via index arithmetic.",
          "Parenthesis matching needs `Theta(N)` worst-case stack space (`e.g. \"(((((...\"`)."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) hold cleanly (`single tail pointer in circular singly list handles O(1) Queue!`). (C) is false: linked lists use scattered heap nodes (`O(N)` random access)."
      },
      {
        id: "ds-s32-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Leaf Linked Record Capacity",
        syllabusTopic: "B+ Tree Calculations",
        question: "A B+ tree of leaf key+pointer capacity `3` (`each leaf holds up to 3 data keys`, min `ceil(3/2)` or `floor(3/2)` -> up to `3` keys) stores `29` records total. What is the **MINIMUM number of leaves** needed?",
        answer: 10,
        explanation: "With max `3` records per leaf, `ceil(29 / 3) = 10` leaves minimum (`9*3 + 2 = 29`)."
      },
      {
        id: "ds-s32-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph DFS Forest Connected Components",
        syllabusTopic: "DFS Spanning Forest Edges",
        question: "An undirected graph with `V = 25` vertices and `E = 40` edges has `4` connected components. How many **DFS tree edges** (`vs back edges`) are discovered when running DFS across the whole graph?",
        options: [
          "`24` tree edges and `16` back edges",
          "`21` tree edges and `19` back edges",
          "`25` tree edges and `15` back edges",
          "`40` tree edges and `0` back edges"
        ],
        answer: 1,
        explanation: "A spanning forest of `V = 25` vertices across `c = 4` components contains `V - c = 25 - 4 = 21` tree edges, leaving `E - 21 = 40 - 21 = 19` back edges."
      },
      {
        id: "ds-s32-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Open-Addressing Double Hashing Probe Step",
        syllabusTopic: "Double Hashing Calculations",
        question: "A `13`-slot hash table (`0..12`) uses `h_1(k) = k mod 13` and `h_2(k) = 1 + (k mod 11)`. Insert `26` (`h_1 = 0`), then `39` (`h_1 = 0`), then **`52`** (`h_1 = 0`) (`probe sequence (h_1 + i*h_2) mod 13`). At which slot index is **`52`** stored?",
        answer: 9,
        explanation: "`26` takes `0`. `39` (`h_1=0` full) uses `h_2(39) = 1 + (39 mod 11) = 1 + 6 = 7` -> takes `7`. `52` (`h_1=0` full) uses `h_2(52) = 1 + (52 mod 11) = 1 + 8 = 9` -> probes `9` (empty -> takes `9`)."
      },
      {
        id: "ds-s32-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Number of Permutations of Size 4",
        syllabusTopic: "Counting Valid Heaps",
        question: "How many **distinct binary Min-Heaps** (1-indexed complete binary tree arrays of length `4`) can be formed using the `4` keys `{1, 2, 3, 4}`?",
        answer: 3,
        explanation: "`1` must sit at root `H[1]`. Remaining `{2, 3, 4}` allocate to left subtree of root (`size 2`: `H[2]` and `H[4]`, requiring `H[2] < H[4]`) and right child `H[3]` (`size 1`). Choose 1 key for `H[3]` (`C(3, 1) = 3` ways), and the remaining 2 sort automatically into `H[2] < H[4]` -> exact `3` valid Min-Heaps!"
      },
      {
        id: "ds-s32-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Queue Underflow & Circular Empty Distinction",
        syllabusTopic: "Circular Queue Empty vs Full",
        question: "In a circular array of size `N` (`0..N-1`) using `front` and `rear`, why can't `front == rear` distinguish `Empty` from `Full` if ALL `N` slots are permitted to hold elements (`without an extra size/flag variable`)?",
        options: [
          "Modulo `%` fails when `front == 0`",
          "Because there are `N + 1` possible occupancy counts (`0..N` items) for only `N` distinct `(rear - front) mod N` relative offsets (`Pigeonhole Principle!`)",
          "`rear` overflows integer bounds",
          "C arrays cannot wrap around"
        ],
        answer: 1,
        explanation: "There are `N + 1` distinct states (`empty` plus `1..N` full), whereas relative distance `(rear - front) mod N` has only `N` residues — forcing either `1` unused sentinel slot (`N - 1` max) or an explicit counter/boolean."
      },
      {
        id: "ds-s32-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Trie Word Prefix Count Insertion",
        syllabusTopic: "Trie Data Structures",
        question: "A standard lowercase character Trie inserts `{\"to\", \"tea\", \"ted\", \"ten\", \"inn\"}`. How many **nodes** (including the root) have **2 or more children** (`branching internal nodes`)?",
        answer: 3,
        explanation: "Branching nodes with `>= 2` children: (1) `root` (`'t', 'i'`), (2) `'t'` (`'o', 'e'`), and (3) `'t'-'e'` (`'a', 'd', 'n'`). Exact `3` branching nodes."
      },
      {
        id: "ds-s32-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Maximum Sum Root-to-Leaf Path",
        syllabusTopic: "BST Structure & Paths",
        question: "Insert `{10, 5, 20, 3, 8, 15, 25, 7}` sequentially into an empty BST. What is the **MAXIMUM root-to-leaf path sum** (and compare left vs right branch)?",
        answer: 55,
        explanation: "Root-to-leaf paths: `10+5+3 = 18`, `10+5+8+7 = 30`, `10+20+15 = 45`, `10+20+25 = 55`. Max path sum = `55`."
      },
      {
        id: "ds-s32-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Fenwick Tree Point Update Indices",
        syllabusTopic: "Fenwick Tree (BIT)",
        question: "In a `1`-indexed Fenwick Tree (`BIT[1..N]`), updating index `i` via `update(i, delta)` advances to subsequent stored ranges using which bitwise update formula?",
        options: [
          "`i = i - (i & -i)`",
          "`i = i + (i & -i)`",
          "`i = i * 2`",
          "`i = (i + 1) / 2`"
        ],
        answer: 1,
        explanation: "Point update propagates upward to covering ancestors by repeatedly adding the lowest set bit (`i += i & -i`), whereas prefix query subtracts (`i -= i & -i`)."
      },
      {
        id: "ds-s32-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Bracket-Free Expression Count",
        syllabusTopic: "Infix to Postfix",
        question: "Convert `((A + B) * C - (D - E)) ^ (F + G)` to Postfix. What is the **1-based position** of the subtraction operator `-` from `(D - E)` (`the second '-' in the expression`)?",
        answer: 8,
        explanation: "Infix `((A+B)*C - (D-E))` converts to `A B + C * D E - -`. Indexing 1..8: `A(1) B(2) +(3) C(4) *(5) D(6) E(7) -(8)`, placing the inner `-` at position `8`."
      },
      {
        id: "ds-s32-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Minimum Internal Nodes at BH=4",
        syllabusTopic: "Red-Black Bounds",
        question: "What is the **MINIMUM number of internal nodes** in a Red-Black Tree whose black-height (`bh(root)`) is `4` (`excluding external NIL leaves`)?",
        answer: 15,
        explanation: "Minimum internal nodes occurs when all nodes are black and form a perfect binary tree of height `bh - 1`: `2^bh - 1 = 2^4 - 1 = 15`."
      },
      {
        id: "ds-s32-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Graph Adjacency Representation Advantage",
        syllabusTopic: "Graph Representations",
        question: "A graph has `V = 10,000` vertices and `E = 25,000` edges (`sparse graph`). Running Dijkstra's shortest paths using a Binary Min-Heap takes `O((V + E) log V)` **ONLY** if the graph is stored using:",
        options: [
          "Adjacency Matrix (`forces scanning 10,000 entries per vertex -> Omega(V^2)!`)",
          "**Adjacency Lists**",
          "Unsorted edge array scanned linearly per vertex",
          "Incidence Matrix (`V x E`)"
        ],
        answer: 1,
        explanation: "Adjacency Lists relax each vertex's exact incident edges (`sum deg(u) = Theta(E)`), avoiding the `Theta(V^2)` matrix row scans."
      }
    ]
  },

  // =========================================================================
  // SET 33: Mixed All-Topics DS Practice XIII
  // =========================================================================
  {
    setIndex: 32,
    title: "Set 33: Mixed All-Topics DS Practice XIII (Stacks, AVL, Hashing, Linked Lists, Heaps)",
    subtitle: "Full-syllabus GATE DS mix covering stack infix/prefix rules, skewed-to-AVL balances, heap K-way comparisons, linked list merges & hash load factor tradeoffs.",
    checklist: [
      "Linked lists, circular arrays, stacks & monotonic queues",
      "Binary trees, Catalan sequences, BSTs, AVL, Red-Black & B-Trees",
      "Heaps, hashing collisions, DSU & graph adjacency structures",
    ],
    traps: [
      "Inserting `N` elements into an empty **Binary Heap** one-by-one takes `O(N log N)` worst-case (`e.g. descending keys into Min-Heap!`), whereas bottom-up **Build-Heap** takes **`O(N)`**!",
      "In **Binary Search Trees**, replacing a deleted 2-child node with its **inorder successor** moves the leftmost node of the right subtree up (`preserving BST order`).",
    ],
    questions: [
      {
        id: "ds-s33-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Complete k-ary Tree Internal vs Leaf Nodes",
        syllabusTopic: "4-ary Full Tree Counting",
        question: "A strictly full `4`-ary tree (every internal node has `4` children) contains `37` leaves. How many **internal nodes** does it have?",
        answer: 12,
        explanation: "From `L = (k - 1)*I + 1`: `37 = (4 - 1)*I + 1 => 3I = 36 => I = 12`."
      },
      {
        id: "ds-s33-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Heapify Build Swaps Ascending into Max-Heap",
        syllabusTopic: "Build-Heap Exact Operations",
        question: "Convert `1`-indexed array `[0, 1, 2, 3, 4, 5, 6, 7]` (`strictly ascending 1..7`) into a **Max-Heap** via bottom-up `Build-Max-Heap` (`i = 3 down to 1`). How many **element swaps** occur?",
        answer: 4,
        explanation: "`i=3` (`3` vs `6,7`): swap `3<->7` (`1` swap: `[1,2,7,4,5,6,3]`). `i=2` (`2` vs `4,5`): swap `2<->5` (`1` swap: `[1,5,7,4,2,6,3]`). `i=1` (`1` vs `5,7`): swap `1<->7` (`[7,5,1,4,2,6,3]`), then `1` (`at 3`) swaps `1<->6` (`2` swaps at `i=1`). Total `1 + 1 + 2 = 4` swaps."
      },
      {
        id: "ds-s33-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Buffer Full vs Empty Sentinel",
        syllabusTopic: "Circular Queue Sizing",
        question: "A circular queue implemented over `int Q[16]` uses `(rear + 1) % 16 == front` as its full condition (`no external count variable`). What is the **maximum number of elements** it can simultaneously hold?",
        options: [
          "`16`",
          "`15`",
          "`14`",
          "`8`"
        ],
        answer: 1,
        explanation: "One array slot remains perpetually unused to differentiate `front == rear` (empty) from full, leaving `16 - 1 = 15` usable slots."
      },
      {
        id: "ds-s33-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Lookup Probes",
        syllabusTopic: "Hash Table Search Cost",
        question: "A `10`-slot linear-probing hash table (`h(k) = k mod 10`) holds `{24 at 4, 34 at 5, 16 at 6, 44 at 7}` (`all other slots empty`). If you call `Search(54)` (`unsuccessful search`, stops when hitting empty slot `8`), how many **table slots** (`4, 5, 6, 7, 8`) are inspected?",
        answer: 5,
        explanation: "`54 mod 10 = 4`: probes `4 (24), 5 (34), 6 (16), 7 (44), 8 (empty)` -> `5` slot inspections."
      },
      {
        id: "ds-s33-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Construction Postorder End Value",
        syllabusTopic: "BST Traversals Comparison",
        question: "Insert `{25, 15, 35, 10, 20, 30, 40}` into an empty BST. Compute the **sum of the first `2` elements** in its **Postorder** traversal.",
        answer: 30,
        explanation: "Postorder visits left subtree of `15` (`10` then `20` then `15`), right subtree of `35` (`30, 40, 35`), root `25`: `[10, 20, 15, 30, 40, 35, 25]`. First two elements: `10 + 20 = 30`."
      },
      {
        id: "ds-s33-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Priority Queue Build Time Contrast",
        syllabusTopic: "O(N) vs O(N log N) Heap Creation",
        question: "Which statement compares inserting `N` unsorted keys into a Binary Heap **repeatedly top-down** vs calling **`Build-Heap` bottom-up**?",
        options: [
          "Both take `Theta(N)` worst-case time",
          "Repeated top-down `Insert` takes `O(N log N)` worst case; bottom-up `Build-Heap` takes **`Theta(N)`** worst case",
          "Bottom-up `Build-Heap` takes `O(N log N)` worst case",
          "Repeated top-down `Insert` takes `O(N)` worst case"
        ],
        answer: 1,
        explanation: "Bottom-up `Build-Heap` weights `siftDown` by tree height (`mostly leaves at height 0`), summing `sum_{h} ceil(N / 2^(h+1)) * O(h) = Theta(N)`."
      },
      {
        id: "ds-s33-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Doubly Linked Palindrome / Split Node Index",
        syllabusTopic: "Linked Lists Traversal",
        question: "A singly linked list has `7` nodes `[10, 20, 30, 40, 50, 60, 70]`. Reverse ONLY the sublist from position `2` to `5` (`1-indexed`, giving `[10, 50, 40, 30, 20, 60, 70]`). What is the sum of the values at positions `2` and `4` afterward?",
        answer: 80,
        explanation: "After reversing nodes `2..5`: `[10, 50, 40, 30, 20, 60, 70]`. Position 2 = `50`, position 4 = `30`. Sum `50 + 30 = 80`."
      },
      {
        id: "ds-s33-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Monotonic Stack Daily Temperatures Wait",
        syllabusTopic: "Next Greater Distance Stack",
        question: "Daily temperatures are `T = [73, 74, 75, 71, 69, 72, 76, 73]`. For each day `i`, `wait[i]` is the number of days until a strictly warmer temperature (`0` if none). Compute **`wait[0] + wait[2] + wait[3]`**.",
        answer: 7,
        explanation: "`wait[0]` (`73->74` at 1) = `1`. `wait[2]` (`75->76` at 6) = `4`. `wait[3]` (`71->72` at 5) = `2`. Sum `1 + 4 + 2 = 7`."
      },
      {
        id: "ds-s33-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL & BST Tree Properties MSQ",
        syllabusTopic: "Tree Invariants",
        question: "Which statements about AVL trees and BSTs are **TRUE**? (Choose ALL that apply)",
        options: [
          "Every AVL tree is also a valid Binary Search Tree.",
          "Deleting the root of an `N`-node AVL tree preserves balanced AVL height bounds after `O(log N)` worst-case rotations.",
          "An unbalanced BST of `N` nodes always has height `Theta(log N)`.",
          "Searching for a key not present in an `N`-node AVL tree takes `O(log N)` worst-case time."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) hold strictly. (C) is false: an unbalanced BST can skew to height `N - 1` (`Theta(N)`)."
      },
      {
        id: "ds-s33-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Splitting Promotions Count",
        syllabusTopic: "B-Tree Insert Split Mechanics",
        question: "A B-tree of order `m = 3` (`2-3 tree`: max `2` keys per node, splits cleanly on a 3rd key) starts empty and inserts keys `{1, 2, 3, 4, 5, 6, 7}` sequentially. How many **total nodes** (`root + internal + leaves`) exist after inserting `7`?",
        answer: 7,
        explanation: "`1,2` -> `[1,2]`. `+3` -> root `[2]`, leaves `[1],[3]`. `+4` -> `[3,4]`. `+5` -> right leaf splits (`promotes 4`), root `[2,4]`, leaves `[1],[3],[5]`. `+6` -> `[5,6]`. `+7` -> right leaf splits (`promotes 6` into root `[2,4,6]` -> root overflows and splits promoting `4`!): new root `[4]`, internal `[2]` (leaves `[1],[3]`) and `[6]` (leaves `[5],[7]`) -> `1 + 2 + 4 = 7` nodes!"
      },
      {
        id: "ds-s33-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Graph BFS Shortest-Path Edges",
        syllabusTopic: "Graph BFS Properties",
        question: "In BFS on an unweighted graph `G` starting from vertex `s`, if two neighbors `x` and `y` both discover unvisited vertex `z`, which discovers `z` FIRST?",
        options: [
          "The vertex closer to `s` (or if equidistant, whichever appeared earlier in the FIFO queue!)",
          "Always the larger vertex ID",
          "Whichever has smaller `out_deg`",
          "BFS discovers `z` multiple times (`once per neighbor`)"
        ],
        answer: 0,
        explanation: "FIFO ordering guarantees earlier layers (smaller distances) dequeue before deeper layers, and vertices mark `visited` immediately upon enqueue so `z` enters the queue once."
      },
      {
        id: "ds-s33-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · d-ary Min-Heap Parent Index Calculation",
        syllabusTopic: "d-ary Heap Indexing",
        question: "In a `0`-indexed **`5`-ary Min-Heap**, what is the index of the **parent** of node `i = 47`?",
        answer: 9,
        explanation: "`parent(47) = floor((47 - 1) / 5) = floor(46 / 5) = 9` (`children of 9 sit at 46..50`)."
      },
      {
        id: "ds-s33-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Multi-Digit Evaluation",
        syllabusTopic: "Postfix Stack Trace",
        question: "Evaluate the postfix expression `100 20 5 * - 12 3 / +`.",
        answer: 4,
        explanation: "`20 * 5 = 100`; `100 - 100 = 0`; `12 / 3 = 4`; `0 + 4 = 4`."
      },
      {
        id: "ds-s33-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Array vs Linked List Deletion Time",
        syllabusTopic: "Time Complexity Comparison",
        question: "Deleting the element at index `0` (`front`) from an `N`-element dynamic **Array** vs a **Singly Linked List** (`with head pointer`) takes:",
        options: [
          "`O(1)` in Array and `O(N)` in Linked List",
          "`Theta(N)` in Array (`shifts N - 1 elements left`) and **`O(1)`** in Linked List (`updates head = head->next`)",
          "`O(1)` in both",
          "`Theta(N)` in both"
        ],
        answer: 1,
        explanation: "Removing `arr[0]` shifts all `N - 1` subsequent entries (`Theta(N)`), whereas unlinking `head` in a linked list updates one pointer in `O(1)`."
      },
      {
        id: "ds-s33-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Chained Hash Table Average Search With Uneven Slots",
        syllabusTopic: "Chained Bucket Distribution",
        question: "A `5`-bucket hash table holds `10` keys across buckets with chain lengths `[3, 1, 4, 0, 2]`. How many **key comparisons** occur in total if you perform ONE successful search for EACH of the `10` keys (`where searching a chain of length L sums 1 + 2 + ... + L comparisons`), divided by `10` (`compute total comparisons = sum L_i*(L_i+1)/2`)?",
        answer: 20,
        explanation: "Chain comparison sums: `3*(4)/2 = 6`; `1*(2)/2 = 1`; `4*(5)/2 = 10`; `0`; `2*(3)/2 = 3`. Total comparisons = `6 + 1 + 10 + 0 + 3 = 20` (`average 2.0 per key`)."
      },
      {
        id: "ds-s33-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Symmetric Lower-Upper Diagonal Count",
        syllabusTopic: "Packed Array Size",
        question: "How many array cells are required to store an `11 x 11` **diagonal matrix** (`non-zero only at i == j`) vs a `11 x 11` **lower triangular matrix** (`i >= j`) — compute `size(lower_tri) - size(diag)`?",
        answer: 55,
        explanation: "Diagonal needs `11`. Lower triangular needs `11 * 12 / 2 = 66`. Difference `66 - 11 = 55` (strictly below diagonal: `11 * 10 / 2 = 55`)."
      },
      {
        id: "ds-s33-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree Level-Order Width & Queue Bound",
        syllabusTopic: "BFS Tree Width",
        question: "What is the **MAXIMUM number of nodes** that can appear at level `k` (`root at level 0`) of ANY binary tree?",
        options: [
          "`2^k - 1`",
          "`2^k`",
          "`2^(k + 1) - 1`",
          "`k + 1`"
        ],
        answer: 1,
        explanation: "Root at level `0` has `2^0 = 1` node, level `1` up to `2^1 = 2`, level `k` up to `2^k` nodes."
      },
      {
        id: "ds-s33-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Segment Tree Range Sum Query Nodes Visited",
        syllabusTopic: "Segment Tree Range Query",
        question: "In a `1`-indexed Segment Tree over `[1..8]` (`root [1..8]` = node `1`), a query for `[2..7]` decomposes into how many **terminal matching segments** (`where query completely covers node range`, summing `[2..2], [3..4], [5..6], [7..7]`)?",
        answer: 4,
        explanation: "Segment tree dyadic split of `[2..7]`: `[1..4]` keeps `[2..2]` (`right leaf of [1..2]`) + `[3..4]`; `[5..8]` keeps `[5..6]` + `[7..7]` (`left leaf of [7..8]`). Exact `4` matching tree segments."
      },
      {
        id: "ds-s33-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Union-Find Connected Components Countdown",
        syllabusTopic: "DSU Component Count Tracking",
        question: "`15` initially isolated vertices (`15` components) run `8` `Union(u, v)` calls. Exactly `3` of those calls find `Find(u) == Find(v)` (`same component, no merge`), while the remaining `5` merge distinct components. How many **disjoint components remain**?",
        answer: 10,
        explanation: "Every successful merge reduces component count by `1`: `15 - 5 = 10` components."
      },
      {
        id: "ds-s33-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap to Max-Heap Conversion Cost",
        syllabusTopic: "Heap Conversion Complexity",
        question: "Given an arbitrary `N`-element **Min-Heap** array, what is the optimal worst-case time complexity to convert it into a **Max-Heap**?",
        options: [
          "`Theta(N^2)`",
          "`Theta(N log N)`",
          "**`Theta(N)`** (`simply run bottom-up Build-Max-Heap ignoring previous min-heap order!`)",
          "`Theta(log N)`"
        ],
        answer: 2,
        explanation: "Building a Max-Heap bottom-up from ANY array takes `Theta(N)` time — independent of the fact that the array happened to satisfy Min-Heap order beforehand!"
      }
    ]
  },

  // =========================================================================
  // SET 34: Mixed All-Topics DS Practice XIV
  // =========================================================================
  {
    setIndex: 33,
    title: "Set 34: Mixed All-Topics DS Practice XIV (AVL, Hashing, Stacks, Trees, Graphs)",
    subtitle: "Full-syllabus GATE DS mix featuring AVL min-nodes recurrence, chained vs probed hashing comparisons, expression prefix conversion, circular queue wrap & BST postorder checks.",
    checklist: [
      "Stacks, queues, deques & polynomial/sparse matrix layouts",
      "Trees, BSTs, AVL, Red-Black & B+ Tree index math",
      "Binary/d-ary heaps, open addressing & DFS/BFS graph traversal properties",
    ],
    traps: [
      "When evaluating **Prefix** expressions (`unlike Postfix!`), scan **RIGHT-TO-LEFT** pushing operands onto a stack (`popping left_op FIRST, right_op SECOND`)!",
      "In a **BST**, the maximum key CANNOT have a right child (just as minimum CANNOT have a left child).",
    ],
    questions: [
      {
        id: "ds-s34-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · AVL Height From Node Count Inverse",
        syllabusTopic: "AVL Height Bound",
        question: "An AVL tree has `35` nodes. What is the **MAXIMUM** possible height (`edges, root height 0`) it can have?",
        answer: 6,
        explanation: "Since `N(5) = 20`, `N(6) = 33 <= 35`, and `N(7) = 1 + 33 + 20 = 54 > 35`, maximum height = `6`."
      },
      {
        id: "ds-s34-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Prefix Evaluation Right-to-Left Subtraction Order",
        syllabusTopic: "Prefix Evaluation Order",
        question: "Evaluate the prefix expression `/ - 20 8 * 2 3` (`note non-commutative - and /!`). What integer value results?",
        answer: 2,
        explanation: "`- 20 8 = 20 - 8 = 12`; `* 2 3 = 6`; `/ 12 6 = 12 / 6 = 2`."
      },
      {
        id: "ds-s34-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Red-Black Tree Height Upper Bound Check",
        syllabusTopic: "RB-Tree Max Depth",
        question: "For a Red-Black tree storing `N = 15` internal keys, what is the strict theoretical upper bound `floor(2 * log2(N + 1))` on its height?",
        options: [
          "`4`",
          "`6`",
          "`8` (`since 2 * log2(16) = 2 * 4 = 8`)",
          "`15`"
        ],
        answer: 2,
        explanation: "Theorem: every RB tree with `N` internal nodes has height `h <= 2 log2(N + 1) = 2 * log2(16) = 8` (`root-to-NULL-leaf edges`)."
      },
      {
        id: "ds-s34-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Deque Wrap Indexing",
        syllabusTopic: "Circular Deque Operations",
        question: "A circular deque array `D[0..7]` (`size 8`) currently has `front = 2`, `rear = 5`. Execute `push_front()`, `push_front()`, `pop_back()`. Assuming `push_front` decrements `(front - 1 + 8) % 8` and `pop_back` decrements `(rear - 1 + 8) % 8`, compute `front * 10 + rear`.",
        answer: 4,
        explanation: "`push_front` twice: `front` moves `2 -> 1 -> 0`. `pop_back` once: `rear` moves `5 -> 4`. Output `0 * 10 + 4 = 4`."
      },
      {
        id: "ds-s34-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Heapify Worst-Case Sift-Up Insert",
        syllabusTopic: "Heap Insertion Swaps",
        question: "Start with 1-indexed Max-Heap `[80, 60, 70, 30, 50, 40, 20]` (`7` nodes). Insert `90` at index `8`. How many **swaps** bubble `90` up to the root?",
        answer: 3,
        explanation: "`90` inserts at `H[8]`, swaps with `H[4]=30` (`#1`), swaps with `H[2]=60` (`#2`), swaps with `H[1]=80` (`#3`). Exact `3` swaps."
      },
      {
        id: "ds-s34-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Circular Linked List vs Linear Singly List",
        syllabusTopic: "Linked List Variants",
        question: "Which advantage holds uniquely for a **Doubly Linked List** over a **Singly Linked List** (`with head and tail pointers only`)?",
        options: [
          "Consumes less memory per node",
          "Deleting the **tail node** (`updating tail to tail->prev`) takes `O(1)` instead of `Theta(N)`!",
          "Enables `O(1)` indexing of arbitrary `k`-th node",
          "Prevents cycle formation"
        ],
        answer: 1,
        explanation: "A singly linked list with `tail` still needs `Theta(N)` to locate the predecessor of `tail` upon `deleteTail()`, whereas doubly linked `tail->prev` makes `deleteTail()` `O(1)`."
      },
      {
        id: "ds-s34-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Linear Probing Key Removal Re-hash Shift",
        syllabusTopic: "Hash Table Linear Probing",
        question: "Keys `{12, 13, 22, 32}` are inserted in order into a `10`-slot table (`h(k) = k mod 10`, linear probing). How many **total failed slot collisions** occur across the `4` insertions?",
        answer: 5,
        explanation: "`12 -> 2` (`0` collisions). `13 -> 3` (`0` collisions). `22` hits `2` (`13` at `3`!) -> probes `2, 3` (`2` collisions) -> lands at `4`. `32` hits `2, 3, 4` (`3` collisions) -> lands at `5`. Total collisions = `0 + 0 + 2 + 3 = 5`."
      },
      {
        id: "ds-s34-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · BST Kth Smallest Augmentation Sum",
        syllabusTopic: "Order-Statistic Tree Rank",
        question: "In an Order-Statistic BST storing `size(u)` = nodes in subtree rooted at `u`, root `50` has `size(50->left) = 6`, `50->right = 70`, and `size(70->left) = 3`. What is the **1-based rank (`1..N`)** of key **`70`** in sorted order?",
        answer: 11,
        explanation: "Before `70` come: left subtree of `50` (`6` nodes), `50` itself (`1` node), and left subtree of `70` (`3` nodes) -> `6 + 1 + 3 = 10` strictly smaller keys, so `70` has rank `11`."
      },
      {
        id: "ds-s34-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Expression Trees & Stacks MSQ",
        syllabusTopic: "Expression Parsing MSQ",
        question: "Which statements about Expression Trees and Stacks are **TRUE**? (Choose ALL that apply)",
        options: [
          "The **Postorder** traversal of an expression tree yields Reverse Polish (Postfix) notation.",
          "The **Preorder** traversal of an expression tree yields Polish (Prefix) notation.",
          "Every leaf in a valid binary arithmetic expression tree is an **operand**, and every internal node is an **operator**.",
          "The **Inorder** traversal of an expression tree always avoids needing parentheses even for mixed `+` and `*`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are exact. (D) is false: raw Inorder flattens `(A + B) * C` into `A + B * C` unless explicit parentheses are emitted around subtrees."
      },
      {
        id: "ds-s34-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Minimum Leaves at Height 2",
        syllabusTopic: "B+ Tree Order Bounds",
        question: "An order `m = 6` B+ tree (`non-root internal nodes have >= ceil(6/2) = 3 children; root >= 2 children`) has `height = 2` (`level 0 root, level 1 internal, level 2 leaves`). What is the **MINIMUM number of leaf nodes** at level 2?",
        answer: 6,
        explanation: "Minimum internal nodes at level 1 = `2` (children of root). Each level-1 internal node has at least `3` leaf children -> `2 * 3 = 6` minimum leaves."
      },
      {
        id: "ds-s34-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · DFS vs Topological Order Identification",
        syllabusTopic: "DAG Traversals",
        question: "In a DAG `G`, if there is a directed path from `u` to `v` (`u -> ... -> v`), which DFS timing relationship is **GUARANTEED** regardless of traversal starting vertex order?",
        options: [
          "`d[u] < d[v]` always",
          "`f[u] > f[v]` (`finish time of u is ALWAYS strictly greater than finish time of v!`)",
          "`f[u] < f[v]` always",
          "`d[u] > f[v]` always"
        ],
        answer: 1,
        explanation: "Because `G` is acyclic, `(u, v)` cannot have `v` finish AFTER `u` (`if v was discovered before u, v finishes before u is ever entered; if u enters first, v finishes inside u's call!`). Hence `f[u] > f[v]` ALWAYS."
      },
      {
        id: "ds-s34-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Hash Load Factor Separate Chaining Variance/Mean",
        syllabusTopic: "Hash Table Sizing",
        question: "A chained hash table requires average unsuccessful search length `<= 2.5` probes (`load factor alpha = n / m <= 2.5`). For `n = 1000` keys under uniform hashing, what is the **MINIMUM table capacity `m`** required?",
        answer: 400,
        explanation: "`1000 / m <= 2.5 => m >= 1000 / 2.5 = 400`."
      },
      {
        id: "ds-s34-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Sparse Row-Major 3D Array Offset",
        syllabusTopic: "3D Array Index Formula",
        question: "In C (`row-major`), array `short B[3][4][5]` (`sizeof(short) = 2`) has base address `4000`. What is the byte address of **`B[2][1][3]`**?",
        answer: 4096,
        explanation: "Element offset = `2*(4*5) + 1*5 + 3 = 40 + 5 + 3 = 48` shorts. Byte address = `4000 + 48 * 2 = 4096`."
      },
      {
        id: "ds-s34-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Queue Using Circular vs Linked Growth",
        syllabusTopic: "Queue Implementation Tradeoffs",
        question: "If queue size fluctuates unpredictably from `10` to `10^6`, which implementation avoids sudden `O(N)` resize stalls on enqueue?",
        options: [
          "Doubling circular array",
          "**Singly Linked List** (`maintaining front & rear pointers — O(1) strict worst-case per enqueue/dequeue`)",
          "Fixed small array",
          "Sorted array"
        ],
        answer: 1,
        explanation: "Linked list queues never copy/resize arrays (`strict worst-case O(1)` per operation, whereas doubling arrays have `O(N)` worst-case latency spikes on resize)."
      },
      {
        id: "ds-s34-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Heap Second Largest in Min-Heap Size 10",
        syllabusTopic: "Min-Heap Largest Elements",
        question: "Consider a `1`-indexed Min-Heap `[2, 5, 4, 10, 8, 7, 6, 15, 12, 9]`. What is the **2nd LARGEST** element in this heap?",
        answer: 12,
        explanation: "Elements sorted descending: `15, 12, 10, 9, ...`. The 2nd largest element is `12` (at leaf index `9`)."
      },
      {
        id: "ds-s34-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Balance After RL Double Rotation",
        syllabusTopic: "AVL RL Rotation",
        question: "Insert `{10, 30, 20}` into an empty AVL tree (`triggers RL double rotation at 10`). Afterward, insert `{5, 25, 35}`. What is `root + root->right->key`?",
        answer: 50,
        explanation: "After `10, 30, 20` RL rotation: root = `20`, left = `10`, right = `30`. Next `5` goes left of `10`; `25` goes left of `30`; `35` goes right of `30` (completely balanced!). `root = 20`, `root->right = 30`. Sum `20 + 30 = 50`."
      },
      {
        id: "ds-s34-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree Structural Catalan Count vs BST Count",
        syllabusTopic: "Unlabeled vs Labeled Binary Trees",
        question: "How many **labeled** binary trees (`not BSTs — any key may go in any node!`) can be constructed from `3` distinct keys `{A, B, C}`?",
        options: [
          "`5` (`Catalan C_3`)",
          "`6` (`3!`)",
          "`30` (`5 unlabeled shapes * 3! labelings = 5 * 6 = 30`)",
          "`15`"
        ],
        answer: 2,
        explanation: "There are `C_3 = 5` unlabeled binary tree shapes, each of whose `3` positions can receive `3! = 6` permutations of `{A, B, C}`, giving `5 * 6 = 30` labeled binary trees (`only 5 of which are valid BSTs`)."
      },
      {
        id: "ds-s34-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree Minimum Leaves for Height 4",
        syllabusTopic: "Binary Tree Leaves Extremes",
        question: "What is the **MINIMUM** number of leaves (`nodes with 0 children`) in a non-empty binary tree of height `4` (`root height 0`), and what is the **MAXIMUM** — compute `max_leaves - min_leaves`?",
        answer: 15,
        explanation: "Min leaves at height `4` = `1` (a 5-node skewed path). Max leaves at height `4` = `2^4 = 16` (perfect tree). Difference `16 - 1 = 15`."
      },
      {
        id: "ds-s34-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Disjoint Set Reverse Rank Upper Bound",
        syllabusTopic: "Union-by-Rank Height Proof",
        question: "With Union-by-Rank (`no path compression`), if a tree root attains `rank = 5`, what is the **MINIMUM number of nodes** that tree MUST contain (`2^rank`)?",
        answer: 32,
        explanation: "Induction invariant for Union-by-Rank: a tree of `rank r` contains at least `2^r` nodes. For `r = 5`: `2^5 = 32` nodes."
      },
      {
        id: "ds-s34-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Complexity & Invariant Review MSQ",
        syllabusTopic: "All-Modules Verification",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "A Min-Heap can be used directly as a priority queue for Dijkstra's shortest-path algorithm.",
          "A Trie can check whether a query string of length `L` is a prefix of ANY stored word in `O(L)` time.",
          "In a doubly linked list, `Insert-After(node, val)` takes `O(1)` time.",
          "Deleting an arbitrary element from a Min-Heap without knowing its index (`searching by value first`) takes `O(log N)` worst case."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold cleanly. (D) is false: without an auxiliary hash map storing positions, finding an arbitrary value inside a Min-Heap scans `Theta(N)` array slots!"
      }
    ]
  },

  // =========================================================================
  // SET 35: Mixed All-Topics DS Practice XV
  // =========================================================================
  {
    setIndex: 34,
    title: "Set 35: Mixed All-Topics DS Practice XV (Comprehensive DS Mechanics)",
    subtitle: "Full-syllabus GATE DS mix covering multi-tree traversals, hashing tombstone issues, stack-permutation counting, sparse matrices, AVL balancing & heap extract bounds.",
    checklist: [
      "Sparse grids, circular buffers, XOR/doubly lists & stack applications",
      "BST bounds, AVL single/double rotations, RB trees & B+ trees",
      "Binary/Fibonacci heaps, hashing probing & BFS/DFS tree properties",
    ],
    traps: [
      "If a B-Tree leaf splits into left + right without duplicating median (`unlike B+`), searching STILL finds internal keys at internal nodes cleanly (`always verify B vs B+`).",
      "Deleting elements via **tombstones** in linear probing keeps `Search` working yet degrades search cost as tombstones accumulate (`until periodic rehashing cleans them out`).",
    ],
    questions: [
      {
        id: "ds-s35-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed DS · Stack Underflow Prevention Boundary",
        syllabusTopic: "Stack Operations Trace",
        question: "Starting with an empty stack, sequence `Push, Push, Pop, Push, Push, Push, Pop, Pop, Push, Pop` executes. What is the **final size** of the stack (`total elements left`)?",
        answer: 2,
        explanation: "Push count = `6` (`1+1-1+1+1+1-1-1+1-1 = 2`). Pop count = `4` (never underflows: depths `1,2,1,2,3,4,3,2,3,2`). Final size = `2`."
      },
      {
        id: "ds-s35-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Tree Height From Postorder+Inorder",
        syllabusTopic: "Tree Reconstruction & Height",
        question: "A binary tree has `Inorder: [D, B, E, A, F, C]` and `Postorder: [D, E, B, F, C, A]`. What is the **height** (`edges on longest root-to-leaf path`) of this tree?",
        answer: 2,
        explanation: "Root `A` splits Inorder into Left `[D, B, E]` (`Post [D, E, B]` -> root `B`, leaves `D, E`) and Right `[F, C]` (`Post [F, C]` -> root `C`, left leaf `F`). Longest path e.g. `A -> B -> D` has `2` edges."
      },
      {
        id: "ds-s35-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Separate Chaining Deletion Complexity",
        syllabusTopic: "Chained Hash Tables",
        question: "If a hash table with **separate chaining** uses doubly linked lists per bucket (`alpha = N / M`), deleting a key given a pointer/search lookup takes expected time:",
        options: [
          "`Theta(N)` always",
          "`Theta(1 + alpha)` (expected bucket search `O(1 + alpha)` + `O(1)` doubly-list unlink)",
          "`Theta(M)`",
          "`O(log N)` always"
        ],
        answer: 1,
        explanation: "Unlike linear probing (which needs tombstones or cyclic shifts), chaining simply searches the `O(1 + alpha)` bucket and unlinks in `O(1)`."
      },
      {
        id: "ds-s35-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Insertion Into Partial Heap",
        syllabusTopic: "Min-Heap Insert Trace",
        question: "In 1-indexed Min-Heap `[5, 12, 8, 20, 15, 14, 10]`, insert **`3`**, then insert **`7`**. What is **`H[1] + H[2] + H[4]`** afterward?",
        answer: 15,
        explanation: "Insert `3` at `H[8]`: bubbles past `20(4) -> 12(2) -> 5(1)` (`[3,5,8,12,15,14,10,20]`). Insert `7` at `H[9]`: bubbles past `12(4)` and stops under `5(2)` (`[3,5,8,7,15,14,10,20,12]`). Thus `H[1]=3, H[2]=5, H[4]=7` -> sum `3 + 5 + 7 = 15`."
      },
      {
        id: "ds-s35-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Circular Queue Next Index Step",
        syllabusTopic: "Circular Buffer Mechanics",
        question: "An `N = 10` slot circular array (`0..9`) has `front = 8` and `rear = 2`. Items are dequeued until ONLY `2` items remain (`front` advances, `rear` stays `2`). What index does `front` point to now (`assuming occupied slots were 8,9,0,1,2 initially -> 5 items`)?",
        answer: 1,
        explanation: "Occupied slots initially `8, 9, 0, 1, 2` (`5` items). Leaving `2` items (`1, 2`) pops `8, 9, 0` (`3` dequeues), leaving `front = 1`."
      },
      {
        id: "ds-s35-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Threaded Binary Tree Advantage",
        syllabusTopic: "Threaded Trees",
        question: "In a **right-threaded binary tree**, every node whose original `right` child pointer was `NULL` stores:",
        options: [
          "A pointer to the root",
          "A pointer (thread) to its **inorder successor** (except the last node, which keeps `NULL`)",
          "A pointer to its parent always",
          "A pointer to its preorder successor"
        ],
        answer: 1,
        explanation: "Right-threading points empty right fields to the node's **inorder successor** (tagged via a boolean `isThread` bit) for stack-free inorder traversal."
      },
      {
        id: "ds-s35-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B-Tree Max Height vs Order Formula",
        syllabusTopic: "B-Tree Indexing Bounds",
        question: "A B-tree of order `m = 10` (`ceil(10/2) = 5` min children for non-root internal nodes) stores `N = 49` keys. What is the **MAXIMUM possible height** (`root level 0`, note `N_min(h) = 2 * 5^h - 1`)?",
        answer: 2,
        explanation: "`t = 5`: `N_min(0) = 1`; `N_min(1) = 2(5) - 1 = 9`; `N_min(2) = 2(25) - 1 = 49 <= 49`; `N_min(3) = 2(125) - 1 = 249 > 49`. Maximum height `h = 2`."
      },
      {
        id: "ds-s35-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · AVL Tree Insert Reverse Sorted Keys Rotations",
        syllabusTopic: "AVL Descending Sequence",
        question: "Insert `{70, 60, 50, 40, 30}` in strictly descending order into an initially empty AVL tree. How many total single **LL** rotations occur?",
        answer: 2,
        explanation: "`70, 60, 50` triggers LL at `70` (`rot #1 -> root 60(50, 70)`). `+40` (balanced). `+30` makes `BF(50) = +2` (`left of 40`), triggering LL at `50` (`rot #2 -> 60's left becomes 40(30, 50)`). Notice `BF(60) = 2 - 1 = +1` (remains balanced!). Total = `2` LL rotations."
      },
      {
        id: "ds-s35-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Linked List vs Array Cache & Splits MSQ",
        syllabusTopic: "Memory Representations MSQ",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Contiguous arrays allow `O(1)` random element indexing via `base + i * elem_size`.",
          "Inserting a node at an arbitrary known interior pointer in a doubly linked list does NOT shift other nodes in memory (`pointer-stable iterators!`).",
          "Sparse matrices with `98%` zeros save substantial RAM when stored in Compressed Sparse Row (`CSR`) format compared to dense 2D arrays.",
          "Finding the `K`-th element from the end of a `N`-node singly linked list requires sorting the list first."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are exact memory-structure facts. (D) is false: a simple two-pointer `K`-gap runner finds the `K`-th node from the end in ONE `O(N)` pass (`no sorting`)."
      },
      {
        id: "ds-s35-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Graph BFS Reachable Vertex Count at Distance <= 2",
        syllabusTopic: "BFS Distance Layering",
        question: "Undirected graph `G` has `6` vertices `{0..5}` and edges `(0,1), (0,2), (1,3), (1,4), (2,4), (3,5)`. Starting BFS at vertex `0`, how many vertices (`INCLUDING 0 itself`) have shortest distance **`<= 2`** from `0`?",
        answer: 5,
        explanation: "`d(0)=0`, `d(1)=1`, `d(2)=1`, `d(3)=2`, `d(4)=2`, while `d(5)=3` (`via 0-1-3-5`). Thus `5` vertices `{0, 1, 2, 3, 4}` have distance `<= 2`."
      },
      {
        id: "ds-s35-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Postfix Conversion Precedence Left-Associative",
        syllabusTopic: "Infix to Postfix",
        question: "What is the postfix form of `A - B + C * D / E` (`all standard left-associative binary operators`)?",
        options: [
          "`A B - C D * E / +`",
          "`A B C D * E / + -`",
          "`A B + C - D E * /`",
          "`A B - C D * + E /`"
        ],
        answer: 0,
        explanation: "`A - B` computes first (`A B -`) because `-` and `+` associate left-to-right! Then `C * D / E` (`C D * E /`) adds on: `A B - C D * E / +`."
      },
      {
        id: "ds-s35-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Binary Search Tree Valid Level-Order Check",
        syllabusTopic: "BST Depth & Structure",
        question: "A balanced BST has `15` nodes (`perfect tree, levels 0..3`) holding keys `1..15`. How many nodes reside at depth **`<= 2`** (`levels 0, 1, 2`)?",
        answer: 7,
        explanation: "Level 0 (`1`) + Level 1 (`2`) + Level 2 (`4`) = `7` nodes (`2^3 - 1 = 7`)."
      },
      {
        id: "ds-s35-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Quadratic Probing Period on Non-Prime Composite",
        syllabusTopic: "Quadratic Probing Pitfall",
        question: "In an `m = 8` slot table (`0..7`), probe offsets `i^2 mod 8` (`for i = 0, 1, 2, 3, ...`) visit how many **distinct residues** modulo `8` in total across all `i >= 0`?",
        answer: 3,
        explanation: "Squares mod `8`: `0^2=0`, `1^2=1`, `2^2=4`, `3^2=1`, `4^2=0`, ... ONLY `{0, 1, 4}` (`3` distinct slots out of `8`!) are ever reachable — showing why composite `m` with `i^2` misses over half the table!"
      },
      {
        id: "ds-s35-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed DS · Stack-Based Undo/Redo Complexity",
        syllabusTopic: "Dual Stack Operations",
        question: "Text editors implement multi-level Undo & Redo using TWO stacks (`undoStack`, `redoStack`). Each `Undo()` (`pop undo -> push redo`), `Redo()` (`pop redo -> push undo`), or new `Edit()` (`push undo, clear redo?`) runs in amortized/single-op time:",
        options: [
          "`O(N)` per Undo",
          "`O(1)` per Undo / Redo (`with O(N)` clear amortized across prior pushes`)",
          "`O(log N)`",
          "`O(N^2)`"
        ],
        answer: 1,
        explanation: "Single stack pop+push operations run in `O(1)` worst-case time (`clearing redo stack amortizes against the pushes that filled it`)."
      },
      {
        id: "ds-s35-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Min-Heap Number of Comparisons to Find Max",
        syllabusTopic: "Heap Extremal Comparisons",
        question: "In an `N = 20` node **Min-Heap** (`keys distinct`), suppose we ONLY examine the leaves (`no parent can be global max`). What is the **MINIMUM number of comparisons** needed to find the maximum among all `10` leaves?",
        answer: 9,
        explanation: "Leaves sit at indices `11..20` (`10` candidates). Finding the maximum of `10` unordered leaf elements always takes exactly `10 - 1 = 9` comparisons."
      },
      {
        id: "ds-s35-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Tree Level-Order Sum of Odd Depth Nodes",
        syllabusTopic: "Binary Tree Level Sum",
        question: "In the `7`-node complete binary tree `[10, 5, 15, 2, 7, 12, 20]` (`root 10 at depth 0, children 5 & 15 at depth 1, leaves at depth 2`), compute the absolute difference `|sum(odd_depth) - sum(even_depth)|`.",
        answer: 31,
        explanation: "Odd depth (`depth 1`): `5 + 15 = 20`. Even depths (`depth 0 + depth 2`): `10 + (2 + 7 + 12 + 20) = 10 + 41 = 51`. Absolute difference `|20 - 51| = 31`."
      },
      {
        id: "ds-s35-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · Huffman / Full Binary Tree Internal Count",
        syllabusTopic: "Full Binary Trees",
        question: "If a binary tree with `N` nodes has EVERY internal node with exact degree `2` (`full binary tree`), which parity MUST `N` satisfy?",
        options: [
          "`N` is always even",
          "`N` is always **ODD** (`N = 2*L - 1`)",
          "`N` is always a power of `2`",
          "`N` is always divisible by `3`"
        ],
        answer: 1,
        explanation: "Because `N = I + L` and `I = L - 1`, `N = 2L - 1`, which is ALWAYS odd."
      },
      {
        id: "ds-s35-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · B+ Tree Leaf Linked Keys Sum Range Scan",
        syllabusTopic: "B+ Tree Range Query I/O",
        question: "A B+ tree of height `3` (`root level 0`, internal `1, 2`, leaves at `level 3`) stores `100` keys per leaf (`sequentially linked`). A range query matches `450` consecutive keys spanning **completely across `5` contiguous leaf blocks** (from the middle of leaf `L1` through leaf `L5`). How many **total disk block reads** (`root->internal1->internal2->L1 + linked L2..L5`) occur?",
        answer: 8,
        explanation: "Descending from root to leaf `L1` reads `4` blocks (`level 0, 1, 2, 3`). Following next-leaf sibling pointers sequentially to `L2, L3, L4, L5` reads `4` more leaf blocks. Total = `4 + 4 = 8` disk block reads."
      },
      {
        id: "ds-s35-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed DS · Priority Queue Decrease-Key vs Extract Balance",
        syllabusTopic: "Heap Operations Ratio",
        question: "In a `1`-indexed binary Min-Heap of `N = 32` nodes (`root 1`, deepest leaf `32` at depth `5`), what is the **MAXIMUM number of parent-child swaps** possible during a single `Decrease-Key()` on `H[32]`?",
        answer: 5,
        explanation: "Node `32` sits at depth `5` (`32 -> 16 -> 8 -> 4 -> 2 -> 1`), so sifting all the way up to root performs `5` swaps."
      },
      {
        id: "ds-s35-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed DS · DSU Find Complexity Comparison",
        syllabusTopic: "Disjoint Set Asymptotics",
        question: "Starting with `N` singletons, performing `M` `Find`/`Union` operations using BOTH Union-by-Rank AND Path Compression takes total time:",
        options: [
          "`O(M * log N)`",
          "`O(M * N)`",
          "**`O(M * alpha(N))`** (`where alpha(N) <= 4 for all practical N <= 2^(2^16)`)",
          "`O(N^2)`"
        ],
        answer: 2,
        explanation: "Tarjan's theorem proves combined Union-by-Rank + Path Compression runs in `O(M * alpha(N))` amortized time."
      }
    ]
  }
];
