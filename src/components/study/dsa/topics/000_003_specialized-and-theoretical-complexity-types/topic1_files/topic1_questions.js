const questions = [
  {
    id: 1,
    question: "What are the 3 conditions of the standard Master Theorem for `T(n) = a*T(n/b) + f(n)` (`a >= 1, b > 1`)?",
    options: [
      "Compare `f(n)` against watershed `n^(log_b a)`: Case 1 if `f(n)` is polynomially smaller -> `Theta(n^(log_b a))`; Case 2 if equal (`*(log n)^k`) -> `Theta(n^(log_b a) * (log n)^(k+1))`; Case 3 if polynomially larger (with regularity) -> `Theta(f(n))`",
      "Only works when `a = 1`",
      "Always outputs `O(n log n)`",
      "Always picks `f(n)`"
    ],
    answer: "Compare `f(n)` against watershed `n^(log_b a)`: Case 1 if `f(n)` is polynomially smaller -> `Theta(n^(log_b a))`; Case 2 if equal (`*(log n)^k`) -> `Theta(n^(log_b a) * (log n)^(k+1))`; Case 3 if polynomially larger (with regularity) -> `Theta(f(n))`",
    explanation: "The Master Theorem compares root combine cost `f(n)` against total recursion tree leaf cost `n^(log_b a)`."
  },
  {
    id: 2,
    question: "Solve `T(n) = 4*T(n/2) + n` using Master Theorem:",
    options: [
      "Watershed `n^(log_2 4) = n^2`. Since `f(n) = n` is polynomially smaller than `n^2` -> Case 1 -> `Theta(n^2)`",
      "`Theta(n log n)`",
      "`Theta(n^2 log n)`",
      "`Theta(n)`"
    ],
    answer: "Watershed `n^(log_2 4) = n^2`. Since `f(n) = n` is polynomially smaller than `n^2` -> Case 1 -> `Theta(n^2)`",
    explanation: "With 4 subproblems of half size, the leaves expand fast enough to dominate linear combine work."
  },
  {
    id: 3,
    question: "Solve `T(n) = 4*T(n/2) + n^2`:",
    options: [
      "Watershed is `n^2` and `f(n) = n^2` matches tightly (`k = 0`) -> Case 2 -> `Theta(n^2 log n)`!",
      "`Theta(n^2)`",
      "`Theta(n^3)`",
      "`Theta(n log n)`"
    ],
    answer: "Watershed is `n^2` and `f(n) = n^2` matches tightly (`k = 0`) -> Case 2 -> `Theta(n^2 log n)`!",
    explanation: "Every one of the `log2(n)` recursion levels performs `n^2` work, multiplying `n^2` by `log n`."
  },
  {
    id: 4,
    question: "Solve `T(n) = 4*T(n/2) + n^3`:",
    options: [
      "Watershed `n^2` is polynomially smaller than `f(n) = n^3`, and regularity `4*(n/2)^3 = n^3/2 <= c*n^3` holds -> Case 3 -> `Theta(n^3)`",
      "`Theta(n^2)`",
      "`Theta(n^3 log n)`",
      "`Theta(2^n)`"
    ],
    answer: "Watershed `n^2` is polynomially smaller than `f(n) = n^3`, and regularity `4*(n/2)^3 = n^3/2 <= c*n^3` holds -> Case 3 -> `Theta(n^3)`",
    explanation: "Root work `n^3` dominates the geometrically decaying sum `n^3 * (1 + 1/2 + 1/4 + ...)`."
  },
  {
    id: 5,
    question: "Why does Master Theorem FAIL on `T(n) = 2*T(n/2) + n / log n` (and what does Recursion Tree solve it to)?",
    options: [
      "Master Theorem requires a POLYNOMIAL gap `n^eps` (`log n` gap is NOT polynomial!). Recursion Tree sums `n * sum(1/(log n - i)) = Theta(n log log n)`!",
      "It equals `Theta(n log n)` by Case 2",
      "It equals `Theta(n)` by Case 1",
      "It fails because `b = 2`"
    ],
    answer: "Master Theorem requires a POLYNOMIAL gap `n^eps` (`log n` gap is NOT polynomial!). Recursion Tree sums `n * sum(1/(log n - i)) = Theta(n log log n)`!",
    explanation: "`(n / log n)` sits in the gap between Case 1 and Case 2; harmonic sum over levels yields `n log log n`."
  },
  {
    id: 6,
    question: "Can the standard Master Theorem solve `T(n) = T(n - 1) + n` or `T(n) = 2*T(n - 1) + 1`?",
    options: [
      "NO! Standard Master Theorem ONLY applies to division `n/b` (`b > 1`), NEVER subtraction `n - c`; subtraction recurrences solve via telescoping sums -> `Theta(n^2)` and `Theta(2^n)`!",
      "YES — treat `b = 1`",
      "YES — Case 2 solves `T(n-1) + n` to `O(n log n)`",
      "Subtraction recurrences always give `O(n)`"
    ],
    answer: "NO! Standard Master Theorem ONLY applies to division `n/b` (`b > 1`), NEVER subtraction `n - c`; subtraction recurrences solve via telescoping sums -> `Theta(n^2)` and `Theta(2^n)`!",
    explanation: "Dividing reaches 1 in `log n` levels; subtracting 1 reaches 1 in `n` levels!"
  },
  {
    id: 7,
    question: "What does Extended Case 2 of Master Theorem solve `T(n) = 2*T(n/2) + n log n` to?",
    options: [
      "`Theta(n * (log n)^2)` (Notice `k = 1`, so `n^(log2 2) * (log n)^(1 + 1)`!)",
      "`Theta(n log n)`",
      "`Theta(n^2)`",
      "`Theta(n)`"
    ],
    answer: "`Theta(n * (log n)^2)` (Notice `k = 1`, so `n^(log2 2) * (log n)^(1 + 1)`!)",
    explanation: "Summing `(n log n) + 2*(n/2 * log(n/2)) + ...` across `log n` levels adds a second `log n` factor."
  },
  {
    id: 8,
    question: "Solve `T(n) = T(n/3) + T(2n/3) + n` (Uneven QuickSort-like split using Recursion Tree / Akra-Bazzi):",
    options: [
      "`Theta(n log n)` — every full level sums to `n`, shortest branch ends at `log_3(n)` and longest at `log_{3/2}(n)`, bounding total work `Theta(n log n)`!",
      "`Theta(n^2)`",
      "`Theta(n)`",
      "`Theta(2^n)`"
    ],
    answer: "`Theta(n log n)` — every full level sums to `n`, shortest branch ends at `log_3(n)` and longest at `log_{3/2}(n)`, bounding total work `Theta(n log n)`!",
    explanation: "Even skewed constant ratio splits `(1/3, 2/3)` or `(1/10, 9/10)` preserve `Theta(n log n)` time!"
  },
  {
    id: 9,
    question: "In the Accounting (Banker's) Method for Dynamic Array Doubling (`pushBack`), if each normal push costs 1 actual write and resize copies `k` elements, what fixed amortized charge works?",
    options: [
      "Charge `3` credits per push: `1` pays immediate write, `2` stay banked on that element (plus neighbor) — by the time capacity doubles from `k` to `2k`, the newly inserted `k/2` items hold `2 * (k/2) = k` banked credits!",
      "Charge `1` credit per push",
      "Charge `N` credits per push",
      "Charge `log N` credits per push"
    ],
    answer: "Charge `3` credits per push: `1` pays immediate write, `2` stay banked on that element (plus neighbor) — by the time capacity doubles from `k` to `2k`, the newly inserted `k/2` items hold `2 * (k/2) = k` banked credits!",
    explanation: "Because banked credit never drops negative, `3 * N` total charged credits upper-bound true total cost -> `O(1)` amortized!"
  },
  {
    id: 10,
    question: "In the Potential Method (`c_hat = c_actual + Phi(D_i) - Phi(D_{i-1})`), what potential function proves `O(1)` amortized cost for Dynamic Array Doubling?",
    options: [
      "`Phi(D) = 2 * size - capacity` (zero right after resize when `size = cap/2`, rising to `capacity` just before next resize when `size == cap`, dropping by `-capacity` on resize to cancel the `O(capacity)` copy cost!)",
      "`Phi(D) = size^2`",
      "`Phi(D) = 0` always",
      "`Phi(D) = -size`"
    ],
    answer: "`Phi(D) = 2 * size - capacity` (zero right after resize when `size = cap/2`, rising to `capacity` just before next resize when `size == cap`, dropping by `-capacity` on resize to cancel the `O(capacity)` copy cost!)",
    explanation: "At resize, actual cost is `cap/2 + 1`, while `Delta Phi` is `2*(cap/2+1) - cap - (2*(cap/2) - cap/2) = ...` Wait: `Phi` drops by `cap/2`, canceling copy cost down to `O(1)`!"
  },
  {
    id: 11,
    question: "If Dynamic Array ALSO SHRINKS capacity in half whenever `size < cap / 2` (eager halving right after doubling!), what thrashing bug happens?",
    options: [
      "Alternating `push, pop, push, pop` at the boundary `size = cap/2` triggers an `O(N)` copy on EVERY SINGLE operation -> `O(N)` amortized disaster! Fix: only halve when `size <= cap / 4`!",
      "Shrinking speeds up to `O(1)`",
      "Nothing bad happens",
      "C forbids shrinking arrays"
    ],
    answer: "Alternating `push, pop, push, pop` at the boundary `size = cap/2` triggers an `O(N)` copy on EVERY SINGLE operation -> `O(N)` amortized disaster! Fix: only halve when `size <= cap / 4`!",
    explanation: "Waiting until `1/4` full creates hysteresis (`cap/2` slack buffer), guaranteeing `Omega(N)` operations must happen between any expand and shrink!"
  },
  {
    id: 12,
    question: "Solve `T(n) = T(sqrt(n)) + 1` (by substituting `n = 2^m`, `S(m) = S(m/2) + 1`):",
    options: [
      "`Theta(log log n)`!",
      "`Theta(sqrt(n))`",
      "`Theta(log n)`",
      "`Theta(n)`"
    ],
    answer: "`Theta(log log n)`!",
    explanation: "Variable substitution transforms `sqrt(n)` division into `m/2` division -> `Theta(log m) = Theta(log log n)`."
  },
  {
    id: 13,
    question: "Solve `T(n) = 2 * T(sqrt(n)) + log2(n)` using substitution `m = log2(n)` (`S(m) = 2*S(m/2) + m`):",
    options: [
      "`Theta(m log m) = Theta((log n) * (log log n))`",
      "`Theta(n log n)`",
      "`Theta(sqrt(n))`",
      "`Theta(log n)`"
    ],
    answer: "`Theta(m log m) = Theta((log n) * (log log n))`",
    explanation: "Domain substitution unlocks Master Theorem cleanly for root-shrinking recurrences."
  },
  {
    id: 14,
    question: "What recurrence describes QuickSort's WORST CASE vs AVERAGE CASE?",
    options: [
      "Worst Case: `T(n) = T(n - 1) + O(n) -> O(n^2)`; Average/Balanced Case: `T(n) = 2T(n/2) + O(n) -> O(n log n)`",
      "Worst Case: `2T(n/2) + 1`",
      "Average Case: `T(n - 1) + 1`",
      "Both `O(n log n)`"
    ],
    answer: "Worst Case: `T(n) = T(n - 1) + O(n) -> O(n^2)`; Average/Balanced Case: `T(n) = 2T(n/2) + O(n) -> O(n log n)`",
    explanation: "Partitioning always costs linear `O(n)`, so split symmetry decides depth (`log n` vs `n`)."
  },
  {
    id: 15,
    question: "What recurrence describes Binary Search and balanced BST lookup?",
    options: [
      "`T(n) = T(n/2) + O(1) -> Theta(log n)` (Master Theorem Case 2 since `n^(log_2 1) = n^0 = 1` matches `f(n) = 1`)",
      "`T(n) = 2T(n/2) + O(1)`",
      "`T(n) = T(n - 1) + O(1)`",
      "`T(n) = T(n/2) + O(n)`"
    ],
    answer: "`T(n) = T(n/2) + O(1) -> Theta(log n)` (Master Theorem Case 2 since `n^(log_2 1) = n^0 = 1` matches `f(n) = 1`)",
    explanation: "Only ONE recursive branch executes (`a = 1`), keeping leaf cost `n^0 = 1` balanced with `O(1)` probe work."
  },
  {
    id: 16,
    question: "Solve `T(n) = T(n/2) + n` (QuickSelect single-branch partition OR Heap bottom-up vs top-down style):",
    options: [
      "`Theta(n)` (Master Case 3: root work `n` dominates `n^0 = 1` -> `n + n/2 + n/4 + ... = 2n`!)",
      "`Theta(n log n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "`Theta(n)` (Master Case 3: root work `n` dominates `n^0 = 1` -> `n + n/2 + n/4 + ... = 2n`!)",
    explanation: "Whenever `a = 1` and `f(n) = n`, work halves each level, totaling `2n = Theta(n)`."
  },
  {
    id: 17,
    question: "In the Aggregate Method for Binary Counter increment over `N` steps (`k` bits), why is amortized cost `<= 2` flips per step?",
    options: [
      "Bit `0` flips `N` times, bit `1` flips `floor(N/2)`, bit `2` flips `floor(N/4)`... total flips `< N * (1 + 1/2 + 1/4 + ...) = 2N -> 2N / N = O(1)`!",
      "Every increment flips at most 2 bits in worst case",
      "Half of bits never flip",
      "Only MSB flips"
    ],
    answer: "Bit `0` flips `N` times, bit `1` flips `floor(N/2)`, bit `2` flips `floor(N/4)`... total flips `< N * (1 + 1/2 + 1/4 + ...) = 2N -> 2N / N = O(1)`!",
    explanation: "Notice Potential function `Phi = number of 1-bits` makes this an instant 1-line Potential proof too!"
  },
  {
    id: 18,
    question: "In `Phi(D) = count of 1-bits` for the Binary Counter, if an increment resets `t` trailing 1s to `0` and sets 1 bit to `1`, what is its exact amortized cost?",
    options: [
      "Actual cost `c = t + 1`; `Delta Phi = 1 - t`; Amortized `c + Delta Phi = (t + 1) + (1 - t) = 2 = O(1)`!",
      "`t + 1`",
      "`log N`",
      "`2^t`"
    ],
    answer: "Actual cost `c = t + 1`; `Delta Phi = 1 - t`; Amortized `c + Delta Phi = (t + 1) + (1 - t) = 2 = O(1)`!",
    explanation: "Every reset bit (`-t` in potential) pays for its own flip (`+t` in cost), canceling `t` completely to constant `2`!"
  },
  {
    id: 19,
    question: "In Splay Trees (self-adjusting BST), what amortized cost per search/insert/delete does the Potential `Phi = sum log(size(x))` prove?",
    options: [
      "`O(log N)` amortized per operation across ANY worst-case sequence (even though a single un-splayed search can hit `O(N)` depth!)",
      "`O(1)` worst case",
      "`O(N)` amortized",
      "`O(N log N)` amortized"
    ],
    answer: "`O(log N)` amortized per operation across ANY worst-case sequence (even though a single un-splayed search can hit `O(N)` depth!)",
    explanation: "Zig-zig / zig-zag splay rotations flatten deep paths aggressively, guaranteeing `O(log N)` amortized time with zero balance fields."
  },
  {
    id: 20,
    question: "Solve `T(n) = 7*T(n/2) + n^2` (Strassen's Matrix Multiplication):",
    options: [
      "`Theta(n^(log2 7)) ≈ Theta(n^2.807)` (Case 1, since `n^2 < n^2.807`!)",
      "`Theta(n^2 log n)`",
      "`Theta(n^3)`",
      "`Theta(n^2)`"
    ],
    answer: "`Theta(n^(log2 7)) ≈ Theta(n^2.807)` (Case 1, since `n^2 < n^2.807`!)",
    explanation: "Cutting sub-matrix products from `8` (`n^(log2 8) = n^3`) down to `7` lowers the exponent directly via Master Case 1."
  },
  {
    id: 21,
    question: "In the Recursion Tree for `T(n) = 2*T(n/2) + c*n`, what are: (1) Height of tree, (2) Work at level `i`, and (3) Total leaf count?",
    options: [
      "Height = `log2(n)`; Work per level = `c*n`; Leaf count = `n` -> Sum = `c * n * (log2 n + 1) = Theta(n log n)`",
      "Height = `n`; Work per level = `1`",
      "Leaf count = `2^n`",
      "Work per level doubles"
    ],
    answer: "Height = `log2(n)`; Work per level = `c*n`; Leaf count = `n` -> Sum = `c * n * (log2 n + 1) = Theta(n log n)`",
    explanation: "Drawing level cost and leaf counts visually checks every Master Theorem result cleanly."
  },
  {
    id: 22,
    question: "What recurrence satisfies `T(n) = 3*T(n/4) + n log n`?",
    options: [
      "`n^(log4 3) ≈ n^0.792`. Here `f(n) = n log n` grows polynomially faster (`>= n^1`), regularity `3*(n/4)*log(n/4) <= (3/4)*n log n` holds -> Case 3 -> `Theta(n log n)`!",
      "`Theta(n^0.792)`",
      "`Theta(n (log n)^2)`",
      "`Theta(n^2)`"
    ],
    answer: "`n^(log4 3) ≈ n^0.792`. Here `f(n) = n log n` grows polynomially faster (`>= n^1`), regularity `3*(n/4)*log(n/4) <= (3/4)*n log n` holds -> Case 3 -> `Theta(n log n)`!",
    explanation: "Don't confuse Case 2 with Case 3 just because `log n` appears: compare `n` exponent (`1`) vs watershed `log4(3) ≈ 0.792`!"
  },
  {
    id: 23,
    question: "Why MUST `Phi(D_n) >= Phi(D_0)` hold for all steps `n` in the Potential Method?",
    options: [
      "So cumulative amortized cost `Sum c_hat = Sum c_actual + (Phi(D_n) - Phi(D_0))` NEVER underestimates actual total cost `Sum c_actual`!",
      "Because negative potential crashes `malloc`",
      "So `Phi` equals `n^2`",
      "Only needed for trees"
    ],
    answer: "So cumulative amortized cost `Sum c_hat = Sum c_actual + (Phi(D_n) - Phi(D_0))` NEVER underestimates actual total cost `Sum c_actual`!",
    explanation: "Non-negative net potential (`Phi(D_n) >= Phi(D_0)`) guarantees `Sum c_actual <= Sum c_hat` is a valid upper bound."
  },
  {
    id: 24,
    question: "In a Queue with Two Stacks (`in` & `out`), assigning Potential `Phi = size(in)` proves `enqueue` and `dequeue` amortized costs equal:",
    options: [
      "`enqueue`: actual `1` + `Delta Phi (+1)` = `2 = O(1)`; `dequeue` transferring `k` elements: actual `k + 1` + `Delta Phi (-k)` = `1 = O(1)`!",
      "`dequeue` amortized = `O(N)`",
      "`enqueue` amortized = `O(N)`",
      "Both `O(log N)`"
    ],
    answer: "`enqueue`: actual `1` + `Delta Phi (+1)` = `2 = O(1)`; `dequeue` transferring `k` elements: actual `k + 1` + `Delta Phi (-k)` = `1 = O(1)`!",
    explanation: "The `k` elements leaving `in` pay `-k` potential to offset the `+k` transfer work cleanly!"
  },
  {
    id: 25,
    question: "Solve `T(n) = T(n - 2) + 1` (decrementing by 2 instead of 1):",
    options: [
      "`Theta(n)` (`n / 2` steps -> constant factor `1/2` drops in Big-Theta!)",
      "`Theta(log n)`",
      "`Theta(n^2)`",
      "`Theta(2^n)`"
    ],
    answer: "`Theta(n)` (`n / 2` steps -> constant factor `1/2` drops in Big-Theta!)",
    explanation: "Any constant additive decrement (`n - c`) yields linear depth `n/c = Theta(n)`."
  },
  {
    id: 26,
    question: "Solve `T(n) = T(n - 1) + 1/n` (harmonic increment):",
    options: [
      "`1 + 1/2 + 1/3 + ... + 1/n = H_n = Theta(log n)`!",
      "`Theta(n)`",
      "`Theta(1)`",
      "`Theta(n log n)`"
    ],
    answer: "`1 + 1/2 + 1/3 + ... + 1/n = H_n = Theta(log n)`!",
    explanation: "Unrolling adds harmonic fractions totaling `ln(n) + gamma = Theta(log n)`."
  },
  {
    id: 27,
    question: "In Substitution Method (Induction Proof), why can proving `T(n) = 2*T(n/2) + O(1) <= c * n` FAIL if you hypothesize simply `T(n) <= c*n` directly?",
    options: [
      "`2*(c*n/2) + 1 = c*n + 1`, which fails `<= c*n` by `+1`! Subtracting a lower-order term (`T(n) <= c*n - d`) gives `2(cn/2 - d) + 1 = cn - 2d + 1 <= cn - d` whenever `d >= 1`!",
      "Because `2T(n/2) + 1` is actually `O(n log n)`",
      "Induction doesn't apply to trees",
      "It always fails for `c > 0`"
    ],
    answer: "`2*(c*n/2) + 1 = c*n + 1`, which fails `<= c*n` by `+1`! Subtracting a lower-order term (`T(n) <= c*n - d`) gives `2(cn/2 - d) + 1 = cn - 2d + 1 <= cn - d` whenever `d >= 1`!",
    explanation: "Strengthening the inductive hypothesis by subtracting a lower-order constant `d` fixes the extra `+1` cleanly — a classic exam proof trick!"
  },
  {
    id: 28,
    question: "What does `T(n) = 2*T(n - 1) + n` solve to?",
    options: [
      "`Theta(2^n)` (homogenous growth `2^n` dominates polynomial `+ n`: specifically `3*2^n - n - 2`)",
      "`Theta(n * 2^n)`",
      "`Theta(n^2)`",
      "`Theta(2^(2n))`"
    ],
    answer: "`Theta(2^n)` (homogenous growth `2^n` dominates polynomial `+ n`: specifically `3*2^n - n - 2`)",
    explanation: "Notice `(n) + 2(n-1) + 4(n-2) + ... + 2^(n-1)(1) = 2^n * sum(k / 2^k) = O(2^n)` because `sum(k / 2^k) = 2` converges!"
  },
  {
    id: 29,
    question: "When is Amortized Analysis useful on AVL vs Splay Trees, and on Dynamic Hash Rebuilds?",
    options: [
      "Dynamic Hash Table Rehashing (`size > 0.75 * buckets`) takes `O(N)` during one resize yet achieves `O(1)` amortized insert/lookup across `N` operations, just like Splay Trees achieve `O(log N)` amortized",
      "Amortized analysis never applies to Hash Tables",
      "Rehashing makes every insert `O(N)` amortized",
      "AVL uses amortized `O(N)` lookups"
    ],
    answer: "Dynamic Hash Table Rehashing (`size > 0.75 * buckets`) takes `O(N)` during one resize yet achieves `O(1)` amortized insert/lookup across `N` operations, just like Splay Trees achieve `O(log N)` amortized",
    explanation: "Geometric doubling preserves O(1) amortized cost for resizable hash tables, vectors, and stacks."
  },
  {
    id: 30,
    question: "Which pairing correctly links Master Theorem intuition with Amortized intuition?",
    options: [
      "Master Theorem compares recursive leaf explosion `n^(log_b a)` vs root merge work `f(n)`; Amortized Analysis tracks saved virtual credits/potential so rare `O(N)` bursts average cleanly to `O(1)` over sequences",
      "Master Theorem applies to loops while Amortized applies to sorting only",
      "Both require probability distributions",
      "Master Theorem solves `n - 1` recurrences"
    ],
    answer: "Master Theorem compares recursive leaf explosion `n^(log_b a)` vs root merge work `f(n)`; Amortized Analysis tracks saved virtual credits/potential so rare `O(N)` bursts average cleanly to `O(1)` over sequences",
    explanation: "Together, Recurrence Analysis and Amortized Analysis handle virtually all recursive and stateful DSA structures."
  }
];

export default questions;
