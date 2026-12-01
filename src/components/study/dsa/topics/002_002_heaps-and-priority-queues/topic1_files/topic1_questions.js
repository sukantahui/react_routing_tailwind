const questions = [
  {
    id: 1,
    question: "When pushing a new element into a 0-indexed array-based Min-Heap of current size N, where is the element initially placed before Heapify-Up begins?",
    options: [
      "At index N (the next available leaf position at the end of the array)",
      "At index 0 (replacing the current minimum element)",
      "At index N / 2 (the middle of the array)",
      "At index 1 (the root's left child)"
    ],
    answer: "At index N (the next available leaf position at the end of the array)",
    explanation: "Placing the new key at index N preserves the Complete Binary Tree shape invariant immediately in O(1) time without shifting any existing elements. Heapify-Up then restores the heap-order invariant."
  },
  {
    id: 2,
    question: "In a 0-indexed Binary Heap, if a newly inserted element sits at index i (i > 0), what is the exact index of its parent during Heapify-Up?",
    options: [
      "(i - 1) / 2 using integer division",
      "i / 2 using integer division",
      "(i + 1) / 2 using integer division",
      "2 * i + 1"
    ],
    answer: "(i - 1) / 2 using integer division",
    explanation: "For 0-based indexing, a node at p has children 2p + 1 and 2p + 2. Solving for p in both cases yields (i - 1) / 2 via integer floor division."
  },
  {
    id: 3,
    question: "Why does Pop-Min (extractMin) swap or copy the last leaf into index 0 instead of deleting index 0 and shifting all remaining elements one position left?",
    options: [
      "Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time",
      "C arrays do not allow modifying index 0 directly",
      "Shifting elements left would invert a Min-Heap into a Max-Heap",
      "Moving the last leaf guarantees zero swaps are needed afterward"
    ],
    answer: "Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time",
    explanation: "Removing the last leaf shrinks the heap from size N to N - 1 while keeping every remaining level complete from left to right. Placing that single value at index 0 isolates the order violation to the root, which Heapify-Down repairs in O(log N) time."
  },
  {
    id: 4,
    question: "During Heapify-Down in a Min-Heap, suppose node at index i has value 40, its left child has value 15, and its right child has value 25. Which node must index i swap with?",
    options: [
      "The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children",
      "The right child (25), because 25 is closer to 40",
      "Either child, because both are smaller than 40",
      "No swap is needed because 40 is larger than both children"
    ],
    answer: "The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children",
    explanation: "If you swapped 40 with 25, then 25 would become the parent of 15, violating 25 <= 15 on the left branch. A Min-Heap must always promote the SMALLER of the two valid children."
  },
  {
    id: 5,
    question: "Given the Min-Heap [10, 20, 15, 40, 50, 30, 25], what does the array look like immediately after pushing 12 and completing Heapify-Up?",
    options: [
      "[10, 12, 15, 20, 50, 30, 25, 40]",
      "[10, 20, 12, 40, 50, 30, 25, 15]",
      "[12, 10, 15, 20, 50, 30, 25, 40]",
      "[10, 20, 15, 12, 50, 30, 25, 40]"
    ],
    answer: "[10, 12, 15, 20, 50, 30, 25, 40]",
    explanation: "12 is appended at index 7 (child of index 3 = 40). 12 < 40 so they swap (12 moves to index 3). Parent of 3 is index 1 = 20; 12 < 20 so they swap (12 moves to index 1). Parent of 1 is index 0 = 10; 12 >= 10 so Heapify-Up stops."
  },
  {
    id: 6,
    question: "Given the Min-Heap [5, 12, 18, 25, 30, 22, 40], what is the resulting array after a single Pop-Min operation (extracting 5)?",
    options: [
      "[12, 25, 18, 40, 30, 22]",
      "[12, 18, 22, 25, 30, 40]",
      "[18, 12, 22, 25, 30, 40]",
      "[12, 30, 18, 25, 40, 22]"
    ],
    answer: "[12, 25, 18, 40, 30, 22]",
    explanation: "5 is extracted, and last leaf 40 moves to index 0: [40, 12, 18, 25, 30, 22]. At idx 0 (40), smaller child is idx 1 (12), so swap -> [12, 40, 18, 25, 30, 22]. At idx 1 (40), children are idx 3 (25) and idx 4 (30); smaller child is idx 3 (25), so swap -> [12, 25, 18, 40, 30, 22]. Index 3 has no children within size 6, so stop."
  },
  {
    id: 7,
    question: "When Heapify-Up terminates early because heap[i] >= heap[parent], why is it unnecessary to check ancestors higher up the path?",
    options: [
      "Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion",
      "Because the root is guaranteed to equal zero",
      "Because Heapify-Up always runs Heapify-Down afterward",
      "Because siblings are sorted in ascending order"
    ],
    answer: "Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion",
    explanation: "Push only introduces one potential violation between the newly moved element and its current parent. Once parent <= child holds, every ancestor relationship above parent remains untouched and valid."
  },
  {
    id: 8,
    question: "In C, why must Heapify-Down check `left < heap->size` and `right < heap->size` independently before reading `heap->data[left]` or `heap->data[right]`?",
    options: [
      "A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access",
      "In C, array index 0 is reserved for metadata",
      "The right child is always stored in a separate linked list",
      "Checking `left < heap->size` automatically guarantees `right < heap->size`"
    ],
    answer: "A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access",
    explanation: "For example, in a 2-element heap (size = 2), index 0 has left = 1 (< 2) and right = 2 (out of bounds!). Checking `right < size` separately prevents undefined behavior or reading stale popped values."
  },
  {
    id: 9,
    question: "What is the exact worst-case number of element comparisons performed by Heapify-Up on a Min-Heap containing N elements?",
    options: [
      "floor(log2 N) comparisons, at most one comparison per tree level",
      "2 * floor(log2 N) comparisons, two per level",
      "N - 1 comparisons, scanning the whole array",
      "1 comparison regardless of N"
    ],
    answer: "floor(log2 N) comparisons, at most one comparison per tree level",
    explanation: "A newly inserted node only compares against its single parent at each level while climbing from depth floor(log2 N) to depth 0, requiring at most floor(log2 N) comparisons."
  },
  {
    id: 10,
    question: "Why does Heapify-Down perform up to twice as many comparisons per level as Heapify-Up in the worst case?",
    options: [
      "At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child",
      "Heapify-Down visits both subtrees recursively on every step",
      "Heapify-Down sorts each level using insertion sort",
      "Heapify-Down checks the parent index on every downward step as well"
    ],
    answer: "At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child",
    explanation: "Finding `smallest` among `{idx, left, right}` takes up to 2 comparisons per level (left vs idx, then right vs smallest), giving at most 2 * floor(log2 N) comparisons across the height of the heap."
  },
  {
    id: 11,
    question: "What should happen inside `heap_pop_min` when `heap->size` equals 1 before the pop?",
    options: [
      "Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty",
      "Swap heap->data[0] with heap->data[1] and run Heapify-Down",
      "Decrement size to -1 and return an underflow error",
      "Keep size at 1 and overwrite index 0 with INT_MAX"
    ],
    answer: "Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty",
    explanation: "When size drops from 1 to 0, no elements remain in the heap. Moving data[0] onto data[0] and skipping Heapify-Down cleanly leaves an empty heap of size 0."
  },
  {
    id: 12,
    question: "What happens if `heap_push` receives a duplicate value equal to an existing parent (for example, pushing 20 when its parent is already 20)?",
    options: [
      "With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order",
      "Duplicate values are prohibited and trigger a segmentation fault",
      "The duplicate swaps all the way to index 0 and replaces the root",
      "Both copies of 20 are merged into a single array slot"
    ],
    answer: "With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order",
    explanation: "Heaps allow duplicate keys! Using strict `<` (`heap[i] < heap[parent]`) stops immediately on equality, avoiding pointless swaps while preserving `parent <= child`."
  },
  {
    id: 13,
    question: "Why is iterative `heapify_down` generally preferred over recursive `heapify_down` in production C code?",
    options: [
      "Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level",
      "Recursive Heapify-Down has O(N^2) time complexity",
      "C compilers cannot compile recursive void functions",
      "Iterative Heapify-Down automatically doubles heap capacity"
    ],
    answer: "Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level",
    explanation: "Heapify-Down is tail-recursive along a single root-to-leaf path. Writing it as a `while` loop guarantees O(1) auxiliary space instead of O(log N) call frames."
  },
  {
    id: 14,
    question: "Which invariant could STILL be violated if you forget to decrement `heap->size` before calling `heapify_down(heap, 0)` during Pop-Min?",
    options: [
      "The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap",
      "The compiler will refuse to compile the swap helper",
      "Index 0 will become read-only in RAM",
      "Parent indices will shift from `(i - 1) / 2` to `i * 2`"
    ],
    answer: "The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap",
    explanation: "You must shrink `heap->size` first (after saving `data[0]` and copying `data[size - 1]` to `data[0]`) so the old tail slot is outside `[0, size - 1]` and never treated as a valid child."
  },
  {
    id: 15,
    question: "Why does `heap_push` achieve O(1) average time complexity on uniformly random inputs while `heap_pop_min` remains Theta(log N) on average?",
    options: [
      "Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down",
      "Because `heap_push` uses a hash table internally",
      "Because `heap_pop_min` always scans the entire array linearly",
      "Because `heap_push` never performs any comparisons"
    ],
    answer: "Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down",
    explanation: "In a complete binary tree, ~50% of nodes are at the bottom level and ~75% are in the bottom two levels. A random new key rarely beats many levels above it, whereas Pop-Min places one of the largest keys (a leaf) at the root, forcing it to sink nearly log2(N) levels."
  },
  {
    id: 16,
    question: "Suppose you want to convert the Min-Heap `heapify_up` and `heapify_down` functions into a Max-Heap. What exact logic changes are needed?",
    options: [
      "Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`",
      "Reverse the parent index formula to `2 * i + 1`",
      "Insert new elements at index 0 and pop from index `size - 1`",
      "Sort the array in descending order after every push"
    ],
    answer: "Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`",
    explanation: "The structural invariant and index formulas `(i - 1) / 2`, `2i + 1`, `2i + 2` are identical for Min-Heap and Max-Heap. Only the ordering predicate flips from `<` (smaller rises) to `>` (larger rises)."
  },
  {
    id: 17,
    question: "In the standard `swap` implementation inside Heapify-Up, what micro-optimization is sometimes called hole-shifting (floating the hole)?",
    options: [
      "Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index",
      "Replacing `temp` swaps with dynamic `malloc` calls at each level",
      "Skipping parent comparisons on odd indices",
      "Storing two copies of every element in adjacent slots"
    ],
    answer: "Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index",
    explanation: "Instead of 3 memory writes per swap across `k` levels (3k writes), hole-shifting performs 1 write per level plus 1 final write (k + 1 writes), cutting memory writes by roughly two-thirds."
  },
  {
    id: 18,
    question: "Which of the following 0-indexed arrays is NOT a valid Min-Heap, and at which parent-child pair does it fail?",
    options: [
      "[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)",
      "[10, 20, 15, 30, 25, 40], valid everywhere",
      "[5, 5, 5, 10, 12], valid everywhere",
      "[1, 100, 2, 200, 300, 3], valid everywhere"
    ],
    answer: "[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)",
    explanation: "At index 1, value is 15. Its right child is at `2 * 1 + 2 = 4`, which holds 14. Since 15 > 14, the Min-Heap invariant `heap[parent] <= heap[child]` is violated."
  },
  {
    id: 19,
    question: "What happens if an implementation of `heapify_down` stops as soon as `heap[idx] <= heap[left]` without checking `right`?",
    options: [
      "It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch",
      "It is always safe because left child is guaranteed smaller than right child in a Min-Heap",
      "It turns the heap into a Binary Search Tree",
      "It fixes the heap in half the comparisons"
    ],
    answer: "It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch",
    explanation: "Min-Heaps impose NO ordering between left and right siblings. The right child can easily be smaller than both `idx` and `left`, so both children must be inspected."
  },
  {
    id: 20,
    question: "After Pop-Min extracts the root from [4, 9, 6, 12, 15, 8], which element temporarily occupies index 0 right before Heapify-Down starts?",
    options: [
      "8 (the last leaf at index 5)",
      "9 (the left child at index 1)",
      "6 (the right child at index 2)",
      "15 (the largest element in the array)"
    ],
    answer: "8 (the last leaf at index 5)",
    explanation: "Pop-Min always promotes the rightmost leaf of the bottom level (array index `size - 1`, which is 8 at index 5) to index 0, even though 15 happens to be larger elsewhere in the tree."
  },
  {
    id: 21,
    question: "Following Question 20, after 8 is placed at index 0 in [8, 9, 6, 12, 15], how many swaps does Heapify-Down perform?",
    options: [
      "1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)",
      "0 swaps (8 stays at the root)",
      "2 swaps (8 swaps with 9, then with 12)",
      "3 swaps (8 sinks to index 4)"
    ],
    answer: "1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)",
    explanation: "At idx 0 (8): left[1]=9, right[2]=6. Smallest is 6 at idx 2, so swap -> [6, 9, 8, 12, 15]. At idx 2, left=5 and right=6 are both >= size (5), so Heapify-Down stops after 1 swap."
  },
  {
    id: 22,
    question: "If you decrease the key at index `k` in a Min-Heap (decrease-key operation), which helper restores the invariant?",
    options: [
      "heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below",
      "heapify_down(heap, k), because a smaller value must sink toward the leaves",
      "Both heapify_up and heapify_down starting at index 0",
      "Rebuilding the heap from scratch in O(N log N)"
    ],
    answer: "heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below",
    explanation: "Making `heap[k]` smaller preserves `heap[k] <= heap[child]` (since it was already <= its children), so only `heap[parent(k)] <= heap[k]` may be broken—which `heapify_up(heap, k)` repairs."
  },
  {
    id: 23,
    question: "If you increase the key at index `k` in a Min-Heap (increase-key operation), which helper restores the invariant?",
    options: [
      "heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above",
      "heapify_up(heap, k), because a larger value must bubble toward index 0",
      "Swap index k with index 0 and run heapify_up",
      "No restoration is ever needed when increasing a key"
    ],
    answer: "heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above",
    explanation: "Increasing `heap[k]` keeps `heap[parent(k)] <= heap[k]` valid, but `heap[k]` might now exceed `heap[left]` or `heap[right]`. Running `heapify_down(heap, k)` sinks it until order holds."
  },
  {
    id: 24,
    question: "In our C struct `MinHeap` with `int *data; int size; int capacity;`, why should `destroy_min_heap(MinHeap **heap_ref)` accept a double pointer?",
    options: [
      "So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs",
      "Because C requires double pointers whenever `malloc` is used",
      "To store two separate copies of the heap array in memory",
      "So `heapify_up` can resize the struct on the stack"
    ],
    answer: "So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs",
    explanation: "Passing `MinHeap **` lets the destructor nullify the caller's variable directly after `free()`, eliminating accidental reuse of stale heap addresses."
  },
  {
    id: 25,
    question: "What is the time complexity of extracting ALL N elements one by one from a Min-Heap using repeated `heap_pop_min` calls?",
    options: [
      "O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work",
      "O(N), because each pop is O(1) amortized",
      "O(log N), because all pops run in parallel",
      "O(N^2), because each pop shifts N elements"
    ],
    answer: "O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work",
    explanation: "Each `heap_pop_min` removes the root and sifts down in O(log N) time. Performing N extractions yields N * O(log N) = O(N log N) total time—the core extraction phase of Heapsort."
  }
];

export default questions;
