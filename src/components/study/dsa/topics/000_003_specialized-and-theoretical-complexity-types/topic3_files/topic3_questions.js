const questions = [
  {
    id: 1,
    question: "Which 4-stage complexity progression captures optimizing Fibonacci `F(N)` from slowest to fastest?",
    options: [
      "`O(1.618^N)` Naive Recursion -> `O(N)` Time / `O(N)` Space DP -> `O(N)` Time / `O(1)` Space Rolling DP -> `O(log N)` Time / `O(1)` Space 2x2 Matrix Exponentiation",
      "`O(N!)` -> `O(N^2)` -> `O(N)`",
      "Naive recursion is `O(N)` already",
      "`O(log N)` uses `O(N)` space"
    ],
    answer: "`O(1.618^N)` Naive Recursion -> `O(N)` Time / `O(N)` Space DP -> `O(N)` Time / `O(1)` Space Rolling DP -> `O(log N)` Time / `O(1)` Space 2x2 Matrix Exponentiation",
    explanation: "Combining Memoization, Space Compression, and Binary Exponentiation reduces runtime from billions of years (`N=100`) to under 10 matrix multiplications (`N=10^18`)!"
  },
  {
    id: 2,
    question: "Given `N = 100,000` elements and `Q = 100,000` static `[L..R]` sum queries, how do Prefix Sums upgrade `O(Q * N)`?",
    options: [
      "Spending `O(N)` time and `O(N)` space upfront builds `pref[i]`, turning EVERY query `pref[R+1] - pref[L]` into `O(1)` -> total `O(N + Q)` (~0.002s instead of ~100s)!",
      "Prefix Sums take `O(N log N)` per query",
      "Prefix Sums use `O(1)` space",
      "Prefix Sums take `O(Q * log N)`"
    ],
    answer: "Spending `O(N)` time and `O(N)` space upfront builds `pref[i]`, turning EVERY query `pref[R+1] - pref[L]` into `O(1)` -> total `O(N + Q)` (~0.002s instead of ~100s)!",
    explanation: "Precomputing cumulative aggregates eliminates repeated loop summation."
  },
  {
    id: 3,
    question: "If queries are ALSO interleaved with `Point Updates` (`arr[idx] = newVal`), why does Prefix Sum degrade back to `O(Q * N)`, and what structure restores `O(log N)`?",
    options: [
      "Updating `arr[idx]` forces rebuilding `O(N)` prefix entries; switching to a Fenwick Tree (BIT) or Segment Tree supports BOTH updates and range queries in `O(log N)`!",
      "Sorting fixes point updates in `O(1)`",
      "Two Pointers handles arbitrary updates",
      "Matrix multiplication solves it"
    ],
    answer: "Updating `arr[idx]` forces rebuilding `O(N)` prefix entries; switching to a Fenwick Tree (BIT) or Segment Tree supports BOTH updates and range queries in `O(log N)`!",
    explanation: "Static -> Prefix Sum `O(1)` query; Dynamic updates -> Fenwick/Segment Tree `O(log N)`."
  },
  {
    id: 4,
    question: "How do Difference Arrays (`diff[L] += X; diff[R+1] -= X;`) drop `Q` static range-addition updates followed by 1 array read from `O(Q * N)` down to `O(N + Q)`?",
    options: [
      "Each range update modifies just 2 endpoints in `O(1)`, and a single `O(N)` prefix scan reconstructs the final array at the end!",
      "Difference arrays run Binary Search `Q` times",
      "Difference arrays use `O(N^2)` space",
      "They run in `O(Q log N)`"
    ],
    answer: "Each range update modifies just 2 endpoints in `O(1)`, and a single `O(N)` prefix scan reconstructs the final array at the end!",
    explanation: "Difference arrays are the exact inverse dual of Prefix Sums."
  },
  {
    id: 5,
    question: "What technique converts `Next Greater Element` for every item in an array from `O(N^2)` nested loops down to `O(N)`?",
    options: [
      "Monotonic Stack: each index is pushed once and popped at most once -> strict `<= 2N = O(N)` total stack operations!",
      "Two-Stack Queue",
      "Binary Search per element (`O(N log N)`)",
      "Floyd-Warshall"
    ],
    answer: "Monotonic Stack: each index is pushed once and popped at most once -> strict `<= 2N = O(N)` total stack operations!",
    explanation: "Amortized `O(1)` push/pop eliminates dominated candidates immediately."
  },
  {
    id: 6,
    question: "What technique solves `Sliding Window Maximum` (max of every contiguous subarray of width `K`) in `O(N)` instead of `O(N * K)` or `O(N log K)`?",
    options: [
      "Monotonic Decreasing Deque (push/pop indices from back & front at most once each -> `O(N)` time, `O(K)` space!)",
      "Heap of size N (`O(N log N)`)",
      "Nested loop (`O(N * K)`)",
      "Sort every window (`O(N * K log K)`)"
    ],
    answer: "Monotonic Decreasing Deque (push/pop indices from back & front at most once each -> `O(N)` time, `O(K)` space!)",
    explanation: "Any older smaller value inside the same window can never be maximum again and is popped immediately from the deque tail."
  },
  {
    id: 7,
    question: "When checking if a subarray of non-negative integers sums to `>= target`, what upgrades `O(N^2)` loops down to `O(N)` Time and `O(1)` Space?",
    options: [
      "Variable-size Sliding Window (`for r` expand, `while sum >= target` shrink `l++`)!",
      "Merge Sort",
      "2D DP matrix",
      "Backtracking"
    ],
    answer: "Variable-size Sliding Window (`for r` expand, `while sum >= target` shrink `l++`)!",
    explanation: "Note: Sliding Window monotonicity requires NON-NEGATIVE numbers; negative values require Prefix Sum + Hash Map (`O(N)` time, `O(N)` space)!"
  },
  {
    id: 8,
    question: "Why does choosing a **Hash Map** vs **Sorting + Two Pointers** for Two-Sum (`O(N)` Time / `O(N)` Space vs `O(N log N)` Time / `O(1)` Space) depend on system constraints?",
    options: [
      "If memory is tight or worst-case hash collisions aren't tolerated, `O(N log N)` Sort+Two-Pointer saves RAM (and preserves O(1) space!); if speed matters and N fits in RAM, Hash Map gives `O(N)` expected!",
      "Hash Map always uses `O(1)` space",
      "Sorting takes `O(N^2)` space",
      "Two-Pointer works without sorting"
    ],
    answer: "If memory is tight or worst-case hash collisions aren't tolerated, `O(N log N)` Sort+Two-Pointer saves RAM (and preserves O(1) space!); if speed matters and N fits in RAM, Hash Map gives `O(N)` expected!",
    explanation: "Real engineering picks consciously along the Time vs Space frontier."
  },
  {
    id: 9,
    question: "How does **Binary Search on the Answer** (Parametric Search) solve optimization problems like 'Minimize Maximum Page Allocation / Aggressive Cows' without DP?",
    options: [
      "Whenever feasibility `canDistribute(mid)` is monotonic (`false, false, ..., true, true`), testing `O(log(Range))` guesses via an `O(N)` greedy check yields `O(N log(MaxVal))`!",
      "It tests every integer linearly (`O(N * MaxVal)`)",
      "It runs in `O(N^2)`",
      "It requires `O(2^N)` subsets"
    ],
    answer: "Whenever feasibility `canDistribute(mid)` is monotonic (`false, false, ..., true, true`), testing `O(log(Range))` guesses via an `O(N)` greedy check yields `O(N log(MaxVal))`!",
    explanation: "Binary searching over the monotone answer domain avoids enumerating exponential splits!"
  },
  {
    id: 10,
    question: "How does **Coordinate Compression** shrink Space and Fenwick/Segment Tree sizes from `O(10^9)` down to `O(N log N)`?",
    options: [
      "Sort & deduplicate the `N` actually occurring values (`O(N log N)`), mapping huge numbers like `1,000,000,000` cleanly to dense ranks `0 .. N-1`!",
      "Use hash collisions",
      "Truncate 64-bit numbers to 8 bits",
      "Divide every key by 1000"
    ],
    answer: "Sort & deduplicate the `N` actually occurring values (`O(N log N)`), mapping huge numbers like `1,000,000,000` cleanly to dense ranks `0 .. N-1`!",
    explanation: "Coordinate compression preserves relative ordering `<, ==, >` while fitting giant sparse values into compact `O(N)` arrays."
  },
  {
    id: 11,
    question: "What upgrades Longest Increasing Subsequence (LIS) from `O(N^2)` DP down to `O(N log N)`?",
    options: [
      "Maintaining `tails[len]` (smallest ending value for an LIS of length `len`) and binary searching (`lower_bound`) each new element in `O(log N)`!",
      "Nested `for` loops",
      "Using a Stack only",
      "Hashing array values"
    ],
    answer: "Maintaining `tails[len]` (smallest ending value for an LIS of length `len`) and binary searching (`lower_bound`) each new element in `O(log N)`!",
    explanation: "Patience sorting / binary-search DP drops LIS cleanly from `10^10` steps down to `1.7 * 10^6` at `N = 10^5`!"
  },
  {
    id: 12,
    question: "How does Boyer-Moore Majority Voting find an element occurring `> N/2` times in `O(N)` Time AND `O(1)` Auxiliary Space (vs `O(N)` Hash Map or `O(N log N)` Sort)?",
    options: [
      "Pairing distinct values cancels them out (`count++` on match, `count--` on mismatch, switch candidate at 0); any true strict majority MUST survive at the end (verified in 1 extra `O(N)` pass)!",
      "It sorts in `O(1)` time",
      "It counts frequencies in a hash map of size `N`",
      "It works in `O(log N)`"
    ],
    answer: "Pairing distinct values cancels them out (`count++` on match, `count--` on mismatch, switch candidate at 0); any true strict majority MUST survive at the end (verified in 1 extra `O(N)` pass)!",
    explanation: "Boyer-Moore achieves optimal linear time + constant memory simultaneously."
  },
  {
    id: 13,
    question: "How does **Bitset / Trie** optimize finding Maximum XOR of Two Numbers (`max(a[i] ^ a[j])`) from `O(N^2)` down to `O(32 * N) = O(N)`?",
    options: [
      "Inserting binary bits (MSB -> LSB) of each number into a Binary Trie lets each query greedily walk the OPPOSITE bit (`1 ^ 0 = 1`) in `32` constant steps!",
      "Sorting + Binary Search takes `O(1)`",
      "XORing adjacent sorted elements always works",
      "Hash Set finds Max XOR in `O(1)`"
    ],
    answer: "Inserting binary bits (MSB -> LSB) of each number into a Binary Trie lets each query greedily walk the OPPOSITE bit (`1 ^ 0 = 1`) in `32` constant steps!",
    explanation: "Prefix bit trees exploit fixed 32-bit integer depth to beat quadratic pair loops cleanly."
  },
  {
    id: 14,
    question: "How does Dijkstra Multi-Source BFS / Multisource Shortest Path avoid running `K` separate BFS/Dijkstra traversals (`O(K * (V + E))`)?",
    options: [
      "Enqueue ALL `K` starting sources simultaneously at distance `0` in ONE single BFS/Dijkstra pass -> `O(V + E)` total!",
      "Run Floyd-Warshall (`O(V^3)`)",
      "Average all edges",
      "It takes `O(K^2 * V)`"
    ],
    answer: "Enqueue ALL `K` starting sources simultaneously at distance `0` in ONE single BFS/Dijkstra pass -> `O(V + E)` total!",
    explanation: "A virtual super-source connected with 0-cost edges handles any number of simultaneous sources in one linear sweep."
  },
  {
    id: 15,
    question: "Why does Floyd-Warshall or repeated BFS fail for **Dynamic Edge Additions / Connectivity Queries** compared to Disjoint Set Union (Union-Find)?",
    options: [
      "Re-running DFS on every edge addition takes `O(Q * (V + E))`, whereas DSU answers connectivity & merges in `O(Q * alpha(V))` (~constant per query)!",
      "DSU takes `O(V^2)` per query",
      "DFS is `O(1)` per query",
      "DSU handles edge deletions in `O(1)`"
    ],
    answer: "Re-running DFS on every edge addition takes `O(Q * (V + E))`, whereas DSU answers connectivity & merges in `O(Q * alpha(V))` (~constant per query)!",
    explanation: "Incremental connectivity belongs strictly to DSU's near-O(1) domain."
  },
  {
    id: 16,
    question: "How does **Mo's Algorithm** or **Offline Sorting of Queries** improve answers when online per-query structures don't apply?",
    options: [
      "Sorting all `Q` queries upfront lets the algorithm slide boundaries incrementally (`O((N + Q) sqrt(N))`) or sweep a sorted event timeline (`Sweep Line: O((N + Q) log N)`)!",
      "Offline processing runs queries backwards in `O(1)`",
      "Sorting queries multiplies complexity by `Q`",
      "Sweep Line requires `O(N^2)`"
    ],
    answer: "Sorting all `Q` queries upfront lets the algorithm slide boundaries incrementally (`O((N + Q) sqrt(N))`) or sweep a sorted event timeline (`Sweep Line: O((N + Q) log N)`)!",
    explanation: "When all queries are known before answering (`offline`), sorting by sweep coordinate unlocks dramatic speedups."
  },
  {
    id: 17,
    question: "In Strings, how does **Rabin-Karp Rolling Hash** speed up searching for ALL occurrences of a pattern (or finding longest duplicate substring) vs recomputing substrings from scratch?",
    options: [
      "Updating the polynomial hash window in `O(1)` per character slide drops `O(N * M)` substring hashing down to `O(N)` expected time!",
      "Hashing every `M`-length slice takes `O(N * M)` anyway",
      "Rabin-Karp sorts suffixes in `O(N)`",
      "It uses `O(M^2)` space"
    ],
    answer: "Updating the polynomial hash window in `O(1)` per character slide drops `O(N * M)` substring hashing down to `O(N)` expected time!",
    explanation: "Removing the leftmost base-power term and shifting left updates hashes incrementally in constant time."
  },
  {
    id: 18,
    question: "How does **Counting Distinct Values in a Static Subarray** upgrade from `O(Q * N)` brute sets down to `O((N + Q) log N)`?",
    options: [
      "Sweep right-endpoint `r = 0..N-1` maintaining `lastPos[val]` + Fenwick Tree of active rightmost occurrences (`add(r, +1)`, `add(oldPos, -1)`)!",
      "Use Prefix Sums directly (`distinct` is NOT invertible like `+`!)",
      "Run Bubble Sort per query",
      "Cannot be solved below `O(Q * N)`"
    ],
    answer: "Sweep right-endpoint `r = 0..N-1` maintaining `lastPos[val]` + Fenwick Tree of active rightmost occurrences (`add(r, +1)`, `add(oldPos, -1)`)!",
    explanation: "Keeping only each value's latest occurrence turns 'distinct count' into a Fenwick range sum query!"
  },
  {
    id: 19,
    question: "Why does replacing `malloc()` inside tight inner loops with a **Preallocated Object Pool / Slab Arena** dramatically improve real-world C throughput even when Big-O stays identical?",
    options: [
      "Eliminating millions of system allocator metadata lookups & keeping objects contiguous in L1/L2 cache slashes constant factors `c` by 5x–20x and avoids fragmentation!",
      "Arenas reduce Big-O from `O(N)` to `O(log N)`",
      "`malloc` takes `O(N^2)` per byte",
      "Arenas eliminate pointers"
    ],
    answer: "Eliminating millions of system allocator metadata lookups & keeping objects contiguous in L1/L2 cache slashes constant factors `c` by 5x–20x and avoids fragmentation!",
    explanation: "Optimizing BOTH asymptotic Big-O AND memory-hierarchy constant factors produces true systems performance."
  },
  {
    id: 20,
    question: "What upgrades **LCA (Lowest Common Ancestor)** on a static General Binary Tree when answering `Q = 10^6` queries on `N = 10^5` nodes?",
    options: [
      "Upgrading per-query DFS (`O(Q * N) = 10^11`) to Binary Lifting (`O(N log N)` build, `O(log N)` query) or Euler Tour + Sparse Table (`O(N log N)` build, `O(1)` query)!",
      "Running BFS per query",
      "Converting to linked list",
      "Checking parent pointers linearly (`O(N)`)"
    ],
    answer: "Upgrading per-query DFS (`O(Q * N) = 10^11`) to Binary Lifting (`O(N log N)` build, `O(log N)` query) or Euler Tour + Sparse Table (`O(N log N)` build, `O(1)` query)!",
    explanation: "Jump tables (`up[v][k]`) trade `O(N log N)` build space to answer a million tree queries effortlessly."
  },
  {
    id: 21,
    question: "Which rule decides when `XOR Trick` (`a ^ a == 0, x ^ 0 == x`) beats a Hash Set for 'Single Missing / Single Non-Repeating Number'?",
    options: [
      "XOR finds the unique unpaired element in `O(N)` Time AND `O(1)` Auxiliary Space (vs `O(N)` space Hash Set)!",
      "XOR works when elements repeat 3 times too without bit counting",
      "XOR takes `O(N log N)` time",
      "Hash Set uses `O(1)` space"
    ],
    answer: "XOR finds the unique unpaired element in `O(N)` Time AND `O(1)` Auxiliary Space (vs `O(N)` space Hash Set)!",
    explanation: "Wait: when elements appear 3 times except one, summing each of the 32 bit positions `mod 3` still preserves `O(N)` Time (`32 * N`) and `O(1)` Space!"
  },
  {
    id: 22,
    question: "When optimizing `Trapping Rain Water` (`min(leftMax[i], rightMax[i]) - h[i]`), how do you upgrade from `O(N^2)` -> `O(N)` Time / `O(N)` Space -> `O(N)` Time / `O(1)` Space?",
    options: [
      "1) Scan leftMax & rightMax per `i`: `O(N^2)`; 2) Precompute `leftMax[N]` & `rightMax[N]` prefix/suffix arrays: `O(N)` space; 3) Converge Two Pointers (`l`, `r`) tracking running `lMax`, `rMax`: `O(N)` Time, `O(1)` Space!",
      "Sort bars in `O(N log N)`",
      "Use 2D DP (`O(N^2)`)",
      "Binary Search (`O(log N)`)"
    ],
    answer: "1) Scan leftMax & rightMax per `i`: `O(N^2)`; 2) Precompute `leftMax[N]` & `rightMax[N]` prefix/suffix arrays: `O(N)` space; 3) Converge Two Pointers (`l`, `r`) tracking running `lMax`, `rMax`: `O(N)` Time, `O(1)` Space!",
    explanation: "Notice prefix/suffix array precomputation first drops Time (`O(N^2) -> O(N)`), then Two Pointers compresses Space (`O(N) -> O(1)`)!"
  },
  {
    id: 23,
    question: "Why does `StringBuilder` / Exponential Buffer Growth solve repeated concatenation in `O(N)` vs `strcat`'s `O(N^2)`?",
    options: [
      "Maintaining a cached `length` pointer jumps straight to the tail (`O(1)`) and geometric doubling keeps resizes amortized `O(1)` per byte!",
      "`StringBuilder` uses a hash table",
      "`strcat` deletes characters",
      "Exponential growth shrinks memory to `O(1)`"
    ],
    answer: "Maintaining a cached `length` pointer jumps straight to the tail (`O(1)`) and geometric doubling keeps resizes amortized `O(1)` per byte!",
    explanation: "Combining cached tail index + geometric capacity doubling fixes both `strlen` re-scanning AND repeated buffer reallocations."
  },
  {
    id: 24,
    question: "What common bottleneck turns BFS on a graph of words (`Word Ladder` length `L`, dictionary size `N`) from `O(N * 26 * L^2)` vs `O(N^2 * L)`?",
    options: [
      "When `N` is huge (`10^4`) and word length `L` is small (`10`), generating `26 * L` wildcard/char neighbors into a Hash Set (`O(N * 26 * L^2)`) beats comparing every pair of `N^2` words (`O(N^2 * L)`)!",
      "Comparing `N^2` pairs is always faster",
      "BFS doesn't apply to strings",
      "Wildcard buckets take `O(N!)`"
    ],
    answer: "When `N` is huge (`10^4`) and word length `L` is small (`10`), generating `26 * L` wildcard/char neighbors into a Hash Set (`O(N * 26 * L^2)`) beats comparing every pair of `N^2` words (`O(N^2 * L)`)!",
    explanation: "Matching complexity strategy to which variable (`N` vs `L`) is small vs large yields massive edge-building speedups."
  },
  {
    id: 25,
    question: "How does Bidirectional BFS improve shortest-path search depth `d` on a graph with branching factor `b`?",
    options: [
      "Expanding simultaneously from Start and Target cuts explored nodes from `O(b^d)` down to `O(b^(d/2))` (an exponential square-root reduction, e.g. `10^8` -> `2 * 10^4`)!",
      "It doubles memory `O(b^(2d))`",
      "It turns BFS into `O(1)`",
      "Only works on sorted arrays"
    ],
    answer: "Expanding simultaneously from Start and Target cuts explored nodes from `O(b^d)` down to `O(b^(d/2))` (an exponential square-root reduction, e.g. `10^8` -> `2 * 10^4`)!",
    explanation: "Always expand the smaller frontier queue at each step so two tiny trees meet cleanly in the middle."
  },
  {
    id: 26,
    question: "Why does `std::lower_bound` on a sorted array (`O(N log N)` once + `O(log N)` per query) outperform scanning a Linked List or Unsorted Array?",
    options: [
      "It avoids linear `O(N)` per query AND enjoys contiguous CPU cache line prefetching compared to pointer-heavy structures",
      "`lower_bound` works on unsorted arrays in `O(1)`",
      "Linked lists allow `O(log N)` binary search",
      "`lower_bound` uses `O(N)` extra space"
    ],
    answer: "It avoids linear `O(N)` per query AND enjoys contiguous CPU cache line prefetching compared to pointer-heavy structures",
    explanation: "Binary searching sorted contiguous arrays (`flat_map`) often beats pointer-based Balanced BSTs in real-world CPU cache benchmarks!"
  },
  {
    id: 27,
    question: "Which Complexity Upgrade Pattern reduces a nested `for(i) for(j)` problem when condition ONLY depends on items earlier than `i`?",
    options: [
      "**Frequency Map / Running State Accumulation**: store previously seen `j < i` facts in a Hash Map, Set, or Fenwick Tree so `i` queries all prior `j` in `O(1)` or `O(log N)` instead of looping back over `0..i-1`!",
      "Add a third loop `k`",
      "Switch `for` to `do-while`",
      "Always build an `N x N` matrix"
    ],
    answer: "**Frequency Map / Running State Accumulation**: store previously seen `j < i` facts in a Hash Map, Set, or Fenwick Tree so `i` queries all prior `j` in `O(1)` or `O(log N)` instead of looping back over `0..i-1`!",
    explanation: "Streaming past state into an `O(1)`/`O(log N)` summary index is the single most common `O(N^2) -> O(N)` refactoring pattern."
  },
  {
    id: 28,
    question: "When profiling C programs with `gprof`, `perf`, or `Cachegrind`, what often surprises developers?",
    options: [
      "90% of CPU cycles live in 5% of hot loops — and an `O(N log N)` pointer-chasing structure with cache misses can lose to a simpler cache-friendly array layout for practical `N`!",
      "Compilers rewrite `O(N^2)` algorithms into `O(1)` automatically",
      "Comments inside C code slow loops down",
      "`printf` inside a loop takes 0 nanoseconds"
    ],
    answer: "90% of CPU cycles live in 5% of hot loops — and an `O(N log N)` pointer-chasing structure with cache misses can lose to a simpler cache-friendly array layout for practical `N`!",
    explanation: "First pick the right Asymptotic Big-O class, THEN profile hot loops for memory locality and I/O bottlenecks!"
  },
  {
    id: 29,
    question: "Why can `printf()` or `fflush()` inside a tight `10^6`-iteration C loop dominate runtime far beyond the algorithm itself?",
    options: [
      "Console I/O makes OS kernel system calls (`thousands of CPU cycles` per call vs ~1 cycle for array math), swelling constants by `1000x+`!",
      "Because `printf` is `O(N^2)` per character",
      "Because `printf` uses recursion",
      "`printf` allocates heap arrays"
    ],
    answer: "Console I/O makes OS kernel system calls (`thousands of CPU cycles` per call vs ~1 cycle for array math), swelling constants by `1000x+`!",
    explanation: "In benchmarks, measure ONLY the core algorithm loop without console I/O overhead."
  },
  {
    id: 30,
    question: "What is the ultimate Master Rule combining all 3 Modules of this Special Complexity Segment?",
    options: [
      "Classify Time AND Auxiliary Space separately, check Best/Average/Worst/Amortized cases with distinct input variables, match constraints against the 13 growth tiers (`O(1)` to `O(n^n)`), recognize `P/NP/Pseudo-Poly` boundaries, and refactor quadratic/exponential bottlenecks using Hashing, Two-Pointers, Prefix Sums, DP, or Trees!",
      "Memorize only `O(n)` and `O(n^2)`",
      "Ignore Space Complexity completely",
      "Assume `O(2^n)` passes `N = 1000`"
    ],
    answer: "Classify Time AND Auxiliary Space separately, check Best/Average/Worst/Amortized cases with distinct input variables, match constraints against the 13 growth tiers (`O(1)` to `O(n^n)`), recognize `P/NP/Pseudo-Poly` boundaries, and refactor quadratic/exponential bottlenecks using Hashing, Two-Pointers, Prefix Sums, DP, or Trees!",
    explanation: "Mastering every complexity dimension equips you to analyze, predict, and optimize any data structure or algorithm with confidence."
  }
];

export default questions;
