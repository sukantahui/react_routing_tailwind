const questions = [
  {
    id: 1,
    question: "Why can a Binary Heap be stored inside a flat 1D array without any left or right child pointers?",
    options: [
      "Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right",
      "Because every node in a Binary Heap has at most one child",
      "Because Binary Heaps are always sorted in ascending order from index 0 to N - 1",
      "Because C compilers automatically convert tree structs into contiguous arrays"
    ],
    answer: "Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right",
    explanation: "A Complete Binary Tree fills every level completely except possibly the last level, which fills strictly from left to right. This guarantees a gapless 1-to-1 level-order mapping onto array indices 0..N-1."
  },
  {
    id: 2,
    question: "In a 0-based 1D array representation of a Binary Heap, what is the index of the left child of a node at index i?",
    options: [
      "2 * i + 1",
      "2 * i",
      "2 * i + 2",
      "(i - 1) / 2"
    ],
    answer: "2 * i + 1",
    explanation: "In 0-based indexing, root is at 0, its children are at 1 and 2. For any node at index i, its left child is at 2 * i + 1 and its right child is at 2 * i + 2."
  },
  {
    id: 3,
    question: "In a 0-based Binary Heap array, what is the index of the right child of a node at index i?",
    options: [
      "2 * i + 2",
      "2 * i + 1",
      "2 * i - 1",
      "(i + 1) / 2"
    ],
    answer: "2 * i + 2",
    explanation: "Since the left child of node i resides at 2 * i + 1, the right child immediately follows it in level-order at 2 * i + 2."
  },
  {
    id: 4,
    question: "For any non-root node at 0-based index i (where i > 0) in a Binary Heap array, which expression computes its parent index using integer division?",
    options: [
      "(i - 1) / 2",
      "i / 2",
      "(i + 1) / 2",
      "2 * i - 1"
    ],
    answer: "(i - 1) / 2",
    explanation: "Both a left child (2p + 1) and a right child (2p + 2) satisfy ((child - 1) / 2) == p under integer floor division for p >= 0."
  },
  {
    id: 5,
    question: "In a 0-based Binary Heap containing N = 11 elements (indices 0..10), what are the parent, left child, and right child indices of the node at index 4?",
    options: [
      "Parent: 1, Left: 9, Right: 10",
      "Parent: 2, Left: 8, Right: 9",
      "Parent: 1, Left: 8, Right: 9",
      "Parent: 2, Left: 9, Right: 10"
    ],
    answer: "Parent: 1, Left: 9, Right: 10",
    explanation: "Parent = (4 - 1) / 2 = 3 / 2 = 1. Left = 2 * 4 + 1 = 9. Right = 2 * 4 + 2 = 10. All three are within [0..10]."
  },
  {
    id: 6,
    question: "What happens in C if you evaluate the 0-based parent formula (i - 1) / 2 when i = 0 without guarding for the root?",
    options: [
      "It evaluates to 0 because C integer division truncates -1 / 2 toward zero",
      "It evaluates to -1, triggering an automatic array bounds exception",
      "It wraps around to INT_MAX",
      "It causes a compile-time error"
    ],
    answer: "It evaluates to 0 because C integer division truncates -1 / 2 toward zero",
    explanation: "In C, (-1) / 2 truncates toward zero and yields 0, NOT -1. If a sift-up loop fails to check i > 0, it will compare heap[0] with itself or misbehave."
  },
  {
    id: 7,
    question: "In a 0-based Binary Heap of size N, which index range contains ONLY leaf nodes (nodes with zero children)?",
    options: [
      "N / 2 to N - 1",
      "0 to (N / 2) - 1",
      "(N / 2) + 1 to N - 1",
      "N - 2 to N - 1"
    ],
    answer: "N / 2 to N - 1",
    explanation: "A node at index i is a leaf iff its left child 2 * i + 1 >= N, which reduces to i >= floor(N / 2). Thus indices N / 2 through N - 1 are all leaves."
  },
  {
    id: 8,
    question: "In a 0-based Binary Heap with N = 12 nodes, which index is the LAST internal (non-leaf) node?",
    options: [
      "5",
      "6",
      "4",
      "11"
    ],
    answer: "5",
    explanation: "Internal nodes occupy indices 0 to (N / 2) - 1. For N = 12, (12 / 2) - 1 = 5. Notice index 5 has left child 11 (< 12) and no right child (12 >= 12)."
  },
  {
    id: 9,
    question: "If a 0-based Binary Heap has an EVEN number of elements N (for example N = 10), what is true about its last internal node at index (N / 2) - 1?",
    options: [
      "It has a left child at index N - 1, but NO right child",
      "It has a right child, but NO left child",
      "It has both a left child and a right child",
      "It is actually a leaf node with zero children"
    ],
    answer: "It has a left child at index N - 1, but NO right child",
    explanation: "For even N, let i = (N / 2) - 1. Then 2*i + 1 = N - 1 (valid last element), while 2*i + 2 = N (out of bounds). That single-child node is a classic corner case!"
  },
  {
    id: 10,
    question: "Given a 0-based Binary Heap array [5, 12, 9, 20, 15, 18, 10], which element is at index 2 and what is its right child?",
    options: [
      "Value at index 2 is 9, and its right child is 10 at index 6",
      "Value at index 2 is 12, and its right child is 15 at index 4",
      "Value at index 2 is 9, and its right child is 18 at index 5",
      "Value at index 2 is 5, and its right child is 9 at index 2"
    ],
    answer: "Value at index 2 is 9, and its right child is 10 at index 6",
    explanation: "Index 2 holds 9. Its left child is at 2 * 2 + 1 = 5 (value 18), and its right child is at 2 * 2 + 2 = 6 (value 10)."
  },
  {
    id: 11,
    question: "How can you tell purely from a 0-based index i (where i > 0) whether node i is a LEFT child or a RIGHT child of its parent?",
    options: [
      "If i is odd, it is a left child; if i is even, it is a right child",
      "If i is even, it is a left child; if i is odd, it is a right child",
      "If i is divisible by 3, it is a left child",
      "It cannot be determined without reading the parent value"
    ],
    answer: "If i is odd, it is a left child; if i is even, it is a right child",
    explanation: "Left children have the form 2 * p + 1 (always odd), while right children have the form 2 * p + 2 = 2 * (p + 1) (always even for i > 0)."
  },
  {
    id: 12,
    question: "If node i is a LEFT child (i > 0 and i is odd) in a 0-based Binary Heap of size N, which index holds its right sibling (if present)?",
    options: [
      "i + 1 (provided i + 1 < N)",
      "i - 1",
      "2 * i + 1",
      "(i + 1) / 2"
    ],
    answer: "i + 1 (provided i + 1 < N)",
    explanation: "Since left child = 2p + 1 and right child = 2p + 2, the right sibling is always directly adjacent at index i + 1 in the flat array."
  },
  {
    id: 13,
    question: "In a 0-based array, how does a 1D Binary Heap save memory compared to a pointer-based binary tree node struct on a 64-bit system?",
    options: [
      "It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding",
      "It compresses integers into 1-bit flags",
      "It stores only leaf nodes and recomputes internal nodes on the fly",
      "It allocates all nodes inside CPU registers rather than RAM"
    ],
    answer: "It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding",
    explanation: "A pointer-based node on 64-bit C typically needs 4B int + 4B padding + 8B left + 8B right = 24 bytes plus malloc headers, whereas a flat int array uses only 4 bytes per element."
  },
  {
    id: 14,
    question: "Why does traversing from parent to children in a 1D array heap achieve superior CPU cache performance compared to linked tree nodes?",
    options: [
      "Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly",
      "Arrays bypass virtual memory translation completely",
      "Linked tree nodes cannot be stored in RAM",
      "Array indexing runs on the GPU instead of the CPU"
    ],
    answer: "Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly",
    explanation: "Contiguous array storage places multiple adjacent heap nodes (such as siblings and top levels) inside the same 64-byte cache line, avoiding pointer-chasing L1 cache misses."
  },
  {
    id: 15,
    question: "Which of the following 0-based arrays satisfies the Min-Heap order invariant (parent <= children for every node)?",
    options: [
      "[4, 10, 7, 15, 12, 9, 20]",
      "[4, 10, 7, 8, 12, 9, 20]",
      "[10, 4, 7, 15, 12, 9, 20]",
      "[4, 10, 7, 15, 12, 6, 20]"
    ],
    answer: "[4, 10, 7, 15, 12, 9, 20]",
    explanation: "Check internal nodes: index 0 (4) <= 10, 7; index 1 (10) <= 15, 12; index 2 (7) <= 9, 20. Every other option has a child smaller than its parent."
  },
  {
    id: 16,
    question: "Which of the following 0-based arrays satisfies the Max-Heap order invariant (parent >= children for every node)?",
    options: [
      "[50, 35, 40, 20, 30, 15, 25]",
      "[50, 35, 40, 38, 30, 15, 25]",
      "[50, 35, 40, 20, 30, 45, 25]",
      "[35, 50, 40, 20, 30, 15, 25]"
    ],
    answer: "[50, 35, 40, 20, 30, 15, 25]",
    explanation: "Index 0 (50) >= 35, 40; index 1 (35) >= 20, 30; index 2 (40) >= 15, 25. All parent-child pairs obey Max-Heap order."
  },
  {
    id: 17,
    question: "If you store a Binary Heap using 1-based indexing [1..N] (leaving index 0 unused) instead of 0-based [0..N-1], what do the parent and left child formulas become?",
    options: [
      "Parent: i / 2, Left Child: 2 * i",
      "Parent: (i - 1) / 2, Left Child: 2 * i + 1",
      "Parent: (i + 1) / 2, Left Child: 2 * i - 1",
      "Parent: i / 2, Left Child: 2 * i + 2"
    ],
    answer: "Parent: i / 2, Left Child: 2 * i",
    explanation: "With root at index 1, children are at 2 and 3, so left = 2*i, right = 2*i + 1, and parent = i / 2, at the cost of one unused slot at index 0."
  },
  {
    id: 18,
    question: "In a 0-based Complete Binary Tree of N = 15 nodes (indices 0..14), what is the height of the tree (root at level 0)?",
    options: [
      "3",
      "4",
      "2",
      "7"
    ],
    answer: "3",
    explanation: "Levels 0, 1, 2, 3 hold 1 + 2 + 4 + 8 = 15 nodes. Therefore floor(log2(15)) = 3, with leaves at indices 7..14 on level 3."
  },
  {
    id: 19,
    question: "In a 0-based Binary Heap of size N, at which array index does Level L (where Level 0 is the root) begin?",
    options: [
      "2^L - 1",
      "2^L",
      "2^(L - 1)",
      "2^L + 1"
    ],
    answer: "2^L - 1",
    explanation: "Levels 0 through L - 1 contain 1 + 2 + ... + 2^(L-1) = 2^L - 1 nodes. Hence the first node of Level L sits at index 2^L - 1 (e.g., Level 0->0, Level 1->1, Level 2->3, Level 3->7)."
  },
  {
    id: 20,
    question: "Using 0-based indexing, which formula finds the index of the GRANDPARENT of node i (assuming i >= 3)?",
    options: [
      "((i - 1) / 2 - 1) / 2",
      "(i - 2) / 4",
      "i / 4",
      "(i - 1) / 4"
    ],
    answer: "((i - 1) / 2 - 1) / 2",
    explanation: "Applying parent(parent(i)) yields ((i - 1) / 2 - 1) / 2. For instance, at i = 7, parent is 3 and grandparent is (3 - 1) / 2 = 1. Note that (i - 3) / 4 also simplifies to the same value for i >= 3."
  },
  {
    id: 21,
    question: "In C, why is checking left < size safer with i < (size - 1) / 2 or size_t when size is near INT_MAX?",
    options: [
      "Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)",
      "Because C arrays do not support multiplication inside brackets",
      "Because 2 * i + 1 always returns a negative float",
      "Because size - 1 converts signed ints to pointers"
    ],
    answer: "Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)",
    explanation: "If i is larger than (INT_MAX - 1) / 2, evaluating 2 * i + 1 overflows signed int before the < size comparison runs, causing undefined behavior."
  },
  {
    id: 22,
    question: "When N = 1 in a 0-based Binary Heap, how many internal nodes and how many leaf nodes exist?",
    options: [
      "0 internal nodes and 1 leaf node (index 0)",
      "1 internal node (index 0) and 0 leaf nodes",
      "1 internal node and 1 leaf node",
      "0 internal nodes and 0 leaf nodes"
    ],
    answer: "0 internal nodes and 1 leaf node (index 0)",
    explanation: "Using the boundary formula, internal range is [0 .. (1/2) - 1] which is empty, and leaf range is [1/2 .. 0] = [0 .. 0]. Index 0 is both root and leaf."
  },
  {
    id: 23,
    question: "Where is the MINIMUM element guaranteed to reside in a 0-based Max-Heap of size N (assuming distinct elements)?",
    options: [
      "Somewhere among the leaf indices N / 2 through N - 1",
      "Always at index N - 1",
      "Always at index 1 or index 2",
      "Always at index (N / 2) - 1"
    ],
    answer: "Somewhere among the leaf indices N / 2 through N - 1",
    explanation: "In a Max-Heap, every internal node is greater than its children, so the global minimum cannot be an internal node and must lie in the leaf half [N / 2 .. N - 1]—though not necessarily at N - 1."
  },
  {
    id: 24,
    question: "What is the time complexity to locate the parent, left child, and right child of any node at index i in a 1D array Binary Heap?",
    options: [
      "O(1) constant time",
      "O(log N) logarithmic time",
      "O(N) linear time",
      "O(N log N) time"
    ],
    answer: "O(1) constant time",
    explanation: "Parent (i - 1) / 2, left 2 * i + 1, and right 2 * i + 2 are pure arithmetic offsets on a contiguous array, executing in O(1) constant time."
  },
  {
    id: 25,
    question: "In a 0-based Min-Heap, if a node at index i = 7 has value 15, what must be true about the values at indices 3, 1, and 0?",
    options: [
      "arr[0] <= arr[1] <= arr[3] <= 15",
      "arr[0] >= arr[1] >= arr[3] >= 15",
      "arr[3] must be strictly less than arr[1]",
      "No relationship exists because index 7 is on a different level"
    ],
    answer: "arr[0] <= arr[1] <= arr[3] <= 15",
    explanation: "Tracing parents upward from i = 7 gives (7-1)/2 = 3, (3-1)/2 = 1, and (1-1)/2 = 0. By the Min-Heap invariant along every root-to-node path, ancestors must be <= descendants."
  }
];

export default questions;
