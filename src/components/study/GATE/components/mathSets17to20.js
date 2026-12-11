// GATE CSE Engineering Mathematics Question Sets: Sets 17 to 20 (20 GATE Qs per set = 80 Qs)

export const MATH_SETS_17_TO_20 = [
  // =========================================================================
  // SET 17: Random Variables, Expectation, Variance & Discrete Distributions
  // =========================================================================
  {
    setIndex: 16,
    title: "Set 17: Random Variables, Expectation, Variance & Discrete Distributions",
    subtitle: "Covers PMF/CDF properties, E[X] and Var(X), linearity of expectation, indicator RVs, Bernoulli, Binomial, Geometric & Poisson distributions, plus Markov/Chebyshev.",
    checklist: [
      "E[X + Y] = E[X] + E[Y] ALWAYS (even when dependent!); Var(aX + b) = a^2 * Var(X)",
      "Binomial(n, p): E = np, Var = np(1-p); Geometric(p): E = 1/p, Var = (1-p)/p^2",
      "Poisson(lambda): P(X=k) = e^(-lambda) lambda^k / k!, E = Var = lambda",
    ],
    traps: [
      "`E[X^2] != (E[X])^2` unless `Var(X) = 0`! In fact `E[X^2] = Var(X) + (E[X])^2`, and `E[aX + b] = a*E[X] + b` while `Var(aX + b) = a^2*Var(X)` (additive shift `+b` has zero effect on variance!).",
      "Sum of two independent Poisson variables `X ~ Pois(lambda_1)` and `Y ~ Pois(lambda_2)` is ALSO Poisson: `Pois(lambda_1 + lambda_2)`, whereas `P(X = k | X + Y = n)` follows `Binomial(n, lambda_1 / (lambda_1 + lambda_2))`!",
    ],
    questions: [
      {
        id: "math-s17-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Variance From Second Moment",
        syllabusTopic: "E[X^2] and Affine Scaling",
        question: "A random variable `X` has mean `E[X] = 3` and variance `Var(X) = 4`. Compute `E[(2*X - 1)^2]`.",
        answer: 41,
        explanation: "Let `Y = 2X - 1`. Then `E[Y] = 2(3) - 1 = 5`, and `Var(Y) = 2^2 * Var(X) = 4 * 4 = 16`. Hence `E[Y^2] = Var(Y) + (E[Y])^2 = 16 + 25 = 41`."
      },
      {
        id: "math-s17-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Linearity of Expectation — Derangement Fixed Points",
        syllabusTopic: "Indicator Random Variables",
        question: "In a uniformly random permutation of `{1, 2, ..., 100}`, let `X` denote the number of **fixed points** (`indices i where pi(i) = i`). What is `E[X]`?",
        answer: 1,
        explanation: "Let `I_i = 1` if `pi(i) = i`, else `0`. Each `P(I_i = 1) = 1 / 100`. Even though indicators are dependent, linearity of expectation gives `E[X] = sum_{i=1}^{100} E[I_i] = 100 * (1 / 100) = 1`."
      },
      {
        id: "math-s17-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Poisson Parameter Recovery",
        syllabusTopic: "Poisson Distribution Identity",
        question: "A Poisson random variable `X ~ Poisson(lambda)` (`lambda > 0`) satisfies `P(X = 1) = P(X = 2)`. What is `Var(X)`?",
        options: [
          "`1`",
          "`2`",
          "`4`",
          "`e^2`"
        ],
        answer: 1,
        explanation: "`e^(-lambda) * lambda^1 / 1! = e^(-lambda) * lambda^2 / 2! => lambda = 2`. For a Poisson distribution, `Var(X) = E[X] = lambda = 2`."
      },
      {
        id: "math-s17-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected Value of Roll Until Six",
        syllabusTopic: "Geometric Waiting Time",
        question: "You roll a fair 6-sided die repeatedly until the first `6` appears (inclusive of that roll). Let `N` be the number of rolls needed. What is `Var(N) + E[N]`?",
        answer: 36,
        explanation: "`N ~ Geometric(p = 1/6)`. Thus `E[N] = 1 / (1/6) = 6`, and `Var(N) = (1 - 1/6) / (1/6)^2 = (5/6) / (1/36) = 30`. Sum `Var(N) + E[N] = 30 + 6 = 36`."
      },
      {
        id: "math-s17-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binomial Parameters From Mean & Variance",
        syllabusTopic: "Binomial Mean & Variance Equations",
        question: "For a Binomial random variable `X ~ Binomial(n, p)`, `E[X] = 6` and `Var(X) = 2.4`. What is **`n`** (number of trials)?",
        answer: 10,
        explanation: "`np = 6` and `np(1 - p) = 2.4 => 1 - p = 2.4 / 6 = 0.4 => p = 0.6`. Hence `n = 6 / 0.6 = 10`."
      },
      {
        id: "math-s17-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Discrete CDF & PMF Axioms",
        syllabusTopic: "Properties of Random Variables",
        question: "For any discrete random variable `X` with CDF `F(x) = P(X <= x)`, which properties hold ALWAYS? (Choose ALL that apply)",
        options: [
          "`F(x)` is monotonically non-decreasing (`x_1 < x_2 => F(x_1) <= F(x_2)`)",
          "`lim_{x -> -inf} F(x) = 0` and `lim_{x -> +inf} F(x) = 1`",
          "`F(x)` is right-continuous, with `P(X = a) = F(a) - F(a^-)`",
          "`E[1 / X] = 1 / E[X]` whenever `P(X > 0) = 1`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental axioms of cumulative distribution functions. (D) is false by Jensen's inequality: `E[1/X] >= 1/E[X]` strictly for non-degenerate positive `X`."
      },
      {
        id: "math-s17-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Coupon Collector Expected Time",
        syllabusTopic: "Sum of Geometric Stages",
        question: "Cereal boxes each contain `1` of `3` distinct toys chosen uniformly and independently (`probability 1/3 each`). What is the **exact expected number of boxes** you must buy until you collect **all `3` distinct toys**?",
        answer: 5.5,
        explanation: "The 1st distinct toy takes `1` box (`3/3`), the 2nd distinct toy takes `3/2 = 1.5` expected boxes (`probability 2/3`), and the 3rd takes `3/1 = 3` expected boxes (`probability 1/3`). Total = `1 + 1.5 + 3 = 5.5`."
      },
      {
        id: "math-s17-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Markov Inequality Upper Bound",
        syllabusTopic: "Probability Tail Bounds",
        question: "A non-negative random variable `X >= 0` has mean `E[X] = 12`. Without knowing its variance or distribution, **Markov's inequality** guarantees that `P(X >= 48)` is AT MOST:",
        options: [
          "`1 / 2`",
          "`1 / 4`",
          "`1 / 8`",
          "`1 / 16`"
        ],
        answer: 1,
        explanation: "For non-negative `X`, `P(X >= a) <= E[X] / a = 12 / 48 = 1 / 4`."
      },
      {
        id: "math-s17-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Chebyshev Bound With Variance",
        syllabusTopic: "Chebyshev's Two-Sided Bound",
        question: "A random variable `X` has mean `mu = 50` and standard deviation `sigma = 4`. Using **Chebyshev's inequality**, find the **MINIMUM guaranteed probability** `P(38 < X < 62)` (i.e., `1 - upper_bound_on_outside`), multiplied by `9`: compute `9 * guaranteed_lower_bound`.",
        answer: 8,
        explanation: "`38 < X < 62` means `|X - 50| < 12 = 3 * sigma`. By Chebyshev, `P(|X - mu| >= k * sigma) <= 1 / k^2 = 1 / 9`. Hence `P(38 < X < 62) >= 1 - 1/9 = 8 / 9`. Multiplying by `9` gives `8`."
      },
      {
        id: "math-s17-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Discrete Uniform Distribution Variance",
        syllabusTopic: "Single Fair Die Moments",
        question: "Let `X` be the outcome of rolling a single fair 6-sided die (`{1, 2, 3, 4, 5, 6}`). Compute `12 * Var(X)`.",
        answer: 35,
        explanation: "`E[X] = 3.5 = 7/2`. `E[X^2] = (1 + 4 + 9 + 16 + 25 + 36) / 6 = 91 / 6`. `Var(X) = 91/6 - 49/4 = (182 - 147) / 12 = 35 / 12`. Multiplying by `12` gives `35`."
      },
      {
        id: "math-s17-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Independent Poisson Sum Conditional",
        syllabusTopic: "Poisson Splitting / Conditional Binomial",
        question: "Suppose `X ~ Poisson(3)` and `Y ~ Poisson(5)` are independent. What is the conditional distribution `P(X = k | X + Y = 10)`?",
        options: [
          "`Poisson(3)`",
          "`Binomial(n = 10, p = 3/8)`",
          "`Binomial(n = 10, p = 3/5)`",
          "`Geometric(3/8)`"
        ],
        answer: 1,
        explanation: "Conditioned on `X + Y = n`, each of the `n` arrivals independently came from `X` with probability `lambda_1 / (lambda_1 + lambda_2) = 3 / (3 + 5) = 3 / 8`, forming `Binomial(10, 3/8)`."
      },
      {
        id: "math-s17-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE PMF Normalization & Expectation",
        syllabusTopic: "Discrete Probability Mass Function",
        question: "A discrete random variable `X` takes values `k in {1, 2, 3, 4}` with `P(X = k) = c * k`. What is `10 * E[X]`?",
        answer: 30,
        explanation: "Sum `c*(1 + 2 + 3 + 4) = 10c = 1 => c = 1/10`. Then `E[X] = (1^2 + 2^2 + 3^2 + 4^2) / 10 = (1 + 4 + 9 + 16) / 10 = 30 / 10 = 3`. Hence `10 * E[X] = 30`."
      },
      {
        id: "math-s17-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected Number of Runs / Transitions",
        syllabusTopic: "Linearity With Adjacent Indicators",
        question: "Flip a fair coin `10` times independently. Let `R` be the number of **adjacent pairs of identical consecutive outcomes** (`HH` or `TT` occurring at positions `(i, i+1)` for `1 <= i <= 9`). What is `E[R]`?",
        answer: 4.5,
        explanation: "For each `i in {1..9}`, let `I_i = 1` iff flip `i` equals flip `i + 1`. Clearly `P(I_i = 1) = 1/2 = 0.5`. By linearity of expectation, `E[R] = sum_{i=1}^{9} 0.5 = 4.5`."
      },
      {
        id: "math-s17-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memoryless Discrete Distribution",
        syllabusTopic: "Unique Memoryless Discrete RV",
        question: "Which discrete probability distribution satisfies the **memoryless property** `P(X > m + n | X > m) = P(X > n)` for all positive integers `m, n`?",
        options: [
          "Binomial distribution",
          "Poisson distribution",
          "Geometric distribution",
          "Hypergeometric distribution"
        ],
        answer: 2,
        explanation: "The **Geometric** distribution is the unique memoryless discrete distribution (and **Exponential** is the unique memoryless continuous distribution)."
      },
      {
        id: "math-s17-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Expectation vs Function of Expectation",
        syllabusTopic: "Discrete Max Die Roll",
        question: "Two independent fair `3`-sided dice (`each uniformly in {1, 2, 3}`) are rolled, and `M = max(D_1, D_2)`. Compute **`9 * E[M]`**.",
        answer: 22,
        explanation: "Over `9` equally likely outcomes `(D_1, D_2)`: `M = 1` occurs `1` time (`(1,1)`); `M = 2` occurs `3` times (`(1,2),(2,1),(2,2)`); `M = 3` occurs `5` times. Thus `9 * E[M] = 1*1 + 2*3 + 3*5 = 1 + 6 + 15 = 22`."
      },
      {
        id: "math-s17-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected Value Using Tail Sum Formula",
        syllabusTopic: "E[X] = sum P(X >= k)",
        question: "Suppose `X` takes values in `{1, 2, 3, 4}` with CDF `F(1) = 0.2, F(2) = 0.5, F(3) = 0.8, F(4) = 1.0`. What is `E[X]`?",
        answer: 2.5,
        explanation: "PMF gives `P(X=1)=0.2, P(X=2)=0.3, P(X=3)=0.3, P(X=4)=0.2`. `E[X] = 1(0.2) + 2(0.3) + 3(0.3) + 4(0.2) = 0.2 + 0.6 + 0.9 + 0.8 = 2.5` (or by tail sum `sum_{k=1}^4 P(X >= k) = 1 + 0.8 + 0.5 + 0.2 = 2.5`)."
      },
      {
        id: "math-s17-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Moment Generating Function (MGF)",
        syllabusTopic: "Identifying Distribution from MGF",
        question: "A discrete random variable `X` has Moment Generating Function `M_X(t) = E[e^(tX)] = (0.3 + 0.7 * e^t)^12`. What are the mean `E[X]` and variance `Var(X)`?",
        options: [
          "`E[X] = 8.4, Var(X) = 2.52`",
          "`E[X] = 3.6, Var(X) = 2.52`",
          "`E[X] = 8.4, Var(X) = 8.4`",
          "`E[X] = 12, Var(X) = 0.7`"
        ],
        answer: 0,
        explanation: "`(q + p e^t)^n` is the MGF of `Binomial(n = 12, p = 0.7)`. Hence `E[X] = 12 * 0.7 = 8.4` and `Var(X) = 12 * 0.7 * 0.3 = 2.52`."
      },
      {
        id: "math-s17-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Negative Binomial Expectation",
        syllabusTopic: "Waiting for r-th Success",
        question: "A programmer hits a server until getting **`3`** HTTP 200 responses, where each request independently succeeds with probability `0.25`. What is the **expected total number of requests** needed?",
        answer: 12,
        explanation: "Negative Binomial for `r = 3` successes with `p = 0.25`: sum of `3` independent `Geometric(0.25)` times = `r / p = 3 / 0.25 = 12` requests."
      },
      {
        id: "math-s17-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Jensen's Inequality Convexity",
        syllabusTopic: "E[f(X)] vs f(E[X])",
        question: "If `X` is a non-constant random variable with `E[X] = 4`, which inequality holds STRICTLY?",
        options: [
          "`E[X^2] < 16`",
          "`E[X^2] > 16`",
          "`E[sqrt(X)] > 2` (for `X >= 0`)",
          "`E[2^X] < 16`"
        ],
        answer: 1,
        explanation: "`f(x) = x^2` is strictly convex (`f''(x) = 2 > 0`), so by Jensen's inequality `E[X^2] > (E[X])^2 = 16` (`Var(X) > 0` directly proves it too!)."
      },
      {
        id: "math-s17-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected Value of Independent Product",
        syllabusTopic: "E[XY] = E[X]E[Y] Independence",
        question: "Let `X ~ Binomial(4, 0.5)` and `Y ~ Poisson(3)` be **independent**. Compute `E[(X + 1) * Y]`.",
        answer: 9,
        explanation: "By independence, `E[(X + 1) * Y] = E[X + 1] * E[Y]`. Here `E[X] = 4 * 0.5 = 2 => E[X + 1] = 3`, and `E[Y] = 3`, so product `= 3 * 3 = 9`."
      }
    ]
  },

  // =========================================================================
  // SET 18: Continuous Distributions — Uniform, Exponential & Normal
  // =========================================================================
  {
    setIndex: 17,
    title: "Set 18: Continuous Distributions — Uniform, Exponential & Normal",
    subtitle: "Covers continuous PDF/CDF normalization, Uniform(a,b), memoryless Exponential(lambda), Normal N(mu, sigma^2), Z-score symmetry & sums of Gaussians.",
    checklist: [
      "PDF normalization integral f(x)dx = 1; CDF F(x) = int_{-inf}^x f(t)dt, P(X=c)=0",
      "Uniform[a, b]: mean (a+b)/2, variance (b-a)^2/12",
      "Exponential(lambda): E = 1/lambda, Var = 1/lambda^2, P(X > s+t | X > s) = P(X > t)",
    ],
    traps: [
      "In GATE, `Exponential(lambda)` parameterizes **RATE `lambda`** (`f(x) = lambda * e^(-lambda x)` -> mean `1 / lambda`), NOT mean `lambda` unless explicitly stated `with mean mu`!",
      "If `X ~ N(mu_1, sigma_1^2)` and `Y ~ N(mu_2, sigma_2^2)` are independent, `X - Y` has mean `mu_1 - mu_2` yet variance **`sigma_1^2 + sigma_2^2`** (variances ALWAYS ADD under subtraction!).",
    ],
    questions: [
      {
        id: "math-s18-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE PDF Normalization Constant",
        syllabusTopic: "Continuous Probability Density",
        question: "A continuous random variable `X` has density `f(x) = c * x^2` on `[0, 3]` and `0` elsewhere. Compute **`9 * c`**.",
        answer: 1,
        explanation: "`integral_0^3 c x^2 dx = c * [x^3 / 3]_0^3 = 9c = 1 => c = 1/9`. Thus `9 * c = 1`."
      },
      {
        id: "math-s18-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Uniform Distribution Order Statistics",
        syllabusTopic: "Continuous Uniform Expectation",
        question: "Let `U_1, U_2, U_3` be three i.i.d. `Uniform[0, 1]` random variables, and `M = max(U_1, U_2, U_3)`. What is `E[M]`?",
        answer: 0.75,
        explanation: "`F_M(t) = P(max <= t) = t^3` on `[0, 1]`, giving PDF `f_M(t) = 3t^2`. Hence `E[M] = integral_0^1 t * 3t^2 dt = [3t^4 / 4]_0^1 = 3 / 4 = 0.75` (generally `E[max of n] = n / (n + 1)`)."
      },
      {
        id: "math-s18-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Exponential Memoryless Property",
        syllabusTopic: "Conditional Hazard Rate",
        question: "The lifetime `T` (in hours) of a router follows `Exponential` distribution with mean `100` hours. Given that the router has ALREADY operated continuously for `200` hours without failing, what is the probability it survives at least `100` MORE hours (`P(T > 300 | T > 200)`)?",
        options: [
          "`e^(-3)`",
          "`e^(-1)`",
          "`e^(-2)`",
          "`1 - e^(-1)`"
        ],
        answer: 1,
        explanation: "By the memoryless property of Exponential(`lambda = 1/100`), `P(T > 200 + 100 | T > 200) = P(T > 100) = e^(-100/100) = e^(-1)`."
      },
      {
        id: "math-s18-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Normal Linear Combination Variance",
        syllabusTopic: "Sum and Difference of Independent Normals",
        question: "Let `X ~ N(10, 5)` and `Y ~ N(4, 16)` be independent Normal random variables (`notation N(mean, variance)`). What is the **standard deviation** of `W = 2*X - Y`?",
        answer: 6,
        explanation: "`Var(2X - Y) = 2^2 * Var(X) + (-1)^2 * Var(Y) = 4 * 5 + 1 * 16 = 20 + 16 = 36`. Hence `SD(W) = sqrt(36) = 6`."
      },
      {
        id: "math-s18-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Normal Symmetry Percentile",
        syllabusTopic: "Gaussian CDF Symmetry",
        question: "If `X ~ N(50, sigma^2)` satisfies `P(X <= 62) = 0.84`, what is `P(38 < X < 62)` (exact decimal)?",
        answer: 0.68,
        explanation: "`62 = 50 + 12` has upper tail `P(X > 62) = 1 - 0.84 = 0.16`. By symmetry around `mu = 50`, `38 = 50 - 12` also has lower tail `P(X <= 38) = 0.16`. Thus `P(38 < X < 62) = 1 - 0.16 - 0.16 = 0.68`."
      },
      {
        id: "math-s18-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Continuous RV Facts",
        syllabusTopic: "PDF / CDF / Normal Properties",
        question: "Which statements about continuous random variables are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "`P(X = c) = 0` for every single point `c in R`",
          "The value of a PDF `f(x)` can exceed `1` (provided `f(x) >= 0` and total integral is `1`)",
          "For `X ~ Uniform[a, b]`, median equals mean equals `(a + b) / 2`",
          "`P(a <= X <= b) != P(a < X < b)` whenever `f(x) > 0`"
        ],
        answer: [0, 1, 2],
        explanation: "(A) Singletons have zero probability (`CDF` is continuous). (B) `Uniform[0, 0.5]` has `f(x) = 2 > 1`. (C) Holds by symmetry. (D) is false: endpoints have probability `0`, so `P(a <= X <= b) = P(a < X < b)` for EVERY continuous RV!"
      },
      {
        id: "math-s18-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Median of Exponential Distribution",
        syllabusTopic: "Quantiles / Median Integration",
        question: "A continuous RV `X` has density `f(x) = 2x` on `[0, 1]` and `0` elsewhere. What is the **median `m`** (`F(m) = 0.5`) — compute **`m^2`** (exact decimal)?",
        answer: 0.5,
        explanation: "`F(m) = integral_0^m 2x dx = m^2 = 0.5`. Thus `m^2 = 0.5` (`m = 1/sqrt(2)`)."
      },
      {
        id: "math-s18-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum of Independent Exponentials",
        syllabusTopic: "Competing Exponential Rates",
        question: "Two independent components have failure times `T_1 ~ Exponential(rate = 2)` and `T_2 ~ Exponential(rate = 3)` (per year). What is the **expected time until the FIRST failure** `E[min(T_1, T_2)]` (exact decimal)?",
        answer: 0.2,
        explanation: "The minimum of independent exponentials `min(T_1, T_2)` follows `Exponential(lambda_1 + lambda_2) = Exponential(2 + 3 = 5)`. Its mean is `1 / 5 = 0.2` years."
      },
      {
        id: "math-s18-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Uniform Distribution CDF Interval",
        syllabusTopic: "Uniform Probability Calculation",
        question: "If `X ~ Uniform[-3, 7]`, what is `P(|X - 1| <= 2)`?",
        options: [
          "`0.2`",
          "`0.4`",
          "`0.5`",
          "`0.6`"
        ],
        answer: 1,
        explanation: "`|X - 1| <= 2 <=> -1 <= X <= 3`, an interval of width `4` completely inside `[-3, 7]` (width `10`). Probability = `4 / 10 = 0.4`."
      },
      {
        id: "math-s18-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Quadratic Transformation E[X^2] of Uniform",
        syllabusTopic: "Variance & Moment of Uniform",
        question: "If `X ~ Uniform[0, 6]`, compute `E[X^2]`.",
        answer: 12,
        explanation: "`E[X] = 3`, and `Var(X) = (6 - 0)^2 / 12 = 36 / 12 = 3`. Hence `E[X^2] = Var(X) + (E[X])^2 = 3 + 9 = 12` (integral check: `(1/6) * [x^3/3]_0^6 = 216/18 = 12`)."
      },
      {
        id: "math-s18-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Standard Normal Chi-Square Link",
        syllabusTopic: "Gaussian Z^2 Moments",
        question: "If `Z ~ N(0, 1)` is a Standard Normal random variable, what is `E[Z^4]`?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 2,
        explanation: "For `Z ~ N(0, 1)`, even central moments satisfy `E[Z^(2k)] = (2k - 1)!!`, so `E[Z^2] = 1` and `E[Z^4] = 3 * 1 = 3` (matching Gaussian kurtosis `3`)."
      },
      {
        id: "math-s18-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Symmetric Density Triangle PDF",
        syllabusTopic: "Piecewise Triangular PDF Expectation",
        question: "Let `X` have symmetric triangular PDF on `[0, 4]` centered at `x = 2`: `f(x) = x/4` on `[0, 2]` and `f(x) = (4 - x)/4` on `[2, 4]`. Compute `P(1 <= X <= 3)` (exact decimal).",
        answer: 0.75,
        explanation: "`P(0 <= X <= 1) = (1/2) * 1 * (1/4) = 1/8 = 0.125`. By symmetry `P(3 <= X <= 4) = 0.125`. Remaining middle area `P(1 <= X <= 3) = 1 - 0.125 - 0.125 = 0.75`."
      },
      {
        id: "math-s18-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Central Limit Theorem Approximation",
        syllabusTopic: "CLT Sample Mean Variance",
        question: "`100` independent i.i.d. draws `X_1, ..., X_100` come from a distribution with mean `mu = 20` and variance `sigma^2 = 25`. By the Central Limit Theorem, the sample mean `X_bar = (1/100) sum X_i` is approximately distributed as:",
        options: [
          "`N(20, 25)`",
          "`N(20, 0.25)`",
          "`N(20, 0.5)`",
          "`N(2000, 2500)`"
        ],
        answer: 1,
        explanation: "`E[X_bar] = mu = 20`, and `Var(X_bar) = sigma^2 / n = 25 / 100 = 0.25` (SD `0.5`, notation `N(mean, variance)` gives `N(20, 0.25)`)."
      },
      {
        id: "math-s18-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Transformation of Continuous RV",
        syllabusTopic: "Derived Distribution Y = g(X)",
        question: "Let `X ~ Uniform[0, 1]` and define `Y = -ln(1 - X)`. (Notice `Y ~ Exponential(1)`!) Compute `E[Y^2]`.",
        answer: 2,
        explanation: "Since `P(Y > y) = P(-ln(1 - X) > y) = P(1 - X < e^(-y)) = e^(-y)`, `Y ~ Exponential(lambda = 1)`, which has `E[Y] = 1` and `Var(Y) = 1`. Thus `E[Y^2] = Var(Y) + (E[Y])^2 = 1 + 1 = 2`."
      },
      {
        id: "math-s18-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Half-Normal Absolute Expectation",
        syllabusTopic: "E[|Z|] for Standard Normal",
        question: "If `X ~ N(3, 9)` and `Y = (X - 3) / 3`, what is **`E[Y^2 + 4*Y + 5]`**?",
        answer: 6,
        explanation: "Since `Y = (X - 3) / 3 ~ N(0, 1)`, `E[Y] = 0` and `E[Y^2] = Var(Y) = 1`. By linearity, `E[Y^2 + 4Y + 5] = 1 + 0 + 5 = 6`."
      },
      {
        id: "math-s18-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Normal Distribution Inflection Points",
        syllabusTopic: "Gaussian Bell Curve Geometry",
        question: "At what `x` coordinates does the Normal PDF `f(x)` with mean `mu` and standard deviation `sigma` have its **points of inflection** (`f''(x) = 0`)?",
        options: [
          "`x = mu`",
          "`x = mu +- sigma`",
          "`x = mu +- 2*sigma`",
          "`x = mu +- sigma^2`"
        ],
        answer: 1,
        explanation: "Differentiating `e^(-(x-mu)^2 / (2*sigma^2))` twice yields `((x - mu)^2 / sigma^4 - 1/sigma^2) * f(x) = 0`, solving to `x = mu +- sigma`."
      },
      {
        id: "math-s18-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Conditional Expectation Continuous Truncated",
        syllabusTopic: "Conditional Probability Density",
        question: "Let `X ~ Uniform[0, 10]`. What is the conditional expectation `E[X | X >= 4]`?",
        answer: 7,
        explanation: "Restricting `Uniform[0, 10]` to `X >= 4` yields `Uniform[4, 10]`, whose mean is `(4 + 10) / 2 = 7`."
      },
      {
        id: "math-s18-q18",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Comparing Continuous Distributions",
        syllabusTopic: "Exponential vs Uniform vs Normal",
        question: "Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "If `X ~ Exponential(lambda)`, its mean and standard deviation are EQUAL (`1 / lambda`).",
          "Any linear combination `a*X + b*Y` of independent Normal RVs (`a, b != 0`) is Normal.",
          "For `X ~ Uniform[a, b]`, its mode is strictly larger than its mean.",
          "Standard Normal `Z ~ N(0, 1)` satisfies `P(Z > z) = P(Z < -z)` for every real `z`."
        ],
        answer: [0, 1, 3],
        explanation: "(A) Exponential has mean `1/lambda` and variance `1/lambda^2` -> SD `1/lambda`. (B) Normal family is closed under linear combinations of independent Gaussians. (C) Uniform PDF is flat (every interior point is a mode, no unique mode exceeds `(a+b)/2`). (D) Holds by symmetry around `0`."
      },
      {
        id: "math-s18-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Waiting Bus Paradox / Exponential Conditional",
        syllabusTopic: "Conditional Exponential PDF",
        question: "Suppose `T ~ Exponential(rate = 0.25)` (`mean = 4`). What is the conditional expectation `E[T | T > 6]`?",
        answer: 10,
        explanation: "By the memoryless property, given `T > 6`, the remaining wait `T - 6` still follows `Exponential(rate = 0.25)` with mean `4`, so `E[T | T > 6] = 6 + 4 = 10`."
      },
      {
        id: "math-s18-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE 2D Uniform Geometric Probability",
        syllabusTopic: "Continuous Joint Area Ratio",
        question: "Points `(X, Y)` are chosen independently and uniformly in the unit square `[0, 1] x [0, 1]`. What is `P(X + Y <= 1)` (exact decimal)?",
        answer: 0.5,
        explanation: "The region `x + y <= 1` inside `[0, 1]^2` is the lower triangle of base `1` and height `1`, whose area is `(1 * 1) / 2 = 0.5`."
      }
    ]
  },

  // =========================================================================
  // SET 19: Statistics — Mean, Median, Mode, Joint Distributions & Correlation
  // =========================================================================
  {
    setIndex: 18,
    title: "Set 19: Statistics — Mean, Median, Mode, Joint Distributions & Correlation",
    subtitle: "Covers descriptive statistics (mean/median/mode/SD), joint PMF/PDF marginals, conditional expectation, covariance, Pearson correlation rho, and zero-correlation traps.",
    checklist: [
      "Covariance Cov(X, Y) = E[XY] - E[X]E[Y]; Var(aX + bY) = a^2 Var(X) + b^2 Var(Y) + 2ab Cov(X, Y)",
      "Pearson correlation rho(X, Y) = Cov(X, Y) / (SD(X)*SD(Y)) in [-1, 1]; |rho| = 1 iff Y = aX + b",
      "Independent => Cov = 0 (uncorrelated), CONVERSE FAILS (e.g. X sym around 0, Y = X^2!)",
    ],
    traps: [
      "`Cov(X, Y) = 0` (`uncorrelated`) guarantees `X` and `Y` are independent ONLY when `(X, Y)` are **jointly Normal (Bivariate Gaussian)** — NOT in general (`e.g. X in {-1, 0, 1}, Y = X^2` gives `Cov = 0` despite exact dependence!)!",
      "Median is invariant under monotonic outlier scaling, whereas Mean shifts strongly toward outliers; empirical unimodal skewness relation: `Mean - Mode ≈ 3 * (Mean - Median)`.",
    ],
    questions: [
      {
        id: "math-s19-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Sample Mean, Median & Mode Shift",
        syllabusTopic: "Descriptive Statistics",
        question: "Consider the dataset `{2, 4, 4, 6, 9, 11}`. Compute **`Mean + Median + Mode`**.",
        answer: 15,
        explanation: "`Mean = (2 + 4 + 4 + 6 + 9 + 11) / 6 = 36 / 6 = 6`. `Median = (4 + 6) / 2 = 5`. `Mode = 4` (only repeated value). Sum = `6 + 5 + 4 = 15`."
      },
      {
        id: "math-s19-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Covariance & Variance of Difference",
        syllabusTopic: "Var(X - Y) From Correlation",
        question: "Random variables `X` and `Y` have variances `Var(X) = 16`, `Var(Y) = 9`, and Pearson correlation `rho(X, Y) = 0.5`. What is `Var(X - Y)`?",
        answer: 13,
        explanation: "`Cov(X, Y) = rho * sqrt(Var(X)) * sqrt(Var(Y)) = 0.5 * 4 * 3 = 6`. Then `Var(X - Y) = Var(X) + Var(Y) - 2*Cov(X, Y) = 16 + 9 - 2(6) = 13`."
      },
      {
        id: "math-s19-q3",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Uncorrelated vs Independent Trap",
        syllabusTopic: "Correlation & Independence",
        question: "Let `X` be uniformly distributed over `{-1, 0, 1}` (`P = 1/3 each`), and define `Y = X^2`. Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "`Cov(X, Y) = 0` (`X` and `Y` are uncorrelated)",
          "`X` and `Y` are **statistically dependent**",
          "`P(Y = 1 | X = 0) != P(Y = 1)`",
          "Because `Cov(X, Y) = 0`, `X` and `Y` must be independent"
        ],
        answer: [0, 1, 2],
        explanation: "`E[X] = 0` and `X * Y = X^3 = X` on `{-1, 0, 1}`, so `E[XY] = E[X] = 0 => Cov(X, Y) = 0 - 0*E[Y] = 0`. Yet `P(Y = 1) = 2/3` while `P(Y = 1 | X = 0) = 0`, proving dependence!"
      },
      {
        id: "math-s19-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Joint PMF Covariance",
        syllabusTopic: "Joint Distribution Moments",
        question: "Joint PMF of `(X, Y)` assigns `P(0, 0) = 0.2`, `P(0, 1) = 0.3`, `P(1, 0) = 0.1`, `P(1, 1) = 0.4`. Compute **`100 * Cov(X, Y)`**.",
        answer: 5,
        explanation: "Marginals: `P(X = 1) = 0.1 + 0.4 = 0.5 => E[X] = 0.5`. `P(Y = 1) = 0.3 + 0.4 = 0.7 => E[Y] = 0.7`. Also `E[XY] = P(1, 1) = 0.4`. `Cov(X, Y) = 0.4 - (0.5 * 0.7) = 0.4 - 0.35 = 0.05`. Multiplying by `100` gives `5`."
      },
      {
        id: "math-s19-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pearson Correlation Bounds & Scale Invariance",
        syllabusTopic: "Affine Transform of Correlation",
        question: "If `rho(X, Y) = 0.6`, what is `rho(-2*X + 5, 3*Y + 10)`?",
        options: [
          "`0.6`",
          "`-0.6`",
          "`-3.6`",
          "`0.3`"
        ],
        answer: 1,
        explanation: "`rho(aX + b, cY + d) = sign(a * c) * rho(X, Y)`. Here `a = -2 < 0` and `c = +3 > 0`, so `sign(-6) = -1` flips the correlation sign to `-0.6` without changing magnitude."
      },
      {
        id: "math-s19-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Conditional Expectation Law of Total Expectation",
        syllabusTopic: "Tower Property E[E[Y | X]]",
        question: "Suppose `N ~ Poisson(4)` and conditioned on `N = n`, `X ~ Binomial(n, 0.5)`. By the Law of Total Expectation (`E[X] = E[E[X | N]]`), what is `E[X]`?",
        answer: 2,
        explanation: "`E[X | N] = 0.5 * N`. By Law of Total Expectation, `E[X] = E[0.5 * N] = 0.5 * E[N] = 0.5 * 4 = 2`."
      },
      {
        id: "math-s19-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Joint PDF Constant Normalization",
        syllabusTopic: "Bivariate Continuous Density",
        question: "Joint PDF is `f(x, y) = c * (x + y)` on the unit square `0 <= x <= 1, 0 <= y <= 1` (`0` elsewhere). What is **`c`**?",
        answer: 1,
        explanation: "`integral_0^1 integral_0^1 c(x + y) dx dy = c * (1/2 + 1/2) = c = 1`."
      },
      {
        id: "math-s19-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Independent Joint Density Factorization",
        syllabusTopic: "Joint Independence Criterion",
        question: "Given joint PDF `f_{X,Y}(x, y) = 4*x*y` on `0 <= x <= 1, 0 <= y <= 1` and `f = 0` otherwise. Are `X` and `Y` independent?",
        options: [
          "No, because `4*x*y` couples `x` and `y`",
          "Yes, because the support `[0, 1]^2` is rectangular and `4*x*y = (2x) * (2y)` factors into `f_X(x) * f_Y(y)`",
          "Only when `x = y`",
          "Cannot be determined without CDF"
        ],
        answer: 1,
        explanation: "A joint PDF guarantees independence iff its support is a Cartesian product rectangle AND `f(x, y)` factors as `g(x)*h(y)`. Here `f_X(x) = 2x` on `[0, 1]` and `f_Y(y) = 2y` on `[0, 1]` multiply to `4xy`."
      },
      {
        id: "math-s19-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Weighted Combined Mean of Two Samples",
        syllabusTopic: "Pooled Sample Mean",
        question: "Group A of `20` students has mean score `70`, and Group B of `30` students has mean score `80`. What is the **combined mean score** of all `50` students?",
        answer: 76,
        explanation: "`Combined Mean = (20 * 70 + 30 * 80) / (20 + 30) = (1400 + 2400) / 50 = 3800 / 50 = 76`."
      },
      {
        id: "math-s19-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Empirical Skewness Mean-Median-Mode",
        syllabusTopic: "Empirical Mode Relation",
        question: "In a moderately skewed distribution, `Mean = 26` and `Median = 24`. Using Karl Pearson's empirical formula `Mean - Mode = 3 * (Mean - Median)`, estimate the **Mode**.",
        answer: 20,
        explanation: "`26 - Mode = 3 * (26 - 24) = 6 => Mode = 20`."
      },
      {
        id: "math-s19-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Covariance Bilinearity",
        syllabusTopic: "Cov(2X + Y, X - 3Y)",
        question: "Let `Var(X) = 5`, `Var(Y) = 2`, and `Cov(X, Y) = 1`. Compute `Cov(2*X + Y, X - 3*Y)`.",
        answer: -1,
        explanation: "`Cov(2X + Y, X - 3Y) = 2*Cov(X, X) - 6*Cov(X, Y) + Cov(Y, X) - 3*Cov(Y, Y) = 2*Var(X) - 5*Cov(X, Y) - 3*Var(Y) = 2(5) - 5(1) - 3(2) = 10 - 5 - 6 = -1`."
      },
      {
        id: "math-s19-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Correlation = +-1 Exact Linear Dependence",
        syllabusTopic: "Linear Regression Fit",
        question: "If two variables satisfy `Y = 10 - 3*X` everywhere (`Var(X) > 0`), what is the Pearson correlation coefficient `rho(X, Y)`?",
        options: [
          "`+1`",
          "`-3`",
          "`-1`",
          "`0`"
        ],
        answer: 2,
        explanation: "Because `Y` is an exact affine function of `X` with **negative** slope `-3 < 0`, `rho(X, Y) = -1` strictly."
      },
      {
        id: "math-s19-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Regression Slopes Product = rho^2",
        syllabusTopic: "Least Squares Regression Lines",
        question: "In bivariate linear regression, the regression slope of `Y` on `X` is `b_{YX} = 0.8` and the regression slope of `X` on `Y` is `b_{XY} = 0.45` (both positive!). What is Pearson's correlation `rho` (exact decimal)?",
        answer: 0.6,
        explanation: "`rho^2 = b_{YX} * b_{XY} = 0.8 * 0.45 = 0.36`. Since both slopes share `+` sign, `rho = +sqrt(0.36) = 0.6`."
      },
      {
        id: "math-s19-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Population Variance Computation",
        syllabusTopic: "Dispersion Measures",
        question: "Find the **population variance** `sigma^2 = (1/N) sum (x_i - mu)^2` of the `5` numbers `{4, 6, 8, 10, 12}`.",
        answer: 8,
        explanation: "Mean `mu = 8`. Deviations from `8` are `{-4, -2, 0, +2, +4}`. Sum of squared deviations = `16 + 4 + 0 + 4 + 16 = 40`. Population variance = `40 / 5 = 8`."
      },
      {
        id: "math-s19-q15",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Scale vs Shift on Standard Deviation",
        syllabusTopic: "Transformations of Variance",
        question: "If every observation `x_i` in a dataset (with `SD = 5`) is transformed to `y_i = -3*x_i + 50`, what is the new **standard deviation** of `{y_i}`?",
        options: [
          "`-15`",
          "`15`",
          "`35`",
          "`65`"
        ],
        answer: 1,
        explanation: "Standard deviation is translation-invariant (`+50` has zero effect) and scales by `|-3| = 3`: `SD(Y) = 3 * 5 = 15` (always non-negative!)."
      },
      {
        id: "math-s19-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pooled Standard Deviation Identity",
        syllabusTopic: "Variance of Union of Two Groups",
        question: "Two samples of `10` values each have `mean_1 = 10, var_1 = 4` and `mean_2 = 14, var_2 = 4` (using population `/N` denominator). What is the **total population variance** of the combined `20`-value set?",
        answer: 8,
        explanation: "Combined mean `mu = (10 + 14)/2 = 12`. Combined variance = `(var_1 + (10 - 12)^2 + var_2 + (14 - 12)^2) / 2 = ((4 + 4) + (4 + 4)) / 2 = 8`."
      },
      {
        id: "math-s19-q17",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mean/Median/Variance Robustness & Minimizers",
        syllabusTopic: "Loss Function Minimizers",
        question: "Which optimization characterizations of central tendency are **TRUE**? (Choose ALL that apply)",
        options: [
          "Sample **mean** `c = mu` uniquely minimizes squared error `sum (x_i - c)^2`.",
          "A sample **median** `c = m` minimizes absolute error `sum |x_i - c|`.",
          "Sample **median** is far more resistant to extreme outliers than the sample mean.",
          "Adding a single outlier `+1,000,000` leaves the sample mean unchanged."
        ],
        answer: [0, 1, 2],
        explanation: "(A) L2-loss minimizer is the mean (`d/dc sum(x_i - c)^2 = 0`). (B) L1-loss minimizer is the median. (C) Median resists outliers cleanly, whereas (D) is false because the mean increases by `1,000,000 / (n + 1)`."
      },
      {
        id: "math-s19-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Conditional Expectation From Joint Table",
        syllabusTopic: "Discrete Conditional Expectation",
        question: "In the joint PMF `P(X=0, Y=1) = 0.1`, `P(X=1, Y=1) = 0.2`, `P(X=1, Y=3) = 0.3`, `P(X=2, Y=5) = 0.4`, compute `E[Y | X = 1]`.",
        answer: 2.2,
        explanation: "Given `X = 1`, `P(X = 1) = 0.2 + 0.3 = 0.5`. Conditional probabilities: `P(Y = 1 | X = 1) = 0.2 / 0.5 = 0.4`, `P(Y = 3 | X = 1) = 0.3 / 0.5 = 0.6`. Hence `E[Y | X = 1] = 1*(0.4) + 3*(0.6) = 0.4 + 1.8 = 2.2`."
      },
      {
        id: "math-s19-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Law of Total Variance (Eve's Law)",
        syllabusTopic: "Variance Decomposition",
        question: "The Law of Total Variance expresses `Var(Y)` in terms of conditional expectation and conditional variance on `X` as:",
        options: [
          "`E[Var(Y | X)] - Var(E[Y | X])`",
          "`E[Var(Y | X)] + Var(E[Y | X])`",
          "`Var(Var(Y | X)) + E[E[Y | X]]`",
          "`E[Var(Y | X)] * Var(E[Y | X])`"
        ],
        answer: 1,
        explanation: "Eve's Law states `Var(Y) = E[Var(Y | X)] + Var(E[Y | X])` (unexplained within-group variance plus explained between-group variance)."
      },
      {
        id: "math-s19-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sum of Two Correlated Variables Variance Min",
        syllabusTopic: "Cauchy-Schwarz Bound on Covariance",
        question: "Two variables satisfy `Var(X) = 25` and `Var(Y) = 16`. What is the **MAXIMUM POSSIBLE value** of `Var(X + Y)` over all valid joint distributions?",
        answer: 81,
        explanation: "`Var(X + Y) = 25 + 16 + 2*Cov(X, Y)`. Since `Cov(X, Y) <= SD(X)*SD(Y) = 5 * 4 = 20` (attained when `rho = +1`), maximum `Var(X + Y) = 41 + 2*(20) = 81 = (5 + 4)^2`."
      }
    ]
  },

  // =========================================================================
  // SET 20: Full Engineering Mathematics GATE Mock Test (All 6 Modules)
  // =========================================================================
  {
    setIndex: 19,
    title: "Set 20: Full Engineering Mathematics GATE Mock Test (All 6 Modules)",
    subtitle: "Comprehensive 20-question GATE-standard mixed assessment spanning Logic, Relations, Posets, Combinatorics, Graph Theory, Linear Algebra, Calculus, Probability & Statistics.",
    checklist: [
      "Full 13-Mark Engineering Mathematics GATE CSE weightage simulation",
      "Integrates Discrete Math (Logic/FOPL/Relations/Graphs), Linear Algebra, Calculus, Probability & Statistics",
      "Check edge cases carefully: L'Hopital 0/0 preconditions, symmetric eigenvectors, and Bayes conditioning",
    ],
    traps: [
      "In mixed mocks, do NOT confuse `det(A + B)` (non-additive!) with `trace(A + B)` (always additive!) or confuse mutually exclusive with independent!",
      "Double check quantifier negations (`!(exists x (A -> B))` vs `!(exists x (A AND B))`) and Hasse complementation before locking options.",
    ],
    questions: [
      {
        id: "math-s20-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock Q1 · Propositional Equivalence",
        syllabusTopic: "Module 1 · Propositional Logic",
        question: "Which propositional formula is logically equivalent to `(P -> R) AND (Q -> R)`?",
        options: [
          "`(P AND Q) -> R`",
          "`(P OR Q) -> R`",
          "`R -> (P AND Q)`",
          "`(P -> Q) -> R`"
        ],
        answer: 1,
        explanation: "`(!P OR R) AND (!Q OR R) === (!P AND !Q) OR R === !(P OR Q) OR R === (P OR Q) -> R`."
      },
      {
        id: "math-s20-q2",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mock Q2 · Eigenvalues & Trace",
        syllabusTopic: "Module 2 · Linear Algebra",
        question: "A `3 x 3` matrix `A` has `trace(A) = 7`, `det(A) = -12`, and one eigenvalue equal to `4`. What is the **SUM OF SQUARES** of all three eigenvalues (`lambda_1^2 + lambda_2^2 + lambda_3^2`)?",
        answer: 31,
        explanation: "The other two eigenvalues satisfy `lambda_2 + lambda_3 = 7 - 4 = 3` and `lambda_2 * lambda_3 = -12 / 4 = -3`. Thus `lambda_2^2 + lambda_3^2 = 3^2 - 2(-3) = 15`. Adding `4^2 = 16` gives `16 + 15 = 31`."
      },
      {
        id: "math-s20-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q3 · Lattice Linear Extensions",
        syllabusTopic: "Module 1 · Posets & Lattices",
        question: "How many **edges** are in the Hasse diagram of the divisibility lattice `(D_60, |)` (`divisors of 60 = 2^2 * 3 * 5`)?",
        answer: 20,
        explanation: "`D_60` (`60 = 2^2 * 3 * 5`) is isomorphic to the divisor grid `{0, 1, 2} x {0, 1} x {0, 1}` (`P_3 x P_2 x P_2`, `12` vertices). Cover edges: `4 * 2` along the first coordinate plus `6 * 1` along each of the other two = `8 + 6 + 6 = 20`."
      },
      {
        id: "math-s20-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock Q4 · FOPL Quantifier Validity",
        syllabusTopic: "Module 1 · Predicate Logic",
        question: "Which FOPL sentences are **LOGICALLY VALID** across all non-empty domains `D`? (Choose ALL that apply)",
        options: [
          "`(exists x (P(x) AND Q(x))) -> ((exists x P(x)) AND (exists x Q(x)))`",
          "`(forall x P(x)) OR (forall x Q(x)) -> forall x (P(x) OR Q(x))`",
          "`(exists y forall x R(x, y)) -> (forall x exists y R(x, y))`",
          "`((exists x P(x)) AND (exists x Q(x))) -> exists x (P(x) AND Q(x))`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are universally valid (`distributing exists over AND weakens to implication`; `universal over OR strengthens`; `constant witness implies dependent witness`). (D) is false whenever `P` and `Q` hold on disjoint elements."
      },
      {
        id: "math-s20-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q5 · Euler Planar + Handshaking",
        syllabusTopic: "Module 6 · Graph Theory",
        question: "A connected planar graph `G` has `20` vertices, all of degree **`3`**. How many **faces** does any planar drawing of `G` have?",
        answer: 12,
        explanation: "Degree sum `3 * 20 = 60 = 2E => E = 30`. By Euler's formula, `F = E - V + 2 = 30 - 20 + 2 = 12` (like a dodecahedron!)."
      },
      {
        id: "math-s20-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q6 · Indeterminate Limit",
        syllabusTopic: "Module 3 · Calculus Limits",
        question: "Evaluate `lim_{x -> 0} ((e^(4x) - 1 - 4x) / x^2)`.",
        answer: 8,
        explanation: "Maclaurin series `e^(4x) = 1 + 4x + (4x)^2 / 2! + ... = 1 + 4x + 8x^2 + O(x^3)`. Subtracting `1 + 4x` and dividing by `x^2` leaves `8`."
      },
      {
        id: "math-s20-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock Q7 · System Consistency Rank",
        syllabusTopic: "Module 2 · Systems of Equations",
        question: "If `A` is a `4 x 4` real matrix with `det(A) = 0`, which statement is **ALWAYS TRUE** about `A x = 0` and `A x = b` (`b != 0`)?",
        options: [
          "`A x = 0` has a unique solution",
          "`A x = 0` has infinitely many solutions, and `A x = b` has NO solution for every `b`",
          "`A x = 0` has infinitely many solutions, and `A x = b` either has infinitely many solutions or NO solution",
          "`A x = b` always has a unique solution if `b in Col(A)`"
        ],
        answer: 2,
        explanation: "`det(A) = 0 => rank(A) < 4`, so `Null(A)` has dimension `>= 1` (`infinite solutions` to `A x = 0`). Thus `A x = b` can NEVER have a unique solution: if `b in Col(A)` it has infinitely many (`x_p + Null(A)`), else none."
      },
      {
        id: "math-s20-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q8 · Bayes' Posterior Update",
        syllabusTopic: "Module 4 · Probability",
        question: "Urn A holds `3` white, `1` black ball. Urn B holds `1` white, `3` black balls. A fair coin picks Urn A (`H`) or Urn B (`T`), and a drawn ball turns out **WHITE**. What is the posterior probability `P(Urn A | White)` (exact decimal)?",
        answer: 0.75,
        explanation: "`P(A, W) = 0.5 * (3/4) = 3/8`, `P(B, W) = 0.5 * (1/4) = 1/8`. Total `P(W) = 4/8`. Posterior = `(3/8) / (4/8) = 3 / 4 = 0.75`."
      },
      {
        id: "math-s20-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q9 · Surjections Minus Permutations",
        syllabusTopic: "Module 1 · Functions & Combinatorics",
        question: "How many **onto (surjective)** functions exist from `{1, 2, 3, 4}` onto `{a, b, c}`?",
        answer: 36,
        explanation: "`3^4 - C(3, 1)*2^4 + C(3, 2)*1^4 = 81 - 3(16) + 3(1) = 81 - 48 + 3 = 36`."
      },
      {
        id: "math-s20-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q10 · Cayley-Hamilton & Inverse",
        syllabusTopic: "Module 2 · Matrix Polynomials",
        question: "If `A = [[4, 1], [2, 3]]`, use Cayley-Hamilton (`A^2 - c_1*A + c_2*I = 0`) to compute **`c_1 + c_2`**.",
        answer: 17,
        explanation: "`c_1 = trace(A) = 4 + 3 = 7`, and `c_2 = det(A) = 12 - 2 = 10` (`A^2 - 7A + 10I = 0`). Sum `7 + 10 = 17`."
      },
      {
        id: "math-s20-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock Q11 · Graph Theory Minimum Degree",
        syllabusTopic: "Module 6 · Graph Connectivity",
        question: "A simple graph `G` has `12` vertices, each of degree `>= 6`. Which property is **GUARANTEED** by Dirac's Theorem?",
        options: [
          "`G` is planar",
          "`G` has an Eulerian circuit",
          "`G` contains a Hamiltonian cycle",
          "`G` is bipartite"
        ],
        answer: 2,
        explanation: "Every vertex satisfies `deg(v) >= 6 = n / 2`, guaranteeing `G` contains a Hamiltonian cycle by Dirac's Theorem (meanwhile a `7`-regular `12`-vertex graph is connected, non-bipartite, non-planar, and has no Eulerian circuit)."
      },
      {
        id: "math-s20-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q12 · Definite Integral King's / Even Symmetry",
        syllabusTopic: "Module 3 · Calculus Integration",
        question: "Evaluate `integral_{-pi/2}^{pi/2} (x^3 * sin^4(x) + cos(x)) dx`.",
        answer: 2,
        explanation: "`x^3 sin^4(x)` is **ODD** on symmetric `[-pi/2, pi/2]`, integrating to `0`. Only `cos(x)` remains: `[sin(x)]_{-pi/2}^{pi/2} = 1 - (-1) = 2`."
      },
      {
        id: "math-s20-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q13 · Poisson Expected Square E[X^2]",
        syllabusTopic: "Module 4 · Probability Moments",
        question: "If `X ~ Poisson(lambda = 5)`, compute `E[X^2]`.",
        answer: 30,
        explanation: "For `Poisson(5)`, `E[X] = 5` and `Var(X) = 5`. Hence `E[X^2] = Var(X) + (E[X])^2 = 5 + 25 = 30`."
      },
      {
        id: "math-s20-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q14 · Covariance of Sum and Difference",
        syllabusTopic: "Module 5 · Statistics & Correlation",
        question: "Let `X` and `Y` be random variables with `Var(X) = 19` and `Var(Y) = 7` (NOT necessarily independent!). Compute `Cov(X + Y, X - Y)`.",
        answer: 12,
        explanation: "By bilinearity: `Cov(X + Y, X - Y) = Cov(X, X) - Cov(X, Y) + Cov(Y, X) - Cov(Y, Y) = Var(X) - Var(Y) = 19 - 7 = 12` (independent of `Cov(X, Y)`!)."
      },
      {
        id: "math-s20-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock Q15 · Linear Algebra True Statements",
        syllabusTopic: "Module 2 · Vector Spaces & Eigenvalues",
        question: "Which statements hold for ALL square real matrices `A` and `B` of order `n`? (Choose ALL that apply)",
        options: [
          "Eigenvalues of `A` and `A^T` are identical",
          "`det(A * B) = det(A) * det(B)`",
          "If `A` is symmetric (`A = A^T`), `A` is always orthogonally diagonalizable",
          "`eigenvalues(A + B) = eigenvalues(A) + eigenvalues(B)` element-wise"
        ],
        answer: [0, 1, 2],
        explanation: "(A) holds because `det(A^T - lambda I) = det((A - lambda I)^T) = det(A - lambda I)`. (B) Multiplicativity of determinant. (C) Real Spectral Theorem. (D) fails whenever `A` and `B` do not share an eigenbasis (e.g. `[[1,0],[0,0]] + [[0,1],[0,0]]` vs `[[0,0],[1,0]]`)."
      },
      {
        id: "math-s20-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q16 · Derangements / Recurrence",
        syllabusTopic: "Module 1 · Recurrence Relations",
        question: "Solve `a_n = 3*a_{n-1} + 2^n` for `n >= 1` starting with `a_0 = 1`. What is **`a_3`**?",
        answer: 65,
        explanation: "Stepping iteratively: `a_0 = 1`, `a_1 = 3(1) + 2 = 5`, `a_2 = 3(5) + 4 = 19`, `a_3 = 3(19) + 8 = 65` (closed form `3^(n+1) - 2^(n+1)` gives `81 - 16 = 65`)."
      },
      {
        id: "math-s20-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock Q17 · Continuous Exponential Rate Scaling",
        syllabusTopic: "Module 4 · Continuous Distributions",
        question: "If `X ~ Exponential(rate = 2)`, what distribution does `Y = 4 * X` follow?",
        options: [
          "`Exponential(rate = 8)`",
          "`Exponential(rate = 0.5)`",
          "`Normal(2, 16)`",
          "`Uniform[0, 8]`"
        ],
        answer: 1,
        explanation: "`P(Y > y) = P(4X > y) = P(X > y/4) = e^(-2*(y/4)) = e^(-0.5*y)`, which is `Exponential(rate = 0.5)` (multiplying an Exponential RV by `4` multiplies its mean `0.5 -> 2.0`, dividing rate by `4`)."
      },
      {
        id: "math-s20-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q18 · Mean Value Theorem Point",
        syllabusTopic: "Module 3 · Calculus Differential",
        question: "For `f(x) = x^3 - 3x` on `[0, 3]`, compute the exact value `c^2` where `c in (0, 3)` satisfies Lagrange's Mean Value Theorem (`f'(c) = (f(3) - f(0)) / 3`).",
        answer: 3,
        explanation: "`(f(3) - f(0)) / 3 = ((27 - 9) - 0) / 3 = 18 / 3 = 6`. Set `f'(c) = 3c^2 - 3 = 6 => 3c^2 = 9 => c^2 = 3` (`c = sqrt(3) in (0, 3)`)."
      },
      {
        id: "math-s20-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock Q19 · Counting Antisymmetric Reflexive",
        syllabusTopic: "Module 1 · Relations & Posets",
        question: "How many binary relations on a `5`-element set are **reflexive, symmetric, AND antisymmetric** simultaneously?",
        options: [
          "`1`",
          "`32`",
          "`1024`",
          "`5`"
        ],
        answer: 0,
        explanation: "Symmetric + antisymmetric eliminates ALL off-diagonal pairs `(a != b)`; reflexivity fixes ALL diagonal pairs `(a, a) = 1`. Only `1` relation satisfies all three: the **identity (equality) relation**!"
      },
      {
        id: "math-s20-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Q20 · Descriptive Sample SD Scale",
        syllabusTopic: "Module 5 · Statistics Dispersion",
        question: "A dataset of `10` values has mean `50` and population variance `36`. Each value is transformed via `y_i = x_i / 2 + 10`. Compute **`Mean(Y) + Variance(Y)`**.",
        answer: 44,
        explanation: "`Mean(Y) = 50 / 2 + 10 = 25 + 10 = 35`. `Variance(Y) = 36 / 2^2 = 36 / 4 = 9`. Sum = `35 + 9 = 44`."
      }
    ]
  }
];
