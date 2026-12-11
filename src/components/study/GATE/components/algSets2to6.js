// GATE CSE Algorithms Question Sets: Sets 2 to 6 (20 GATE Qs per set = 100 Qs)

export const ALG_SETS_2_TO_6 = [
  // =========================================================================
  // SET 2: Asymptotic Notations (O, Omega, Theta, o, omega) & Growth Comparison
  // =========================================================================
  {
    setIndex: 1,
    title: "Set 2: Asymptotic Notations & Growth Rate Analysis",
    subtitle: "Covers tight/loose bounds (O, Omega, Theta, o, omega), exponential vs polynomial crossovers, Stirling's log(n!), and sum bounds.",
    checklist: [
      "Formal definitions of Big-O, Omega, Theta, little-o, and little-omega",
      "Comparing polylog, polynomial, sub-exponential, exponential & factorial functions",
      "Logarithmic identities: log(n!), n^(1/log n), 2^(sqrt(log n)), and harmonic sums",
    ],
    traps: [
      "`n^(1 / log2 n)` simplifies to `2^((log2 n) / log2 n) = 2 = Theta(1)` (a constant!).",
      "`f(n) = O(g(n))` does NOT guarantee `2^f(n) = O(2^g(n))` — check `f(n) = 2n, g(n) = n`!",
    ],
    questions: [
      {
        id: "alg-s2-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Asymptotic Crossover Point",
        syllabusTopic: "Exponential vs Quadratic Overtake",
        question: "What is the SMALLEST positive integer `n >= 1` for which `2^n > 100 * n^2` holds strictly?",
        answer: 15,
        explanation: "At `n = 14`, `2^14 = 16384 < 100 * 196 = 19600`. At `n = 15`, `2^15 = 32768 > 100 * 225 = 22500`."
      },
      {
        id: "alg-s2-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Ordering Growth Rates",
        syllabusTopic: "Slowest to Fastest Asymptotic Rank",
        question: "Arrange the four functions in STRICTLY INCREASING asymptotic order (`f1 << f2 << f3 << f4`): `A = (log2 n)^3`, `B = sqrt(n)`, `C = log2(n!)`, `D = n^(log2 log2 n)`:",
        options: [
          "A, B, C, D",
          "B, A, C, D",
          "A, C, B, D",
          "A, B, D, C"
        ],
        answer: 0,
        explanation: "Polylog `(log n)^3` < fractional polynomial `n^0.5` < linearithmic `log(n!) = Theta(n log n)` < super-polynomial `n^(log log n)`."
      },
      {
        id: "alg-s2-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Weighted Geometric Sum",
        syllabusTopic: "Exact Tree-Work Summation",
        question: "Evaluate the exact finite series `sum_{i = 1}^{5} i * 2^i` (`1*2 + 2*4 + 3*8 + 4*16 + 5*32`):",
        answer: 258,
        explanation: "`2 + 8 + 24 + 64 + 160 = 258` (matching formula `(n - 1)*2^(n + 1) + 2 = 4*64 + 2 = 258`)."
      },
      {
        id: "alg-s2-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Formal Asymptotic Logic",
        syllabusTopic: "Exponentiation, Logs & Trichotomy Pitfalls",
        question: "Let `f(n), g(n)` be positive asymptotically non-decreasing functions. Which statements are ALWAYS true?",
        options: [
          "`n^(1 / log2 n) = Theta(1)`",
          "`log2(n!) = Theta(n log n)` (by Stirling's bound)",
          "`f(n) + g(n) = Theta(max(f(n), g(n)))`",
          "If `f(n) = O(g(n))`, then `2^(f(n)) = O(2^(g(n)))` always"
        ],
        answer: [0, 1, 2],
        explanation: "Take `f(n) = 2n` and `g(n) = n`: `2n = O(n)`, YET `2^(2n) = 4^n` is NOT `O(2^n)`!"
      },
      {
        id: "alg-s2-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Comparing Non-Trivial Powers",
        syllabusTopic: "(log n)^log n vs n / log n",
        question: "Compare `f(n) = (log2 n)^(log2 n)` and `g(n) = n^100` for sufficiently large `n`:",
        options: [
          "`f(n) = o(g(n))`",
          "`f(n) = omega(g(n))` (i.e. `(log n)^(log n)` strictly outgrows EVERY fixed polynomial `n^c`!)",
          "`f(n) = Theta(g(n))`",
          "Incomparable due to oscillation"
        ],
        answer: 1,
        explanation: "Take logs: `log f(n) = (log n) * (log log n)` vs `log g(n) = 100 * (log n)`. Since `log log n -> infinity > 100`, `f(n)` dominates `n^100`!"
      },
      {
        id: "alg-s2-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Empirical Timing Crossover",
        syllabusTopic: "Insertion 8n^2 vs Merge 64n log2 n",
        question: "Algorithm A executes `8 * n^2` steps and Algorithm B executes `64 * n * log2(n)` steps. Testing ONLY powers of two `n = 2^k` (`k >= 1`), at what SMALLEST power-of-two `n` does Algorithm B FIRST use strictly fewer steps than Algorithm A (`64 n log2 n < 8 n^2`)?",
        answer: 64,
        explanation: "Simplify inequality: `8 * log2(n) < n`. For `n = 32`: `8*5 = 40 > 32` (`A` wins). For `n = 64`: `8*6 = 48 < 64` (`B` wins!)."
      },
      {
        id: "alg-s2-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Big-O Algebra on Logs",
        syllabusTopic: "Taking Logs Under Big-O",
        question: "Given `f(n) >= 2`, `g(n) >= 2`, and `f(n) = O(g(n))`, which implication holds unconditionally?",
        options: [
          "`2^f(n) = O(2^g(n))`",
          "`log2(f(n)) = O(log2(g(n)))`",
          "`f(n)^2 = O(g(n))`",
          "`f(n) = Theta(g(n))`"
        ],
        answer: 1,
        explanation: "`f(n) <= c * g(n) => log f(n) <= log c + log g(n) <= (1 + log c) log g(n)` for `g(n) >= 2`, so `log f = O(log g)` ALWAYS!"
      },
      {
        id: "alg-s2-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Little-o Notation",
        syllabusTopic: "Strictly Slower Asymptotic Growth",
        question: "Which statement is **TRUE** using strict little-o (`o`) and little-omega (`omega`) notations?",
        options: [
          "`2n^2 = o(n^2)`",
          "`n^1.999 = o(n^2 / log2(n))`",
          "`n^2 = omega(n^2)`",
          "`log2(n) = o(log10(n))`"
        ],
        answer: 1,
        explanation: "Constant multiples (`2n^2` vs `n^2`, `log2 n` vs `log10 n`) are `Theta`, never `o` or `omega`. Because `n^0.001 >> log n`, `n^1.999 / (n^2 / log n) = (log n) / n^0.001 -> 0`!"
      },
      {
        id: "alg-s2-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Integral Bounding Sums",
        syllabusTopic: "Sum of Square Roots vs Logs",
        question: "What is the tight asymptotic bound of `sum_{k=1}^{n} k^(3/2)`?",
        options: ["Theta(n^(3/2))", "Theta(n^2)", "Theta(n^(5/2))", "Theta(n^(5/2) log n)"],
        answer: 2,
        explanation: "`integral_0^n x^(3/2) dx = (2/5) n^(5/2) = Theta(n^(5/2))`."
      },
      {
        id: "alg-s2-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Log Simplification",
        syllabusTopic: "Exponent + Root Log Calculation",
        question: "Evaluate the exact integer `log2(1024^3) + log2(sqrt(256))`:",
        answer: 34,
        explanation: "`1024^3 = (2^10)^3 = 2^30` (`log2 = 30`), and `sqrt(256) = 16 = 2^4` (`log2 = 4`). Sum = `30 + 4 = 34`."
      },
      {
        id: "alg-s2-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Tricky Asymptotic Identities",
        syllabusTopic: "Sub-Exponentials & Iterated Logs",
        question: "Which asymptotic relations hold for all `n -> infinity`?",
        options: [
          "`2^(sqrt(2 * log2 n))` grows strictly SLOWER than `n^0.01` (`o(n^0.01)`)",
          "`log2(n^n) = Theta(n log n)`",
          "`(n + 1)! = O(n!)`",
          "`sum_{k=1}^{n} 1/k = Theta(log n)`"
        ],
        answer: [0, 1, 3],
        explanation: "`(n + 1)! / n! = n + 1 -> infinity`, so `(n + 1)!` is `omega(n!)`, NOT `O(n!)`! Meanwhile `sqrt(2 log n) = o(0.01 log n)`."
      },
      {
        id: "alg-s2-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Comparable Oscillating Functions",
        syllabusTopic: "Sinusoidal Failures of Trichotomy",
        question: "Consider `f(n) = n^(2 + sin(n))` and `g(n) = n^2`. How do `f(n)` and `g(n)` relate asymptotically?",
        options: [
          "`f(n) = O(g(n))`",
          "`f(n) = Omega(g(n))`",
          "Neither `f(n) = O(g(n))` nor `f(n) = Omega(g(n))` holds (`f` oscillates between `n` and `n^3`!)",
          "`f(n) = Theta(n^3)`"
        ],
        answer: 2,
        explanation: "Because `sin(n)` swings infinitely often near `+1` (`n^3 >> n^2`) and `-1` (`n << n^2`), asymptotic trichotomy fails between `f` and `g`!"
      },
      {
        id: "alg-s2-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Geometric Halving Loop Count",
        syllabusTopic: "Exact Step Summation",
        question: "How many total inner steps execute for `n = 64` in `for (i = n; i >= 1; i /= 2) for (j = 0; j < i; j++) steps++;`?",
        answer: 127,
        explanation: "`64 + 32 + 16 + 8 + 4 + 2 + 1 = 127` total inner iterations."
      },
      {
        id: "alg-s2-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Best vs Worst vs Tight Theta",
        syllabusTopic: "Confusing Case Analysis With Notations",
        question: "Which statement is a classic **misconception** in algorithm analysis?",
        options: [
          "Worst-case time of QuickSort is `Theta(n^2)`",
          "`Big-O` means worst-case while `Big-Omega` means best-case",
          "Worst-case time of Merge Sort is `Theta(n log n)`",
          "`f(n) = Theta(g(n))` iff `f(n) = O(g(n))` and `f(n) = Omega(g(n))`"
        ],
        answer: 1,
        explanation: "`O / Omega / Theta` describe upper/lower/tight bounds of ANY chosen function (`best`, `average`, OR `worst` case — e.g. Insertion sort worst-case is `Omega(n^2)`!)."
      },
      {
        id: "alg-s2-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Floor-Division Harmonic Sum",
        syllabusTopic: "Sieve Inner Trip Count Small N",
        question: "Compute the exact integer value of `sum_{i = 1}^{6} floor(24 / i)`:",
        answer: 58,
        explanation: "Sum = `24 + 12 + 8 + 6 + 4 + 4 = 58`."
      },
      {
        id: "alg-s2-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Base Independence of Logs",
        syllabusTopic: "Polynomially vs Constant Scaling",
        question: "Why can algorithm analysts write `Theta(log n)` without specifying the base (`2`, `e`, or `10`), YET `Theta(2^n)` CANNOT drop its base (`2^n` vs `3^n`)?",
        options: [
          "`log_a n / log_b n = log_a b` (a constant factor absorbed into Theta), whereas `3^n / 2^n = (1.5)^n -> infinity` (not constant!)",
          "Exponentials ignore constants",
          "Natural logs equal log base 2 numerically",
          "Hardware executes base-2 logs in 1 cycle"
        ],
        answer: 0,
        explanation: "Change-of-base scales logarithms by a constant (`Theta` invariant), whereas changing exponential base multiplies by an unbounded `(b/a)^n` factor!"
      },
      {
        id: "alg-s2-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Information-Theoretic Bits",
        syllabusTopic: "ceil(log2(5!))",
        question: "What is the exact integer value of `ceil(log2(5!))` (minimum worst-case comparisons to sort 5 arbitrary keys)?",
        answer: 7,
        explanation: "`5! = 120`. Since `2^6 = 64 < 120 <= 128 = 2^7`, `ceil(log2(120)) = 7`."
      },
      {
        id: "alg-s2-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Iterated Log log* n",
        syllabusTopic: "Ackermann Inverse & log* Comparison",
        question: "Rank the ultra-slowly growing functions from SMALLEST to LARGEST as `n -> infinity`: `1, log*(n), log2(log2 n), sqrt(log2 n)`:",
        options: [
          "`1 < sqrt(log2 n) < log2(log2 n) < log*(n)`",
          "`1 < log*(n) < log2(log2 n) < sqrt(log2 n)`",
          "`log*(n) < 1 < log2(log2 n) < sqrt(log2 n)`",
          "`1 < log2(log2 n) < log*(n) < sqrt(log2 n)`"
        ],
        answer: 1,
        explanation: "For `n = 2^65536`: `log*(n) = 5` << `log2(log2 n) = 16` << `sqrt(log2 n) = 256`!"
      },
      {
        id: "alg-s2-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Time Budget Scaling",
        syllabusTopic: "Doubling Max Solvable Input Size",
        question: "An `O(n^3)` cubic algorithm solves an instance of size `n = 100` in `1` second. If hardware becomes `8x` faster (`8` seconds budget equivalently), what largest input size `n'` can it solve within the same 1 wall-clock second?",
        answer: 200,
        explanation: "`(n')^3 = 8 * (100)^3 => n' = 2 * 100 = 200`."
      },
      {
        id: "alg-s2-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Runtime Scaling & Polynomials",
        syllabusTopic: "Closure & Max Rules",
        question: "Which general properties of Big-O / Theta hold?",
        options: [
          "Any fixed-degree polynomial `a_d n^d + ... + a_0` (`a_d > 0`) satisfies `Theta(n^d)`",
          "`sum_{i=1}^{n} log2(i) = Theta(n log n)`",
          "`max(f(n), g(n)) = Theta(f(n) + g(n))` for positive `f, g`",
          "`n * sin^2(n) + n = Theta(n^2)`"
        ],
        answer: [0, 1, 2],
        explanation: "`n * sin^2(n) + n` lies strictly between `n` and `2n`, giving `Theta(n)`, NOT `Theta(n^2)`."
      }
    ]
  },

  // =========================================================================
  // SET 3: Recurrence Relations — Substitution, Recursion Tree & Akra-Bazzi
  // =========================================================================
  {
    setIndex: 2,
    title: "Set 3: Recurrence Relations — Substitution, Recursion Tree & Akra-Bazzi",
    subtitle: "Covers exact telescoping recurrences, unequal split recursion trees (n/3 + 2n/3), Akra-Bazzi theorem, and non-linear variable substitutions.",
    checklist: [
      "Telescoping difference equations (`T(n) = T(n-1) + f(n)`)",
      "Recursion tree asymmetric depths & Akra-Bazzi rule (`sum a_i b_i^(-p) = 1`)",
      "Domain transformations (`n = 2^m` for `T(sqrt(n))`, `T(n-a) + ...`)",
    ],
    traps: [
      "In substitution proofs for `T(n) = 2T(n/2) + n` attempting `O(n)`, subtracting a lower-order `-dn` term fixes `2*c(n/2) - d` issues — don't forget exact inductive hypotheses!",
      "`T(n) = T(n/3) + T(2n/3) + n` adds `<= n` across every full level of longest height `log_{3/2}(n)`, resolving to `Theta(n log n)`!",
    ],
    questions: [
      {
        id: "alg-s3-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Exact Merge-Sort Recurrence",
        syllabusTopic: "Computing T(64)",
        question: "Given `T(1) = 1` and `T(n) = 2 * T(n / 2) + n` for powers of `2`, what exact integer value does `T(64)` evaluate to?",
        answer: 448,
        explanation: "Closed form for `n = 2^k`: `T(n) = n * (1 + log2(n)) = 64 * (1 + 6) = 448`."
      },
      {
        id: "alg-s3-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Asymmetric Split Tree",
        syllabusTopic: "T(n/3) + T(2n/3) + n Tight Bound",
        question: "What is the tight asymptotic bound of `T(n) = T(n / 3) + T(2n / 3) + c*n` (`c > 0` constant)?",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n^(log_{3/2} 2))", "Theta(n^2)"],
        answer: 1,
        explanation: "Every full level sums to `n`; shortest leaves stop at `log_3 n`, deepest at `log_{3/2} n = Theta(log n)` -> `Theta(n log n)` (also confirmed by Akra-Bazzi `p = 1`: `(1/3)^1 + (2/3)^1 = 1`!)."
      },
      {
        id: "alg-s3-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Linear Recurrence Telescoping",
        syllabusTopic: "Sum of Squares T(10)",
        question: "Let `T(0) = 0` and `T(n) = T(n - 1) + n^2` for `n >= 1`. What exact value is `T(10)`?",
        answer: 385,
        explanation: "`T(10) = sum_{k=1}^{10} k^2 = 10 * 11 * 21 / 6 = 385`."
      },
      {
        id: "alg-s3-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Akra-Bazzi Critical Exponents",
        syllabusTopic: "Multiple Subproblem Ratio Test",
        question: "Using the Akra-Bazzi test (`sum a_i * b_i^(-p) = 1`), which recurrences solve to **`Theta(n)`**?",
        options: [
          "`T(n) = T(n / 3) + T(n / 4) + n`",
          "`T(n) = T(n / 5) + T(7n / 10) + n`",
          "`T(n) = 2 T(n / 4) + sqrt(n) + n`",
          "`T(n) = T(n / 2) + T(n / 3) + T(n / 6) + n`"
        ],
        answer: [0, 1, 2],
        explanation: "Notice `(1/3 + 1/4 = 7/12 < 1)`, `(1/5 + 7/10 = 9/10 < 1)`, and `2*(1/4) = 1/2 < 1` -> root-heavy `Theta(n)`. Option D sums `1/2 + 1/3 + 1/6 = 1`, giving `Theta(n log n)`!"
      },
      {
        id: "alg-s3-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decreasing Sub-Problem Recurrence",
        syllabusTopic: "T(n) = T(n - 1) + 1 / n",
        question: "Solve `T(n) = T(n - 1) + 1 / n` with `T(1) = 1`:",
        options: ["Theta(1)", "Theta(log log n)", "Theta(log n)", "Theta(n)"],
        answer: 2,
        explanation: "`T(n) = sum_{k=1}^{n} (1 / k) = H_n = Theta(log n)`."
      },
      {
        id: "alg-s3-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Leaf-Work Evaluation",
        syllabusTopic: "Computing Homogeneous Tree Value",
        question: "Given `T(1) = 2` and `T(n) = 3 * T(n / 2)` for powers of `2`, what integer value is `T(16)`?",
        answer: 162,
        explanation: "`T(16) = 2 * 3^(log2 16) = 2 * 3^4 = 2 * 81 = 162`."
      },
      {
        id: "alg-s3-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Square-Root Transformation",
        syllabusTopic: "T(n) = 2 T(sqrt(n)) + log2 n",
        question: "Solve `T(n) = 2 * T(sqrt(n)) + log2(n)` asymptotically:",
        options: [
          "Theta(log n)",
          "Theta(log n * log log n)",
          "Theta(sqrt(n))",
          "Theta(n)"
        ],
        answer: 1,
        explanation: "Substitute `m = log2(n)` (`n = 2^m`): `S(m) = 2 S(m / 2) + m = Theta(m log m) = Theta(log n * log log n)`."
      },
      {
        id: "alg-s3-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Recursion Tree Exact Total",
        syllabusTopic: "Evaluating Root-Dominated Tree at n=64",
        question: "Given `T(1) = 1` and `T(n) = 3 * T(n / 4) + n` for powers of `4`, compute the exact integer value of `T(64)`:",
        answer: 175,
        explanation: "Level 0 (`64`), level 1 (`3*16 = 48`), level 2 (`9*4 = 36`), leaves level 3 (`27*1 = 27`). Sum = `64 + 48 + 36 + 27 = 175`."
      },
      {
        id: "alg-s3-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subtraction Recurrence Explosion",
        syllabusTopic: "T(n) = 2T(n - 2) + n",
        question: "What is the tight asymptotic complexity of `T(n) = 2 * T(n - 2) + 1` (`T(0) = T(1) = 1`)?",
        options: ["Theta(n)", "Theta(n^2)", "Theta(2^(n/2))", "Theta(2^n)"],
        answer: 2,
        explanation: "Depth is `n / 2` with branching factor `2`, producing `2^(n/2)` calls (`(sqrt(2))^n = Theta(2^(n/2))`, strictly `o(2^n)`!)."
      },
      {
        id: "alg-s3-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Substitution Numerical Check",
        syllabusTopic: "Square-Root Domain Numerical",
        question: "Given `T(2) = 1` and `T(n) = 2 * T(sqrt(n)) + log2(n)` for `n = 2^(2^k)`, evaluate exact `T(65536)` (`n = 2^16`):",
        answer: 80,
        explanation: "`T(2)=1`, `T(4)=2(1)+2=4`, `T(16)=2(4)+4=12`, `T(256)=2(12)+8=32`, `T(65536)=2(32)+16=80`."
      },
      {
        id: "alg-s3-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Recurrence Solutions Audit",
        syllabusTopic: "Checking Standard GATE Recurrences",
        question: "Which asymptotic solutions to recurrences (`base O(1)`) are **CORRECT**?",
        options: [
          "`T(n) = T(n - 1) + n` -> `Theta(n^2)`",
          "`T(n) = T(n - 1) + log n` -> `Theta(n log n)`",
          "`T(n) = T(n / 2) + 1` -> `Theta(log n)`",
          "`T(n) = 2 T(n - 1) + n` -> `Theta(n * 2^n)`"
        ],
        answer: [0, 1, 2],
        explanation: "Notice `T(n) = 2 T(n-1) + n` solves to `Theta(2^n)` because the exponential growth `2^n` absorbs `+ n` (`sum i / 2^i = O(1)`), NOT `Theta(n * 2^n)`."
      },
      {
        id: "alg-s3-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Double Exponential Recurrence",
        syllabusTopic: "T(n) = T(sqrt(n)) + O(1) vs T(n/2)",
        question: "What is the solution to `T(n) = T(n - sqrt(n)) + 1` (`T(1) = 1`)?",
        options: ["Theta(log n)", "Theta(sqrt(n))", "Theta(n)", "Theta(n^(3/2))"],
        answer: 1,
        explanation: "Stepping down from `n` to `n / 2` subtracts `~sqrt(n)` at least `n / (2 sqrt(n)) = 0.5 sqrt(n)` times, giving geometric step sum `Theta(sqrt(n))`!"
      },
      {
        id: "alg-s3-q13",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Arithmetic Step Recurrence",
        syllabusTopic: "Step-by-2 Base Evaluation",
        question: "Given `T(1) = 3` and `T(n) = T(n - 2) + 5` for odd `n >= 3`, compute `T(21)`:",
        answer: 53,
        explanation: "`21` steps from `1` in increments of `2`: `(21 - 1) / 2 = 10` additions of `5` -> `3 + 50 = 53`."
      },
      {
        id: "alg-s3-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Recursive Polynomial Work",
        syllabusTopic: "T(n) = T(n - 1) + n^k Sum",
        question: "For fixed integer `k >= 0`, what is the tight solution of `T(n) = T(n - 1) + n^k`?",
        options: ["Theta(n^k)", "Theta(n^(k + 1))", "Theta(n^k log n)", "Theta((k + 1)^n)"],
        answer: 1,
        explanation: "Summing `i^k` from `1..n` approximates integral `n^(k + 1) / (k + 1) = Theta(n^(k + 1))`."
      },
      {
        id: "alg-s3-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Homogeneous Shift Recurrence",
        syllabusTopic: "T(n) = 2 T(n - 1) - 1 Trace",
        question: "With `T(0) = 3` and `T(n) = 2 * T(n - 1) - 1`, compute `T(6)`:",
        answer: 129,
        explanation: "Closed form `T(n) = 2^(n + 1) + 1`: `T(0)=3, 1->5, 2->9, 3->17, 4->33, 5->65, 6->129`."
      },
      {
        id: "alg-s3-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Logarithmic Multiplier Recurrence",
        syllabusTopic: "T(n) = T(n - 1) + n / log n",
        question: "What is the tight bound for `T(n) = T(n - 2) + 2*n`?",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n^2)", "Theta(2^n)"],
        answer: 2,
        explanation: "Arithmetic sum `2 + 6 + 10 + ... + 2n` has `n / 2` terms averaging `~n` -> `Theta(n^2)`."
      },
      {
        id: "alg-s3-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Asymmetric Tree Height Difference",
        syllabusTopic: "Shallowest vs Deepest Leaf Ratio",
        question: "In recursion tree `T(n) = T(n / 2) + T(n / 4) + n` starting at `n = 256` (stopping when node value `< 1`, so integer floor `256 -> 128, 64 -> ...`), what is `(longest_branch_edges - shortest_branch_edges)` from `256` to `1` (`256/2^8 = 1` vs `256/4^4 = 1`)?",
        answer: 4,
        explanation: "Fastest descent divides by `4` (`256 -> 64 -> 16 -> 4 -> 1`: `4` edges). Slowest descent divides by `2` (`256 -> 128 -> ... -> 1`: `8` edges). Difference = `8 - 4 = 4`!"
      },
      {
        id: "alg-s3-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Inductive Substitution Trap",
        syllabusTopic: "Why O(n) Inductive Hypothesis Must Strengthen",
        question: "When proving `T(n) = 2 T(floor(n / 2)) + 1` is `O(n)` by mathematical induction, assuming naive `T(k) <= c * k` yields `2 c (n / 2) + 1 = c n + 1` (FAILS to close!). How do we fix the inductive hypothesis?",
        options: [
          "Change bound to `O(n^2)`",
          "Subtract a lower-order constant: assume `T(k) <= c * k - d` (`d >= 1`), giving `2(c n/2 - d) + 1 = c n - 2d + 1 <= c n - d` cleanly!",
          "Drop the `+ 1` work term",
          "Ignore base cases"
        ],
        answer: 1,
        explanation: "Subtracting lower-order constant `d >= 1` creates slack `-2d + 1 <= -d` (`d = 1` works!) so induction closes strictly."
      },
      {
        id: "alg-s3-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Nested Recurrence Depth",
        syllabusTopic: "Evaluating Two-Step Fib Recurrence",
        question: "Given `T(0) = 1, T(1) = 3` and `T(n) = T(n - 1) + 2 * T(n - 2)`, evaluate `T(5)`:",
        answer: 43,
        explanation: "`T(0)=1, T(1)=3, T(2)=3+2=5, T(3)=5+6=11, T(4)=11+10=21, T(5)=21+22=43`."
      },
      {
        id: "alg-s3-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Divide vs Decrease Recurrences",
        syllabusTopic: "Classifying Complexity Families",
        question: "Which asymptotic classifications are TRUE?",
        options: [
          "Branch-and-divide by constant `b > 1` with `1` recursive call (`T(n) = T(n/b) + c`) takes `Theta(log n)`",
          "Subtract-by-constant with `1` recursive call (`T(n) = T(n-1) + c`) takes `Theta(n)`",
          "Subtract-by-constant with `2` recursive calls (`T(n) = 2 T(n-1) + c`) takes `Theta(2^n)`",
          "Divide-by-constant with `a = b^k` (`T(n) = b^k T(n/b) + n^k`) always takes `Theta(n^k)` without `log n`"
        ],
        answer: [0, 1, 2],
        explanation: "When `f(n) = n^(log_b a)`, all `log n` levels contribute equally, multiplying by `log n` -> `Theta(n^k log n)` (Master Case 2)."
      }
    ]
  },

  // =========================================================================
  // SET 4: Master Theorem & Divide-and-Conquer Proofs
  // =========================================================================
  {
    setIndex: 3,
    title: "Set 4: Master Theorem & Divide-and-Conquer Algorithms",
    subtitle: "Covers all 3 Master Theorem cases + regularity check, Strassen & Karatsuba multiplication, Closest Pair, and D&C invariants.",
    checklist: [
      "Strict Master Theorem polynomial epsilon gaps & regularity condition `a f(n/b) <= c f(n)`",
      "Cases where Master Theorem does NOT apply (non-polynomial gap such as `n / log n`)",
      "Karatsuba (`3` calls -> `n^1.585`), Strassen (`7` calls -> `n^2.807`), and `O(n log n)` Closest Pair",
    ],
    traps: [
      "`T(n) = 2T(n/2) + n / log n` FAILS standard Master Theorem because `n / log n` is smaller than `n^(log_2 2) = n`, YET NOT by a polynomial `n^epsilon` factor! (Solves to `Theta(n log log n)`!).",
      "Extended Master Case 2 for `f(n) = n^c * (log n)^k` gives `Theta(n^c log^(k+1) n)` for ALL `k > -1`!",
    ],
    questions: [
      {
        id: "alg-s4-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Classic Non-Poly Gap Trap",
        syllabusTopic: "When Master Theorem Fails",
        question: "Does standard Master Theorem apply to `T(n) = 2 * T(n / 2) + n / log2(n)`, and what is its true asymptotic solution?",
        options: [
          "Master Case 1 applies -> `Theta(n)`",
          "Master Case 2 applies -> `Theta(n log n)`",
          "Master Theorem DOES NOT APPLY (gap `< n^eps`), and recursion tree gives `Theta(n log log n)`",
          "Master Case 3 applies -> `Theta(n / log n)`"
        ],
        answer: 2,
        explanation: "`(n / log n) / n = 1 / log n` shrinks slower than `n^(-eps)` for every `eps > 0`, failing Case 1. Summing `n * sum (1 / j)` over `j=1..log n` yields `Theta(n log log n)`!"
      },
      {
        id: "alg-s4-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Strassen Block Multiplication",
        syllabusTopic: "Counting Scalar Mults in Strassen vs Naive",
        question: "For `2 x 2` block matrices, classic D&C uses `8` recursive multiplications while Strassen uses `7`. Multiplying two `8 x 8` matrices via `3` recursive levels (`8 = 2^3`, stopping down to `1 x 1` scalar base!) uses how many scalar multiplications LESS with Strassen compared to `8^3 = 512`?",
        answer: 169,
        explanation: "Classic: `8^3 = 512`. Strassen: `7^3 = 343`. Savings = `512 - 343 = 169` scalar multiplications!"
      },
      {
        id: "alg-s4-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Master Theorem All 3 Cases",
        syllabusTopic: "T(n) = 8 T(n/2) + n^2 log n",
        question: "Solve `T(n) = 8 * T(n / 2) + n^2 * log2(n)`:",
        options: [
          "Theta(n^2 log^2 n)",
          "Theta(n^3)",
          "Theta(n^3 log n)",
          "Theta(n^2)"
        ],
        answer: 1,
        explanation: "Critical exponent `n^(log_2 8) = n^3`. Since `n^2 log n = O(n^(3 - 0.5))`, Master Case 1 dominates -> `Theta(n^3)`!"
      },
      {
        id: "alg-s4-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Divide-and-Conquer Algorithms",
        syllabusTopic: "Karatsuba, Strassen & Closest Pair",
        question: "Which classic Divide-and-Conquer complexity bounds are TRUE?",
        options: [
          "Karatsuba fast integer multiplication solves `n`-digit product in `Theta(n^(log2 3))` (`~n^1.585`) bit ops",
          "Strassen's matrix multiplication solves `n x n` product in `Theta(n^(log2 7))` (`~n^2.807`)",
          "Divide-and-Conquer 2D Closest Pair of `n` points runs in `Theta(n log n)` by checking at most `7` subsequent strip neighbors per point",
          "Binary Search solves `T(n) = 2 T(n / 2) + 1` in `Theta(log n)`"
        ],
        answer: [0, 1, 2],
        explanation: "Binary Search only recurses into ONE half (`T(n) = T(n/2) + O(1)`); `2T(n/2) + 1` takes `Theta(n)`!"
      },
      {
        id: "alg-s4-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Master Case 3 Regularity",
        syllabusTopic: "Non-Uniform f(n) Regularity",
        question: "Which condition MUST hold in Master Case 3 (`f(n) = Omega(n^(log_b a + eps))`) so that root work strictly dominates recursion levels (`T(n) = Theta(f(n))`)?",
        options: [
          "`a * f(n / b) <= c * f(n)` for some constant `c < 1` and sufficiently large `n`",
          "`a < b` always",
          "`f(n) <= log n`",
          "`a * f(n / b) >= 2 * f(n)`"
        ],
        answer: 0,
        explanation: "The regularity condition guarantees total level work decreases geometrically so the root term captures `Theta(f(n))`."
      },
      {
        id: "alg-s4-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Karatsuba Recursion Savings",
        syllabusTopic: "Number of Multiplications at Size 16",
        question: "Karatsuba multiplies two `n`-digit integers using `3` calls of size `n / 2`. For `n = 16` (`4` halvings down to `1`-digit scalar products), how many `1`-digit scalar multiplications execute (`3^4`)?",
        answer: 81,
        explanation: "`16 = 2^4` -> `3^4 = 81` base scalar products (vs `16^2 = 256` schoolbook)."
      },
      {
        id: "alg-s4-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Extended Case 2 Negative Log Power",
        syllabusTopic: "T(n) = 2T(n/2) + n * log^2 n",
        question: "What is the tight bound for `T(n) = 2 * T(n / 2) + n * (log2 n)^2`?",
        options: [
          "Theta(n log^2 n)",
          "Theta(n log^3 n)",
          "Theta(n^2)",
          "Theta(n log n)"
        ],
        answer: 1,
        explanation: "Extended Master Case 2 (`k = 2 > -1`): `Theta(n^(log_2 2) * log^(2 + 1) n) = Theta(n log^3 n)`."
      },
      {
        id: "alg-s4-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Closest Pair Strip Comparison Bound",
        syllabusTopic: "7-Point Geometric Box Limit",
        question: "In the `O(n log n)` 2D Closest Pair Divide-and-Conquer algorithm, a point `p` inside the vertical strip of width `2 * delta` only needs to check distances against at most how many succeeding `y`-sorted points before `delta_y >= delta` guarantees no closer pair?",
        answer: 7,
        explanation: "Partitioning the `2*delta x delta` rectangle into `8` boxes of size `(delta/2) x (delta/2)` can hold at most 1 point per box (`8 - 1 = 7` others max!)."
      },
      {
        id: "alg-s4-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Master Case 3 Exponential f(n)",
        syllabusTopic: "T(n) = 3 T(n/4) + n log n",
        question: "Solve `T(n) = 3 * T(n / 4) + n * log2(n)`:",
        options: [
          "Theta(n^(log_4 3))",
          "Theta(n)",
          "Theta(n log n)",
          "Theta(n log^2 n)"
        ],
        answer: 2,
        explanation: "`n^(log_4 3) approx n^0.79`. Here `f(n) = n log n = Omega(n^(0.79 + 0.2))`, and `(3/4) n log(n/4) <= (3/4) n log n`, satisfying Master Case 3 -> `Theta(n log n)`!"
      },
      {
        id: "alg-s4-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Exponentiation Multiplies",
        syllabusTopic: "Square-and-Multiply Exact Count",
        question: "Computing `x^45` (`45 = 101101_2`, `6` bits, `4` ones) via standard top-down binary exponentiation `pow(x, n)` performs 1 squaring per bit transition after the top bit AND 1 extra multiply whenever a bit is `1`. How many TOTAL multiplications run (`5 + 3`)?",
        answer: 8,
        explanation: "Recursive trace: `45->22` (`sq + mul`), `22->11` (`sq`), `11->5` (`sq + mul`), `5->2` (`sq + mul`), `2->1` (`sq`). Base `1` returns `x` (`0` mults!). Count: `5` squarings + `3` extra multiplies (`2,5,11,45` odd -> `45,11,5` = `3` odds!) = `8` multiplications!"
      },
      {
        id: "alg-s4-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Master Theorem Failure Cases",
        syllabusTopic: "Identifying Invalid Master Applications",
        question: "For which recurrences can **standard** (unextended 3-case) Master Theorem **NOT** be directly applied (`a >= 1, b > 1`)?",
        options: [
          "`T(n) = 2 T(n / 2) + n * log2(n)` (fails strict poly gap unless using extended Case 2!)",
          "`T(n) = 0.5 * T(n / 2) + n` (`a < 1` violates subproblem count >= 1!)",
          "`T(n) = T(n / 2) + 2^n` (Case 3 regularity DOES apply!)",
          "`T(n) = 2^n * T(n / 2) + n` (`a` is not a constant!)"
        ],
        answer: [0, 1, 3],
        explanation: "Standard Master requires constant `a >= 1`, constant `b > 1`, and polynomial gaps (note `T(n/2) + 2^n` satisfies Case 3 cleanly -> `Theta(2^n)`!)."
      },
      {
        id: "alg-s4-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Maximum Subarray Divide & Conquer",
        syllabusTopic: "Crossing Midpoint Scan",
        question: "In the Divide-and-Conquer Maximum Subarray Sum algorithm (recur on left half, right half, and cross-midpoint best), what recurrence describes its runtime?",
        options: [
          "`T(n) = 2 T(n / 2) + O(1) => Theta(n)`",
          "`T(n) = 2 T(n / 2) + Theta(n) => Theta(n log n)`",
          "`T(n) = T(n / 2) + Theta(n) => Theta(n)`",
          "`T(n) = 4 T(n / 2) + Theta(n) => Theta(n^2)`"
        ],
        answer: 1,
        explanation: "Finding the best crossing sum scans `Theta(n)` elements outward from `mid` -> `T(n) = 2T(n/2) + Theta(n) = Theta(n log n)` (slower than `O(n)` Kadane's DP!)."
      },
      {
        id: "alg-s4-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Master Theorem Critical Dimension",
        syllabusTopic: "Integer a Yielding Theta(n^2 log n)",
        question: "In the recurrence `T(n) = a * T(n / 3) + c * n^2`, what exact integer branching factor `a` puts it in **Master Case 2** solving to `Theta(n^2 log n)`?",
        answer: 9,
        explanation: "We need `log_3(a) = 2 => a = 3^2 = 9`."
      },
      {
        id: "alg-s4-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counting Inversions Merge Sort",
        syllabusTopic: "Cross-Split Inversions Step",
        question: "While merging sorted halves `L[0..n1-1]` and `R[0..n2-1]` to count global inversions, whenever `L[i] > R[j]`, how many inversions involving `R[j]` are added immediately?",
        options: ["1", "`i + 1`", "`n1 - i` (all remaining elements `L[i..n1-1]` in `L` exceed `R[j]`!)", "`n2 - j`"],
        answer: 2,
        explanation: "Because `L` is sorted ascending, `L[i] > R[j]` implies every `L[k]` (`i <= k < n1`) also exceeds `R[j]`, adding `n1 - i` inversions in `O(1)`!"
      },
      {
        id: "alg-s4-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FFT Butterfly Complexity Eval",
        syllabusTopic: "2-Way Polynomial D&C Steps",
        question: "Cooley-Tukey FFT evaluates an `(N - 1)`-degree polynomial at `N` roots of unity using `T(N) = 2 T(N / 2) + (N / 2)` butterfly operations (`T(1) = 0`). How many butterfly ops run for `N = 64` (`(N/2) * log2(N)`)?",
        answer: 192,
        explanation: "`(64 / 2) * log2(64) = 32 * 6 = 192` butterfly operations."
      },
      {
        id: "alg-s4-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Optimal Matrix Exponentiation",
        syllabusTopic: "Logarithmic N-th Fibonacci",
        question: "Computing the `n`-th Fibonacci number modulo `10^9 + 7` via Divide-and-Conquer `2 x 2` matrix exponentiation runs in:",
        options: ["Theta(n)", "Theta(log n)", "Theta(sqrt(n))", "Theta(2^n)"],
        answer: 1,
        explanation: "`[[1,1],[1,0]]^n` computes in `O(log n)` `2 x 2` matrix multiplications (`O(1)` each)."
      },
      {
        id: "alg-s4-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE D&C Space Complexity Stack vs Merge",
        syllabusTopic: "Worst-Case Tree Depth Space",
        question: "A balanced Divide-and-Conquer algorithm breaks an instance of `n = 1024` into `4` subproblems of size `n / 2` solved sequentially (reusing heap buffers -> `O(1)` per call, `80` bytes per stack frame). What is peak call-stack byte usage across active frames from `n = 1024` down to base `n = 1` (`11` levels deep)?",
        answer: 880,
        explanation: "Recursion executes depth-first sequentially: max simultaneous active frames = `log2(1024) + 1 = 11` frames -> `11 * 80 = 880` bytes."
      },
      {
        id: "alg-s4-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Skyline / Convex Hull Merge",
        syllabusTopic: "Upper/Lower Tangent Merge Time",
        question: "In Divide-and-Conquer 2D Convex Hull (`2` recursive half-hulls merged via finding upper & lower common tangents in linear time), what is the overall complexity?",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n log^2 n)", "Theta(n^2)"],
        answer: 1,
        explanation: "Merging two separated convex polygons via tangent walking takes `Theta(n)` -> `T(n) = 2T(n/2) + Theta(n) = Theta(n log n)`."
      },
      {
        id: "alg-s4-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Non-Integer Critical Exponent",
        syllabusTopic: "Comparing Critical Power vs Linear",
        question: "In `T(n) = 5 * T(n / 4) + n^2`, what is the integer exponent `p` in the final tight bound `Theta(n^p)` (`log_4 5 approx 1.16 < 2`)?",
        answer: 2,
        explanation: "`n^(log_4 5) approx n^1.16 << n^2`, so Master Case 3 selects `Theta(n^2)` (`p = 2`)."
      },
      {
        id: "alg-s4-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Divide-and-Conquer Tradeoffs",
        syllabusTopic: "Cutoff, Memory & Asymmetry",
        question: "Which Divide-and-Conquer engineering & theoretical facts are TRUE?",
        options: [
          "Switching to Insertion Sort for small subproblems (`n <= 16..32`) reduces constant-factor recursion overhead",
          "Increasing subproblem size threshold in Strassen's cutoff never alters its `n^2.807` asymptotic exponent, yet beats naive `n^3` sooner",
          "Master Case 2 holds whenever `f(n) = Theta(n^(log_b a))`",
          "Divide-and-Conquer subproblems ALWAYS overlap exponentially like Dynamic Programming"
        ],
        answer: [0, 1, 2],
        explanation: "Divide-and-Conquer partitions into *disjoint* independent subproblems (unlike DP's overlapping subproblems)."
      }
    ]
  },

  // =========================================================================
  // SET 5: Binary Search, Unimodal Ternary & Deterministic Linear Selection
  // =========================================================================
  {
    setIndex: 4,
    title: "Set 5: Binary Search, Lower Bounds & O(N) Deterministic Selection",
    subtitle: "Covers exact Binary Search variants (Lower/Upper bound, Bitonic peak, Search-on-Answer) and BFPRT Median-of-Medians O(n) selection.",
    checklist: [
      "Midpoint overflow prevention `low + (high - low) / 2` & exact `O(log n)` loop invariants",
      "Binary Search on monotonic Answer Space (Allocate Pages, Aggressive Cows)",
      "Median-of-Medians (`BFPRT`) group-of-5 O(n) proof vs group-of-3 O(n log n) failure",
    ],
    traps: [
      "Median-of-Medians with group size `5` achieves `7n/10 + n/5 = 9n/10 < n` -> `Theta(n)`; shrinking group size to `3` gives `2n/3 + n/3 = n` -> degrades to `Theta(n log n)`!",
      "Ternary Search finds extrema ONLY of strictly **unimodal** functions (`2` probes, shrinks by `2/3`), taking `Theta(log_{3/2} n)`.",
    ],
    questions: [
      {
        id: "alg-s5-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Search Worst-Case Probes",
        syllabusTopic: "Standard 3-Way vs 2-Way Binary Search",
        question: "In a sorted array of `N = 1023` distinct keys (`2^10 - 1`), standard Binary Search (testing one `mid` per iteration) examines AT MOST how many `mid` positions before concluding a key is absent?",
        answer: 10,
        explanation: "Halving `1023 -> 511 -> 255 -> 127 -> 63 -> 31 -> 15 -> 7 -> 3 -> 1 -> 0` visits at most `10` distinct `mid` elements!"
      },
      {
        id: "alg-s5-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Why Groups of 5 in BFPRT Selection",
        syllabusTopic: "Group Size 3 vs Group Size 5 Recurrence",
        question: "In BFPRT deterministic worst-case `O(n)` selection (`Median of Medians`), why does grouping into blocks of size `5` succeed in `Theta(n)` while grouping into blocks of size `3` fails?",
        options: [
          "Medians of 3 elements don't exist",
          "Groups of `5` yield `T(n/5) + T(7n/10) + O(n)` (`1/5 + 7/10 = 0.9 < 1 => Theta(n)`), whereas groups of `3` yield `T(n/3) + T(2n/3) + O(n)` (`1/3 + 2/3 = 1 => Theta(n log n)`)",
          "Sorting `5` elements takes `O(1)` while sorting `3` takes `O(n)`",
          "Group size 5 prevents duplicate keys"
        ],
        answer: 1,
        explanation: "Strict fraction sum `< 1` holds only when group size is `>= 5` (`5` gives `9/10 < 1`, whereas `3` hits `3/3 = 1`)."
      },
      {
        id: "alg-s5-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Lower Bound Index With Duplicates",
        syllabusTopic: "First and Last Occurrence Count",
        question: "Sorted array `A[0..9] = [2, 4, 4, 4, 4, 6, 8, 8, 10, 12]`. Compute `upper_bound(4) - lower_bound(4)` (`upper_bound` = first index `> 4`, `lower_bound` = first index `>= 4`):",
        answer: 4,
        explanation: "`lower_bound(4) = 1` (`A[1]`), `upper_bound(4) = 5` (`A[5] = 6`). Difference = `5 - 1 = 4` (frequency of `4`)."
      },
      {
        id: "alg-s5-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Classic Binary Search Bugs & Variants",
        syllabusTopic: "Overflow, Bitonic Peak & Interpolation Search",
        question: "Which facts about Binary Search and its variants are TRUE?",
        options: [
          "Computing `(low + high) / 2` can trigger signed integer overflow when `low + high > INT_MAX`; `low + (high - low) / 2` avoids it",
          "Finding the maximum (peak) of a strictly unimodal bitonic array takes `O(log n)` by comparing `A[mid]` with `A[mid + 1]`",
          "Interpolation Search runs in `O(log log n)` average time on **uniformly distributed** sorted keys, yet degrades to `Theta(n)` on exponentially skewed gaps",
          "Binary Search works identically even on an unsorted singly linked list"
        ],
        answer: [0, 1, 2],
        explanation: "Binary Search strictly requires monotonic predicate order AND `O(1)` random-access array indexing."
      },
      {
        id: "alg-s5-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Search on Answer",
        syllabusTopic: "Book Page Allocation Complexity",
        question: "Given `N` books with page counts `P[0..N-1]` summing to `S`, partitioning contiguous books among `K` students to minimize maximum pages per student (`Allocate Minimum Pages`) using Binary Search on answer takes:",
        options: [
          "`O(N * S)`",
          "`O(N log S)` (each feasibility check scans `P` linearly in `O(N)` over `O(log S)` search steps!)",
          "`O(K log N)`",
          "`O(N^2)`"
        ],
        answer: 1,
        explanation: "Greedy linear `O(N)` predicate `canAllocate(mid)` narrows range `[max(P), S]` over `O(log S)` iterations -> `O(N log S)`."
      },
      {
        id: "alg-s5-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BFPRT Guaranteed Discarded Fraction",
        syllabusTopic: "Exact Elements Strictly > Pivot",
        question: "In BFPRT Median-of-Medians with `n = 100` distinct elements grouped into `20` columns of `5`, ignoring the top/bottom halves properly: at least half (`10`) of the `20` medians are `>= pivot` (including the pivot group), and each such group contributes `3` elements `>= pivot`. In the idealized continuous bound `(3/10) * n`, at least how many elements out of `100` are guaranteed `>= pivot`?",
        answer: 30,
        explanation: "`10` groups × `3` elements each = `30` elements (`3/10` of `n`), capping the other recursive call cleanly at `<= 7n / 10 = 70`!"
      },
      {
        id: "alg-s5-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Infinite Array Search (Exponential Search)",
        syllabusTopic: "Finding Unbounded Target at Index k",
        question: "To locate a key `x` at unknown index `k` inside an infinite conceptually sorted array (`A[0], A[1], ...`), probing indices `1, 2, 4, 8, ...` until `A[2^j] >= x` and running Binary Search in `[2^(j-1), 2^j]` takes time:",
        options: [
          "`O(k)`",
          "`O(log k)` (`2 * ceil(log2 k)` steps, independent of `n`!)",
          "`O(k log k)`",
          "`O(sqrt(k))`"
        ],
        answer: 1,
        explanation: "Exponential galloping hits `2^j < 2k` in `O(log k)` steps, followed by Binary Search over `[k/2, 2k]` in `O(log k)`!"
      },
      {
        id: "alg-s5-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Search on Book Allocation",
        syllabusTopic: "Exact Min-Max Subarray Partition",
        question: "Books with contiguous pages `[12, 34, 67, 90]` must be assigned sequentially to `k = 2` students (`each gets >= 1 contiguous block`). What is the MINIMUM possible maximum pages assigned to any student?",
        answer: 113,
        explanation: "Best split: `[12, 34, 67]` (`113`) and `[90]` (`90`) -> max = `113` (vs `[12,34]`=`46` + `[67,90]`=`157`)."
      },
      {
        id: "alg-s5-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Ternary Search Unimodal Max",
        syllabusTopic: "Dividing Into Thirds Comparison",
        question: "Finding the maximum of a unimodal function on `[L, R]` using Ternary Search compares `f(m1)` vs `f(m2)` (`m1 = L + (R-L)/3`, `m2 = R - (R-L)/3`) each iteration. If `f(m1) < f(m2)`, which interval is safely discarded?",
        options: [
          "`[m2, R]`",
          "`[L, m1]` (the peak must lie strictly in `[m1, R]`!)",
          "`[m1, m2]`",
          "Cannot discard any range"
        ],
        answer: 1,
        explanation: "Because `f` increases up to the unique peak and decreases after, `f(m1) < f(m2)` proves the peak cannot sit left of `m1`, discarding `[L, m1]`."
      },
      {
        id: "alg-s5-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rotated Array Peak / Pivot Trace",
        syllabusTopic: "Minimum Element Comparison Trace",
        question: "In sorted-then-rotated distinct array `[18, 22, 27, 3, 7, 11, 14]`, trace Binary Search (`low = 0, high = 6`; loop `while (low < high)` computing `mid = (low + high) / 2`, setting `low = mid + 1` if `A[mid] > A[high]` else `high = mid`). At which `0`-based index does the loop terminate?",
        answer: 3,
        explanation: "Iter 1 (`low=0, high=6, mid=3 -> A[3]=3 < 14`): `high = 3`. Iter 2 (`low=0, high=3, mid=1 -> A[1]=22 > 3`): `low = 2`. Iter 3 (`low=2, high=3, mid=2 -> A[2]=27 > 3`): `low = 3 == high` -> stops at index `3` (`A[3] = 3`)!"
      },
      {
        id: "alg-s5-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Row-Col Sorted Matrix Search",
        syllabusTopic: "2D Staircase vs Binary Search",
        question: "Given an `R x C` matrix where EVERY row is sorted ascending AND EVERY column is sorted ascending, which complexities are achievable for searching target `X`?",
        options: [
          "`O(R + C)` time, `O(1)` space via Top-Right Staircase Walk (`col--` if `> X`, `row++` if `< X`)",
          "`O(R * log C)` by Binary Searching every row independently",
          "Even when `A[i][last] < A[i+1][0]` (strict global sorted rows), Binary Search flattens the grid to `O(log(R * C))`",
          "Takes `Omega(R * C)` worst-case time in ALL sorted matrices"
        ],
        answer: [0, 1, 2],
        explanation: "Staircase search eliminates 1 row or 1 column on every step in `O(R + C)` (`O(N)` on `N x N`, way faster than `N^2`!)."
      },
      {
        id: "alg-s5-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Search Lower Bound Boundary",
        syllabusTopic: "Why high = N vs N - 1",
        question: "In C++ `std::lower_bound(A, A + N, x)` (`half-open [low, high)` starting with `low = 0, high = N`), why does `high` initialize to `N` rather than `N - 1`?",
        options: [
          "To force out-of-bounds crash if missing",
          "So that if `x` is strictly greater than ALL `N` array elements, the loop returns `N` (`end` index) cleanly",
          "Because arrays in C++ are 1-indexed",
          "To cut iterations in half"
        ],
        answer: 1,
        explanation: "Half-open `[0, N)` covers all `N + 1` possible insertion positions `0..N` uniformly."
      },
      {
        id: "alg-s5-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Median of Two Sorted Arrays",
        syllabusTopic: "Combined Median Value",
        question: "Find the lower median (`5`-th smallest of `10` total items) of sorted arrays `A = [1, 5, 9, 13, 17]` and `B = [2, 6, 10, 14, 18]`:",
        answer: 9,
        explanation: "Combined sorted `[1, 2, 5, 6, 9, 10, 13, 14, 17, 18]`: 5th smallest (`1`-indexed) is `9`."
      },
      {
        id: "alg-s5-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Fixed Point in Sorted Distinct Array",
        syllabusTopic: "Finding A[i] == i in O(log n)",
        question: "In a strictly increasing sorted array of integers `A[0..n-1]` (may include negative numbers), finding an index `i` where `A[i] == i` runs in `O(log n)` because:",
        options: [
          "If `A[mid] < mid`, strict slope `>= 1` implies all indices `<= mid` satisfy `A[j] < j`, safely discarding the entire LEFT half!",
          "Binary search checks `A[mid] == 0`",
          "You sort indices separately",
          "Impossible if negatives exist"
        ],
        answer: 0,
        explanation: "`f(i) = A[i] - i` is monotonically non-decreasing whenever `A` is strictly increasing integers (`A[i+1] - A[i] >= 1`), enabling Binary Search for root `f(i) = 0`!"
      },
      {
        id: "alg-s5-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Capacity to Ship Packages",
        syllabusTopic: "Contiguous Weight Scheduling",
        question: "Packages `[3, 2, 2, 4, 1, 4]` must ship sequentially across `D = 3` days. What is the MINIMUM daily ship weight capacity required?",
        answer: 6,
        explanation: "Day 1: `[3, 2]` (`5`), Day 2: `[2, 4]` (`6`), Day 3: `[1, 4]` (`5`) -> min capacity `6` (total weight `16 / 3 = 5.33 -> >= 6`)."
      },
      {
        id: "alg-s5-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decision Tree Search Lower Bound",
        syllabusTopic: "Any Comparison Search Worst Case",
        question: "Any comparison-based search algorithm in an `n`-element sorted array requires at least `Omega(log n)` worst-case comparisons because:",
        options: [
          "Every index must be read once",
          "A comparison tree distinguishing `n + 1` outcomes (`n` match positions + not found) using binary/3-way branches has height `>= log2(n + 1)`",
          "Hardware memory latency scales logarithmically",
          "Merge sort takes `O(n log n)`"
        ],
        answer: 1,
        explanation: "By information theory, distinguishing `>= n` leaves with constant-degree decisions enforces height `Omega(log n)`."
      },
      {
        id: "alg-s5-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Majority Element Boyer-Moore",
        syllabusTopic: "O(n) Time O(1) Space Candidate",
        question: "Running Boyer-Moore Majority Vote on `[2, 2, 1, 1, 1, 2, 2, 3, 2]`: whenever `count == 0`, set `cand = x`; increment `count` if `x == cand` else decrement. How many times does `count` hit `0` and reassign `cand` strictly AFTER the initial `cand = 2`?",
        answer: 3,
        explanation: "Trace `(cand, count)`: idx 0 (`2,1`), 1 (`2,2`), 2 (`1,1`), 3 (`1,0`), idx 4 resets `cand=1, count=1` (#1), idx 5 (`1,0`), idx 6 resets `cand=2, count=1` (#2), idx 7 (`2,0`), idx 8 resets `cand=2, count=1` (#3) -> `3` reassignments after initial."
      },
      {
        id: "alg-s5-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Ternary vs Binary Search Constant Factor",
        syllabusTopic: "Why Binary Beats Ternary for Discrete Arrays",
        question: "Although Ternary Search reduces the search range by `1/3` (`2/3` remaining) vs Binary Search's `1/2`, why is **Binary Search** actually faster in comparisons for discrete sorted arrays?",
        options: [
          "Ternary Search fails on even sizes",
          "Ternary executes `2` key checks per iteration (`2 * log_{3/2}(n) approx 3.42 log2 n` checks!) vs Binary Search's `1` check (`~1.00..2.00 log2 n`)",
          "Ternary runs in `O(n)` space",
          "Integer division by 3 overflows"
        ],
        answer: 1,
        explanation: "`2 * log_3(n) / 1`? Actually `log2(3) < 2`, so `2 * log_3(n) = (2 / log2 3) log2(n) approx 1.26 log2(n)` (or `2 / log2(3/2) approx 3.42 log2 n` if dropping only 1 third in 2-compare unimodal search) — MORE comparisons either way!"
      },
      {
        id: "alg-s5-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bitonic Peak Index",
        syllabusTopic: "Finding Unique Mountain Apex",
        question: "In bitonic array `A = [3, 9, 18, 29, 34, 41, 25, 19, 10, 4]`, at what `0`-based index does `A` attain its peak maximum?",
        answer: 5,
        explanation: "`A[5] = 41` (`3, 9, 18, 29, 34, 41` ascends then `25, 19, 10, 4` descends)."
      },
      {
        id: "alg-s5-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Selection & Search Summary",
        syllabusTopic: "Worst vs Randomized Selection",
        question: "Which facts about Selection and Searching are TRUE?",
        options: [
          "Randomized `QuickSelect` runs in `O(n)` expected time (`O(n^2)` worst-case) and `O(1)` iterative space",
          "BFPRT `Median-of-Medians` guarantees `O(n)` worst-case selection time",
          "Binary Search on sorted arrays takes `O(log n)` worst-case time and `O(1)` iterative space",
          "Exponential Search requires knowing array length `N` beforehand"
        ],
        answer: [0, 1, 2],
        explanation: "Exponential Search (`1, 2, 4, 8, ...`) is explicitly designed for **unbounded / infinite** conceptual arrays where `N` is unknown."
      }
    ]
  },

  // =========================================================================
  // SET 6: Elementary & Comparison Sorts (Insertion, Merge, Inversions & Stability)
  // =========================================================================
  {
    setIndex: 5,
    title: "Set 6: Elementary & Comparison Sorts — Insertion, Merge & Stability",
    subtitle: "Covers exact Insertion Sort shift counts, Merge Sort merges & in-place bounds, Selection vs Bubble swaps, and stability proofs.",
    checklist: [
      "Insertion Sort exact runtime `Theta(n + I)` (`I` = number of inversions)",
      "Selection Sort minimum writes `O(n)` vs Bubble Sort `O(n^2)` swaps",
      "Top-Down vs Bottom-Up Merge Sort, TimSort adaptive runs & stability tie-breaking",
    ],
    traps: [
      "Insertion Sort takes exact `I` swaps/shifts -> runs in `O(n)` when inversions `I = O(n)` (e.g., `k`-nearly sorted or almost sorted arrays!).",
      "Selection Sort uses ONLY `n - 1` (`Theta(n)`) element swaps in the worst case — great when writes (EEPROM/flash) are costly, though NOT stable cleanly!",
    ],
    questions: [
      {
        id: "alg-s6-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Insertion Sort Exact Shifts",
        syllabusTopic: "Shifts = Inversions Proof",
        question: "When sorting `A = [7, 3, 5, 1, 4, 2]` with standard Insertion Sort (`while (j >= 0 && A[j] > key) { A[j+1] = A[j]; j--; }`), how many total inner `while`-body element shifts (`A[j+1] = A[j]`) execute?",
        answer: 11,
        explanation: "Elements left of each item greater than it (inversions): `3` (1), `5` (1), `1` (3), `4` (2), `2` (4) -> `1 + 1 + 3 + 2 + 4 = 11` shifts."
      },
      {
        id: "alg-s6-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Stability Tie-Break Condition",
        syllabusTopic: "Making Merge Sort Unstable by Mistake",
        question: "In Merge Sort's merge step combining left half `L[i]` and right half `R[j]`, changing `if (L[i] <= R[j])` into strict `if (L[i] < R[j])` causes:",
        options: [
          "Sorting to output descending order",
          "Equal elements from `R` to be copied BEFORE equal elements from `L`, breaking **stability** while remaining sorted!",
          "Infinite recursion",
          "`O(n^2)` slowdown"
        ],
        answer: 1,
        explanation: "Picking `R[j]` on ties reverses original left-to-right order of equal keys (`<=` prioritizes `L`, preserving stability!)."
      },
      {
        id: "alg-s6-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Swaps to Sort Arbitrary Array",
        syllabusTopic: "Permutation Cycle Decomposition",
        question: "Using arbitrary (not just adjacent) element swaps, what is the MINIMUM number of swaps needed to sort `[3, 5, 2, 1, 4]` ascending (`[1, 2, 3, 4, 5]`)?",
        answer: 4,
        explanation: "The permutation `[3, 5, 2, 1, 4]` forms 1 single cycle of length `5` (`1->3->2->5->4->1`), requiring `5 - 1 = 4` arbitrary swaps."
      },
      {
        id: "alg-s6-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Classical Sorting Properties",
        syllabusTopic: "Adaptivity, Writes & Comparisons",
        question: "Which statements accurately compare Bubble, Insertion, Selection, and Merge Sort?",
        options: [
          "Standard Selection Sort performs `Theta(n^2)` comparisons even when the array is ALREADY sorted (not adaptive)",
          "Flagged Bubble Sort (`swapped == false` early exit) runs in `O(n)` time on already-sorted input",
          "Selection Sort minimizes total memory writes to `O(n)` swaps worst-case",
          "Classic array-based Merge Sort runs strictly in `O(1)` auxiliary space without modifying elements awkwardly"
        ],
        answer: [0, 1, 2],
        explanation: "Standard array Merge Sort requires `Theta(n)` auxiliary buffer during `merge()`."
      },
      {
        id: "alg-s6-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Best-Case vs Nearly-Sorted Complexity",
        syllabusTopic: "Array With O(1) Inversion Distance",
        question: "An `n`-element array has every item displaced by at most a constant `k = 5` indices from its final sorted slot (`|idx - sorted_idx| <= 5`). What are the tight runtimes of `(Insertion Sort, Merge Sort)`?",
        options: [
          "`(Theta(n), Theta(n log n))`",
          "`(Theta(n^2), Theta(n log n))`",
          "`(Theta(n log n), Theta(n))`",
          "`(Theta(n), Theta(n))`"
        ],
        answer: 0,
        explanation: "Displacement `<= k = 5` caps total inversions at `<= 5*n = O(n)`, so Insertion Sort finishes in `Theta(n)`, whereas standard Merge Sort always performs `Theta(n log n)`."
      },
      {
        id: "alg-s6-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Merge Sort Worst-Case Comparisons",
        syllabusTopic: "Exact Worst-Case Recursive Compares",
        question: "Using recurrence `W(n) = W(floor(n/2)) + W(ceil(n/2)) + (n - 1)` (`W(1) = 0`), what is the exact MAXIMUM number of comparisons Merge Sort performs on `n = 8` items?",
        answer: 17,
        explanation: "`W(2)=1`; `W(4) = 2*1 + 3 = 5`; `W(8) = 2*5 + 7 = 17` comparisons."
      },
      {
        id: "alg-s6-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Linked List vs Array Insertion Sort",
        syllabusTopic: "Does Binary Insertion Sort Beat Linked List?",
        question: "Using Binary Search inside Insertion Sort reduces comparisons from `O(n^2)` to `O(n log n)`, YET total worst-case runtime remains `Theta(n^2)` because:",
        options: [
          "Binary Search fails on reverse-sorted prefix",
          "Shifting `O(i)` array elements right to open the insertion slot still costs `Theta(i)` writes per element (`Theta(n^2)` moves)",
          "Stacks overflow",
          "Swaps become `O(log n)` each"
        ],
        answer: 1,
        explanation: "In contiguous arrays, reducing comparisons via binary search does not eliminate the `O(n^2)` element-shifting bottleneck."
      },
      {
        id: "alg-s6-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Shell Sort Pass Trace",
        syllabusTopic: "Gap-h Sublist Insertion Sort",
        question: "Run ONLY the first pass (`gap = 3`) of Shell Sort on `[9, 8, 3, 7, 5, 6, 4, 1]`. Each subsequence spaced by `3` (`{0,3,6}`, `{1,4,7}`, `{2,5}`) is sorted independently. What is `A[0] + A[1] + A[2]` right after the `gap = 3` pass?",
        answer: 8,
        explanation: "`{0,3,6} = [9,7,4] -> [4,7,9]` (`A[0]=4`); `{1,4,7} = [8,5,1] -> [1,5,8]` (`A[1]=1`); `{2,5} = [3,6] -> [3,6]` (`A[2]=3`). Sum = `4 + 1 + 3 = 8`!"
      },
      {
        id: "alg-s6-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE TimSort Real-World Design",
        syllabusTopic: "Natural Runs + Galloping Merge",
        question: "Why is **TimSort** (used in Python & Java objects) faster than classic Merge Sort on partially ordered real-world arrays while preserving `O(n log n)` worst-case and stability?",
        options: [
          "Uses Quicksort for runs",
          "Detects already-ascending/descending contiguous **natural runs** (`minrun` padded with Binary Insertion Sort) and merges runs adaptively (`O(n)` on pre-sorted inputs!)",
          "Drops duplicates automatically",
          "Uses Counting Sort on strings"
        ],
        answer: 1,
        explanation: "TimSort exploits existing sorted runs in `O(n)` best-case while enforcing run-stack invariants that cap worst-case at `O(n log n)` stably."
      },
      {
        id: "alg-s6-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adjacent Swaps Sum (Bubble Sort)",
        syllabusTopic: "Max Bubble Swaps Reverse Input",
        question: "How many adjacent swaps (`A[j] > A[j+1]`) does Bubble Sort execute on strictly reverse-sorted input `[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]` (`n = 10`)?",
        answer: 45,
        explanation: "Number of inversions in strictly decreasing length-10 array = `10 * 9 / 2 = 45` adjacent swaps."
      },
      {
        id: "alg-s6-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sorting Stability Verification",
        syllabusTopic: "Making Unstable Sorts Stable",
        question: "Which statements about **Sorting Stability** are TRUE?",
        options: [
          "Bubble Sort, Insertion Sort, and Merge Sort are naturally **stable** (when ties are not swapped / left breaks ties)",
          "ANY unstable comparison sort can be forced stable by tagging each item `(key, original_index)` and breaking key ties by `original_index` (`O(n)` extra space)",
          "Classic in-place Selection Sort (swapping minimum into `A[i]`) is inherently **unstable** (`[4a, 4b, 1]` swaps `4a` past `4b`!)",
          "Standard Heapsort is naturally stable without index tags"
        ],
        answer: [0, 1, 2],
        explanation: "Standard Heapsort breaks stability during long-range heapify/extract-max swaps."
      },
      {
        id: "alg-s6-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sorting Already Sorted vs Reverse Sorted",
        syllabusTopic: "Insertion vs Merge vs Quick",
        question: "On a strictly **sorted** array `[1, 2, ..., n]`, rank `(Insertion Sort, Naive Lomuto Last-Pivot Quicksort, Merge Sort)` by tight runtime complexity:",
        options: [
          "`(Theta(n), Theta(n^2), Theta(n log n))`",
          "`(Theta(n log n), Theta(n log n), Theta(n log n))`",
          "`(Theta(n^2), Theta(n), Theta(n log n))`",
          "`(Theta(n), Theta(n log n), Theta(n))`"
        ],
        answer: 0,
        explanation: "Sorted input is BEST-case `Theta(n)` for Insertion Sort, WORST-case `Theta(n^2)` for naive last-pivot Quicksort, and invariant `Theta(n log n)` for Merge Sort!"
      },
      {
        id: "alg-s6-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE External Merge Sort Passes",
        syllabusTopic: "2-Way External Merge on Disk",
        question: "A disk file of `64` blocks initially creates `16` sorted runs of `4` blocks each in Pass 1. Using 2-way External Merge Sort (each subsequent pass halves the number of runs) until `1` sorted run remains, how many TOTAL full-file passes run?",
        answer: 5,
        explanation: "Initial `16` runs (Pass 1) -> `8` runs (Pass 2) -> `4` runs (Pass 3) -> `2` runs (Pass 4) -> `1` sorted file (Pass 5) = `1 + log2(16) = 5` passes!"
      },
      {
        id: "alg-s6-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Bottom-Up Iterative Merge Sort",
        syllabusTopic: "Zero Recursion Stack Sorting",
        question: "Bottom-up iterative Merge Sort (merging runs of size `1, 2, 4, 8, ...` directly) uses what extra space besides the `O(n)` merge buffer?",
        options: [
          "`O(log n)` recursion stack",
          "`O(1)` call-stack space (completely iterative, zero recursion!)",
          "`O(n)` call stack",
          "Replaces merge buffer with `O(1)`"
        ],
        answer: 1,
        explanation: "Eliminating recursive splits drops call-stack overhead to `O(1)`, keeping only the merge scratch array (`O(n)` for arrays, `O(1)` for linked lists!)."
      },
      {
        id: "alg-s6-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number of Inversions Bounded Sum",
        syllabusTopic: "Expected Inversions in Random Permutation",
        question: "Given a uniformly random permutation of `{1, 2, ..., 10}`, what is the **expected number of inversions** (`C(10, 2) / 2`, enter as exact decimal)?",
        answer: 22.5,
        explanation: "By Linearity of Expectation, each of `C(10, 2) = 45` pairs `(i < j)` is inverted with probability `1/2`: `E[I] = 45 * 0.5 = 22.5`."
      },
      {
        id: "alg-s6-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Selection Sort Modified Stable",
        syllabusTopic: "Why Shifting Replaces Swapping",
        question: "How can Selection Sort be modified to preserve **stability** without extra `O(n)` space (keeping `O(n^2)` time)?",
        options: [
          "Impossible in `O(1)` space",
          "Instead of swapping `A[minIdx]` directly with `A[i]`, shift `A[i .. minIdx - 1]` one slot right and place `A[minIdx]` at `A[i]` (raises writes to `O(n^2)`!)",
          "Pick maximum instead of minimum",
          "Break ties randomly"
        ],
        answer: 1,
        explanation: "Sliding intervening elements right preserves original relative order of equal keys cleanly at the cost of `O(n^2)` writes."
      },
      {
        id: "alg-s6-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Merge Call Tree Count",
        syllabusTopic: "Total Merge Calls for N=16",
        question: "Top-down Merge Sort sorts an array of `N = 16` elements (`if (low < high)` split and call `merge()`). How many TOTAL calls to `merge()` execute across the entire sort (`N - 1`)?",
        answer: 15,
        explanation: "Every internal node of the `16`-leaf split tree performs 1 `merge()` call (`8 + 4 + 2 + 1 = 15 = N - 1`)."
      },
      {
        id: "alg-s6-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Average Inversions / Quadratic Bound",
        syllabusTopic: "Every Adjacent-Swap Sort Is Omega(n^2)",
        question: "Why MUST ANY sorting algorithm that swaps **strictly adjacent** elements (`A[i]` and `A[i+1]`) take `Omega(n^2)` average AND worst-case time?",
        options: [
          "Adjacent swaps cost `O(n)` each",
          "One adjacent swap removes AT MOST `1` inversion, while random inputs average `n(n - 1) / 4 = Theta(n^2)` inversions",
          "CPUs only fetch non-adjacent words",
          "Because Merge Sort swaps non-adjacent pairs"
        ],
        answer: 1,
        explanation: "Since average permutations carry `n(n-1)/4` inversions and adjacent swaps decrement inversions by at most `1`, `Omega(n^2)` swaps are unavoidable!"
      },
      {
        id: "alg-s6-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Comparisons to Merge [4] + [4]",
        syllabusTopic: "Two Equal Lists Exact Worst-Case",
        question: "Merging two already-sorted lists of sizes `m = 7` and `n = 9` performs AT MOST how many element comparisons in the worst case?",
        answer: 15,
        explanation: "Worst case alternates until only 1 element remains: `m + n - 1 = 7 + 9 - 1 = 15` comparisons."
      },
      {
        id: "alg-s6-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sorting Algorithm Selection",
        syllabusTopic: "Choosing Optimal Sort by Scenario",
        question: "Which engineering choices of sorting algorithm match the stated constraint?",
        options: [
          "Sorting a Singly Linked List in guaranteed `O(n log n)` time with `O(log n)` stack space -> **Merge Sort**",
          "Minimizing writes to slow Flash/EEPROM memory -> **Cycle Sort / Selection Sort** (`O(n)` writes)",
          "Sorting `n` elements where every element is at most `k = 5` steps away from target -> **Insertion Sort** (`O(n)`)",
          "Sorting `n` arbitrary integers using `O(1)` extra space AND guaranteed `O(n)` worst-case time -> **Comparison QuickSort**"
        ],
        answer: [0, 1, 2],
        explanation: "No comparison-based sort can beat `Omega(n log n)` worst-case comparisons (and QuickSort is `O(n^2)` worst-case!)."
      }
    ]
  }
];
