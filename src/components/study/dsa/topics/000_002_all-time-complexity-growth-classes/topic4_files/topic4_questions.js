const questions = [
  {
    id: 1,
    question: "How many subsets does an N-element set have (Power Set enumeration), and what is its Time Complexity?",
    options: [
      "`2^N` subsets -> `O(2^N)` (or `O(N * 2^N)` when building/printing each subset of up to N elements)",
      "`N^2` subsets -> `O(N^2)`",
      "`N!` subsets -> `O(N!)`",
      "`2 * N` subsets -> `O(N)`"
    ],
    answer: "`2^N` subsets -> `O(2^N)` (or `O(N * 2^N)` when building/printing each subset of up to N elements)",
    explanation: "Each element independently faces a binary choice: included (1) or excluded (0), creating `2^N` distinct combinations."
  },
  {
    id: 2,
    question: "What is the tight asymptotic Time Complexity of naive un-memoized `fib(n) = fib(n-1) + fib(n-2)`?",
    options: [
      "`Theta(phi^n)` where `phi = (1 + sqrt(5)) / 2 ≈ 1.618` (strictly exponential, often bounded loosely as `O(2^n)`)",
      "`Theta(n)`",
      "`Theta(n^2)`",
      "`Theta(n! )`"
    ],
    answer: "`Theta(phi^n)` where `phi = (1 + sqrt(5)) / 2 ≈ 1.618` (strictly exponential, often bounded loosely as `O(2^n)`)",
    explanation: "Solving characteristic equation `r^2 = r + 1` gives golden ratio `phi ≈ 1.618`; total tree leaves equal `F(n + 1)`."
  },
  {
    id: 3,
    question: "How many disk moves does the classic recursive Tower of Hanoi require for N disks?",
    options: [
      "Exact `2^N - 1` moves -> `Theta(2^N)` (since `T(n) = 2 * T(n - 1) + 1`)",
      "`N^2` moves",
      "`N!` moves",
      "`2 * N` moves"
    ],
    answer: "Exact `2^N - 1` moves -> `Theta(2^N)` (since `T(n) = 2 * T(n - 1) + 1`)",
    explanation: "Even moving 1 gold disk per second, `2^64 - 1` moves takes ~585 BILLION years!"
  },
  {
    id: 4,
    question: "Why does iterating through ALL submasks of ALL `2^N` bitmasks (`for (m = 0; m < (1<<N); m++) for (sub = m; sub; sub = (sub-1)&m)`) run in `O(3^N)` instead of `O(4^N)`?",
    options: [
      "For each of N bits, `(bit in m, bit in sub)` only takes 3 valid pairs (`(0,0), (1,0), (1,1)`, never `(0,1)`!), yielding `sum C(N,k) * 2^k = (1 + 2)^N = 3^N`!",
      "Because `4^N` simplifies to `3^N`",
      "Because bitmasks skip even masks",
      "Because submasks loop `N^3` times"
    ],
    answer: "For each of N bits, `(bit in m, bit in sub)` only takes 3 valid pairs (`(0,0), (1,0), (1,1)`, never `(0,1)`!), yielding `sum C(N,k) * 2^k = (1 + 2)^N = 3^N`!",
    explanation: "Binomial theorem turns `(1 + 2)^N` into exact `O(3^N)`, enabling subset-over-subset Bitmask DP up to `N = 15`."
  },
  {
    id: 5,
    question: "Roughly how long would an `O(2^N)` algorithm take at `10^8` operations/sec when `N = 45` vs `N = 25`?",
    options: [
      "`N = 25`: ~0.33 seconds; `N = 45`: `2^45 ≈ 3.5 * 10^13` ops -> ~350,000 seconds (~4 DAYS!)",
      "Both finish under 5 seconds",
      "`N = 45` takes 2 seconds",
      "`N = 45` takes 1000 years"
    ],
    answer: "`N = 25`: ~0.33 seconds; `N = 45`: `2^45 ≈ 3.5 * 10^13` ops -> ~350,000 seconds (~4 DAYS!)",
    explanation: "Each +10 to N multiplies runtime by `2^10 = 1,024x`! +20 multiplies runtime by `1,048,576x`!"
  },
  {
    id: 6,
    question: "How does 'Meet-in-the-Middle' solve Subset Sum up to `N = 40` in under 1 second even though brute force `O(2^N)` takes days?",
    options: [
      "Split N elements into two halves of size `N/2 = 20`: enumerate `2^20 ≈ 10^6` sums for each half and combine via Sorting/Binary Search in `O(N * 2^(N/2))`!",
      "Use Insertion Sort on the subsets",
      "Multiply `2^N` by 2",
      "Check only singletons"
    ],
    answer: "Split N elements into two halves of size `N/2 = 20`: enumerate `2^20 ≈ 10^6` sums for each half and combine via Sorting/Binary Search in `O(N * 2^(N/2))`!",
    explanation: "Taking the square root of exponential work (`sqrt(2^40) = 2^20`) turns impossible 10^12 ops into easy 10^6 ops!"
  },
  {
    id: 7,
    question: "What is the complexity of Brute-Force Traveling Salesperson Problem (TSP: visiting every city once and returning to origin by trying every permutation)?",
    options: [
      "`O(N!)` (or `O((N - 1)! * N)` since start city can be fixed and tour cost takes `O(N)` — practical ceiling N <= 11..12)",
      "`O(N^2)`",
      "`O(N log N)`",
      "`O(2^N)`"
    ],
    answer: "`O(N!)` (or `O((N - 1)! * N)` since start city can be fixed and tour cost takes `O(N)` — practical ceiling N <= 11..12)",
    explanation: "Trying all orderings blows up factorially; Held-Karp Bitmask DP improves this to `O(N^2 * 2^N)`, doubling feasible cities from ~11 to ~21!"
  },
  {
    id: 8,
    question: "When generating all permutations using backtracking swap, why is the complexity written `O(N * N!)` when saving/printing each leaf?",
    options: [
      "There are `N!` leaf permutations, and copying/printing a length-N array at each leaf costs `O(N)` per leaf -> `O(N * N!)`!",
      "Because backtracking runs `N^2` swaps",
      "Because `N! = N^N`",
      "Because recursion uses `N!` stack depth"
    ],
    answer: "There are `N!` leaf permutations, and copying/printing a length-N array at each leaf costs `O(N)` per leaf -> `O(N * N!)`!",
    explanation: "Meanwhile the call-stack depth itself is ONLY `O(N)`, NOT `O(N!)` (auxiliary memory if streaming results is `O(N)`!)."
  },
  {
    id: 9,
    question: "Wait — what IS the Auxiliary Call-Stack Space of backtracking permutations/subsets of size N (assuming we process each leaf without storing all results in RAM)?",
    options: [
      "Only `O(N)`! Because the recursion tree depth never exceeds N levels at any instant",
      "`O(N!)` stack frames",
      "`O(2^N)` stack frames",
      "`O(N^N)` stack frames"
    ],
    answer: "Only `O(N)`! Because the recursion tree depth never exceeds N levels at any instant",
    explanation: "DFS explores one branch at a time: depth = N -> `O(N)` stack frames, whereas storing ALL output subsets in a list would require `O(N * 2^N)` heap memory."
  },
  {
    id: 10,
    question: "Give a concrete algorithm that naturally exhibits `O(N^N)` Super-Exponential complexity.",
    options: [
      "Enumerating EVERY function `f: {1..N} -> {1..N}` (e.g., placing N labeled balls into N labeled boxes arbitrarily without symmetry/pruning, or unpruned backtracking where every depth level loops `0..N-1` unconditionally)",
      "Binary Search",
      "Tower of Hanoi",
      "Generating permutations without repetition"
    ],
    answer: "Enumerating EVERY function `f: {1..N} -> {1..N}` (e.g., placing N labeled balls into N labeled boxes arbitrarily without symmetry/pruning, or unpruned backtracking where every depth level loops `0..N-1` unconditionally)",
    explanation: "`N` choices at slot 1, `N` at slot 2, ..., `N` at slot N produces exact `N^N` states (for N=10, `10^10` vs `10! = 3.6×10^6`)."
  },
  {
    id: 11,
    question: "At `N = 10`, compare `2^N`, `3^N`, `N!`, and `N^N`:",
    options: [
      "`2^10 = 1,024` | `3^10 = 59,049` | `10! = 3,628,800` | `10^10 = 10,000,000,000`",
      "`10! > 10^10`",
      "`3^10 > 10!`",
      "`2^10 = 10!`"
    ],
    answer: "`2^10 = 1,024` | `3^10 = 59,049` | `10! = 3,628,800` | `10^10 = 10,000,000,000`",
    explanation: "Seeing exact integers at N = 10 makes the massive gaps between `2^N`, `3^N`, `N!`, and `N^N` unforgettable."
  },
  {
    id: 12,
    question: "What happens in Naive Recursive Backtracking for N-Queens if you place queens column-by-column WITHOUT checking row/diagonal conflicts until reaching column N?",
    options: [
      "Every depth checks all `N` rows (`O(N^N)` super-exponential blowup!); placing only 1 queen per row reduces to `O(N!)`, and pruning invalid diagonals slashes search dramatically further in practice",
      "Both run in `O(N^2)`",
      "Checking conflicts makes it slower",
      "N-Queens is `O(log N)`"
    ],
    answer: "Every depth checks all `N` rows (`O(N^N)` super-exponential blowup!); placing only 1 queen per row reduces to `O(N!)`, and pruning invalid diagonals slashes search dramatically further in practice",
    explanation: "Constraint propagation (`rowUsed`, `diag1`, `diag2`) prunes huge dead branches early, turning `N = 14` from impossible to instant."
  },
  {
    id: 13,
    question: "Why does converting Naive Fibonacci `O(phi^n)` -> Memoized Top-Down DP achieve `O(N)` Time?",
    options: [
      "There are only `N + 1` distinct subproblem states `fib(0)..fib(N)`, and each is computed ONCE and cached in `dp[n]`!",
      "Because memoization deletes half the tree randomly",
      "Because `phi^n` becomes `log n`",
      "Memoization uses `O(1)` space"
    ],
    answer: "There are only `N + 1` distinct subproblem states `fib(0)..fib(N)`, and each is computed ONCE and cached in `dp[n]`!",
    explanation: "Exponential call count came solely from recomputing overlapping states millions of times (`fib(3)` gets called thousands of times inside `fib(25)`)."
  },
  {
    id: 14,
    question: "What is the recurrence for `T(n) = 2 * T(n - 1) + O(1)` vs `T(n) = 2 * T(n / 2) + O(1)`?",
    options: [
      "`2T(n - 1) + 1 = Theta(2^n)` (decreasing by -1 creates depth N -> exponential!), whereas `2T(n / 2) + 1 = Theta(n)` (halving creates depth log2 N -> linear!)",
      "Both are `O(2^n)`",
      "Both are `O(n log n)`",
      "Both are `O(n)`"
    ],
    answer: "`2T(n - 1) + 1 = Theta(2^n)` (decreasing by -1 creates depth N -> exponential!), whereas `2T(n / 2) + 1 = Theta(n)` (halving creates depth log2 N -> linear!)",
    explanation: "Tiny syntactic difference (`n - 1` vs `n / 2`) explodes runtime from linear `O(n)` to exponential `O(2^n)`!"
  },
  {
    id: 15,
    question: "Can `O(2^(2n))` EVER be simplified to `O(2^n)` in Big-O notation?",
    options: [
      "NO! `2^(2n) = (2^n)^2 = 4^n`, which grows exponentially FASTER than `2^n` (`lim 4^n / 2^n = 2^n -> infinity`!)",
      "YES — constant 2 inside the exponent drops cleanly",
      "YES — both are exponential",
      "Only if n > 10"
    ],
    answer: "NO! `2^(2n) = (2^n)^2 = 4^n`, which grows exponentially FASTER than `2^n` (`lim 4^n / 2^n = 2^n -> infinity`!)",
    explanation: "Constants multiplied BEFORE `2^n` (`5 * 2^n`) drop; constants inside the exponent (`2^(2n) = 4^n`) change the exponential base and CANNOT be dropped!"
  },
  {
    id: 16,
    question: "What about `O(2^(n + 5))`: can THAT constant `+ 5` in the exponent be dropped?",
    options: [
      "YES — because `2^(n + 5) = 2^5 * 2^n = 32 * 2^n = Theta(2^n)` (additive shift in exponent is just a multiplicative constant 32!)",
      "NO — `2^(n + 5)` is `omega(2^n)`",
      "Only when n is negative",
      "`2^(n+5) = 2^n + 32`"
    ],
    answer: "YES — because `2^(n + 5) = 2^5 * 2^n = 32 * 2^n = Theta(2^n)` (additive shift in exponent is just a multiplicative constant 32!)",
    explanation: "Law of exponents separates `2^(n + c) = 2^c * 2^n`, making additive exponent constants collapse into constant multipliers."
  },
  {
    id: 17,
    question: "Which sorting algorithm is jokingly famous for `O(N * N!)` expected time (BogoSort)?",
    options: [
      "Randomly shuffling the entire array (`O(N)`) until checking if sorted passes — expected `(N!)` shuffles -> `O(N * N!)` (and unbounded worst case!)",
      "Stooge Sort",
      "Shell Sort",
      "Counting Sort"
    ],
    answer: "Randomly shuffling the entire array (`O(N)`) until checking if sorted passes — expected `(N!)` shuffles -> `O(N * N!)` (and unbounded worst case!)",
    explanation: "With `N = 15`, expected runtime exceeds age of Earth cleanly."
  },
  {
    id: 18,
    question: "What is the complexity of generating all `2^K` binary strings of length `K` vs all `N`-bit Gray codes?",
    options: [
      "`O(K * 2^K)` to output all `2^K` strings of length K (actually `O(2^K)` transitions for Gray Code flipping 1 bit per step!)",
      "`O(K^2)`",
      "`O(K!)`",
      "`O(log K)`"
    ],
    answer: "`O(K * 2^K)` to output all `2^K` strings of length K (actually `O(2^K)` transitions for Gray Code flipping 1 bit per step!)",
    explanation: "Output-sensitive lower bound: simply printing `2^K` results requires at least `Omega(2^K)` steps!"
  },
  {
    id: 19,
    question: "Why can ANY recursive exponential solver NEVER be fast for `N = 1,000` unless it exploits Memoization/DP, Pruning, or Problem Structure?",
    options: [
      "`2^1000 ≈ 1.07 × 10^301` — vastly exceeding the total elementary particles in the observable universe (`~10^80`)!",
      "C recursion limit is 100",
      "Because `2^1000` uses 1 TB RAM",
      "Because CPUs run at 3 GHz instead of 10 GHz"
    ],
    answer: "`2^1000 ≈ 1.07 × 10^301` — vastly exceeding the total elementary particles in the observable universe (`~10^80`)!",
    explanation: "Combinatorial explosion transcends hardware improvements completely."
  },
  {
    id: 20,
    question: "How fast is 0/1 Knapsack Brute-Force vs 0/1 Knapsack DP (`n` items, weight limit `W`)?",
    options: [
      "Brute Force: `O(2^n)` Time, `O(n)` Stack Space; DP: `O(n * W)` Time (Pseudo-Polynomial!), `O(W)` optimized 1D Space",
      "Brute Force is `O(n^2)`",
      "DP is `O(2^W)`",
      "Both are `O(n! )`"
    ],
    answer: "Brute Force: `O(2^n)` Time, `O(n)` Stack Space; DP: `O(n * W)` Time (Pseudo-Polynomial!), `O(W)` optimized 1D Space",
    explanation: "Notice when `n = 100` and `W = 10^9`, DP `O(n * W)` fails while small `n = 20, W = 10^9` passes Brute Force `O(2^n)` — always compare `2^n` vs `n * W`!"
  },
  {
    id: 21,
    question: "What is the complexity of generating all `N` Catalan-balanced parentheses strings (`n` pairs) via backtracking?",
    options: [
      "Exact number of outputs = Catalan `C_n ≈ 4^n / (n^(3/2) sqrt(pi))` -> output complexity `O(n * C_n)` (much smaller than `2^(2n)` brute force, still exponential `~O(4^n / sqrt(n))`!)",
      "`O(n^2)`",
      "`O(n log n)`",
      "`O(n!)`"
    ],
    answer: "Exact number of outputs = Catalan `C_n ≈ 4^n / (n^(3/2) sqrt(pi))` -> output complexity `O(n * C_n)` (much smaller than `2^(2n)` brute force, still exponential `~O(4^n / sqrt(n))`!)",
    explanation: "Pruning invalid prefix states (`close > open`) avoids invalid strings completely, yet valid outputs themselves grow exponentially as Catalan numbers."
  },
  {
    id: 22,
    question: "In Boolean Satisfiability (3-SAT with `N` variables and `M` clauses), what is naive truth-table brute-force complexity?",
    options: [
      "`O(M * 2^N)` (trying all `2^N` True/False assignments and verifying all `M` clauses per assignment)",
      "`O(N * M)`",
      "`O(N^3)`",
      "`O(N log N)`"
    ],
    answer: "`O(M * 2^N)` (trying all `2^N` True/False assignments and verifying all `M` clauses per assignment)",
    explanation: "Verification for ONE given assignment takes only polynomial `O(M)` (`3-SAT in NP`), while finding one takes `O(2^N)` worst case unless `P = NP`."
  },
  {
    id: 23,
    question: "Why does Cryptographic Security (like AES-256 or RSA) intentionally RELY ON exponential `O(2^N)` hardness?",
    options: [
      "Brute-forcing a 256-bit key requires checking `2^256 ≈ 1.15 × 10^77` keys — mathematically impossible for Earth's energy/compute budgets!",
      "So encryption runs in `O(2^256)` for authorized users too",
      "Because AES uses `O(N!)`",
      "Only to consume battery"
    ],
    answer: "Brute-forcing a 256-bit key requires checking `2^256 ≈ 1.15 × 10^77` keys — mathematically impossible for Earth's energy/compute budgets!",
    explanation: "Encryption with the key takes `O(1)`/`O(N)` fast polynomial time, while inverting without the key hits an exponential wall."
  },
  {
    id: 24,
    question: "What is the complexity of Held-Karp Bitmask DP for Traveling Salesperson Problem (`dp[mask][last]`)?",
    options: [
      "Time: `O(N^2 * 2^N)` (`2^N * N` states, `O(N)` transition per state); Space: `O(N * 2^N)` — hugely better than `O(N!)` for `N = 15..20`!",
      "Time: `O(N!)`",
      "Time: `O(N^3)`",
      "Space: `O(N)`"
    ],
    answer: "Time: `O(N^2 * 2^N)` (`2^N * N` states, `O(N)` transition per state); Space: `O(N * 2^N)` — hugely better than `O(N!)` for `N = 15..20`!",
    explanation: "Collapsing identical visited city subsets regardless of prior order turns factorial `(N-1)!` into exponential `2^N`."
  },
  {
    id: 25,
    question: "If `N = 12` vs `N = 13`, why does `O(N!)` jump dramatically across the 1-second judge boundary?",
    options: [
      "`12! = 479,001,600` (~4.8s) and `13! = 6,227,020,800` (~62s), multiplying by 13x in a SINGLE +1 step!",
      "`13! = 13 + 12!`",
      "`13! = 2 * 12!`",
      "Both take < 10 ms"
    ],
    answer: "`12! = 479,001,600` (~4.8s) and `13! = 6,227,020,800` (~62s), multiplying by 13x in a SINGLE +1 step!",
    explanation: "Factorial growth accelerates its multiplier on every single increment!"
  },
  {
    id: 26,
    question: "Which loop/recursion produces `T(n) = T(n - 1) + T(n - 2) + T(n - 3)` (`Tribonacci` without memoization)?",
    options: [
      "Exponential growth `O(1.839^n)` (strictly faster blowup than Fibonacci's `1.618^n`, slower than `2^n`)",
      "`O(n^3)`",
      "`O(3^n)`",
      "`O(n)`"
    ],
    answer: "Exponential growth `O(1.839^n)` (strictly faster blowup than Fibonacci's `1.618^n`, slower than `2^n`)",
    explanation: "Every k-step linear recurrence with branching >= 2 without caching grows exponentially (`c^n`)."
  },
  {
    id: 27,
    question: "How does Memoization vs Tabulation handle `O(2^N)` overlapping recursion when states are sparse (e.g. only 1% of states reachable)?",
    options: [
      "Top-Down Memoization visits ONLY reachable states (`<= 1%`), whereas Bottom-Up Tabulation evaluates EVERY state blindly!",
      "Memoization always visits more states",
      "Tabulation drops complexity to `O(log N)`",
      "Neither changes `O(2^N)`"
    ],
    answer: "Top-Down Memoization visits ONLY reachable states (`<= 1%`), whereas Bottom-Up Tabulation evaluates EVERY state blindly!",
    explanation: "Top-down avoids unreachable DP table entries while bottom-up avoids recursion stack overhead."
  },
  {
    id: 28,
    question: "Compare `O(n^n)` and `O(2^(n log n))`: which is asymptotically larger?",
    options: [
      "`n^n = (2^(log2 n))^n = 2^(n log2 n)` — they are IDENTICAL functions (`Theta(n^n) = Theta(2^(n log2 n))`)!",
      "`n^n` is infinitely larger than `2^(n log2 n)`",
      "`2^(n log2 n)` is smaller than `2^n`",
      "They equal `O(n log n)`"
    ],
    answer: "`n^n = (2^(log2 n))^n = 2^(n log2 n)` — they are IDENTICAL functions (`Theta(n^n) = Theta(2^(n log2 n))`)!",
    explanation: "Rewriting `n = 2^(log2 n)` exposes immediately why `n! ≈ 2^(n log2 n - n log2 e)` and `n^n = 2^(n log2 n)` tower above `2^n`!"
  },
  {
    id: 29,
    question: "Wait — using `n! ≈ (n/e)^n` and `n^n = 2^(n log2 n)`, why is `O(n!) = o(O(n^n))` (strictly smaller than `n^n`)?",
    options: [
      "Because `n! / n^n ≈ sqrt(2*pi*n) / e^n -> 0` exponentially fast as `n -> infinity`!",
      "`n!` is polynomial",
      "`n^n` equals `n!`",
      "`e^n` goes to 0"
    ],
    answer: "Because `n! / n^n ≈ sqrt(2*pi*n) / e^n -> 0` exponentially fast as `n -> infinity`!",
    explanation: "Even though both lie in the `2^(Theta(n log n))` super-exponential regime, `n^n` still leaves `n!` behind by an exponential factor `e^n`!"
  },
  {
    id: 30,
    question: "When faced with an `O(2^N)` or `O(N!)` algorithm in an engineering task where `N = 500`, what are the 4 standard escape routes?",
    options: [
      "1) Dynamic Programming / Memoization (overlapping subproblems), 2) Greedy / Sorting insight (if optimal substructure needs no choices), 3) Graph/Flow/LP polynomial formulation, 4) Approximation / Local Search / ILP heuristics if proven NP-Hard",
      "Just buy a CPU twice as fast",
      "Convert `for` loops to `while` loops",
      "Use `double` instead of `int`"
    ],
    answer: "1) Dynamic Programming / Memoization (overlapping subproblems), 2) Greedy / Sorting insight (if optimal substructure needs no choices), 3) Graph/Flow/LP polynomial formulation, 4) Approximation / Local Search / ILP heuristics if proven NP-Hard",
    explanation: "Recognizing combinatorial blowup triggers the exact toolkit (DP, Greedy, Flows, Heuristics) engineers use daily."
  }
];

export default questions;
