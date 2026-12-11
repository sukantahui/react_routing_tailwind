// GATE CSE Engineering Mathematics Question Sets: Sets 21 to 25 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const MATH_SETS_21_TO_25 = [
  // =========================================================================
  // SET 21: Mixed All-Topics Engineering Mathematics Practice I
  // =========================================================================
  {
    setIndex: 20,
    title: "Set 21: Mixed Engineering Math I (Logic, Sets, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering tautologies, posets, derangements, eigenvalues, L'Hopital limits, Bayes' theorem & Poisson distribution.",
    checklist: [
      "Propositional/Predicate Logic, Relations, Posets & Lattices",
      "Combinatorics, Recurrences & Graph Theory invariants",
      "Linear Algebra, Calculus & Probability/Statistics problem solving",
    ],
    traps: [
      "An implication `P -> Q` is FALSE **only** when `P` is True and `Q` is False; `exists x (P(x) -> Q(x))` is equivalent to `(forall x P(x)) -> (exists x Q(x))` — NOT `exists x P(x) -> exists x Q(x)`!",
      "For an `n x n` matrix `A`, `det(k * A) = k^n * det(A)` (multiplied by `k^n`, NOT `k`!), whereas eigenvalues scale linearly (`k * lambda`).",
    ],
    questions: [
      {
        id: "math-s21-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Predicate Logic Quantifier Negation",
        syllabusTopic: "First-Order Predicate Logic",
        question: "Which formula is logically equivalent to `~[ exists x (P(x) -> Q(x)) ]` over non-empty domains?",
        options: [
          "`forall x (P(x) /\\ ~Q(x))`",
          "`forall x (~P(x) \\/ Q(x))`",
          "`exists x (P(x) /\\ ~Q(x))`",
          "`(forall x P(x)) /\\ (forall x ~Q(x))`"
        ],
        answer: 0,
        explanation: "`~(exists x (P(x) -> Q(x)))` pushes negation inside to `forall x ~(P(x) -> Q(x))`, which equals `forall x ~(~P(x) \\/ Q(x)) = forall x (P(x) /\\ ~Q(x))`."
      },
      {
        id: "math-s21-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Relations / Bell Number",
        syllabusTopic: "Sets & Relations",
        question: "How many distinct **reflexive and symmetric** relations can be defined on a finite set `A` with `4` elements (`|A| = 4`)?",
        answer: 64,
        explanation: "Diagonal pairs `(a, a)` are forced present (`4` pairs fixed). Off-diagonal unordered pairs `{a, b}` (`a != b`) number `C(4, 2) = 6`, each either both present or both absent (`2^6 = 64`)."
      },
      {
        id: "math-s21-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalue Trace & Determinant",
        syllabusTopic: "Linear Algebra — Eigenvalues",
        question: "A `3 x 3` real matrix `A` has eigenvalues `2, -3, 5`. What is the **determinant** of the matrix `B = 2 * A^2 + 3 * I`?",
        answer: 12243,
        explanation: "If `A` has eigenvalue `lambda`, `B = 2A^2 + 3I` has eigenvalue `2*lambda^2 + 3`: `11`, `21`, and `53`. Determinant is `11 * 21 * 53 = 231 * 53 = 12243`."
      },
      {
        id: "math-s21-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Planar Graph Chromatic & Euler Bound",
        syllabusTopic: "Graph Theory",
        question: "If `G` is a connected simple **planar** graph with `10` vertices and no triangles (shortest cycle length `>= 4`), what is the **maximum possible number of edges** in `G`?",
        options: [
          "`16`",
          "`18`",
          "`24`",
          "`27`"
        ],
        answer: 0,
        explanation: "A triangle-free connected planar graph with `V >= 3` satisfies `E <= 2V - 4`. For `V = 10`, `E <= 2(10) - 4 = 16`."
      },
      {
        id: "math-s21-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Limit Classic Form",
        syllabusTopic: "Calculus — Limits",
        question: "Evaluate the limit `L = lim_{x -> 0} ( (1 - cos(4x)) / x^2 )`.",
        answer: 8,
        explanation: "Using `1 - cos(u) ~ u^2 / 2` as `u -> 0`, `1 - cos(4x) ~ (4x)^2 / 2 = 8x^2`. Dividing by `x^2` gives `8`."
      },
      {
        id: "math-s21-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Boolean Lattices & Hasse Posets",
        syllabusTopic: "Posets & Lattices",
        question: "Consider the poset `(D_30, |)` consisting of all positive divisors of `30` ordered by divisibility. Which statements are **TRUE**?",
        options: [
          "`D_30` has exactly `8` elements",
          "`(D_30, |)` forms a complemented and distributive Boolean lattice isomorphic to `B_2^3`",
          "The Hasse diagram of `(D_30, |)` has `12` edges (forming a `3`-cube `Q_3`)",
          "Every pair of elements in `D_30` is comparable (`D_30` is a chain)"
        ],
        answer: [0, 1, 2],
        explanation: "`30 = 2 * 3 * 5` (square-free product of `3` primes), so `D_30` has `2^3 = 8` divisors forming Boolean lattice `Q_3` (`3 * 2^(3-1) = 12` Hasse edges), complemented and distributive. `2` and `3` are incomparable, so it is not a chain."
      },
      {
        id: "math-s21-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Theorem Coin Selection",
        syllabusTopic: "Probability — Bayes' Theorem",
        question: "A box has `2` coins: Coin A is fair (`P(H) = 1/2`), and Coin B is two-headed (`P(H) = 1`). One coin is picked uniformly at random and tossed once, landing **Heads**. What is the conditional probability that the **other side of the tossed coin is also Heads** (i.e., Coin B was chosen)?",
        options: [
          "`1 / 2`",
          "`1 / 3`",
          "`2 / 3`",
          "`3 / 4`"
        ],
        answer: 2,
        explanation: "`P(H) = 0.5*(1/2) + 0.5*(1) = 3/4`. `P(Coin B | H) = (0.5 * 1) / (3 / 4) = 2 / 3`."
      },
      {
        id: "math-s21-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Derangement Combinatorics",
        syllabusTopic: "Combinatorics — Derangements",
        question: "How many permutations of `{1, 2, 3, 4, 5}` leave **no element in its original position** (i.e. derangements `D_5`)?",
        answer: 44,
        explanation: "`D_n = n! * sum_{k=0}^n (-1)^k / k!`: `D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 5*(9) - 1 = 44`."
      },
      {
        id: "math-s21-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Rank-Nullity Linear Systems",
        syllabusTopic: "Linear Algebra — Rank & Nullity",
        question: "Let `A` be a `5 x 7` real matrix with `rank(A) = 4`. What is the dimension of the solution space (null space) of the homogeneous system `A x = 0`?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 2,
        explanation: "By Rank-Nullity Theorem, `rank(A) + nullity(A) = n` (number of columns `= 7`). Thus `nullity(A) = 7 - 4 = 3`."
      },
      {
        id: "math-s21-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Integration Definite Integral Odd/Even",
        syllabusTopic: "Calculus — Integration",
        question: "Compute the definite integral `I = integral_{-2}^{2} (x^5 + 3x^3 + 6x^2 + 4) dx`.",
        answer: 48,
        explanation: "`x^5` and `3x^3` are odd functions, integrating to `0` over symmetric `[-2, 2]`. `6x^2 + 4` is even: `2 * integral_0^2 (6x^2 + 4) dx = 2 * [2x^3 + 4x]_0^2 = 2 * (16 + 8) = 48`."
      },
      {
        id: "math-s21-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Inference & Satisfiability",
        syllabusTopic: "Propositional Logic",
        question: "Which formula is a **tautology**?",
        options: [
          "`((p -> q) /\\ q) -> p`",
          "`((p -> q) /\\ ~q) -> ~p`",
          "`((p -> q) /\\ ~p) -> ~q`",
          "`(p \\/ q) -> (p /\\ q)`"
        ],
        answer: 1,
        explanation: "Option B is Modus Tollens, a valid rule of inference (`((p->q) /\\ ~q) -> ~p` is always True). Options A and C are the fallacies of affirming the consequent and denying the antecedent."
      },
      {
        id: "math-s21-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Regular Handshaking",
        syllabusTopic: "Graph Theory — Degrees",
        question: "A connected undirected graph has `18` edges, `3` vertices of degree `4`, and all remaining vertices have degree `3`. What is the **total number of vertices** in the graph?",
        answer: 11,
        explanation: "Sum of degrees = `2 * |E| = 36`. Three vertices contribute `3 * 4 = 12`, leaving `36 - 12 = 24` among degree-`3` vertices (`24 / 3 = 8` vertices). Total vertices = `3 + 8 = 11`."
      },
      {
        id: "math-s21-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous Exponential Memoryless",
        syllabusTopic: "Probability — Continuous Distributions",
        question: "If random variable `T ~ Exponential(lambda = 0.25)`, what is `P(T > 10 | T > 6)`?",
        options: [
          "`e^(-1)`",
          "`e^(-2.5)`",
          "`e^(-4)`",
          "`1 - e^(-1)`"
        ],
        answer: 0,
        explanation: "By the memoryless property of the Exponential distribution, `P(T > 10 | T > 6) = P(T > 10 - 6) = P(T > 4) = e^(-0.25 * 4) = e^(-1)`."
      },
      {
        id: "math-s21-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Stars and Bars Generating Coefficient",
        syllabusTopic: "Combinatorics",
        question: "How many non-negative integer solutions `(x1, x2, x3, x4)` satisfy `x1 + x2 + x3 + x4 = 12` with lower bound `x1 >= 2` and `x2 >= 1`?",
        answer: 220,
        explanation: "Substitute `y1 = x1 - 2 >= 0` and `y2 = x2 - 1 >= 0`, giving `y1 + y2 + x3 + x4 = 9`. Solutions = `C(9 + 4 - 1, 4 - 1) = C(12, 3) = (12 * 11 * 10) / 6 = 220`."
      },
      {
        id: "math-s21-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Orthogonality & Symmetric Matrix Properties",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a real **symmetric** matrix (`A^T = A`) of size `n x n`. Which statements MUST be true?",
        options: [
          "All eigenvalues of `A` are real numbers",
          "Eigenvectors corresponding to distinct eigenvalues of `A` are mutually orthogonal",
          "`A` is ALWAYS invertible (`det(A) != 0`)",
          "`A` is orthogonally diagonalizable (`A = Q D Q^T`)"
        ],
        answer: [0, 1, 3],
        explanation: "By the Spectral Theorem, every real symmetric matrix has purely real eigenvalues, orthogonal eigenspaces, and is orthogonally diagonalizable. However, `0` can be an eigenvalue (e.g., zero matrix), so invertibility is not guaranteed."
      },
      {
        id: "math-s21-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Rolle's / Mean Value Theorem Point",
        syllabusTopic: "Calculus — Mean Value Theorem",
        question: "For `f(x) = x^3 - 3x` on interval `[0, 3]`, what value of `c in (0, 3)` satisfies Lagrange's Mean Value Theorem `f'(c) = (f(3) - f(0)) / (3 - 0)`? Compute `c^2`.",
        answer: 3,
        explanation: "`f(3) = 27 - 9 = 18`, `f(0) = 0`. Slope `(18 - 0)/3 = 6`. Derivative `f'(c) = 3c^2 - 3 = 6 => 3c^2 = 9 => c^2 = 3` (`c = sqrt(3) in (0, 3)`)."
      },
      {
        id: "math-s21-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Pigeonhole Principle Guarantee",
        syllabusTopic: "Functions & Pigeonhole",
        question: "What is the minimum number of integers that MUST be chosen from `{1, 2, ..., 10}` to guarantee that at least one chosen pair sums to `11`?",
        options: [
          "`5`",
          "`6`",
          "`7`",
          "`8`"
        ],
        answer: 1,
        explanation: "Pair `{1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}` into `5` pigeonholes. Picking `5 + 1 = 6` numbers guarantees two numbers from the same pair, summing to `11`."
      },
      {
        id: "math-s21-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Variance of Linear Combination of Independent RVs",
        syllabusTopic: "Probability — Expectation & Variance",
        question: "Let `X` and `Y` be independent random variables with `Var(X) = 3` and `Var(Y) = 5`. Compute `Var(2*X - 3*Y + 7)`.",
        answer: 57,
        explanation: "`Var(2X - 3Y + 7) = 2^2 * Var(X) + (-3)^2 * Var(Y) = 4(3) + 9(5) = 12 + 45 = 57` (additive constant `7` does not affect variance)."
      },
      {
        id: "math-s21-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Closed Form",
        syllabusTopic: "Generating Functions",
        question: "What is the ordinary generating function `G(x) = sum_{n=0}^inf a_n x^n` for the sequence `a_n = 3 * 2^n` (`n >= 0`)?",
        options: [
          "`3 / (1 + 2x)`",
          "`3 / (1 - 2x)`",
          "`3x / (1 - 2x)`",
          "`1 / (1 - 6x)`"
        ],
        answer: 1,
        explanation: "`sum_{n=0}^inf 3 (2x)^n = 3 / (1 - 2x)` for `|2x| < 1`."
      },
      {
        id: "math-s21-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Cayley-Hamilton Determinant Trace Identity",
        syllabusTopic: "Linear Algebra",
        question: "A `2 x 2` matrix `M` satisfies `M^2 - 7*M + 10*I = 0` (`I` is identity, eigenvalues distinct). What is `trace(M) + det(M)`?",
        answer: 17,
        explanation: "Characteristic polynomial `lambda^2 - trace(M)*lambda + det(M) = 0` matches `lambda^2 - 7*lambda + 10 = 0`, so `trace(M) = 7` and `det(M) = 10` (`sum = 17`)."
      }
    ]
  },

  // =========================================================================
  // SET 22: Mixed All-Topics Engineering Mathematics Practice II
  // =========================================================================
  {
    setIndex: 21,
    title: "Set 22: Mixed Engineering Math II (Predicate Logic, Functions, Graphs, Matrices, Calculus, Stats)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering logic entailment, surjective function counting, chromatic polynomial/coloring, consistent linear systems, maxima/minima & Normal/Binomial probabilities.",
    checklist: [
      "Onto functions (`Stirling` / inclusion-exclusion) & equivalence counting",
      "Consistency criteria (`rank([A|b]) == rank(A)`) & LU invertibility",
      "Local extrema derivative test, Conditional Independence & Binomial variance",
    ],
    traps: [
      "The number of **onto (surjective)** functions from an `m`-element set to an `n`-element set is NOT `n^m` — it is `sum_{k=0}^n (-1)^k C(n, k) (n - k)^m` (`n! * S(m, n)`).",
      "Zero covariance (`Cov(X, Y) = 0`) does NOT imply independence unless `(X, Y)` are jointly Normal (or Bernoulli/indicator pairs); however, independence ALWAYS implies `Cov(X, Y) = 0`!",
    ],
    questions: [
      {
        id: "math-s22-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Resolution & Equivalence",
        syllabusTopic: "Propositional Logic",
        question: "The compound proposition `(p -> r) /\\ (q -> r)` is logically equivalent to:",
        options: [
          "`(p /\\ q) -> r`",
          "`(p \\/ q) -> r`",
          "`r -> (p /\\ q)`",
          "`(p <-> q) -> r`"
        ],
        answer: 1,
        explanation: "`(~p \\/ r) /\\ (~q \\/ r)` distributes to `(~p /\\ ~q) \\/ r = ~(p \\/ q) \\/ r = (p \\/ q) -> r`."
      },
      {
        id: "math-s22-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Onto Functions Inclusion-Exclusion",
        syllabusTopic: "Functions & Combinatorics",
        question: "How many **onto (surjective)** functions exist from a set `A` of size `4` to a set `B` of size `3`?",
        answer: 36,
        explanation: "By Inclusion-Exclusion: `3^4 - C(3, 1)*2^4 + C(3, 2)*1^4 = 81 - 48 + 3 = 36`."
      },
      {
        id: "math-s22-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Rank Parameter Solvability",
        syllabusTopic: "Linear Algebra — Linear Systems",
        question: "Consider system: `x + y + z = 6`, `x + 2y + 3z = 10`, `x + 2y + k*z = 10`. For infinitely many solutions to exist, what must `k` equal?",
        answer: 3,
        explanation: "For `k = 3`, equation 3 becomes identical to equation 2, reducing rank of `A` and `[A|b]` to `2 < 3`, leaving `1` free variable (infinitely many solutions)."
      },
      {
        id: "math-s22-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Tree Edge & Degree Sequence Formula",
        syllabusTopic: "Graph Theory — Trees",
        question: "A tree has `5` vertices of degree `3`, `2` vertices of degree `2`, and the remaining vertices are leaves (degree `1`). How many **leaves** does this tree have?",
        options: [
          "`5`",
          "`6`",
          "`7`",
          "`9`"
        ],
        answer: 2,
        explanation: "Let total vertices be `V = 5 + 2 + L = 7 + L`. Edge count `E = V - 1 = 6 + L`, so degree sum `2E = 12 + 2L`. Also sum of degrees = `5(3) + 2(2) + L(1) = 19 + L`. Equating `12 + 2L = 19 + L => L = 7`."
      },
      {
        id: "math-s22-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Distribution Variance",
        syllabusTopic: "Probability — Discrete Distributions",
        question: "A Binomial random variable `X ~ Bin(n, p)` has mean `E[X] = 12` and variance `Var(X) = 8`. What is the value of `n`?",
        answer: 36,
        explanation: "`np = 12` and `np(1 - p) = 8 => 1 - p = 8/12 = 2/3 => p = 1/3`. Therefore `n = 12 / (1/3) = 36`."
      },
      {
        id: "math-s22-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuity & Differentiability Traps",
        syllabusTopic: "Calculus — Continuity & Differentiability",
        question: "For real function `f(x) = |x - 2|`, which statements hold at `x = 2`?",
        options: [
          "`f(x)` is continuous at `x = 2`",
          "`f(x)` is differentiable at `x = 2`",
          "Left-hand derivative at `x = 2` is `-1` and right-hand derivative is `+1`",
          "`f(x)` attains its global minimum at `x = 2`"
        ],
        answer: [0, 2, 3],
        explanation: "`|x - 2|` is continuous everywhere, achieves global minimum `0` at `x = 2`, has LHD `-1` and RHD `+1` at `x = 2`, and therefore is NOT differentiable at `x = 2`."
      },
      {
        id: "math-s22-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Standard Normal Distribution Symmetry",
        syllabusTopic: "Probability — Continuous Distributions",
        question: "Let `Z ~ Normal(0, 1)` be a standard normal variable with `P(Z <= 1.5) = 0.933`. What is `P(-1.5 <= Z <= 1.5)`?",
        options: [
          "`0.866`",
          "`0.933`",
          "`0.433`",
          "`0.067`"
        ],
        answer: 0,
        explanation: "`P(Z < -1.5) = 1 - P(Z <= 1.5) = 0.067` by symmetry. Thus `P(-1.5 <= Z <= 1.5) = 0.933 - 0.067 = 0.866`."
      },
      {
        id: "math-s22-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Recurrence Relation Solving",
        syllabusTopic: "Combinatorics — Recurrences",
        question: "Let `a_0 = 2, a_1 = 5`, and `a_n = 5*a_{n-1} - 6*a_{n-2}` for `n >= 2`. Compute `a_4`.",
        answer: 97,
        explanation: "`a_2 = 5(5) - 6(2) = 13`; `a_3 = 5(13) - 6(5) = 65 - 30 = 35`; `a_4 = 5(35) - 6(13) = 175 - 78 = 97`."
      },
      {
        id: "math-s22-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Hasse Diagram Maximal vs Greatest Element",
        syllabusTopic: "Posets & Lattices",
        question: "Consider the poset `({2, 3, 4, 6, 8, 12}, |)` ordered by divisibility. Which elements are **maximal** elements of this poset?",
        options: [
          "`12` only",
          "`8` and `12` only",
          "`6, 8, 12`",
          "`2` and `3`"
        ],
        answer: 1,
        explanation: "`8` divides no other element in `{2,3,4,6,8,12}`, and `12` divides no other element (`2|4|8`, `2|6|12`, `3|6|12`). Thus both `8` and `12` are maximal (no greatest element exists)."
      },
      {
        id: "math-s22-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Determinant Property",
        syllabusTopic: "Linear Algebra — Determinants",
        question: "If `A` is a `4 x 4` invertible matrix with `det(A) = 3`, what is the value of `det(2 * A^(-1))`? Enter `3 * det(2 * A^(-1))`.",
        answer: 16,
        explanation: "`det(2 * A^(-1)) = 2^4 * det(A^(-1)) = 16 * (1 / 3) = 16 / 3`. Multiplying by `3` gives `16`."
      },
      {
        id: "math-s22-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Eulerian Path Condition",
        syllabusTopic: "Graph Theory — Eulerian Graphs",
        question: "A connected undirected multigraph `G` possesses an **open Eulerian trail** (visiting every edge once, starting and ending at DIFFERENT vertices) if and only if:",
        options: [
          "All vertices have even degree",
          "Exactly `2` vertices have odd degree",
          "No vertex has degree `< 2`",
          "`|E|` is an even integer"
        ],
        answer: 1,
        explanation: "Euler's theorem states a connected graph has an open Eulerian walk iff it has exact `2` odd-degree vertices (serving as start and end endpoints)."
      },
      {
        id: "math-s22-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Local Minimum Calculus",
        syllabusTopic: "Calculus — Maxima & Minima",
        question: "Find the **minimum value** of `f(x) = x^2 + (16 / x)` over positive real numbers `x > 0`.",
        answer: 12,
        explanation: "`f'(x) = 2x - 16/x^2 = 0 => x^3 = 8 => x = 2` (`f''(2) = 2 + 32/8 = 6 > 0`, local & global min on `(0, inf)`). `f(2) = 4 + 8 = 12`."
      },
      {
        id: "math-s22-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Statistics Median vs Mean Shift",
        syllabusTopic: "Statistics",
        question: "A dataset of `9` distinct positive observations has sample mean `20` and sample median `18`. If the single largest observation is increased by `+45`, what are the new mean and new median?",
        options: [
          "New mean = `25`, New median = `23`",
          "New mean = `25`, New median = `18`",
          "New mean = `65`, New median = `18`",
          "New mean = `20`, New median = `23`"
        ],
        answer: 1,
        explanation: "Increasing one value by `+45` adds `45 / 9 = +5` to the mean (`25`), while keeping the `5`-th smallest middle observation untouched (`median = 18`)."
      },
      {
        id: "math-s22-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bijection / Inclusion-Exclusion Divisibility",
        syllabusTopic: "Combinatorics",
        question: "How many integers from `1` to `120` (inclusive) are divisible by **neither `2`, `3`, nor `5`**?",
        answer: 32,
        explanation: "Using Euler's totient on `120 = 2^3 * 3 * 5`: `phi(120) = 120 * (1 - 1/2) * (1 - 1/3) * (1 - 1/5) = 120 * (1/2) * (2/3) * (4/5) = 32`."
      },
      {
        id: "math-s22-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Vector Space Subspaces Criteria",
        syllabusTopic: "Linear Algebra — Vector Spaces",
        question: "Which subsets of `R^3` are valid **vector subspaces** of `R^3`?",
        options: [
          "`{(x, y, z) : 2x - y + 4z = 0}`",
          "`{(x, y, z) : x + y + z = 1}`",
          "`{(x, y, z) : x = 2t, y = -t, z = 5t, t in R}`",
          "`{(x, y, z) : x^2 + y^2 = z^2}`"
        ],
        answer: [0, 2],
        explanation: "Option A is the null space of `[2, -1, 4]` (contains `(0,0,0)` and closed under linear combinations). Option C is `span{(2, -1, 5)}`. Option B misses `(0,0,0)`; Option D fails scalar/vector addition closure (`(1,0,1) + (0,1,1) = (1,1,2)` where `1^2+1^2 != 2^2`)."
      },
      {
        id: "math-s22-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Expectation of Sum of Independent Dice",
        syllabusTopic: "Probability — Expectation",
        question: "Two fair `6`-sided dice (`{1..6}`) are rolled independently. Compute `36 * E[max(D1, D2)]` (i.e., the sum of `max(i, j)` over all `36` ordered pairs `(i, j)`).",
        answer: 161,
        explanation: "Count of outcomes with `max = k` is `k^2 - (k - 1)^2 = 2k - 1`: `k=1(1), k=2(3), k=3(5), k=4(7), k=5(9), k=6(11)`. Sum = `1*1 + 2*3 + 3*5 + 4*7 + 5*9 + 6*11 = 1 + 6 + 15 + 28 + 45 + 66 = 161`."
      },
      {
        id: "math-s22-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Predicate Logic Domain Sensitivity",
        syllabusTopic: "Predicate Logic",
        question: "Let `P(x, y)` mean `x + y = 0` over integers `x, y in Z`. Which statement is **TRUE**?",
        options: [
          "`exists y forall x P(x, y)`",
          "`forall x exists y P(x, y)`",
          "`forall x forall y P(x, y)`",
          "`exists x forall y (~P(x, y) /\\ P(y, x))`"
        ],
        answer: 1,
        explanation: "For every integer `x`, there exists an additive inverse `y = -x in Z` such that `x + y = 0` (`forall x exists y P(x, y)`). There is no single `y` that negates all `x` simultaneously."
      },
      {
        id: "math-s22-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Partial Derivative Directional / Chain",
        syllabusTopic: "Calculus — Multivariable",
        question: "Let `f(x, y) = x^3 * y + e^(x*y)`. Compute the value of the first partial derivative `(partial f / partial x)` evaluated at `(x, y) = (2, 0)`.",
        answer: 0,
        explanation: "`partial f / partial x = 3 * x^2 * y + y * e^(xy)`. At `(2, 0)`, both terms contain factor `y = 0`, giving `0 + 0 = 0`."
      },
      {
        id: "math-s22-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Group / Modular Arithmetic Inverse (Discrete)",
        syllabusTopic: "Discrete Mathematics",
        question: "In the bipartite graph `K_{m, n}` (`m, n >= 2`), `K_{m, n}` has a Hamiltonian cycle if and only if:",
        options: [
          "`m + n` is even",
          "`m = n`",
          "Both `m` and `n` are even",
          "`m >= 2n`"
        ],
        answer: 1,
        explanation: "A cycle in a bipartite graph alternates sides `L -> R -> L -> ...`, so visiting all vertices once requires equal part sizes `|L| = |R|`, i.e., `m = n` (`>= 2`)."
      },
      {
        id: "math-s22-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Eigenvalue Sum of Squares",
        syllabusTopic: "Linear Algebra — Eigenvalues",
        question: "If `A` is a `2 x 2` real matrix with `trace(A) = 6` and `det(A) = 7`, compute `lambda_1^2 + lambda_2^2` where `lambda_1, lambda_2` are the eigenvalues of `A`.",
        answer: 22,
        explanation: "`lambda_1 + lambda_2 = trace(A) = 6` and `lambda_1 * lambda_2 = det(A) = 7`. Thus `lambda_1^2 + lambda_2^2 = (lambda_1 + lambda_2)^2 - 2*lambda_1*lambda_2 = 36 - 14 = 22`."
      }
    ]
  },

  // =========================================================================
  // SET 23: Mixed All-Topics Engineering Mathematics Practice III
  // =========================================================================
  {
    setIndex: 22,
    title: "Set 23: Mixed Engineering Math III (Logic, Lattice, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF/DNF counting, lattice distributivity, chromatic number, nullity/invertibility, L'Hopital exponential limits, joint PDF & Bayes.",
    checklist: [
      "Truth-table tautology/satisfiability counting & CNF conversions",
      "Lattice complements/bounds & graph chromatic bounds",
      "Eigenvalues of powers/inverses, definite integrals & joint probability",
    ],
    traps: [
      "A matrix `A` is invertible iff **`0` is NOT an eigenvalue of `A`**, and eigenvalues of `A^(-1)` are `1 / lambda_i`.",
      "Limit `lim_{x -> 0} (1 + a*x)^(b / x)` equals **`e^(a * b)`** (`1^inf` indeterminate form — take natural log first!).",
    ],
    questions: [
      {
        id: "math-s23-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed Math · Boolean Function Truth Table Counting",
        syllabusTopic: "Propositional Logic",
        question: "How many distinct Boolean functions `f(p, q, r)` of `3` propositional variables evaluate to **TRUE on at most `2` rows** of the truth table?",
        answer: 37,
        explanation: "Truth table has `2^3 = 8` rows. Subsets of True rows of size `0, 1, 2` number `C(8, 0) + C(8, 1) + C(8, 2) = 1 + 8 + 28 = 37`."
      },
      {
        id: "math-s23-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Lattice Distributivity Sub-Lattices `M_3` and `N_5`",
        syllabusTopic: "Posets & Lattices",
        question: "Birkhoff's Representation Theorem states that a lattice `L` is **distributive** if and only if `L` contains NO sublattice isomorphic to:",
        options: [
          "The Boolean algebra `B_2` or `B_3`",
          "The diamond lattice `M_3` (5 elements) or pentagon lattice `N_5` (5 elements)",
          "Any finite chain of length `>= 4`",
          "The power set lattice `(P(S), subseteq)`"
        ],
        answer: 1,
        explanation: "A lattice is modular iff it avoids `N_5`, and distributive iff it avoids BOTH the `5`-element diamond `M_3` and pentagon `N_5`."
      },
      {
        id: "math-s23-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Linear Algebra Rank of Outer Product",
        syllabusTopic: "Linear Algebra — Rank",
        question: "Let `u = [1, 2, 3, 4]^T` and `v = [2, 0, -1, 5]^T` be non-zero column vectors in `R^4`. What is the **rank** of the `4 x 4` outer product matrix `A = u * v^T`?",
        answer: 1,
        explanation: "Every column of `u * v^T` is a scalar multiple `v_j * u` of the single non-zero column vector `u`, so `dim(colSpace(A)) = rank(A) = 1`."
      },
      {
        id: "math-s23-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Exponential Limit Indeterminate Form `1^inf`",
        syllabusTopic: "Calculus — Limits",
        question: "What is the exact value of `lim_{n -> inf} (1 + 3 / n)^(2n)`?",
        options: [
          "`e^3`",
          "`e^5`",
          "`e^6`",
          "`1`"
        ],
        answer: 2,
        explanation: "`(1 + 3/n)^(2n) = ((1 + 3/n)^n)^2 -> (e^3)^2 = e^6`."
      },
      {
        id: "math-s23-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Chromatic Number of Wheel Graph `W_6`",
        syllabusTopic: "Graph Theory — Coloring",
        question: "Wheel graph `W_n` consists of an outer cycle `C_{n-1}` plus `1` central hub vertex connected to all `n - 1` outer vertices (`n` total vertices). What is the **chromatic number** of `W_6` (`C_5` + hub)?",
        answer: 4,
        explanation: "The outer cycle `C_5` is an odd cycle needing `3` colors (`chi(C_5) = 3`), and the hub connects to every vertex of `C_5`, forcing a `4`-th color (`chi(W_6) = 4`)."
      },
      {
        id: "math-s23-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous Uniform Distribution Properties",
        syllabusTopic: "Probability — Continuous Distributions",
        question: "Let `X ~ Uniform(a = 2, b = 10)` on `[2, 10]`. Which statements are **TRUE**?",
        options: [
          "`E[X] = 6`",
          "`Var(X) = 16 / 3`",
          "`P(X = 5) = 1 / 8`",
          "`P(4 <= X <= 7) = 3 / 8`"
        ],
        answer: [0, 1, 3],
        explanation: "`E[X] = (2 + 10)/2 = 6`; `Var(X) = (10 - 2)^2 / 12 = 64/12 = 16/3`; `P(4 <= X <= 7) = (7 - 4) / (10 - 2) = 3/8`. For any continuous RV, point probability `P(X = 5) = 0`, NOT `1/8`."
      },
      {
        id: "math-s23-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Pigeonhole / Combinatorics Grid Paths",
        syllabusTopic: "Combinatorics",
        question: "Moving ONLY East or North along integer grid lines from `(0, 0)` to `(4, 3)`, how many shortest lattice paths pass through the intermediate point `(2, 1)`?",
        options: [
          "`6`",
          "`18`",
          "`35`",
          "`12`"
        ],
        answer: 1,
        explanation: "Paths `(0,0)->(2,1)` = `C(3, 2) = 3`; paths `(2,1)->(4,3)` = `C(4, 2) = 6`. Product = `3 * 6 = 18`."
      },
      {
        id: "math-s23-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Integration By Substitution / Fundamental Theorem",
        syllabusTopic: "Calculus — Integration",
        question: "Let `g(x) = integral_0^{x^2} sqrt(t + 9) dt`. Compute `g'(4)` (`dg/dx` at `x = 4`).",
        answer: 40,
        explanation: "By Leibniz rule, `g'(x) = sqrt(x^2 + 9) * (2x)`. At `x = 4`, `g'(4) = sqrt(16 + 9) * (2 * 4) = 5 * 8 = 40`."
      },
      {
        id: "math-s23-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Relation Closure Symmetry & Transitivity",
        syllabusTopic: "Sets & Relations",
        question: "Consider binary relation `R` on `{1, 2, 3}` defined by `R = {(1, 2), (2, 1), (2, 3), (3, 2)}`. How many ordered pairs MUST be added to `R` to obtain its **transitive closure** `R^+`?",
        options: [
          "It is already transitive (`0` pairs needed)",
          "`5` pairs (`(1,1), (2,2), (3,3), (1,3), (3,1)`)",
          "`2` pairs (`(1,3), (3,1)`)",
          "`3` pairs (`(1,1), (2,2), (3,3)`)"
        ],
        answer: 1,
        explanation: "`R` connects `1 <-> 2 <-> 3` in a single connected undirected path, so its transitive closure `R^+` makes `{1, 2, 3}^2` complete (`9` pairs total: `9 - 4 = 5` pairs added: `(1,1), (2,2), (3,3), (1,3), (3,1)`)."
      },
      {
        id: "math-s23-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Joint PMF Expectation & Covariance",
        syllabusTopic: "Probability — Joint Distributions",
        question: "Discrete random variables `(X, Y)` take values `(0, 0), (0, 1), (1, 0), (1, 1)` with joint probabilities `P(0,0) = 0.4`, `P(0,1) = 0.1`, `P(1,0) = 0.1`, `P(1,1) = 0.4`. Compute `100 * Cov(X, Y)`.",
        answer: 15,
        explanation: "`E[X] = 0.1 + 0.4 = 0.5`; `E[Y] = 0.1 + 0.4 = 0.5`; `E[X Y] = P(1, 1) = 0.4`. `Cov(X, Y) = E[XY] - E[X]E[Y] = 0.4 - 0.25 = 0.15`. `100 * 0.15 = 15`."
      },
      {
        id: "math-s23-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Orthogonal Matrix Determinant & Eigenvalues",
        syllabusTopic: "Linear Algebra",
        question: "If `Q` is a real **orthogonal matrix** (`Q^T Q = I`), which statement MUST hold?",
        options: [
          "Every eigenvalue of `Q` is strictly positive",
          "`det(Q)` is either `+1` or `-1`",
          "`Q` is always symmetric",
          "`Q + I` is always invertible"
        ],
        answer: 1,
        explanation: "`det(Q^T Q) = det(Q)^2 = det(I) = 1 => det(Q) in {+1, -1}`. Eigenvalues can be `-1` or complex on the unit circle; rotations aren't symmetric; `-I` has `det((-I)+I)=0`."
      },
      {
        id: "math-s23-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Complete Bipartite Planar Crossing Number",
        syllabusTopic: "Graph Theory — Planarity",
        question: "Suppose a connected planar graph has `8` vertices and is divided into `6` faces (including the outer infinite face) in a planar drawing. How many **edges** does this graph have?",
        answer: 12,
        explanation: "By Euler's planar formula `V - E + F = 2`: `8 - E + 6 = 2 => E = 12`."
      },
      {
        id: "math-s23-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Taylor Series Expansion Coefficient",
        syllabusTopic: "Calculus — Series",
        question: "What is the coefficient of `x^3` in the Maclaurin series expansion of `f(x) = e^(2x)`?",
        options: [
          "`4 / 3`",
          "`8 / 3`",
          "`2 / 3`",
          "`8`"
        ],
        answer: 0,
        explanation: "`e^(2x) = sum_{n=0}^inf (2x)^n / n!`. For `n = 3`: `(2^3) / 3! = 8 / 6 = 4 / 3`."
      },
      {
        id: "math-s23-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Total Number of Subsets With Parity Constraint",
        syllabusTopic: "Combinatorics",
        question: "How many subsets of `{1, 2, 3, 4, 5, 6}` have **odd cardinality** (`size in {1, 3, 5}`)?",
        answer: 32,
        explanation: "Exactly half of the `2^6 = 64` subsets have odd cardinality (`C(6,1) + C(6,3) + C(6,5) = 6 + 20 + 6 = 32`)."
      },
      {
        id: "math-s23-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Predicate Logic Validity Laws",
        syllabusTopic: "Predicate Logic",
        question: "Which predicate-logic implications are universally **VALID** (true over every non-empty domain)?",
        options: [
          "`(forall x (P(x) /\\ Q(x))) <-> ((forall x P(x)) /\\ (forall x Q(x)))`",
          "`(exists x (P(x) \\/ Q(x))) <-> ((exists x P(x)) \\/ (exists x Q(x)))`",
          "`(exists x (P(x) /\\ Q(x))) -> ((exists x P(x)) /\\ (exists x Q(x)))`",
          "`((exists x P(x)) /\\ (exists x Q(x))) -> (exists x (P(x) /\\ Q(x)))`"
        ],
        answer: [0, 1, 2],
        explanation: "`forall` distributes over `/\\`, `exists` distributes over `\\/`, and a joint witness implies individual witnesses. The converse `(exists x P) /\\ (exists x Q) -> exists x (P /\\ Q)` is FALSE (two different elements could satisfy `P` and `Q`)."
      },
      {
        id: "math-s23-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Conditional Probability Card Draw",
        syllabusTopic: "Probability",
        question: "Two cards are drawn WITHOUT replacement from a standard `52`-card deck. What is `51 * P(2nd card is Ace | 1st card is NOT an Ace)`? (`4` Aces in `52` cards).",
        answer: 4,
        explanation: "Given the 1st card was not an Ace (`48` non-Aces), `51` cards remain and ALL `4` Aces remain in the deck. Thus `P = 4 / 51`, and `51 * P = 4`."
      },
      {
        id: "math-s23-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Eigenvalues of Triangular Matrices",
        syllabusTopic: "Linear Algebra",
        question: "Consider the `3 x 3` upper triangular matrix `U` with diagonal entries `(4, -2, 7)` and arbitrary non-zero entries above the diagonal. What are the eigenvalues of `U`?",
        options: [
          "`4, -2, 7`",
          "`0, 0, 0`",
          "Depends on the strictly upper-triangular entries",
          "`-4, 2, -7`"
        ],
        answer: 0,
        explanation: "`det(U - lambda I)` is the product of diagonal entries `(4 - lambda)(-2 - lambda)(7 - lambda)`, so the eigenvalues are always the diagonal entries `{4, -2, 7}`."
      },
      {
        id: "math-s23-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Variance & Expectation Discrete PMF",
        syllabusTopic: "Probability — Moments",
        question: "Discrete random variable `X` takes values `{1, 2, 4}` with probabilities `P(1)=0.5, P(2)=0.25, P(4)=0.25`. Compute `2 * E[X^2]`.",
        answer: 11,
        explanation: "`E[X^2] = 1^2(0.5) + 2^2(0.25) + 4^2(0.25) = 0.5 + 1.0 + 4.0 = 5.5`. Multiplying by `2` gives `11`."
      },
      {
        id: "math-s23-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Function Injection / Surjection Counts",
        syllabusTopic: "Functions & Sets",
        question: "How many **strictly increasing** functions exist from `A = {1, 2, 3, 4}` to `B = {1, 2, ..., 9}`?",
        options: [
          "`9^4`",
          "`C(9, 4) = 126`",
          "`P(9, 4) = 3024`",
          "`C(12, 4) = 495`"
        ],
        answer: 1,
        explanation: "Any `4`-element subset of `B` can be mapped in ascending order in a unique way to `(f(1) < f(2) < f(3) < f(4))`. Number of such functions = `C(9, 4) = 126`."
      },
      {
        id: "math-s23-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Asymptotic Partial Derivative Critical Point",
        syllabusTopic: "Calculus — Extrema",
        question: "Let `g(x, y) = x^2 + y^2 - 6x + 8y + 30`. What is the **global minimum value** of `g(x, y)` over `(x, y) in R^2`?",
        answer: 5,
        explanation: "Complete the square: `g(x, y) = (x - 3)^2 - 9 + (y + 4)^2 - 16 + 30 = (x - 3)^2 + (y + 4)^2 + 5`. Minimum at `(3, -4)` is `5`."
      }
    ]
  },

  // =========================================================================
  // SET 24: Mixed All-Topics Engineering Mathematics Practice IV
  // =========================================================================
  {
    setIndex: 23,
    title: "Set 24: Mixed Engineering Math IV (Logic, Combinatorics, Graphs, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF validity, Stirling numbers / partitions, Hamiltonian vs Eulerian graphs, Singular Matrices, Infinite Series/Integrals & Poisson/Geometric RVs.",
    checklist: [
      "Logical consequence, partitions into non-empty subsets & pigeonhole",
      "Matrix rank inequalities (`rank(AB) <= min(rank(A), rank(B))`), Cayley-Hamilton",
      "Taylor/L'Hopital calculus, Geometric `E[X]` & Chebyshev's inequality",
    ],
    traps: [
      "For a Geometric random variable `X` counting total Bernoulli(`p`) trials **until first Success** (`X in {1, 2, ...}`), `E[X] = 1/p` and `Var(X) = (1 - p)/p^2` (NOT `(1-p)/p`!).",
      "`rank(A + B) <= rank(A) + rank(B)` and `rank(AB) <= min(rank(A), rank(B))` ALWAYS hold; furthermore, multiplying by an invertible matrix preserves rank identically!",
    ],
    questions: [
      {
        id: "math-s24-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Logic Consequence",
        syllabusTopic: "Propositional Logic",
        question: "Given premises `p -> q`, `~q \\/ r`, and `~r`, which literal MUST be **FALSE**?",
        options: [
          "`r`",
          "`q`",
          "`p`",
          "All three `p, q, r` MUST be FALSE"
        ],
        answer: 3,
        explanation: "`~r` makes `r` FALSE; `~q \\/ r` with `r = F` forces `q` FALSE; `p -> q` with `q = F` forces `p` FALSE. All three `p, q, r` are forced FALSE."
      },
      {
        id: "math-s24-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Geometric Distribution Expected Trials",
        syllabusTopic: "Probability — Discrete Distributions",
        question: "A fair `6`-sided die is rolled repeatedly until a `6` appears for the first time. What is the **variance** of the total number of rolls required (`X ~ Geom(p = 1/6)`)?",
        answer: 30,
        explanation: "For `p = 1/6`, `Var(X) = (1 - p) / p^2 = (5 / 6) / (1 / 36) = 30`."
      },
      {
        id: "math-s24-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Determinant of Vandermonde Matrix",
        syllabusTopic: "Linear Algebra — Determinants",
        question: "Compute the determinant of the `3 x 3` Vandermonde matrix with rows `[1, 2, 4]`, `[1, 5, 25]`, `[1, 7, 49]`.",
        answer: 30,
        explanation: "Vandermonde determinant formula `prod_{i < j} (x_j - x_i)` for `(2, 5, 7)`: `(5 - 2) * (7 - 2) * (7 - 5) = 3 * 5 * 2 = 30`."
      },
      {
        id: "math-s24-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Complete Graph `K_n` Euler & Hamilton",
        syllabusTopic: "Graph Theory",
        question: "For complete graph `K_n` (`n >= 3`), when does `K_n` contain an **Eulerian circuit**?",
        options: [
          "For every `n >= 3`",
          "If and only if `n` is **odd**",
          "If and only if `n` is **even**",
          "Never for `n >= 4`"
        ],
        answer: 1,
        explanation: "Every vertex of `K_n` has degree `n - 1`. An Eulerian circuit exists iff all vertex degrees are even, meaning `n - 1` is even, i.e., `n` is odd (`K_3, K_5, K_7, ...`)."
      },
      {
        id: "math-s24-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Definite Integral Symmetry",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `I = integral_0^{pi / 2} ( sin(x) / (sin(x) + cos(x)) ) dx`. Enter `4 * I / pi`.",
        answer: 1,
        explanation: "Using King's property `f(a+b-x)`: `I = integral_0^{pi/2} cos(x)/(cos(x)+sin(x)) dx`. Adding `2I = integral_0^{pi/2} 1 dx = pi / 2`, so `I = pi / 4` and `4 * I / pi = 1`."
      },
      {
        id: "math-s24-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Rank & Matrix Multiplication Identities",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` and `B` be `4 x 4` real matrices. Which statements are ALWAYS true?",
        options: [
          "`rank(AB) <= min(rank(A), rank(B))`",
          "If `AB = 0` (`zero matrix`), then either `A = 0` or `B = 0`",
          "`rank(A) = rank(A^T) = rank(A^T A)`",
          "If `A` is invertible, then `rank(AB) = rank(B)`"
        ],
        answer: [0, 2, 3],
        explanation: "Multiplying cannot increase rank (`<= min(rank A, rank B)`), `rank(A) = rank(A^T A)`, and invertible factors preserve rank. Two non-zero matrices can easily multiply to `0` (`[[1,0],[0,0]] * [[0,0],[0,1]] = 0`)."
      },
      {
        id: "math-s24-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Coefficient Identity",
        syllabusTopic: "Combinatorics",
        question: "What is the exact closed-form value of `sum_{k=0}^n (-1)^k * C(n, k)` for any integer `n >= 1`?",
        options: [
          "`2^n`",
          "`0`",
          "`(-1)^n`",
          "`2^(n - 1)`"
        ],
        answer: 1,
        explanation: "By Binomial Theorem, `(1 + (-1))^n = 0^n = 0` for `n >= 1`."
      },
      {
        id: "math-s24-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Class Partition Counting (Bell `B_4`)",
        syllabusTopic: "Sets & Relations",
        question: "How many distinct **equivalence relations** exist on a set of `4` elements (`Bell number B_4`)?",
        answer: 15,
        explanation: "Equivalence relations correspond to set partitions (`B_4`): `1` (size 4), `4 + 3 = 7` (shapes `3+1`, `2+2`), `6` (shape `2+1+1`), `1` (shape `1+1+1+1`). Total `B_4 = 1 + 4 + 3 + 6 + 1 = 15`."
      },
      {
        id: "math-s24-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Correlation Coefficient Bounds",
        syllabusTopic: "Statistics & Correlation",
        question: "If random variables `X` and `Y` satisfy `Y = -5*X + 12` (exact negative linear relation with `Var(X) > 0`), what is their Pearson correlation coefficient `rho(X, Y)`?",
        options: [
          "`0`",
          "`-5`",
          "`-1`",
          "`+1`"
        ],
        answer: 2,
        explanation: "Pearson correlation is bounded in `[-1, 1]` and equals `-1` whenever `Y = aX + b` with negative slope `a < 0`."
      },
      {
        id: "math-s24-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Markov / Chebyshev Upper Bound",
        syllabusTopic: "Probability — Inequalities",
        question: "A non-negative random variable `X >= 0` has mean `E[X] = 5`. By **Markov's inequality**, what is the upper bound `P(X >= 25) <= 1 / k`? Enter integer `k`.",
        answer: 5,
        explanation: "Markov's inequality: `P(X >= a) <= E[X] / a = 5 / 25 = 1 / 5`, so `k = 5`."
      },
      {
        id: "math-s24-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Partial Order Antisymmetry Check",
        syllabusTopic: "Relations & Posets",
        question: "Which relation on positive integers `Z^+` fails **antisymmetry** (and is therefore NOT a partial order)?",
        options: [
          "`x <= y`",
          "`x divides y` (`x | y`)",
          "`x^2 <= y^2`",
          "`x + y is even`"
        ],
        answer: 3,
        explanation: "`1 + 3` is even and `3 + 1` is even yet `1 != 3`, violating antisymmetry (`x + y is even` is an equivalence relation, not a partial order). On `Z^+`, `<=`, divisibility, and `x^2 <= y^2` (`=> x <= y`) are all partial orders."
      },
      {
        id: "math-s24-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Inflection Point",
        syllabusTopic: "Calculus — Derivatives",
        question: "Find the `x`-coordinate of the unique **inflection point** of `f(x) = x^3 - 12x^2 + 30x + 7`.",
        answer: 4,
        explanation: "`f'(x) = 3x^2 - 24x + 30`; `f''(x) = 6x - 24 = 0 => x = 4` (sign of `f''` changes from negative to positive at `x = 4`)."
      },
      {
        id: "math-s24-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Coin Sum",
        syllabusTopic: "Combinatorics",
        question: "Which coefficient in the expansion of `1 / ((1 - x)(1 - x^2)(1 - x^5))` gives the number of ways to make change for `10` cents using pennies, nickels (`5`), and `2`-cent coins?",
        options: [
          "Coefficient of `x^5`",
          "Coefficient of `x^10`",
          "Coefficient of `x^17`",
          "Sum of all coefficients"
        ],
        answer: 1,
        explanation: "Each `(1 - x^d)^(-1) = 1 + x^d + x^(2d) + ...` selects the count of coin value `d`; multiplying them puts the number of ways summing to `10` at `[x^10]`."
      },
      {
        id: "math-s24-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Planar Dual / Faces & Edges",
        syllabusTopic: "Graph Theory — Planarity",
        question: "A connected simple planar graph has `6` vertices and `10` edges. How many **faces** (regions, including the outer infinite region) exist in any planar embedding of this graph?",
        answer: 6,
        explanation: "By Euler's planar formula `V - E + F = 2`: `6 - 10 + F = 2 => F = 6` faces."
      },
      {
        id: "math-s24-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalues & Diagonalizability",
        syllabusTopic: "Linear Algebra",
        question: "Which conditions are ALWAYS sufficient to guarantee an `n x n` matrix `A` over `R` is **diagonalizable over `C`** (or `R`)?",
        options: [
          "`A` has `n` distinct eigenvalues",
          "`A` is real symmetric (`A^T = A`)",
          "Every eigenvalue of `A` is non-zero (`det(A) != 0`)",
          "Geometric multiplicity equals algebraic multiplicity for every eigenvalue"
        ],
        answer: [0, 1, 3],
        explanation: "`n` distinct eigenvalues, real symmetry, and GM = AM all guarantee diagonalizability. Invertibility (`det != 0`) does NOT (e.g., Jordan block `[[2, 1], [0, 2]]` is invertible yet NOT diagonalizable!)."
      },
      {
        id: "math-s24-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Total Probability Law Urns",
        syllabusTopic: "Probability",
        question: "Box 1 holds `3` Red and `2` Blue balls; Box 2 holds `1` Red and `4` Blue balls. A box is chosen uniformly (`1/2` each) and one ball is drawn at random. Express `P(Ball is Red)` as `a / 10`. Enter integer `a`.",
        answer: 4,
        explanation: "`P(Red) = 0.5*(3/5) + 0.5*(1/5) = (3 + 1) / 10 = 4 / 10`. Thus `a = 4`."
      },
      {
        id: "math-s24-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Countable vs Uncountable Sets",
        syllabusTopic: "Set Theory",
        question: "Which of the following sets is **uncountably infinite**?",
        options: [
          "The set of all rational numbers `Q`",
          "The set of all finite binary strings `{0, 1}^*`",
          "The power set `P(N)` of natural numbers",
          "The set of all valid C programs"
        ],
        answer: 2,
        explanation: "`Q`, `{0,1}^*`, and finite C programs are all countably infinite (`aleph_0`). By Cantor's theorem, `|P(N)| = 2^(aleph_0) = c` is strictly uncountable."
      },
      {
        id: "math-s24-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · L'Hopital Limit Evaluation",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> 0} ( (e^(3x) - 1 - 3x) / x^2 ) * 2`.",
        answer: 9,
        explanation: "Taylor expand `e^(3x) = 1 + 3x + (3x)^2 / 2 + ...`. Subtracting `1 + 3x` and dividing by `x^2` gives `9 / 2`. Multiplying by `2` gives `9`."
      },
      {
        id: "math-s24-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Poisson Approximation to Binomial",
        syllabusTopic: "Probability — Poisson",
        question: "In a stream of `n = 1000` independent packets where each packet drops with small probability `p = 0.002`, which distribution accurately approximates the total dropped packets `X`?",
        options: [
          "`Poisson(lambda = 2)`",
          "`Normal(2, 100)`",
          "`Uniform(0, 1000)`",
          "`Exponential(lambda = 2)`"
        ],
        answer: 0,
        explanation: "For large `n` and small `p` with `lambda = n * p = 1000 * 0.002 = 2`, `Binomial(n, p)` converges cleanly to `Poisson(lambda = 2)`."
      },
      {
        id: "math-s24-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Permutation With Repetition Word",
        syllabusTopic: "Combinatorics",
        question: "How many distinct strings can be formed by permuting all `6` letters of the word `\"BANANA\"`?",
        answer: 60,
        explanation: "`\"BANANA\"` has `1 B`, `3 A`s, `2 N`s: `6! / (3! * 2! * 1!) = 720 / (6 * 2) = 60`."
      }
    ]
  },

  // =========================================================================
  // SET 25: Mixed All-Topics Engineering Mathematics Practice V
  // =========================================================================
  {
    setIndex: 24,
    title: "Set 25: Mixed Engineering Math V (Logic, Graphs, Eigenvalues, Calculus, Probability, Stats)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering quantifiers over empty/finite sets, spanning trees/bipartite bounds, characteristic roots, integration by parts, uniform/normal PDFs & variance.",
    checklist: [
      "Logic implication contrapositives & predicate inference validity",
      "Graph matching/Euler/planarity, Linear Algebra nullspace/eigenvalues",
      "Integration, Taylor limits & Continuous/Discrete Probability laws",
    ],
    traps: [
      "Vacuous truth: over an **EMPTY** domain `D`, `forall x P(x)` is **TRUE**, whereas `exists x P(x)` is **FALSE**!",
      "If two events `A` and `B` are **mutually exclusive** (`P(A intersect B) = 0`) with `P(A) > 0, P(B) > 0`, they CANNOT be independent (`0 != P(A)P(B)`) — they are strongly negatively dependent!",
    ],
    questions: [
      {
        id: "math-s25-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Independence vs Mutual Exclusivity",
        syllabusTopic: "Probability — Independence",
        question: "Let `A` and `B` be two events with `P(A) = 0.4` and `P(B) = 0.5`. If `A` and `B` are **mutually exclusive**, what is `P(A union B)` and are they independent?",
        options: [
          "`0.9`, Independent",
          "`0.9`, Dependent (NOT independent)",
          "`0.7`, Independent",
          "`0.2`, Dependent"
        ],
        answer: 1,
        explanation: "Mutually exclusive means `P(A intersect B) = 0`, so `P(A union B) = 0.4 + 0.5 - 0 = 0.9`. Since `P(A)P(B) = 0.2 != 0`, they are NOT independent."
      },
      {
        id: "math-s25-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Orthogonal Complement Dimension",
        syllabusTopic: "Linear Algebra — Vector Spaces",
        question: "Let `A` be a `6 x 9` matrix whose row space has dimension `4`. What is the sum `dim(colSpace(A)) + dim(nullSpace(A))`?",
        answer: 9,
        explanation: "`dim(colSpace(A)) = rank(A) = dim(rowSpace(A)) = 4`. By Rank-Nullity, `rank(A) + nullity(A) = 9` (the number of columns)."
      },
      {
        id: "math-s25-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Expectation Combinatorial Sum",
        syllabusTopic: "Combinatorics",
        question: "What is the exact value of `sum_{k=0}^5 k * C(5, k)`?",
        answer: 80,
        explanation: "By differentiating `(1 + x)^n = sum C(n, k) x^k` and evaluating at `x = 1`: `sum_{k=0}^n k * C(n, k) = n * 2^(n - 1)`. For `n = 5`, `5 * 2^4 = 5 * 16 = 80`."
      },
      {
        id: "math-s25-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Contrapositive vs Converse",
        syllabusTopic: "Propositional Logic",
        question: "What is the **contrapositive** of the statement: \"If `G` is a tree (`P`), then `G` is connected (`Q`) and acyclic (`R`)\" (`P -> (Q /\\ R)`)?",
        options: [
          "If `G` is not connected OR has a cycle, then `G` is not a tree (`(~Q \\/ ~R) -> ~P`)",
          "If `G` is connected and acyclic, then `G` is a tree (`(Q /\\ R) -> P`)",
          "If `G` is not a tree, then `G` is disconnected and cyclic (`~P -> (~Q /\\ ~R)`)",
          "If `G` is not connected AND has a cycle, then `G` is not a tree (`(~Q /\\ ~R) -> ~P`)"
        ],
        answer: 0,
        explanation: "Contrapositive of `P -> (Q /\\ R)` is `~(Q /\\ R) -> ~P`, which by De Morgan equals `(~Q \\/ ~R) -> ~P`."
      },
      {
        id: "math-s25-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · PDF Normalization Constant",
        syllabusTopic: "Probability — Continuous PDF",
        question: "A continuous random variable `X` has density `f(x) = k * x` on `[0, 4]` and `0` elsewhere. Compute `1 / k`.",
        answer: 8,
        explanation: "`integral_0^4 k x dx = k * [x^2 / 2]_0^4 = 8k = 1 => k = 1/8`. Thus `1 / k = 8`."
      },
      {
        id: "math-s25-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Tree Equivalences",
        syllabusTopic: "Graph Theory — Trees",
        question: "For an undirected simple graph `G` with `n >= 2` vertices, which conditions are individually **equivalent** to \"`G` is a Tree\"?",
        options: [
          "`G` is connected and has `n - 1` edges",
          "`G` is acyclic and has `n - 1` edges",
          "Every pair of distinct vertices is connected by a **unique simple path**",
          "Every vertex has degree at least `1` and `G` has `n - 1` edges"
        ],
        answer: [0, 1, 2],
        explanation: "Connected + `n-1` edges, Acyclic + `n-1` edges, and unique simple paths are classical equivalent tree definitions. Counterexample for D: `K_3` (`3` edges) + an edge `(4,5)` (`1` edge) has `5` vertices, `4` edges, all degrees `>= 1`, yet is disconnected!"
      },
      {
        id: "math-s25-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Mean Value / Rolle",
        syllabusTopic: "Calculus — Rolle's Theorem",
        question: "Rolle's Theorem guarantees the existence of at least one `c in (a, b)` with `f'(c) = 0` provided:",
        options: [
          "`f` is continuous on `[a, b]`, differentiable on `(a, b)`, and `f(a) = f(b)`",
          "`f` is monotonic on `[a, b]` only",
          "`f` has a local extremum at the boundary `x = a`",
          "`f(a) != f(b)` and `f` is continuous"
        ],
        answer: 0,
        explanation: "Rolle's Theorem strictly requires continuity on closed `[a, b]`, differentiability on open `(a, b)`, and equal endpoint values `f(a) = f(b)`."
      },
      {
        id: "math-s25-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Power Trace via Eigenvalues",
        syllabusTopic: "Linear Algebra — Eigenvalues",
        question: "Let `A` be a `2 x 2` matrix with eigenvalues `2` and `-1`. What is `trace(A^4)`?",
        answer: 17,
        explanation: "Eigenvalues of `A^4` are `2^4 = 16` and `(-1)^4 = 1`. `trace(A^4)` equals the sum of its eigenvalues: `16 + 1 = 17`."
      },
      {
        id: "math-s25-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Hasse / Poset Bounds (Meet & Join)",
        syllabusTopic: "Posets & Lattices",
        question: "In the poset `(P({1, 2, 3}), subseteq)`, what are the greatest lower bound (`GLB`) and least upper bound (`LUB`) of `{ {1, 2}, {2, 3} }`?",
        options: [
          "`GLB = {2}`, `LUB = {1, 2, 3}`",
          "`GLB = {}`, `LUB = {1, 2, 3}`",
          "`GLB = {2}`, `LUB = {1, 3}`",
          "`GLB = {1, 2}`, `LUB = {2, 3}`"
        ],
        answer: 0,
        explanation: "In a subset lattice, `GLB` (meet) is intersection `{1,2} cap {2,3} = {2}`, and `LUB` (join) is union `{1,2} cup {2,3} = {1,2,3}`."
      },
      {
        id: "math-s25-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Total Outcomes Independent Bernoulli Sum",
        syllabusTopic: "Probability",
        question: "A fair coin (`p = 1/2`) is flipped `4` times independently. What is `16 * P(at least 3 Heads)`?",
        answer: 5,
        explanation: "Out of `2^4 = 16` outcomes, `C(4, 3) = 4` have `3` Heads and `C(4, 4) = 1` has `4` Heads (`4 + 1 = 5`). Thus `16 * P = 5`."
      },
      {
        id: "math-s25-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Homogeneous Linear System Nullspace",
        syllabusTopic: "Linear Algebra",
        question: "A homogeneous linear system `A x = 0` (`n x n` square matrix `A`) has a **non-trivial solution** (`x != 0`) if and only if:",
        options: [
          "`det(A) != 0`",
          "`det(A) = 0` (`rank(A) < n`)",
          "`A` is strictly diagonal",
          "`trace(A) = 0`"
        ],
        answer: 1,
        explanation: "An `n x n` matrix has non-empty null space beyond `{0}` iff `A` is singular (`det(A) = 0`, `rank(A) < n`)."
      },
      {
        id: "math-s25-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral of Odd/Even Exponential",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate the definite integral `I = integral_0^2 (3*x^2 + 2*x + 1) dx`.",
        answer: 14,
        explanation: "Antiderivative is `[x^3 + x^2 + x]_0^2 = (8 + 4 + 2) - 0 = 14`."
      },
      {
        id: "math-s25-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Handshaking Odd Vertices Parity",
        syllabusTopic: "Graph Theory",
        question: "Which degree sequence can represent a **simple undirected graph**?",
        options: [
          "`(5, 4, 3, 2, 1)`",
          "`(4, 3, 3, 2, 2)`",
          "`(4, 4, 4, 1)`",
          "`(3, 3, 2, 1)`"
        ],
        answer: 1,
        explanation: "`(5,4,3,2,1)` has 3 odd degrees (impossible); `(3,3,2,1)` has 3 odd degrees (impossible); `(4,4,4,1)` has 4 vertices so max degree <= 3 (and sum 13 is odd!). `(4,3,3,2,2)` sums to 14, Haver-Hakimi `(3,3,2,2)->(2,2,1,1)->(1,1,0)->0` -> valid simple graph!"
      },
      {
        id: "math-s25-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Inclusion-Exclusion Three Sets",
        syllabusTopic: "Sets & Combinatorics",
        question: "In a class of `100` students, `60` pass Math, `50` pass CS, and `25` pass BOTH. How many students pass **neither** subject?",
        answer: 15,
        explanation: "`|M union CS| = 60 + 50 - 25 = 85`. Students passing neither = `100 - 85 = 15`."
      },
      {
        id: "math-s25-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Standard Deviation & Variance Scaling",
        syllabusTopic: "Statistics",
        question: "If every observation `x_i` in a dataset is transformed to `y_i = -3*x_i + 10`, how do summary statistics change (where original mean is `mu` and standard deviation is `sigma > 0`)?",
        options: [
          "New mean = `-3*mu + 10`",
          "New variance = `9 * sigma^2`",
          "New standard deviation = `3 * sigma`",
          "New standard deviation = `-3 * sigma`"
        ],
        answer: [0, 1, 2],
        explanation: "Mean transforms linearly (`-3 mu + 10`); variance scales by `(-3)^2 = 9` (`9 sigma^2`), and standard deviation scales by `|-3| = 3` (`3 sigma`, never negative!)."
      },
      {
        id: "math-s25-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Spanning Trees Complete Bipartite `K_{2,3}`",
        syllabusTopic: "Graph Theory",
        question: "Complete bipartite graph `K_{2, 3}` has `5` vertices and `6` edges. What is its **vertex connectivity** `kappa(K_{2, 3})` (minimum number of vertices whose removal disconnects the graph)?",
        answer: 2,
        explanation: "Removing the `2` vertices on the size-`2` side disconnects the `3` vertices on the other side (and removing any `1` vertex leaves `K_{1,3}` or `K_{2,2}` connected), so `kappa(K_{2,3}) = 2`."
      },
      {
        id: "math-s25-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Limit at Infinity Rational Function",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> inf} ( (3x^3 - 5x + 1) / (6x^3 + 2x^2 - 9) )`.",
        options: [
          "`0`",
          "`1 / 2`",
          "`3`",
          "`infinity`"
        ],
        answer: 1,
        explanation: "Divide numerator and denominator by `x^3`: leading coefficients ratio = `3 / 6 = 1 / 2`."
      },
      {
        id: "math-s25-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalue Cayley-Hamilton Inverse",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` invertible matrix with eigenvalues `1, 2, 4`. Compute `4 * trace(A^(-1))`.",
        answer: 7,
        explanation: "Eigenvalues of `A^(-1)` are `1, 1/2, 1/4`. `trace(A^(-1)) = 1 + 0.5 + 0.25 = 7/4`. Multiplying by `4` gives `7`."
      },
      {
        id: "math-s25-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Logic Quantifier Finite Equivalence",
        syllabusTopic: "Predicate Logic",
        question: "Over a finite domain `D = {a, b}`, the quantified sentence `exists x P(x)` is logically equivalent to:",
        options: [
          "`P(a) /\\ P(b)`",
          "`P(a) \\/ P(b)`",
          "`P(a) -> P(b)`",
          "`~P(a) /\\ ~P(b)`"
        ],
        answer: 1,
        explanation: "Existential quantification over a finite domain expands as a finite disjunction `P(a) \\/ P(b)`."
      },
      {
        id: "math-s25-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Poisson Zero Events Probability Ratio",
        syllabusTopic: "Probability — Poisson",
        question: "A Poisson random variable `X` satisfies `P(X = 2) = 3 * P(X = 1)` (`lambda > 0`). Compute `lambda`.",
        answer: 6,
        explanation: "`(e^(-lambda) * lambda^2 / 2!) = 3 * (e^(-lambda) * lambda / 1!) => lambda / 2 = 3 => lambda = 6`."
      }
    ]
  }
];
