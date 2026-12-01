const questions = [
  {
    id: 1,
    question: "Why is `arr[999999]` O(1) Constant Time in C even if the array holds 100 million integers?",
    options: [
      "CPU computes `base_address + index * sizeof(int)` in a single arithmetic step regardless of index size",
      "Because C caches every array in a hash table",
      "Because `arr` is sorted automatically",
      "Because `arr` is linked via pointers"
    ],
    answer: "CPU computes `base_address + index * sizeof(int)` in a single arithmetic step regardless of index size",
    explanation: "Contiguous RAM addressing computes target address in O(1) without traversing elements 0..i-1 (unlike a Linked List!)."
  },
  {
    id: 2,
    question: "If N = 1,000,000,000 (1 billion), approximately how many steps do O(1), O(log log N), O(log2 N), and O(sqrt(N)) perform respectively?",
    options: [
      "O(1): 1 | O(log log N): ~5 | O(log2 N): ~30 | O(sqrt(N)): ~31,623",
      "O(1): 1 | O(log log N): 30 | O(log2 N): 1000 | O(sqrt(N)): 500,000",
      "All take ~30 steps",
      "O(sqrt(N)) takes 500,000,000 steps"
    ],
    answer: "O(1): 1 | O(log log N): ~5 | O(log2 N): ~30 | O(sqrt(N)): ~31,623",
    explanation: "`log2(10^9) ≈ 29.9`, `log2(29.9) ≈ 4.9`, and `sqrt(10^9) ≈ 31,622.8`."
  },
  {
    id: 3,
    question: "Which famous data structure operation runs in O(alpha(N)) Inverse Ackermann amortized time?",
    options: [
      "Disjoint Set Union (`find` / `union`) with both Union by Rank/Size AND Path Compression",
      "Merge Sort merging",
      "AVL Tree balancing",
      "Trie prefix search"
    ],
    answer: "Disjoint Set Union (`find` / `union`) with both Union by Rank/Size AND Path Compression",
    explanation: "Tarjan proved combining path compression with union by rank bounds sequence work tightly by `O(M * alpha(N))` where `alpha(N) <= 5`."
  },
  {
    id: 4,
    question: "What happens if you use Union by Rank WITHOUT Path Compression in Disjoint Set Union?",
    options: [
      "Complexity changes from O(alpha(N)) to O(log N) worst-case per `find`",
      "Complexity drops to O(1)",
      "Complexity rises to O(N^2)",
      "DSU breaks correctness"
    ],
    answer: "Complexity changes from O(alpha(N)) to O(log N) worst-case per `find`",
    explanation: "Union by Rank keeps tree height <= log2(N) without compression, while adding Path Compression flattens trees down to O(alpha(N))."
  },
  {
    id: 5,
    question: "Under what condition does Interpolation Search achieve O(log log N) average time instead of O(log N), and what is its Worst Case?",
    options: [
      "Average O(log log N) when sorted keys are UNIFORMLY distributed; Worst Case degrades to O(N) on exponentially skewed keys (`1, 2, 4, 8, ...`)",
      "Guaranteed O(log log N) on ANY sorted array",
      "Worst Case is O(log N)",
      "Average Case is O(sqrt(N))"
    ],
    answer: "Average O(log log N) when sorted keys are UNIFORMLY distributed; Worst Case degrades to O(N) on exponentially skewed keys (`1, 2, 4, 8, ...`)",
    explanation: "Interpolation Search estimates probe position linearly like opening a phonebook near 'S' for 'Smith'; skewed gaps fool the formula step by step."
  },
  {
    id: 6,
    question: "Which C loop condition naturally yields O(sqrt(N)) complexity cleanly without `INT_MAX` overflow?",
    options: [
      "`for (long long d = 2; d <= n / d; d++)` (or `d * d <= n` using 64-bit `long long`)",
      "`for (int d = 2; d < n / 2; d++)`",
      "`for (int d = 2; d < n; d *= 2)`",
      "`for (int d = 0; d < n; d += 2)`"
    ],
    answer: "`for (long long d = 2; d <= n / d; d++)` (or `d * d <= n` using 64-bit `long long`)",
    explanation: "Notice `d < n / 2` is STILL `O(N)` linear (constant factor 1/2 drops!), whereas `d <= sqrt(n)` stops after `sqrt(n)` steps."
  },
  {
    id: 7,
    question: "Why does checking divisors only up to `sqrt(N)` suffice to test whether integer `N` is prime?",
    options: [
      "If `N = a * b` has a non-trivial factor pair, at least ONE of `a` or `b` MUST be `<= sqrt(N)` (otherwise `a * b > sqrt(N) * sqrt(N) = N`!)",
      "All prime numbers are smaller than `sqrt(N)`",
      "Because even numbers > 2 are ignored",
      "Only factors <= 10 exist"
    ],
    answer: "If `N = a * b` has a non-trivial factor pair, at least ONE of `a` or `b` MUST be `<= sqrt(N)` (otherwise `a * b > sqrt(N) * sqrt(N) = N`!)",
    explanation: "Every composite number splits into paired divisors mirroring around `sqrt(N)`, eliminating the need to scan `sqrt(N)+1 .. N-1`."
  },
  {
    id: 8,
    question: "What is the optimal jump block size `m` in Jump Search on a sorted array of N elements, and why?",
    options: [
      "`m = sqrt(N)`, giving `N/m` jumps + at most `m` linear checks = `N/sqrt(N) + sqrt(N) = 2 * sqrt(N) = O(sqrt(N))`",
      "`m = 2`, giving O(log N)",
      "`m = N / 2`, giving O(1)",
      "`m = log2(N)`, giving O(N)"
    ],
    answer: "`m = sqrt(N)`, giving `N/m` jumps + at most `m` linear checks = `N/sqrt(N) + sqrt(N) = 2 * sqrt(N) = O(sqrt(N))`",
    explanation: "Minimizing `f(m) = N/m + m` via calculus (`d/dm = 0`) solves `m^2 = N -> m = sqrt(N)`."
  },
  {
    id: 9,
    question: "How does Binary Exponentiation compute `a^b mod M` in O(log b) time instead of O(b)?",
    options: [
      "It squares the base (`a = a * a % M`) and halves the exponent (`b >>= 1`) each loop, multiplying into result whenever `(b & 1)` is set",
      "It loops `b` times multiplying `a`",
      "It builds a `b`-sized array",
      "It calls `pow()` in O(1)"
    ],
    answer: "It squares the base (`a = a * a % M`) and halves the exponent (`b >>= 1`) each loop, multiplying into result whenever `(b & 1)` is set",
    explanation: "Computing `2^(10^18) mod 10^9+7` finishes in just ~60 multiplications instead of `10^18`!"
  },
  {
    id: 10,
    question: "How does Computing the N-th Fibonacci number via `2x2` Matrix Exponentiation achieve O(log N) Time and O(1) Space?",
    options: [
      "Squaring the transition matrix `[[1,1],[1,0]]` using Binary Exponentiation halves `N` at every step -> `O(8 * log N) = O(log N)`",
      "Memoizing `dp[N]` in an array",
      "Using naive double recursion",
      "Using `N` nested loops"
    ],
    answer: "Squaring the transition matrix `[[1,1],[1,0]]` using Binary Exponentiation halves `N` at every step -> `O(8 * log N) = O(log N)`",
    explanation: "A `2x2` matrix multiply is fixed at 8 ops (`O(1)`), so `log2(N)` matrix squarings compute `F(10^18) mod M` almost instantly!"
  },
  {
    id: 11,
    question: "In Sqrt Decomposition on an array of size N, how fast are Range Sum Queries and Point Updates?",
    options: [
      "Point update: `O(1)` (`block[idx/B] += diff`), Range Query: `O(sqrt(N))` (partial edge blocks + whole middle blocks)",
      "Range Query: `O(N^2)`",
      "Point Update: `O(N)`",
      "Both `O(1)`"
    ],
    answer: "Point update: `O(1)` (`block[idx/B] += diff`), Range Query: `O(sqrt(N))` (partial edge blocks + whole middle blocks)",
    explanation: "Grouping array elements into `sqrt(N)` buckets bridges `O(N)` naive scans and `O(log N)` Segment Trees with trivial C code."
  },
  {
    id: 12,
    question: "Evaluate `log2(log2(2^1024))` to understand why `O(log log N)` is nearly indistinguishable from constant.",
    options: [
      "`10` (because `log2(2^1024) = 1024`, and `log2(1024) = 10` — for a number > 10^308!)",
      "`1024`",
      "`512`",
      "`32`"
    ],
    answer: "`10` (because `log2(2^1024) = 1024`, and `log2(1024) = 10` — for a number > 10^308!)",
    explanation: "Even IEEE-754 `double` max overflow (`2^1024`) only needs 10 iterations of an `O(log log N)` algorithm!"
  },
  {
    id: 13,
    question: "In `for (int i = 1; i <= N; i *= 3)`, what is the Time Complexity and why?",
    options: [
      "O(log N) — specifically `log3(N) = log2(N) / log2(3)`, differing from base 2 ONLY by a constant factor!",
      "O(N / 3)",
      "O(sqrt(N))",
      "O(3^N)"
    ],
    answer: "O(log N) — specifically `log3(N) = log2(N) / log2(3)`, differing from base 2 ONLY by a constant factor!",
    explanation: "Whether dividing/multiplying by 2, 3, or 10, Big-O drops constant bases (`O(log N)`)."
  },
  {
    id: 14,
    question: "Which operation in a Balanced Binary Heap (`Priority Queue`) takes O(1) vs O(log N)?",
    options: [
      "`peekMin()` / `findMax()` takes `O(1)` (always at `heap[0]`), whereas `insert()` and `extractMin()` take `O(log N)`",
      "Both `peek` and `insert` are `O(1)`",
      "`extractMin()` is `O(1)` and `peek()` is `O(N)`",
      "`insert()` is `O(N log N)`"
    ],
    answer: "`peekMin()` / `findMax()` takes `O(1)` (always at `heap[0]`), whereas `insert()` and `extractMin()` take `O(log N)`",
    explanation: "The heap tree has height `floor(log2 N)`, so sifting up/down travels at most `log2 N` swaps while the extreme value always rests at root index 0."
  },
  {
    id: 15,
    question: "What is `O(log*(N))` (Iterated Logarithm) evaluated at `N = 65,536` (`2^16`)?",
    options: [
      "4 (since `65536 -> 16 -> 4 -> 2 -> 1`, four applications of `log2`)",
      "16",
      "8",
      "2"
    ],
    answer: "4 (since `65536 -> 16 -> 4 -> 2 -> 1`, four applications of `log2`)",
    explanation: "To force `log*(N)` up to 5 requires `N > 65,536`, up to `2^65536` (~20,000-digit integer!)."
  },
  {
    id: 16,
    question: "In Brian Kernighan's bit trick `while (n) { n &= (n - 1); count++; }`, what is its exact iteration count for integer N?",
    options: [
      "Exactly the number of set bits `popcount(N)` (Worst case `O(log N)` when all bits are 1; Best case `O(1)` for powers of 2!)",
      "Always `O(N)`",
      "Always `O(1)` for every N",
      "`O(sqrt(N))`"
    ],
    answer: "Exactly the number of set bits `popcount(N)` (Worst case `O(log N)` when all bits are 1; Best case `O(1)` for powers of 2!)",
    explanation: "`n & (n - 1)` strips the rightmost `1` bit every step, finishing in <= bit-width iterations."
  },
  {
    id: 17,
    question: "Why does searching an element in a Hash Table average `O(1)` yet NEVER drop below `Omega(1)`?",
    options: [
      "Hashing computes a bucket index once in fixed CPU instructions (Omega(1) minimum to read key), and with constant load factor `alpha < 1`, expected bucket chain length is `1 + alpha = O(1)`",
      "Hash tables run Binary Search inside buckets",
      "Hash tables compare all N keys",
      "Hash functions take `O(N)` on integers"
    ],
    answer: "Hashing computes a bucket index once in fixed CPU instructions (Omega(1) minimum to read key), and with constant load factor `alpha < 1`, expected bucket chain length is `1 + alpha = O(1)`",
    explanation: "Note: hashing a STRING key of length L takes `O(L)` time even in a hash table!"
  },
  {
    id: 18,
    question: "How does Euclidean GCD (`gcd(a, b) = gcd(b, a % b)`) achieve `O(log(min(a, b)))` time instead of `O(a - b)` subtraction loops?",
    options: [
      "Every 2 consecutive modulo steps shrink the numbers by AT LEAST half (`a % b < a / 2`!), bounding total steps by `2 * log2(min(a, b))` (worst case = Fibonacci pairs!)",
      "Modulo runs in hardware only for even numbers",
      "It divides by `sqrt(a)`",
      "Recursion skips `b = 0`"
    ],
    answer: "Every 2 consecutive modulo steps shrink the numbers by AT LEAST half (`a % b < a / 2`!), bounding total steps by `2 * log2(min(a, b))` (worst case = Fibonacci pairs!)",
    explanation: "Lame's Theorem shows even the worst input (consecutive Fibonacci numbers) finishes in `<= 5 * digits10(min(a,b))` steps."
  },
  {
    id: 19,
    question: "Why is `if (N % 2 == 0)` an `O(1)` operation while summing array elements 0..N-1 is `O(N)`?",
    options: [
      "Testing parity checks ONLY the lowest bit `(N & 1)` independently of N, whereas summing depends sequentially on all N elements",
      "Modulo 2 loops twice",
      "Array access takes O(N)",
      "Both are O(1)"
    ],
    answer: "Testing parity checks ONLY the lowest bit `(N & 1)` independently of N, whereas summing depends sequentially on all N elements",
    explanation: "Any fixed-width arithmetic/bitwise expression stays O(1)."
  },
  {
    id: 20,
    question: "Suppose you want to find ALL positive divisors of integer `N`. How fast can you collect them, and how many divisors can `N` have at most?",
    options: [
      "`O(sqrt(N))` time by pairing `d` and `N/d` for `d <= sqrt(N)`; the count of divisors is always `<= 2 * sqrt(N)` (actually `O(N^epsilon)`!)",
      "`O(log N)` time",
      "`O(N^2)` time",
      "Always 2 divisors"
    ],
    answer: "`O(sqrt(N))` time by pairing `d` and `N/d` for `d <= sqrt(N)`; the count of divisors is always `<= 2 * sqrt(N)` (actually `O(N^epsilon)`!)",
    explanation: "Even up to `10^9`, the max divisor count is only `1,344`!"
  },
  {
    id: 21,
    question: "In Van Emde Boas (vEB) trees storing integers in universe `[0 .. U-1]`, insert/delete/successor run in `O(log log U)`. Why?",
    options: [
      "The universe size U splits recursively into `sqrt(U)` clusters of size `sqrt(U)`: `T(U) = T(sqrt(U)) + O(1) => O(log log U)`!",
      "It hashes bits in O(1)",
      "It doubles U on every query",
      "It uses a linked list of primes"
    ],
    answer: "The universe size U splits recursively into `sqrt(U)` clusters of size `sqrt(U)`: `T(U) = T(sqrt(U)) + O(1) => O(log log U)`!",
    explanation: "Setting `U = 2^m`, `T(2^m) = T(2^(m/2)) + O(1)` cuts the bit-width `m` in half each recursion -> `O(log m) = O(log log U)`!"
  },
  {
    id: 22,
    question: "If a tree has N = 1,000,000 nodes and is strictly balanced (`AVL` or `Red-Black`), how many comparisons do lookup and insert require?",
    options: [
      "Roughly 20–29 comparisons (`O(log N)`), compared to up to 1,000,000 in a skewed linked-list BST (`O(N)`)",
      "~1,000 comparisons (`O(sqrt(N))`)",
      "Exact 1 comparison (`O(1)`)",
      "~20,000,000 comparisons (`O(N log N)`)"
    ],
    answer: "Roughly 20–29 comparisons (`O(log N)`), compared to up to 1,000,000 in a skewed linked-list BST (`O(N)`)",
    explanation: "`log2(10^6) ≈ 19.93`, and AVL height ceiling `1.44 * log2(N)` guarantees `< 29` comparisons!"
  },
  {
    id: 23,
    question: "Can Binary Search run in `O(log N)` on a Singly Linked List?",
    options: [
      "NO! Although you only make `O(log N)` key comparisons, walking pointer-by-pointer to reach `mid` costs `N/2 + N/4 + ... = O(N)` total time!",
      "Yes, `head[mid]` accesses nodes in O(1)",
      "Yes, Linked Lists support O(1) indexing",
      "Yes, in O(log log N)"
    ],
    answer: "NO! Although you only make `O(log N)` key comparisons, walking pointer-by-pointer to reach `mid` costs `N/2 + N/4 + ... = O(N)` total time!",
    explanation: "`O(log N)` Binary Search strictly requires `O(1)` random access (`arr[mid]`) or tree child pointers (`Skip List` / `BST`)."
  },
  {
    id: 24,
    question: "What is the complexity of swapping two integers `a` and `b` via a temporary variable `t` vs via `malloc` of a single node?",
    options: [
      "Both take `O(1)` constant time asymptotically (though register swap takes ~1 CPU cycle while `malloc` takes dozens/hundreds of cycles)",
      "`malloc` is O(N)",
      "Swapping takes O(log N)",
      "Using XOR swap is O(log N)"
    ],
    answer: "Both take `O(1)` constant time asymptotically (though register swap takes ~1 CPU cycle while `malloc` takes dozens/hundreds of cycles)",
    explanation: "Important engineering lesson: `O(1)` ignores huge real-world constant-factor gaps between L1 registers and heap allocators."
  },
  {
    id: 25,
    question: "What is the Time Complexity of finding the square root of integer `N` (`floor(sqrt(N))`) using Binary Search over `[1..N]` vs looping `d*d <= N`?",
    options: [
      "Binary Search finds `floor(sqrt(N))` in `O(log N)` steps (60 steps for `10^18`!), beating linear trial `O(sqrt(N))` (`10^9` steps!)",
      "Both take `O(sqrt(N))`",
      "Binary Search takes `O(N)`",
      "`d*d <= N` is faster than `O(log N)`"
    ],
    answer: "Binary Search finds `floor(sqrt(N))` in `O(log N)` steps (60 steps for `10^18`!), beating linear trial `O(sqrt(N))` (`10^9` steps!)",
    explanation: "Search Space Binary Search (`mid <= N / mid`) turns `O(sqrt(N))` into exponentially faster `O(log N)`!"
  },
  {
    id: 26,
    question: "In Newton-Raphson's square root iteration `x_{k+1} = (x_k + N / x_k) / 2`, convergence is quadratic (digits of accuracy double every step). Roughly how many iterations reach integer precision for 64-bit `N`?",
    options: [
      "Around `O(log log N)` (~6 to 8 iterations for 64-bit integers!)",
      "Around `O(sqrt(N))` iterations",
      "Around `O(N)` iterations",
      "Around `O(N^2)` iterations"
    ],
    answer: "Around `O(log log N)` (~6 to 8 iterations for 64-bit integers!)",
    explanation: "Quadratic convergence doubles significant bits per iteration, yielding `O(log log N)` steps."
  },
  {
    id: 27,
    question: "Why does Skip List search run in `O(log N)` expected time despite using linked nodes instead of an array?",
    options: [
      "Express lanes at upper probability layers skip `2^k` nodes per jump, mimicking a randomized balanced binary search tree path in `O(log N)` hops",
      "Skip Lists store an index array separately",
      "Skip Lists are O(1)",
      "Skip Lists run Binary Search backwards"
    ],
    answer: "Express lanes at upper probability layers skip `2^k` nodes per jump, mimicking a randomized balanced binary search tree path in `O(log N)` hops",
    explanation: "Adding sparse forward express pointers restores logarithmic navigation to linked lists."
  },
  {
    id: 28,
    question: "Which sublinear operation runs on a Sorted Array in `O(1)` time without Binary Search?",
    options: [
      "Finding Minimum (`arr[0]`), Maximum (`arr[n-1]`), or Median (`arr[n/2]`)!",
      "Counting distinct elements",
      "Finding frequency of an arbitrary key `x`",
      "Merging two sorted arrays"
    ],
    answer: "Finding Minimum (`arr[0]`), Maximum (`arr[n-1]`), or Median (`arr[n/2]`)!",
    explanation: "Because elements are already ordered in contiguous RAM, positional queries take O(1), whereas frequency counting (`upper_bound - lower_bound`) takes O(log N)."
  },
  {
    id: 29,
    question: "If `N` doubles from `10^6` to `2 * 10^6`, how much work increases for `O(1)`, `O(log N)`, and `O(sqrt(N))`?",
    options: [
      "`O(1)`: +0 | `O(log N)`: +1 step | `O(sqrt(N))`: multiplies by ~1.414 (`sqrt(2)`)",
      "All three double",
      "`O(log N)` doubles",
      "`O(sqrt(N))` quadruples"
    ],
    answer: "`O(1)`: +0 | `O(log N)`: +1 step | `O(sqrt(N))`: multiplies by ~1.414 (`sqrt(2)`)",
    explanation: "Knowing exact scaling factors under `N -> 2N` lets you predict bottlenecks from profiler traces."
  },
  {
    id: 30,
    question: "When should you pick an `O(sqrt(N))` algorithm over an `O(log N)` one in practice?",
    options: [
      "Either when no `O(log N)` reduction exists (like exact divisor factorization / trial division), or when Sqrt Decomposition solves non-associative offline Mo queries cleanly with tiny constants",
      "Whenever `N = 10^18` and `O(log N)` is slower",
      "Always, because `sqrt(N) < log N`",
      "Never — `O(sqrt(N))` is quadratic"
    ],
    answer: "Either when no `O(log N)` reduction exists (like exact divisor factorization / trial division), or when Sqrt Decomposition solves non-associative offline Mo queries cleanly with tiny constants",
    explanation: "`O(sqrt(N))` handles `N <= 10^14` natively for single factor queries and `N <= 10^5` effortlessly for Mo's offline range batches."
  }
];

export default questions;
