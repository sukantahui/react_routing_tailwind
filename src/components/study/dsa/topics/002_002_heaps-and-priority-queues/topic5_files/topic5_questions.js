const questions = [
  {
    "id": 1,
    "question": "To find the Top-K LARGEST elements in a continuous data stream, which heap type and size should you maintain?",
    "options": [
      "A Min-Heap of maximum size K",
      "A Max-Heap of maximum size K",
      "A Min-Heap of size N (total stream length)",
      "A sorted linked list of size N"
    ],
    "answer": "A Min-Heap of maximum size K",
    "explanation": "A Min-Heap of size K keeps the smallest of the top K candidates at index 0, acting as an O(1) gatekeeper threshold against every incoming element."
  },
  {
    "id": 2,
    "question": "What does the root element heap[0] represent once the size-K Min-Heap has received at least K elements from the stream?",
    "options": [
      "The K-th largest element seen in the stream so far",
      "The 1st largest (overall maximum) element seen so far",
      "The median of the entire stream",
      "The most recently inserted element"
    ],
    "answer": "The K-th largest element seen in the stream so far",
    "explanation": "Because the heap holds the K largest elements seen so far and is a Min-Heap, its minimum element at root[0] is strictly the K-th largest overall."
  },
  {
    "id": 3,
    "question": "Why does using a Max-Heap of size K fail as an efficient online filter for finding the Top-K largest elements?",
    "options": [
      "Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time",
      "A Max-Heap cannot store integer values",
      "A Max-Heap requires O(K^2) memory per insertion",
      "Max-Heaps cannot be represented inside a 1D C array"
    ],
    "answer": "Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time",
    "explanation": "In a Max-Heap of size K, the smallest of the K elements sits somewhere in the leaf layer, forcing linear scanning or storing all N elements."
  },
  {
    "id": 4,
    "question": "Suppose K = 3 and the stream [12, 5, 40, 8, 99, 23, 60] is processed one element at a time. What is the Min-Heap right after processing the first 3 elements (12, 5, 40)?",
    "options": [
      "[5, 12, 40]",
      "[40, 12, 5]",
      "[12, 5, 40]",
      "[5, 40, 12]"
    ],
    "answer": "[5, 12, 40]",
    "explanation": "Inserting 12 gives [12]. Inserting 5 bubbles up above 12 to give [5, 12]. Inserting 40 at index 2 satisfies 40 >= 5, leaving [5, 12, 40]."
  },
  {
    "id": 5,
    "question": "Continuing with K = 3 and Min-Heap [5, 12, 40], when 8 arrives next from the stream, what happens?",
    "options": [
      "5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]",
      "8 is rejected because 8 < 40",
      "40 is evicted to make room for 8",
      "8 is appended at index 3, increasing heap size to 4"
    ],
    "answer": "5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]",
    "explanation": "Since 8 > gatekeeper 5, 5 is replaced at root[0] by 8. Checking children 12 and 40 shows 8 <= min(12, 40), so no downward swap is needed."
  },
  {
    "id": 6,
    "question": "Continuing the trace for stream [12, 5, 40, 8, 99, 23, 60] with K = 3, what is the final Min-Heap array after 60 is processed?",
    "options": [
      "[40, 99, 60]",
      "[99, 60, 40]",
      "[23, 99, 60]",
      "[40, 60, 99]"
    ],
    "answer": "[40, 99, 60]",
    "explanation": "After 99 -> [12, 99, 40], after 23 -> [23, 99, 40]. When 60 arrives, 23 is evicted and 60 swaps with its smaller child 40 (at index 2), yielding [40, 99, 60]."
  },
  {
    "id": 7,
    "question": "What is the worst-case time complexity to process a stream of N elements using a Min-Heap of fixed size K?",
    "options": [
      "O(N log K)",
      "O(N log N)",
      "O(N * K)",
      "O(K log N)"
    ],
    "answer": "O(N log K)",
    "explanation": "Each of the N elements triggers at most one O(log K) heapify-up or heapify-down operation on a heap of height log2(K)."
  },
  {
    "id": 8,
    "question": "What is the auxiliary space complexity of the size-K Min-Heap streaming algorithm (excluding the final output if read in-place)?",
    "options": [
      "O(K)",
      "O(N)",
      "O(N log K)",
      "O(1) regardless of K"
    ],
    "answer": "O(K)",
    "explanation": "Only K elements are ever stored in memory at once, regardless of whether the incoming stream has 1,000 or 1,000,000,000 items."
  },
  {
    "id": 9,
    "question": "When the Min-Heap is full (size == K) and an incoming number x satisfies x <= heap[0], how long does it take to process x?",
    "options": [
      "O(1) time with zero swaps",
      "O(log K) time because x must bubble down",
      "O(K) time to verify all elements",
      "O(log N) time"
    ],
    "answer": "O(1) time with zero swaps",
    "explanation": "Since all K elements in the heap are already >= heap[0] >= x, x cannot belong to the Top-K largest and is discarded after a single comparison."
  },
  {
    "id": 10,
    "question": "When x > heap[0] on a full Min-Heap of size K, why is setting heap[0] = x followed by heapifyDown(0) preferred over calling popMin() then push(x)?",
    "options": [
      "Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes",
      "popMin() + push(x) breaks the Min-Heap property",
      "Replace-root reduces space complexity from O(K) to O(1)",
      "heapifyDown(0) runs in O(1) worst-case time"
    ],
    "answer": "Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes",
    "explanation": "Popping moves the last leaf to root and sifts down, then pushing appends at the end and sifts up. Overwriting root[0] directly cuts the heap work in half."
  },
  {
    "id": 11,
    "question": "Suppose the full Min-Heap (K = 3) currently contains [40, 99, 60] and the next stream element is 40 (a duplicate of the gatekeeper). What should the algorithm do?",
    "options": [
      "Ignore 40 in O(1) because 40 is not strictly greater than heap[0]",
      "Evict 40 and re-insert 40 using heapifyDown",
      "Reject 40 only if 99 is also duplicated",
      "Expand the heap capacity to K + 1"
    ],
    "answer": "Ignore 40 in O(1) because 40 is not strictly greater than heap[0]",
    "explanation": "Replacing 40 with an identical 40 leaves the multiset {40, 60, 99} unchanged. Checking x > heap[0] avoids redundant sift-down work on ties."
  },
  {
    "id": 12,
    "question": "Wait: what if the stream is [40, 99, 60, 99] with K = 3? How is the second 99 handled?",
    "options": [
      "Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]",
      "Duplicates are automatically deduplicated so 99 is skipped",
      "Both 99s are rejected because 99 is already in the heap",
      "The heap shrinks to size 2"
    ],
    "answer": "Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]",
    "explanation": "Standard Top-K largest keeps multiplicity (the 3 largest values overall, including ties), so 99 > 40 rightly evicts 40."
  },
  {
    "id": 13,
    "question": "In a 0-based C array implementation of a Min-Heap, if a parent is at index i = 0, what are the indices of its left and right children?",
    "options": [
      "Left = 1, Right = 2",
      "Left = 0, Right = 1",
      "Left = 2, Right = 3",
      "Left = 1, Right = 3"
    ],
    "answer": "Left = 1, Right = 2",
    "explanation": "Zero-based binary heap formulas are left = 2*i + 1 and right = 2*i + 2. For i = 0, left = 1 and right = 2."
  },
  {
    "id": 14,
    "question": "In a 0-based Min-Heap, what is the parent index of an element inserted at index i = 6?",
    "options": [
      "2",
      "3",
      "1",
      "5"
    ],
    "answer": "2",
    "explanation": "Using integer division, parent(i) = (i - 1) / 2 = (6 - 1) / 2 = 5 / 2 = 2."
  },
  {
    "id": 15,
    "question": "What happens if a finite stream contains only N = 2 elements [-12, -3] when K = 4?",
    "options": [
      "Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements",
      "The algorithm crashes with an array out-of-bounds error",
      "The algorithm pads the remaining 2 slots with 0",
      "Only -3 is kept because -12 is negative"
    ],
    "answer": "Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements",
    "explanation": "During Phase 1 (size < K), every element enters the heap. When the stream ends early, extracting heap->size elements handles N < K cleanly without sentinel padding."
  },
  {
    "id": 16,
    "question": "Why should a C implementation NEVER initialize an empty Min-Heap array with -1 or 0 as a sentinel value?",
    "options": [
      "Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this",
      "C arrays cannot store the number -1",
      "Setting elements to 0 causes a segmentation fault",
      "Sentinels double the asymptotic time complexity"
    ],
    "answer": "Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this",
    "explanation": "If the stream consists of negative integers like [-50, -10, -3], a 0 or -1 sentinel would falsely block valid stream numbers."
  },
  {
    "id": 17,
    "question": "If you extract the minimum element repeatedly from the final size-K Min-Heap until it is empty, in what order do the Top-K elements emerge?",
    "options": [
      "Ascending order (from K-th largest up to 1st largest)",
      "Descending order (from 1st largest down to K-th largest)",
      "Original stream arrival order",
      "Random order depending on compiler optimization"
    ],
    "answer": "Ascending order (from K-th largest up to 1st largest)",
    "explanation": "Popping the root of a Min-Heap repeatedly always yields the smallest remaining element first, producing ascending order in O(K log K) time."
  },
  {
    "id": 18,
    "question": "How can you print the final Top-K elements in DESCENDING order (largest first) after extracting from the Min-Heap?",
    "options": [
      "Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence",
      "Simply read the raw Min-Heap array backwards from index K - 1 to 0",
      "Multiply every heap element by -1 during output",
      "Call heapifyUp(0) once"
    ],
    "answer": "Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence",
    "explanation": "A raw heap array is only partially ordered (parent <= children), not fully sorted. Extracting K times and filling backwards produces descending order in O(K log K)."
  },
  {
    "id": 19,
    "question": "When K = 1, how does the size-1 Min-Heap algorithm behave on a stream of N elements?",
    "options": [
      "It tracks the single running maximum in O(N) total time and O(1) space",
      "It fails because a heap cannot have size 1",
      "It takes O(N log N) time",
      "It returns the minimum element instead of the maximum"
    ],
    "answer": "It tracks the single running maximum in O(N) total time and O(1) space",
    "explanation": "With K = 1, log2(1) = 0 swaps are ever needed! heap[0] simply updates whenever val > heap[0], matching a standard running-max loop."
  },
  {
    "id": 20,
    "question": "When K equals N (you want all N elements in Top-N), what is the time complexity of the size-K Min-Heap approach?",
    "options": [
      "O(N log N)",
      "O(N)",
      "O(log N)",
      "O(N^2)"
    ],
    "answer": "O(N log N)",
    "explanation": "Substituting K = N into O(N log K) gives O(N log N), matching comparison-based sorting."
  },
  {
    "id": 21,
    "question": "Which C deallocation sequence correctly frees a dynamically allocated MinHeap struct that owns a heap->data integer array?",
    "options": [
      "free(heap->data); heap->data = NULL; free(heap); heap = NULL;",
      "free(heap); free(heap->data);",
      "heap = NULL; free(heap);",
      "Only free(heap); because C automatically frees nested pointers"
    ],
    "answer": "free(heap->data); heap->data = NULL; free(heap); heap = NULL;",
    "explanation": "Freeing the parent struct first creates a use-after-free when accessing heap->data, and skipping free(heap->data) leaks the array. Always free inner buffers before the outer struct."
  },
  {
    "id": 22,
    "question": "In createMinHeap(int k), if malloc succeeds for the MinHeap struct but fails (returns NULL) for heap->data, what must you do before returning or exiting?",
    "options": [
      "Call free(heap) so the struct allocation is not leaked",
      "Leave heap allocated and try accessing heap->data[0]",
      "Return heap with capacity = k and size = 0",
      "Call free(heap->data) anyway"
    ],
    "answer": "Call free(heap) so the struct allocation is not leaked",
    "explanation": "Partial allocation cleanup prevents memory leaks on allocation failure: always release already-acquired resources when a subsequent malloc fails."
  },
  {
    "id": 23,
    "question": "Compare finding Top-10 largest values across 10,000,000 incoming network latency logs using full sorting vs a size-10 Min-Heap. Which statement is true?",
    "options": [
      "The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs",
      "Full sorting is faster because quicksort has no constants",
      "The size-10 Min-Heap requires storing all 10,000,000 logs first",
      "Both approaches require O(N) auxiliary memory"
    ],
    "answer": "The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs",
    "explanation": "With N = 10^7 and K = 10, O(K) space is tiny (~40 bytes for 4-byte ints) and O(N log K) performs vastly less work than O(N log N)."
  },
  {
    "id": 24,
    "question": "In heapifyDown(heap, index), why must you compare heap->data[index] against the SMALLER of its two existing children rather than arbitrarily picking the left child?",
    "options": [
      "Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling",
      "The right child is always smaller than the left child in a Min-Heap",
      "Left children cannot be swapped in C",
      "Picking the smaller child doubles the heap height"
    ],
    "answer": "Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling",
    "explanation": "For the Min-Heap invariant (parent <= both children) to hold at the current node, the smaller child must rise to become the parent."
  },
  {
    "id": 25,
    "question": "If a problem flips and asks for the Top-K SMALLEST elements in a live stream instead of the Top-K largest, how should your size-K heap change?",
    "options": [
      "Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]",
      "Keep using a Min-Heap of size K and evict whenever incoming value < heap[0]",
      "Use a Min-Heap of size 2*K",
      "It is impossible to find Top-K smallest in a stream with O(K) space"
    ],
    "answer": "Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]",
    "explanation": "By symmetry, to guard the K smallest items, the largest of those K items must sit at root[0] as the gatekeeper—which is a Max-Heap of size K!"
  }
];

export default questions;
