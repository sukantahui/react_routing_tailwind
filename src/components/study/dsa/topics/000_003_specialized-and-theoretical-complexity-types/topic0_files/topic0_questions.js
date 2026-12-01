const questions = [
  {
    id: 1,
    question: "Which Space Complexity tier characterizes Heap Sort, Selection Sort, Two-Pointer scan, and Morris Inorder Traversal?",
    options: [
      "O(1) Constant Auxiliary Space (no heap arrays, no O(log N)/O(N) recursion stack)",
      "O(log N) Space",
      "O(N) Space",
      "O(N log N) Space"
    ],
    answer: "O(1) Constant Auxiliary Space (no heap arrays, no O(log N)/O(N) recursion stack)",
    explanation: "All four rearrange pointers or scalars strictly in-place using a fixed handful of local variables."
  },
  {
    id: 2,
    question: "How much RAM does an `O(N^2)` 2D `int` DP matrix (`4 bytes/cell`) consume when `N = 20,000`?",
    options: [
      "`1.6 GB` (`20,000 * 20,000 * 4 bytes = 1,600,000,000 bytes`) — exceeding standard 256 MB–512 MB Memory Limits!",
      "`80 KB`",
      "`1.6 MB`",
      "`160 GB`"
    ],
    answer: "`1.6 GB` (`20,000 * 20,000 * 4 bytes = 1,600,000,000 bytes`) — exceeding standard 256 MB–512 MB Memory Limits!",
    explanation: "Quadratic memory hits gigabyte limits long before `N = 50,000`; rolling 1D DP rows saves 99.9% of that RAM."
  },
  {
    id: 3,
    question: "How can QuickSort guarantee `O(log N)` Worst-Case Auxiliary Stack Space even on an adversarial already-sorted array where Time is `O(N^2)`?",
    options: [
      "Always recurse first into the SMALLER partition and convert the LARGER partition into a `while` loop (tail-call elimination by hand)!",
      "Always recurse left first unconditionally",
      "Allocate an `O(N)` merge buffer",
      "Remove partitioning"
    ],
    answer: "Always recurse first into the SMALLER partition and convert the LARGER partition into a `while` loop (tail-call elimination by hand)!",
    explanation: "Every recursive call shrinks array length by at least half (`<= N/2`), capping maximum stack depth at `log2(N)` unconditionally!"
  },
  {
    id: 4,
    question: "Why does `O(N * 2^N)` Bitmask DP (`dp[mask][last]`) usually enforce `N <= 20` or `22` under a 256 MB memory budget?",
    options: [
      "At `N = 23`, `23 * 2^23 * 4 bytes ≈ 771 MB` (already crashing 256 MB RAM!), whereas `N = 20` uses ~84 MB!",
      "Because C bitshifts fail above 15",
      "Because `2^20` is `O(N^2)`",
      "Because DP uses 1 byte per element regardless of N"
    ],
    answer: "At `N = 23`, `23 * 2^23 * 4 bytes ≈ 771 MB` (already crashing 256 MB RAM!), whereas `N = 20` uses ~84 MB!",
    explanation: "Exponential Space hits physical RAM Memory Limit Exceeded (MLE) even earlier than CPU Time Limit!"
  },
  {
    id: 5,
    question: "Compare Auxiliary Space of BFS vs DFS on a Perfect Binary Tree of `N = 1,048,575` nodes (height = 20):",
    options: [
      "DFS uses ONLY `O(h) = O(log N) ≈ 20` stack frames (~1 KB); Level-Order BFS Queue holds the bottom leaf level of `N/2 ≈ 524,288` pointers (`O(N)`)!",
      "BFS uses `O(1)` space and DFS uses `O(N)`",
      "Both use `O(1)` space",
      "Both use `O(N^2)` space"
    ],
    answer: "DFS uses ONLY `O(h) = O(log N) ≈ 20` stack frames (~1 KB); Level-Order BFS Queue holds the bottom leaf level of `N/2 ≈ 524,288` pointers (`O(N)`)!",
    explanation: "DFS scales with tree HEIGHT `O(h)`, while BFS scales with maximum WIDTH `O(w)` (reversed on skewed vs balanced trees!)."
  },
  {
    id: 6,
    question: "Now reverse the tree shape to a right-skewed chain of `N = 1,000,000` nodes. Compare Auxiliary Space of BFS vs Recursive DFS:",
    options: [
      "BFS queue holds AT MOST 1 node at a time (`O(1)` width!), whereas Recursive DFS hits depth `1,000,000` (`O(N)` stack frames -> Stack Overflow!)",
      "BFS queue holds `O(N)` nodes",
      "DFS uses `O(1)` space",
      "Both use `O(log N)` space"
    ],
    answer: "BFS queue holds AT MOST 1 node at a time (`O(1)` width!), whereas Recursive DFS hits depth `1,000,000` (`O(N)` stack frames -> Stack Overflow!)",
    explanation: "Deep narrow trees crash recursive DFS stacks yet use virtually zero queue memory in BFS."
  },
  {
    id: 7,
    question: "What is the Space Complexity of a Segment Tree stored in a static flat heap array for an input array of size `N`?",
    options: [
      "`O(N)` — specifically `4 * N` array slots to cover worst-case non-power-of-2 tree leaf indexing safely",
      "`O(N log N)`",
      "`O(N^2)`",
      "`O(1)`"
    ],
    answer: "`O(N)` — specifically `4 * N` array slots to cover worst-case non-power-of-2 tree leaf indexing safely",
    explanation: "A full binary tree with <= 2N leaves has < 4N total nodes (`4` is a constant factor), keeping space strictly linear `O(N)`."
  },
  {
    id: 8,
    question: "What Space Complexity does a Trie (Prefix Tree) storing `W` words of average length `L` over an alphabet of size `Sigma = 26` take in the worst case?",
    options: [
      "`O(W * L * Sigma)` pointers if each node stores a fixed `Node* children[26]` array (`26 * 8 = 208` bytes per Trie node!)",
      "`O(1)`",
      "`O(W + L)`",
      "`O(2^W)`"
    ],
    answer: "`O(W * L * Sigma)` pointers if each node stores a fixed `Node* children[26]` array (`26 * 8 = 208` bytes per Trie node!)",
    explanation: "Switching fixed arrays to compressed/Radix Tries or hash/sorted-vector children saves massive `Sigma` pointer overhead."
  },
  {
    id: 9,
    question: "How much Auxiliary Space does a Sparse Table (RMQ preprocessing) consume for an array of size `N`?",
    options: [
      "`O(N log N)` — `st[i][k]` stores `log2(N)` power-of-2 block minimums for each of N starting indices",
      "`O(N)`",
      "`O(N^2)`",
      "`O(1)`"
    ],
    answer: "`O(N log N)` — `st[i][k]` stores `log2(N)` power-of-2 block minimums for each of N starting indices",
    explanation: "Sparse Tables trade `O(N log N)` build space to achieve true `O(1)` static Range Minimum Queries!"
  },
  {
    id: 10,
    question: "Why does Merge Sort of a Singly Linked List require ONLY `O(log N)` Auxiliary Space (for recursion stack) — or `O(1)` bottom-up — whereas Array Merge Sort requires `O(N)`?",
    options: [
      "Linked List merge simply rewires existing `.next` pointers without allocating a `temp[N]` copy array!",
      "Linked Lists are O(1) to index",
      "Array Merge Sort doesn't need `temp[N]`",
      "Linked List split takes `O(N)` space"
    ],
    answer: "Linked List merge simply rewires existing `.next` pointers without allocating a `temp[N]` copy array!",
    explanation: "Pointer relinking eliminates buffer copies (`O(N) -> O(log N)` top-down, `O(1)` iterative bottom-up merge sort!)."
  },
  {
    id: 11,
    question: "How can 0/1 Knapsack DP (`O(n * W)` Time) reduce its Space Complexity from `O(n * W)` down to `O(W)`?",
    options: [
      "Iterate weight `w` BACKWARDS (`for (w = W; w >= weight[i]; w--)`) inside a SINGLE 1D array `dp[W + 1]`!",
      "Iterate `w` forwards from `0` to `W` (Wait — that turns 0/1 into Unbounded Knapsack!)",
      "Use a `dp[n]` array ignoring `W`",
      "Use `O(1)` space"
    ],
    answer: "Iterate weight `w` BACKWARDS (`for (w = W; w >= weight[i]; w--)`) inside a SINGLE 1D array `dp[W + 1]`!",
    explanation: "Reverse loop order guarantees `dp[w - wt]` still holds the previous row `i - 1`, halving space dimensions cleanly."
  },
  {
    id: 12,
    question: "What happens to Space Complexity in Persistent Data Structures (like Persistent Segment Tree processing `Q` point updates on size `N`)?",
    options: [
      "Each update copies ONLY the `O(log N)` path nodes instead of cloning all `N` nodes, using `O(N + Q log N)` total Space!",
      "It clones `N` nodes every update (`O(N * Q)`)",
      "It uses `O(1)` space",
      "It takes `O(2^Q)` space"
    ],
    answer: "Each update copies ONLY the `O(log N)` path nodes instead of cloning all `N` nodes, using `O(N + Q log N)` total Space!",
    explanation: "Path copying shares untouched immutable subtrees across historical versions."
  },
  {
    id: 13,
    question: "In C, why does `struct Node { char c; double d; int i; };` use 24 bytes instead of 13 bytes (`1 + 8 + 4`)?",
    options: [
      "CPU natural memory alignment inserts padding bytes so `double` aligns on 8-byte boundaries and total struct size pads to a multiple of 8",
      "C adds 11-byte debug tags to all structs",
      "`char` always takes 8 bytes",
      "`int` takes 8 bytes on 64-bit C"
    ],
    answer: "CPU natural memory alignment inserts padding bytes so `double` aligns on 8-byte boundaries and total struct size pads to a multiple of 8",
    explanation: "Reordering fields (`double d; int i; char c;`) shrinks struct size from 24 bytes down to 16 bytes — 33% RAM savings across `N` nodes (`O(N)` constant factor)!"
  },
  {
    id: 14,
    question: "What is the Space Complexity of a Hash Table with load factor `alpha = N / B` maintained between `0.25` and `0.75`?",
    options: [
      "`O(N)` Linear Space — both the bucket array `B = Theta(N)` and the `N` stored entries scale linearly with `N`",
      "`O(1)` Space",
      "`O(N^2)` Space",
      "`O(log N)` Space"
    ],
    answer: "`O(N)` Linear Space — both the bucket array `B = Theta(N)` and the `N` stored entries scale linearly with `N`",
    explanation: "Dynamic rehashing keeps `B` proportional to `N`, guaranteeing linear space and `O(1)` average lookup."
  },
  {
    id: 15,
    question: "What Space Complexity does Floyd-Warshall All-Pairs Shortest Path (`dist[V][V]`) use?",
    options: [
      "`O(V^2)` Space (can overwrite `dist[i][j]` in place without needing a 3D `dp[V][V][V]` array!)",
      "`O(V^3)` Space (must allocate 3D array!)",
      "`O(V)` Space",
      "`O(1)` Space"
    ],
    answer: "`O(V^2)` Space (can overwrite `dist[i][j]` in place without needing a 3D `dp[V][V][V]` array!)",
    explanation: "Because `dist[i][k]` and `dist[k][j]` never rely on overwriting themselves within phase `k`, the 3rd dimension drops out cleanly (`O(V^3)` Time, `O(V^2)` Space)."
  },
  {
    id: 16,
    question: "When converting a Recursive Tree/Graph DFS into Iterative using an explicit `Stack`, why can a careless Iterative DFS sometimes use MORE peak memory (`O(E)`) than Recursive DFS (`O(V)`)?",
    options: [
      "If you push ALL unvisited neighbors onto the stack before popping them (marking visited on pop instead of push), duplicate vertices accumulate up to `O(E)` entries instead of `O(V)`!",
      "Iterative DFS never pushes neighbors",
      "Recursion uses `O(1)` always",
      "Stacks double every element"
    ],
    answer: "If you push ALL unvisited neighbors onto the stack before popping them (marking visited on pop instead of push), duplicate vertices accumulate up to `O(E)` entries instead of `O(V)`!",
    explanation: "Simulating exact call frames (storing `(u, edgeIndex)`) bounds explicit DFS stack strictly to `O(V)`."
  },
  {
    id: 17,
    question: "If you create a Bitset of `N` booleans using `unsigned long long bits[(N + 63) / 64]` vs `int flags[N]` in C, how much Space drops?",
    options: [
      "Both remain `O(N)` asymptotically, yet bit-packing shrinks physical RAM by `32x` (`1 bit` vs `32 bits`), letting `N = 10^8` fit in just `12.5 MB` instead of `400 MB`!",
      "Space drops to `O(log N)`",
      "Space drops to `O(1)`",
      "Bit-packing doubles memory"
    ],
    answer: "Both remain `O(N)` asymptotically, yet bit-packing shrinks physical RAM by `32x` (`1 bit` vs `32 bits`), letting `N = 10^8` fit in just `12.5 MB` instead of `400 MB`!",
    explanation: "Word-packed bitsets keep `O(N)` asymptotics while staying comfortably inside L3 cache!"
  },
  {
    id: 18,
    question: "What Space Complexity does storing a Full String Suffix Tree (Ukkonen's) vs a Suffix Array take?",
    options: [
      "Both take `O(N)` Space (`<= 2N` nodes for Suffix Tree, `N` ints for Suffix Array), though Suffix Array has far smaller constant bytes per char (~4N vs ~20N-40N bytes)",
      "`O(N^2)` for Suffix Tree",
      "`O(N log N)` for Suffix Array",
      "`O(2^N)`"
    ],
    answer: "Both take `O(N)` Space (`<= 2N` nodes for Suffix Tree, `N` ints for Suffix Array), though Suffix Array has far smaller constant bytes per char (~4N vs ~20N-40N bytes)",
    explanation: "Compressing non-branching chains (`O(N^2)` naive trie -> `O(N)` compressed tree/array) fits multi-megabyte genomes into RAM."
  },
  {
    id: 19,
    question: "Why does `Count Distinct Elements in a Data Stream` using HyperLogLog take ONLY `O(log log N)` or `O(1)` tiny fixed KB Space instead of `O(N)` Hash Set?",
    options: [
      "Streaming probabilistic sketches trade exactness (~1% error) for fixed `~1.5 KB` bit-register memory tracking max leading-zero hash runs instead of storing N keys!",
      "HyperLogLog compresses N keys losslessly into 1 KB",
      "It writes keys to disk",
      "It takes `O(N)` space too"
    ],
    answer: "Streaming probabilistic sketches trade exactness (~1% error) for fixed `~1.5 KB` bit-register memory tracking max leading-zero hash runs instead of storing N keys!",
    explanation: "Streaming sublinear-space algorithms (`HyperLogLog`, `Count-Min Sketch`, `Bloom Filter`) handle billion-item network logs in tiny fixed RAM."
  },
  {
    id: 20,
    question: "What is the Space Complexity of solving Longest Common Subsequence (LCS) of strings `A[N]` and `B[M]` if you ONLY need the length vs needing to reconstruct the actual matching string?",
    options: [
      "Length only: `O(min(N, M))` (rolling 2 rows!); Reconstructing the LCS string: standard DP stores `O(N * M)` table (or `O(N + M)` via Hirschberg's Divide-and-Conquer!)",
      "Both always require `O(N * M)`",
      "Both take `O(1)` space",
      "Length only takes `O(N!)`"
    ],
    answer: "Length only: `O(min(N, M))` (rolling 2 rows!); Reconstructing the LCS string: standard DP stores `O(N * M)` table (or `O(N + M)` via Hirschberg's Divide-and-Conquer!)",
    explanation: "Hirschberg's algorithm is a classic technique combining Divide-and-Conquer with 2-row DP to reconstruct paths in `O(N + M)` space!"
  },
  {
    id: 21,
    question: "Why is Recursion Stack Overflow a risk in C for `O(N)` depth even when `N = 200,000` only needs ~`10 MB` (well below 16 GB system RAM)?",
    options: [
      "Operating systems cap the per-thread Call Stack strictly (commonly 1 MB on Windows, 8 MB on Linux) separately from gigabyte-sized Heap RAM!",
      "C limits `int` variables to 1 MB",
      "Heap RAM overflows after 1 MB",
      "Recursion uses `O(N^2)` stack"
    ],
    answer: "Operating systems cap the per-thread Call Stack strictly (commonly 1 MB on Windows, 8 MB on Linux) separately from gigabyte-sized Heap RAM!",
    explanation: "Moving deep DFS stacks from implicit OS call stack (`O(N)` stack frames) to an explicit `malloc` heap stack prevents sudden SIGSEGV stack crashes."
  },
  {
    id: 22,
    question: "If a binary tree is serialized to a string of Preorder + `#`, what Space Complexity does the serialized output buffer require?",
    options: [
      "`O(N)` — specifically `N` node tokens plus `N + 1` null `#` markers = `2N + 1` tokens!",
      "`O(N^2)`",
      "`O(2^N)`",
      "`O(log N)`"
    ],
    answer: "`O(N)` — specifically `N` node tokens plus `N + 1` null `#` markers = `2N + 1` tokens!",
    explanation: "Linear token count guarantees serialized size scales strictly `O(N)` regardless of tree skewness."
  },
  {
    id: 23,
    question: "In an `O(1)` Space In-Place Cycle Sort / Index-Cyclic Placement (finding missing/duplicate numbers in `1..N`), how does it avoid an `O(N)` `visited[]` array?",
    options: [
      "Either negate values in-place (`arr[abs(x)-1] *= -1`) or swap each element to its home slot (`arr[i] == arr[arr[i]-1]`) using the input array itself as O(1)-extra-space storage!",
      "It allocates a `visited[N]` array inside `malloc`",
      "It sorts with Merge Sort (`O(N)` space)",
      "It computes `N^2` sums"
    ],
    answer: "Either negate values in-place (`arr[abs(x)-1] *= -1`) or swap each element to its home slot (`arr[i] == arr[arr[i]-1]`) using the input array itself as O(1)-extra-space storage!",
    explanation: "Reusing mutable input array elements (`sign-bit` or `cyclic swap`) unlocks `O(N)` Time AND `O(1)` Auxiliary Space simultaneously."
  },
  {
    id: 24,
    question: "What Space Complexity does Floyd's Tortoise-and-Hare Cycle Detection achieve on a Linked List compared to a Hash Set of visited pointers?",
    options: [
      "Floyd's fast/slow pointers: `O(1)` Auxiliary Space (2 pointers); Hash Set: `O(N)` Auxiliary Space!",
      "Both use `O(N)` space",
      "Floyd uses `O(log N)` space",
      "Hash Set uses `O(1)` space"
    ],
    answer: "Floyd's fast/slow pointers: `O(1)` Auxiliary Space (2 pointers); Hash Set: `O(N)` Auxiliary Space!",
    explanation: "Relative speed difference (`2x` vs `1x`) detects cycles mathematically with two pointers in constant RAM."
  },
  {
    id: 25,
    question: "What is the Space Complexity of Breadth-First Search (BFS) on a 2D `R x C` grid with a `visited[R][C]` matrix and queue?",
    options: [
      "`O(R * C)` — `visited` occupies `R * C` cells while the BFS frontier queue holds up to `O(min(R, C))` diagonal/perimeter cells (still bounded by `O(R * C)`)",
      "`O(R + C)`",
      "`O((R * C)^2)`",
      "`O(1)`"
    ],
    answer: "`O(R * C)` — `visited` occupies `R * C` cells while the BFS frontier queue holds up to `O(min(R, C))` diagonal/perimeter cells (still bounded by `O(R * C)`)",
    explanation: "If mutating the grid in place (`grid[r][c] = '#'`) is allowed without `visited[][]`, peak queue space drops even smaller to `O(min(R, C))`!"
  },
  {
    id: 26,
    question: "When an algorithm builds a `K`-dimensional prefix sum (`1D`: `N`, `2D`: `N^2`, `3D`: `N^3`), how does Space grow?",
    options: [
      "`O(N^d)` for `d` dimensions (`O(N)` in 1D, `O(N^2)` in 2D, `O(N^3)` in 3D), enabling `O(2^d)` query lookup!",
      "`O(N)` regardless of dimension",
      "`O(log N)`",
      "`O(2^N)`"
    ],
    answer: "`O(N^d)` for `d` dimensions (`O(N)` in 1D, `O(N^2)` in 2D, `O(N^3)` in 3D), enabling `O(2^d)` query lookup!",
    explanation: "Inclusion-exclusion precomputes cumulative grids in the same space size as the grid itself."
  },
  {
    id: 27,
    question: "Suppose `mergeSort` allocates `int *temp = malloc(len * sizeof(int))` separately INSIDE EVERY recursive `merge()` call AND forgets to `free(temp)`. What happens to Auxiliary Space?",
    options: [
      "Leaking `temp` on every merge turns `O(N)` space into `O(N log N)` leaked RAM! Even WITH `free()`, allocating ONCE upfront (`malloc(N)` before recursion) saves `O(N)` allocator calls!",
      "Still `O(1)` space",
      "GCC calls `free()` at end of `merge()` automatically",
      "Time drops to `O(N)`"
    ],
    answer: "Leaking `temp` on every merge turns `O(N)` space into `O(N log N)` leaked RAM! Even WITH `free()`, allocating ONCE upfront (`malloc(N)` before recursion) saves `O(N)` allocator calls!",
    explanation: "Single upfront scratch buffer allocation is both leak-safe and vastly faster."
  },
  {
    id: 28,
    question: "What Space Complexity does Kosaraju's or Tarjan's Strongly Connected Components (SCC) require?",
    options: [
      "`O(V + E)` (or `O(V)` auxiliary arrays `disc`, `low`, `onStack`, `stack` + transposed edges for Kosaraju) — strictly Linear in graph size!",
      "`O(V^2)` always",
      "`O(V!)`",
      "`O(1)`"
    ],
    answer: "`O(V + E)` (or `O(V)` auxiliary arrays `disc`, `low`, `onStack`, `stack` + transposed edges for Kosaraju) — strictly Linear in graph size!",
    explanation: "Tarjan needs only vertex-sized arrays `O(V)` without building a transposed `O(V + E)` graph copy!"
  },
  {
    id: 29,
    question: "What does it mean if an algorithm's Space Complexity is SUBLINEAR `O(log N)` even though the input is size `N`?",
    options: [
      "Read-only input lives outside the Auxiliary Space budget (or in Complexity Theory `L` = Logspace `O(log N)` read-write work tape separate from read-only input tape!)",
      "The algorithm deletes half the input",
      "Input cannot fit in memory",
      "Only valid for `N < 10`"
    ],
    answer: "Read-only input lives outside the Auxiliary Space budget (or in Complexity Theory `L` = Logspace `O(log N)` read-write work tape separate from read-only input tape!)",
    explanation: "In Turing Complexity class `L` (Logarithmic Space), auxiliary work memory holds only a fixed number of `log2(N)`-bit pointers/counters!"
  },
  {
    id: 30,
    question: "Summarize all 5 major Space Complexity tiers neatly:",
    options: [
      "`O(1)` (scalars/in-place pointers), `O(log N)` (balanced recursion stack), `O(N)` (1D arrays/hashes/trees), `O(N^2)` (matrices/2D DP), `O(N * 2^N)` (bitmask DP tables)",
      "All space is `O(1)` except sorting",
      "Space never affects Memory Limit Exceeded",
      "`O(N^2)` uses less memory than `O(N)`"
    ],
    answer: "`O(1)` (scalars/in-place pointers), `O(log N)` (balanced recursion stack), `O(N)` (1D arrays/hashes/trees), `O(N^2)` (matrices/2D DP), `O(N * 2^N)` (bitmask DP tables)",
    explanation: "Matching space tiers against RAM limits (e.g., 256 MB) avoids both Stack Overflow and Memory Limit Exceeded crashes."
  }
];

export default questions;
