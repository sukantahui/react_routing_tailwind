const questions = [
  {
    id: 1,
    question: "Which formal condition proves f(n) = O(g(n))?",
    options: [
      "There exist constants c > 0 and n0 >= 1 such that 0 <= f(n) <= c * g(n) for all n >= n0",
      "f(n) < g(n) for all n >= 0 without constants",
      "f(n) >= c * g(n) for all n >= n0",
      "lim(n->inf) f(n)/g(n) = infinity"
    ],
    answer: "There exist constants c > 0 and n0 >= 1 such that 0 <= f(n) <= c * g(n) for all n >= n0",
    explanation: "Big-O captures an asymptotic upper bound up to a constant multiple c once n passes a threshold n0."
  },
  {
    id: 2,
    question: "What does Big-Omega f(n) = Omega(g(n)) represent mathematically?",
    options: [
      "Asymptotic lower bound: there exist c > 0 and n0 >= 1 such that 0 <= c * g(n) <= f(n) for all n >= n0",
      "Asymptotic upper bound",
      "Strict exponential blowup",
      "Best-case running time only"
    ],
    answer: "Asymptotic lower bound: there exist c > 0 and n0 >= 1 such that 0 <= c * g(n) <= f(n) for all n >= n0",
    explanation: "Big-Omega states that f(n) grows AT LEAST as fast as a positive constant times g(n) for large n."
  },
  {
    id: 3,
    question: "When is f(n) = Theta(g(n)) strictly true?",
    options: [
      "Both f(n) = O(g(n)) AND f(n) = Omega(g(n)) hold simultaneously (sandwich inequality c1*g(n) <= f(n) <= c2*g(n))",
      "Only f(n) = O(g(n)) holds",
      "f(n) equals g(n) identically for n = 1",
      "lim(n->inf) f(n)/g(n) = 0"
    ],
    answer: "Both f(n) = O(g(n)) AND f(n) = Omega(g(n)) hold simultaneously (sandwich inequality c1*g(n) <= f(n) <= c2*g(n))",
    explanation: "Big-Theta characterizes an exact tight order of growth bounded both above and below by constant multiples of g(n)."
  },
  {
    id: 4,
    question: "If lim(n->inf) f(n) / g(n) = 0, which notation holds while Theta(g(n)) does NOT?",
    options: [
      "f(n) = o(g(n)) (Little-o: strictly slower growth) AND f(n) = O(g(n))",
      "f(n) = omega(g(n)) (Little-omega)",
      "f(n) = Omega(g(n))",
      "f(n) = Theta(g(n))"
    ],
    answer: "f(n) = o(g(n)) (Little-o: strictly slower growth) AND f(n) = O(g(n))",
    explanation: "Little-o requires f(n) to become negligible relative to g(n) as n -> infinity (analogous to `<` rather than `<=`)."
  },
  {
    id: 5,
    question: "Is the mathematical statement `5n + 100 = O(n^2)` TRUE or FALSE?",
    options: [
      "TRUE — because 5n + 100 <= 1 * n^2 for all n >= 12 (Big-O is an upper bound, not necessarily tight!)",
      "FALSE — linear functions can never be O(n^2)",
      "FALSE — because it is not Theta(n^2)",
      "Only true if n <= 10"
    ],
    answer: "TRUE — because 5n + 100 <= 1 * n^2 for all n >= 12 (Big-O is an upper bound, not necessarily tight!)",
    explanation: "Just as `5 <= 100` is true mathematically even though `5 != 100`, `O(n^2)` is a valid (loose) upper bound for `5n + 100`."
  },
  {
    id: 6,
    question: "Is `5n + 100 = o(n^2)` (Little-o) TRUE or FALSE?",
    options: [
      "TRUE — because lim(n->inf) (5n + 100) / n^2 = 0",
      "FALSE — because 5n = Theta(n)",
      "FALSE — Little-o only allows constants",
      "Undefined"
    ],
    answer: "TRUE — because lim(n->inf) (5n + 100) / n^2 = 0",
    explanation: "Little-o captures strictly smaller asymptotic order (`<`). Dividing by n^2 sends 5/n + 100/n^2 to 0."
  },
  {
    id: 7,
    question: "Is `5n^2 + 100 = o(n^2)` (Little-o) TRUE or FALSE?",
    options: [
      "FALSE — because lim(n->inf) (5n^2 + 100) / n^2 = 5 != 0 (it is Theta(n^2), NOT strictly smaller!)",
      "TRUE — because both have degree 2",
      "TRUE — if we pick c = 10",
      "Undefined"
    ],
    answer: "FALSE — because lim(n->inf) (5n^2 + 100) / n^2 = 5 != 0 (it is Theta(n^2), NOT strictly smaller!)",
    explanation: "Little-o requires the ratio limit to be 0 for EVERY c > 0, so a quadratic polynomial can NEVER be o(n^2)."
  },
  {
    id: 8,
    question: "Using the analogy with real numbers (<=, >=, ==, <, >), which pairing maps ALL 5 asymptotic notations accurately?",
    options: [
      "O (~ <=), Omega (~ >=), Theta (~ ==), o (~ <), omega (~ >)",
      "O (~ ==), Omega (~ <), Theta (~ <=), o (~ >), omega (~ >=)",
      "O (~ >), Omega (~ <), Theta (~ ==), o (~ >=), omega (~ <=)",
      "All five mean `==`"
    ],
    answer: "O (~ <=), Omega (~ >=), Theta (~ ==), o (~ <), omega (~ >)",
    explanation: "Big notations (O, Omega, Theta) include equality in growth rate, while Little notations (o, omega) denote strict inequality."
  },
  {
    id: 9,
    question: "What does it mean when a theorem states comparison sorting has a lower bound of `Omega(N log N)`?",
    options: [
      "NO comparison-based sorting algorithm can ever guarantee better than c * N log N comparisons in the worst case",
      "Every sorting algorithm takes at least N log N on already-sorted input",
      "Counting Sort also must take Omega(N log N)",
      "Sorting takes at most N log N space"
    ],
    answer: "NO comparison-based sorting algorithm can ever guarantee better than c * N log N comparisons in the worst case",
    explanation: "There are N! permutations requiring a binary comparison decision tree of height >= log2(N!) = Theta(N log N)."
  },
  {
    id: 10,
    question: "For `f(n) = 3n^2 + 5n + 10`, what minimum `n0` works if we prove `f(n) <= 4n^2` (`c = 4`)?",
    options: [
      "n0 = 7 (since at n=6: 4*36=144 < 148; at n=7: 4*49=196 >= 3*49 + 35 + 10 = 192)",
      "n0 = 1 (at n=1, 18 <= 4 is false!)",
      "n0 = 2",
      "No n0 exists"
    ],
    answer: "n0 = 7 (since at n=6: 4*36=144 < 148; at n=7: 4*49=196 >= 3*49 + 35 + 10 = 192)",
    explanation: "Solving 5n + 10 <= n^2 gives n >= 7 as the threshold where c2 = 4 overtakes f(n)."
  },
  {
    id: 11,
    question: "Which limit result implies `f(n) = Theta(g(n))` directly?",
    options: [
      "lim(n->inf) f(n) / g(n) = L where 0 < L < infinity (any positive finite constant)",
      "lim(n->inf) f(n) / g(n) = 0",
      "lim(n->inf) f(n) / g(n) = infinity",
      "lim(n->inf) f(n) - g(n) = 100"
    ],
    answer: "lim(n->inf) f(n) / g(n) = L where 0 < L < infinity (any positive finite constant)",
    explanation: "If the ratio approaches L in (0, inf), for large n we have (L/2)g(n) <= f(n) <= (2L)g(n), establishing both Omega and O."
  },
  {
    id: 12,
    question: "If `f(n) = 100n + sin(n)`, is `f(n) = Theta(n)`?",
    options: [
      "Yes — since -1 <= sin(n) <= 1, 99n <= 100n + sin(n) <= 101n for all n >= 1 (even though ratio limit still equals 100!)",
      "No — oscillating functions have no Theta bound",
      "Yes, Theta(sin n)",
      "Only for n even"
    ],
    answer: "Yes — since -1 <= sin(n) <= 1, 99n <= 100n + sin(n) <= 101n for all n >= 1 (even though ratio limit still equals 100!)",
    explanation: "Bounded oscillations of magnitude O(1) are completely swallowed by the dominant `100n` term."
  },
  {
    id: 13,
    question: "Compare `n^(1.001)` vs `n * (log2 n)^10`. Which grows STRICTLY faster as n -> infinity?",
    options: [
      "n^(1.001) = omega(n * (log2 n)^10) — ANY positive fractional polynomial extra power n^0.001 eventually beats ANY polylogarithmic power!",
      "(log2 n)^10 grows faster than n^0.001",
      "They are Theta of each other",
      "Depends on n < 10^6 only"
    ],
    answer: "n^(1.001) = omega(n * (log2 n)^10) — ANY positive fractional polynomial extra power n^0.001 eventually beats ANY polylogarithmic power!",
    explanation: "Applying L'Hopital's rule repeatedly proves `(log n)^k = o(n^eps)` for every `k > 0, eps > 0`."
  },
  {
    id: 14,
    question: "Which statement is TRUE regarding `2^(n+1)` and `2^(2n)` relative to `O(2^n)`?",
    options: [
      "`2^(n+1) = 2 * 2^n = Theta(2^n)`, whereas `2^(2n) = (2^n)^2 = 4^n = omega(2^n)` (NOT O(2^n)!)",
      "Both are O(2^n)",
      "Neither is O(2^n)",
      "`2^(2n) = O(2^n)` because 2 is a constant"
    ],
    answer: "`2^(n+1) = 2 * 2^n = Theta(2^n)`, whereas `2^(2n) = (2^n)^2 = 4^n = omega(2^n)` (NOT O(2^n)!)",
    explanation: "Multiplying `n` in an exponent squares the base! `2^(2n) / 2^n = 2^n -> infinity`, whereas `2^(n+1) / 2^n = 2`."
  },
  {
    id: 15,
    question: "Are `log2(n)` and `log10(n)` in the same Big-Theta class?",
    options: [
      "Yes — `log2(n) = (1 / log10(2)) * log10(n) ≈ 3.3219 * log10(n)`, so they differ ONLY by a constant factor -> Theta(log n)",
      "No — base 10 is polynomial smaller",
      "Only for powers of 10",
      "`log10(n) = o(log2(n))`"
    ],
    answer: "Yes — `log2(n) = (1 / log10(2)) * log10(n) ≈ 3.3219 * log10(n)`, so they differ ONLY by a constant factor -> Theta(log n)",
    explanation: "Change-of-base proves all constant logarithm bases >= 2 are Theta-equivalent."
  },
  {
    id: 16,
    question: "Compare `n!` and `2^n` as n -> infinity using Stirling's approximation.",
    options: [
      "n! = omega(2^n) (factorial grows strictly faster than 2^n, AND even faster than c^n for ANY fixed constant c)",
      "2^n = omega(n!)",
      "n! = Theta(2^n)",
      "n! = O(2^n)"
    ],
    answer: "n! = omega(2^n) (factorial grows strictly faster than 2^n, AND even faster than c^n for ANY fixed constant c)",
    explanation: "By Stirling: n! ≈ sqrt(2*pi*n) * (n/e)^n, so n! grows faster than any fixed exponential c^n once n > e*c, yet slower than n^n."
  },
  {
    id: 17,
    question: "Does `log(n!) = Theta(n log n)` hold true? (Crucial for comparison sorting lower bounds!)",
    options: [
      "YES — `(n/2) log2(n/2) <= log2(n!) <= n log2(n)`, establishing `log(n!) = Theta(n log n)`",
      "No — `log(n!) = Theta(n)`",
      "No — `log(n!) = Theta(n^2)`",
      "No — `log(n!) = Theta(log n)`"
    ],
    answer: "YES — `(n/2) log2(n/2) <= log2(n!) <= n log2(n)`, establishing `log(n!) = Theta(n log n)`",
    explanation: "Both the upper bound (n terms <= n) and lower bound (top n/2 terms >= n/2) give c * n log n."
  },
  {
    id: 18,
    question: "Can TWO functions `f(n)` and `g(n)` exist such that NEITHER `f(n) = O(g(n))` NOR `g(n) = O(f(n))` holds?",
    options: [
      "Yes — e.g. `f(n) = n` for even n and `n^3` for odd n, compared against `g(n) = n^2` (not totally ordered!)",
      "No — Asymptotic Big-O is a strict total order on all functions",
      "Only if f(n) = 0",
      "Only for recursive algorithms"
    ],
    answer: "Yes — e.g. `f(n) = n` for even n and `n^3` for odd n, compared against `g(n) = n^2` (not totally ordered!)",
    explanation: "Asymptotic dominance is only a partial order (trichotomy fails on oscillating piecewise functions like `n^(2 + sin n)`)."
  },
  {
    id: 19,
    question: "In textbook Big-O rules, why can `f1(n) + f2(n)` where `f1 = O(g1)` and `f2 = O(g2)` be simplified to `O(max(g1(n), g2(n)))`?",
    options: [
      "Because `g1(n) + g2(n) <= 2 * max(g1(n), g2(n))`, and the constant `2` drops out in Big-O!",
      "Because addition disappears inside O()",
      "Because max turns into multiplication",
      "Only when g1 == g2"
    ],
    answer: "Because `g1(n) + g2(n) <= 2 * max(g1(n), g2(n))`, and the constant `2` drops out in Big-O!",
    explanation: "Sequential blocks of code (`O(n^2)` followed by `O(n log n)`) total `O(n^2 + n log n) = O(n^2)`."
  },
  {
    id: 20,
    question: "What happens if a textbook says 'Merge Sort runs in O(N log N)' vs 'Merge Sort runs in Theta(N log N)'?",
    options: [
      "`Theta(N log N)` is stronger and more informative because it proves BOTH an upper bound O(N log N) AND a matching lower bound Omega(N log N)",
      "O(N log N) is stronger than Theta(N log N)",
      "They mean Merge Sort takes O(N) on sorted input",
      "Theta forbids constant factors"
    ],
    answer: "`Theta(N log N)` is stronger and more informative because it proves BOTH an upper bound O(N log N) AND a matching lower bound Omega(N log N)",
    explanation: "Saying an O(1) algorithm is `O(N^2)` is technically valid mathematically, whereas `Theta(1)` pins down its exact growth tier."
  },
  {
    id: 21,
    question: "Evaluate whether `2^(log2 n) = Theta(n)` is true.",
    options: [
      "TRUE — by inverse logarithm identity, `2^(log2 n)` equals `n` identically!",
      "FALSE — it is exponential O(2^n)",
      "FALSE — it is O(log n)",
      "TRUE only for n = 2"
    ],
    answer: "TRUE — by inverse logarithm identity, `2^(log2 n)` equals `n` identically!",
    explanation: "Since `a^(log_a n) = n`, `2^(log2 n) = n`, whereas `n^(log2 2)` is also `n`."
  },
  {
    id: 22,
    question: "Compare `sqrt(n)` and `(log2 n)^5` as n -> infinity.",
    options: [
      "`sqrt(n) = omega((log2 n)^5)` — root polynomial `n^(0.5)` beats ANY constant power of `log n` eventually!",
      "`(log2 n)^5 = omega(sqrt(n))`",
      "They are Theta of each other",
      "`sqrt(n) = o(log n)`"
    ],
    answer: "`sqrt(n) = omega((log2 n)^5)` — root polynomial `n^(0.5)` beats ANY constant power of `log n` eventually!",
    explanation: "At `n = 2^60`, `sqrt(n) = 2^30 ≈ 10^9`, whereas `(log2 n)^5 = 60^5 ≈ 7.7 × 10^8`, and for larger n `sqrt(n)` rockets infinitely ahead."
  },
  {
    id: 23,
    question: "For `f(n) = O(g(n))` and `c = 10^-9`, is a function taking `10^-9 * n^2` ALWAYS faster than `10^6 * n` for ALL n?",
    options: [
      "NO! Asymptotic notation only promises `10^6 * n` wins for n >= n0 (here n >= 10^15); for everyday n < 10^15, tiny constants can make the O(n^2) function faster!",
      "YES — O(n) beats O(n^2) even at n = 2",
      "Big-O checks n = 1 only",
      "Constants affect only space, not time"
    ],
    answer: "NO! Asymptotic notation only promises `10^6 * n` wins for n >= n0 (here n >= 10^15); for everyday n < 10^15, tiny constants can make the O(n^2) function faster!",
    explanation: "That is why algorithms like Insertion Sort (O(n^2), tiny constant) beat Quick/Merge Sort (O(n log n), larger overhead) for n <= 32!"
  },
  {
    id: 24,
    question: "If `f(n) = o(g(n))`, what can we conclude about `f(n)` and `omega(g(n))`?",
    options: [
      "`f(n) = o(g(n))` if and only if `g(n) = omega(f(n))`!",
      "`f(n) = omega(g(n))` too",
      "Both equal Theta",
      "Nothing can be concluded"
    ],
    answer: "`f(n) = o(g(n))` if and only if `g(n) = omega(f(n))`!",
    explanation: "Transpose symmetry: `lim f/g = 0` iff `lim g/f = infinity` (analogous to `a < b` iff `b > a`)."
  },
  {
    id: 25,
    question: "What is the relationship between `O(1)` and `O(f(n))` when `f(n) >= 1` for all n?",
    options: [
      "Every O(1) constant function is inside O(f(n)) whenever `f(n) = Omega(1)`",
      "O(1) is larger than O(log n)",
      "O(1) is unrelated to O(n)",
      "O(1) means exactly 0 operations"
    ],
    answer: "Every O(1) constant function is inside O(f(n)) whenever `f(n) = Omega(1)`",
    explanation: "Constants form the bottom rung of standard growing algorithm complexities."
  },
  {
    id: 26,
    question: "Check `n^2 / log n` vs `n^2`: is `n^2 / log n = Theta(n^2)`?",
    options: [
      "NO — dividing by `log n` makes `lim (n^2 / log n) / n^2 = lim 1 / log n = 0`, so `n^2 / log n = o(n^2)` (strictly faster than n^2)!",
      "YES — logarithms always vanish in Big-O",
      "YES — because n^2 dominates",
      "No, it equals Theta(n)"
    ],
    answer: "NO — dividing by `log n` makes `lim (n^2 / log n) / n^2 = lim 1 / log n = 0`, so `n^2 / log n = o(n^2)` (strictly faster than n^2)!",
    explanation: "Lower-order ADDITIVE terms (`+ log n`) drop away; MULTIPLICATIVE/DIVISIVE non-constant factors (`* log n` or `/ log n`) DO NOT disappear!"
  },
  {
    id: 27,
    question: "Which rule applies when an `O(n)` statement is INSIDE a loop running `log n` times?",
    options: [
      "Product Rule: `O(log n) * O(n) = O(n log n)` (multiply outer iterations by inner cost)",
      "Sum Rule: `max(n, log n) = O(n)`",
      "Power Rule: `O(n^2)`",
      "Constant Rule: `O(1)`"
    ],
    answer: "Product Rule: `O(log n) * O(n) = O(n log n)` (multiply outer iterations by inner cost)",
    explanation: "Sequential blocks ADD (take max); nested iterations MULTIPLY."
  },
  {
    id: 28,
    question: "Evaluate `sum_{i=1}^{n} (1 / i)` (the n-th Harmonic number H_n) asymptotically.",
    options: [
      "H_n = Theta(ln n) = Theta(log n)",
      "H_n = Theta(1)",
      "H_n = Theta(n)",
      "H_n = Theta(n log n)"
    ],
    answer: "H_n = Theta(ln n) = Theta(log n)",
    explanation: "Integral approximation shows `ln(n + 1) <= 1 + 1/2 + ... + 1/n <= 1 + ln(n)`. Thus inner loops of step `n/i` sum to `O(n log n)`!"
  },
  {
    id: 29,
    question: "Which common textbook phrase is slightly sloppy yet universally used in job interviews: 'The worst-case complexity of Merge Sort is O(N log N)'?",
    options: [
      "Technically its tight bound is Theta(N log N), and since Theta(N log N) implies O(N log N), stating O(N log N) is mathematically true (just weaker than Theta)",
      "It is mathematically false because Merge Sort is Theta",
      "It violates n0 >= 1",
      "Merge Sort is O(N^2)"
    ],
    answer: "Technically its tight bound is Theta(N log N), and since Theta(N log N) implies O(N log N), stating O(N log N) is mathematically true (just weaker than Theta)",
    explanation: "In industry people casually say 'O(...)' meaning 'tightest Big-O / Theta', whereas theory exams expect precision between O, Omega, and Theta."
  },
  {
    id: 30,
    question: "If `f(n) = Theta(g(n))` and `g(n) = Theta(h(n))`, what holds by transitivity?",
    options: [
      "`f(n) = Theta(h(n))` — and the same transitivity holds for O, Omega, o, and omega!",
      "Nothing holds unless c = 1",
      "Only `f(n) = O(h(n))`",
      "`f(n) = o(h(n))`"
    ],
    answer: "`f(n) = Theta(h(n))` — and the same transitivity holds for O, Omega, o, and omega!",
    explanation: "If `c1*g <= f <= c2*g` and `d1*h <= g <= d2*h`, then `(c1*d1)*h <= f <= (c2*d2)*h`."
  }
];

export default questions;
