// GATE CSE Algorithms Question Sets: Sets 12 to 16 (20 GATE Qs per set = 100 Qs)

export const ALG_SETS_12_TO_16 = [
  // =========================================================================
  // SET 12: Dynamic Programming I — 0/1 Knapsack, Unbounded & Space Optimization
  // =========================================================================
  {
    setIndex: 11,
    title: "Set 12: Dynamic Programming I — 0/1 & Unbounded Knapsack",
    subtitle: "Covers overlapping subproblems, pseudo-polynomial O(nW) complexity, 1D rolling-array direction traps, and linear recurrence DPs.",
    checklist: [
      "0/1 Knapsack `O(nW)` time vs exponential bit-length `W` (pseudo-polynomial)",
      "1D space-optimized `dp[w]` iteration order: backward (`W -> wt`) for 0/1 vs forward (`wt -> W`) for Unbounded",
      "House Robber, Climbing Stairs, Grid Paths & Memoization vs Tabulation",
    ],
    traps: [
      "In 1D space-optimized 0/1 Knapsack, looping capacity `w` FORWARD overwrites `dp[w - wt]` on the same row and turns it into **Unbounded** Knapsack!",
      "`O(nW)` is pseudo-polynomial (NOT polynomial in input size!) because `W` is encoded in `b = log2(W)` bits (`W = 2^b`).",
    ],
    questions: [
      {
        id: "alg-s12-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Classic 0/1 Knapsack Value",
        syllabusTopic: "Exact DP Table Optimization",
        question: "Given capacity `W = 7` and `4` indivisible items `(weight, value)`: `(1, 1), (3, 4), (4, 5), (5, 7)`, what is the MAXIMUM achievable `0/1` Knapsack total value?",
        answer: 9,
        explanation: "Picking items `(3, 4)` and `(4, 5)` uses total weight `3 + 4 = 7 <= 7` and yields maximum value `4 + 5 = 9`."
      },
      {
        id: "alg-s12-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE 1D Rolling Array Direction Trap",
        syllabusTopic: "Forward vs Backward Inner Loop",
        question: "When compressing the `0/1` Knapsack DP table `dp[i][w]` down to a single 1D array `dp[0..W]`, what happens if the inner loop iterates `for (w = wt[i]; w <= W; w++)` (forward) instead of `for (w = W; w >= wt[i]; w--)` (backward)?",
        options: [
          "Computes the exact same `0/1` Knapsack solution",
          "Reuses already-updated `dp[w - wt[i]]` from the current item `i`, silently solving **Unbounded** Knapsack (allowing unlimited copies of item `i`)!",
          "Always returns `0`",
          "Causes integer overflow"
        ],
        answer: 1,
        explanation: "Iterating backward ensures `dp[w - wt[i]]` still reflects row `i - 1` (each item used <= 1 time); iterating forward reads updated row `i` values (multiple copies allowed)."
      },
      {
        id: "alg-s12-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Unbounded Knapsack Comparison",
        syllabusTopic: "Unlimited Supply Repetition Gain",
        question: "With unlimited copies of items `(weight, value)`: `(1, 1), (3, 4), (4, 5), (5, 8)` and capacity `W = 8`, what is the MAXIMUM Unbounded Knapsack value?",
        answer: 12,
        explanation: "Picking `(3, 4) + (5, 8)` uses `3 + 5 = 8` for value `4 + 8 = 12` (note `(3,4)*2 + (1,1)*2 = 10`, `(4,5)*2 = 10`)."
      },
      {
        id: "alg-s12-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE DP Prerequisites & Complexity",
        syllabusTopic: "Pseudo-Polynomial & Memoization",
        question: "Which Dynamic Programming principles are TRUE?",
        options: [
          "Dynamic Programming requires both **Optimal Substructure** and **Overlapping Subproblems**",
          "`0/1` Knapsack in `O(n * W)` time is **pseudo-polynomial** because `W` can grow exponentially in the bit-length `log2 W` of input `W`",
          "Top-down Memoization evaluates ONLY reachable states (`on-demand`), whereas Bottom-up Tabulation fills the entire state space iteratively without recursion overhead",
          "`0/1` Knapsack belongs to `P` because an `O(nW)` DP algorithm exists"
        ],
        answer: [0, 1, 2],
        explanation: "Because `W` is numerical magnitude rather than bit-length `b = log W`, `O(n * 2^b)` is exponential in input bit-size; Decision `0/1` Knapsack remains NP-Complete!"
      },
      {
        id: "alg-s12-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Large Weights Huge W Trick",
        syllabusTopic: "O(n * Sum(Values)) Alternative DP",
        question: "If `0/1` Knapsack has tiny `n <= 100` and tiny total values `V = sum(v_i) <= 1000`, YET capacities/weights are HUGE (`W ~ 10^9`), how can we still solve it optimally in `O(n * V)` instead of `O(n * W)`?",
        options: [
          "Invert state: define `dp[val] = MINIMUM total weight needed to achieve exact value val` (`dp` size `<= V`), then take largest `val` with `dp[val] <= W`",
          "Scale weights down by dividing by `10^9`",
          "Use Greedy ratio directly",
          "Cannot avoid `O(n * 10^9)`"
        ],
        answer: 0,
        explanation: "Swapping value and weight roles indexes DP by compact `val <= V` (`<= 1000`), finding optimal exact weights in `O(n * V)`!"
      },
      {
        id: "alg-s12-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Non-Adjacent Subsequence Sum",
        syllabusTopic: "House Robber 1D DP",
        question: "Given array `[2, 7, 9, 3, 1, 8]`, find the MAXIMUM sum of selected elements such that NO two chosen elements are adjacent indices (`i` and `i + 1`):",
        answer: 19,
        explanation: "`dp[0]=2, dp[1]=7, dp[2]=11 (2+9), dp[3]=11, dp[4]=12, dp[5]=max(12, 11+8) = 19` (`2 + 9 + 8 = 19`)."
      },
      {
        id: "alg-s12-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counting Distinct DP States",
        syllabusTopic: "Why Naive Recursion Explodes",
        question: "For `fib(n)` computed via naive top-down recursion (`2^n` tree) vs DP (`O(n)`), how many distinct subproblems exist for `fib(7)` (`fib(0)` through `fib(7)`)?",
        options: ["7", "8", "15", "21"],
        answer: 1,
        explanation: "Distinct arguments are `{0, 1, 2, 3, 4, 5, 6, 7}` -> exact `8` states."
      },
      {
        id: "alg-s12-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grid Unique Paths DP",
        syllabusTopic: "4x5 Matrix Right/Down Counting",
        question: "Starting at top-left `(0, 0)` of a `4 x 5` grid (`4` rows, `5` cols), moving strictly **Right** or **Down**, how many unique paths reach bottom-right `(3, 4)`?",
        answer: 35,
        explanation: "Needs `3` Downs and `4` Rights (`7` total steps): `C(7, 3) = 7 * 6 * 5 / 6 = 35`."
      },
      {
        id: "alg-s12-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Why Shortest Simple Path in Cyclic Graph Fails DP",
        syllabusTopic: "Cyclic Dependency vs DAG Substructure",
        question: "Why can Longest Simple Path in an **undirected** graph with cycles NOT be solved directly by simple `dp[v] = max(dp[u] + w(u,v))` like on a DAG?",
        options: [
          "Subproblems violate **DAG acyclicity** AND lose independence (knowing optimal subpath `A -> B` does not guarantee `B -> C` avoids reusing vertices inside `A -> B`!)",
          "Undirected edges lack weights",
          "Arrays cannot index vertices",
          "Recursion depth exceeds 100"
        ],
        answer: 0,
        explanation: "Simple-path vertex disjointness violates memoryless Markov subproblem independence unless full `visited` bitmasks (`O(2^n * n)`) are included in the state!"
      },
      {
        id: "alg-s12-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Tribonacci Staircase Climbing",
        syllabusTopic: "1, 2, or 3 Steps at a Time",
        question: "A staircase has `n = 5` steps (`0` to `5`). In each move you climb `1`, `2`, or `3` steps. How many distinct ordered step sequences reach step `5`?",
        answer: 13,
        explanation: "`f(0)=1, f(1)=1, f(2)=2, f(3)=4, f(4)=7, f(5)=4+2+7 = 13` ways."
      },
      {
        id: "alg-s12-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Knapsack Variant Complexities",
        syllabusTopic: "Bounded, Unbounded & Fractional",
        question: "Which Knapsack complexity claims are TRUE (`n` items, capacity `W`)?",
        options: [
          "Fractional Knapsack runs in `O(n log n)` Greedy (NOT requiring `O(nW)` DP)",
          "Bounded Knapsack (`each item i available up to c_i copies`) converts cleanly to `0/1` Knapsack in `O(nW * log(max c_i))` via binary power grouping (`1, 2, 4, ...`)",
          "Unbounded Knapsack runs in `O(nW)` time and `O(W)` space",
          "`0/1` Knapsack guarantees optimal integer value in `O(n log n)` by sorting `value / weight`"
        ],
        answer: [0, 1, 2],
        explanation: "Greedy `value / weight` fails on `0/1` Knapsack (only works for Fractional)."
      },
      {
        id: "alg-s12-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Knapsack Space Complexity",
        syllabusTopic: "O(W) Space vs Reconstruction",
        question: "Compressing `0/1` Knapsack DP to a 1D `dp[0..W]` reduces space from `O(nW)` to `O(W)`. What capability is lost unless parent pointers (`O(nW)` bits) or divide-and-conquer Hirschberg are kept?",
        options: [
          "Optimal maximum numeric profit drops",
          "Reconstructing **which exact subset of items** produced the optimal profit",
          "Handling weight `0` items",
          "Runtime rises to `O(n^2 W)`"
        ],
        answer: 1,
        explanation: "1D rolling updates discard prior row choices (`keep/skip`), computing optimal scalar profit without backtracking the selected items."
      },
      {
        id: "alg-s12-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decode Ways String DP",
        syllabusTopic: "1-26 Digit Mapping Combinations",
        question: "Map `'1'->'A', ..., '26'->'Z'`. How many valid ways can digit string `\"2261\"` be decoded into letters (`note 61 > 26`)?",
        answer: 3,
        explanation: "`2|2|6|1` (BBFA), `22|6|1` (VFA), `2|26|1` (BZA). (`61 > 26` invalid). Total = `3` decodings."
      },
      {
        id: "alg-s12-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Minimum Path Sum Grid",
        syllabusTopic: "O(min(R, C)) Space Optimization",
        question: "Computing the minimum-cost path from `(0, 0)` to `(R - 1, C - 1)` in an `R x C` cost matrix (moving Right or Down) takes `O(R * C)` time and minimal space:",
        options: ["`O(1)` without mutating input", "`O(min(R, C))` extra 1D DP row/col buffer", "`O(R^2 C)`", "`O(R + C)` time"],
        answer: 1,
        explanation: "Processing along the shorter dimension maintains 1 sliding array of length `min(R, C)` cleanly without altering the input grid."
      },
      {
        id: "alg-s12-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grid Blocked Obstacle Paths",
        syllabusTopic: "2D DP Around Blocked Cell",
        question: "In a `3 x 4` grid (`rows 0..2`, `cols 0..3`) moving only Right/Down from `(0,0)` to `(2,3)`, the single cell `(1, 1)` is blocked. How many valid obstacle-free paths reach `(2, 3)` (`total_paths - paths_via_(1,1)`)?",
        answer: 4,
        explanation: "Unblocked paths `(0,0)->(2,3)` (`2` D + `3` R) = `C(5, 2) = 10`. Paths through `(1,1)`: `(0,0)->(1,1)` (`C(2,1) = 2`) × `(1,1)->(2,3)` (`1` D + `2` R -> `C(3,1) = 3`) = `2 * 3 = 6`. Valid = `10 - 6 = 4`!"
      },
      {
        id: "alg-s12-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Max Product Subarray DP Sign Flip",
        syllabusTopic: "Tracking Both Max and Min Ending Here",
        question: "Why does `Maximum Product Subarray` (`[-2, 3, -4]`) require tracking BOTH `curMax` AND `curMin` at every index `i` (unlike Kadane's sum tracking only `curMax`)?",
        options: [
          "Products overflow faster",
          "Multiplying a very negative `curMin` by a negative `A[i]` instantly flips it into the new global maximum (`-6 * -4 = +24`!)",
          "Zeros freeze arrays",
          "Products fail for length > 5"
        ],
        answer: 1,
        explanation: "A single negative entry swaps roles of largest positive and most-negative contiguous products."
      },
      {
        id: "alg-s12-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Subarray Circular / Standard Kadane",
        syllabusTopic: "Kadane Exact Best Subarray Sum",
        question: "What is the maximum contiguous subarray sum of `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`?",
        answer: 6,
        explanation: "Contiguous subarray `[4, -1, 2, 1]` yields `4 - 1 + 2 + 1 = 6`."
      },
      {
        id: "alg-s12-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memoization Table Pre-Initialization",
        syllabusTopic: "Sentinel Uncomputed Flag -1",
        question: "When top-down memoization computes integer DP values that CAN naturally equal `0` (like count = `0` ways), initializing `memo[]` to `0` causes:",
        options: [
          "Re-computing `0`-valued subproblems repeatedly (`TLE` back to exponential time!)",
          "Instant `O(1)` lookup speedup",
          "Memory leak",
          "Stack underflow"
        ],
        answer: 0,
        explanation: "If `0` is both the sentinel meaning 'uncomputed' AND a valid return value, every failing `0`-branch recomputes exponentially! Initialize to `-1` (or separate `vis[]`)."
      },
      {
        id: "alg-s12-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Min Cost Climbing Stairs",
        syllabusTopic: "Step 1 or 2 Cost DP",
        question: "Paying `cost[i]` lets you climb 1 or 2 steps from index `i` (you may start at index `0` or index `1` for free). Given `cost = [10, 15, 20, 5, 12]`, what is the MINIMUM total cost to climb past index `4`?",
        answer: 20,
        explanation: "Start index `1` (`15`), jump `+2` to index `3` (`+5` = `20`), jump `+2` past index `4` -> min cost = `20`."
      },
      {
        id: "alg-s12-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE DP Engineering Foundations",
        syllabusTopic: "Bottom-Up vs Top-Down Tradeoffs",
        question: "Which DP comparison statements are TRUE?",
        options: [
          "Bottom-up Tabulation eliminates call-stack overflow risks for deep state chains (`n = 10^6`)",
          "Rolling `1D` space compression applies whenever transition `dp[i][...]` depends only on a constant window of prior rows (e.g. `dp[i-1]`)",
          "Top-down Memoization can skip unreachable states automatically when only sparse subproblems are needed",
          "Bottom-up Tabulation ALWAYS outperforms Top-down Memoization asymptotically (`faster Big-O`) on sparse states"
        ],
        answer: [0, 1, 2],
        explanation: "If most DP table entries are unreachable (e.g. sparse transitions), Top-down Memoization can visit strictly *fewer* states than full Bottom-up table filling!"
      }
    ]
  },

  // =========================================================================
  // SET 13: Dynamic Programming II — Coin Change, Rod Cutting & Subset Sum
  // =========================================================================
  {
    setIndex: 12,
    title: "Set 13: Dynamic Programming II — Coin Change, Rod Cutting & Subset Sum",
    subtitle: "Covers Rod Cutting, Ordered vs Unordered Coin Change loops, Subset Sum, Minimum Partition Difference, and Egg Drop bounds.",
    checklist: [
      "Rod Cutting `O(n^2)` recurrence `r[n] = max_{1 <= i <= n}(p[i] + r[n - i])`",
      "Coin Change Combinations (`coin outer, amount inner`) vs Permutations (`amount outer`)",
      "Subset Sum (`sum`), Balanced Partition, Target Sum (`+/-`), and Egg Drop DP",
    ],
    traps: [
      "Putting `for sum = 1..S` OUTSIDE `for coin in coins` counts ORDERED sequences (`1+2` AND `2+1` = 2); putting `coin` OUTSIDE counts UNORDERED combinations (`{1,2}` = 1)!",
      "In 2-Egg Drop with `F` floors, minimum worst-case drops solves `k(k+1)/2 >= F` (`O(1)` math or `O(E * F)` DP!).",
    ],
    questions: [
      {
        id: "alg-s13-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rod Cutting DP Revenue",
        syllabusTopic: "Max Revenue Length 5",
        question: "A rod of length `5` has piece prices `p[1..5] = [2, 5, 7, 8, 10]` (`length 1->2, 2->5, 3->7, 4->8, 5->10`). What is the MAXIMUM total revenue obtained by cutting and selling the rod?",
        answer: 12,
        explanation: "Best split cuts `2 + 3` (`5 + 7 = 12`) or `1 + 2 + 2` (`2 + 5 + 5 = 12`). Maximum revenue = `12`."
      },
      {
        id: "alg-s13-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Coin Change Combinations vs Permutations Loop Order",
        syllabusTopic: "Loop Nesting Semantics",
        question: "Let `dp[0] = 1` and `dp[x] += dp[x - c]`. Comparing Loop Order I (`for c in coins: for x = c..T`) vs Loop Order II (`for x = 1..T: for c in coins`), what do `(Order I, Order II)` compute respectively?",
        options: [
          "(Total unordered coin combinations, Total ordered coin sequences/permutations)",
          "(Minimum coin count, Maximum coin count)",
          "(Ordered permutations, Unordered combinations)",
          "Both compute unordered combinations identically"
        ],
        answer: 0,
        explanation: "Adding coins one type at a time (`c` outer) enforces non-decreasing coin order (combinations); iterating sums outer allows picking ANY coin at each step (`1+2` distinct from `2+1`)."
      },
      {
        id: "alg-s13-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Coin Change Combinations Numerical",
        syllabusTopic: "Counting Ways for {1, 2, 5} -> 7",
        question: "Given unlimited coins of denominations `{1, 2, 5}`, how many distinct **unordered combinations** sum cleanly to `target = 7`?",
        answer: 6,
        explanation: "List: `(1*7)`, `(2+1*5)`, `(2*2+1*3)`, `(2*3+1)`, `(5+1*2)`, `(5+2)` -> exact `6` unordered combinations."
      },
      {
        id: "alg-s13-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Subset Sum & Partition Reductions",
        syllabusTopic: "Target Sum, Partition & Count Subsets",
        question: "Which DP reductions cleanly transform into **0/1 Subset Sum** (`array A` of non-negative ints, sum `S`)?",
        options: [
          "**Equal Subset Partition**: feasible iff `S` is even AND a subset sums to `S / 2`",
          "**Minimum Subset Sum Difference**: minimize `S - 2 * s` over all reachable `dp[s] == true` with `s <= floor(S / 2)`",
          "**Target Sum (`assign + or - before each A[i] to hit D`)**: equals counting subsets summing to `(S + D) / 2` (when `(S + D)` is non-negative & even)",
          "**Unbounded Rod Cutting**: uses strictly 0/1 item uniqueness"
        ],
        answer: [0, 1, 2],
        explanation: "Rod cutting allows repeating identical piece lengths (`Unbounded`), unlike 0/1 Subset Sum."
      },
      {
        id: "alg-s13-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Exact Subset Sum Count",
        syllabusTopic: "Counting Subsets Reaching 10",
        question: "How many distinct subsets of `{2, 3, 5, 6, 8, 10}` sum to EXACTLY `10`?",
        answer: 3,
        explanation: "Valid subsets: `{10}`, `{2, 8}`, and `{2, 3, 5}` (`3` subsets total)."
      },
      {
        id: "alg-s13-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Coins Non-Canonical DP",
        syllabusTopic: "Coins {1, 5, 6, 9} Target 11",
        question: "What is the MINIMUM number of coins needed from unlimited `{1, 5, 6, 9}` to make exact change for `11`?",
        answer: 2,
        explanation: "`5 + 6 = 11` uses `2` coins (beating greedy `9 + 1 + 1 = 3`)."
      },
      {
        id: "alg-s13-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subset Sum Bitset Speedup",
        syllabusTopic: "O(N * S / w) Bitwise Optimization",
        question: "In standard C++, how can boolean 0/1 Subset Sum reachability (`bool dp[S+1]`) run ~`64x` faster than an `O(n * S)` loop using a bitset `b`?",
        options: [
          "`b |= (b << A[i]);` shifts and ORs all reachable sums simultaneously word-by-word (`O(n * S / 64)`!)",
          "`b &= (b >> A[i]);`",
          "`b ^= A[i];`",
          "Replaces Subset Sum with `O(log S)` search"
        ],
        answer: 0,
        explanation: "Shifting bitmask `b` left by `x` computes `{s + x | s in b}` across 64 bits per CPU instruction!"
      },
      {
        id: "alg-s13-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Partition Difference",
        syllabusTopic: "Balanced 2-Way Set Split",
        question: "Partition `{1, 6, 11, 5}` into two disjoint subsets `S1, S2` minimizing `|sum(S1) - sum(S2)|`. What is that minimum possible difference?",
        answer: 1,
        explanation: "Total sum = `23`. Optimal split `{11}` vs `{1, 6, 5}` gives `|12 - 11| = 1`."
      },
      {
        id: "alg-s13-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Egg Drop Optimal DP Formulation",
        syllabusTopic: "Minimax Recurrence Max(Break, Survive)",
        question: "In the Egg Drop DP (`e` eggs, `f` floors), dropping an egg at floor `x` (`1 <= x <= f`) breaks with remaining subproblem `(e - 1, x - 1)` OR survives with `(e, f - x)`. Which operator combines the two branches before choosing the best `x`?",
        options: [
          "`dp[e][f] = min_{x} ( 1 + min(dp[e-1][x-1], dp[e][f-x]) )`",
          "`dp[e][f] = min_{x} ( 1 + max(dp[e-1][x-1], dp[e][f-x]) )` (worst-case adversary over break/survive!)",
          "`dp[e][f] = max_{x} ( dp[e-1][x-1] + dp[e][f-x] )`",
          "`dp[e][f] = dp[e-1][x] + 1`"
        ],
        answer: 1,
        explanation: "Because nature chooses the worst outcome (`max` of break vs survive), the player picks floor `x` minimizing that worst case (`min_x (1 + max(...))`)."
      },
      {
        id: "alg-s13-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Two-Egg 100-Floor Bound",
        syllabusTopic: "Classical 2-Egg Min Worst-Case Drops",
        question: "With `2` identical eggs and a `10`-floor building, what is the MINIMUM worst-case number of drops needed to find the critical floor (`k(k+1)/2 >= 10`)?",
        answer: 4,
        explanation: "Drop 1st egg at floors `4, 7, 9, 10`: `4*(4 + 1) / 2 = 10` floors covered cleanly in `4` worst-case drops."
      },
      {
        id: "alg-s13-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Rod Cutting & Partition Properties",
        syllabusTopic: "Symmetry & Base Cases",
        question: "Which DP properties for Rod Cutting & Subset Problems hold?",
        options: [
          "Cutting a rod of length `n` has `2^(n - 1)` brute-force cut combinations across `n - 1` potential cut points, reduced to `O(n^2)` by DP",
          "Ordered Coin Change (`permutations` to sum `T`) works with `amount` as the OUTER loop",
          "Unbounded Knapsack 1D `dp[w]` loop runs `w = wt[i]` FORWARD up to `W`",
          "Subset Sum on arbitrary negative + positive numbers trivially works with array index `[0..sum]` without shifting"
        ],
        answer: [0, 1, 2],
        explanation: "Negative sums require offsetting indices by `|minPossibleSum|` or hashing reachable values."
      },
      {
        id: "alg-s13-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Egg Drop Moves-First DP State",
        syllabusTopic: "O(E * M) Inverted DP Max Floors",
        question: "Instead of `dp[e][f]` (`O(e * f^2)`), inverting the Egg Drop DP to `maxFloors[m][e] = max floors testable with m moves and e eggs` gives recurrence `maxFloors[m][e] = 1 + maxFloors[m-1][e-1] + maxFloors[m-1][e]`. How fast does it solve `f = 10^9, e = 30`?",
        options: [
          "`O(e * f)`",
          "`O(e * log f)` (`m <= ceil(log2(f+1))` steps!)",
          "`O(f^2)`",
          "`O(2^e)`"
        ],
        answer: 1,
        explanation: "With `e >= log2 f`, doubling clears `10^9` within `m <= 30` moves -> ~`900` total ops (`O(e log f)`)!"
      },
      {
        id: "alg-s13-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Target Sum +/- Ways",
        syllabusTopic: "Counting +/- Assignments",
        question: "Array `[1, 1, 1, 1, 1]` (`5` ones). Assigning `+` or `-` before every element, how many expressions evaluate to `+3`?",
        answer: 5,
        explanation: "Need `(+count) - (-count) = 3` with `sum = 5`, i.e., `4` pluses and `1` minus -> `C(5, 1) = 5` ways."
      },
      {
        id: "alg-s13-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Word Break DP Complexity",
        syllabusTopic: "String Dictionary Segmentation",
        question: "Checking if a string `s` of length `n` can be segmented into dictionary words (`maxWordLen L`, `O(1)` hash lookup) via DP `canBreak[i]` runs in time:",
        options: ["`O(n)`", "`O(n * min(n, L))` (or `O(n^2)` bounded by `L` slice lengths!)", "`O(2^n)`", "`O(n^3)` minimum"],
        answer: 1,
        explanation: "Each prefix `i` checks up to `min(i, L)` ending slices (using Trie or rolling hash in `O(n * L)`!)."
      },
      {
        id: "alg-s13-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Coin Change Ordered Sequences",
        syllabusTopic: "Permutations Reaching 4 Using {1, 2, 3}",
        question: "How many **ORDERED** sequences (permutations, where `1+2 != 2+1`) of coins `{1, 2, 3}` sum to `target = 4`?",
        answer: 7,
        explanation: "`dp[0]=1`, `dp[1]=1`, `dp[2]=1+1=2`, `dp[3]=1+1+2=4`, `dp[4] = dp[3]+dp[2]+dp[1] = 4 + 2 + 1 = 7`!"
      },
      {
        id: "alg-s13-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subset Sum NP-Completeness vs P",
        syllabusTopic: "Small Unary Weights vs Huge Binary",
        question: "If every element in a Subset Sum array of length `n` is bounded by `<= n^2`, then Subset Sum is solvable in polynomial `O(n^3)` time. Why does this NOT prove `P = NP`?",
        options: [
          "NP-Completeness requires polynomial time in `log(W)` (arbitrary exponential-magnitude binary numbers!), NOT bounded unary `<= n^2`",
          "Arrays cannot exceed size `100`",
          "`O(n^3)` is exponential",
          "Subset Sum is undecidable"
        ],
        answer: 0,
        explanation: "Restricting weights polynomially removes the hard exponential bit-encoding instances that make general Subset Sum NP-Complete."
      },
      {
        id: "alg-s13-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Burst Balloons / Partition DP Max Score",
        syllabusTopic: "Number of Distinct Ways to Cut Rod Into Distinct Lengths?",
        question: "Better classic DP trace: Minimum Perfect Squares summing to `n = 12` (`dp[x] = min(1 + dp[x - j*j])`): `12` can be written as `9 + 1 + 1 + 1` (`4` squares) OR `4 + 4 + 4` (`3` squares). What is `dp[12] + dp[13]` (`13 = 9 + 4 = 2` squares)?",
        answer: 5,
        explanation: "`dp[12] = 3` (`4+4+4`) and `dp[13] = 2` (`9+4`). `3 + 2 = 5`."
      },
      {
        id: "alg-s13-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Integer Knapsack DP Table Size Trap",
        syllabusTopic: "Meet-in-the-Middle for n=40, W=10^15",
        question: "Suppose `n = 40` items have `weights <= 10^15` (so `O(n * W)` DP fails memory/time, and `2^40` brute force fails!). Which technique solves exact `0/1` Subset Sum/Knapsack cleanly in `~2^20` (`~10^6`) operations?",
        options: [
          "**Meet-in-the-Middle**: enumerate all `2^(n/2)` subsets of left & right halves separately, sort one half, and binary-search / two-pointer combine!",
          "Greedy value/weight sorting",
          "Bitset of length `10^15`",
          "Counting sort"
        ],
        answer: 0,
        explanation: "Meet-in-the-Middle halves the exponent (`O(n * 2^(n/2))` or `O(2^(n/2))`), solving `n = 40` regardless of `10^15` weights!"
      },
      {
        id: "alg-s13-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Rod Cutting Uncut Price Advantage",
        syllabusTopic: "When Not Cutting Wins",
        question: "Given rod prices `p[1..4] = [1, 5, 8, 9]`, what is the maximum revenue for a rod of length `4` (`cut into 2 + 2`)?",
        answer: 10,
        explanation: "`p[2] + p[2] = 5 + 5 = 10 > 9 = p[4]` (and `1+8 = 9`)."
      },
      {
        id: "alg-s13-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Coin & Partition Review",
        syllabusTopic: "Verified DP Recurrences",
        question: "Which DP recurrences are mathematically CORRECT?",
        options: [
          "Rod Cutting: `r[n] = max_{1 <= i <= n}(p[i] + r[n - i])` (`r[0] = 0`)",
          "Min Coins: `dp[x] = min_{c <= x}(1 + dp[x - c])` (`dp[0] = 0`, others `+INF`)",
          "Subset Sum: `dp[s] = dp[s] || dp[s - x]` (`dp[0] = true`, looping `s` backward for `0/1`)",
          "Coin Combinations (`unordered`): placing `x` as outer loop and `c` inner avoids overcounting permutations"
        ],
        answer: [0, 1, 2],
        explanation: "Placing `amount x` outer overcounts permutations (`1+2` AND `2+1`); `coin` MUST sit in the outer loop for combinations!"
      }
    ]
  },

  // =========================================================================
  // SET 14: Dynamic Programming III — Matrix Chain, LCS, Edit Distance & LIS
  // =========================================================================
  {
    setIndex: 13,
    title: "Set 14: Dynamic Programming III — MCM, LCS, Edit Distance & LIS",
    subtitle: "Covers interval MCM DP, Levenshtein Edit Distance, O(n log n) LIS Patience Sorting, Shortest Common Supersequence, and Palindromic Subsequences.",
    checklist: [
      "Interval DP diagonal filling order (`len = 2..n`) in Matrix Chain Multiplication (`O(n^3)`)",
      "Edit Distance (`Insert, Delete, Substitute`) vs LCS & Shortest Common Supersequence (`m + n - LCS`)",
      "`O(n log n)` LIS via binary-search `tails[]` vs Longest Bitonic Subsequence",
    ],
    traps: [
      "`tails[]` in `O(n log n)` LIS holds correct **length** and optimal minimal ending values, YET `tails[]` itself is NOT necessarily a valid subsequence!",
      "Strictly Increasing LIS replaces first element `>= x` (`lower_bound`), whereas Non-Decreasing LNDS replaces strictly `> x` (`upper_bound`)!",
    ],
    questions: [
      {
        id: "alg-s14-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Levenshtein Edit Distance",
        syllabusTopic: "Insert, Delete & Replace Cost 1",
        question: "Using single-character Insert (`cost 1`), Delete (`cost 1`), and Substitute (`cost 1`), what is the MINIMUM Edit Distance to transform `\"SUNDAY\"` into `\"SATURDAY\"`?",
        answer: 3,
        explanation: "`S` [match], insert `A` (+1), insert `T` (+1), `U` [match], replace `N->R` (+1), `D,A,Y` [match] -> `3` edits!"
      },
      {
        id: "alg-s14-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE MCM Table Filling Order",
        syllabusTopic: "Why Row-Major Fails Diagonal Interval DP",
        question: "In Matrix Chain Multiplication `m[i][j] = min_{i <= k < j} (m[i][k] + m[k+1][j] + p_{i-1} p_k p_j)`, in what order MUST `m[i][j]` be filled bottom-up (`1 <= i <= j <= n`)?",
        options: [
          "Increasing chain length `L = j - i + 1` from `2` up to `n` (or `i` decreasing `n..1` and `j` increasing `i..n`)",
          "Increasing `i = 1..n` and increasing `j = i..n`",
          "Increasing `i` from `1..n` and decreasing `j` from `n..i`",
          "Arbitrary order works"
        ],
        answer: 0,
        explanation: "`m[i][j]` depends on shorter intervals `[i..k]` (left) and `[k+1..j]` (strictly below!), so shorter lengths (`L = 2..n`) must finish first!"
      },
      {
        id: "alg-s14-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Longest Increasing Subsequence (LIS)",
        syllabusTopic: "Strictly Increasing Subsequence Length",
        question: "What is the length of the **Longest Strictly Increasing Subsequence (LIS)** of `[10, 9, 2, 5, 3, 7, 101, 18]`?",
        answer: 4,
        explanation: "`[2, 3, 7, 18]` (or `[2, 3, 7, 101]`) has length `4`."
      },
      {
        id: "alg-s14-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sequence DP Relationships",
        syllabusTopic: "LCS, SCS, Palindrome & Deletions",
        question: "Given strings `X` (length `m`) and `Y` (length `n`), which DP identities are **ALWAYS TRUE**?",
        options: [
          "Length of Shortest Common Supersequence `SCS(X, Y) = m + n - LCS(X, Y)`",
          "Minimum insertions + deletions (no substitutions) to convert `X -> Y` equals `m + n - 2 * LCS(X, Y)`",
          "Length of Longest Palindromic Subsequence `LPS(X) = LCS(X, reverse(X))`",
          "Minimum deletions to turn `X` into a palindrome equals `m - LCS(X, X)`"
        ],
        answer: [0, 1, 2],
        explanation: "`LCS(X, X) == m`, giving `0`; minimum deletions for palindrome is `m - LPS(X) = m - LCS(X, reverse(X))`!"
      },
      {
        id: "alg-s14-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE O(n log n) LIS Tails Array Caveat",
        syllabusTopic: "Patience Sorting Binary Search",
        question: "In the `O(n log n)` Patience-Sorting LIS algorithm updating `tails[]` via `lower_bound`, why might `tails[]` at the end NOT be a valid actual increasing subsequence even though `tails.length == LIS_length`?",
        options: [
          "It violates strict increase",
          "Later small elements overwrite earlier positions inside `tails[]` (e.g. `[2, 5, 1]` leaves `tails = [1, 5]`, even though `1` appeared AFTER `5`!)",
          "It forgets duplicates",
          "Binary search picks wrong midpoint"
        ],
        answer: 1,
        explanation: "To reconstruct the actual valid LIS sequence in `O(n log n)`, maintain a `parent[]` pointer storing the previous index from `tails_idx[pos - 1]` when updating!"
      },
      {
        id: "alg-s14-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Longest Palindromic Subsequence Numerical",
        syllabusTopic: "LPS Length of 'BBABCBCAB'",
        question: "What is the length of the **Longest Palindromic Subsequence (LPS)** of `\"BBABCBCAB\"`?",
        answer: 7,
        explanation: "`\"BABCBAB\"` (indices `0, 2, 3, 4, 5, 7, 8`) has length `7`."
      },
      {
        id: "alg-s14-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Hirschberg O(min(m,n)) Space LCS",
        syllabusTopic: "Linear-Space Sequence Alignment Reconstruction",
        question: "Compressing an `m x n` LCS DP table to 2 rows reconstructs length in `O(min(m, n))` space cleanly, yet loses backtracking pointers. **Hirschberg's Algorithm** recovers the actual LCS string in **`O(m * n)` time AND `O(min(m, n))` space** using:",
        options: [
          "Hash maps",
          "Divide-and-Conquer splitting `X` at `m / 2` and finding optimal split column `j*` in `Y` via forward + backward `O(n)`-space LCS score rows!",
          "Suffix Trees",
          "Greedy character matching"
        ],
        answer: 1,
        explanation: "`O(mn) + O(mn/2) + ... = 2 O(mn) = O(mn)` total time using only linear `O(min(m,n))` row buffers!"
      },
      {
        id: "alg-s14-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Distinct Subsequences DP Count",
        syllabusTopic: "Number of Ways T Appears in S",
        question: "How many **distinct index subsequences** of `S = \"rabbbit\"` equal `T = \"rabbit\"`?",
        answer: 3,
        explanation: "Two `'b'`s must be chosen from the `3` contiguous `'b'`s in `\"rabbbit\"`: `C(3, 2) = 3` ways."
      },
      {
        id: "alg-s14-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Strictly vs Non-Decreasing Patience Sort",
        syllabusTopic: "lower_bound vs upper_bound",
        question: "To adapt the `O(n log n)` LIS algorithm from **Strictly Increasing** (`a < b`) to **Non-Decreasing** (`a <= b`, allowing ties like `[2, 2, 5]`), change `tails[]` search from:",
        options: [
          "`upper_bound` to `lower_bound`",
          "`lower_bound` (first `>= x`) to **`upper_bound`** (first `> x`)",
          "Linear search to BFS",
          "Reverse array completely"
        ],
        answer: 1,
        explanation: "`upper_bound` allows `x == tails.back()` to append at the end instead of overwriting an equal tail, counting repeated equal elements cleanly!"
      },
      {
        id: "alg-s14-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MCM Parenthesization Catalan Count",
        syllabusTopic: "Total Ways for 5 Matrices",
        question: "In Matrix Chain Multiplication of `5` matrices `A1 * A2 * A3 * A4 * A5`, how many distinct full parenthesizations exist (`C_4`)?",
        answer: 14,
        explanation: "`C_{5 - 1} = C_4 = C(8, 4) / 5 = 70 / 5 = 14` distinct parenthesizations."
      },
      {
        id: "alg-s14-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sequence & Interval DP Bounds",
        syllabusTopic: "Time & Space Analysis",
        question: "Which complexity statements are TRUE (`|X| = m, |Y| = n`)?",
        options: [
          "Standard Levenshtein Edit Distance takes `O(m * n)` time and `O(min(m, n))` space (for scalar distance value)",
          "Computing LIS via naive DP (`dp[i] = 1 + max_{j<i, A[j]<A[i]} dp[j]`) takes `O(n^2)`, reducible to `O(n log n)` via Patience Sorting or Fenwick Tree",
          "Classic Matrix Chain Multiplication DP across `N` matrices takes `O(N^3)` time and `O(N^2)` space",
          "Longest Common Substring (`contiguous`) has the exact same DP recurrence when characters mismatch as Longest Common Subsequence (`non-contiguous`)"
        ],
        answer: [0, 1, 2],
        explanation: "On a mismatch (`X[i] != Y[j]`), Longest Common **Substring** resets `dp[i][j] = 0`, whereas **Subsequence** carries `max(dp[i-1][j], dp[i][j-1])`!"
      },
      {
        id: "alg-s14-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Longest Bitonic Subsequence",
        syllabusTopic: "LIS Front + LDS Back - 1",
        question: "How is **Longest Bitonic Subsequence** (first strictly increasing, then strictly decreasing) computed in `O(n^2)` or `O(n log n)`?",
        options: [
          "Run `LIS[i]` left-to-right AND `LDS[i]` right-to-left (`LIS ending at i` from right!), then maximize `LIS[i] + LDS[i] - 1`",
          "Multiply `LIS * LDS`",
          "Take `max(LIS)` + `max(LDS)`",
          "Sort the array first"
        ],
        answer: 0,
        explanation: "Every peak element `i` contributes cleanly to both sides (`subtract 1` so peak `A[i]` isn't counted twice)."
      },
      {
        id: "alg-s14-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MCM Non-Trivial Cells Count",
        syllabusTopic: "Entries Where i < j",
        question: "In an `N = 8`-matrix Matrix Chain DP table `m[1..8][1..8]`, base diagonal entries `m[i][i] = 0` require zero computation. How many upper-triangular subproblems `m[i][j]` (`1 <= i < j <= 8`) must actually be evaluated?",
        answer: 28,
        explanation: "`8 * 7 / 2 = 28` non-trivial subproblems."
      },
      {
        id: "alg-s14-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Longest Common Substring Reset",
        syllabusTopic: "Suffix-Length Matrix Tracking Global Max",
        question: "Why must Longest Common **Substring** return `max_{i,j} dp[i][j]` across the ENTIRE table instead of `dp[m][n]` (bottom-right corner)?",
        options: [
          "Because `dp[i][j]` only stores length of common **suffix** ending right at `X[i-1], Y[j-1]` (`0` on mismatch!), so the best contiguous match can end inside the interior",
          "Because `dp[m][n]` stores sum",
          "Strings must be reversed first",
          "Actually `dp[m][n]` always holds the answer"
        ],
        answer: 0,
        explanation: "If the last characters `X[m-1] != Y[n-1]` differ, `dp[m][n] = 0` even if an interior match had length 100!"
      },
      {
        id: "alg-s14-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Min Deletions to Sort Array",
        syllabusTopic: "Complement of LIS Length",
        question: "What is the MINIMUM number of elements to delete from `[5, 2, 8, 6, 3, 6, 9, 5]` (`8` items) so the remaining subsequence is strictly increasing?",
        answer: 4,
        explanation: "`LIS` is `[2, 3, 6, 9]` (length `4`), so `8 - 4 = 4` deletions minimum."
      },
      {
        id: "alg-s14-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Russian Doll Envelopes / 2D LIS",
        syllabusTopic: "Sort Width Asc + Height Desc Trick",
        question: "To find the longest nested chain of 2D envelopes `(w, h)` (`strict w1 < w2 AND h1 < h2`) in `O(n log n)`: why do we sort by `w` **ascending** AND break equal-`w` ties by sorting `h` **descending** before running 1D LIS on `h`?",
        options: [
          "Sorting equal-`w` heights descending prevents two envelopes with EQUAL width (`w1 == w2`) from both entering the same 1D increasing `h`-subsequence!",
          "To maximize total area",
          "Because 2D LIS only needs decreasing `h`",
          "Sorting `h` ascending also works identically"
        ],
        answer: 0,
        explanation: "Because `h` drops strictly across same-width ties (`[w, 10], [w, 5]`), an increasing `h`-LIS can pick AT MOST ONE envelope per distinct `w`!"
      },
      {
        id: "alg-s14-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE SCS Length Formula Application",
        syllabusTopic: "Supersequence Numerical",
        question: "Two strings `X` (length `11`) and `Y` (length `9`) share a Longest Common Subsequence of length `5`. What is the exact length of their **Shortest Common Supersequence**?",
        answer: 15,
        explanation: "`SCS = |X| + |Y| - LCS = 11 + 9 - 5 = 15`."
      },
      {
        id: "alg-s14-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE LCS to LIS Reduction on Distinct Keys",
        syllabusTopic: "O(n log n) LCS When Elements Distinct",
        question: "When string `A` has NO duplicate characters (permutation of length `n`), `LCS(A, B)` can be computed faster than `O(m*n)` in `O((m + n) log n)` by:",
        options: [
          "Mapping each char in `B` to its index in `A` (`pos[c]`, skipping chars absent from `A`) and running **`O(n log n)` Patience LIS**",
          "Using Edit Distance directly",
          "Running Kruskal MST",
          "Impossible faster than `O(mn)`"
        ],
        answer: 0,
        explanation: "Matching `B`'s character positions in ascending index order of `A` directly transforms `LCS` into `LIS` (`Hunt-Szymanski` idea)!"
      },
      {
        id: "alg-s14-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Insertions to Make Palindrome",
        syllabusTopic: "Symmetry Deletions = Insertions",
        question: "What is the MINIMUM number of character insertions needed anywhere in `\"ABCDA\"` to transform it into a palindrome?",
        answer: 2,
        explanation: "`LPS(\"ABCDA\") = 3` (`\"ABA\"`, `\"ACA\"`, `\"ADA\"`), so `5 - 3 = 2` insertions (`\"ABCDCBA\"` or `\"ADCBCDA\"`)."
      },
      {
        id: "alg-s14-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sequence & Interval DP Audit",
        syllabusTopic: "Algorithm Selection Matrix",
        question: "Which DP complexity pairings are TRUE (`|X| = |Y| = n`)?",
        options: [
          "MCM (`N` matrices): `O(N^3)` time (`Hu-Shing` optimal `O(N log N)` specialized)",
          "LIS (`N` numbers): `O(N log N)` time and `O(N)` space",
          "Edit Distance (`2` strings len `n`): `O(n^2)` time",
          "LCS of `3` arbitrary strings of length `n`: `O(n^2)` worst-case time cleanly"
        ],
        answer: [0, 1, 2],
        explanation: "3-string LCS requires a 3D DP table `dp[i][j][k]` taking `O(n^3)` time (and `k`-string LCS is NP-Hard!)."
      }
    ]
  },

  // =========================================================================
  // SET 15: Dynamic Programming IV — OBST, DAG DP, Bitmask & Tree DP
  // =========================================================================
  {
    setIndex: 14,
    title: "Set 15: Dynamic Programming IV — OBST, DAG DP, Bitmask & Tree DP",
    subtitle: "Covers Knuth-Yao OBST O(n^2) speedup, Held-Karp Bitmask TSP, Tree DP (MIS/Diameter), SOS 3^n submasking, and Weighted Intervals.",
    checklist: [
      "Optimal BST `O(n^3)` -> Knuth optimization `O(n^2)` (`root[i][j-1] <= root[i][j] <= root[i+1][j]`)",
      "Bitmask DP (`Held-Karp TSP O(n^2 2^n)`, `Submask loop O(3^n)`)",
      "Tree DP (`Max Independent Set`, `Rerooting DP`) & Weighted Job Scheduling (`O(n log n)`)",
    ],
    traps: [
      "Iterating over EVERY submask of EVERY mask `for (m=0; m<(1<<n); m++) for (s=m; s; s=(s-1)&m)` visits exact `3^n` states total — NOT `4^n`!",
      "Standard OBST adds `sum(freq[i..j])` once per level to lift children 1 step deeper (`O(n^3)`, or `O(n^2)` via Knuth's root monotonicity).",
    ],
    questions: [
      {
        id: "alg-s15-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Submask Enumeration 3^n Sum",
        syllabusTopic: "Exact Bitmask Loop Iterations",
        question: "In Bitmask DP, iterating over every submask `sub` of every `5`-bit mask `mask in [0..31]` evaluates `sum_{mask=0}^{31} 2^(popcount(mask))` states (including empty submask `0`). Exactly how many `(mask, sub)` pairs are visited?",
        answer: 243,
        explanation: "By binomial theorem `(1 + 2)^n = 3^n`: each bit independently belongs to neither (`0/0`), `mask` only (`1/0`), or both (`1/1`) -> `3^5 = 243` pairs!"
      },
      {
        id: "alg-s15-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Held-Karp TSP Bitmask DP",
        syllabusTopic: "Exponential Speedup Over n!",
        question: "Using Held-Karp Bitmask DP (`dp[mask][last]`) instead of `O(n!)` brute force improves exact Travelling Salesman Problem (`n` cities) time and space complexity to:",
        options: [
          "Time `O(n * 2^n)`, Space `O(2^n)`",
          "Time `O(n^2 * 2^n)`, Space `O(n * 2^n)`",
          "Time `O(3^n)`, Space `O(2^n)`",
          "Time `O(n^3)`, Space `O(n^2)`"
        ],
        answer: 1,
        explanation: "`2^n` subsets × `n` ending cities (`O(n 2^n)` states) × `n` transitions per state = `O(n^2 * 2^n)` time!"
      },
      {
        id: "alg-s15-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Weighted Interval Scheduling DP",
        syllabusTopic: "Profit Maximization Non-Overlapping",
        question: "Six weighted jobs `(start, end, profit)`: `(1,3,5), (2,5,6), (4,6,5), (6,7,4), (5,8,11), (7,9,2)`. What is the MAXIMUM total profit achievable from mutually non-overlapping jobs?",
        answer: 17,
        explanation: "Optimal subset picks `(2, 5, 6)` + `(5, 8, 11)` -> total profit `6 + 11 = 17` (exceeding `5 + 5 + 4 + 2 = 16`)."
      },
      {
        id: "alg-s15-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Tree DP & Bitmask Invariants",
        syllabusTopic: "MIS on Trees, Knuth & Rerooting",
        question: "Which Dynamic Programming techniques & bounds are TRUE?",
        options: [
          "Maximum Weight Independent Set on a tree (`dp[u][include]`) solves cleanly in linear `O(V)` time",
          "Knuth's Optimization lowers standard `O(n^3)` OBST construction to `O(n^2)` using root-index monotonicity",
          "Weighted Interval Scheduling runs in `O(n log n)` by sorting by `finish` time and Binary Searching `lastNonConflicting(i)`",
          "Bitmask DP (`dp[mask]`) stays polynomial in `n` up to `n = 1000`"
        ],
        answer: [0, 1, 2],
        explanation: "Bitmask DP scales as `O(2^n)`, only feasible up to `n <= ~20..22` (never `n = 1000`)."
      },
      {
        id: "alg-s15-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Parenthesization Ways",
        syllabusTopic: "Interval DP for Truth Count",
        question: "In the Boolean expression `T | T & F ^ T` (`|`: OR, `&`: AND, `^`: XOR), how many of the `5` distinct parenthesizations evaluate to `TRUE`?",
        answer: 4,
        explanation: "Only `(T | (T & F)) ^ T = T ^ T = F` is false; the remaining `4` parenthesizations evaluate to `TRUE`."
      },
      {
        id: "alg-s15-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum Independent Set Tree DP",
        syllabusTopic: "Weighted Tree Non-Adjacent Choice",
        question: "In a `6`-node star tree (`center = node 0` with weight `10`, connected directly to `5` leaves each of weight `3`), no edge can have both endpoints selected. What is the Maximum Weight Independent Set value?",
        answer: 15,
        explanation: "Root excluded leaves `sum = 5 * 3 = 15`, beating root included (`10`) -> `15`."
      },
      {
        id: "alg-s15-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Optimal BST Expected Search Cost",
        syllabusTopic: "Adding Subtree Weights on Level Push",
        question: "In Optimal Binary Search Tree DP, `cost[i][j] = min_{r in i..j}(cost[i][r-1] + cost[r+1][j]) + sum_{k=i}^{j} freq[k]`. Why is `+ sum(freq[i..j])` added identically regardless of which root `r` is picked?",
        options: [
          "To normalize probabilities to 1",
          "Because placing `r` as the root pushes BOTH left (`[i..r-1]`) and right (`[r+1..j]`) subtrees down by `1` level AND compares `r` once at level 1, adding `1 * freq[k]` to every key in `[i..j]`!",
          "Because unsuccessful searches cost zero",
          "Only to account for AVL balance"
        ],
        answer: 1,
        explanation: "Every key in `[i..j]` increases its access comparison depth by exact `+1` relative to the root split, factoring out `sum(freq[i..j])` cleanly!"
      },
      {
        id: "alg-s15-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE OBST Numerical 3 Keys",
        syllabusTopic: "Exact Optimal Search Cost",
        question: "Sorted keys `[10, 20, 30]` have search frequencies `[34, 8, 50]` (ignore dummy fail probs; `depth(root) = 1` comparison!). What is the MINIMUM weighted search comparison cost `sum(freq * depth)` over all `5` BSTs?",
        answer: 142,
        explanation: "Try `30` as root -> `10` left -> `20` right (`depth(30)=1, depth(10)=2, depth(20)=3`): `50*1 + 34*2 + 8*3 = 50 + 68 + 24 = 142`! Check root `10` (`34*1 + 50*2 + 8*3 = 158`), root `20` (`8*1 + 50*2 + 34*2 = 176`). Minimum = `142`!"
      },
      {
        id: "alg-s15-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE SOS (Sum Over Subsets) DP Complexity",
        syllabusTopic: "Replacing 3^n With n * 2^n",
        question: "For `n = 20`, enumerating submasks `3^20 approx 3.48 * 10^9` times out. How fast does **SOS (Sum Over Subsets) DP** (`for i = 0..n-1: for mask = 0..(1<<n)-1`) aggregate subset sums over `2^n` masks?",
        options: [
          "`O(2^n)` strictly",
          "`O(n * 2^n)` (`20 * 10^6 approx 2 * 10^7` ops — `170x` faster than `3^n`!)",
          "`O(4^n)`",
          "`O(n^2 * 2^n)`"
        ],
        answer: 1,
        explanation: "Processing 1 bit dimension at a time accumulates hypercube prefix sums across `n` bit axes in `Theta(n * 2^n)`!"
      },
      {
        id: "alg-s15-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Longest Directed Path in Weighted DAG",
        syllabusTopic: "Topological Edge Relaxation Max",
        question: "Weighted DAG on `5` vertices `{1..5}` has directed edges `(u, v, w)`: `(1,2,3), (1,3,6), (2,3,4), (2,4,4), (2,5,11), (3,4,8), (3,5,2), (4,5,-4)`. Find the length of the **LONGEST directed path** starting at `1` ending at ANY vertex?",
        answer: 15,
        explanation: "Topological longest distances from `1`: `d[1]=0`, `d[2]=3`, `d[3]=max(6, 3+4)=7`, `d[4]=max(3+4, 7+8)=15`, `d[5]=max(14, 9, 15-4=11)=14`. Global longest path ends at `4` with length `15` (`1 -> 2 -> 3 -> 4`)."
      },
      {
        id: "alg-s15-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Bitmask State Reduction Tricks",
        syllabusTopic: "Assignment, Hamilton & Coloring",
        question: "Which exponential combinatorial problems convert cleanly into Bitmask DP (`O(poly(n) * 2^n)`)?",
        options: [
          "Minimum-cost Job Assignment matching `n` workers to `n` jobs (`dp[mask]` where `worker_id = popcount(mask)` drops `n` factor -> `O(n * 2^n)`!)",
          "Detecting / Counting **Hamiltonian Paths** in a general `n`-vertex graph (`dp[mask][v]` in `O(n^2 * 2^n)`)",
          "Exact Minimum Graph Coloring / Clique Partition via SOS (`O(n * 2^n)` / `O(3^n)`)",
          "Minimum Spanning Tree of an `n = 1000` vertex graph"
        ],
        answer: [0, 1, 2],
        explanation: "MST runs directly in polynomial `O(E log V)` Greedy — never needing exponential Bitmask DP!"
      },
      {
        id: "alg-s15-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Tree Rerooting DP Technique",
        syllabusTopic: "All-Roots Distance Sum in O(V)",
        question: "Computing `sum_of_distances(root)` from **EVERY** vertex `r in V` as root in a `V`-node tree naively takes `O(V^2)`. How does **Rerooting Tree DP** solve it for ALL `V` vertices in `O(V)`?",
        options: [
          "Run `V` BFS passes in parallel",
          "Pass 1 computes `subtreeSize[u]` & `distSum[0]` rooted at `0`; Pass 2 pushes root from `u -> v` via `ans[v] = ans[u] - size[v] + (V - size[v])`!",
          "Use Floyd-Warshall",
          "Sort vertices by degree"
        ],
        answer: 1,
        explanation: "Shifting root across edge `(u, v)` brings `size[v]` nodes 1 step closer (`-size[v]`) and pushes `V - size[v]` nodes 1 step farther (`+V - size[v]`) in `O(1)`!"
      },
      {
        id: "alg-s15-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bitmask Assignment Worker Cost",
        syllabusTopic: "3-Worker 3-Task Bitmask Optimum",
        question: "Three workers `{0,1,2}` must each take 1 distinct task `{0,1,2}` with cost matrix `W0: [9, 2, 7]`, `W1: [6, 4, 3]`, `W2: [5, 8, 1]`. What is the MINIMUM total assignment cost?",
        answer: 9,
        explanation: "Optimal assignment chooses `W0 -> Task 1` (`2`), `W1 -> Task 0` (`6`), `W2 -> Task 2` (`1`), yielding total `2 + 6 + 1 = 9`."
      },
      {
        id: "alg-s15-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Digit DP / State Compression",
        syllabusTopic: "Bounded Prefix Tightness Flag",
        question: "In **Digit DP** counting integers in `[0 .. R]` satisfying digit properties (e.g. sum of digits = `K`, no adjacent equal digits), why is boolean flag `tight` (`is_prefix_matched`) required in state `(pos, sum, tight)`?",
        options: [
          "Prevents negative counts",
          "Determines whether the current digit choice at `pos` is capped at `R[pos]` (`tight = true`) or ranges freely over `0..9` (`tight = false` -> reusable across ranges!)",
          "Tracks leading zeros only",
          "Converts base 10 to binary"
        ],
        answer: 1,
        explanation: "Only `tight = false` unconstrained suffixes are shared cleanly across upper-bound computations (`[0..R]`)."
      },
      {
        id: "alg-s15-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting BST Topologies With Tree DP",
        syllabusTopic: "Vertex Cover on Tree Minimum Size",
        question: "In a `7`-node Complete Binary Tree (`root 1 -> children 2, 3`, `2 -> 4, 5`, `3 -> 6, 7`), what is the MINIMUM size of a **Vertex Cover** (subset `S` touching every edge of the tree)?",
        answer: 2,
        explanation: "Picking ONLY internal children `{2, 3}` (`2` vertices) covers `(1,2), (2,4), (2,5), (1,3), (3,6), (3,7)` — ALL `6` tree edges!"
      },
      {
        id: "alg-s15-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Divide-and-Conquer DP Optimization",
        syllabusTopic: "Opt-Pointer Monotonicity Speedup",
        question: "When partitioning an array into `K` blocks (`dp[k][i] = min_{j < i}(dp[k-1][j] + cost(j+1, i))`) satisfies the quadrangle inequality (`opt[k][i] <= opt[k][i+1]`), **Divide-and-Conquer DP optimization** lowers runtime from `O(K * N^2)` down to:",
        options: ["`O(K * N)`", "`O(K * N log N)`", "`O(N^2)`", "`O(K^2 * N)`"],
        answer: 1,
        explanation: "Computing `mid` first restricts left/right sub-ranges `[L..mid-1]` and `[mid+1..R]` to disjoint halves of `[optL..optR]` (`O(N log N)` per layer `k` -> `O(K N log N)`!)."
      },
      {
        id: "alg-s15-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Held-Karp Bitmask Count of States",
        syllabusTopic: "Exact State Table Dimensions",
        question: "For Held-Karp TSP fixing starting vertex `0` and computing `dp[mask][u]` over all subsets containing vertex `0` plus remaining `7` vertices (`N = 8` total vertices, `u != 0`), `mask` spans `2^7 = 128` subsets (`mask` includes `0`) and `u` can be any of `7` cities. Total table entries = `128 * 7 =`:",
        answer: 896,
        explanation: "WLOG fix city `0` at start: `128 * 7 = 896` DP states."
      },
      {
        id: "alg-s15-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE DAG Shortest/Longest Memoization Safety",
        syllabusTopic: "Why Cycles Crash Top-Down DP",
        question: "Running naive top-down DP `solve(u) = max(w(u,v) + solve(v))` on a graph that unexpectedly contains a cycle causes:",
        options: [
          "Instant zero return",
          "Infinite recursion / stack overflow because `solve(u)` calls itself circularly before finishing!",
          "Kruskal fallback",
          "Wrong modulo result only"
        ],
        answer: 1,
        explanation: "Top-down DP requires an acyclic dependency DAG; cycles require tracking SCCs/shortest-path relaxation (Bellman-Ford) or bitmask state."
      },
      {
        id: "alg-s15-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Tree Rerooting Distance Sum Root vs Leaf",
        syllabusTopic: "Total Edge-Hops From Node 0 & Node 1",
        question: "Given a `4`-vertex path tree `0 - 1 - 2 - 3` (all edges weight `1`), let `sumDist(u)` be the sum of distances from `u` to all other vertices (`e.g. sumDist(0) = 1 + 2 + 3 = 6`). Compute `sumDist(0) + sumDist(1)`:",
        answer: 10,
        explanation: "`sumDist(0) = 1 + 2 + 3 = 6`. Rerooting to `1`: `ans[1] = 6 - size(1=3) + (4 - 3) = 6 - 3 + 1 = 4` (`1 + 0 + 1 + 2 = 4`). `6 + 4 = 10`."
      },
      {
        id: "alg-s15-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Advanced DP Paradigms Summary",
        syllabusTopic: "OBST, Tree DP, SOS & Weighted Intervals",
        question: "Which advanced DP facts are TRUE?",
        options: [
          "Weighted Interval Scheduling combines Finish-Time sorting + Binary Search `p(i)` + 1D DP in `O(n log n)`",
          "Knuth's optimization cuts OBST DP from `O(n^3)` down to `O(n^2)`",
          "SOS DP aggregates functions over all `2^n` subsets in `O(n * 2^n)` rather than `O(3^n)`",
          "Every NP-Hard graph problem becomes polynomial via Tree DP even on general non-tree cyclic graphs"
        ],
        answer: [0, 1, 2],
        explanation: "Linear Tree DP relies strictly on treewidth-1 acyclicity (general cyclic graphs remain NP-Hard unless parameterized by bounded treewidth!)."
      }
    ]
  },

  // =========================================================================
  // SET 16: Graph Traversals — BFS/DFS Edge Proofs, SCCs, Bridges & Toposort
  // =========================================================================
  {
    setIndex: 15,
    title: "Set 16: Graph Traversals — DFS Edge Proofs, SCCs, Bridges & Topo-Sort",
    subtitle: "Covers directed/undirected DFS timestamps, counting topological orders, Kosaraju/Tarjan SCCs, articulation points, bridges, and 2-SAT.",
    checklist: [
      "Parenthesis Theorem (`nested [d, f]` iff descendant) & White-Path Theorem",
      "Directed DFS Back-edges <=> Cycles; Tarjan Bridges (`low[v] > d[u]`) & Articulation Points",
      "Kahn's & DFS Topological Sort, Condensation DAG of SCCs, and 2-SAT implication SCCs",
    ],
    traps: [
      "Root of a DFS tree is an Articulation Point **if and only if** it has `>= 2` independent children in the **DFS tree** (NOT merely degree `>= 2` in `G`!).",
      "A DAG has a UNIQUE topological sort iff consecutive vertices in topological order share a directed edge (Hamiltonian directed path).",
    ],
    questions: [
      {
        id: "alg-s16-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Articulation Points & Bridges Count",
        syllabusTopic: "Barbell Graph Weak Links",
        question: "Two vertex-disjoint triangles `{1-2-3-1}` and `{4-5-6-4}` are connected by ONE single undirected bridge edge `(3, 4)` (`7` edges total on `6` vertices). What is `(number of Bridges) * 10 + (number of Articulation Points)`?",
        answer: 12,
        explanation: "Only edge `(3, 4)` is a Bridge (`1`). Removing `3` or `4` disconnects the triangles (`2` Articulation Points: `3, 4`). `1 * 10 + 2 = 12`!"
      },
      {
        id: "alg-s16-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Root Articulation Point Trap",
        syllabusTopic: "Why Degree >= 2 At Root Fails",
        question: "In Tarjan's Articulation Point algorithm, why is the DFS **root** vertex `r` tested differently from non-root vertices (`root` cut criterion vs `low[v] >= disc[u]`)?",
        options: [
          "Root has no `disc` timestamp",
          "`r` is an articulation point IF AND ONLY IF `r` has **`>= 2` children strictly inside the DFS spanning tree** (all back edges from `r`'s subtrees terminate at `r` -> `low[v] >= disc[r]` trivially holds even for 1 child!)",
          "Root is NEVER an articulation point",
          "Root must have odd degree"
        ],
        answer: 1,
        explanation: "Every child `v` of `r` satisfies `low[v] >= disc[r] = 1` automatically! Thus `r` disconnects `G` ONLY if DFS explores `>= 2` disconnected tree branches out of `r`."
      },
      {
        id: "alg-s16-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Topological Orderings",
        syllabusTopic: "Diamond DAG Permutations",
        question: "How many distinct valid topological orderings exist for the `6`-vertex DAG with edges `{1->2, 1->3, 2->4, 3->4, 4->5, 4->6}`?",
        answer: 4,
        explanation: "`1` must be 1st (`1` way). `{2, 3}` precede `4` in `2!` orders (`2,3` or `3,2`). `4` must precede `{5, 6}` (`1` way). `{5, 6}` finish in `2!` orders (`5,6` or `6,5`). Total = `1 * 2 * 1 * 2 = 4`!"
      },
      {
        id: "alg-s16-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Parenthesis & White-Path DFS Theorems",
        syllabusTopic: "Directed Graph DFS Invariants",
        question: "For any directed graph `G` explored by DFS (`[d[u], f[u]]` discovery & finish timestamps), which statements are ALWAYS true?",
        options: [
          "For any two vertices `u != v`, intervals `[d[u], f[u]]` and `[d[v], f[v]]` are either completely disjoint OR strictly nested (`Parenthesis Theorem`)",
          "Edge `(u, v)` is a **Back Edge** iff `[d[u], f[u]]` lies strictly INSIDE `[d[v], f[v]]` (`d[v] < d[u] < f[u] < f[v]`)",
          "In a DAG, every edge `(u, v)` satisfies `f[u] > f[v]` cleanly",
          "Edge `(u, v)` is a Cross Edge iff `v` is an ancestor of `u`"
        ],
        answer: [0, 1, 2],
        explanation: "Cross edges connect completely disjoint intervals (`f[v] < d[u]`), NEVER ancestors (`Back` edges connect to ancestors)."
      },
      {
        id: "alg-s16-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE 2-SAT via Implication Graph SCC",
        syllabusTopic: "Satisfiability Criterion in O(V + E)",
        question: "A 2-SAT formula builds a directed Implication Graph where clause `(a OR b)` adds `~a -> b` and `~b -> a` (`2n` vertices). The 2-SAT instance is **UNSATISFIABLE** if and only if:",
        options: [
          "The graph contains ANY cycle",
          "There exists some variable `x` such that `x` AND its negation `~x` lie in the **exact same Strongly Connected Component (SCC)**",
          "Total clauses exceed `2n`",
          "Graph is disconnected"
        ],
        answer: 1,
        explanation: "Lying in the same SCC proves `x =>* ~x` AND `~x =>* x` simultaneously (impossible!) — solvable linearly via Tarjan/Kosaraju in `O(n + m)`!"
      },
      {
        id: "alg-s16-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number of SCCs After Merging",
        syllabusTopic: "Condensation DAG Source/Sink Links",
        question: "Consider a `7`-vertex directed graph `{1..7}` with edges: `1->2, 2->3, 3->1, 3->4, 4->5, 5->4, 5->6, 6->7`. Adding WHICH minimum number of extra directed edges makes the ENTIRE `7`-vertex graph a SINGLE Strongly Connected Component (`7->1` closes everything into 1 cycle!)?",
        answer: 1,
        explanation: "Condensation DAG is a linear chain of SCCs: `{1,2,3} -> {4,5} -> {6} -> {7}`. Adding ONE single feedback edge `(7 -> 1)` collapses all 4 SCCs into `1` SCC!"
      },
      {
        id: "alg-s16-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Bipartite Checking & Odd Cycles",
        syllabusTopic: "2-Colorability Proof",
        question: "Which statement correctly links BFS/DFS tree levels to Bipartiteness in an undirected graph `G`?",
        options: [
          "`G` is Bipartite iff `G` has an even number of vertices",
          "`G` is Bipartite iff NO same-level BFS edge `(u, v)` (`level[u] == level[v]`) exists anywhere in ANY connected component (`no odd cycles`)",
          "`G` is Bipartite iff `G` has `<= V` edges",
          "Every planar graph is Bipartite"
        ],
        answer: 1,
        explanation: "A same-level BFS edge creates a shortest odd cycle with their LCA; conversely, alternating BFS level parities (`0/1`) validly 2-colors any odd-cycle-free graph!"
      },
      {
        id: "alg-s16-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Lexicographically Smallest Topological Sort",
        syllabusTopic: "Min-Heap Kahn Trace",
        question: "DAG on vertices `{1..6}` has directed edges `{6->1, 6->3, 5->1, 5->2, 3->4, 4->2}`. Using Kahn's algorithm with a **Min-Heap** (always popping the SMALLEST available indegree-0 vertex), what `6`-digit integer does the topological order form?",
        answer: 561342,
        explanation: "Initial indeg-0: `{5, 6}`. Pop `5` (edges `5->1, 5->2`: `1` drops to 1 (`6->1` left), `2` drops to 1). Available: `{6}`. Pop `6` (edges `6->1, 6->3`: BOTH `1` and `3` drop to 0!). Available: `{1, 3}`. Pop `1`. Available: `{3}`. Pop `3` (`3->4` frees `4`). Pop `4` (`4->2` frees `2`). Pop `2` -> `5 6 1 3 4 2` -> `561342`!"
      },
      {
        id: "alg-s16-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DFS Topological Sort Mistake",
        syllabusTopic: "Why Postorder Reverse NOT Preorder",
        question: "Why does outputting **Preorder** (`discovery` time) instead of **Reverse Postorder** (`decreasing finish` time) FAIL to produce a valid Topological Ordering of a DAG?",
        options: [
          "Preorder ignores edges",
          "If edge `u -> v` exists and DFS starts at `v` first (`v` finishes, then outer loop visits `u`), Preorder emits `v` BEFORE `u`, whereas finishing times guarantee `f[u] > f[v]` ALWAYS!",
          "Preorder runs in `O(V^2)`",
          "Reverse Postorder fails when `V` is odd"
        ],
        answer: 1,
        explanation: "No matter which root starts DFS, every DAG edge `u -> v` guarantees `v` finishes BEFORE `u` (`f[u] > f[v]`), making decreasing finish order universally valid!"
      },
      {
        id: "alg-s16-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Cross & Forward Edges in Fixed DFS",
        syllabusTopic: "Edge Classification on Explicit Graph",
        question: "Directed graph `{1, 2, 3, 4}` has edges `1->2, 2->3, 3->4, 1->3, 1->4, 4->2` (DFS visits neighbors ascending from vertex `1`). How many **(Forward Edges + Back Edges)** exist (`1->3, 1->4` are Forward; `4->2` is Back)?",
        answer: 3,
        explanation: "Tree path `1 -> 2 -> 3 -> 4`. Edge `4 -> 2` hits active ancestor `2` (1 Back edge). Remaining `1 -> 3` and `1 -> 4` jump to already-finished descendants of `1` (2 Forward edges). Total = `2 + 1 = 3`!"
      },
      {
        id: "alg-s16-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Eulerian vs Hamiltonian Circuits",
        syllabusTopic: "Polynomial vs NP-Complete Traversal",
        question: "Which structural facts about Eulerian & Hamiltonian paths/circuits are TRUE?",
        options: [
          "A connected undirected graph has an **Eulerian Circuit** iff EVERY vertex has EVEN degree (`O(V + E)` Hierholzer check & build!)",
          "A connected directed graph has an **Eulerian Circuit** iff `inDeg(v) == outDeg(v)` for EVERY vertex `v`",
          "Finding an **Eulerian Path** (`0` or `2` odd-degree vertices) runs in linear `O(V + E)`, whereas deciding **Hamiltonian Path** is NP-Complete!",
          "Deciding whether an arbitrary graph contains an Eulerian Circuit is NP-Complete"
        ],
        answer: [0, 1, 2],
        explanation: "Eulerian path/circuit existence and construction take `O(V + E)` linear time cleanly via degree parity + Hierholzer's algorithm."
      },
      {
        id: "alg-s16-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Minimum Cut to Make Graph Biconnected",
        syllabusTopic: "Making Tree Bridge-Free",
        question: "In an undirected graph `G` with `L` leaf-like bridge-tree blocks (`leaves` of the bridge-block tree), adding minimum edges to eliminate ALL bridges (making `G` 2-edge-connected) connects pairs of leaves using:",
        options: ["`L` edges", "`ceil(L / 2)` edges", "`L - 1` edges", "`2 * L` edges"],
        answer: 1,
        explanation: "Pairing leaves of the bridge-block tree (`ceil(L / 2)` edges) closes every bridge inside cycles!"
      },
      {
        id: "alg-s16-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Tarjan Bridge Condition Numerical",
        syllabusTopic: "Counting Bridges in 5-Node Graph",
        question: "An undirected `5`-vertex graph has edges `(1,2), (2,3), (3,1), (3,4), (4,5)`. How many **Bridges** (cut edges) exist in this graph?",
        answer: 2,
        explanation: "Triangle `{1,2,3}` has 0 bridges; both tail edges `(3, 4)` and `(4, 5)` are Bridges (`2`)."
      },
      {
        id: "alg-s16-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Maximum Edges to Guarantee No Back Edge?",
        syllabusTopic: "Undirected Cycle-Free Edge Threshold",
        question: "If a simple undirected graph with `V = 50` vertices has `E = 50` edges, what is GUARANTEED about ANY DFS traversal on it?",
        options: [
          "Must be connected",
          "MUST produce at least `1` Back Edge (`E >= V` guarantees a cycle exists by pigeonhole!)",
          "Produces no Tree edges",
          "Always contains a `K_4`"
        ],
        answer: 1,
        explanation: "Any acyclic graph (forest) on `V` vertices has at most `V - 1` edges (`49`). Having `50 >= V` edges guarantees >= `1` cycle (`>= 1` Back edge in DFS)!"
      },
      {
        id: "alg-s16-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Condensation DAG Edges Bound",
        syllabusTopic: "Multi-Source Reachability to Single SCC",
        question: "After compressing all Strongly Connected Components, a directed graph becomes a `5`-node Condensation DAG (`C1 -> C2 -> C3 -> C4 -> C5`). Each SCC has internal size `4` (`20` vertices total). How many total vertices are reachable starting from any vertex inside `C2` (`C2, C3, C4, C5`)?",
        answer: 16,
        explanation: "From `C2` (`4` vertices), paths reach `C2, C3, C4, C5` (`4` SCCs × `4` vertices = `16` reachable vertices)."
      },
      {
        id: "alg-s16-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE 0-1 BFS Deque Optimization",
        syllabusTopic: "Edges With Weights {0, 1} in O(V+E)",
        question: "When every directed/undirected edge weight is strictly `{0, 1}`, single-source shortest paths run in linear **`O(V + E)`** (beating Dijkstra's `O(E log V)`) by replacing the Priority Queue with a **Deque** that:",
        options: [
          "Pushes `0`-weight relaxed neighbors to the **FRONT** and `1`-weight relaxed neighbors to the **BACK**",
          "Pushes both to the back",
          "Always sorts the deque",
          "Uses two heaps"
        ],
        answer: 0,
        explanation: "At most 2 distinct active distances (`d` and `d + 1`) sit on the deque at once (`d` at front, `d+1` at back), executing `0-1 BFS` in `O(V + E)`!"
      },
      {
        id: "alg-s16-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Edges to Connect All SCCs Strongly",
        syllabusTopic: "Sources & Sinks Formula max(in0, out0)",
        question: "In a disconnected/acyclic Condensation DAG (`>= 2` SCCs) having `S = 3` source SCCs (`indegree = 0`) and `T = 5` sink SCCs (`outdegree = 0`), what is the MINIMUM number of directed edges to add to make the ENTIRE graph a single Strongly Connected Component (`max(S, T)`)?",
        answer: 5,
        explanation: "Adding `max(#sources, #sinks) = max(3, 5) = 5` well-chosen sink-to-source edges collapses every SCC cleanly into 1 cycle (`Eswaran-Tarjan theorem`)."
      },
      {
        id: "alg-s16-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Shortest Cycle in Unweighted Graph",
        syllabusTopic: "Girth via Per-Vertex BFS",
        question: "To compute the **Girth** (length of shortest simple cycle) of an unweighted undirected graph `(V, E)`, running BFS from EVERY vertex `s` and checking edges returning to already-visited `!= parent` runs in:",
        options: ["`O(V + E)`", "`O(V * (V + E))` (`O(V * E)` for connected graphs)", "`O(V^3 log V)`", "`O(2^V)`"],
        answer: 1,
        explanation: "Running `V` independent `O(V + E)` BFS traversals catches the shortest cycle containing each source `s` in `O(V * (V + E))`!"
      },
      {
        id: "alg-s16-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Total Odd-Degree Vertices Parity",
        syllabusTopic: "Handshaking Parity Check",
        question: "An undirected graph has `10` vertices of degrees `[3, 3, 2, 2, 4, 5, 1, 2, 2, 2]`. Notice how many vertices have ODD degree (`3, 3, 5, 1` -> `4`), and verify edge count `sum / 2`: what is `|E|`?",
        answer: 13,
        explanation: "Degree sum = `3+3+2+2+4+5+1+2+2+2 = 26`. `|E| = 26 / 2 = 13` edges."
      },
      {
        id: "alg-s16-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Traversals & Graph Connectivity Check",
        syllabusTopic: "Tarjan, Kosaraju & Topological Sort",
        question: "Which graph traversal theorems are TRUE?",
        options: [
          "Both Kosaraju (2-pass DFS) and Tarjan (1-pass DFS + stack `low[]`) compute all SCCs in `O(V + E)`",
          "Any finite DAG contains at least ONE source (`indegree = 0`) and at least ONE sink (`outdegree = 0`)",
          "If Kahn's BFS topological sort visits fewer than `V` vertices before queue empties, the directed graph contains a cycle",
          "DFS on a DAG always produces the exact same vertex ordering as BFS"
        ],
        answer: [0, 1, 2],
        explanation: "DFS goes depth-first along chains whereas BFS explores level-by-level; both can yield totally different valid topological permutations."
      }
    ]
  }
];
