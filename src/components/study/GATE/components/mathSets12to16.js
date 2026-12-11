// GATE CSE Engineering Mathematics Question Sets: Sets 12 to 16 (20 GATE Qs per set = 100 Qs)

export const MATH_SETS_12_TO_16 = [
  // =========================================================================
  // SET 12: System of Linear Equations, Vector Spaces & LU Decomposition
  // =========================================================================
  {
    setIndex: 11,
    title: "Set 12: System of Linear Equations, Vector Spaces & LU Decomposition",
    subtitle: "Covers Rouché-Capelli consistency (rank(A) vs rank([A|b])), solution space dimension, basis/linear independence, and Doolittle/Crout LU decomposition.",
    checklist: [
      "Unique vs infinite vs no solution via rank(A) vs rank([A|b]) vs variables n",
      "Homogeneous Ax = 0 non-trivial solutions iff rank(A) < n (dim = n - rank(A))",
      "Vector space dimension, subspace intersection/sum dim(U+W), LU decomposition existence",
    ],
    traps: [
      "A non-homogeneous system `Ax = b` (`b != 0`) does NOT form a vector subspace (does not contain `0`!), whereas the homogeneous nullspace `Ax = 0` ALWAYS does!",
      "LU decomposition WITHOUT row pivoting (`A = L U`) exists uniquely when all **leading principal minors** of `A` are non-zero — having `det(A) != 0` alone is NOT enough if `a_{11} = 0`!",
    ],
    questions: [
      {
        id: "math-s12-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Linear System Consistency",
        syllabusTopic: "Rouché-Capelli Theorem",
        question: "Consider `A x = b` where `A` is a `5 x 7` real matrix with `rank(A) = 5`. For ANY vector `b in R^5`, the system has:",
        options: [
          "Either no solution or a unique solution",
          "A unique solution",
          "Infinitely many solutions forming a `2`-dimensional affine subspace",
          "No solution unless `b = 0`"
        ],
        answer: 2,
        explanation: "Since `rank(A) = 5` equals the number of rows, adding column `b` cannot exceed rank `5`, so `rank([A | b]) = rank(A) = 5` ALWAYS (consistent!). With `7` unknowns, free variables = `7 - 5 = 2`, giving a `2`-dimensional affine solution set for every `b`."
      },
      {
        id: "math-s12-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Homogeneous System Nullity",
        syllabusTopic: "Null Space Dimension",
        question: "Let `A` be a `4 x 4` matrix over `R` in which every row sums to `0`, and `rank(A) = 3`. If `v = [x_1, x_2, x_3, x_4]^T` solves `A v = 0` with `x_1 = 5`, what is `x_1 + x_2 + x_3 + x_4`?",
        answer: 20,
        explanation: "Because every row of `A` sums to `0`, `u = [1, 1, 1, 1]^T` satisfies `A u = 0`. Since `nullity(A) = 4 - 3 = 1`, EVERY solution to `A v = 0` is a scalar multiple `k * [1, 1, 1, 1]^T`. Setting `x_1 = 5` gives `v = [5, 5, 5, 5]^T`, summing to `20`."
      },
      {
        id: "math-s12-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Parameter For Infinite Solutions",
        syllabusTopic: "Parametric Consistency",
        question: "For what value of constant `k` does the system `x + y + z = 3`, `x + 2y + 3z = 6`, `x + 3y + k*z = 9` have **infinitely many** solutions?",
        answer: 5,
        explanation: "Eliminating `x` from equations 2 and 3 yields: `(R2 - R1): y + 2z = 3`, and `(R3 - R1): 2y + (k - 1)z = 6`. Notice `R3' = 2 * R2'` gives infinite solutions iff `k - 1 = 4`, i.e. `k = 5` (if `k != 5`, unique solution since `z = 0, y = 3, x = 0`)."
      },
      {
        id: "math-s12-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Subspaces & Linear Independence",
        syllabusTopic: "Vector Space Axioms",
        question: "Which subsets of `R^3` form valid **vector subspaces** over `R`? (Choose ALL that apply)",
        options: [
          "`{(x, y, z) | x + 2y - 3z = 0}`",
          "`{(x, y, z) | x + y + z = 1}`",
          "`{(x, y, z) | x = 2z AND y = -z}`",
          "`{(x, y, z) | x >= 0 AND y >= 0 AND z >= 0}`"
        ],
        answer: [0, 2],
        explanation: "(A) is a plane through the origin (valid 2D subspace). (B) fails containing `(0,0,0)`. (C) is the line spanned by `(2, -1, 1)` (valid 1D subspace). (D) fails scalar multiplication by `-1`."
      },
      {
        id: "math-s12-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Doolittle LU Decomposition",
        syllabusTopic: "LU Factorization Entries",
        question: "Factor `A = [[2, 4, -2], [4, 9, -3], [-2, -3, 7]]` into `A = L * U` via Doolittle's method (`L` has `1`s on its main diagonal, `U` is upper triangular). What is the diagonal entry `U_{3, 3}`?",
        answer: 4,
        explanation: "Row 1 of `U`: `[2, 4, -2]`. Column 1 of `L`: `l_{21} = 4/2 = 2`, `l_{31} = -2/2 = -1`. Subtract from Row 2: `[4,9,-3] - 2*[2,4,-2] = [0, 1, 1]` -> `U_{2,2} = 1, U_{2,3} = 1`. Subtract from Row 3: `[-2,-3,7] - (-1)*[2,4,-2] = [0, 1, 5]`. Then `l_{32} = 1 / 1 = 1`, and `R3 - l_{32}*R2 = [0, 0, 5 - 1] = [0, 0, 4]` -> `U_{3,3} = 4` (det check: `2 * 1 * 4 = 8`)."
      },
      {
        id: "math-s12-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Subspace Intersection Dimension",
        syllabusTopic: "Grassmann's Dimension Formula",
        question: "Let `U` and `W` be two distinct `3`-dimensional subspaces inside `R^5`. What is the **MINIMUM possible dimension** of their intersection `dim(U INTERSECT W)`?",
        answer: 1,
        explanation: "Since `U + W SUBSET R^5`, `dim(U + W) <= 5`. By Grassmann's formula `dim(U INTERSECT W) = dim(U) + dim(W) - dim(U + W) >= 3 + 3 - 5 = 1`."
      },
      {
        id: "math-s12-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Orthogonal Complement Dimension",
        syllabusTopic: "Four Fundamental Subspaces",
        question: "If `A` is a `6 x 9` real matrix with `rank(A) = 4`, what is the dimension of its **left null space** (`null space of A^T`)?",
        options: [
          "`2`",
          "`4`",
          "`5`",
          "`3`"
        ],
        answer: 0,
        explanation: "`A^T` has size `9 x 6` (`6` columns) and `rank(A^T) = rank(A) = 4`. By Rank-Nullity on `A^T`, `dim(N(A^T)) = 6 - 4 = 2`."
      },
      {
        id: "math-s12-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Linear Dependence Check",
        syllabusTopic: "Span & Dependence Parameter",
        question: "For what integer `c` are the three vectors `v1 = [1, 2, 1]^T`, `v2 = [2, 5, 3]^T`, and `v3 = [3, 8, c]^T` **linearly dependent**?",
        answer: 5,
        explanation: "Notice `2*v2 - v1 = [4-1, 10-2, 6-1]^T = [3, 8, 5]^T`! Equivalently `det([v1, v2, v3]) = 1(5c - 24) - 2(2c - 9) + 3(6 - 5) = c - 3 - 2 + ... = c - 5 = 0 => c = 5`."
      },
      {
        id: "math-s12-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Basis Count / Steinitz Exchange",
        syllabusTopic: "Dimension Invariance",
        question: "Suppose `V` is a finite-dimensional vector space of dimension `4`. Which statement is **ALWAYS TRUE**?",
        options: [
          "Any `4` vectors in `V` form a basis.",
          "Any `4` linearly independent vectors in `V` form a basis.",
          "Any `5` vectors can be linearly independent if chosen carefully.",
          "Any `3` vectors can span `V` if linearly independent."
        ],
        answer: 1,
        explanation: "In an `n`-dimensional space, ANY `n` linearly independent vectors automatically span `V` and form a basis (and any `> n` vectors are dependent; any `< n` vectors cannot span)."
      },
      {
        id: "math-s12-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Inconsistent System Parameter",
        syllabusTopic: "No Solution Condition",
        question: "Consider the `2 x 2` linear system `3x - 6y = 6` and `-2x + 4y = a`. For what integer `a` is the system **CONSISTENT** (having infinitely many solutions)?",
        answer: -4,
        explanation: "Multiplying `3x - 6y = 6` by `-2/3` yields `-2x + 4y = -4`. For consistency (`rank(A) = rank([A | b]) = 1`), `a` must equal `-4`."
      },
      {
        id: "math-s12-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE LU Without Pivoting Condition",
        syllabusTopic: "Gaussian Elimination Failure Without Swaps",
        question: "For which matrix does `A = L * U` (with NO row exchanges / permutation matrix `P`) **FAIL** to exist despite `det(A) != 0`?",
        options: [
          "`[[2, 1], [1, 2]]`",
          "`[[0, 1], [1, 0]]`",
          "`[[3, 4], [6, 9]]`",
          "`[[1, 2], [2, 5]]`"
        ],
        answer: 1,
        explanation: "In `A = [[0, 1], [1, 0]]`, the leading `1 x 1` principal minor `a_{11} = 0` (`det = -1 != 0`). If `A = L U`, then `a_{11} = l_{11} u_{11} = 0`, forcing `l_{11} = 0` or `u_{11} = 0`, which makes `L` or `U` singular (`det(A) = 0`), contradiction!"
      },
      {
        id: "math-s12-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Orthogonal Projection Matrix",
        syllabusTopic: "Gram-Schmidt / Least Squares Projection",
        question: "Let `a = [1, 2, 2]^T` and consider orthogonal projection matrix `P = (a * a^T) / (a^T * a)`. What is `trace(P) + rank(P)`?",
        answer: 2,
        explanation: "`a^T a = 1 + 4 + 4 = 9`. `P` is a rank-`1` orthogonal projection (`P^2 = P`), so `rank(P) = 1` and `trace(P) = sum (a_i^2 / ||a||^2) = 1`. Sum `1 + 1 = 2`."
      },
      {
        id: "math-s12-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Matrix Column Space & Solutions",
        syllabusTopic: "Consistency & Basis Properties",
        question: "Let `A` be an `m x n` real matrix. Which statements are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "`A x = b` is consistent iff `b` lies in the column space `Col(A)`.",
          "If `x_p` solves `A x = b`, then EVERY solution is `x_p + x_h` for some `x_h in Null(A)`.",
          "If `rank(A) = n` (`full column rank`), `A x = b` has AT MOST ONE solution for every `b`.",
          "If `rank(A) = m < n`, `A x = b` has NO solution for most `b in R^m`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are core linear algebra truths. (D) is false: `rank(A) = m` (`full row rank`) means columns span all of `R^m`, so `A x = b` has infinitely many solutions for EVERY `b in R^m`!"
      },
      {
        id: "math-s12-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Determinant From LU",
        syllabusTopic: "Cost & Determinant of LU",
        question: "Suppose `A = L * U` where `L` is unit lower-triangular (`diagonal all 1s`) and `U` has diagonal `[3, -2, 5, 4]`. What is `det(2 * A)`?",
        answer: -1920,
        explanation: "`det(L) = 1` and `det(U) = 3 * (-2) * 5 * 4 = -120`, so `det(A) = -120`. For the `4 x 4` matrix `2 * A`, `det(2 * A) = 2^4 * (-120) = 16 * (-120) = -1920`."
      },
      {
        id: "math-s12-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Homogeneous Solution Linearity",
        syllabusTopic: "Linear Combinations of Solutions",
        question: "Suppose `v_1` and `v_2` are two distinct solutions to the non-homogeneous system `A x = b` (`b != 0`). Which expression MUST also solve `A x = b`?",
        options: [
          "`v_1 + v_2`",
          "`3 * v_1 - 2 * v_2`",
          "`v_1 - v_2`",
          "`(v_1 + v_2) / 3`"
        ],
        answer: 1,
        explanation: "An affine combination `alpha*v_1 + beta*v_2` satisfies `A(alpha*v_1 + beta*v_2) = (alpha + beta) * b`, which equals `b` iff `alpha + beta = 1`! Here `3 + (-2) = 1`."
      },
      {
        id: "math-s12-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Gram-Schmidt Inner Product Orthogonalization",
        syllabusTopic: "Orthogonal Projection Coefficient",
        question: "Apply Gram-Schmidt to `u_1 = [1, 1, 0]^T` and `u_2 = [1, 0, 2]^T`. Let `v_1 = u_1` and `v_2 = u_2 - c * v_1` (`v_2` orthogonal to `v_1`). What is `||v_2||^2` (`squared Euclidean norm of v_2`)?",
        answer: 4.5,
        explanation: "`c = (u_2 . v_1) / (v_1 . v_1) = 1 / 2 = 0.5`. Thus `v_2 = [1, 0, 2]^T - [0.5, 0.5, 0]^T = [0.5, -0.5, 2]^T`. `||v_2||^2 = 0.25 + 0.25 + 4 = 4.5`."
      },
      {
        id: "math-s12-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Row Operations Preserve What",
        syllabusTopic: "Row Space vs Column Space",
        question: "Performing elementary **row operations** on matrix `A` to obtain row-echelon matrix `R` is ALWAYS guaranteed to preserve:",
        options: [
          "The column space `Col(A)`",
          "The row space `Row(A)` and null space `Null(A)`",
          "The eigenvalues of `A`",
          "The trace of `A`"
        ],
        answer: 1,
        explanation: "Elementary row operations take linear combinations of rows, leaving `Row(A)` and solutions to `A x = 0` (`Null(A)`) completely unchanged (while `Col(A)`, eigenvalues, and trace generally change!)."
      },
      {
        id: "math-s12-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Dimension of Matrix Vector Space",
        syllabusTopic: "Space of Symmetric Matrices",
        question: "What is the dimension of the real vector space of all `5 x 5` **symmetric** matrices whose **trace is `0`**?",
        answer: 14,
        explanation: "The dimension of `5 x 5` symmetric matrices is `n(n + 1)/2 = 5*6/2 = 15`. Imposing `1` non-trivial linear constraint `trace(A) = a_{11} + ... + a_{55} = 0` reduces the dimension by `1`: `15 - 1 = 14`."
      },
      {
        id: "math-s12-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Normal Equations Least Squares",
        syllabusTopic: "Overdetermined Ax = b",
        question: "For an inconsistent overdetermined system `A x = b` (`m > n`, full column rank), the least-squares solution `x*` minimizing `||A x - b||_2` solves the normal equations:",
        options: [
          "`(A * A^T) x* = b`",
          "`(A^T * A) x* = A^T b`",
          "`(A + A^T) x* = b`",
          "`x* = A^T b`"
        ],
        answer: 1,
        explanation: "Setting the gradient of `||A x - b||_2^2` to zero (equivalently requiring residual `b - A x*` to be orthogonal to `Col(A)`, i.e. in `Null(A^T)`) yields `A^T (A x* - b) = 0 => (A^T A) x* = A^T b`."
      },
      {
        id: "math-s12-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cholesky Factorization Diagonal",
        syllabusTopic: "Symmetric Positive Definite L L^T",
        question: "Symmetric positive definite matrix `A = [[4, 6], [6, 25]]` has Cholesky factorization `A = L * L^T` where `L = [[l_{11}, 0], [l_{21}, l_{22}]]` (`l_{ii} > 0`). What is `l_{11} + l_{21} + l_{22}`?",
        answer: 9,
        explanation: "`l_{11}^2 = 4 => l_{11} = 2`. `l_{11} l_{21} = 6 => l_{21} = 3`. `l_{21}^2 + l_{22}^2 = 25 => 9 + l_{22}^2 = 25 => l_{22} = 4`. Sum `2 + 3 + 4 = 9`."
      }
    ]
  },

  // =========================================================================
  // SET 13: Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem
  // =========================================================================
  {
    setIndex: 12,
    title: "Set 13: Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem",
    subtitle: "Covers characteristic polynomials, AM vs GM, diagonalizability, symmetric orthogonal eigenvectors, Cayley-Hamilton polynomial reduction & matrix powers.",
    checklist: [
      "Sum of eigenvalues = trace(A), product = det(A); eigenvalues of f(A) are f(lambda)",
      "Diagonalizable iff geometric multiplicity equals algebraic multiplicity for every eigenvalue",
      "Real symmetric matrices have real eigenvalues & orthogonal eigenvectors for distinct lambdas",
    ],
    traps: [
      "Singular matrix iff `0` IS an eigenvalue (`det(A) = 0`)! Adding `k * I` shifts EVERY eigenvalue from `lambda` to `lambda + k` without changing eigenvectors!",
      "All-1 matrix `J_n` (every entry = `1`, rank `1`) has eigenvalues `n` (multiplicity `1`) and `0` (multiplicity `n - 1`) — so `J_n + I_n` has eigenvalues `n + 1` once and `1` `(n - 1)` times!",
    ],
    questions: [
      {
        id: "math-s13-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Eigenvalues of f(A)",
        syllabusTopic: "Polynomial Transform of Spectrum",
        question: "A `3 x 3` matrix `A` has eigenvalues `1, -2, 3`. What is `trace(A^2 + 3*A + 2*I)`?",
        answer: 26,
        explanation: "Eigenvalues of `B = A^2 + 3A + 2I` are `lambda^2 + 3*lambda + 2`: `1 + 3 + 2 = 6`, `4 - 6 + 2 = 0`, `9 + 9 + 2 = 20`. `trace(B) = 6 + 0 + 20 = 26`."
      },
      {
        id: "math-s13-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE All-Ones / Rank-1 Shifted Eigenvalue",
        syllabusTopic: "Rank-1 Perturbation Spectrum",
        question: "Consider the `4 x 4` matrix `M = [[2, 1, 1, 1], [1, 2, 1, 1], [1, 1, 2, 1], [1, 1, 1, 2]]`. What is the **largest eigenvalue** of `M`, plus **`det(M)`** (`lambda_max + det(M)`)?",
        answer: 10,
        explanation: "Write `M = I_4 + u u^T` where `u = [1,1,1,1]^T`. Eigenvalues of `u u^T` are `4, 0, 0, 0`, so eigenvalues of `M` are `5, 1, 1, 1` (`lambda_max = 5`). `det(M) = 5 * 1 * 1 * 1 = 5`. Sum `5 + 5 = 10`."
      },
      {
        id: "math-s13-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Diagonalizability & Multiplicities",
        syllabusTopic: "AM vs GM Conditions",
        question: "Which matrices MUST ALWAYS be **diagonalizable** over the specified field? (Choose ALL that apply)",
        options: [
          "Any `n x n` matrix having `n` **distinct** eigenvalues (over `C`)",
          "Any **real symmetric** `n x n` matrix (over `R`)",
          "Any `n x n` upper-triangular matrix over `R`",
          "Any **idempotent** matrix `P^2 = P` (over `R` or `C`)"
        ],
        answer: [0, 1, 3],
        explanation: "(A) Distinct eigenvalues force linearly independent eigenvectors. (B) Spectral Theorem guarantees orthogonal diagonalization for real symmetric matrices. (C) fails on `[[1, 1], [0, 1]]` (repeated eigenvalue `1` has AM=2, GM=1). (D) Minimal polynomial divides `x(x - 1)` (distinct linear factors!), so EVERY idempotent matrix is diagonalizable!"
      },
      {
        id: "math-s13-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Geometric Multiplicity Computation",
        syllabusTopic: "Eigenspace Dimension",
        question: "Matrix `A = [[3, 1, 0], [0, 3, 0], [0, 0, 3]]` has `lambda = 3` as its only eigenvalue (algebraic multiplicity `3`). What is its **geometric multiplicity** `dim(Null(A - 3I))`?",
        answer: 2,
        explanation: "`A - 3I = [[0, 1, 0], [0, 0, 0], [0, 0, 0]]`, which has `rank = 1`. Thus geometric multiplicity = `3 - 1 = 2` (since GM=2 < AM=3, `A` is non-diagonalizable)."
      },
      {
        id: "math-s13-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cayley-Hamilton Inverse Expressibility",
        syllabusTopic: "Cayley-Hamilton Polynomial",
        question: "A `3 x 3` matrix `A` satisfies `A^3 - 5*A^2 + 6*A - 2*I = 0`. What is `A^(-1)`?",
        options: [
          "`(1/2) * (A^2 - 5*A + 6*I)`",
          "`(1/2) * (A^2 + 5*A - 6*I)`",
          "`A^2 - 5*A + 6*I`",
          "`(-1/2) * (A^2 - 5*A + 6*I)`"
        ],
        answer: 0,
        explanation: "Rearranging gives `A * (A^2 - 5A + 6I) = 2I => A^(-1) = (1/2) * (A^2 - 5A + 6I)`."
      },
      {
        id: "math-s13-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Symmetric Matrix Orthogonal Eigenvectors",
        syllabusTopic: "Orthogonality of Distinct Eigenspaces",
        question: "A real symmetric `3 x 3` matrix `A` has `[1, 2, -1]^T` as an eigenvector for `lambda_1 = 2` and `[3, k, 5]^T` as an eigenvector for `lambda_2 = 7`. What must `k` equal?",
        answer: 1,
        explanation: "Eigenvectors of a real symmetric matrix corresponding to distinct eigenvalues (`2 != 7`) are orthogonal: `1*3 + 2*k + (-1)*5 = 0 => 2k - 2 = 0 => k = 1`."
      },
      {
        id: "math-s13-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Positive Definite Matrix Parameters",
        syllabusTopic: "Sylvester's Positive Definite Criterion",
        question: "Consider symmetric matrix `A = [[2, 4], [4, k]]`. What is the **SMALLEST integer `k`** such that `A` is **strictly positive definite** (`both eigenvalues > 0`)?",
        answer: 9,
        explanation: "Leading principal minors must be `> 0`: `m_1 = 2 > 0`, `m_2 = 2k - 16 > 0 => k > 8`. Smallest integer `k = 9`."
      },
      {
        id: "math-s13-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Eigenvalues of AB vs BA",
        syllabusTopic: "Same Nonzero Spectrum",
        question: "Let `A` be `4 x 2` and `B` be `2 x 4`. If `B * A` (`2 x 2`) has eigenvalues `3` and `-5`, what are the `4` eigenvalues of `A * B` (`4 x 4`)?",
        options: [
          "`3, -5, 1, 1`",
          "`3, -5, 0, 0`",
          "`6, -10, 0, 0`",
          "`15, 0, 0, 0`"
        ],
        answer: 1,
        explanation: "Nonzero eigenvalues of `AB` and `BA` match with identical multiplicities! Since `rank(A B) <= 2`, the other two eigenvalues of the `4 x 4` product `A B` must be `0, 0`, giving `3, -5, 0, 0`."
      },
      {
        id: "math-s13-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Power Reduction via Cayley-Hamilton",
        syllabusTopic: "High Matrix Power",
        question: "Matrix `A = [[1, 2], [2, 1]]` has characteristic polynomial `lambda^2 - 2*lambda - 3 = 0`. Writing `A^4 = c_1 * A + c_0 * I`, what is `c_1 + c_0`?",
        answer: 41,
        explanation: "Since `lambda^2 = 2*lambda + 3`, evaluating `lambda^4 = c_1*lambda + c_0` at eigenvalues `3` (`81 = 3c_1 + c_0`) and `-1` (`1 = -c_1 + c_0`) yields `4 c_1 = 80 => c_1 = 20` and `c_0 = 21` (`A^4 = 20A + 21I`). Thus `c_1 + c_0 = 41`."
      },
      {
        id: "math-s13-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Markov / Stochastic Matrix Steady State",
        syllabusTopic: "Perron-Frobenius / Unit Eigenvalue",
        question: "Every `3 x 3` row-stochastic matrix `P` (each row sums to `1`, non-negative entries) MUST have what **largest real eigenvalue** (guaranteeing a steady-state left eigenvector)?",
        answer: 1,
        explanation: "Because `P * [1, 1, 1]^T = 1 * [1, 1, 1]^T`, `lambda = 1` is ALWAYS an eigenvalue, and by Gershgorin's disc theorem every eigenvalue of a stochastic matrix has `|lambda| <= 1`."
      },
      {
        id: "math-s13-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Similarity Invariants",
        syllabusTopic: "Similar Matrices B = P^(-1) A P",
        question: "If `B = P^(-1) A P` (`B` is similar to `A`), which quantity can **CHANGE** between `A` and `B`?",
        options: [
          "Determinant and Trace",
          "Rank and Characteristic Polynomial",
          "Eigenvectors",
          "Eigenvalues (counting algebraic multiplicities)"
        ],
        answer: 2,
        explanation: "Similar matrices represent the same linear operator in different bases: they share determinant, trace, rank, characteristic polynomial, minimal polynomial, and eigenvalues, while individual coordinate **eigenvectors** transform by `P^(-1) v`."
      },
      {
        id: "math-s13-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE 2x2 Matrix Integer Eigenvalues",
        syllabusTopic: "Sum and Product of Eigenvalues",
        question: "Matrix `M = [[5, 3], [2, 6]]`. What is the **sum of the squares** of its eigenvalues (`lambda_1^2 + lambda_2^2`)?",
        answer: 73,
        explanation: "`lambda_1 + lambda_2 = trace(M) = 11`, and `lambda_1 * lambda_2 = det(M) = 30 - 6 = 24`. Hence `lambda_1^2 + lambda_2^2 = (lambda_1 + lambda_2)^2 - 2 lambda_1 lambda_2 = 121 - 48 = 73` (eigenvalues are `3` and `8`: `9 + 64 = 73`)."
      },
      {
        id: "math-s13-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Spectral Properties of Skew-Symmetric & Orthogonal",
        syllabusTopic: "Real vs Pure Imaginary Eigenvalues",
        question: "Which spectral statements are **ALWAYS TRUE** for real matrices? (Choose ALL that apply)",
        options: [
          "Every eigenvalue of a real **symmetric** matrix is real.",
          "Every non-zero eigenvalue of a real **skew-symmetric** matrix is purely imaginary.",
          "Every eigenvalue of an **involutory** matrix (`A^2 = I`) is either `+1` or `-1`.",
          "Every invertible real matrix has only real eigenvalues."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold universally. (D) is false: the `90 deg` rotation matrix `[[0, -1], [1, 0]]` is invertible (`det = 1`), yet has complex eigenvalues `+-i`!"
      },
      {
        id: "math-s13-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Eigenvector Missing Entry",
        syllabusTopic: "Checking A v = lambda v",
        question: "If `v = [2, -1, k]^T` is an eigenvector of `A = [[4, 2, 2], [0, 3, -1], [0, 0, 5]]` corresponding to eigenvalue `lambda = 5`, what is `k`?",
        answer: 2,
        explanation: "Row 2 of `(A - 5I) v = 0` gives `(-2)*(-1) + (-1)*k = 0 => k = 2`, which also satisfies Row 1: `(-1)*(2) + 2*(-1) + 2*(2) = 0` and Row 3: `0 = 0`."
      },
      {
        id: "math-s13-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Minimal Polynomial Degree",
        syllabusTopic: "Annihilating Polynomials",
        question: "Consider the `4 x 4` diagonal matrix `D = diag(2, 2, 5, 5)`. What is the degree of its **minimal polynomial** `m(x)`?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 1,
        explanation: "The minimal polynomial of any diagonalizable matrix is the product of `(x - lambda_i)` over **distinct** eigenvalues: `(x - 2)(x - 5)` has degree `2`."
      },
      {
        id: "math-s13-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Trace From Eigenvalue Multiplicity",
        syllabusTopic: "Rank 1 Matrix Spectrum",
        question: "Let `A` be a `5 x 5` matrix of rank `1` with `trace(A) = 7`. What is the **only non-zero eigenvalue** of `A`?",
        answer: 7,
        explanation: "A `5 x 5` rank-`1` matrix has a nullspace of dimension `4`, so eigenvalue `0` has multiplicity `>= 4`. The remaining single eigenvalue equals `trace(A) - 0 = 7`."
      },
      {
        id: "math-s13-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Rayleigh Quotient Bounds",
        syllabusTopic: "Symmetric Matrix Quadratic Form",
        question: "For a real symmetric matrix `A` with smallest eigenvalue `lambda_min = 3` and largest eigenvalue `lambda_max = 11`, what is the maximum value of `(x^T A x) / (x^T x)` over all non-zero `x in R^n`?",
        options: [
          "`3`",
          "`7`",
          "`11`",
          "`33`"
        ],
        answer: 2,
        explanation: "By the Rayleigh-Ritz theorem, `lambda_min <= (x^T A x)/(x^T x) <= lambda_max`, attaining `lambda_max = 11` at its corresponding eigenvector."
      },
      {
        id: "math-s13-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Eigenvalues of Transpose & Inverse Sum",
        syllabusTopic: "Spectrum of A + A^(-1)",
        question: "An invertible `2 x 2` matrix `A` has eigenvalues `2` and `4`. What is `trace(A + 4 * A^(-1))`?",
        answer: 9,
        explanation: "Eigenvalues of `A + 4 A^(-1)` are `2 + 4/2 = 4` and `4 + 4/4 = 5`. Trace = `4 + 5 = 9`."
      },
      {
        id: "math-s13-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Spectral Radius",
        syllabusTopic: "Nilpotent Matrix Eigenvalues",
        question: "If `N` is an `n x n` **nilpotent** matrix (`N^k = 0` for some `k >= 1`), what are ALL eigenvalues of `N`?",
        options: [
          "At least one `1` and remaining `0`",
          "All `n` eigenvalues are strictly `0`",
          "All eigenvalues are `+-1`",
          "Can be any numbers summing to `0`"
        ],
        answer: 1,
        explanation: "If `N v = lambda v` (`v != 0`), then `0 = N^k v = lambda^k v => lambda = 0` for EVERY eigenvalue."
      },
      {
        id: "math-s13-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Determinant of Symmetric Matrix via Eigenvalues",
        syllabusTopic: "Singular Value Connection",
        question: "Matrix `A` is `3 x 3` with eigenvalues `1, 2, -3`. What is `det(A^T * A)` (product of squared singular values)?",
        answer: 36,
        explanation: "`det(A^T A) = det(A)^2 = (1 * 2 * (-3))^2 = (-6)^2 = 36`."
      }
    ]
  },

  // =========================================================================
  // SET 14: Limits, Continuity, Differentiability & L'Hopital Forms
  // =========================================================================
  {
    setIndex: 13,
    title: "Set 14: Limits, Continuity, Differentiability & L'Hopital Forms",
    subtitle: "Covers indeterminate limits (0/0, 1^inf), piecewise continuity & differentiability, Rolle's Theorem, Lagrange & Cauchy MVTs, and Taylor expansion shortcuts.",
    checklist: [
      "1^inf exponential limit: lim (1 + f(x))^g(x) = exp(lim f(x)*g(x))",
      "Taylor shortcuts: sin(x) = x - x^3/6, cos(x) = 1 - x^2/2, e^x = 1 + x + x^2/2, ln(1+x) = x - x^2/2",
      "Continuity vs Differentiability: differentiable => continuous (converse fails e.g. |x|)",
    ],
    traps: [
      "NEVER apply L'Hopital's rule without first verifying `0/0` or `inf/inf` at the limit point — applying it to a `0/1` fraction silently gives the WRONG answer!",
      "At an interior extremum or critical point, a function need NOT be differentiable (corners like `|x|` can still be local minima — critical points have `f'(x) = 0` OR `f'(x)` undefined!).",
    ],
    questions: [
      {
        id: "math-s14-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Indeterminate Exponential Limit",
        syllabusTopic: "1^Infinity Form",
        question: "Evaluate `L = lim_{x -> infinity} ((x + 3) / (x - 1))^(2x)`. Enter the exact exponent `k` if `L = e^k`.",
        answer: 8,
        explanation: "Write `(x + 3)/(x - 1) = 1 + 4/(x - 1)`. For `1^inf` limit: `L = exp(lim_{x -> inf} 2x * 4/(x - 1)) = exp(8) = e^8`, so `k = 8`."
      },
      {
        id: "math-s14-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Taylor Expansion Limit Shortcut",
        syllabusTopic: "Higher-Order 0/0 Limit",
        question: "Compute `lim_{x -> 0} (e^x - 1 - x - x^2/2) / (x - sin(x))`.",
        answer: 1,
        explanation: "Numerator `= (1 + x + x^2/2 + x^3/6 + ...) - 1 - x - x^2/2 = x^3/6 + O(x^4)`. Denominator `= x - (x - x^3/6 + ...) = x^3/6 + O(x^5)`. Ratio approaches `(1/6) / (1/6) = 1`."
      },
      {
        id: "math-s14-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Continuity vs Differentiability Corners",
        syllabusTopic: "Absolute Value Differentiability",
        question: "Consider `f(x) = |x - 2| + |x + 3|` on `R`. Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "`f(x)` is continuous everywhere on `R`",
          "`f(x)` fails to be differentiable ONLY at `x = 2` and `x = -3`",
          "The minimum value of `f(x)` over all `x in R` is `5`",
          "`f'(0) = 2`"
        ],
        answer: [0, 1, 2],
        explanation: "Sums of continuous functions are continuous (`A`). Corners occur at `x = 2` and `x = -3` (`B`). For `-3 <= x <= 2`, `f(x) = (2 - x) + (x + 3) = 5` (constant minimum `5`, so `f'(0) = 0`, making `D` false!)."
      },
      {
        id: "math-s14-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Piecewise Smoothness Condition",
        syllabusTopic: "Continuity and Left-Right Derivatives",
        question: "A piecewise function is defined as `f(x) = a*x^2 + b` for `x <= 1`, and `f(x) = 3*x + 2` for `x > 1`. If `f` is **differentiable** at `x = 1`, what is `2*a + 4*b`?",
        answer: 17,
        explanation: "Differentiability at `x = 1` requires equal derivatives: `2a(1) = 3 => a = 1.5`, AND continuity at `x = 1`: `a(1)^2 + b = 3(1) + 2 = 5 => b = 5 - 1.5 = 3.5`. Hence `2a + 4b = 3 + 14 = 17`."
      },
      {
        id: "math-s14-q5",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mean Value Theorem Bound",
        syllabusTopic: "Lagrange's MVT",
        question: "Suppose `f` is differentiable on `[1, 5]`, `f(1) = 3`, and `f'(x) <= 4` for all `x in (1, 5)`. What is the **LARGEST possible value** of `f(5)`?",
        options: [
          "`15`",
          "`16`",
          "`19`",
          "`23`"
        ],
        answer: 2,
        explanation: "By Lagrange's Mean Value Theorem, `(f(5) - f(1)) / (5 - 1) = f'(c) <= 4 => f(5) <= 3 + 4 * 4 = 19`."
      },
      {
        id: "math-s14-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Limit of sin(ax)/x Ratio",
        syllabusTopic: "Trigonometric Limits",
        question: "Evaluate `lim_{x -> 0} (sin(5x) - sin(3x)) / (x * cos(2x))`.",
        answer: 2,
        explanation: "`(sin(5x)/x - sin(3x)/x) / cos(2x) -> (5 - 3) / 1 = 2`."
      },
      {
        id: "math-s14-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Rolle's Theorem Failure Diagnosis",
        syllabusTopic: "Mean Value Theorem Hypotheses",
        question: "Let `f(x) = |x|` on `[-2, 2]`. Notice `f(-2) = f(2) = 2`, yet there is NO `c in (-2, 2)` where `f'(c) = 0`. Why does Rolle's Theorem NOT apply?",
        options: [
          "`f` is discontinuous at `x = 0`",
          "`f` is NOT differentiable at `x = 0` in `(-2, 2)`",
          "`f` is not bounded on `[-2, 2]`",
          "`f(0)` is negative"
        ],
        answer: 1,
        explanation: "Rolle's theorem requires continuity on closed `[a, b]` AND differentiability on open `(a, b)`; `|x|` has a sharp corner at `x = 0`."
      },
      {
        id: "math-s14-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE L'Hopital With Algebraic Infinity",
        syllabusTopic: "Infinity Minus Infinity Limit",
        question: "Evaluate `lim_{x -> infinity} (sqrt(x^2 + 6x + 1) - x)`.",
        answer: 3,
        explanation: "Multiply by the conjugate `(sqrt(x^2 + 6x + 1) + x)` over itself: `(6x + 1) / (sqrt(x^2 + 6x + 1) + x)`. Divide top and bottom by `x`: `(6 + 1/x) / (sqrt(1 + 6/x + 1/x^2) + 1) -> 6 / 2 = 3`."
      },
      {
        id: "math-s14-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Removable Discontinuity Parameter",
        syllabusTopic: "Continuity at Limit Point",
        question: "If `f(x) = (x^2 - 9) / (x^2 - 5x + 6)` for `x != 3` is defined at `x = 3` to make `f` continuous at `x = 3`, what value MUST `f(3)` take?",
        answer: 6,
        explanation: "Factor `((x - 3)(x + 3)) / ((x - 3)(x - 2)) = (x + 3) / (x - 2)` for `x != 3`. As `x -> 3`, limit `= (3 + 3) / (3 - 2) = 6`."
      },
      {
        id: "math-s14-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Intermediate Value Theorem Consequences",
        syllabusTopic: "IVT & Fixed Points",
        question: "Let `f: [0, 1] -> [0, 1]` be a **continuous** function. Which statements are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "There MUST exist at least one fixed point `c in [0, 1]` such that `f(c) = c`",
          "`f` attains both a global maximum and a global minimum on `[0, 1]`",
          "`f` must be differentiable at least at `x = 1/2`",
          "`f` is uniformly continuous on `[0, 1]`"
        ],
        answer: [0, 1, 3],
        explanation: "Let `g(x) = f(x) - x`: `g(0) >= 0` and `g(1) <= 0`, so by IVT `g(c) = 0` (`A`). Compactness gives Extreme Value Theorem (`B`) and Heine-Cantor Uniform Continuity (`D`). Nowhere-differentiable continuous functions (Weierstrass) falsify (`C`)."
      },
      {
        id: "math-s14-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Indeterminate Form 0 * inf or 0^0",
        syllabusTopic: "Limit of x ln(x)",
        question: "What is the exact value of `lim_{x -> 0^+} (x * ln(x))`?",
        options: [
          "`-infinity`",
          "`-1`",
          "`0`",
          "`1`"
        ],
        answer: 2,
        explanation: "Rewrite as `ln(x) / (1/x)` (`-inf / inf`), apply L'Hopital: `(1/x) / (-1/x^2) = -x -> 0`."
      },
      {
        id: "math-s14-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Tangent Slope & Implicit Differentiation",
        syllabusTopic: "Implicit Derivatives",
        question: "For curve `x^2 + x*y + y^2 = 7`, compute the exact slope `dy/dx` at the point `(2, 1)`.",
        answer: -1.25,
        explanation: "Differentiate implicitly: `2x + y + x*(dy/dx) + 2y*(dy/dx) = 0`. At `(2, 1)`: `4 + 1 + (2 + 2)*(dy/dx) = 0 => 5 + 4*(dy/dx) = 0 => dy/dx = -5 / 4 = -1.25`."
      },
      {
        id: "math-s14-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Differentiability of Product With |x|",
        syllabusTopic: "Smoothing Factors at Kinks",
        question: "How many points in `(-infinity, +infinity)` fail differentiability for `f(x) = (x - 1) * |x - 1| + |x + 2|`?",
        answer: 1,
        explanation: "`(x - 1)|x - 1|` equals `(x - 1)^2` for `x >= 1` and `-(x - 1)^2` for `x < 1`, both having left and right derivatives equal to `0` at `x = 1` (`differentiable everywhere`!). Only `|x + 2|` retains a kink at `x = -2` -> `1` non-differentiable point."
      },
      {
        id: "math-s14-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Asymptotic Polynomial Exponential Dominance",
        syllabusTopic: "Exponential vs Power Limit",
        question: "Evaluate `lim_{x -> infinity} (x^100 / 2^x)`.",
        options: [
          "`+infinity`",
          "`100!`",
          "`1`",
          "`0`"
        ],
        answer: 3,
        explanation: "Every exponential `a^x` (`a > 1`) grows strictly faster than any fixed polynomial `x^k`, so `x^100 / 2^x -> 0` as `x -> infinity`."
      },
      {
        id: "math-s14-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cauchy Mean Value / L'Hopital Limit",
        syllabusTopic: "1^inf Trigonometric Limit",
        question: "Evaluate `lim_{x -> 0} (cos(2x))^(3 / x^2)`. Enter `k` where the limit equals `e^k`.",
        answer: -6,
        explanation: "Using `cos(2x) = 1 - (2x)^2 / 2 + O(x^4) = 1 - 2x^2 + O(x^4)`: limit is `exp(lim_{x->0} (-2x^2) * (3 / x^2)) = exp(-6)`, so `k = -6`."
      },
      {
        id: "math-s14-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Inverse Function Derivative",
        syllabusTopic: "Derivative of f^(-1)",
        question: "Let `f(x) = x^3 + 2x + 1` (strictly increasing on `R`, notice `f(1) = 4`). What is `(f^(-1))'(4)` (the derivative of the inverse function at `y = 4`)?",
        options: [
          "`5`",
          "`1 / 5`",
          "`1 / 4`",
          "`1 / 12`"
        ],
        answer: 1,
        explanation: "Since `f(1) = 4`, `(f^(-1))'(4) = 1 / f'(1)`. Here `f'(x) = 3x^2 + 2`, so `f'(1) = 5` and `(f^(-1))'(4) = 1 / 5`."
      },
      {
        id: "math-s14-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maclaurin Coefficient Extraction",
        syllabusTopic: "Taylor Series Coefficient",
        question: "If `f(x) = x * e^(2x)` is expanded in powers of `x` around `0`, what is the value of `24 * c_4`, where `c_4` is the coefficient of `x^4` (`c_4 = f^(4)(0) / 4!`)?",
        answer: 32,
        explanation: "`x * e^(2x) = x * sum_{k>=0} (2x)^k / k!`. The `x^4` term comes from `k = 3`: `x * (2^3 x^3 / 3!) = (8 / 6) x^4 = (4 / 3) x^4`. Thus `24 * c_4 = 24 * (4 / 3) = 32`."
      },
      {
        id: "math-s14-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Limit Existence From Two Sides",
        syllabusTopic: "One-Sided Limits",
        question: "Evaluate the two-sided limit `lim_{x -> 0} ((|x| / x) + 1)`.",
        options: [
          "`2`",
          "`0`",
          "`1`",
          "Limit does not exist"
        ],
        answer: 3,
        explanation: "Right-hand limit (`x -> 0^+`) is `+1 + 1 = 2`, whereas left-hand limit (`x -> 0^-`) is `-1 + 1 = 0`. Since `LHL != RHL`, the limit does not exist."
      },
      {
        id: "math-s14-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rolle's Root Separation",
        syllabusTopic: "Real Roots of Derivative / Polynomial",
        question: "Let `P(x) = x^5 + 5x + 1`. How many **distinct real roots** does `P(x) = 0` have?",
        answer: 1,
        explanation: "`P'(x) = 5x^4 + 5 >= 5 > 0` strictly for ALL real `x`, so `P` is strictly increasing everywhere (Rolle's theorem prevents two roots!) and spans `(-inf, +inf)`, yielding exact `1` real root."
      },
      {
        id: "math-s14-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Differentiability & Continuity Implications",
        syllabusTopic: "Real Analysis Fundamentals",
        question: "Which statements are **ALWAYS TRUE** for functions `f: R -> R`? (Choose ALL that apply)",
        options: [
          "If `f` is differentiable at `a`, then `f` is continuous at `a`.",
          "If `f` has a local extremum at interior point `a` and `f'(a)` exists, then `f'(a) = 0` (Fermat's theorem).",
          "If `f'(a) = 0`, then `a` MUST be either a local maximum or a local minimum.",
          "Every polynomial function is infinitely differentiable on `R`."
        ],
        answer: [0, 1, 3],
        explanation: "(C) is false: `f(x) = x^3` has `f'(0) = 0` at `x = 0`, which is a strict inflection point (neither local max nor min)."
      }
    ]
  },

  // =========================================================================
  // SET 15: Maxima, Minima, Integration & Multivariable Partial Calculus
  // =========================================================================
  {
    setIndex: 14,
    title: "Set 15: Maxima, Minima, Integration & Multivariable Partial Calculus",
    subtitle: "Covers optimization (1D/2D Hessian saddle vs extrema), definite integration properties, Leibniz integral differentiation, partial derivatives & gradients.",
    checklist: [
      "Global max/min on [a, b]: evaluate critical points AND endpoints a, b",
      "King's symmetry: int_a^b f(x)dx = int_a^b f(a+b-x)dx; odd/even on [-a, a]",
      "2D Hessian D = f_xx*f_yy - f_xy^2 (D > 0 & f_xx > 0 => min; D < 0 => saddle)",
    ],
    traps: [
      "To find the **GLOBAL** max/min on a closed interval `[a, b]`, ALWAYS check the endpoints `f(a)` and `f(b)` — endpoints frequently beat stationary points!",
      "In the 2D Hessian test, `D = f_{xx} f_{yy} - (f_{xy})^2 < 0` means a **SADDLE point** immediately (neither local max nor min), whereas `D = 0` is **inconclusive**!",
    ],
    questions: [
      {
        id: "math-s15-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Closed-Interval Global Extremum",
        syllabusTopic: "Maxima & Minima",
        question: "What is the **GLOBAL MAXIMUM** value of `f(x) = 2x^3 - 3x^2 - 12x + 5` on the closed interval `[-2, 4]`?",
        answer: 37,
        explanation: "`f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 => x = -1, 2`. Evaluate `f` at critical points and endpoints: `f(-2) = -16 - 12 + 24 + 5 = 1`; `f(-1) = -2 - 3 + 12 + 5 = 12`; `f(2) = 16 - 12 - 24 + 5 = -15`; `f(4) = 128 - 48 - 48 + 5 = 37`. Global max = `37` (at endpoint `x = 4`)."
      },
      {
        id: "math-s15-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE King's Integration Symmetry",
        syllabusTopic: "Definite Integral Trick",
        question: "Evaluate `I = integral_{0}^{4} (sqrt(x) / (sqrt(x) + sqrt(4 - x))) dx`.",
        answer: 2,
        explanation: "Using King's property `f(x) -> f(4 - x)`: `I = integral_0^4 (sqrt(4 - x) / (sqrt(4 - x) + sqrt(x))) dx`. Adding `I + I = integral_0^4 1 dx = 4 => I = 2`."
      },
      {
        id: "math-s15-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Multivariable Hessian Classification",
        syllabusTopic: "2D Critical Points",
        question: "Consider `f(x, y) = x^3 + y^3 - 3xy`. Critical points satisfy `nabla f = (3x^2 - 3y, 3y^2 - 3x) = (0, 0)`, giving `(0, 0)` and `(1, 1)`. Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "`(0, 0)` is a **saddle point** (`Hessian D = f_xx*f_yy - f_xy^2 = -9 < 0`)",
          "`(1, 1)` is a strict **local minimum** (`f_xx = 6 > 0, D = 27 > 0`)",
          "`f(1, 1) = -1`",
          "`(0, 0)` is a global minimum"
        ],
        answer: [0, 1, 2],
        explanation: "At `(0, 0)`: `f_xx = 0, f_yy = 0, f_xy = -3 => D = 0 - 9 = -9 < 0` (saddle!). At `(1, 1)`: `f_xx = 6, f_yy = 6, f_xy = -3 => D = 36 - 9 = 27 > 0, f_xx > 0` (local min with value `1 + 1 - 3 = -1`)."
      },
      {
        id: "math-s15-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Leibniz Differentiation Under Integral",
        syllabusTopic: "Fundamental Theorem + Chain Rule",
        question: "Let `G(x) = integral_{x}^{x^2} (t^2 + 1) dt`. Compute `G'(2)` (the derivative at `x = 2`).",
        answer: 63,
        explanation: "By Leibniz's rule, `G'(x) = (x^4 + 1) * (2x) - (x^2 + 1) * (1)`. At `x = 2`: `(16 + 1) * 4 - (4 + 1) * 1 = 17 * 4 - 5 = 68 - 5 = 63`."
      },
      {
        id: "math-s15-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Odd & Even Symmetric Integral",
        syllabusTopic: "Integral Parity on [-a, a]",
        question: "Evaluate `integral_{-3}^{3} (x^5 * cos(x) + 4*x^3 * e^(x^2) + 5) dx`.",
        answer: 30,
        explanation: "`x^5 cos(x)` and `4 x^3 e^(x^2)` are both **ODD** functions (`f(-x) = -f(x)`), whose integrals over `[-3, 3]` vanish (`= 0`)! Only the constant `5` remains: `integral_{-3}^{3} 5 dx = 5 * 6 = 30`."
      },
      {
        id: "math-s15-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Directional Derivative & Gradient",
        syllabusTopic: "Max Rate of Increase",
        question: "Let `f(x, y, z) = x^2 * y + y * z^2`. At point `P = (1, 2, -1)`, in what **unit direction** does `f` increase MOST RAPIDLY, and at what rate?",
        options: [
          "Direction of `nabla f(P) = (4, 2, -4)`, max rate `6`",
          "Direction of `(4, 1, -4)`, max rate `sqrt(33)`",
          "Direction of `(2, 2, 1)`, max rate `3`",
          "Direction of `(4, 2, 4)`, max rate `6`"
        ],
        answer: 0,
        explanation: "`nabla f = (2xy, x^2 + z^2, 2yz)`. At `(1, 2, -1)`: `(2*1*2, 1 + 1, 2*2*(-1)) = (4, 2, -4)`. Maximum directional derivative equals `||nabla f|| = sqrt(16 + 4 + 16) = sqrt(36) = 6`."
      },
      {
        id: "math-s15-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Improper Integral Convergence",
        syllabusTopic: "Improper Integral Value",
        question: "Evaluate the convergent improper integral `integral_{0}^{infinity} (12 * e^(-3x)) dx`.",
        answer: 4,
        explanation: "`[-4 e^(-3x)]_{0}^{inf} = 0 - (-4) = 4`."
      },
      {
        id: "math-s15-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Euler's Homogeneous Function Theorem",
        syllabusTopic: "Homogeneous Partial Sum",
        question: "Let `f(x, y) = (x^4 + y^4) / (x + y)` (homogeneous of degree `3`). At point `(1, 1)`, what is the exact value of `x * (df/dx) + y * (df/dy)`?",
        answer: 3,
        explanation: "By Euler's theorem for homogeneous functions of degree `n = 3`: `x f_x + y f_y = 3 * f(x, y)`. At `(1, 1)`: `f(1, 1) = (1 + 1) / 2 = 1`, so `3 * 1 = 3`."
      },
      {
        id: "math-s15-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Optimization Constrained Rectangle",
        syllabusTopic: "Calculus Application Optimization",
        question: "A rectangle has fixed perimeter `40` cm. What dimensions (`width x height`) maximize its area, and what is that maximum area?",
        options: [
          "`10 x 10`, area `100`",
          "`12 x 8`, area `96`",
          "`15 x 5`, area `75`",
          "`20 x 20`, area `400`"
        ],
        answer: 0,
        explanation: "`x + y = 20 => A(x) = x(20 - x) = 20x - x^2`, maximized at `A'(x) = 20 - 2x = 0 => x = 10, y = 10` giving area `100`."
      },
      {
        id: "math-s15-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Double Integral Over Rectangular Region",
        syllabusTopic: "Iterated Double Integration",
        question: "Evaluate the double integral `integral_{x=0}^{2} integral_{y=1}^{3} (6 * x * y) dy dx`.",
        answer: 48,
        explanation: "Since limits are independent, `(integral_0^2 x dx) * (integral_1^3 y dy) * 6 = 6 * ([x^2/2]_0^2) * ([y^2/2]_1^3) = 6 * (2) * ((9 - 1)/2) = 6 * 2 * 4 = 48`."
      },
      {
        id: "math-s15-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Integration by Parts / Gamma Value",
        syllabusTopic: "Definite Polynomial Exponential Integral",
        question: "Evaluate `integral_{0}^{infinity} (x^3 * e^(-x)) dx` (`Gamma(4)`).",
        options: [
          "`2`",
          "`6`",
          "`24`",
          "`12`"
        ],
        answer: 1,
        explanation: "For non-negative integer `n`, `integral_{0}^{inf} x^n e^(-x) dx = n! = Gamma(n + 1)`. Here `n = 3` gives `3! = 6`."
      },
      {
        id: "math-s15-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Area Enclosed Between Two Curves",
        syllabusTopic: "Definite Integral Geometric Area",
        question: "Find `3` times the exact area enclosed between parabola `y = x^2` and line `y = 2x` (`from x = 0 to x = 2`): compute **`3 * Area`**.",
        answer: 4,
        explanation: "Area `= integral_{0}^{2} (2x - x^2) dx = [x^2 - x^3/3]_0^2 = 4 - 8/3 = 4/3`. Multiplying by `3` gives `4`."
      },
      {
        id: "math-s15-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Divergence / Gradient / Multivariable Properties",
        syllabusTopic: "Multivariable Differentiability",
        question: "For scalar function `f(x, y)` of class `C^2` (continuous second partials), which statements hold? (Choose ALL that apply)",
        options: [
          "Clairaut/Schwarz theorem guarantees `f_{xy} = f_{yx}` everywhere.",
          "Tangent plane at `(a, b)` gives the best linear approximation to `f(x, y)` near `(a, b)`.",
          "If BOTH partial derivatives `f_x(0, 0)` and `f_y(0, 0)` exist for an arbitrary function `g`, then `g` MUST be continuous at `(0, 0)`.",
          "At any smooth unconstrained local extremum `(a, b)`, `nabla f(a, b) = (0, 0)`."
        ],
        answer: [0, 1, 3],
        explanation: "(C) is a classic multivariable trap: `g(x,y) = xy/(x^2 + y^2)` (`0` at origin) has `g_x(0,0) = g_y(0,0) = 0`, yet `g` is discontinuous along `y = x` (`limit = 1/2 != 0`)!"
      },
      {
        id: "math-s15-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Lagrange Multipliers Optimization",
        syllabusTopic: "Constrained Optimization",
        question: "Maximize `f(x, y) = x * y` subject to constraint `2x + y = 12` (`x, y > 0`). What is the **maximum value** of `x * y`?",
        answer: 18,
        explanation: "Substituting `y = 12 - 2x` gives `f(x) = 12x - 2x^2`, maximized when `f'(x) = 12 - 4x = 0 => x = 3, y = 6`, yielding `x * y = 18`."
      },
      {
        id: "math-s15-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Simpson / Definite Sin Square Integral",
        syllabusTopic: "Walli's / Trigonometric Integration",
        question: "Compute `(4 / pi) * integral_{0}^{pi} (sin^2(x)) dx`.",
        answer: 2,
        explanation: "Average value of `sin^2(x)` over `[0, pi]` is `1/2`, so `integral_0^pi sin^2(x) dx = pi / 2`. Then `(4 / pi) * (pi / 2) = 2`."
      },
      {
        id: "math-s15-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Gradient Orthogonal to Level Curves",
        syllabusTopic: "Directional Derivatives",
        question: "The gradient vector `nabla f(x_0, y_0)` at a point where `nabla f != 0` is ALWAYS:",
        options: [
          "Tangent to the level curve `f(x, y) = c`",
          "Perpendicular (normal) to the level curve `f(x, y) = c`",
          "Parallel to the x-axis",
          "Zero in the direction of steepest ascent"
        ],
        answer: 1,
        explanation: "Along any level curve `f(r(t)) = c`, differentiating gives `nabla f . r'(t) = 0`, proving `nabla f` is orthogonal to the tangent vector `r'(t)`."
      },
      {
        id: "math-s15-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Critical Points Counting",
        syllabusTopic: "Number of Stationary Points",
        question: "How many **stationary points** (`f'(x) = 0`) does `f(x) = (x^2 - 4)^2` have on `R`?",
        answer: 3,
        explanation: "`f'(x) = 2(x^2 - 4) * 2x = 4x(x - 2)(x + 2) = 0` gives `3` stationary points: `x = -2, 0, +2` (`x = +-2` are minima `0`, `x = 0` is local max `16`)."
      },
      {
        id: "math-s15-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Convexity & Second Derivative",
        syllabusTopic: "Convex Functions Optimization",
        question: "Suppose `f''(x) > 0` for all `x in R` (strictly convex) and `f'(c) = 0`. Then `c` is GUARANTEED to be:",
        options: [
          "Only a local minimum, possibly not global",
          "The **unique global minimum** of `f` over all `R`",
          "A point of inflection",
          "Either a minimum or maximum"
        ],
        answer: 1,
        explanation: "For a strictly convex differentiable function on `R`, any stationary point `f'(c) = 0` is necessarily the unique global minimum!"
      },
      {
        id: "math-s15-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Average Value of Function",
        syllabusTopic: "Mean Value Theorem for Integrals",
        question: "What is the average value of `f(x) = 3x^2 + 2` over the interval `[1, 3]`?",
        answer: 15,
        explanation: "`(1 / (3 - 1)) * integral_{1}^{3} (3x^2 + 2) dx = (1/2) * [x^3 + 2x]_1^3 = (1/2) * ((27 + 6) - (1 + 2)) = (1/2) * 30 = 15`."
      },
      {
        id: "math-s15-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Change of Variables Integration",
        syllabusTopic: "Substitution Definite Integral",
        question: "Evaluate `integral_{0}^{3} (3 * x * sqrt(x^2 + 16)) dx`.",
        answer: 61,
        explanation: "Substitute `u = x^2 + 16, du = 2x dx`: `(3/2) * [u^(3/2) / (3/2)]_{16}^{25} = 25^(3/2) - 16^(3/2) = 125 - 64 = 61`."
      }
    ]
  },

  // =========================================================================
  // SET 16: Axioms of Probability, Conditional Probability & Bayes' Theorem
  // =========================================================================
  {
    setIndex: 15,
    title: "Set 16: Axioms of Probability, Conditional Probability & Bayes' Theorem",
    subtitle: "Covers probability axioms, inclusion-exclusion, pairwise vs mutual independence, conditional probability, total probability & Bayes' posterior updates.",
    checklist: [
      "P(A U B) = P(A) + P(B) - P(A n B); P(A | B) = P(A n B) / P(B)",
      "Independent iff P(A n B) = P(A)P(B); mutually exclusive != independent (for nonzero events!)",
      "Bayes' Theorem: P(H_k | E) = P(E | H_k) P(H_k) / sum_j P(E | H_j) P(H_j)",
    ],
    traps: [
      "**Mutually exclusive** (`P(A n B) = 0`) non-empty events (`P(A), P(B) > 0`) are **NEVER independent** (`0 != P(A)P(B)`)!",
      "**Pairwise independence** of `A, B, C` does NOT imply **mutual independence** — you MUST also verify `P(A n B n C) = P(A)P(B)P(C)`!",
    ],
    questions: [
      {
        id: "math-s16-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Independence vs Mutual Exclusiveness",
        syllabusTopic: "Event Independence Trap",
        question: "Events `A` and `B` satisfy `P(A) = 0.4` and `P(B) = 0.5`. If `A` and `B` are **mutually exclusive**, which statement is TRUE?",
        options: [
          "`A` and `B` must also be independent",
          "`P(A | B) = 0`, so `A` and `B` are **dependent**",
          "`P(A UNION B) = 0.7`",
          "`P(A INTERSECT B) = 0.2`"
        ],
        answer: 1,
        explanation: "Mutually exclusive means `P(A n B) = 0`, so `P(A | B) = 0 != P(A) = 0.4`. Hence `A` and `B` are strictly dependent (`P(A U B) = 0.4 + 0.5 = 0.9`)."
      },
      {
        id: "math-s16-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bayes' Theorem Medical Diagnostic",
        syllabusTopic: "Posterior Probability",
        question: "A defect affects `10%` (`0.10`) of modules. A static analyzer has `90%` sensitivity (`P(+ | bug) = 0.90`) and `10%` false-positive rate (`P(+ | clean) = 0.10`). Given an alarm `+`, what is `P(bug | +)` (exact decimal)?",
        answer: 0.5,
        explanation: "`P(bug, +) = 0.10 * 0.90 = 0.09`, and `P(clean, +) = 0.90 * 0.10 = 0.09`. Total `P(+) = 0.18`. By Bayes' theorem, `P(bug | +) = 0.09 / 0.18 = 0.5`."
      },
      {
        id: "math-s16-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pairwise vs Mutual Independence Check",
        syllabusTopic: "2-Coin Toss Parity Events",
        question: "Two fair coins are flipped (`{HH, HT, TH, TT}`). Define `A`: first flip is `H`; `B`: second flip is `H`; `C`: both flips match (`HH` or `TT`). Compute `P(A n B n C) - P(A)*P(B)*P(C)` (`showing pairwise independence fails mutual independence`).",
        answer: 0.125,
        explanation: "`P(A) = P(B) = P(C) = 1/2`, so `P(A)P(B)P(C) = 1/8 = 0.125`. Meanwhile `A n B n C` occurs at `{HH}`, giving `P(A n B n C) = 1/4 = 0.25`. Difference = `0.25 - 0.125 = 0.125` (`proving pairwise independence does not imply mutual independence`)."
      },
      {
        id: "math-s16-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boy-Girl Conditional Paradox",
        syllabusTopic: "Sample Space Conditioning",
        question: "A family has two children (`equally likely B/G independently`). Given that **at least one child is a boy**, what is the conditional probability that **BOTH children are boys**?",
        options: [
          "`1 / 2`",
          "`1 / 3`",
          "`1 / 4`",
          "`2 / 3`"
        ],
        answer: 1,
        explanation: "Out of `{BB, BG, GB, GG}`, conditioning on at least one boy restricts to `{BB, BG, GB}` (`3` equally likely pairs). Only `{BB}` has two boys -> `1 / 3`."
      },
      {
        id: "math-s16-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Urn Without Replacement Total Probability",
        syllabusTopic: "Law of Total Probability",
        question: "Box 1 contains `3` red and `1` blue ball (`4` total). Box 2 contains `2` red and `2` blue balls (`4` total). One ball is picked uniformly from Box 1 and transferred to Box 2; then a ball is drawn uniformly from Box 2. What is the exact probability that the final ball drawn from Box 2 is **RED**?",
        answer: 0.55,
        explanation: "By Law of Total Probability: `(3/4)*(3/5) + (1/4)*(2/5) = 9/20 + 2/20 = 11/20 = 0.55`."
      },
      {
        id: "math-s16-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Independent Failures System Reliability",
        syllabusTopic: "At Least One Success Probability",
        question: "Three independent servers A, B, C have uptime probabilities `0.8`, `0.5`, and `0.5` respectively. What is the probability that **AT LEAST ONE** server is up?",
        answer: 0.95,
        explanation: "`P(at least one up) = 1 - P(all 3 down) = 1 - (1 - 0.8)(1 - 0.5)(1 - 0.5) = 1 - (0.2)(0.5)(0.5) = 1 - 0.05 = 0.95`."
      },
      {
        id: "math-s16-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Independence Under Complements",
        syllabusTopic: "Independent Events Algebra",
        question: "If events `A` and `B` are independent, which pair can **FAIL** to be independent?",
        options: [
          "`A` and `B'` (complement of `B`)",
          "`A'` and `B'`",
          "`A UNION B` and `B`",
          "All three above remain independent"
        ],
        answer: 2,
        explanation: "`A` independent of `B` implies `(A, B')`, `(A', B)`, and `(A', B')` are ALL independent. However `B SUBSET (A U B)`, so `P((A U B) n B) = P(B) != P(A U B)P(B)` whenever `P(A U B) < 1` and `P(B) > 0`."
      },
      {
        id: "math-s16-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Inclusion-Exclusion Probability",
        syllabusTopic: "Conditional Formula Rearrangement",
        question: "Events `A` and `B` satisfy `P(A) = 0.6`, `P(B) = 0.5`, and `P(A | B) = 0.4`. What is `P(A UNION B)`?",
        answer: 0.9,
        explanation: "`P(A n B) = P(A | B) * P(B) = 0.4 * 0.5 = 0.2`. Thus `P(A U B) = 0.6 + 0.5 - 0.2 = 0.9`."
      },
      {
        id: "math-s16-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Biased vs Fair Coin Bayes",
        syllabusTopic: "Bayes Coin Selection",
        question: "A drawer contains `1` **two-headed coin** (`P(H) = 1`) and `1` **fair coin** (`P(H) = 0.5`). One coin is picked at random and flipped **twice**, yielding `HH` both times. What is `P(two-headed coin | HH)`? (Exact decimal!)",
        answer: 0.8,
        explanation: "`P(two-headed) = 1/2, P(HH | two-headed) = 1`. `P(fair) = 1/2, P(HH | fair) = 1/4`. Posterior = `(1/2 * 1) / (1/2 * 1 + 1/2 * 1/4) = 1 / (1 + 0.25) = 4 / 5 = 0.8`."
      },
      {
        id: "math-s16-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Birthday / Hashing Collision Complement",
        syllabusTopic: "Unique Assignment Probability",
        question: "If `4` random packets are hashed independently and uniformly across `4` buckets, what is the probability that **ALL `4` buckets receive `1` packet each** (`zero collisions`)?",
        options: [
          "`1 / 256`",
          "`3 / 32`",
          "`1 / 16`",
          "`24 / 64`"
        ],
        answer: 1,
        explanation: "`4! / 4^4 = 24 / 256 = 3 / 32`."
      },
      {
        id: "math-s16-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Dice Game Stopping Symmetry",
        syllabusTopic: "Infinite Geometric Series Probability",
        question: "Alice and Bob alternate rolling a fair 6-sided die, with **Alice rolling first**. Whoever rolls a `6` first wins immediately. If `p` is Alice's exact probability of winning, compute **`11 * p`**.",
        answer: 6,
        explanation: "On roll 1, Alice wins with `1/6`. Otherwise (`5/6`), if Bob also fails (`5/6`), Alice returns to start cleanly: `p = 1/6 + (5/6)*(5/6)*p => (11/36)*p = 1/6 => p = 6 / 11`. Thus `11 * p = 6`."
      },
      {
        id: "math-s16-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Kolmogorov Probability Inequalities",
        syllabusTopic: "Bonferroni & Boole's Inequalities",
        question: "For arbitrary events `A, B` on the same probability space, which inequalities are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "`P(A UNION B) <= P(A) + P(B)` (Boole's union bound)",
          "`P(A INTERSECT B) >= P(A) + P(B) - 1` (Bonferroni lower bound)",
          "`P(A INTERSECT B) <= min(P(A), P(B))`",
          "`P(A | B) >= P(A)` whenever `B` has `P(B) > 0`"
        ],
        answer: [0, 1, 2],
        explanation: "(A) holds because `P(A n B) >= 0`. (B) holds because `P(A U B) <= 1`. (C) holds by monotonicity (`A n B SUBSET A` and `B`). (D) fails whenever `A` and `B` are negatively correlated or disjoint (`P(A | B) = 0 < P(A)`)."
      },
      {
        id: "math-s16-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Complement Conditional P(A' | B')",
        syllabusTopic: "Bayes + Marginal Algebra",
        question: "Given `P(A) = 0.3`, `P(B) = 0.6`, and `P(A n B) = 0.2`. Compute `P(A' | B')` (`complement of A given complement of B`). Exact decimal!",
        answer: 0.75,
        explanation: "`P(B') = 1 - 0.6 = 0.4`. `P(A' n B') = 1 - P(A U B) = 1 - (0.3 + 0.6 - 0.2) = 1 - 0.7 = 0.3`. Thus `P(A' | B') = 0.3 / 0.4 = 0.75`."
      },
      {
        id: "math-s16-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Monty Hall / Door Switching",
        syllabusTopic: "Conditional Information Update",
        question: "In the classic 3-door game (`1` car, `2` goats), you pick Door 1. The host (who KNOWS where the car is and ALWAYS opens a goat door among `{2, 3}`) opens Door 3 showing a goat. What is the probability the car is behind Door 2 if you switch?",
        options: [
          "`1 / 3`",
          "`1 / 2`",
          "`2 / 3`",
          "`3 / 4`"
        ],
        answer: 2,
        explanation: "With probability `1/3` your original pick was right (switching loses); with probability `2/3` the car was in `{2, 3}`, and since the host removes the goat door from `{2, 3}`, switching wins with probability `2 / 3`."
      },
      {
        id: "math-s16-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Three-Dice Sum Parity / Combinatorics",
        syllabusTopic: "Classical Sample Space",
        question: "Three fair 6-sided dice are rolled independently. What is the probability that the **SUM** of the three faces is **strictly less than `6`** (`sum <= 5`)? Express `216 * P(sum <= 5)` (the numerator count over `216`).",
        answer: 10,
        explanation: "Sum = `3`: `(1,1,1)` -> `1` way (`C(2,2)`). Sum = `4`: `(2,1,1)` perms -> `3` ways (`C(3,2)`). Sum = `5`: `(3,1,1)` (`3`) + `(2,2,1)` (`3`) -> `6` ways (`C(4,2)`). Total favorable outcomes = `1 + 3 + 6 = 10`."
      },
      {
        id: "math-s16-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Draws for Target Probability",
        syllabusTopic: "Geometric Failure Complement",
        question: "A network transmission succeeds independently on each attempt with probability `0.5`. What is the **MINIMUM** number of attempts `n` needed so that the probability of **at least one success** is `>= 0.95`?",
        answer: 5,
        explanation: "Need `1 - 0.5^n >= 0.95 <=> 0.5^n <= 0.05 <=> 2^n >= 20`. Since `2^4 = 16 < 20` and `2^5 = 32 >= 20`, minimum `n = 5`."
      },
      {
        id: "math-s16-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Markov Chain Transition Matrix",
        syllabusTopic: "2-Step Transition Probability",
        question: "A 2-state Markov chain over `{S0, S1}` has transition probabilities `P(S0 -> S1) = 0.4`, `P(S0 -> S0) = 0.6`, `P(S1 -> S0) = 0.3`, `P(S1 -> S1) = 0.7`. Starting in state `S0`, what is the probability of being in state `S1` after **exactly `2` steps**?",
        options: [
          "`0.40`",
          "`0.48`",
          "`0.52`",
          "`0.28`"
        ],
        answer: 2,
        explanation: "Paths from `S0` to `S1` in 2 steps: `S0 -> S0 -> S1` (`0.6 * 0.4 = 0.24`) plus `S0 -> S1 -> S1` (`0.4 * 0.7 = 0.28`). Total = `0.24 + 0.28 = 0.52`."
      },
      {
        id: "math-s16-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cards Drawing Probability Without Replacement",
        syllabusTopic: "Hypergeometric Conditional",
        question: "From a standard 52-card deck, two cards are drawn uniformly WITHOUT replacement. Given that the **first card is an Ace**, what is `51 * P(second card is also an Ace)`?",
        answer: 3,
        explanation: "After drawing `1` Ace, `51` cards remain containing `3` remaining Aces, so `P(2nd is Ace | 1st is Ace) = 3 / 51`. Multiplying by `51` gives `3`."
      },
      {
        id: "math-s16-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Conditional Independence Check",
        syllabusTopic: "Probability Conditioning",
        question: "Can two events `A` and `B` that are **UNCONDITIONALLY INDEPENDENT** become **CONDITIONALLY DEPENDENT** once you observe a third event `C` (`e.g., C = A XOR B` or `A + B = k`)?",
        options: [
          "No, independence is always inherited by every conditioned space",
          "Yes! Knowing their combined sum/effect (`C`) couples previously independent causes (`explaining-away` / collider effect)",
          "Only if `P(C) = 0`",
          "Only for continuous distributions"
        ],
        answer: 1,
        explanation: "Classic collider example: two independent fair coin flips `A, B` (`P(A)=P(B)=0.5`) become strictly dependent given `C = (A == B)`: knowing `A = H` immediately forces `B = H`!"
      },
      {
        id: "math-s16-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected / Exact Bridge Cards Split",
        syllabusTopic: "Bayes Factory Defect Shares",
        question: "Machines M1 and M2 produce `60%` and `40%` of bolts, with defect rates `2%` and `5%`, respectively. A randomly selected bolt is found defective (`D`). What is `16 * P(from M1 | D)`?",
        answer: 6,
        explanation: "`P(M1, D) = 0.60 * 0.02 = 0.012`; `P(M2, D) = 0.40 * 0.05 = 0.020`. `P(D) = 0.032`. Posterior `P(M1 | D) = 0.012 / 0.032 = 12 / 32 = 3 / 8`. Multiplying by `16` gives `16 * (3/8) = 6`."
      }
    ]
  }
];
