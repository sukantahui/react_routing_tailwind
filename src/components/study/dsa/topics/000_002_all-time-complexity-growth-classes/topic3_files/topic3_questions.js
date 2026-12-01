const questions = [
  {
    id: 1,
    question: "Why does the triangular pair loop `for (i=0; i<n; i++) for (j=i+1; j<n; j++)` still simplify to Theta(n^2) even though `j` only covers HALF of the matrix?",
    options: [
      "Total iterations = n(n - 1)/2 = 0.5*n^2 - 0.5*n; dropping constant 1/2 and lower term leaves Theta(n^2)",
      "Because it actually equals O(n)",
      "Because `j` starts at `i + 1` making it O(n log n)",
      "Only when n is even"
    ],
    answer: "Total iterations = n(n - 1)/2 = 0.5*n^2 - 0.5*n; dropping constant 1/2 and lower term leaves Theta(n^2)",
    explanation: "Triangular nested loops cut constant factors in half (2x faster wall clock), keeping the quadratic growth rate unchanged."
  },
  {
    id: 2,
    question: "What happens to the runtime of an `O(n^3)` algorithm like Floyd-Warshall when the number of graph vertices `V` triples (`V -> 3V`)?",
    options: [
      "Runtime multiplies by `3^3 = 27x`!",
      "Runtime multiplies by `3x`",
      "Runtime multiplies by `9x`",
      "Runtime multiplies by `2^3 = 8x`"
    ],
    answer: "Runtime multiplies by `3^3 = 27x`!",
    explanation: "Multiplying input by factor `k` in `O(n^3)` scales operations by `k^3`."
  },
  {
    id: 3,
    question: "How can naive `O(n^3)` 3-Sum (`find i, j, k such that a[i] + a[j] + a[k] == 0`) be reduced to `O(n^2)`?",
    options: [
      "Sort the array in `O(n log n)`, fix `i` in the outer loop, and run a Two-Pointer `left/right` scan in `O(n)` instead of two nested inner loops -> `O(n^2)` total!",
      "Use Binary Search inside `j` for `O(n^2)`",
      "Run Floyd-Warshall",
      "It is impossible below `O(n^3)`"
    ],
    answer: "Sort the array in `O(n log n)`, fix `i` in the outer loop, and run a Two-Pointer `left/right` scan in `O(n)` instead of two nested inner loops -> `O(n^2)` total!",
    explanation: "Sorting + Two Pointers drops every `k`-Sum problem by 1 full polynomial factor (`O(n^4) -> O(n^3)` for 4-Sum, `O(n^3) -> O(n^2)` for 3-Sum)."
  },
  {
    id: 4,
    question: "In schoolbook multiplication of two `N x N` matrices (`C = A * B`), why is the complexity `O(N^3)` rather than `O(N^2)`?",
    options: [
      "Each of the `N^2` output cells `C[i][j]` computes a dot product of length `N` (`for (k = 0; k < N; k++)`), totaling `N^2 * N = N^3` multiply-adds",
      "Matrix memory takes `N^3` bytes",
      "Transpose takes `N^3` time",
      "It uses Strassen's algorithm"
    ],
    answer: "Each of the `N^2` output cells `C[i][j]` computes a dot product of length `N` (`for (k = 0; k < N; k++)`), totaling `N^2 * N = N^3` multiply-adds",
    explanation: "Notice optimizing loop order (`i-k-j` instead of `i-j-k`) keeps `O(N^3)` asymptotics yet speeds up C wall-clock execution 3x–10x due to L1 cache sequential row access!"
  },
  {
    id: 5,
    question: "In Floyd-Warshall (`O(V^3)`), why must intermediate vertex `k` be the OUTERMOST loop (`for k -> for i -> for j`) rather than the innermost loop?",
    options: [
      "DP correctness requires all shortest paths using intermediates `{0..k-1}` to be finalized before letting `k` bridge `(i, j)`; making `k` inner misses multi-hop updates!",
      "`k` innermost turns it into `O(V^4)`",
      "Loop order only affects speed, never correctness",
      "`i` must be outermost for symmetry"
    ],
    answer: "DP correctness requires all shortest paths using intermediates `{0..k-1}` to be finalized before letting `k` bridge `(i, j)`; making `k` inner misses multi-hop updates!",
    explanation: "Three loops always count `V^3`, yet ONLY `k` as outer DP transition preserves optimal substructure across intermediate vertices."
  },
  {
    id: 6,
    question: "Why does checking if a string of length N is a subsequence vs finding Longest Common Subsequence (LCS) of two length-N strings differ between `O(N)` and `O(N^2)`?",
    options: [
      "Greedy single-pass subsequence matching only tracks 1 target pointer (`O(N)`), whereas LCS compares pairs of prefixes `dp[i][j]` across all `N * M` states (`O(N * M)` -> `O(N^2)`)",
      "Both take `O(N^2)`",
      "LCS takes `O(N^3)`",
      "Subsequence check takes `O(N^2)`"
    ],
    answer: "Greedy single-pass subsequence matching only tracks 1 target pointer (`O(N)`), whereas LCS compares pairs of prefixes `dp[i][j]` across all `N * M` states (`O(N * M)` -> `O(N^2)`)",
    explanation: "Two-string alignment DP populates a 2D state table (`O(N * M)`)."
  },
  {
    id: 7,
    question: "What is the complexity of Matrix Chain Multiplication (or Burst Balloons Interval DP) over `N` matrices?",
    options: [
      "`O(N^3)` Time (O(N^2) `(i, j)` sub-intervals times `O(N)` split points `k` per interval) and `O(N^2)` Space",
      "`O(N^2)` Time",
      "`O(2^N)` Time",
      "`O(N log N)` Time"
    ],
    answer: "`O(N^3)` Time (O(N^2) `(i, j)` sub-intervals times `O(N)` split points `k` per interval) and `O(N^2)` Space",
    explanation: "Interval DP over pairs `(len, i)` with transition loop `k in [i .. j-1]` is the classic textbook `O(N^3)` DP shape."
  },
  {
    id: 8,
    question: "If `k` is a FIXED constant (say `k = 4`), checking every `4`-element subset of `N` items by brute force takes `O(N^4)`. Is `O(N^4)` considered Polynomial (`P`)?",
    options: [
      "Yes — any fixed constant exponent `k` (`O(N^k)`) lies in Polynomial Time `P`, though practically unusable once `N > 150` for `k = 4`!",
      "No — only `O(N)` and `O(N^2)` are polynomial",
      "No — `O(N^4)` is exponential",
      "Yes — and it solves `N = 100,000` in 1 second"
    ],
    answer: "Yes — any fixed constant exponent `k` (`O(N^k)`) lies in Polynomial Time `P`, though practically unusable once `N > 150` for `k = 4`!",
    explanation: "`150^4 = 5.06 * 10^8` (~5 seconds), illustrating the gap between theoretical `P` and practical real-time feasibility."
  },
  {
    id: 9,
    question: "Suppose `k` in `k`-Clique (`find a clique of size k in a graph of V vertices`) is NOT fixed, i.e., `k` can grow up to `V / 2` as part of the input. What happens to `O(V^k)`?",
    options: [
      "It is NO LONGER Polynomial! When `k = V / 2`, `C(V, V/2)` explodes exponentially (~`2^V / sqrt(V)`), making general Clique NP-Complete!",
      "It stays `O(V^2)`",
      "It stays fixed polynomial `P`",
      "It shrinks to `O(V log V)`"
    ],
    answer: "It is NO LONGER Polynomial! When `k = V / 2`, `C(V, V/2)` explodes exponentially (~`2^V / sqrt(V)`), making general Clique NP-Complete!",
    explanation: "Notice the critical distinction: `k` fixed constant -> `O(V^k)` polynomial; `k` variable input parameter -> exponential explosion!"
  },
  {
    id: 10,
    question: "What is the complexity of Bellman-Ford Single-Source Shortest Path on a graph with `V` vertices and `E` edges (and why can it look `O(V^3)` on dense graphs)?",
    options: [
      "`O(V * E)` — running `V - 1` outer passes relaxing all `E` edges; when the graph is dense (`E ≈ V^2`), `O(V * V^2) = O(V^3)`!",
      "`O(V + E)`",
      "`O(E log V)`",
      "`O(2^V)`"
    ],
    answer: "`O(V * E)` — running `V - 1` outer passes relaxing all `E` edges; when the graph is dense (`E ≈ V^2`), `O(V * V^2) = O(V^3)`!",
    explanation: "Unlike Floyd-Warshall (`O(V^3)` all-pairs), Bellman-Ford handles negative edge weights for a single source in `O(V * E)`."
  },
  {
    id: 11,
    question: "Why does Naive String Pattern Matching (sliding pattern of length `M` across text of length `N`) have Worst Case `O(N * M)` (which is `O(N^2)` when `M ≈ N/2`) yet often averages near `O(N)` on English text?",
    options: [
      "Average English text mismatches on the 1st/2nd char almost immediately (`O(N)`), whereas repetitive worst-case inputs like `AAAA...AB` in `AAAA...AA` force checking all `M` chars at every offset (`O(N*M)`)",
      "Naive matching uses KMP fallback automatically",
      "English text has only 2 letters",
      "It skips every second character"
    ],
    answer: "Average English text mismatches on the 1st/2nd char almost immediately (`O(N)`), whereas repetitive worst-case inputs like `AAAA...AB` in `AAAA...AA` force checking all `M` chars at every offset (`O(N*M)`)",
    explanation: "Comparing worst-case repetitive inputs vs random text shows why KMP (`O(N + M)` worst case) prevents quadratic blowup."
  },
  {
    id: 12,
    question: "What is the complexity of finding ALL pairs `(i, j)` in a `R x C` grid or `N x N` matrix?",
    options: [
      "`O(R * C)` for scanning grid cells once; `O((R * C)^2)` if comparing EVERY pair of grid cells against each other!",
      "Always `O(N^2)`",
      "`O(R + C)` to visit every cell",
      "`O(R^3)`"
    ],
    answer: "`O(R * C)` for scanning grid cells once; `O((R * C)^2)` if comparing EVERY pair of grid cells against each other!",
    explanation: "Watch the unit of N: an `N x N` grid already has `M = N^2` cells, so scanning it once is `O(M) = O(N^2)`!"
  },
  {
    id: 13,
    question: "In Naive Recursive Insertion or Bubble Sort without early exit, what happens as `N` scales from `1,000` to `100,000` (100x increase)?",
    options: [
      "Operations multiply by `100^2 = 10,000x` (from `5 * 10^5` ~ 1 ms up to `5 * 10^9` ~ 50 seconds!)",
      "Operations multiply by 100x",
      "Operations double",
      "Operations stay under 10 ms"
    ],
    answer: "Operations multiply by `100^2 = 10,000x` (from `5 * 10^5` ~ 1 ms up to `5 * 10^9` ~ 50 seconds!)",
    explanation: "100x bigger data -> 10,000x slower runtime explains why quadratic code passes small local tests (`N=500`) yet crashes production or fails TLE (`N=10^5`)."
  },
  {
    id: 14,
    question: "In Closest Pair of Points in 2D plane: how does Divide-and-Conquer improve upon the `O(N^2)` all-pairs Euclidean check?",
    options: [
      "Sorting by X and checking only <= 7 nearby points inside the `2*delta` middle strip drops complexity from `O(N^2)` down to `O(N log N)`!",
      "It runs in `O(1)`",
      "It checks points by Y in `O(N^3)`",
      "It cannot go below `O(N^2)`"
    ],
    answer: "Sorting by X and checking only <= 7 nearby points inside the `2*delta` middle strip drops complexity from `O(N^2)` down to `O(N log N)`!",
    explanation: "Geometry packing proves at most 7 strip neighbors can fit inside a `delta x 2*delta` box without violating minimum spacing."
  },
  {
    id: 15,
    question: "Which common loop pattern computes `O(N^3)` in `for (i = 0; i < N; i++) for (j = i; j < N; j++) for (k = i; k <= j; k++) sum++;`?",
    options: [
      "Summing `(j - i + 1)` over all `0 <= i <= j < N` equals `N(N+1)(N+2)/6 = Theta(N^3)` (roughly 1/6th of a cube, still cubic!)",
      "`Theta(N^2)` because `j` starts at `i`",
      "`Theta(N log N)`",
      "`Theta(N^4)`"
    ],
    answer: "Summing `(j - i + 1)` over all `0 <= i <= j < N` equals `N(N+1)(N+2)/6 = Theta(N^3)` (roughly 1/6th of a cube, still cubic!)",
    explanation: "Exact tetrahedral sum `C(N + 2, 3)` proves dependent triple loops shrink only by constant `1/6`, remaining `Theta(N^3)`."
  },
  {
    id: 16,
    question: "How fast is the naive `O(N^2)` Knapsack/Subset reconstruction vs `O(N^2)` Edit Distance / Levenshtein Distance?",
    options: [
      "Levenshtein Edit Distance between two strings of length `N` and `M` runs in `O(N * M)` (quadratic `O(N^2)` when `N == M`), reducible in space from `O(N*M)` to `O(min(N,M))`!",
      "Edit Distance is `O(N^3)`",
      "Edit Distance is `O(log N)`",
      "Edit Distance is `O(N!)`"
    ],
    answer: "Levenshtein Edit Distance between two strings of length `N` and `M` runs in `O(N * M)` (quadratic `O(N^2)` when `N == M`), reducible in space from `O(N*M)` to `O(min(N,M))`!",
    explanation: "Every cell `dp[i][j]` inspects 3 neighbors (`dp[i-1][j]`, `dp[i][j-1]`, `dp[i-1][j-1]`) in `O(1)` time."
  },
  {
    id: 17,
    question: "What is the complexity of checking whether TWO unsorted arrays of size N have ANY common element using nested loops vs using a Hash Set?",
    options: [
      "Nested loop: `O(N^2)` time, `O(1)` space; Hash Set: `O(N)` expected time, `O(N)` space",
      "Nested loop: `O(N)` time",
      "Hash Set: `O(N^2)` time",
      "Sorting both takes `O(N^2)`"
    ],
    answer: "Nested loop: `O(N^2)` time, `O(1)` space; Hash Set: `O(N)` expected time, `O(N)` space",
    explanation: "Indexing the first array in a Hash Set replaces the inner linear scan with `O(1)` membership lookup."
  },
  {
    id: 18,
    question: "When converting an `N`-vertex Adjacency Matrix (`V x V`) to an Adjacency List, what is the conversion Time Complexity?",
    options: [
      "`O(V^2)` — you must inspect every single `(u, v)` entry of the `V x V` matrix to discover which edges exist, even if `E = 0`!",
      "`O(V + E)`",
      "`O(E)`",
      "`O(V)`"
    ],
    answer: "`O(V^2)` — you must inspect every single `(u, v)` entry of the `V x V` matrix to discover which edges exist, even if `E = 0`!",
    explanation: "An Adjacency Matrix always forces `Omega(V^2)` time simply to read all entries."
  },
  {
    id: 19,
    question: "Why does matrix multiplication loop order `for(i) for(k) for(j)` run dramatically faster in C than `for(i) for(j) for(k)` even though BOTH are `O(N^3)`?",
    options: [
      "In `i-k-j`, the innermost loop accesses `B[k][j]` and `C[i][j]` contiguously row-wise (maximizing CPU L1 cache line hits), whereas `B[k][j]` in `i-j-k` strides down columns causing cache misses!",
      "`i-k-j` is `O(N^2)` asymptotically",
      "C skips zeros in `i-k-j`",
      "`i-j-k` overflows ints"
    ],
    answer: "In `i-k-j`, the innermost loop accesses `B[k][j]` and `C[i][j]` contiguously row-wise (maximizing CPU L1 cache line hits), whereas `B[k][j]` in `i-j-k` strides down columns causing cache misses!",
    explanation: "Row-major memory layout means sequential `j++` accesses yield huge constant-factor speedups inside the exact same `Theta(N^3)` tier."
  },
  {
    id: 20,
    question: "What is the complexity of Topological All-Pairs Reachability (Transitive Closure) via bitset-packed Floyd-Warshall (`Warshall's algorithm`)?",
    options: [
      "`O(V^3)` operation count, with a `64x` word-level CPU bitset speedup (`O(V^3 / w)`) letting `V = 2,000` run easily under 1 second in C!",
      "`O(V)`",
      "`O(2^V)`",
      "`O(V log V)`"
    ],
    answer: "`O(V^3)` operation count, with a `64x` word-level CPU bitset speedup (`O(V^3 / w)`) letting `V = 2,000` run easily under 1 second in C!",
    explanation: "`if (reach[i][k]) reach[i] |= reach[k]` ORs 64 bits per CPU instruction, slashing the `O(V^3)` constant factor by 64x."
  },
  {
    id: 21,
    question: "If `T(n) = T(n - 1) + n` (classic selection/insertion worst-case recurrence), what does it solve to?",
    options: [
      "`Theta(n^2)` (unrolling gives `n + (n - 1) + (n - 2) + ... + 1 = n(n + 1)/2`)",
      "`Theta(n)`",
      "`Theta(n log n)`",
      "`Theta(2^n)`"
    ],
    answer: "`Theta(n^2)` (unrolling gives `n + (n - 1) + (n - 2) + ... + 1 = n(n + 1)/2`)",
    explanation: "Shrinking problem size linearly by `-1` while paying `O(n)` per call accumulates quadratically."
  },
  {
    id: 22,
    question: "Compare `O(N^2)` Bubble Sort vs `O(N^2)` QuickSort (worst case): which makes more writes/swaps, and why do both fail at `N = 100,000`?",
    options: [
      "At `N = 100,000`, `N^2 = 10^10` iterations (~10–100 seconds), failing modern 1-second limits regardless of swap count",
      "QuickSort worst case finishes in 10 ms at `N = 100,000`",
      "Bubble Sort makes 0 comparisons",
      "QuickSort worst case is `O(N^3)`"
    ],
    answer: "At `N = 100,000`, `N^2 = 10^10` iterations (~10–100 seconds), failing modern 1-second limits regardless of swap count",
    explanation: "Asymptotic `N^2` dominates constants once `N` hits six digits."
  },
  {
    id: 23,
    question: "What is the complexity of Finding ALL triangles (3-cycles) in a graph of `V` vertices by checking every triple `(u, v, w)` vs iterating over edge endpoints?",
    options: [
      "Brute triple check takes `O(V^3)`; checking neighbors of edge `(u, v)` (or low-degree orientation) achieves `O(E^(3/2))` (~`O(E sqrt(E))`)!",
      "Triples take `O(V^2)`",
      "Edge-triangle finding takes `O(2^V)`",
      "Always `O(V)`"
    ],
    answer: "Brute triple check takes `O(V^3)`; checking neighbors of edge `(u, v)` (or low-degree orientation) achieves `O(E^(3/2))` (~`O(E sqrt(E))`)!",
    explanation: "Orienting edges from smaller degree to larger degree bounds out-degree by `sqrt(2E)`, cutting `O(V^3)` cleanly on sparse graphs."
  },
  {
    id: 24,
    question: "In polynomial `O(n^4)`, what is the largest `n` typically runnable under 1 second (~10^8 ops)?",
    options: [
      "Roughly `n <= 100` (`100^4 = 100,000,000 = 10^8` ops)",
      "`n <= 10,000`",
      "`n <= 5,000`",
      "`n <= 1,000`"
    ],
    answer: "Roughly `n <= 100` (`100^4 = 100,000,000 = 10^8` ops)",
    explanation: "Notice `(10^8)^(1/k)` gives exact 1-second ceilings: `k=2 -> 10^4`, `k=3 -> 464`, `k=4 -> 100`, `k=5 -> 39`!"
  },
  {
    id: 25,
    question: "Why does naive `strcat` in a loop `for (i = 0; i < N; i++) strcat(buf, token);` run in `O(N^2)` instead of `O(N)`?",
    options: [
      "`strcat` has no tail pointer, so every call starts from `buf[0]` scanning all `i * len` previous characters until finding `'\\0'`!",
      "`strcat` sorts characters",
      "`strcat` calls `malloc` N times",
      "`strcat` takes `O(log N)`"
    ],
    answer: "`strcat` has no tail pointer, so every call starts from `buf[0]` scanning all `i * len` previous characters until finding `'\\0'`!",
    explanation: "Tracking `char *end = buf + totalLen` turns repeated concatenation from `O(N^2)` into true `O(N)`!"
  },
  {
    id: 26,
    question: "Which dynamic programming optimization lowers some `O(N^3)` Interval/Partition DP problems down to `O(N^2)`?",
    options: [
      "Knuth's Optimization / Divide-and-Conquer DP Optimization (when optimal split point `opt[i][j]` satisfies Quadrangle Inequality / monotonicity!)",
      "Replacing loops with `while`",
      "Using `float` instead of `int`",
      "Adding `malloc`"
    ],
    answer: "Knuth's Optimization / Divide-and-Conquer DP Optimization (when optimal split point `opt[i][j]` satisfies Quadrangle Inequality / monotonicity!)",
    explanation: "Constraining inner `k` search between `opt[i][j-1] <= k <= opt[i+1][j]` collapses total `k` iterations across the whole table to `O(N^2)`."
  },
  {
    id: 27,
    question: "What is the complexity of checking if ANY two intervals overlap among N intervals by brute force vs sorting?",
    options: [
      "Brute force all pairs: `O(N^2)`; Sort by start time and scan neighbors: `O(N log N)`!",
      "Both `O(N^2)`",
      "Sorting takes `O(N^3)`",
      "Brute force is `O(N)`"
    ],
    answer: "Brute force all pairs: `O(N^2)`; Sort by start time and scan neighbors: `O(N log N)`!",
    explanation: "Sorting orders candidates so overlap only needs adjacent comparisons `curr.start < prev.end`."
  },
  {
    id: 28,
    question: "What happens when `N` doubles on `O(n^k)` (`k = 5`)?",
    options: [
      "Runtime multiplies by `2^5 = 32x`",
      "Runtime multiplies by `5x`",
      "Runtime multiplies by `10x`",
      "Runtime stays `O(n^2)`"
    ],
    answer: "Runtime multiplies by `2^5 = 32x`",
    explanation: "Every +1 on the polynomial exponent doubles the scaling multiplier when N doubles."
  },
  {
    id: 29,
    question: "For `N = 500`, estimate operation counts for `O(N)`, `O(N log N)`, `O(N^2)`, and `O(N^3)`:",
    options: [
      "`O(N)`: 500 | `O(N log N)`: ~4,483 | `O(N^2)`: 250,000 | `O(N^3)`: 125,000,000 (~1.25 sec)",
      "`O(N^3)`: 500,000",
      "`O(N^2)`: 125,000,000",
      "All finish under 10,000 ops"
    ],
    answer: "`O(N)`: 500 | `O(N log N)`: ~4,483 | `O(N^2)`: 250,000 | `O(N^3)`: 125,000,000 (~1.25 sec)",
    explanation: "`500^3 = 1.25 * 10^8` sits right at the boundary of 1 second, while `O(N^2)` is tiny (`0.25M` ops ≈ 2 ms)."
  },
  {
    id: 30,
    question: "Which engineering rule guides polynomial algorithms (`O(N^2)`, `O(N^3)`, `O(N^k)`)?",
    options: [
      "Polynomial algorithms are mathematically tractable (class P) and acceptable for small-to-medium N (`N <= 10^4` for N^2, `N <= 450` for N^3), but must be refactored to Hashing, Two-Pointers, Divide-and-Conquer, or Fenwick/Segment Trees once N hits `10^5+`",
      "Never write nested loops in C",
      "`O(N^2)` always crashes at N = 50",
      "`O(N^3)` cannot be optimized"
    ],
    answer: "Polynomial algorithms are mathematically tractable (class P) and acceptable for small-to-medium N (`N <= 10^4` for N^2, `N <= 450` for N^3), but must be refactored to Hashing, Two-Pointers, Divide-and-Conquer, or Fenwick/Segment Trees once N hits `10^5+`",
    explanation: "Knowing exact operational limits prevents both premature over-engineering on `N = 50` and TLE disasters on `N = 100,000`."
  }
];

export default questions;
