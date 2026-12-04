const questions = [
  {
    id: 1,
    question: "How do you translate `int f(int n) { if (n<=1) return 1; for(int i=0; i<n; i++) x++; return f(n-1); }` into its exact Recurrence Relation?",
    options: [
      "`T(n) = T(n - 1) + c*n` with base case `T(1) = 1` -> unrolling gives `n + (n - 1) + ... + 1 = Theta(n^2)`",
      "`T(n) = T(n - 1) + 1 -> Theta(n)`",
      "`T(n) = 2*T(n - 1) + n -> Theta(2^n)`",
      "`T(n) = T(n/2) + n -> Theta(n)`"
    ],
    answer: "`T(n) = T(n - 1) + c*n` with base case `T(1) = 1` -> unrolling gives `n + (n - 1) + ... + 1 = Theta(n^2)`",
    explanation: "Notice the `for` loop inside `f(n)` runs `n` times at EVERY recursive call before calling `f(n-1)`!"
  },
  {
    id: 2,
    question: "Follow the 4-Step Unrolling Method on `T(n) = T(n - 1) + 1`: what is the `k`-th expansion before base case `n - k = 1`?",
    options: [
      "`T(n) = T(n - k) + k` -> setting `n - k = 1` gives `k = n - 1` -> `T(n) = 1 + (n - 1) = Theta(n)`",
      "`T(n) = T(n - k) + 2^k`",
      "`T(n) = T(n / 2^k) + k`",
      "`T(n) = 2^k * T(n - k)`"
    ],
    answer: "`T(n) = T(n - k) + k` -> setting `n - k = 1` gives `k = n - 1` -> `T(n) = 1 + (n - 1) = Theta(n)`",
    explanation: "Each recursion peels 1 off `n` and adds `+1` unit cost, reaching base case after `n - 1` steps."
  },
  {
    id: 3,
    question: "Follow the 4-Step Unrolling Method on `T(n) = T(n/2) + 1` (Recursive Binary Search):",
    options: [
      "`T(n) = T(n / 2^k) + k` -> setting `n / 2^k = 1` gives `k = log2(n)` -> `T(n) = 1 + log2(n) = Theta(log n)`",
      "`T(n) = T(n - k) + k = Theta(n)`",
      "`T(n) = 2^k * T(n/2^k)`",
      "`Theta(n log n)`"
    ],
    answer: "`T(n) = T(n / 2^k) + k` -> setting `n / 2^k = 1` gives `k = log2(n)` -> `T(n) = 1 + log2(n) = Theta(log n)`",
    explanation: "Halving size each step cuts `n` to `1` in `log2(n)` unrolls."
  },
  {
    id: 4,
    question: "Unroll `T(n) = 2 * T(n - 1) + 1` (Tower of Hanoi) twice to reveal the pattern at step `k`:",
    options: [
      "Step 1: `2T(n-1)+1`; Step 2: `4T(n-2) + 2 + 1`; Step `k`: `2^k * T(n - k) + (2^k - 1)` -> at `k = n - 1`, `Theta(2^n)`!",
      "`T(n) = T(n - k) + k = Theta(n)`",
      "`T(n) = 2^k * T(n / 2^k) = Theta(n)`",
      "`Theta(n^2)`"
    ],
    answer: "Step 1: `2T(n-1)+1`; Step 2: `4T(n-2) + 2 + 1`; Step `k`: `2^k * T(n - k) + (2^k - 1)` -> at `k = n - 1`, `Theta(2^n)`!",
    explanation: "Two subcalls of size `n - 1` double the active nodes on every one of the `n` tree levels -> `2^n`."
  },
  {
    id: 5,
    question: "Compare `T(n) = 2*T(n/2) + 1` vs `T(n) = 2*T(n/2) + n` carefully!",
    options: [
      "With `+ 1` work per node: `1 + 2 + 4 + ... + n = 2n - 1 = Theta(n)`! With `+ n` merge work per level: `n + n + ... (log2 n times) = Theta(n log n)`!",
      "Both equal `Theta(n log n)`",
      "Both equal `Theta(n)`",
      "First is `Theta(2^n)`"
    ],
    answer: "With `+ 1` work per node: `1 + 2 + 4 + ... + n = 2n - 1 = Theta(n)`! With `+ n` merge work per level: `n + n + ... (log2 n times) = Theta(n log n)`!",
    explanation: "Checking level sums (`1+2+4+...+n` vs `n+n+...+n`) prevents the #1 confusion between `O(n)` tree traversals and `O(n log n)` divide-and-conquer sorts!"
  },
  {
    id: 6,
    question: "What recurrence corresponds to `void fun(int n) { if (n <= 1) return; fun(n/2); fun(n/2); }` + NO loop vs + an `O(n)` loop?",
    options: [
      "Without loop: `T(n) = 2T(n/2) + O(1) = Theta(n)`; With `O(n)` loop: `T(n) = 2T(n/2) + O(n) = Theta(n log n)`",
      "Without loop: `Theta(log n)`",
      "With loop: `Theta(n^2)`",
      "Both `Theta(2^n)`"
    ],
    answer: "Without loop: `T(n) = 2T(n/2) + O(1) = Theta(n)`; With `O(n)` loop: `T(n) = 2T(n/2) + O(n) = Theta(n log n)`",
    explanation: "Tree traversal visits every node once (`O(n)`), whereas Merge Sort merges `n` keys at every tree depth (`O(n log n)`)."
  },
  {
    id: 7,
    question: "Why does `int fib(int n) { if (n<=1) return n; return fib(n-1) + fib(n-2); }` give `Theta(phi^n)` (~`1.618^n`) instead of `Theta(2^n)` tightly?",
    options: [
      "Because the `fib(n-2)` branch shrinks twice as fast as `fib(n-1)`, making the recursion tree asymmetric; characteristic root `r^2 = r + 1` gives exact tight base `phi = (1 + sqrt(5)) / 2 ≈ 1.618 < 2`!",
      "Because `fib` only makes 1 recursive call",
      "It actually IS `Theta(2^n)` tightly",
      "`fib` is `Theta(n^2)`"
    ],
    answer: "Because the `fib(n-2)` branch shrinks twice as fast as `fib(n-1)`, making the recursion tree asymmetric; characteristic root `r^2 = r + 1` gives exact tight base `phi = (1 + sqrt(5)) / 2 ≈ 1.618 < 2`!",
    explanation: "Using `2^n` is a valid upper bound `O(2^n)`, while golden ratio `Theta(1.618^n)` is its tight `Big-Theta` bound!"
  },
  {
    id: 8,
    question: "How does Memoization (`if (memo[n] != -1) return memo[n];`) change `fib(n)`'s recurrence tree?",
    options: [
      "Every state `0..n` computes its body AT MOST ONCE (`n + 1` active expansions total, repeated lookups hit `O(1)` cache) -> drops `Theta(1.618^n)` down to `Theta(n)`!",
      "Drops to `Theta(log n)`",
      "Drops to `Theta(n log n)`",
      "Stays `Theta(2^n)`"
    ],
    answer: "Every state `0..n` computes its body AT MOST ONCE (`n + 1` active expansions total, repeated lookups hit `O(1)` cache) -> drops `Theta(1.618^n)` down to `Theta(n)`!",
    explanation: "Instead of unrolling duplicate subtrees, count unique states `S` times `O(transition per state)`!"
  },
  {
    id: 9,
    question: "Solve `T(n) = T(n/3) + O(1)` (Ternary Search on sorted array) step by step:",
    options: [
      "`n / 3^k = 1 -> k = log3(n) = Theta(log n)` (same asymptotic class as Binary Search!)",
      "`Theta(n/3) = Theta(n)`",
      "`Theta(3^n)`",
      "`Theta(n log n)`"
    ],
    answer: "`n / 3^k = 1 -> k = log3(n) = Theta(log n)` (same asymptotic class as Binary Search!)",
    explanation: "Wait: Ternary Search actually makes 2 comparisons per iteration (`2 * log3(n)` vs `1 * log2(n)` in Binary Search -> slightly MORE comparisons despite fewer iterations!)."
  },
  {
    id: 10,
    question: "Solve `T(n) = T(n - 5) + O(1)`:",
    options: [
      "`n - 5*k = 1 -> k = (n - 1) / 5 = Theta(n)`",
      "`Theta(log n)`",
      "`Theta(n^5)`",
      "`Theta(5^n)`"
    ],
    answer: "`n - 5*k = 1 -> k = (n - 1) / 5 = Theta(n)`",
    explanation: "Subtracting any constant `5` yields `n/5` depth -> linear `Theta(n)`."
  },
  {
    id: 11,
    question: "What recurrence describes a Binary Tree `height(node)` or `countNodes(node)` function (`return 1 + max(height(left), height(right))`)?",
    options: [
      "General tree with `n_L` left nodes and `n_R = n - 1 - n_L` right nodes: `T(n) = T(n_L) + T(n - 1 - n_L) + 1` -> ALWAYS `Theta(n)` (visits every node once regardless of balance!)",
      "`Theta(log n)`",
      "`Theta(n log n)`",
      "`Theta(n^2)`"
    ],
    answer: "General tree with `n_L` left nodes and `n_R = n - 1 - n_L` right nodes: `T(n) = T(n_L) + T(n - 1 - n_L) + 1` -> ALWAYS `Theta(n)` (visits every node once regardless of balance!)",
    explanation: "Every single tree node enters the function once -> exact `Theta(n)` time (while call-stack space varies between `O(log n)` and `O(n)`)."
  },
  {
    id: 12,
    question: "What recurrence describes QuickSort's **Worst Case** (always picking min/max element so partition splits `0` and `n - 1` elements)?",
    options: [
      "`T(n) = T(n - 1) + O(n) -> n + (n-1) + ... + 1 = Theta(n^2)`",
      "`T(n) = 2T(n/2) + n = Theta(n log n)`",
      "`T(n) = T(n-1) + 1 = Theta(n)`",
      "`Theta(2^n)`"
    ],
    answer: "`T(n) = T(n - 1) + O(n) -> n + (n-1) + ... + 1 = Theta(n^2)`",
    explanation: "Partitioning still inspects `n` elements at every level of an `n`-deep chain."
  },
  {
    id: 13,
    question: "Solve `T(n) = 3 * T(n / 3) + O(n)` (3-way Merge Sort) using Recursion Tree:",
    options: [
      "Height = `log3(n)`. Work at EVERY level = `3 * (n/3) = n`! Total = `n * log3(n) = Theta(n log n)`",
      "`Theta(n^3)`",
      "`Theta(n^2)`",
      "`Theta(n)`"
    ],
    answer: "Height = `log3(n)`. Work at EVERY level = `3 * (n/3) = n`! Total = `n * log3(n) = Theta(n log n)`",
    explanation: "Splitting into `k` equal chunks with `O(n)` combine per level always produces `n * log_k(n) = Theta(n log n)`."
  },
  {
    id: 14,
    question: "Solve `T(n) = 4 * T(n / 2) + O(n)`: compare Leaf Work vs Root Work using Master Theorem / Recursion Tree!",
    options: [
      "Level `k` has `4^k` nodes each doing `n / 2^k` work = `n * 2^k` (DOUBLING every level!). Bottom leaves (`k = log2 n`) have `4^(log2 n) = n^2` nodes -> `Theta(n^2)`!",
      "`Theta(n log n)`",
      "`Theta(n^2 log n)`",
      "`Theta(n)`"
    ],
    answer: "Level `k` has `4^k` nodes each doing `n / 2^k` work = `n * 2^k` (DOUBLING every level!). Bottom leaves (`k = log2 n`) have `4^(log2 n) = n^2` nodes -> `Theta(n^2)`!",
    explanation: "When level sums double downward (`n -> 2n -> 4n -> ... -> n^2`), the final leaf level holds over half of total work!"
  },
  {
    id: 15,
    question: "What happens in `int fastPow(int a, int b) { if (b==0) return 1; int h = fastPow(a, b/2); return (b%2==0) ? h*h : a*h*h; }` vs calling `fastPow(a, b/2) * fastPow(a, b/2)` TWICE?!",
    options: [
      "Caching `h = fastPow(a, b/2)` executes `T(b) = T(b/2) + 1 = Theta(log b)`! Calling `fastPow(a, b/2)` TWICE makes `T(b) = 2T(b/2) + 1 = Theta(b)` (destroying the speedup completely!)",
      "Calling twice is still `Theta(log b)`",
      "Caching `h` is `Theta(b)`",
      "Both are `Theta(2^b)`"
    ],
    answer: "Caching `h = fastPow(a, b/2)` executes `T(b) = T(b/2) + 1 = Theta(log b)`! Calling `fastPow(a, b/2)` TWICE makes `T(b) = 2T(b/2) + 1 = Theta(b)` (destroying the speedup completely!)",
    explanation: "Classic novice bug: repeating `f(b/2) * f(b/2)` instead of `h * h` turns `O(log b)` Binary Exponentiation back into linear `O(b)`!"
  },
  {
    id: 16,
    question: "Solve `T(n) = T(sqrt(n)) + 1` by substituting `n = 2^m`:",
    options: [
      "`S(m) = S(m/2) + 1 -> S(m) = Theta(log m) = Theta(log log n)`",
      "`Theta(sqrt(n))`",
      "`Theta(log n)`",
      "`Theta(n)`"
    ],
    answer: "`S(m) = S(m/2) + 1 -> S(m) = Theta(log m) = Theta(log log n)`",
    explanation: "`sqrt(2^m) = 2^(m/2)`, converting root-shrinking directly into halving `m`!"
  },
  {
    id: 17,
    question: "What recurrence matches a `for (i = 0; i < n; i++)` loop INSIDE recursion `f(n-1)` PLUS another `f(n-1)` (`T(n) = 2*T(n - 1) + n`)?",
    options: [
      "`T(n) = Theta(2^n)` (`2^n` leaf explosion dominates linear work per node, since `sum_{k=0..n} k / 2^k` converges to constant `2`!)",
      "`Theta(n * 2^n)`",
      "`Theta(n^2)`",
      "`Theta(n)`"
    ],
    answer: "`T(n) = Theta(2^n)` (`2^n` leaf explosion dominates linear work per node, since `sum_{k=0..n} k / 2^k` converges to constant `2`!)",
    explanation: "Note the difference: `O(n)` at every leaf (`2^n` leaves) costs `n * 2^n`, whereas `O(n)` ONLY at root tapering down (`n`, `n-1`, ..., `1`) costs `Theta(2^n)`!"
  },
  {
    id: 18,
    question: "In Recursion Tree analysis, what does the height of the tree represent vs the number of leaves?",
    options: [
      "Height (`max depth`) gives Call-Stack Auxiliary Space `O(height)` (and recursion depth); Total work summed across all nodes/leaves gives Time Complexity `T(n)`!",
      "Height ALWAYS equals Time Complexity",
      "Leaves equal Space Complexity",
      "Height is always `n`"
    ],
    answer: "Height (`max depth`) gives Call-Stack Auxiliary Space `O(height)` (and recursion depth); Total work summed across all nodes/leaves gives Time Complexity `T(n)`!",
    explanation: "Notice why naive Fibonacci takes `O(1.618^n)` Time (total nodes) yet ONLY `O(n)` Auxiliary Space (tree height = `n`)!"
  },
  {
    id: 19,
    question: "Solve `T(n) = T(n - 1) + log2(n)` (unrolling gives `log 1 + log 2 + ... + log n`!):",
    options: [
      "`sum_{i=1..n} log(i) = log(n!) = Theta(n log n)`",
      "`Theta(log n)`",
      "`Theta(n)`",
      "`Theta((log n)^2)`"
    ],
    answer: "`sum_{i=1..n} log(i) = log(n!) = Theta(n log n)`",
    explanation: "Inserting `n` items one by one into a Heap or AVL Tree satisfies `T(n) = T(n - 1) + log n = Theta(n log n)`!"
  },
  {
    id: 20,
    question: "Solve `T(n) = T(n / 2) + log2(n)` (dividing size by 2 while paying `log n` work per depth):",
    options: [
      "`log(n) + (log n - 1) + (log n - 2) + ... + 1 = Theta((log n)^2)`",
      "`Theta(log n)`",
      "`Theta(n log n)`",
      "`Theta(n)`"
    ],
    answer: "`log(n) + (log n - 1) + (log n - 2) + ... + 1 = Theta((log n)^2)`",
    explanation: "Arithmetic sum of `L = log2(n)` terms yields `L(L+1)/2 = Theta((log n)^2)` (seen in Binary Search inside Segment Tree / Centroid Decomposition queries!)."
  },
  {
    id: 21,
    question: "What recurrence arises when a divide-and-conquer algorithm scans `O(n^2)` work per merge: `T(n) = 2*T(n/2) + n^2`?",
    options: [
      "Level 0: `n^2`, Level 1: `2*(n/2)^2 = n^2/2`, Level 2: `n^2/4` -> decays geometrically to `<= 2*n^2 = Theta(n^2)`! (Master Case 3)",
      "`Theta(n^2 log n)`",
      "`Theta(n^3)`",
      "`Theta(n)`"
    ],
    answer: "Level 0: `n^2`, Level 1: `2*(n/2)^2 = n^2/2`, Level 2: `n^2/4` -> decays geometrically to `<= 2*n^2 = Theta(n^2)`! (Master Case 3)",
    explanation: "Root work `n^2` shrinks geometrically by `1/2` every deeper level, keeping total cost `<= 2n^2`."
  },
  {
    id: 22,
    question: "Wait — what if it makes FOUR half-size calls: `T(n) = 4*T(n/2) + n^2`?",
    options: [
      "Level 0: `n^2`, Level 1: `4*(n/2)^2 = n^2` (DOES NOT DECAY!), Level `k`: `n^2` across `log2(n)` levels -> `Theta(n^2 log n)`! (Master Case 2)",
      "`Theta(n^2)`",
      "`Theta(n^4)`",
      "`Theta(n^3)`"
    ],
    answer: "Level 0: `n^2`, Level 1: `4*(n/2)^2 = n^2` (DOES NOT DECAY!), Level `k`: `n^2` across `log2(n)` levels -> `Theta(n^2 log n)`! (Master Case 2)",
    explanation: "Comparing `2*T(n/2) + n^2` (`Theta(n^2)`) vs `4*T(n/2) + n^2` (`Theta(n^2 log n)`) vs `8*T(n/2) + n^2` (`Theta(n^3)`) showcases all 3 Master Theorem behaviors visually!"
  },
  {
    id: 23,
    question: "And complete the trio: what is `T(n) = 8*T(n/2) + n^2` (classic recursive Matrix Multiplication before Strassen!)?",
    options: [
      "Leaves `n^(log2 8) = n^3` strictly outgrow `n^2` -> `Theta(n^3)`! (Master Case 1)",
      "`Theta(n^2 log n)`",
      "`Theta(n^2)`",
      "`Theta(n^4)`"
    ],
    answer: "Leaves `n^(log2 8) = n^3` strictly outgrow `n^2` -> `Theta(n^3)`! (Master Case 1)",
    explanation: "8 submatrix products -> `n^3`; Strassen cuts `8 -> 7` -> `n^(log2 7) ≈ n^2.807`."
  },
  {
    id: 24,
    question: "How do you calculate the complexity of `void f(int n) { if (n <= 0) return; f(n - 1); for (i=0; i<n; i++) op(); f(n - 1); }`?",
    options: [
      "Two `n-1` calls + `O(n)` loop = `T(n) = 2*T(n-1) + n` -> `Theta(2^n)` (even though one loop sits BETWEEN the two calls!)",
      "`Theta(n * 2^n)`",
      "`Theta(n^2)`",
      "`Theta(n)`"
    ],
    answer: "Two `n-1` calls + `O(n)` loop = `T(n) = 2*T(n-1) + n` -> `Theta(2^n)` (even though one loop sits BETWEEN the two calls!)",
    explanation: "Statement position (before, between, or after recursive calls) does NOT change total recurrence equation `2T(n-1) + n`!"
  },
  {
    id: 25,
    question: "What recurrence arises in Printing All Permutations of size `n` (`for (i = idx; i < n; i++) { swap(); permute(idx + 1, n); swap(); }`)?",
    options: [
      "`T(n) = n * T(n - 1) + O(n)` (with `O(n)` work at leaves) -> `Theta(n * n!)`!",
      "`Theta(2^n)`",
      "`Theta(n^n)`",
      "`Theta(n^2)`"
    ],
    answer: "`T(n) = n * T(n - 1) + O(n)` (with `O(n)` work at leaves) -> `Theta(n * n!)`!",
    explanation: "Variable branching factor `n, n-1, n-2, ..., 1` multiplies cleanly into `n!` leaves."
  },
  {
    id: 26,
    question: "Solve `T(n) = T(n / 2) + O(1)` PLUS an outer `for (k = 0; k < n; k++)` calling that recursive function `n` times:",
    options: [
      "Outer `n` × recursive `Theta(log n)` = `Theta(n log n)`",
      "`Theta(n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "Outer `n` × recursive `Theta(log n)` = `Theta(n log n)`",
    explanation: "Solve the recursive function's complexity FIRST, then treat its single-line call inside an outer loop using its derived `T(n)`!"
  },
  {
    id: 27,
    question: "What happens if a recursive function lacks or forgets its base case (`if (n <= 0)`) in C?",
    options: [
      "Infinite recursion until OS Call Stack exhausts and crashes with Stack Overflow (`SIGSEGV`) — mathematical asymptotic complexity does not terminate!",
      "GCC stops after 1,000 frames automatically",
      "Time Complexity becomes `O(1)`",
      "Returns `0` safely"
    ],
    answer: "Infinite recursion until OS Call Stack exhausts and crashes with Stack Overflow (`SIGSEGV`) — mathematical asymptotic complexity does not terminate!",
    explanation: "Every recurrence needs BOTH a reducing step toward the base case AND an explicit base case check."
  },
  {
    id: 28,
    question: "In Karatsuba's algorithm (`T(n) = 3*T(n/2) + n`) vs Schoolbook (`4*T(n/2) + n`), how did removing JUST ONE recursive call out of 4 change Time Complexity?",
    options: [
      "`4T(n/2) + n = Theta(n^2)` dropped to `3T(n/2) + n = Theta(n^(log2 3)) ≈ Theta(n^1.585)` — changing the polynomial exponent itself!",
      "Both stayed `Theta(n^2)`",
      "`3T(n/2)` became `Theta(n log n)`",
      "It became `Theta(n^3)`"
    ],
    answer: "`4T(n/2) + n = Theta(n^2)` dropped to `3T(n/2) + n = Theta(n^(log2 3)) ≈ Theta(n^1.585)` — changing the polynomial exponent itself!",
    explanation: "In divide-and-conquer, reducing recursive subcalls `a` shrinks the leaf exponent `log_b(a)` directly."
  },
  {
    id: 29,
    question: "What is `T(n) = T(n - 1) + 1 / n` (or `T(n) = T(n - 1) + sqrt(n)`)?",
    options: [
      "`T(n-1) + 1/n = H_n = Theta(log n)`; `T(n-1) + sqrt(n) = sum_{1..n} sqrt(i) = Theta(n^(3/2))`!",
      "Both are `Theta(n)`",
      "Both are `Theta(n^2)`",
      "`T(n-1) + sqrt(n) = Theta(sqrt(n))`"
    ],
    answer: "`T(n-1) + 1/n = H_n = Theta(log n)`; `T(n-1) + sqrt(n) = sum_{1..n} sqrt(i) = Theta(n^(3/2))`!",
    explanation: "Unrolling `T(n - 1) + f(n)` ALWAYS equals `sum_{i=1..n} f(i)`!"
  },
  {
    id: 30,
    question: "Summarize the golden checklist for solving ANY recursive algorithm's Time Complexity:",
    options: [
      "1) Write `T(n)` = sum of recursive subcalls + local `f(n)`; 2) If `n/b`, check Master Theorem or Recursion Tree level sum vs leaf count; 3) If `n - c`, unroll into `sum f(i)` (1 branch) or `a^(n/c)` exponential tree (>=2 branches)!",
      "Always guess `O(log n)` for division and `O(n)` for subtraction",
      "Ignore `f(n)` non-recursive loops",
      "Only count base cases"
    ],
    answer: "1) Write `T(n)` = sum of recursive subcalls + local `f(n)`; 2) If `n/b`, check Master Theorem or Recursion Tree level sum vs leaf count; 3) If `n - c`, unroll into `sum f(i)` (1 branch) or `a^(n/c)` exponential tree (>=2 branches)!",
    explanation: "Mastering this 3-part rule cleanly solves every recursive recurrence in interviews, exams, and systems design."
  }
];

export default questions;
