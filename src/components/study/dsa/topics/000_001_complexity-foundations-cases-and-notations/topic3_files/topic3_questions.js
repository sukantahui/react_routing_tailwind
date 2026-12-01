const questions = [
  {
    id: 1,
    question: "A function loops over array `A` of size N, followed sequentially by a loop over array `B` of size M. What is its correct Time Complexity?",
    options: [
      "O(N + M) — N and M are independent variables so neither can be dropped!",
      "O(N)",
      "O(N * M)",
      "O(max(N, N))"
    ],
    answer: "O(N + M) — N and M are independent variables so neither can be dropped!",
    explanation: "If N = 5 and M = 10,000,000, dropping M to write O(N) would be completely false. Different independent dimensions must stay separate."
  },
  {
    id: 2,
    question: "Why does `for (size_t i = 0; i < strlen(s); i++)` risk degrading an O(L) loop into O(L^2) in C?",
    options: [
      "`strlen(s)` walks until `'\\0'` in O(L) steps on EVERY loop check unless hoisted by compiler optimization or cached in `size_t len = strlen(s)`",
      "`strlen` sorts the string",
      "`size_t` takes O(L) time to increment",
      "Character indexing `s[i]` is O(L)"
    ],
    answer: "`strlen(s)` walks until `'\\0'` in O(L) steps on EVERY loop check unless hoisted by compiler optimization or cached in `size_t len = strlen(s)`",
    explanation: "C strings are null-terminated without storing a cached length field; calling `strlen` repeatedly scans up to `L` bytes every iteration."
  },
  {
    id: 3,
    question: "What is the Time Complexity of sorting an array of N distinct strings (each up to length L) using standard comparison sorting (`qsort` + `strcmp`)?",
    options: [
      "O(N * L * log N), because there are O(N log N) string comparisons and each `strcmp` takes up to O(L) character checks",
      "O(N log N)",
      "O(L log L)",
      "O(N * L)"
    ],
    answer: "O(N * L * log N), because there are O(N log N) string comparisons and each `strcmp` takes up to O(L) character checks",
    explanation: "Comparison cost is ONLY O(1) for machine-word numbers; comparing strings, BigInts, or long tuples multiplies comparison count by `O(L)`!"
  },
  {
    id: 4,
    question: "In Sliding Window (`for (int r = 0; r < n; r++) { while (bad) l++; }`), why is the total Time Complexity O(N) instead of O(N^2)?",
    options: [
      "Because `l` starts at 0 and monotonically advances up to `n`, executing at most `n` total `while` body steps combined across ALL `r` iterations",
      "Because `while` loops always run once",
      "Because `r` steps by 2",
      "It actually IS O(N^2)"
    ],
    answer: "Because `l` starts at 0 and monotonically advances up to `n`, executing at most `n` total `while` body steps combined across ALL `r` iterations",
    explanation: "Counting worst-case inner iterations multiplied by outer iterations overestimates whenever the inner pointer is monotonic (amortized O(1) per outer step)."
  },
  {
    id: 5,
    question: "What is the exact complexity of `for (i = 0; i < N; i++) for (j = 0; j < 100; j++) sum += i;`?",
    options: [
      "O(N) — the inner bound `100` is a fixed constant independent of N!",
      "O(N^2)",
      "O(N log N)",
      "O(100^N)"
    ],
    answer: "O(N) — the inner bound `100` is a fixed constant independent of N!",
    explanation: "Two nested loops ONLY yield O(N^2) if BOTH bounds grow with `N`. Fixed `100 * N` drops the constant factor `100` to `O(N)`."
  },
  {
    id: 6,
    question: "What is the complexity of running `for (int i = 1; i <= N; i++) for (int j = i; j <= N; j += i) count++;` (Sieve-style divisor jumps)?",
    options: [
      "O(N log N) — because total iterations = N/1 + N/2 + N/3 + ... + N/N = N * H_n = Theta(N log N)",
      "O(N^2)",
      "O(N)",
      "O(N sqrt(N))"
    ],
    answer: "O(N log N) — because total iterations = N/1 + N/2 + N/3 + ... + N/N = N * H_n = Theta(N log N)",
    explanation: "Jumping `j += i` shrinks the inner loop by `1/i`, transforming naive O(N^2) nested iteration into Harmonic Sum O(N log N)."
  },
  {
    id: 7,
    question: "If a Graph algorithm traverses V vertices and E edges using an Adjacency List, what is the tight Time Complexity of standard BFS/DFS?",
    options: [
      "O(V + E) — you CANNOT drop `V` if the graph is disconnected/sparse (E = 0), nor drop `E` if the graph is dense (E = V^2)",
      "O(V * E)",
      "O(E) always",
      "O(V) always"
    ],
    answer: "O(V + E) — you CANNOT drop `V` if the graph is disconnected/sparse (E = 0), nor drop `E` if the graph is dense (E = V^2)",
    explanation: "Each vertex is enqueued once (O(V)) and each adjacency list edge is scanned once/twice (O(E)), giving O(V + E)."
  },
  {
    id: 8,
    question: "Suppose an algorithm counts factors by looping `for (long d = 1; d * d <= N; d++)`. What is its Time Complexity?",
    options: [
      "O(sqrt(N))",
      "O(log N)",
      "O(N)",
      "O(N^2)"
    ],
    answer: "O(sqrt(N))",
    explanation: "Stopping when `d^2 > N` restricts `d` up to `sqrt(N)`."
  },
  {
    id: 9,
    question: "What subtle bug happens if you write `for (int d = 1; d * d <= N; d++)` when N is near `2,147,483,647` (`INT_MAX`)?",
    options: [
      "`d * d` overflows 32-bit signed `int` once `d >= 46341`, causing Undefined Behavior / infinite loop! Writing `d <= N / d` or using `long long` avoids overflow",
      "`d++` becomes O(N)",
      "Division is O(N)",
      "Nothing happens in C"
    ],
    answer: "`d * d` overflows 32-bit signed `int` once `d >= 46341`, causing Undefined Behavior / infinite loop! Writing `d <= N / d` or using `long long` avoids overflow",
    explanation: "At `d = 46341`, `d * d` wraps negative on 32-bit signed `int`, making `d * d <= N` falsely true forever!"
  },
  {
    id: 10,
    question: "What is the Time Complexity of `for (i = N; i > 0; i /= 2) for (j = 0; j < i; j++) sum++;`?",
    options: [
      "O(N) — NOT O(N log N)! Because N + N/2 + N/4 + ... + 1 <= 2N = Theta(N)",
      "O(N log N)",
      "O(log N)",
      "O(N^2)"
    ],
    answer: "O(N) — NOT O(N log N)! Because N + N/2 + N/4 + ... + 1 <= 2N = Theta(N)",
    explanation: "Here `j` runs `i` times (which halves each step!), yielding a decaying geometric series bounded by `2N`, NOT `log N` full copies of `N`!"
  },
  {
    id: 11,
    question: "Compare the previous geometric decay with `for (i = 1; i < N; i *= 2) for (j = 0; j < N; j++) sum++;`. What is THIS one's complexity?",
    options: [
      "O(N log N) — because `j` runs ALL `N` times on EVERY one of the `log2(N)` outer steps!",
      "O(N)",
      "O(log N)",
      "O(N^2)"
    ],
    answer: "O(N log N) — because `j` runs ALL `N` times on EVERY one of the `log2(N)` outer steps!",
    explanation: "Watch the inner bound carefully: `j < i` decays geometrically -> O(N); `j < N` stays constant -> O(N log N)."
  },
  {
    id: 12,
    question: "In C++, why is `passByValue(vector<int> v, int n)` inside a recursion of depth N actually O(N^2) Time and O(N^2) Space?",
    options: [
      "Because passing `vector<int>` by value deep-copies all N elements at EVERY recursion level (`N` levels * `N` copy = O(N^2))!",
      "C++ converts vector copies to O(1) pointers automatically",
      "Vectors cannot be passed in recursion",
      "It stays O(N) time"
    ],
    answer: "Because passing `vector<int>` by value deep-copies all N elements at EVERY recursion level (`N` levels * `N` copy = O(N^2))!",
    explanation: "Hidden deep copies inside recursion frames (vectors, slices, substrings) multiply time and space unexpectedly; pass `const &` or pointers."
  },
  {
    id: 13,
    question: "What is the complexity of calling `binarySearch` inside a loop for every element of an unsorted array of size N (after sorting)?",
    options: [
      "Sorting O(N log N) + N binary searches O(N log N) = O(N log N) total",
      "O(N^2 log N)",
      "O(log N)",
      "O(N)"
    ],
    answer: "Sorting O(N log N) + N binary searches O(N log N) = O(N log N) total",
    explanation: "Sequential phases add (`O(N log N) + N * O(log N) = O(N log N)`)."
  },
  {
    id: 14,
    question: "A student runs `for (int i = 0; i < N; i++)` with `k = 1000000` print statements inside. Can Big-O distinguish `k = 2` vs `k = 1,000,000`?",
    options: [
      "NO — both simplify mathematically to O(N), yet in real execution the `10^6` constant makes one 500,000x slower!",
      "Yes — `O(1000000 * N)` is quadratic",
      "Yes — constants > 100 become O(N^2)",
      "Big-O automatically prints latency in ms"
    ],
    answer: "NO — both simplify mathematically to O(N), yet in real execution the `10^6` constant makes one 500,000x slower!",
    explanation: "Always pay attention to huge hidden constants (`26`, `256`, cache misses, syscalls) alongside Big-O."
  },
  {
    id: 15,
    question: "What is the Time Complexity of `int f(int n) { if (n <= 1) return 1; return f(n - 1) + f(n - 1); }` vs `return 2 * f(n - 1);`?",
    options: [
      "`f(n-1) + f(n-1)` spawns TWO recursive calls per node -> O(2^n), whereas `2 * f(n-1)` makes only ONE recursive call per depth -> O(n)!",
      "Both are O(2^n)",
      "Both are O(n)",
      "Both are O(n log n)"
    ],
    answer: "`f(n-1) + f(n-1)` spawns TWO recursive calls per node -> O(2^n), whereas `2 * f(n-1)` makes only ONE recursive call per depth -> O(n)!",
    explanation: "Calling the subproblem twice wastes exponential work recomputing identical values unless algebraic simplification or memoization is used."
  },
  {
    id: 16,
    question: "If `while (n > 0) { count += (n & 1); n >>= 1; }` runs on integer N, how many iterations occur?",
    options: [
      "floor(log2(N)) + 1 = O(log N) iterations (the number of bits in N!)",
      "O(N) iterations",
      "O(1) strictly",
      "O(sqrt(N)) iterations"
    ],
    answer: "floor(log2(N)) + 1 = O(log N) iterations (the number of bits in N!)",
    explanation: "Right-shifting divides N by 2 each iteration; for 32-bit `int` it is bounded by 32 steps, and for arbitrary precision N it is O(log N) bit length."
  },
  {
    id: 17,
    question: "Why does `String s = ''; for(i=0..n-1) s = s + c;` (immutable string concatenation inside a loop in Java/Python/naive C `strcat`) take O(N^2)?",
    options: [
      "Because creating an immutable copy of lengths `1 + 2 + ... + N` copies N(N+1)/2 characters total! Using StringBuilder / dynamic capacity doubling fixes it to O(N)",
      "Because strings are stored as trees",
      "Because ASCII comparisons take O(N)",
      "It takes O(N log N)"
    ],
    answer: "Because creating an immutable copy of lengths `1 + 2 + ... + N` copies N(N+1)/2 characters total! Using StringBuilder / dynamic capacity doubling fixes it to O(N)",
    explanation: "In C, calling `strcat(dest, src)` repeatedly scans from index 0 every time (`Shlemiel the painter's algorithm`) — O(N^2) unless maintaining a tail pointer!"
  },
  {
    id: 18,
    question: "When checking `O(1)` vs `O(N)` for deleting an element from an array vs a Doubly Linked List (given direct pointer to node), why must we be careful?",
    options: [
      "Array middle deletion shifts O(N) elements, whereas Doubly Linked List deletion GIVEN THE NODE POINTER is O(1) (finding the node by index first would still be O(N))",
      "Both are O(1) from index",
      "Linked List deletion is O(N^2)",
      "Array deletion is always O(1)"
    ],
    answer: "Array middle deletion shifts O(N) elements, whereas Doubly Linked List deletion GIVEN THE NODE POINTER is O(1) (finding the node by index first would still be O(N))",
    explanation: "Always check preconditions: 'delete node `ptr`' (O(1)) vs 'search value X and delete it' (O(N))."
  },
  {
    id: 19,
    question: "In complexity analysis, why is `for (int i = 2; i < n; i = i * i)` faster than `O(log n)`?",
    options: [
      "Because `i` SQUARES on each step (`2 -> 4 -> 16 -> 256 -> ... -> 2^(2^k) >= n`), solving `2^k = log2(n)` gives `k = O(log log n)`!",
      "It is O(sqrt(n))",
      "It is O(n^2)",
      "It is O(log n) because `i` multiplies"
    ],
    answer: "Because `i` SQUARES on each step (`2 -> 4 -> 16 -> 256 -> ... -> 2^(2^k) >= n`), solving `2^k = log2(n)` gives `k = O(log log n)`!",
    explanation: "Multiplying by constant `2` gives `log n`; squaring (`i * i` or `pow(i, 2)`) doubles the exponent each step, converging in `log log n` steps!"
  },
  {
    id: 20,
    question: "What happens if `for (int i = 1; i < n; i *= 2)` starts at `i = 0` by mistake?",
    options: [
      "`0 * 2` stays `0` forever -> INFINITE LOOP (not O(log N))!",
      "It runs log2(N) + 1 times",
      "C increments `i` to 1 automatically",
      "It runs O(1) times"
    ],
    answer: "`0 * 2` stays `0` forever -> INFINITE LOOP (not O(log N))!",
    explanation: "Multiplicative loops MUST start at a positive value `>= 1` (and squaring loops at `>= 2` since `1 * 1 == 1`!)."
  },
  {
    id: 21,
    question: "What is the complexity of `int count = 0; for(i=n; i>1; i=sqrt(i)) count++;`?",
    options: [
      "O(log log n) — repeated square roots invert repeated squaring: `n^(1/2^k) <= 2` -> `k = log2(log2 n)`!",
      "O(sqrt(n))",
      "O(log n)",
      "O(1)"
    ],
    answer: "O(log log n) — repeated square roots invert repeated squaring: `n^(1/2^k) <= 2` -> `k = log2(log2 n)`!",
    explanation: "Notice the symmetry: one `sqrt(n)` loop is `O(sqrt(n))`, while replacing `i` by `sqrt(i)` every step shrinks exponents exponentially in `O(log log n)`!"
  },
  {
    id: 22,
    question: "Suppose an algorithm sums `N` numbers where each number has `D` digits (arbitrary-precision BigInt addition). What is the true complexity in terms of `N` and `D`?",
    options: [
      "O(N * D) — adding two `D`-digit BigInts takes O(D) digit operations, NOT O(1)!",
      "O(N + D)",
      "O(N)",
      "O(D log D)"
    ],
    answer: "O(N * D) — adding two `D`-digit BigInts takes O(D) digit operations, NOT O(1)!",
    explanation: "O(1) arithmetic holds ONLY for fixed-width 32/64-bit machine words!"
  },
  {
    id: 23,
    question: "Why is `0/1 Knapsack DP` running in `O(n * W)` time called Pseudo-Polynomial rather than true Polynomial time?",
    options: [
      "Because `W` is a numeric value encoded in `b = log2(W)` input bits, so `O(n * W) = O(n * 2^b)` is exponential in the bit-length of `W`!",
      "Because DP uses arrays instead of recursion",
      "Because `n * W` is always O(n^2)",
      "Because 0/1 Knapsack cannot solve `W > 10`"
    ],
    answer: "Because `W` is a numeric value encoded in `b = log2(W)` input bits, so `O(n * W) = O(n * 2^b)` is exponential in the bit-length of `W`!",
    explanation: "True complexity measures input SIZE in bits/elements; an integer `W = 10^9` takes only 30 bits to write, yet causes `O(n * 10^9)` operations!"
  },
  {
    id: 24,
    question: "What is the Time Complexity of `for (i = 0; i < N; i++) for (j = 0; j < i; j++) for (k = 0; k < 100; k++)`?",
    options: [
      "O(N^2) — inner `100` is constant and `i`-dependent triangular loop gives `100 * N(N-1)/2 = Theta(N^2)`",
      "O(N^3)",
      "O(N^2 log N)",
      "O(N)"
    ],
    answer: "O(N^2) — inner `100` is constant and `i`-dependent triangular loop gives `100 * N(N-1)/2 = Theta(N^2)`",
    explanation: "Counting loop levels blindly (`3 loops = N^3`) is wrong; check whether each loop bound actually scales with N!"
  },
  {
    id: 25,
    question: "What happens if an outer loop runs `N` times and calls `break;` immediately on the FIRST check when a condition holds for `i = 0`?",
    options: [
      "Best Case is O(1), while Worst Case (condition never triggers) stays O(N)",
      "Complexity becomes O(1) in Worst Case too",
      "Complexity becomes O(N^2)",
      "`break` is ignored in complexity"
    ],
    answer: "Best Case is O(1), while Worst Case (condition never triggers) stays O(N)",
    explanation: "Always evaluate worst-case input configurations when `break` or `return` exits early."
  },
  {
    id: 26,
    question: "When converting a 2D coordinate grid `[rows R][cols C]` DFS traversal into Big-O, which expression is accurate?",
    options: [
      "O(R * C) time and up to O(R * C) space for `visited` / recursion",
      "O(R + C)",
      "O((R * C)^2)",
      "O(R^2)"
    ],
    answer: "O(R * C) time and up to O(R * C) space for `visited` / recursion",
    explanation: "The total number of cells/vertices is `V = R * C`, and each cell has at most 4 edges (`E <= 4RC`), so `O(V + E) = O(R * C)`."
  },
  {
    id: 27,
    question: "Why does allocating an empty array `int arr[N]` take O(1) in Stack allocation semantics vs O(N) if initialized with a `for` loop / `memset` / `calloc`?",
    options: [
      "Reserving stack frame space just moves the stack pointer `SP -= 4*N` in 1 instruction, whereas writing zeros across all `N` elements visits all `N` cells (`O(N)` time)",
      "`memset` takes O(1) hardware time for 100 GB",
      "Stack allocation is always O(N^2)",
      "Arrays allocate memory on disk"
    ],
    answer: "Reserving stack frame space just moves the stack pointer `SP -= 4*N` in 1 instruction, whereas writing zeros across all `N` elements visits all `N` cells (`O(N)` time)",
    explanation: "Note that writing zeros (`calloc`/`memset`) scales linearly with bytes written, while uninitialized stack-pointer subtraction is O(1) time (still O(N) Space!)."
  },
  {
    id: 28,
    question: "If Algorithm A is `O(n log n)` and Algorithm B is `O(n^1.5)`, which rule settles comparisons without guessing for large n?",
    options: [
      "Rewriting `n * log n` vs `n * sqrt(n)`: since `log n = o(sqrt(n))`, `O(n log n)` beats `O(n^1.5)` strictly as n grows",
      "`n^1.5` is smaller than `n log n`",
      "They are equal asymptotically",
      "`log n` equals `n^0.5`"
    ],
    answer: "Rewriting `n * log n` vs `n * sqrt(n)`: since `log n = o(sqrt(n))`, `O(n log n)` beats `O(n^1.5)` strictly as n grows",
    explanation: "Dividing out the common `n` leaves `log n` vs `n^0.5`, and any positive power `n^eps` beats `log n`."
  },
  {
    id: 29,
    question: "In C++, why should you prefer `if (adj[u].size() ...)` or adjacency lists instead of an adjacency matrix when scanning a vertex's neighbors inside BFS?",
    options: [
      "Adjacency Matrix scans ALL `V` columns per popped vertex (`O(V^2)` total), whereas Adjacency List inspects ONLY actual incident edges (`O(V + E)` total)!",
      "Adjacency Lists store edges sorted in O(1)",
      "Adjacency Matrix takes O(V^3) space",
      "Adjacency Lists avoid queues"
    ],
    answer: "Adjacency Matrix scans ALL `V` columns per popped vertex (`O(V^2)` total), whereas Adjacency List inspects ONLY actual incident edges (`O(V + E)` total)!",
    explanation: "Data structure choice directly changes loop complexity from `O(V^2)` to `O(V + E)` on sparse graphs."
  },
  {
    id: 30,
    question: "Which 3-question sanity check catches 95% of complexity analysis mistakes?",
    options: [
      "1) Are all independent input dimensions kept distinct (N, M, L, V, E)? 2) Do nested pointers move monotonically or multiply? 3) Do helper calls (`strlen`, copies, sorting) hide non-O(1) work?",
      "1) Count `for` keywords only 2) Ignore recursion 3) Assume `malloc` is free",
      "1) Replace every variable with N 2) Multiply everything",
      "1) Pick Best Case only"
    ],
    answer: "1) Are all independent input dimensions kept distinct (N, M, L, V, E)? 2) Do nested pointers move monotonically or multiply? 3) Do helper calls (`strlen`, copies, sorting) hide non-O(1) work?",
    explanation: "Checking dimensions, pointer monotonicity, and hidden function/copy costs prevents almost every textbook & interview complexity error."
  }
];

export default questions;
