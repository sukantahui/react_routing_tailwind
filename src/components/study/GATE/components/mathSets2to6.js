// GATE CSE Engineering Mathematics Question Sets: Sets 2 to 6 (20 GATE Qs per set = 100 Qs)

export const MATH_SETS_2_TO_6 = [
  // =========================================================================
  // SET 2: Propositional Logic, Tautologies & Inference Rules
  // =========================================================================
  {
    setIndex: 1,
    title: "Set 2: Propositional Logic, Tautologies & Inference Rules",
    subtitle: "Covers logical equivalences, implication variants, CNF/DNF counting, satisfiability, tautologies, and functionally complete operator sets.",
    checklist: [
      "Truth-table size 2^n, tautology/contradiction/contingency classification",
      "Implication, converse, inverse, contrapositive & biconditional laws",
      "CNF/DNF canonical forms, Resolution, Modus Ponens & Functional Completeness",
    ],
    traps: [
      "`P -> (Q -> R)` is logically equivalent to `(P AND Q) -> R`, NOT `(P -> Q) -> R`!",
      "A single binary operator `F(P, Q)` is functionally complete iff it is neither T-preserving (`F(1,1)=1`), F-preserving (`F(0,0)=0`), self-dual, monotone, nor affine — for 2 variables ONLY `NAND` and `NOR` are functionally complete!",
    ],
    questions: [
      {
        id: "math-s2-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Propositional Equivalence",
        syllabusTopic: "Counting Non-Equivalent Formulas",
        question: "How many semantically non-equivalent propositional formulas exist over `3` distinct Boolean variables `p, q, r`?",
        answer: 256,
        explanation: "With `n = 3` variables there are `2^3 = 8` rows in a truth table, and each row can independently output True or False, giving `2^8 = 256` distinct Boolean functions."
      },
      {
        id: "math-s2-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implication Equivalence",
        syllabusTopic: "Nested Implications",
        question: "The propositional expression `(P -> (Q -> R))` is logically equivalent to:",
        options: [
          "`(P -> Q) -> R`",
          "`(P AND Q) -> R`",
          "`(P OR Q) -> R`",
          "`(P -> Q) AND (Q -> R)`"
        ],
        answer: 1,
        explanation: "`P -> (Q -> R) === !P OR (!Q OR R) === !(P AND Q) OR R === (P AND Q) -> R` (Import-Export theorem). In contrast, `(P -> Q) -> R` is False when `P = 0, Q = 0, R = 0` (`(0 -> 0) -> 0 = 1 -> 0 = 0`), whereas `0 -> (0 -> 0) = 1`."
      },
      {
        id: "math-s2-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Propositional Tautologies",
        syllabusTopic: "Valid Classical Equivalences",
        question: "Which of the following formulas are **TAUTOLOGIES** (`always True`)? (Choose ALL that apply)",
        options: [
          "`(P -> Q) <-> (!Q -> !P)`",
          "`((P -> Q) AND !Q) -> !P`",
          "`((P -> Q) AND Q) -> P`",
          "`(P -> (Q OR R)) <-> ((P AND !Q) -> R)`"
        ],
        answer: [0, 1, 3],
        explanation: "(A) is the Contrapositive law (tautology). (B) is Modus Tollens (tautology). (C) affirms the consequent (`P=0, Q=1` falsifies it). (D) holds because both simplify to `!P OR Q OR R`."
      },
      {
        id: "math-s2-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Truth Assignments",
        syllabusTopic: "Satisfying Assignments Count",
        question: "How many truth assignments to `(P, Q, R, S)` satisfy the formula `(P -> Q) AND (R -> S) AND (P OR R)`?",
        answer: 5,
        explanation: "`(P -> Q)` allows `3` pairs for `(P, Q)`: `(0,0), (0,1), (1,1)`. `(R -> S)` allows `3` pairs for `(R, S)`: `(0,0), (0,1), (1,1)`. Total unconstrained = `3 * 3 = 9`. Now `(P OR R)` excludes only `P = 0 AND R = 0`, which happens when `(P, Q) in {(0,0),(0,1)}` (`2` ways) and `(R, S) in {(0,0),(0,1)}` (`2` ways) -> `2 * 2 = 4` excluded assignments. Remaining satisfying assignments = `9 - 4 = 5`."
      },
      {
        id: "math-s2-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Functional Completeness",
        syllabusTopic: "Minimal Complete Operator Sets",
        question: "Which of the following operator sets is **NOT** functionally complete over propositional logic (with no constants `True`/`False` supplied)?",
        options: [
          "`{!, AND}`",
          "`{NAND}`",
          "`{->, FALSE}`",
          "`{<->, XOR, !}`"
        ],
        answer: 3,
        explanation: "`<->`, `XOR`, and `!` are all affine (linear over GF(2)) operators, so any composition of them can only express affine Boolean functions (`AND` cannot be expressed). Meanwhile `{!, AND}`, `{NAND}`, and `{->, FALSE}` (since `!P === P -> FALSE`) are all functionally complete."
      },
      {
        id: "math-s2-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Contrapositive vs Converse",
        syllabusTopic: "Conditional Statements",
        question: "Let `S` be the statement: \"If a graph is a tree, then it is connected and acyclic.\" What is the **contrapositive** of `S`?",
        options: [
          "If a graph is connected and acyclic, then it is a tree.",
          "If a graph is not connected or has a cycle, then it is not a tree.",
          "If a graph is not a tree, then it is disconnected and cyclic.",
          "If a graph is disconnected and cyclic, then it is not a tree."
        ],
        answer: 1,
        explanation: "The contrapositive of `P -> (Q AND R)` is `!(Q AND R) -> !P`, which by De Morgan's law equals `(!Q OR !R) -> !P`: if disconnected or cyclic, then not a tree."
      },
      {
        id: "math-s2-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Self-Dual Propositional Functions",
        syllabusTopic: "Dual and Self-Dual Formula Count",
        question: "How many distinct `4`-variable Boolean functions `f(x1, x2, x3, x4)` are **self-dual** (meaning `f(x1, x2, x3, x4) = !f(!x1, !x2, !x3, !x4)` identically)?",
        answer: 256,
        explanation: "A self-dual function on `n` variables pairs each input vector `x` with its complement `!x`, giving `2^(n-1)` independent pairs (`2^3 = 8` pairs for `n = 4`). Each pair has `2` output choices -> `2^(2^(n-1)) = 2^8 = 256`."
      },
      {
        id: "math-s2-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Argument Validity",
        syllabusTopic: "Propositional Inference Rules",
        question: "Consider premises: `H1: (P AND Q) -> R`, `H2: !R`, `H3: Q`. What valid conclusion necessarily follows?",
        options: [
          "`P`",
          "`!P`",
          "`P <-> Q`",
          "Neither `P` nor `!P` follows"
        ],
        answer: 1,
        explanation: "By Modus Tollens on `H1` and `H2`, `!(P AND Q)` holds, i.e. `!P OR !Q`. Combined with `H3: Q` via Disjunctive Syllogism, `!P` follows necessarily."
      },
      {
        id: "math-s2-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Associativity of Boolean Operators",
        syllabusTopic: "Operator Properties",
        question: "Which of the following binary propositional connectives are **ASSOCIATIVE** (`(p * q) * r === p * (q * r)` for all truth values)? (Choose ALL that apply)",
        options: [
          "`XOR` (`exclusive OR`)",
          "`<->` (`biconditional`)",
          "`->` (`implication`)",
          "`NAND` (`!(p AND q)`)"
        ],
        answer: [0, 1],
        explanation: "Both `XOR` (parity) and `<->` (negated parity / even-parity) are associative and commutative! Check `->`: `(0 -> 0) -> 0 = 1 -> 0 = 0`, whereas `0 -> (0 -> 0) = 0 -> 1 = 1` (NOT associative). Check `NAND`: `(0 NAND 1) NAND 0 = 1 NAND 0 = 1`, whereas `0 NAND (1 NAND 0) = 0 NAND 1 = 1`; try `(0, 0, 1)`: `(0 NAND 0) NAND 1 = 1 NAND 1 = 0`, while `0 NAND (0 NAND 1) = 0 NAND 1 = 1` (NOT associative)."
      },
      {
        id: "math-s2-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE 3-SAT & Clause Falsification",
        syllabusTopic: "CNF Satisfiability Counting",
        question: "In `3` Boolean variables `x, y, z`, consider the CNF formula `F = (x OR y OR z) AND (!x OR !y OR z) AND (x OR !y OR !z)`. How many of the `8` truth assignments **FALSIFY** `F`?",
        answer: 3,
        explanation: "Each distinct 3-literal clause falsifies exactly `1` of the `8` assignments: `(0,0,0)` falsifies clause 1; `(1,1,0)` falsifies clause 2; `(0,1,1)` falsifies clause 3. These `3` assignments are distinct, so `3` assignments falsify `F` (leaving `5` satisfying assignments)."
      },
      {
        id: "math-s2-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implication Distributivity",
        syllabusTopic: "Logical Equivalences",
        question: "Which formula is logically equivalent to `(P OR Q) -> R`?",
        options: [
          "`(P -> R) OR (Q -> R)`",
          "`(P -> R) AND (Q -> R)`",
          "`P -> (Q -> R)`",
          "`(P -> Q) OR R`"
        ],
        answer: 1,
        explanation: "`!(P OR Q) OR R === (!P AND !Q) OR R === (!P OR R) AND (!Q OR R) === (P -> R) AND (Q -> R)`."
      },
      {
        id: "math-s2-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minterms & Maxterms",
        syllabusTopic: "Canonical Forms",
        question: "A Boolean function `f(A, B, C, D)` has `11` minterms in its canonical Sum-of-Products form. How many **maxterms** appear in the canonical Product-of-Sums form of its complement `!f(A, B, C, D)`?",
        answer: 11,
        explanation: "If `f` evaluates to `1` on `11` rows, then `!f` evaluates to `0` on those exact same `11` rows! Since each `0`-output row contributes one maxterm to canonical POS of `!f`, `!f` has `11` maxterms."
      },
      {
        id: "math-s2-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Horn Clauses & Unit Propagation",
        syllabusTopic: "Satisfiability Decision",
        question: "A Horn formula consists of clauses `{ (P), (P -> Q), (Q -> R), (!P OR !R OR S), (!S) }`. Is this set of clauses satisfiable?",
        options: [
          "Yes, uniquely satisfied by `P=1, Q=1, R=1, S=0`",
          "Yes, with `2` satisfying assignments",
          "No, it is unsatisfiable (contradiction)",
          "Satisfiable only if `Q = 0`"
        ],
        answer: 2,
        explanation: "Unit propagation forces `P=1 -> Q=1 -> R=1`. Then `(!P OR !R OR S)` forces `S=1`, which contradicts `(!S)`."
      },
      {
        id: "math-s2-q14",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Equivalence Check",
        syllabusTopic: "XOR and Biconditional Identities",
        question: "Which of the following equivalences hold for all truth assignments `(P, Q, R)`? (Choose ALL that apply)",
        options: [
          "`(P XOR Q) <-> !(P <-> Q)`",
          "`(P -> Q) OR (Q -> P)` is a tautology",
          "`((P XOR Q) XOR Q) <-> P`",
          "`!(P XOR Q) <-> (!P XOR !Q)`"
        ],
        answer: [0, 1, 2],
        explanation: "(A) XOR is negation of `<->`. (B) Either `Q=1` (makes `P->Q` True) or `Q=0` (makes `Q->P` True), so always True. (C) XORing twice cancels `Q`. (D) is False because `!P XOR !Q === P XOR Q`, NOT `!(P XOR Q)`."
      },
      {
        id: "math-s2-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Knights and Knaves Puzzle",
        syllabusTopic: "Truth-Teller Logic",
        question: "On an island of Knights (always tell truth) and Knaves (always lie), Alice says: \"Both Bob and I are Knaves.\" What is the value `2*A + B`, where `A = 1` if Alice is a Knight (`0` if Knave) and `B = 1` if Bob is a Knight (`0` if Knave)?",
        answer: 1,
        explanation: "Alice cannot be a Knight because a Knight cannot truthfully claim to be a Knave. So Alice is a Knave (`A = 0`). Because Alice lied that *both* are Knaves, at least one is a Knight -> Bob MUST be a Knight (`B = 1`). Thus `2*0 + 1 = 1`."
      },
      {
        id: "math-s2-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Resolution Principle",
        syllabusTopic: "Propositional Resolution",
        question: "What is the resolvent obtained by applying the resolution rule once to the two clauses `(!P OR Q OR R)` and `(P OR Q OR !S)`?",
        options: [
          "`(Q OR R OR !S)`",
          "`(Q AND R AND !S)`",
          "`(P OR !P OR Q)`",
          "`(!Q OR R OR S)`"
        ],
        answer: 0,
        explanation: "Resolving on complementary literals `!P` and `P` removes both and disjoins the remaining literals: `(Q OR R OR !S)`."
      },
      {
        id: "math-s2-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Satisfiability vs Validity",
        syllabusTopic: "Meta-Logic Classification",
        question: "Suppose formula `A` is a tautology and formula `B` is satisfiable (not a contradiction). Which statement is GUARANTEED true about `A -> B`?",
        options: [
          "`A -> B` is always a tautology",
          "`A -> B` is logically equivalent to `B`",
          "`A -> B` is always a contradiction",
          "`A -> B` must be invalid"
        ],
        answer: 1,
        explanation: "Since `A === TRUE`, `A -> B === TRUE -> B === B` under every assignment."
      },
      {
        id: "math-s2-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Ternary / Function Counting",
        syllabusTopic: "Implication Output Ones",
        question: "In the truth table of `((P -> Q) -> R) -> S` over the `16` assignments to `(P, Q, R, S)`, how many rows evaluate to **FALSE**?",
        answer: 5,
        explanation: "An implication `X -> S` is False ONLY when `X = TRUE` and `S = FALSE`. Fixing `S = 0`, `X = (P -> Q) -> R === !(P -> Q) OR R === (P AND !Q) OR R`. Over the `8` combinations of `(P, Q, R)`, `(P AND !Q) OR R` is True when `R = 1` (`4` rows) OR (`R = 0, P = 1, Q = 0` -> `1` row), totaling `5` FALSE rows in `((P -> Q) -> R) -> S`."
      },
      {
        id: "math-s2-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Post's Functional Completeness Criterion",
        syllabusTopic: "Monotone Functions",
        question: "Consider `{AND, OR, XOR}`. Can every `n`-variable Boolean function be expressed using ONLY `{AND, OR, XOR}` (without constants `0, 1` or `!`)?",
        options: [
          "Yes, because `{AND, XOR}` generates ANF",
          "No, because every composition evaluates to `0` when all inputs are `0`",
          "No, because XOR is not associative",
          "Yes, since `OR` and `XOR` simulate `!`"
        ],
        answer: 1,
        explanation: "`0 AND 0 = 0`, `0 OR 0 = 0`, and `0 XOR 0 = 0`, so every formula built from `{AND, OR, XOR}` is `0`-preserving (`f(0,...,0) = 0`) and can never represent `!P` or `TRUE` without constant `1`."
      },
      {
        id: "math-s2-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Logical Consequence Equivalence",
        syllabusTopic: "Semantic Entailment",
        question: "For arbitrary propositional formulas `A` and `B`, which statements are EQUIVALENT to `A |= B` (`A` semantically entails `B`)? (Choose ALL that apply)",
        options: [
          "`A -> B` is a tautology",
          "`A AND !B` is unsatisfiable",
          "`!A OR B` is valid",
          "`A <-> B` is satisfiable"
        ],
        answer: [0, 1, 2],
        explanation: "By semantic deduction theorem and refutation completeness, `A |= B` iff `A -> B` (`!A OR B`) is valid iff `A AND !B` is unsatisfiable. `(D)` is strictly weaker (take `A = P, B = FALSE`: `P <-> FALSE` is satisfiable when `P = FALSE`, yet `P` does not entail `FALSE`)."
      }
    ]
  },

  // =========================================================================
  // SET 3: First-Order Predicate Logic, Quantifiers & Negations
  // =========================================================================
  {
    setIndex: 2,
    title: "Set 3: First-Order Predicate Logic, Quantifiers & Negations",
    subtitle: "Covers universal/existential quantifiers, nested quantifier order, De Morgan laws for FOPL, domain edge cases, and valid predicate inference.",
    checklist: [
      "Order matters: exists y forall x P(x,y) |= forall x exists y P(x,y) (converse fails!)",
      "Bounded quantifier translation: 'All A are B' -> forall x (A(x) -> B(x)); 'Some A are B' -> exists x (A(x) AND B(x))",
      "FOPL validities, quantifier distribution over AND/OR, free vs bound variables",
    ],
    traps: [
      "`exists x (P(x) -> Q(x))` is NOT 'Some P are Q'! Because `P(x) -> Q(x)` is True if ANY single `x` satisfies `!P(x)`, even when NO `P` has `Q`!",
      "Always distribute `forall` over `AND` and `exists` over `OR` — never `forall` over `OR` or `exists` over `AND` unless variables are disjoint!",
    ],
    questions: [
      {
        id: "math-s3-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Quantifier Translation",
        syllabusTopic: "English to FOPL Translation",
        question: "Let `S(x)`: \"x is a student\" and `L(x)`: \"x likes GATE math\". Which FOPL formula accurately translates: **\"Some students do NOT like GATE math\"**?",
        options: [
          "`exists x (S(x) -> !L(x))`",
          "`exists x (S(x) AND !L(x))`",
          "`!forall x (S(x) AND L(x))`",
          "`forall x (S(x) -> !L(x))`"
        ],
        answer: 1,
        explanation: "Existential statements combine condition and property with `AND`: `exists x (S(x) AND !L(x))`. Option (A) becomes trivially True if there exists any non-student `x`."
      },
      {
        id: "math-s3-q2",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Quantifier Distribution Laws",
        syllabusTopic: "Quantifier Equivalences",
        question: "Let `P(x)` and `Q(x)` be arbitrary unary predicates and `R` be a nullary proposition (independent of `x`) over a non-empty domain. Which equivalences ALWAYS hold? (Choose ALL that apply)",
        options: [
          "`forall x (P(x) AND Q(x)) <-> (forall x P(x)) AND (forall x Q(x))`",
          "`forall x (P(x) OR Q(x)) <-> (forall x P(x)) OR (forall x Q(x))`",
          "`exists x (P(x) OR Q(x)) <-> (exists x P(x)) OR (exists x Q(x))`",
          "`forall x (R OR P(x)) <-> R OR (forall x P(x))`"
        ],
        answer: [0, 2, 3],
        explanation: "`forall` distributes over `AND`, and `exists` distributes over `OR`. When `R` does not contain `x` free, `forall x (R OR P(x))` pulls `R` out cleanly! (B) fails on integers with `P = even, Q = odd`."
      },
      {
        id: "math-s3-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Nested Quantifier Order",
        syllabusTopic: "Valid FOPL Implications",
        question: "Which implication is **VALID** in First-Order Logic across every non-empty domain and predicate `P(x, y)`?",
        options: [
          "`(forall x exists y P(x, y)) -> (exists y forall x P(x, y))`",
          "`(exists x forall y P(x, y)) -> (forall y exists x P(x, y))`",
          "`(forall x exists y P(x, y)) -> (forall y exists x P(x, y))`",
          "`(exists x exists y P(x, y)) -> (forall x exists y P(x, y))`"
        ],
        answer: 1,
        explanation: "If one fixed `a` relates to ALL `y` (`exists x forall y P(x, y)`), then every `y` has at least `x = a` (`forall y exists x P(x, y)`). Option (A) fails for `P(x, y): x < y` over integers."
      },
      {
        id: "math-s3-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Negation of Nested Quantifiers",
        syllabusTopic: "Epsilon-Delta Style Negation",
        question: "What is the negation of `forall eps > 0 exists delta > 0 forall x (|x - a| < delta -> |f(x) - L| < eps)`?",
        options: [
          "`exists eps > 0 forall delta > 0 exists x (|x - a| < delta AND |f(x) - L| >= eps)`",
          "`exists eps > 0 forall delta > 0 exists x (|x - a| < delta -> |f(x) - L| >= eps)`",
          "`forall eps > 0 exists delta > 0 exists x (|x - a| < delta AND |f(x) - L| >= eps)`",
          "`exists eps > 0 exists delta > 0 forall x (|x - a| >= delta OR |f(x) - L| >= eps)`"
        ],
        answer: 0,
        explanation: "Negating flips every quantifier (`forall -> exists`, `exists -> forall`) and turns `!(A -> B)` into `A AND !B`, yielding `(A)`."
      },
      {
        id: "math-s3-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Finite Domain Truth Counting",
        syllabusTopic: "Quantifier Evaluation on Finite Models",
        question: "Over the finite domain `D = {1, 2, 3, 4}`, define `Q(x)` to be `forall y in D (x * y <= 8)`. How many values `x in D` make `Q(x)` **TRUE**?",
        answer: 2,
        explanation: "For `x = 1`: max `1 * y = 4 <= 8` (True). For `x = 2`: max `2 * y = 8 <= 8` (True). For `x = 3`: `3 * 3 = 9 > 8` (False). For `x = 4`: `4 * 3 = 12 > 8` (False). Hence `2` elements (`1` and `2`)."
      },
      {
        id: "math-s3-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE FOPL Uniqueness",
        syllabusTopic: "Unique Existence (`exists!`)",
        question: "Which FOPL formula expresses \"There exists **EXACTLY ONE** `x` such that `P(x)` holds\"?",
        options: [
          "`exists x P(x) AND forall y (P(y) -> y = x)`",
          "`exists x (P(x) AND forall y (P(y) -> y = x))`",
          "`forall x forall y (P(x) AND P(y) -> x = y)`",
          "`exists x (P(x) AND exists y (P(y) AND x != y))`"
        ],
        answer: 1,
        explanation: "In (A), the rightmost `x` is unbound (free variable outside `exists x`). (C) allows zero `P` elements. Only (B) binds `x` properly and guarantees both existence and uniqueness."
      },
      {
        id: "math-s3-q7",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE FOPL Validity Checks",
        syllabusTopic: "Universal Validity across All Models",
        question: "Which FOPL formulas are **VALID** across all non-empty domains `D`? (Choose ALL that apply)",
        options: [
          "`(forall x P(x)) -> (exists x P(x))`",
          "`(forall x (P(x) -> Q(x))) -> ((forall x P(x)) -> (forall x Q(x)))`",
          "`(exists x P(x) AND exists x Q(x)) -> exists x (P(x) AND Q(x))`",
          "`forall x (P(x) -> exists y P(y))`"
        ],
        answer: [0, 1, 3],
        explanation: "(A) holds on every non-empty domain. (B) is valid quantifier-implication distribution. (D) holds because choosing `y = x` witnesses `exists y P(y)`. (C) fails when `P` and `Q` hold on disjoint elements."
      },
      {
        id: "math-s3-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Implication Pulling Out Quantifiers",
        syllabusTopic: "Prenex Normal Form Rules",
        question: "Suppose `x` does NOT occur free in `Q`. To what is `((exists x P(x)) -> Q)` logically equivalent?",
        options: [
          "`exists x (P(x) -> Q)`",
          "`forall x (P(x) -> Q)`",
          "`forall x (!Q -> P(x))`",
          "`exists x (P(x) AND Q)`"
        ],
        answer: 1,
        explanation: "`!(exists x P(x)) OR Q === (forall x !P(x)) OR Q === forall x (!P(x) OR Q) === forall x (P(x) -> Q)`! Quantifiers in the antecedent flip when pulled out of `->`."
      },
      {
        id: "math-s3-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Prenex Equivalence for Universal Antecedent",
        syllabusTopic: "Prenex Normal Form",
        question: "If `x` is NOT free in `Q`, then `((forall x P(x)) -> Q)` is equivalent to:",
        options: [
          "`forall x (P(x) -> Q)`",
          "`exists x (P(x) -> Q)`",
          "`exists x (!P(x) AND Q)`",
          "`forall x (Q -> P(x))`"
        ],
        answer: 1,
        explanation: "`!(forall x P(x)) OR Q === (exists x !P(x)) OR Q === exists x (!P(x) OR Q) === exists x (P(x) -> Q)`."
      },
      {
        id: "math-s3-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Model Size Lower Bound",
        syllabusTopic: "Finite Satisfiability",
        question: "Consider the FOPL axioms over domain `D`: (1) `forall x !R(x, x)` (irreflexive), (2) `forall x forall y (R(x, y) -> !R(y, x))` (asymmetric), and (3) `forall x exists y R(x, y)` (serial). What is the **MINIMUM cardinality `|D| >= 1`** of a finite model satisfying all three axioms?",
        answer: 3,
        explanation: "`|D| = 1` fails (3)+(1). `|D| = 2`: `1` must relate to `2` (`R(1,2)`), which forces `!R(2,1)` by (2), leaving `2` with nowhere to point (violating (3)). `|D| = 3`: directed 3-cycle `1->2->3->1` satisfies (1), (2), and (3)!"
      },
      {
        id: "math-s3-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Free vs Bound Variables",
        syllabusTopic: "Variable Scoping",
        question: "In the FOPL formula `forall x (P(x, y) -> exists y Q(y, z))`, which variables have at least one **FREE** occurrence?",
        options: [
          "`y` and `z` only",
          "`x`, `y`, and `z`",
          "`z` only",
          "`y` only"
        ],
        answer: 0,
        explanation: "`x` is bound by `forall x`. The first `y` inside `P(x, y)` is outside `exists y`, so `y` has a free occurrence (in addition to a bound one inside `Q(y, z)`). `z` is completely unbound (free)."
      },
      {
        id: "math-s3-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE English Interpretation of Nested FOPL",
        syllabusTopic: "Quantifier Semantics",
        question: "Over the domain of real numbers `R`, what is the truth value of `forall x exists y (x * y = 1)` versus `exists y forall x (x * y = x)`?",
        options: [
          "Both are True",
          "First is True, second is False",
          "First is False (fails at `x = 0`), second is True (`y = 1`)",
          "Both are False"
        ],
        answer: 2,
        explanation: "At `x = 0`, no real `y` satisfies `0 * y = 1`, falsifying the first statement. Choosing `y = 1` satisfies `x * 1 = x` for all real `x`, making the second statement True."
      },
      {
        id: "math-s3-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE FOPL Model Checking",
        syllabusTopic: "Integer Arithmetic Quantifiers",
        question: "Take the domain of **integers `Z = {..., -2, -1, 0, 1, 2, ...}`**. Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "`forall n exists m (m^2 = n)`",
          "`exists n forall m (n + m = m)`",
          "`forall x forall y exists z (x + y = z)`",
          "`exists x forall y (x * y = 0)`"
        ],
        answer: [1, 2, 3],
        explanation: "(A) fails for negative integers (e.g. `n = -1`) and non-squares (`n = 2`). (B) holds with `n = 0`. (C) holds by closure of integers (`z = x + y`). (D) holds with `x = 0`."
      },
      {
        id: "math-s3-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE At Most One vs At Least Two",
        syllabusTopic: "Equality in FOPL",
        question: "Which FOPL sentence states: \"There are **AT LEAST TWO** distinct elements satisfying `P`\"?",
        options: [
          "`exists x exists y (P(x) AND P(y))`",
          "`exists x exists y (P(x) AND P(y) AND !(x = y))`",
          "`forall x exists y (P(x) -> (P(y) AND !(x = y)))`",
          "`!(exists x forall y (P(y) -> x = y))`"
        ],
        answer: 1,
        explanation: "(A) allows `x = y`. (D) holds even when ZERO elements satisfy `P`! Only (B) enforces two distinct witnesses `x != y` both satisfying `P`."
      },
      {
        id: "math-s3-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FOPL Graph Coloring Size",
        syllabusTopic: "Counting Valid Relations",
        question: "On a 2-element domain `D = {a, b}`, how many binary relations `R subset D x D` make the sentence `forall x exists y R(x, y)` **TRUE**?",
        answer: 9,
        explanation: "Each element `x` independently needs at least one `y in {a, b}` with `R(x, y)`. Out of `2^2 = 4` subsets of outgoing targets per row, `3` are non-empty (`{a}, {b}, {a, b}`). For `2` rows (`a` and `b`), total relations = `3 * 3 = 9`."
      },
      {
        id: "math-s3-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Syllogistic Invalid Inference",
        syllabusTopic: "FOPL Fallacies",
        question: "Given: (1) \"All primes greater than 2 are odd\", (2) \"2 is prime\", (3) \"Every odd number is not divisible by 4\". Which conclusion CANNOT be validly deduced solely from (1)–(3) as pure uninterpreted predicates (`P(x), G(x), O(x), D(x)`)?",
        options: [
          "Every prime greater than 2 is not divisible by 4.",
          "If a number is divisible by 4, it is not both prime and greater than 2.",
          "2 is not odd.",
          "Any prime that is divisible by 4 is not greater than 2."
        ],
        answer: 2,
        explanation: "(A), (B), and (D) all follow directly by universal transitivity `(P & G -> O)` and `(O -> !D)` giving `(P & G -> !D)`. Nothing in (1)–(3) says 2 cannot ALSO be odd under uninterpreted predicates!"
      },
      {
        id: "math-s3-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Empty vs Non-Empty Quantification",
        syllabusTopic: "Vacuous Truth",
        question: "Suppose no student in a class scored 100 (`forall x (S(x) -> !H(x))`). Which FOPL statement is **VACUOUSLY TRUE** (`True` because no `x` satisfies `S(x) AND H(x)`)?",
        options: [
          "`forall x ((S(x) AND H(x)) -> WonTrophy(x))`",
          "`exists x ((S(x) AND H(x)) AND WonTrophy(x))`",
          "`exists x (S(x) AND H(x))`",
          "`forall x (S(x) -> H(x))`"
        ],
        answer: 0,
        explanation: "When the antecedent `(S(x) AND H(x))` is always False for all `x`, the universal implication is vacuously True regardless of `WonTrophy(x)`."
      },
      {
        id: "math-s3-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Symmetry + Serial Relations",
        syllabusTopic: "Domain Size Model Counting",
        question: "Let `D = {1, 2}`. How many **symmetric** binary relations `R` on `D` satisfy `forall x exists y R(x, y)`?",
        answer: 5,
        explanation: "A symmetric relation on `{1, 2}` has `3` independent boolean bits: `a = R(1,1)`, `b = R(2,2)`, `c = R(1,2) = R(2,1)` (`8` symmetric relations total). We exclude those where row 1 is empty (`a=0, c=0`: `2` ways as `b in {0,1}`) or row 2 is empty (`b=0, c=0`: `2` ways as `a in {0,1}`), with `a=b=c=0` counted twice (`1` overlap). Excluded = `2 + 2 - 1 = 3`. Remaining = `8 - 3 = 5`."
      },
      {
        id: "math-s3-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Skolemization Concept",
        syllabusTopic: "Eliminating Existentials",
        question: "In automated theorem proving / Skolemization, eliminating `exists y` from the sentence `forall x forall z exists y P(x, y, z)` replaces `y` with:",
        options: [
          "A fresh constant symbol `c`",
          "A unary Skolem function `f(x)`",
          "A binary Skolem function `f(x, z)`",
          "Another universal variable `w`"
        ],
        answer: 2,
        explanation: "A Skolem term must take as arguments ALL universally quantified variables whose scope encloses the existential quantifier — here `x` and `z`, yielding `f(x, z)`."
      },
      {
        id: "math-s3-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Commutativity of Homogeneous Quantifiers",
        syllabusTopic: "Quantifier Reordering",
        question: "Which pairs of FOPL formulas are ALWAYS logically equivalent? (Choose ALL that apply)",
        options: [
          "`forall x forall y P(x, y)` and `forall y forall x P(x, y)`",
          "`exists x exists y P(x, y)` and `exists y exists x P(x, y)`",
          "`exists x (P(x) -> Q(x))` and `(forall x P(x)) -> (exists x Q(x))`",
          "`forall x (P(x) -> Q(x))` and `(forall x P(x)) -> (forall x Q(x))`"
        ],
        answer: [0, 1, 2],
        explanation: "Check (C): `(forall x P(x)) -> (exists x Q(x)) === (exists x !P(x)) OR (exists x Q(x)) === exists x (!P(x) OR Q(x)) === exists x (P(x) -> Q(x))` — YES, equivalent! (D) fails because `(forall x P(x)) -> (forall x Q(x))` is weaker than `forall x (P(x) -> Q(x))` (let `D={1,2}, P(1)=1, Q(1)=0, P(2)=0, Q(2)=1`: RHS `0->0=1`, LHS fails at `1`)."
      }
    ]
  },

  // =========================================================================
  // SET 4: Sets, Relations & Equivalence Partition Counting
  // =========================================================================
  {
    setIndex: 3,
    title: "Set 4: Sets, Relations & Equivalence Partition Counting",
    subtitle: "Covers power sets, binary relation matrix properties, counting reflexive/symmetric/transitive/antisymmetric relations, Bell numbers & Stirling partitions.",
    checklist: [
      "Counting relations: reflexive 2^(n^2-n), symmetric 2^(n(n+1)/2), antisymmetric 2^n * 3^(n(n-1)/2)",
      "Equivalence relations <-> Partitions (Bell numbers B_1=1, B_2=2, B_3=5, B_4=15, B_5=52)",
      "Closures (reflexive, symmetric, transitive), relation composition & set algebra",
    ],
    traps: [
      "Antisymmetric relations allow diagonal entries to be `0` OR `1` independently (`2^n` choices), plus each off-diagonal pair `{ (i,j), (j,i) }` has `3` valid states (`(0,0), (1,0), (0,1)`), NEVER `2`!",
      "Transitivity is NOT preserved under arbitrary UNION of two transitive relations, though INTERSECTION always preserves reflexivity, symmetry, antisymmetry, and transitivity!",
    ],
    questions: [
      {
        id: "math-s4-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Counting Asymmetric Relations",
        syllabusTopic: "Asymmetric Relation Formula",
        question: "How many **asymmetric** binary relations exist on a set `A` with `3` elements?",
        answer: 27,
        explanation: "Asymmetric means `forall x, y: (x, y) in R -> (y, x) not in R`, which forces ALL diagonal entries `(x, x)` to be `0` (`irreflexive`) and gives `3` choices for each of the `n(n-1)/2 = 3` unordered off-diagonal pairs: `{(0,0), (1,0), (0,1)}`. Total = `3^3 = 27`."
      },
      {
        id: "math-s4-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bell Number Equivalence Relations",
        syllabusTopic: "Set Partitions & Bell Numbers",
        question: "How many distinct **equivalence relations** can be defined on a set `S = {1, 2, 3, 4}`?",
        answer: 15,
        explanation: "Number of equivalence relations equals Bell number `B_4 = S(4,1) + S(4,2) + S(4,3) + S(4,4) = 1 + 7 + 6 + 1 = 15`."
      },
      {
        id: "math-s4-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Closure & Set Operations on Relations",
        syllabusTopic: "Preservation under Intersection & Union",
        question: "Let `R_1` and `R_2` be two equivalence relations on a non-empty set `A`. Which of the following MUST also be an equivalence relation on `A`? (Choose ALL that apply)",
        options: [
          "`R_1 INTERSECT R_2`",
          "`R_1 UNION R_2`",
          "The transitive closure `(R_1 UNION R_2)^+`",
          "`R_1^(-1)` (inverse of `R_1`)"
        ],
        answer: [0, 2, 3],
        explanation: "Intersection of equivalence relations is always an equivalence relation. `(R_1)^(-1) = R_1` (by symmetry). Union need not be transitive, YET taking its transitive closure `(R_1 UNION R_2)^+` (which is already reflexive and symmetric!) yields an equivalence relation (the join partition)."
      },
      {
        id: "math-s4-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Equivalence Relations with Constraint",
        syllabusTopic: "Constrained Bell Partition",
        question: "How many equivalence relations on `{1, 2, 3, 4}` have `{1, 2}` inside the **SAME** equivalence class?",
        answer: 5,
        explanation: "Since `1` and `2` must share a block, merging `{1, 2}` into a single super-element reduces partitions of `{ {1,2}, 3, 4 }` to partitions of a `3`-element set: `B_3 = 5`."
      },
      {
        id: "math-s4-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Reflexive Antisymmetric Relations",
        syllabusTopic: "Partial Order Prerequisites",
        question: "How many binary relations on a set of size `n = 4` are BOTH **reflexive** AND **antisymmetric**?",
        options: [
          "`3^6`",
          "`2^4 * 3^6`",
          "`3^10`",
          "`2^12`"
        ],
        answer: 0,
        explanation: "Reflexive fixes all `4` diagonal entries to `1`. The `4*3/2 = 6` unordered off-diagonal pairs each independently choose from `3` antisymmetric options `{(0,0), (1,0), (0,1)}` -> `3^6`."
      },
      {
        id: "math-s4-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Transitive Closure Size",
        syllabusTopic: "Warshall Closure of Cycle + Edge",
        question: "Let `A = {1, 2, 3, 4, 5}` and `R = {(1, 2), (2, 3), (3, 4), (4, 1), (4, 5)}`. How many ordered pairs are in the **reflexive-transitive closure** `R^*`?",
        answer: 21,
        explanation: "Cycle `1->2->3->4->1` strongly connects `{1, 2, 3, 4}` (all `4*4 = 16` pairs!). Every vertex in `{1, 2, 3, 4}` also reaches `5` via `4->5` (`4` pairs: `(1,5), (2,5), (3,5), (4,5)`). Plus reflexivity on `5` gives `(5,5)` (`1` pair). Total = `16 + 4 + 1 = 21` ordered pairs."
      },
      {
        id: "math-s4-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Symmetric Difference Cardinality",
        syllabusTopic: "Set Algebra Identities",
        question: "Two finite sets satisfy `|A| = 18`, `|B| = 14`, and `|A INTERSECT B| = 5`. What is the size of the symmetric difference `|A DELTA B|` (`(A - B) UNION (B - A)`)?",
        options: [
          "17",
          "22",
          "27",
          "32"
        ],
        answer: 1,
        explanation: "`|A DELTA B| = |A| + |B| - 2|A INTERSECT B| = 18 + 14 - 2(5) = 22`."
      },
      {
        id: "math-s4-q8",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Equivalence Class Properties",
        syllabusTopic: "Relations on Integers",
        question: "Which of the following binary relations defined on integers `Z` are **equivalence relations**? (Choose ALL that apply)",
        options: [
          "`R1 = {(a, b) | a = b (mod 7)}`",
          "`R2 = {(a, b) | |a - b| <= 1}`",
          "`R3 = {(a, b) | a * b > 0}`",
          "`R4 = {(a, b) | a^2 - b^2 is divisible by 5}`"
        ],
        answer: [0, 3],
        explanation: "`R1` is congruence mod 7 (equivalence). `R2` fails transitivity (`(1,2),(2,3) in R2` but `(1,3) not in R2`). `R3` fails reflexivity at `a = 0` (`0 * 0 = 0`). `R4` checks whether `a^2 === b^2 (mod 5)`, partitioning `Z` by square residue mod 5 — reflexive, symmetric, and transitive!"
      },
      {
        id: "math-s4-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Power Set & Ordered Subsets",
        syllabusTopic: "Pairs of Subsets",
        question: "Given set `S = {1, 2, 3, 4}`, how many ordered pairs `(A, B)` of subsets of `S` satisfy `A SUBSET B` (non-strict inclusion allowed)?",
        answer: 81,
        explanation: "Each element `x in S` independently chooses among `3` valid placements: (1) `x in A, x in B`, (2) `x not in A, x in B`, (3) `x not in A, x not in B`. For `4` elements: `3^4 = 81`."
      },
      {
        id: "math-s4-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Irreflexive & Symmetric & Transitive Trap",
        syllabusTopic: "Relation Logic Trap",
        question: "If a binary relation `R` on set `A` is BOTH **symmetric** AND **irreflexive**, can `R` be non-empty and transitive?",
        options: [
          "Yes, on sets of size `>= 3`",
          "Only if `R` is empty (`R = EMPTYSET`)",
          "Yes, on sets of even size",
          "Yes, if `R` is also antisymmetric"
        ],
        answer: 1,
        explanation: "Suppose `(a, b) in R`. By symmetry `(b, a) in R`. By transitivity `(a, a) in R`, contradicting irreflexivity! Thus only the empty relation can simultaneously be symmetric, irreflexive, and transitive."
      },
      {
        id: "math-s4-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Both Symmetric and Antisymmetric",
        syllabusTopic: "Diagonal Subsets",
        question: "How many binary relations on a `5`-element set are BOTH **symmetric** AND **antisymmetric**?",
        answer: 32,
        explanation: "If `(a, b) in R` for `a != b`, symmetry forces `(b, a) in R` and antisymmetry forces `a = b` (impossible). Thus NO off-diagonal pairs are permitted; only the `5` diagonal pairs `(x, x)` may independently be included or excluded -> `2^5 = 32`."
      },
      {
        id: "math-s4-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Relations Neither Reflexive Nor Irreflexive",
        syllabusTopic: "Counting Relation Classes",
        question: "On a `3`-element set `A`, how many binary relations are **NEITHER reflexive NOR irreflexive**?",
        answer: 384,
        explanation: "Out of `2^(3^2) = 512` total relations, `2^(9-3) = 64` are reflexive (all 3 diagonal bits = 1) and `2^6 = 64` are irreflexive (all 3 diagonal bits = 0). Since they are disjoint for `n >= 1`, relations that are neither = `512 - 64 - 64 = 384` (equivalently `(2^3 - 2) * 2^6 = 6 * 64 = 384`)."
      },
      {
        id: "math-s4-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Composition of Relations",
        syllabusTopic: "Relation Composition",
        question: "Let `R = {(1, 2), (2, 3), (3, 4)}` and `S = {(2, 1), (3, 2), (4, 5)}`. Under standard composition `(a, c) in S o R` iff `exists b ((a, b) in R AND (b, c) in S)`, what is `S o R`?",
        options: [
          "`{(1, 1), (2, 2), (3, 5)}`",
          "`{(2, 3), (3, 4)}`",
          "`{(1, 2), (2, 3), (3, 4)}`",
          "`{(1, 3), (2, 4)}`"
        ],
        answer: 0,
        explanation: "`1 ->_R 2 ->_S 1`, `2 ->_R 3 ->_S 2`, and `3 ->_R 4 ->_S 5`, giving `{(1, 1), (2, 2), (3, 5)}`."
      },
      {
        id: "math-s4-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Disjoint Subset Pairs",
        syllabusTopic: "3^n Counting Argument",
        question: "For `X = {1, 2, 3, 4, 5}`, how many **unordered** pairs `{A, B}` of **disjoint** subsets of `X` (`A INTERSECT B = EMPTYSET`) exist (note `{EMPTYSET, EMPTYSET}` counts as 1 unordered pair)?",
        answer: 122,
        explanation: "First count ordered disjoint pairs `(A, B)`: each of the `5` elements chooses (in `A` only), (in `B` only), or (in neither) -> `3^5 = 243` ordered pairs. Only `(EMPTYSET, EMPTYSET)` has `A = B` (`1` case). All remaining `243 - 1 = 242` ordered pairs have `A != B`, so unordered pairs = `242 / 2 + 1 = 121 + 1 = 122`."
      },
      {
        id: "math-s4-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Power Set of Empty Set",
        syllabusTopic: "Cardinalities of Nested Power Sets",
        question: "Let `S = P(P(P(EMPTYSET)))` where `P` denotes the power set operator. What is the cardinality `|S|`?",
        options: [
          "`2`",
          "`4`",
          "`8`",
          "`16`"
        ],
        answer: 1,
        explanation: "`|EMPTYSET| = 0 -> |P(EMPTYSET)| = 2^0 = 1 -> |P(P(EMPTYSET))| = 2^1 = 2 -> |P(P(P(EMPTYSET)))| = 2^2 = 4`."
      },
      {
        id: "math-s4-q16",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Matrix Characterization of Relations",
        syllabusTopic: "Boolean Matrix Properties",
        question: "Let `M` be the `n x n` 0/1 adjacency matrix of relation `R`. Which statements are TRUE? (Choose ALL that apply)",
        options: [
          "`R` is symmetric iff `M = M^T`",
          "`R` is antisymmetric iff `M .* M^T <= I` (element-wise off-diagonal product is `0`)",
          "`R` is transitive iff `M^2 <= M` (Boolean product entry `<=` corresponding entry of `M`)",
          "`R` is reflexive iff `trace(M) = 0`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard Boolean matrix characterizations. (D) is false: reflexivity requires EVERY diagonal entry `M[i][i] = 1` (`trace(M) = n`, whereas `trace(M) = 0` characterizes irreflexivity)."
      },
      {
        id: "math-s4-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Symmetric & Reflexive Partial Counting",
        syllabusTopic: "Equivalence Relation of Fixed Sizes",
        question: "How many equivalence relations on a `5`-element set partition it into **EXACTLY `2`** non-empty equivalence classes?",
        answer: 15,
        explanation: "Stirling number of the second kind `S(5, 2) = 2^(5-1) - 1 = 15` (equivalently `(2^5 - 2) / 2 = 15` non-empty complementary bipartitions)."
      },
      {
        id: "math-s4-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Closure Order Sensitivity",
        syllabusTopic: "Reflexive-Symmetric-Transitive Closure",
        question: "Given an arbitrary binary relation `R`, applying `t` (transitive closure), `s` (symmetric closure), and `r` (reflexive closure) in sequence `t(s(r(R)))` produces the smallest equivalence relation containing `R`. Which order does **NOT** guarantee transitivity?",
        options: [
          "`t(s(r(R)))`",
          "`r(t(s(R)))`",
          "`s(t(r(R)))`",
          "`t(r(s(R)))`"
        ],
        answer: 2,
        explanation: "Suppose `R = {(1, 2)}`. `r(R) = {(1,1),(2,2),(1,2)}`. `t(r(R))` stays the same. Then `s(t(r(R)))` adds `(2,1)`, fine for size 2; now take `R = {(1, 2), (3, 2)}`! `t(r(R))` adds nothing new; then `s(...)` adds `(2, 1), (2, 3)`. Notice `(1, 2)` and `(2, 3)` are BOTH present now, yet `(1, 3)` is MISSING — so `s(t(r(R)))` fails transitivity!"
      },
      {
        id: "math-s4-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Partition Counting",
        syllabusTopic: "Fixed Block Sizes",
        question: "How many equivalence relations on `{1, 2, 3, 4, 5, 6}` have equivalence class sizes `[3, 2, 1]` (one block of 3, one block of 2, one singleton)?",
        answer: 60,
        explanation: "Choose 3 elements for the 3-block (`C(6, 3) = 20`), then choose 2 of the remaining 3 for the 2-block (`C(3, 2) = 3`), leaving 1 singleton (`C(1, 1) = 1`). Because all block sizes (`3, 2, 1`) are distinct, no overcounting division is needed: `20 * 3 * 1 = 60`."
      },
      {
        id: "math-s4-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cardinality of Infinite Sets",
        syllabusTopic: "Countable vs Uncountable Sets",
        question: "Which of the following sets is **UNCOUNTABLE**?",
        options: [
          "The set of all finite binary strings `{0, 1}^*`",
          "The set of all rational numbers `Q`",
          "The set of all functions from natural numbers `N` to `{0, 1}`",
          "The set of all C programs"
        ],
        answer: 2,
        explanation: "`{0, 1}^N` has cardinality `2^(aleph_0) = c` (continuum — equinumerous with the power set `P(N)` and `R`), which is uncountable by Cantor's diagonalization. Finite binary strings, `Q`, and all C programs are countably infinite."
      }
    ]
  },

  // =========================================================================
  // SET 5: Partial Orders, Hasse Diagrams, Posets & Lattices
  // =========================================================================
  {
    setIndex: 4,
    title: "Set 5: Partial Orders, Hasse Diagrams, Posets & Lattices",
    subtitle: "Covers poset axioms, minimal/maximal/least/greatest elements, LUB/GLB, distributive & complemented lattices, Boolean algebras, and chains/antichains.",
    checklist: [
      "Posets (reflexive, antisymmetric, transitive) & Hasse diagram cover edges",
      "Maximal vs Greatest, Minimal vs Least, Bounds (UB, LB, LUB/join, GLB/meet)",
      "Lattices, Sublattices, Distributive/Complemented Lattices & Boolean Algebras",
    ],
    traps: [
      "A finite poset is a Boolean Algebra ONLY if it is distributive AND complemented (size must be `2^k`! Neither M3 nor N5 is distributive; a 6-element divisibility poset `D_6 = {1,2,3,6}` IS a Boolean algebra `2^2`!).",
      "A subset `S` of a lattice `L` is a **SUBLATTICE** iff it is closed under BOTH the SAME `join` and `meet` operations of `L` — forming a lattice on its own restricted order is NOT enough!",
    ],
    questions: [
      {
        id: "math-s5-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Hasse Diagram Edges",
        syllabusTopic: "Divisibility Poset Cover Graph",
        question: "Draw the Hasse diagram of the divisibility poset `(D_30, |)` where `D_30 = {1, 2, 3, 5, 6, 10, 15, 30}` is the set of positive divisors of `30`. How many **edges** appear in its Hasse diagram?",
        answer: 12,
        explanation: "`30 = 2 * 3 * 5` is a product of `3` distinct primes, so `(D_30, |)` is isomorphic to the boolean 3-cube `(P({2,3,5}), SUBSET)`, which has `k * 2^(k-1) = 3 * 4 = 12` Hasse cover edges."
      },
      {
        id: "math-s5-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Maximal vs Greatest",
        syllabusTopic: "Divisibility Without 1",
        question: "Consider the poset `(S, |)` where `S = {2, 3, 4, 5, 6, 7, 8, 9, 10, 12}` under divisibility (`a <= b` iff `a | b`). How many **minimal** and **maximal** elements does `S` have?",
        options: [
          "`1` minimal, `1` maximal",
          "`4` minimal (`2,3,5,7`), `5` maximal (`7,8,9,10,12`)",
          "`4` minimal (`2,3,5,7`), `6` maximal (`5,7,8,9,10,12`)",
          "`4` minimal (`2,3,5,7`), `4` maximal (`7,8,9,12`)"
        ],
        answer: 1,
        explanation: "No smaller element divides `2, 3, 5, 7` inside `S` (`4` minimal elements). Elements that divide NO strictly larger element in `S`: `7`, `8`, `9`, `10`, and `12` (`5` maximal elements; `5` divides `10`, `6` divides `12`, `4` divides `8,12`, `3` divides `6,9,12`, `2` divides `4,6,8,10,12`)."
      },
      {
        id: "math-s5-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Lattice Classification",
        syllabusTopic: "M3 and N5 Non-Distributive Lattices",
        question: "Which statements about lattices `M_3` (5-element diamond with 3 mutually incomparable atoms) and `N_5` (5-element pentagon) are **TRUE**? (Choose ALL that apply)",
        options: [
          "A lattice is **distributive** iff it contains NO sublattice isomorphic to `M_3` or `N_5` (Birkhoff's theorem)",
          "Both `M_3` and `N_5` are **complemented** lattices (every element has at least one complement)",
          "Every finite **distributive** lattice has unique complements whenever complements exist",
          "Every **chain** (totally ordered set) is a Boolean Algebra"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are classic lattice theory theorems (`M_3` elements have 2 complements each; in `N_5` every inner element has a complement!). (D) is false: a chain of size `>= 3` has middle elements with NO complement."
      },
      {
        id: "math-s5-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sublattice Check",
        syllabusTopic: "Counting 4-Element Sublattices",
        question: "In the divisibility lattice `(D_36, |)` where `D_36 = {1, 2, 3, 4, 6, 9, 12, 18, 36}`, how many elements `x in D_36` possess a **complement** (`y in D_36` with `lcm(x, y) = 36` and `gcd(x, y) = 1`)?",
        answer: 4,
        explanation: "`gcd(x, y) = 1` and `lcm(x, y) = 36 = 2^2 * 3^2` means `x` and `y` cannot share prime powers (`x` gets either `2^0` or `2^2`, and either `3^0` or `3^2`). Thus complemented elements are `{1, 4, 9, 36}` — exact `4` elements (`2, 3, 6, 12, 18` fail `gcd = 1` or `lcm = 36`)."
      },
      {
        id: "math-s5-q5",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Poset Bounds",
        syllabusTopic: "Greatest Element Uniqueness",
        question: "In any poset `(P, <=)`, which statement is **ALWAYS TRUE**?",
        options: [
          "If a maximal element exists, it is unique.",
          "If a greatest element exists, it is the unique maximal element.",
          "Every finite poset is a lattice.",
          "An upper bound of subset `S` must belong to `S`."
        ],
        answer: 1,
        explanation: "A greatest element `g >= x` for all `x` cannot be strictly below any element, and any other maximal `m` satisfies `m <= g` forcing `m = g`. Hence greatest implies unique maximal."
      },
      {
        id: "math-s5-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number of Linear Extensions",
        syllabusTopic: "Topological Sorts of a Poset",
        question: "Consider the 5-element poset on `{a, b, c, d, e}` with cover relations `a < c`, `b < c`, `c < d`, `c < e`. How many **linear extensions** (total orders consistent with `<`, i.e., valid topological orderings) does this poset have?",
        answer: 4,
        explanation: "`a` and `b` must appear before `c` (`2` orderings: `ab` or `ba`), `c` must sit in position 3 (`1` choice), and `d` and `e` must appear after `c` (`2` orderings: `de` or `ed`). Total = `2 * 1 * 2 = 4`."
      },
      {
        id: "math-s5-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Lattice vs Partial Order",
        syllabusTopic: "LUB and GLB Existence",
        question: "In the poset `(S, |)` where `S = {1, 2, 3, 6, 12, 18, 36}`, why is `(S, |)` **NOT** a lattice (if `36` were removed)? Let `S' = {1, 2, 3, 6, 12, 18}`. What fails in `S'`?",
        options: [
          "`gcd(12, 18)` does not exist in `S'`",
          "`lcm(12, 18)` (join of `12` and `18`) does not exist in `S'`",
          "`S'` has two least elements",
          "`S'` is not transitive"
        ],
        answer: 1,
        explanation: "`gcd(12, 18) = 6 in S'`, so meets exist. However, `12` and `18` have NO common upper bound (`36 not in S'`), so `12 JOIN 18` fails to exist!"
      },
      {
        id: "math-s5-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Atoms of a Boolean Algebra",
        syllabusTopic: "Stone's Representation Theorem",
        question: "A finite Boolean algebra `B` has `3` **atoms** (minimal non-zero elements). How many elements are in `B`?",
        answer: 8,
        explanation: "Every finite Boolean algebra is isomorphic to `(P(A), SUBSET)` where `A` is its set of atoms. With `|A| = 3` atoms, `|B| = 2^3 = 8`."
      },
      {
        id: "math-s5-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Boolean Divisibility Lattice Sizes",
        syllabusTopic: "When (D_n, |) is a Boolean Algebra",
        question: "For which integers `n` is the divisibility poset `(D_n, |)` a **Boolean Algebra**? (Choose ALL that apply)",
        options: [
          "`n = 6`",
          "`n = 12`",
          "`n = 30`",
          "`n = 210`"
        ],
        answer: [0, 2, 3],
        explanation: "`(D_n, |)` is a Boolean algebra iff `n` is **square-free** (product of distinct primes)! `6 = 2*3`, `30 = 2*3*5`, `210 = 2*3*5*7` are all square-free (`2^2, 2^3, 2^4` elements). `12 = 2^2 * 3` has `6` divisors (not a power of 2; element `2` has no complement)."
      },
      {
        id: "math-s5-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Antichain / Sperner's Theorem",
        syllabusTopic: "Maximum Antichain Size",
        question: "By Sperner's Theorem, what is the size of the **LARGEST antichain** in the subset poset `(P({1, 2, 3, 4, 5}), SUBSET)`?",
        answer: 10,
        explanation: "Sperner's theorem states the maximum antichain in `P({1..n})` has size `C(n, floor(n/2))`. For `n = 5`, `C(5, 2) = 10` (all 2-element subsets, or all 3-element subsets)."
      },
      {
        id: "math-s5-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sublattice Counterexample",
        syllabusTopic: "Lattice vs Sublattice Trap",
        question: "In the divisibility lattice `(D_24, |)`, consider `S = {1, 4, 6, 24}`. Which statement is **TRUE** about `S`?",
        options: [
          "`S` is a sublattice of `(D_24, |)`",
          "`S` is NOT a sublattice because `lcm(4, 6) = 12 not in S`",
          "`S` is not even a lattice by itself",
          "`S` is a chain"
        ],
        answer: 1,
        explanation: "Viewed alone with restricted order, `S` behaves like a `4`-element diamond lattice! YET `4 JOIN_D24 6 = lcm(4, 6) = 12`, which is NOT in `S` (and `gcd(4, 6) = 2 not in S`), so `S` is NOT a sublattice of `(D_24, |)`."
      },
      {
        id: "math-s5-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Linear Extension / Chain Partition",
        syllabusTopic: "Poset Hasse Height & Width",
        question: "In `(D_36, |)` where `D_36 = {1, 2, 3, 4, 6, 9, 12, 18, 36}`, how many **elements** are in the longest chain (`height + 1`), AND what is its `width` (size of largest antichain: `{4, 6, 9}`) — compute **`longest_chain_elements + width`**?",
        answer: 8,
        explanation: "Longest chain (e.g., `1 -> 2 -> 4 -> 12 -> 36`) has `5` elements. Largest antichain `{4, 6, 9}` (the rank-2 level `2^2=4, 2*3=6, 3^2=9`) has `3` elements (and `D_36` splits into 3 chains `[1,2,4,12,36]`, `[3,6,18]`, `[9]`). Sum = `5 + 3 = 8`."
      },
      {
        id: "math-s5-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Complement Property",
        syllabusTopic: "Dual and Complement Laws",
        question: "In any Boolean Algebra `(B, +, *, ')` with `0` and `1`, what does `(a * b') + (a' * b) = 0` imply?",
        options: [
          "`a = 0` and `b = 1`",
          "`a = b`",
          "`a = b'`",
          "`a <= b'`"
        ],
        answer: 1,
        explanation: "`(a * b') + (a' * b)` is the Boolean symmetric difference `a XOR b`, which equals `0` iff `a = b`."
      },
      {
        id: "math-s5-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Labeled Posets",
        syllabusTopic: "Number of Partial Orders on Small Sets",
        question: "How many distinct partial order relations exist on a `3`-element set `{1, 2, 3}`?",
        answer: 19,
        explanation: "Count by comparability graph: (1) Empty order (antichain): `1`; (2) Single comparable pair `a < b`: `C(3, 2) * 2 = 6`; (3) V-poset (`min < b, c` or `a, b < max`): `3 * 2 = 6`; (4) Total order chains `a < b < c`: `3! = 6`. Total = `1 + 6 + 6 + 6 = 19`."
      },
      {
        id: "math-s5-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Modular & Distributive Lattices",
        syllabusTopic: "Lattice Inequalities",
        question: "In ANY lattice `(L, JOIN, MEET)` (not necessarily distributive), which inequalities ALWAYS hold for all `a, b, c in L`? (Choose ALL that apply)",
        options: [
          "`a MEET (b JOIN c) >= (a MEET b) JOIN (a MEET c)` (Distributive inequality)",
          "`a JOIN (b MEET c) <= (a JOIN b) MEET (a JOIN c)`",
          "If `a <= b`, then `(a JOIN c) <= (b JOIN c)` and `(a MEET c) <= (b MEET c)` (Isotonicity)",
          "`a MEET (b JOIN c) = (a MEET b) JOIN (a MEET c)`"
        ],
        answer: [0, 1, 2],
        explanation: "Distributive inequalities `(A)` and `(B)` plus isotonicity `(C)` hold in EVERY lattice (`M_3` shows `(D)` equality can fail strictly!)."
      },
      {
        id: "math-s5-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Meet & Join in Product Lattice",
        syllabusTopic: "Product of Posets",
        question: "Let `L_1 = ({0, 1}, <=)` and `L_2 = ({0, 1, 2}, <=)` with component-wise product order `(a1, a2) <= (b1, b2)` iff `a1 <= b1` and `a2 <= b2`. What is `((1, 0) JOIN (0, 2)) MEET (1, 1)`?",
        options: [
          "`(1, 2)`",
          "`(1, 1)`",
          "`(0, 1)`",
          "`(1, 0)`"
        ],
        answer: 1,
        explanation: "`(1, 0) JOIN (0, 2) = (max(1,0), max(0,2)) = (1, 2)`. Then `(1, 2) MEET (1, 1) = (min(1,1), min(2,1)) = (1, 1)`."
      },
      {
        id: "math-s5-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Lattice Complement Multiplicity",
        syllabusTopic: "Non-Unique Complements in M4",
        question: "In the 6-element lattice `M_4` consisting of `0`, `1`, and `4` mutually incomparable atoms `a, b, c, d` (`0 < x < 1` for each atom), how many complements does atom `a` have?",
        answer: 3,
        explanation: "Every other atom `x in {b, c, d}` satisfies `a MEET x = 0` and `a JOIN x = 1`, giving `3` complements (`0` and `1` do not complement `a`)."
      },
      {
        id: "math-s5-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Poset Duality",
        syllabusTopic: "Dual of a Poset",
        question: "If `(P, <=)` is a lattice, then its **dual poset** `(P, >=)` obtained by reversing all edges of the Hasse diagram:",
        options: [
          "Is a lattice only if `P` is finite",
          "Is ALWAYS a lattice with `JOIN_dual = MEET` and `MEET_dual = JOIN`",
          "May lose LUBs",
          "Never has a greatest element"
        ],
        answer: 1,
        explanation: "Reversing the order swaps upper bounds with lower bounds, hence swaps LUB (`join`) with GLB (`meet`). Thus every dual of a lattice is ALWAYS a lattice."
      },
      {
        id: "math-s5-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Function & Lattice Homomorphism",
        syllabusTopic: "Order-Preserving Maps",
        question: "How many **monotone (order-preserving)** functions `f: ({0, 1}^2, <=) -> ({0, 1}, <=)` exist from the 2-cube `{00, 01, 10, 11}` to `{0, 1}`?",
        answer: 6,
        explanation: "Monotone maps `({0,1}^2) -> {0,1}` correspond 1-to-1 with upper sets (or antichains) of the poset `{00 < {01, 10} < 11}` (Dedekind number `D(2)`): constant `0` (`1`), `{11}` (`1`), `{01, 11}` (`1`), `{10, 11}` (`1`), `{01, 10, 11}` (`1`), constant `1` (`1`). Total = `6`."
      },
      {
        id: "math-s5-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Well-Ordering vs Total Ordering",
        syllabusTopic: "Well-Ordered Sets",
        question: "Which totally ordered set is **NOT** well-ordered?",
        options: [
          "`(N, <=)` (non-negative integers)",
          "Any finite chain `(C, <=)`",
          "`(Z, <=)` (all integers)",
          "Lexicographic order on `N x N`"
        ],
        answer: 2,
        explanation: "A poset is well-ordered iff EVERY non-empty subset has a least element. In `(Z, <=)`, `Z` itself (and `{-1, -2, -3, ...}`) has no least element."
      }
    ]
  },

  // =========================================================================
  // SET 6: Functions, Bijections & Pigeonhole Principle
  // =========================================================================
  {
    setIndex: 5,
    title: "Set 6: Functions, Bijections & Pigeonhole Principle",
    subtitle: "Covers injective/surjective/bijective function counts, Stirling numbers S(n,k), derangements D_n, functional inverses, and Pigeonhole applications.",
    checklist: [
      "From size m to n: total n^m, injections P(n, m), surjections n! * S(m, n)",
      "Derangements D_n = n! * sum_{k=0}^n (-1)^k / k! (D_1=0, D_2=1, D_3=2, D_4=9, D_5=44)",
      "Basic & Generalized Pigeonhole Principle (ceil(N/k) items in one box)",
    ],
    traps: [
      "Surjections from domain size `m` onto codomain size `n` equal `sum_{k=0}^{n} (-1)^k C(n,k) (n-k)^m` — `0` whenever `m < n`!",
      "If `g o f` is injective, then `f` MUST be injective (`g` need not be); if `g o f` is surjective, then `g` MUST be surjective (`f` need not be)!",
    ],
    questions: [
      {
        id: "math-s6-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Injective Functions",
        syllabusTopic: "One-to-One Function Counting",
        question: "How many **injective (one-to-one)** functions exist from set `A = {1, 2, 3}` to set `B = {a, b, c, d, e}`?",
        answer: 60,
        explanation: "Number of injections from `3` elements to `5` elements is `P(5, 3) = 5 * 4 * 3 = 60`."
      },
      {
        id: "math-s6-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Onto / Surjective Functions",
        syllabusTopic: "Surjection Inclusion-Exclusion",
        question: "How many **surjective (onto)** functions exist from a `5`-element set `A` onto a `3`-element set `B`?",
        answer: 150,
        explanation: "Using Inclusion-Exclusion: `3^5 - C(3, 1)*2^5 + C(3, 2)*1^5 = 243 - 3(32) + 3(1) = 243 - 96 + 3 = 150`."
      },
      {
        id: "math-s6-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Function Composition Properties",
        syllabusTopic: "Injectivity & Surjectivity of g o f",
        question: "Let `f: A -> B` and `g: B -> C` be functions, with composition `(g o f)(x) = g(f(x))`. Which statements are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "If `g o f` is injective, then `f` must be injective.",
          "If `g o f` is injective, then `g` must be injective.",
          "If `g o f` is surjective, then `g` must be surjective.",
          "If both `f` and `g` are bijective, then `g o f` is bijective and `(g o f)^(-1) = f^(-1) o g^(-1)`."
        ],
        answer: [0, 2, 3],
        explanation: "Suppose `f(x) = f(y)`; then `g(f(x)) = g(f(y))`, so injectivity of `g o f` forces `x = y` (`f` is injective; `g` need not be injective outside `range(f)`!). Similarly `(g o f)` onto `C` forces `g` onto `C`, and bijection inverses reverse order."
      },
      {
        id: "math-s6-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Derangements",
        syllabusTopic: "No Fixed Points Permutation",
        question: "Five GATE candidates place their calculators in a basket and each randomly picks one back. In how many ways can **EXACTLY ONE** candidate receive their own calculator (`four do not`)?",
        answer: 45,
        explanation: "Choose which `1` candidate gets their own calculator (`C(5, 1) = 5`), and derange the remaining `4` (`D_4 = 9`). Total = `5 * 9 = 45`."
      },
      {
        id: "math-s6-q5",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Pigeonhole Principle Classic",
        syllabusTopic: "Worst-Case Guarantee",
        question: "A box holds `8` red, `10` green, and `12` blue socks. What is the **MINIMUM** number of socks you must draw blindly to guarantee at least **FOUR socks of the same color**?",
        options: [
          "`9`",
          "`10`",
          "`11`",
          "`12`"
        ],
        answer: 1,
        explanation: "Worst case takes `3` of each of the `3` colors (`3 * 3 = 9`) without reaching 4 of any color. The `10`-th sock guarantees `4` of one color (`3 * (4 - 1) + 1 = 10`)."
      },
      {
        id: "math-s6-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pigeonhole Divisibility Difference",
        syllabusTopic: "Modulo Pigeonholes",
        question: "What is the **MINIMUM** size `n` of a set of integers guaranteed to contain at least two numbers whose **difference is divisible by `11`**?",
        answer: 12,
        explanation: "Two integers `a, b` have `11 | (a - b)` iff `a === b (mod 11)`. There are `11` possible residues `{0, 1, ..., 10}`, so `11 + 1 = 12` integers guarantee a collision."
      },
      {
        id: "math-s6-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Non-Decreasing Functions",
        syllabusTopic: "Monotone Maps Counting",
        question: "How many **strictly increasing** functions exist from `{1, 2, 3}` to `{1, 2, 3, 4, 5, 6, 7}`?",
        answer: 35,
        explanation: "Every strictly increasing map from `3` elements to `7` elements corresponds uniquely to choosing a `3`-element subset of `{1..7}` (placed in sorted order): `C(7, 3) = (7*6*5)/(3*2*1) = 35`."
      },
      {
        id: "math-s6-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Weakly Increasing Functions",
        syllabusTopic: "Non-Decreasing Maps via Stars and Bars",
        question: "How many **non-decreasing (`f(1) <= f(2) <= f(3)`)** functions exist from `{1, 2, 3}` to `{1, 2, 3, 4, 5}`?",
        answer: 35,
        explanation: "Choosing `3` values with repetition allowed from `5` sorted values gives `C(5 + 3 - 1, 3) = C(7, 3) = 35`."
      },
      {
        id: "math-s6-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Erdos-Szekeres Monotone Subsequence",
        syllabusTopic: "Pigeonhole Subsequences",
        question: "Every sequence of `10` distinct real numbers is **GUARANTEED** by the Erdos-Szekeres theorem (Pigeonhole Principle) to contain:",
        options: [
          "Either a strictly increasing subsequence of length `4` OR a strictly decreasing subsequence of length `4`",
          "A strictly increasing subsequence of length `5`",
          "Either a strictly increasing subsequence of length `5` OR a strictly decreasing subsequence of length `4`",
          "An arithmetic progression of length `3`"
        ],
        answer: 0,
        explanation: "Erdos-Szekeres: every sequence of `r * s + 1` distinct numbers contains an increasing subsequence of length `r + 1` or decreasing of length `s + 1`. Since `10 = 3 * 3 + 1`, length `4` monotone is guaranteed (`r = 4, s = 3` requires `4*3 + 1 = 13` elements)."
      },
      {
        id: "math-s6-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Involutions (`f(f(x)) = x`)",
        syllabusTopic: "Self-Inverse Bijections",
        question: "How many bijections `f: {1, 2, 3, 4} -> {1, 2, 3, 4}` satisfy `f(f(x)) = x` for all `x` (**involutions**, including the identity function)?",
        answer: 10,
        explanation: "Every involution decomposes into fixed points and disjoint 2-cycles: (1) `0` 2-cycles (`4` fixed): `1`; (2) `1` 2-cycle + `2` fixed: `C(4, 2) = 6`; (3) `2` disjoint 2-cycles: `C(4, 2)/2 = 3`. Total = `1 + 6 + 3 = 10`."
      },
      {
        id: "math-s6-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Subset Sum Collision via Pigeonhole",
        syllabusTopic: "Subset Sum Pigeonhole Guarantee",
        question: "In the subset `{1, 2, ..., 100}`, what is the **MINIMUM** number `k` of elements you must pick to guarantee two of your chosen numbers sum to `101` (`x + y = 101`)?",
        answer: 51,
        explanation: "Pair complementary numbers summing to `101`: `{1, 100}, {2, 99}, ..., {50, 51}` (`50` disjoint pairs covering `1..100`). Picking `51` elements forces at least one complete pair by Pigeonhole Principle."
      },
      {
        id: "math-s6-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Image and Preimage Rules",
        syllabusTopic: "Function Set Images",
        question: "For any function `f: X -> Y` and subsets `A, B SUBSET X`, which statement is ALWAYS guaranteed (even if `f` is NOT injective)?",
        options: [
          "`f(A INTERSECT B) = f(A) INTERSECT f(B)`",
          "`f(A UNION B) = f(A) UNION f(B)`",
          "`f(A - B) = f(A) - f(B)`",
          "`f^(-1)(f(A)) = A`"
        ],
        answer: 1,
        explanation: "Forward image ALWAYS preserves unions (`f(A UNION B) = f(A) UNION f(B)`), whereas intersection, difference, and `f^(-1)(f(A)) = A` all require injectivity of `f` (though preimage `f^(-1)` preserves ALL set operations unconditionally!)."
      },
      {
        id: "math-s6-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Idempotent Functions (`f(f(x)) = f(x)`)",
        syllabusTopic: "Counting Idempotent Maps",
        question: "How many functions `f: {1, 2, 3} -> {1, 2, 3}` are **idempotent** (`f(f(x)) = f(x)` for every `x`)?",
        answer: 10,
        explanation: "For each non-empty subset `K` of fixed points (`|K| = k`), `f(x) = x` on `K` and each of the remaining `3 - k` elements maps into `K` (`k^(3-k)` choices). Summing `sum_{k=1}^{3} C(3, k) * k^(3-k)`: `k=1`: `3 * 1^2 = 3`; `k=2`: `3 * 2^1 = 6`; `k=3`: `1 * 3^0 = 1`. Total = `3 + 6 + 1 = 10`."
      },
      {
        id: "math-s6-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Fixed Point Derangement Formula",
        syllabusTopic: "Cycle Types / Derangements",
        question: "What is the exact value of the derangement number `D_5` (permutations of `{1, 2, 3, 4, 5}` with NO fixed points)?",
        answer: 44,
        explanation: "`D_5 = 5! * (1/0! - 1/1! + 1/2! - 1/3! + 1/4! - 1/5!) = 60 - 20 + 5 - 1 = 44`."
      },
      {
        id: "math-s6-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Preimage Commutes With Everything",
        syllabusTopic: "Inverse Image Set Algebra",
        question: "Let `f: X -> Y` be an arbitrary function (neither injective nor surjective) and `U, V SUBSET Y`. Which identity can **FAIL**?",
        options: [
          "`f^(-1)(U UNION V) = f^(-1)(U) UNION f^(-1)(V)`",
          "`f^(-1)(U INTERSECT V) = f^(-1)(U) INTERSECT f^(-1)(V)`",
          "`f^(-1)(Y - U) = X - f^(-1)(U)`",
          "`f(f^(-1)(U)) = U`"
        ],
        answer: 3,
        explanation: "If `U` contains elements outside `range(f)`, `f(f^(-1)(U)) = U INTERSECT range(f)` is a strict subset of `U` (equality holds iff `U SUBSET range(f)`, guaranteed globally only when `f` is surjective)."
      },
      {
        id: "math-s6-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Finite Group / Bijection Cycle Order",
        syllabusTopic: "Permutation Order",
        question: "Consider permutation `sigma = (1 2 3)(4 5)` on `{1, 2, 3, 4, 5}` (disjoint 3-cycle and 2-cycle). What is the smallest positive integer `k >= 1` such that `sigma^k` is the identity permutation?",
        answer: 6,
        explanation: "The order of a permutation decomposed into disjoint cycles is `lcm(cycle lengths) = lcm(3, 2) = 6`."
      },
      {
        id: "math-s6-q17",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Function Cardinality Comparison",
        syllabusTopic: "Left and Right Inverses",
        question: "For finite non-empty sets `A` and `B`, which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "A function `f: A -> B` has a **left inverse** (`g o f = id_A`) iff `f` is injective.",
          "A function `f: A -> B` has a **right inverse** (`f o h = id_B`) iff `f` is surjective.",
          "Every function `f: A -> A` on a **finite** set `A` is injective iff it is surjective.",
          "On `N` (natural numbers), every injective function `f: N -> N` must be surjective."
        ],
        answer: [0, 1, 2],
        explanation: "Left inverse <-> injective; right inverse <-> surjective (via Axiom of Choice in general); on finite sets of identical cardinality, injective <-> surjective by Pigeonhole Principle. On infinite `N`, `f(n) = 2n` is injective yet NOT surjective!"
      },
      {
        id: "math-s6-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Generalized Pigeonhole Principle",
        syllabusTopic: "Average Exceedance",
        question: "A library distributes `100` distinct programming books across `7` shelves. What is the **minimum guaranteed number of books** on the most crowded shelf?",
        answer: 15,
        explanation: "By Generalized Pigeonhole Principle, at least one shelf holds `ceil(100 / 7) = ceil(14.285...) = 15` books."
      },
      {
        id: "math-s6-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Functions Whose Composition Is Constant",
        syllabusTopic: "Counting Restricted Functions",
        question: "How many functions `f: {1, 2, 3, 4} -> {1, 2, 3}` satisfy `|range(f)| = 2` (image uses **exactly 2** of the 3 elements in the codomain)?",
        options: [
          "`14`",
          "`42`",
          "`48`",
          "`54`"
        ],
        answer: 1,
        explanation: "Choose which `2` codomain elements form the image (`C(3, 2) = 3`), then count surjections from `4` elements onto those `2` elements (`2^4 - 2 = 14`). Total = `3 * 14 = 42`."
      },
      {
        id: "math-s6-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pigeonhole With Even Divisors",
        syllabusTopic: "Odd-Part / Power-of-Two Factorization",
        question: "From `S = {1, 2, ..., 20}`, you pick `k` integers. Every integer writes uniquely as `2^a * m` where `m` is odd (`m in {1, 3, 5, ..., 19}`). What is the **MINIMUM `k`** guaranteeing that one chosen number divides another (`x | y`)?",
        answer: 11,
        explanation: "There are `10` odd numbers in `{1..20}` (`1, 3, ..., 19`). Any two chosen numbers sharing the same odd part `m` have `2^(a1)*m` dividing `2^(a2)*m` (assuming `a1 <= a2`). So `10 + 1 = 11` chosen integers guarantee a divisibility pair (note picking `{11, 12, ..., 20}` gives `10` integers with no divisor pairs!)."
      }
    ]
  }
];
