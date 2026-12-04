const questions = [
  {
    id: 1,
    question: "How do you derive the exact Time Complexity of `for (i=1; i<=n; i++) for (j=1; j<=i; j++) op++;` step by step?",
    options: [
      "Sum inner counts across `i = 1..n`: `1 + 2 + 3 + ... + n = n(n + 1)/2 = 0.5*n^2 + 0.5*n = Theta(n^2)`",
      "`n * 1 = Theta(n)`",
      "`Theta(n log n)`",
      "`Theta(n^3)`"
    ],
    answer: "Sum inner counts across `i = 1..n`: `1 + 2 + 3 + ... + n = n(n + 1)/2 = 0.5*n^2 + 0.5*n = Theta(n^2)`",
    explanation: "Triangular loops touch exact half of the `(i, j)` matrix plus diagonal -> `(n^2 + n) / 2 = Theta(n^2)`."
  },
  {
    id: 2,
    question: "Solve the classic GATE loop: `int i = 1, s = 1; while (s <= n) { i++; s += i; }` step by step.",
    options: [
      "After `k` steps, `s = 1 + 2 + ... + k = k(k+1)/2`. Stopping at `k(k+1)/2 > n` gives `k ≈ sqrt(2n) = Theta(sqrt(n))`!",
      "`Theta(n)` because `s` adds `i`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "After `k` steps, `s = 1 + 2 + ... + k = k(k+1)/2`. Stopping at `k(k+1)/2 > n` gives `k ≈ sqrt(2n) = Theta(sqrt(n))`!",
    explanation: "Tracking cumulative value `s(k)` after `k` iterations immediately turns iterative state into an algebraic equation `k^2 / 2 ≈ n`."
  },
  {
    id: 3,
    question: "What is the exact complexity of `for (i=1; i<=n; i++) for (j=i; j<=n; j += i) op++;`?",
    options: [
      "`sum_{i=1..n} floor(n/i) = n * (1 + 1/2 + 1/3 + ... + 1/n) = n * H_n = Theta(n log n)`!",
      "`Theta(n^2)`",
      "`Theta(n)`",
      "`Theta(n sqrt(n))`"
    ],
    answer: "`sum_{i=1..n} floor(n/i) = n * (1 + 1/2 + 1/3 + ... + 1/n) = n * H_n = Theta(n log n)`!",
    explanation: "Notice `j` advances by `+i`, NOT `+1`, dividing each row's length by `i` into a Harmonic Series."
  },
  {
    id: 4,
    question: "Now compare: `for (i=1; i<=n; i++) for (j=1; j<=i*i; j++) op++;` (Watch `j <= i * i`!). What does Sigma summation produce?",
    options: [
      "`1^2 + 2^2 + 3^2 + ... + n^2 = n(n + 1)(2n + 1) / 6 = Theta(n^3)`!",
      "`Theta(n^2)`",
      "`Theta(n^4)`",
      "`Theta(n log n)`"
    ],
    answer: "`1^2 + 2^2 + 3^2 + ... + n^2 = n(n + 1)(2n + 1) / 6 = Theta(n^3)`!",
    explanation: "Only TWO `for` loops appear syntactically, YET `j` runs up to `i^2`, yielding a cubic sum of squares `Theta(n^3)`!"
  },
  {
    id: 5,
    question: "And what if an inner `j` loop has BOTH `j <= i*i` AND `k <= j` (`for(i=1..n) for(j=1..i*i) if(j % i == 0) for(k=1..j) op++;`) — a classic GATE trick?!",
    options: [
      "`j % i == 0` triggers for `j = i, 2i, 3i, ..., i^2` (`i` multiples!), and each triggers `k <= j` (average `~i^2/2`) => roughly `i * i^2 = i^3` per `i` => `sum i^3 = Theta(n^4)`!",
      "`Theta(n^3)`",
      "`Theta(n^5)`",
      "`Theta(n^2)`"
    ],
    answer: "`j % i == 0` triggers for `j = i, 2i, 3i, ..., i^2` (`i` multiples!), and each triggers `k <= j` (average `~i^2/2`) => roughly `i * i^2 = i^3` per `i` => `sum i^3 = Theta(n^4)`!",
    explanation: "Unrolling step by step: outer `i`, `j` checks `i^2`, inner `if` triggers `i` times costing `(i + 2i + ... + i^2) ≈ i^3/2` -> `sum i^3 = Theta(n^4)`!"
  },
  {
    id: 6,
    question: "What is the complexity of the reverse triangular loop `for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) swapCheck();`?",
    options: [
      "`(n - 1) + (n - 2) + ... + 1 + 0 = n(n - 1) / 2 = Theta(n^2)`",
      "`Theta(n)`",
      "`Theta(n log n)`",
      "`Theta(n^3)`"
    ],
    answer: "`(n - 1) + (n - 2) + ... + 1 + 0 = n(n - 1) / 2 = Theta(n^2)`",
    explanation: "Upper-triangle pair checks power Bubble Sort, Selection Sort, and naive All-Pairs tests."
  },
  {
    id: 7,
    question: "What is the complexity of `for (i=1; i<=n; i++) for (j=1; j<=i; j++) for (k=1; k<=j; k++) op++;`?",
    options: [
      "`sum_{i=1..n} i(i+1)/2 = n(n+1)(n+2)/6 = Theta(n^3)`",
      "`Theta(n^2)`",
      "`Theta(n^4)`",
      "`Theta(n log n)`"
    ],
    answer: "`sum_{i=1..n} i(i+1)/2 = n(n+1)(n+2)/6 = Theta(n^3)`",
    explanation: "Triangular inside triangular adds `1/6 * n^3`, staying `Theta(n^3)`."
  },
  {
    id: 8,
    question: "In Insertion Sort worst-case (`for (i=1; i<n; i++) { j=i-1; while(j>=0 && a[j]>key) { a[j+1]=a[j]; j--; } }`), why is the total swap count `Theta(n^2)`?",
    options: [
      "On a reverse-sorted array, `while` shifts `i` elements at index `i`, summing `1 + 2 + ... + (n - 1) = n(n - 1)/2 = Theta(n^2)`",
      "Because `j--` skips by 2",
      "Because `while` runs `n` times at every `i`",
      "It is `Theta(n log n)`"
    ],
    answer: "On a reverse-sorted array, `while` shifts `i` elements at index `i`, summing `1 + 2 + ... + (n - 1) = n(n - 1)/2 = Theta(n^2)`",
    explanation: "Insertion Sort shifts match the classic `1 + 2 + ... + (n - 1)` triangular arithmetic progression."
  },
  {
    id: 9,
    question: "Solve `for (i = 0; i < n; i++) for (j = 0; j < min(i, 50); j++) op++;` (Notice `min(i, 50)`!):",
    options: [
      "`Theta(n)`! Because once `i >= 50`, `j` is capped at constant `50` iterations (`< 50 * n = Theta(n)`!)",
      "`Theta(n^2)`",
      "`Theta(n log n)`",
      "`Theta(1)`"
    ],
    answer: "`Theta(n)`! Because once `i >= 50`, `j` is capped at constant `50` iterations (`< 50 * n = Theta(n)`!)",
    explanation: "Even though `j` initially looks dependent on `i`, clamping by constant `50` destroys the triangle!"
  },
  {
    id: 10,
    question: "Evaluate `for (i = 1; i * i <= n; i++) for (j = 1; j <= i; j++) op++;` step by step!",
    options: [
      "`i` runs from `1` to `k = floor(sqrt(n))`, so `sum_{i=1..sqrt(n)} i = k(k+1)/2 ≈ (sqrt(n))^2 / 2 = n / 2 = Theta(n)`!",
      "`Theta(n sqrt(n))`",
      "`Theta(sqrt(n))`",
      "`Theta(n^2)`"
    ],
    answer: "`i` runs from `1` to `k = floor(sqrt(n))`, so `sum_{i=1..sqrt(n)} i = k(k+1)/2 ≈ (sqrt(n))^2 / 2 = n / 2 = Theta(n)`!",
    explanation: "Plugging upper limit `m = sqrt(n)` directly into triangular formula `m(m + 1) / 2` cancels the square root into clean linear `Theta(n)`!"
  },
  {
    id: 11,
    question: "What if BOTH outer and inner are `sqrt(n)`: `for (i = 1; i*i <= n; i++) for (j = 1; j*j <= n; j++) op++;`?",
    options: [
      "`sqrt(n) * sqrt(n) = Theta(n)`!",
      "`Theta(sqrt(n))`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "`sqrt(n) * sqrt(n) = Theta(n)`!",
    explanation: "Multiplying two independent square-root loops equals linear `n`."
  },
  {
    id: 12,
    question: "Compute `sum_{i=1..n} log2(i)` (which arises when `for(i=1..n) for(j=1; j<=i; j*=2)`):",
    options: [
      "`log2(1) + log2(2) + ... + log2(n) = log2(n!) = Theta(n log n)`!",
      "`Theta(n)`",
      "`Theta(log n)`",
      "`Theta(n^2)`"
    ],
    answer: "`log2(1) + log2(2) + ... + log2(n) = log2(n!) = Theta(n log n)`!",
    explanation: "Even though inner `j` depends on `i` (`<= i`), for the top `n/2` values of `i`, `log2(i) >= log2(n) - 1`, summing cleanly to `Theta(n log n)`."
  },
  {
    id: 13,
    question: "Evaluate `for (i = 1; i <= n; i++) for (j = 1; j <= i; j++) op++;` vs `for (i = n/2; i <= n; i++) for (j = 1; j <= n/2; j++) op++;`:",
    options: [
      "First = `n(n+1)/2 = Theta(n^2)`; Second = `(n/2)*(n/2) = n^2/4 = Theta(n^2)` (starting at `n/2` keeps quadratic order!)",
      "Second is `Theta(n)`",
      "First is `Theta(n)`",
      "Second is `Theta(n log n)`"
    ],
    answer: "First = `n(n+1)/2 = Theta(n^2)`; Second = `(n/2)*(n/2) = n^2/4 = Theta(n^2)` (starting at `n/2` keeps quadratic order!)",
    explanation: "Halving both bounds still leaves `(n/2)^2 = n^2/4 = Theta(n^2)`."
  },
  {
    id: 14,
    question: "Solve `int p = 0; for (i = 1; p <= n; i++) p = p + i;` vs `for (i = 1; i <= n; i++) p = p + i;`. Compare BOTH!",
    options: [
      "First stops when `p = i(i+1)/2 > n` -> `Theta(sqrt(n))`! Second loops `i` strictly to `n` regardless of `p` -> `Theta(n)`!",
      "Both are `Theta(sqrt(n))`",
      "Both are `Theta(n)`",
      "First is `Theta(log n)`"
    ],
    answer: "First stops when `p = i(i+1)/2 > n` -> `Theta(sqrt(n))`! Second loops `i` strictly to `n` regardless of `p` -> `Theta(n)`!",
    explanation: "Read the loop STOP CONDITION (`p <= n` vs `i <= n`) carefully — changing one character flips complexity from `n` to `sqrt(n)`!"
  },
  {
    id: 15,
    question: "What is `sum_{i=1..n} (n - i)`?",
    options: [
      "`(n - 1) + (n - 2) + ... + 0 = n(n - 1)/2 = Theta(n^2)`",
      "`Theta(n)`",
      "`Theta(1)`",
      "`Theta(n log n)`"
    ],
    answer: "`(n - 1) + (n - 2) + ... + 0 = n(n - 1)/2 = Theta(n^2)`",
    explanation: "Whether summed forwards `0..n-1` or backwards `n-1..0`, an arithmetic progression of length `n` sums to `Theta(n^2)`."
  },
  {
    id: 16,
    question: "In Sieve of Eratosthenes (`if (!comp[i]) for (j = i*i; j <= n; j += i)`), why is its Harmonic bound tighter (`O(n log log n)`) than unconditionally running `for (j = i; j <= n; j += i)` (`O(n log n)`)?",
    options: [
      "Because `if (!comp[i])` runs the harmonic inner pass ONLY on PRIME indices `i`, and sum of prime reciprocals `sum_{p<=n} 1/p` grows as `log(log n)` rather than `log n`!",
      "Because starting at `i*i` drops complexity to `O(sqrt(n))`",
      "Because `j += i` skips odd numbers",
      "They have equal complexity"
    ],
    answer: "Because `if (!comp[i])` runs the harmonic inner pass ONLY on PRIME indices `i`, and sum of prime reciprocals `sum_{p<=n} 1/p` grows as `log(log n)` rather than `log n`!",
    explanation: "Both the naive harmonic sieve (`O(n log n)`) and prime-only Sieve (`O(n log log n)`) derive directly from summing `n / step`!"
  },
  {
    id: 17,
    question: "Solve `for (i = 1; i <= n; i++) for (j = 1; j <= sqrt(i); j++) op++;` asymptotically (integral intuition `int_1^n sqrt(x) dx`):",
    options: [
      "`(2/3) * n^(3/2) = Theta(n * sqrt(n))`!",
      "`Theta(n)`",
      "`Theta(n^2)`",
      "`Theta(n log n)`"
    ],
    answer: "`(2/3) * n^(3/2) = Theta(n * sqrt(n))`!",
    explanation: "Integrating `x^(1/2)` gives `(2/3) * x^(3/2)` -> `Theta(n sqrt(n))`!"
  },
  {
    id: 18,
    question: "In general, what integral shortcut estimates `sum_{i=1..n} i^p` for ANY constant `p >= 0`?",
    options: [
      "`int_1^n x^p dx = n^(p + 1) / (p + 1) = Theta(n^(p + 1))` (`p=0 -> n`, `p=0.5 -> n^1.5`, `p=1 -> n^2`, `p=2 -> n^3`, `p=k -> n^(k+1)`!)",
      "`Theta(n^p)`",
      "`Theta(n log n)`",
      "`Theta(2^n)`"
    ],
    answer: "`int_1^n x^p dx = n^(p + 1) / (p + 1) = Theta(n^(p + 1))` (`p=0 -> n`, `p=0.5 -> n^1.5`, `p=1 -> n^2`, `p=2 -> n^3`, `p=k -> n^(k+1)`!)",
    explanation: "Summing a monotonic power `i^p` from `1` to `n` ALWAYS bumps the exponent by `+1`!"
  },
  {
    id: 19,
    question: "What happens if `p = -1` in that same integral shortcut `sum_{i=1..n} i^(-1)` (`1/i`)?",
    options: [
      "`int_1^n (1/x) dx = ln(n) = Theta(log n)` (Harmonic Series, NOT a polynomial exponent bump!)",
      "`Theta(n^0) = Theta(1)`",
      "`Theta(n)`",
      "`Theta(1/n)`"
    ],
    answer: "`int_1^n (1/x) dx = ln(n) = Theta(log n)` (Harmonic Series, NOT a polynomial exponent bump!)",
    explanation: "Just like in calculus, `x^-1` integrates to `ln(x)`, explaining every Harmonic `O(log n)` and `O(n log n)` loop!"
  },
  {
    id: 20,
    question: "And what happens if `p = -2` in `sum_{i=1..n} (n / i^2)`?",
    options: [
      "`sum_{i=1..infinity} 1/i^2 = pi^2 / 6` converges to a CONSTANT `< 2`! Thus `n * (pi^2 / 6) = Theta(n)` (NOT `n log n`!)",
      "`Theta(n log n)`",
      "`Theta(n^2)`",
      "`Theta(log n)`"
    ],
    answer: "`sum_{i=1..infinity} 1/i^2 = pi^2 / 6` converges to a CONSTANT `< 2`! Thus `n * (pi^2 / 6) = Theta(n)` (NOT `n log n`!)",
    explanation: "Basel series `1 + 1/4 + 1/9 + ... = 1.6449...` is O(1), so `n * O(1) = Theta(n)` — same math behind `buildHeap()` being `O(n)`!"
  },
  {
    id: 21,
    question: "Solve `for (i = n; i >= 1; i--) for (j = 1; j <= i; j++) op++;`:",
    options: [
      "`n + (n - 1) + ... + 1 = n(n + 1)/2 = Theta(n^2)`",
      "`Theta(n)`",
      "`Theta(n log n)`",
      "`Theta(1)`"
    ],
    answer: "`n + (n - 1) + ... + 1 = n(n + 1)/2 = Theta(n^2)`",
    explanation: "Counting down from `n` to `1` sums the exact same triangle backwards."
  },
  {
    id: 22,
    question: "Evaluate `for (i = 0; i < n; i++) { j = 0; while (j < n && someCondition(i, j)) j++; }` where `someCondition` only holds once on `j` OR resets? Wait: if `j` is NOT reset inside `i` (`int j = 0; for (i=0; i<n; i++) while (j < n && arr[j] <= i) j++;` — Sliding/Monotonic!):",
    options: [
      "Notice `j` initializes BEFORE `for (i)` and ONLY increments (`<= n` total steps across all `i`) -> `Theta(n)`!",
      "`Theta(n^2)`",
      "`Theta(n log n)`",
      "`Theta(1)`"
    ],
    answer: "Notice `j` initializes BEFORE `for (i)` and ONLY increments (`<= n` total steps across all `i`) -> `Theta(n)`!",
    explanation: "Always check WHERE `j = 0;` is placed! Inside `for(i)` -> resets every time (`O(n^2)`); outside `for(i)` -> amortized monotonic (`O(n)`)."
  },
  {
    id: 23,
    question: "What is the complexity of `for (i = 1; i <= n; i++) for (j = 1; j <= 2 * i; j++) op++;`?",
    options: [
      "`2 + 4 + 6 + ... + 2n = n(n + 1) = Theta(n^2)`",
      "`Theta(2^n)`",
      "`Theta(n)`",
      "`Theta(n log n)`"
    ],
    answer: "`2 + 4 + 6 + ... + 2n = n(n + 1) = Theta(n^2)`",
    explanation: "Sum of first `n` even integers equals `n(n + 1)` — twice the basic triangle, still `Theta(n^2)`."
  },
  {
    id: 24,
    question: "Solve `for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i) op++;` when `n = 12`. How many exact iterations execute?",
    options: [
      "`12 + 6 + 4 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 + 1 = 35` iterations (compared to `12^2 = 144` full square — matching `12 * H_12 ≈ 37`!)",
      "`144` iterations",
      "`12` iterations",
      "`78` iterations"
    ],
    answer: "`12 + 6 + 4 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 + 1 = 35` iterations (compared to `12^2 = 144` full square — matching `12 * H_12 ≈ 37`!)",
    explanation: "Checking concrete small numbers like `n = 12` validates summation formulas immediately on exam scratch paper."
  },
  {
    id: 25,
    question: "Why is Checking All 3-Element Combinations `for(i=0..n-1) for(j=i+1..n-1) for(k=j+1..n-1)` `Theta(n^3)`?",
    options: [
      "Exact count = Binomial Coefficient `C(n, 3) = n(n - 1)(n - 2) / 6 = Theta(n^3)`",
      "`Theta(3^n)`",
      "`Theta(n!)`",
      "`Theta(n^2)`"
    ],
    answer: "Exact count = Binomial Coefficient `C(n, 3) = n(n - 1)(n - 2) / 6 = Theta(n^3)`",
    explanation: "Choosing every ordered index triple `i < j < k` executes exact `C(n, 3)` times."
  },
  {
    id: 26,
    question: "And in general, `k` dependent loops choosing `0 <= i_1 < i_2 < ... < i_k < n` execute exact `C(n, k)` times = ?",
    options: [
      "`Theta(n^k)` for fixed constant `k` (`C(n, k) ≈ n^k / k!`)",
      "`Theta(k^n)`",
      "`Theta(2^n)`",
      "`Theta(n!)`"
    ],
    answer: "`Theta(n^k)` for fixed constant `k` (`C(n, k) ≈ n^k / k!`)",
    explanation: "Dividing `n^k` by fixed constant `k!` keeps asymptotic complexity `Theta(n^k)`."
  },
  {
    id: 27,
    question: "What happens in `for (i = 1; i <= n; i++) for (j = i; j < i + 100; j++) op++;`?",
    options: [
      "`Theta(n)`! Because `(i + 100) - i = 100` is a FIXED width sliding 100 steps per `i`, NOT growing with `i` or `n` (`100 * n = Theta(n)`!)",
      "`Theta(n^2)`",
      "`Theta(n log n)`",
      "`Theta(1)`"
    ],
    answer: "`Theta(n)`! Because `(i + 100) - i = 100` is a FIXED width sliding 100 steps per `i`, NOT growing with `i` or `n` (`100 * n = Theta(n)`!)",
    explanation: "Difference `(upper - lower)` determines inner loop trip count!"
  },
  {
    id: 28,
    question: "In `for (i = 0; i < n; i++) for (j = 0; j < n - i; j++)`, compare its complexity to `for (i = 0; i < n; i++) for (j = i; j < n; j++)`:",
    options: [
      "BOTH execute exact `n(n + 1) / 2` inner trips -> BOTH are identically `Theta(n^2)`!",
      "First is `Theta(n)`",
      "Second is `Theta(n)`",
      "First is `Theta(n log n)`"
    ],
    answer: "BOTH execute exact `n(n + 1) / 2` inner trips -> BOTH are identically `Theta(n^2)`!",
    explanation: "Notice `(n - i)` counts `n, n-1, ..., 1` and `[i .. n-1]` ALSO has length `(n - i)`."
  },
  {
    id: 29,
    question: "Solve `int count = 0; for (i = 1; i <= n; i++) { for (j = 1; j <= i * i; j++) { if (j % i == 0) count++; } }` — watch ONLY `if` vs full loop!",
    options: [
      "Although `if` passes only `i` times, the `for (j)` header & `%` check execute ALL `i^2` times per `i`! Total runtime is governed by `sum_{i=1..n} i^2 = Theta(n^3)`!",
      "`Theta(n^2)` because `count++` only runs `n(n+1)/2` times",
      "`Theta(n)`",
      "`Theta(n^4)`"
    ],
    answer: "Although `if` passes only `i` times, the `for (j)` header & `%` check execute ALL `i^2` times per `i`! Total runtime is governed by `sum_{i=1..n} i^2 = Theta(n^3)`!",
    explanation: "An `if` condition inside a loop still costs 1 step per loop iteration even when `if` evaluates False!"
  },
  {
    id: 30,
    question: "Which 3-step trick unlocks ANY dependent loop on exams?",
    options: [
      "1) Find exact trip count `c(i)` as `(upper - lower)/step` (or stopping condition `s(k) > n`), 2) Sum `sum c(i)` or solve `s(k) = n`, 3) Keep dominant degree (`sum i^p = n^(p+1)`, `sum 1/i = log n`, `k(k+1)/2 = n => sqrt(n)`)",
      "Count `for` keywords and raise `n` to that power always",
      "Always guess `O(n log n)`",
      "Ignore inner loop bounds"
    ],
    answer: "1) Find exact trip count `c(i)` as `(upper - lower)/step` (or stopping condition `s(k) > n`), 2) Sum `sum c(i)` or solve `s(k) = n`, 3) Keep dominant degree (`sum i^p = n^(p+1)`, `sum 1/i = log n`, `k(k+1)/2 = n => sqrt(n)`)",
    explanation: "Converting dependent bounds cleanly into summation algebra guarantees exact answers on every tricky nested loop."
  }
];

export default questions;
