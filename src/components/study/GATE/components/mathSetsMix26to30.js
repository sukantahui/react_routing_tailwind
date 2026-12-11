// GATE CSE Engineering Mathematics Question Sets: Sets 26 to 30 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const MATH_SETS_26_TO_30 = [
  // =========================================================================
  // SET 26: Mixed All-Topics Engineering Mathematics Practice VI
  // =========================================================================
  {
    setIndex: 25,
    title: "Set 26: Mixed Engineering Math VI (Logic, Lattices, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Skolem/quantifier scopes, lattice properties, circular permutations, LU & rank, Maclaurin limits, Bayes' disease testing & Normal variances.",
    checklist: [
      "Propositional CNF/DNF duals, Relation closures & Poset lattices",
      "Combinatorics (circular permutations, onto/into, Pascal identities)",
      "Linear Systems, Eigenvalues, Integrals & Bayes' Probability",
    ],
    traps: [
      "In Bayes' Theorem with low disease prevalence (e.g., `1%` prior), even a test with `99%` sensitivity and `95%` specificity has positive predictive value WELL below `50%` (`~16.7%`) due to base-rate false positives!",
      "If two columns of a square matrix `A` are identical or proportional, `det(A) = 0`, meaning `0` is guaranteed to be an eigenvalue of `A`.",
    ],
    questions: [
      {
        id: "math-s26-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Quantifier Order Dependence",
        syllabusTopic: "Predicate Logic",
        question: "Let `P(x, y)` denote `x < y` over real numbers `x, y in R`. Which formula evaluates to **FALSE**?",
        options: [
          "`forall x exists y (x < y)`",
          "`exists y forall x (x < y)`",
          "`forall x (~(x < x))`",
          "`forall x forall y ((x < y) -> exists z (x < z /\\ z < y))`"
        ],
        answer: 1,
        explanation: "`exists y forall x (x < y)` asserts there is a largest real number strictly greater than every real number (including itself!), which is FALSE."
      },
      {
        id: "math-s26-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Circular Permutations Identical Reflections",
        syllabusTopic: "Combinatorics",
        question: "In how many distinct ways can `6` differently colored beads be arranged on a **circular necklace** (rotations considered identical, flips/reflections considered DISTINCT — directed circle)?",
        answer: 120,
        explanation: "Directed circular permutations of `n` distinct objects equal `(n - 1)!`. For `n = 6`, `(6 - 1)! = 5! = 120`."
      },
      {
        id: "math-s26-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Rank Sum-of-Rank-1",
        syllabusTopic: "Linear Algebra — Matrices",
        question: "Consider the `3 x 3` matrix `A = [[1, 2, 3], [2, 4, 6], [3, 6, 9]]`. How many non-zero eigenvalues does `A` have (`1` or `2` or `3`), and what is `trace(A)`? Enter the single **non-zero eigenvalue** of `A`.",
        answer: 14,
        explanation: "`A = [1, 2, 3]^T [1, 2, 3]` has rank `1`, so two eigenvalues are `0`, and the unique non-zero eigenvalue equals `trace(A) = 1 + 4 + 9 = 14`."
      },
      {
        id: "math-s26-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Bipartite Graph Odd Cycle Characterization",
        syllabusTopic: "Graph Theory",
        question: "Which condition holds for EVERY simple **bipartite** graph `G = (V, E)`?",
        options: [
          "`|E| <= V^2 / 4`",
          "`G` cannot contain `K_4` as a subgraph, though it may contain `C_5`",
          "Every vertex has even degree",
          "`G` is always planar"
        ],
        answer: 0,
        explanation: "By AM-GM (`a + b = V => a*b <= V^2 / 4`), a bipartite graph has at most `floor(V^2 / 4)` edges (`K_{3,3}` is non-planar; `C_5` is an odd cycle so NOT bipartite)."
      },
      {
        id: "math-s26-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Partial Maxima Saddle Check",
        syllabusTopic: "Calculus — Limits",
        question: "Compute the limit `lim_{x -> 0} ( sin(6x) / sin(2x) )`.",
        answer: 3,
        explanation: "Using `sin(kx) / x -> k`: `lim_{x -> 0} (sin(6x) / (6x)) * (2x / sin(2x)) * (6 / 2) = 1 * 1 * 3 = 3`."
      },
      {
        id: "math-s26-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Variance, Expectation & Independence",
        syllabusTopic: "Probability — Joint RVs",
        question: "Let `X` and `Y` be **independent** random variables with finite variances. Which identities ALWAYS hold?",
        options: [
          "`E[X * Y] = E[X] * E[Y]`",
          "`Var(X + Y) = Var(X) + Var(Y)`",
          "`Var(X - Y) = Var(X) + Var(Y)`",
          "`E[X / Y] = E[X] / E[Y]` (even when `Y` takes positive values)"
        ],
        answer: [0, 1, 2],
        explanation: "Independence implies `E[XY] = E[X]E[Y]` and `Cov(X, Y) = 0`, making `Var(X +- Y) = Var(X) + Var(Y)`. By Jensen's inequality, `E[1/Y] >= 1/E[Y]` (strictly greater for non-degenerate positive `Y`), so `E[X/Y] != E[X]/E[Y]`."
      },
      {
        id: "math-s26-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Medical Test Base-Rate Fallacy",
        syllabusTopic: "Probability — Bayes' Theorem",
        question: "A rare condition affects `1%` (`0.01`) of people. A test correctly flags `99%` of sick people (`sensitivity = 0.99`) and wrongly flags `5%` of healthy people (`false positive = 0.05`). If a person tests positive, what is `P(Sick | Positive)`?",
        options: [
          "`0.99 * 0.01 / (0.99 * 0.01 + 0.05 * 0.99) = 1 / 6 approx 0.167`",
          "`0.99 * 0.01 / (0.99 * 0.01 + 0.95 * 0.99) approx 0.0104`",
          "`0.95`",
          "`0.50`"
        ],
        answer: 0,
        explanation: "`P(+ | S)P(S) = 0.99 * 0.01 = 0.0099`. `P(+ | ~S)P(~S) = 0.05 * 0.99 = 0.0495`. Posterior = `0.0099 / (0.0099 + 0.0495) = 1 / 6 approx 0.1667`."
      },
      {
        id: "math-s26-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Lattice Complement Count in `D_12`",
        syllabusTopic: "Posets & Lattices",
        question: "In the divisibility lattice `(D_{12}, |)` where `D_{12} = {1, 2, 3, 4, 6, 12}` (`GLB = gcd`, `LUB = lcm`), how many elements in `D_{12}` have NO complement?",
        answer: 2,
        explanation: "`(D_{12}, |)` has bounds `0_hat = 1` and `1_hat = 12`. Pairs `(a, b)` need `gcd(a, b) = 1` and `lcm(a, b) = 12`: `{1, 12}` complement each other (`2` elements), and `{3, 4}` complement each other (`2` elements). Elements `2` and `6` share factor `2` with every even divisor and lack factor `4` if paired with odd divisors -> neither `2` nor `6` has a complement (`2` elements)."
      },
      {
        id: "math-s26-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Orthogonal Basis & Eigenvalues",
        syllabusTopic: "Linear Algebra",
        question: "Two vectors `u = [2, k, -1]` and `v = [3, 4, 6]` in `R^3` are **orthogonal** (`u . v = 0`). What is `k`?",
        options: [
          "`0`",
          "`-3`",
          "`3`",
          "`-1/2`"
        ],
        answer: 0,
        explanation: "`u . v = 2(3) + k(4) + (-1)(6) = 6 + 4k - 6 = 4k = 0 => k = 0`."
      },
      {
        id: "math-s26-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Integration Area Bounded By Curves",
        syllabusTopic: "Calculus — Definite Integrals",
        question: "What is the area bounded between parabola `y = x^2` and line `y = 2*x`? Express your answer multiplied by `3` (i.e. `3 * Area`).",
        answer: 4,
        explanation: "Curves intersect where `x^2 = 2x => x = 0, 2`. Area = `integral_0^2 (2x - x^2) dx = [x^2 - x^3 / 3]_0^2 = 4 - 8/3 = 4/3`. Multiplying by `3` gives `4`."
      },
      {
        id: "math-s26-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Logic Dual Formula",
        syllabusTopic: "Propositional Logic",
        question: "Let formula `F` use only `/\\, \\/, T, F` (`F = (p /\\ q) \\/ (~p /\\ F)`). What is the **dual** `F^*` obtained by swapping `/\\ <-> \\/` and `T <-> F`?",
        options: [
          "`(p \\/ q) /\\ (~p \\/ T)`",
          "`(p \\/ q) /\\ (p /\\ T)`",
          "`(~p /\\ ~q) \\/ (p /\\ T)`",
          "`(p /\\ q) \\/ (~p \\/ T)`"
        ],
        answer: 0,
        explanation: "Boolean duality replaces `/\\` with `\\/`, `\\/` with `/\\`, `T` with `F`, and `F` with `T` (keeping literals `p, ~p, q` unchanged), yielding `(p \\/ q) /\\ (~p \\/ T)`."
      },
      {
        id: "math-s26-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Counting Binary Strings Without Consecutive 1s",
        syllabusTopic: "Combinatorics — Recurrences",
        question: "How many binary strings of length `6` contain **NO two consecutive `1`s** (`\"11\"` never occurs as a substring)?",
        answer: 21,
        explanation: "`a_1 = 2` (`0, 1`), `a_2 = 3` (`00, 01, 10`), recurrence `a_n = a_{n-1} + a_{n-2}`: `a_3 = 5`, `a_4 = 8`, `a_5 = 13`, `a_6 = 21`."
      },
      {
        id: "math-s26-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Exponential Distribution Waiting Time Minimum",
        syllabusTopic: "Probability — Continuous Distributions",
        question: "If `X ~ Exp(lambda_1 = 2)` and `Y ~ Exp(lambda_2 = 3)` are independent exponential lifetimes, what distribution does `Z = min(X, Y)` follow?",
        options: [
          "`Exp(lambda = 5)`",
          "`Exp(lambda = 6)`",
          "`Exp(lambda = 1)`",
          "`Uniform(2, 3)`"
        ],
        answer: 0,
        explanation: "`P(min(X, Y) > t) = P(X > t) * P(Y > t) = e^(-2t) * e^(-3t) = e^(-(2+3)t) = e^(-5t)`, which is `Exponential(lambda_1 + lambda_2 = 5)`."
      },
      {
        id: "math-s26-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Independent Set Complete Multipartite",
        syllabusTopic: "Graph Theory — Coloring",
        question: "What is the **chromatic number** of a connected undirected graph with `7` vertices consisting of a `K_4` clique on `{1, 2, 3, 4}` attached via a bridge `(4, 5)` to a triangle `K_3` on `{5, 6, 7}`?",
        answer: 4,
        explanation: "`K_4` forces `4` colors, `K_3` needs `3` colors, and single edge `(4, 5)` only needs `color(5) != color(4)` so the colors of `K_4` can be reused on `K_3`. Chromatic number = `max(4, 3) = 4`."
      },
      {
        id: "math-s26-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Invertible Matrix Equivalences",
        syllabusTopic: "Linear Algebra",
        question: "For an `n x n` real matrix `A`, which conditions are **equivalent** to `A` being invertible?",
        options: [
          "`det(A) != 0`",
          "`rank(A) = n`",
          "The homogeneous system `A x = 0` has ONLY the trivial solution `x = 0`",
          "All diagonal entries of `A` are non-zero"
        ],
        answer: [0, 1, 2],
        explanation: "`det(A) != 0`, full rank `n`, and trivial nullspace `{0}` are all equivalent to invertibility. A permutation matrix `[[0, 1], [1, 0]]` has all-zero diagonal yet is invertible (`det = -1`)!"
      },
      {
        id: "math-s26-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Local Extrema Count",
        syllabusTopic: "Calculus — Maxima & Minima",
        question: "Compute the **absolute maximum value** of `f(x) = x^3 - 3*x^2 + 5` on the closed interval `[0, 3]`.",
        answer: 5,
        explanation: "`f'(x) = 3x^2 - 6x = 0 => x = 0, 2`. Evaluate endpoints and interior critical points: `f(0) = 5`, `f(2) = 8 - 12 + 5 = 1`, `f(3) = 27 - 27 + 5 = 5`. Absolute maximum is `5`."
      },
      {
        id: "math-s26-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Equivalence Class Count Fixed Relation",
        syllabusTopic: "Relations",
        question: "On integers `Z`, define relation `x ~ y` iff `x equiv y (mod 7)`. How many distinct **equivalence classes** partition `Z`?",
        options: [
          "`1`",
          "`6`",
          "`7`",
          "Infinitely many"
        ],
        answer: 2,
        explanation: "Every integer leaves a unique remainder in `{0, 1, 2, 3, 4, 5, 6}` modulo `7`, forming `7` disjoint equivalence classes."
      },
      {
        id: "math-s26-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Mode & Median Simple Array",
        syllabusTopic: "Statistics",
        question: "For sample observations `[2, 3, 4, 5, 7, 7, 7, 9, 10]`, compute `(Mean + Median + Mode)`.",
        answer: 20,
        explanation: "Sum = `54` across `9` values -> `Mean = 6`. Middle (`5`-th sorted) element -> `Median = 7`. Most frequent element (`3` times) -> `Mode = 7`. Sum = `6 + 7 + 7 = 20`."
      },
      {
        id: "math-s26-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Linear Combination",
        syllabusTopic: "Combinatorics & Recurrences",
        question: "How many ways can `10` identical balls be distributed into `4` distinct boxes so every box gets **at least `1` ball**?",
        options: [
          "`C(13, 3) = 286`",
          "`C(9, 3) = 84`",
          "`4^10`",
          "`C(10, 4) = 210`"
        ],
        answer: 1,
        explanation: "Positive integer solutions to `x1 + x2 + x3 + x4 = 10` equal `C(10 - 1, 4 - 1) = C(9, 3) = (9 * 8 * 7) / 6 = 84`."
      },
      {
        id: "math-s26-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Trace Sum of Squares",
        syllabusTopic: "Linear Algebra",
        question: "Let `A = [[3, 1], [2, 4]]`. What is the **product** of all eigenvalues of `A + 2*I`?",
        answer: 28,
        explanation: "`A + 2I = [[5, 1], [2, 6]]`, whose determinant (product of eigenvalues) is `5 * 6 - 1 * 2 = 30 - 2 = 28`."
      }
    ]
  },

  // =========================================================================
  // SET 27: Mixed All-Topics Engineering Mathematics Practice VII
  // =========================================================================
  {
    setIndex: 26,
    title: "Set 27: Mixed Engineering Math VII (Logic, Combinatorics, Graph Theory, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Horn/resolution clauses, total partial orders, pigeonhole remainders, Gram-Schmidt / basis, multivariable maxima, CDF medians & Covariance.",
    checklist: [
      "Propositional Horn/resolution inference & bijection counting",
      "Spanning trees, planar bounds & bipartite matching",
      "Eigenvalues, Calculus Taylor/Mean-Value & Joint/Conditional Probability",
    ],
    traps: [
      "The **median** `m` of a continuous distribution satisfies `CDF F(m) = 0.5` — for an asymmetric distribution like `Exponential(lambda)`, median `ln(2)/lambda` is strictly LESS than mean `1/lambda`!",
      "In `R^n`, ANY `n` linearly independent vectors form a **basis**, and ANY subset of `> n` vectors is guaranteed linearly dependent.",
    ],
    questions: [
      {
        id: "math-s27-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Satisfiability & Validity",
        syllabusTopic: "Propositional Logic",
        question: "Suppose compound formula `F` is a **contradiction** (unsatisfiable) and `G` is arbitrary. Which statement is ALWAYS true?",
        options: [
          "`F -> G` is a tautology",
          "`G -> F` is a tautology",
          "`F \\/ G` is a contradiction",
          "`F <-> ~F` is satisfiable"
        ],
        answer: 0,
        explanation: "Because `F` is always FALSE, `F -> G` (`False -> G`) evaluates to TRUE under every truth assignment, making `F -> G` a tautology."
      },
      {
        id: "math-s27-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Pigeonhole Modulo Remainder",
        syllabusTopic: "Combinatorics — Pigeonhole",
        question: "What is the **minimum number of integers** that must be selected arbitrarily from `Z` to guarantee that at least `2` chosen integers leave the SAME remainder when divided by `13`?",
        answer: 14,
        explanation: "There are `13` possible remainders `{0, 1, ..., 12}`. By the Pigeonhole Principle, picking `13 + 1 = 14` integers guarantees two share the same remainder mod `13`."
      },
      {
        id: "math-s27-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalues of Projection / Idempotent Matrix",
        syllabusTopic: "Linear Algebra — Eigenvalues",
        question: "A `5 x 5` matrix `P` is **idempotent** (`P^2 = P`) and has `rank(P) = 3`. What is `trace(P)`?",
        answer: 3,
        explanation: "Every eigenvalue of `P^2 = P` satisfies `lambda^2 = lambda => lambda in {0, 1}`. An idempotent matrix is always diagonalizable, so multiplicity of eigenvalue `1` equals `rank(P) = 3`, giving `trace(P) = 3 * 1 + 2 * 0 = 3`."
      },
      {
        id: "math-s27-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Tree Number of Leaves Lower Bound",
        syllabusTopic: "Graph Theory — Trees",
        question: "Every simple tree with `n >= 2` vertices MUST have:",
        options: [
          "At least `2` vertices of degree `1` (leaves)",
          "A Hamiltonian cycle",
          "At least `3` vertices of degree `1`",
          "Even total number of vertices"
        ],
        answer: 0,
        explanation: "Every longest path in a tree on `n >= 2` vertices has two distinct endpoints, neither of which can have another neighbor outside the path — proving at least `2` leaves (`P_n` attains equality `2`)."
      },
      {
        id: "math-s27-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Implicit / Logarithmic Limit",
        syllabusTopic: "Calculus — Limits",
        question: "Evaluate `lim_{x -> 0} ( (ln(1 + 5x)) / x )`.",
        answer: 5,
        explanation: "By L'Hopital's rule (`0/0` form): derivative of `ln(1 + 5x)` is `5 / (1 + 5x)`, evaluated at `x = 0` gives `5`."
      },
      {
        id: "math-s27-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Distribution Mean & Mode",
        syllabusTopic: "Probability — Discrete Distributions",
        question: "Let `X ~ Binomial(n = 10, p = 0.5)`. Which statements are **TRUE**?",
        options: [
          "`E[X] = 5`",
          "`Var(X) = 2.5`",
          "`P(X = 3) = P(X = 7)`",
          "`P(X >= 1) = (1/2)^10`"
        ],
        answer: [0, 1, 2],
        explanation: "`E[X] = np = 5`; `Var(X) = np(1-p) = 10(0.5)(0.5) = 2.5`; since `p = 0.5`, distribution is symmetric (`C(10,3) = C(10,7)`). Note `P(X >= 1) = 1 - P(X = 0) = 1 - (1/2)^10 != (1/2)^10`."
      },
      {
        id: "math-s27-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Functions Injection Bijection Finite Sets",
        syllabusTopic: "Functions",
        question: "Let `f: A -> B` where `|A| = 5` and `|B| = 4`. Which property holds for EVERY function `f` from `A` to `B`?",
        options: [
          "`f` can be one-to-one (injective)",
          "`f` CANNOT be one-to-one (`|A| > |B|`)",
          "`f` MUST be onto (surjective)",
          "`f` is always a bijection"
        ],
        answer: 1,
        explanation: "By Pigeonhole Principle, mapping `5` elements into `4` targets forces at least two elements to collide, so no injection exists (`|A| <= |B|` needed for injection)."
      },
      {
        id: "math-s27-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Determinant After Row Operations",
        syllabusTopic: "Linear Algebra — Determinants",
        question: "Let `A` be a `3 x 3` matrix with `det(A) = 5`. Matrix `B` is formed from `A` by: (1) swapping row 1 and row 3, (2) multiplying row 2 by `4`, and (3) adding `3 * (row 1)` into `row 3`. What is `det(B)`?",
        answer: -20,
        explanation: "Row swap flips sign (`-1`); multiplying one row by `4` scales det by `4`; adding a multiple of another row leaves det unchanged. Thus `det(B) = (-1) * 4 * 5 = -20`."
      },
      {
        id: "math-s27-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Planar Graph Dual Vertex-Face Correspondence",
        syllabusTopic: "Graph Theory — Planarity",
        question: "In any planar embedding of a connected planar graph `G` with `F` faces, the dual multigraph `G^*` has:",
        options: [
          "`F` vertices and `|E(G)|` edges",
          "`|V(G)|` vertices and `F` edges",
          "`F - 1` vertices and `|E(G)| - 1` edges",
          "Always fewer edges than `G`"
        ],
        answer: 0,
        explanation: "Every face of `G` becomes a vertex in `G^*` (`|V(G^*)| = F`), and every edge of `G` crosses one dual edge (`|E(G^*)| = |E(G)|`)."
      },
      {
        id: "math-s27-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · CDF Quartile / Median of Continuous Power PDF",
        syllabusTopic: "Probability — Continuous CDF",
        question: "Continuous random variable `X` has CDF `F(x) = x^2` on `[0, 1]` (`0` for `x < 0`, `1` for `x > 1`). If `m` is the median (`F(m) = 0.5`), compute `8 * m^2`.",
        answer: 4,
        explanation: "`F(m) = m^2 = 0.5 => m^2 = 1/2`. Therefore `8 * m^2 = 8 * 0.5 = 4`."
      },
      {
        id: "math-s27-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · First-Order Predicate Validity Skolem / Syllogism",
        syllabusTopic: "Predicate Logic",
        question: "Given premises `forall x (Cat(x) -> Mammal(x))` and `exists x (Black(x) /\\ Cat(x))`, which conclusion logically follows?",
        options: [
          "`forall x (Black(x) -> Mammal(x))`",
          "`exists x (Black(x) /\\ Mammal(x))`",
          "`forall x (Mammal(x) -> Cat(x))`",
          "`~exists x (Mammal(x) /\\ ~Black(x))`"
        ],
        answer: 1,
        explanation: "Existential instantiation yields a witness `c` with `Black(c) /\\ Cat(c)`. Universal instantiation gives `Cat(c) -> Mammal(c)`, so `Mammal(c)` holds, giving `exists x (Black(x) /\\ Mammal(x))`."
      },
      {
        id: "math-s27-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Exponential Substitution",
        syllabusTopic: "Calculus — Integration",
        question: "If `integral_0^1 ( 6 * x * e^(x^2) ) dx = a * (e - 1)`, what is the value of `a`?",
        answer: 3,
        explanation: "Substitute `u = x^2`, `du = 2x dx => 6x dx = 3 du`. Integral becomes `3 * integral_0^1 e^u du = 3 * (e - 1)`. Thus `a = 3`."
      },
      {
        id: "math-s27-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Coefficient Symmetry & Pascal",
        syllabusTopic: "Combinatorics",
        question: "Which identity is **Pascal's Identity**?",
        options: [
          "`C(n, k) = C(n - 1, k - 1) + C(n - 1, k)`",
          "`C(n, k) = C(n, n - k + 1)`",
          "`sum_{k=0}^n C(n, k)^2 = C(2n, 2)`",
          "`C(2n, n) = 2^n`"
        ],
        answer: 0,
        explanation: "Choosing `k` items from `n` either includes item `n` (`C(n-1, k-1)`) or excludes it (`C(n-1, k)`)."
      },
      {
        id: "math-s27-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Rank of Skew-Symmetric `3 x 3` Matrix",
        syllabusTopic: "Linear Algebra",
        question: "Every real **skew-symmetric** matrix (`A^T = -A`) of odd order `n x n` has determinant equal to what integer?",
        answer: 0,
        explanation: "`det(A) = det(A^T) = det(-A) = (-1)^n * det(A)`. When `n` is odd, `(-1)^n = -1`, giving `det(A) = -det(A) => det(A) = 0`."
      },
      {
        id: "math-s27-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Relation Properties Reflexive/Symmetric/Transitive",
        syllabusTopic: "Sets & Relations",
        question: "Let `R` be the strict inequality relation `<` on real numbers `R` (`(a, b) in R <=> a < b`). Which properties does `R` satisfy?",
        options: [
          "Irreflexive (`a < a` never holds)",
          "Antisymmetric (`(a < b /\\ b < a) -> a = b` holds vacuously!)",
          "Transitive (`a < b /\\ b < c => a < c`)",
          "Symmetric (`a < b => b < a`)"
        ],
        answer: [0, 1, 2],
        explanation: "Strict order `<` is irreflexive, asymmetric (hence vacuously antisymmetric!), and transitive. It is NOT symmetric."
      },
      {
        id: "math-s27-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Expectation Sum of Die Pair Difference",
        syllabusTopic: "Probability — Expectation",
        question: "Three independent fair dice `D1, D2, D3` (`1..6` each) are rolled. What is `2 * E[D1 + D2 + D3]`?",
        answer: 21,
        explanation: "`E[D_i] = (1+2+3+4+5+6)/6 = 3.5`. By linearity of expectation, `E[D1+D2+D3] = 3 * 3.5 = 10.5`, so `2 * 10.5 = 21`."
      },
      {
        id: "math-s27-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Euler's Graph Theorem Connectivity",
        syllabusTopic: "Graph Theory",
        question: "If a simple graph `G` has `10` vertices and `3` connected components, what is the **maximum possible number of edges** in `G`?",
        options: [
          "`28`",
          "`36`",
          "`45`",
          "`21`"
        ],
        answer: 0,
        explanation: "Maximum edges with `n` vertices and `k` components occurs when `(k - 1)` components are isolated vertices (`size 1`) and `1` component is `K_{n - k + 1}`. For `n = 10, k = 3`: `C(8, 2) = 8 * 7 / 2 = 28` edges."
      },
      {
        id: "math-s27-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Mixed Partial Derivative Symmetry (Clairaut)",
        syllabusTopic: "Calculus — Multivariable",
        question: "Let `f(x, y) = 4 * x^2 * y^3 + 7 * x - 2 * y`. Compute `(partial^2 f) / (partial x partial y)` at point `(1, 1)`.",
        answer: 24,
        explanation: "`df/dy = 12 * x^2 * y^2 - 2`. Differentiating with respect to `x`: `d/dx (12 x^2 y^2 - 2) = 24 * x * y^2`. Evaluated at `(1, 1)` gives `24`."
      },
      {
        id: "math-s27-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Vector Space Basis Dimension Check",
        syllabusTopic: "Linear Algebra",
        question: "What is the dimension of the vector space `P_3(R)` of all real polynomials of degree **at most `3`** (`a_0 + a_1 x + a_2 x^2 + a_3 x^3`)?",
        options: [
          "`3`",
          "`4`",
          "`2`",
          "Infinite"
        ],
        answer: 1,
        explanation: "The standard monomial basis is `{1, x, x^2, x^3}`, which has `4` linearly independent basis vectors -> `dim(P_3(R)) = 4`."
      },
      {
        id: "math-s27-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Counting Ordered Tuples GCD / Dice",
        syllabusTopic: "Probability — Conditional Probability",
        question: "Two fair dice are thrown. Given that the **sum is `8`**, let `p` be the probability that at least one die shows `4` (`P(at least one 4 | sum = 8)`). Express `p` as `1 / k`. Enter `k`.",
        answer: 5,
        explanation: "Sample space `sum = 8` has `5` equiprobable pairs: `(2,6), (3,5), (4,4), (5,3), (6,2)`. Only `(4, 4)` contains a `4`, so `p = 1 / 5` (`k = 5`)."
      }
    ]
  },

  // =========================================================================
  // SET 28: Mixed All-Topics Engineering Mathematics Practice VIII
  // =========================================================================
  {
    setIndex: 27,
    title: "Set 28: Mixed Engineering Math VIII (Logic, Posets, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Modus Ponens/Fallacies, Total number of binary relations, Chromatic number of bipartite/odd cycles, Cayley-Hamilton `A^(-1)`, Improper integrals & Joint Poisson.",
    checklist: [
      "Tautologies, Boolean algebra & Relation property counting",
      "Permutations with constraints, Chromatic numbers & Graph complements",
      "Linear Algebra eigenvalues/nullity, Calculus improper integrals & Joint Poisson",
    ],
    traps: [
      "Sum of two independent Poisson RVs `X ~ Pois(lambda_1)` and `Y ~ Pois(lambda_2)` is `Pois(lambda_1 + lambda_2)`, whereas **`X - Y` is NOT Poisson** (can take negative integer values!).",
      "A relation can be BOTH **symmetric AND antisymmetric** simultaneously (for example, the equality relation `I = {(x, x) : x in A}` or the empty relation!).",
    ],
    questions: [
      {
        id: "math-s28-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Symmetric AND Antisymmetric Relations",
        syllabusTopic: "Sets & Relations",
        question: "How many binary relations on set `A = {1, 2, 3, 4}` are **BOTH symmetric AND antisymmetric**?",
        options: [
          "`1`",
          "`16` (`2^4`)",
          "`64`",
          "`0`"
        ],
        answer: 1,
        explanation: "A relation `R` is both symmetric and antisymmetric iff whenever `(a, b) in R`, symmetry gives `(b, a) in R` and antisymmetry forces `a = b` — so `R` can ONLY contain diagonal pairs `subseteq {(1,1), (2,2), (3,3), (4,4)}`. Number of subsets = `2^4 = 16`."
      },
      {
        id: "math-s28-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Independent Poisson Sum Probability",
        syllabusTopic: "Probability — Poisson",
        question: "Let `X ~ Poisson(2)` and `Y ~ Poisson(3)` be independent. If `P(X + Y = 0) = e^(-k)`, what is `k`?",
        answer: 5,
        explanation: "`X + Y ~ Poisson(2 + 3 = 5)`. Thus `P(X + Y = 0) = e^(-5) * 5^0 / 0! = e^(-5)`, so `k = 5`."
      },
      {
        id: "math-s28-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Sum of Eigenvalues vs Product Matrix",
        syllabusTopic: "Linear Algebra",
        question: "Let `M = [[2, 1, 0], [0, 3, 4], [0, 0, 5]]`. What is `det(M^2)`?",
        answer: 900,
        explanation: "`M` is upper triangular, so `det(M) = 2 * 3 * 5 = 30`. Thus `det(M^2) = (det M)^2 = 30^2 = 900`."
      },
      {
        id: "math-s28-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Logic Resolution Step",
        syllabusTopic: "Propositional Logic",
        question: "Applying the **Resolution Rule** to clauses `(p \\/ q)` and `(~q \\/ r)` yields which resolvent clause?",
        options: [
          "`p /\\ r`",
          "`p \\/ r`",
          "`~p \\/ ~r`",
          "`q \\/ ~q`"
        ],
        answer: 1,
        explanation: "Resolving complementary literals `q` and `~q` in `(p \\/ q) /\\ (~q \\/ r)` derives the disjunctive resolvent `(p \\/ r)`."
      },
      {
        id: "math-s28-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Improper Definite Integral Convergence",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate the improper integral `I = integral_0^inf ( 6 * e^(-2x) ) dx`.",
        answer: 3,
        explanation: "`integral_0^inf 6 e^(-2x) dx = [-3 * e^(-2x)]_0^inf = 0 - (-3) = 3`."
      },
      {
        id: "math-s28-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Complement & Self-Complementary Bounds",
        syllabusTopic: "Graph Theory",
        question: "If `G` is a **self-complementary** simple graph on `n` vertices (isomorphic to its complement `G_bar`), which statements MUST hold?",
        options: [
          "`|E(G)| = n(n - 1) / 4`",
          "`n` MUST satisfy `n equiv 0 (mod 4)` or `n equiv 1 (mod 4)`",
          "Every self-complementary graph is disconnected",
          "For `n = 4`, `P_4` (4-vertex path) is self-complementary"
        ],
        answer: [0, 1, 3],
        explanation: "`|E(G)| + |E(G_bar)| = n(n-1)/2` and `|E(G)| = |E(G_bar)|` require `4 | n(n-1)`, forcing `n mod 4 in {0, 1}`. `P_4` is isomorphic to `P_4_bar` (and connected!)."
      },
      {
        id: "math-s28-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous Random Variable Variance Shift",
        syllabusTopic: "Probability — Moments",
        question: "If `X` is a random variable with `E[X] = 0` and `E[X^2] = 9`, what is the standard deviation of `Y = 4*X - 5`?",
        options: [
          "`7`",
          "`12`",
          "`31`",
          "`36`"
        ],
        answer: 1,
        explanation: "`Var(X) = E[X^2] - (E[X])^2 = 9 - 0 = 9 => sigma_X = 3`. `sigma_{4X - 5} = |4| * sigma_X = 4 * 3 = 12`."
      },
      {
        id: "math-s28-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinations With Adjacent Forbidden",
        syllabusTopic: "Combinatorics",
        question: "In a row of `8` chairs labeled `1..8`, in how many ways can `3` identical people sit so that **NO two people sit on adjacent chairs**?",
        answer: 20,
        explanation: "With `3` seated people and `8 - 3 = 5` empty chairs, create `5 + 1 = 6` gaps between/around the `5` empty chairs and choose `3` gaps: `C(6, 3) = (6 * 5 * 4) / 6 = 20`."
      },
      {
        id: "math-s28-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Rank of Matrix Transpose Product",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `4 x 2` matrix of rank `2`. What is `det(A^T * A)` relative to `0`?",
        options: [
          "Always equal to `0`",
          "Always **strictly positive (`> 0`)**",
          "Always negative",
          "`A^T * A` is a `4 x 4` singular matrix"
        ],
        answer: 1,
        explanation: "`A^T * A` is `2 x 2`, symmetric positive-semidefinite, and since `rank(A^T A) = rank(A) = 2` (full rank!), all `2` eigenvalues are strictly positive (`> 0`), so `det(A^T A) > 0`."
      },
      {
        id: "math-s28-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Partial Derivative Gradient Norm",
        syllabusTopic: "Calculus — Gradients",
        question: "Let `f(x, y, z) = 3*x^2 - 4*y + z^3`. Compute the squared Euclidean norm `||grad f||^2` of the gradient vector at `(1, 5, 2)`.",
        answer: 196,
        explanation: "`grad f = (6x, -4, 3z^2)`. At `(1, 5, 2)`: `grad f = (6, -4, 12)`. Squared norm = `6^2 + (-4)^2 + 12^2 = 36 + 16 + 144 = 196`."
      },
      {
        id: "math-s28-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Function Inverse Existence",
        syllabusTopic: "Functions",
        question: "Let `f: R -> R` be defined by `f(x) = x^3 + 1`. Which statement holds?",
        options: [
          "`f` is injective but NOT surjective",
          "`f` is surjective but NOT injective",
          "`f` is bijective and has inverse `f^(-1)(y) = (y - 1)^(1/3)`",
          "`f` is neither injective nor surjective"
        ],
        answer: 2,
        explanation: "`f'(x) = 3x^2 >= 0` (strictly increasing on `R`) with range `(-inf, +inf)`, making `f` both 1-1 and onto (bijective)."
      },
      {
        id: "math-s28-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Probability Exact Expectation",
        syllabusTopic: "Probability — Binomial",
        question: "A biased coin with `P(Heads) = 0.7` is tossed `200` times independently. What is the **variance** of the number of Heads obtained?",
        answer: 42,
        explanation: "`Var(X) = n * p * (1 - p) = 200 * 0.7 * 0.3 = 200 * 0.21 = 42`."
      },
      {
        id: "math-s28-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Connectivity Handshake Odd Cycle",
        syllabusTopic: "Graph Theory",
        question: "What is the **minimum number of edges** required in a simple graph with `10` vertices to **guarantee** it is connected regardless of how edges are placed?",
        options: [
          "`9`",
          "`10`",
          "`37` (`C(9, 2) + 1`)",
          "`45`"
        ],
        answer: 2,
        explanation: "A disconnected graph on `10` vertices can have at most `C(9, 2) = 36` edges (`K_9` plus `1` isolated vertex). Adding `1` more edge (`36 + 1 = 37`) guarantees connectivity."
      },
      {
        id: "math-s28-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · System of Linear Equations Consistency",
        syllabusTopic: "Linear Algebra",
        question: "For what real value of `c` does the linear system `2x + 3y = 5` and `4x + 6y = c` have **infinitely many solutions**?",
        answer: 10,
        explanation: "Equation 2 is `2 * (Equation 1)`, so consistency requires `c = 2 * 5 = 10` (making `rank(A) = rank([A|b]) = 1 < 2`)."
      },
      {
        id: "math-s28-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Functions & Combinatorics",
        syllabusTopic: "Combinatorics",
        question: "Which ordinary generating function pairs `(sequence, OGF)` are **TRUE**?",
        options: [
          "`a_n = 1` for all `n >= 0` `<->` `1 / (1 - x)`",
          "`a_n = n + 1` for all `n >= 0` `<->` `1 / (1 - x)^2`",
          "`a_n = C(k, n)` `<->` `(1 + x)^k`",
          "`a_n = 1 / n!` `<->` `1 / (1 - x)`"
        ],
        answer: [0, 1, 2],
        explanation: "`1/(1-x) = sum x^n`, its derivative `(1-x)^(-2) = sum (n+1)x^n`, and `(1+x)^k = sum C(k,n)x^n`. Meanwhile `sum x^n / n! = e^x` (exponential GF of `1`), NOT `1/(1-x)`."
      },
      {
        id: "math-s28-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Second Derivative Concavity Maximum",
        syllabusTopic: "Calculus — Optimization",
        question: "A rectangle has perimeter `40` meters (`2x + 2y = 40`). What is the **maximum possible area** (in `m^2`) of this rectangle?",
        answer: 100,
        explanation: "`y = 20 - x`, `Area(x) = x(20 - x) = 20x - x^2`. Setting `Area'(x) = 20 - 2x = 0 => x = 10, y = 10`. Max area = `10 * 10 = 100`."
      },
      {
        id: "math-s28-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Sample Variance Scaling & Shift",
        syllabusTopic: "Statistics",
        question: "If a constant `+15` is added to every element of a list of numbers, which statistic **DOES NOT CHANGE**?",
        options: [
          "Sample Mean",
          "Sample Median",
          "Sample Mode",
          "Sample Variance"
        ],
        answer: 3,
        explanation: "Adding `+15` shifts Mean, Median, and Mode by `+15`, while deviations `(x_i - x_bar)` remain invariant — so Variance and Standard Deviation remain unchanged."
      },
      {
        id: "math-s28-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Logic Satisfying Assignments Count",
        syllabusTopic: "Propositional Logic",
        question: "How many truth assignments over variables `(p, q, r, s)` satisfy the formula `(p /\\ q) -> (r \\/ s)`?",
        answer: 15,
        explanation: "`(p /\\ q) -> (r \\/ s)` is FALSE iff `(p = T, q = T, r = F, s = F)` (`1` out of `16` assignments). Remaining `16 - 1 = 15` truth assignments satisfy the formula."
      },
      {
        id: "math-s28-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Chebyshev Inequality Probability Tail",
        syllabusTopic: "Probability — Inequalities",
        question: "For any random variable `X` with finite mean `mu` and standard deviation `sigma > 0`, Chebyshev's inequality guarantees `P(|X - mu| >= 3 * sigma) <=`:",
        options: [
          "`1 / 3`",
          "`1 / 9`",
          "`8 / 9`",
          "`1 / 27`"
        ],
        answer: 1,
        explanation: "Chebyshev's inequality: `P(|X - mu| >= k * sigma) <= 1 / k^2`. With `k = 3`, upper bound is `1 / 3^2 = 1 / 9`."
      },
      {
        id: "math-s28-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Lattice Poset Linear Extensions Count",
        syllabusTopic: "Posets",
        question: "Consider the poset `(D_6, |)` on `{1, 2, 3, 6}` ordered by divisibility. How many distinct **linear extensions** (valid topological orderings respecting divisibility) exist?",
        answer: 2,
        explanation: "`1` must come first, `6` must come last, and incomparable elements `{2, 3}` can appear in either order (`[1, 2, 3, 6]` or `[1, 3, 2, 6]`), giving `2` linear extensions."
      }
    ]
  },

  // =========================================================================
  // SET 29: Mixed All-Topics Engineering Mathematics Practice IX
  // =========================================================================
  {
    setIndex: 28,
    title: "Set 29: Mixed Engineering Math IX (Logic, Combinatorics, Graphs, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Predicate Logic equivalence, Graph Vertex-Edge invariants, Symmetric Positive Definite matrices, L'Hopital/Taylor, Conditional Expectation & Bayes.",
    checklist: [
      "Predicate logic negations, Partition numbers & Handshaking invariants",
      "SPD / Orthogonal matrices, Nullspace & Characteristic polynomials",
      "Integration by parts, Continuity jumps & Joint/Conditional Probability",
    ],
    traps: [
      "Continuous conditional expectation / joint density: `f(x, y)` integrates to `1` over its support, and `X, Y` are independent iff `f(x, y) = f_X(x) * f_Y(y)` AND the support is a Cartesian **rectangle**!",
      "If `A x = b` is **consistent** and has a unique solution, then `rank(A) = rank([A|b]) = n` (number of unknowns).",
    ],
    questions: [
      {
        id: "math-s29-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Predicate Logic Equivalent Implication",
        syllabusTopic: "Predicate Logic",
        question: "Which formula is logically equivalent to `(forall x P(x)) -> Q` (where `x` does NOT occur free in `Q`)?",
        options: [
          "`forall x (P(x) -> Q)`",
          "`exists x (P(x) -> Q)`",
          "`forall x (~P(x) /\\ Q)`",
          "`exists x (P(x) /\\ ~Q)`"
        ],
        answer: 1,
        explanation: "`(forall x P(x)) -> Q` = `~(forall x P(x)) \\/ Q` = `(exists x ~P(x)) \\/ Q` = `exists x (~P(x) \\/ Q)` = `exists x (P(x) -> Q)`."
      },
      {
        id: "math-s29-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Inclusion-Exclusion Surjective / Derangement",
        syllabusTopic: "Combinatorics",
        question: "Four letters `{L1, L2, L3, L4}` are placed randomly into `4` addressed envelopes `{E1, E2, E3, E4}`, one per envelope. How many ways put **EXACTLY `1` letter in its correct envelope**?",
        answer: 8,
        explanation: "Choose which `1` letter matches (`C(4, 1) = 4`), then derange the remaining `3` letters (`D_3 = 2`). Total = `4 * 2 = 8`."
      },
      {
        id: "math-s29-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalues of `(A + I)^2`",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` matrix with eigenvalues `1, -2, 4`. What is `trace((A + I)^2)`?",
        answer: 30,
        explanation: "Eigenvalues of `A + I` are `2, -1, 5`, so eigenvalues of `(A + I)^2` are `2^2 = 4`, `(-1)^2 = 1`, `5^2 = 25`. `trace((A + I)^2) = 4 + 1 + 25 = 30`."
      },
      {
        id: "math-s29-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Planar Graph Kuratowski `K_5` and `K_{3,3}`",
        syllabusTopic: "Graph Theory — Planarity",
        question: "By **Kuratowski's Theorem**, a finite graph `G` is non-planar if and only if `G` contains a subgraph that is a subdivision of:",
        options: [
          "`K_4` or `K_{2,3}`",
          "`K_5` or `K_{3,3}`",
          "`C_5` or `K_{2,2}`",
          "`W_4` or `Q_3`"
        ],
        answer: 1,
        explanation: "Kuratowski's Theorem characterizes non-planarity via subdivisions of the two minimal non-planar graphs `K_5` and `K_{3,3}`."
      },
      {
        id: "math-s29-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuity Piecewise Parameter Solve",
        syllabusTopic: "Calculus — Continuity",
        question: "Suppose `f(x) = (x^2 - 9) / (x - 3)` for `x != 3`, and `f(3) = k`. For what value of `k` is `f(x)` continuous at `x = 3`?",
        answer: 6,
        explanation: "`lim_{x -> 3} (x - 3)(x + 3) / (x - 3) = lim_{x -> 3} (x + 3) = 6`. Continuity at `3` requires `f(3) = k = 6`."
      },
      {
        id: "math-s29-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Positive Definite Symmetric Matrices",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a real symmetric **positive definite** (`x^T A x > 0` for all `x != 0`) `n x n` matrix. Which statements MUST hold?",
        options: [
          "All eigenvalues of `A` are strictly positive (`> 0`)",
          "Every leading principal minor (determinant of top-left `k x k` submatrices) is strictly positive",
          "`A` is guaranteed invertible",
          "`det(A)` can equal `0`"
        ],
        answer: [0, 1, 2],
        explanation: "Sylvester's criterion and spectral characterization prove positive definite <=> all eigenvalues `> 0` <=> all leading principal minors `> 0` => `det(A) > 0` (invertible)."
      },
      {
        id: "math-s29-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Normal Linear Combination Distribution",
        syllabusTopic: "Probability — Continuous Distributions",
        question: "If `X ~ N(mu = 10, sigma^2 = 9)` and `Y ~ N(mu = 5, sigma^2 = 16)` are independent Normal RVs, what is the distribution of `Z = X - Y`?",
        options: [
          "`N(5, variance = 25)`",
          "`N(5, variance = 7)`",
          "`N(5, variance = 5)`",
          "`N(15, variance = 25)`"
        ],
        answer: 0,
        explanation: "Linear combination of independent Normals is Normal with `E[X - Y] = 10 - 5 = 5` and `Var(X - Y) = Var(X) + (-1)^2 Var(Y) = 9 + 16 = 25` (so `sigma = 5`, variance `25`)."
      },
      {
        id: "math-s29-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Counting Integer Compositions",
        syllabusTopic: "Combinatorics",
        question: "In how many ways can `8` identical chocolates be given to `3` children so that child 1 receives at least `2`, child 2 at least `1`, and child 3 at least `0`?",
        answer: 21,
        explanation: "After pre-allocating `2 + 1 + 0 = 3` chocolates, `5` remain for `3` children (`>= 0` each): `C(5 + 3 - 1, 3 - 1) = C(7, 2) = 21`."
      },
      {
        id: "math-s29-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Transitive & Antisymmetric Relation Count",
        syllabusTopic: "Relations",
        question: "Let `R` be a partial order on a non-empty finite set `A`. By definition, `R` MUST satisfy which three properties?",
        options: [
          "Reflexive, Symmetric, Transitive",
          "Reflexive, Antisymmetric, Transitive",
          "Irreflexive, Symmetric, Transitive",
          "Reflexive, Asymmetric, Connected"
        ],
        answer: 1,
        explanation: "A partial order (poset relation) is Reflexive (`a R a`), Antisymmetric (`a R b /\\ b R a => a = b`), and Transitive (`a R b /\\ b R c => a R c`)."
      },
      {
        id: "math-s29-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Joint Uniform Support Triangle Probability",
        syllabusTopic: "Probability — Continuous Joint PDF",
        question: "Let `(X, Y)` be uniformly distributed over the square `[0, 2] x [0, 2]` (area `4`). What is `8 * P(X + Y <= 2)`?",
        answer: 4,
        explanation: "Region `{(x, y) in [0, 2]^2 : x + y <= 2}` is the right triangle with legs `2` and `2`, having area `(1/2) * 2 * 2 = 2`. Probability = `2 / 4 = 0.5`, so `8 * 0.5 = 4`."
      },
      {
        id: "math-s29-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Taylor Series `cos(x)`",
        syllabusTopic: "Calculus — Series",
        question: "Evaluate `lim_{x -> 0} ( (1 - cos(x) - (x^2 / 2)) / x^4 )`.",
        answer: 2,
        options: [
          "`1 / 24`",
          "`-1 / 12`",
          "`-1 / 24`",
          "`0`"
        ],
        explanation: "`cos(x) = 1 - x^2/2 + x^4/24 - ...`. Thus `1 - cos(x) - x^2/2 = -x^4/24 + O(x^6)`. Dividing by `x^4` yields `-1 / 24`."
      },
      {
        id: "math-s29-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Chromatic Edge-Number Check",
        syllabusTopic: "Graph Theory — Coloring",
        question: "Every planar graph is `4`-colorable, and triangle-free planar graphs are `3`-colorable. What is the **chromatic number** of complete graph `K_5`?",
        answer: 5,
        explanation: "In `K_n`, every pair of vertices is adjacent, requiring `n` distinct colors (`chi(K_5) = 5`)."
      },
      {
        id: "math-s29-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · LU Decomposition Criterion",
        syllabusTopic: "Linear Algebra",
        question: "A square matrix `A` admits an `LU` decomposition **without row permutations (`P = I`)** whenever:",
        options: [
          "All diagonal entries of `A` are `0`",
          "All leading principal minors of `A` are **non-zero**",
          "`A` has rank `1`",
          "`det(A) = 0`"
        ],
        answer: 1,
        explanation: "Gaussian elimination avoids zero pivots (needing row swaps) iff every `k x k` leading principal submatrix has non-zero determinant."
      },
      {
        id: "math-s29-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Dice Urn Exact Numerator",
        syllabusTopic: "Probability",
        question: "Urn 1 has `2` White, `3` Black balls. Urn 2 has `4` White, `1` Black ball. A fair die is rolled: if `{1, 2}` appears, draw from Urn 1; otherwise (`{3,4,5,6}`), draw from Urn 2. Express `P(Ball is White)` as `k / 15`. Enter `k`.",
        answer: 10,
        explanation: "`P(Urn 1) = 1/3`, `P(Urn 2) = 2/3`. `P(W) = (1/3)*(2/5) + (2/3)*(4/5) = (2 + 8) / 15 = 10 / 15`. Thus `k = 10`."
      },
      {
        id: "math-s29-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Limits & Differentiability Properties",
        syllabusTopic: "Calculus",
        question: "Let `f: R -> R` be a real function. Which implications are ALWAYS **TRUE**?",
        options: [
          "If `f` is differentiable at `c`, then `f` is continuous at `c`",
          "If `f` is continuous at `c`, then `f` is differentiable at `c`",
          "If `f` is continuous on closed `[a, b]`, then `f` attains both a global maximum and minimum on `[a, b]` (Extreme Value Theorem)",
          "If `f'(c) = 0`, then `c` MUST be either a local maximum or local minimum"
        ],
        answer: [0, 2],
        explanation: "Differentiability implies continuity (converse fails e.g. `|x|`), and Extreme Value Theorem guarantees min/max on compact `[a, b]`. However `f'(c) = 0` can be a horizontal inflection point like `x^3` at `x = 0`."
      },
      {
        id: "math-s29-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Handshake Hypercube `Q_4` Edges",
        syllabusTopic: "Graph Theory",
        question: "The `4`-dimensional hypercube graph `Q_4` has `16` vertices (`4`-bit strings), each adjacent to vertices differing in `1` bit. How many **edges** does `Q_4` have?",
        answer: 32,
        explanation: "Every vertex has degree `4` in `Q_4`. By Handshaking Lemma, `|E| = (16 * 4) / 2 = 32`."
      },
      {
        id: "math-s29-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Logic Functional Completeness",
        syllabusTopic: "Propositional Logic",
        question: "Which set of logical connectives is **NOT functionally complete** (cannot express all Boolean functions)?",
        options: [
          "`{NAND}` alone",
          "`{NOR}` alone",
          "`{->, FALSE}`",
          "`{/\\, \\/}` (conjunction and disjunction ONLY, no negation)"
        ],
        answer: 3,
        explanation: "`{/\\, \\/}` is monotone: if all inputs are TRUE (`1`), output is always `1`, so it can never compute negation `~p`! `{NAND}`, `{NOR}`, and `{->, F}` (`~p = p -> F`) are all functionally complete."
      },
      {
        id: "math-s29-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Rank Plus Nullity",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `4 x 4` matrix with characteristic polynomial `(lambda - 2)^2 * (lambda - 5) * lambda`. What is the value of `trace(A) + det(A)`?",
        answer: 9,
        explanation: "Eigenvalues with multiplicity are `2, 2, 5, 0`. `trace(A) = 2 + 2 + 5 + 0 = 9`, and `det(A) = 2 * 2 * 5 * 0 = 0`. Sum = `9`."
      },
      {
        id: "math-s29-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Approximation Symmetry",
        syllabusTopic: "Combinatorics",
        question: "For positive integer `n`, the sum of squares of binomial coefficients `sum_{k=0}^n C(n, k)^2` equals:",
        options: [
          "`C(2n, n)`",
          "`2^(2n)`",
          "`C(n, 2)^2`",
          "`2^n * n`"
        ],
        answer: 0,
        explanation: "By Vandermonde's identity (`sum_{k=0}^n C(n, k) * C(n, n - k)`), picking `n` elements from two groups of size `n` yields `C(2n, n)`."
      },
      {
        id: "math-s29-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Linear Odd/Even Split",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `integral_1^e ( 4 / x ) dx`.",
        answer: 4,
        explanation: "`[4 * ln(x)]_1^e = 4 * (ln e - ln 1) = 4 * (1 - 0) = 4`."
      }
    ]
  },

  // =========================================================================
  // SET 30: Mixed All-Topics Engineering Mathematics Practice X
  // =========================================================================
  {
    setIndex: 29,
    title: "Set 30: Mixed Engineering Math X (Logic, Combinatorics, Graphs, Matrices, Calculus, Probability)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF/tautology rules, Generating Functions/recurrences, Euler-Hamiltonian tradeoffs, Linear Dependence, Integration by Parts, Binomial/Normal & Covariance.",
    checklist: [
      "Logic equivalence/inference & Cardinality/Bijection proofs",
      "Matrix rank, eigenvector orthogonality & Cayley-Hamilton",
      "Integrals, partial extrema & Discrete/Continuous Probability",
    ],
    traps: [
      "By **Lagrange's Theorem**, if `G` is a connected simple graph and `|V| = n` has `delta(G) >= n / 2` (Dirac's condition, `n >= 3`), `G` is guaranteed **Hamiltonian**!",
      "In Linear Algebra, two matrices `A` and `B` that are **similar (`B = P^(-1) A P`)** share the EXACT same eigenvalues, trace, determinant, characteristic polynomial, and rank.",
    ],
    questions: [
      {
        id: "math-s30-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Dirac's Theorem Sufficient Condition",
        syllabusTopic: "Graph Theory — Hamiltonian",
        question: "According to **Dirac's Theorem**, a simple undirected graph `G` with `n >= 3` vertices is guaranteed to contain a **Hamiltonian cycle** if every vertex `v` has degree:",
        options: [
          "`deg(v) >= 2`",
          "`deg(v) >= n / 2`",
          "`deg(v) >= log2(n)`",
          "Even degree (`deg(v) mod 2 == 0`)"
        ],
        answer: 1,
        explanation: "Dirac's theorem guarantees a Hamiltonian cycle whenever `n >= 3` and minimum degree `delta(G) >= n / 2`. (Even degrees guarantee Eulerian, not Hamiltonian!)."
      },
      {
        id: "math-s30-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Derangement + Permutation Count",
        syllabusTopic: "Combinatorics",
        question: "How many integers between `1` and `100` (inclusive) are divisible by **`3` OR `5` (or both)**?",
        answer: 47,
        explanation: "`floor(100/3) + floor(100/5) - floor(100/15) = 33 + 20 - 6 = 47`."
      },
      {
        id: "math-s30-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Similar Matrices Invariant",
        syllabusTopic: "Linear Algebra",
        question: "Matrix `B = P^(-1) A P` is similar to `A = [[4, 2], [1, 5]]`. What is `trace(B) + det(B)`?",
        answer: 27,
        explanation: "Similarity preserves trace and determinant! `trace(B) = trace(A) = 4 + 5 = 9`; `det(B) = det(A) = 4*5 - 2*1 = 18`. Sum = `9 + 18 = 27`."
      },
      {
        id: "math-s30-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Logical Equivalence Conditionals",
        syllabusTopic: "Propositional Logic",
        question: "Which proposition is logically equivalent to `(p /\\ q) -> r` (Exportation Law)?",
        options: [
          "`p -> (q -> r)`",
          "`(p -> r) /\\ (q -> r)`",
          "`(p \\/ q) -> r`",
          "`p /\\ (q -> r)`"
        ],
        answer: 0,
        explanation: "`(p /\\ q) -> r` = `~(p /\\ q) \\/ r` = `~p \\/ (~q \\/ r)` = `p -> (q -> r)`."
      },
      {
        id: "math-s30-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Integration by Parts Definite Value",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate the definite integral `I = integral_0^1 ( 6 * x * (1 - x) ) dx`.",
        answer: 1,
        explanation: "`integral_0^1 6(x - x^2) dx = 6 * [x^2/2 - x^3/3]_0^1 = 6 * (1/2 - 1/3) = 6 * (1/6) = 1` (`Beta(2, 2) = 1/6`)."
      },
      {
        id: "math-s30-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Discrete & Continuous Random Variable Properties",
        syllabusTopic: "Probability",
        question: "Let `F(x) = P(X <= x)` be the cumulative distribution function (CDF) of ANY real random variable `X`. Which properties MUST hold?",
        options: [
          "`F(x)` is monotonically non-decreasing",
          "`lim_{x -> -inf} F(x) = 0` and `lim_{x -> +inf} F(x) = 1`",
          "`F(x)` is ALWAYS continuous everywhere (even for discrete RVs)",
          "`0 <= F(x) <= 1` for all `x in R`"
        ],
        answer: [0, 1, 3],
        explanation: "Every CDF is bounded in `[0, 1]`, non-decreasing, right-continuous, with limits `0` at `-inf` and `1` at `+inf`. Discrete CDFs are step functions (discontinuous at mass points!), NOT continuous everywhere."
      },
      {
        id: "math-s30-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Poset & Lattice Hasse Chains/Antichains",
        syllabusTopic: "Posets & Lattices",
        question: "In the power-set poset `(P({1, 2, 3, 4}), subseteq)`, what is the size of the **longest chain** (set of mutually comparable subsets)?",
        options: [
          "`4`",
          "`5`",
          "`6`",
          "`16`"
        ],
        answer: 1,
        explanation: "A longest chain starts from `{}` (size 0) up to `{1,2,3,4}` (size 4), adding 1 element at a time: `{} subset {1} subset {1,2} subset {1,2,3} subset {1,2,3,4}` -> `5` elements."
      },
      {
        id: "math-s30-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Prior Update Probability",
        syllabusTopic: "Probability — Bayes' Theorem",
        question: "Machine A produces `60%` of bolts (`2%` defective) and Machine B produces `40%` (`5%` defective). A randomly chosen bolt is **defective**. Express `P(made by B | defective)` as a fraction `p / q` (`gcd(p, q) = 1`). Compute `p + q`.",
        answer: 13,
        explanation: "`P(D and A) = 0.60 * 0.02 = 0.012`; `P(D and B) = 0.40 * 0.05 = 0.020`. Total `P(D) = 0.032`. Thus `P(B | D) = 20 / 32 = 5 / 8`, giving `p + q = 5 + 8 = 13`."
      },
      {
        id: "math-s30-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Linear Independence Determinant Check",
        syllabusTopic: "Linear Algebra",
        question: "Three vectors `v1 = (1, 0, 2)`, `v2 = (0, 1, 1)`, `v3 = (2, 3, 7)` in `R^3` are linearly dependent iff their `3 x 3` determinant is `0`. Are `(v1, v2, v3)` linearly independent?",
        options: [
          "Yes, determinant is `1` (non-zero)",
          "No, `v3 = 2*v1 + 3*v2` (linearly dependent!)",
          "Yes, determinant is `7`",
          "Cannot be determined without normalizing"
        ],
        answer: 1,
        explanation: "Compute `2 * v1 + 3 * v2 = 2(1, 0, 2) + 3(0, 1, 1) = (2, 3, 4 + 3) = (2, 3, 7) = v3`! Hence `v1, v2, v3` are linearly dependent."
      },
      {
        id: "math-s30-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Euler's Totient & Coprime Count",
        syllabusTopic: "Combinatorics / Number Theory",
        question: "How many integers `k` in `{1, 2, ..., 36}` are **coprime (`gcd(k, 36) = 1`)** to `36`?",
        answer: 12,
        explanation: "`36 = 2^2 * 3^2`, so `phi(36) = 36 * (1 - 1/2) * (1 - 1/3) = 36 * (1/2) * (2/3) = 12`."
      },
      {
        id: "math-s30-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Differential / Taylor Maxima Inflection",
        syllabusTopic: "Calculus — Extrema",
        question: "Consider `f(x) = x^4` at `x = 0`. Notice `f'(0) = 0` AND `f''(0) = 0`, while the first non-zero derivative is `f^(4)(0) = 24 > 0`. Therefore at `x = 0`, `f(x)` has:",
        options: [
          "A local maximum",
          "A **strict local (and global) minimum**",
          "An inflection point (neither max nor min)",
          "A jump discontinuity"
        ],
        answer: 1,
        explanation: "When `f'(0) = ... = f^(k-1)(0) = 0` and the first non-zero derivative order `k` is **even** (`k = 4`) with `f^(4)(0) > 0`, `x = 0` is a strict local minimum (`x^4 >= 0` everywhere)."
      },
      {
        id: "math-s30-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Regular Edge Count",
        syllabusTopic: "Graph Theory",
        question: "Petersen graph is a famous `3`-regular simple graph with `10` vertices. How many **edges** does the Petersen graph have?",
        answer: 15,
        explanation: "Sum of degrees = `10 * 3 = 30`, so `|E| = 30 / 2 = 15` edges."
      },
      {
        id: "math-s30-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Covariance & Uncorrelated Indicators",
        syllabusTopic: "Probability — Joint RVs",
        question: "Let `X` be symmetric (`Uniform{-1, 0, +1}` with prob `1/3` each) and `Y = X^2`. Which statement holds for `X` and `Y`?",
        options: [
          "`Cov(X, Y) = 0`, AND `X, Y` are independent",
          "`Cov(X, Y) = 0`, YET `X` and `Y` are **NOT independent**",
          "`Cov(X, Y) = 1`",
          "`Cov(X, Y) = -1`"
        ],
        answer: 1,
        explanation: "`E[X] = 0`, `E[XY] = E[X^3] = (-1 + 0 + 1)/3 = 0`, so `Cov(X, Y) = 0 - 0 = 0` (uncorrelated). Yet `Y` is completely determined by `X` (`P(X=0, Y=1) = 0 != P(X=0)P(Y=1)`), proving `Cov=0` does not imply independence."
      },
      {
        id: "math-s30-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Permutations Fixing Subset",
        syllabusTopic: "Combinatorics",
        question: "How many permutations of `{1, 2, 3, 4, 5, 6}` satisfy the condition that all even numbers `{2, 4, 6}` appear in positions `{1, 2, 3}` (in any order among the first three positions)?",
        answer: 36,
        explanation: "`3!` ways to arrange `{2, 4, 6}` in positions `1..3`, times `3!` ways to arrange `{1, 3, 5}` in positions `4..6`: `6 * 6 = 36`."
      },
      {
        id: "math-s30-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Linear Algebra Row Echelon & Rank",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `4 x 4` real matrix with `rank(A) = 2`. Which statements MUST be true?",
        options: [
          "`det(A) = 0`",
          "`dim(nullSpace(A)) = 2`",
          "`lambda = 0` is an eigenvalue of `A` with geometric multiplicity `2`",
          "`A^2 = 0` necessarily"
        ],
        answer: [0, 1, 2],
        explanation: "Rank `2 < 4` implies `det(A) = 0`; Rank-Nullity gives `nullity(A) = 4 - 2 = 2` = geometric multiplicity of `lambda = 0`. However `A` need not be nilpotent (`diag(1, 1, 0, 0)` has `rank = 2` and `A^2 = A != 0`)."
      },
      {
        id: "math-s30-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Directional Limit / L'Hopital",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> 0} ( (tan(4x)) / sin(2x) )`.",
        answer: 2,
        explanation: "`(tan(4x) / x) / (sin(2x) / x) -> 4 / 2 = 2`."
      },
      {
        id: "math-s30-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Predicate Logic Vacuous Domain",
        syllabusTopic: "Predicate Logic",
        question: "For predicate `P(x)`, over the **empty domain** (`D = {}`), which truth values hold for `forall x P(x)` and `exists x P(x)`?",
        options: [
          "`forall x P(x)` is TRUE, `exists x P(x)` is FALSE",
          "`forall x P(x)` is FALSE, `exists x P(x)` is TRUE",
          "Both are FALSE",
          "Both are TRUE"
        ],
        answer: 0,
        explanation: "Universal statements hold vacuously over an empty domain (`TRUE`), while existential statements require at least one witness (`FALSE`)."
      },
      {
        id: "math-s30-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Dice Conditional Expectation Count",
        syllabusTopic: "Probability",
        question: "A pair of fair dice is rolled, and `S = D1 + D2`. Compute `36 * P(S >= 10)`.",
        answer: 6,
        explanation: "Pairs with sum `>= 10`: sum 10 `(4,6),(5,5),(6,4)` (`3`); sum 11 `(5,6),(6,5)` (`2`); sum 12 `(6,6)` (`1`). Total = `3 + 2 + 1 = 6` outcomes out of `36`."
      },
      {
        id: "math-s30-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Bipartite Tree & Vertex Cover (Konig)",
        syllabusTopic: "Graph Theory",
        question: "By **Konig's Theorem**, in ANY bipartite graph `G`, the size of a **Minimum Vertex Cover** equals:",
        options: [
          "The number of connected components",
          "The size of a **Maximum Matching**",
          "Half the number of vertices",
          "The chromatic index plus `1`"
        ],
        answer: 1,
        explanation: "Konig's theorem states that in every bipartite graph, `min vertex cover size = max matching size`."
      },
      {
        id: "math-s30-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalue Cayley-Hamilton Polynomial Power",
        syllabusTopic: "Linear Algebra",
        question: "If `A` is a `2 x 2` matrix with **distinct eigenvalues** satisfying `A^2 - 5*A + 6*I = 0`, compute `trace(A) * det(A)`.",
        answer: 30,
        explanation: "Distinct eigenvalues solving `lambda^2 - 5*lambda + 6 = 0` must be `{2, 3}`, giving `trace(A) = 2 + 3 = 5` and `det(A) = 2 * 3 = 6`. Product = `5 * 6 = 30`."
      }
    ]
  }
];
