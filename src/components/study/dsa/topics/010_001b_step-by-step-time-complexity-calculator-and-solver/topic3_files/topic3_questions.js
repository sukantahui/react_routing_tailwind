const questions = [
  {
    id: 1,
    question: "How do you derive the iteration count `k` of `for (int i = 1; i < n; i *= 2)` step by step?",
    options: [
      "After `k` steps, `i = 2^k`. Stopping when `2^k >= n` gives `k = ceil(log2 n) = Theta(log n)`",
      "After `k` steps, `i = 2 * k`, giving `Theta(n)`",
      "`i` runs `sqrt(n)` times",
      "`2^n` times"
    ],
    answer: "After `k` steps, `i = 2^k`. Stopping when `2^k >= n` gives `k = ceil(log2 n) = Theta(log n)`",
    explanation: "Writing `i(k)` as a function of step counter `k` immediately converts multiplicative loops into logarithm equations."
  },
  {
    id: 2,
    question: "Solve `for (int i = n; i > 0; i /= 2) for (int j = 0; j < i; j++) count++;` step by step!",
    options: [
      "Sum `n + n/2 + n/4 + ... + 1 = 2n * (1 - 1/2^...) < 2n = Theta(n)` (Geometric decay, NOT `O(n log n)`!)",
      "`Theta(n log n)`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "Sum `n + n/2 + n/4 + ... + 1 = 2n * (1 - 1/2^...) < 2n = Theta(n)` (Geometric decay, NOT `O(n log n)`!)",
    explanation: "Because inner trip count halves alongside `i`, the work shrinks geometrically to `<= 2n` total steps."
  },
  {
    id: 3,
    question: "Now flip ONLY the inner bound to `j < n`: `for (int i = n; i > 0; i /= 2) for (int j = 0; j < n; j++) count++;`. What is its complexity?",
    options: [
      "`n + n + ...` (`log2(n)` full rows of `n`) = `Theta(n log n)`!",
      "`Theta(n)`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "`n + n + ...` (`log2(n)` full rows of `n`) = `Theta(n log n)`!",
    explanation: "When inner `j < n` stays constant across all `log n` outer iterations, `log n` rows of `n` multiply to `Theta(n log n)`."
  },
  {
    id: 4,
    question: "Solve `for (int i = 1; i <= n; i *= 2) for (int j = 0; j < i; j++) count++;` (Notice `i` DOUBLES and `j < i`!).",
    options: [
      "`1 + 2 + 4 + 8 + ... + n = 2n - 1 = Theta(n)` (same geometric series `2n` summed in reverse!)",
      "`Theta(n log n)`",
      "`Theta(n^2)`",
      "`Theta(2^n)`"
    ],
    answer: "`1 + 2 + 4 + 8 + ... + n = 2n - 1 = Theta(n)` (same geometric series `2n` summed in reverse!)",
    explanation: "Notice why Dynamic Array doubling across `1, 2, 4, ..., n` copies only `2n` items total — the EXACT same geometric sum!"
  },
  {
    id: 5,
    question: "Solve `for (long long i = 2; i < n; i = i * i)` step by step!",
    options: [
      "`i(k) = 2^(2^k)`. Setting `2^(2^k) = n` -> `2^k = log2(n)` -> `k = log2(log2(n)) = Theta(log log n)`!",
      "`Theta(log n)`",
      "`Theta(sqrt(n))`",
      "`Theta(1)`"
    ],
    answer: "`i(k) = 2^(2^k)`. Setting `2^(2^k) = n` -> `2^k = log2(n)` -> `k = log2(log2(n)) = Theta(log log n)`!",
    explanation: "Squaring `i` doubles the exponent of 2 each step (`1 -> 2 -> 4 -> 8 -> ...`), converging in `log log n` steps."
  },
  {
    id: 6,
    question: "What happens if `for (int i = 1; i < n; i = i * i)` mistakenly initializes `i = 1` instead of `i = 2`?",
    options: [
      "`1 * 1` stays `1` forever -> INFINITE LOOP for any `n > 1`!",
      "Still `Theta(log log n)`",
      "Runs `n` times",
      "Runs `0` times"
    ],
    answer: "`1 * 1` stays `1` forever -> INFINITE LOOP for any `n > 1`!",
    explanation: "Fixed points (`0 * 2 == 0` for `*= 2`, and `1 * 1 == 1` for `i * i`) hang loops permanently if chosen as start values."
  },
  {
    id: 7,
    question: "Evaluate `for (int i = 1; i < n; i *= 2) for (int j = 1; j < n; j *= 2) op++;`:",
    options: [
      "`log2(n) * log2(n) = Theta((log n)^2)` (Wait: `log(n^2)` is `2 log n`, whereas `(log n)^2` is log-squared — NEVER confuse the two!)",
      "`Theta(log n)`",
      "`Theta(n log n)`",
      "`Theta(log log n)`"
    ],
    answer: "`log2(n) * log2(n) = Theta((log n)^2)` (Wait: `log(n^2)` is `2 log n`, whereas `(log n)^2` is log-squared — NEVER confuse the two!)",
    explanation: "`(log n)^2` is slightly larger than `log n` (`400` vs `20` for `n = 10^6`) yet vastly smaller than `sqrt(n)` (`1000`)."
  },
  {
    id: 8,
    question: "What is the complexity of `for (i = 1; i < n; i *= 2) for (j = 1; j <= i; j *= 2) op++;`?",
    options: [
      "`1 + 2 + 3 + ... + log2(n) = (log2 n * (log2 n + 1)) / 2 = Theta((log n)^2)`!",
      "`Theta(log n)`",
      "`Theta(n)`",
      "`Theta(n log n)`"
    ],
    answer: "`1 + 2 + 3 + ... + log2(n) = (log2 n * (log2 n + 1)) / 2 = Theta((log n)^2)`!",
    explanation: "Triangular sum over length `L = log2(n)` gives `L(L+1)/2 = Theta((log n)^2)`!"
  },
  {
    id: 9,
    question: "Solve `for (int i = 0; i < n; i++) for (int j = i; j < n; j *= 2) ...` when `i = 0`!",
    options: [
      "Infinite loop bug when `i = 0` (`j = 0; 0 *= 2` stays `0 < n` forever)! Starting `i = 1` makes it `Theta(n log n)`!",
      "`Theta(n log n)` starting at `i = 0`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "Infinite loop bug when `i = 0` (`j = 0; 0 *= 2` stays `0 < n` forever)! Starting `i = 1` makes it `Theta(n log n)`!",
    explanation: "Always verify initial values (`j >= 1` for `*= 2`, `j >= 2` for `j*j`) before assuming logarithmic runtime!"
  },
  {
    id: 10,
    question: "What is the complexity of `for (int i = 1; i <= n; i++) for (int j = i; j <= n; j *= 2) count++;`?",
    options: [
      "Sum `log2(n/i)` over `i = 1..n`... actually notice `sum_{i=1..n} (1 + log2(n/i))`: for `i > n/2` (`n/2` items), inner runs `1` time; for `n/4..n/2`, `2` times; total = `n*(1/2 + 2/4 + 3/8 + ...)` = `2n = Theta(n)`!!",
      "`Theta(n log n)`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "Sum `log2(n/i)` over `i = 1..n`... actually notice `sum_{i=1..n} (1 + log2(n/i))`: for `i > n/2` (`n/2` items), inner runs `1` time; for `n/4..n/2`, `2` times; total = `n*(1/2 + 2/4 + 3/8 + ...)` = `2n = Theta(n)`!!",
    explanation: "CLASSIC EXAM GEM! Starting `j = i` and doubling `j *= 2` up to `n` executes `1` step for `n/2` indices, `2` for `n/4`, converging by `sum(k / 2^k) = 2` to linear `Theta(n)`!"
  },
  {
    id: 11,
    question: "Compare that carefully with `for (i = 1; i <= n; i++) for (j = 1; j <= n; j *= 2)`: why is THIS one `Theta(n log n)` while starting `j = i` was `Theta(n)`?",
    options: [
      "Starting `j = 1` forces ALL `n` values of `i` to run the full `log2(n)` steps (`n * log n`), whereas starting `j = i` leaves `n/2` values at `1` step, `n/4` at `2` steps -> `2n = Theta(n)`!",
      "They are both `Theta(n log n)`",
      "They are both `Theta(n)`",
      "Starting `j = 1` is `Theta(n)`"
    ],
    answer: "Starting `j = 1` forces ALL `n` values of `i` to run the full `log2(n)` steps (`n * log n`), whereas starting `j = i` leaves `n/2` values at `1` step, `n/4` at `2` steps -> `2n = Theta(n)`!",
    explanation: "Notice how just starting `j = i` instead of `j = 1` changes `Theta(n log n)` cleanly down to `Theta(n)`!"
  },
  {
    id: 12,
    question: "Solve `for (i = n; i > 1; i = (int)sqrt(i)) count++;`!",
    options: [
      "`n^(1 / 2^k) <= 2` -> `2^k >= log2(n)` -> `k = log2(log2(n)) = Theta(log log n)`",
      "`Theta(sqrt(n))`",
      "`Theta(log n)`",
      "`Theta(1)`"
    ],
    answer: "`n^(1 / 2^k) <= 2` -> `2^k >= log2(n)` -> `k = log2(log2(n)) = Theta(log log n)`",
    explanation: "Repeated square-rooting shrinks exponents by half each iteration, taking `O(log log n)` steps."
  },
  {
    id: 13,
    question: "Evaluate `while (n > 1) { n = n / 10; }`:",
    options: [
      "`log10(n) = (1 / log2 10) * log2(n) = Theta(log n)` (base 10 differs only by constant `~0.301`)",
      "`Theta(n / 10)`",
      "`Theta(log10 n)` which is strictly smaller than `O(log2 n)`",
      "`Theta(1)`"
    ],
    answer: "`log10(n) = (1 / log2 10) * log2(n) = Theta(log n)` (base 10 differs only by constant `~0.301`)",
    explanation: "Counts decimal digits of integer `n` in `Theta(log n)` time."
  },
  {
    id: 14,
    question: "What is the complexity of `for (int i = 1; i < (1 << n); i *= 2)` (Notice upper bound is `2^n` (`1 << n`)!)?",
    options: [
      "`log2(2^n) = n` iterations -> `Theta(n)` Linear (NOT `Theta(log n)` and NOT `Theta(2^n)`!)",
      "`Theta(2^n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "`log2(2^n) = n` iterations -> `Theta(n)` Linear (NOT `Theta(log n)` and NOT `Theta(2^n)`!)",
    explanation: "Doubling `i *= 2` takes `log2(upper_bound)`, and `log2(2^n)` cancels to `n`!"
  },
  {
    id: 15,
    question: "Now compare: `for (int i = 0; i < (1 << n); i++)` (`i++` linear step up to `2^n`!):",
    options: [
      "`Theta(2^n)` Exponential (iterating every bitmask from `0` to `2^n - 1` by `+1`)",
      "`Theta(n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "`Theta(2^n)` Exponential (iterating every bitmask from `0` to `2^n - 1` by `+1`)",
    explanation: "`i++` visits ALL `2^n` integers, whereas `i *= 2` visits ONLY `n` powers of two."
  },
  {
    id: 16,
    question: "Solve `for (int i = 1; i <= n; i = i * 2) op();` followed sequentially by `for (int j = 0; j < n; j++) op();`:",
    options: [
      "`Theta(log n) + Theta(n) = Theta(n)` (linear dominates logarithmic sequentially!)",
      "`Theta(n log n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "`Theta(log n) + Theta(n) = Theta(n)` (linear dominates logarithmic sequentially!)",
    explanation: "Remember Sum Rule vs Product Rule: sequential -> `max(log n, n) = n`; nested -> `n * log n`."
  },
  {
    id: 17,
    question: "What is the complexity of `int i = 2; while (i <= n) { i = pow(i, 3); }` (cubing `i` each step)?",
    options: [
      "`i(k) = 2^(3^k) = n -> 3^k = log2(n) -> k = log3(log2(n)) = Theta(log log n)`!",
      "`Theta(log n)`",
      "`Theta(n^(1/3))`",
      "`Theta(n^3)`"
    ],
    answer: "`i(k) = 2^(3^k) = n -> 3^k = log2(n) -> k = log3(log2(n)) = Theta(log log n)`!",
    explanation: "Whether squaring (`2^k`) or cubing (`3^k`), constant exponentiation bases collapse via change-of-base into `Theta(log log n)`."
  },
  {
    id: 18,
    question: "Evaluate `for (i = n; i >= 1; i /= 2) { for (j = 1; j <= i; j *= 2) op++; }` (BOTH loops divide/multiply!).",
    options: [
      "Outer `i` takes values `n, n/2, ..., 1` (`log n` steps); inner `j` takes `log2(i)` steps -> `log(n) + (log n - 1) + ... + 1 = Theta((log n)^2)`!",
      "`Theta(log n)`",
      "`Theta(n)`",
      "`Theta(n log n)`"
    ],
    answer: "Outer `i` takes values `n, n/2, ..., 1` (`log n` steps); inner `j` takes `log2(i)` steps -> `log(n) + (log n - 1) + ... + 1 = Theta((log n)^2)`!",
    explanation: "Substituting `L = log2(n)` gives triangle `L + (L-1) + ... + 1 = L(L+1)/2 = Theta((log n)^2)`."
  },
  {
    id: 19,
    question: "Solve `for (i = 2; i <= n; i = i * i) for (j = 0; j < n; j++) op++;`:",
    options: [
      "`Theta(n log log n)` (`log log n` outer steps × `n` inner steps!)",
      "`Theta(n log n)`",
      "`Theta(n)`",
      "`Theta(log log n)`"
    ],
    answer: "`Theta(n log log n)` (`log log n` outer steps × `n` inner steps!)",
    explanation: "Independent product of `O(log log n)` and `O(n)`!"
  },
  {
    id: 20,
    question: "Solve `for (i = 2; i <= n; i = i * i) for (j = 0; j < i; j++) op++;` (Careful! `j < i` while `i` SQUARES!).",
    options: [
      "Sum `2 + 4 + 16 + 256 + ... + n`: last term `n` dominates exponentially faster than geometric doubling! Previous term is only `sqrt(n)`, so total sum = `Theta(n)`!!",
      "`Theta(n log log n)`",
      "`Theta(n^2)`",
      "`Theta(n log n)`"
    ],
    answer: "Sum `2 + 4 + 16 + 256 + ... + n`: last term `n` dominates exponentially faster than geometric doubling! Previous term is only `sqrt(n)`, so total sum = `Theta(n)`!!",
    explanation: "At the final step `n`, total prior iterations were `< sqrt(n) * 2 = O(sqrt(n))`, dwarfed completely by the final `n` -> `Theta(n)`!"
  },
  {
    id: 21,
    question: "Why does integer division `i = i / 2` in C ALWAYS converge to `0` (`while (i > 0)`) instead of getting stuck at fractional `0.5`?",
    options: [
      "Integer division truncates toward zero, so `1 / 2 == 0` cleanly terminates `while (i > 0)` after `floor(log2 n) + 1` iterations",
      "Because `1 / 2 == 1` in C",
      "Because `i` turns into a `double`",
      "`while (i >= 0)` also stops at `0`"
    ],
    answer: "Integer division truncates toward zero, so `1 / 2 == 0` cleanly terminates `while (i > 0)` after `floor(log2 n) + 1` iterations",
    explanation: "Careful: `while (i >= 0) i /= 2;` WOULD infinite-loop at `0 / 2 == 0` — always use `i > 0`!"
  },
  {
    id: 22,
    question: "What happens if `for (int i = 1; i < n; i += i)` uses `i += i` instead of `i *= 2`?",
    options: [
      "`i + i == 2 * i` identically! Exact same `Theta(log n)` growth!",
      "`i += i` is `Theta(n)`",
      "`i += i` is `Theta(n^2)`",
      "`i += i` is `Theta(1)`"
    ],
    answer: "`i + i == 2 * i` identically! Exact same `Theta(log n)` growth!",
    explanation: "Adding a variable to itself (`i += i` or `i <<= 1`) doubles it just like `i *= 2`."
  },
  {
    id: 23,
    question: "What is the complexity of `int cnt = 0; for (i = 1; i < n; i = i + i) for (j = 1; j < n; j += j) for (k = 0; k < 5; k++) cnt++;`?",
    options: [
      "`log2(n) * log2(n) * 5 = Theta((log n)^2)`",
      "`Theta(log n)`",
      "`Theta(n (log n)^2)`",
      "`Theta(n)`"
    ],
    answer: "`log2(n) * log2(n) * 5 = Theta((log n)^2)`",
    explanation: "Constant `5` drops, leaving two independent `log n` loops multiplied together."
  },
  {
    id: 24,
    question: "How many iterations execute in `for (int i = 1; i <= n; i *= 2)` at `n = 1,000,000`?",
    options: [
      "`20` iterations (`i = 1, 2, 4, ..., 524288`; next `1048576 > 10^6` stops loop)",
      "`500,000` iterations",
      "`1,000` iterations",
      "`100` iterations"
    ],
    answer: "`20` iterations (`i = 1, 2, 4, ..., 524288`; next `1048576 > 10^6` stops loop)",
    explanation: "`2^19 = 524,288 <= 10^6`, giving 20 values (`2^0` to `2^19`)."
  },
  {
    id: 25,
    question: "Evaluate `for (int i = 1; i <= n; i++) { int j = i; while (j > 1) j /= 3; }`: step-by-step exact sum?",
    options: [
      "For each `i`, `while` takes `log3(i)` steps -> `sum_{i=1..n} log3(i) = Theta(log(n!)) = Theta(n log n)`",
      "`Theta(n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "For each `i`, `while` takes `log3(i)` steps -> `sum_{i=1..n} log3(i) = Theta(log(n!)) = Theta(n log n)`",
    explanation: "Notice dividing `i` down (`j /= 3`) starts from `i`, so top `n/2` elements take `>= log3(n/2)` steps -> `Theta(n log n)`!"
  },
  {
    id: 26,
    question: "What about `for (int i = n; i >= 1; i /= 2)` with `if (i % 2 == 1) for (j = 0; j < n; j++)`?",
    options: [
      "Worst Case (`n = 2^k - 1 = 111...1` in binary!): EVERY `n/2` division stays odd! So the `O(n)` inner loop runs ALL `log2(n)` times -> Worst Case `Theta(n log n)`! Best Case (`n = 2^k`): `i % 2 == 1` triggers ONLY once at `i = 1` -> `Theta(n)`!",
      "Always `Theta(n)`",
      "Always `Theta(log n)`",
      "Always `Theta(n^2)`"
    ],
    answer: "Worst Case (`n = 2^k - 1 = 111...1` in binary!): EVERY `n/2` division stays odd! So the `O(n)` inner loop runs ALL `log2(n)` times -> Worst Case `Theta(n log n)`! Best Case (`n = 2^k`): `i % 2 == 1` triggers ONLY once at `i = 1` -> `Theta(n)`!",
    explanation: "Testing `n = 2^k` vs `n = 2^k - 1` reveals bit-dependent Best (`O(n)`) vs Worst (`O(n log n)`) cases cleanly!"
  },
  {
    id: 27,
    question: "If `i` increases by `i = i + (int)sqrt(i)` (`i` starts at `1`), no wait — `for (int i = 1; i <= n; i *= 1.5)` (multiplicative factor `1.5` in floating point), what is its asymptotic order?",
    options: [
      "`Theta(log n)` — specifically `log_{1.5}(n)`, differing from `log2(n)` only by constant `1 / log2(1.5) ≈ 1.71`!",
      "`Theta(n)`",
      "`Theta(sqrt(n))`",
      "`Theta(n log n)`"
    ],
    answer: "`Theta(log n)` — specifically `log_{1.5}(n)`, differing from `log2(n)` only by constant `1 / log2(1.5) ≈ 1.71`!",
    explanation: "Any constant multiplier `r > 1` yields logarithmic convergence `log_r(n) = Theta(log n)`."
  },
  {
    id: 28,
    question: "What complexity does `for (int i = 1; i <= n; i = 2 * i + 1)` have?",
    options: [
      "`1, 3, 7, 15, ..., 2^k - 1`: still `2^k - 1 >= n` -> `Theta(log n)`!",
      "`Theta(n)`",
      "`Theta(n log n)`",
      "`Theta(2^n)`"
    ],
    answer: "`1, 3, 7, 15, ..., 2^k - 1`: still `2^k - 1 >= n` -> `Theta(log n)`!",
    explanation: "Adding `+1` on top of doubling only slightly accelerates reaching `n`, preserving `Theta(log n)`."
  },
  {
    id: 29,
    question: "Which common error turns `n + n/2 + n/4 + ... + 1` into a wrong `O(n log n)` answer on student exam scripts?",
    options: [
      "Seeing two loops (`i /= 2` outer and `j < i` inner) and blindly multiplying `(log n) * (n)` instead of noticing the inner bound `i` shrinks geometrically per step!",
      "Forgetting `n + 1` loop checks",
      "Assuming `i = 1` loops forever",
      "Dividing `n` by `log n`"
    ],
    answer: "Seeing two loops (`i /= 2` outer and `j < i` inner) and blindly multiplying `(log n) * (n)` instead of noticing the inner bound `i` shrinks geometrically per step!",
    explanation: "Checking whether the inner limit is fixed (`n` -> `n log n`) or decaying (`i` -> `2n = O(n)`) fixes one of the top DSA exam traps."
  },
  {
    id: 30,
    question: "Summarize all 4 loop-solving patterns from Topic 3:",
    options: [
      "1) `i *= c` / `i /= c` -> `Theta(log n)`; 2) `j < n` inside `i *= 2` -> `Theta(n log n)`; 3) `j < i` inside `i /= 2` or `i *= 2` -> Geometric sum `2n` = `Theta(n)`; 4) `i = i * i` -> `Theta(log log n)`",
      "All multiplicative loops are `Theta(n log n)`",
      "Squaring loops are `Theta(n^2)`",
      "Geometric series always diverges to `n^2`"
    ],
    answer: "1) `i *= c` / `i /= c` -> `Theta(log n)`; 2) `j < n` inside `i *= 2` -> `Theta(n log n)`; 3) `j < i` inside `i /= 2` or `i *= 2` -> Geometric sum `2n` = `Theta(n)`; 4) `i = i * i` -> `Theta(log log n)`",
    explanation: "Applying `i(k) = limit` and checking geometric series convergence cleanly solves every non-linear loop."
  }
];

export default questions;
