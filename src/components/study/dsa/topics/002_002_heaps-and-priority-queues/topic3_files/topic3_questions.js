const questions = [
  {
    id: 1,
    level: "basic",
    question: "How does a Priority Queue differ from a standard FIFO Queue in data structure behavior?",
    options: [
      "It always dequeues the element with the highest (or lowest) priority rather than the oldest element",
      "It only permits insertion and deletion from the same end like a stack",
      "It requires all elements to be sorted in RAM at all times",
      "It restricts stored elements to 8-bit unsigned integers"
    ],
    answer: "It always dequeues the element with the highest (or lowest) priority rather than the oldest element",
    explanation: "Unlike a FIFO queue where arrival order strictly dictates service order, a Priority Queue always serves the item with the most urgent priority key first, just like an Emergency Room triage desk."
  },
  {
    id: 2,
    level: "basic",
    question: "Why is a binary heap backed by a dynamic array preferred over an unsorted array or sorted array for a Priority Queue?",
    options: [
      "It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations",
      "It guarantees O(1) worst-case time for both enqueue and dequeue",
      "It removes the need for any comparison function",
      "It eliminates the need to track the current number of elements"
    ],
    answer: "It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations",
    explanation: "An unsorted array suffers O(N) dequeue scans, while a sorted array suffers O(N) element shifts on enqueue. A binary heap balances both operations at O(log N) while keeping peek at O(1)."
  },
  {
    id: 3,
    level: "basic",
    question: "In the generic C struct `PriorityQueue`, what is the purpose of the `void **data` member?",
    options: [
      "It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item",
      "It stores a doubly linked list of heap nodes in reverse order",
      "It holds a 2D matrix of integer priorities with fixed rows",
      "It points to the read-only code segment of the comparator function"
    ],
    answer: "It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item",
    explanation: "Because `data` has type `void **`, `data[i]` is a `void *` that can reference any struct (ER patient, graph edge, OS task, or Huffman node) without rewriting the heap logic."
  },
  {
    id: 4,
    level: "basic",
    question: "What role does the comparator function pointer `int (*cmp)(const void *a, const void *b)` play inside a generic Priority Queue?",
    options: [
      "It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs",
      "It allocates extra heap memory whenever the array becomes full",
      "It converts floating-point priorities into strings before printing",
      "It automatically frees deallocated nodes after `dequeue`"
    ],
    answer: "It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs",
    explanation: "By delegating priority comparison to `cmp`, flipping `cmp(a, b) > 0` switches between Max-Priority and Min-Priority or compares multi-field structs without touching sift-up or sift-down."
  },
  {
    id: 5,
    level: "basic",
    question: "In a 0-indexed array heap, where is the highest-priority item always located after heap invariants are restored?",
    options: [
      "At index 0 (`pq->data[0]`)",
      "At index `pq->size - 1`",
      "At index `pq->capacity / 2`",
      "At index `(pq->size - 1) / 2`"
    ],
    answer: "At index 0 (`pq->data[0]`)",
    explanation: "Both Max-Heaps and Min-Heaps keep the extreme-priority element at the tree root, which maps to `data[0]` in 0-based array representation, making `pq_peek()` an O(1) lookup."
  },
  {
    id: 6,
    level: "basic",
    question: "What is the time complexity of `pq_peek(const PriorityQueue *pq)` on a non-empty binary heap priority queue?",
    options: [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    answer: "O(1)",
    explanation: "Peeking only checks `pq->size == 0` and reads `pq->data[0]` directly without modifying the heap or calling sift-down, so it executes in constant O(1) time."
  },
  {
    id: 7,
    level: "moderate",
    question: "In `pq_create(size_t initial_cap, PQComparator cmp)`, what should happen if `cmp` is `NULL`?",
    options: [
      "Return `NULL` immediately because the heap cannot compare items without a comparator",
      "Proceed normally and sort items by raw memory address",
      "Allocate `data` first and wait until the first `dequeue` to fail",
      "Cast `initial_cap` to a function pointer as a fallback"
    ],
    answer: "Return `NULL` immediately because the heap cannot compare items without a comparator",
    explanation: "Calling a `NULL` function pointer during sift-up or sift-down causes undefined behavior / segmentation fault. Validating `cmp != NULL` in `pq_create` prevents invalid queue creation."
  },
  {
    id: 8,
    level: "moderate",
    question: "When `pq->size == pq->capacity` during `pq_enqueue`, why do we double `capacity` (`new_cap = pq->capacity * 2`) instead of increasing it by 1 slot?",
    options: [
      "Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions",
      "C's `realloc()` function refuses to grow buffers by odd numbers",
      "Doubling guarantees that `pq_dequeue` runs in O(1) time",
      "Increasing by 1 corrupts the parent index formula `(i - 1) / 2`"
    ],
    answer: "Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions",
    explanation: "Geometric growth (2x) copies at most 1 + 2 + 4 + ... + N <= 2N pointers across N insertions, averaging O(1) copy work per insertion. Linear (+1) growth copies 1 + 2 + ... + N = O(N^2)."
  },
  {
    id: 9,
    level: "moderate",
    question: "Why is writing `pq->data = realloc(pq->data, new_size);` directly considered a dangerous C bug?",
    options: [
      "If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak",
      "`realloc` always frees `pq->data` even when allocation fails",
      "`realloc` cannot resize arrays of `void *` pointers",
      "It automatically zeroes out `pq->size` on success"
    ],
    answer: "If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak",
    explanation: "On failure, `realloc` returns `NULL` while leaving the original memory block intact. Capturing the result in a temporary `void **resized` preserves `pq->data` so the caller can recover or clean up safely."
  },
  {
    id: 10,
    level: "moderate",
    question: "Which sequence of steps accurately describes `pq_enqueue` in a dynamic array binary heap?",
    options: [
      "Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent",
      "Place item at `data[0]`, shift all existing elements right by 1, and increment `size`",
      "Insert item at `data[size]` and run sift-down from index `size - 1`",
      "Append item at `data[size]` and run `qsort` over the whole array"
    ],
    answer: "Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent",
    explanation: "Appending at the end preserves the complete binary tree shape, and sifting up restores the heap-order property along a single root-to-leaf path of length at most floor(log2 N)."
  },
  {
    id: 11,
    level: "moderate",
    question: "In a 0-indexed binary heap, if a node is at index `i > 0`, what is the index of its parent?",
    options: [
      "`(i - 1) / 2`",
      "`i / 2`",
      "`(i + 1) / 2`",
      "`2 * i - 1`"
    ],
    answer: "`(i - 1) / 2`",
    explanation: "In 0-based indexing, root 0 has children 1 and 2 (`(1-1)/2 = 0`, `(2-1)/2 = 0`), node 1 has children 3 and 4 (`(3-1)/2 = 1`, `(4-1)/2 = 1`), and generally `(i - 1) / 2` gives the parent."
  },
  {
    id: 12,
    level: "moderate",
    question: "Which step happens immediately after saving `top = pq->data[0]` inside `pq_dequeue`?",
    options: [
      "Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0",
      "Shift `pq->data[1 .. size-1]` left by one position",
      "Set `pq->data[0] = NULL` and increment `pq->size`",
      "Swap `pq->data[0]` with `pq->data[1]` only"
    ],
    answer: "Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0",
    explanation: "Replacing the removed root with the last leaf (`data[--size]`) preserves the complete binary tree structure in O(1), and sifting down restores heap order in O(log N)."
  },
  {
    id: 13,
    level: "moderate",
    question: "During sift-down at index `i`, why must we check `right < pq->size` before calling `pq->cmp(pq->data[right], pq->data[left])`?",
    options: [
      "A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory",
      "Because `left` is always greater than `right` in C integer arithmetic",
      "Because the right child is stored at index `2*i` instead of `2*i + 2`",
      "To ensure `pq->capacity` is doubled before comparison"
    ],
    answer: "A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory",
    explanation: "In a complete binary tree, the last internal node often has only a left child. Short-circuiting `right < pq->size` prevents dereferencing an uninitialized or out-of-bounds slot."
  },
  {
    id: 14,
    level: "moderate",
    question: "What should `pq_dequeue` return when `pq == NULL` or `pq->size == 0`?",
    options: [
      "`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`",
      "An uninitialized `void *` pointer from `pq->data[-1]`",
      "The stale pointer previously stored at `pq->data[0]`",
      "It should decrement `pq->size` to `-1` and return `pq->data[0]`"
    ],
    answer: "`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`",
    explanation: "Since `size` is an unsigned `size_t`, decrementing `0` wraps around to `SIZE_MAX`! Checking `pq == NULL || pq->size == 0` first is critical to prevent unsigned underflow and segfaults."
  },
  {
    id: 15,
    level: "moderate",
    question: "Suppose `size_t` is used for `pq->size`. What catastrophic bug occurs if you forget `if (pq->size == 0) return NULL;` before executing `pq->data[--pq->size]`?",
    options: [
      "Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access",
      "The compiler automatically converts `size_t` to `float`",
      "`pq->size` stops at `0` because `size_t` saturates at zero",
      "`pq->capacity` resets to `0` automatically"
    ],
    answer: "Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access",
    explanation: "Unlike signed integers, `size_t` is unsigned; decrementing `0` wraps modulo 2^64 (or 2^32), making `2*i + 1 < pq->size` true across huge garbage indices and triggering a crash."
  },
  {
    id: 16,
    level: "basic",
    question: "In an ER Triage Priority Queue, two patients arrive with the exact same priority `8`: `#104` arrives before `#109`. How can the comparator guarantee FIFO tie-breaking?",
    options: [
      "When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`",
      "Always return `0` from the comparator whenever priorities are equal",
      "Double the queue capacity whenever two priorities match",
      "Store both patients inside `pq->data[0]`"
    ],
    answer: "When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`",
    explanation: "A binary heap is not naturally stable on ties because swaps can reorder equal keys. Including a strictly increasing `id` (or timestamp) as a tie-breaker in `cmp` restores deterministic FIFO fairness."
  },
  {
    id: 17,
    level: "advanced",
    question: "If an ER Priority Queue starts with `capacity = 2`, after how many total `enqueue` operations (with zero `dequeue`s) will `capacity` become `8`?",
    options: [
      "On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)",
      "On the 3rd enqueue",
      "On the 4th enqueue",
      "On the 8th enqueue"
    ],
    answer: "On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)",
    explanation: "Enqueue 1 & 2 fit in cap=2. Enqueue 3 triggers 2->4. Enqueue 4 fits in cap=4 (size=4). Enqueue 5 sees size==capacity (4==4) and triggers 4->8."
  },
  {
    id: 18,
    level: "moderate",
    question: "When `pq_destroy(PriorityQueue *pq, void (*free_item)(void *))` runs while 3 items remain in the queue, why does it accept a `free_item` callback?",
    options: [
      "Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup",
      "Because `free(pq->data)` automatically frees every struct pointed to by `data[i]`",
      "Because `free_item` is required by C99 to free `size_t` variables",
      "To re-sort the remaining items before program exit"
    ],
    answer: "Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup",
    explanation: "Calling `free(pq->data)` only releases the array of pointers, not the `TriageTask` structs those pointers point to. Passing `free` (or a custom destructor) lets `pq_destroy` clean up un-dequeued payloads without leaks."
  },
  {
    id: 19,
    level: "moderate",
    question: "What happens if the caller stores pointers to stack-allocated local structs (or static constants) inside `PriorityQueue`?",
    options: [
      "Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`",
      "Pass `free` as `free_item` to `pq_destroy` anyway",
      "The `PriorityQueue` automatically copies stack structs onto the heap",
      "`pq_peek()` will return `NULL` for stack structs"
    ],
    answer: "Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`",
    explanation: "Calling `free()` on stack or static addresses is undefined behavior. Passing `free_item = NULL` skips item freeing while still freeing `pq->data` and `pq` itself."
  },
  {
    id: 20,
    level: "advanced",
    question: "What is the key architectural trade-off between storing `void **data` (array of pointers) versus a contiguous `char *buffer` with `size_t elem_size` in a generic C Priority Queue?",
    options: [
      "`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads",
      "`void **data` has O(1) dequeue while flat `char *` has O(N) dequeue",
      "Flat `char *` buffers cannot use `realloc()` to grow capacity",
      "`void **data` does not require a comparator function pointer"
    ],
    answer: "`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads",
    explanation: "Swapping two pointers takes 3 register moves regardless of struct size, whereas `memcpy` of a 256-byte struct on every sift step is costly. Conversely, small structs in a flat buffer avoid extra pointer indirection."
  },
  {
    id: 21,
    level: "moderate",
    question: "In `pq_create`, why is `malloc(initial_cap * sizeof(*(pq->data)))` preferred over `malloc(initial_cap * sizeof(int))`?",
    options: [
      "`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems",
      "`sizeof(int)` is always larger than `sizeof(void *)`",
      "`sizeof(*(pq->data))` allocates space for the full `TriageTask` struct directly",
      "`sizeof(int)` causes a syntax error inside `malloc`"
    ],
    answer: "`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems",
    explanation: "On LP64 platforms (64-bit Linux/Windows), `int` is 4 bytes while `void *` is 8 bytes. Using `sizeof(*(pq->data))` binds the allocation size directly to the pointer element type and prevents heap corruption."
  },
  {
    id: 22,
    level: "moderate",
    question: "In `pq_destroy`, why is it good defensive practice to set `pq->data = NULL; pq->size = 0; pq->capacity = 0;` right before `free(pq)`?",
    options: [
      "It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early",
      "It forces the OS to wipe all physical RAM pages immediately",
      "It is mandatory in C11 for `free(pq)` to compile",
      "It shrinks the executable binary size"
    ],
    answer: "It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early",
    explanation: "Clearing internal pointers and counters before freeing prevents accidental reuse of dangling `data` pointers and makes debugging use-after-free errors immediate and deterministic."
  },
  {
    id: 23,
    level: "advanced",
    question: "Suppose we have a Max-PQ holding priorities `[9, 7, 5, 3, 2]` (0-indexed). After calling `pq_dequeue()`, which element is temporarily moved to index `0` BEFORE sift-down begins?",
    options: [
      "`2` (from the last occupied slot, index 4)",
      "`7` (the left child of root)",
      "`5` (the right child of root)",
      "`3` (index 3)"
    ],
    answer: "`2` (from the last occupied slot, index 4)",
    explanation: "`pq_dequeue` saves root `9`, decrements `size` from 5 to 4, and moves `data[4]` (`2`) to `data[0]`. Sift-down then swaps `2` with `7` (larger child) and then `3`, producing `[7, 3, 5, 2]`."
  },
  {
    id: 24,
    level: "advanced",
    question: "In Question 23, starting from `[9, 7, 5, 3, 2]`, what is the exact array state after `pq_dequeue()` finishes sift-down?",
    options: [
      "`[7, 3, 5, 2]`",
      "`[7, 5, 3, 2]`",
      "`[7, 2, 5, 3]`",
      "`[5, 7, 3, 2]`"
    ],
    answer: "`[7, 3, 5, 2]`",
    explanation: "At `i = 0` (`2`), children are `7` (idx 1) and `5` (idx 2). `7` wins, so swap `2` and `7` -> `[7, 2, 5, 3]`. At `i = 1` (`2`), only child is `3` (idx 3). `3 > 2`, so swap `2` and `3` -> `[7, 3, 5, 2]`."
  },
  {
    id: 25,
    level: "basic",
    question: "Which classic algorithms and systems directly rely on a Priority Queue backed by a binary heap?",
    options: [
      "Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers",
      "Binary search on a static sorted array and linear stack reversal",
      "Bubble sort and hash table chaining exclusively",
      "Singly linked list midpoint detection using fast and slow pointers"
    ],
    answer: "Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers",
    explanation: "Whenever a system or algorithm repeatedly extracts the minimum-cost or maximum-priority item while dynamically inserting new candidates (Dijkstra, Prim, Huffman, schedulers), a heap-backed Priority Queue is the standard engine."
  }
];

export default questions;
