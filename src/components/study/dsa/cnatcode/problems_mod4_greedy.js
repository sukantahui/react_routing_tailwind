// CnatCode Module 4 Track C — 16 Greedy Algorithms, Jumps & Interval Scheduling Problems (011_004)
const MOD4 = "011_004_cnatcode-dynamic-programming-and-greedy";

export const PROBLEMS_MOD4_GREEDY = [
  {
    slug: "jump-game-reach-end",
    moduleSlug: MOD4,
    title: "Jump Game (Greedy Max Reach Frontier)",
    trackTag: "CNAT Code · Reachability Frontier Greedy",
    difficulty: "Medium",
    pattern: "if i > farthest return false; farthest = max(farthest, i + nums[i])",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "39%",
    fnName: "canJumpEnd",
    compareMode: "exact",
    statement: "You are given an integer array nums initially positioned at index 0. Each element nums[i] specifies your MAXIMUM jump length from index i. Return true iff you can reach the last index (nums.length - 1).",
    examples: [
      { input: "nums = [2, 3, 1, 1, 4]", output: "true", explanation: "Jump 1 step to index 1 (reach 3), then 3 steps straight to index 4." },
      { input: "nums = [3, 2, 1, 0, 4]", output: "false", explanation: "Every path bottlenecks dead onto 0 at index 3." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 10^5"],
    hints: [
      "Think of a single expanding gas range farthest: at every reachable index i <= farthest, refuel to Math.max(farthest, i + nums[i])!",
      "As soon as i > farthest anywhere, index i is stranded behind zeros -> return false!",
    ],
    approaches: {
      brute: { name: "DP Jump-Table Boolean O(n^2)", time: "O(n^2)", space: "O(n)", summary: "Checks all j <= i." },
      optimal: { name: "Single-Pass Farthest Frontier Greedy", time: "O(n)", space: "O(1)", summary: "Monotonically expands reach horizon in O(1) memory." },
      pitfall: "Failing to guard if (i > farthest) return false inside the loop keeps extending reach from unreachable later islands!",
    },
    dryRun: {
      title: "nums = [3, 2, 1, 0, 4]",
      columns: ["Index i", "nums[i]", "i <= farthest?", "New farthest"],
      steps: [
        ["0..2", "3, 2, 1", "Yes", "max(3, 1+2, 2+1) = 3"],
        ["3", "0", "3 <= 3", "max(3, 3+0) = 3"],
        ["4", "4", "4 > 3 (Stranded!)", "Return false!"],
      ],
    },
    starter: {
      javascript: `function canJumpEnd(nums) {\n  \n}`,
      c: `#include <stdbool.h>\nbool canJumpEnd(int* nums, int n) { return true; }`,
      python: `def can_jump_end(nums: list[int]) -> bool:\n    return True`,
    },
    solution: {
      javascript: `function canJumpEnd(nums) {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }
  return true;
}`,
      c: `#include <stdbool.h>
bool canJumpEnd(int* nums, int n) {
    int farthest = 0;
    for (int i = 0; i < n; i++) {
        if (i > farthest) return false;
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (farthest >= n - 1) return true;
    }
    return true;
}`,
      python: `def can_jump_end(nums: list[int]) -> bool:
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
        if farthest >= len(nums) - 1:
            return True
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 3, 1, 1, 4]], expected: true, inputDisplay: "nums=[2,3,1,1,4]" },
      { label: "Sample 2", args: [[3, 2, 1, 0, 4]], expected: false, inputDisplay: "nums=[3,2,1,0,4]" },
      { label: "Single Zero Pass", args: [[0]], expected: true, inputDisplay: "nums=[0] (already at end!)" },
      { label: "Dead On Zero Start", args: [[0, 2, 3]], expected: false, inputDisplay: "nums=[0,2,3]", hidden: true },
      { label: "Skip Over Zero", args: [[2, 0, 0]], expected: true, inputDisplay: "nums=[2,0,0]", hidden: true },
      { label: "Disconnected Island", args: [[1, 0, 1, 0]], expected: false, inputDisplay: "nums=[1,0,1,0]", hidden: true },
    ],
    mcq: {
      question: "Why does [0] return true while [0, 2, 3] returns false?",
      options: [
        "At length 1, index 0 IS already the last index (nums.length - 1 = 0); at length 3, farthest stays 0 leaving index 1 unreachable",
        "Zero jumps 1 step by default",
        "Arrays of odd length pass",
        "Single elements cannot fail",
      ],
      answer: "At length 1, index 0 IS already the last index (nums.length - 1 = 0); at length 3, farthest stays 0 leaving index 1 unreachable",
      explanation: "Being at index 0 when n = 1 requires zero jumps cleanly!",
    },
  },
  {
    slug: "jump-game-ii-min-jumps",
    moduleSlug: MOD4,
    title: "Jump Game II (Minimum Jumps Greedy BFS)",
    trackTag: "CNAT Code · Level-Horizon Greedy Jumps",
    difficulty: "Medium",
    pattern: "Implicit BFS Window [curEnd .. farthest]",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "41%",
    fnName: "jumpMinCount",
    compareMode: "exact",
    statement: "Given a 0-indexed array nums where each nums[i] is maximum jump forward length from index i (guaranteed you CAN reach nums[n - 1]), return the MINIMUM number of jumps required to reach the last index in O(n) time and O(1) space.",
    examples: [
      { input: "nums = [2, 3, 1, 1, 4]", output: "2", explanation: "Jump 0 -> 1 (3), then 1 -> 4 (total 2 jumps)." },
      { input: "nums = [2, 3, 0, 1, 4]", output: "2", explanation: "0 -> 1 -> 4 reaches end in 2 jumps." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "Test guarantees end is reachable."],
    hints: [
      "Picture BFS levels: Jump #1 covers some contiguous window [1 .. curEnd]. Inside that window, scan the furthest next jump limit farthest = max(farthest, i + nums[i])!",
      "Stop the loop BEFORE n - 1 (i < n - 1)! Every time i === curEnd, you MUST spend one jump (jumps++) moving curEnd = farthest!",
    ],
    approaches: {
      brute: { name: "O(n^2) DP Jumps", time: "O(n^2)", space: "O(n)", summary: "Checks min(dp[j] + 1)." },
      optimal: { name: "Implicit BFS Window Greedy", time: "O(n)", space: "O(1)", summary: "Tracks current jump horizon curEnd and next best horizon farthest." },
      pitfall: "Looping i <= n - 1 triggers an extra unneeded jump right ON the finish line whenever curEnd === n - 1!",
    },
    dryRun: {
      title: "nums = [2, 3, 1, 1, 4] (n - 1 = 4)",
      columns: ["Index i (<4)", "farthest", "Hit curEnd?", "jumps / curEnd"],
      steps: [
        ["0 (2)", "2", "0 == 0 -> jump!", "jumps=1, curEnd=2"],
        ["1 (3)", "max(2, 1+3)=4", "No (1<2)", "jumps=1, curEnd=2"],
        ["2 (1)", "4", "2 == 2 -> jump!", "jumps=2, curEnd=4 (Done!)"],
      ],
    },
    starter: {
      javascript: `function jumpMinCount(nums) {\n  \n}`,
      c: `int jumpMinCount(int* nums, int n) { return 0; }`,
      python: `def jump_min_count(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function jumpMinCount(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) {
      jumps++;
      curEnd = farthest;
    }
  }
  return jumps;
}`,
      c: `int jumpMinCount(int* nums, int n) {
    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; i++) {
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (i == curEnd) {
            jumps++;
            curEnd = farthest;
        }
    }
    return jumps;
}`,
      python: `def jump_min_count(nums: list[int]) -> int:
    jumps = cur_end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            jumps += 1
            cur_end = farthest
    return jumps`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 3, 1, 1, 4]], expected: 2, inputDisplay: "nums=[2,3,1,1,4]" },
      { label: "Sample 2", args: [[2, 3, 0, 1, 4]], expected: 2, inputDisplay: "nums=[2,3,0,1,4]" },
      { label: "Already At End", args: [[0]], expected: 0, inputDisplay: "nums=[0] -> 0 jumps" },
      { label: "Direct First Jump", args: [[5, 1, 1, 1]], expected: 1, inputDisplay: "nums=[5,1,1,1] -> 1", hidden: true },
      { label: "Unit Steps", args: [[1, 1, 1, 1]], expected: 3, inputDisplay: "nums=[1,1,1,1] -> 3", hidden: true },
      { label: "Delayed Peak", args: [[1, 2, 1, 1, 1]], expected: 3, inputDisplay: "nums=[1,2,1,1,1] -> 3", hidden: true },
    ],
    mcq: {
      question: "Why iterate i < nums.length - 1 instead of i < nums.length?",
      options: [
        "Once reaching nums.length - 1, you have arrived—starting another jump when i === curEnd === n - 1 would overcount by 1!",
        "The last index always equals 0",
        "To skip checking index 0",
        "Because curEnd exceeds array length",
      ],
      answer: "Once reaching nums.length - 1, you have arrived—starting another jump when i === curEnd === n - 1 would overcount by 1!",
      explanation: "Looping strictly up to n - 2 stops seamlessly right as index n - 1 enters reach!",
    },
  },
  {
    slug: "gas-station-circuit",
    moduleSlug: MOD4,
    title: "Gas Station (Circular Tank Deficit Reset Greedy)",
    trackTag: "CNAT Code · Circular Deficit Reset Greedy",
    difficulty: "Medium",
    pattern: "Reset start = i + 1 Whenever tank < 0; Check total >= 0",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "46%",
    fnName: "canCompleteCircuit",
    compareMode: "exact",
    statement: "Along a circular route sit n gas stations: station i supplies gas[i] fuel and requires cost[i] fuel to drive to station (i + 1) % n. Starting with an empty tank, return the unique starting station index allowing a complete clockwise loop, or -1 if impossible.",
    examples: [
      { input: "gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]", output: "3", explanation: "Station 3 accumulates surplus 4-1=3, 5-2=3 -> easily crosses -2,-2,-2 deficit!" },
      { input: "gas = [2, 3, 4], cost = [3, 4, 3]", output: "-1", explanation: "Total gas 9 < total cost 10—mathematically impossible." },
    ],
    constraints: ["1 <= gas.length <= 10^5", "Guaranteed unique answer if solvable."],
    hints: [
      "If sum(gas) < sum(cost), NO starting point can ever finish -> return -1! Conversely if sum(gas) >= sum(cost), a valid starting station ALWAYS exists!",
      "Sweep i = 0..n-1 tracking tank += gas[i] - cost[i]: if tank < 0, NEITHER start NOR ANY station between start and i can succeed, so set start = i + 1 and tank = 0!",
    ],
    approaches: {
      brute: { name: "Simulate Loop From Every Start i", time: "O(n^2)", space: "O(1)", summary: "TLE on 10^5 stations." },
      optimal: { name: "Single-Pass Deficit Reset Greedy", time: "O(n)", space: "O(1)", summary: "Track both totalNet and current run tank; reset candidate start past every negative stall." },
      pitfall: "Forgetting totalNet < 0 global check returns candidate start even when fuel runs short globally!",
    },
    dryRun: {
      title: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
      columns: ["Station i", "Net (gas-cost)", "tank", "Candidate start"],
      steps: [
        ["0, 1, 2", "-2, -2, -2", "< 0 each -> reset!", "start advances 1 -> 2 -> 3"],
        ["3", "4 - 1 = +3", "3", "3"],
        ["4", "5 - 2 = +3", "6 (>=0, totalNet=0)", "Return start = 3!"],
      ],
    },
    starter: {
      javascript: `function canCompleteCircuit(gas, cost) {\n  \n}`,
      c: `int canCompleteCircuit(int* gas, int n, int* cost, int m) { return -1; }`,
      python: `def can_complete_circuit(gas: list[int], cost: list[int]) -> int:\n    return -1`,
    },
    solution: {
      javascript: `function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const net = gas[i] - cost[i];
    total += net;
    tank += net;
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }
  return total >= 0 ? start : -1;
}`,
      c: `int canCompleteCircuit(int* gas, int n, int* cost, int m) {
    (void)m;
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < n; i++) {
        int net = gas[i] - cost[i];
        total += net;
        tank += net;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return (total >= 0) ? start : -1;
}`,
      python: `def can_complete_circuit(gas: list[int], cost: list[int]) -> int:
    total = tank = start = 0
    for i, (g, c) in enumerate(zip(gas, cost)):
        net = g - c
        total += net
        tank += net
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3, inputDisplay: "gas=[1..5], cost=[3..2] -> 3" },
      { label: "Sample 2 Impossible", args: [[2, 3, 4], [3, 4, 3]], expected: -1, inputDisplay: "total gas < total cost -> -1" },
      { label: "Single Zero Deficit", args: [[5], [4]], expected: 0, inputDisplay: "gas=[5], cost=[4] -> 0" },
      { label: "Exact Tie Break", args: [[5, 1, 2, 3, 4], [4, 4, 1, 5, 1]], expected: 4, inputDisplay: "wrap finish at station 4", hidden: true },
      { label: "Start At Zero", args: [[3, 1, 1], [1, 2, 2]], expected: 0, inputDisplay: "start=0", hidden: true },
      { label: "Single Impossible", args: [[2], [5]], expected: -1, inputDisplay: "gas=[2], cost=[5] -> -1", hidden: true },
    ],
    mcq: {
      question: "If starting at start runs out of gas at station i, why can we jump candidate straight to i + 1 instead of start + 1?",
      options: [
        "Since arrival fuel at EVERY middle station k in [start..i] was >= 0, starting fresh with 0 fuel at k can only arrive at i EVEN WORSE (< 0)!",
        "Stations after start have double gas",
        "Cost strictly increases",
        "Only last indices work",
      ],
      answer: "Since arrival fuel at EVERY middle station k in [start..i] was >= 0, starting fresh with 0 fuel at k can only arrive at i EVEN WORSE (< 0)!",
      explanation: "Dropping positive prefix surplus before k shrinks tank strictly deeper negative by station i, skipping all middle points safely!",
    },
  },
  {
    slug: "lemonade-change-bills",
    moduleSlug: MOD4,
    title: "Lemonade Change (Priority Denomination Greedy)",
    trackTag: "CNAT Code · Cashier Denomination Greedy",
    difficulty: "Easy",
    pattern: "Spend Rare $10 Bills Before Flexible $5 Bills",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "58%",
    fnName: "lemonadeChangeOk",
    compareMode: "exact",
    statement: "Customers buy $5 lemonade one-by-one paying with bills ($5, $10, or $20). Starting with zero cash register balance, return true if you can always hand back exact change to every customer in order.",
    examples: [
      { input: "bills = [5, 5, 5, 10, 20]", output: "true", explanation: "Register holds 3x$5 -> $10 gives $5 -> $20 gets $10+$5." },
      { input: "bills = [5, 5, 10, 10, 20]", output: "false", explanation: "$20 sees two $10s and ZERO $5 bills!" },
    ],
    constraints: ["1 <= bills.length <= 10^5", "bills[i] is 5, 10, or 20."],
    hints: [
      "$5 bills are universally flexible (needed to break BOTH $10 and $20), whereas $10 ONLY helps break $20!",
      "When making $15 change for $20: ALWAYS spend 1x$10 + 1x$5 FIRST before falling back to 3x$5!",
    ],
    approaches: {
      brute: { name: "Search Change Branching", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Greedily Hoard $5 Bills", time: "O(n)", space: "O(1)", summary: "Count only five and ten bills (nobody receives $20 back as change!)." },
      pitfall: "Spending 3x$5 BEFORE checking ten > 0 && five > 0 runs out of $5 bills when later $10s arrive!",
    },
    dryRun: {
      title: "bills = [5, 5, 5, 10, 20]",
      columns: ["Bill Paid", "five, ten", "Change Given"],
      steps: [
        ["5, 5, 5", "3, 0", "$0"],
        ["10", "2, 1", "$5"],
        ["20", "1, 0", "Prioritize $10+$5 -> true!"],
      ],
    },
    starter: {
      javascript: `function lemonadeChangeOk(bills) {\n  \n}`,
      c: `#include <stdbool.h>\nbool lemonadeChangeOk(int* bills, int n) { return true; }`,
      python: `def lemonade_change_ok(bills: list[int]) -> bool:\n    return True`,
    },
    solution: {
      javascript: `function lemonadeChangeOk(bills) {
  let five = 0, ten = 0;
  for (const b of bills) {
    if (b === 5) five++;
    else if (b === 10) {
      if (five === 0) return false;
      five--;
      ten++;
    } else {
      if (ten > 0 && five > 0) {
        ten--;
        five--;
      } else if (five >= 3) {
        five -= 3;
      } else {
        return false;
      }
    }
  }
  return true;
}`,
      c: `#include <stdbool.h>
bool lemonadeChangeOk(int* bills, int n) {
    int five = 0, ten = 0;
    for (int i = 0; i < n; i++) {
        if (bills[i] == 5) five++;
        else if (bills[i] == 10) {
            if (!five) return false;
            five--; ten++;
        } else {
            if (ten > 0 && five > 0) { ten--; five--; }
            else if (five >= 3) five -= 3;
            else return false;
        }
    }
    return true;
}`,
      python: `def lemonade_change_ok(bills: list[int]) -> bool:
    five = ten = 0
    for b in bills:
        if b == 5:
            five += 1
        elif b == 10:
            if not five: return False
            five -= 1
            ten += 1
        else:
            if ten and five:
                ten -= 1
                five -= 1
            elif five >= 3:
                five -= 3
            else:
                return False
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: [[5, 5, 5, 10, 20]], expected: true, inputDisplay: "bills=[5,5,5,10,20]" },
      { label: "Sample 2", args: [[5, 5, 10, 10, 20]], expected: false, inputDisplay: "bills=[5,5,10,10,20]" },
      { label: "3x5 Fallback Needed", args: [[5, 5, 5, 20]], expected: true, inputDisplay: "bills=[5,5,5,20]" },
      { label: "Starts With 10", args: [[10, 5]], expected: false, inputDisplay: "bills=[10,5]", hidden: true },
      { label: "Anti Spend3x5 Save", args: [[5, 5, 5, 10, 20, 10]], expected: true, inputDisplay: "prioritizing $10+$5 on $20 saves $5 for final $10 -> true", hidden: true },
      { label: "All Fives", args: [[5, 5, 5, 5]], expected: true, inputDisplay: "bills=[5,5,5,5]", hidden: true },
    ],
    mcq: {
      question: "Why NEVER even track $20 bill count inside the cashier variables?",
      options: [
        "Every drink costs $5, so maximum change needed is $15—nobody can ever receive a $20 bill back as change!",
        "Because $20 bills expire",
        "Customers only pay one $20",
        "Register wraps $20 into two $10s",
      ],
      answer: "Every drink costs $5, so maximum change needed is $15—nobody can ever receive a $20 bill back as change!",
      explanation: "$20s are strictly sink bills while $5 is universal currency (two $5s >= one $10 flexibility-wise)!",
    },
  },
  {
    slug: "two-city-scheduling-greedy",
    moduleSlug: MOD4,
    title: "Two City Scheduling (Opportunity Cost Difference Sort)",
    trackTag: "CNAT Code · Regret-Delta Greedy Sort",
    difficulty: "Medium",
    pattern: "Sort By (costA - costB) Ascending",
    companies: ["Bloomberg", "Meta", "Google"],
    acceptance: "67%",
    fnName: "twoCitySchedCost",
    compareMode: "exact",
    statement: "A company interviews 2n candidates: flying candidate i to City A costs costs[i][0] and City B costs costs[i][1]. Exactly n candidates MUST fly to City A and n to City B. Return the MINIMUM total travel cost.",
    examples: [
      { input: "costs = [[10, 20], [30, 200], [400, 50], [30, 20]]", output: "110", explanation: "Send idx 0 (10) & idx 1 (30) to A; idx 2 (50) & idx 3 (20) to B -> 110." },
      { input: "costs = [[259, 770], [448, 54], [926, 667], [184, 139], [840, 118], [577, 469]]", output: "1859", explanation: "Sorting by relative savings (aCost - bCost) balances n vs n cleanly." },
    ],
    constraints: ["2 <= costs.length <= 100", "Length is even."],
    hints: [
      "Suppose initially EVERYONE flew to City B (paying sum of bCost), and now we pick n people to switch to City A adjusting total by (aCost - bCost)!",
      "Sort ascending by (costs[i][0] - costs[i][1]): send the first half (most negative/smallest delta = highest savings in A!) to A, and second half to B!",
    ],
    approaches: {
      brute: { name: "2D Knapsack / Choice DP", time: "O(n^2)", space: "O(n^2)", summary: "Overkill when greedy sort solves faster." },
      optimal: { name: "Opportunity Cost Delta Sort", time: "O(n log n)", space: "O(n)", summary: "First n after sorting by (A - B) go to City A; remainder go to City B." },
      pitfall: "Sorting ONLY by costA misses people who save way more in B (like [100, 1000] vs [10, 15])!",
    },
    dryRun: {
      title: "costs sorted by (A - B): [30,200](-170), [10,20](-10), [30,20](+10), [400,50](+350)",
      columns: ["Half", "Assigned Pairs", "Chosen Costs"],
      steps: [
        ["First n=2 (City A)", "[30,200], [10,20]", "30 + 10 = 40"],
        ["Second n=2 (City B)", "[30,20], [400,50]", "20 + 50 = 70 -> Total 110!"],
      ],
    },
    starter: {
      javascript: `function twoCitySchedCost(costs) {\n  \n}`,
      c: `int twoCitySchedCost(int** costs, int n, int* cols) { return 0; }`,
      python: `def two_city_sched_cost(costs: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function twoCitySchedCost(costs) {
  const sorted = [...costs].sort((a, b) => (a[0] - a[1]) - (b[0] - b[1]));
  const half = sorted.length / 2;
  let total = 0;
  for (let i = 0; i < half; i++) total += sorted[i][0];
  for (let i = half; i < sorted.length; i++) total += sorted[i][1];
  return total;
}`,
      c: `#include <stdlib.h>
static int cmpDiff(const void* a, const void* b) {
    const int* p = *(const int* const*)a;
    const int* q = *(const int* const*)b;
    return (p[0] - p[1]) - (q[0] - q[1]);
}
int twoCitySchedCost(int** costs, int n, int* cols) {
    (void)cols;
    qsort(costs, n, sizeof(int*), cmpDiff);
    int half = n / 2, total = 0;
    for (int i = 0; i < half; i++) total += costs[i][0];
    for (int i = half; i < n; i++) total += costs[i][1];
    return total;
}`,
      python: `def two_city_sched_cost(costs: list[list[int]]) -> int:
    s = sorted(costs, key=lambda x: x[0] - x[1])
    n = len(s) // 2
    return sum(c[0] for c in s[:n]) + sum(c[1] for c in s[n:])`,
    },
    testCases: [
      { label: "Sample 1", args: [[[10, 20], [30, 200], [400, 50], [30, 20]]], expected: 110, inputDisplay: "4 candidates -> 110" },
      { label: "Sample 2", args: [[[259, 770], [448, 54], [926, 667], [184, 139], [840, 118], [577, 469]]], expected: 1859, inputDisplay: "6 candidates -> 1859" },
      { label: "Twin Tie", args: [[[10, 10], [10, 10]]], expected: 20, inputDisplay: "equal costs -> 20" },
      { label: "Two People Swap", args: [[[10, 100], [5, 1000]]], expected: 105, inputDisplay: "must pick B for first, A for second!", hidden: true },
      { label: "Identical Ratio", args: [[[100, 1], [100, 2]]], expected: 101, inputDisplay: "[[100,1],[100,2]] -> 101", hidden: true },
      { label: "Zeros Free", args: [[[0, 50], [50, 0]]], expected: 0, inputDisplay: "exact 0 cost", hidden: true },
    ],
    mcq: {
      question: "Look at [[10, 100], [5, 1000]]: why NOT send the second candidate [5, 1000] to City B even though both have small A-costs?",
      options: [
        "Delta (5 - 1000 = -995) beats (10 - 100 = -90), correctly sending [5, 1000] to A and saving $895 overall!",
        "5 is smaller than 10",
        "100 is odd",
        "Costs must be descending",
      ],
      answer: "Delta (5 - 1000 = -995) beats (10 - 100 = -90), correctly sending [5, 1000] to A and saving $895 overall!",
      explanation: "Regret sorting always evaluates BOTH choices simultaneously rather than looking at one column blindly!",
    },
  },
  {
    slug: "partition-labels-greedy",
    moduleSlug: MOD4,
    title: "Partition Labels (Greedy Furthest Last-Seen Span)",
    trackTag: "CNAT Code · Last-Occurrence Span Cut",
    difficulty: "Medium",
    pattern: "Stretch end = max(end, last[s[i]]); Cut when i === end",
    companies: ["Amazon", "Meta", "Google"],
    acceptance: "80%",
    fnName: "partitionLabelsStr",
    compareMode: "exact",
    statement: "Given a lowercase string s, split s into as MANY contiguous parts as possible so that NO letter appears in more than one part (concatenating the parts rebuilds s cleanly). Return an integer array containing the lengths of each part.",
    examples: [
      { input: 's = "ababcbacadefegdehijhklij"', output: "[9, 7, 8]", explanation: 'Parts "ababcbaca" (9), "defegde" (7), "hijhklij" (8) keep every character localized.' },
      { input: 's = "eccbbbbdec"', output: "[10]", explanation: "'e' and 'c' span start to finish forcing 1 whole partition." },
    ],
    constraints: ["1 <= s.length <= 500", "Lowercase English letters."],
    hints: [
      "Precompute last[ch] storing the FINAL index where letter ch appears anywhere in s.",
      "Walk i = 0..n-1 stretching current partition right wall end = Math.max(end, last[s[i]]). The moment i === end, EVERY letter seen since start has ended, so cut [start..i] cleanly!",
    ],
    approaches: {
      brute: { name: "Build Intervals & Merge", time: "O(n)", space: "O(1)", summary: "Equivalent interval merging." },
      optimal: { name: "Greedy End Frontier Cut", time: "O(n)", space: "O(1)", summary: "Uses fixed 26-int lastSeen table and cuts immediately when i reaches end." },
      pitfall: "Forgetting to update start = i + 1 after cutting returns cumulative end+1 instead of segment lengths!",
    },
    dryRun: {
      title: 's = "ababcbacadefegde"',
      columns: ["Scan", "Active end max(last)", "Cut Size i - start + 1"],
      steps: [
        ["0..8 (a..a)", "a@8 -> stretches to 8", "At i=8: cut len 9"],
        ["9..15 (d..e)", "d@14, e@15", "At i=15: cut len 7 -> [9, 7]"],
      ],
    },
    starter: {
      javascript: `function partitionLabelsStr(s) {\n  \n}`,
      c: `#include <stdlib.h>\nint* partitionLabelsStr(char* s, int* rs) { *rs = 0; return NULL; }`,
      python: `def partition_labels_str(s: str) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function partitionLabelsStr(s) {
  const last = new Int32Array(26);
  for (let i = 0; i < s.length; i++) last[s.charCodeAt(i) - 97] = i;
  const res = [];
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s.charCodeAt(i) - 97]);
    if (i === end) {
      res.push(i - start + 1);
      start = i + 1;
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
#include <string.h>
int* partitionLabelsStr(char* s, int* rs) {
    int n = strlen(s), last[26] = {0};
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    int* res = (int*)malloc(sizeof(int) * (n + 1));
    int start = 0, end = 0, w = 0;
    for (int i = 0; i < n; i++) {
        int l = last[s[i] - 'a'];
        if (l > end) end = l;
        if (i == end) { res[w++] = i - start + 1; start = i + 1; }
    }
    *rs = w;
    return res;
}`,
      python: `def partition_labels_str(s: str) -> list[int]:
    last = {ch: i for i, ch in enumerate(s)}
    res = []
    start = end = 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])
        if i == end:
            res.append(i - start + 1)
            start = i + 1
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: ["ababcbacadefegdehijhklij"], expected: [9, 7, 8], inputDisplay: 's="ababcbacadefegdehijhklij"' },
      { label: "Sample 2", args: ["eccbbbbdec"], expected: [10], inputDisplay: 's="eccbbbbdec"' },
      { label: "All Distinct", args: ["abcd"], expected: [1, 1, 1, 1], inputDisplay: 's="abcd"' },
      { label: "Single Char", args: ["z"], expected: [1], inputDisplay: 's="z"', hidden: true },
      { label: "Twin Blocks", args: ["aabbbcc"], expected: [2, 3, 2], inputDisplay: 's="aabbbcc"', hidden: true },
      { label: "Wrapped All", args: ["abccba"], expected: [6], inputDisplay: 's="abccba"', hidden: true },
    ],
    mcq: {
      question: "How is cutting when i === end mathematically guaranteed safe?",
      options: [
        "Every character occurring inside [start..i] has last[ch] <= end === i, so ZERO occurrences exist later in s[i+1..n-1]!",
        "Because characters arrive in alphabetical order",
        "Because end stays constant",
        "Each partition has length >= 2",
      ],
      answer: "Every character occurring inside [start..i] has last[ch] <= end === i, so ZERO occurrences exist later in s[i+1..n-1]!",
      explanation: "Taking the first cut where i === maxLastSeen achieves the strict greedy maximum partition count!",
    },
  },
  {
    slug: "non-overlapping-intervals",
    moduleSlug: MOD4,
    title: "Non-overlapping Intervals (Earliest End-Time Greedy)",
    trackTag: "CNAT Code · Earliest Finish Interval Greedy",
    difficulty: "Medium",
    pattern: "Sort by END Time Ascending (Keep Earliest Finishing)",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "54%",
    fnName: "eraseOverlapIntervals",
    compareMode: "exact",
    statement: "Given an array of intervals [start_i, end_i], return the MINIMUM number of intervals you need to REMOVE so the remaining intervals do NOT overlap (note intervals touching at a boundary like [1, 2] and [2, 3] are non-overlapping!).",
    examples: [
      { input: "intervals = [[1,2],[2,3],[3,4],[1,3]]", output: "1", explanation: "Erase [1,3] leaving [1,2],[2,3],[3,4]." },
      { input: "intervals = [[1,2],[1,2],[1,2]]", output: "2", explanation: "Keep 1 copy, erase the other 2." },
    ],
    constraints: ["1 <= intervals.length <= 10^5", "Boundary-touching [1,2] and [2,3] stays valid."],
    hints: [
      "Think 'Classic Activity Selection': how do you KEEP the MAXIMUM number of non-overlapping intervals?",
      "Sort ascending by END time a[1] - b[1]! Whenever curStart >= prevEnd, keep it (prevEnd = curEnd); whenever curStart < prevEnd, overlap forced so increment removed++ (dropping the later-ending cur interval)!",
    ],
    approaches: {
      brute: { name: "DP Longest Interval Chain", time: "O(n^2)", space: "O(n)", summary: "Quadratic without binary search." },
      optimal: { name: "Sort by End Time + Greedy Keep", time: "O(n log n)", space: "O(n)", summary: "Earlier finishing intervals always leave maximum space for future meetings!" },
      pitfall: "Sorting by START time fails [1, 100], [2, 3], [4, 5] unless also explicitly discarding larger end cleanly!",
    },
    dryRun: {
      title: "sorted by end: [1,2], [2,3], [1,3], [3,4]",
      columns: ["Interval", "prevEnd", "start >= prevEnd?", "removed"],
      steps: [
        ["[1, 2]", "-Inf -> 2", "Keep!", "0"],
        ["[2, 3]", "2 -> 3", "2 >= 2 (Keep!)", "0"],
        ["[1, 3]", "3", "1 < 3 (Overlap! Drop)", "1"],
        ["[3, 4]", "3 -> 4", "3 >= 3 (Keep!)", "1!"],
      ],
    },
    starter: {
      javascript: `function eraseOverlapIntervals(intervals) {\n  \n}`,
      c: `int eraseOverlapIntervals(int** intervals, int n, int* cols) { return 0; }`,
      python: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function eraseOverlapIntervals(intervals) {
  const s = [...intervals].sort((a, b) => a[1] - b[1]);
  let prevEnd = -Infinity, removed = 0;
  for (const [start, end] of s) {
    if (start >= prevEnd) {
      prevEnd = end;
    } else {
      removed++;
    }
  }
  return removed;
}`,
      c: `#include <stdlib.h>
static int cmpEnd(const void* a, const void* b) {
    const int* x = *(const int* const*)a;
    const int* y = *(const int* const*)b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}
int eraseOverlapIntervals(int** intervals, int n, int* cols) {
    (void)cols;
    qsort(intervals, n, sizeof(int*), cmpEnd);
    int prevEnd = intervals[0][1], removed = 0;
    for (int i = 1; i < n; i++) {
        if (intervals[i][0] >= prevEnd) prevEnd = intervals[i][1];
        else removed++;
    }
    return removed;
}`,
      python: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    s = sorted(intervals, key=lambda x: x[1])
    prev_end = float("-inf")
    removed = 0
    for start, end in s:
        if start >= prev_end:
            prev_end = end
        else:
            removed += 1
    return removed`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1, inputDisplay: "4 intervals -> remove 1" },
      { label: "Sample 2", args: [[[1, 2], [1, 2], [1, 2]]], expected: 2, inputDisplay: "3 identical -> remove 2" },
      { label: "Already Disjoint", args: [[[1, 2], [2, 3]]], expected: 0, inputDisplay: "touching bounds -> 0" },
      { label: "Giant Wrapper", args: [[[1, 100], [2, 3], [4, 5], [6, 7]]], expected: 1, inputDisplay: "[1,100] spans 3 tiny ones -> 1", hidden: true },
      { label: "Negatives", args: [[[-52, 31], [-73, -26], [82, 97], [-65, -11], [-62, -49]]], expected: 3, inputDisplay: "negative coordinates -> 3 removed", hidden: true },
      { label: "Single", args: [[[5, 10]]], expected: 0, inputDisplay: "[[5,10]] -> 0", hidden: true },
    ],
    mcq: {
      question: "When [[1, 100], [2, 3], [4, 5]] is sorted ascending by END time, which interval comes FIRST?",
      options: [
        "[2, 3] (ends earliest!), naturally avoiding picking giant blocking span [1, 100]",
        "[1, 100]",
        "[4, 5]",
        "All tie equally",
      ],
      answer: "[2, 3] (ends earliest!), naturally avoiding picking giant blocking span [1, 100]",
      explanation: "End-time sorting prioritizes earliest release so maximum remaining intervals fit cleanly!",
    },
  },
  {
    slug: "min-arrows-burst-balloons",
    moduleSlug: MOD4,
    title: "Minimum Number of Arrows to Burst Balloons",
    trackTag: "CNAT Code · Shared-Point Overlap Greedy",
    difficulty: "Medium",
    pattern: "Sort by END Ascending; Shoot at Right Edge",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "59%",
    fnName: "findMinArrowShots",
    compareMode: "exact",
    statement: "Spherical balloons taped to an infinite wall stretch horizontally over closed intervals [xStart, xEnd]. Shooting ONE vertical arrow at x bursts ALL balloons satisfying xStart <= x <= xEnd (touching boundaries burst too!). Return minimum arrows to burst EVERY balloon.",
    examples: [
      { input: "points = [[10,16],[2,8],[1,6],[7,12]]", output: "2", explanation: "Shoot x=6 (bursts [2,8] & [1,6]) and x=11 (bursts [7,12] & [10,16])." },
      { input: "points = [[1,2],[2,3],[3,4],[4,5]]", output: "2", explanation: "x=2 hits first two; x=4 hits last two." },
    ],
    constraints: ["1 <= points.length <= 10^5", "-2^31 <= start <= end <= 2^31 - 1"],
    hints: [
      "Compare directly with Non-overlapping Intervals! Note ONE subtle boundary tweak: here [1, 2] and [2, 3] SHARE x=2 so ONE arrow bursts BOTH (start <= arrowX bursts; need new arrow ONLY if start > arrowX)!",
      "In C/C++ watch out: a[1] - b[1] OVERFLOWS 32-bit int for [-2147483646, 2147483647]—always use relational comparator (a[1] > b[1]) - (a[1] < b[1])!",
    ],
    approaches: {
      brute: { name: "Try Shooting Every Coordinate", time: "O(n^2)", space: "O(1)", summary: "Fails huge coordinate ranges." },
      optimal: { name: "Sort by xEnd Ascending + Strict > Check", time: "O(n log n)", space: "O(n)", summary: "Place arrow greedily at first balloon's right edge xEnd." },
      pitfall: "Sorting with subtraction a[1] - b[1] overflows 32-bit integers on extreme -2^31 .. +2^31 endpoints!",
    },
    dryRun: {
      title: "points sorted by end: [1,6], [2,8], [7,12], [10,16]",
      columns: ["Balloon", "Current Arrow X", "start > arrowX?", "Arrows"],
      steps: [
        ["[1, 6]", "arrow=6", "Initial", "1"],
        ["[2, 8]", "6", "2 <= 6 (Bursts free!)", "1"],
        ["[7, 12], [10, 16]", "12", "7 > 6 -> new arrow@12, hits 10<=12", "2!"],
      ],
    },
    starter: {
      javascript: `function findMinArrowShots(points) {\n  \n}`,
      c: `int findMinArrowShots(int** points, int n, int* cols) { return 0; }`,
      python: `def find_min_arrow_shots(points: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function findMinArrowShots(points) {
  const s = [...points].sort((a, b) => a[1] - b[1]);
  let arrows = 1, arrowX = s[0][1];
  for (let i = 1; i < s.length; i++) {
    if (s[i][0] > arrowX) {
      arrows++;
      arrowX = s[i][1];
    }
  }
  return arrows;
}`,
      c: `#include <stdlib.h>
static int cmpB(const void* a, const void* b) {
    int ea = (*(const int* const*)a)[1];
    int eb = (*(const int* const*)b)[1];
    return (ea > eb) - (ea < eb);
}
int findMinArrowShots(int** points, int n, int* cols) {
    (void)cols;
    qsort(points, n, sizeof(int*), cmpB);
    int arrows = 1, arrowX = points[0][1];
    for (int i = 1; i < n; i++) {
        if (points[i][0] > arrowX) { arrows++; arrowX = points[i][1]; }
    }
    return arrows;
}`,
      python: `def find_min_arrow_shots(points: list[list[int]]) -> int:
    s = sorted(points, key=lambda x: x[1])
    arrows = 1
    arrow_x = s[0][1]
    for start, end in s[1:]:
        if start > arrow_x:
            arrows += 1
            arrow_x = end
    return arrows`,
    },
    testCases: [
      { label: "Sample 1", args: [[[10, 16], [2, 8], [1, 6], [7, 12]]], expected: 2, inputDisplay: "4 overlapping -> 2" },
      { label: "Sample 2 Touching", args: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 2, inputDisplay: "touching chains -> 2" },
      { label: "All Disjoint", args: [[[1, 2], [3, 4], [5, 6]]], expected: 3, inputDisplay: "disjoint -> 3" },
      { label: "32-bit Extreme Bounds", args: [[[-2147483646, -2147483645], [2147483646, 2147483647]]], expected: 2, inputDisplay: "INT_MIN..INT_MAX -> 2", hidden: true },
      { label: "All Nested Inside", args: [[[1, 10], [2, 9], [3, 8]]], expected: 1, inputDisplay: "all nested -> 1", hidden: true },
      { label: "Single", args: [[[5, 5]]], expected: 1, inputDisplay: "[[5,5]] -> 1", hidden: true },
    ],
    mcq: {
      question: "Compare Non-overlapping Intervals (#189) vs Minimum Arrows (#190): which boundary inequality differs?",
      options: [
        "Non-overlapping allows touching (start >= prevEnd keeps), whereas Balloon Arrows BURST touching ends so strictly start > arrowX requires a new arrow!",
        "Balloons sort descending",
        "Non-overlapping checks start times",
        "Arrows check midpoints",
      ],
      answer: "Non-overlapping allows touching (start >= prevEnd keeps), whereas Balloon Arrows BURST touching ends so strictly start > arrowX requires a new arrow!",
      explanation: "One inequality boundary (>= vs >) captures closed-point intersection vs disjoint interval scheduling!",
    },
  },
  {
    slug: "queue-reconstruction-height",
    moduleSlug: MOD4,
    title: "Queue Reconstruction by Height (Tallest-First Insert)",
    trackTag: "CNAT Code · Height-Sorted Greedy Insertion",
    difficulty: "Medium",
    pattern: "Sort Tallest Desc (k Asc), Splice at Index k",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "74%",
    fnName: "reconstructQueueHeights",
    compareMode: "exact",
    statement: "You have scrambled people people[i] = [h_i, k_i] where h_i is person's height and k_i is exact count of people standing strictly IN FRONT of them with height >= h_i. Reconstruct and return the original queue.",
    examples: [
      { input: "people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]", output: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]", explanation: "Each person sees exact k_i >= people ahead!" },
      { input: "people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]", output: "[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]", explanation: "Tallest-first placement guarantees later shorter insertions stay completely invisible to taller earlier items!" },
    ],
    constraints: ["1 <= people.length <= 2000", "Valid queue exists."],
    hints: [
      "Key insight: SHORTER people inserted later are INVISIBLE to TALLER people already seated (>= h ignores strictly shorter)! Thus place tallest people FIRST!",
      "Sort descending by height h (tie-break ascending by k), then insert every person [h, k] directly at index k (res.splice(k, 0, p))!",
    ],
    approaches: {
      brute: { name: "Assign Empty Slots Smallest First", time: "O(n^2)", space: "O(n)", summary: "Counting empty seats works too." },
      optimal: { name: "Tallest-First Greedy Splice Insertion", time: "O(n^2)", space: "O(n)", summary: "Tall items settle exact relative positions first; shorter items slide safely into exact k index." },
      pitfall: "Sorting ties [7, 1] before [7, 0] breaks insertion (k=1 splices beyond length 0)! Always break equal heights by a[1] - b[1]!",
    },
    dryRun: {
      title: "Sorted desc h: [7,0], [7,1], [6,1], [5,0], [5,2], [4,4]",
      columns: ["Insert [h, k]", "Action (splice at k)", "Queue State"],
      steps: [
        ["[7,0], [7,1]", "idx 0, idx 1", "[[7,0], [7,1]]"],
        ["[6,1]", "idx 1", "[[7,0], [6,1], [7,1]]"],
        ["[5,0], [5,2], [4,4]", "idx 0, 2, 4", "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]"],
      ],
    },
    starter: {
      javascript: `function reconstructQueueHeights(people) {\n  \n}`,
      c: `#include <stdlib.h>\nint** reconstructQueueHeights(int** people, int n, int* cols, int* rs, int** rcs) { *rs = n; return people; }`,
      python: `def reconstruct_queue_heights(people: list[list[int]]) -> list[list[int]]:\n    return []`,
    },
    solution: {
      javascript: `function reconstructQueueHeights(people) {
  const s = [...people].sort((a, b) => (b[0] !== a[0] ? b[0] - a[0] : a[1] - b[1]));
  const res = [];
  for (const p of s) {
    res.splice(p[1], 0, p);
  }
  return res;
}`,
      c: `#include <stdlib.h>
#include <string.h>
static int cmpQ(const void* a, const void* b) {
    const int* x = *(const int* const*)a;
    const int* y = *(const int* const*)b;
    if (x[0] != y[0]) return y[0] - x[0];
    return x[1] - y[1];
}
int** reconstructQueueHeights(int** people, int n, int* cols, int* rs, int** rcs) {
    (void)cols;
    qsort(people, n, sizeof(int*), cmpQ);
    int** res = (int**)malloc(sizeof(int*) * n);
    *rcs = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) {
        int pos = people[i][1];
        for (int j = i; j > pos; j--) res[j] = res[j - 1];
        res[pos] = people[i];
        (*rcs)[i] = 2;
    }
    *rs = n;
    return res;
}`,
      python: `def reconstruct_queue_heights(people: list[list[int]]) -> list[list[int]]:
    res = []
    for p in sorted(people, key=lambda x: (-x[0], x[1])):
        res.insert(p[1], p)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]], expected: [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]], inputDisplay: "6 people classic" },
      { label: "Sample 2", args: [[[6, 0], [5, 0], [4, 0], [3, 2], [2, 2], [1, 4]]], expected: [[4, 0], [5, 0], [2, 2], [3, 2], [1, 4], [6, 0]], inputDisplay: "6 varied heights" },
      { label: "Single Person", args: [[[5, 0]]], expected: [[5, 0]], inputDisplay: "[[5,0]]" },
      { label: "Already Ordered Same Height", args: [[[5, 2], [5, 0], [5, 1]]], expected: [[5, 0], [5, 1], [5, 2]], inputDisplay: "equal heights tie break", hidden: true },
      { label: "Descending Straight", args: [[[9, 0], [5, 1], [2, 2]]], expected: [[9, 0], [5, 1], [2, 2]], inputDisplay: "descending -> [9,5,2]", hidden: true },
      { label: "Reversed Rising", args: [[[1, 0], [5, 0], [9, 0]]], expected: [[1, 0], [5, 0], [9, 0]], inputDisplay: "all k=0 -> sorted asc!", hidden: true },
    ],
    mcq: {
      question: "When sorting by height DESCENDING, why MUST equal heights tie-break by k ASCENDING (a[1] - b[1])?",
      options: [
        "Every already-inserted equal-height peer counts toward k, so [7, 0] must enter index 0 BEFORE [7, 1] shifts into index 1!",
        "Equal heights always have k=0",
        "To reverse order at the end",
        "Splice fails at odd indices",
      ],
      answer: "Every already-inserted equal-height peer counts toward k, so [7, 0] must enter index 0 BEFORE [7, 1] shifts into index 1!",
      explanation: "Smaller k has fewer >= items ahead of it, so it settles leftward first seamlessly!",
    },
  },
  {
    slug: "task-scheduler-idle-slots",
    moduleSlug: MOD4,
    title: "Task Scheduler (Max-Frequency Frame Packing Greedy)",
    trackTag: "CNAT Code · Most-Frequent Frame Formula",
    difficulty: "Medium",
    pattern: "max(tasks.length, (maxFreq - 1) * (n + 1) + numMaxFreq)",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "60%",
    fnName: "leastIntervalTasks",
    compareMode: "exact",
    statement: "You have CPU tasks array ('A'..'Z') and non-negative cooldown integer n. Identical tasks MUST sit at least n intervals apart (either other tasks OR idle run between them). Return the MINIMUM CPU intervals needed to finish all tasks.",
    examples: [
      { input: 'tasks = ["A","A","A","B","B","B"], n = 2', output: "8", explanation: "A -> B -> idle -> A -> B -> idle -> A -> B = 8 slots." },
      { input: 'tasks = ["A","A","A","B","B","B"], n = 0', output: "6", explanation: "Cooldown 0 needs zero idles -> tasks.length = 6." },
    ],
    constraints: ["1 <= tasks.length <= 10^4", "0 <= n <= 100"],
    hints: [
      "The SINGLE highest-frequency letter maxFreq (occurring M times) creates M - 1 mandatory gaps of width n + 1, ended by countOfMaxTasks final items!",
      "Frame slots = (maxFreq - 1) * (n + 1) + numMax. If extra tasks overflow every idle slot cleanly with room to spare, NO idles are needed at all -> Math.max(tasks.length, frameSlots)!",
    ],
    approaches: {
      brute: { name: "Max-Heap + Cooldown Queue Simulation", time: "O(T log 26)", space: "O(26)", summary: "Direct step-by-step simulation." },
      optimal: { name: "O(N) Greedy Frame Geometry Formula", time: "O(tasks.length)", space: "O(1)", summary: "Count 26 letter frequencies, extract maxFreq & maxCount, return max(len, formula)." },
      pitfall: "Forgetting Math.max(tasks.length, formula) returns LESS than tasks.length when many distinct tasks overflow small cooldown n!",
    },
    dryRun: {
      title: 'tasks = ["A","A","A","B","B","B"], n = 2',
      columns: ["Metric", "Value", "Calculation"],
      steps: [
        ["freqs", "A:3, B:3", "maxFreq = 3, numMax = 2"],
        ["(3 - 1) * (2 + 1) + 2", "2 * 3 + 2", "8 slots ([AB_][AB_][AB])"],
        ["max(len=6, 8)", "8", "Return 8!"],
      ],
    },
    starter: {
      javascript: `function leastIntervalTasks(tasks, n) {\n  \n}`,
      c: `int leastIntervalTasks(char* tasks, int tLen, int n) { return tLen; }`,
      python: `def least_interval_tasks(tasks: list[str], n: int) -> int:\n    return len(tasks)`,
    },
    solution: {
      javascript: `function leastIntervalTasks(tasks, n) {
  const freq = new Int32Array(26);
  let maxFreq = 0;
  for (const ch of tasks) {
    const f = ++freq[ch.charCodeAt(0) - 65];
    if (f > maxFreq) maxFreq = f;
  }
  let maxCount = 0;
  for (let i = 0; i < 26; i++) if (freq[i] === maxFreq) maxCount++;
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}`,
      c: `int leastIntervalTasks(char* tasks, int tLen, int n) {
    int freq[26] = {0}, maxFreq = 0, maxCount = 0;
    for (int i = 0; i < tLen; i++) {
        int f = ++freq[tasks[i] - 'A'];
        if (f > maxFreq) maxFreq = f;
    }
    for (int i = 0; i < 26; i++) if (freq[i] == maxFreq) maxCount++;
    int frame = (maxFreq - 1) * (n + 1) + maxCount;
    return (tLen > frame) ? tLen : frame;
}`,
      python: `def least_interval_tasks(tasks: list[str], n: int) -> int:
    freq = [0] * 26
    for ch in tasks:
        freq[ord(ch) - 65] += 1
    mx = max(freq)
    cnt = freq.count(mx)
    return max(len(tasks), (mx - 1) * (n + 1) + cnt)`,
    },
    testCases: [
      { label: "Sample 1", args: [["A", "A", "A", "B", "B", "B"], 2], expected: 8, inputDisplay: "A x3, B x3, n=2 -> 8" },
      { label: "Sample 2 Cooldown 0", args: [["A", "A", "A", "B", "B", "B"], 0], expected: 6, inputDisplay: "n=0 -> 6" },
      { label: "Overflow No Idles", args: [["A", "A", "A", "B", "B", "B", "C", "D", "E", "F"], 2], expected: 10, inputDisplay: "lots distinct -> len 10" },
      { label: "Single Task", args: [["Z"], 50], expected: 1, inputDisplay: "['Z'], n=50 -> 1", hidden: true },
      { label: "Gap n=3", args: [["A", "A", "A", "A", "B", "C"], 3], expected: 13, inputDisplay: "A x4, n=3 -> 13", hidden: true },
      { label: "All Unique", args: [["A", "B", "C", "D"], 5], expected: 4, inputDisplay: "distinct -> 4", hidden: true },
    ],
    mcq: {
      question: "Why doesn't adding extra distinct tasks (beyond filling all idles) force NEW cooldown idles?",
      options: [
        "Once idle holes inside the (maxFreq - 1) frames fill up, remaining tasks simply widen each round gap further without tightening spacing!",
        "Extra tasks bypass cooldown",
        "Max-frequency doubles",
        "Cooldown only applies to A and B",
      ],
      answer: "Once idle holes inside the (maxFreq - 1) frames fill up, remaining tasks simply widen each round gap further without tightening spacing!",
      explanation: "Stretching frames wider preserves valid spacing >= n, so zero idles are ever inserted once tasks.length exceeds frame size!",
    },
  },
  {
    slug: "hand-of-straights-cards",
    moduleSlug: MOD4,
    title: "Hand of Straights (Min-Card Group Forming Greedy)",
    trackTag: "CNAT Code · Sorted Frequency Greedy",
    difficulty: "Medium",
    pattern: "Sort Keys + Always Start Group From Smallest Remaining",
    companies: ["Google", "Amazon", "Bloomberg"],
    acceptance: "57%",
    fnName: "isNStraightHand",
    compareMode: "exact",
    statement: "Alice holds integer cards in hand and wants to rearrange ALL cards into groups of exact groupSize where each group contains groupSize consecutive integers [x, x + 1, ..., x + groupSize - 1]. Return true iff possible.",
    examples: [
      { input: "hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize = 3", output: "true", explanation: "Groups cleanly as [1,2,3], [2,3,4], [6,7,8]." },
      { input: "hand = [1, 2, 3, 4, 5], groupSize = 4", output: "false", explanation: "5 cannot divide into groups of 4." },
    ],
    constraints: ["1 <= hand.length <= 10^4", "1 <= groupSize <= hand.length"],
    hints: [
      "Quick fail: if hand.length % groupSize !== 0, return false right away!",
      "Every leftover SMALLEST card start has NO smaller integer left below it—so it MUST start a consecutive run [start .. start + groupSize - 1]! Subtract count[start] from all cards in that run!",
    ],
    approaches: {
      brute: { name: "Backtrack Grouping", time: "Exponential", space: "O(n)", summary: "Infeasible." },
      optimal: { name: "Sorted Unique Keys + Batch Count Subtract", time: "O(n log n)", space: "O(n)", summary: "Batch-consume frequency need = count.get(x) across [x..x+groupSize-1] in one jump." },
      pitfall: "Forgetting to check count.get(x + d) < need (not just === 0!) when batch subtracting duplicates!",
    },
    dryRun: {
      title: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
      columns: ["Smallest Key x", "Freq", "Consume [x, x+1, x+2]"],
      steps: [
        ["1", "1", "-1 from 1,2,3 -> left {2:1,3:1,4:1,6:1,7:1,8:1}"],
        ["2", "1", "-1 from 2,3,4"],
        ["6", "1", "-1 from 6,7,8 -> True!"],
      ],
    },
    starter: {
      javascript: `function isNStraightHand(hand, groupSize) {\n  \n}`,
      c: `#include <stdbool.h>\nbool isNStraightHand(int* hand, int n, int groupSize) { return false; }`,
      python: `def is_n_straight_hand(hand: list[int], group_size: int) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function isNStraightHand(hand, groupSize) {
  if (hand.length % groupSize !== 0) return false;
  const cnt = new Map();
  for (const x of hand) cnt.set(x, (cnt.get(x) || 0) + 1);
  const keys = [...cnt.keys()].sort((a, b) => a - b);
  for (const x of keys) {
    const need = cnt.get(x);
    if (need === 0) continue;
    for (let d = 0; d < groupSize; d++) {
      const avail = cnt.get(x + d) || 0;
      if (avail < need) return false;
      cnt.set(x + d, avail - need);
    }
  }
  return true;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
static int cmpIntH(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}
bool isNStraightHand(int* hand, int n, int groupSize) {
    if (n % groupSize != 0) return false;
    qsort(hand, n, sizeof(int), cmpIntH);
    bool* used = (bool*)calloc(n, 1);
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        int cur = hand[i], need = 0;
        for (int j = i; j < n && need < groupSize; j++) {
            if (!used[j] && hand[j] == cur) {
                used[j] = true;
                cur++;
                need++;
            }
        }
        if (need < groupSize) { free(used); return false; }
    }
    free(used);
    return true;
}`,
      python: `from collections import Counter
def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    if len(hand) % group_size:
        return False
    cnt = Counter(hand)
    for x in sorted(cnt):
        need = cnt[x]
        if need > 0:
            for d in range(group_size):
                if cnt[x + d] < need:
                    return False
                cnt[x + d] -= need
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 6, 2, 3, 4, 7, 8], 3], expected: true, inputDisplay: "9 cards, group=3 -> true" },
      { label: "Sample 2 Size Mismatch", args: [[1, 2, 3, 4, 5], 4], expected: false, inputDisplay: "5 cards, group=4 -> false" },
      { label: "Gap Fails", args: [[1, 2, 4, 5], 2], expected: true, inputDisplay: "[1,2] + [4,5] -> true" },
      { label: "Strict Consecutive Fail", args: [[1, 1, 2, 2, 3, 4], 3], expected: false, inputDisplay: "duplicate shortage -> false", hidden: true },
      { label: "GroupSize 1", args: [[9, 2, 7], 1], expected: true, inputDisplay: "groupSize=1 always true", hidden: true },
      { label: "Duplicate Runs", args: [[2, 2, 3, 3, 4, 4], 3], expected: true, inputDisplay: "2x [2,3,4] -> true", hidden: true },
    ],
    mcq: {
      question: "Why MUST the smallest remaining card x strictly begin a straight [x .. x + groupSize - 1] rather than sitting inside the middle of one?",
      options: [
        "No card x - 1 exists anywhere left in the pool, so x can ONLY act as the minimum element of its straight!",
        "Group sizes are always odd",
        "Largest card determines start",
        "Map keys are unsorted",
      ],
      answer: "No card x - 1 exists anywhere left in the pool, so x can ONLY act as the minimum element of its straight!",
      explanation: "Being minimal forces uniqueness of placement, turning grouping into deterministic greedy consumption!",
    },
  },
  {
    slug: "merge-triplets-target",
    moduleSlug: MOD4,
    title: "Merge Triplets to Form Target Triplet",
    trackTag: "CNAT Code · Dominated Filter Greedy",
    difficulty: "Medium",
    pattern: "Discard Overshooting Triplets; Union Component Hits",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "67%",
    fnName: "mergeTripletsTarget",
    compareMode: "exact",
    statement: "You have triplets[i] = [a, b, c] and target = [x, y, z]. Any operation picks two triplets replacing one with [max(a1,a2), max(b1,b2), max(c1,c2)]. Return true iff repeated operations can produce exact target.",
    examples: [
      { input: "triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]", output: "true", explanation: "Ignore [1,8,4] (overshoots 7!); merge [2,5,3] & [1,7,5] -> [2,7,5]." },
      { input: "triplets = [[3,4,5],[4,5,6]], target = [3,2,5]", output: "false", explanation: "All triplets exceed y = 2!" },
    ],
    constraints: ["1 <= triplets.length <= 10^5", "Positive integer coordinates."],
    hints: [
      "Because max only INCREASES values and NEVER decreases them, ANY triplet having t[0] > x OR t[1] > y OR t[2] > z is POISONOUS—never touch it!",
      "Among all SAFE triplets (<= target on EVERY axis), simply check whether all 3 coordinates x, y, and z appear cleanly at least once!",
    ],
    approaches: {
      brute: { name: "Subset Bitmask Search", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Single-Pass Filter + 3-Bit Mask", time: "O(n)", space: "O(1)", summary: "Skip triplets exceeding any target coord; OR together coordinate-match bits." },
      pitfall: "Forgetting to ignore a triplet that matches x cleanly yet OVERSHOOTS y ([2, 99, 5] poisons [2, 7, 5])!",
    },
    dryRun: {
      title: "triplets=[[2,5,3],[1,8,4],[1,7,5]], target=[2,7,5]",
      columns: ["Triplet", "Safe <= [2,7,5]?", "Hit Coords Mask"],
      steps: [
        ["[2, 5, 3]", "Yes", "hits [0] (x=2) -> mask {x}"],
        ["[1, 8, 4]", "No (8 > 7! Skip)", "mask {x}"],
        ["[1, 7, 5]", "Yes", "hits [1],[2] -> {x,y,z} -> True!"],
      ],
    },
    starter: {
      javascript: `function mergeTripletsTarget(triplets, target) {\n  \n}`,
      c: `#include <stdbool.h>\nbool mergeTripletsTarget(int** triplets, int n, int* cols, int* target, int tSize) { return false; }`,
      python: `def merge_triplets_target(triplets: list[list[int]], target: list[int]) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function mergeTripletsTarget(triplets, target) {
  let [g0, g1, g2] = [false, false, false];
  const [tx, ty, tz] = target;
  for (const [a, b, c] of triplets) {
    if (a > tx || b > ty || c > tz) continue;
    if (a === tx) g0 = true;
    if (b === ty) g1 = true;
    if (c === tz) g2 = true;
    if (g0 && g1 && g2) return true;
  }
  return false;
}`,
      c: `#include <stdbool.h>
bool mergeTripletsTarget(int** triplets, int n, int* cols, int* target, int tSize) {
    (void)cols; (void)tSize;
    bool g0 = false, g1 = false, g2 = false;
    int tx = target[0], ty = target[1], tz = target[2];
    for (int i = 0; i < n; i++) {
        int a = triplets[i][0], b = triplets[i][1], c = triplets[i][2];
        if (a > tx || b > ty || c > tz) continue;
        if (a == tx) g0 = true;
        if (b == ty) g1 = true;
        if (c == tz) g2 = true;
        if (g0 && g1 && g2) return true;
    }
    return false;
}`,
      python: `def merge_triplets_target(triplets: list[list[int]], target: list[int]) -> bool:
    tx, ty, tz = target
    good = [False, False, False]
    for a, b, c in triplets:
        if a > tx or b > ty or c > tz:
            continue
        if a == tx: good[0] = True
        if b == ty: good[1] = True
        if c == tz: good[2] = True
        if all(good):
            return True
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [[[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]], expected: true, inputDisplay: "3 triplets -> true" },
      { label: "Sample 2 Poisoned", args: [[[3, 4, 5], [4, 5, 6]], [3, 2, 5]], expected: false, inputDisplay: "all exceed 2 -> false" },
      { label: "Split Three Separate", args: [[[2, 1, 1], [1, 7, 1], [1, 1, 5]]], expected: false, inputDisplay: "wait need target arg!" },
    ].slice(0, 2).concat([
      { label: "Three Safe Singles", args: [[[2, 1, 1], [1, 7, 1], [1, 1, 5]], [2, 7, 5]], expected: true, inputDisplay: "each contributes 1 axis -> true" },
      { label: "Exact Single Match", args: [[[3, 4, 5]], [3, 4, 5]], expected: true, inputDisplay: "exact match -> true", hidden: true },
      { label: "Overshoot Poison Match", args: [[[2, 7, 9], [1, 1, 5]], [2, 7, 5]], expected: false, inputDisplay: "9 > 5 poisons 2 & 7 -> false", hidden: true },
      { label: "Missing Z Axis", args: [[[2, 1, 3], [1, 7, 4]], [2, 7, 5]], expected: false, inputDisplay: "z never hits 5 -> false", hidden: true },
    ]),
    mcq: {
      question: "Why can you combine ALL safe non-overshooting triplets greedily without worrying about pairing sequence?",
      options: [
        "Coordinate-wise max is associative/commutative, and safe entries stay <= target while hits lift each axis to exact target!",
        "Triplets are already sorted",
        "Max takes minimum when equal",
        "Only 2 triplets can ever merge",
      ],
      answer: "Coordinate-wise max is associative/commutative, and safe entries stay <= target while hits lift each axis to exact target!",
      explanation: "Safe monotonicity turns multi-step merging into a pure 3-flag O(n) check!",
    },
  },
  {
    slug: "valid-parenthesis-string-star",
    moduleSlug: MOD4,
    title: "Valid Parenthesis String With Wildcard '*' (Range Balance Greedy)",
    trackTag: "CNAT Code · [minOpen, maxOpen] Interval Greedy",
    difficulty: "Medium",
    pattern: "Track Tight Open-Count Interval [lo, hi]",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "39%",
    fnName: "checkValidStringStar",
    compareMode: "exact",
    statement: "Given string s containing '(', ')', and wildcard '*' (where EACH '*' can represent '(', ')', OR empty string \"\"), return true if s can represent a valid balanced parentheses string.",
    examples: [
      { input: 's = "(*))"', output: "true", explanation: "Wildcard '*' becomes '(' matching outer ')' -> '(())'." },
      { input: 's = "(((*)"', output: "false", explanation: "Even making '*' become ')' leaves 1 unclosed '('." },
    ],
    constraints: ["1 <= s.length <= 100"],
    hints: [
      "Instead of branching 3^n ways on '*', track ONLY the reachable range [lo, hi] of currently open '(' counts!",
      "'(' shifts [lo+1, hi+1]; ')' shifts [lo-1, hi-1]; '*' widens [lo-1, hi+1]! Always clamp lo = max(0, lo) (can't go negative), and fail immediately if hi < 0; succeed iff lo === 0 at end!",
    ],
    approaches: {
      brute: { name: "2D DP dp[i][open]", time: "O(n^2)", space: "O(n^2)", summary: "Quadratic memo table." },
      optimal: { name: "Continuous Open-Count Interval Greedy", time: "O(n)", space: "O(1)", summary: "Propagates contiguous reachable range [lo, hi] cleanly in linear pass!" },
      pitfall: "Failing to clamp lo = Math.max(0, lo) mid-string lets future openings fix invalid negative dip earlier!",
    },
    dryRun: {
      title: 's = "(*))"',
      columns: ["Char", "[lo, hi] Before Clamp", "Clamp lo>=0 / hi<0?"],
      steps: [
        ["'('", "[1, 1]", "[1, 1]"],
        ["'*'", "[0, 2]", "[0, 2]"],
        ["')', ')'", "[-1, 1] -> [0, 0]", "[0, 0] -> lo === 0 True!"],
      ],
    },
    starter: {
      javascript: `function checkValidStringStar(s) {\n  \n}`,
      c: `#include <stdbool.h>\nbool checkValidStringStar(char* s) { return true; }`,
      python: `def check_valid_string_star(s: str) -> bool:\n    return True`,
    },
    solution: {
      javascript: `function checkValidStringStar(s) {
  let lo = 0, hi = 0;
  for (const ch of s) {
    if (ch === "(") {
      lo++;
      hi++;
    } else if (ch === ")") {
      lo--;
      hi--;
    } else {
      lo--;
      hi++;
    }
    if (hi < 0) return false;
    if (lo < 0) lo = 0;
  }
  return lo === 0;
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool checkValidStringStar(char* s) {
    int lo = 0, hi = 0, n = strlen(s);
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') { lo++; hi++; }
        else if (s[i] == ')') { lo--; hi--; }
        else { lo--; hi++; }
        if (hi < 0) return false;
        if (lo < 0) lo = 0;
    }
    return lo == 0;
}`,
      python: `def check_valid_string_star(s: str) -> bool:
    lo = hi = 0
    for ch in s:
        if ch == "(":
            lo += 1; hi += 1
        elif ch == ")":
            lo -= 1; hi -= 1
        else:
            lo -= 1; hi += 1
        if hi < 0:
            return False
        if lo < 0:
            lo = 0
    return lo == 0`,
    },
    testCases: [
      { label: "Sample 1", args: ["(*))"], expected: true, inputDisplay: 's="(*))"' },
      { label: "Sample 2", args: ["(((*)"], expected: false, inputDisplay: 's="(((*)"' },
      { label: "Only Wildcard", args: ["***"], expected: true, inputDisplay: 's="***"' },
      { label: "Early Invalid Close", args: [")("], expected: false, inputDisplay: 's=")("' , hidden: true },
      { label: "Empty Choice Star", args: ["(*)"], expected: true, inputDisplay: 's="(*)"', hidden: true },
      { label: "Reverse Clamp Safe", args: ["*("], expected: false, inputDisplay: 's="*("', hidden: true },
    ],
    mcq: {
      question: "Why does if (lo < 0) lo = 0 work cleanly instead of leaving negative values?",
      options: [
        "Negative branch choices came from greedily making a previous '*' act as ')' when empty '' stayed valid at 0 instead!",
        "Negative opens wrap around positive",
        "All stars default to '('",
        "Stack resets automatically",
      ],
      answer: "Negative branch choices came from greedily making a previous '*' act as ')' when empty '' stayed valid at 0 instead!",
      explanation: "Because hi >= 0 guarantees some valid choice kept balance >= 0, pruning invalid < 0 paths leaves lo = 0 exact!",
    },
  },
  {
    slug: "maximum-units-on-truck",
    moduleSlug: MOD4,
    title: "Maximum Units on a Truck (Fractional Knapsack Greedy)",
    trackTag: "CNAT Code · Unit-Density Greedy Sort",
    difficulty: "Easy",
    pattern: "Sort Descending by Units/Box; Fill truckSize",
    companies: ["Amazon", "Google", "Flipkart"],
    acceptance: "74%",
    fnName: "maximumUnitsTruck",
    compareMode: "exact",
    statement: "You load boxTypes[i] = [numberOfBoxes, unitsPerBox] onto a truck holding at most truckSize TOTAL boxes. You can take ANY integer quantity of each box type (splitting across batches). Return MAXIMUM total units loadable.",
    examples: [
      { input: "boxTypes = [[1,3],[2,2],[3,1]], truckSize = 4", output: "8", explanation: "1 box of 3 (+3), 2 boxes of 2 (+4), 1 box of 1 (+1) = 8 units across 4 boxes." },
      { input: "boxTypes = [[5,10],[2,5],[4,7],[3,9]], truckSize = 10", output: "91", explanation: "Fill top density boxes first: 5*10 + 3*9 + 2*7 = 91." },
    ],
    constraints: ["1 <= boxTypes.length <= 1000", "1 <= truckSize <= 10^6"],
    hints: [
      "Unlike 0/1 Knapsack where whole indivisible items vary in weight, here EVERY box takes exact capacity 1!",
      "Always take boxes with the HIGHEST unitsPerBox first (sort (a, b) => b[1] - a[1]) until truckSize drops to 0!",
    ],
    approaches: {
      brute: { name: "0/1 Knapsack DP", time: "O(N * truckSize)", space: "O(truckSize)", summary: "TLE when truckSize = 10^6!" },
      optimal: { name: "Sort Descending by Density + Cap Clamp", time: "O(n log n)", space: "O(n)", summary: "Uniform box size = 1 turns knapsack directly greedy." },
      pitfall: "Sorting by numberOfBoxes instead of unitsPerBox loads low-value bulky batches first!",
    },
    dryRun: {
      title: "boxTypes sorted desc: [1,3], [2,2], [3,1], cap = 4",
      columns: ["Box [cnt, units]", "Take", "Cap Left", "Total Units"],
      steps: [
        ["[1, 3]", "1", "3", "3"],
        ["[2, 2]", "2", "1", "7"],
        ["[3, 1]", "min(3, 1) = 1", "0 -> Stop", "8!"],
      ],
    },
    starter: {
      javascript: `function maximumUnitsTruck(boxTypes, truckSize) {\n  \n}`,
      c: `int maximumUnitsTruck(int** boxTypes, int n, int* cols, int truckSize) { return 0; }`,
      python: `def maximum_units_truck(box_types: list[list[int]], truck_size: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maximumUnitsTruck(boxTypes, truckSize) {
  const s = [...boxTypes].sort((a, b) => b[1] - a[1]);
  let units = 0, rem = truckSize;
  for (const [cnt, u] of s) {
    const take = Math.min(cnt, rem);
    units += take * u;
    rem -= take;
    if (rem === 0) break;
  }
  return units;
}`,
      c: `#include <stdlib.h>
static int cmpUnit(const void* a, const void* b) {
    return (*(const int* const*)b)[1] - (*(const int* const*)a)[1];
}
int maximumUnitsTruck(int** boxTypes, int n, int* cols, int truckSize) {
    (void)cols;
    qsort(boxTypes, n, sizeof(int*), cmpUnit);
    int units = 0, rem = truckSize;
    for (int i = 0; i < n && rem > 0; i++) {
        int take = (boxTypes[i][0] < rem) ? boxTypes[i][0] : rem;
        units += take * boxTypes[i][1];
        rem -= take;
    }
    return units;
}`,
      python: `def maximum_units_truck(box_types: list[list[int]], truck_size: int) -> int:
    units = 0
    rem = truck_size
    for cnt, u in sorted(box_types, key=lambda x: -x[1]):
        take = min(cnt, rem)
        units += take * u
        rem -= take
        if rem == 0:
            break
    return units`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 3], [2, 2], [3, 1]], 4], expected: 8, inputDisplay: "cap=4 -> 8" },
      { label: "Sample 2", args: [[[5, 10], [2, 5], [4, 7], [3, 9]], 10], expected: 91, inputDisplay: "cap=10 -> 91" },
      { label: "Truck Larger Than Supply", args: [[[2, 5], [1, 4]], 100], expected: 14, inputDisplay: "take all -> 14" },
      { label: "Single Huge Lot", args: [[[10, 50]], 3], expected: 150, inputDisplay: "take 3 of 10 -> 150", hidden: true },
      { label: "Zero Truck Size", args: [[[5, 10]], 0], expected: 0, inputDisplay: "cap=0 -> 0", hidden: true },
      { label: "Equal Units", args: [[[2, 4], [3, 4]], 4], expected: 16, inputDisplay: "same density -> 16", hidden: true },
    ],
    mcq: {
      question: "Why does Greedy win here where it FAILS on general 0/1 Knapsack?",
      options: [
        "All boxes occupy identical 1-slot weight (uniform divisibility), removing weight-packing mismatch completely!",
        "Units increase monotonically",
        "DP is slower than O(n)",
        "Truck size is always prime",
      ],
      answer: "All boxes occupy identical 1-slot weight (uniform divisibility), removing weight-packing mismatch completely!",
      explanation: "When unit weights are all 1 (or items can be split fractionally), greedy value-per-weight order is 100% optimal!",
    },
  },
  {
    slug: "video-stitching-clips",
    moduleSlug: MOD4,
    title: "Video Stitching (Minimum Clips Cover [0, T])",
    trackTag: "CNAT Code · Horizon Sweep Covering Greedy",
    difficulty: "Medium",
    pattern: "Sort Clips Start Asc; Reach curEnd -> Furthest Next",
    companies: ["Google", "Meta", "Bloomberg"],
    acceptance: "51%",
    fnName: "videoStitchingClips",
    compareMode: "exact",
    statement: "You have video clips clips[i] = [start_i, end_i] that can overlap freely. Return the MINIMUM number of clips needed to cover the ENTIRE interval [0, time], or -1 if impossible.",
    examples: [
      { input: "clips = [[0,2],[4,6],[8,10],[1,9],[1,5],[5,9]], time = 10", output: "3", explanation: "Use [0,2], [1,9], [8,10] covering [0..10] cleanly." },
      { input: "clips = [[0,1],[1,2]], time = 5", output: "-1", explanation: "Max end reaches only 2 < 5." },
    ],
    constraints: ["1 <= clips.length <= 100", "0 <= time <= 100", "Notice if time === 0, 0 clips are needed."],
    hints: [
      "Notice this is Jump Game II disguised on continuous clips [start, end]!",
      "Build maxReach[start] = max(maxReach[start], end) over [0..time] (or sweep sorted clips [start, end] with i advancing across clip.start <= curEnd finding farthest = max(farthest, clip.end)). If farthest === curEnd -> gap stuck, return -1!",
    ],
    approaches: {
      brute: { name: "DP Interval Cover O(n * T)", time: "O(n * T)", space: "O(T)", summary: "Works cleanly too." },
      optimal: { name: "Sort by Start + Jump-Game Horizon Greedy", time: "O(n log n)", space: "O(n)", summary: "Extend covered end curEnd greedily until reaching >= time." },
      pitfall: "Forgetting gap deadlock check (if (farthest === curEnd) return -1) loops infinitely when clips stop early!",
    },
    dryRun: {
      title: "clips sorted start: [0,2], [1,5], [1,9], [4,6], [5,9], [8,10], time = 10",
      columns: ["curEnd", "All Clips With start <= curEnd", "Picked Furthest", "Count"],
      steps: [
        ["0", "[0, 2]", "curEnd -> 2", "1"],
        ["2", "[1,5], [1,9]", "curEnd -> 9", "2"],
        ["9", "[4,6], [5,9], [8,10]", "curEnd -> 10 (>=10 Done!)", "3!"],
      ],
    },
    starter: {
      javascript: `function videoStitchingClips(clips, time) {\n  \n}`,
      c: `int videoStitchingClips(int** clips, int n, int* cols, int time) { return -1; }`,
      python: `def video_stitching_clips(clips: list[list[int]], time: int) -> int:\n    return -1`,
    },
    solution: {
      javascript: `function videoStitchingClips(clips, time) {
  if (time === 0) return 0;
  const s = [...clips].sort((a, b) => a[0] - b[0]);
  let curEnd = 0, i = 0, count = 0;
  while (curEnd < time) {
    let farthest = curEnd;
    while (i < s.length && s[i][0] <= curEnd) {
      farthest = Math.max(farthest, s[i][1]);
      i++;
    }
    if (farthest === curEnd) return -1;
    curEnd = farthest;
    count++;
  }
  return count;
}`,
      c: `#include <stdlib.h>
static int cmpClip(const void* a, const void* b) {
    return (*(const int* const*)a)[0] - (*(const int* const*)b)[0];
}
int videoStitchingClips(int** clips, int n, int* cols, int time) {
    (void)cols;
    if (time == 0) return 0;
    qsort(clips, n, sizeof(int*), cmpClip);
    int curEnd = 0, i = 0, count = 0;
    while (curEnd < time) {
        int farthest = curEnd;
        while (i < n && clips[i][0] <= curEnd) {
            if (clips[i][1] > farthest) farthest = clips[i][1];
            i++;
        }
        if (farthest == curEnd) return -1;
        curEnd = farthest;
        count++;
    }
    return count;
}`,
      python: `def video_stitching_clips(clips: list[list[int]], time: int) -> int:
    if time == 0:
        return 0
    s = sorted(clips)
    cur_end = i = count = 0
    while cur_end < time:
        farthest = cur_end
        while i < len(s) and s[i][0] <= cur_end:
            farthest = max(farthest, s[i][1])
            i += 1
        if farthest == cur_end:
            return -1
        cur_end = farthest
        count += 1
    return count`,
    },
    testCases: [
      { label: "Sample 1", args: [[[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], 10], expected: 3, inputDisplay: "cover [0,10] -> 3" },
      { label: "Sample 2 Gap Fail", args: [[[0, 1], [1, 2]], 5], expected: -1, inputDisplay: "ends at 2 < 5 -> -1" },
      { label: "Missing Zero Start", args: [[[1, 5]], 5], expected: -1, inputDisplay: "never starts at 0 -> -1" },
      { label: "Single Wide Clip", args: [[[0, 15]], 10], expected: 1, inputDisplay: "[0,15] covers 10 -> 1", hidden: true },
      { label: "Zero Target", args: [[[0, 2]], 0], expected: 0, inputDisplay: "time=0 -> 0", hidden: true },
      { label: "Exact Bridge", args: [[[0, 4], [2, 8], [8, 10]], 10], expected: 3, inputDisplay: "exact 3 chain", hidden: true },
    ],
    mcq: {
      question: "Why does NOT resetting i = 0 inside the while (curEnd < time) outer loop keep scanning strictly O(n) after sorting?",
      options: [
        "Since curEnd advances strictly monotonically and clips sort by start, any earlier clip with start <= old curEnd was ALREADY inspected once!",
        "Clips cannot overlap",
        "Sorting guarantees unique starts",
        "Max clip end is 10",
      ],
      answer: "Since curEnd advances strictly monotonically and clips sort by start, any earlier clip with start <= old curEnd was ALREADY inspected once!",
      explanation: "Each clip is examined exactly once across the entire greedy cover sweep!",
    },
  },
  {
    slug: "maximum-subarray-sum-circular",
    moduleSlug: MOD4,
    title: "Maximum Sum Circular Subarray (Kadane Min Complement)",
    trackTag: "CNAT Code · Kadane Complement Dual Greedy",
    difficulty: "Medium",
    pattern: "max(maxKadane, totalSum - minKadane) + All-Negative Guard",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "46%",
    fnName: "maxSubarraySumCircular",
    compareMode: "exact",
    statement: "Given a CIRCULAR integer array nums (index n - 1 wraps around to 0), find the maximum possible sum of a non-empty contiguous subarray (a single element counts as contiguous; each index used at most once).",
    examples: [
      { input: "nums = [5, -3, 5]", output: "10", explanation: "Subarray wraps 5 + 5 = 10 skipping -3 in the middle." },
      { input: "nums = [-3, -2, -3]", output: "-2", explanation: "All negative: cannot pick empty subarray! Must return largest single element -2." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "-3 * 10^4 <= nums[i] <= 3 * 10^4"],
    hints: [
      "A circular subarray is EITHER (1) a normal un-wrapped subarray maxKadane, OR (2) a wrapped prefix+suffix leaving out one contiguous middle block—minimizing that dropped middle block minKadane maximizes totalSum - minKadane!",
      "CRITICAL EDGE CASE: When ALL elements are negative, minKadane === totalSum so totalSum - minKadane === 0 (meaning EMPTY subarray!). Guard with if (maxSum < 0) return maxSum!",
    ],
    approaches: {
      brute: { name: "Kadane Over Every Rotated Copy", time: "O(n^2)", space: "O(1)", summary: "Quadratic." },
      optimal: { name: "Simultaneous MaxKadane & MinKadane", time: "O(n)", space: "O(1)", summary: "Tracks maxSum, minSum, totalSum in one clean linear pass." },
      pitfall: "Forgetting the all-negative guard returns 0 instead of -2 on [-3, -2, -3]!",
    },
    dryRun: {
      title: "nums = [5, -3, 5] (total = 7)",
      columns: ["Metric", "Value", "Meaning"],
      steps: [
        ["Normal maxSum (Kadane)", "7", "[5, -3, 5]"],
        ["Middle minSum (Kadane)", "-3", "[-3] alone"],
        ["Wrapped (total - minSum)", "7 - (-3) = 10!", "max(7, 10) = 10!"],
      ],
    },
    starter: {
      javascript: `function maxSubarraySumCircular(nums) {\n  \n}`,
      c: `int maxSubarraySumCircular(int* nums, int n) { return 0; }`,
      python: `def max_subarray_sum_circular(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxSubarraySumCircular(nums) {
  let total = 0, curMax = 0, maxSum = -Infinity, curMin = 0, minSum = Infinity;
  for (const x of nums) {
    total += x;
    curMax = Math.max(x, curMax + x);
    maxSum = Math.max(maxSum, curMax);
    curMin = Math.min(x, curMin + x);
    minSum = Math.min(minSum, curMin);
  }
  return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
}`,
      c: `int maxSubarraySumCircular(int* nums, int n) {
    int total = 0, curMax = 0, maxSum = nums[0], curMin = 0, minSum = nums[0];
    for (int i = 0; i < n; i++) {
        int x = nums[i];
        total += x;
        curMax = (curMax + x > x) ? curMax + x : x;
        if (curMax > maxSum) maxSum = curMax;
        curMin = (curMin + x < x) ? curMin + x : x;
        if (curMin < minSum) minSum = curMin;
    }
    if (maxSum < 0) return maxSum;
    int wrap = total - minSum;
    return (maxSum > wrap) ? maxSum : wrap;
}`,
      python: `def max_subarray_sum_circular(nums: list[int]) -> int:
    total = cur_max = cur_min = 0
    max_sum, min_sum = nums[0], nums[0]
    for x in nums:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max_sum if max_sum < 0 else max(max_sum, total - min_sum)`,
    },
    testCases: [
      { label: "Sample 1 Wrap", args: [[5, -3, 5]], expected: 10, inputDisplay: "nums=[5,-3,5] -> 10" },
      { label: "Sample 2 All Neg", args: [[-3, -2, -3]], expected: -2, inputDisplay: "all neg [-3,-2,-3] -> -2" },
      { label: "Standard Best Non-Wrap", args: [[1, -2, 3, -2]], expected: 3, inputDisplay: "nums=[1,-2,3,-2] -> 3" },
      { label: "Single Item Neg", args: [[-9]], expected: -9, inputDisplay: "nums=[-9] -> -9", hidden: true },
      { label: "Wrap Bridge", args: [[3, -1, 2, -1]], expected: 4, inputDisplay: "nums=[3,-1,2,-1] -> 4", hidden: true },
      { label: "All Positive", args: [[2, 4, 6]], expected: 12, inputDisplay: "nums=[2,4,6] -> 12", hidden: true },
    ],
    mcq: {
      question: "Why does maxSum < 0 trigger returning maxSum instead of Math.max(maxSum, total - minSum)?",
      options: [
        "When every element is negative, minSum === total, making total - minSum === 0 (which illegally drops ALL elements!)",
        "Because wrapped subarrays cannot be negative",
        "minSum turns positive",
        "Because empty array sums to -Infinity",
      ],
      answer: "When every element is negative, minSum === total, making total - minSum === 0 (which illegally drops ALL elements!)",
      explanation: "Non-empty requirement forbids taking zero elements—guarding maxSum < 0 catches all-negative inputs cleanly!",
    },
  },
];
