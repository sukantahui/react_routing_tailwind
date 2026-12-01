const questions = [
  {
    id: 1,
    question: "Why can a Binary Heap be stored inside a contiguous 1D array without `left` or `right` pointers, unlike a general Binary Search Tree?",
    options: [
      "Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping",
      "Because Binary Heaps never have more than 16 nodes in memory",
      "Because C structs cannot store two pointers to the same struct type",
      "Because Binary Search Trees do not obey any ordering rule"
    ],
    answer: "Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping",
    explanation: "Completeness guarantees every level is filled left-to-right with zero holes, so level-order slots 0..N-1 map deterministically via 2*i + 1, 2*i + 2, and (i - 1) / 2."
  },
  {
    id: 2,
    question: "On a standard 64-bit CPU (where pointers are 8 bytes and `int` is 4 bytes), what is `sizeof(struct PtrNode)` for `struct PtrNode { int key; struct PtrNode *left; struct PtrNode *right; };`?",
    options: [
      "24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)",
      "20 bytes (4 + 8 + 8 with no padding)",
      "12 bytes (4 + 4 + 4)",
      "4 bytes (the compiler optimizes away the pointers)"
    ],
    answer: "24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)",
    explanation: "The 8-byte `left` pointer must be 8-byte aligned, so the compiler inserts 4 padding bytes after `int key`, yielding 4 + 4 + 8 + 8 = 24 bytes per node before malloc metadata."
  },
  {
    id: 3,
    question: "Compared to a contiguous `int` array heap (4 bytes per element), how much raw struct memory does a 3-pointer binary tree node (`key`, `left`, `right`, `parent`) consume per element on 64-bit systems?",
    options: [
      "32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)",
      "16 bytes per node (4x the memory)",
      "8 bytes per node (2x the memory)",
      "4 bytes per node (identical memory footprint)"
    ],
    answer: "32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)",
    explanation: "4B `key` + 4B padding + three 8B pointers = 32 bytes per node, which is 8x the RAM of a 4-byte `int` element—leaving out the extra 8-16 bytes of heap allocator header per `malloc()`."
  },
  {
    id: 4,
    question: "How many 4-byte `int` heap elements fit inside a single standard 64-byte CPU L1 data cache line?",
    options: [
      "16 consecutive heap elements",
      "4 consecutive heap elements",
      "8 consecutive heap elements",
      "64 consecutive heap elements"
    ],
    answer: "16 consecutive heap elements",
    explanation: "64 bytes / 4 bytes per `int` = 16 contiguous integers. Accessing index 0 pulls indices 0 through 15 (the entire top 4 levels of the heap!) into L1 cache in one fetch."
  },
  {
    id: 5,
    question: "In a 0-based array-backed heap, which complete tree levels all reside inside the very first 64-byte L1 cache line (indices 0..15)?",
    options: [
      "Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)",
      "Only Level 0 (the root at index 0)",
      "Levels 0 through 15",
      "Only the leaf nodes at the bottom level"
    ],
    answer: "Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)",
    explanation: "Levels 0..3 contain 1 + 2 + 4 + 8 = 15 nodes (indices 0..14), occupying 60 bytes—so all 4 top levels sit together in Cache Line #0!"
  },
  {
    id: 6,
    question: "Why do pointer-linked binary trees suffer far worse L1/L2 cache latency than array-backed heaps during `sift_down` or `sift_up`?",
    options: [
      "Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits",
      "Pointers cannot be stored in CPU registers",
      "Array indexing requires floating-point division on every step",
      "Pointer-linked trees cannot be traversed iteratively"
    ],
    answer: "Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits",
    explanation: "The CPU cannot prefetch the next child node until the current node's `left` or `right` pointer finishes loading from memory—creating a serial dependency chain of cache misses."
  },
  {
    id: 7,
    question: "In a 0-based array-backed binary heap (`HEAP_001`..`HEAP_010`), what are the exact formulas for Left child, Right child, and Parent of index `i`?",
    options: [
      "Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)",
      "Left = `2 * i`, Right = `2 * i + 1`, Parent = `i / 2`",
      "Left = `i + 1`, Right = `i + 2`, Parent = `i - 1`",
      "Left = `i / 2`, Right = `i / 2 + 1`, Parent = `2 * i`"
    ],
    answer: "Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)",
    explanation: "With root at index 0, root's children are 1 and 2, index 1's children are 3 and 4, and `(1 - 1) / 2 == (2 - 1) / 2 == 0`."
  },
  {
    id: 8,
    question: "In a 1-based array-backed heap (with dummy sentinel at index 0 and root at index 1), how do the index formulas simplify using bitwise shifts?",
    options: [
      "Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`",
      "Left = `(i << 1) + 1`, Right = `(i << 1) + 2`, Parent = `(i - 1) >> 1`",
      "Left = `i >> 1`, Right = `(i >> 1) + 1`, Parent = `i << 1`",
      "Left = `i + 2`, Right = `i + 4`, Parent = `i - 2`"
    ],
    answer: "Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`",
    explanation: "1-based indexing aligns each binary tree level cleanly with powers of 2, turning parent and child math into single-cycle bit shifts without `+ 1` or `- 1` offsets."
  },
  {
    id: 9,
    question: "What subtle bug occurs if you write `for (size_t i = n / 2 - 1; i >= 0; --i)` for Floyd's O(N) `build_heap()` (`HEAP_004`) using an unsigned `size_t` loop counter?",
    options: [
      "`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault",
      "`n / 2 - 1` rounds upward to `n`",
      "`size_t` cannot be compared with `0` in C",
      "The compiler silently converts `size_t` to `double`"
    ],
    answer: "`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault",
    explanation: "With unsigned `size_t`, write `for (size_t i = n / 2; i > 0; --i) { sift_down(arr, n, i - 1); }` so the loop terminates cleanly when `i` reaches 0."
  },
  {
    id: 10,
    question: "Why does Floyd's bottom-up `build_heap()` (`HEAP_004`) run in O(N) time instead of O(N log N), and why is it also cache-friendly?",
    options: [
      "Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching",
      "It sorts the array first in O(N) using counting sort",
      "It skips checking right children during heapify",
      "It allocates each subtree on a separate CPU core"
    ],
    answer: "Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching",
    explanation: "Mathematically, the sum of `(h * N) / 2^(h+1)` over all heights `h` converges to `O(N)`, and contiguous backward traversal from `N/2 - 1` to `0` keeps memory streams warm."
  },
  {
    id: 11,
    question: "In `sift_down()` (`HEAP_002`), why must you verify `left < size` and `right < size` independently before comparing `arr[left]` and `arr[right]`?",
    options: [
      "Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds",
      "Because `left` is always greater than `right`",
      "Because C arrays automatically resize on out-of-bounds reads",
      "Because root index 0 never has a left child"
    ],
    answer: "Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds",
    explanation: "When `N` is even (for example `N = 4`), node `1` has `left = 3` (`< 4`) and `right = 4` (`== N`, out of bounds!). Reading `arr[4]` without guarding `right < size` is a buffer over-read."
  },
  {
    id: 12,
    question: "In Project 23 (`HEAP_023`, 4-Ary Heap with branching factor `D = 4`), what are the child and parent formulas for 0-based index `i`?",
    options: [
      "Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`",
      "Children = `4*i, 4*i + 1, 4*i + 2, 4*i + 3`; Parent = `i / 4`",
      "Children = `2*i + 1, 2*i + 2`; Parent = `(i - 1) / 2`",
      "Children = `i + 1, i + 2, i + 3, i + 4`; Parent = `i - 4`"
    ],
    answer: "Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`",
    explanation: "For a D-ary heap in a 0-based array, the `j`-th child (`0 <= j < D`) is `D * i + j + 1`, and the parent of `i > 0` is `(i - 1) / D`."
  },
  {
    id: 13,
    question: "Why does a 4-ary or 8-ary array-backed heap (`HEAP_023`) often outperform a binary (2-ary) heap in real-world CPU benchmarks despite doing more comparisons per level?",
    options: [
      "All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses",
      "Comparing 4 elements in C takes fewer CPU instructions than comparing 2 elements",
      "D-ary heaps avoid the need for `swap()` during `insert`",
      "D-ary heaps have O(1) extract-max time complexity"
    ],
    answer: "All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses",
    explanation: "On modern CPUs, DRAM latency dominates arithmetic comparisons; scanning 4 contiguous `int`s inside one already-loaded cache line is practically free compared to halving the tree depth."
  },
  {
    id: 14,
    question: "How does In-Place HeapSort (`HEAP_006`) achieve O(N log N) worst-case sorting with O(1) auxiliary space?",
    options: [
      "It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`",
      "It allocates a second pointer-linked binary tree and runs inorder traversal",
      "It uses a recursive merge buffer of size `N`",
      "It relies on random pivot selection like QuickSort"
    ],
    answer: "It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`",
    explanation: "Swapping the max element at `arr[0]` into its final sorted slot at the back of the same array requires zero extra allocation (`O(1)` auxiliary space)."
  },
  {
    id: 15,
    question: "Even though HeapSort (`HEAP_006`) and MergeSort both run in O(N log N) worst-case time, why is QuickSort/TimSort often faster than HeapSort for huge arrays?",
    options: [
      "HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines",
      "HeapSort has O(N^2) worst-case time complexity",
      "HeapSort requires O(N) auxiliary pointers per node",
      "QuickSort never performs swaps"
    ],
    answer: "HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines",
    explanation: "Sukanta Sir highlights that while array heaps crush pointer trees in locality, `2*i + 1` strides still cross cache lines at deep levels (`i > 1000`), which motivates Cache-Oblivious / B-Heap layouts (`HEAP_025`)."
  },
  {
    id: 16,
    question: "What is the core idea behind the Cache-Oblivious / B-Heap layout in Project 25 (`HEAP_025`)?",
    options: [
      "Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block",
      "Replacing the array with a singly linked list",
      "Allocating every element with a separate `calloc()` call",
      "Disabling the CPU L1 cache during heap operations"
    ],
    answer: "Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block",
    explanation: "Packing small subtrees into contiguous blocks aligns parent-child transitions with cache lines even at deep levels of a multi-million element heap."
  },
  {
    id: 17,
    question: "In Project 7 (`HEAP_007`: Find K-th Largest Element in a Stream), why do we maintain a MIN-Heap of size `K` rather than a MAX-Heap of size `N`?",
    options: [
      "A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time",
      "Min-Heaps can only hold `K` elements in C",
      "Max-Heaps cannot be stored in arrays",
      "A size-`K` Min-Heap finds the K-th largest element in `O(1)` total time"
    ],
    answer: "A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time",
    explanation: "For streaming data (`N` unbounded, `K` small), keeping `K` integers in a tiny contiguous array fits entirely inside L1 cache and avoids storing all `N` elements."
  },
  {
    id: 18,
    question: "In Project 19 (`HEAP_019`: Dynamic Median Maintenance), which dual-heap invariant keeps the median accessible in O(1) time?",
    options: [
      "A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1",
      "Two Min-Heaps store odd and even indices separately",
      "A single pointer-linked AVL tree without rebalancing",
      "A Max-Heap of size 2 and a circular queue of size N"
    ],
    answer: "A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1",
    explanation: "The largest element of the lower half (`maxHeap[0]`) and smallest element of the upper half (`minHeap[0]`) meet right at the median boundary."
  },
  {
    id: 19,
    question: "In Project 14 (`HEAP_014`: Connect N Ropes with Minimum Cost) and Huffman Coding, why does a Min-Heap shrink the greedy pairing cost from O(N^2) to O(N log N)?",
    options: [
      "Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting",
      "Because Min-Heaps automatically compress ASCII strings without building a tree",
      "Because rope lengths are always powers of 2",
      "Because `extract_min()` never modifies the heap"
    ],
    answer: "Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting",
    explanation: "Repeating `2 * extract_min` + `1 * insert_min` for `N - 1` merges executes `O(N log N)` total work on a compact array Min-Heap."
  },
  {
    id: 20,
    question: "What happens when a dynamic array-backed heap grows via `heap->arr = realloc(heap->arr, new_cap * sizeof(int))` without assigning to a temporary pointer first?",
    options: [
      "If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block",
      "`realloc()` automatically frees `heap->arr` before failing",
      "The heap switches automatically to a linked list",
      "The compiler flags a syntax error"
    ],
    answer: "If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block",
    explanation: "Always capture `int *tmp = realloc(heap->arr, new_cap * sizeof(*heap->arr));` and only assign `heap->arr = tmp;` after verifying `tmp != NULL`."
  },
  {
    id: 21,
    question: "How does an Indexed Array-Backed Heap (`HEAP_018`) support arbitrary-key deletion or `decrease_key()` (`HEAP_010`) in O(log N) without adding `left`/`right`/`parent` pointers to every node?",
    options: [
      "It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)",
      "It performs a linear search across all `N` nodes in O(N) time",
      "It converts the array into a doubly linked list before every update",
      "It forbids modifying keys once inserted"
    ],
    answer: "It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)",
    explanation: "Maintaining `pos[id]` keeps all data in cache-friendly flat arrays while locating any arbitrary element in `O(1)` before sifting up or down in `O(log N)`."
  },
  {
    id: 22,
    question: "In the Barrackpore Lab dialogue, when does Sukanta Sir recommend a pointer-linked heap (like Binomial Heap `HEAP_021` or Fibonacci Heap `HEAP_022`) over an array-backed binary heap?",
    options: [
      "When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds",
      "Whenever `N` is smaller than 100 elements",
      "Whenever you want to reduce per-node RAM usage below 4 bytes",
      "When running HeapSort on a contiguous integer array"
    ],
    answer: "When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds",
    explanation: "Array-backed binary heaps require `O(N + M)` to merge two heaps, whereas Binomial (`O(log N)`) and Fibonacci (`O(1)`) pointer-linked heaps link root lists without copying elements."
  },
  {
    id: 23,
    question: "What teardown advantage does an array-backed heap have over a pointer-linked binary tree when destroying a 1,000,000-element priority queue?",
    options: [
      "An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times",
      "Pointer-linked trees do not need to be freed in C",
      "Calling `free()` on the root node of a pointer tree automatically frees all descendants",
      "Array-backed heaps cannot be allocated with `malloc()`"
    ],
    answer: "An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times",
    explanation: "One contiguous heap buffer means one `malloc()` and one `free()`, avoiding a million allocator calls and potential recursion stack overflow during `free_tree()`."
  },
  {
    id: 24,
    question: "Which index expression can trigger Signed Integer Overflow (Undefined Behavior in C) when `idx` is a signed `int` near `INT_MAX / 2`?",
    options: [
      "`int left = 2 * idx + 1;`",
      "`int parent = (idx - 1) / 2;` (for `idx > 0`)",
      "`int root = 0;`",
      "`int empty = (size == 0);`"
    ],
    answer: "`int left = 2 * idx + 1;`",
    explanation: "Multiplying a large signed `int` by 2 overflows `INT_MAX` before the bounds check `left < size` executes. Using `size_t` (or checking `idx < (size - 1) / 2`) prevents UB."
  },
  {
    id: 25,
    question: "Which combined takeaway best summarizes Sukanta Sir's Barrackpore Lab comparison of Array-Backed Heaps vs Pointer-Linked Binary Trees?",
    options: [
      "Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads",
      "Pointer-linked binary trees always beat array heaps in L1 cache locality",
      "Array-backed heaps require two 64-bit pointers per element for parent-child navigation",
      "Asymptotic Big-O ignores cache misses, so array heaps and pointer trees always run at identical speed"
    ],
    answer: "Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads",
    explanation: "Both structures share `O(log N)` insert/extract Big-O, yet contiguous array layout dominates real hardware performance via spatial locality and zero pointer overhead."
  }
];

export default questions;
