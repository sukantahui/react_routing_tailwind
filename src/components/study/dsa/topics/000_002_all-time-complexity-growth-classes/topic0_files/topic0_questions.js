const questions = [
  {
    id: 1,
    question: "Which ordering correctly ranks complexities from FASTEST (smallest growth) to SLOWEST (largest growth) as N -> infinity?",
    options: [
      "O(1) < O(log log n) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!) < O(n^n)",
      "O(1) < O(log n) < O(log log n) < O(n) < O(sqrt(n)) < O(n^2) < O(n log n) < O(2^n)",
      "O(log n) < O(1) < O(sqrt(n)) < O(n log n) < O(n) < O(n!) < O(2^n)",
      "O(1) < O(n) < O(log n) < O(n^2) < O(n log n) < O(n^3)"
    ],
    answer: "O(1) < O(log log n) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!) < O(n^n)",
    explanation: "Constant beats double-log, which beats single-log, which beats root-polynomial, linear, linearithmic, polynomials, exponential, factorial, and super-exponential."
  },
  {
    id: 2,
    question: "In competitive programming or system design (1-second budget ≈ 10^8 C ops/sec), if problem input constraint is `N <= 100,000`, which worst-case complexity WILL pass cleanly vs Time Limit Exceeded (TLE)?",
    options: [
      "O(N log N) (~1.7M ops) and O(N) pass easily; O(N^2) (~10^10 ops ≈ 100 sec) causes TLE!",
      "O(N^2) passes in 0.01 sec",
      "O(2^N) passes easily",
      "Only O(1) can pass N = 100,000"
    ],
    answer: "O(N log N) (~1.7M ops) and O(N) pass easily; O(N^2) (~10^10 ops ≈ 100 sec) causes TLE!",
    explanation: "Reverse-engineering constraints (`10^5` -> `O(N log N)` or `O(N)`) immediately tells you which family of algorithms to design."
  },
  {
    id: 3,
    question: "If a problem specifies `N <= 20`, what algorithmic complexity class is almost certainly expected?",
    options: [
      "Exponential backtracking or Bitmask DP: O(2^N) (~10^6) or O(N * 2^N) (~2 × 10^7)",
      "O(N log N) greedy only",
      "O(N!)",
      "O(1) formula only"
    ],
    answer: "Exponential backtracking or Bitmask DP: O(2^N) (~10^6) or O(N * 2^N) (~2 × 10^7)",
    explanation: "`2^20 = 1,048,576`, fitting cleanly inside 1 second — whereas `20! = 2.43 × 10^18` would take centuries!"
  },
  {
    id: 4,
    question: "If input constraint allows `N <= 10` or `N <= 11` with 1-second limit, what complexity is feasible?",
    options: [
      "O(N!) Factorial search (since 10! = 3,628,800 and 11! = 39,916,800 <= 10^8)",
      "O(N^N) up to N = 20",
      "O(2^100)",
      "Only O(N)"
    ],
    answer: "O(N!) Factorial search (since 10! = 3,628,800 and 11! = 39,916,800 <= 10^8)",
    explanation: "12! jumps to 479,001,600 (already ~5 seconds), making N ≈ 11 the 1-second wall for factorial algorithms."
  },
  {
    id: 5,
    question: "Why can an `O(log N)` algorithm handle inputs as large as `N = 10^18` (a quintillion!) effortlessly in under 1 microsecond?",
    options: [
      "Because log2(10^18) ≈ 60 — meaning ONLY ~60 steps are executed!",
      "Because O(log N) converts 10^18 into N = 1",
      "Because C skips half the array in hardware",
      "Because 10^18 is O(1)"
    ],
    answer: "Because log2(10^18) ≈ 60 — meaning ONLY ~60 steps are executed!",
    explanation: "Halving destroys huge powers of 10: going from 1,000 to 1,000,000 adds only 10 steps; going to 10^18 adds just 60 total steps."
  },
  {
    id: 6,
    question: "When input size `N` DOUBLES (`N -> 2N`), by what factor does execution time grow for an `O(N^2)` algorithm vs an `O(N^3)` algorithm?",
    options: [
      "O(N^2) multiplies time by 4x ((2N)^2 = 4N^2); O(N^3) multiplies time by 8x ((2N)^3 = 8N^3)",
      "Both multiply by 2x",
      "O(N^2) adds 2 steps; O(N^3) adds 3 steps",
      "O(N^2) becomes 16x slower"
    ],
    answer: "O(N^2) multiplies time by 4x ((2N)^2 = 4N^2); O(N^3) multiplies time by 8x ((2N)^3 = 8N^3)",
    explanation: "Polynomial doubling rule: `O(N^k)` scales by `2^k` whenever N doubles."
  },
  {
    id: 7,
    question: "When input size `N` increases by JUST ONE element (`N -> N + 1`), how do `O(2^N)` and `O(N!)` change?",
    options: [
      "`O(2^N)` DOUBLES runtime (`2x`); `O(N!)` MULTIPLIES runtime by `(N + 1)x`!",
      "`O(2^N)` adds 2 operations; `O(N!)` adds 1 operation",
      "Both scale linearly by +1",
      "Both stay constant"
    ],
    answer: "`O(2^N)` DOUBLES runtime (`2x`); `O(N!)` MULTIPLIES runtime by `(N + 1)x`!",
    explanation: "Notice `(N+1)! = (N+1) * N!`: adding a single city to brute-force TSP on 19 cities multiplies runtime by 20x!"
  },
  {
    id: 8,
    question: "Between `O(alpha(N))` (Inverse Ackermann) and `O(1)`, why do practical engineers treat Disjoint Set Union `O(alpha(N))` as 'virtually O(1)'?",
    options: [
      "Because `alpha(N) <= 4` or `5` for every N smaller than 2^65536 (far larger than total atoms in the universe ≈ 10^80)",
      "Because alpha(N) actually equals 0",
      "Because `O(alpha(N))` is slower than `O(N)`",
      "Because DSU ignores parent pointers"
    ],
    answer: "Because `alpha(N) <= 4` or `5` for every N smaller than 2^65536 (far larger than total atoms in the universe ≈ 10^80)",
    explanation: "Mathematically `alpha(N)` grows to infinity, yet so unimaginably slowly that it acts like a tiny constant <= 5 for all realistic data."
  },
  {
    id: 9,
    question: "If `N = 10^14` (e.g. testing primality or counting divisors of a 14-digit number in 1 second), which complexity class solves it cleanly?",
    options: [
      "`O(sqrt(N))` (~10^7 steps ≈ 0.1s), whereas `O(N)` (~10^14 steps) would take ~11 days!",
      "`O(N)` passes easily",
      "`O(N log N)` passes easily",
      "`O(N^2)` passes easily"
    ],
    answer: "`O(sqrt(N))` (~10^7 steps ≈ 0.1s), whereas `O(N)` (~10^14 steps) would take ~11 days!",
    explanation: "`sqrt(10^14) = 10^7`, comfortably inside a 1-second 10^8 budget."
  },
  {
    id: 10,
    question: "Why does `O(n log log n)` (like Sieve of Eratosthenes prime marking) run noticeably faster than `O(n log n)` at large `N` (even though log log n < 6 for 64-bit ints)?",
    options: [
      "Summing reciprocals ONLY over primes `sum_{p<=n} n/p = n * ln(ln n)` shrinks total inner loop hits compared to summing over ALL integers `sum_{i<=n} n/i = n * ln n`",
      "`log log n` makes N constant",
      "It skips even AND prime numbers",
      "It allocates O(1) space"
    ],
    answer: "Summing reciprocals ONLY over primes `sum_{p<=n} n/p = n * ln(ln n)` shrinks total inner loop hits compared to summing over ALL integers `sum_{i<=n} n/i = n * ln n`",
    explanation: "By Mertens' Second Theorem, sum of prime reciprocals grows as `ln(ln n)`, making the Sieve nearly linear in speed."
  },
  {
    id: 11,
    question: "What maximum `N` typically fits inside a 1-second limit for an `O(N^3)` algorithm like Floyd-Warshall or Matrix Multiplication?",
    options: [
      "N ≈ 400 to 500 (`500^3 = 125,000,000 ≈ 1.25 * 10^8` ops)",
      "N ≈ 100,000",
      "N ≈ 10,000",
      "N ≈ 20"
    ],
    answer: "N ≈ 400 to 500 (`500^3 = 125,000,000 ≈ 1.25 * 10^8` ops)",
    explanation: "`450^3 = 9.1 × 10^7` fits comfortably inside ~1 second of tight C loops; `N = 2000` (`8 × 10^9`) times out."
  },
  {
    id: 12,
    question: "What happens when comparing `O(N^2)` vs `O(N log N)` at `N = 1,000,000` assuming 1 operation = 1 nanosecond (10^9 ops/sec)?",
    options: [
      "`O(N log N)` executes ~20 million ops (~20 ms); `O(N^2)` executes `10^12` ops (~1,000 seconds ≈ 16.7 MINUTES!)",
      "`O(N^2)` takes 200 ms",
      "Both finish under 1 second",
      "`O(N log N)` is slower"
    ],
    answer: "`O(N log N)` executes ~20 million ops (~20 ms); `O(N^2)` executes `10^12` ops (~1,000 seconds ≈ 16.7 MINUTES!)",
    explanation: "A 50,000x speedup purely from upgrading Bubble Sort / naive pair loops to Merge Sort / Hashing!"
  },
  {
    id: 13,
    question: "Compare `O(n^n)` and `O(n!)` as `n` grows.",
    options: [
      "`O(n^n)` grows STRICTLY faster than `O(n!)` (by Stirling: `n! ≈ (n/e)^n` so `n^n / n! ≈ e^n / sqrt(2*pi*n) -> infinity`!)",
      "`O(n!)` is faster growing than `O(n^n)`",
      "They are asymptotically Theta-equivalent",
      "`O(n^n) = O(2^n)`"
    ],
    answer: "`O(n^n)` grows STRICTLY faster than `O(n!)` (by Stirling: `n! ≈ (n/e)^n` so `n^n / n! ≈ e^n / sqrt(2*pi*n) -> infinity`!)",
    explanation: "At `n = 10`, `10! = 3.6 × 10^6`, whereas `10^10 = 10,000,000,000` (~2,755x larger!)."
  },
  {
    id: 14,
    question: "Which constraint strongly hints an `O(N sqrt(N))` algorithm (like Mo's Algorithm or Sqrt Decomposition)?",
    options: [
      "`N, Q <= 100,000` (`10^5 * sqrt(10^5) ≈ 3.16 * 10^7` ops) where no simpler O(log N) segment tree merge exists",
      "`N <= 20`",
      "`N <= 10^9`",
      "`N <= 10^8`"
    ],
    answer: "`N, Q <= 100,000` (`10^5 * sqrt(10^5) ≈ 3.16 * 10^7` ops) where no simpler O(log N) segment tree merge exists",
    explanation: "Square-root batching shines right around `N = 5×10^4 .. 2×10^5` (~3×10^7 ops)."
  },
  {
    id: 15,
    question: "What does 'Tractable' vs 'Intractable' mean in the complexity hierarchy?",
    options: [
      "Polynomial-time classes (`O(1)` up to `O(n^k)`) are classified as theoretically tractable (scale politely), whereas exponential/factorial classes (`O(2^n)`, `O(n!)`, `O(n^n)`) are intractable for large N",
      "Tractable means O(2^n)",
      "All sorting algorithms are intractable",
      "Space O(N) is intractable"
    ],
    answer: "Polynomial-time classes (`O(1)` up to `O(n^k)`) are classified as theoretically tractable (scale politely), whereas exponential/factorial classes (`O(2^n)`, `O(n!)`, `O(n^n)`) are intractable for large N",
    explanation: "Polynomial problems remain manageable as hardware improves; doubling CPU speed barely increases feasible N by +1 for `O(2^n)`!"
  },
  {
    id: 16,
    question: "If hardware gets **100x faster**, how does that increase the maximum problem size `N` solvable in 1 hour for `O(N)` vs `O(2^N)`?",
    options: [
      "`O(N)` solves **100x bigger** inputs (`100N`), whereas `O(2^N)` only solves **+6.64 more elements** (`N + log2(100)`)!",
      "Both solve 100x bigger inputs",
      "`O(2^N)` solves `2^100` times bigger inputs",
      "Hardware speed does not help `O(N)`"
    ],
    answer: "`O(N)` solves **100x bigger** inputs (`100N`), whereas `O(2^N)` only solves **+6.64 more elements** (`N + log2(100)`)!",
    explanation: "Faster silicon cannot defeat exponential growth; only better algorithms can!"
  },
  {
    id: 17,
    question: "Where does `O(n^(1/3))` sit relative to `O(log n)` and `O(sqrt(n))`?",
    options: [
      "`O(log n) < O(n^(1/3)) < O(sqrt(n))` (since `0 < 1/3 < 1/2`)",
      "`O(n^(1/3)) > O(n)`",
      "`O(n^(1/3)) < O(log n)`",
      "Equal to O(1)"
    ],
    answer: "`O(log n) < O(n^(1/3)) < O(sqrt(n))` (since `0 < 1/3 < 1/2`)",
    explanation: "Cube-root time `n^(1/3)` (used in Mo's with updates: `O(N^(5/3))` or integer cube-root sieve) is strictly faster than `n^(1/2)` and strictly slower than `log n`."
  },
  {
    id: 18,
    question: "Which complexity class describes Binary Search, AVL Tree lookup, Heap insert, and Exponentiation by Squaring?",
    options: [
      "O(log n) Logarithmic",
      "O(n) Linear",
      "O(n log n) Linearithmic",
      "O(sqrt(n)) Sublinear"
    ],
    answer: "O(log n) Logarithmic",
    explanation: "All four halve the remaining problem / height / exponent at every step."
  },
  {
    id: 19,
    question: "Which complexity class describes Merge Sort, Heap Sort, and FFT?",
    options: [
      "O(n log n) Linearithmic",
      "O(n^2) Quadratic",
      "O(log n) Logarithmic",
      "O(n sqrt(n))"
    ],
    answer: "O(n log n) Linearithmic",
    explanation: "Dividing into halves across `log n` levels with `O(n)` work per level produces `O(n log n)`."
  },
  {
    id: 20,
    question: "What common mistake causes students to rank `O(2^n)` as SLOWER than `O(n^100)` for small n vs large n?",
    options: [
      "For `n = 10`, `10^100` dwarfs `2^10 = 1024`; asymptotically as `n -> infinity`, `2^n` eventually destroys `n^100` once `n > 1000`!",
      "`n^100` always beats `2^n` for ALL n",
      "`2^n` equals `n^2` asymptotically",
      "`n^100` is factorial"
    ],
    answer: "For `n = 10`, `10^100` dwarfs `2^10 = 1024`; asymptotically as `n -> infinity`, `2^n` eventually destroys `n^100` once `n > 1000`!",
    explanation: "Exponential `a^n (a > 1)` ALWAYS beats EVERY fixed-degree polynomial `n^k` for sufficiently large `n`."
  },
  {
    id: 21,
    question: "What complexity class is `O(n! * n)` (e.g. TSP permutations where evaluating each permutation's cycle sum takes O(n))?",
    options: [
      "Between `O(n!)` and `O((n+1)!)`, still strictly faster-growing than `O(2^n)` and slower than `O(n^n)`",
      "Strictly `O(n^2)`",
      "Equal to `O(2^n)`",
      "Smaller than `O(n!)`"
    ],
    answer: "Between `O(n!)` and `O((n+1)!)`, still strictly faster-growing than `O(2^n)` and slower than `O(n^n)`",
    explanation: "Note Held-Karp DP shrinks TSP from `O(n! * n)` down to `O(n^2 * 2^n)` — bumping feasible cities from 11 up to 20!"
  },
  {
    id: 22,
    question: "Why is `O(1)` Constant time NOT guaranteed to finish faster than `O(log N)` for small `N`?",
    options: [
      "If the `O(1)` algorithm has a massive constant (e.g. 500 hash/crypto cycles), `O(log N)` with `log2(16) = 4` cheap comparisons can run faster for tiny N!",
      "`O(1)` always means 1 clock cycle",
      "`O(log N)` is asymptotically faster than `O(1)`",
      "Because small arrays aren't stored in RAM"
    ],
    answer: "If the `O(1)` algorithm has a massive constant (e.g. 500 hash/crypto cycles), `O(log N)` with `log2(16) = 4` cheap comparisons can run faster for tiny N!",
    explanation: "Big-O drops constant multipliers (`c`), so real constant costs matter at small scale (`N < 100`)."
  },
  {
    id: 23,
    question: "What does `O(n^(log2 3)) ≈ O(n^1.585)` famously represent in algorithms?",
    options: [
      "Karatsuba fast integer multiplication (3 recursive half-size multiplies instead of 4, beating naive `O(n^2)`!)",
      "Binary Search",
      "Quick Sort",
      "Breadth-First Search"
    ],
    answer: "Karatsuba fast integer multiplication (3 recursive half-size multiplies instead of 4, beating naive `O(n^2)`!)",
    explanation: "Master Theorem Case 1 on `T(n) = 3T(n/2) + O(n)` yields `Theta(n^(log2 3)) ≈ Theta(n^1.585)` — fractional polynomial exponent!"
  },
  {
    id: 24,
    question: "What is Strassen's Matrix Multiplication complexity, beating standard `O(n^3)` cubic multiplication?",
    options: [
      "`O(n^(log2 7)) ≈ O(n^2.807)` (using 7 recursive sub-matrix multiplications instead of 8!)",
      "`O(n log n)`",
      "`O(n^2)` exactly",
      "`O(2^n)`"
    ],
    answer: "`O(n^(log2 7)) ≈ O(n^2.807)` (using 7 recursive sub-matrix multiplications instead of 8!)",
    explanation: "Reducing branching factor from 8 (`8 = 2^3 -> n^3`) down to 7 (`log2 7 ≈ 2.807`) saves asymptotically for giant matrices."
  },
  {
    id: 25,
    question: "Which complexity growth happens when an array doubles capacity cleanly OR in binary-tree-like divide-and-conquer with constant work per node: `T(n) = 2T(n/2) + O(1)`?",
    options: [
      "`Theta(n)` — NOT `O(n log n)`! Because total leaves = n dominates the `O(1)` work per node!",
      "`Theta(log n)`",
      "`Theta(n log n)`",
      "`Theta(2^n)`"
    ],
    answer: "`Theta(n)` — NOT `O(n log n)`! Because total leaves = n dominates the `O(1)` work per node!",
    explanation: "Master Theorem Case 1 (`a = 2, b = 2, f(n) = 1 < n^(log2 2) = n`) gives linear `Theta(n)` (same reason building a Binary Heap takes `O(n)` bottom-up!)."
  },
  {
    id: 26,
    question: "What is the complexity of generating all `3^N` assignments of N items to 3 disjoint sets (or iterating submasks across all masks of N bits)?",
    options: [
      "`O(3^N)` (exponential with base 3, strictly larger than `2^N` yet smaller than `N!` for N >= 7)",
      "`O(N^3)`",
      "`O(2^N)`",
      "`O(3 * N)`"
    ],
    answer: "`O(3^N)` (exponential with base 3, strictly larger than `2^N` yet smaller than `N!` for N >= 7)",
    explanation: "Safe for `N <= 15` (`3^15 ≈ 1.4 × 10^7`), widely used in Bitmask SOS/Subset DP!"
  },
  {
    id: 27,
    question: "Why can `O(N^2)` beat `O(N log N)` on arrays of length `N = 10` in sorting benchmarks?",
    options: [
      "Tiny constant factor in Insertion Sort (simple inner loop, contiguous L1 cache, zero recursion) outweighs `O(N log N)` recursion/allocation overhead at `N = 10`",
      "Because `10^2 < 10 log2 10` mathematically",
      "Insertion Sort is O(1) for N = 10",
      "Merge Sort is O(N^3) at N = 10"
    ],
    answer: "Tiny constant factor in Insertion Sort (simple inner loop, contiguous L1 cache, zero recursion) outweighs `O(N log N)` recursion/allocation overhead at `N = 10`",
    explanation: "Introsort (`std::sort`) and TimSort switch to Insertion Sort whenever partitions shrink below `16..32` elements!"
  },
  {
    id: 28,
    question: "What is the complexity hierarchy position of `O(log* n)` (Iterated Logarithm) relative to `O(log log n)`?",
    options: [
      "`O(log* n) = o(O(log log n))` — Iterated Log grows MUCH slower than `log log n` (at `n = 2^65536`, `log log n = 65536`, whereas `log* n = 5`!)",
      "`O(log* n)` is slower (larger) than `O(log n)`",
      "They are identical",
      "`O(log* n)` equals `O(sqrt(n))`"
    ],
    answer: "`O(log* n) = o(O(log log n))` — Iterated Log grows MUCH slower than `log log n` (at `n = 2^65536`, `log log n = 65536`, whereas `log* n = 5`!)",
    explanation: "`log*(n)` counts how many times you apply `log2` to reach `<= 1` (power tower inverse), growing dramatically slower than applying `log2` just twice!"
  },
  {
    id: 29,
    question: "Suppose an algorithm solves a problem in `O(1)` when `N <= 10^6`, vs `O(log N)` up to `N = 10^18`. Wait — why can `O(N)` NEVER solve `N = 10^12` in 1 second on a single CPU core?",
    options: [
      "At `10^8..10^9` CPU ops/sec, `10^12` sequential operations take 1,000 to 10,000 seconds (~17 mins to 3 hours) regardless of coding style!",
      "Integers overflow at `10^12`",
      "C loops stop at `10^9`",
      "`O(N)` takes O(N^2) RAM"
    ],
    answer: "At `10^8..10^9` CPU ops/sec, `10^12` sequential operations take 1,000 to 10,000 seconds (~17 mins to 3 hours) regardless of coding style!",
    explanation: "Physical clock frequency limits (`~3-5 GHz`) put a hard wall on single-core sequential step counts."
  },
  {
    id: 30,
    question: "Which mental model ties the entire Complexity Hierarchy together cleanly?",
    options: [
      "Every tier answers 'what happens when N grows?': Sublinear eliminates pieces (`O(log n)`, `O(sqrt n)`), Linear/NlogN processes items (`O(n)`, `O(n log n)`), Polynomial pairs/triples items (`O(n^2)`, `O(n^3)`), and Combinatorial searches all subsets/orders (`O(2^n)`, `O(n!)`, `O(n^n)`)",
      "All algorithms have the same complexity once compiled with `-O3`",
      "Only sorting has complexity",
      "`O(2^n)` is slightly faster than `O(n^2)`"
    ],
    answer: "Every tier answers 'what happens when N grows?': Sublinear eliminates pieces (`O(log n)`, `O(sqrt n)`), Linear/NlogN processes items (`O(n)`, `O(n log n)`), Polynomial pairs/triples items (`O(n^2)`, `O(n^3)`), and Combinatorial searches all subsets/orders (`O(2^n)`, `O(n!)`, `O(n^n)`)",
    explanation: "Grouping complexities by algorithmic structure (prune vs scan vs nest vs enumerate) makes classifying any code instant and intuitive."
  }
];

export default questions;
