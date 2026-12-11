// GATE CSE Engineering Mathematics Question Sets: Sets 36 to 40 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const MATH_SETS_36_TO_40 = [
  // =========================================================================
  // SET 36: Mixed All-Topics Engineering Mathematics Practice XVI
  // =========================================================================
  {
    setIndex: 35,
    title: "Set 36: Mixed Engineering Math XVI (Logic, Graphs, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Predicate Logic equivalence, Graph Vertex-Edge invariants, Multinomial expansions, Nilpotent/Orthogonal matrices, Mean Value Theorems & Bayes/Joint PDF.",
    checklist: [
      "Logic implication/quantifier equivalence & Binary relation counting",
      "Permutations, Graph Theory coloring/Euler/connectivity",
      "Linear Algebra nilpotent/orthogonal rules, Calculus & Probability",
    ],
    traps: [
      "All eigenvalues of a **nilpotent** matrix (`A^k = 0`) are strictly **`0`**, so both `trace(A) = 0` and `det(A) = 0` ALWAYS hold!",
      "In a **Normal** distribution `N(mu, sigma^2)`, Mean = Median = Mode = `mu`, and `P(mu - sigma <= X <= mu + sigma) approx 0.6827`.",
    ],
    questions: [
      {
        id: "math-s36-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Nilpotent Matrix Eigenvalues",
        syllabusTopic: "Linear Algebra",
        question: "If a `4 x 4` real matrix `A` is **nilpotent** (`A^k = 0` for some `k >= 1`), which statement is ALWAYS true?",
        options: [
          "`A` is invertible",
          "Every eigenvalue of `A` is **`0`**, so `trace(A) = 0` and `det(A) = 0`",
          "`A` is diagonalizable unless `A = I`",
          "`det(I + A) = 0`"
        ],
        answer: 1,
        explanation: "`A v = lambda v => A^k v = lambda^k v = 0 => lambda^k = 0 => lambda = 0`. Thus all eigenvalues are `0`, making `trace(A) = 0` and `det(A) = 0` (while `I + A` has eigenvalues all `1`, so `det(I + A) = 1 != 0`)."
      },
      {
        id: "math-s36-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Multinomial Permutation Word",
        syllabusTopic: "Combinatorics",
        question: "How many distinct strings can be formed using all `7` letters of `\"SUCCESS\"` (`3` S, `2` C, `1` U, `1` E)?",
        answer: 420,
        explanation: "`7! / (3! * 2! * 1! * 1!) = 5040 / (6 * 2) = 420`."
      },
      {
        id: "math-s36-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Joint Probability Independence Expectation",
        syllabusTopic: "Probability",
        question: "Suppose `X` and `Y` are independent random variables with `E[X] = 3, E[X^2] = 13` and `E[Y] = 2, E[Y^2] = 9`. Compute `Var(X + Y)`.",
        answer: 9,
        explanation: "`Var(X) = 13 - 3^2 = 4`, and `Var(Y) = 9 - 2^2 = 5`. By independence, `Var(X + Y) = Var(X) + Var(Y) = 4 + 5 = 9`."
      },
      {
        id: "math-s36-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Propositional Disjunction vs Conditional",
        syllabusTopic: "Propositional Logic",
        question: "Which proposition is logically equivalent to `~(p <-> q)`?",
        options: [
          "`(p /\\ q) \\/ (~p /\\ ~q)`",
          "`(p /\\ ~q) \\/ (~p /\\ q)` (`p XOR q`)",
          "`p -> q`",
          "`(p \\/ q) -> (p /\\ q)`"
        ],
        answer: 1,
        explanation: "`p <-> q` holds when `p` and `q` match, so `~(p <-> q)` holds iff `p` and `q` differ (`p XOR q = (p /\\ ~q) \\/ (~p /\\ q)`)."
      },
      {
        id: "math-s36-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Definite Integral Linear Substitution",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `I = integral_0^2 ( 4*x^3 + 3*x^2 + 2*x + 1 ) dx`.",
        answer: 30,
        explanation: "Antiderivative `[x^4 + x^3 + x^2 + x]_0^2 = 16 + 8 + 4 + 2 = 30`."
      },
      {
        id: "math-s36-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Planar Graphs & Euler Inequalities",
        syllabusTopic: "Graph Theory",
        question: "Which graphs are **non-planar**?",
        options: [
          "Complete graph `K_5`",
          "Complete bipartite graph `K_{3, 3}`",
          "Complete graph `K_4`",
          "Complete graph `K_6`"
        ],
        answer: [0, 1, 3],
        explanation: "`K_5` (`10 > 3(5)-6 = 9`), `K_{3,3}` (`9 > 2(6)-4 = 8`), and `K_6` (contains `K_5`) are non-planar. `K_4` is planar (`V=4, E=6 <= 3(4)-6 = 6`)."
      },
      {
        id: "math-s36-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Normal Distribution Symmetry Quantiles",
        syllabusTopic: "Probability — Normal",
        question: "Let `X ~ N(mu = 50, sigma^2 = 16)`. Which value of `c` satisfies `P(X > 50 + c) = P(X < 42)`?",
        options: [
          "`4`",
          "`8`",
          "`16`",
          "`2`"
        ],
        answer: 1,
        explanation: "`42 = 50 - 8`. By symmetry of Normal distribution around mean `mu = 50`, `P(X > 50 + 8) = P(X < 50 - 8) = P(X < 42)`, giving `c = 8`."
      },
      {
        id: "math-s36-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Stars and Bars Lower Limit",
        syllabusTopic: "Combinatorics",
        question: "How many positive integer solutions `(x, y, z)` satisfy `x + y + z = 10` (`x >= 1, y >= 1, z >= 1`)?",
        answer: 36,
        explanation: "Positive solutions equal `C(10 - 1, 3 - 1) = C(9, 2) = (9 * 8) / 2 = 36`."
      },
      {
        id: "math-s36-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Linear Algebra Rank Under Row Operations",
        syllabusTopic: "Linear Algebra",
        question: "If `R` is the Reduced Row Echelon Form (RREF) of an `m x n` matrix `A`, what equals `rank(A)`?",
        options: [
          "Total number of zero rows in `R`",
          "Number of **non-zero pivot rows** in `R`",
          "`n - m`",
          "Number of columns of `R`"
        ],
        answer: 1,
        explanation: "Elementary row operations preserve row space and rank, so `rank(A)` equals the count of non-zero pivot rows (leading `1`s) in `R`."
      },
      {
        id: "math-s36-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Limit `sin/tan` Variant",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> 0} ( (1 - cos(6x)) / (x * sin(2x)) )`.",
        answer: 9,
        explanation: "`1 - cos(6x) ~ (6x)^2 / 2 = 18 x^2`, and `x * sin(2x) ~ x * (2x) = 2 x^2`. Ratio = `18 / 2 = 9`."
      },
      {
        id: "math-s36-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Poset Greatest Lower Bound Uniqueness",
        syllabusTopic: "Posets & Lattices",
        question: "Which finite poset forms a **lattice**?",
        options: [
          "Any totally ordered set (chain) `(C, <=)`",
          "`({1, 2, 3}, |)` ordered by divisibility",
          "The antichain `{a, b}` (`a` incomparable to `b`) with no extra elements",
          "`({2, 3, 6}, |)` ordered by divisibility"
        ],
        answer: 0,
        explanation: "Every chain `(C, <=)` is automatically a lattice (`min(a, b)` = meet, `max(a, b)` = join). Both `{1,2,3}` (no LUB of `2,3`) and `{2,3,6}` (no GLB of `2,3`) and discrete `{a, b}` fail to have meets/joins for all pairs."
      },
      {
        id: "math-s36-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Tree Sum of Degrees",
        syllabusTopic: "Graph Theory — Trees",
        question: "A tree has `12` vertices. What is the **sum of degrees** of all vertices in this tree?",
        answer: 22,
        explanation: "A tree on `12` vertices has `12 - 1 = 11` edges, so `sum deg(v) = 2 * |E| = 2 * 11 = 22`."
      },
      {
        id: "math-s36-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Exponential PDF Survival Probability",
        syllabusTopic: "Probability — Exponential",
        question: "A router's lifetime `T` (in years) follows `Exponential(lambda = 0.5)`. What is the probability that a router survives at least `2` years (`P(T >= 2)`)?",
        options: [
          "`1 - e^(-1)`",
          "`e^(-1)`",
          "`e^(-2)`",
          "`0.5`"
        ],
        answer: 1,
        explanation: "Survival function `P(T >= t) = e^(-lambda * t)`. At `lambda = 0.5, t = 2`, `P(T >= 2) = e^(-1)`."
      },
      {
        id: "math-s36-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Eigenvalues Product Power",
        syllabusTopic: "Linear Algebra",
        question: "Matrix `A = [[2, 1], [1, 2]]`. What is `det(A^3)`?",
        answer: 27,
        explanation: "`det(A) = 2*2 - 1*1 = 3` (eigenvalues `3` and `1`). Therefore `det(A^3) = (det A)^3 = 3^3 = 27`."
      },
      {
        id: "math-s36-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Predicate Logic Validity Equivalence",
        syllabusTopic: "Predicate Logic",
        question: "Which sentences are **logically equivalent** to `~forall x (~P(x) \\/ Q(x))`?",
        options: [
          "`exists x (P(x) /\\ ~Q(x))`",
          "`~forall x (P(x) -> Q(x))`",
          "`exists x ~(P(x) -> Q(x))`",
          "`forall x (P(x) /\\ ~Q(x))`"
        ],
        answer: [0, 1, 2],
        explanation: "`~P(x) \\/ Q(x)` equals `P(x) -> Q(x)`. Moving `~` past `forall` produces `exists x ~(P(x) -> Q(x)) = exists x (P(x) /\\ ~Q(x))`. Option D incorrectly keeps `forall` instead of `exists`."
      },
      {
        id: "math-s36-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Derivative At Tangency Point",
        syllabusTopic: "Calculus — Tangent",
        question: "Find the slope of the curve `y = x^3 - 4*x + 2` at `x = 2`.",
        answer: 8,
        explanation: "`dy/dx = 3*x^2 - 4`. Evaluated at `x = 2`: `3(4) - 4 = 12 - 4 = 8`."
      },
      {
        id: "math-s36-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Functions Count Into vs Onto",
        syllabusTopic: "Functions",
        question: "How many **total functions** exist from a `4`-element set `A` to a `3`-element set `B`?",
        options: [
          "`4^3 = 64`",
          "`3^4 = 81`",
          "`12`",
          "`36`"
        ],
        answer: 1,
        explanation: "Each of the `4` domain elements independently chooses `1` of `3` codomain values, giving `|B|^|A| = 3^4 = 81` functions."
      },
      {
        id: "math-s36-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Statistics Linear Regression Line Mean Point",
        syllabusTopic: "Statistics",
        question: "A regression line of `y` on `x` is `y = 2*x + 5`. If the sample mean of `x` is `x_bar = 10`, what is the sample mean `y_bar`?",
        answer: 25,
        explanation: "The least-squares regression line always passes through the centroid `(x_bar, y_bar)`: `y_bar = 2(10) + 5 = 25`."
      },
      {
        id: "math-s36-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Complete Graph Chromatic Edge Bound",
        syllabusTopic: "Graph Theory",
        question: "According to **Brooks' Theorem**, for any connected simple graph `G` that is NEITHER a complete graph nor an odd cycle, its chromatic number satisfies:",
        options: [
          "`chi(G) <= Delta(G)` (maximum vertex degree)",
          "`chi(G) = Delta(G) + 1` always",
          "`chi(G) <= 2`",
          "`chi(G) >= Delta(G)`"
        ],
        answer: 0,
        explanation: "Greedy coloring gives `chi(G) <= Delta(G) + 1` unconditionally, and Brooks' Theorem tightens this to `chi(G) <= Delta(G)` except for cliques and odd cycles."
      },
      {
        id: "math-s36-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Independent Sensor Detection",
        syllabusTopic: "Probability",
        question: "Two independent alarms detect fire with individual detection probabilities `0.8` and `0.9`. Compute `100 * P(at least one alarm triggers when fire occurs)`.",
        answer: 98,
        explanation: "`P(at least one) = 1 - P(both miss) = 1 - (0.2 * 0.1) = 1 - 0.02 = 0.98`. Multiplying by `100` gives `98`."
      }
    ]
  },

  // =========================================================================
  // SET 37: Mixed All-Topics Engineering Mathematics Practice XVII
  // =========================================================================
  {
    setIndex: 36,
    title: "Set 37: Mixed Engineering Math XVII (Logic, Combinatorics, Graphs, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Boolean/Inference validity, Lattice chains & complements, Symmetric/Skew-symmetric rank, Multivariable Hessian extrema, Poisson/Normal & Bayes.",
    checklist: [
      "Propositional logic satisfiability, Hasse diagrams & Bijection counts",
      "Matrix rank/orthogonality, Characteristic roots & Cayley-Hamilton",
      "Taylor series limits, Partial extrema & Probability distributions",
    ],
    traps: [
      "Second Derivative Test for `f(x, y)` at critical point `(a, b)`: compute `D = f_{xx} f_{yy} - (f_{xy})^2`. `D < 0` -> **Saddle Point**; `D > 0, f_{xx} > 0` -> **Local Min**; `D > 0, f_{xx} < 0` -> **Local Max**!",
      "In a Skew-Symmetric matrix `A^T = -A`, EVERY diagonal entry `A[i][i]` MUST equal **`0`**, and every non-zero eigenvalue is purely **imaginary** (`i * b`).",
    ],
    questions: [
      {
        id: "math-s37-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Multivariable Second Derivative Saddle Check",
        syllabusTopic: "Calculus — Multivariable Extrema",
        question: "At critical point `(0, 0)` of `f(x, y) = x^2 - y^2`, we have `f_{xx} = 2, f_{yy} = -2, f_{xy} = 0`. Therefore `(0, 0)` is:",
        options: [
          "A local minimum",
          "A local maximum",
          "A **saddle point** (`D = f_{xx}f_{yy} - f_{xy}^2 = -4 < 0`)",
          "An inflection circle"
        ],
        answer: 2,
        explanation: "`D = (2)(-2) - 0^2 = -4 < 0`, so `(0, 0)` is a saddle point (increasing along `x`, decreasing along `y`)."
      },
      {
        id: "math-s37-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Reflexive and Antisymmetric Poset Count",
        syllabusTopic: "Combinatorics & Relations",
        question: "How many **reflexive AND symmetric** binary relations exist on a set of `3` elements (`{1, 2, 3}`)?",
        answer: 8,
        explanation: "Diagonal `(i, i)` is forced (`3` pairs fixed). Off-diagonal unordered pairs number `C(3, 2) = 3`, each either included together or omitted (`2^3 = 8`)."
      },
      {
        id: "math-s37-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Cayley-Hamilton `A^2` Trace Reduction",
        syllabusTopic: "Linear Algebra",
        question: "A `2 x 2` matrix `A` has eigenvalues `3` and `5`. Compute `det(A^2 - 4*A)`.",
        answer: -15,
        explanation: "Eigenvalues of `A^2 - 4A` are `3^2 - 4(3) = -3` and `5^2 - 4(5) = 5`. Determinant = `(-3) * 5 = -15`."
      },
      {
        id: "math-s37-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Logic Satisfiability CNF 2-SAT",
        syllabusTopic: "Propositional Logic",
        question: "Consider the 2-CNF formula `(p \\/ q) /\\ (~p \\/ q) /\\ (p \\/ ~q)`. Which truth assignment satisfies it?",
        options: [
          "`p = T, q = F`",
          "`p = F, q = T`",
          "`p = T, q = T`",
          "`p = F, q = F`"
        ],
        answer: 2,
        explanation: "`(p \\/ q) /\\ (~p \\/ q)` simplifies to `q = T`; substituting `q = T` into `(p \\/ ~q)` gives `(p \\/ F)`, forcing `p = T`."
      },
      {
        id: "math-s37-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Odd-Even Exponential",
        syllabusTopic: "Calculus — Integration",
        question: "Compute `integral_0^2 ( 3*e^0 * x^2 + 6*x ) dx`.",
        answer: 20,
        explanation: "`integral_0^2 (3x^2 + 6x) dx = [x^3 + 3x^2]_0^2 = 8 + 12 = 20`."
      },
      {
        id: "math-s37-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Discrete Probability Distribution Properties",
        syllabusTopic: "Probability — Discrete",
        question: "Which properties hold for a **Poisson(`lambda`)** random variable `X` (`lambda > 0`)?",
        options: [
          "`E[X] = Var(X) = lambda`",
          "Support of `X` is `{0, 1, 2, ...}` (countably infinite non-negative integers)",
          "If `X` and `Y` are independent Poisson RVs, `X + Y` is also Poisson",
          "`P(X = k)` decreases monotonically for ALL `k >= 0` regardless of `lambda`"
        ],
        answer: [0, 1, 2],
        explanation: "Poisson has `E[X] = Var(X) = lambda`, support `{0, 1, 2, ...}`, and reproductive additivity `Pois(lambda_1 + lambda_2)`. When `lambda > 1`, `P(X = 1) = lambda * P(X = 0) > P(X = 0)`, so it is unimodal (rises up to `floor(lambda)` before decreasing)!"
      },
      {
        id: "math-s37-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Tree Edge Cut & Connectivity",
        syllabusTopic: "Graph Theory — Trees",
        question: "Every simple undirected tree `T` with `n >= 2` vertices has vertex connectivity `kappa(T)` and edge connectivity `lambda(T)` equal to:",
        options: [
          "`kappa(T) = 1, lambda(T) = 1`",
          "`kappa(T) = 2, lambda(T) = 1`",
          "`kappa(T) = 1, lambda(T) = 2`",
          "`kappa(T) = n - 1, lambda(T) = n - 1`"
        ],
        answer: 0,
        explanation: "Deleting any single edge disconnects a tree (`lambda = 1`), and since `n >= 2`, `1 <= kappa <= lambda = 1`, giving `kappa(T) = lambda(T) = 1`."
      },
      {
        id: "math-s37-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Derangement Recurrence Value",
        syllabusTopic: "Combinatorics",
        question: "Compute the derangement number `D_4` (permutations of `{1, 2, 3, 4}` with NO fixed points).",
        answer: 9,
        explanation: "`D_4 = 4! * (1 - 1 + 1/2 - 1/6 + 1/24) = 24 - 24 + 12 - 4 + 1 = 9`."
      },
      {
        id: "math-s37-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Skew-Symmetric Matrix Diagonal Entry",
        syllabusTopic: "Linear Algebra",
        question: "How many independent real parameters define a general `5 x 5` real **skew-symmetric matrix** (`A^T = -A`)?",
        options: [
          "`5`",
          "`10`",
          "`15`",
          "`25`"
        ],
        answer: 1,
        explanation: "All `5` diagonal entries must be `0`, and lower-triangular entries are negatives of upper-triangular entries, leaving `C(5, 2) = 10` free parameters."
      },
      {
        id: "math-s37-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous Random Variable Scaling Mean",
        syllabusTopic: "Probability — Continuous",
        question: "Let `X` have PDF `f(x) = 2 * x` on `[0, 1]` and `0` elsewhere. Compute `8 * E[X^2]`.",
        answer: 4,
        explanation: "`E[X^2] = integral_0^1 x^2 * (2x) dx = integral_0^1 2x^3 dx = [x^4 / 2]_0^1 = 1 / 2`. Multiplying by `8` gives `4`."
      },
      {
        id: "math-s37-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Intermediate Value Theorem Root",
        syllabusTopic: "Calculus — Continuity",
        question: "If `f(x)` is continuous on `[1, 4]` with `f(1) = -3` and `f(4) = 5`, what does the **Intermediate Value Theorem** guarantee?",
        options: [
          "There exists `c in (1, 4)` such that `f'(c) = 0`",
          "There exists at least one `c in (1, 4)` such that `f(c) = 0` (and every value in `[-3, 5]` is attained)",
          "`f(x)` is monotonically increasing on `[1, 4]`",
          "`f(x)` has a unique root in `(1, 4)`"
        ],
        answer: 1,
        explanation: "Since `0` lies strictly between `f(1) = -3` and `f(4) = 5` and `f` is continuous, IVT guarantees at least one root `c in (1, 4)`."
      },
      {
        id: "math-s37-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Urn Two-Stage Extraction",
        syllabusTopic: "Probability",
        question: "Box A has `2` Gold, `3` Silver coins; Box B has `4` Gold, `1` Silver coin. Pick a box (`1/2` each) and draw 1 coin; it is **Gold**. Express `P(Box B | Gold)` as `p / q` (`gcd = 1`). Enter `p + q`.",
        answer: 5,
        explanation: "`P(G and A) = 0.5 * 2/5 = 1/5`; `P(G and B) = 0.5 * 4/5 = 2/5`. `P(G) = 3/5`, so `P(B | G) = (2/5)/(3/5) = 2/3`. `p + q = 2 + 3 = 5`."
      },
      {
        id: "math-s37-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Relations Partition Refinement",
        syllabusTopic: "Relations",
        question: "Let `R_1` and `R_2` be two equivalence relations on set `S`. Which combination is **ALWAYS** an equivalence relation on `S`?",
        options: [
          "`R_1 intersect R_2`",
          "`R_1 union R_2`",
          "`R_1 - R_2` (set difference)",
          "`~R_1` (complement)"
        ],
        answer: 0,
        explanation: "Intersection preserves reflexivity, symmetry, and transitivity unconditionally (`R_1 intersect R_2` partitions `S` into `{B_i cap C_j}`), whereas union can break transitivity (`{(1,2)}^*` + `{(2,3)}^*` misses `(1, 3)`)."
      },
      {
        id: "math-s37-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Rank Homogeneous System Nullspace Basis",
        syllabusTopic: "Linear Algebra",
        question: "Consider homogeneous system `x1 + 2*x2 - x3 + 4*x4 = 0` and `2*x1 + 4*x2 - 2*x3 + 8*x4 = 0`. What is the dimension of its solution space (`nullity(A)`)?",
        answer: 3,
        explanation: "Row 2 is `2 * (Row 1)`, so `rank(A) = 1`. With `n = 4` variables, `nullity(A) = 4 - 1 = 3`."
      },
      {
        id: "math-s37-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Eulerian vs Hamiltonian",
        syllabusTopic: "Graph Theory",
        question: "Which statements are **TRUE** for finite connected undirected simple graphs?",
        options: [
          "Every complete graph `K_n` (`n >= 3`) is Hamiltonian",
          "Every hypercube `Q_n` (`n >= 2`) is Hamiltonian (Gray code cycle!)",
          "Every Eulerian graph MUST be Hamiltonian",
          "Every cycle graph `C_n` (`n >= 3`) is BOTH Eulerian AND Hamiltonian"
        ],
        answer: [0, 1, 3],
        explanation: "`K_n` (`n >= 3`), `Q_n` (`n >= 2`), and `C_n` (`n >= 3`) are all Hamiltonian (`C_n` also has all degrees `2` -> Eulerian!). Eulerian graphs need NOT be Hamiltonian (e.g. two triangles glued at a single cut-vertex have all degrees even (`2, 2, 4, 2, 2`) yet no Hamiltonian cycle!)."
      },
      {
        id: "math-s37-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Sum of Odds",
        syllabusTopic: "Combinatorics",
        question: "What is the number of subsets of `{1, 2, 3, 4, 5, 6, 7}` of size **at most `2`**?",
        answer: 29,
        explanation: "`C(7, 0) + C(7, 1) + C(7, 2) = 1 + 7 + 21 = 29`."
      },
      {
        id: "math-s37-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Calculus Limit `ln(1+x)/x` Power",
        syllabusTopic: "Calculus — Limits",
        question: "Compute `lim_{x -> 0} ( (e^(4x) - 1) / ln(1 + 2x) )`.",
        options: [
          "`1 / 2`",
          "`2`",
          "`4`",
          "`8`"
        ],
        answer: 1,
        explanation: "`(e^(4x) - 1) ~ 4x` and `ln(1 + 2x) ~ 2x` as `x -> 0`. Ratio = `4x / 2x = 2`."
      },
      {
        id: "math-s37-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Variance of Linear Transformation",
        syllabusTopic: "Statistics",
        question: "If dataset `{x_1, ..., x_n}` has standard deviation `sigma = 4`, what is the **variance** of `{3*x_1 - 7, ..., 3*x_n - 7}`?",
        answer: 144,
        explanation: "`Var(3X - 7) = 3^2 * Var(X) = 9 * 4^2 = 9 * 16 = 144`."
      },
      {
        id: "math-s37-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Quantifier Scope Translation",
        syllabusTopic: "Predicate Logic",
        question: "Let `S(x)` mean \"`x` is a student\" and `L(x)` mean \"`x` loves Math\". Which first-order logic formula accurately translates \"**Some students do NOT love Math**\"?",
        options: [
          "`exists x (S(x) -> ~L(x))`",
          "`exists x (S(x) /\\ ~L(x))`",
          "`forall x (S(x) -> ~L(x))`",
          "`~exists x (S(x) /\\ L(x))`"
        ],
        answer: 1,
        explanation: "Existential restricted statements ALWAYS use conjunction (`/\\`): `exists x (S(x) /\\ ~L(x))`. Using `->` under `exists` would become vacuously true if any non-student `~S(c)` exists!"
      },
      {
        id: "math-s37-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Rank Block Identity",
        syllabusTopic: "Linear Algebra",
        question: "A `4 x 4` diagonal matrix has entries `(5, 0, -2, 0)` on the main diagonal. What is the **geometric multiplicity** of eigenvalue `0`?",
        answer: 2,
        explanation: "For a diagonal matrix `D`, geometric multiplicity of `lambda = 0` equals the number of `0` diagonal entries (`nullity(D) = 4 - 2 = 2`)."
      }
    ]
  },

  // =========================================================================
  // SET 38: Mixed All-Topics Engineering Mathematics Practice XVIII
  // =========================================================================
  {
    setIndex: 37,
    title: "Set 38: Mixed Engineering Math XVIII (Logic, Graphs, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering Tautology & De Morgan laws, Bipartite matching / Hall's Marriage Theorem, Recurrences, Row-Column rank equality, Definite integrals & Conditional Independence.",
    checklist: [
      "Logical equivalences, Hall's condition & Pigeonhole proofs",
      "Matrix eigenvalues, Rank properties & Inner products",
      "Taylor series, L'Hopital limits & Bayes / Joint Distributions",
    ],
    traps: [
      "By Hall's Marriage Theorem, a bipartite graph `G = (L U R, E)` has a matching covering all of `L` iff **`|N(S)| >= |S|` for every subset `S subseteq L`**.",
      "Do NOT confuse `(p -> q) -> r` with `p -> (q -> r)`! Implication is **NOT associative** (`p=F, q=T, r=F`: `(F->T)->F = T->F = F`, whereas `F->(T->F) = T`).",
    ],
    questions: [
      {
        id: "math-s38-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Non-Associativity of Implication",
        syllabusTopic: "Propositional Logic",
        question: "Which truth assignment makes `(p -> q) -> r` **FALSE** while `p -> (q -> r)` is **TRUE**?",
        options: [
          "`p = T, q = T, r = F`",
          "`p = F, q = T, r = F`",
          "`p = T, q = F, r = T`",
          "`p = F, q = F, r = T`"
        ],
        answer: 1,
        explanation: "At `p = F, q = T, r = F`: `(F -> T) -> F = T -> F = FALSE`, whereas `F -> (T -> F) = F -> F = TRUE` (proving `->` is NOT associative)."
      },
      {
        id: "math-s38-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Stars and Bars Divisible",
        syllabusTopic: "Combinatorics",
        question: "How many `4`-digit positive integers (`1000..9999`) have **ALL four digits odd** (`{1, 3, 5, 7, 9}`)?",
        answer: 625,
        explanation: "Each of the `4` decimal digits has `5` choices (`1, 3, 5, 7, 9`), giving `5^4 = 625` integers."
      },
      {
        id: "math-s38-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Matrix Determinant Eigenvalue Characteristic",
        syllabusTopic: "Linear Algebra",
        question: "Let `A = [[4, 2], [1, 3]]`. Compute `det(A - 2*I)`.",
        answer: 0,
        explanation: "`A - 2I = [[2, 2], [1, 1]]`, which has proportional rows (`det = 2*1 - 2*1 = 0`, confirming `2` is an eigenvalue of `A`)."
      },
      {
        id: "math-s38-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Hall's Marriage Condition",
        syllabusTopic: "Graph Theory — Matchings",
        question: "According to **Hall's Marriage Theorem**, a bipartite graph `G = (L U R, E)` possesses a matching covering every vertex of `L` if and only if for every subset `S subseteq L`:",
        options: [
          "`|N(S)| <= |S|`",
          "`|N(S)| >= |S|`",
          "`|S| >= |R| / 2`",
          "Every vertex in `L` has degree `>= |R| / 2`"
        ],
        answer: 1,
        explanation: "Hall's condition states every `S subseteq L` must have at least `|S|` neighbors in `R` (`|N(S)| >= |S|`)."
      },
      {
        id: "math-s38-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Definite Integral Area Symmetrical",
        syllabusTopic: "Calculus — Integration",
        question: "Compute `integral_{-3}^{3} |x| dx`.",
        answer: 9,
        explanation: "By symmetry, `2 * integral_0^3 x dx = 2 * [x^2 / 2]_0^3 = 9` (two right triangles of base `3` and height `3`)."
      },
      {
        id: "math-s38-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Probability Distributions & Variance",
        syllabusTopic: "Probability",
        question: "Which statements about standard probability distributions are **TRUE**?",
        options: [
          "If `X ~ Uniform(0, 1)`, then `E[X] = 1/2` and `Var(X) = 1/12`",
          "If `X ~ Bernoulli(p)`, then `E[X^2] = p`",
          "If `X ~ Binomial(n, p)`, then `Var(X) <= n / 4` for ALL `p in [0, 1]`",
          "If `X ~ Exponential(lambda)`, then `E[X] = lambda` and `Var(X) = lambda^2`"
        ],
        answer: [0, 1, 2],
        explanation: "`Uniform(0,1)` has mean `1/2` and variance `1/12`; Bernoulli satisfies `X^2 = X => E[X^2] = p`; `p(1 - p) <= 1/4` gives `Var(Bin) <= n/4`. For `Exp(lambda)`, mean is **`1 / lambda`** and variance is **`1 / lambda^2`**, NOT `lambda`!"
      },
      {
        id: "math-s38-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Classes Count on Divisibility",
        syllabusTopic: "Relations & Sets",
        question: "On `A = {1, 2, ..., 10}`, relation `x ~ y` is defined as `x mod 4 == y mod 4`. Which element belongs to the SAME equivalence class as `9`?",
        options: [
          "`2`",
          "`5`",
          "`6`",
          "`8`"
        ],
        answer: 1,
        explanation: "`9 mod 4 = 1`, and `5 mod 4 = 1`, so `5` lies in `[9] = {1, 5, 9}`."
      },
      {
        id: "math-s38-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Pigeonhole Socks Selection",
        syllabusTopic: "Combinatorics",
        question: "A drawer contains `10` Black, `12` Blue, and `8` White socks mixed in the dark. How many socks must be pulled out to **guarantee a matching pair** (`2` socks of the same color)?",
        answer: 4,
        explanation: "With `3` colors (pigeonholes), pulling `3 + 1 = 4` socks guarantees at least `2` share the same color."
      },
      {
        id: "math-s38-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Orthogonal Matrix Transpose Inverse",
        syllabusTopic: "Linear Algebra",
        question: "If `Q` is an orthogonal matrix (`Q^T Q = I`), and `x, y in R^n` are any two column vectors, what is the inner product `(Q x) . (Q y)`?",
        options: [
          "`0`",
          "`x . y` (orthogonal matrices preserve lengths and angles!)",
          "`- (x . y)`",
          "`det(Q) * (x . y)`"
        ],
        answer: 1,
        explanation: "`(Qx)^T (Qy) = x^T (Q^T Q) y = x^T I y = x . y`, proving orthogonal transformations are rigid isometries."
      },
      {
        id: "math-s38-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Bayes' Coin Selection Probability",
        syllabusTopic: "Probability — Bayes",
        question: "Box I has `1` Fair coin (`P(H)=1/2`) and Box II has `1` Biased coin (`P(H)=3/4`). A box is selected (`1/2` each) and flipped once, showing **Heads**. Express `P(Box II | Heads)` as `a / b` (`gcd = 1`). Enter `a + b`.",
        answer: 8,
        explanation: "`P(H and I) = 0.5 * (1/2) = 1/4 = 2/8`; `P(H and II) = 0.5 * (3/4) = 3/8`. Total `P(H) = 5/8`. Posterior `P(II | H) = (3/8) / (5/8) = 3 / 5`. `a + b = 3 + 5 = 8`."
      },
      {
        id: "math-s38-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Calculus Limit Infinity Exponent",
        syllabusTopic: "Calculus — Limits",
        question: "What is `lim_{x -> +inf} ( x^2 * e^(-x) )`?",
        options: [
          "`+infinity`",
          "`1`",
          "`0`",
          "`2`"
        ],
        answer: 2,
        explanation: "Exponential growth `e^x` dominates any polynomial `x^k`: applying L'Hopital twice on `x^2 / e^x` yields `2 / e^x -> 0`."
      },
      {
        id: "math-s38-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Chromatic Number Cycle Even vs Odd",
        syllabusTopic: "Graph Theory — Coloring",
        question: "Let `G` be a simple graph formed by taking a `7`-cycle `C_7` (`1-2-3-4-5-6-7-1`) and adding ONE chord `(1, 3)` creating a triangle. What is the **chromatic number** of `G`?",
        answer: 3,
        explanation: "Triangle `(1, 2, 3)` needs `3` colors (`chi >= 3`), and since the graph has maximum degree `3` and isn't `K_4` (Brooks' Theorem!), `chi <= 3`. Exact chromatic number = `3`."
      },
      {
        id: "math-s38-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Functions Bijective Inverse Check",
        syllabusTopic: "Functions",
        question: "Let `g: R -> R` be `g(x) = 3*x - 5`. Which function is the inverse `g^(-1)(y)`?",
        options: [
          "`(y + 5) / 3`",
          "`(y - 5) / 3`",
          "`3y + 5`",
          "`1 / (3y - 5)`"
        ],
        answer: 0,
        explanation: "Solve `y = 3x - 5` for `x`: `3x = y + 5 => x = (y + 5) / 3`."
      },
      {
        id: "math-s38-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Sample Mean Grouped Frequency",
        syllabusTopic: "Statistics",
        question: "A class of `20` students has `10` students scoring `80`, `6` scoring `90`, and `4` scoring `65`. What is the **overall class mean score**?",
        answer: 80,
        explanation: "Total score = `10(80) + 6(90) + 4(65) = 800 + 540 + 260 = 1600`. Class mean = `1600 / 20 = 80`."
      },
      {
        id: "math-s38-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Linear Algebra Eigenvalues Under Operations",
        syllabusTopic: "Linear Algebra",
        question: "Suppose `A` is an invertible `n x n` matrix with eigenvalue `lambda != 0`. Which statements are **TRUE**?",
        options: [
          "`lambda` is also an eigenvalue of `A^T` (transpose)",
          "`1 / lambda` is an eigenvalue of `A^(-1)`",
          "`lambda^k` is an eigenvalue of `A^k` for every positive integer `k`",
          "`lambda + 1` is an eigenvalue of `2*A`"
        ],
        answer: [0, 1, 2],
        explanation: "`det(A^T - lambda I) = det((A - lambda I)^T) = det(A - lambda I)`, so `A` and `A^T` share eigenvalues; `A^(-1)` has `1/lambda`; `A^k` has `lambda^k`. Meanwhile `2*A` has eigenvalue `2*lambda`, NOT `lambda + 1`."
      },
      {
        id: "math-s38-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Integration Area Under Parabola",
        syllabusTopic: "Calculus — Integration",
        question: "Compute `I = integral_0^3 ( x^2 + 1 ) dx`.",
        answer: 12,
        explanation: "`[x^3 / 3 + x]_0^3 = (27/3 + 3) - 0 = 9 + 3 = 12`."
      },
      {
        id: "math-s38-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Posets & Boolean Algebra Atom Count",
        syllabusTopic: "Posets & Lattices",
        question: "In any finite Boolean algebra `B`, if `B` has `k` atoms, then total number of elements `|B|` equals:",
        options: [
          "`k^2`",
          "`2^k`",
          "`k!`",
          "`2 * k`"
        ],
        answer: 1,
        explanation: "By Stone's Representation Theorem for finite Boolean algebras, `B` is isomorphic to `(P({a_1, ..., a_k}), subseteq)` and thus has size `2^k`."
      },
      {
        id: "math-s38-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Joint Expectation Linearity Indicator Pairs",
        syllabusTopic: "Probability",
        question: "Six fair dice are rolled independently, and `X` counts how many dice show an **even number** (`2, 4, or 6`). What is `E[X]`?",
        answer: 3,
        explanation: "Each die shows even with `p = 1/2`, so `X ~ Bin(6, 1/2)` and `E[X] = 6 * (1/2) = 3`."
      },
      {
        id: "math-s38-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Predicate Logic Validity Counterexample",
        syllabusTopic: "Predicate Logic",
        question: "Over real numbers `R`, which quantified statement is **FALSE**?",
        options: [
          "`forall x (x^2 >= 0)`",
          "`exists x (x^2 = 5)`",
          "`forall x exists y (x * y = 1)`",
          "`exists y forall x (x * y = 0)`"
        ],
        answer: 2,
        explanation: "At `x = 0`, `0 * y = 1` has NO solution `y in R`! All other statements are true over `R`."
      },
      {
        id: "math-s38-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Generating Function Term Extraction",
        syllabusTopic: "Combinatorics",
        question: "In the binomial expansion of `(x + 2)^4`, what is the numerical coefficient of `x^2`?",
        answer: 24,
        explanation: "Term for `x^2` is `C(4, 2) * x^2 * 2^2 = 6 * 4 * x^2 = 24 * x^2`. Coefficient = `24`."
      }
    ]
  },

  // =========================================================================
  // SET 39: Mixed All-Topics Engineering Mathematics Practice XIX
  // =========================================================================
  {
    setIndex: 38,
    title: "Set 39: Mixed Engineering Math XIX (Logic, Relations, Combinatorics, Linear Algebra, Calculus, Prob)",
    subtitle: "Full-syllabus GATE Engineering Mathematics mix covering CNF/Inference rules, Lattice bounds, Inclusion-Exclusion, Spectral Theorem / Rank, Partial Derivatives & Binomial/Exponential/Normal.",
    checklist: [
      "Propositional Logic, Relations/Posets & Combinatorics",
      "Linear Systems, Rank, Trace/Det & Orthogonal Projections",
      "Continuity, Extrema, Integration & Joint Probability",
    ],
    traps: [
      "If `v_1, ..., v_k` are **non-zero** mutually orthogonal vectors (`v_i . v_j = 0` for `i != j`), they are GUARANTEED **linearly independent**!",
      "In Linear Algebra, adding a constant `c * I` to matrix `A` adds `c` to EVERY eigenvalue yet leaves EVERY **eigenvector** unchanged.",
    ],
    questions: [
      {
        id: "math-s39-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Orthogonal Non-Zero Vectors Independence",
        syllabusTopic: "Linear Algebra — Orthogonality",
        question: "Let `S = {v_1, v_2, ..., v_k}` be a set of `k` **non-zero** vectors in `R^n` that are pairwise orthogonal (`v_i . v_j = 0` for `i != j`). Which statement MUST hold?",
        options: [
          "`S` is linearly **independent** (so `k <= n`)",
          "`S` can be linearly dependent if `k > 2`",
          "`S` always spans `R^n` regardless of `k`",
          "Each `v_i` has Euclidean norm `1`"
        ],
        answer: 0,
        explanation: "Taking dot product of `sum c_i v_i = 0` with `v_j` gives `c_j ||v_j||^2 = 0 => c_j = 0` since `v_j != 0`, proving `S` is linearly independent (`k <= n`)."
      },
      {
        id: "math-s39-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Inclusion-Exclusion Derangement Remainder",
        syllabusTopic: "Combinatorics",
        question: "How many integers in `{1, 2, ..., 60}` are divisible by **`2`, `3`, OR `5`**?",
        answer: 44,
        explanation: "Count coprime to `60`: `phi(60) = 60*(1/2)*(2/3)*(4/5) = 16`. Complement (divisible by `2, 3, or 5`) = `60 - 16 = 44`."
      },
      {
        id: "math-s39-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Continuous PDF Second Moment Variance",
        syllabusTopic: "Probability — Continuous RVs",
        question: "Continuous RV `X` has density `f(x) = 1 / 6` on `[2, 8]` and `0` elsewhere (`Uniform(2, 8)`). Compute `Var(X)`.",
        answer: 3,
        explanation: "For `Uniform(a, b)`, `Var(X) = (b - a)^2 / 12 = (8 - 2)^2 / 12 = 36 / 12 = 3`."
      },
      {
        id: "math-s39-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Tautology Equivalences Proof",
        syllabusTopic: "Propositional Logic",
        question: "Using propositional logic, `((p -> q) /\\ p) -> q` represents which inference rule?",
        options: [
          "Modus Tollens",
          "**Modus Ponens**",
          "Hypothetical Syllogism",
          "Disjunctive Syllogism"
        ],
        answer: 1,
        explanation: "From `p -> q` and `p`, concluding `q` is Modus Ponens (`((p -> q) /\\ p) -> q` is a tautology)."
      },
      {
        id: "math-s39-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Limit At Zero Trigonometric",
        syllabusTopic: "Calculus — Limits",
        question: "Evaluate `lim_{x -> 0} ( (sin(5x) + tan(3x)) / (2x) )`.",
        answer: 4,
        explanation: "`(sin(5x)/x + tan(3x)/x) / 2 -> (5 + 3) / 2 = 8 / 2 = 4`."
      },
      {
        id: "math-s39-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Symmetric & Positive Semidefinite Matrices",
        syllabusTopic: "Linear Algebra",
        question: "Let `B = A^T * A` where `A` is ANY `m x n` real matrix. Which properties MUST hold for `B` (`n x n`)?",
        options: [
          "`B` is symmetric (`B^T = B`)",
          "Every eigenvalue of `B` is **non-negative (`>= 0`)** (positive semidefinite)",
          "`rank(B) = rank(A)`",
          "`B` is ALWAYS invertible (`det(B) > 0`)"
        ],
        answer: [0, 1, 2],
        explanation: "`(A^T A)^T = A^T A` (symmetric); `x^T (A^T A) x = ||Ax||^2 >= 0` (PSD -> all eigenvalues `>= 0`); `rank(A^T A) = rank(A)`. If `rank(A) < n`, `det(B) = 0` (singular!)."
      },
      {
        id: "math-s39-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Theory Planarity Edges Check",
        syllabusTopic: "Graph Theory — Planarity",
        question: "Can a simple connected planar graph have `7` vertices and `16` edges?",
        options: [
          "Yes, if it contains at least `2` cycles of length `4`",
          "Yes, `K_7` minus `5` edges is planar",
          "**No**, because Euler's planarity inequality requires `|E| <= 3|V| - 6 = 15`",
          "Only if all vertex degrees are odd"
        ],
        answer: 2,
        explanation: "Every simple planar graph (`V >= 3`) obeys `E <= 3V - 6`. For `V = 7`, `3(7) - 6 = 15 < 16`, so `16` edges cannot be drawn planarly."
      },
      {
        id: "math-s39-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Expected Value Coin Tosses Until First Head",
        syllabusTopic: "Probability — Geometric",
        question: "A biased coin with `P(Heads) = 0.25` is tossed repeatedly until the FIRST Head appears. What is the **expected total number of tosses**?",
        answer: 4,
        explanation: "For `X ~ Geometric(p = 0.25)`, `E[X] = 1 / p = 1 / 0.25 = 4` tosses."
      },
      {
        id: "math-s39-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Functions Onto / Surjection Requirement",
        syllabusTopic: "Functions",
        question: "If a function `f: A -> B` between finite sets `A` and `B` is **surjective (onto)**, which cardinality inequality MUST hold?",
        options: [
          "`|A| < |B|`",
          "`|A| >= |B|`",
          "`|A| = |B|` always",
          "`|B| >= 2 * |A|`"
        ],
        answer: 1,
        explanation: "Every element in `B` must have at least one pre-image in `A`, forcing `|A| >= |B|`."
      },
      {
        id: "math-s39-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Combinatorics Lattice Path Count",
        syllabusTopic: "Combinatorics",
        question: "How many shortest grid paths go from `(0, 0)` to `(4, 4)` using ONLY unit right (`+1, 0`) and up (`0, +1`) steps?",
        answer: 70,
        explanation: "Any shortest path uses `4` right steps and `4` up steps in total `8` steps: `C(8, 4) = (8 * 7 * 6 * 5) / 24 = 70`."
      },
      {
        id: "math-s39-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Partial Derivative Homogeneous Euler's Theorem",
        syllabusTopic: "Calculus — Multivariable",
        question: "For `f(x, y) = x^3 + y^3 + 3*x*y^2` (homogeneous polynomial of degree `3`), Euler's Homogeneous Function Theorem guarantees `x*(partial f/partial x) + y*(partial f/partial y)` equals:",
        options: [
          "`0`",
          "`3 * f(x, y)`",
          "`f(x, y)`",
          "`6 * (x + y)`"
        ],
        answer: 1,
        explanation: "Euler's theorem states for homogeneous functions of degree `n`: `x f_x + y f_y = n * f(x, y) = 3 f(x, y)`."
      },
      {
        id: "math-s39-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Sample Variance Scaling Calculation",
        syllabusTopic: "Statistics",
        question: "A random sample has observations `[2, 4, 6, 8, 10]`. Using the **unbiased sample variance** `s^2 = sum (x_i - x_bar)^2 / (n - 1)`, what is `s^2`?",
        answer: 10,
        explanation: "Mean `x_bar = 6`. Deviations `{-4, -2, 0, 2, 4}` -> squared sum `16 + 4 + 0 + 4 + 16 = 40`. Unbiased sample variance `s^2 = 40 / (5 - 1) = 40 / 4 = 10`."
      },
      {
        id: "math-s39-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Graph Bipartite Complete `K_{4, 6}` Spanning Edges",
        syllabusTopic: "Graph Theory",
        question: "How many vertices and edges are in complete bipartite graph `K_{4, 6}`?",
        options: [
          "`10` vertices, `10` edges",
          "`10` vertices, `24` edges",
          "`24` vertices, `10` edges",
          "`10` vertices, `45` edges"
        ],
        answer: 1,
        explanation: "`|V| = 4 + 6 = 10`, and `|E| = 4 * 6 = 24`."
      },
      {
        id: "math-s39-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Conditional Probability Bayes Urn Update",
        syllabusTopic: "Probability — Bayes",
        question: "Two boxes: Box 1 has `4` Red, `1` Blue; Box 2 has `2` Red, `3` Blue. Box 1 is chosen with probability `1/3`, Box 2 with `2/3`. A ball drawn at random is **Blue**. Express `P(Box 2 | Blue)` as `a / b` (`gcd = 1`). Enter `a + b`.",
        answer: 13,
        explanation: "`P(Blue and Box1) = (1/3)*(1/5) = 1/15`; `P(Blue and Box2) = (2/3)*(3/5) = 6/15`. Total `P(Blue) = 7/15`. Posterior `P(Box2 | Blue) = 6 / 7`. `a + b = 6 + 7 = 13`."
      },
      {
        id: "math-s39-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Equivalence Relation vs Partial Order Comparison",
        syllabusTopic: "Relations & Posets",
        question: "Which properties are shared by **BOTH** an Equivalence Relation and a Partial Order on a non-empty set `S`?",
        options: [
          "Reflexive",
          "Transitive",
          "Symmetric",
          "Antisymmetric"
        ],
        answer: [0, 1],
        explanation: "Both Equivalence Relations and Partial Orders require Reflexivity and Transitivity (they differ on Symmetry vs Antisymmetry)."
      },
      {
        id: "math-s39-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Definite Integral Symmetry Property",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `I = integral_0^4 ( x^3 - 6*x^2 + 12*x ) dx`.",
        answer: 32,
        explanation: "Antiderivative `[x^4 / 4 - 2*x^3 + 6*x^2]_0^4 = (256/4) - 2(64) + 6(16) = 64 - 128 + 96 = 32`."
      },
      {
        id: "math-s39-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Math · Characteristic Equation Diagonalization",
        syllabusTopic: "Linear Algebra",
        question: "If a `3 x 3` matrix `A` has eigenvalues `1, 4, 9`, what are the eigenvalues of `sqrt(A)`? (Specifically, of any symmetric positive-definite `B` with `B^2 = A` and positive eigenvalues):",
        options: [
          "`1, 2, 3`",
          "`1, 16, 81`",
          "`1/1, 1/4, 1/9`",
          "`-1, 4, 9`"
        ],
        answer: 0,
        explanation: "If `B` has eigenvalues `lambda_i > 0` and `B^2 = A`, then `lambda_i^2 in {1, 4, 9}`, giving `lambda_i in {1, 2, 3}`."
      },
      {
        id: "math-s39-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Subsets Containing Fixed Element",
        syllabusTopic: "Combinatorics",
        question: "How many `4`-element subsets of `{1, 2, 3, 4, 5, 6, 7}` contain **element `1`**?",
        answer: 20,
        explanation: "Fixing `1` leaves `3` more elements to pick from the remaining `6`: `C(6, 3) = (6 * 5 * 4) / 6 = 20`."
      },
      {
        id: "math-s39-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Math · Predicate Logic Unique Existence Symbol",
        syllabusTopic: "Predicate Logic",
        question: "Which formula translates \"**There exists a UNIQUE `x` such that `P(x)` holds**\" (`exists! x P(x)`)?",
        options: [
          "`exists x forall y (P(x) /\\ (P(y) -> x = y))`",
          "`forall x exists y (P(x) -> x = y)`",
          "`exists x P(x) /\\ forall y (~P(y))`",
          "`forall x (P(x) -> exists y (y = x))`"
        ],
        answer: 0,
        explanation: "`exists x` guarantees at least one witness `x` satisfying `P(x)`, and `forall y (P(y) -> x = y)` guarantees any witness equals `x` (at most one)."
      },
      {
        id: "math-s39-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Math · Poisson Second Moment",
        syllabusTopic: "Probability — Poisson",
        question: "Let `X ~ Poisson(lambda = 5)`. Compute `E[X * (X - 1)]`.",
        answer: 25,
        explanation: "The second factorial moment `E[X(X - 1)] = E[X^2] - E[X] = Var(X) + (E[X])^2 - E[X] = lambda + lambda^2 - lambda = lambda^2`. For `lambda = 5`, `5^2 = 25`."
      }
    ]
  },

  // =========================================================================
  // SET 40: Mixed All-Topics Engineering Mathematics Practice XX (Grand Full-Syllabus Mock)
  // =========================================================================
  {
    setIndex: 39,
    title: "Set 40: Mixed Engineering Math XX (Grand Full-Syllabus Mock)",
    subtitle: "Grand 20-question full-syllabus GATE Engineering Mathematics capstone mixing Propositional/Predicate Logic, Posets/Relations, Combinatorics, Graph Theory, Linear Algebra, Calculus, Probability & Statistics.",
    checklist: [
      "Complete mastery across all 6 GATE Engineering Mathematics modules",
      "Fast error-free computation of Eigenvalues, Integrals, Limits & Bayes",
      "Rigorous GATE MSQ, MCQ & NAT invariant checking",
    ],
    traps: [
      "Always check subtle boundary assumptions in GATE Math: empty domains for predicate quantifiers, `<=` vs `<` in probability (`P(X = c) = 0` for continuous RVs ONLY!), and `det(k*A) = k^n * det(A)`.",
      "Contrast symmetric matrix properties with general matrices: non-symmetric matrices CAN have complex eigenvalues or non-orthogonal eigenvectors!",
    ],
    questions: [
      {
        id: "math-s40-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Tautology & Logical Equivalence",
        syllabusTopic: "Propositional Logic",
        question: "Which formula is logically equivalent to `(p -> q) \\/ (p -> ~q)`?",
        options: [
          "Contradiction (`FALSE`)",
          "**Tautology (`TRUE`)**",
          "`p`",
          "`~p`"
        ],
        answer: 1,
        explanation: "`(~p \\/ q) \\/ (~p \\/ ~q) = ~p \\/ (q \\/ ~q) = ~p \\/ TRUE = TRUE` (Tautology!)."
      },
      {
        id: "math-s40-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Linear Algebra Eigenvalue Determinant Trace",
        syllabusTopic: "Linear Algebra",
        question: "A `3 x 3` matrix `A` has eigenvalues `2, -1, 3`. Compute `det(A + I) + trace(A^2)`.",
        answer: 14,
        explanation: "Eigenvalues of `A + I` are `3, 0, 4`, so `det(A + I) = 3 * 0 * 4 = 0` (`lambda = -1` implies `A + I` is singular!). Eigenvalues of `A^2` are `4, 1, 9`, giving `trace(A^2) = 4 + 1 + 9 = 14`. Total = `0 + 14 = 14`."
      },
      {
        id: "math-s40-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Combinatorics Inclusion-Exclusion Onto Count",
        syllabusTopic: "Combinatorics",
        question: "How many **onto (surjective)** functions exist from a `5`-element set `A` to a `2`-element set `B`?",
        answer: 30,
        explanation: "Every function `A -> {0, 1}` is onto EXCEPT the `2` constant functions (`all 0` and `all 1`): `2^5 - 2 = 32 - 2 = 30`."
      },
      {
        id: "math-s40-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Continuous Random Variable Integration & Mode",
        syllabusTopic: "Probability — Continuous RVs",
        question: "Continuous RV `X` has density `f(x) = 3/4 * (1 - x^2)` on `[-1, 1]` and `0` elsewhere. What are its **Mean (`E[X]`)** and **Mode**?",
        options: [
          "Mean = `0`, Mode = `0`",
          "Mean = `3/4`, Mode = `0`",
          "Mean = `0`, Mode = `1`",
          "Mean = `1/2`, Mode = `1/2`"
        ],
        answer: 0,
        explanation: "Since `f(-x) = f(x)` is symmetric about `0`, `E[X] = 0`, and `1 - x^2` uniquely peaks at `x = 0`, giving `Mode = 0`."
      },
      {
        id: "math-s40-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Graph Theory Comprehensive Properties",
        syllabusTopic: "Graph Theory",
        question: "Which statements hold for ALL finite simple undirected graphs `G = (V, E)`?",
        options: [
          "The number of vertices of **odd degree** in `G` is ALWAYS even",
          "If `G` has `n >= 2` vertices, at least two vertices in `G` share the SAME degree",
          "If `G` is connected planar with `V >= 3`, `|E| <= 3|V| - 6`",
          "Every connected graph with `V` vertices and `V` edges is a tree"
        ],
        answer: [0, 1, 2],
        explanation: "Sum of degrees = `2|E|` forces even count of odd vertices; degrees lie in `{0..n-1}` (and `0` & `n-1` cannot coexist), forcing two equal degrees by Pigeonhole; planar bound `<= 3V - 6` holds. A connected graph with `V` edges has exact `1` cycle (NOT a tree, which has `V - 1` edges)."
      },
      {
        id: "math-s40-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Bayes' Network Server Packet Error",
        syllabusTopic: "Probability — Bayes' Theorem",
        question: "Server 1 handles `50%` of requests (`error rate = 2%`), Server 2 handles `30%` (`error rate = 4%`), Server 3 handles `20%` (`error rate = 4%`). Given an **error** occurred, express `P(Server 1 | Error)` as `a / b` (`gcd = 1`). Enter `a + b`.",
        answer: 4,
        explanation: "`P(E and S1) = 0.50*0.02 = 0.010`; `P(E and S2) = 0.30*0.04 = 0.012`; `P(E and S3) = 0.20*0.04 = 0.008`. Total `P(E) = 0.030`. Thus `P(S1 | E) = 0.010 / 0.030 = 1 / 3`. `a + b = 1 + 3 = 4`."
      },
      {
        id: "math-s40-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · L'Hopital Form `0 * inf` Limit",
        syllabusTopic: "Calculus — Limits",
        question: "Evaluate `lim_{x -> 0^+} ( x * ln(x) )`.",
        options: [
          "`-infinity`",
          "`0`",
          "`-1`",
          "`1`"
        ],
        answer: 1,
        explanation: "Rewrite as `ln(x) / (1 / x)` (`-inf / +inf`) and apply L'Hopital: `(1 / x) / (-1 / x^2) = -x -> 0`."
      },
      {
        id: "math-s40-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Matrix Determinant Row-Linear Dependence",
        syllabusTopic: "Linear Algebra",
        question: "Compute the determinant of the `3 x 3` matrix `A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`.",
        answer: 0,
        explanation: "Rows are in arithmetic progression (`Row 3 = 2 * Row 2 - Row 1`), making rows linearly dependent, so `det(A) = 0`."
      },
      {
        id: "math-s40-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Poset Extremal Bounds & Hasse",
        syllabusTopic: "Posets & Lattices",
        question: "Every **finite lattice** `(L, <=)` MUST possess:",
        options: [
          "At most `2` elements",
          "A **unique least element (`0_hat`) and unique greatest element (`1_hat`)**",
          "An even number of elements",
          "A unique complement for every element"
        ],
        answer: 1,
        explanation: "Because every pair has a GLB and LUB, finite induction over `|L|` constructs global meet (`0_hat = inf L`) and global join (`1_hat = sup L`), both unique."
      },
      {
        id: "math-s40-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Expected Number of Fixed Points in Random Derangement",
        syllabusTopic: "Probability — Expectation",
        question: "If `N` people throw their hats in the air and pick randomly (`1` hat each uniformly), let `X` be the total number of people who get their OWN hat back. For `N = 50`, what is `Var(X)` (`Exact variance of fixed points for any N >= 2`)?",
        answer: 1,
        explanation: "For `X = sum_{i=1}^N I_i` (indicators of fixed points), `E[X] = 1` and for any `N >= 2`, `E[X(X-1)] = N(N-1) * (1 / (N(N-1))) = 1`, giving `Var(X) = E[X(X-1)] + E[X] - (E[X])^2 = 1 + 1 - 1 = 1`."
      },
      {
        id: "math-s40-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Binomial Variance Peak Ratio",
        syllabusTopic: "Statistics & Distributions",
        question: "For fixed `n`, which success probability `p in [0, 1]` maximizes the variance `Var(X) = n * p * (1 - p)` of `Binomial(n, p)`?",
        options: [
          "`p = 0`",
          "`p = 1 / 4`",
          "`p = 1 / 2`",
          "`p = 1`"
        ],
        answer: 2,
        explanation: "`f(p) = p - p^2` maximizes where `f'(p) = 1 - 2p = 0 => p = 1/2` (`max variance = n / 4`)."
      },
      {
        id: "math-s40-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Definite Integral By Substitution",
        syllabusTopic: "Calculus — Integration",
        question: "Evaluate `I = integral_0^{pi / 2} ( 10 * sin(x) * cos(x) ) dx`.",
        answer: 5,
        explanation: "Using `u = sin(x)`, `du = cos(x) dx`: `10 * integral_0^1 u du = 10 * [u^2 / 2]_0^1 = 10 * (1/2) = 5`."
      },
      {
        id: "math-s40-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Predicate Logic Order Flip Contradiction",
        syllabusTopic: "Predicate Logic",
        question: "Which implication ALWAYS holds over ANY non-empty domain?",
        options: [
          "`(exists x forall y P(x, y)) -> (forall y exists x P(x, y))`",
          "`(forall y exists x P(x, y)) -> (exists x forall y P(x, y))`",
          "`(forall x exists y P(x, y)) -> (forall x forall y P(x, y))`",
          "`(exists x P(x)) -> (forall x P(x))`"
        ],
        answer: 0,
        explanation: "If ONE fixed `x_0` works for EVERY `y` (`exists x forall y`), then clearly for every `y`, such an `x` (`x_0`) exists (`forall y exists x`). The converse fails universally."
      },
      {
        id: "math-s40-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Graph Edge Count Regular `k`-Graph",
        syllabusTopic: "Graph Theory",
        question: "A `4`-regular simple graph has `12` vertices. How many **edges** does it have?",
        answer: 24,
        explanation: "`2 * |E| = sum deg(v) = 12 * 4 = 48 => |E| = 24`."
      },
      {
        id: "math-s40-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Calculus Mean Value & Integrals Synthesis",
        syllabusTopic: "Calculus",
        question: "Which Calculus theorems/properties are **TRUE**?",
        options: [
          "Every differentiable function on `(a, b)` is continuous on `(a, b)`",
          "If `f(x)` is odd (`f(-x) = -f(x)`) and continuous on `[-a, a]`, then `integral_{-a}^a f(x) dx = 0`",
          "By Fundamental Theorem of Calculus, `(d/dx) integral_a^x f(t) dt = f(x)` when `f` is continuous",
          "If `f'(x) > 0` for all `x in R`, `f` can still have a local maximum"
        ],
        answer: [0, 1, 2],
        explanation: "Differentiability implies continuity; odd integrals cancel on symmetric intervals; FTC gives `f(x)`. A strictly increasing function (`f' > 0` everywhere) CANNOT have any local extrema."
      },
      {
        id: "math-s40-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Linear Algebra Vector Space Dimension Intersection",
        syllabusTopic: "Linear Algebra",
        question: "Let `U` and `W` be two subspaces of `R^7` with `dim(U) = 4`, `dim(W) = 5`, and `dim(U + W) = 7`. Compute `dim(U intersect W)`.",
        answer: 2,
        explanation: "Grassmann's dimension formula: `dim(U + W) = dim(U) + dim(W) - dim(U intersect W) => 7 = 4 + 5 - dim(U intersect W) => dim(U intersect W) = 2`."
      },
      {
        id: "math-s40-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Combinatorics Circular Necklaces vs Linear",
        syllabusTopic: "Combinatorics",
        question: "What is the number of ways to seat `5` people around a circular table if two specific people `A` and `B` MUST sit **next to each other** (`rotations equivalent`)?",
        options: [
          "`6`",
          "`12`",
          "`24`",
          "`48`"
        ],
        answer: 1,
        explanation: "Glue `{A, B}` into `1` super-person among `4` items around the table (`(4 - 1)! = 6`), then arrange `(A, B)` internally in `2! = 2` orders: `6 * 2 = 12`."
      },
      {
        id: "math-s40-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Covariance Identity Computation",
        syllabusTopic: "Probability — Moments",
        question: "Random variables `X` and `Y` satisfy `E[X] = 4, E[Y] = 5` and `E[X * Y] = 27`. Compute `Cov(X, Y)`.",
        answer: 7,
        explanation: "`Cov(X, Y) = E[X * Y] - E[X] * E[Y] = 27 - (4 * 5) = 27 - 20 = 7`."
      },
      {
        id: "math-s40-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Binary Relations Reflexive Closure Size",
        syllabusTopic: "Sets & Relations",
        question: "Let `R = {(1, 2), (2, 3), (3, 3)}` on `{1, 2, 3, 4}`. How many **additional ordered pairs** must be added to `R` to make its reflexive closure?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 2,
        explanation: "The reflexive closure must contain `(1, 1), (2, 2), (3, 3), (4, 4)`. Since `(3, 3)` is already in `R`, we must add `3` missing diagonal pairs: `(1, 1), (2, 2), (4, 4)`."
      },
      {
        id: "math-s40-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Eigenvalue Final Matrix Power Determinant",
        syllabusTopic: "Linear Algebra",
        question: "If `A` is a `3 x 3` matrix with `det(A) = -2`, what is `det(2 * A^2)`?",
        answer: 32,
        explanation: "`det(2 * A^2) = 2^3 * det(A^2) = 8 * (-2)^2 = 8 * 4 = 32`."
      }
    ]
  }
];
