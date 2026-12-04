const questions = [
  {
    id: 1,
    question: "A function executes an `O(N log N)` block followed sequentially by an `O(N^2)` block, followed by an `O(N)` block. What is its total Time Complexity?",
    options: [
      "`O(N^2)` — by the Sum Rule, sequential blocks add and simplify to `max(N log N, N^2, N) = O(N^2)`",
      "`O(N^4 log N)`",
      "`O(N^3)`",
      "`O(N)`"
    ],
    answer: "`O(N^2)` — by the Sum Rule, sequential blocks add and simplify to `max(N log N, N^2, N) = O(N^2)`",
    explanation: "Sequential blocks ADD (`T1 + T2 + T3`), never multiply; only nested blocks multiply."
  },
  {
    id: 2,
    question: "What is the Worst-Case complexity of `if (isSorted(arr, n)) return 0; else selectionSort(arr, n);` where `isSorted` is `O(n)` and `selectionSort` is `O(n^2)`?",
    options: [
      "`O(n^2)` — `O(n)` condition cost + `max(O(1), O(n^2))` = `O(n^2)` (Note Best Case if already sorted is `O(n)`!)",
      "`O(n)` always",
      "`O(n^3)`",
      "`O(1)`"
    ],
    answer: "`O(n^2)` — `O(n)` condition cost + `max(O(1), O(n^2))` = `O(n^2)` (Note Best Case if already sorted is `O(n)`!)",
    explanation: "Remember to ALWAYS include the `T_cond` evaluation cost (`O(n)` for `isSorted`) BEFORE comparing `max(T_if, T_else)`!"
  },
  {
    id: 3,
    question: "Compute exact operations of `if (arr[0] == 5) { for(i=0; i<n; i++) ... } else { for(i=0; i<n; i++) for(j=0; j<n; j++) ... }`:",
    options: [
      "Best Case (if `arr[0] == 5`): `Theta(n)`; Worst Case (`arr[0] != 5`): `Theta(n^2)`",
      "Worst Case is `Theta(n)`",
      "Worst Case is `Theta(n^3)`",
      "Both Best and Worst are `Theta(n^2)`"
    ],
    answer: "Best Case (if `arr[0] == 5`): `Theta(n)`; Worst Case (`arr[0] != 5`): `Theta(n^2)`",
    explanation: "Branch condition `arr[0] == 5` is `O(1)`, splitting execution cleanly into linear vs quadratic paths."
  },
  {
    id: 4,
    question: "What is the complexity of `for (i = 0; i < N; i++) { for (j = 0; j < N; j++) { for (k = 0; k < 25; k++) op++; } }`?",
    options: [
      "`Theta(N^2)` — NOT `Theta(N^3)`! Because the innermost loop bound `25` is constant (`25 * N^2 = Theta(N^2)`)",
      "`Theta(N^3)`",
      "`Theta(N)`",
      "`Theta(25^N)`"
    ],
    answer: "`Theta(N^2)` — NOT `Theta(N^3)`! Because the innermost loop bound `25` is constant (`25 * N^2 = Theta(N^2)`)",
    explanation: "Three nested `for` loops ONLY produce `N^3` when ALL THREE bounds scale with `N`."
  },
  {
    id: 5,
    question: "In `for (i = 0; i < A; i++) for (j = 0; j < B; j++) sum += mat[i][j];`, why is it `Theta(A * B)` instead of `Theta(N^2)` or `Theta(A)`?",
    options: [
      "Because `A` and `B` are independent dimensions of the matrix; unless `A == B`, collapsing `A * B` loses crucial dimension scaling (e.g. `1 x 10^6` vs `10^3 x 10^3`)",
      "Because `mat[i][j]` takes `O(A)`",
      "It actually equals `Theta(A + B)`",
      "Constant `A` drops"
    ],
    answer: "Because `A` and `B` are independent dimensions of the matrix; unless `A == B`, collapsing `A * B` loses crucial dimension scaling (e.g. `1 x 10^6` vs `10^3 x 10^3`)",
    explanation: "Independent nested loops multiply their exact bounds (`A * B`)."
  },
  {
    id: 6,
    question: "How many times does `op++` execute in `for (i = 0; i < n/2; i++) for (j = 0; j < n/3; j++) op++;`?",
    options: [
      "`(n/2) * (n/3) = n^2 / 6 = Theta(n^2)` (constant `1/6` drops!)",
      "`Theta(n)`",
      "`Theta(n^6)`",
      "`Theta(n log n)`"
    ],
    answer: "`(n/2) * (n/3) = n^2 / 6 = Theta(n^2)` (constant `1/6` drops!)",
    explanation: "Scaling loop limits by fractions (`n/2`, `n/3`) lowers constants (`1/6`), NOT the `n^2` degree."
  },
  {
    id: 7,
    question: "Compute the complexity of `for (i = 1; i <= n; i++) op1();` followed by `for (j = 1; j <= m; j++) op2();`:",
    options: [
      "`Theta(n + m)` (sequential distinct inputs add)",
      "`Theta(n * m)`",
      "`Theta(n)`",
      "`Theta(n^2)`"
    ],
    answer: "`Theta(n + m)` (sequential distinct inputs add)",
    explanation: "Sequential loops over separate arrays/lists cost `n + m`, whereas nested loops over them cost `n * m`."
  },
  {
    id: 8,
    question: "What is the complexity of multiplying two rectangular matrices `A[P][Q]` and `B[Q][R]` using 3 standard nested loops?",
    options: [
      "`Theta(P * Q * R)` (`P` rows × `R` cols output cells, each summing `Q` products)",
      "`Theta(P + Q + R)`",
      "`Theta(P^3)`",
      "`Theta(Q^2)`"
    ],
    answer: "`Theta(P * Q * R)` (`P` rows × `R` cols output cells, each summing `Q` products)",
    explanation: "Notice `(1 x N) * (N x 1)` is just `O(N)`, whereas `(N x N) * (N x N)` is `O(N^3)` — `Theta(P*Q*R)` predicts every case!"
  },
  {
    id: 9,
    question: "Suppose `for (i = 0; i < n; i++) { for (j = 0; j < n; j++) x++; }` is followed by `for (k = 0; k < n; k++) { for (l = 0; l < n; l++) for (m = 0; m < n; m++) y++; }`. Total complexity?",
    options: [
      "`n^2 + n^3 = Theta(n^3)` (Sum Rule keeps higher degree `n^3`!)",
      "`Theta(n^5)`",
      "`Theta(n^2)`",
      "`Theta(n^6)`"
    ],
    answer: "`n^2 + n^3 = Theta(n^3)` (Sum Rule keeps higher degree `n^3`!)",
    explanation: "Never multiply sequential loops together (`n^2 * n^3` would be wrong!); add them (`n^2 + n^3`) and take the dominant term (`n^3`)."
  },
  {
    id: 10,
    question: "What is the complexity of `for (i = 0; i < n; i += 3) for (j = 0; j < n; j += 5) count++;`?",
    options: [
      "`(n/3) * (n/5) = n^2 / 15 = Theta(n^2)`",
      "`Theta(n^2 log n)`",
      "`Theta(n)`",
      "`Theta(1)`"
    ],
    answer: "`(n/3) * (n/5) = n^2 / 15 = Theta(n^2)`",
    explanation: "Any constant additive stride (`i += 3`, `j += 5`) keeps each loop linear `O(n)`, so their product stays `O(n^2)`."
  },
  {
    id: 11,
    question: "If `if (cond)` costs `O(n^2)`, `then` branch costs `O(n)`, and `else` branch costs `O(n log n)`, what is the overall Worst-Case complexity?",
    options: [
      "`O(n^2)` — because `cond` ITSELF runs unconditionally (`O(n^2) + max(O(n), O(n log n)) = O(n^2)`!)",
      "`O(n log n)`",
      "`O(n)`",
      "`O(n^3)`"
    ],
    answer: "`O(n^2)` — because `cond` ITSELF runs unconditionally (`O(n^2) + max(O(n), O(n log n)) = O(n^2)`!)",
    explanation: "Hidden expensive condition checks (`if (hasDuplicates(arr, n))` or `while (i < strlen(s))`) can dominate both `if` and `else` bodies!"
  },
  {
    id: 12,
    question: "What happens if an outer loop `for (i = 0; i < n; i++)` contains TWO SEQUENTIAL inner loops (`for j=0..n-1` followed by `for k=0..n-1`)?",
    options: [
      "Outer `n` * `(inner1 n + inner2 n)` = `n * (2n) = 2n^2 = Theta(n^2)`!",
      "`Theta(n^3)`",
      "`Theta(n)`",
      "`Theta(n^4)`"
    ],
    answer: "Outer `n` * `(inner1 n + inner2 n)` = `n * (2n) = 2n^2 = Theta(n^2)`!",
    explanation: "Evaluate inside-out cleanly: sequential sibling loops `j` and `k` ADD (`n + n = 2n`), then multiply by enclosing outer loop `n`!"
  },
  {
    id: 13,
    question: "What is the complexity of `switch (x)` with 20 `case` branches, where 19 cases take `O(1)` and 1 case loops `0..n-1`?",
    options: [
      "Worst Case = `O(n)`, Best Case = `O(1)`",
      "Worst Case = `O(20 * n)` = `O(n^2)`",
      "Always `O(1)`",
      "Always `O(20)`"
    ],
    answer: "Worst Case = `O(n)`, Best Case = `O(1)`",
    explanation: "`switch` jumps to ONE matching case in `O(1)` (not all 20!), taking `max` over branches for Worst Case."
  },
  {
    id: 14,
    question: "In `for (i = 0; i < n; i++) { for (j = 0; j < n; j++) { if (arr[i] == target) break; } }`, what if `target` NEVER appears in `arr` vs ALWAYS at index `0`?",
    options: [
      "Worst Case (`target` not found): `break` never fires -> `Theta(n^2)`; Even if `arr[0] == target`: `i = 0` breaks immediately (`j` runs 1 time), YET `i = 1..n-1` run `n` times each -> still `Theta(n^2)`!",
      "It drops to `O(n)` if `arr[0] == target`",
      "Always `O(1)`",
      "Always `O(n)`"
    ],
    answer: "Worst Case (`target` not found): `break` never fires -> `Theta(n^2)`; Even if `arr[0] == target`: `i = 0` breaks immediately (`j` runs 1 time), YET `i = 1..n-1` run `n` times each -> still `Theta(n^2)`!",
    explanation: "Notice `break` ONLY exits the innermost `j` loop; checking `arr[i] == target` doesn't stop outer iterations `i = 1..n-1`!"
  },
  {
    id: 15,
    question: "How many times does `sum++` run in `for (i = -n; i <= n; i++) for (j = -n; j <= n; j++) sum++;`?",
    options: [
      "`(2n + 1) * (2n + 1) = 4n^2 + 4n + 1 = Theta(n^2)`",
      "`Theta(n)`",
      "`0` times because `-n` is negative",
      "`Theta(n^3)`"
    ],
    answer: "`(2n + 1) * (2n + 1) = 4n^2 + 4n + 1 = Theta(n^2)`",
    explanation: "Symmetric ranges `[-n .. +n]` have exact length `2n + 1` per axis."
  },
  {
    id: 16,
    question: "When checking if ANY element of `A[N]` appears in `B[M]`, what is the nested loop Time Complexity vs Hash-Set Time Complexity?",
    options: [
      "Nested loop: `O(N * M)`; Hash-Set (hash smaller or `A`, probe `B`): `O(N + M)` expected!",
      "Nested loop: `O(N + M)`",
      "Hash Set: `O(N * M)`",
      "Both `O(N^2)`"
    ],
    answer: "Nested loop: `O(N * M)`; Hash-Set (hash smaller or `A`, probe `B`): `O(N + M)` expected!",
    explanation: "Replacing the inner `M`-scan with `O(1)` hash lookup turns Product `N * M` into Sum `N + M`!"
  },
  {
    id: 17,
    question: "What is the complexity of 4 deeply nested independent loops each running `0 .. n-1` (`n = 50` max safe)?",
    options: [
      "`Theta(n^4)` (since `n * n * n * n = n^4`)",
      "`Theta(4 * n)`",
      "`Theta(n^2)`",
      "`Theta(2^n)`"
    ],
    answer: "`Theta(n^4)` (since `n * n * n * n = n^4`)",
    explanation: "`k` independent `n`-loops multiply into `Theta(n^k)`."
  },
  {
    id: 18,
    question: "Suppose `for (i = 0; i < n; i++) { for (j = 0; j < n; j++) op(); return; }`. Watch that `return;` inside `i`! What is the actual Time Complexity?",
    options: [
      "`Theta(n)`! Because `return;` exits the ENTIRE function after ONLY `i = 0` finishes its single inner `j` loop!",
      "`Theta(n^2)`",
      "`Theta(1)`",
      "`Theta(n^3)`"
    ],
    answer: "`Theta(n)`! Because `return;` exits the ENTIRE function after ONLY `i = 0` finishes its single inner `j` loop!",
    explanation: "Tracing control flow (`return`, `break`, `continue`) line by line prevents overlooking early exits!"
  },
  {
    id: 19,
    question: "And what if `continue;` replaces `return;` in `for (i=0; i<n; i++) { if (i % 2 == 0) continue; for (j=0; j<n; j++) op(); }`?",
    options: [
      "Only the `n/2` odd values of `i` enter the inner loop -> `(n/2) * n = n^2 / 2 = Theta(n^2)`!",
      "`Theta(n)`",
      "`Theta(1)`",
      "`Theta(log n)`"
    ],
    answer: "Only the `n/2` odd values of `i` enter the inner loop -> `(n/2) * n = n^2 / 2 = Theta(n^2)`!",
    explanation: "Skipping half of outer iterations multiplies by constant `1/2`, keeping `Theta(n^2)` intact."
  },
  {
    id: 20,
    question: "If `if (i == 0)` protects an inner `O(n)` loop (`for (i=0; i<n; i++) { if (i == 0) for (j=0; j<n; j++) op(); }`), what is the total complexity?",
    options: [
      "`Theta(n)`! Because `j` executes ONCE (`1 * n` when `i = 0`), while `i` checks `n` times -> `n + n = Theta(n)`",
      "`Theta(n^2)`",
      "`Theta(1)`",
      "`Theta(n log n)`"
    ],
    answer: "`Theta(n)`! Because `j` executes ONCE (`1 * n` when `i = 0`), while `i` checks `n` times -> `n + n = Theta(n)`",
    explanation: "Contrast skipping half (`Theta(n^2)`) vs skipping all-but-one (`Theta(n)`)!"
  },
  {
    id: 21,
    question: "Compute the complexity of traversing all cells of a 3D voxel cube `[N][N][N]` vs `[N][M][10]`:",
    options: [
      "`[N][N][N]` is `Theta(N^3)`; `[N][M][10]` is `Theta(N * M)` (since `10` is constant!)",
      "Both are `Theta(N^3)`",
      "Both are `Theta(N)`",
      "`[N][M][10]` is `Theta(N * M * 10^2)`"
    ],
    answer: "`[N][N][N]` is `Theta(N^3)`; `[N][M][10]` is `Theta(N * M)` (since `10` is constant!)",
    explanation: "Drop constant dimensions like `10` (e.g., RGB 3 channels or 10 time slots) while multiplying variable dimensions."
  },
  {
    id: 22,
    question: "What is the complexity of checking whether `N` intervals overlap?Wait — comparing all pairs vs just checking 2 adjacent intervals?",
    options: [
      "Comparing ALL `N x N` pairs independently takes `Theta(N^2)`; checking only adjacent pairs `(i, i+1)` takes `Theta(N)`!",
      "Checking adjacent pairs takes `Theta(N^2)`",
      "Comparing all pairs takes `Theta(N)`",
      "Both take `Theta(N log N)`"
    ],
    answer: "Comparing ALL `N x N` pairs independently takes `Theta(N^2)`; checking only adjacent pairs `(i, i+1)` takes `Theta(N)`!",
    explanation: "A single loop looking at `arr[i]` and `arr[i+1]` is `Theta(N)` (only 1 index variable `i`)."
  },
  {
    id: 23,
    question: "Evaluate `for (i = 0; i < n; i++) op1();` followed by `for (j = 0; j < n * n; j++) op2();`:",
    options: [
      "`n + n^2 = Theta(n^2)`",
      "`Theta(n^3)`",
      "`Theta(n)`",
      "`Theta(n^4)`"
    ],
    answer: "`n + n^2 = Theta(n^2)`",
    explanation: "Loop 2 has explicit upper bound `n * n`, running `n^2` steps sequentially after `n` steps."
  },
  {
    id: 24,
    question: "What happens if `for (int i = 0; i < n; i++)` calls `binarySearch` (`O(log n)`) on every iteration?",
    options: [
      "`n * O(log n) = O(n log n)` (Product Rule multiplies outer count `n` by inner work `log n`!)",
      "`O(n + log n) = O(n)`",
      "`O(n^2)`",
      "`O(log n)`"
    ],
    answer: "`n * O(log n) = O(n log n)` (Product Rule multiplies outer count `n` by inner work `log n`!)",
    explanation: "Product Rule works cleanly for ANY inner complexity (`1`, `log n`, `sqrt(n)`, `n`)."
  },
  {
    id: 25,
    question: "What is the complexity of TWO sequential loops: first runs `O(n log n)`, second runs `O(n sqrt(n))`?",
    options: [
      "`O(n sqrt(n))` (since `sqrt(n)` beats `log n`, `max(n log n, n sqrt(n)) = n sqrt(n)`!)",
      "`O(n log n)`",
      "`O(n^2 log n sqrt(n))`",
      "`O(n)`"
    ],
    answer: "`O(n sqrt(n))` (since `sqrt(n)` beats `log n`, `max(n log n, n sqrt(n)) = n sqrt(n)`!)",
    explanation: "Applying `max` in the Sum Rule compares growth orders carefully (`n^0.5 > log n`)."
  },
  {
    id: 26,
    question: "In `for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) for (k = 1; k <= p; k++)`, if `m = 1` and `p = 1`, what does total runtime simplify to?",
    options: [
      "`n * 1 * 1 = n` steps -> `O(n)` (Product formula `O(n * m * p)` cleanly generalizes every edge case!)",
      "`O(n^3)`",
      "`O(n^2)`",
      "`O(1)`"
    ],
    answer: "`n * 1 * 1 = n` steps -> `O(n)` (Product formula `O(n * m * p)` cleanly generalizes every edge case!)",
    explanation: "Keeping distinct parameters `n * m * p` remains exact across degenerate rectangular shapes."
  },
  {
    id: 27,
    question: "If `if (cond)` takes `O(1)` and leads to two branches: Branch A = `O(n^2)` and Branch B = `O(log n)`, why can't we claim overall Worst Case is `O(log n)`?",
    options: [
      "Worst Case MUST bound ALL possible valid inputs; if ANY input triggers Branch A, `O(n^2)` happens!",
      "Because `O(log n) > O(n^2)`",
      "Because `if` always runs BOTH branches",
      "Only `else` counts"
    ],
    answer: "Worst Case MUST bound ALL possible valid inputs; if ANY input triggers Branch A, `O(n^2)` happens!",
    explanation: "Remember: an `if-else` runs ONE branch per call, so Worst Case takes the `max` over branches."
  },
  {
    id: 28,
    question: "How many times does `count++` execute in `for (i = 10; i < n + 10; i++) count++;`?",
    options: [
      "`n` times (`(n + 10) - 10 = n` -> `Theta(n)`)",
      "`n + 10` times",
      "`10 * n` times",
      "`n - 10` times"
    ],
    answer: "`n` times (`(n + 10) - 10 = n` -> `Theta(n)`)",
    explanation: "Shifting start and end bounds by the same `+10` keeps exact trip count equal to `n`."
  },
  {
    id: 29,
    question: "What is the complexity of `for (i = 0; i < n; i++)` followed by `for (j = 0; j < n; j++)` followed by `for (k = 0; k < n; k++)` (3 SEPARATE sibling loops)?",
    options: [
      "`n + n + n = 3n = Theta(n)` (NOT `Theta(n^3)`! Indentation matters!)",
      "`Theta(n^3)`",
      "`Theta(n^2)`",
      "`Theta(3^n)`"
    ],
    answer: "`n + n + n = 3n = Theta(n)` (NOT `Theta(n^3)`! Indentation matters!)",
    explanation: "Separate sibling loops ADD (`3n -> Theta(n)`), whereas nested loops MULTIPLY (`n^3`)."
  },
  {
    id: 30,
    question: "Summarize the 3 structural calculation laws from this lesson:",
    options: [
      "Sequential blocks -> ADD (`max` dominates); Conditional `if-else` -> `cond + max(branches)`; Independent Nested loops -> MULTIPLY (`n * m`)",
      "Sequential -> MULTIPLY; Nested -> ADD",
      "Always take `min` on `if-else`",
      "Always convert variables to `n`"
    ],
    answer: "Sequential blocks -> ADD (`max` dominates); Conditional `if-else` -> `cond + max(branches)`; Independent Nested loops -> MULTIPLY (`n * m`)",
    explanation: "Applying ADD / MAX / MULTIPLY structurally solves every non-dependent iterative program immediately."
  }
];

export default questions;
