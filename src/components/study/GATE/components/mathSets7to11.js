// GATE CSE Engineering Mathematics Question Sets: Sets 7 to 11 (20 GATE Qs per set = 100 Qs)

export const MATH_SETS_7_TO_11 = [
  // =========================================================================
  // SET 7: Combinatorics — Permutations, Combinations & Inclusion-Exclusion
  // =========================================================================
  {
    setIndex: 6,
    title: "Set 7: Combinatorics — Permutations, Combinations & Inclusion-Exclusion",
    subtitle: "Covers Stars-and-Bars with bounds, inclusion-exclusion, multinomial coefficients, circular permutations, Euler totient phi(n), and Catalan numbers.",
    checklist: [
      "Non-negative & lower/upper-bounded integer solutions (C(n+r-1, r-1))",
      "Principle of Inclusion-Exclusion & Euler totient phi(n)",
      "Catalan numbers C_n = C(2n, n)/(n+1) for triangulations, BSTs & Dyck paths",
    ],
    traps: [
      "Upper bounds in integer sums (`x_i <= k`) CANNOT be solved by direct substitution alone — solve with lower bounds first, then subtract bad cases via Inclusion-Exclusion!",
      "Unoriented necklace/bracelet rotations divide by `2n`, whereas distinct clockwise seating (`circular permutation`) divides only by `n`: `(n - 1)!`.",
    ],
    questions: [
      {
        id: "math-s7-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Stars and Bars With Lower Bounds",
        syllabusTopic: "Positive Integer Equation Solutions",
        question: "How many integer solutions satisfy `x_1 + x_2 + x_3 + x_4 = 15` subject to `x_1 >= 1, x_2 >= 2, x_3 >= 3, x_4 >= 0`?",
        answer: 220,
        explanation: "Substitute `y_1 = x_1 - 1 >= 0`, `y_2 = x_2 - 2 >= 0`, `y_3 = x_3 - 3 >= 0`, `y_4 = x_4 >= 0`. Then `y_1 + y_2 + y_3 + y_4 = 15 - 6 = 9`. By Stars-and-Bars: `C(9 + 4 - 1, 4 - 1) = C(12, 3) = (12 * 11 * 10) / 6 = 220`."
      },
      {
        id: "math-s7-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bounded Integer Sum Inclusion-Exclusion",
        syllabusTopic: "Upper-Bounded Combinatorics",
        question: "How many non-negative integer solutions satisfy `x_1 + x_2 + x_3 = 10` such that EVERY `x_i <= 4` (`0 <= x_i <= 4`)?",
        answer: 6,
        explanation: "Without upper bounds: `C(10 + 3 - 1, 2) = C(12, 2) = 66`. Subtracting `x_i >= 5` (`3 * C(5 + 2, 2) = 3 * 21 = 63`) and adding back pairs `x_i >= 5, x_j >= 5` (`3 * C(0 + 2, 2) = 3`) yields `66 - 63 + 3 = 6`."
      },
      {
        id: "math-s7-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Euler Totient Counting",
        syllabusTopic: "Inclusion-Exclusion Coprime Count",
        question: "How many integers in `{1, 2, ..., 120}` are **coprime** to `120` (i.e., what is Euler's totient `phi(120)`)?",
        answer: 32,
        explanation: "`120 = 2^3 * 3^1 * 5^1`. Using `phi(n) = n * (1 - 1/2)(1 - 1/3)(1 - 1/5) = 120 * (1/2)(2/3)(4/5) = 32`."
      },
      {
        id: "math-s7-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Multinomial Coefficient",
        syllabusTopic: "Permutations With Repeated Letters",
        question: "How many distinct strings can be formed by permuting all letters of the word **`MISSISSIPPI`** (`1` M, `4` I, `4` S, `2` P)?",
        options: [
          "`34650`",
          "`39916800`",
          "`69300`",
          "`17325`"
        ],
        answer: 0,
        explanation: "`11! / (1! * 4! * 4! * 2!) = 39,916,800 / (24 * 24 * 2) = 39,916,800 / 1152 = 34,650`."
      },
      {
        id: "math-s7-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Catalan Numbers",
        syllabusTopic: "Dyck Paths & Valid Parentheses",
        question: "How many valid balanced strings of `5` pairs of parentheses `()` (equivalently unlabeled full binary trees with `5` internal nodes) exist?",
        answer: 42,
        explanation: "The 5th Catalan number is `C_5 = C(10, 5) / 6 = 252 / 6 = 42`."
      },
      {
        id: "math-s7-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Circular Arrangement Constraint",
        syllabusTopic: "Circular Permutations",
        question: "In how many distinct relative ways can `6` engineers sit around a circular table if two specific engineers Alice and Bob **MUST NOT** sit adjacent to each other?",
        answer: 72,
        explanation: "Total circular seatings of `6` people = `(6 - 1)! = 5! = 120`. Seatings where Alice & Bob sit together treat `{A, B}` as one super-node among `5` objects around the circle (`(5 - 1)! = 24`) multiplied by `2!` internal swaps = `48`. Valid seatings = `120 - 48 = 72`."
      },
      {
        id: "math-s7-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Divisibility Inclusion-Exclusion",
        syllabusTopic: "Multiples in Finite Range",
        question: "How many integers from `1` to `100` (inclusive) are divisible by **NEITHER `2`, `3`, NOR `5`**?",
        answer: 26,
        explanation: "`|A_2| = 50`, `|A_3| = 33`, `|A_5| = 20`. Pairwise intersections: `|A_6| = 16`, `|A_10| = 10`, `|A_15| = 6`. Triple: `|A_30| = 3`. Divisible by at least one = `(50 + 33 + 20) - (16 + 10 + 6) + 3 = 103 - 32 + 3 = 74`. Divisible by none = `100 - 74 = 26`."
      },
      {
        id: "math-s7-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Lattice Grid Paths Avoiding Obstacle",
        syllabusTopic: "Shortest Path Counting",
        question: "Moving only RIGHT (`+1, 0`) or UP (`0, +1`), how many lattice paths go from `(0, 0)` to `(5, 4)` **PASSING THROUGH** `(2, 2)`?",
        options: [
          "`126`",
          "`60`",
          "`40`",
          "`24`"
        ],
        answer: 1,
        explanation: "Paths `(0,0) -> (2,2)` = `C(2+2, 2) = 6`. Paths `(2,2) -> (5,4)` take `3` right + `2` up = `C(5, 2) = 10`. Total = `6 * 10 = 60`."
      },
      {
        id: "math-s7-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Inequality Stars and Bars",
        syllabusTopic: "Inequality Transformed by Slack Variable",
        question: "How many non-negative integer triples `(x, y, z)` satisfy `x + y + z <= 6`?",
        answer: 84,
        explanation: "Introduce slack variable `s >= 0` such that `x + y + z + s = 6`. Non-negative solutions = `C(6 + 4 - 1, 3) = C(9, 3) = (9 * 8 * 7) / 6 = 84`."
      },
      {
        id: "math-s7-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Binomial Identities",
        syllabusTopic: "Standard Combinatorial Sums",
        question: "Which of the following binomial identities are **ALWAYS TRUE** for every integer `n >= 1`? (Choose ALL that apply)",
        options: [
          "`sum_{k=0}^{n} C(n, k)^2 = C(2n, n)` (Vandermonde's identity)",
          "`sum_{k=0}^{n} (-1)^k * C(n, k) = 0`",
          "`sum_{k=1}^{n} k * C(n, k) = n * 2^(n-1)`",
          "`sum_{k=0}^{n} C(n, k) = n * 2^n`"
        ],
        answer: [0, 1, 2],
        explanation: "(A) chooses `n` items out of `n` boys + `n` girls (`C(n,k)*C(n,n-k)`). (B) expands `(1 - 1)^n = 0`. (C) differentiates `(1 + x)^n` at `x = 1`. (D) is false: `sum C(n, k) = 2^n`, not `n * 2^n`."
      },
      {
        id: "math-s7-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Constant Term in Binomial Expansion",
        syllabusTopic: "Multinomial / Binomial Theorem",
        question: "What is the coefficient of `x^0` (the constant term independent of `x`) in the expansion of `(2x^2 - 1/x)^6`?",
        answer: 60,
        explanation: "General term `C(6, k) * (2x^2)^(6-k) * (-1/x)^k` has exponent of `x` equal to `2(6 - k) - k = 12 - 3k = 0 => k = 4`. Evaluating at `k = 4` gives `C(6, 4) * 2^2 * (-1)^4 = 15 * 4 * 1 = 60`."
      },
      {
        id: "math-s7-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Strings Without Adjacent 1s",
        syllabusTopic: "Fibonacci Combinatorics",
        question: "How many binary strings of length `7` contain **NO two consecutive `1`s** (`\"11\"` never occurs as a substring)?",
        answer: 34,
        explanation: "Strings of length `n` avoiding `\"11\"` follow `a_n = a_{n-1} + a_{n-2}` with `a_1 = 2` (`0, 1`), `a_2 = 3` (`00, 01, 10`). Sequence: `a_3 = 5, a_4 = 8, a_5 = 13, a_6 = 21, a_7 = 34`."
      },
      {
        id: "math-s7-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Twelvefold Way Summary",
        syllabusTopic: "Identical vs Distinct Boxes",
        question: "In how many ways can `5` **identical** balls be distributed into `3` **distinct** boxes if empty boxes are allowed?",
        options: [
          "`21`",
          "`15`",
          "`243`",
          "`125`"
        ],
        answer: 0,
        explanation: "Identical objects into distinct boxes (`x_1 + x_2 + x_3 = 5, x_i >= 0`) takes `C(5 + 3 - 1, 3 - 1) = C(7, 2) = 21`."
      },
      {
        id: "math-s7-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Distinct Balls into Identical Boxes",
        syllabusTopic: "Stirling Partition Sums",
        question: "In how many ways can `4` **distinct** files `{F1, F2, F3, F4}` be placed into `3` **identical** backup folders where empty folders are **ALLOWED**?",
        answer: 14,
        explanation: "Distinct balls into up to `3` identical folders = `S(4, 1) + S(4, 2) + S(4, 3) = 1 + 7 + 6 = 14` (all `B_4 = 15` partitions minus the single `4`-singleton partition where 4 non-empty folders are used)."
      },
      {
        id: "math-s7-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rook Polynomials / Forbidden Positions",
        syllabusTopic: "Non-Attacking Rooks on 4x4",
        question: "In how many ways can `4` identical rooks be placed on a `4 x 4` chessboard such that NO two rooks share a row or column AND NO rook sits on the main diagonal (`i != j` for all rooks)?",
        answer: 9,
        explanation: "Non-attacking rooks select a bijection `sigma: {1..4} -> {1..4}`, and `i != sigma(i)` means zero fixed points — exact derangement count `D_4 = 9`."
      },
      {
        id: "math-s7-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subsets With Odd Cardinality",
        syllabusTopic: "Half-Subset Symmetry",
        question: "How many subsets of `{1, 2, ..., 10}` have an **EVEN** number of elements AND contain `1`?",
        options: [
          "`256`",
          "`512`",
          "`128`",
          "`64`"
        ],
        answer: 0,
        explanation: "Fix `1` inside the subset; we must choose an **odd** number of additional elements from `{2..10}` (`9` elements) so total size is even. Half of the `2^9 = 512` subsets of `{2..10}` have odd size: `512 / 2 = 256`."
      },
      {
        id: "math-s7-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Increasing Order Digits",
        syllabusTopic: "Strictly Decreasing Digits",
        question: "How many `4`-digit decimal integers (`1000..9999`) have digits that are **strictly increasing** from left to right (`d_1 < d_2 < d_3 < d_4`)?",
        answer: 126,
        explanation: "Since `d_1 >= 1` (`0` cannot appear anywhere if digits strictly increase from `d_1`!), every `4`-element subset of `{1, 2, ..., 9}` arranges uniquely in strictly increasing order -> `C(9, 4) = (9 * 8 * 7 * 6) / 24 = 126`."
      },
      {
        id: "math-s7-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Polygon Triangulations",
        syllabusTopic: "Catalan Shifting Indexing",
        question: "How many ways can a convex **hexagon (`6` vertices)** be partitioned into triangles using non-intersecting internal diagonals?",
        answer: 14,
        explanation: "A convex `(n + 2)`-gon has `C_n` triangulations. For a hexagon (`n + 2 = 6 -> n = 4`), `C_4 = C(8, 4) / 5 = 70 / 5 = 14`."
      },
      {
        id: "math-s7-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Committee Selection With Conflict",
        syllabusTopic: "Conditional Combinations",
        question: "From `6` men and `4` women, a committee of `5` must include **at least `2` women**. In how many ways can the committee be chosen?",
        options: [
          "`120`",
          "`186`",
          "`196`",
          "`252`"
        ],
        answer: 1,
        explanation: "Cases by woman count: `2`W+`3`M: `C(4,2)*C(6,3) = 6*20 = 120`; `3`W+`2`M: `C(4,3)*C(6,2) = 4*15 = 60`; `4`W+`1`M: `C(4,4)*C(6,1) = 1*6 = 6`. Total = `120 + 60 + 6 = 186` (or `C(10,5) - C(6,5) - C(4,1)C(6,4) = 252 - 6 - 60 = 186`)."
      },
      {
        id: "math-s7-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hockey-Stick Binomial Identity",
        syllabusTopic: "Summation Over Upper Index",
        question: "Evaluate the exact sum `C(2, 2) + C(3, 2) + C(4, 2) + ... + C(10, 2)`.",
        answer: 165,
        explanation: "By the Hockey-Stick identity `sum_{i=k}^{n} C(i, k) = C(n + 1, k + 1)`: here `sum_{i=2}^{10} C(i, 2) = C(11, 3) = (11 * 10 * 9) / 6 = 165`."
      }
    ]
  },

  // =========================================================================
  // SET 8: Recurrence Relations & Generating Functions
  // =========================================================================
  {
    setIndex: 7,
    title: "Set 8: Recurrence Relations & Generating Functions",
    subtitle: "Covers linear homogeneous/non-homogeneous recurrences, repeated characteristic roots, OGFs for integer partitions/coins, and EGFs for labeled words.",
    checklist: [
      "Characteristic equation roots r_1 != r_2 and repeated roots (A + B*n)r^n",
      "Particular solution form for f(n) = d * s^n when s is a root of multiplicity m",
      "Ordinary Generating Functions (1/(1-x)^k) & Exponential Generating Functions (e^x)",
    ],
    traps: [
      "In non-homogeneous recurrences `a_n - r*a_{n-1} = r^n`, when the forcing base `s` IS a root of multiplicity `m` of the characteristic equation, multiply the trial guess by `n^m` (`c * n^m * s^n`)!",
      "`[x^n] 1 / (1 - x)^k = C(n + k - 1, k - 1)` — notice `(k - 1)` in the denominator index, NOT `k`!",
    ],
    questions: [
      {
        id: "math-s8-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Linear Recurrence Roots",
        syllabusTopic: "Second-Order Homogeneous Recurrence",
        question: "Let `a_n = 5*a_{n-1} - 6*a_{n-2}` for `n >= 2` with `a_0 = 2, a_1 = 5`. What is `a_4`?",
        answer: 97,
        explanation: "Characteristic equation `r^2 - 5r + 6 = 0` has roots `2, 3`: `a_n = A*2^n + B*3^n`. Using `A + B = 2` and `2A + 3B = 5`, we get `A = 1, B = 1`, so `a_n = 2^n + 3^n`. Thus `a_4 = 16 + 81 = 97` (direct check: `a_2 = 25-12 = 13`, `a_3 = 65-30 = 35`, `a_4 = 175-78 = 97`)."
      },
      {
        id: "math-s8-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Repeated Characteristic Root",
        syllabusTopic: "Degenerate Roots General Solution",
        question: "What is the general solution of the recurrence `a_n - 6*a_{n-1} + 9*a_{n-2} = 0` (`n >= 2`)?",
        options: [
          "`(A + B) * 3^n`",
          "`(A + B*n) * 3^n`",
          "`A*3^n + B*(-3)^n`",
          "`A*3^n + B*n^2*3^n`"
        ],
        answer: 1,
        explanation: "`r^2 - 6r + 9 = (r - 3)^2 = 0` has root `r = 3` of multiplicity `2`, giving homogeneous solution `(A + B*n) * 3^n`."
      },
      {
        id: "math-s8-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Coefficient Extraction in OGF",
        syllabusTopic: "Ordinary Generating Functions",
        question: "What is the coefficient of `x^5` (`[x^5]`) in the power series expansion of `(1 - 2x)^(-3)`?",
        answer: 672,
        explanation: "`(1 - u)^(-k) = sum_{n>=0} C(n + k - 1, k - 1) u^n`. With `k = 3, n = 5, u = 2x`: `[x^5] = C(5 + 3 - 1, 2) * 2^5 = C(7, 2) * 32 = 21 * 32 = 672`."
      },
      {
        id: "math-s8-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Homogeneous Resonant Forcing",
        syllabusTopic: "Particular Solution Form",
        question: "Consider the recurrence `a_n - 4*a_{n-1} + 4*a_{n-2} = 2^n`. What is the correct trial form for the **particular solution** `a_n^{(p)}`?",
        options: [
          "`c * 2^n`",
          "`c * n * 2^n`",
          "`c * n^2 * 2^n`",
          "`(c_0 + c_1 * n) * 2^n`"
        ],
        answer: 2,
        explanation: "Characteristic equation `(r - 2)^2 = 0` already has root `r = 2` with multiplicity `m = 2`, which resonates with forcing `2^n`, requiring multiplication by `n^2`: `c * n^2 * 2^n`."
      },
      {
        id: "math-s8-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Constrained Coin Sum OGF",
        syllabusTopic: "OGF Finite Poly Expansion",
        question: "Find the coefficient of `x^7` in `G(x) = (1 + x + x^2) * (1 + x^2 + x^4) * (1 + x^3 + x^6)` (ways to make `7` using `{0..2}` coins of `1`, `{0..2}` of `2`, `{0..2}` of `3`).",
        answer: 3,
        explanation: "Solving `a + 2b + 3c = 7` with `a, b, c in {0, 1, 2}`: for `c = 2`, `(1, 0, 2)`; for `c = 1`, `(0, 2, 1)` and `(2, 1, 1)`; for `c = 0`, max `a + 2b = 6 < 7`. Total ways = `3`."
      },
      {
        id: "math-s8-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Solving Recurrence With Constant Term",
        syllabusTopic: "First-Order Inhomogeneous",
        question: "Let `T(0) = 1` and `T(n) = 2*T(n-1) + 3` for `n >= 1`. What is `T(6)`?",
        answer: 253,
        explanation: "Expanding gives `T(n) = 2^n * T(0) + 3*(2^n - 1) = 4 * 2^n - 3`. At `n = 6`: `T(6) = 4 * 64 - 3 = 256 - 3 = 253` (trace check: `1, 5, 13, 29, 61, 125, 253`)."
      },
      {
        id: "math-s8-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Closed-Form Generating Function",
        syllabusTopic: "Sequence to OGF Conversion",
        question: "What is the closed-form Ordinary Generating Function `A(x) = sum_{n >= 0} a_n x^n` if `a_n = 3^n + (-1)^n`?",
        options: [
          "`(2 - 2x) / ((1 - 3x)(1 + x))`",
          "`1 / ((1 - 3x)(1 + x))`",
          "`2 / (1 - 2x - 3x^2)`",
          "`(1 + x) / (1 - 3x)`"
        ],
        answer: 0,
        explanation: "`sum 3^n x^n + sum (-1)^n x^n = 1/(1 - 3x) + 1/(1 + x) = ((1 + x) + (1 - 3x)) / ((1 - 3x)(1 + x)) = (2 - 2x) / ((1 - 3x)(1 + x))`."
      },
      {
        id: "math-s8-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Derangement Recurrence Value",
        syllabusTopic: "Linear Recurrence for Subfactorials",
        question: "Using the recurrence `D_n = (n - 1)(D_{n-1} + D_{n-2})` with `D_1 = 0, D_2 = 1`, evaluate `D_6`.",
        answer: 265,
        explanation: "`D_3 = 2*(1 + 0) = 2`; `D_4 = 3*(2 + 1) = 9`; `D_5 = 4*(9 + 2) = 44`; `D_6 = 5*(44 + 9) = 5 * 53 = 265`."
      },
      {
        id: "math-s8-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE EGF vs OGF Identification",
        syllabusTopic: "Exponential Generating Functions",
        question: "How many ternary strings of length `n` (`over {A, B, C}`) contain an **EVEN** number of `A`s and an **ODD** number of `B`s (`C` unconstrained)? Which Exponential Generating Function `E(x) = sum_{n>=0} a_n x^n / n!` encodes `a_n`?",
        options: [
          "`((e^x + e^(-x))/2) * ((e^x - e^(-x))/2) * e^x`",
          "`(1/(1-x^2)) * (x/(1-x^2)) * (1/(1-x))`",
          "`((e^x + e^(-x))/2)^2 * e^x`",
          "`(e^(3x) + 1) / 4`"
        ],
        answer: 0,
        explanation: "Because order matters (labeled positions), EGF multiplies factors `cosh(x) = (e^x + e^(-x))/2` (even `A`s), `sinh(x) = (e^x - e^(-x))/2` (odd `B`s), and `e^x` (any `C`s), which simplifies to `(e^(3x) - e^(-x))/4`."
      },
      {
        id: "math-s8-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Evaluating EGF Result",
        syllabusTopic: "Ternary Words Parity Count",
        question: "Using the EGF `((e^(3x) - e^(-x)) / 4)` from counting `n`-letter `{A, B, C}` words with even `A`s and odd `B`s, how many such words of length `n = 4` exist?",
        answer: 20,
        explanation: "Coefficient `[x^4 / 4!] = (3^4 - (-1)^4) / 4 = (81 - 1) / 4 = 20`."
      },
      {
        id: "math-s8-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Partition OGF",
        syllabusTopic: "Distinct vs Odd Parts Partition",
        question: "Let `p(n)` be the number of integer partitions of `n` (order does not matter, e.g., `p(4) = 5`: `4, 3+1, 2+2, 2+1+1, 1+1+1+1`). Using the OGF `prod_{k>=1} 1/(1 - x^k)`, what is `p(6)`?",
        answer: 11,
        explanation: "Enumerating partitions of `6`: `6`, `5+1`, `4+2`, `4+1+1`, `3+3`, `3+2+1`, `3+1+1+1`, `2+2+2`, `2+2+1+1`, `2+1+1+1+1`, `1+1+1+1+1+1` (or Euler's pentagonal recurrence `p(5) + p(4) - p(1) = 7 + 5 - 1 = 11`)."
      },
      {
        id: "math-s8-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Generating Function Product Convolution",
        syllabusTopic: "Summation Operator 1/(1-x)",
        question: "If `A(x) = sum_{n>=0} a_n x^n`, what sequence has generating function `A(x) / (1 - x)`?",
        options: [
          "Prefix sums `b_n = sum_{k=0}^{n} a_k`",
          "First differences `b_n = a_n - a_{n-1}`",
          "Scaled terms `b_n = n * a_n`",
          "Shifted terms `b_n = a_{n+1}`"
        ],
        answer: 0,
        explanation: "Multiplying `A(x)` by `1/(1 - x) = 1 + x + x^2 + ...` performs Cauchy convolution with `1`, turning `a_n` into cumulative prefix sums `b_n = a_0 + a_1 + ... + a_n`."
      },
      {
        id: "math-s8-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Recurrence From Partial Fractions",
        syllabusTopic: "Linear Recurrence Inverse Recovery",
        question: "A sequence has generating function `A(x) = (1 + 2x) / (1 - 3x - 4x^2)`. What is `a_3` (`[x^3] A(x)`)?",
        answer: 77,
        explanation: "`1 - 3x - 4x^2 = (1 - 4x)(1 + x)`, so `a_n = 3*a_{n-1} + 4*a_{n-2}` with `a_0 = 1`, `a_1 = 3(1) + 2 = 5`. Hence `a_2 = 3(5) + 4(1) = 19` and `a_3 = 3(19) + 4(5) = 77`."
      },
      {
        id: "math-s8-q14",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Homogeneous vs Nonlinear Recurrences",
        syllabusTopic: "Recurrence Properties",
        question: "Which statements about recurrence relations are **TRUE**? (Choose ALL that apply)",
        options: [
          "If `(a_n)` and `(b_n)` both satisfy a linear homogeneous recurrence, then `c_1*a_n + c_2*b_n` also satisfies it.",
          "Tower of Hanoi minimal moves `H(n) = 2*H(n-1) + 1` (`H(1)=1`) solves to `H(n) = 2^n - 1`.",
          "Maximum regions created by `n` mutually intersecting lines in general position (`R_n = R_{n-1} + n, R_0 = 1`) equals `n(n + 1)/2 + 1`.",
          "Every homogeneous recurrence of degree `2` has distinct characteristic roots."
        ],
        answer: [0, 1, 2],
        explanation: "(A) holds by linearity. (B) `2^n - 1` moves for Tower of Hanoi. (C) `1 + sum_{k=1}^n k = 1 + n(n+1)/2`. (D) fails whenever `b^2 = 4ac` (double root, or complex conjugate roots)."
      },
      {
        id: "math-s8-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Domino Tilings",
        syllabusTopic: "2 x n Board Tiling",
        question: "In how many ways can a `2 x 8` rectangle be completely tiled by identical `1 x 2` dominoes (`rotations vertical or horizontal allowed`)?",
        answer: 34,
        explanation: "Let `t_n` be tilings of `2 x n`: either 1 vertical domino (`t_{n-1}`) or 2 stacked horizontal dominoes (`t_{n-2}`), with `t_1 = 1, t_2 = 2`. Fibonacci shift `t_n = F_{n+1}` -> `t_3=3, t_4=5, t_5=8, t_6=13, t_7=21, t_8 = 34`."
      },
      {
        id: "math-s8-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Catalan Generating Function Equation",
        syllabusTopic: "Nonlinear Recurrence OGF",
        question: "The Catalan generating function `C(x) = sum_{n>=0} C_n x^n` (`C_0 = 1, C_{n+1} = sum_{i=0}^n C_i C_{n-i}`) satisfies which functional equation?",
        options: [
          "`C(x) = 1 + x * (C(x))^2`",
          "`C(x) = 1 + (C(x))^2`",
          "`C(x) = x + (1 - x) * (C(x))^2`",
          "`C(x) = (1 + x * C(x)) / (1 - x)`"
        ],
        answer: 0,
        explanation: "Using Cauchy convolution, `1 + x * C(x)^2 = 1 + sum_{n>=0} (sum_{i=0}^n C_i C_{n-i}) x^{n+1} = C_0 + sum_{n>=0} C_{n+1} x^{n+1} = C(x)`."
      },
      {
        id: "math-s8-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Complex Characteristic Roots",
        syllabusTopic: "Oscillatory Linear Recurrence",
        question: "A sequence obeys `a_n = -a_{n-2}` for `n >= 2` (`characteristic equation r^2 + 1 = 0`), with `a_0 = 3` and `a_1 = 5`. What is `a_2026`?",
        answer: -3,
        explanation: "Sequence repeats with period `4`: `a_0 = 3, a_1 = 5, a_2 = -3, a_3 = -5, a_4 = 3, ...`. Since `2026 === 2 (mod 4)` (`2024` is divisible by 4), `a_2026 = a_2 = -3`."
      },
      {
        id: "math-s8-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Handshakes Recurrence / Derangement Ratio",
        syllabusTopic: "Non-Crossing Chords / Catalan",
        question: "On a circle, `8` distinct points are labeled `1..8`. In how many ways can `4` **non-intersecting** chords be drawn pairing up all `8` points?",
        answer: 14,
        explanation: "Number of non-crossing pairings of `2n` points on a circle satisfies `C_n = sum_{k=0}^{n-1} C_k C_{n-1-k}`. For `2n = 8` (`n = 4`), this is `C_4 = 14`."
      },
      {
        id: "math-s8-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Exponential vs Ordinary Series Sum",
        syllabusTopic: "Series Recognition",
        question: "The infinite power series `sum_{n=0}^{infinity} (n + 1) * x^n` (`for |x| < 1`) converges to:",
        options: [
          "`1 / (1 - x)`",
          "`1 / (1 - x)^2`",
          "`x / (1 - x)^2`",
          "`e^x / (1 - x)`"
        ],
        answer: 1,
        explanation: "Differentiating `sum_{n>=0} x^n = 1/(1 - x)` term-by-term yields `sum_{n>=1} n x^{n-1} = sum_{m>=0} (m + 1) x^m = 1 / (1 - x)^2`."
      },
      {
        id: "math-s8-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Second-Order With Initial Constants",
        syllabusTopic: "Fibonacci Shift Sum",
        question: "Define Fibonacci numbers `F_1 = 1, F_2 = 1, F_n = F_{n-1} + F_{n-2}`. Compute the exact value of `sum_{k=1}^{8} F_k` (`F_1 + F_2 + ... + F_8`).",
        answer: 54,
        explanation: "Using identity `sum_{k=1}^{n} F_k = F_{n+2} - 1`: `F_1..F_10` are `1, 1, 2, 3, 5, 8, 13, 21, 34, 55`. Thus `sum_{k=1}^{8} F_k = F_10 - 1 = 55 - 1 = 54`."
      }
    ]
  },

  // =========================================================================
  // SET 9: Graph Theory I — Degree Sum, Trees, Connectivity & Bipartite
  // =========================================================================
  {
    setIndex: 8,
    title: "Set 9: Graph Theory I — Degree Sum, Trees, Connectivity & Bipartite",
    subtitle: "Covers Handshaking lemma, graphic sequences (Havel-Hakimi), trees/Cayley n^(n-2), vertex/edge connectivity bounds, cut-vertices & bipartite graphs.",
    checklist: [
      "Sum of degrees = 2|E|, always an even count of odd-degree vertices",
      "Simple connected graph has n vertices => min edges = n-1, max edges = n(n-1)/2",
      "Cayley's labeled trees: n^(n-2); Kirchoff's matrix-tree intuition; kappa <= lambda <= delta",
    ],
    traps: [
      "A disconnected simple graph on `n` vertices with `k` connected components has at most `C(n - k + 1, 2)` edges — NOT `k * C(n/k, 2)`! Maximize edges by putting `(n - k + 1)` vertices in one clique and `k - 1` isolated vertices!",
      "Every graph with minimum degree `delta(G) >= n / 2` MUST be connected (and even Hamiltonian for `n >= 3` by Dirac's theorem!), whereas `delta = floor(n/2) - 1` allows `2` disconnected cliques `K_{n/2}`!",
    ],
    questions: [
      {
        id: "math-s9-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Tree Vertices from Degree Counts",
        syllabusTopic: "Handshaking in Trees",
        question: "A tree `T` has vertices only of degrees `1` (leaves), `2`, and `4`. If `T` has `3` vertices of degree `4` and `5` vertices of degree `2`, how many **leaves** (degree `1`) does `T` have?",
        answer: 8,
        explanation: "Let `L` be leaves (`deg 1`). Total vertices `V = L + 5 + 3 = L + 8`, so edges `E = V - 1 = L + 7`. Handshaking lemma: `1*L + 2*5 + 4*3 = 2*(L + 7) => L + 22 = 2L + 14 => L = 8`."
      },
      {
        id: "math-s9-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Edges With k Components",
        syllabusTopic: "Extremal Disconnected Graphs",
        question: "What is the **MAXIMUM** number of edges in a simple undirected graph with `10` vertices and **`3`** connected components?",
        answer: 28,
        explanation: "Place `n - k + 1 = 10 - 3 + 1 = 8` vertices in a complete graph `K_8` and leave `2` isolated vertices (`K_1, K_1`). Max edges = `C(8, 2) = 28`."
      },
      {
        id: "math-s9-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Graphic Sequences (Havel-Hakimi)",
        syllabusTopic: "Valid Simple Graph Degree Sequences",
        question: "Which of the following degree sequences can be realized by a **simple undirected graph**? (Choose ALL that apply)",
        options: [
          "`(5, 4, 3, 2, 2, 2)`",
          "`(5, 5, 4, 3, 2, 1)`",
          "`(4, 4, 4, 2, 2)`",
          "`(3, 3, 3, 3)`"
        ],
        answer: [0, 3],
        explanation: "(A) Havel-Hakimi on `(5,4,3,2,2,2)` -> `(3,2,1,1,1)` -> `(1,0,0,1)` -> `(0,0,0)` VALID (`sum = 18` even). (B) has `n=6`: two vertices of degree `5` must connect to EVERYONE else, forcing minimum degree `>= 2`, contradicting the `1`! (C) sums to `16`, `n=5`: `3` vertices of degree `4` connect to ALL `4` others, forcing the remaining `2` vertices to have degree `>= 3`, contradicting the `2`s! (D) is `K_4`, VALID."
      },
      {
        id: "math-s9-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cayley's Labeled Spanning Trees",
        syllabusTopic: "Labeled Tree Counting",
        question: "What is the exact number of **labeled spanning trees** of the complete bipartite graph `K_{2, 4}`?",
        answer: 32,
        explanation: "By Scoins' formula, the number of labeled spanning trees of `K_{m, n}` is `m^(n-1) * n^(m-1)`. Here `m = 2, n = 4`: `2^(4-1) * 4^(2-1) = 8 * 4 = 32`."
      },
      {
        id: "math-s9-q5",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Whitney's Connectivity Inequality",
        syllabusTopic: "Vertex/Edge Connectivity vs Min Degree",
        question: "For every non-trivial simple graph `G`, vertex connectivity `kappa(G)`, edge connectivity `lambda(G)`, and minimum degree `delta(G)` ALWAYS satisfy:",
        options: [
          "`delta(G) <= lambda(G) <= kappa(G)`",
          "`kappa(G) <= lambda(G) <= delta(G)`",
          "`lambda(G) <= kappa(G) <= delta(G)`",
          "`kappa(G) = lambda(G) = delta(G)` always"
        ],
        answer: 1,
        explanation: "Whitney's theorem: `kappa(G) <= lambda(G) <= delta(G)` always holds (removing all edges incident to a min-degree vertex disconnects it, and removing endpoints of a min edge-cut gives a vertex-cut bound)."
      },
      {
        id: "math-s9-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Max Edges in Bipartite Graph",
        syllabusTopic: "Turán's Theorem for Triangles",
        question: "What is the **MAXIMUM** number of edges in a simple **triangle-free** (`no C_3`) undirected graph on `11` vertices?",
        answer: 30,
        explanation: "By Mantel's theorem (Turán for `K_3`), a triangle-free graph on `n` vertices has at most `floor(n^2 / 4)` edges, achieved by `K_{5, 6}`: `5 * 6 = 30`."
      },
      {
        id: "math-s9-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Graph Complement Connectivity",
        syllabusTopic: "G or G-complement Connected",
        question: "Which statement about a simple graph `G` and its complement `G'` (`on n >= 2 vertices`) is **ALWAYS TRUE**?",
        options: [
          "At least one of `G` or `G'` is bipartite.",
          "At least one of `G` or `G'` is connected.",
          "Both `G` and `G'` cannot be connected.",
          "If `G` is regular, `G'` cannot be regular."
        ],
        answer: 1,
        explanation: "If `G` is disconnected into components, any two vertices in different components of `G` are adjacent in `G'`, and any two vertices inside the same component share a path via any vertex in another component — making `G'` connected (in fact of diameter `<= 3`)!"
      },
      {
        id: "math-s9-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Regular Graph Complement Degree",
        syllabusTopic: "Self-Complementary Graphs",
        question: "A simple **self-complementary** graph `G` (`G` isomorphic to `G'`) has `9` vertices (`9 === 1 (mod 4)`). How many **edges** does `G` have?",
        answer: 18,
        explanation: "`|E(G)| + |E(G')| = C(n, 2)` and `|E(G)| = |E(G')|`, so `|E(G)| = n(n - 1) / 4 = 9 * 8 / 4 = 18`."
      },
      {
        id: "math-s9-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hypercube Q_n Properties",
        syllabusTopic: "Edges and Diameter of Hypercube",
        question: "In the `5`-dimensional hypercube `Q_5` (vertices are 5-bit binary strings, edges join strings differing in exactly 1 bit), what is `|E(Q_5)| + diameter(Q_5)`?",
        answer: 85,
        explanation: "`|V(Q_5)| = 2^5 = 32` vertices, each of degree `5`. Edges = `32 * 5 / 2 = 80`. Maximum Hamming distance (`diameter`) = `5`. Sum = `80 + 5 = 85`."
      },
      {
        id: "math-s9-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Tree Characterizations",
        syllabusTopic: "Equivalent Definitions of Trees",
        question: "Let `G` be a simple undirected graph with `n >= 2` vertices. Which statements are **EQUIVALENT** to `G` being a **tree**? (Choose ALL that apply)",
        options: [
          "`G` is connected and has `n - 1` edges",
          "`G` is acyclic and has `n - 1` edges",
          "Every pair of distinct vertices in `G` is joined by a unique simple path",
          "Adding ANY single edge creates a cycle AND removing ANY edge disconnects `G`"
        ],
        answer: [0, 1, 2, 3],
        explanation: "All four statements `(A), (B), (C), (D)` are classical necessary and sufficient characterizations of trees on `n` vertices."
      },
      {
        id: "math-s9-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Cut Vertices / Edges",
        syllabusTopic: "Guaranteed Connectedness by Edge Count",
        question: "What is the **MINIMUM** number of edges a simple `8`-vertex graph must have to **GUARANTEE** that it is connected?",
        answer: 22,
        explanation: "To break connectedness, an `8`-vertex graph with `2` components (`K_7 UNION K_1`) can have up to `C(7, 2) = 21` edges. Having `21 + 1 = 22` edges guarantees the graph is connected."
      },
      {
        id: "math-s9-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Center vs Diameter of Tree",
        syllabusTopic: "Tree Radius & Center Count",
        question: "What is the **MAXIMUM** possible number of **center** vertices (vertices minimizing eccentricity) in ANY tree `T`?",
        options: [
          "`1`",
          "`2` (and if `2`, they must be adjacent)",
          "`floor(n / 2)`",
          "Equal to the number of leaves"
        ],
        answer: 1,
        explanation: "Iteratively peeling leaves off any tree stops at either `1` central vertex (even diameter) or `2` adjacent central vertices (odd diameter)."
      },
      {
        id: "math-s9-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bipartite Component Bound",
        syllabusTopic: "Bipartite Edges",
        question: "Let `G` be formed by adding a single chord `(1, 4)` to the `7`-cycle `C_7` (`1-2-3-4-5-6-7-1`). How many **spanning trees** does `G` contain?",
        answer: 19,
        explanation: "By deletion-contraction across the chord `e = (1, 4)`: `G - e` is a 7-cycle `C_7` (`7` spanning trees), and `G / e` glues a `C_3` (`1-2-3-1`) and `C_4` (`1-7-6-5-1`) at a cut vertex (`3 * 4 = 12` spanning trees). Total spanning trees = `7 + 12 = 19`."
      },
      {
        id: "math-s9-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adjacency Matrix Powers",
        syllabusTopic: "Walks Counting in Graphs",
        question: "Let `A` be the adjacency matrix of an undirected simple graph `G`. What does `(A^3)_{i, i}` (`the i-th diagonal entry of A^3`) count?",
        options: [
          "`2` times the number of triangles (`K_3`) containing vertex `i`",
          "`6` times the number of triangles containing vertex `i`",
          "The degree of vertex `i`",
          "Number of 4-cycles through `i`"
        ],
        answer: 0,
        explanation: "Each triangle `(i, u, v)` creates `2` distinct closed walks of length `3` starting/ending at `i`: `i->u->v->i` and `i->v->u->i` (because `G` has no self-loops, every closed 3-walk must visit 3 distinct vertices). Note `trace(A^3) = 6 * (#triangles)` since each triangle contributes `2` to each of its `3` vertices."
      },
      {
        id: "math-s9-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Forest Component Formula",
        syllabusTopic: "Edges in a Forest",
        question: "A forest `F` has `27` vertices and `19` edges. How many **connected components (trees)** make up `F`?",
        answer: 8,
        explanation: "A forest with `n` vertices and `c` trees has `m = n - c` edges. Thus `c = n - m = 27 - 19 = 8`."
      },
      {
        id: "math-s9-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Graph Minimum Odd Cycle Check",
        syllabusTopic: "Shortest Cycle / Girth in Petersen",
        question: "The **Petersen graph** is `3`-regular on `10` vertices. How many **edges** does it have, and if its girth (shortest cycle) is `5`, what is **`|E| + girth`**?",
        answer: 20,
        explanation: "`|E| = 10 * 3 / 2 = 15`. With `girth = 5` (no 3-cycles or 4-cycles), `|E| + girth = 15 + 5 = 20`."
      },
      {
        id: "math-s9-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Articulation Points & Bridges",
        syllabusTopic: "2-Connected Graph Facts",
        question: "If a connected simple graph `G` (`|V| >= 3`) has **NO cut-vertices (articulation points)** (`kappa(G) >= 2`), which statement MUST hold?",
        options: [
          "`G` cannot have any bridge edges either",
          "Every vertex has degree `>= 3`",
          "`G` must be Eulerian",
          "`G` must be planar"
        ],
        answer: 0,
        explanation: "For `|V| >= 3`, any bridge `(u, v)` makes at least one endpoint (`u` or `v` with degree `>= 2`) a cut-vertex! Thus a 2-vertex-connected graph (`kappa >= 2`) has zero bridges (`lambda >= 2` as well; e.g., `C_4` has degree `2`, proving `(B)` false)."
      },
      {
        id: "math-s9-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cayley's Formula Exact Number",
        syllabusTopic: "Labeled Trees on n Vertices",
        question: "How many distinct labeled trees exist on `6` labeled vertices `{1, 2, 3, 4, 5, 6}`?",
        answer: 1296,
        explanation: "By Cayley's formula, the number of labeled trees on `n` vertices is `n^(n-2) = 6^4 = 1296`."
      },
      {
        id: "math-s9-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Turan / Bipartite Complement",
        syllabusTopic: "Independent Set vs Vertex Cover",
        question: "In any graph `G = (V, E)` (`|V| = n`), let `alpha(G)` be the maximum **Independent Set** size and `tau(G)` be the minimum **Vertex Cover** size. What relation holds ALWAYS?",
        options: [
          "`alpha(G) * tau(G) = n`",
          "`alpha(G) + tau(G) = n` (Gallai's first identity)",
          "`alpha(G) = tau(G)` always",
          "`alpha(G) + tau(G) = |E|`"
        ],
        answer: 1,
        explanation: "The complement `V - S` of any vertex cover `S` has zero edges inside it (hence an independent set), and vice versa — giving `alpha(G) + tau(G) = n` for every graph!"
      },
      {
        id: "math-s9-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Hypercube Properties MSQ",
        syllabusTopic: "Bipartite & Regular Graphs",
        question: "For `n >= 2`, which properties hold for the `n`-dimensional hypercube `Q_n`? (Choose ALL that apply)",
        options: [
          "`Q_n` is bipartite",
          "`Q_n` is `n`-regular",
          "`Q_n` has a Hamiltonian cycle",
          "`Q_n` is planar for every `n >= 2`"
        ],
        answer: [0, 1, 2],
        explanation: "Splitting vertices by even vs odd bit parity proves `Q_n` is bipartite (`2`-colorable). Every vertex flips `n` bits (`n`-regular). Gray codes trace a Hamiltonian cycle for all `n >= 2`. `Q_4` contains a subdivision of `K_{3,3}` (`|E|=32 > 2|V|-4=28`), so `Q_n` is non-planar for `n >= 4`."
      }
    ]
  },

  // =========================================================================
  // SET 10: Graph Theory II — Planar Graphs, Coloring, Euler & Hamilton
  // =========================================================================
  {
    setIndex: 9,
    title: "Set 10: Graph Theory II — Planar Graphs, Coloring, Euler & Hamilton",
    subtitle: "Covers Euler's formula V-E+F=2, planar edge bounds (3V-6 / 2V-4), Kuratowski K_5/K_{3,3}, chromatic number, Euler trails/circuits & Dirac/Ore theorems.",
    checklist: [
      "Connected planar: V - E + F = 2 (disconnected with k components: V - E + F = k + 1)",
      "Simple planar: E <= 3V - 6; triangle-free planar: E <= 2V - 4",
      "Chromatic polynomial, 4-Color Theorem, Eulerian iff connected + 0/2 odd vertices",
    ],
    traps: [
      "A connected planar graph with `k` components has `V - E + F = 1 + k` — do NOT use `= 2` when disconnected!",
      "Every simple planar graph has at least one vertex of degree `<= 5` (`so every planar graph is 6-colorable trivially`, and by Appel-Haken 4-Colorable; triangle-free planar has a vertex of degree `<= 3`, hence `4`-colorable easily)!",
    ],
    questions: [
      {
        id: "math-s10-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Euler's Planar Formula",
        syllabusTopic: "Regions in Planar Drawing",
        question: "A connected planar simple graph has `12` vertices and `22` edges. Into how many **faces (regions)**, including the infinite outer face, does any planar drawing divide the plane?",
        answer: 12,
        explanation: "`V - E + F = 2 => F = E - V + 2 = 22 - 12 + 2 = 12`."
      },
      {
        id: "math-s10-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Planar Regular Faces",
        syllabusTopic: "Degree & Face Handshaking",
        question: "Every vertex in a connected `3`-regular (`cubic`) planar graph has degree `3`, and every face in its drawing is bounded by **either `5` edges (`pentagons`) or `6` edges (`hexagons`)**. How many **pentagonal faces** MUST this planar graph have (like a fullerene/soccer ball)?",
        answer: 12,
        explanation: "Let `f_5, f_6` be pentagons and hexagons (`F = f_5 + f_6`). Face-edge sum: `5 f_5 + 6 f_6 = 2E`. Vertex degree sum: `3V = 2E => V = 2E / 3`. Substitute into `6V - 6E + 6F = 12`: `4E - 6E + 6 f_5 + 6 f_6 = 12`. Since `2E = 5 f_5 + 6 f_6`, `-2E + 6 f_5 + 6 f_6 = f_5`, giving `f_5 = 12`!"
      },
      {
        id: "math-s10-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Non-Planarity Identification",
        syllabusTopic: "Kuratowski & Planar Edge Bounds",
        question: "Which of the following graphs are **NON-PLANAR**? (Choose ALL that apply)",
        options: [
          "`K_5` (complete graph on 5 vertices)",
          "`K_{3, 3}` (complete bipartite graph with parts 3 and 3)",
          "`Q_4` (4-dimensional hypercube, `16` vertices, `32` edges)",
          "Complete graph `K_4` minus 1 edge"
        ],
        answer: [0, 1, 2],
        explanation: "`K_5` and `K_{3,3}` are the two minimal Kuratowski non-planar graphs. `Q_4` is triangle-free with `V = 16, E = 32`, violating `E <= 2V - 4 = 28`, so `Q_4` is also non-planar!"
      },
      {
        id: "math-s10-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Chromatic Number of Wheel & Odd Cycle",
        syllabusTopic: "Graph Coloring",
        question: "Consider the wheel graph `W_8` formed by connecting a single hub vertex to all `7` vertices of a `7`-cycle `C_7` (`total 8 vertices`). What is its **chromatic number `chi(W_8)`**?",
        answer: 4,
        explanation: "Odd cycle `C_7` requires `3` colors (`chi(C_7) = 3`), and the central hub is adjacent to all `7` rim vertices, forcing a `4`-th color: `chi(W_8) = 4`."
      },
      {
        id: "math-s10-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Minimum Edges to Make Eulerian",
        syllabusTopic: "Eulerian Augmentation",
        question: "A connected graph has `8` vertices with degrees `[4, 4, 3, 3, 3, 3, 2, 2]`. What is the **MINIMUM** number of new edges to add so the resulting multigraph admits an **Eulerian circuit**?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 1,
        explanation: "There are `4` odd-degree vertices (`deg 3`). Pairing them up with `4 / 2 = 2` new edges makes every vertex degree even while preserving connectivity."
      },
      {
        id: "math-s10-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Chromatic Polynomial of Tree / Cycle",
        syllabusTopic: "Proper k-Colorings",
        question: "In how many ways can the vertices of a `4`-cycle `C_4` (labeled `1-2-3-4-1`) be **properly colored** using at most `k = 3` available colors?",
        answer: 18,
        explanation: "The chromatic polynomial of `C_n` is `(k - 1)^n + (-1)^n (k - 1)`. For `n = 4, k = 3`: `2^4 + (+1)*2 = 16 + 2 = 18`."
      },
      {
        id: "math-s10-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Directed Euler Circuit / de Bruijn Check",
        syllabusTopic: "Directed Eulerian Graph",
        question: "For `n = 10` vertices, consider a **complete undirected graph `K_10`** (every vertex has odd degree `9`). What is the **MINIMUM** number of edges that must be **REMOVED** from `K_10` so the remaining graph (if still spanning all 10 vertices) has an **Eulerian circuit**?",
        answer: 5,
        explanation: "All `10` vertices start with odd degree `9`. Removing a single edge reduces two vertices' degrees by `1` each (making them even!). A perfect matching of `10 / 2 = 5` disjoint edges reduces every vertex degree to `8` (and leaves a connected graph of min degree `8 >= 5`), so `5` edges is both necessary and sufficient!"
      },
      {
        id: "math-s10-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Eulerian vs Hamiltonian Classic Comparison",
        syllabusTopic: "K_m,n and C_n Comparisons",
        question: "Which complete bipartite graph `K_{m, n}` (`m, n >= 2`) has **BOTH** an Eulerian circuit AND a Hamiltonian cycle?",
        options: [
          "`K_{3, 4}`",
          "`K_{4, 4}`",
          "`K_{4, 6}`",
          "`K_{3, 3}`"
        ],
        answer: 1,
        explanation: "`K_{m, n}` has a Hamiltonian cycle iff `m = n >= 2` (eliminating `K_{3,4}` and `K_{4,6}`). It has an Eulerian circuit iff both `m` and `n` are even (eliminating `K_{3,3}`). Only `K_{4, 4}` satisfies both!"
      },
      {
        id: "math-s10-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Disconnected Planar Euler Formula",
        syllabusTopic: "Multi-Component Planar Graphs",
        question: "A planar simple graph has `14` vertices, `16` edges, and **`3`** connected components. How many **faces** (including the infinite outer region) does its planar embedding create?",
        answer: 6,
        explanation: "With `k` components, Euler's formula is `V - E + F = k + 1`. Here `14 - 16 + F = 3 + 1 = 4 => F = 6`."
      },
      {
        id: "math-s10-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Brooks & Vizing Theorems",
        syllabusTopic: "Chromatic & Edge-Chromatic Bounds",
        question: "Let `Delta` be the maximum degree of a connected simple graph `G`. Which statements are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "Chromatic number `chi(G) <= Delta + 1`",
          "By Brooks' theorem, if `G` is neither complete nor an odd cycle, `chi(G) <= Delta`",
          "Edge-chromatic index `chi'(G)` is ALWAYS either `Delta` or `Delta + 1` (Vizing's theorem)",
          "For every bipartite graph `G`, edge-chromatic index `chi'(G) = Delta + 1`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental coloring theorems (Greedy, Brooks, Vizing). (D) is false: by König's line coloring theorem, every bipartite graph satisfies `chi'(G) = Delta` (never `Delta + 1`)!"
      },
      {
        id: "math-s10-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Planar Triangle-Free Max Degree",
        syllabusTopic: "Girth >= 4 Edge Bound",
        question: "What is the **MAXIMUM** number of edges a planar graph on `9` vertices can have if its **girth is at least `4`** (`no triangles`)?",
        answer: 14,
        explanation: "For a triangle-free (`C_3`-free) simple planar graph on `V >= 3` vertices, `E <= 2V - 4 = 2(9) - 4 = 14`."
      },
      {
        id: "math-s10-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Necessary Conditions for Hamiltonicity",
        syllabusTopic: "Cut-Set / Component Test",
        question: "If deleting `2` vertices from a connected graph `G` breaks `G` into `3` connected components, what does this IMMEDIATELY prove about `G`?",
        options: [
          "`G` is non-planar",
          "`G` has NO Hamiltonian cycle",
          "`G` has NO Eulerian circuit",
          "`G` is bipartite"
        ],
        answer: 1,
        explanation: "A Hamiltonian graph satisfies `c(G - S) <= |S|` for EVERY non-empty subset `S SUBSET V`. Having `|S| = 2` yield `3 > 2` components immediately disqualifies a Hamiltonian cycle!"
      },
      {
        id: "math-s10-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Chromatic Polynomial of Tree",
        syllabusTopic: "Spanning Tree Colorings",
        question: "How many proper `4`-colorings exist for ANY tree on `5` labeled vertices?",
        answer: 324,
        explanation: "Every tree on `n` vertices has chromatic polynomial `k * (k - 1)^(n - 1)`. For `k = 4, n = 5`: `4 * 3^4 = 4 * 81 = 324`."
      },
      {
        id: "math-s10-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Planar Vertex Degree Average Bound",
        syllabusTopic: "Degree <= 5 Proof",
        question: "Why can NO simple planar graph have minimum degree `delta(G) >= 6`?",
        options: [
          "Because `sum deg(v) = 2E <= 6V - 12`, so average degree `< 6`!",
          "Because every planar graph is bipartite",
          "Because every planar graph has a bridge",
          "Because `K_6` has `15` edges"
        ],
        answer: 0,
        explanation: "From `E <= 3V - 6`, `sum_{v} deg(v) = 2E <= 6V - 12`, meaning average degree `<= 6 - 12/V < 6`. Hence at least one vertex MUST have degree `<= 5`."
      },
      {
        id: "math-s10-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Interval Graph / Clique Number",
        syllabusTopic: "Chromatic Number From Overlap Intervals",
        question: "Five intervals `[1, 5], [2, 7], [4, 9], [6, 10], [8, 12]` form an interval graph `G` (edge iff intervals overlap). Since interval graphs are chordal (perfect), `chi(G) = omega(G)`. What is `chi(G)`?",
        answer: 3,
        explanation: "Check maximum overlap point: at `t = 4.5`: `[1,5], [2,7], [4,9]` (`3` intervals). At `t = 6.5`: `[2,7], [4,9], [6,10]` (`3`). At `t = 8.5`: `[4,9], [6,10], [8,12]` (`3`). No point hits `4` intervals, so `chi(G) = omega(G) = 3`."
      },
      {
        id: "math-s10-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hall's Marriage Condition Check",
        syllabusTopic: "Bipartite Perfect Matching",
        question: "A `k`-regular bipartite graph (`k >= 1`) has `10` vertices in left part `X` and `10` vertices in right part `Y` (`|E| = 10k`). If a maximum matching matches `m` edges, what is **`m`**?",
        answer: 10,
        explanation: "Every `k`-regular (`k >= 1`) bipartite graph satisfies Hall's condition `|N(S)| >= |S|` (`k|S|` edges leaving `S` cannot be absorbed by fewer than `|S|` vertices of degree `k`), guaranteeing a perfect matching of size `m = 10`."
      },
      {
        id: "math-s10-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Hamiltonian Sufficient Condition (Dirac)",
        syllabusTopic: "Dirac's Theorem",
        question: "In a simple undirected graph `G` with `n = 12` vertices, what minimum degree `delta(G)` guarantees by **Dirac's Theorem** that `G` has a Hamiltonian cycle?",
        options: [
          "`delta(G) >= 5`",
          "`delta(G) >= 6`",
          "`delta(G) >= 7`",
          "`delta(G) >= 11`"
        ],
        answer: 1,
        explanation: "Dirac's theorem guarantees a Hamiltonian cycle for `n >= 3` whenever every vertex has degree `>= n / 2 = 12 / 2 = 6`."
      },
      {
        id: "math-s10-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Planar Dual Graph Edges",
        syllabusTopic: "Dual of Cube Q_3",
        question: "The 3-cube `Q_3` is planar (`8` vertices, `12` edges, `6` square faces). In its **planar dual graph `Q_3^*`** (representing the Octahedron), how many **edges** does `Q_3^*` have?",
        answer: 12,
        explanation: "Every edge in a planar embedding separates two faces (or sits inside one face), so the planar dual `G^*` ALWAYS has the EXACT same number of edges as `G`: `|E(G^*)| = |E(G)| = 12` (with `6` vertices and `8` triangular faces)."
      },
      {
        id: "math-s10-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Directed Graph Euler Path",
        syllabusTopic: "Directed Euler Trail",
        question: "When does a weakly connected directed graph `D` admit an **open Eulerian trail** (from a start vertex `s` to a distinct end vertex `t`, using every directed arc once)?",
        options: [
          "Every vertex has `in-degree = out-degree`",
          "`out(s) - in(s) = 1`, `in(t) - out(t) = 1`, and `in(v) = out(v)` for all `v != s, t` (ignoring isolated vertices)",
          "Every vertex has even total degree",
          "`D` is strongly connected"
        ],
        answer: 1,
        explanation: "With all edges in a single weakly connected component, `s` exits 1 extra edge (`out(s) = in(s) + 1`), `t` enters 1 extra edge (`in(t) = out(t) + 1`), and all intermediate vertices balance `in(v) = out(v)`."
      },
      {
        id: "math-s10-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Graph Coloring & Trees",
        syllabusTopic: "Mixed Graph Theory Synthesis",
        question: "Which statements are **TRUE** for all simple finite graphs? (Choose ALL that apply)",
        options: [
          "Every tree is `2`-colorable (`bipartite`)",
          "Every `2`-colorable graph is planar",
          "If a graph has chromatic number `chi(G) = 2`, it contains no odd-length cycles",
          "The chromatic number of `K_n` is `n`"
        ],
        answer: [0, 2, 3],
        explanation: "(A), (C), and (D) are exact (`chi <= 2` iff bipartite iff no odd cycles). (B) is false: `K_{3,3}` is `2`-colorable (`bipartite`), yet NOT planar!"
      }
    ]
  },

  // =========================================================================
  // SET 11: Matrices, Determinants, Rank & Row Echelon Form
  // =========================================================================
  {
    setIndex: 10,
    title: "Set 11: Matrices, Determinants, Rank & Row Echelon Form",
    subtitle: "Covers matrix rank properties, Rank-Nullity theorem, determinant scaling/cofactor tricks, orthogonal/symmetric/skew-symmetric/idempotent & nilpotent matrices.",
    checklist: [
      "Rank bounds: rank(AB) <= min(rank A, rank B), Sylvester's inequality, rank(A^T A) = rank(A)",
      "Determinant properties: det(cA) = c^n det(A), det(adj A) = (det A)^(n-1), det(A^-1) = 1/det(A)",
      "Special matrices: skew-symmetric odd-order det=0, orthogonal A^T = A^-1, trace(AB)=trace(BA)",
    ],
    traps: [
      "`det(k * A) = k^n * det(A)` for an `n x n` matrix — students routinely forget the exponent `n`!",
      "Every **real skew-symmetric** matrix of **ODD order `n`** has `det(A) = 0` because `det(A^T) = det(-A) = (-1)^n det(A) = -det(A)`!",
    ],
    questions: [
      {
        id: "math-s11-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Determinant Scalar Factor",
        syllabusTopic: "det(k A) and det(adj A)",
        question: "Let `A` be a `3 x 3` invertible matrix with `det(A) = 2`. What is the value of `det(2 * adj(A))`?",
        answer: 32,
        explanation: "For an `n x n` matrix (`n = 3`), `det(k * M) = k^n * det(M)` and `det(adj(A)) = (det(A))^(n - 1) = 2^2 = 4`. Thus `det(2 * adj(A)) = 2^3 * 4 = 8 * 4 = 32`."
      },
      {
        id: "math-s11-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Outer Product Rank",
        syllabusTopic: "Rank of u * v^T",
        question: "Let `u = [1, 2, -1, 3]^T` and `v = [4, 0, 2, -2]^T` be column vectors in `R^4`. What is the **rank** of the `4 x 4` matrix `M = u * v^T + 0`?",
        answer: 1,
        explanation: "Every column of `u * v^T` is a scalar multiple of the single non-zero column vector `u`, and `v != 0`, so `rank(u * v^T) = 1`."
      },
      {
        id: "math-s11-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Matrix Rank Inequalities",
        syllabusTopic: "Rank of Products & Sums",
        question: "For matrices `A` (`m x n`) and `B` (`n x p`) over `R`, which statements are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "`rank(A * B) <= min(rank(A), rank(B))`",
          "`rank(A + C) <= rank(A) + rank(C)` (when `A, C` are same size)",
          "`rank(A^T * A) = rank(A)` (for real matrix `A`)",
          "`rank(A * B) = rank(B * A)` whenever `A, B` are `n x n`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental rank identities over `R`. (D) is false: take `A = [[0,1],[0,0]], B = [[1,0],[0,0]]` -> `AB = 0` (`rank 0`) while `BA = A` (`rank 1`)."
      },
      {
        id: "math-s11-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Block / Row-Reduction Determinant",
        syllabusTopic: "Circulant Determinant",
        question: "Compute the determinant of the `3 x 3` matrix `M = [[4, 1, 1], [1, 4, 1], [1, 1, 4]]`.",
        answer: 54,
        explanation: "Row sum is constant `6`, so `6` is an eigenvalue (`v=[1,1,1]^T`), and subtracting columns from row 1 shows `M - 3I` has rank `1` (`[1,1,1]^T * [1,1,1]`), giving remaining eigenvalues `3, 3` (`trace = 4+4+4 = 12 = 6+3+3`). `det(M) = 6 * 3 * 3 = 54`."
      },
      {
        id: "math-s11-q5",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Skew-Symmetric Odd Order",
        syllabusTopic: "Determinant Parity",
        question: "Let `A` be ANY `5 x 5` **real skew-symmetric** matrix (`A^T = -A`). What is guaranteed about `det(A)` and `trace(A)`?",
        options: [
          "`det(A) = 0` AND `trace(A) = 0`",
          "`det(A)` can be non-zero, `trace(A) = 0`",
          "`det(A) = 0`, `trace(A)` arbitrary",
          "`det(A) = 1`"
        ],
        answer: 0,
        explanation: "`a_{ii} = -a_{ii}` forces all diagonal entries to be `0` (`trace(A) = 0`), and for odd order `n = 5`, `det(A) = det(A^T) = det(-A) = (-1)^5 det(A) = -det(A) => det(A) = 0`."
      },
      {
        id: "math-s11-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sylvester's Rank Inequality",
        syllabusTopic: "Minimum Rank of Product",
        question: "Let `A` and `B` both be `6 x 6` matrices with `rank(A) = 5` and `rank(B) = 4`. By Sylvester's rank inequality, what is the **MINIMUM possible value of `rank(A * B)`**?",
        answer: 3,
        explanation: "Sylvester's inequality for `n x n`: `rank(A * B) >= rank(A) + rank(B) - n = 5 + 4 - 6 = 3` (and achievable cleanly by choosing overlapping nullspace/column space)."
      },
      {
        id: "math-s11-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Symmetric + Skew-Symmetric Decomposition",
        syllabusTopic: "Unique Matrix Decomposition",
        question: "If `A` is an arbitrary square matrix written uniquely as `A = P + Q` where `P` is symmetric (`P^T = P`) and `Q` is skew-symmetric (`Q^T = -Q`), then `P` equals:",
        options: [
          "`(A - A^T) / 2`",
          "`(A + A^T) / 2`",
          "`A * A^T`",
          "`(A^2 + I) / 2`"
        ],
        answer: 1,
        explanation: "`P = (A + A^T)/2` satisfies `P^T = P` and `Q = (A - A^T)/2` satisfies `Q^T = -Q`, summing cleanly to `A`."
      },
      {
        id: "math-s11-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Idempotent Matrix Trace = Rank",
        syllabusTopic: "Idempotent Projections",
        question: "A `5 x 5` real matrix `P` is **idempotent** (`P^2 = P`) with `rank(P) = 3`. What is `trace(P) + rank(I_5 - P)`?",
        answer: 5,
        explanation: "Every eigenvalue of an idempotent matrix is `0` or `1`, so `trace(P) = rank(P) = 3`. Also `I_5 - P` is idempotent with eigenvalues flipped, giving `rank(I_5 - P) = 5 - 3 = 2`, so sum `3 + 2 = 5`."
      },
      {
        id: "math-s11-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Orthogonal Matrix Determinant & Inverse",
        syllabusTopic: "Orthogonal Matrices",
        question: "A `3 x 3` real orthogonal matrix `Q` (`Q^T * Q = I`) has first column `(1/3)[1, 2, 2]^T` and second column `(1/3)[2, 1, -2]^T`. If the third column is `c * [2, -2, 1]^T` (`c > 0`), what is `3 * c`?",
        answer: 1,
        explanation: "Columns of `Q` must have Euclidean norm `1`. `||[2, -2, 1]|| = sqrt(4 + 4 + 1) = sqrt(9) = 3`, so unit length forces `c = 1/3`, giving `3 * c = 1`."
      },
      {
        id: "math-s11-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Row-Rank = Column-Rank",
        syllabusTopic: "Rank-Nullity Application",
        question: "Let `A` be a `4 x 7` real matrix whose null space (`{x in R^7 : A x = 0}`) has dimension `4`. What is the dimension of the **row space** of `A`?",
        options: [
          "`1`",
          "`3`",
          "`4`",
          "`7`"
        ],
        answer: 1,
        explanation: "By Rank-Nullity on `4 x 7` matrix `A`: `rank(A) + nullity(A) = 7 => rank(A) = 7 - 4 = 3`. Row rank equals column rank = `3`."
      },
      {
        id: "math-s11-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Triangular Matrix Determinant",
        syllabusTopic: "Row Operations Determinant",
        question: "Let `A = [[2, 5, 1, 9], [0, -3, 4, 7], [0, 0, 5, -2], [0, 0, 0, -1]]`. What is `det(A^3)`?",
        answer: 27000,
        explanation: "`A` is upper triangular, so `det(A) = 2 * (-3) * 5 * (-1) = 30`. Hence `det(A^3) = (det(A))^3 = 30^3 = 27000`."
      },
      {
        id: "math-s11-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Invertible Matrix Equivalences",
        syllabusTopic: "Invertible Matrix Theorem",
        question: "For an `n x n` real matrix `A`, which conditions are **EQUIVALENT** to `A` being invertible? (Choose ALL that apply)",
        options: [
          "`det(A) != 0`",
          "`rank(A) = n`",
          "`A x = 0` has ONLY the trivial solution `x = 0`",
          "`trace(A) != 0`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are part of the Invertible Matrix Theorem. (D) is false: `[[0, 1], [1, 0]]` has `trace = 0` yet is invertible (`det = -1`), while `[[1, 0], [0, 0]]` has `trace = 1 != 0` yet is singular."
      },
      {
        id: "math-s11-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Matrix Parameter Singular Value",
        syllabusTopic: "Linear Dependence Parameter k",
        question: "For what integer value of `k` is the `3 x 3` matrix `M = [[1, 2, 3], [2, k, 6], [3, 6, 9]]` of **RANK `1`** (instead of `2`)?",
        answer: 4,
        explanation: "Row 3 is `3 * Row 1`. For `rank(M) = 1`, Row 2 must ALSO be a scalar multiple of Row 1 (`2 * [1, 2, 3] = [2, 4, 6]`), forcing `k = 4`."
      },
      {
        id: "math-s11-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cyclic Trace Invariance",
        syllabusTopic: "Trace Commutativity",
        question: "Which identity holds for ALL matrices `A, B, C` whose products are square (say all `n x n`)?",
        options: [
          "`trace(A * B * C) = trace(B * A * C)`",
          "`trace(A * B * C) = trace(C * A * B)`",
          "`trace(A * B) = trace(A) * trace(B)`",
          "`det(A + B) = det(A) + det(B)`"
        ],
        answer: 1,
        explanation: "Trace is invariant under **cyclic** permutations (`trace(ABC) = trace(CAB) = trace(BCA)`), NOT arbitrary non-cyclic swaps like `trace(BAC)`!"
      },
      {
        id: "math-s11-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Block Triangular Determinant",
        syllabusTopic: "Schur / Block Matrices",
        question: "Let `M` be the `4 x 4` block upper-triangular matrix `[[A, C], [0, B]]` where `A = [[3, 1], [2, 4]]` and `B = [[5, 2], [1, 3]]` (and `C` is any `2 x 2` matrix). What is `det(M)`?",
        answer: 130,
        explanation: "For block triangular matrices, `det(M) = det(A) * det(B)` regardless of `C`. Here `det(A) = 12 - 2 = 10` and `det(B) = 15 - 2 = 13`, giving `det(M) = 10 * 13 = 130`."
      },
      {
        id: "math-s11-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adjugate Identity",
        syllabusTopic: "Adjugate Matrix",
        question: "If `A` is an invertible `4 x 4` matrix with `det(A) = -2`, what is `A * adj(A)`?",
        options: [
          "`-2 * I_4`",
          "`2 * I_4`",
          "`-8 * I_4`",
          "`(-1/2) * I_4`"
        ],
        answer: 0,
        explanation: "By the fundamental adjugate identity, `A * adj(A) = det(A) * I_n = -2 * I_4`."
      },
      {
        id: "math-s11-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Row Echelon Pivot Count",
        syllabusTopic: "Rank via Gaussian Elimination",
        question: "Find the **rank** of the `4 x 4` matrix `A = [[1, 1, 2, 3], [2, 3, 5, 7], [3, 4, 7, 10], [1, 2, 3, 5]]`.",
        answer: 3,
        explanation: "Row reductions: `R2 - 2R1 = [0, 1, 1, 1]`; `R3 = R1 + R2` (`eliminates to [0, 0, 0, 0]!`); `R4 - R1 = [0, 1, 1, 2]`. Finally `R4' - R2' = [0, 0, 0, 1]`. Three non-zero pivot rows remain -> `rank = 3`."
      },
      {
        id: "math-s11-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Nilpotent Matrix Properties",
        syllabusTopic: "Nilpotent Invertibility",
        question: "If a square matrix `N` is **nilpotent** with `N^3 = 0` (`zero matrix`), then the matrix `(I - N)` is:",
        options: [
          "Singular (`not invertible`)",
          "Always invertible with inverse `I + N + N^2`",
          "Always orthogonal",
          "Idempotent (`(I - N)^2 = I - N`)"
        ],
        answer: 1,
        explanation: "Multiply `(I - N)(I + N + N^2) = I - N^3 = I - 0 = I`! Thus `I - N` is ALWAYS invertible for any nilpotent matrix `N`."
      },
      {
        id: "math-s11-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rank With Parameter",
        syllabusTopic: "Elementary Row Ops & Rank",
        question: "Find the value of `det([[1, x, x^2], [1, y, y^2], [1, z, z^2]])` (Vandermonde determinant) when `x = 1, y = 4, z = 7`.",
        answer: 54,
        explanation: "The `3 x 3` Vandermonde determinant equals `(y - x)(z - x)(z - y) = (4 - 1)(7 - 1)(7 - 4) = 3 * 6 * 3 = 54`."
      },
      {
        id: "math-s11-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Orthogonal Matrix Spectrum & Geometry",
        syllabusTopic: "Orthogonal Matrix Properties",
        question: "Let `Q` be a real `n x n` **orthogonal** matrix (`Q^T Q = I`). Which properties MUST hold? (Choose ALL that apply)",
        options: [
          "`det(Q)` is either `+1` or `-1`",
          "`||Q x||_2 = ||x||_2` for every vector `x in R^n` (preserves Euclidean norm)",
          "Every real or complex eigenvalue `lambda` of `Q` satisfies `|lambda| = 1`",
          "`Q` must be symmetric (`Q = Q^T`)"
        ],
        answer: [0, 1, 2],
        explanation: "`det(Q)^2 = det(Q^T Q) = det(I) = 1 => det = +-1`; `||Qx||^2 = x^T Q^T Q x = ||x||^2`; hence `|lambda| = 1`. However, a rotation matrix (e.g. `90 deg` in `R^2`) is orthogonal yet NOT symmetric!"
      }
    ]
  }
];
