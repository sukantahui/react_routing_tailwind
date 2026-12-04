const questions = [
  {
    id: 1,
    question: "Why does `Heap Sort` spend ONLY `O(N)` Time during its `buildHeap()` bottom-up phase yet `O(N log N)` Time overall?",
    options: [
      "`buildHeap` sifts mostly shallow bottom nodes (`sum (h / 2^(h+1)) <= 2N = O(N)`), whereas extracting `N` root maximums sifts from the top root (`O(log N)` per extract -> `O(N log N)`!)",
      "Both phases are `O(N)`",
      "`buildHeap` is `O(N^2)`",
      "Extracting takes `O(1)`"
    ],
    answer: "`buildHeap` sifts mostly shallow bottom nodes (`sum (h / 2^(h+1)) <= 2N = O(N)`), whereas extracting `N` root maximums sifts from the top root (`O(log N)` per extract -> `O(N log N)`!)",
    explanation: "Combining two sequential phases gives `O(N) + O(N log N) = Theta(N log N)`."
  },
  {
    id: 2,
    question: "Walk through Dijkstra's Shortest Path with a Binary Min-Heap on a connected graph (`V` vertices, `E` edges). Why is it `O((V + E) log V)` instead of `O(V * E)`?",
    options: [
      "Each of `V` vertices is popped from the heap once (`V * log V`), and each of `E` edge relaxations pushes/updates at most once (`E * log V`) -> `(V + E) log V`!",
      "Because it runs Floyd-Warshall inside",
      "Heap `push` takes `O(1)`",
      "Edges are scanned `V` times each"
    ],
    answer: "Each of `V` vertices is popped from the heap once (`V * log V`), and each of `E` edge relaxations pushes/updates at most once (`E * log V`) -> `(V + E) log V`!",
    explanation: "Lazy heap push can leave duplicate stale entries (`<= E` total in heap, `log E <= 2 log V`), keeping `O(E log V)` intact cleanly!"
  },
  {
    id: 3,
    question: "Why does `DFS` or `BFS` on an Adjacency List take `O(V + E)` even though there is a `for (edge in adj[u])` loop INSIDE a `while` queue/vertex loop?!",
    options: [
      "Amortized edge scan! Because `visited[u]` ensures each vertex `u` pops AT MOST ONCE, each edge `(u, v)` in `adj[u]` is inspected at most once (directed) or twice (undirected) -> `O(V + E)`!",
      "Because `adj[u]` always has length `1`",
      "It actually IS `O(V * E)`",
      "Edges take `O(log E)`"
    ],
    answer: "Amortized edge scan! Because `visited[u]` ensures each vertex `u` pops AT MOST ONCE, each edge `(u, v)` in `adj[u]` is inspected at most once (directed) or twice (undirected) -> `O(V + E)`!",
    explanation: "Summing inner edge list lengths across ALL vertices equals exact total edge count `sum deg(u) = 2E` (or `E`), NOT `V * E`!"
  },
  {
    id: 4,
    question: "What happens to BFS/DFS Time Complexity if you switch the graph representation from an Adjacency List to an Adjacency Matrix `adj[V][V]`?",
    options: [
      "Time jumps to `Theta(V^2)`! Because inspecting vertex `u`'s neighbors must loop across all `V` matrix columns (`V * V = V^2`), even if `E = 0`!",
      "Stays `O(V + E)`",
      "Drops to `O(E)`",
      "Becomes `O(V^3)`"
    ],
    answer: "Time jumps to `Theta(V^2)`! Because inspecting vertex `u`'s neighbors must loop across all `V` matrix columns (`V * V = V^2`), even if `E = 0`!",
    explanation: "Checking `if (adj[u][v] == 1)` `V` times per popped vertex guarantees `V^2` steps unconditionally."
  },
  {
    id: 5,
    question: "Calculate Step-by-Step: KMP String Pattern Search (`text` length `N`, `pattern` length `M`). Why is BOTH LPS table building AND scanning `O(N + M)`?",
    options: [
      "`len` pointer increases at most `1` per outer `i++` step (`<= M` or `N` times) and decreases in the inner `while` fallback (`len = lps[len - 1]`), never dropping below `0` — amortizing total fallbacks <= `M` and `N`!",
      "Inner `while` resets `len` to `M`",
      "KMP runs Binary Search",
      "LPS table takes `O(M^2)`"
    ],
    answer: "`len` pointer increases at most `1` per outer `i++` step (`<= M` or `N` times) and decreases in the inner `while` fallback (`len = lps[len - 1]`), never dropping below `0` — amortizing total fallbacks <= `M` and `N`!",
    explanation: "Potential argument (`len` increases by +1 on match, shrinks strictly >= 1 on fallback) bounds total work to `<= 2(N + M) = Theta(N + M)`!"
  },
  {
    id: 6,
    question: "Calculate Bubble Sort's comparison count WITHOUT vs WITH an `early-exit swapped` flag on `[1, 2, 3, ..., N]` (already sorted):",
    options: [
      "Without flag: always `N(N - 1)/2 = Theta(N^2)`. With `swapped` flag: stops after pass `0` (`N - 1` checks) -> Best Case `Theta(N)`!",
      "Both `Theta(N)`",
      "Both `Theta(N^2)`",
      "With flag: `Theta(1)`"
    ],
    answer: "Without flag: always `N(N - 1)/2 = Theta(N^2)`. With `swapped` flag: stops after pass `0` (`N - 1` checks) -> Best Case `Theta(N)`!",
    explanation: "Early exit does not rescue reverse-sorted Worst Case (`Theta(N^2)`), yet upgrades already-sorted input immediately."
  },
  {
    id: 7,
    question: "Why does `Insertion Sort` run in `O(N + I)` where `I` is the exact number of inversions (`pairs i < j with a[i] > a[j]`)?",
    options: [
      "Every shift inside the inner `while` removes EXACTLY ONE inversion! Thus total shifts = `I`, plus `N - 1` outer passes -> `Theta(N + I)` (Best `I=0 => O(N)`, Nearly Sorted `I=O(N) => O(N)`, Reverse `I=N(N-1)/2 => O(N^2)`!)",
      "Insertion Sort ignores inversions",
      "`I` is always `N^2`",
      "Every outer loop costs `O(log N)`"
    ],
    answer: "Every shift inside the inner `while` removes EXACTLY ONE inversion! Thus total shifts = `I`, plus `N - 1` outer passes -> `Theta(N + I)` (Best `I=0 => O(N)`, Nearly Sorted `I=O(N) => O(N)`, Reverse `I=N(N-1)/2 => O(N^2)`!)",
    explanation: "Adaptive inversion-sensitive complexity `O(N + I)` explains why Insertion Sort shines on nearly sorted data."
  },
  {
    id: 8,
    question: "Walk through Merge Sort (`T(n) = 2T(n/2) + n`) step by step: why do Best, Average, AND Worst Case ALL equal `Theta(n log n)`?",
    options: [
      "Splitting at midpoint `(l+r)/2` always splits evenly (`log2(n)` height), and merging two halves always walks all `n` elements (`n` work per level -> `Theta(n log n)` in every case!)",
      "Worst case degrades to `O(n^2)`",
      "Sorted arrays finish in `O(n)`",
      "Space is `O(1)`"
    ],
    answer: "Splitting at midpoint `(l+r)/2` always splits evenly (`log2(n)` height), and merging two halves always walks all `n` elements (`n` work per level -> `Theta(n log n)` in every case!)",
    explanation: "Unlike QuickSort, partition balance in Merge Sort is fixed statically by array indices, independent of values."
  },
  {
    id: 9,
    question: "In Sieve of Eratosthenes (`for(p=2; p*p<=N; p++) if(!comp[p]) for(m=p*p; m<=N; m+=p)`), what is its Time Complexity and why?",
    options: [
      "`O(N log log N)` — outer checks `sqrt(N)` numbers, while prime marking hits `N/2 + N/3 + N/5 + ... + N/p = N * sum(1/p) = O(N log log N)`!",
      "`O(N sqrt(N))`",
      "`O(N^2)`",
      "`O(sqrt(N))`"
    ],
    answer: "`O(N log log N)` — outer checks `sqrt(N)` numbers, while prime marking hits `N/2 + N/3 + N/5 + ... + N/p = N * sum(1/p) = O(N log log N)`!",
    explanation: "Remember: even though `p` stops at `sqrt(N)`, `m` runs up to `N`, so prime-reciprocal sum dominates."
  },
  {
    id: 10,
    question: "How is Naive String Pattern Search (`N` text length, `M` pattern length) calculated as `O((N - M + 1) * M) = O(N * M)`?",
    options: [
      "There are `N - M + 1` valid starting offsets `i = 0 .. N-M`, and at each offset the inner character loop runs up to `M` checks before mismatching",
      "`N * N = O(N^2)` always",
      "`O(N + M)`",
      "`O(M^2)`"
    ],
    answer: "There are `N - M + 1` valid starting offsets `i = 0 .. N-M`, and at each offset the inner character loop runs up to `M` checks before mismatching",
    explanation: "Product of outer offsets `(N - M + 1)` and worst-case inner checks `M` produces exact `O(N * M)`."
  },
  {
    id: 11,
    question: "What is the exact step-by-step calculation of **Counting Sort** on `N` integers in `[0 .. K-1]`?",
    options: [
      "Step 1: Count freq `O(N)`; Step 2: Prefix sums `O(K)`; Step 3: Place stably `O(N)` -> Total = `O(N + K)` Time and `O(N + K)` Space!",
      "`O(N * K)` Time",
      "`O(N log K)` Time",
      "`O(K^2)`"
    ],
    answer: "Step 1: Count freq `O(N)`; Step 2: Prefix sums `O(K)`; Step 3: Place stably `O(N)` -> Total = `O(N + K)` Time and `O(N + K)` Space!",
    explanation: "Three sequential single loops over `N`, `K`, and `N` add directly via Sum Rule -> `O(N + K)`."
  },
  {
    id: 12,
    question: "And how does **Radix Sort** over `d`-digit integers (base `B`) combine Counting Sort steps?",
    options: [
      "`d` sequential stable Counting Sort passes (`O(N + B)` each) = `O(d * (N + B))`!",
      "`O(d^N)`",
      "`O(N * B^d)`",
      "`O(N^2)`"
    ],
    answer: "`d` sequential stable Counting Sort passes (`O(N + B)` each) = `O(d * (N + B))`!",
    explanation: "For 32-bit ints in base `B = 256`, `d = 4` constant passes give `4 * (N + 256) = O(N)`."
  },
  {
    id: 13,
    question: "Calculate Floyd-Warshall All-Pairs Shortest Paths (`for k=0..V-1; for i=0..V-1; for j=0..V-1; if (d[i][k]+d[k][j] < d[i][j]) ...`) step by step:",
    options: [
      "`V * V * V = V^3` iterations of `O(1)` relaxation -> `Theta(V^3)` Time and `Theta(V^2)` Space",
      "`Theta(V^2)` Time",
      "`Theta(V * E)` Time",
      "`Theta(V^3)` Space"
    ],
    answer: "`V * V * V = V^3` iterations of `O(1)` relaxation -> `Theta(V^3)` Time and `Theta(V^2)` Space",
    explanation: "Three independent `0..V-1` loops multiply directly to `Theta(V^3)`."
  },
  {
    id: 14,
    question: "What is the complexity of **Kruskal's MST** step-by-step on `V` vertices and `E` edges?",
    options: [
      "Step 1: Sort `E` edges `O(E log E)`; Step 2: Loop `E` edges running DSU `find/union` (`O(E * alpha(V))`) -> Sum Rule = `O(E log E)` (= `O(E log V)`)",
      "`O(V^3)`",
      "`O(V * E)`",
      "`O(E^2)`"
    ],
    answer: "Step 1: Sort `E` edges `O(E log E)`; Step 2: Loop `E` edges running DSU `find/union` (`O(E * alpha(V))`) -> Sum Rule = `O(E log E)` (= `O(E log V)`)",
    explanation: "Sorting edges dominates the nearly linear `O(E * alpha(V))` DSU scans."
  },
  {
    id: 15,
    question: "Calculate **Prim's MST** using a Binary Min-Heap vs Adjacency Matrix:",
    options: [
      "Adjacency List + Binary Heap: `O((V + E) log V)`; Dense Adjacency Matrix without heap (`for V` scan min vertex + relax `V` neighbors): `O(V^2)`!",
      "Heap Prim is `O(V^3)`",
      "Matrix Prim is `O(V log V)`",
      "Both are `O(E^2)`"
    ],
    answer: "Adjacency List + Binary Heap: `O((V + E) log V)`; Dense Adjacency Matrix without heap (`for V` scan min vertex + relax `V` neighbors): `O(V^2)`!",
    explanation: "Notice on dense graphs (`E ≈ V^2`), matrix Prim `O(V^2)` actually beats Binary Heap Prim `O(V^2 log V)` by removing the `log V` factor!"
  },
  {
    id: 16,
    question: "Calculate **Longest Common Subsequence (LCS)** DP (`dp[0..N][0..M]`) step by step:",
    options: [
      "`N * M` `(i, j)` table cells, each computing `max(...)` in `O(1)` -> `Theta(N * M)` Time!",
      "`Theta(N + M)`",
      "`Theta((N * M)^2)`",
      "`Theta(2^N)`"
    ],
    answer: "`N * M` `(i, j)` table cells, each computing `max(...)` in `O(1)` -> `Theta(N * M)` Time!",
    explanation: "DP Time Complexity formula: `(Number of States) * (Transition Time per State)`."
  },
  {
    id: 17,
    question: "Using that exact DP rule `Time = States * Transition_Cost`, compute Matrix Chain Multiplication DP (`dp[i][j] = min_{i<=k<j} (...)`)!",
    options: [
      "`O(N^2)` interval states `(i, j)` × `O(N)` choices of split point `k` = `Theta(N^3)` Time (and `Theta(N^2)` Space)!",
      "`Theta(N^2)` Time",
      "`Theta(N^4)` Time",
      "`Theta(2^N)` Time"
    ],
    answer: "`O(N^2)` interval states `(i, j)` × `O(N)` choices of split point `k` = `Theta(N^3)` Time (and `Theta(N^2)` Space)!",
    explanation: "Counting `States × Transition` gives exact DP complexity in 5 seconds without needing recursion trees!"
  },
  {
    id: 18,
    question: "Apply `States * Transition` to Coin Change (`N` coin types, Target `S`: `for coin in coins: for x=coin..S: dp[x] += dp[x - coin]`):",
    options: [
      "`N` coins × `S` values × `O(1)` transition = `Theta(N * S)` Time and `Theta(S)` Space (Pseudo-Polynomial in `S`!)",
      "`Theta(S^2)`",
      "`Theta(2^N)`",
      "`Theta(N + S)`"
    ],
    answer: "`N` coins × `S` values × `O(1)` transition = `Theta(N * S)` Time and `Theta(S)` Space (Pseudo-Polynomial in `S`!)",
    explanation: "Outer loop `N` coins, inner loop up to `S`, constant body -> `O(N * S)`."
  },
  {
    id: 19,
    question: "Calculate **QuickSort** on an array where every key is EQUAL (`[7, 7, 7, ..., 7]`) using naive Lomuto partition vs 3-way Dutch National Flag partition!",
    options: [
      "Naive Lomuto swaps duplicates unevenly into `(0, n - 1)` -> `O(N^2)` Worst Case! 3-way partition groups all equal `7`s in the middle `[<7 | ==7 | >7]`, finishing in `O(N)` Linear Time!",
      "Both take `O(N log N)`",
      "Both take `O(N^2)`",
      "Lomuto takes `O(N)`"
    ],
    answer: "Naive Lomuto swaps duplicates unevenly into `(0, n - 1)` -> `O(N^2)` Worst Case! 3-way partition groups all equal `7`s in the middle `[<7 | ==7 | >7]`, finishing in `O(N)` Linear Time!",
    explanation: "Checking duplicate-key corner cases separates naive textbook QuickSort from production 3-way QuickSort."
  },
  {
    id: 20,
    question: "Calculate **Kadane's Maximum Subarray Sum** (`O(N)`) vs **Divide & Conquer Max Subarray** (`T(n) = 2T(n/2) + n` crossing sum):",
    options: [
      "Kadane's single pass = `Theta(N)` Time, `O(1)` Space; Divide & Conquer = `Theta(N log N)` Time, `O(log N)` Stack Space!",
      "Both take `Theta(N log N)`",
      "Kadane takes `Theta(N^2)`",
      "Divide & Conquer takes `Theta(N^2)`"
    ],
    answer: "Kadane's single pass = `Theta(N)` Time, `O(1)` Space; Divide & Conquer = `Theta(N log N)` Time, `O(log N)` Stack Space!",
    explanation: "Notice Divide & Conquer isn't always optimal when an `O(N)` incremental DP invariant exists."
  },
  {
    id: 21,
    question: "Compute **Bellman-Ford Shortest Path** step by step (`V` vertices, `E` edges):",
    options: [
      "Outer `V - 1` phases × inner scan of ALL `E` edges (`O(1)` relax each) = `Theta(V * E)` Time!",
      "`Theta(V + E)`",
      "`Theta(E log V)`",
      "`Theta(V^3)` always even on sparse graphs"
    ],
    answer: "Outer `V - 1` phases × inner scan of ALL `E` edges (`O(1)` relax each) = `Theta(V * E)` Time!",
    explanation: "Wait: when `E = Theta(V)` (sparse), Bellman-Ford is `O(V^2)`; when `E = Theta(V^2)` (dense), it hits `O(V^3)`."
  },
  {
    id: 22,
    question: "What is the complexity of **Finding Cycle in Undirected Graph** via Disjoint Set Union vs DFS?",
    options: [
      "DFS stops on first back-edge (`O(V + E)` Time, `O(V)` Space); DSU checks `find(u) == find(v)` for each edge (`O(V + E * alpha(V))`!)",
      "DSU takes `O(V^2)`",
      "DFS takes `O(V * E)`",
      "Both take `O(E log E)`"
    ],
    answer: "DFS stops on first back-edge (`O(V + E)` Time, `O(V)` Space); DSU checks `find(u) == find(v)` for each edge (`O(V + E * alpha(V))`!)",
    explanation: "Note DSU detects cycles ONLY in UNDIRECTED graphs, whereas Directed graphs need DFS 3-color recursion stack (`O(V + E)`) or Kahn's BFS."
  },
  {
    id: 23,
    question: "Calculate **Binary Tree Level-Order Traversal** with `N` nodes using a linked-list queue:",
    options: [
      "Every node is `enqueued` ONCE (`O(1)`) and `dequeued` ONCE (`O(1)`) -> total `Theta(N)` Time!",
      "`Theta(N log N)`",
      "`Theta(N^2)`",
      "`Theta(h)`"
    ],
    answer: "Every node is `enqueued` ONCE (`O(1)`) and `dequeued` ONCE (`O(1)`) -> total `Theta(N)` Time!",
    explanation: "Even with an inner `for (i=0; i<levelSize; i++)` loop for line breaks, every node enters/leaves the queue once -> `Theta(N)`!"
  },
  {
    id: 24,
    question: "Calculate **Lowest Common Ancestor (LCA)** in a Balanced AVL/BST vs a General Binary Tree (`N` nodes):",
    options: [
      "Balanced BST/AVL: single top-down split path `O(h) = O(log N)` Time, `O(1)` iterative Space; General Binary Tree: postorder `O(N)` Time, `O(h)` Stack Space!",
      "Both `O(N)`",
      "Both `O(log N)`",
      "General tree is `O(N^2)`"
    ],
    answer: "Balanced BST/AVL: single top-down split path `O(h) = O(log N)` Time, `O(1)` iterative Space; General Binary Tree: postorder `O(N)` Time, `O(h)` Stack Space!",
    explanation: "BST ordering eliminates inspecting both branches, dropping `N` steps to `log N`."
  },
  {
    id: 25,
    question: "What is the complexity of **Trie (Prefix Tree)** `insert(word)` and `search(word)` for a word of length `L` across `W` stored words?",
    options: [
      "`Theta(L)` Time (independent of how many total words `W` are stored in the Trie!)",
      "`Theta(W * L)`",
      "`Theta(W log W)`",
      "`Theta(L^2)`"
    ],
    answer: "`Theta(L)` Time (independent of how many total words `W` are stored in the Trie!)",
    explanation: "Walking `L` character edges finishes in `L` steps whether the dictionary holds 10 words or 10 million words!"
  },
  {
    id: 26,
    question: "Compare **Segment Tree** Build, Range Query `[L..R]`, and Point Update on `N` items:",
    options: [
      "Build: `Theta(N)` (`2N - 1` nodes); Range Query: `O(log N)` (`<= 4` nodes visited per level); Point Update: `O(log N)` (1 root-to-leaf path!)",
      "Build: `O(N^2)`",
      "Query: `O(N)`",
      "Update: `O(N log N)`"
    ],
    answer: "Build: `Theta(N)` (`2N - 1` nodes); Range Query: `O(log N)` (`<= 4` nodes visited per level); Point Update: `O(log N)` (1 root-to-leaf path!)",
    explanation: "Each query branches at most twice across `log2(N)` levels without recursing fully into overlapping blocks."
  },
  {
    id: 27,
    question: "Calculate **Two-Pointer Merge** of two sorted arrays of sizes `N` and `M` (`while (i<N && j<M) ...`):",
    options: [
      "Every iteration advances either `i` or `j` by `+1` up to `N + M` total outputs -> `Theta(N + M)` Time!",
      "`Theta(N * M)`",
      "`Theta((N + M) log(N + M))`",
      "`Theta(min(N, M))`"
    ],
    answer: "Every iteration advances either `i` or `j` by `+1` up to `N + M` total outputs -> `Theta(N + M)` Time!",
    explanation: "Potential `i + j` strictly increases from `0` to `N + M`, bounding iterations linearly."
  },
  {
    id: 28,
    question: "What is the complexity of **Cycle Sort / Missing Number in `[0..N]`** via `sum = N*(N+1)/2 - sum(arr)`?",
    options: [
      "`Theta(N)` Time (single array pass) and `Theta(1)` Auxiliary Space (uses 3 scalar variables!)",
      "`Theta(N log N)`",
      "`Theta(1)` Time",
      "`Theta(N)` Space"
    ],
    answer: "`Theta(N)` Time (single array pass) and `Theta(1)` Auxiliary Space (uses 3 scalar variables!)",
    explanation: "Reading `N` inputs forces `Omega(N)` minimum Time, while mathematical summation eliminates extra arrays (`O(1)` Space)."
  },
  {
    id: 29,
    question: "Why does **Selection Sort** perform ONLY `O(N)` swaps (`<= N - 1` writes!) even though its comparison complexity is `Theta(N^2)`?",
    options: [
      "The inner loop ONLY searches for `minIdx` (`N(N-1)/2` comparisons); the actual `swap` executes ONLY ONCE per outer pass outside the inner loop (`<= N - 1` swaps)!",
      "It performs `O(N^2)` swaps like Bubble Sort",
      "It performs `0` comparisons",
      "Its best case is `O(N)`"
    ],
    answer: "The inner loop ONLY searches for `minIdx` (`N(N-1)/2` comparisons); the actual `swap` executes ONLY ONCE per outer pass outside the inner loop (`<= N - 1` swaps)!",
    explanation: "Separating comparison count `O(N^2)` from write/swap count `O(N)` is crucial when writes are expensive (Flash / EEPROM / huge structs)."
  },
  {
    id: 30,
    question: "When handed ANY unseen algorithm in an interview or exam, what complete step-by-step framework solves its Time Complexity reliably?",
    options: [
      "1) Identify inputs (`N, M, V, E, W`); 2) If iterative: check sequential `+`, nested `*`, Sigma summations `j<i`, or `k`-th step logs `i*=2`/`i=i*i`; 3) If recursive: write `T(n)` and unroll/use Master Theorem; 4) If DP: `States * Transition`; 5) State Best, Average, Worst & Auxiliary Space clearly!",
      "Just count `for` loops and guess",
      "Run `clock()` once on `N = 10`",
      "Assume everything is `O(N log N)`"
    ],
    answer: "1) Identify inputs (`N, M, V, E, W`); 2) If iterative: check sequential `+`, nested `*`, Sigma summations `j<i`, or `k`-th step logs `i*=2`/`i=i*i`; 3) If recursive: write `T(n)` and unroll/use Master Theorem; 4) If DP: `States * Transition`; 5) State Best, Average, Worst & Auxiliary Space clearly!",
    explanation: "You now possess a complete, universal step-by-step complexity solver for iterative, logarithmic, recursive, graph, string, and DP algorithms."
  }
];

export default questions;
