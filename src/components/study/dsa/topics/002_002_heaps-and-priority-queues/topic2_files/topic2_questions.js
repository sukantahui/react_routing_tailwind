const questions = [
  {
    id: 1,
    level: "basic",
    question: "In Floyd's bottom-up buildHeap algorithm on a 0-based array of size N, which indices represent leaf nodes that can be skipped completely?",
    options: [
      "Indices from floor(N / 2) to N - 1",
      "Indices from 0 to floor(N / 2) - 1",
      "Only the last two indices N - 2 and N - 1",
      "All odd indices in the array"
    ],
    answer: "Indices from floor(N / 2) to N - 1",
    explanation: "In a 0-based binary heap, index i has left child at 2*i + 1. Whenever i >= floor(N / 2), 2*i + 1 >= N, so the node has no children and is a trivial 1-element heap."
  },
  {
    id: 2,
    level: "basic",
    question: "What is the starting index of the backward loop in 0-based Floyd's bottom-up buildHeap for N >= 2 elements?",
    options: [
      "(N / 2) - 1",
      "N / 2",
      "N - 1",
      "0"
    ],
    answer: "(N / 2) - 1",
    explanation: "The last element in a 0-based array is at index N - 1. Its parent is at ((N - 1) - 1) / 2 = (N / 2) - 1, which is the last internal node with at least one child."
  },
  {
    id: 3,
    level: "basic",
    question: "Why does Floyd's buildHeap loop run BACKWARD from (N / 2) - 1 down to 0 instead of forward from 0 up to (N / 2) - 1?",
    options: [
      "Sifting down at index i requires its left and right subtrees to already be valid heaps",
      "Backward loops automatically sort the array in ascending order",
      "C compilers optimize decrement loops twice as fast as increment loops",
      "Sifting down at index 0 deletes the root element"
    ],
    answer: "Sifting down at index i requires its left and right subtrees to already be valid heaps",
    explanation: "The correctness invariant of siftDown(i) assumes the subtrees rooted at 2i+1 and 2i+2 are already valid heaps. Processing smaller subtrees near the bottom first establishes that invariant."
  },
  {
    id: 4,
    level: "basic",
    question: "What is the tight worst-case time complexity of Floyd's bottom-up buildHeap on N elements?",
    options: [
      "Theta(N)",
      "Theta(N log N)",
      "Theta(N^2)",
      "Theta(log N)"
    ],
    answer: "Theta(N)",
    explanation: "Although a single siftDown can cost O(log N) at the root, most nodes sit near the bottom with height 0 or 1. Summing work across all heights yields O(N), and inspecting every non-leaf requires Omega(N), giving Theta(N)."
  },
  {
    id: 5,
    level: "basic",
    question: "What is the auxiliary space complexity of in-place iterative Floyd's buildHeap in C?",
    options: [
      "O(1) constant extra space",
      "O(log N) heap stack frames",
      "O(N) auxiliary buffer space",
      "O(N log N) pointer table space"
    ],
    answer: "O(1) constant extra space",
    explanation: "Iterative siftDown swaps elements directly within the input array using only a few integer index variables and one temporary swap variable, requiring O(1) auxiliary space."
  },
  {
    id: 6,
    level: "basic",
    question: "Roughly what fraction of nodes in a complete binary tree of N nodes are leaves (height 0)?",
    options: [
      "About half (ceil(N / 2) nodes)",
      "About one quarter (N / 4 nodes)",
      "Only log2(N) nodes",
      "Exactly sqrt(N) nodes"
    ],
    answer: "About half (ceil(N / 2) nodes)",
    explanation: "In any complete binary tree, indices floor(N/2) through N-1 are leaves, which equals ceil(N/2) nodes—more than half of the entire heap does zero swaps during buildHeap."
  },
  {
    id: 7,
    level: "moderate",
    question: "In the buildHeap proof, why must we measure a node's work by its HEIGHT h rather than its DEPTH d?",
    options: [
      "siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)",
      "Depth is always greater than N",
      "Height and depth are identical for every node in a heap",
      "siftDown moves a node upward toward the root"
    ],
    answer: "siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)",
    explanation: "Sift-up (top-down) moves toward the root so its worst case is depth d. Sift-down (bottom-up) moves toward a leaf, so its worst case is the node's height h."
  },
  {
    id: 8,
    level: "moderate",
    question: "At most how many nodes exist at height h in an N-element binary heap (where leaves have height 0)?",
    options: [
      "ceil(N / 2^(h + 1))",
      "floor(N / 2^h)",
      "2^h",
      "N - 2^h"
    ],
    answer: "ceil(N / 2^(h + 1))",
    explanation: "Height 0 (leaves) has ceil(N / 2) = ceil(N / 2^1) nodes; height 1 has at most ceil(N / 4) = ceil(N / 2^2) nodes; in general, height h has at most ceil(N / 2^(h + 1)) nodes."
  },
  {
    id: 9,
    level: "moderate",
    question: "What is the exact value of the infinite series S = sum_{h=1}^{infinity} (h / 2^h) that appears in the buildHeap proof?",
    options: [
      "2",
      "1",
      "4",
      "log2(N)"
    ],
    answer: "2",
    explanation: "Using S = 1/2 + 2/4 + 3/8 + 4/16 + ..., subtracting S from 2S = 1 + 2/2 + 3/4 + 4/8 + ... gives S = 1 + 1/2 + 1/4 + 1/8 + ... = 2."
  },
  {
    id: 10,
    level: "moderate",
    question: "Using the bound count(h) <= N / 2^(h + 1) and max swaps h per node, what upper bound does (N / 2) * sum_{h=1}^{infinity} (h / 2^h) evaluate to?",
    options: [
      "N swaps (and therefore at most 2N comparisons)",
      "N log2(N) swaps",
      "N / 2 swaps",
      "4N swaps"
    ],
    answer: "N swaps (and therefore at most 2N comparisons)",
    explanation: "Since sum_{h=1}^{infinity} (h / 2^h) = 2, multiplying by (N / 2) gives (N / 2) * 2 = N swaps. Each downward step checks at most 2 children, bounding total comparisons by 2N."
  },
  {
    id: 11,
    level: "moderate",
    question: "Why does naive Top-Down heap construction (calling insert/siftUp N times on [1, 2, ..., N]) take Theta(N log N) time instead of Theta(N)?",
    options: [
      "The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root",
      "insert() allocates a new array on every call",
      "siftUp compares three children at every level",
      "Top-Down construction cannot skip internal nodes"
    ],
    answer: "The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root",
    explanation: "When inserting [1, 2, ..., N] into a Max-Heap one by one, every newly appended element is larger than all existing elements, forcing the last N/2 elements to climb Theta(log N) levels each."
  },
  {
    id: 12,
    level: "moderate",
    question: "Trace Floyd's Max-Heap buildHeap on A = [1, 2, 3, 4, 5, 6, 7] (N = 7). What is the resulting array?",
    options: [
      "[7, 5, 6, 4, 2, 1, 3]",
      "[7, 6, 5, 4, 3, 2, 1]",
      "[7, 4, 6, 1, 2, 5, 3]",
      "[7, 5, 6, 1, 2, 3, 4]"
    ],
    answer: "[7, 5, 6, 4, 2, 1, 3]",
    explanation: "i=2 swaps 3 with 7 -> [1,2,7,4,5,6,3]. i=1 swaps 2 with 5 -> [1,5,7,4,2,6,3]. i=0 swaps 1 with 7, then 1 with 6 -> [7,5,6,4,2,1,3]."
  },
  {
    id: 13,
    level: "moderate",
    question: "For N = 7 in the dry run on [1, 2, 3, 4, 5, 6, 7], how many total swaps does Floyd's Max-Heap buildHeap perform?",
    options: [
      "4 swaps",
      "7 swaps",
      "10 swaps",
      "14 swaps"
    ],
    answer: "4 swaps",
    explanation: "Node i=2 performs 1 swap, i=1 performs 1 swap, and i=0 performs 2 swaps, for a total of 4 swaps (which equals N - popcount(7) = 7 - 3 = 4)."
  },
  {
    id: 14,
    level: "moderate",
    question: "In a 1-based binary heap array A[1..N], what is the index of the last non-leaf node where Floyd's loop starts?",
    options: [
      "floor(N / 2)",
      "floor(N / 2) - 1",
      "floor((N + 1) / 2)",
      "N - 1"
    ],
    answer: "floor(N / 2)",
    explanation: "In 1-based indexing, the parent of node N is floor(N / 2), and children of i are 2i and 2i + 1. So floor(N / 2) is the last internal node."
  },
  {
    id: 15,
    level: "moderate",
    question: "If you store the loop variable i as unsigned `size_t` in `for (size_t i = (n / 2) - 1; i >= 0; i--)`, what bug occurs in C when n = 2 or when i reaches 0?",
    options: [
      "Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash",
      "The compiler automatically converts size_t to signed int",
      "The loop terminates one iteration early at i = 1",
      "It halves the number of swaps"
    ],
    answer: "Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash",
    explanation: "An unsigned variable is always >= 0. When i is 0 and decrements, it wraps around to SIZE_MAX, and when n = 1, (n / 2) - 1 immediately underflows to SIZE_MAX."
  },
  {
    id: 16,
    level: "moderate",
    question: "In C, why should buildHeap guard `if (arr == NULL || n <= 1) return;` before starting the loop?",
    options: [
      "To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap",
      "Because heaps cannot store negative integers",
      "Because malloc always fails for n <= 1",
      "To force the array into ascending order"
    ],
    answer: "To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap",
    explanation: "An array of 0 or 1 elements has no parent-child pairs and therefore satisfies the heap invariant automatically; checking arr == NULL prevents crashes on invalid pointers."
  },
  {
    id: 17,
    level: "advanced",
    question: "What is the EXACT worst-case number of swaps performed by bottom-up buildHeap on an N-element heap (where s_2(N) is the number of 1-bits in the binary representation of N)?",
    options: [
      "N - s_2(N)",
      "2N - 1",
      "N + log2(N)",
      "N / 2"
    ],
    answer: "N - s_2(N)",
    explanation: "Each subtree of size 2^k - 1 in the binary decomposition contributes (2^k - 1) - k + ... telescoping across levels to exactly N - s_2(N) swaps (for example, N=15 has 4 one-bits, giving max 15 - 4 = 11 swaps)."
  },
  {
    id: 18,
    level: "advanced",
    question: "For a perfect binary tree of N = 15 nodes (height H = 3), what is the exact worst-case swap count summed level by level?",
    options: [
      "11 swaps (8*0 + 4*1 + 2*2 + 1*3)",
      "15 swaps",
      "30 swaps",
      "45 swaps"
    ],
    answer: "11 swaps (8*0 + 4*1 + 2*2 + 1*3)",
    explanation: "8 leaves do 0 swaps; 4 nodes at height 1 do at most 1 swap each (4); 2 nodes at height 2 do at most 2 swaps each (4); 1 root at height 3 does at most 3 swaps (3). Total = 4 + 4 + 3 = 11 < 15."
  },
  {
    id: 19,
    level: "advanced",
    question: "During siftDown in a Max-Heap, why can one single downward step require TWO array comparisons?",
    options: [
      "One comparison finds the larger of the left and right children, and the second compares that larger child against the parent",
      "One comparison checks if the index is prime, and the second checks parity",
      "The parent must be compared with its grandparent as well",
      "Both children are always swapped sequentially"
    ],
    answer: "One comparison finds the larger of the left and right children, and the second compares that larger child against the parent",
    explanation: "Because a parent can have two children (2i+1 and 2i+2), siftDown compares the left and right children first (when both exist) and then compares the winning child with the parent, giving <= 2h comparisons at height h."
  },
  {
    id: 20,
    level: "advanced",
    question: "Why does Heapsort still take O(N log N) overall even though its initial buildHeap phase takes only O(N) time?",
    options: [
      "The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)",
      "buildHeap actually takes O(N log N) when called inside Heapsort",
      "Swapping the root with the last element costs O(N) per iteration",
      "Array reversal at the end takes O(N log N)"
    ],
    answer: "The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)",
    explanation: "Heapsort runs buildHeap once in O(N), then repeatedly swaps A[0] with A[end] and runs siftDown from the root (index 0) N - 1 times. Total = O(N) + O(N log N) = O(N log N)."
  },
  {
    id: 21,
    level: "advanced",
    question: "In a d-ary heap (where every internal node has up to d children), how does Floyd's bottom-up buildHeap still compare asymptotically?",
    options: [
      "Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d",
      "It becomes O(N^2) for d >= 3",
      "It becomes O(log N) independent of N",
      "Bottom-up heapification does not work for d > 2"
    ],
    answer: "Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d",
    explanation: "For fixed d >= 2, sum_{h>=1} h / d^h = d / (d - 1)^2, so swaps are O(N / d) and comparisons across d children per step are O(d * N / d) = O(N)!"
  },
  {
    id: 22,
    level: "advanced",
    question: "Suppose we implement siftDown recursively in C instead of iteratively. What risk arises if an invalid heap size or corrupted index occurs, and what changes in space complexity?",
    options: [
      "Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow",
      "Time complexity degrades to O(N^2)",
      "Recursive siftDown cannot construct a Min-Heap",
      "The compiler disables tail-call execution and deletes the array"
    ],
    answer: "Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow",
    explanation: "Even though siftDown is tail-recursive (at most O(log N) depth), an iterative while loop guarantees strict O(1) stack space regardless of compiler optimization level (-O0 vs -O2)."
  },
  {
    id: 23,
    level: "advanced",
    question: "In the algebraic proof for S = sum_{h=1}^{infinity} h / 2^h, what happens when we compute 2S - S?",
    options: [
      "The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2",
      "Every odd term cancels out leaving 1 / (N log N)",
      "The series diverges to infinity",
      "It yields N - 1 directly"
    ],
    answer: "The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2",
    explanation: "Shifting S by multiplying by 2 aligns (h+1)/2^h with h/2^h, whose difference is 1/2^h—a convergent geometric series summing to 2."
  },
  {
    id: 24,
    level: "advanced",
    question: "If you need to find the k largest elements from an unsorted array of N integers in RAM where k is small, how does Floyd's O(N) buildHeap help?",
    options: [
      "Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting",
      "buildHeap automatically puts the k largest elements in indices 0..k-1 in sorted order",
      "It reduces extraction time to O(1) per element",
      "It avoids having to inspect all N input elements"
    ],
    answer: "Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting",
    explanation: "When k = O(N / log N), O(N + k log N) is linear O(N) overall, strictly beating O(N log N) full sorting or top-down heap insertion."
  },
  {
    id: 25,
    level: "advanced",
    question: "In C, if `int left = 2 * i + 1;` is computed on a 32-bit signed `int` when `i` exceeds INT_MAX / 2, what bug occurs?",
    options: [
      "Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access",
      "The CPU automatically promotes left to a 128-bit integer",
      "siftDown silently skips the left child safely",
      "The heap automatically switches from 0-based to 1-based"
    ],
    answer: "Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access",
    explanation: "Signed overflow is Undefined Behavior in ISO C. For massive arrays approaching INT_MAX / 2, use `size_t` for sizes/child indices (while keeping downward loop termination safe, e.g., `for (size_t i = n / 2; i-- > 0; )`)."
  }
];

export default questions;
