// GATE CSE Engineering Mathematics Question Sets: Sets 31 to 35 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const MATH_SETS_31_TO_35 = [
  // =========================================================================
  // SET 31: Mixed All-Topics Engineering Mathematics Practice XI
  // =========================================================================
  {
    setIndex: 30,
    title: "Set 31: Mixed Engineering Math XI (Logic, Lattices, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Skolem/CNF equivalence, Bell & Stirling partitions, Chromatic polynomials/trees, Cramer & Eigenvalues, Improper limits & Binomial/Poisson moments.",
    checklist: [
      "Propositional CNF/DNF, Predicate negation & Cardinality bijections",
      "Matrix rank/eigenvalues, Vector spaces & Characteristic polynomials",
      "Limits/Derivatives/Integrals & Discrete/Continuous distributions",
    ],
    traps: [
      "If matrix `A` has orthogonal columns of equal unit norm (`A^T A = I` for square `A`), then `A^(-1) = A^T`, and every eigenvalue has magnitude `|lambda| = 1`.",
      "The median of an even-sized sorted array of `2k` values is the arithmetic average of the `k`-th and `(k+1)`-th elements, NOT either single element.",
    ],
    questions: [
      {
        id: "math-s31-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Predicate Logic De Morgan Over Quantifiers",
        syllabusTopic: "Predicate Logic",
        question: "The negation of `forall x exists y (P(x, y) -> Q(x, y))` is logically equivalent to:",
        options: [
          "`exists x forall y (P(x, y) /\\ ~Q(x, y))`",
          "`exists x exists y (P(x, y) /\\ ~Q(x, y))`",
          "`forall x exists y (P(x, y) /\\ ~Q(x, y))`",
          "`forall x forall y (~P(x, y) \\/ Q(x, y))`"
        ],
        answer: 0,
        explanation: "Flip `forall <-> exists` across each quantifier and negate `(P -> Q)`: `~(P -> Q) = P /\\ ~Q`, yielding `exists x forall y (P(x, y) /\\ ~Q(x, y))`."
      },
      {
        id: "math-s31-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Stirling Second Kind Subset Partitions",
        syllabusTopic: "Combinatorics",
        question: "In how many ways can `4` distinct tasks be assigned to `2` **indistinguishable** servers if neither server can be left idle (Stirling number of the second kind `S(4, 2)`)?",
        answer: 7,
        explanation: "`S(n, 2) = 2^(n - 1) - 1`. For `n = 4`, `2^3 - 1 = 7` partitions (`4` of shape `3+1` plus `3` of shape `2+2`)."
      },
      {
        id: "math-s31-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Trace of Matrix Cube via Eigenvalues",
        syllabusTopic: "Linear Algebra",
        question: "A `3 x 3` matrix `A` has eigenvalues `1, 2, -2`. What is `trace(A^3)`?",
        answer: 1,
        explanation: "Eigenvalues of `A^3` are `1^3 = 1`, `2^3 = 8`, and `(-2)^3 = -8`. Sum = `trace(A^3) = 1 + 8 - 8 = 1`."
      },
      {
        id: "math-s31-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Bipartite Graph Even Cycles Characterization",
        syllabusTopic: "Graph Theory",
        question: "Konig's characterization states that an undirected graph `G` is **2-colorable (bipartite)** if and only if:",
        options: [
          "`G` contains no cycles at all",
          "`G` contains no cycles of **odd length**",
          "All vertices of `G` have even degree",
          "`|E(G)| <= 3|V(G)| - 6`"
        ],
        answer: 1,
        explanation: "A graph is bipartite (2-colorable) iff every cycle has even length (equivalently, it contains no odd-length cycle)."
      },
      {
        id: "math-s31-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · L'Hopital Limit Evaluation",
        syllabusTopic: "Calculus — Limits",
        question: "Evaluate the limit `lim_{x -> 0} ( (e^(5x) - e^(2x)) / x )`.",
        answer: 3,
        explanation: "By L'Hopital's rule (`0/0` form): derivative of numerator is `5 e^(5x) - 2 e^(2x)`, evaluated at `x = 0` yields `5 - 2 = 3`."
      },
      {
        id: "math-s31-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Probability Inclusion & Independence Bounds",
        syllabusTopic: "Probability",
        question: "Let `A` and `B` be events with `P(A) = 0.6` and `P(B) = 0.5`. Which bounds/statements are ALWAYS true regardless of dependence between `A` and `B`?",
        options: [
          "`P(A union B) >= 0.6`",
          "`P(A intersect B) >= 0.1`",
          "`P(A intersect B) <= 0.5`",
          "`P(A intersect B) = 0.3` always"
        ],
        answer: [0, 1, 2],
        explanation: "By Frechet inequalities, `max(0, P(A)+P(B)-1) = 0.1 <= P(A intersect B) <= min(P(A), P(B)) = 0.5`, and `P(A union B) >= max(P(A), P(B)) = 0.6`. Equality `0.3` holds ONLY if `A` and `B` are independent."
      },
      {
        id: "math-s31-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Poisson Expectation Variance Identity",
        syllabusTopic: "Probability — Poisson",
        question: "If `X ~ Poisson(lambda = 4)`, what is `E[X^2]`?",
        options: [
          "`4`",
          "`16`",
          "`20`",
          "`8`"
        ],
        answer: 2,
        explanation: "For Poisson(`lambda`), `E[X] = lambda = 4` and `Var(X) = lambda = 4`. Hence `E[X^2] = Var(X) + (E[X])^2 = 4 + 4^2 = 20`."
      },
      {
        id: "math-s31-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Poset & Divisibility Chain Count",
        syllabusTopic: "Posets & Lattices",
        question: "How many **maximal chains** (longest totally ordered chains from `1` up to `12`) exist in the divisibility poset `(D_{12}, |)` where `D_{12} = {1, 2, 3, 4, 6, 12}`?",
        answer: 3,
        explanation: "Each maximal chain goes along prime factor multiplications (`2, 2, 3`) from `1` to `12`: `(1, 2, 4, 12)`, `(1, 2, 6, 12)`, `(1, 3, 6, 12)` — `3` maximal chains."
      },
      {
        id: "math-s31-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Matrix Symmetry & Skew-Symmetry Decomposition",
        syllabusTopic: "Linear Algebra",
        question: "Every square real matrix `A` can be uniquely written as `A = S + K` where `S` is symmetric (`S^T = S`) and `K` is skew-symmetric (`K^T = -K`). Here `S` equals:",
        options: [
          "`(A + A^T) / 2`",
          "`(A - A^T) / 2`",
          "`A * A^T`",
          "`A + A^(-1)`"
        ],
        answer: 0,
        explanation: "`((A + A^T)/2)^T = (A^T + A)/2` (symmetric) and `((A - A^T)/2)^T = -(A - A^T)/2` (skew-symmetric), with sum `(A + A^T)/2 + (A - A^T)/2 = A`."
      },
      {
        id: "math-s31-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Area Under Curve Exponential",
        syllabusTopic: "Calculus — Integration",
        question: "Let `I = integral_0^{ln 3} ( 2 * e^x ) dx`. Compute `I`.",
        answer: 4,
        explanation: "`[2 * e^x]_0^{ln 3} = 2 * (e^(ln 3) - e^0) = 2 * (3 - 1) = 4`."
      },
      {
        id: "math-s31-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Inference Validity",
        syllabusTopic: "Propositional Logic",
        question: "Which rule corresponds to **Hypothetical Syllogism**?",
        options: [
          "`((p -> q) /\\ (q -> r)) -> (p -> r)`",
          "`((p \\/ q) /\\ ~p) -> q`",
          "`(p /\\ q) -> p`",
          "`p -> (p \\/ q)`"
        ],
        answer: 0,
        explanation: "Transitivity of implication `(p -> q)` and `(q -> r)` yielding `(p -> r)` is Hypothetical Syllogism (Option B is Disjunctive Syllogism)."
      },
      {
        id: "math-s31-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Stars and Bars Lower Bound",
        syllabusTopic: "Combinatorics",
        question: "How many non-negative integer tuples `(a, b, c)` satisfy `a + b + c <= 5`?",
        answer: 56,
        explanation: "Introduce slack variable `d = 5 - (a + b + c) >= 0`, turning the inequality into `a + b + c + d = 5`. Count = `C(5 + 4 - 1, 4 - 1) = C(8, 3) = (8 * 7 * 6) / 6 = 56`."
      },
      {
        id: "math-s31-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Exponential Mean & Variance Relationship",
        syllabusTopic: "Probability — Continuous",
        question: "If random variable `X ~ Exponential(lambda)` (`lambda > 0`) satisfies `Var(X) = 16`, what is its mean `E[X]`?",
        options: [
          "`2`",
          "`4`",
          "`16`",
          "`1 / 4`"
        ],
        answer: 1,
        explanation: "For Exponential(`lambda`), `E[X] = 1/lambda` and `Var(X) = 1/lambda^2 = (E[X])^2`. Given `Var(X) = 16`, `E[X] = sqrt(16) = 4`."
      },
      {
        id: "math-s31-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Planar Graph Sum of Face Degrees",
        syllabusTopic: "Graph Theory — Planarity",
        question: "A connected planar simple graph has `15` edges and `8` vertices. All faces in its planar drawing have boundary degree either `3` or `4`. Let `f_3` be the number of triangular faces and `f_4` the number of quadrilateral faces. What is `f_4`?",
        answer: 3,
        explanation: "By Euler `V - E + F = 2`: `8 - 15 + F = 2 => F = 9`, so `f_3 + f_4 = 9`. Handshaking on faces gives `3*f_3 + 4*f_4 = 2*|E| = 30`. Subtract `3(f_3 + f_4) = 27` -> `f_4 = 30 - 27 = 3` (`f_3 = 6`)."
      },
      {
        id: "math-s31-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Determinant & Matrix Properties",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` and `B` be `n x n` real matrices. Which determinant identities are ALWAYS true?",
        options: [
          "`det(A * B) = det(A) * det(B)`",
          "`det(A^T) = det(A)`",
          "`det(A + B) = det(A) + det(B)`",
          "`det(A * B) = det(B * A)`"
        ],
        answer: [0, 1, 3],
        explanation: "`det(AB) = det(A)det(B) = det(BA)` and `det(A^T) = det(A)`. Determinant is NOT additive: `det(I + I) = 2^n != 1 + 1` for `n >= 2`."
      },
      {
        id: "math-s31-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Critical Point Calculus Minima",
        syllabusTopic: "Calculus — Extrema",
        question: "What is the minimum value of `f(x) = x + (25 / x)` for `x > 0`?",
        answer: 10,
        explanation: "`f'(x) = 1 - 25/x^2 = 0 => x = 5`. Since `f''(5) = 50/125 > 0`, global minimum on `(0, inf)` is `f(5) = 5 + 5 = 10` (also directly by AM-GM `x + 25/x >= 2 sqrt(25) = 10`)."
      },
      {
        id: "math-s31-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Countable Infinite Union",
        syllabusTopic: "Set Theory",
        question: "Which operation on countably infinite sets can yield an **uncountable** set?",
        options: [
          "Finite Cartesian product `N x N`",
          "Countable union `union_{i=1}^inf N_i` of countable sets",
          "Infinite Cartesian product `N x N x N x ...` (infinite sequences of natural numbers)",
          "Set of all finite subsets of `N`"
        ],
        answer: 2,
        explanation: "`N x N`, countable unions of countable sets, and finite subsets of `N` are all countably infinite. Infinite sequences over `{0, 1}` or `N` (`{0,1}^N subseteq N^N`) are uncountable by Cantor diagonalization."
      },
      {
        id: "math-s31-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Dice Urn Conditional Prob",
        syllabusTopic: "Probability",
        question: "A box contains `3` fair coins and `1` biased coin with `P(Heads) = 1`. A coin is selected at random (`1/4` each) and flipped TWICE, yielding **Heads both times**. Express `P(Biased coin selected | HH)` as `p / q` (`gcd(p, q) = 1`). Enter `p + q`.",
        answer: 11,
        explanation: "`P(HH | Fair) = 1/4`, `P(HH | Biased) = 1`. `P(HH) = (3/4)*(1/4) + (1/4)*(1) = 3/16 + 4/16 = 7/16`. Thus `P(Biased | HH) = (4/16) / (7/16) = 4 / 7`. `p + q = 4 + 7 = 11`."
      },
      {
        id: "math-s31-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Connectivity Spanning Tree Cycle Edge",
        syllabusTopic: "Graph Theory",
        question: "If `G` is a connected undirected graph with `n` vertices and `m` edges, how many **fundamental cycles** are formed with respect to any spanning tree `T` of `G`?",
        options: [
          "`n - 1`",
          "`m - n + 1`",
          "`m - n`",
          "`n + m - 1`"
        ],
        answer: 1,
        explanation: "Every spanning tree `T` uses `n - 1` edges; each of the remaining `m - (n - 1) = m - n + 1` non-tree chords closes a unique fundamental cycle."
      },
      {
        id: "math-s31-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · System Nullity & Rank Identity",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `4 x 6` matrix and `B` be a `6 x 4` matrix. What is the **maximum possible rank** of the `4 x 4` product `A * B`?",
        answer: 4,
        explanation: "`rank(AB) <= min(rank(A), rank(B)) <= 4` since `A * B` is `4 x 4`, and equality `4` is achievable (`[I_4 | 0] * [I_4; 0] = I_4`)."
      }
    ]
  },

  // =========================================================================
  // SET 32: Mixed All-Topics Engineering Mathematics Practice XII
  // =========================================================================
  {
    setIndex: 31,
    title: "Set 32: Mixed Engineering Math XII (Logic, Relations, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF/tautology equivalence, antisymmetric relation counts, Fibonacci/Catalan combinatorics, Orthogonal subspaces, Partial derivatives & Binomial/Normal.",
    checklist: [
      "Antisymmetric relation counts (`3^(n(n-1)/2) * 2^n`) & poset bounds",
      "Matrix eigenvalues, Rank-Nullity & Cramer's rule",
      "Calculus integrals/limits & Joint/Independent distributions",
    ],
    traps: [
      "Total **antisymmetric** relations on an `n`-element set is **`2^n * 3^(n(n-1)/2)`** (each of the `n` diagonal pairs has `2` choices `{in, out}`, and each of the `C(n, 2)` unordered off-diagonal pairs `{a, b}` has `3` choices: `(a,b)` only, `(b,a)` only, or neither!).",
      "For a `2 x 2` matrix with trace `T` and determinant `D`, discriminant `T^2 - 4D < 0` yields **complex conjugate** eigenvalues, whereas `T^2 - 4D >= 0` yields real eigenvalues.",
    ],
    questions: [
      {
        id: "math-s32-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Antisymmetric Relation Count Formula",
        syllabusTopic: "Sets & Relations",
        question: "How many **reflexive AND antisymmetric** relations can be defined on a set of `3` elements (`{1, 2, 3}`)?",
        answer: 27,
        explanation: "Reflexive fixes all `3` diagonal pairs `(i, i)`. Each of the `C(3, 2) = 3` unordered off-diagonal pairs `{i, j}` has `3` antisymmetric options (`(i,j)`, `(j,i)`, or neither). Total = `3^3 = 27`."
      },
      {
        id: "math-s32-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Logic Quantifier Equivalences",
        syllabusTopic: "Propositional Logic",
        question: "Which statement is **NOT logically equivalent** to `p -> q`?",
        options: [
          "`~q -> ~p`",
          "`~p \\/ q`",
          "`~(p /\\ ~q)`",
          "`~p -> ~q`"
        ],
        answer: 3,
        explanation: "`~p -> ~q` is the **inverse** (logically equivalent to the converse `q -> p`), NOT to `p -> q`."
      },
      {
        id: "math-s32-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalue Cayley-Hamilton Trace of Inverse",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` invertible matrix with eigenvalues `1, 3, 6`. Compute `6 * trace(A^(-1))`.",
        answer: 9,
        explanation: "Eigenvalues of `A^(-1)` are `1, 1/3, 1/6`. `trace(A^(-1)) = 1 + 1/3 + 1/6 = 3 / 2`. Multiplying by `6` gives `9`."
      },
      {
        id: "math-s32-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Graph Bipartite & Triangle-Free Turan Bound",
        syllabusTopic: "Graph Theory",
        question: "Every simple undirected graph with `n = 8` vertices and NO triangles (`K_3`-free) can have at most how many edges (Mantel's Theorem `floor(n^2 / 4)`)?",
        options: [
          "`12`",
          "`16`",
          "`21`",
          "`28`"
        ],
        answer: 1,
        explanation: "Mantel's Theorem gives maximum edges in a triangle-free graph as `floor(n^2 / 4)`. For `n = 8`, `floor(64 / 4) = 16` (attained by `K_{4, 4}`)."
      },
      {
        id: "math-s32-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Trigonometric Identity",
        syllabusTopic: "Calculus — Integration",
        question: "Compute `I = (4 / pi) * integral_0^{pi / 2} cos^2(x) dx`.",
        answer: 1,
        explanation: "Average value of `cos^2(x)` on `[0, pi/2]` is `1/2`, so `integral_0^{pi/2} cos^2(x) dx = pi / 4`. Multiplying by `4 / pi` gives `1`."
      },
      {
        id: "math-s32-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial & Normal Distribution Approximation",
        syllabusTopic: "Probability — Normal & Binomial",
        question: "For Standard Normal distribution `Z ~ N(0, 1)`, which properties ALWAYS hold?",
        options: [
          "`E[Z] = 0` and `Var(Z) = 1`",
          "PDF `phi(z)` is symmetric about `0` (`phi(-z) = phi(z)`)",
          "`E[|Z|] = 0`",
          "`Z^2` follows a Chi-Square distribution with `1` degree of freedom (`E[Z^2] = 1`)"
        ],
        answer: [0, 1, 3],
        explanation: "Mean `0`, variance `1`, even PDF symmetry, and `E[Z^2] = 1` (`chi^2_1`) are all true. Note `E[|Z|] = sqrt(2 / pi) > 0`, NOT `0`!"
      },
      {
        id: "math-s32-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Pigeonhole Subset Sum",
        syllabusTopic: "Combinatorics",
        question: "What is the minimum number of numbers that must be chosen from `{1, 2, 3, ..., 20}` to guarantee that at least two chosen numbers are **consecutive** (`differ by 1`)?",
        options: [
          "`10`",
          "`11`",
          "`12`",
          "`19`"
        ],
        answer: 1,
        explanation: "Partition `{1..20}` into `10` adjacent pairs `{1,2}, {3,4}, ..., {19,20}`. Picking `10 + 1 = 11` elements guarantees two from the same pair."
      },
      {
        id: "math-s32-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Conditional Probability Geometric Die",
        syllabusTopic: "Probability — Conditional Probability",
        question: "A fair die is rolled once. Given that the number rolled is **even** (`{2, 4, 6}`), what is `6 * P(roll is > 3 | roll is even)`?",
        answer: 4,
        explanation: "Conditioned on `{2, 4, 6}`, `{4, 6}` satisfy `> 3`, giving probability `2 / 3`. Multiplying by `6` gives `6 * (2 / 3) = 4`."
      },
      {
        id: "math-s32-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Vector Space Dimension of Symmetric Matrices",
        syllabusTopic: "Linear Algebra",
        question: "What is the dimension of the vector space of all `4 x 4` **real symmetric matrices** (`A^T = A`) over `R`?",
        options: [
          "`4`",
          "`6`",
          "`10`",
          "`16`"
        ],
        answer: 2,
        explanation: "A `4 x 4` symmetric matrix is completely determined by its `4` diagonal entries and `C(4, 2) = 6` upper-triangular entries, giving dimension `n(n + 1) / 2 = 4 * 5 / 2 = 10`."
      },
      {
        id: "math-s32-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Mean, Variance & Correlation Coefficient",
        syllabusTopic: "Statistics",
        question: "Five numbers `{10, 12, 14, 16, 18}` have mean `14`. What is their **population variance** (`sum (x_i - mu)^2 / 5`)?",
        answer: 8,
        explanation: "Deviations from `14`: `{-4, -2, 0, +2, +4}`. Squared deviations: `{16, 4, 0, 4, 16}` summing to `40`. Population variance = `40 / 5 = 8`."
      },
      {
        id: "math-s32-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Lattice Meet & Join Commutativity",
        syllabusTopic: "Posets & Lattices",
        question: "In any bounded distributive lattice `(L, <=)` with elements `0` and `1`, if an element `a` has a complement `a'`, how many distinct complements can `a` have?",
        options: [
          "At most `1` (complements are **unique** in a distributive lattice)",
          "Up to `|L| - 2`",
          "Exactly `2`",
          "None — distributive lattices cannot be complemented"
        ],
        answer: 0,
        explanation: "In a **distributive** lattice, if both `b` and `c` are complements of `a`, then `b = b /\\ (a \\/ c) = (b /\\ a) \\/ (b /\\ c) = 0 \\/ (b /\\ c) = (a /\\ c) \\/ (b /\\ c) = (a \\/ b) /\\ c = 1 /\\ c = c`, proving uniqueness."
      },
      {
        id: "math-s32-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Partial Derivative Chain Rule",
        syllabusTopic: "Calculus — Chain Rule",
        question: "Let `z = x^2 + 3*y^2`, where `x(t) = 2*t` and `y(t) = t^2`. Compute `dz / dt` evaluated at `t = 1`.",
        answer: 20,
        explanation: "`z(t) = (2t)^2 + 3(t^2)^2 = 4t^2 + 3t^4`. Derivative `dz/dt = 8t + 12t^3`. At `t = 1`, `dz/dt = 8 + 12 = 20`."
      },
      {
        id: "math-s32-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Tree Centers",
        syllabusTopic: "Graph Theory — Trees",
        question: "How many **centers** (vertices minimizing maximum distance to all other vertices) can any finite undirected tree `T` have?",
        options: [
          "Always exactly `1`",
          "Either **`1` or `2`** (and if `2`, they must be adjacent!)",
          "Between `1` and `n / 2`",
          "Up to `n - 1`"
        ],
        answer: 1,
        explanation: "Peeling leaves iteratively from any tree terminates with either `1` vertex (even diameter) or `2` adjacent vertices joined by an edge (odd diameter)."
      },
      {
        id: "math-s32-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Counting Derangements Exact `D_4`",
        syllabusTopic: "Combinatorics",
        question: "Four friends place their `4` distinct hats in a box and draw one uniformly at random. In how many permutations of the `4` hats does **AT LEAST ONE** friend get their own hat?",
        answer: 15,
        explanation: "Total permutations = `4! = 24`. Derangements (`0` fixed points) `D_4 = 9`. Hence permutations with `>= 1` fixed point = `24 - 9 = 15`."
      },
      {
        id: "math-s32-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Diagonalization & Jordan Form",
        syllabusTopic: "Linear Algebra",
        question: "Consider the `2 x 2` matrix `A = [[3, 1], [0, 3]]`. Which statements are **TRUE**?",
        options: [
          "`A` has repeated eigenvalue `lambda = 3` with algebraic multiplicity `2`",
          "The geometric multiplicity of `lambda = 3` (dimension of eigenspace `null(A - 3I)`) is `1`",
          "`A` is **diagonalizable** over `R`",
          "`det(A) = 9` and `trace(A) = 6`"
        ],
        answer: [0, 1, 3],
        explanation: "`A - 3I = [[0, 1], [0, 0]]` has `rank = 1`, so `nullity = 2 - 1 = 1 < 2` (`GM < AM`). Therefore `A` is NOT diagonalizable. Meanwhile `trace = 6` and `det = 9`."
      },
      {
        id: "math-s32-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Uniform PDF Conditional Expectation",
        syllabusTopic: "Probability — Continuous RVs",
        question: "Let `X ~ Uniform(0, 12)`. What is the conditional expectation `E[X | X > 4]`?",
        answer: 8,
        explanation: "Conditioned on `X > 4`, `X` is uniformly distributed over `[4, 12]`, whose mean is `(4 + 12) / 2 = 8`."
      },
      {
        id: "math-s32-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Calculus Limit `sin(x)/x` Variant",
        syllabusTopic: "Calculus — Limits",
        question: "What is `lim_{x -> inf} ( x * sin(1 / x) )`?",
        options: [
          "`0`",
          "`1`",
          "`infinity`",
          "Does not exist"
        ],
        answer: 1,
        explanation: "Substitute `t = 1 / x`: as `x -> inf`, `t -> 0^+`, giving `lim_{t -> 0} sin(t) / t = 1`."
      },
      {
        id: "math-s32-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Relation Bijection Self-Inverse Involution",
        syllabusTopic: "Functions",
        question: "How many **bijections** exist from a `5`-element set onto itself?",
        answer: 120,
        explanation: "Number of bijections on `n` elements equals `n! = 5! = 120`."
      },
      {
        id: "math-s32-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Propositional Logic Contingency vs Tautology",
        syllabusTopic: "Propositional Logic",
        question: "The formula `((p -> q) /\\ (q -> p)) <-> (p <-> q)` is:",
        options: [
          "A tautology",
          "A contradiction",
          "A satisfiable non-tautology (contingency)",
          "Equivalent to `~p /\\ ~q`"
        ],
        answer: 0,
        explanation: "Biconditional `p <-> q` is by definition equivalent to `(p -> q) /\\ (q -> p)`, making this biconditional equivalence a tautology."
      },
      {
        id: "math-s32-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalue Product `A` Inverse",
        syllabusTopic: "Linear Algebra",
        question: "If a `3 x 3` invertible matrix `A` has `det(A) = 5`, what is `det(2 * A)`?",
        answer: 40,
        explanation: "`det(2 * A) = 2^3 * det(A) = 8 * 5 = 40`."
      }
    ]
  },

  // =========================================================================
  // SET 33: Mixed All-Topics Engineering Mathematics Practice XIII
  // =========================================================================
  {
    setIndex: 32,
    title: "Set 33: Mixed Engineering Math XIII (Logic, Combinatorics, Graphs, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Predicate domain shifts, Catalan & Lattice paths, Chromatic number of bipartite/planar, Rank of transpose sums, Calculus integration & Joint Binomial/Poisson.",
    checklist: [
      "Predicate logic inferences, Partition counting & Chromatic bounds",
      "Matrix rank, Nullspace orthogonal complement & Singular values",
      "Taylor polynomials, Maxima/Minima & Expected Values",
    ],
    traps: [
      "The **row space** and **null space** of ANY real matrix `A` are orthogonal complements (`dim(rowSpace) + dim(nullSpace) = n`, `rowSpace perp nullSpace`)!",
      "A bipartite graph can have chromatic number `1` (if it has **0 edges**!) or `2` (if it has at least `1` edge).",
    ],
    questions: [
      {
        id: "math-s33-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Fundamental Subspaces Orthogonality",
        syllabusTopic: "Linear Algebra — Four Subspaces",
        question: "Which two of the four fundamental subspaces of an `m x n` real matrix `A` are **orthogonal complements** in `R^n`?",
        options: [
          "Column space `C(A)` and Null space `N(A)`",
          "Row space `C(A^T)` and Null space `N(A)`",
          "Row space `C(A^T)` and Left null space `N(A^T)`",
          "Column space `C(A)` and Row space `C(A^T)`"
        ],
        answer: 1,
        explanation: "Since `A x = 0` means every row of `A` is orthogonal to `x`, `N(A)` is the orthogonal complement of `C(A^T)` in `R^n`."
      },
      {
        id: "math-s33-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Catalan Balanced Parentheses",
        syllabusTopic: "Combinatorics",
        question: "How many valid strings of `3` pairs of balanced parentheses (`length = 6`, such as `((()))` and `()()()`) exist?",
        answer: 5,
        explanation: "Catalan number `C_3 = (6!) / (4! * 3!) = 720 / (24 * 6) = 5`."
      },
      {
        id: "math-s33-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Conditional Expectation Linearity",
        syllabusTopic: "Probability — Expectation",
        question: "A random bitstring of length `20` has each bit chosen independently as `1` with probability `p = 0.25` and `0` with probability `0.75`. Let `X` be the number of adjacent `01` pairs `(bit_i = 0, bit_{i+1} = 1)`. Compute `16 * E[X]`.",
        answer: 57,
        explanation: "There are `19` adjacent index pairs `(i, i+1)`. For each `i`, `P(bit_i = 0 and bit_{i+1} = 1) = (3/4)*(1/4) = 3/16`. By linearity of expectation, `E[count] = 19 * 3 / 16 = 57 / 16`, so `16 * E = 57`."
      },
      {
        id: "math-s33-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Disjunctive Normal Form",
        syllabusTopic: "Propositional Logic",
        question: "In the truth table of a Boolean function `f(x, y, z)`, if `f` evaluates to `1` on `5` rows and `0` on `3` rows, how many maxterms appear in its **Principal Conjunctive Normal Form (PCNF)**?",
        options: [
          "`3`",
          "`5`",
          "`8`",
          "`2`"
        ],
        answer: 0,
        explanation: "PCNF multiplies one maxterm for each row where `f` evaluates to `0` (`3` rows -> `3` maxterms; PDNF sums `5` minterms)."
      },
      {
        id: "math-s33-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Even Polynomial",
        syllabusTopic: "Calculus — Integration",
        question: "Compute `integral_{-1}^{1} ( 5*x^4 + 7*x^3 + 3*x^2 - 9*x + 1 ) dx`.",
        answer: 6,
        explanation: "Odd powers `7x^3` and `-9x` integrate to `0` on `[-1, 1]`. Remaining: `2 * integral_0^1 (5x^4 + 3x^2 + 1) dx = 2 * [x^5 + x^3 + x]_0^1 = 2 * (1 + 1 + 1) = 6`."
      },
      {
        id: "math-s33-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Planarity & Euler Formula",
        syllabusTopic: "Graph Theory",
        question: "For any simple connected planar graph `G` (`V >= 3` vertices, `E` edges), which inequalities MUST hold?",
        options: [
          "`E <= 3V - 6`",
          "At least one vertex has degree **`<= 5`**",
          "Every planar graph is **5-colorable** (in fact 4-colorable)",
          "`E <= 2V - 4` ALWAYS holds even when triangles are present"
        ],
        answer: [0, 1, 2],
        explanation: "Every connected planar simple graph (`V >= 3`) obeys `E <= 3V - 6`, forcing average degree `< 6` (so `min_deg <= 5`), and is 4-colorable (and easily 5-colorable). `E <= 2V - 4` requires `G` to be **triangle-free** (`K_4` has `V=4, E=6 > 2(4)-4 = 4`)."
      },
      {
        id: "math-s33-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Normal Z-Score Linear Transformation",
        syllabusTopic: "Probability — Normal",
        question: "Exam scores follow `X ~ Normal(mu = 70, sigma = 10)`. A score `X = 85` corresponds to what standard `Z`-score?",
        options: [
          "`1.5`",
          "`0.15`",
          "`2.25`",
          "`-1.5`"
        ],
        answer: 0,
        explanation: "`Z = (X - mu) / sigma = (85 - 70) / 10 = 15 / 10 = 1.5`."
      },
      {
        id: "math-s33-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Lattice Poset Hasse Cover Edges",
        syllabusTopic: "Posets & Lattices",
        question: "How many edges are in the Hasse diagram of the power-set lattice `(P({1, 2, 3, 4}), subseteq)` (i.e., `4`-dimensional hypercube `Q_4`)?",
        answer: 32,
        explanation: "Each subset of size `k` links upward to `4 - k` supersets of size `k + 1`. Sum `sum_{k=0}^3 C(4, k) * (4 - k) = 4 * 2^3 = 32`."
      },
      {
        id: "math-s33-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Eigenvalues of Rank-1 Update",
        syllabusTopic: "Linear Algebra",
        question: "Consider the `3 x 3` all-ones matrix `J = [[1,1,1],[1,1,1],[1,1,1]]`. What are the eigenvalues of `J`?",
        options: [
          "`3, 0, 0`",
          "`1, 1, 1`",
          "`3, 3, 3`",
          "`1, 0, 0`"
        ],
        answer: 0,
        explanation: "`J` has rank `1`, so two eigenvalues are `0`, and `J [1,1,1]^T = 3 [1,1,1]^T` gives the non-zero eigenvalue `3` (`= trace(J)`)."
      },
      {
        id: "math-s33-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Maclaurin Derivative Value",
        syllabusTopic: "Calculus — Derivatives",
        question: "Let `f(x) = ln(x^2 + 1)`. Evaluate `f'(2)` multiplied by `5` (`5 * f'(2)`).",
        answer: 4,
        explanation: "`f'(x) = (2x) / (x^2 + 1)`. At `x = 2`, `f'(2) = 4 / 5`. Multiplying by `5` gives `4`."
      },
      {
        id: "math-s33-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Relations Number of Partition Blocks",
        syllabusTopic: "Relations",
        question: "Let `R` be an equivalence relation on `S = {1, 2, 3, 4, 5}` generating equivalence classes `[1] = {1, 3}` and `[2] = {2, 4, 5}`. How many ordered pairs `(a, b)` belong to `R`?",
        options: [
          "`5`",
          "`13`",
          "`10`",
          "`25`"
        ],
        answer: 1,
        explanation: "Pairs inside `[1]` count `2^2 = 4`; pairs inside `[2]` count `3^2 = 9`. Total ordered pairs in `R` = `4 + 9 = 13`."
      },
      {
        id: "math-s33-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Rook / Matrix Permutations",
        syllabusTopic: "Combinatorics",
        question: "How many `5`-letter words (not necessarily English) of distinct letters from `{A, B, C, D, E, F, G}` (`7` letters) begin with a vowel (`A` or `E`)?",
        answer: 720,
        explanation: "First letter has `2` vowel choices (`A` or `E`); remaining `4` positions pick distinct letters from the remaining `6`: `2 * 6 * 5 * 4 * 3 = 2 * 360 = 720`."
      },
      {
        id: "math-s33-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Joint Independence Factoring",
        syllabusTopic: "Probability — Independence",
        question: "Continuous random variables `(X, Y)` have joint PDF `f(x, y) = 4*x*y` on `0 <= x <= 1, 0 <= y <= 1` (`0` elsewhere). Are `X` and `Y` independent?",
        options: [
          "Yes, because the support `[0, 1] x [0, 1]` is a rectangle AND `f(x, y) = (2x) * (2y)` factors into `f_X(x) * f_Y(y)`",
          "No, because `x*y` multiplies `x` and `y` together",
          "No, because `E[XY] != 0`",
          "Cannot be determined from `f(x, y)`"
        ],
        answer: 0,
        explanation: "Both marginals integrate to `f_X(x) = 2x` and `f_Y(y) = 2y` over product support `[0, 1]^2`, and `f(x, y) = f_X(x) f_Y(y)` proves independence."
      },
      {
        id: "math-s33-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Linear System Orthogonal Dot Product",
        syllabusTopic: "Linear Algebra",
        question: "Let `A = [[1, 2], [3, k]]`. For what real value of `k` does `A` fail to be invertible (`det(A) = 0`)?",
        answer: 6,
        explanation: "`det(A) = 1 * k - 2 * 3 = k - 6 = 0 => k = 6`."
      },
      {
        id: "math-s33-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Predicate Logic Validity Counterexamples",
        syllabusTopic: "Predicate Logic",
        question: "Over the domain of integers `Z`, which statements evaluate to **TRUE**?",
        options: [
          "`forall x exists y (x + y = 5)`",
          "`exists y forall x (x * y = 0)`",
          "`forall x exists y (x * y = 1)`",
          "`exists x forall y (x + y = y)`"
        ],
        answer: [0, 1, 3],
        explanation: "In `Z`, `y = 5 - x` makes `x + y = 5`; `y = 0` makes `x * 0 = 0`; `x = 0` makes `0 + y = y`. Option C fails for `x = 2` since `2 * y = 1` has no integer solution `y in Z`!"
      },
      {
        id: "math-s33-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Counting Number of Spanning Trees",
        syllabusTopic: "Graph Theory — Trees",
        question: "Take complete graph `K_4` (`6` edges) and remove ONE edge (`K_4 - e`, diamond graph with `4` vertices and `5` edges). How many distinct **spanning trees** exist in `K_4 - e`?",
        answer: 8,
        explanation: "A spanning tree on `4` vertices has `3` edges. Total `3`-edge subsets of `5` edges = `C(5, 3) = 10`. Among these, there are `2` triangles (`K_3` cycles of `3` edges), leaving `10 - 2 = 8` spanning trees."
      },
      {
        id: "math-s33-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Continuity Differentiability Absolute Value",
        syllabusTopic: "Calculus — Continuity",
        question: "At how many points on the real line `R` does `f(x) = |x - 1| + |x + 3|` fail to be **differentiable**?",
        options: [
          "`0`",
          "`1`",
          "`2`",
          "`3`"
        ],
        answer: 2,
        explanation: "Sharp corners occur precisely at the zeros inside each absolute value term: `x = 1` and `x = -3` (`2` points of non-differentiability)."
      },
      {
        id: "math-s33-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Binomial Failure Probability Exact",
        syllabusTopic: "Probability — Binomial",
        question: "A system has `3` independent identical components in **parallel** (the system succeeds if AT LEAST ONE component succeeds). Each component has failure probability `0.2`. Compute `1000 * P(System succeeds)`.",
        answer: 992,
        explanation: "System fails iff all `3` components fail: `0.2^3 = 0.008`. Thus `P(System succeeds) = 1 - 0.008 = 0.992`. Multiplying by `1000` gives `992`."
      },
      {
        id: "math-s33-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Function Bijective Composition",
        syllabusTopic: "Functions",
        question: "Suppose `g: A -> B` and `f: B -> C` are functions, and the composition `(f o g): A -> C` is **injective (one-to-one)**. Which conclusion MUST hold?",
        options: [
          "`f` MUST be injective",
          "`g` MUST be injective",
          "Both `f` and `g` MUST be bijective",
          "`g` MUST be surjective"
        ],
        answer: 1,
        explanation: "If `g(x) = g(y)`, then `f(g(x)) = f(g(y))`, so injectivity of `f o g` forces `x = y` — proving `g` MUST be injective (whereas `f` need only be injective on `range(g)`)."
      },
      {
        id: "math-s33-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Trace Determinant Inverse",
        syllabusTopic: "Linear Algebra",
        question: "If `A` is a `2 x 2` matrix with `trace(A) = 7` and `det(A) = 12`, compute `trace(A^2)` (`lambda_1^2 + lambda_2^2`).",
        answer: 25,
        explanation: "`lambda_1 + lambda_2 = 7` and `lambda_1 * lambda_2 = 12` (`{3, 4}`). `trace(A^2) = 3^2 + 4^2 = 9 + 16 = 25`."
      }
    ]
  },

  // =========================================================================
  // SET 34: Mixed All-Topics Engineering Mathematics Practice XIV
  // =========================================================================
  {
    setIndex: 33,
    title: "Set 34: Mixed Engineering Math XIV (Logic, Combinatorics, Graphs, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF resolution, Pigeonhole Generalized (`ceil(N/k)`), Planar/Bipartite Edge Chromatic, Gram-Schmidt/QR, Multivariate Taylor/Chain & Joint Variance.",
    checklist: [
      "Generalized Pigeonhole, Inclusion-Exclusion & Set Partitions",
      "Matrix orthogonal projections, Nullity & Diagonalization",
      "Integrals, Partial Extrema & Conditional/Joint Probability",
    ],
    traps: [
      "For symmetric matrix `A` with distinct eigenvalues, eigenvectors from distinct eigenspaces are **automatically orthogonal**, not just linearly independent!",
      "`P(A | B) + P(~A | B) = 1` ALWAYS holds for conditional probability on the same conditioning event `B` (`P(B) > 0`), whereas `P(A | B) + P(A | ~B) = 1` does NOT generally hold!",
    ],
    questions: [
      {
        id: "math-s34-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Conditional Probability Complement Trap",
        syllabusTopic: "Probability — Conditional Probability",
        question: "Given events `A, B` with `0 < P(B) < 1`, which identity ALWAYS holds?",
        options: [
          "`P(A | B) + P(A | ~B) = 1`",
          "`P(A | B) + P(~A | B) = 1`",
          "`P(A | B) = P(B | A)`",
          "`P(A union B | C) = P(A | C) + P(B | C)`"
        ],
        answer: 1,
        explanation: "Conditioning on a fixed event `B` yields a valid probability measure `P(. | B)`, so complementary outcomes `A` and `~A` satisfy `P(A | B) + P(~A | B) = 1`."
      },
      {
        id: "math-s34-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Generalized Pigeonhole Principle",
        syllabusTopic: "Combinatorics — Pigeonhole",
        question: "What is the minimum number of students needed in a room so that at least **`5`** students are guaranteed to share the SAME birth month (`12` months)?",
        answer: 49,
        explanation: "By Generalized Pigeonhole Principle (`ceil(N / 12) >= 5`), worst-case balanced distribution allows `4` per month = `48`; adding `1` (`12 * 4 + 1 = 49`) forces at least one month to have `5`."
      },
      {
        id: "math-s34-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Linear Algebra Orthogonal Eigenvalue Sum",
        syllabusTopic: "Linear Algebra",
        question: "Let `A = [[5, 2], [2, 2]]` (real symmetric). Compute `det(A^2)`.",
        answer: 36,
        explanation: "`det(A) = 5*2 - 2*2 = 10 - 4 = 6`. Thus `det(A^2) = (det A)^2 = 6^2 = 36`."
      },
      {
        id: "math-s34-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Logic Absorption & Idempotence",
        syllabusTopic: "Propositional Logic",
        question: "Using Boolean algebra **Absorption Law**, the expression `(p /\\ (p \\/ q)) \\/ (p /\\ ~q)` simplifies to:",
        options: [
          "`p`",
          "`q`",
          "`p /\\ q`",
          "`p \\/ q`"
        ],
        answer: 0,
        explanation: "`p /\\ (p \\/ q)` absorbs directly to `p`, and `p \\/ (p /\\ ~q)` also absorbs to `p`."
      },
      {
        id: "math-s34-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Definite Integral Power Substitution",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate the definite integral `I = integral_0^4 ( 3 * sqrt(x) ) dx`.",
        answer: 16,
        explanation: "`3 * [x^(3/2) / (3/2)]_0^4 = 2 * [x^(3/2)]_0^4 = 2 * (8 - 0) = 16`."
      },
      {
        id: "math-s34-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Connectivity & Edge Bridges",
        syllabusTopic: "Graph Theory",
        question: "Which statements about a connected undirected graph `G = (V, E)` are **TRUE**?",
        options: [
          "Every edge of a **tree** is a bridge (cut edge)",
          "An edge `e` is a bridge iff `e` belongs to NO simple cycle in `G`",
          "If every vertex of `G` has **even degree >= 2**, `G` contains NO bridges",
          "Every bipartite graph is a tree"
        ],
        answer: [0, 1, 2],
        explanation: "Tree edges aren't in cycles -> all bridges. An edge is a bridge iff on no cycle. If all degrees are even, `G` has an Euler circuit so every edge lies on a cycle/closed walk, preventing bridges (otherwise cutting a bridge leaves two odd-sum components, impossible!). Bipartite `C_4` is not a tree."
      },
      {
        id: "math-s34-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous PDF Expectation Computation",
        syllabusTopic: "Probability — Continuous Expectation",
        question: "Continuous RV `X` has density `f(x) = 3 * x^2` on `[0, 1]` and `0` elsewhere. What is `E[X]`?",
        options: [
          "`1 / 2`",
          "`2 / 3`",
          "`3 / 4`",
          "`1 / 4`"
        ],
        answer: 2,
        explanation: "`E[X] = integral_0^1 x * (3x^2) dx = integral_0^1 3x^3 dx = [3 * x^4 / 4]_0^1 = 3 / 4`."
      },
      {
        id: "math-s34-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Derangement & Cycle Structure",
        syllabusTopic: "Combinatorics",
        question: "How many distinct **equivalence relations** (partitions) exist on a `3`-element set `{a, b, c}` (`Bell number B_3`)?",
        answer: 5,
        explanation: "Partitions of `{a, b, c}`: `{{a,b,c}}` (1), `{{a},{b,c}}` / `{{b},{a,c}}` / `{{c},{a,b}}` (3), and `{{a},{b},{c}}` (1). Total `B_3 = 5`."
      },
      {
        id: "math-s34-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Linear System Unique vs No Solution",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `4 x 4` matrix and `b != 0` in `R^4`. If `rank(A) = 3` and `rank([A | b]) = 4`, how many solutions does `A x = b` possess?",
        options: [
          "Unique solution",
          "Infinitely many solutions",
          "**Zero solutions (inconsistent)**",
          "Exactly `4` solutions"
        ],
        answer: 2,
        explanation: "By Rouche-Capelli theorem, `rank(A) < rank([A | b])` means `b` does NOT lie in the column space of `A`, so the system is inconsistent (`0` solutions)."
      },
      {
        id: "math-s34-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Variance of Bernoulli Indicator Sum",
        syllabusTopic: "Probability — Binomial Variance",
        question: "Let `X` be the number of `6`s obtained in `180` independent rolls of a fair `6`-sided die (`p = 1/6`). What is the **variance** `Var(X)`?",
        answer: 25,
        explanation: "`X ~ Bin(180, 1/6)`. `Var(X) = n * p * (1 - p) = 180 * (1/6) * (5/6) = 30 * (5/6) = 25` (`sigma = 5`)."
      },
      {
        id: "math-s34-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Directional Limit Non-Existence",
        syllabusTopic: "Calculus — Limits",
        question: "For `f(x, y) = (x * y) / (x^2 + y^2)` (`(x, y) != (0, 0)`), what happens as `(x, y) -> (0, 0)`?",
        options: [
          "Limit exists and equals `0`",
          "Limit exists and equals `1 / 2`",
          "Limit **does NOT exist** (approaching along `y = 0` gives `0`, while along `y = x` gives `1 / 2`)",
          "Limit is `+infinity`"
        ],
        answer: 2,
        explanation: "Along `y = m*x`, `f(x, mx) = m / (1 + m^2)`, which depends on slope `m` (`0` for `m=0`, `1/2` for `m=1`), proving the 2D limit does not exist."
      },
      {
        id: "math-s34-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Reflexive Relations Count",
        syllabusTopic: "Relations",
        question: "How many distinct **reflexive** binary relations exist on a set with `3` elements?",
        answer: 64,
        explanation: "Total ordered pairs = `3^2 = 9`. Reflexive fixes `3` diagonal pairs `(i, i)`, leaving `9 - 3 = 6` free off-diagonal pairs (`2^6 = 64` relations)."
      },
      {
        id: "math-s34-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Poisson Distribution Additivity & Conditional",
        syllabusTopic: "Probability — Poisson",
        question: "Emails arrive as independent Poisson processes at rates `lambda_1 = 3/hr` (personal) and `lambda_2 = 7/hr` (work). Given that **exactly `5` total emails arrived** in an hour, what is the conditional distribution of the number of personal emails `X`?",
        options: [
          "`Poisson(3)`",
          "`Binomial(n = 5, p = 3 / 10 = 0.3)`",
          "`Uniform{0, 1, ..., 5}`",
          "`Exponential(3/10)`"
        ],
        answer: 1,
        explanation: "Splitting a merged Poisson process (`lambda_1 + lambda_2 = 10`) conditioned on total count `N = 5` yields `Binomial(n = 5, p = lambda_1 / (lambda_1 + lambda_2) = 0.3)`."
      },
      {
        id: "math-s34-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Nullspace Dimension",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` matrix with row 3 equal to `2 * (row 1) + 3 * (row 2)`, and rows 1 and 2 linearly independent (`[1, 0, 1]` and `[0, 1, 2]`). What is `nullity(A)`?",
        answer: 1,
        explanation: "Since rows 1 & 2 are linearly independent and row 3 is a linear combination of them, `rank(A) = 2`. By Rank-Nullity, `nullity(A) = 3 - 2 = 1`."
      },
      {
        id: "math-s34-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Lattice & Tree Formulas",
        syllabusTopic: "Graph Theory & Combinatorics",
        question: "Which counting formulas are **TRUE**?",
        options: [
          "Number of labeled spanning trees on `K_n` is `n^(n - 2)` (Cayley's formula)",
          "Number of binary trees (unlabeled shape) on `n` nodes is the `n`-th Catalan number `C(2n, n) / (n + 1)`",
          "Number of handshakes among `n` people (each shaking once with everyone else) is `n(n - 1) / 2`",
          "Number of edges in complete bipartite graph `K_{m, n}` is `m + n`"
        ],
        answer: [0, 1, 2],
        explanation: "Cayley's formula `n^(n-2)`, Catalan `C_n`, and `C(n, 2)` handshakes are all exact. Complete bipartite `K_{m, n}` has **`m * n`** edges, NOT `m + n`!"
      },
      {
        id: "math-s34-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Taylor Approximation Derivative Order",
        syllabusTopic: "Calculus — Derivatives",
        question: "Let `f(x) = e^(3x) * cos(2x)`. Evaluate `f'(0)`.",
        answer: 3,
        explanation: "`f'(x) = 3 e^(3x) cos(2x) - 2 e^(3x) sin(2x)`. At `x = 0`: `3(1)(1) - 2(1)(0) = 3`."
      },
      {
        id: "math-s34-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · First-Order Predicate Validity",
        syllabusTopic: "Predicate Logic",
        question: "Which statement is ALWAYS a valid logical implication (`True` for every predicate `P, Q` and non-empty domain)?",
        options: [
          "`(forall x P(x) \\/ forall x Q(x)) -> forall x (P(x) \\/ Q(x))`",
          "`forall x (P(x) \\/ Q(x)) -> (forall x P(x) \\/ forall x Q(x))`",
          "`exists x P(x) -> forall x P(x)`",
          "`(exists x P(x) /\\ exists x Q(x)) -> exists x (P(x) /\\ Q(x))`"
        ],
        answer: 0,
        explanation: "If every `x` satisfies `P` (or every `x` satisfies `Q`), then certainly every `x` satisfies `P \\/ Q`. The converse fails (e.g. `Even(x) \\/ Odd(x)` holds for all integers, yet neither `forall x Even(x)` nor `forall x Odd(x)` holds)."
      },
      {
        id: "math-s34-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Recurrence Relation Solving Exact Term",
        syllabusTopic: "Combinatorics — Recurrences",
        question: "Define `a_0 = 1, a_1 = 2` and `a_n = 2*a_{n-1} + 3*a_{n-2}` for `n >= 2`. Compute `a_4`.",
        answer: 61,
        explanation: "`a_2 = 2(2) + 3(1) = 7`; `a_3 = 2(7) + 3(2) = 14 + 6 = 20`; `a_4 = 2(20) + 3(7) = 40 + 21 = 61`."
      },
      {
        id: "math-s34-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Sample Mean & Covariance Identity",
        syllabusTopic: "Statistics",
        question: "Given `n` paired samples `(x_i, y_i)`, if Pearson correlation coefficient `r = +1`, then every data point `(x_i, y_i)` lies:",
        options: [
          "On a circle",
          "Strictly on a straight line with **positive slope** (`y = m*x + c, m > 0`)",
          "Strictly on a horizontal line (`m = 0`)",
          "With half above and half below `y = x`"
        ],
        answer: 1,
        explanation: "`r = +1` (equality in Cauchy-Schwarz!) holds iff `y_i = m x_i + c` with `m > 0`."
      },
      {
        id: "math-s34-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Chromatic Complete Bipartite",
        syllabusTopic: "Graph Theory",
        question: "Let `G` be a forest (acyclic simple undirected graph) with `15` vertices and `11` edges. How many **connected components (trees)** does `G` contain?",
        answer: 4,
        explanation: "A forest with `V` vertices and `k` tree components has `E = V - k` edges. Thus `11 = 15 - k => k = 4` components."
      }
    ]
  },

  // =========================================================================
  // SET 35: Mixed All-Topics Engineering Mathematics Practice XV
  // =========================================================================
  {
    setIndex: 34,
    title: "Set 35: Mixed Engineering Math XV (Logic, Posets, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Boolean/Tautology laws, Function onto counts, Planar/Coloring invariants, Eigenvalues of powers/polynomials, Definite integrals, Bayes & Joint Expectation.",
    checklist: [
      "Logic laws, Function/Relation counting & Poset chains/antichains",
      "Matrix rank, Eigenvalues & Orthogonal projections",
      "Integrals, Calculus limits & Probability expectation/variance",
    ],
    traps: [
      "Remember `rank(A) = rank(A^T) = rank(A^T A) = rank(A A^T)` holds for EVERY real matrix `A` (even non-square!).",
      "In Joint Probability `Var(X + Y) = Var(X) + Var(Y) + 2*Cov(X, Y)`, whereas **`Var(X - Y) = Var(X) + Var(Y) - 2*Cov(X, Y)`** (`+Var(Y)`, NOT `-Var(Y)`!).",
    ],
    questions: [
      {
        id: "math-s35-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Variance of Difference With Covariance",
        syllabusTopic: "Probability — Covariance",
        question: "If random variables `X` and `Y` have `Var(X) = 10`, `Var(Y) = 12`, and `Cov(X, Y) = -4`, what is `Var(X - Y)`?",
        options: [
          "`14`",
          "`30`",
          "`6`",
          "`22`"
        ],
        answer: 1,
        explanation: "`Var(X - Y) = Var(X) + Var(Y) - 2*Cov(X, Y) = 10 + 12 - 2(-4) = 22 + 8 = 30`."
      },
      {
        id: "math-s35-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Inclusion-Exclusion Three Subjects",
        syllabusTopic: "Combinatorics",
        question: "Among `50` integers `{1, 2, ..., 50}`, how many are divisible by **`2` OR `5`** (inclusive)?",
        answer: 30,
        explanation: "`floor(50/2) + floor(50/5) - floor(50/10) = 25 + 10 - 5 = 30`."
      },
      {
        id: "math-s35-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Polynomial Eigenvalue Evaluation",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` matrix with eigenvalues `1, 2, 3`. Let `B = A^2 - 2*A + 5*I`. What is `trace(B)`?",
        answer: 17,
        explanation: "Eigenvalues of `B` are `p(lambda) = lambda^2 - 2*lambda + 5`: `p(1)=1-2+5=4`, `p(2)=4-4+5=5`, `p(3)=9-6+5=8`. `trace(B) = 4 + 5 + 8 = 17`."
      },
      {
        id: "math-s35-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Dilworth's Theorem Poset Chains & Antichains",
        syllabusTopic: "Posets & Lattices",
        question: "According to **Dilworth's Theorem**, in any finite partially ordered set `(P, <=)`, the **minimum number of disjoint chains** that partition `P` equals:",
        options: [
          "The length of the longest chain",
          "The **maximum size of an antichain** in `P`",
          "The total number of minimal elements",
          "`log2(|P|)`"
        ],
        answer: 1,
        explanation: "Dilworth's Theorem states min chain-partition count = max antichain cardinality (dual to Mirsky's theorem: max chain size = min antichain-partition count)."
      },
      {
        id: "math-s35-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Partial Maxima Critical Value",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> 2} ( (x^3 - 8) / (x^2 - 4) )`.",
        answer: 3,
        explanation: "Factor `(x - 2)(x^2 + 2x + 4) / ((x - 2)(x + 2))` -> at `x = 2`, `(4 + 4 + 4) / (2 + 2) = 12 / 4 = 3`."
      },
      {
        id: "math-s35-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Logic De Morgan & Equivalence Laws",
        syllabusTopic: "Propositional Logic",
        question: "Which propositional equivalences are ALWAYS valid?",
        options: [
          "`p \\/ (q /\\ r) <-> (p \\/ q) /\\ (p \\/ r)`",
          "`p /\\ (q \\/ r) <-> (p /\\ q) \\/ (p /\\ r)`",
          "`~(p <-> q) <-> (p <-> ~q)`",
          "`(p -> q) <-> (q -> p)`"
        ],
        answer: [0, 1, 2],
        explanation: "Distributive laws of `/\\` and `\\/` hold mutually, and negating a biconditional equals `p XOR q` (`p <-> ~q`). Implication is NOT symmetric (`(p->q) != (q->p)`)."
      },
      {
        id: "math-s35-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Geometric Distribution Memoryless Property",
        syllabusTopic: "Probability — Discrete",
        question: "Suppose `X ~ Geometric(p = 0.2)` counts trials until the first success. What is `P(X > 7 | X > 3)`?",
        options: [
          "`0.8^4`",
          "`0.8^7`",
          "`0.2^4`",
          "`1 - 0.8^4`"
        ],
        answer: 0,
        explanation: "By the memoryless property of the Geometric distribution, `P(X > 7 | X > 3) = P(X > 4) = (1 - p)^4 = 0.8^4`."
      },
      {
        id: "math-s35-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Chromatic Edge-Number K-Partite",
        syllabusTopic: "Graph Theory — Coloring",
        question: "How many edges does the complete `3`-partite graph `K_{2, 3, 4}` (`9` vertices partitioned into independent sets of sizes `2, 3, 4`) have?",
        answer: 26,
        explanation: "Edges join every pair of vertices from different parts: `2*3 + 2*4 + 3*4 = 6 + 8 + 12 = 26` edges."
      },
      {
        id: "math-s35-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Invertible Eigenvalue Shift Matrix",
        syllabusTopic: "Linear Algebra",
        question: "If `v` is an eigenvector of square matrix `A` corresponding to eigenvalue `lambda`, then for any scalar `c`, `v` is an eigenvector of `A + c*I` corresponding to eigenvalue:",
        options: [
          "`c * lambda`",
          "`lambda + c`",
          "`lambda - c`",
          "`lambda^c`"
        ],
        answer: 1,
        explanation: "`(A + cI)v = Av + cv = (lambda + c)v`, so the shifted eigenvalue is `lambda + c` with the same eigenvector `v`."
      },
      {
        id: "math-s35-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Linear Shift",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `I = integral_1^3 ( 3*x^2 - 2*x + 4 ) dx`.",
        answer: 26,
        explanation: "`[x^3 - x^2 + 4x]_1^3 = (27 - 9 + 12) - (1 - 1 + 4) = 30 - 4 = 26`."
      },
      {
        id: "math-s35-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · One-to-One Functions Count",
        syllabusTopic: "Functions & Combinatorics",
        question: "How many **injective (one-to-one)** functions exist from a `3`-element set `A` to a `6`-element set `B`?",
        options: [
          "`6^3 = 216`",
          "`6 * 5 * 4 = 120`",
          "`C(6, 3) = 20`",
          "`3^6 = 729`"
        ],
        answer: 1,
        explanation: "First element has `6` choices, second `5`, third `4`: `P(6, 3) = 6 * 5 * 4 = 120` injections."
      },
      {
        id: "math-s35-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Dice Selection Conditional",
        syllabusTopic: "Probability",
        question: "Bag I holds `4` White and `2` Black balls; Bag II holds `2` White and `4` Black balls. A coin (`P(H)=1/2`) selects Bag I if Heads else Bag II, and 1 ball is drawn, turning out **White**. Express `P(Bag I | White)` as `a / b` (`gcd(a, b) = 1`). Enter `a + b`.",
        answer: 5,
        explanation: "`P(W and I) = (1/2)*(4/6) = 2/6`; `P(W and II) = (1/2)*(2/6) = 1/6`. Total `P(W) = 3/6`. Posterior `P(I | W) = (2/6) / (3/6) = 2 / 3`, so `a + b = 2 + 3 = 5`."
      },
      {
        id: "math-s35-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Vector Space Spanning Set Minimum",
        syllabusTopic: "Linear Algebra",
        question: "Suppose `S` is a set of `5` vectors that **spans** a `3`-dimensional vector space `V`. Which statement MUST be true?",
        options: [
          "`S` is linearly independent",
          "`S` is linearly **dependent**, and a subset of `3` vectors from `S` forms a basis of `V`",
          "`S` contains the zero vector",
          "Any `2` vectors in `S` span `V`"
        ],
        answer: 1,
        explanation: "Any spanning set of size `> dim(V) = 3` is linearly dependent and can be pared down to a `3`-element basis."
      },
      {
        id: "math-s35-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Planar Graph Vertex Degree Lower Bound",
        syllabusTopic: "Graph Theory — Planarity",
        question: "A connected planar simple graph has `10` faces and `18` edges. How many **vertices** does it have?",
        answer: 10,
        explanation: "Euler's formula `V - E + F = 2 => V - 18 + 10 = 2 => V = 10` vertices."
      },
      {
        id: "math-s35-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Continuity & Integrability",
        syllabusTopic: "Calculus",
        question: "Which statements about real functions on `[a, b]` are **TRUE**?",
        options: [
          "Every continuous function on `[a, b]` is Riemann integrable on `[a, b]`",
          "Every bounded monotonic function on `[a, b]` is Riemann integrable on `[a, b]`",
          "If `f'(x) = 0` for all `x in (a, b)` and `f` is continuous on `[a, b]`, then `f` is constant on `[a, b]`",
          "A function with `1` jump discontinuity on `[a, b]` is NOT Riemann integrable"
        ],
        answer: [0, 1, 2],
        explanation: "Continuous, monotonic, and bounded functions with finitely many discontinuities are ALL Riemann integrable! A single jump discontinuity does NOT break Riemann integrability."
      },
      {
        id: "math-s35-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Binomial Coefficient",
        syllabusTopic: "Combinatorics",
        question: "What is the numerical coefficient of `x^3 * y^2` in the expansion of `(2*x + y)^5`?",
        answer: 80,
        explanation: "General term `C(5, 3) * (2x)^3 * y^2 = 10 * 8 * x^3 * y^2 = 80 * x^3 y^2`. Coefficient = `80`."
      },
      {
        id: "math-s35-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Correlation vs Causation & Independence",
        syllabusTopic: "Statistics",
        question: "Suppose `Cov(X, Y) = 6`, `Var(X) = 9`, and `Var(Y) = 16`. What is the Pearson correlation coefficient `rho(X, Y)`?",
        options: [
          "`0.25`",
          "`0.50`",
          "`0.75`",
          "`0.42`"
        ],
        answer: 1,
        explanation: "`rho(X, Y) = Cov(X, Y) / (sigma_X * sigma_Y) = 6 / (3 * 4) = 6 / 12 = 0.50`."
      },
      {
        id: "math-s35-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Partial Derivative Tangent Plane Normal",
        syllabusTopic: "Calculus — Multivariable",
        question: "Let `f(x, y) = x^2 * y + 4 * y^2`. Compute `f_x(2, 1) + f_y(2, 1)` (sum of first partial derivatives at `(2, 1)`).",
        answer: 16,
        explanation: "`f_x = 2xy => f_x(2, 1) = 4`. `f_y = x^2 + 8y => f_y(2, 1) = 4 + 8 = 12`. Sum = `4 + 12 = 16`."
      },
      {
        id: "math-s35-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Relation Asymmetric vs Antisymmetric",
        syllabusTopic: "Relations",
        question: "How does an **asymmetric** relation differ from an **antisymmetric** relation on a non-empty set `A`?",
        options: [
          "They are identical definitions",
          "Asymmetric is **both antisymmetric AND irreflexive** (`(a, a)` is forbidden), whereas antisymmetric permits reflexive pairs `(a, a)`",
          "Antisymmetric forbids `(a, a)`, whereas asymmetric requires `(a, a)`",
          "Asymmetric implies transitive"
        ],
        answer: 1,
        explanation: "Asymmetry requires `a R b => ~(b R a)` (plugging `b = a` forces `~(a R a)` -> irreflexive), whereas antisymmetry only restricts `a != b`."
      },
      {
        id: "math-s35-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Determinant of Orthogonal Product",
        syllabusTopic: "Linear Algebra",
        question: "Let `A` be a `3 x 3` matrix with `det(A) = 4`. What is `det(3 * A^T)`?",
        answer: 108,
        explanation: "`det(3 * A^T) = 3^3 * det(A^T) = 27 * 4 = 108`."
      }
    ]
  }
];
