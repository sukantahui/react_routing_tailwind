const questions = [
  {
    id: 1,
    question: "Why does Kadane's Maximum Subarray algorithm achieve O(N) Time instead of O(N^2) or O(N^3) brute-force?",
    options: [
      "At index `i`, it decides in O(1) whether extending the previous subarray (`curr + a[i]`) beats restarting fresh (`a[i]`), checking each element strictly ONCE",
      "It sorts the array first",
      "It checks all `N(N+1)/2` subarrays recursively",
      "It uses a hash table of size N^2"
    ],
    answer: "At index `i`, it decides in O(1) whether extending the previous subarray (`curr + a[i]`) beats restarting fresh (`a[i]`), checking each element strictly ONCE",
    explanation: "Incremental dynamic programming eliminates nested start/end loops cleanly in O(N) time and O(1) extra space."
  },
  {
    id: 2,
    question: "Why is `O(N log N)` the theoretical lower bound for ANY general comparison-based sorting algorithm?",
    options: [
      "An N-element array has N! permutations; a binary decision tree of yes/no comparisons needs at least `log2(N!) = Theta(N log N)` height in the worst case",
      "Merge Sort always uses O(N log N)",
      "Swapping takes O(log N) per element",
      "RAM cannot read N items in O(N)"
    ],
    answer: "An N-element array has N! permutations; a binary decision tree of yes/no comparisons needs at least `log2(N!) = Theta(N log N)` height in the worst case",
    explanation: "Only non-comparison sorts (Counting Sort, Radix Sort, Bucket Sort) bypass `Omega(N log N)` by inspecting integer digits/keys directly."
  },
  {
    id: 3,
    question: "When does Counting Sort run in O(N) Linear Time vs failing badly?",
    options: [
      "Runs in `O(N + K)` (O(N) when key range `K = O(N)`), but fails on floating-point keys or giant sparse range `K = 10^9`",
      "Runs in O(N) for arbitrary strings and floats",
      "Always O(N log N)",
      "Requires zero auxiliary memory"
    ],
    answer: "Runs in `O(N + K)` (O(N) when key range `K = O(N)`), but fails on floating-point keys or giant sparse range `K = 10^9`",
    explanation: "Counting Sort allocates an auxiliary bucket array of length `K`; Radix Sort extends it digit-by-digit (`O(d * (N + B))`) for larger bounded integers."
  },
  {
    id: 4,
    question: "Why does Sieve of Eratosthenes run in O(N log log N) rather than O(N log N)?",
    options: [
      "It marks multiples ONLY when `p` is prime (`sum_{p<=sqrt(N)} N/p = O(N log log N)`), whereas marking multiples of ALL integers 1..N takes `O(N log N)`",
      "Because it skips numbers > N/2",
      "Because it runs in O(1) space",
      "Because primes grow exponentially"
    ],
    answer: "It marks multiples ONLY when `p` is prime (`sum_{p<=sqrt(N)} N/p = O(N log log N)`), whereas marking multiples of ALL integers 1..N takes `O(N log N)`",
    explanation: "Filtering composites with `if (!isComposite[p])` shrinks harmonic jumps dramatically via Mertens' prime-reciprocal theorem."
  },
  {
    id: 5,
    question: "Which algorithm belongs strictly in `O(N sqrt(N))`?",
    options: [
      "Mo's Algorithm answering Q = N offline subarray queries using block-sorted endpoints `(L / sqrt(N), R)`",
      "Binary Search",
      "Merge Sort",
      "Floyd-Warshall"
    ],
    answer: "Mo's Algorithm answering Q = N offline subarray queries using block-sorted endpoints `(L / sqrt(N), R)`",
    explanation: "The right pointer moves at most `N` per `sqrt(N)` block (`N sqrt(N)`) and left moves at most `sqrt(N)` per query (`Q sqrt(N)`), totaling `O((N + Q) sqrt(N))`."
  },
  {
    id: 6,
    question: "Why is `buildHeap()` (bottom-up Floyd's heapify on N elements) `O(N)` Linear Time instead of `O(N log N)`?",
    options: [
      "Because 50% of nodes are leaves (0 sift work), 25% sift at most 1 edge, 12.5% sift <= 2 edges -> `sum (h / 2^(h+1))` converges to `<= 2N = O(N)`!",
      "Because Binary Heap lookup is O(1)",
      "Because every node sifts `log N` times",
      "It actually IS `O(N log N)`"
    ],
    answer: "Because 50% of nodes are leaves (0 sift work), 25% sift at most 1 edge, 12.5% sift <= 2 edges -> `sum (h / 2^(h+1))` converges to `<= 2N = O(N)`!",
    explanation: "Inserting N items top-down one-by-one takes `O(N log N)`, whereas bottom-up `heapify` takes strict `O(N)`!"
  },
  {
    id: 7,
    question: "If `N` doubles from `500,000` to `1,000,000`, approximately how much slower does an `O(N log N)` algorithm get compared to `O(N)`?",
    options: [
      "`O(N)` scales by `2.0x`; `O(N log N)` scales by ~`2.11x` (`(2N * 20) / (N * 19)`), making `O(N log N)` scale almost as politely as linear!",
      "`O(N log N)` scales by 4x",
      "`O(N log N)` scales by 10x",
      "`O(N log N)` stays unchanged"
    ],
    answer: "`O(N)` scales by `2.0x`; `O(N log N)` scales by ~`2.11x` (`(2N * 20) / (N * 19)`), making `O(N log N)` scale almost as politely as linear!",
    explanation: "Notice `(20/19) ≈ 1.053`, so doubling input from half a million to a million only adds ~5% overhead atop linear 2x!"
  },
  {
    id: 8,
    question: "What are the Time and Auxiliary Space complexities of Two-Sum on a SORTED array vs an UNSORTED array (using a Hash Map)?",
    options: [
      "Sorted Two-Pointer: `O(N)` Time, `O(1)` Space; Unsorted Hash Map: `O(N)` expected Time, `O(N)` Space; Unsorted Sort+TwoPointer: `O(N log N)` Time, `O(1)`/`O(N)` Space",
      "Sorted Two-Pointer takes `O(N^2)`",
      "Hash Map takes `O(1)` space",
      "Both take `O(N log N)`"
    ],
    answer: "Sorted Two-Pointer: `O(N)` Time, `O(1)` Space; Unsorted Hash Map: `O(N)` expected Time, `O(N)` Space; Unsorted Sort+TwoPointer: `O(N log N)` Time, `O(1)`/`O(N)` Space",
    explanation: "Sorting first lets two pointers solve the problem in `O(N log N)` without a hash table."
  },
  {
    id: 9,
    question: "What is the Linear Sieve (Euler's Sieve) complexity when finding all primes `<= N` and smallest prime factors (`spf[]`)?",
    options: [
      "Strict `O(N)` Time! Because every composite number is crossed out ONCE by its smallest prime factor (`p <= spf[i]` break condition)",
      "`O(N log N)`",
      "`O(N^2)`",
      "`O(sqrt(N))`"
    ],
    answer: "Strict `O(N)` Time! Because every composite number is crossed out ONCE by its smallest prime factor (`p <= spf[i]` break condition)",
    explanation: "Unlike Eratosthenes (which marks 30 multiple times via 2, 3, and 5 -> `O(N log log N)`), Euler's Sieve marks each composite once -> `O(N)`."
  },
  {
    id: 10,
    question: "Which classic string pattern-matching algorithms improve naive `O(N * M)` matching down to Linear `O(N + M)`?",
    options: [
      "KMP (Knuth-Morris-Pratt with LPS prefix array) and Z-Algorithm",
      "Bubble Match",
      "Selection Search",
      "Matrix Exponentiation"
    ],
    answer: "KMP (Knuth-Morris-Pratt with LPS prefix array) and Z-Algorithm",
    explanation: "Both reuse matched prefix overlap so the text pointer never steps backward, maintaining linear `O(N + M)` worst-case guarantees."
  },
  {
    id: 11,
    question: "What is the complexity of checking whether a graph of `V` vertices and `E` edges is Bipartite using BFS/DFS?",
    options: [
      "`O(V + E)` Linear in graph size (2-coloring every component once)",
      "`O(V^2)` always on Adjacency List",
      "`O(V * E)`",
      "`O(2^V)`"
    ],
    answer: "`O(V + E)` Linear in graph size (2-coloring every component once)",
    explanation: "Every vertex is colored once and every edge checks endpoint color compatibility in O(1)."
  },
  {
    id: 12,
    question: "How fast is Kruskal's Minimum Spanning Tree algorithm with `E` edges and `V` vertices?",
    options: [
      "`O(E log E)` (dominated by sorting edges; DSU union-find scans cost `O(E * alpha(V))` which is smaller!)",
      "`O(E^2)`",
      "`O(V^3)`",
      "`O(1)`"
    ],
    answer: "`O(E log E)` (dominated by sorting edges; DSU union-find scans cost `O(E * alpha(V))` which is smaller!)",
    explanation: "Since `E <= V^2`, `log E <= 2 log V`, so `O(E log E)` equals `O(E log V)`."
  },
  {
    id: 13,
    question: "Why does Radix Sort on `N` 32-bit integers using base `B = 256` (4 byte passes) take `O(N)` practical time?",
    options: [
      "4 passes of Counting Sort take `4 * (N + 256) = O(N)` linear operations without any pairwise element comparisons!",
      "Because it calls QuickSort internally",
      "Because base 256 uses O(1) memory",
      "It takes `O(N^2)` if keys repeat"
    ],
    answer: "4 passes of Counting Sort take `4 * (N + 256) = O(N)` linear operations without any pairwise element comparisons!",
    explanation: "For fixed 32/64-bit word widths, bit-chunked Radix Sort scales strictly linearly `O(N)`."
  },
  {
    id: 14,
    question: "In Segment Tree or Fenwick Tree (Binary Indexed Tree), building over N elements and performing Q range queries takes what complexity?",
    options: [
      "Build: `O(N)` (or `O(N log N)` via updates), Q queries/updates: `O(Q log N)` -> `O(N + Q log N)` total",
      "`O(N * Q)`",
      "`O(Q * N^2)`",
      "`O(2^N)`"
    ],
    answer: "Build: `O(N)` (or `O(N log N)` via updates), Q queries/updates: `O(Q log N)` -> `O(N + Q log N)` total",
    explanation: "Segment/Fenwick trees transform `O(N * Q)` brute-force range sums/updates into linearithmic `O(N + Q log N)`."
  },
  {
    id: 15,
    question: "What is the complexity of Manacher's Algorithm for finding the longest palindromic substring in a string of length N?",
    options: [
      "True `O(N)` Linear Time and `O(N)` Space (compared to naive `O(N^3)` or expand-center `O(N^2)`)",
      "`O(N log N)`",
      "`O(N^2)`",
      "`O(2^N)`"
    ],
    answer: "True `O(N)` Linear Time and `O(N)` Space (compared to naive `O(N^3)` or expand-center `O(N^2)`)",
    explanation: "Mirroring known radii inside the rightmost palindrome boundary ensures the right pointer `R` only advances `<= 2N` times."
  },
  {
    id: 16,
    question: "Why does `std::sort` (Introsort) maintain `O(N log N)` Worst Case while QuickSort alone can degrade to `O(N^2)`?",
    options: [
      "Introsort monitors recursion depth; if depth exceeds `2 * log2(N)`, it automatically switches to Heap Sort (worst-case `O(N log N)`), and uses Insertion Sort for small subarrays `< 16`",
      "It always uses Bubble Sort on odd levels",
      "It runs Merge Sort in O(1) memory",
      "It randomizes N twice"
    ],
    answer: "Introsort monitors recursion depth; if depth exceeds `2 * log2(N)`, it automatically switches to Heap Sort (worst-case `O(N log N)`), and uses Insertion Sort for small subarrays `< 16`",
    explanation: "Hybrid Introsort blends QuickSort's cache speed with Heap Sort's worst-case guarantee."
  },
  {
    id: 17,
    question: "Which array problem runs in `O(N)` using `Prefix Sums + Hash Map` rather than `O(N^2)` nested loops?",
    options: [
      "Counting subarrays with exact target sum `K` (handles negative integers cleanly!)",
      "All-Pairs Shortest Path",
      "Sorting N arbitrary floats",
      "Matrix multiplication"
    ],
    answer: "Counting subarrays with exact target sum `K` (handles negative integers cleanly!)",
    explanation: "Since `prefix[r] - prefix[l] == K` means `prefix[l] == prefix[r] - K`, a single pass checking hash frequencies yields O(N)!"
  },
  {
    id: 18,
    question: "How fast is counting inversions using modified Merge Sort compared to the nested-loop definition?",
    options: [
      "`O(N log N)` during merges (`left[i] > right[j]` counts `mid - i + 1` inversions at once) vs `O(N^2)` nested pair check",
      "`O(N)` always",
      "`O(N^2 log N)`",
      "`O(sqrt(N))`"
    ],
    answer: "`O(N log N)` during merges (`left[i] > right[j]` counts `mid - i + 1` inversions at once) vs `O(N^2)` nested pair check",
    explanation: "Because both halves are sorted before merging, a single index arithmetic adds all remaining elements in `left` simultaneously."
  },
  {
    id: 19,
    question: "For `N = 100,000`, rank rough step counts of `O(N)`, `O(N log log N)`, `O(N log N)`, and `O(N sqrt(N))`:",
    options: [
      "`O(N)`: ~10^5 | `O(N log log N)`: ~4×10^5 | `O(N log N)`: ~1.7×10^6 | `O(N sqrt(N))`: ~3.2×10^7",
      "`O(N sqrt(N))`: ~10^10",
      "`O(N log N)`: ~10^10",
      "All equal 10^5"
    ],
    answer: "`O(N)`: ~10^5 | `O(N log log N)`: ~4×10^5 | `O(N log N)`: ~1.7×10^6 | `O(N sqrt(N))`: ~3.2×10^7",
    explanation: "Notice ALL four fit comfortably under ~10^8 steps in 1 second when N = 100,000!"
  },
  {
    id: 20,
    question: "Which classic tree construction takes `O(N)` Linear Time when given an array `a[0..N-1]` sorted in ascending order?",
    options: [
      "Building a perfectly Height-Balanced BST/AVL Tree by picking `mid = (l+r)/2` recursively (`T(n) = 2T(n/2) + O(1) = O(N)`!)",
      "Calling `insert()` N times in a loop (`O(N^2)` on unbalanced BST or `O(N log N)` on AVL)",
      "Shuffling first (`O(N log N)`)",
      "Hashing values (`O(N^2)`)"
    ],
    answer: "Building a perfectly Height-Balanced BST/AVL Tree by picking `mid = (l+r)/2` recursively (`T(n) = 2T(n/2) + O(1) = O(N)`!)",
    explanation: "Pre-sorted divide-and-conquer creates each node once in O(1) without searching from root or performing rotations!"
  },
  {
    id: 21,
    question: "What is the complexity of Topological Sort on a Directed Acyclic Graph (DAG) with `V` vertices and `E` edges using Kahn's BFS algorithm?",
    options: [
      "`O(V + E)` Linear Time",
      "`O(V^2)` always",
      "`O(V log E)`",
      "`O(E^2)`"
    ],
    answer: "`O(V + E)` Linear Time",
    explanation: "Each vertex enters/leaves the zero-indegree queue once and each edge decrements an indegree once."
  },
  {
    id: 22,
    question: "Why does QuickSelect find the k-th smallest unsorted element in `O(N)` EXPECTED Time despite QuickSort taking `O(N log N)`?",
    options: [
      "QuickSelect recurses into ONLY ONE side of the pivot (`T(N) = T(N/2) + N = 2N = O(N)`), whereas QuickSort recurses into BOTH halves (`T(N) = 2T(N/2) + N = O(N log N)`)",
      "QuickSelect sorts the entire array in O(1)",
      "QuickSelect runs Binary Search without partitioning",
      "QuickSelect always uses Heap Sort"
    ],
    answer: "QuickSelect recurses into ONLY ONE side of the pivot (`T(N) = T(N/2) + N = 2N = O(N)`), whereas QuickSort recurses into BOTH halves (`T(N) = 2T(N/2) + N = O(N log N)`)",
    explanation: "Eliminating one partition half drops work from `log N` full levels to a shrinking geometric series `N + N/2 + N/4 + ... = 2N`."
  },
  {
    id: 23,
    question: "What happens if `for (int i = 1; i <= N; i++)` calls an `O(N)` function `sum()` inside its body vs BEFORE the loop?",
    options: [
      "Inside loop: `O(N^2)` Quadratic; Before loop (reusing cached result): `O(N)` Linear!",
      "Both stay O(N)",
      "Both become O(N log N)",
      "Inside loop is O(N + N)"
    ],
    answer: "Inside loop: `O(N^2)` Quadratic; Before loop (reusing cached result): `O(N)` Linear!",
    explanation: "Precomputing invariants/prefix totals once before a loop drops repeated linear scans to O(1) lookups inside the loop."
  },
  {
    id: 24,
    question: "Which complexity applies to Dijkstra's Shortest Path algorithm using a Binary Heap on a graph with `V` vertices and `E` edges?",
    options: [
      "`O((V + E) log V)` (specifically `O(E log V)` for connected graphs)",
      "`O(V + E)`",
      "`O(V^3)`",
      "`O(2^V)`"
    ],
    answer: "`O((V + E) log V)` (specifically `O(E log V)` for connected graphs)",
    explanation: "Every vertex is extracted at most once (`V log V`) and every edge triggers at most one heap push/decrease-key (`E log V`)."
  },
  {
    id: 25,
    question: "How fast is the Fast Fourier Transform (FFT) for multiplying two degree-N polynomials compared to schoolbook multiplication?",
    options: [
      "`O(N log N)` Linearithmic via divide-and-conquer evaluation + interpolation, down from `O(N^2)` schoolbook convolution",
      "`O(N)`",
      "`O(N^3)`",
      "`O(2^N)`"
    ],
    answer: "`O(N log N)` Linearithmic via divide-and-conquer evaluation + interpolation, down from `O(N^2)` schoolbook convolution",
    explanation: "FFT transforms `O(N^2)` signal/polynomial convolution into `O(N log N)`, powering audio, image, and BigInt multiplication."
  },
  {
    id: 26,
    question: "In `for (int i = 1; i <= N; i++)`, if you run `s = 0;` and loop `j` from `1` to `i` breaking after 5 iterations unconditionally, what is the Time Complexity?",
    options: [
      "`O(N)` — because the inner loop is capped at `<= 5` iterations (`5 * N = O(N)`), regardless of `i`!",
      "`O(N^2)`",
      "`O(N log N)`",
      "`O(5^N)`"
    ],
    answer: "`O(N)` — because the inner loop is capped at `<= 5` iterations (`5 * N = O(N)`), regardless of `i`!",
    explanation: "Always check early termination (`break`, `&& j < 5`) before assuming `O(N^2)`."
  },
  {
    id: 27,
    question: "What is the complexity of computing the sum of divisor counts `d(1) + d(2) + ... + d(N)` using `sum_{k=1}^{N} floor(N / k)`?",
    options: [
      "`O(sqrt(N))` via Hyperbola Method (or `O(N)` trivial sum over `1..N`, `O(N log N)` if enumerating each divisor!)",
      "`O(N^2)`",
      "`O(2^N)`",
      "`O(1)`"
    ],
    answer: "`O(sqrt(N))` via Hyperbola Method (or `O(N)` trivial sum over `1..N`, `O(N log N)` if enumerating each divisor!)",
    explanation: "Grouping identical quotients `floor(N/k)` computes the exact divisor summatory function in `O(sqrt N)`!"
  },
  {
    id: 28,
    question: "When converting a General Unordered Array of N items into a sorted order-based Binary Search workflow for `Q` queries, when is Sorting `O((N + Q) log N)` better than `Q` linear scans `O(N * Q)`?",
    options: [
      "Whenever `Q > log2(N)` (many repeated lookups amortize the initial `O(N log N)` sort cost across `Q` fast `O(log N)` searches!)",
      "Only when `Q = 1` (`Q = 1` linear scan `O(N)` beats sorting `O(N log N)`!)",
      "Sorting is ALWAYS faster even for 1 lookup",
      "Never"
    ],
    answer: "Whenever `Q > log2(N)` (many repeated lookups amortize the initial `O(N log N)` sort cost across `Q` fast `O(log N)` searches!)",
    explanation: "For a single query (`Q = 1`), linear scan `O(N)` beats sorting `O(N log N)`! Once `Q >> log N`, sorting (or hashing) wins decisively."
  },
  {
    id: 29,
    question: "What is the complexity of Dijkstra vs Standard BFS on an UNWEIGHTED graph (all edge weights = 1)?",
    options: [
      "BFS solves unweighted shortest paths in true `O(V + E)` Linear Time (no priority queue needed), whereas Heap Dijkstra wastes `O(E log V)`!",
      "Dijkstra is faster on unweighted graphs",
      "BFS takes `O(V^2)`",
      "Both are `O(V^3)`"
    ],
    answer: "BFS solves unweighted shortest paths in true `O(V + E)` Linear Time (no priority queue needed), whereas Heap Dijkstra wastes `O(E log V)`!",
    explanation: "An ordinary FIFO queue automatically visits vertices in increasing hop distance when all edge weights equal 1."
  },
  {
    id: 30,
    question: "Why is `O(N log N)` considered the 'Practical Scaling Sweet Spot' for almost all large general-purpose DSA problems (`N = 10^5 .. 10^6`)?",
    options: [
      "Because `log2(10^6) ≈ 20` is nearly a small constant factor (~20x of linear), fitting comfortably inside milliseconds on modern CPUs without domain assumptions like small integer ranges",
      "Because `O(N log N)` is smaller than `O(N)`",
      "Because C only compiles `O(N log N)`",
      "Because it uses zero RAM"
    ],
    answer: "Because `log2(10^6) ≈ 20` is nearly a small constant factor (~20x of linear), fitting comfortably inside milliseconds on modern CPUs without domain assumptions like small integer ranges",
    explanation: "Unlike Counting/Radix Sort (which need small/integer keys), `O(N log N)` sorting/trees handle arbitrary types safely at near-linear speed."
  }
];

export default questions;
