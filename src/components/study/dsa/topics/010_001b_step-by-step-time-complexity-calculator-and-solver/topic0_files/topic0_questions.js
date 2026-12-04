const questions = [
  {
    id: 1,
    question: "What are the 5 standard steps to calculate Time Complexity `T(n)` of an iterative algorithm using the Frequency Count Method?",
    options: [
      "1) Identify input variable(s) n, 2) Assign unit cost per line, 3) Count execution frequency of every line, 4) Sum `cost * frequency` into T(n), 5) Drop lower-order terms and constant multipliers -> Theta(...)",
      "1) Run `clock()`, 2) Divide by 1000, 3) Guess Big-O",
      "1) Count total lines of C code, 2) Multiply by N",
      "1) Check RAM size, 2) Subtract lines of comments"
    ],
    answer: "1) Identify input variable(s) n, 2) Assign unit cost per line, 3) Count execution frequency of every line, 4) Sum `cost * frequency` into T(n), 5) Drop lower-order terms and constant multipliers -> Theta(...)",
    explanation: "The Frequency Count table converts any concrete algorithm cleanly into a mathematical polynomial/expression `T(n)`, then extracts asymptotic complexity."
  },
  {
    id: 2,
    question: "In `for (int i = 0; i < n; i++) sum += arr[i];` (`n >= 0`), how many times is the condition check `i < n` evaluated?",
    options: [
      "`n + 1` times (`n` True checks when `i = 0..n-1` plus `1` final False check when `i == n`)",
      "`n` times",
      "`n - 1` times",
      "`2 * n` times"
    ],
    answer: "`n + 1` times (`n` True checks when `i = 0..n-1` plus `1` final False check when `i == n`)",
    explanation: "A `for`/`while` condition must evaluate ONE extra time to discover the loop should stop and exit!"
  },
  {
    id: 3,
    question: "In that same loop `for (int i = 0; i < n; i++) sum += arr[i];`, how many times do `i = 0`, `i++`, and `sum += arr[i]` execute respectively?",
    options: [
      "`i = 0`: `1` time | `i++`: `n` times | `sum += arr[i]`: `n` times",
      "`i = 0`: `n` times | `i++`: `n + 1` times | `sum += arr[i]`: `n + 1` times",
      "All execute `n + 1` times",
      "All execute `1` time"
    ],
    answer: "`i = 0`: `1` time | `i++`: `n` times | `sum += arr[i]`: `n` times",
    explanation: "Initialization runs once before entering; increment and loop body execute ONLY on the `n` True iterations."
  },
  {
    id: 4,
    question: "What is the exact frequency sum `T(n)` for Swapping Two Variables `int t = a; a = b; b = t;`?",
    options: [
      "`1 + 1 + 1 = 3` steps -> `Theta(1)` (Constant)",
      "`3 * n` steps -> `Theta(n)`",
      "`0` steps",
      "`log(n)` steps"
    ],
    answer: "`1 + 1 + 1 = 3` steps -> `Theta(1)` (Constant)",
    explanation: "None of the three assignment statements depend on input size `n`, so `T(n) = 3 = Theta(1)`."
  },
  {
    id: 5,
    question: "If `for (int i = 1; i <= n; i++)` is changed from `i = 0; i < n` to `i = 1; i <= n`, how many times does the loop body run?",
    options: [
      "Still `n` times (`i = 1, 2, ..., n`), and the `i <= n` condition still runs `n + 1` times!",
      "`n + 1` body runs",
      "`n - 1` body runs",
      "`n^2` body runs"
    ],
    answer: "Still `n` times (`i = 1, 2, ..., n`), and the `i <= n` condition still runs `n + 1` times!",
    explanation: "For inclusive integer range `[L .. R]`, exact body iteration count is ALWAYS `R - L + 1` (`n - 1 + 1 = n`)."
  },
  {
    id: 6,
    question: "How many times does the loop body execute in `for (int i = 5; i <= 20; i++)`?",
    options: [
      "`20 - 5 + 1 = 16` iterations (`Theta(1)` constant)",
      "`20 - 5 = 15` iterations",
      "`21` iterations",
      "`5 * 20 = 100` iterations"
    ],
    answer: "`20 - 5 + 1 = 16` iterations (`Theta(1)` constant)",
    explanation: "Inclusive count `R - L + 1` avoids off-by-one frequency counting mistakes cleanly."
  },
  {
    id: 7,
    question: "Given `T(n) = 5n^3 + 12n^2 + 900n + 42`, what is the exact asymptotic complexity in Step 5?",
    options: [
      "`Theta(n^3)` (highest power term `n^3` dominates; constant coefficient `5` and lower terms `12n^2 + 900n + 42` drop)",
      "`Theta(n^2)`",
      "`Theta(5n^3)` (keep the 5)",
      "`Theta(n^6)`"
    ],
    answer: "`Theta(n^3)` (highest power term `n^3` dominates; constant coefficient `5` and lower terms `12n^2 + 900n + 42` drop)",
    explanation: "In Step 5, discard all additive lower-degree terms and drop the leading constant coefficient."
  },
  {
    id: 8,
    question: "Why do comments (`// increment counter`) and blank lines contribute `0` to frequency count `T(n)`?",
    options: [
      "Comments are stripped by the compiler lexer before generating machine instructions — they consume zero CPU time at runtime",
      "Comments run once in `O(1)`",
      "Comments take `O(n)`",
      "Only block comments take `0`"
    ],
    answer: "Comments are stripped by the compiler lexer before generating machine instructions — they consume zero CPU time at runtime",
    explanation: "Only executable runtime statements count toward `T(n)`."
  },
  {
    id: 9,
    question: "In nested independent loops `for (i=0; i<n; i++) { for (j=0; j<n; j++) x++; }`, how many times does the INNER loop header `j < n` execute in total?",
    options: [
      "`n * (n + 1) = n^2 + n` times (for each of `n` outer iterations, inner check runs `n + 1` times!)",
      "`n^2` times",
      "`(n + 1)^2` times",
      "`2 * n` times"
    ],
    answer: "`n * (n + 1) = n^2 + n` times (for each of `n` outer iterations, inner check runs `n + 1` times!)",
    explanation: "Distinguishing outer header (`n + 1`), inner header (`n * (n + 1)`), and inner body (`n * n`) gives 100% textbook precision for exam tables!"
  },
  {
    id: 10,
    question: "And in that nested square loop (`for i=0..n-1; for j=0..n-1; x++;`), how many times does `x++` (the inner body) run?",
    options: [
      "Exact `n * n = n^2` times, giving total `T(n) = 2n^2 + 3n + 2 = Theta(n^2)`",
      "`n^2 + n` times",
      "`n + 1` times",
      "`2^n` times"
    ],
    answer: "Exact `n * n = n^2` times, giving total `T(n) = 2n^2 + 3n + 2 = Theta(n^2)`",
    explanation: "Notice whether you include loop header `(n + 1)` terms or simplify early, both collapse identically to `Theta(n^2)`!"
  },
  {
    id: 11,
    question: "How many times does the inner statement execute in a Matrix Addition of dimensions `R` rows by `C` columns (`for i=0..R-1; for j=0..C-1; c[i][j]=a[i][j]+b[i][j];`)?",
    options: [
      "`R * C` times -> `Theta(R * C)` (Wait: `R` and `C` are TWO distinct input dimensions unless given `R == C == N`!)",
      "`Theta(R^2)`",
      "`Theta(R + C)`",
      "`Theta(C)`"
    ],
    answer: "`R * C` times -> `Theta(R * C)` (Wait: `R` and `C` are TWO distinct input dimensions unless given `R == C == N`!)",
    explanation: "Step 1 carefully records BOTH `R` and `C` when the matrix isn't guaranteed square."
  },
  {
    id: 12,
    question: "For `for (int i = 0; i < n; i += 2) sum += arr[i];` (step size = `2`), what is the frequency of `sum += arr[i]` and its Theta bound?",
    options: [
      "`ceil(n / 2)` executions -> `Theta(n)` (since dividing by constant `2` drops out in Step 5!)",
      "`log2(n)` -> `Theta(log n)`",
      "`n^2 / 2` -> `Theta(n^2)`",
      "`Theta(1)`"
    ],
    answer: "`ceil(n / 2)` executions -> `Theta(n)` (since dividing by constant `2` drops out in Step 5!)",
    explanation: "Additive constant strides (`i += 2`, `i += 5`, `i -= 3`) stay strictly Linear `Theta(n)`."
  },
  {
    id: 13,
    question: "What happens if an array has length `n = 0` in `for (int i = 0; i < n; i++) body;`?",
    options: [
      "Init `i = 0` runs 1 time, check `0 < 0` runs 1 time (False), body runs `0` times! Formula `n + 1` (`0 + 1 = 1`) still predicts the check count!",
      "Condition runs `0` times",
      "Body runs `1` time",
      "Infinite loop"
    ],
    answer: "Init `i = 0` runs 1 time, check `0 < 0` runs 1 time (False), body runs `0` times! Formula `n + 1` (`0 + 1 = 1`) still predicts the check count!",
    explanation: "Pre-test loops (`for`, `while`) always check their condition at least once (`0 + 1 = 1`); post-test loops (`do-while`) run body at least once!"
  },
  {
    id: 14,
    question: "Suppose `do { body; i++; } while (i < n);` starts at `i = 0` for `n >= 1`. How many times do `body` and `i < n` run?",
    options: [
      "Both `body` AND `i < n` run `n` times! (`do-while` checks AFTER each body iteration, so the `n`-th check evaluates False and exits without an extra `+1` check!)",
      "Check runs `n + 1` times",
      "Body runs `n + 1` times",
      "Both run `n - 1` times"
    ],
    answer: "Both `body` AND `i < n` run `n` times! (`do-while` checks AFTER each body iteration, so the `n`-th check evaluates False and exits without an extra `+1` check!)",
    explanation: "Comparing `while`/`for` (`n + 1` checks) vs `do-while` (`n` checks for `n >= 1`) builds crystal-clear precision."
  },
  {
    id: 15,
    question: "In Step 2, if a single line calls a helper function (`int m = findMax(arr, n);`), what unit cost MUST you assign to that line?",
    options: [
      "The time complexity `T_findMax(n) = Theta(n)` of `findMax`, NOT `1` unit step! Only primitive built-in CPU ops cost `1`!",
      "Always `1` step because it is written on one line of C",
      "Always `n^2` steps",
      "`0` steps"
    ],
    answer: "The time complexity `T_findMax(n) = Theta(n)` of `findMax`, NOT `1` unit step! Only primitive built-in CPU ops cost `1`!",
    explanation: "Calling `sort(arr, n)` (`O(n log n)`), `findMax(arr, n)` (`O(n)`), or `strlen(s)` (`O(L)`) on 1 line inherits the callee's full cost!"
  },
  {
    id: 16,
    question: "Why does `for (int i = 0; i < n; i++) if (find(arr, n, target)) ...` take `O(n^2)` even though there appears to be only ONE `for` loop in `main()`?",
    options: [
      "Because `find()` costs `O(n)` per call and executes `n` times (`n * O(n) = O(n^2)`!)",
      "Because `if` doubles loop count",
      "It actually takes `O(n)`",
      "Because `target` is `int`"
    ],
    answer: "Because `find()` costs `O(n)` per call and executes `n` times (`n * O(n) = O(n^2)`!)",
    explanation: "Multiplying loop frequency `n` by per-line cost `O(n)` reveals hidden quadratic complexity instantly in Step 4!"
  },
  {
    id: 17,
    question: "In Linear Search `for (i=0; i<n; i++) if (arr[i] == key) return i; return -1;`, why are Best-Case and Worst-Case frequency tables different?",
    options: [
      "Best Case (`arr[0] == key`): `return i` fires at `i = 0`, stopping frequency at `1` (`Theta(1)`). Worst Case (`key` absent): loop runs all `n` times (`Theta(n)`)",
      "Best Case runs `n` times; Worst runs `1`",
      "Frequency tables cannot change with input data",
      "Both produce `Theta(n)`"
    ],
    answer: "Best Case (`arr[0] == key`): `return i` fires at `i = 0`, stopping frequency at `1` (`Theta(1)`). Worst Case (`key` absent): loop runs all `n` times (`Theta(n)`)",
    explanation: "Whenever early `return`/`break` exists, compute separate frequency tables for Best Case and Worst Case!"
  },
  {
    id: 18,
    question: "If a single-line statement `arr[0] = 5;` sits OUTSIDE every loop, and a loop `for(i=0; i<n; i++)` sits below it, what is `T(n)`?",
    options: [
      "`1 + c*n` -> `Theta(n)` (the sequential `1` drops away as lower order)",
      "`1 * c*n = Theta(n)`",
      "`Theta(1)`",
      "`Theta(n^2)`"
    ],
    answer: "`1 + c*n` -> `Theta(n)` (the sequential `1` drops away as lower order)",
    explanation: "Sequential lines ADD; nested lines MULTIPLY."
  },
  {
    id: 19,
    question: "What is the exact frequency of `count++` in `for (i=1; i<=10; i++) for (j=1; j<=n; j++) count++;`?",
    options: [
      "`10 * n` -> `Theta(n)` (since outer `10` is a constant independent of `n`!)",
      "`10 * n^2` -> `Theta(n^2)`",
      "`10 + n`",
      "`Theta(1)`"
    ],
    answer: "`10 * n` -> `Theta(n)` (since outer `10` is a constant independent of `n`!)",
    explanation: "Constant loop `10` multiplies inner `n` into `10n`, which simplifies in Step 5 cleanly to `Theta(n)`."
  },
  {
    id: 20,
    question: "How many times does `x++` execute in `for (i = 0; i < n; i++) { for (j = 0; j < n; j++) x++; }` PLUS a sequential loop `for (k = 0; k < n; k++) x++;`?",
    options: [
      "`n^2 + n` executions -> Step 5 simplifies to `Theta(n^2)`!",
      "`n^3` executions",
      "`2 * n^2` executions",
      "`Theta(n)`"
    ],
    answer: "`n^2 + n` executions -> Step 5 simplifies to `Theta(n^2)`!",
    explanation: "Sum Rule across sequential blocks: `Theta(n^2) + Theta(n) = Theta(max(n^2, n)) = Theta(n^2)`."
  },
  {
    id: 21,
    question: "When checking `c = a*a + b*b + 2*a*b;` on integers, how many primitive RAM steps does it take?",
    options: [
      "Fixed constant (`4` multiplications + `2` additions + `1` assignment = `7` steps -> `Theta(1)`)",
      "`O(a + b)` steps",
      "`O(a * b)` steps",
      "`O(n^2)` steps"
    ],
    answer: "Fixed constant (`4` multiplications + `2` additions + `1` assignment = `7` steps -> `Theta(1)`)",
    explanation: "Fixed arithmetic expressions on word-sized numbers always count as constant `O(1)`."
  },
  {
    id: 22,
    question: "What common frequency error occurs when students count `for (int i = n - 1; i >= 0; i--) sum += a[i];`?",
    options: [
      "Thinking counting DOWN runs fewer steps — it STILL executes body `n` times and `i >= 0` check `n + 1` times (`Theta(n)` identically!)",
      "Counting down is `O(1)`",
      "Counting down is `O(log n)`",
      "Counting down runs `2n` times"
    ],
    answer: "Thinking counting DOWN runs fewer steps — it STILL executes body `n` times and `i >= 0` check `n + 1` times (`Theta(n)` identically!)",
    explanation: "Direction (`0 -> n-1` vs `n-1 -> 0`) changes index order, NOT total iteration count!"
  },
  {
    id: 23,
    question: "In Step 3, why is `int *arr = malloc(n * sizeof(int));` (without initialization) counted as `O(1)` Time while `calloc(n, sizeof(int))` / `for` initialization is `O(n)` Time?",
    options: [
      "`malloc` only requests an uninitialized block from allocator metadata (`O(1)` time steps, though `O(n)` space!), whereas `calloc` / a `for` loop writes `0` across all `n` cells (`O(n)` time)",
      "`malloc` takes `O(n^2)` time",
      "`calloc` takes `O(1)` time",
      "Both take `O(n log n)`"
    ],
    answer: "`malloc` only requests an uninitialized block from allocator metadata (`O(1)` time steps, though `O(n)` space!), whereas `calloc` / a `for` loop writes `0` across all `n` cells (`O(n)` time)",
    explanation: "Important distinction between reserving address space (`O(1)` time, `O(n)` space) vs writing every byte (`O(n)` time)."
  },
  {
    id: 24,
    question: "Given `T(n) = c1 * 1 + c2 * (n + 1) + c3 * n + c4 * n^2`, if `c4 = 0` vs `c4 > 0`, how does Step 5 change?",
    options: [
      "If `c4 = 0`, `n^2` disappears leaving `Theta(n)`; if `c4 > 0`, `c4 * n^2` dominates leaving `Theta(n^2)`!",
      "Always `Theta(n^2)` even if `c4 = 0`",
      "Always `Theta(n)`",
      "Always `Theta(1)`"
    ],
    answer: "If `c4 = 0`, `n^2` disappears leaving `Theta(n)`; if `c4 > 0`, `c4 * n^2` dominates leaving `Theta(n^2)`!",
    explanation: "Asymptotic constants must strictly be POSITIVE (`> 0`)."
  },
  {
    id: 25,
    question: "In Frequency Count Method, what if a statement inside `for (i = 0; i < n; i++)` has `if (i == 0)` protecting an `O(n)` operation?",
    options: [
      "Because `i == 0` is True ONLY ONCE across all `n` iterations, the `O(n)` branch runs `1 * O(n) = O(n)` total (`+ O(n)` loop checks -> STILL `O(n)`, NOT `O(n^2)`!)",
      "It runs `n * n = O(n^2)`",
      "It runs `O(1)`",
      "It runs `O(n log n)`"
    ],
    answer: "Because `i == 0` is True ONLY ONCE across all `n` iterations, the `O(n)` branch runs `1 * O(n) = O(n)` total (`+ O(n)` loop checks -> STILL `O(n)`, NOT `O(n^2)`!)",
    explanation: "Multiplying `frequency(if is true)` = `1` by `cost` = `n` avoids blind nesting mistakes!"
  },
  {
    id: 26,
    question: "How many total steps does `T(n) = 1 + (n+1) + n + 1` evaluate to at `n = 5` (matching our C demo)?",
    options: [
      "`2(5) + 3 = 13` steps (1 init + 6 cond + 5 body + 1 return = 13)",
      "`10` steps",
      "`25` steps",
      "`15` steps"
    ],
    answer: "`2(5) + 3 = 13` steps (1 init + 6 cond + 5 body + 1 return = 13)",
    explanation: "Instrumenting counters in C verifies your hand-derived polynomial `2n + 3` down to the exact integer!"
  },
  {
    id: 27,
    question: "Which notation best expresses an exact frequency polynomial like `T(n) = 3n + 4` when it holds on EVERY input of size `n`?",
    options: [
      "`Theta(n)` (tight bound — since `3n <= 3n+4 <= 7n` for all `n >= 1`)",
      "`o(n)` (Little-o)",
      "`omega(n)` (Little-omega)",
      "`O(1)`"
    ],
    answer: "`Theta(n)` (tight bound — since `3n <= 3n+4 <= 7n` for all `n >= 1`)",
    explanation: "Tight polynomials from exact frequency tables produce exact `Big-Theta` guarantees."
  },
  {
    id: 28,
    question: "If `for (int i = 0; i < n; i++)` is written WITHOUT braces (`for(i=0; i<n; i++);` note the semicolon bug!), what happens to the frequency of the next line `sum += a[i];`?",
    options: [
      "Classic C syntax trap! The loop runs empty `n` times (`Theta(n)`), then `sum += a[i]` runs ONLY ONCE (`i == n`, causing out-of-bounds read `a[n]`!)",
      "`sum += a[i]` still runs `n` times",
      "Compiler refuses trailing semicolon",
      "It runs `n^2` times"
    ],
    answer: "Classic C syntax trap! The loop runs empty `n` times (`Theta(n)`), then `sum += a[i]` runs ONLY ONCE (`i == n`, causing out-of-bounds read `a[n]`!)",
    explanation: "Stray semicolons after `for(...)` detach the loop body and cause subtle frequency & out-of-bounds bugs!"
  },
  {
    id: 29,
    question: "Why do textbooks sometimes write `c1 + c2*(n+1) + c3*n` with symbolic constants `c1, c2, c3` instead of guessing exact assembly instruction counts?",
    options: [
      "Different CPUs/compilers assign different cycle weights `c_k` per line, yet `c2 + c3` merges into a single constant `A` (`A*n + B = Theta(n)`), proving independence of machine constants!",
      "Because `c1` equals `n`",
      "Because C forbids numbers in formulas",
      "To confuse students"
    ],
    answer: "Different CPUs/compilers assign different cycle weights `c_k` per line, yet `c2 + c3` merges into a single constant `A` (`A*n + B = Theta(n)`), proving independence of machine constants!",
    explanation: "Symbolic constants `(c_k)` cleanly demonstrate why machine specifics disappear in Step 5."
  },
  {
    id: 30,
    question: "In summary, why should a student ALWAYS master the 5-Step Frequency Count Table before memorizing Big-O shortcuts?",
    options: [
      "Because Frequency Tables give you a mechanical, bug-proof recipe to derive exact `T(n)` for ANY unfamiliar algorithm — rather than guessing wrong on modified loops or helper calls",
      "Because Big-O shortcuts don't work on `O(n)`",
      "Because compilers require Frequency Tables",
      "To increase runtime complexity"
    ],
    answer: "Because Frequency Tables give you a mechanical, bug-proof recipe to derive exact `T(n)` for ANY unfamiliar algorithm — rather than guessing wrong on modified loops or helper calls",
    explanation: "Once you can tabulate cost × frequency cleanly, tricky nested loops, `if` branches, and helper calls become completely transparent."
  }
];

export default questions;
