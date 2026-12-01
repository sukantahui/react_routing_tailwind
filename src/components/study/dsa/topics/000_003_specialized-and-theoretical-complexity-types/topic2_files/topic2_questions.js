const questions = [
  {
    id: 1,
    question: "What does the acronym `NP` actually stand for in Computational Complexity Theory?",
    options: [
      "Nondeterministic Polynomial time — decision problems whose 'YES' certificates can be VERIFIED in polynomial time (NOT 'Non-Polynomial'!)",
      "Non-Polynomial time",
      "Negative Polynomial",
      "Never Provable"
    ],
    answer: "Nondeterministic Polynomial time — decision problems whose 'YES' certificates can be VERIFIED in polynomial time (NOT 'Non-Polynomial'!)",
    explanation: "Calling NP 'Non-Polynomial' is wrong because every polynomial-time problem P is ALSO in NP (`P subseteq NP`)."
  },
  {
    id: 2,
    question: "Why is `P` a strict or non-strict subset of `NP` (`P <= NP`)?",
    options: [
      "If a deterministic machine can SOLVE a problem from scratch in polynomial time, it can trivially verify any certificate in polynomial time (even ignoring the certificate and re-solving!)",
      "Because NP problems are strictly faster than P",
      "Because `P` problems cannot be verified",
      "`P` and `NP` are disjoint sets"
    ],
    answer: "If a deterministic machine can SOLVE a problem from scratch in polynomial time, it can trivially verify any certificate in polynomial time (even ignoring the certificate and re-solving!)",
    explanation: "Every problem solvable in `P` automatically has an `O(N^k)` verifier."
  },
  {
    id: 3,
    question: "What are the TWO mathematical requirements for a decision problem `X` to be classified as `NP-Complete`?",
    options: [
      "1) `X` is inside `NP` (polynomial verifier exists), AND 2) `X` is `NP-Hard` (every problem in `NP` reduces in polynomial time to `X`)",
      "1) `X` takes `O(N!)`, AND 2) `X` is undecidable",
      "1) `X` is inside `P`, AND 2) `X` uses `O(N^2)` space",
      "1) `X` is unsolvable, AND 2) `X` is inside `P`"
    ],
    answer: "1) `X` is inside `NP` (polynomial verifier exists), AND 2) `X` is `NP-Hard` (every problem in `NP` reduces in polynomial time to `X`)",
    explanation: "NP-Complete sits at the exact intersection: `NPC = NP intersect NP-Hard`."
  },
  {
    id: 4,
    question: "Give an example of a problem that is `NP-Hard` yet NOT inside `NP` (hence NOT NP-Complete!):",
    options: [
      "The **Halting Problem** (undecidable — impossible to verify for arbitrary programs!) or **Optimization TSP** ('find the shortest tour', not a YES/NO decision problem)",
      "Sorting an array",
      "3-SAT",
      "Binary Search"
    ],
    answer: "The **Halting Problem** (undecidable — impossible to verify for arbitrary programs!) or **Optimization TSP** ('find the shortest tour', not a YES/NO decision problem)",
    explanation: "NP-Hard can extend completely outside NP into undecidable or PSPACE-hard optimization problems."
  },
  {
    id: 5,
    question: "Which theorem first proved an NP-Complete problem exists (`Boolean Satisfiability / SAT`)?",
    options: [
      "The Cook-Levin Theorem (1971), showing any nondeterministic polynomial Turing computation encodes directly as a SAT formula",
      "Master Theorem",
      "Kruskal's Theorem",
      "Floyd-Warshall Theorem"
    ],
    answer: "The Cook-Levin Theorem (1971), showing any nondeterministic polynomial Turing computation encodes directly as a SAT formula",
    explanation: "Once SAT was proved NP-Complete, Richard Karp reduced SAT across 21 classic graph/combinatorial problems (`3-SAT`, `Clique`, `Vertex Cover`, `TSP`, `Subset Sum`)."
  },
  {
    id: 6,
    question: "Why does changing `2-SAT` to `3-SAT`, OR `Eulerian Cycle` to `Hamiltonian Cycle`, jump across the P vs NP cliff?",
    options: [
      "`2-SAT` (`O(V + E)` via SCC implication graph) and `Eulerian Cycle` (check even degrees in `O(V + E)`) lie in `P`, whereas `3-SAT` and `Hamiltonian Cycle` are `NP-Complete`!",
      "All four are `O(N)`",
      "All four are NP-Complete",
      "`3-SAT` is easier than `2-SAT`"
    ],
    answer: "`2-SAT` (`O(V + E)` via SCC implication graph) and `Eulerian Cycle` (check even degrees in `O(V + E)`) lie in `P`, whereas `3-SAT` and `Hamiltonian Cycle` are `NP-Complete`!",
    explanation: "Tiny shifts in problem rules (`visit every edge once` vs `visit every vertex once`) completely alter algorithmic tractability!"
  },
  {
    id: 7,
    question: "Similarly, compare `Shortest Simple Path` vs `Longest Simple Path` in a weighted graph:",
    options: [
      "Shortest Path (positive weights via Dijkstra / no negative cycles via Bellman-Ford) is in `P`, whereas Longest Simple Path generalizes Hamiltonian Path and is `NP-Hard`!",
      "Both are in `P` via Dijkstra with `-weight`",
      "Both are NP-Hard",
      "Shortest Path is NP-Complete"
    ],
    answer: "Shortest Path (positive weights via Dijkstra / no negative cycles via Bellman-Ford) is in `P`, whereas Longest Simple Path generalizes Hamiltonian Path and is `NP-Hard`!",
    explanation: "Negating edge weights creates negative cycles, defeating Dijkstra/Bellman-Ford on general graphs (Longest Path is polynomial ONLY on DAGs!)."
  },
  {
    id: 8,
    question: "Why does `0/1 Knapsack DP` running in `O(n * W)` time NOT prove `P = NP`?",
    options: [
      "Because `W` is a numeric magnitude whose input length is `b = log2(W)` bits! `O(n * W) = O(n * 2^b)` is exponential in bit length (**Pseudo-Polynomial**), failing when `W = 10^18`!",
      "Because DP uses arrays",
      "Because 0/1 Knapsack is in `P`",
      "Because `n * W` is `O(n^3)`"
    ],
    answer: "Because `W` is a numeric magnitude whose input length is `b = log2(W)` bits! `O(n * W) = O(n * 2^b)` is exponential in bit length (**Pseudo-Polynomial**), failing when `W = 10^18`!",
    explanation: "Problems solvable in pseudo-polynomial time are called *weakly NP-Complete*; problems like 3-SAT or TSP that remain hard even with tiny numbers (`unary`) are *strongly NP-Complete*!"
  },
  {
    id: 9,
    question: "What is a `Weakly NP-Complete` vs `Strongly NP-Complete` problem?",
    options: [
      "Weakly NPC admits a Pseudo-Polynomial DP (like `Subset Sum`, `0/1 Knapsack`), whereas Strongly NPC remains NP-Complete even when all input integers are small (`<= N^c`, like `TSP`, `3-Partition`, `Vertex Cover`)",
      "Strongly NPC runs in `O(N)`",
      "Weakly NPC means solvable in `O(1)`",
      "Both are identical"
    ],
    answer: "Weakly NPC admits a Pseudo-Polynomial DP (like `Subset Sum`, `0/1 Knapsack`), whereas Strongly NPC remains NP-Complete even when all input integers are small (`<= N^c`, like `TSP`, `3-Partition`, `Vertex Cover`)",
    explanation: "Knowing whether a problem is weakly or strongly NPC tells you right away whether DP over values can solve small-weight cases!"
  },
  {
    id: 10,
    question: "How is `co-NP` defined, and which classic problem exemplifies `co-NP-Complete`?",
    options: [
      "`co-NP` contains decision problems whose **NO** instances have short polynomial proofs (e.g. `UNSAT` / `TAUTOLOGY`: a single counterexample assignment proves a formula is NOT a tautology!)",
      "`co-NP` means Constant Time",
      "`co-NP` is strictly faster than `P`",
      "`co-NP` contains only sorting problems"
    ],
    answer: "`co-NP` contains decision problems whose **NO** instances have short polynomial proofs (e.g. `UNSAT` / `TAUTOLOGY`: a single counterexample assignment proves a formula is NOT a tautology!)",
    explanation: "Notice `P <= (NP intersect co-NP)`; whether `NP == co-NP` remains open alongside `P == NP`."
  },
  {
    id: 11,
    question: "What happens immediately if ANY researcher discovers an `O(N^100)` deterministic algorithm for `3-SAT`?",
    options: [
      "EVERY single problem in `NP` (TSP, Vertex Cover, Clique, Knapsack, Factoring...) automatically collapses into `P` -> proving `P = NP`!",
      "Only 3-SAT becomes polynomial",
      "`P` becomes empty",
      "Nothing changes for TSP"
    ],
    answer: "EVERY single problem in `NP` (TSP, Vertex Cover, Clique, Knapsack, Factoring...) automatically collapses into `P` -> proving `P = NP`!",
    explanation: "Because polynomial reductions compose cleanly, a polynomial solver for ANY NP-Complete problem solves ALL of NP in polynomial time!"
  },
  {
    id: 12,
    question: "To prove a brand-new problem `Y` is `NP-Hard`, in which DIRECTION must your polynomial reduction go?",
    options: [
      "Reduce a KNOWN NP-Hard/NP-Complete problem `A` TO your new problem `Y` (`A <=_p Y`) — proving `Y` is at least as hard as `A`!",
      "Reduce your new problem `Y` TO 3-SAT (`Y <=_p 3-SAT`) — (that only proves `Y` is in NP, NOT NP-Hard!)",
      "Run brute force on `Y`",
      "Prove `Y` takes `O(N^2)`"
    ],
    answer: "Reduce a KNOWN NP-Hard/NP-Complete problem `A` TO your new problem `Y` (`A <=_p Y`) — proving `Y` is at least as hard as `A`!",
    explanation: "Reversing the reduction direction is a classic exam mistake: `A <=_p Y` means if you could solve `Y`, you could solve `A`, so `Y` must be >= as hard as `A`."
  },
  {
    id: 13,
    question: "What complexity class is `PSPACE` (Polynomial Space), and how does it relate to `P`, `NP`, and `EXP`?",
    options: [
      "Problems solvable using polynomial memory `O(N^k)` (allowing exponential time!), satisfying `P <= NP <= PSPACE <= EXPTIME`",
      "`PSPACE` is smaller than `P`",
      "`PSPACE` equals `O(1)` space",
      "`EXP <= PSPACE`"
    ],
    answer: "Problems solvable using polynomial memory `O(N^k)` (allowing exponential time!), satisfying `P <= NP <= PSPACE <= EXPTIME`",
    explanation: "Game-tree search (`TQBF` / Quantified Boolean Formulas, generalized Chess/Go move analysis) reuses DFS call-stack space `O(N)` while exploring `O(2^N)` game states -> `PSPACE-Complete`."
  },
  {
    id: 14,
    question: "What does **FPT (Fixed-Parameter Tractable)** complexity `O(f(k) * N^c)` mean for Parameterized Algorithms?",
    options: [
      "Exponential blowup is quarantined strictly inside a small parameter `k` (`O(2^k * N)`), leaving runtime LINEAR/POLYNOMIAL in the giant main input `N` (e.g. `Vertex Cover` of size `k <= 15` on `N = 100,000` vertices)!",
      "Both `k` and `N` sit inside `2^(k*N)`",
      "Time is always `O(1)`",
      "It requires `P = NP`"
    ],
    answer: "Exponential blowup is quarantined strictly inside a small parameter `k` (`O(2^k * N)`), leaving runtime LINEAR/POLYNOMIAL in the giant main input `N` (e.g. `Vertex Cover` of size `k <= 15` on `N = 100,000` vertices)!",
    explanation: "Real-world graphs often have small treewidth or solution bound `k`, letting FPT solvers crack NP-Hard instances rapidly."
  },
  {
    id: 15,
    question: "Compare `Graph 2-Coloring` vs `Graph 3-Coloring`:",
    options: [
      "`2-Coloring` (Bipartite check) runs cleanly in `O(V + E)` (`P`), whereas `3-Coloring` is `NP-Complete`!",
      "Both are `O(V + E)`",
      "Both are NP-Complete",
      "`3-Coloring` is in `P` via BFS"
    ],
    answer: "`2-Coloring` (Bipartite check) runs cleanly in `O(V + E)` (`P`), whereas `3-Coloring` is `NP-Complete`!",
    explanation: "Register allocation in compilers models interference graphs with `k >= 3` registers (`k`-coloring = NP-Complete, solved heuristically!)."
  },
  {
    id: 16,
    question: "Compare `Fractional Knapsack` vs `0/1 Knapsack`:",
    options: [
      "`Fractional Knapsack` is solved greedily by sorting value/weight in `O(N log N)` (`P`), whereas `0/1 Knapsack` (whole items only) is `NP-Hard` (DP `O(n*W)` pseudo-polynomial)!",
      "Both are greedy `O(N log N)`",
      "Both are `O(2^N)`",
      "`0/1 Knapsack` is `O(N)` greedy"
    ],
    answer: "`Fractional Knapsack` is solved greedily by sorting value/weight in `O(N log N)` (`P`), whereas `0/1 Knapsack` (whole items only) is `NP-Hard` (DP `O(n*W)` pseudo-polynomial)!",
    explanation: "Allowing items to be cut removes combinatorics (`P`); requiring atomic 0/1 decisions creates `NP-Hard` packing constraints."
  },
  {
    id: 17,
    question: "What is an `Approximation Algorithm` (e.g. `2-Approximation for Metric TSP` or `Vertex Cover`) when confronting an NP-Complete problem?",
    options: [
      "A polynomial-time `P` algorithm guaranteed to return a valid solution within a proven constant factor (e.g., `<= 2x` optimal cost) for every instance!",
      "An exponential algorithm returning random guesses",
      "A heuristic with no worst-case bound",
      "An algorithm requiring `O(N!)`"
    ],
    answer: "A polynomial-time `P` algorithm guaranteed to return a valid solution within a proven constant factor (e.g., `<= 2x` optimal cost) for every instance!",
    explanation: "For Metric TSP (triangle inequality), building an MST + preorder shortcut yields a valid tour `<= 2 * OPT` in `O(V^2)` polynomial time (and Christofides gets `1.5 * OPT`)!"
  },
  {
    id: 18,
    question: "Where does `Integer Factorization` (breaking RSA keys, given N find prime factors) currently sit in Complexity Theory?",
    options: [
      "Inside `NP intersect co-NP` (easy to verify factors by multiplying, and NO factors is also easy via AKS primality), NOT known to be in `P` classically and NOT believed NP-Complete (though inside `BQP` polynomial via Shor's Quantum Algorithm!)",
      "Proven NP-Complete",
      "Already solved in `O(sqrt(N))` = Polynomial `P` (`sqrt(N)` IS exponential in `log N` bits!)",
      "Undecidable"
    ],
    answer: "Inside `NP intersect co-NP` (easy to verify factors by multiplying, and NO factors is also easy via AKS primality), NOT known to be in `P` classically and NOT believed NP-Complete (though inside `BQP` polynomial via Shor's Quantum Algorithm!)",
    explanation: "Subtle trap: trial division `O(sqrt(N))` is `O(2^(b/2))` exponential in input bits `b = log2 N` — NOT polynomial `P`!"
  },
  {
    id: 19,
    question: "Wait — IS `Primality Testing` ('Is N prime?') in `P` or only Pseudo-Polynomial?",
    options: [
      "True Polynomial `P`! (Since 2002, the deterministic AKS Primality Test runs in `O((log N)^6)` polynomial in the BIT LENGTH of `N`, and Miller-Rabin runs in `O(k (log N)^3)` `BPP`!)",
      "Only Pseudo-Polynomial `O(sqrt N)`",
      "NP-Complete",
      "Undecidable"
    ],
    answer: "True Polynomial `P`! (Since 2002, the deterministic AKS Primality Test runs in `O((log N)^6)` polynomial in the BIT LENGTH of `N`, and Miller-Rabin runs in `O(k (log N)^3)` `BPP`!)",
    explanation: "Trial division is exponential in bit-length (`2^(b/2)`), whereas Miller-Rabin & AKS depend strictly polynomially on digit count `log2(N)`!"
  },
  {
    id: 20,
    question: "What does `BPP` (Bounded-Error Probabilistic Polynomial) capture?",
    options: [
      "Randomized algorithms running in polynomial time that answer correctly with probability >= `2/3` on every input (boosted to `1 - 2^(-100)` via repeated runs, like Miller-Rabin or Freivalds matrix check!)",
      "Algorithms that run only on quantum computers",
      "Algorithms with `O(N!)` runtime",
      "Undecidable problems"
    ],
    answer: "Randomized algorithms running in polynomial time that answer correctly with probability >= `2/3` on every input (boosted to `1 - 2^(-100)` via repeated runs, like Miller-Rabin or Freivalds matrix check!)",
    explanation: "Coin flips turn difficult deterministic checks (`O(N^3)` matrix verify -> `O(N^2)` Freivalds) fast with negligible error."
  },
  {
    id: 21,
    question: "Why is `CLIQUES` in `NP` yet `NO-CLIQUE` ('prove no k-clique exists') is in `co-NP`?",
    options: [
      "Proving YES only requires showing ONE valid `k`-clique certificate (`O(k^2)` check), whereas disproving ALL `k`-subsets has no obvious short witness in general",
      "Cliques are in `P`",
      "Both have `O(1)` witnesses",
      "Co-NP handles only arithmetic"
    ],
    answer: "Proving YES only requires showing ONE valid `k`-clique certificate (`O(k^2)` check), whereas disproving ALL `k`-subsets has no obvious short witness in general",
    explanation: "Asymmetric 'existential (there exists)' vs 'universal (for all)' quantifiers define `NP` vs `co-NP`."
  },
  {
    id: 22,
    question: "If `P != NP` (as overwhelmingly conjectured), what do we know about ALL NP-Complete problems?",
    options: [
      "NO NP-Complete problem can have ANY deterministic polynomial-time `O(N^k)` exact worst-case algorithm!",
      "Only 3-SAT lacks a polynomial algorithm",
      "Subset Sum becomes `O(N log N)`",
      "Quantum computers run TSP in `O(N)`"
    ],
    answer: "NO NP-Complete problem can have ANY deterministic polynomial-time `O(N^k)` exact worst-case algorithm!",
    explanation: "Even Quantum `BQP` is NOT believed to solve NP-Complete problems in polynomial time (only quadratic Grover speedup `O(sqrt(2^n)) = O(1.414^n)`!)."
  },
  {
    id: 23,
    question: "How can we tell an `O(N)` greedy algorithm fails for `Vertex Cover`, and how does a simple `2-Approximation` work in `O(V + E)`?",
    options: [
      "Picking ANY remaining uncovered edge `(u, v)` and adding BOTH endpoints `{u, v}` into the cover (removing their edges) runs in `O(V + E)` and is guaranteed `<= 2 * OPT`!",
      "Sort vertices by highest degree — wait: highest degree alone can fail arbitrarily badly (`O(log V)` approximation ratio)!",
      "Check all `2^V` subsets",
      "Vertex Cover is in `P`"
    ],
    answer: "Picking ANY remaining uncovered edge `(u, v)` and adding BOTH endpoints `{u, v}` into the cover (removing their edges) runs in `O(V + E)` and is guaranteed `<= 2 * OPT`!",
    explanation: "Every chosen edge `{u, v}` shares no vertices with earlier chosen edges (a maximal matching!), so `OPT` must pick >= 1 endpoint per chosen edge."
  },
  {
    id: 24,
    question: "What makes **Minimum Spanning Tree (MST)** (`P`: `O(E log V)`) dramatically easier than **Traveling Salesperson Tour (TSP)** (`NP-Hard`) even though both connect all vertices minimally?",
    options: [
      "MST allows arbitrary vertex branching degrees (matroid greedy property holds!), whereas TSP forces a strict degree-2 single cycle (`Hamiltonian`), destroying local greedy safety!",
      "TSP has fewer edges",
      "MST takes `O(V!)`",
      "They are the same problem"
    ],
    answer: "MST allows arbitrary vertex branching degrees (matroid greedy property holds!), whereas TSP forces a strict degree-2 single cycle (`Hamiltonian`), destroying local greedy safety!",
    explanation: "Adding a simple structural degree constraint (`<= 2`) turns a classic `P` problem into `NP-Hard`!"
  },
  {
    id: 25,
    question: "Which class represents `EXPTIME` (`O(2^(N^k))`), and is `P` PROVEN strictly smaller than `EXPTIME` (`P != EXPTIME`)?",
    options: [
      "YES — by the **Time Hierarchy Theorem**, `P` is strictly contained inside `EXPTIME` (`P != EXPTIME` IS 100% mathematically proven, unlike `P != NP`!)",
      "No — `P = EXPTIME` is still open",
      "`EXPTIME` is smaller than `P`",
      "`EXPTIME` only solves `O(N)` problems"
    ],
    answer: "YES — by the **Time Hierarchy Theorem**, `P` is strictly contained inside `EXPTIME` (`P != EXPTIME` IS 100% mathematically proven, unlike `P != NP`!)",
    explanation: "Since `P <= NP <= PSPACE <= EXPTIME` and `P != EXPTIME`, AT LEAST ONE inclusion in that chain is strict — we just haven't proven which yet!"
  },
  {
    id: 26,
    question: "Why is **Linear Programming (LP)** with real variables in `P`, whereas **Integer Linear Programming (ILP)** (`x_i in {0, 1}`) is `NP-Complete`?",
    options: [
      "Continuous LP has a smooth convex simplex/interior-point polynomial solution (`O(n^3.5)`), whereas restricting variables to integers `{0, 1}` encodes 3-SAT & Knapsack directly!",
      "ILP is faster than LP",
      "Both are `O(N)`",
      "LP is undecidable"
    ],
    answer: "Continuous LP has a smooth convex simplex/interior-point polynomial solution (`O(n^3.5)`), whereas restricting variables to integers `{0, 1}` encodes 3-SAT & Knapsack directly!",
    explanation: "LP Relaxation solves the continuous version in `P` to get tight bounds inside industrial Branch-and-Bound ILP solvers."
  },
  {
    id: 27,
    question: "In practical engineering, what should you do when you recognize a client requirement (like optimal vehicle routing or shift rostering) is `NP-Complete`?",
    options: [
      "Avoid promising a fast exact `O(N^2)` solution for huge `N`; instead apply SAT/ILP solvers, FPT/Bitmask DP for small `N`, or proven Approximation / Local Search heuristics",
      "Spend weeks searching for an exact `O(N)` loop",
      "Use `qsort` to solve TSP",
      "Add more nested `for` loops"
    ],
    answer: "Avoid promising a fast exact `O(N^2)` solution for huge `N`; instead apply SAT/ILP solvers, FPT/Bitmask DP for small `N`, or proven Approximation / Local Search heuristics",
    explanation: "Spotting NP-Completeness early saves months of chasing non-existent polynomial exact algorithms!"
  },
  {
    id: 28,
    question: "What is `L` (Logspace) and `NL` (Nondeterministic Logspace) relative to `P`?",
    options: [
      "`L <= NL <= P`: `L` uses `O(log N)` read-write work memory (like basic arithmetic or undirected connectivity via Reingold's theorem); `NL` solves directed reachability (`st-connectivity`)",
      "`P <= L`",
      "`L = EXPTIME`",
      "`NL` uses `O(2^N)` memory"
    ],
    answer: "`L <= NL <= P`: `L` uses `O(log N)` read-write work memory (like basic arithmetic or undirected connectivity via Reingold's theorem); `NL` solves directed reachability (`st-connectivity`)",
    explanation: "Fine-grained space complexity classes below `P` classify ultra-memory-frugal algorithms."
  },
  {
    id: 29,
    question: "What does **PTAS (Polynomial-Time Approximation Scheme)** mean?",
    options: [
      "An algorithm taking any accuracy `epsilon > 0` and returning a `(1 + epsilon)`-approximate answer in polynomial time in `N` (e.g., `O(N / epsilon)` or `O(N^(1/epsilon))` — like `0/1 Knapsack` FPTAS!)",
      "A brute-force exponential search",
      "An algorithm that only works for `N = 10`",
      "Exact solver proving `P = NP`"
    ],
    answer: "An algorithm taking any accuracy `epsilon > 0` and returning a `(1 + epsilon)`-approximate answer in polynomial time in `N` (e.g., `O(N / epsilon)` or `O(N^(1/epsilon))` — like `0/1 Knapsack` FPTAS!)",
    explanation: "Scaling item values by `(epsilon * V_max / N)` converts pseudo-polynomial Knapsack DP into a `O(N^2 / epsilon)` FPTAS — arbitrarily close to optimal in polynomial time!"
  },
  {
    id: 30,
    question: "Which summary accurately organizes the Theoretical Complexity Classes?",
    options: [
      "`P` (fast solvable) `<=` `NP` (fast verifiable) `<=` `PSPACE` (poly memory) `<=` `EXP`; `NPC = NP intersect NP-Hard` (hardest in NP); Pseudo-Polynomial depends on numeric value `W` instead of bit-length `log W`",
      "`NP` means Non-Polynomial; `P = NP` is proven",
      "`NP-Hard` means strictly inside `P`",
      "Pseudo-Polynomial proves `P = NP`"
    ],
    answer: "`P` (fast solvable) `<=` `NP` (fast verifiable) `<=` `PSPACE` (poly memory) `<=` `EXP`; `NPC = NP intersect NP-Hard` (hardest in NP); Pseudo-Polynomial depends on numeric value `W` instead of bit-length `log W`",
    explanation: "This structural map classifies every computational problem from sorting to cryptography and logistics."
  }
];

export default questions;
