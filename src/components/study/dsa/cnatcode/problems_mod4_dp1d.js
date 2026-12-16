// CnatCode Module 4 Track A — 18 1D DP, State Machines & Linear Recurrence Problems (011_004)
const MOD4 = "011_004_cnatcode-dynamic-programming-and-greedy";

export const PROBLEMS_MOD4_DP1D = [
  {
    slug: "min-cost-climbing-stairs",
    moduleSlug: MOD4,
    title: "Min Cost Climbing Stairs",
    trackTag: "CNAT Code · 1D Rolling Stair DP",
    difficulty: "Easy",
    pattern: "dp[i] = cost[i] + min(dp[i-1], dp[i-2])",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "66%",
    fnName: "minCostClimbingStairs",
    compareMode: "exact",
    statement: "You are given an integer array cost where cost[i] is the toll to step OFF staircase i (you may climb 1 or 2 steps each move). You may start on step 0 or step 1 for free. Return the minimum total cost to reach the top floor (one step past the last index cost.length).",
    examples: [
      { input: "cost = [10, 15, 20]", output: "15", explanation: "Start at step 1 (cost 15), jump 2 steps past index 2 to top -> total 15." },
      { input: "cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]", output: "6", explanation: "Hop stepping only across cost-1 tiles avoids every 100 toll." },
    ],
    constraints: ["2 <= cost.length <= 1000", "0 <= cost[i] <= 999"],
    hints: [
      "Reaching top (index n) requires coming from step n - 1 OR step n - 2.",
      "Track running min cost to reach each step cleanly with two variables p2 (i-2) and p1 (i-1)!",
    ],
    approaches: {
      brute: { name: "Recursive Choice Tree", time: "O(2^n)", space: "O(n)", summary: "Recomputes overlapping stair subproblems." },
      optimal: { name: "Rolling 2-Var Bottom-Up DP", time: "O(n)", space: "O(1)", summary: "cur = min(p1 + cost[i-1], p2 + cost[i-2]) reaching index n." },
      pitfall: "Stopping at index n - 1 misses that you MUST pay cost[i] to leave step i onto step n!",
    },
    dryRun: {
      title: "cost = [10, 15, 20]",
      columns: ["Target Step", "From i-2", "From i-1", "minCost[step]"],
      steps: [
        ["0, 1 (free start)", "0", "0", "0, 0"],
        ["2", "0 + 10 = 10", "0 + 15 = 15", "10"],
        ["3 (top)", "0 + 15 = 15", "10 + 20 = 30", "15"],
      ],
    },
    starter: {
      javascript: `function minCostClimbingStairs(cost) {\n  \n}`,
      c: `int minCostClimbingStairs(int* cost, int n) { return 0; }`,
      python: `def min_cost_climbing_stairs(cost: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minCostClimbingStairs(cost) {
  let p2 = 0, p1 = 0;
  for (let i = 2; i <= cost.length; i++) {
    const cur = Math.min(p1 + cost[i - 1], p2 + cost[i - 2]);
    p2 = p1;
    p1 = cur;
  }
  return p1;
}`,
      c: `int minCostClimbingStairs(int* cost, int n) {
    int p2 = 0, p1 = 0;
    for (int i = 2; i <= n; i++) {
        int a = p1 + cost[i - 1], b = p2 + cost[i - 2];
        int cur = (a < b) ? a : b;
        p2 = p1; p1 = cur;
    }
    return p1;
}`,
      python: `def min_cost_climbing_stairs(cost: list[int]) -> int:
    p2 = p1 = 0
    for i in range(2, len(cost) + 1):
        p2, p1 = p1, min(p1 + cost[i - 1], p2 + cost[i - 2])
    return p1`,
    },
    testCases: [
      { label: "Sample 1", args: [[10, 15, 20]], expected: 15, inputDisplay: "cost=[10,15,20]" },
      { label: "Sample 2", args: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], expected: 6, inputDisplay: "cost=[1,100,1..1]" },
      { label: "Two Steps", args: [[5, 10]], expected: 5, inputDisplay: "cost=[5,10]" },
      { label: "Free Zeros", args: [[0, 0, 0, 0]], expected: 0, inputDisplay: "cost=[0,0,0,0]", hidden: true },
      { label: "Last Expensive", args: [[10, 1, 100]], expected: 1, inputDisplay: "cost=[10,1,100]", hidden: true },
      { label: "Equal Tolls", args: [[4, 4, 4, 4, 4]], expected: 8, inputDisplay: "cost=[4,4,4,4,4]", hidden: true },
    ],
    mcq: {
      question: "Why is 'top of floor' modeled at index n (cost.length) rather than index n - 1?",
      options: [
        "Stepping onto the top can happen either by paying cost[n-1] (1 step) OR bypassing n-1 via paying cost[n-2] (2 steps)",
        "Arrays start at 1",
        "cost[n] equals 100",
        "You must always touch every step",
      ],
      answer: "Stepping onto the top can happen either by paying cost[n-1] (1 step) OR bypassing n-1 via paying cost[n-2] (2 steps)",
      explanation: "Ending at n cleanly compares leaving n-1 vs jumping straight past n-1 from n-2!",
    },
  },
  {
    slug: "n-th-tribonacci-number",
    moduleSlug: MOD4,
    title: "N-th Tribonacci Number (3-State Rolling DP)",
    trackTag: "CNAT Code · 3-Step Rolling DP",
    difficulty: "Easy",
    pattern: "T(n) = T(n-1) + T(n-2) + T(n-3)",
    companies: ["Google", "Microsoft", "Adobe"],
    acceptance: "64%",
    fnName: "tribonacciSeq",
    compareMode: "exact",
    statement: "The Tribonacci sequence T_n is defined as T_0 = 0, T_1 = 1, T_2 = 1, and T_(n+3) = T_n + T_(n+1) + T_(n+2) for n >= 0. Given integer n, compute and return T_n in O(1) extra space.",
    examples: [
      { input: "n = 4", output: "4", explanation: "0, 1, 1, 2 (0+1+1), 4 (1+1+2)." },
      { input: "n = 25", output: "1389537", explanation: "Rolling three variables computes rapidly without exponential calls." },
    ],
    constraints: ["0 <= n <= 37", "Fits cleanly within 32-bit signed int."],
    hints: [
      "Naive recursion branches 3 ways (O(3^n)) and freezes around n = 30!",
      "Keep just three integers a = 0, b = 1, c = 1 and shift [a, b, c] = [b, c, a + b + c] in a loop!",
    ],
    approaches: {
      brute: { name: "3-Way Recursion", time: "O(3^n)", space: "O(n)", summary: "Exponential blowup." },
      optimal: { name: "Rolling 3-State Window", time: "O(n)", space: "O(1)", summary: "Handles n = 0..37 in microseconds with 3 variables." },
      pitfall: "Forgetting base case n === 0 returns 1 instead of 0 if returning c unconditionally!",
    },
    dryRun: {
      title: "n = 5",
      columns: ["Step i", "(a, b, c)", "next = a+b+c"],
      steps: [
        ["Base (0,1,2)", "(0, 1, 1)", "-"],
        ["i = 3", "(1, 1, 2)", "0 + 1 + 1 = 2"],
        ["i = 4", "(1, 2, 4)", "1 + 1 + 2 = 4"],
        ["i = 5", "(2, 4, 7)", "1 + 2 + 4 = 7"],
      ],
    },
    starter: {
      javascript: `function tribonacciSeq(n) {\n  \n}`,
      c: `int tribonacciSeq(int n) { return 0; }`,
      python: `def tribonacci_seq(n: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function tribonacciSeq(n) {
  if (n === 0) return 0;
  if (n <= 2) return 1;
  let a = 0, b = 1, c = 1;
  for (let i = 3; i <= n; i++) {
    const next = a + b + c;
    a = b;
    b = c;
    c = next;
  }
  return c;
}`,
      c: `int tribonacciSeq(int n) {
    if (n == 0) return 0;
    if (n <= 2) return 1;
    int a = 0, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        int next = a + b + c;
        a = b; b = c; c = next;
    }
    return c;
}`,
      python: `def tribonacci_seq(n: int) -> int:
    if n == 0: return 0
    if n <= 2: return 1
    a, b, c = 0, 1, 1
    for _ in range(3, n + 1):
        a, b, c = b, c, a + b + c
    return c`,
    },
    testCases: [
      { label: "Sample 1", args: [4], expected: 4, inputDisplay: "n=4" },
      { label: "Sample 2", args: [25], expected: 1389537, inputDisplay: "n=25" },
      { label: "Base Zero", args: [0], expected: 0, inputDisplay: "n=0" },
      { label: "Base Two", args: [2], expected: 1, inputDisplay: "n=2", hidden: true },
      { label: "Medium 10", args: [10], expected: 149, inputDisplay: "n=10", hidden: true },
      { label: "Max 37", args: [37], expected: 2082876103, inputDisplay: "n=37", hidden: true },
    ],
    mcq: {
      question: "How much auxiliary space does Bottom-Up Rolling Tribonacci allocate vs a full dp[n+1] array?",
      options: ["O(1) constant 3 variables instead of O(n) array", "O(log n)", "O(3^n)", "O(n^2)"],
      answer: "O(1) constant 3 variables instead of O(n) array",
      explanation: "Because dp[i] only looks back 3 slots, discarding older history saves all heap memory!",
    },
  },
  {
    slug: "fibonacci-rolling-dp",
    moduleSlug: MOD4,
    title: "Fibonacci Number (Bottom-Up State Compression)",
    trackTag: "CNAT Code · Foundational Memo vs Rolling DP",
    difficulty: "Easy",
    pattern: "F(n) = F(n-1) + F(n-2) O(1) Space",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "72%",
    fnName: "fibRollingDP",
    compareMode: "exact",
    statement: "Compute the n-th Fibonacci number where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1 using iterative bottom-up Dynamic Programming in O(n) time and O(1) space.",
    examples: [
      { input: "n = 4", output: "3", explanation: "0, 1, 1, 2, 3 -> F(4) = 3." },
      { input: "n = 10", output: "55", explanation: "Iterative DP avoids exponential redundant call trees." },
    ],
    constraints: ["0 <= n <= 40"],
    hints: [
      "Top-down recursion without memoization evaluates F(2) exponentially many times!",
      "Seed a = 0, b = 1; repeat n times shifting [a, b] = [b, a + b], or return n <= 1 ? n : loop!",
    ],
    approaches: {
      brute: { name: "Plain Binary Recursion", time: "O(2^n)", space: "O(n)", summary: "Exponential duplicate subtrees." },
      optimal: { name: "Bottom-Up 2-Pointer State Compression", time: "O(n)", space: "O(1)", summary: "Computes sequentially reusing only previous 2 values." },
      pitfall: "Shifting without a temp variable in C overwrites a before a + b runs!",
    },
    dryRun: {
      title: "n = 6",
      columns: ["Step i", "prev2 (a)", "prev1 (b)", "cur = a + b"],
      steps: [
        ["Base 0,1", "0", "1", "1"],
        ["i = 2..4", "1 -> 2", "2 -> 3", "2, 3, 5"],
        ["i = 5, 6", "3 -> 5", "5 -> 8", "Return 8"],
      ],
    },
    starter: {
      javascript: `function fibRollingDP(n) {\n  \n}`,
      c: `int fibRollingDP(int n) { return 0; }`,
      python: `def fib_rolling_dp(n: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function fibRollingDP(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    const c = a + b;
    a = b;
    b = c;
  }
  return b;
}`,
      c: `int fibRollingDP(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int c = a + b;
        a = b; b = c;
    }
    return b;
}`,
      python: `def fib_rolling_dp(n: int) -> int:
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    },
    testCases: [
      { label: "Sample 1", args: [4], expected: 3, inputDisplay: "n=4" },
      { label: "Sample 2", args: [10], expected: 55, inputDisplay: "n=10" },
      { label: "Zero", args: [0], expected: 0, inputDisplay: "n=0" },
      { label: "One", args: [1], expected: 1, inputDisplay: "n=1", hidden: true },
      { label: "Twenty", args: [20], expected: 6765, inputDisplay: "n=20", hidden: true },
      { label: "Thirty", args: [30], expected: 832040, inputDisplay: "n=30", hidden: true },
    ],
    mcq: {
      question: "Why does plain recursive fib(n-1) + fib(n-2) run in exponential time?",
      options: [
        "Identical smaller Fibonacci subproblems get recomputed exponentially many times instead of stored/tabulated once",
        "Integers double every call",
        "Addition takes O(n)",
        "Base cases repeat forever",
      ],
      answer: "Identical smaller Fibonacci subproblems get recomputed exponentially many times instead of stored/tabulated once",
      explanation: "Overlapping subproblems are the hallmark property that Dynamic Programming turns from O(2^n) to O(n)!",
    },
  },
  {
    slug: "house-robber-circle-ii",
    moduleSlug: MOD4,
    title: "House Robber II (Circular Neighborhood DP)",
    trackTag: "CNAT Code · Split Linear Circle",
    difficulty: "Medium",
    pattern: "max(rob(0..n-2), rob(1..n-1))",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "43%",
    fnName: "robCircleHouses",
    compareMode: "exact",
    statement: "All houses are arranged in a CIRCLE so the FIRST house and LAST house are neighbors! You cannot rob two adjacent houses without tripping alarms. Given integer array nums of money inside each house, return the maximum loot without alerting police.",
    examples: [
      { input: "nums = [2, 3, 2]", output: "3", explanation: "House 0 and House 2 touch on the circle, so best single haul is 3." },
      { input: "nums = [1, 2, 3, 1]", output: "4", explanation: "Rob house 0 (1) and house 2 (3) = 4." },
    ],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 1000"],
    hints: [
      "Breaking one circular edge reduces a ring into TWO standard linear House Robber I strips!",
      "Wait carefully: if you NEVER rob both index 0 AND index n-1 simultaneously, the answer is simply max(robLinear(0..n-2), robLinear(1..n-1)) (and guard n === 1 returning nums[0])!",
    ],
    approaches: {
      brute: { name: "Try Both Pick/Skip Circular Recursions", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Two Disjoint Linear Passes", time: "O(n)", space: "O(1)", summary: "Run linear rolling House Robber ignoring last house vs ignoring first house." },
      pitfall: "Forgetting n === 1 guard drops the single house completely when slicing 0..n-2 returns 0!",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 1]",
      columns: ["Subproblem", "Window", "Best Loot"],
      steps: [
        ["Drop Last [0..n-2]", "[1, 2, 3]", "max(1 + 3, 2) = 4"],
        ["Drop First [1..n-1]", "[2, 3, 1]", "max(2 + 1, 3) = 3"],
        ["Combine", "max(4, 3)", "Return 4!"],
      ],
    },
    starter: {
      javascript: `function robCircleHouses(nums) {\n  \n}`,
      c: `int robCircleHouses(int* nums, int n) { return 0; }`,
      python: `def rob_circle_houses(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function robCircleHouses(nums) {
  if (nums.length === 1) return nums[0];
  const linear = (l, r) => {
    let p2 = 0, p1 = 0;
    for (let i = l; i <= r; i++) {
      const cur = Math.max(p1, p2 + nums[i]);
      p2 = p1;
      p1 = cur;
    }
    return p1;
  };
  return Math.max(linear(0, nums.length - 2), linear(1, nums.length - 1));
}`,
      c: `static int linRob(int* nums, int l, int r) {
    int p2 = 0, p1 = 0;
    for (int i = l; i <= r; i++) {
        int take = p2 + nums[i];
        int cur = (p1 > take) ? p1 : take;
        p2 = p1; p1 = cur;
    }
    return p1;
}
int robCircleHouses(int* nums, int n) {
    if (n == 1) return nums[0];
    int a = linRob(nums, 0, n - 2);
    int b = linRob(nums, 1, n - 1);
    return (a > b) ? a : b;
}`,
      python: `def rob_circle_houses(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]
    def lin(arr):
        p2 = p1 = 0
        for x in arr:
            p2, p1 = p1, max(p1, p2 + x)
        return p1
    return max(lin(nums[:-1]), lin(nums[1:]))`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 3, 2]], expected: 3, inputDisplay: "nums=[2,3,2]" },
      { label: "Sample 2", args: [[1, 2, 3, 1]], expected: 4, inputDisplay: "nums=[1,2,3,1]" },
      { label: "Single House", args: [[9]], expected: 9, inputDisplay: "nums=[9]" },
      { label: "Two Houses", args: [[4, 10]], expected: 10, inputDisplay: "nums=[4,10]", hidden: true },
      { label: "Five Symmetric", args: [[1, 3, 1, 3, 100]], expected: 103, inputDisplay: "nums=[1,3,1,3,100]", hidden: true },
      { label: "Zero Loot", args: [[0, 0, 0]], expected: 0, inputDisplay: "nums=[0,0,0]", hidden: true },
    ],
    mcq: {
      question: "Why does max(linear[0..n-2], linear[1..n-1]) cover EVERY legal circular robbery without explicitly forcing house 0 or n-1?",
      options: [
        "Since 0 and n-1 can never BOTH be robbed, any legal circular subset skips either 0 (inside [1..n-1]) or n-1 (inside [0..n-2])!",
        "Because odd indices always beat even indices",
        "Because robbing two adjacent houses is allowed once",
        "First and last must be equal",
      ],
      answer: "Since 0 and n-1 can never BOTH be robbed, any legal circular subset skips either 0 (inside [1..n-1]) or n-1 (inside [0..n-2])!",
      explanation: "Skipping at least one of the two wraparound endpoints decomposes any valid ring choice into one of two acyclic segments!",
    },
  },
  {
    slug: "delete-and-earn-points",
    moduleSlug: MOD4,
    title: "Delete and Earn (Bucket Transformation -> House Robber)",
    trackTag: "CNAT Code · Value-Bucket House Robber",
    difficulty: "Medium",
    pattern: "Aggregate Sum[val] Then Non-Adjacent DP",
    companies: ["Goldman Sachs", "Amazon", "Bloomberg"],
    acceptance: "57%",
    fnName: "deleteAndEarnPts",
    compareMode: "exact",
    statement: "Given integer array nums, picking any element x earns x points AND deletes every copy of x - 1 and x + 1 from nums (duplicate copies of x stay safe and are ALL worth taking once chosen!). Return the maximum points you can earn.",
    examples: [
      { input: "nums = [3, 4, 2]", output: "6", explanation: "Delete 4 (+4, removes 3) -> delete 2 (+2) = 6." },
      { input: "nums = [2, 2, 3, 3, 3, 4]", output: "9", explanation: "Picking all three 3s earns 9 (deleting 2s and 4)." },
    ],
    constraints: ["1 <= nums.length <= 2 * 10^4", "1 <= nums[i] <= 10^4"],
    hints: [
      "Taking ONE copy of value v already incurs the cost of deleting v-1 and v+1—so you should ALWAYS collect EVERY duplicate copy of v (total score = count[v] * v)!",
      "Build bucket array earn[v] += v up to max(nums)! Now picking value v bans v - 1 and v + 1—which is literally House Robber I along earn[0..maxVal]!",
    ],
    approaches: {
      brute: { name: "Backtrack Choosing Elements", time: "Exponential", space: "O(n)", summary: "Treats identical numbers separately." },
      optimal: { name: "Bucket Aggregation + Rolling Robber DP", time: "O(n + M)", space: "O(M)", summary: "Transform frequency buckets into non-adjacent loot array." },
      pitfall: "Trying to sort unique values blindly WITHOUT noticing gaps (2 and 5 are NOT adjacent v-1/v+1, so both can be taken!) breaks DP unless gaps hold 0 buckets or gap check runs!",
    },
    dryRun: {
      title: "nums = [2, 2, 3, 3, 3, 4] -> earn = [0, 0, 4, 9, 4]",
      columns: ["Value v", "earn[v]", "p2 (v-2)", "maxPoints p1"],
      steps: [
        ["0, 1", "0, 0", "0", "0"],
        ["2", "4", "0", "max(0, 0+4) = 4"],
        ["3", "9", "0", "max(4, 0+9) = 9"],
        ["4", "4", "4", "max(9, 4+4) = 9!"],
      ],
    },
    starter: {
      javascript: `function deleteAndEarnPts(nums) {\n  \n}`,
      c: `int deleteAndEarnPts(int* nums, int n) { return 0; }`,
      python: `def delete_and_earn_pts(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function deleteAndEarnPts(nums) {
  let mx = 0;
  for (const x of nums) if (x > mx) mx = x;
  const earn = new Int32Array(mx + 1);
  for (const x of nums) earn[x] += x;
  let p2 = 0, p1 = 0;
  for (let v = 0; v <= mx; v++) {
    const cur = Math.max(p1, p2 + earn[v]);
    p2 = p1;
    p1 = cur;
  }
  return p1;
}`,
      c: `#include <stdlib.h>
int deleteAndEarnPts(int* nums, int n) {
    int mx = 0;
    for (int i = 0; i < n; i++) if (nums[i] > mx) mx = nums[i];
    int* earn = (int*)calloc(mx + 1, sizeof(int));
    for (int i = 0; i < n; i++) earn[nums[i]] += nums[i];
    int p2 = 0, p1 = 0;
    for (int v = 0; v <= mx; v++) {
        int take = p2 + earn[v];
        int cur = (p1 > take) ? p1 : take;
        p2 = p1; p1 = cur;
    }
    free(earn);
    return p1;
}`,
      python: `def delete_and_earn_pts(nums: list[int]) -> int:
    mx = max(nums)
    earn = [0] * (mx + 1)
    for x in nums:
        earn[x] += x
    p2 = p1 = 0
    for val in earn:
        p2, p1 = p1, max(p1, p2 + val)
    return p1`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 4, 2]], expected: 6, inputDisplay: "nums=[3,4,2]" },
      { label: "Sample 2", args: [[2, 2, 3, 3, 3, 4]], expected: 9, inputDisplay: "nums=[2,2,3,3,3,4]" },
      { label: "Gapped Values", args: [[1, 1, 1, 5, 5]], expected: 13, inputDisplay: "nums=[1,1,1,5,5]" },
      { label: "Single Item", args: [[7]], expected: 7, inputDisplay: "nums=[7]", hidden: true },
      { label: "Consecutive Chain", args: [[1, 2, 3, 4]], expected: 6, inputDisplay: "nums=[1,2,3,4]", hidden: true },
      { label: "Non-Adjacent Gaps", args: [[4, 10, 10, 8, 1]], expected: 33, inputDisplay: "nums=[4,10,10,8,1] (no neighbor clash)", hidden: true },
    ],
    mcq: {
      question: "Why does setting earn[v] = sum of all v in nums collapse duplicate copies safely?",
      options: [
        "Deleting v+1 and v-1 happens ONCE no matter how many v's you take, so claiming one v means claiming all v's is strictly optimal",
        "Duplicates cancel out",
        "Values are always distinct",
        "Taking x deletes another x too",
      ],
      answer: "Deleting v+1 and v-1 happens ONCE no matter how many v's you take, so claiming one v means claiming all v's is strictly optimal",
      explanation: "No neighbor constraint exists against v itself, reducing frequency aggregation directly to House Robber!",
    },
  },
  {
    slug: "decode-ways-strings",
    moduleSlug: MOD4,
    title: "Decode Ways (Digit String -> A..Z Combinations)",
    trackTag: "CNAT Code · Conditional 1D Path DP",
    difficulty: "Medium",
    pattern: "dp[i] = valid1*dp[i-1] + valid2*dp[i-2]",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "36%",
    fnName: "numDecodingsStr",
    compareMode: "exact",
    statement: "Messages containing A-Z map as '1' -> A, '2' -> B, ..., '26' -> Z. Notice '0' alone is invalid and '06' != '6'. Given a string s containing digits, return the TOTAL number of valid ways to decode it.",
    examples: [
      { input: 's = "226"', output: "3", explanation: '"2 2 6" (BBF), "22 6" (VF), or "2 26" (BZ).' },
      { input: 's = "06"', output: "0", explanation: "Leading '0' cannot form any valid letter code." },
    ],
    constraints: ["1 <= s.length <= 100", "Digits '0'..'9'."],
    hints: [
      "Think carefully like Climbing Stairs, except steps of length 1 or 2 are ONLY valid when their slice encodes 1..26 cleanly!",
      "Step length 1 works when s[i] !== '0'; step length 2 works when two-digit slice 10 <= val <= 26!",
    ],
    approaches: {
      brute: { name: "Recursion Branching 1/2 Digits", time: "O(2^n)", space: "O(n)", summary: "Recomputes suffixes exponentially." },
      optimal: { name: "Rolling Conditional Stair DP", time: "O(n)", space: "O(1)", summary: "If s[0]==='0' return 0; transition p2, p1 across valid 1-digit and 2-digit splits." },
      pitfall: "Forgetting '0' rules (06, 30, 00) either counts invalid zero pairings or divides wrongly!",
    },
    dryRun: {
      title: 's = "226"',
      columns: ["Prefix", "1-Digit Valid?", "2-Digit (10..26)?", "dp[i]"],
      steps: [
        ['"" / "2"', "2 != 0", "-", "p2=1, p1=1"],
        ['"22"', "2 != 0 (+1)", '"22" ok (+1)', "2"],
        ['"226"', "6 != 0 (+2)", '"26" ok (+1)', "3!"],
      ],
    },
    starter: {
      javascript: `function numDecodingsStr(s) {\n  \n}`,
      c: `int numDecodingsStr(char* s) { return 0; }`,
      python: `def num_decodings_str(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numDecodingsStr(s) {
  if (!s.length || s[0] === "0") return 0;
  let p2 = 1, p1 = 1;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== "0") cur += p1;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += p2;
    p2 = p1;
    p1 = cur;
  }
  return p1;
}`,
      c: `#include <string.h>
int numDecodingsStr(char* s) {
    int n = strlen(s);
    if (n == 0 || s[0] == '0') return 0;
    int p2 = 1, p1 = 1;
    for (int i = 1; i < n; i++) {
        int cur = 0;
        if (s[i] != '0') cur += p1;
        int two = (s[i - 1] - '0') * 10 + (s[i] - '0');
        if (two >= 10 && two <= 26) cur += p2;
        p2 = p1; p1 = cur;
    }
    return p1;
}`,
      python: `def num_decodings_str(s: str) -> int:
    if not s or s[0] == "0":
        return 0
    p2 = p1 = 1
    for i in range(1, len(s)):
        cur = 0
        if s[i] != "0":
            cur += p1
        two = int(s[i - 1:i + 1])
        if 10 <= two <= 26:
            cur += p2
        p2, p1 = p1, cur
    return p1`,
    },
    testCases: [
      { label: "Sample 1", args: ["226"], expected: 3, inputDisplay: 's="226"' },
      { label: "Sample 2 Zero Lead", args: ["06"], expected: 0, inputDisplay: 's="06"' },
      { label: "Exact 10 and 20", args: ["10"], expected: 1, inputDisplay: 's="10"' },
      { label: "Dead 30", args: ["230"], expected: 0, inputDisplay: 's="230"', hidden: true },
      { label: "Double Jump 11106", args: ["11106"], expected: 2, inputDisplay: 's="11106"', hidden: true },
      { label: "Classic 12", args: ["12"], expected: 2, inputDisplay: 's="12"', hidden: true },
    ],
    mcq: {
      question: "What makes '11106' return 2 instead of failing on '0'?",
      options: [
        "At '0' (index 3), single-digit yields 0 ways while two-digit '10' stays valid (p2=2), locking '10' cleanly!",
        "'0' acts like a wildcard",
        "Zeroes are deleted from s",
        "'06' decodes as 6",
      ],
      answer: "At '0' (index 3), single-digit yields 0 ways while two-digit '10' stays valid (p2=2), locking '10' cleanly!",
      explanation: "Because cur adds p2 whenever 10 <= two <= 26, '10' carries forward cleanly while invalid '06' at index 4 checks 6!=0 (+2) + '06'(<10, +0) = 2!",
    },
  },
  {
    slug: "perfect-squares-dp",
    moduleSlug: MOD4,
    title: "Perfect Squares (Unbounded Coin DP on Squares)",
    trackTag: "CNAT Code · Unbounded Square Sum DP",
    difficulty: "Medium",
    pattern: "dp[i] = min(dp[i - k*k] + 1)",
    companies: ["Google", "Microsoft", "Meta"],
    acceptance: "55%",
    fnName: "numSquaresMin",
    compareMode: "exact",
    statement: "Given positive integer n, return the LEAST number of perfect square numbers (1, 4, 9, 16, ...) that sum strictly to n.",
    examples: [
      { input: "n = 12", output: "3", explanation: "12 = 4 + 4 + 4 (better than 9 + 1 + 1 + 1 = 4 terms!)." },
      { input: "n = 13", output: "2", explanation: "13 = 4 + 9." },
    ],
    constraints: ["1 <= n <= 10^4"],
    hints: [
      "Think of perfect squares 1, 4, 9, ... up to sqrt(n) as UNLIMITED COINS targeting amount n!",
      "Tabulate dp[0] = 0, and for i = 1..n test dp[i] = min(dp[i], dp[i - sq] + 1) across every sq = k*k <= i!",
    ],
    approaches: {
      brute: { name: "Recursive Coin Squares", time: "Exponential", space: "O(n)", summary: "Repeatedly tests sums." },
      optimal: { name: "Bottom-Up Unbounded Squares Table", time: "O(n * sqrt(n))", space: "O(n)", summary: "Fills dp[1..n] iterating k = 1..sqrt(i) per state." },
      pitfall: "Greedy largest-square subtraction (12 -> 9 + 1 + 1 + 1 = 4) FAILS optimally (4 + 4 + 4 = 3)!",
    },
    dryRun: {
      title: "n = 12",
      columns: ["State i", "Tested Squares <= i", "dp[i]"],
      steps: [
        ["1..4", "1 -> dp[4-4]+1=1", "1, 2, 3, 1"],
        ["8, 9", "8=4+4(2), 9=9(1)", "dp[8]=2, dp[9]=1"],
        ["12", "min(dp[11]+1, dp[8]+1, dp[3]+1)", "dp[8]+1 = 3!"],
      ],
    },
    starter: {
      javascript: `function numSquaresMin(n) {\n  \n}`,
      c: `int numSquaresMin(int n) { return n; }`,
      python: `def num_squares_min(n: int) -> int:\n    return n`,
    },
    solution: {
      javascript: `function numSquaresMin(n) {
  const dp = new Int32Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    let best = i;
    for (let k = 1; k * k <= i; k++) {
      best = Math.min(best, dp[i - k * k] + 1);
    }
    dp[i] = best;
  }
  return dp[n];
}`,
      c: `#include <stdlib.h>
int numSquaresMin(int n) {
    int* dp = (int*)malloc(sizeof(int) * (n + 1));
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        int best = i;
        for (int k = 1; k * k <= i; k++) {
            int cand = dp[i - k * k] + 1;
            if (cand < best) best = cand;
        }
        dp[i] = best;
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def num_squares_min(n: int) -> int:
    dp = [i for i in range(n + 1)]
    for i in range(1, n + 1):
        k = 1
        while k * k <= i:
            dp[i] = min(dp[i], dp[i - k * k] + 1)
            k += 1
    return dp[n]`,
    },
    testCases: [
      { label: "Sample 1 (Greedy Trap)", args: [12], expected: 3, inputDisplay: "n=12" },
      { label: "Sample 2", args: [13], expected: 2, inputDisplay: "n=13" },
      { label: "Exact Square", args: [16], expected: 1, inputDisplay: "n=16" },
      { label: "One", args: [1], expected: 1, inputDisplay: "n=1", hidden: true },
      { label: "Four Terms Lagrange", args: [7], expected: 4, inputDisplay: "n=7 (4+1+1+1)", hidden: true },
      { label: "Mid 48", args: [48], expected: 3, inputDisplay: "n=48 (16+16+16)", hidden: true },
    ],
    mcq: {
      question: "Why does Greedy picking the largest square <= remaining FAIL on n = 12?",
      options: [
        "Greedy picks 9 leaving 3 (1+1+1) = 4 squares, whereas DP evaluates 4 + dp[8] = 3 squares cleanly",
        "9 is not a perfect square",
        "12 divides by 6",
        "Greedy misses odd squares",
      ],
      answer: "Greedy picks 9 leaving 3 (1+1+1) = 4 squares, whereas DP evaluates 4 + dp[8] = 3 squares cleanly",
      explanation: "Non-canonical coin systems break greedy—only DP checks every candidate coin branch!",
    },
  },
  {
    slug: "integer-break-max-product",
    moduleSlug: MOD4,
    title: "Integer Break (Maximize Split Product)",
    trackTag: "CNAT Code · Partition Max Product DP",
    difficulty: "Medium",
    pattern: "dp[i] = max(j*(i-j), j*dp[i-j])",
    companies: ["Google", "Amazon", "Apple"],
    acceptance: "60%",
    fnName: "integerBreakMax",
    compareMode: "exact",
    statement: "Given integer n >= 2, split n into the sum of k >= 2 positive integers so that their PRODUCT is maximized. Return the maximum product obtainable.",
    examples: [
      { input: "n = 2", output: "1", explanation: "Only split is 1 + 1 -> 1 * 1 = 1." },
      { input: "n = 10", output: "36", explanation: "10 = 3 + 3 + 4 -> 3 * 3 * 4 = 36." },
    ],
    constraints: ["2 <= n <= 58"],
    hints: [
      "At sum i, try first cut j = 1..i-1: once you cut j off, you may EITHER leave (i - j) whole OR break (i - j) further using dp[i - j]!",
      "So dp[i] = max over j of max(j * (i - j), j * dp[i - j]) (or notice greedy factors of 3 cleanly for n >= 5!).",
    ],
    approaches: {
      brute: { name: "Recursive All Compositions", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Bottom-Up 1D Partition DP", time: "O(n^2)", space: "O(n)", summary: "Compares unsplit remainder vs already-broken optimum cleanly." },
      pitfall: "Computing ONLY j * dp[i - j] without j * (i - j) underestimates small chunks like 3 where unsplit 3 > broken dp[3]=2!",
    },
    dryRun: {
      title: "n = 6",
      columns: ["i", "Best Cut j", "max(j*(i-j), j*dp[i-j])", "dp[i]"],
      steps: [
        ["2, 3, 4", "1+1, 1+2, 2+2", "1, 2, 4", "1, 2, 4"],
        ["5", "j = 2", "2 * 3 = 6", "6"],
        ["6", "j = 3", "3 * 3 = 9 (beats 3 * dp[3]=6)", "9!"],
      ],
    },
    starter: {
      javascript: `function integerBreakMax(n) {\n  \n}`,
      c: `int integerBreakMax(int n) { return 1; }`,
      python: `def integer_break_max(n: int) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function integerBreakMax(n) {
  const dp = new Array(n + 1).fill(0);
  dp[2] = 1;
  for (let i = 3; i <= n; i++) {
    let best = 0;
    for (let j = 1; j < i; j++) {
      best = Math.max(best, j * (i - j), j * dp[i - j]);
    }
    dp[i] = best;
  }
  return dp[n];
}`,
      c: `#include <stdlib.h>
int integerBreakMax(int n) {
    int* dp = (int*)calloc(n + 1, sizeof(int));
    dp[2] = 1;
    for (int i = 3; i <= n; i++) {
        int best = 0;
        for (int j = 1; j < i; j++) {
            int a = j * (i - j), b = j * dp[i - j];
            int m = (a > b) ? a : b;
            if (m > best) best = m;
        }
        dp[i] = best;
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def integer_break_max(n: int) -> int:
    dp = [0] * (n + 1)
    dp[2] = 1
    for i in range(3, n + 1):
        best = 0
        for j in range(1, i):
            best = max(best, j * (i - j), j * dp[i - j])
        dp[i] = best
    return dp[n]`,
    },
    testCases: [
      { label: "Sample 1", args: [2], expected: 1, inputDisplay: "n=2" },
      { label: "Sample 2", args: [10], expected: 36, inputDisplay: "n=10" },
      { label: "Three", args: [3], expected: 2, inputDisplay: "n=3" },
      { label: "Four Ties", args: [4], expected: 4, inputDisplay: "n=4", hidden: true },
      { label: "Eight", args: [8], expected: 18, inputDisplay: "n=8 (3*3*2)", hidden: true },
      { label: "Twelve", args: [12], expected: 81, inputDisplay: "n=12 (3^4)", hidden: true },
    ],
    mcq: {
      question: "Why must dp[i] compare BOTH j * (i - j) AND j * dp[i - j]?",
      options: [
        "dp[k] enforces >= 2 pieces, which for k = 2 or 3 gives 1 or 2 (smaller than leaving unsplit k itself!)",
        "Remainder (i-j) can be 0",
        "Products only double when j == i",
        "Because dp[1] = 1",
      ],
      answer: "dp[k] enforces >= 2 pieces, which for k = 2 or 3 gives 1 or 2 (smaller than leaving unsplit k itself!)",
      explanation: "Leaving a remainder chunk whole as size 2, 3, or 4 often beats splitting that sub-chunk further!",
    },
  },
  {
    slug: "word-break-dictionary",
    moduleSlug: MOD4,
    title: "Word Break (Dictionary Prefix Segmentation DP)",
    trackTag: "CNAT Code · Boolean Prefix Reachability DP",
    difficulty: "Medium",
    pattern: "dp[i] = any(dp[j] && s[j..i] in dict)",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "47%",
    fnName: "wordBreakDict",
    compareMode: "exact",
    statement: "Given a lowercase string s and array wordDict of dictionary words, return true if s can be segmented cleanly into a space-separated sequence of one or more dictionary words (words may be reused multiple times).",
    examples: [
      { input: 's = "cnatcode", wordDict = ["cnat", "code"]', output: "true", explanation: 'Splits cleanly as "cnat" + "code".' },
      { input: 's = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]', output: "false", explanation: 'Leaves orphaned "og" or "andog" with no valid partition.' },
    ],
    constraints: ["1 <= s.length <= 300", "1 <= wordDict.length <= 1000"],
    hints: [
      "Define dp[i] = true iff prefix s[0..i) can be cleanly segmented using dictionary words (dp[0] = true).",
      "For each i = 1..n, check j < i where dp[j] is ALREADY true AND dict.has(s.slice(j, i))!",
    ],
    approaches: {
      brute: { name: "Recursive Word Matching", time: "O(2^n)", space: "O(n)", summary: "Explodes on overlapping prefixes like 'aaaaab'." },
      optimal: { name: "1D Boolean Prefix DP + Set", time: "O(n^2 * L)", space: "O(n + D)", summary: "Marks reachable boundary indices j where full dictionary slices land." },
      pitfall: "Greedy longest-match fails on inputs like 'cars', ['car','ca','rs'] -> picking 'car' fails while 'ca'+'rs' succeeds!",
    },
    dryRun: {
      title: 's = "applepenapple", dict = ["apple", "pen"]',
      columns: ["Prefix Length i", "Valid Split j -> Word", "dp[i]"],
      steps: [
        ["0 (base)", "-", "true"],
        ["5", "0 -> 'apple'", "true"],
        ["8", "5 -> 'pen'", "true"],
        ["13", "8 -> 'apple'", "true!"],
      ],
    },
    starter: {
      javascript: `function wordBreakDict(s, wordDict) {\n  \n}`,
      c: `#include <stdbool.h>\nbool wordBreakDict(char* s, char** wordDict, int dSize) { return false; }`,
      python: `def word_break_dict(s: str, word_dict: list[str]) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function wordBreakDict(s, wordDict) {
  const dict = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
bool wordBreakDict(char* s, char** wordDict, int dSize) {
    int n = strlen(s);
    bool* dp = (bool*)calloc(n + 1, sizeof(bool));
    dp[0] = true;
    for (int i = 1; i <= n; i++) {
        for (int w = 0; w < dSize; w++) {
            int wl = strlen(wordDict[w]);
            if (i >= wl && dp[i - wl] && strncmp(s + i - wl, wordDict[w], wl) == 0) {
                dp[i] = true;
                break;
            }
        }
    }
    bool ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def word_break_dict(s: str, word_dict: list[str]) -> bool:
    word_set = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[len(s)]`,
    },
    testCases: [
      { label: "Sample 1", args: ["cnatcode", ["cnat", "code"]], expected: true, inputDisplay: 's="cnatcode", dict=["cnat","code"]' },
      { label: "Sample 2", args: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, inputDisplay: 's="catsandog"' },
      { label: "Backtrack Trap", args: ["cars", ["car", "ca", "rs"]], expected: true, inputDisplay: 's="cars", dict=["car","ca","rs"]' },
      { label: "Reused Word", args: ["applepenapple", ["apple", "pen"]], expected: true, inputDisplay: 's="applepenapple"', hidden: true },
      { label: "Anti-Greedy Repeat", args: ["aaaaaaa", ["aaaa", "aaa"]], expected: true, inputDisplay: 's="aaaaaaa", dict=["aaaa","aaa"]', hidden: true },
      { label: "Exponential Trap", args: ["aaaaaaab", ["a", "aa", "aaa", "aaaa"]], expected: false, inputDisplay: 's="aaaaaaab"', hidden: true },
    ],
    mcq: {
      question: "Why does dp prevent the timeout seen by un-memoized DFS on 'aaaaaaab' with dict ['a','aa','aaa']?",
      options: [
        "Each prefix index 0..n is marked True/False at most once instead of exploring every redundant split tree yielding the same offset",
        "Because Set checks run in O(1) per character",
        "DP sorts dictionary words first",
        "It stops early on odd lengths",
      ],
      answer: "Each prefix index 0..n is marked True/False at most once instead of exploring every redundant split tree yielding the same offset",
      explanation: "Subproblem deduplication over prefix boundary i turns exponential splits into clean polynomial tabulation!",
    },
  },
  {
    slug: "arithmetic-slices-subarrays",
    moduleSlug: MOD4,
    title: "Arithmetic Slices (Streak Extension Rolling DP)",
    trackTag: "CNAT Code · Difference Streak DP",
    difficulty: "Medium",
    pattern: "if diff matches prev: cur = prev + 1; sum += cur",
    companies: ["Google", "Amazon", "Adobe"],
    acceptance: "65%",
    fnName: "numberOfArithmeticSlices",
    compareMode: "exact",
    statement: "An integer array is arithmetic if it has at least 3 elements and the difference between every pair of consecutive elements stays identical (e.g. [1, 3, 5, 7]). Given integer array nums, return the TOTAL count of contiguous arithmetic subarrays inside nums.",
    examples: [
      { input: "nums = [1, 2, 3, 4]", output: "3", explanation: "3 arithmetic slices: [1,2,3], [2,3,4], and [1,2,3,4]." },
      { input: "nums = [1]", output: "0", explanation: "Length < 3 cannot form any slice." },
    ],
    constraints: ["1 <= nums.length <= 5000", "-1000 <= nums[i] <= 1000"],
    hints: [
      "Let dp[i] count arithmetic slices ENDING strictly at index i! Notice extending a slice streak by 1 adds ONE brand-new length-3 slice plus all prior ending slices!",
      "So whenever nums[i] - nums[i-1] === nums[i-1] - nums[i-2], set cur = cur + 1 and add total += cur; else reset cur = 0!",
    ],
    approaches: {
      brute: { name: "Check Every Slice Diff Loop", time: "O(n^2)", space: "O(1)", summary: "Quadratic slice scans." },
      optimal: { name: "Rolling Streak Counter DP", time: "O(n)", space: "O(1)", summary: "Increments running cur ending count on constant difference; resets to 0 on break." },
      pitfall: "Forgetting to reset cur = 0 when consecutive differences break keeps counting mixed progressions!",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 4, 7, 10]",
      columns: ["Index i (val)", "Diff Matches Prev?", "dp Ending Cur", "Running Total"],
      steps: [
        ["2 (3)", "3-2 == 2-1 (1==1)", "1 ([1,2,3])", "1"],
        ["3 (4)", "4-3 == 3-2 (1==1)", "2 ([2,3,4],[1..4])", "3"],
        ["4 (7), 5 (10)", "7-4=3 != 1 -> reset 0; 10-7=3 == 3 -> cur=1", "1 ([4,7,10])", "4!"],
      ],
    },
    starter: {
      javascript: `function numberOfArithmeticSlices(nums) {\n  \n}`,
      c: `int numberOfArithmeticSlices(int* nums, int n) { return 0; }`,
      python: `def number_of_arithmetic_slices(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numberOfArithmeticSlices(nums) {
  let cur = 0, total = 0;
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      cur++;
      total += cur;
    } else {
      cur = 0;
    }
  }
  return total;
}`,
      c: `int numberOfArithmeticSlices(int* nums, int n) {
    int cur = 0, total = 0;
    for (int i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]) {
            cur++;
            total += cur;
        } else {
            cur = 0;
        }
    }
    return total;
}`,
      python: `def number_of_arithmetic_slices(nums: list[int]) -> int:
    cur = total = 0
    for i in range(2, len(nums)):
        if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
            cur += 1
            total += cur
        else:
            cur = 0
    return total`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4]], expected: 3, inputDisplay: "nums=[1,2,3,4] -> 3" },
      { label: "Sample 2 Short", args: [[1]], expected: 0, inputDisplay: "nums=[1] -> 0" },
      { label: "Two Runs Split", args: [[1, 2, 3, 4, 7, 10]], expected: 4, inputDisplay: "nums=[1,2,3,4,7,10] -> 4" },
      { label: "Zero Diff Equal", args: [[5, 5, 5, 5]], expected: 3, inputDisplay: "constant step 0 -> 3", hidden: true },
      { label: "Negative Decreasing", args: [[10, 5, 0, -5]], expected: 3, inputDisplay: "step -5 -> 3", hidden: true },
      { label: "No Length 3", args: [[1, 3, 6, 10, 15]], expected: 0, inputDisplay: "triangular gaps -> 0", hidden: true },
    ],
    mcq: {
      question: "Why does each extra matching element grow `cur` linearly by `+1` and `total` by `+cur`?",
      options: [
        "Every previous slice ending at i - 1 extends by 1 to end at i, PLUS one fresh length-3 slice [i-2, i-1, i] begins!",
        "Total increases exponentially",
        "Differences must stay positive",
        "Only even indices count",
      ],
      answer: "Every previous slice ending at i - 1 extends by 1 to end at i, PLUS one fresh length-3 slice [i-2, i-1, i] begins!",
      explanation: "A length-k arithmetic run has (k-2)*(k-1)/2 slices, which accumulates cleanly as 1 + 2 + ... + (k-2) via `cur++`!",
    },
  },
  {
    slug: "longest-palindromic-subsequence",
    moduleSlug: MOD4,
    title: "Longest Palindromic Subsequence (Interval DP)",
    trackTag: "CNAT Code · Interval [i..j] Palindrome DP",
    difficulty: "Medium",
    pattern: "dp[i][j] Expand Ends / Shrink Both Sides",
    companies: ["Amazon", "Google", "LinkedIn"],
    acceptance: "63%",
    fnName: "longestPalindromeSubseq",
    compareMode: "exact",
    statement: "Given a string s, find the length of the LONGEST palindromic SUBSEQUENCE inside s (you may delete any characters without reordering the remaining ones).",
    examples: [
      { input: 's = "bbbab"', output: "4", explanation: 'Longest palindromic subsequence is "bbbb" (skip "a").' },
      { input: 's = "cbbd"', output: "2", explanation: '"bb" is longest.' },
    ],
    constraints: ["1 <= s.length <= 1000", "Lowercase English letters."],
    hints: [
      "Think interval [i..j]: if s[i] === s[j] (with i < j), both end characters match so dp[i][j] = 2 + dp[i + 1][j - 1]!",
      "If s[i] !== s[j], skip either left or right: dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])! Iterate i DOWNWARD from n - 1 to 0 so i + 1 row is already computed!",
    ],
    approaches: {
      brute: { name: "Recursive Subsequence Check", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Bottom-Up Interval DP (1D Space Compressed)", time: "O(n^2)", space: "O(n)", summary: "Identical to LCS(s, reverse(s)), or clean reverse-i interval DP." },
      pitfall: "Iterating i forward 0..n-1 reads uncomputed future row i + 1! Walk i backward n-1..0!",
    },
    dryRun: {
      title: 's = "bbbab" -> dp[i][j]',
      columns: ["Interval [i..j]", "Match Ends?", "dp[i][j]"],
      steps: [
        ["Base i == j", "single char = 1", "1 on diagonal"],
        ['[2..4] "bab"', "'b' == 'b' -> 2 + dp[3][3]", "3"],
        ['[0..4] "bbbab"', "'b' == 'b' -> 2 + dp[1][3] (\"bb\")", "4!"],
      ],
    },
    starter: {
      javascript: `function longestPalindromeSubseq(s) {\n  \n}`,
      c: `int longestPalindromeSubseq(char* s) { return 1; }`,
      python: `def longest_palindrome_subseq(s: str) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function longestPalindromeSubseq(s) {
  const n = s.length;
  let dp = new Int32Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const next = new Int32Array(n);
    next[i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) next[j] = 2 + dp[j - 1];
      else next[j] = Math.max(dp[j], next[j - 1]);
    }
    dp = next;
  }
  return dp[n - 1];
}`,
      c: `#include <stdlib.h>
#include <string.h>
int longestPalindromeSubseq(char* s) {
    int n = strlen(s);
    int* dp = (int*)calloc(n, sizeof(int));
    int* cur = (int*)calloc(n, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        cur[i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s[i] == s[j]) cur[j] = 2 + dp[j - 1];
            else cur[j] = (dp[j] > cur[j - 1]) ? dp[j] : cur[j - 1];
        }
        memcpy(dp, cur, sizeof(int) * n);
    }
    int ans = dp[n - 1];
    free(dp); free(cur);
    return ans;
}`,
      python: `def longest_palindrome_subseq(s: str) -> int:
    n = len(s)
    dp = [0] * n
    for i in range(n - 1, -1, -1):
        cur = [0] * n
        cur[i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                cur[j] = 2 + dp[j - 1]
            else:
                cur[j] = max(dp[j], cur[j - 1])
        dp = cur
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: ["bbbab"], expected: 4, inputDisplay: 's="bbbab"' },
      { label: "Sample 2", args: ["cbbd"], expected: 2, inputDisplay: 's="cbbd"' },
      { label: "Single Char", args: ["a"], expected: 1, inputDisplay: 's="a"' },
      { label: "All Distinct", args: ["abcde"], expected: 1, inputDisplay: 's="abcde"', hidden: true },
      { label: "Full Palindrome", args: ["racecar"], expected: 7, inputDisplay: 's="racecar"', hidden: true },
      { label: "Skipped Ends", args: ["agbdba"], expected: 5, inputDisplay: 's="agbdba" ("abdba")', hidden: true },
    ],
    mcq: {
      question: "Longest Palindromic Subsequence of s equals LCS between s and which transformed string?",
      options: [
        "reverse(s)!",
        "sorted(s)",
        "s + s",
        "s without vowels",
      ],
      answer: "reverse(s)!",
      explanation: "A subsequence reads identically forward and backward iff it is a common subsequence of s and reverse(s)!",
    },
  },
  {
    slug: "palindromic-substrings-count",
    moduleSlug: MOD4,
    title: "Palindromic Substrings (Center Expansion & DP Count)",
    trackTag: "CNAT Code · Even/Odd Mirror Expansion",
    difficulty: "Medium",
    pattern: "Count All Valid Substring Centers",
    companies: ["Meta", "Google", "Microsoft"],
    acceptance: "71%",
    fnName: "countSubstringsPal",
    compareMode: "exact",
    statement: "Given a string s, return the TOTAL count of contiguous palindromic substrings inside s (identical text at different index positions count separately; single characters count as length-1 palindromes).",
    examples: [
      { input: 's = "abc"', output: "3", explanation: '"a", "b", "c".' },
      { input: 's = "aaa"', output: "6", explanation: '"a", "a", "a", "aa", "aa", "aaa" -> 6.' },
    ],
    constraints: ["1 <= s.length <= 1000", "Lowercase English letters."],
    hints: [
      "Every palindrome grows outward around one of 2n - 1 mirror centers: n single-char odd centers (i, i) plus n - 1 gap even centers (i, i + 1)!",
      "Expand [l, r] while matching s[l] === s[r], adding 1 per match in O(n^2) time and strict O(1) memory!",
    ],
    approaches: {
      brute: { name: "Check Every Substring", time: "O(n^3)", space: "O(1)", summary: "Too slow." },
      optimal: { name: "Expand Around 2n - 1 Centers", time: "O(n^2)", space: "O(1)", summary: "No 2D DP table needed; expands mirror pairs seamlessly." },
      pitfall: "Skipping even-length pairs (i, i + 1) misses 'aa', 'abba', etc.!",
    },
    dryRun: {
      title: 's = "aaa"',
      columns: ["Center", "Odd (i,i)", "Even (i,i+1)", "Total Added"],
      steps: [
        ["i = 0", "'a' (+1)", "'aa' (+1)", "2"],
        ["i = 1", "'a', 'aaa' (+2)", "'aa' (+1)", "3"],
        ["i = 2", "'a' (+1)", "out", "1 -> Total 6"],
      ],
    },
    starter: {
      javascript: `function countSubstringsPal(s) {\n  \n}`,
      c: `int countSubstringsPal(char* s) { return 0; }`,
      python: `def count_substrings_pal(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function countSubstringsPal(s) {
  let total = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      total++;
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return total;
}`,
      c: `#include <string.h>
static int expandCnt(char* s, int n, int l, int r) {
    int c = 0;
    while (l >= 0 && r < n && s[l] == s[r]) { c++; l--; r++; }
    return c;
}
int countSubstringsPal(char* s) {
    int n = strlen(s), total = 0;
    for (int i = 0; i < n; i++) {
        total += expandCnt(s, n, i, i);
        total += expandCnt(s, n, i, i + 1);
    }
    return total;
}`,
      python: `def count_substrings_pal(s: str) -> int:
    total = 0
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                total += 1
                l -= 1
                r += 1
    return total`,
    },
    testCases: [
      { label: "Sample 1", args: ["abc"], expected: 3, inputDisplay: 's="abc"' },
      { label: "Sample 2", args: ["aaa"], expected: 6, inputDisplay: 's="aaa"' },
      { label: "Mirror Word", args: ["aba"], expected: 4, inputDisplay: 's="aba"' },
      { label: "Even Mirror", args: ["abba"], expected: 6, inputDisplay: 's="abba"', hidden: true },
      { label: "Single Char", args: ["z"], expected: 1, inputDisplay: 's="z"', hidden: true },
      { label: "Repeated Four", args: ["aaaa"], expected: 10, inputDisplay: 's="aaaa"', hidden: true },
    ],
    mcq: {
      question: "How does center expansion match 2D Interval DP dp[i][j] = (s[i]==s[j] && dp[i+1][j-1]) while saving space?",
      options: [
        "Stepping l--, r++ expands straight along exact diagonal dependency chain in O(1) memory instead of allocating n x n array",
        "Strings are symmetric",
        "It uses Manacher's suffix trie",
        "Odd palindromes never overlap even ones",
      ],
      answer: "Stepping l--, r++ expands straight along exact diagonal dependency chain in O(1) memory instead of allocating n x n array",
      explanation: "Each (l, r) expansion walks exact dependency (l+1, r-1) -> (l, r) dropping space from O(n^2) to O(1)!",
    },
  },
  {
    slug: "best-time-stock-cooldown",
    moduleSlug: MOD4,
    title: "Best Time to Buy and Sell Stock with Cooldown",
    trackTag: "CNAT Code · 3-State Stock Machine DP",
    difficulty: "Medium",
    pattern: "Hold / Just-Sold / Rest State Machine",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "59%",
    fnName: "maxProfitCooldown",
    compareMode: "exact",
    statement: "Given daily stock prices array, complete as many buy/sell transactions as you like (at most 1 stock held at any time), WITH A RULE: after selling stock on day i, you MUST rest on day i + 1 (1-day cooldown before buying again). Return maximum total profit.",
    examples: [
      { input: "prices = [1, 2, 3, 0, 2]", output: "3", explanation: "Buy 1 -> Sell 3 (+2) -> Cooldown 0 -> Buy 0? Wait: Buy 1 -> Sell 2 (+1) -> Cooldown day 2 -> Buy 0 -> Sell 2 (+2) = 3!" },
      { input: "prices = [1]", output: "0", explanation: "Cannot sell within 1 day." },
    ],
    constraints: ["1 <= prices.length <= 5000", "0 <= prices[i] <= 1000"],
    hints: [
      "Model day end with 3 crisp states: hold (own stock), sold (sold TODAY -> forces tomorrow rest!), and rest (own nothing & cooled down!).",
      "Transitions: nextHold = max(hold, rest - price), nextSold = hold + price, nextRest = max(rest, sold)!",
    ],
    approaches: {
      brute: { name: "Decision Tree Buy/Sell/Wait", time: "O(3^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "3-State Transition Machine", time: "O(n)", space: "O(1)", summary: "Return max(sold, rest) at end." },
      pitfall: "Updating hold BEFORE sold without saving temp values uses today's freshly bought stock to sell same-day!",
    },
    dryRun: {
      title: "prices = [1, 2, 3, 0, 2]",
      columns: ["Day (price)", "hold", "sold (just sold)", "rest (cooled)"],
      steps: [
        ["0 (1)", "-1", "-Inf", "0"],
        ["1 (2), 2 (3)", "max(-1, 0-3)=-1", "2", "1"],
        ["3 (0), 4 (2)", "max(-1, 2-0)=1", "1+2 = 3!", "max(1,2)=2 -> Ans 3"],
      ],
    },
    starter: {
      javascript: `function maxProfitCooldown(prices) {\n  \n}`,
      c: `int maxProfitCooldown(int* prices, int n) { return 0; }`,
      python: `def max_profit_cooldown(prices: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxProfitCooldown(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;
    hold = Math.max(hold, rest - p);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
}`,
      c: `#include <limits.h>
int maxProfitCooldown(int* prices, int n) {
    int hold = INT_MIN / 2, sold = 0, rest = 0;
    for (int i = 0; i < n; i++) {
        int prevSold = sold;
        sold = hold + prices[i];
        int buyToday = rest - prices[i];
        if (buyToday > hold) hold = buyToday;
        if (prevSold > rest) rest = prevSold;
    }
    return (sold > rest) ? sold : rest;
}`,
      python: `def max_profit_cooldown(prices: list[int]) -> int:
    hold, sold, rest = float("-inf"), 0, 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 0, 2]], expected: 3, inputDisplay: "prices=[1,2,3,0,2]" },
      { label: "Sample 2", args: [[1]], expected: 0, inputDisplay: "prices=[1]" },
      { label: "Cooldown Forced", args: [[1, 4, 2, 7]], expected: 6, inputDisplay: "prices=[1,4,2,7] (skip intermediate sell)" },
      { label: "Falling Forever", args: [[9, 7, 5, 3, 1]], expected: 0, inputDisplay: "prices=[9,7,5,3,1]", hidden: true },
      { label: "Two Jumps", args: [[2, 1, 4, 5, 2, 9]], expected: 10, inputDisplay: "prices=[2,1,4,5,2,9]", hidden: true },
      { label: "Gap Profit", args: [[6, 1, 3, 2, 4, 7]], expected: 6, inputDisplay: "prices=[6,1,3,2,4,7]", hidden: true },
    ],
    mcq: {
      question: "In the state machine, why MUST hold transition ONLY from hold or rest - p, NEVER from sold - p?",
      options: [
        "sold means you sold TODAY or YESTERDAY (forcing cooldown today), whereas rest guarantees at least 1 cooldown day elapsed!",
        "sold holds stock ownership",
        "Selling pays negative fee",
        "rest is initialized to -Infinity",
      ],
      answer: "sold means you sold TODAY or YESTERDAY (forcing cooldown today), whereas rest guarantees at least 1 cooldown day elapsed!",
      explanation: "Separating sold -> tomorrow rest strictly enforces the mandatory 1-day gap before re-buying!",
    },
  },
  {
    slug: "best-time-stock-with-fee",
    moduleSlug: MOD4,
    title: "Best Time to Buy and Sell Stock with Transaction Fee",
    trackTag: "CNAT Code · 2-State Stock DP",
    difficulty: "Medium",
    pattern: "Cash vs Hold State Machine With Fee",
    companies: ["Bloomberg", "Meta", "Google"],
    acceptance: "69%",
    fnName: "maxProfitWithFee",
    compareMode: "exact",
    statement: "Given daily stock prices and an integer transaction fee paid ONCE per completed buy+sell transaction, return the maximum profit achievable with unlimited non-overlapping trades.",
    examples: [
      { input: "prices = [1, 3, 2, 8, 4, 9], fee = 2", output: "8", explanation: "Buy 1 -> Sell 8 (+5 after fee 2) -> Buy 4 -> Sell 9 (+3 after fee 2) = 8." },
      { input: "prices = [1, 3, 7, 5, 10, 3], fee = 3", output: "6", explanation: "Buy 1 -> Sell 10 (9 - fee 3 = 6); skipping mid dip beats paying fee twice." },
    ],
    constraints: ["1 <= prices.length <= 5 * 10^4", "0 <= fee <= 5 * 10^4"],
    hints: [
      "Track just TWO numbers daily: cash (max cash owning 0 shares) and hold (max cash owning 1 share).",
      "Pay fee when selling: cash = max(cash, hold + price - fee) and hold = max(hold, cash - price)!",
    ],
    approaches: {
      brute: { name: "All Subset Transactions", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "2-State Cash/Hold Transition DP", time: "O(n)", space: "O(1)", summary: "Deduct fee on sell (or buy), avoiding micro-trades costing >= fee." },
      pitfall: "Deducting fee on BOTH buy AND sell charges double fee per trade!",
    },
    dryRun: {
      title: "prices = [1, 3, 2, 8, 4, 9], fee = 2",
      columns: ["Price", "cash (no stock)", "hold (1 stock)"],
      steps: [
        ["1, 3", "0 -> 0 (3-1-2=0)", "-1"],
        ["2, 8", "max(0, -1+8-2) = 5", "-1"],
        ["4, 9", "max(5, 1+9-2) = 8", "max(-1, 5-4) = 1 -> Ans 8!"],
      ],
    },
    starter: {
      javascript: `function maxProfitWithFee(prices, fee) {\n  \n}`,
      c: `int maxProfitWithFee(int* prices, int n, int fee) { return 0; }`,
      python: `def max_profit_with_fee(prices: list[int], fee: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxProfitWithFee(prices, fee) {
  let cash = 0, hold = -prices[0];
  for (let i = 1; i < prices.length; i++) {
    const prevCash = cash;
    cash = Math.max(cash, hold + prices[i] - fee);
    hold = Math.max(hold, prevCash - prices[i]);
  }
  return cash;
}`,
      c: `int maxProfitWithFee(int* prices, int n, int fee) {
    int cash = 0, hold = -prices[0];
    for (int i = 1; i < n; i++) {
        int prevCash = cash;
        int sell = hold + prices[i] - fee;
        if (sell > cash) cash = sell;
        int buy = prevCash - prices[i];
        if (buy > hold) hold = buy;
    }
    return cash;
}`,
      python: `def max_profit_with_fee(prices: list[int], fee: int) -> int:
    cash, hold = 0, -prices[0]
    for p in prices[1:]:
        cash, hold = max(cash, hold + p - fee), max(hold, cash - p)
    return cash`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3, 2, 8, 4, 9], 2], expected: 8, inputDisplay: "prices=[1,3,2,8,4,9], fee=2" },
      { label: "Sample 2", args: [[1, 3, 7, 5, 10, 3], 3], expected: 6, inputDisplay: "prices=[1,3,7,5,10,3], fee=3" },
      { label: "High Fee No Trade", args: [[1, 5, 2], 10], expected: 0, inputDisplay: "prices=[1,5,2], fee=10" },
      { label: "Zero Fee Unlimited", args: [[1, 5, 2, 8], 0], expected: 10, inputDisplay: "prices=[1,5,2,8], fee=0", hidden: true },
      { label: "Single Day", args: [[5], 2], expected: 0, inputDisplay: "prices=[5], fee=2", hidden: true },
      { label: "Flat Market", args: [[4, 4, 4, 4], 1], expected: 0, inputDisplay: "prices=[4,4,4,4], fee=1", hidden: true },
    ],
    mcq: {
      question: "Why doesn't selling on day i and immediately buying back on day i inside hold = max(hold, prevCash - p) violate anything if cash didn't go up?",
      options: [
        "Even if sell+buy happens on the same day, paying the fee >= 0 makes round-trip profit <= keeping existing hold!",
        "You get refunded fee on same-day trades",
        "Because prices strictly ascend",
        "Fee prevents buying below hold",
      ],
      answer: "Even if sell+buy happens on the same day, paying the fee >= 0 makes round-trip profit <= keeping existing hold!",
      explanation: "With non-negative fee, (hold + p - fee) - p = hold - fee <= hold, making simultaneous transitions algebraically safe!",
    },
  },
  {
    slug: "combination-sum-four-ways",
    moduleSlug: MOD4,
    title: "Combination Sum IV (Ordered Permutation Ways DP)",
    trackTag: "CNAT Code · Ordered Target-Outer Sum DP",
    difficulty: "Medium",
    pattern: "Target Outer Loop, Coins Inner Loop",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "54%",
    fnName: "combinationSum4Ways",
    compareMode: "exact",
    statement: "Given an array of DISTINCT positive integers nums and positive target, return the total number of ORDERED sequences (permutations count distinctly, e.g. (1,2) and (2,1) are 2 separate ways!) that sum strictly to target.",
    examples: [
      { input: "nums = [1, 2, 3], target = 4", output: "7", explanation: "(1,1,1,1), (1,1,2), (1,2,1), (1,3), (2,1,1), (2,2), (3,1) -> 7 sequences." },
      { input: "nums = [9], target = 3", output: "0", explanation: "No sequence sums to 3." },
    ],
    constraints: ["1 <= nums.length <= 200", "1 <= target <= 1000", "Answer fits 32-bit int."],
    hints: [
      "CRITICAL loop order rule: to count ORDERED sequences (permutations), put sum t = 1..target in the OUTER loop and num in nums in the INNER loop!",
      "At sum t, any sequence ending with num transitions cleanly from dp[t - num]!",
    ],
    approaches: {
      brute: { name: "Recursive Sequence Tree", time: "O(k^target)", space: "O(target)", summary: "Exponential without memo." },
      optimal: { name: "Target-Outer Bottom-Up DP", time: "O(target * n)", space: "O(target)", summary: "dp[0] = 1; dp[t] += dp[t - x] for every usable x <= t." },
      pitfall: "Putting nums OUTER and target INNER counts unordered COMBINATIONS (like Coin Change II: 4 ways for [1,2,3],4) instead of PERMUTATIONS (7 ways)!",
    },
    dryRun: {
      title: "nums = [1, 2, 3], target = 4",
      columns: ["Sum t", "Last Coin Predecessors", "dp[t]"],
      steps: [
        ["0, 1", "dp[0]=1; dp[1]=dp[0]=1", "1, 1"],
        ["2, 3", "dp[2]=dp[1]+dp[0]=2; dp[3]=2+1+1=4", "2, 4"],
        ["4", "dp[3] + dp[2] + dp[1] = 4 + 2 + 1", "7!"],
      ],
    },
    starter: {
      javascript: `function combinationSum4Ways(nums, target) {\n  \n}`,
      c: `int combinationSum4Ways(int* nums, int n, int target) { return 0; }`,
      python: `def combination_sum4_ways(nums: list[int], target: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function combinationSum4Ways(nums, target) {
  const dp = new Float64Array(target + 1);
  dp[0] = 1;
  for (let t = 1; t <= target; t++) {
    for (const x of nums) {
      if (t >= x) dp[t] += dp[t - x];
    }
  }
  return dp[target];
}`,
      c: `#include <stdlib.h>
int combinationSum4Ways(int* nums, int n, int target) {
    unsigned int* dp = (unsigned int*)calloc(target + 1, sizeof(unsigned int));
    dp[0] = 1;
    for (int t = 1; t <= target; t++) {
        for (int i = 0; i < n; i++) {
            if (t >= nums[i]) dp[t] += dp[t - nums[i]];
        }
    }
    int ans = (int)dp[target];
    free(dp);
    return ans;
}`,
      python: `def combination_sum4_ways(nums: list[int], target: int) -> int:
    dp = [0] * (target + 1)
    dp[0] = 1
    for t in range(1, target + 1):
        for x in nums:
            if t >= x:
                dp[t] += dp[t - x]
    return dp[target]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3], 4], expected: 7, inputDisplay: "nums=[1,2,3], target=4" },
      { label: "Sample 2", args: [[9], 3], expected: 0, inputDisplay: "nums=[9], target=3" },
      { label: "Order Matters", args: [[1, 2], 3], expected: 3, inputDisplay: "nums=[1,2], target=3 ((1,1,1),(1,2),(2,1))" },
      { label: "Exact Hit", args: [[5], 5], expected: 1, inputDisplay: "nums=[5], target=5", hidden: true },
      { label: "Larger Target", args: [[1, 2, 3], 5], expected: 13, inputDisplay: "nums=[1,2,3], target=5", hidden: true },
      { label: "Even Only Odd Goal", args: [[2, 4], 7], expected: 0, inputDisplay: "nums=[2,4], target=7", hidden: true },
    ],
    mcq: {
      question: "Why does looping target OUTER count (1,2) and (2,1) separately, whereas coins OUTER merges them into one?",
      options: [
        "Target-outer lets every number be appended onto smaller sums in ANY relative order, whereas coin-outer locks items in sorted loop order",
        "Target-outer uses more memory",
        "Coin-outer allows negatives",
        "Because dp[0] starts at 0",
      ],
      answer: "Target-outer lets every number be appended onto smaller sums in ANY relative order, whereas coin-outer locks items in sorted loop order",
      explanation: "Swap those two nested for lines and you cleanly control Permutation Count vs Combination Count!",
    },
  },
  {
    slug: "min-cost-for-tickets",
    moduleSlug: MOD4,
    title: "Minimum Cost For Tickets (1/7/30-Day Calendar DP)",
    trackTag: "CNAT Code · Sparse Calendar Horizon DP",
    difficulty: "Medium",
    pattern: "Calendar Day DP With Lookback Jumps",
    companies: ["Google", "Amazon", "Uber"],
    acceptance: "67%",
    fnName: "mincostTicketsPass",
    compareMode: "exact",
    statement: "You have sorted ascending travel days (1..365) and 3 ticket prices: costs = [1-day, 7-day, 30-day] pass costs. Buying a 7-day pass on day d covers [d..d+6]. Return the minimum total cost to cover every scheduled day in days.",
    examples: [
      { input: "days = [1, 4, 6, 7, 8, 20], costs = [2, 7, 15]", output: "11", explanation: "1-day on day 1 ($2), 7-day covering 4..10 ($7), 1-day on day 20 ($2) = $11." },
      { input: "days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30, 31], costs = [2, 7, 15]", output: "17", explanation: "30-day pass covers 1..30 ($15) + 1-day on 31 ($2) = $17." },
    ],
    constraints: ["1 <= days.length <= 365", "1 <= days[i] <= 365", "costs.length === 3."],
    hints: [
      "On any calendar day d that is NOT a travel day, you spend $0: dp[d] = dp[d - 1]!",
      "On a travel day d, pick cheapest pass ending on/covering d: min(dp[d-1]+costs[0], dp[max(0, d-7)]+costs[1], dp[max(0, d-30)]+costs[2])!",
    ],
    approaches: {
      brute: { name: "Try All 3 Passes per Travel Day", time: "O(3^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Calendar Timeline DP [1..lastDay]", time: "O(maxDay)", space: "O(maxDay)", summary: "At most 365 steps jumping cleanly back 1, 7, or 30 days." },
      pitfall: "Index out-of-bounds on d - 7 or d - 30 when d < 30 unless clamping Math.max(0, d - span)!",
    },
    dryRun: {
      title: "days = [1, 4, 6, 7, 8, 20], costs = [2, 7, 15]",
      columns: ["Day d", "Travel Day?", "Best dp[d]"],
      steps: [
        ["1..3", "Yes on 1", "dp[1..3] = 2"],
        ["4..8", "Travel days", "dp[4]=4, dp[6]=6, dp[7]=8, dp[8]=dp[1]+7=9"],
        ["20", "Travel (+2)", "dp[20] = 9 + 2 = 11!"],
      ],
    },
    starter: {
      javascript: `function mincostTicketsPass(days, costs) {\n  \n}`,
      c: `int mincostTicketsPass(int* days, int n, int* costs, int cSize) { return 0; }`,
      python: `def mincost_tickets_pass(days: list[int], costs: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function mincostTicketsPass(days, costs) {
  const travel = new Set(days);
  const lastDay = days[days.length - 1];
  const dp = new Int32Array(lastDay + 1);
  for (let d = 1; d <= lastDay; d++) {
    if (!travel.has(d)) {
      dp[d] = dp[d - 1];
    } else {
      dp[d] = Math.min(
        dp[d - 1] + costs[0],
        dp[Math.max(0, d - 7)] + costs[1],
        dp[Math.max(0, d - 30)] + costs[2]
      );
    }
  }
  return dp[lastDay];
}`,
      c: `#include <stdlib.h>
int mincostTicketsPass(int* days, int n, int* costs, int cSize) {
    (void)cSize;
    int last = days[n - 1];
    int has[366] = {0}, dp[366] = {0};
    for (int i = 0; i < n; i++) has[days[i]] = 1;
    for (int d = 1; d <= last; d++) {
        if (!has[d]) dp[d] = dp[d - 1];
        else {
            int c1 = dp[d - 1] + costs[0];
            int c7 = dp[(d > 7) ? d - 7 : 0] + costs[1];
            int c30 = dp[(d > 30) ? d - 30 : 0] + costs[2];
            int best = (c1 < c7) ? c1 : c7;
            if (c30 < best) best = c30;
            dp[d] = best;
        }
    }
    return dp[last];
}`,
      python: `def mincost_tickets_pass(days: list[int], costs: list[int]) -> int:
    travel = set(days)
    last = days[-1]
    dp = [0] * (last + 1)
    for d in range(1, last + 1):
        if d not in travel:
            dp[d] = dp[d - 1]
        else:
            dp[d] = min(
                dp[d - 1] + costs[0],
                dp[max(0, d - 7)] + costs[1],
                dp[max(0, d - 30)] + costs[2],
            )
    return dp[last]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 4, 6, 7, 8, 20], [2, 7, 15]], expected: 11, inputDisplay: "days=[1,4,6,7,8,20], costs=[2,7,15]" },
      { label: "Sample 2", args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30, 31], [2, 7, 15]], expected: 17, inputDisplay: "30-day + 1-day pass" },
      { label: "1-Day Always Best", args: [[1, 10, 20, 30], [1, 10, 50]], expected: 4, inputDisplay: "costs=[1,10,50]" },
      { label: "30-Day Cheaper Than 1-Day", args: [[5], [20, 15, 10]], expected: 10, inputDisplay: "costs=[20,15,10] single trip", hidden: true },
      { label: "Tight Cluster 7-Day", args: [[2, 3, 4, 5, 6], [2, 7, 25]], expected: 7, inputDisplay: "days=[2..6], costs=[2,7,25]", hidden: true },
      { label: "Late Year Day", args: [[300, 302, 365], [3, 7, 20]], expected: 9, inputDisplay: "days=[300,302,365]", hidden: true },
    ],
    mcq: {
      question: "Why evaluate buying a 30-day pass EVEN for a tiny 2-day cluster if costs[2] < costs[0]?",
      options: [
        "Since costs are NOT required to scale monotonically by duration, testing all 3 pass spans cleanly guarantees optimal minimum!",
        "30-day passes double coverage",
        "7-day passes expire immediately",
        "Because dp[0] starts at costs[2]",
      ],
      answer: "Since costs are NOT required to scale monotonically by duration, testing all 3 pass spans cleanly guarantees optimal minimum!",
      explanation: "Evaluating min(c1, c7, c30) at every travel day handles even inverted ticket pricing seamlessly!",
    },
  },
  {
    slug: "count-number-of-lis",
    moduleSlug: MOD4,
    title: "Number of Longest Increasing Subsequences",
    trackTag: "CNAT Code · Dual Len + Count Sequence DP",
    difficulty: "Medium",
    pattern: "Track Parallel len[i] and ways[i] Arrays",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "49%",
    fnName: "findNumberOfLIS",
    compareMode: "exact",
    statement: "Given integer array nums, return the TOTAL NUMBER of distinct-index STRICTLY increasing subsequences that achieve the MAXIMUM possible increasing length.",
    examples: [
      { input: "nums = [1, 3, 5, 4, 7]", output: "2", explanation: "Longest length is 4 achieved by TWO subsequences: [1,3,5,7] and [1,3,4,7]." },
      { input: "nums = [2, 2, 2, 2, 2]", output: "5", explanation: "Longest strictly increasing length is 1 -> all 5 singletons count." },
    ],
    constraints: ["1 <= nums.length <= 2000", "-10^6 <= nums[i] <= 10^6"],
    hints: [
      "Store TWO values at each ending index i: len[i] = max LIS length ending at i, AND cnt[i] = how many LIS chains achieve that length len[i]!",
      "For each j < i with nums[j] < nums[i]: if len[j] + 1 > len[i], strictly longer found so len[i] = len[j] + 1, cnt[i] = cnt[j]; else if len[j] + 1 === len[i], accumulate cnt[i] += cnt[j]!",
    ],
    approaches: {
      brute: { name: "Generate All 2^n Subsequences", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Parallel Length & Count Tabulation", time: "O(n^2)", space: "O(n)", summary: "Sum cnt[i] across all endpoints tying max(len)." },
      pitfall: "Forgetting to sum cnt[i] across ALL indices tying maxLen at the end drops endings at earlier peaks!",
    },
    dryRun: {
      title: "nums = [1, 3, 5, 4, 7]",
      columns: ["i (val)", "len[i]", "cnt[i] (Ways)"],
      steps: [
        ["0(1), 1(3)", "1, 2", "1, 1"],
        ["2(5), 3(4)", "3, 3", "1, 1 (both extend 3!)"],
        ["4(7)", "4", "cnt[2] + cnt[3] = 2!"],
      ],
    },
    starter: {
      javascript: `function findNumberOfLIS(nums) {\n  \n}`,
      c: `int findNumberOfLIS(int* nums, int n) { return 1; }`,
      python: `def find_number_of_lis(nums: list[int]) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function findNumberOfLIS(nums) {
  const n = nums.length;
  const len = new Int32Array(n).fill(1);
  const cnt = new Int32Array(n).fill(1);
  let maxLen = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (len[j] + 1 > len[i]) {
          len[i] = len[j] + 1;
          cnt[i] = cnt[j];
        } else if (len[j] + 1 === len[i]) {
          cnt[i] += cnt[j];
        }
      }
    }
    if (len[i] > maxLen) maxLen = len[i];
  }
  let ans = 0;
  for (let i = 0; i < n; i++) if (len[i] === maxLen) ans += cnt[i];
  return ans;
}`,
      c: `#include <stdlib.h>
int findNumberOfLIS(int* nums, int n) {
    int* len = (int*)malloc(sizeof(int) * n);
    int* cnt = (int*)malloc(sizeof(int) * n);
    int maxLen = 1;
    for (int i = 0; i < n; i++) {
        len[i] = 1; cnt[i] = 1;
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                if (len[j] + 1 > len[i]) { len[i] = len[j] + 1; cnt[i] = cnt[j]; }
                else if (len[j] + 1 == len[i]) cnt[i] += cnt[j];
            }
        }
        if (len[i] > maxLen) maxLen = len[i];
    }
    int ans = 0;
    for (int i = 0; i < n; i++) if (len[i] == maxLen) ans += cnt[i];
    free(len); free(cnt);
    return ans;
}`,
      python: `def find_number_of_lis(nums: list[int]) -> int:
    n = len(nums)
    length = [1] * n
    cnt = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i] = length[j] + 1
                    cnt[i] = cnt[j]
                elif length[j] + 1 == length[i]:
                    cnt[i] += cnt[j]
    mx = max(length)
    return sum(c for l, c in zip(length, cnt) if l == mx)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3, 5, 4, 7]], expected: 2, inputDisplay: "nums=[1,3,5,4,7]" },
      { label: "Sample 2", args: [[2, 2, 2, 2, 2]], expected: 5, inputDisplay: "nums=[2,2,2,2,2]" },
      { label: "Dual Pairs", args: [[1, 2, 4, 3, 5, 4, 7, 2]], expected: 3, inputDisplay: "nums=[1,2,4,3,5,4,7,2]" },
      { label: "Strictly Rising", args: [[1, 2, 3, 4]], expected: 1, inputDisplay: "nums=[1,2,3,4]", hidden: true },
      { label: "Two Disjoint Branches", args: [[3, 1, 2]], expected: 1, inputDisplay: "nums=[3,1,2]", hidden: true },
      { label: "Two Tied Peaks", args: [[2, 1]], expected: 2, inputDisplay: "nums=[2,1]", hidden: true },
    ],
    mcq: {
      question: "When nums[j] < nums[i] discovers len[j] + 1 > len[i], why OVERWRITE cnt[i] = cnt[j] instead of adding +=?",
      options: [
        "All previous counts at i belonged to a strictly shorter subsequence length—switching to the longer length resets ways to cnt[j]",
        "Old sequences are negative",
        "To avoid integer overflow",
        "Length never ties twice",
      ],
      answer: "All previous counts at i belonged to a strictly shorter subsequence length—switching to the longer length resets ways to cnt[j]",
      explanation: "Only equal-length ties accumulate (+= cnt[j]), while strict length improvements start fresh cleanly!",
    },
  },
  {
    slug: "paint-house-min-cost",
    moduleSlug: MOD4,
    title: "Paint House (3-Color Adjacent Transition DP)",
    trackTag: "CNAT Code · Multi-Choice Rolling Vector DP",
    difficulty: "Medium",
    pattern: "dp[c] = cost[c] + min(prevOtherColors)",
    companies: ["LinkedIn", "Google", "Amazon"],
    acceptance: "63%",
    fnName: "minCostPaintHouse",
    compareMode: "exact",
    statement: "There is a row of n houses; each house i can be painted Red (0), Blue (1), or Green (2) with positive cost given by costs[i] = [r, b, g]. No two ADJACENT houses may have the same color. Return the minimum cost to paint all houses.",
    examples: [
      { input: "costs = [[17, 2, 17], [16, 16, 5], [14, 3, 19]]", output: "10", explanation: "Paint house 0 Blue (2) -> house 1 Green (5) -> house 2 Blue (3) = 10." },
      { input: "costs = [[7, 6, 2]]", output: "2", explanation: "Single house picks cheapest color Green (2)." },
    ],
    constraints: ["1 <= costs.length <= 100", "3 colors per house."],
    hints: [
      "Keep ONLY 3 numbers [r, b, g] holding min total cost ending on Red, Blue, or Green after house i!",
      "At house i: nextR = costs[i][0] + min(b, g), nextB = costs[i][1] + min(r, g), nextG = costs[i][2] + min(r, b)!",
    ],
    approaches: {
      brute: { name: "Greedy Pick Cheapest Available Color", time: "O(n)", space: "O(1)", summary: "Fails when expensive house hides behind cheap color!" },
      optimal: { name: "3-Color Rolling State Vector DP", time: "O(n)", space: "O(1)", summary: "Track exact optimal cost per ending color in O(1) memory." },
      pitfall: "Greedy painting fails immediately when picking 2 on house 0 traps you into 100 on house 1 vs 17 + 1!",
    },
    dryRun: {
      title: "costs = [[17, 2, 17], [16, 16, 5], [14, 3, 19]]",
      columns: ["House i", "nextR", "nextB", "nextG"],
      steps: [
        ["0", "17", "2", "17"],
        ["1", "16+min(2,17)=18", "16+min(17,17)=33", "5+min(17,2)=7"],
        ["2", "14+min(33,7)=21", "3+min(18,7)=10!", "19+min(18,33)=37"],
      ],
    },
    starter: {
      javascript: `function minCostPaintHouse(costs) {\n  \n}`,
      c: `int minCostPaintHouse(int** costs, int n, int* cols) { return 0; }`,
      python: `def min_cost_paint_house(costs: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minCostPaintHouse(costs) {
  let [r, b, g] = costs[0];
  for (let i = 1; i < costs.length; i++) {
    const nr = costs[i][0] + Math.min(b, g);
    const nb = costs[i][1] + Math.min(r, g);
    const ng = costs[i][2] + Math.min(r, b);
    r = nr; b = nb; g = ng;
  }
  return Math.min(r, b, g);
}`,
      c: `int minCostPaintHouse(int** costs, int n, int* cols) {
    (void)cols;
    int r = costs[0][0], b = costs[0][1], g = costs[0][2];
    for (int i = 1; i < n; i++) {
        int nr = costs[i][0] + ((b < g) ? b : g);
        int nb = costs[i][1] + ((r < g) ? r : g);
        int ng = costs[i][2] + ((r < b) ? r : b);
        r = nr; b = nb; g = ng;
    }
    int m = (r < b) ? r : b;
    return (m < g) ? m : g;
}`,
      python: `def min_cost_paint_house(costs: list[list[int]]) -> int:
    r, b, g = costs[0]
    for cr, cb, cg in costs[1:]:
        r, b, g = cr + min(b, g), cb + min(r, g), cg + min(r, b)
    return min(r, b, g)`,
    },
    testCases: [
      { label: "Sample 1", args: [[[17, 2, 17], [16, 16, 5], [14, 3, 19]]], expected: 10, inputDisplay: "3 houses classic" },
      { label: "Sample 2", args: [[[7, 6, 2]]], expected: 2, inputDisplay: "1 house -> 2" },
      { label: "Anti Greedy Trap", args: [[[1, 10, 100], [1, 500, 500]]], expected: 11, inputDisplay: "pick Blue(10) + Red(1) instead of Red(1) + 500" },
      { label: "All Equal", args: [[[3, 3, 3], [3, 3, 3], [3, 3, 3]]], expected: 9, inputDisplay: "all equal 3", hidden: true },
      { label: "Four Houses", args: [[[1, 5, 3], [2, 9, 4], [8, 2, 7], [4, 6, 1]]], expected: 8, inputDisplay: "4 houses alternating", hidden: true },
      { label: "Zero Row", args: [[[0, 0, 0], [0, 0, 0]]], expected: 0, inputDisplay: "all zero costs", hidden: true },
    ],
    mcq: {
      question: "Why does greedy selection fail on [[1, 10, 100], [1, 500, 500]]?",
      options: [
        "Picking cheapest Red (1) on House 0 blocks Red (1) on House 1 forcing cost 500 (501 total), whereas DP takes Blue (10) + Red (1) = 11",
        "Blue costs double",
        "Green cannot repeat",
        "Colors must rotate alphabetically",
      ],
      answer: "Picking cheapest Red (1) on House 0 blocks Red (1) on House 1 forcing cost 500 (501 total), whereas DP takes Blue (10) + Red (1) = 11",
      explanation: "Greedy choices fail to anticipate future bottleneck rows—DP carries all 3 ending colors simultaneously so optimal combinations win!",
    },
  },
];
