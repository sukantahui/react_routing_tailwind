// Detailed "How to Solve" Logic & Walkthroughs — Problems #14 to #25

export const SOLVING_GUIDES_14_25 = {
  14: {
    intuition:
      "Instead of searching forward for each day, wait lazily! Push colder unresolved day INDICES onto a monotonic decreasing stack. The exact moment a warmer day i arrives, it solves EVERY cooler waiting day stacked below it!",
    logicSteps: [
      "Allocate ans = Array(n).fill(0) and empty index stack stk = [].",
      "Loop day i from 0 to n - 1.",
      "While stk is non-empty AND T[i] > T[stkTop]: pop prev = stk.pop() and record wait distance ans[prev] = i - prev.",
      "Push current index i onto stk (waiting for an even warmer future day). Unpopped indices safely keep 0.",
    ],
    whyItWorks:
      "Each index enters the stack ONCE and pops AT MOST ONCE across the whole array, giving strict O(n) amortized time despite the inner while loop.",
    exampleWalkthrough:
      "For [73, 74, 75, 71, 69, 72]: 74 pops 73 (wait 1), 75 pops 74 (wait 1), then 71 and 69 stack behind 75 -> 72 pops 69 (wait 1) and 71 (wait 2)!",
  },
  15: {
    intuition:
      "Any maximum rectangle MUST be capped at the full height of AT LEAST ONE bar heights[h]. For each bar h, we want to stretch its rectangle as wide left & right as possible until hitting a strictly shorter bar! An increasing stack finds BOTH left & right shorter walls instantaneously upon popping.",
    logicSteps: [
      "Keep a stack of bar INDICES in increasing height order; loop i = 0..heights.length where cur = (i === n ? 0 : heights[i]) acts as a flushing sentinel!",
      "While stk non-empty and cur < heights[stkTop]: pop h = heights[stk.pop()] (i is its first right-smaller wall!).",
      "Look at the NEW stkTop (or -1 if stack emptied): that's leftSmaller, so max width at height h is i - leftSmaller - 1.",
      "Update best = Math.max(best, h * width), then push i.",
    ],
    whyItWorks:
      "Because bars inside stk increase monotonically, whatever index sits right below a popped bar MUST be the closest shorter bar on its left, and incoming cur at index i IS the closest shorter bar on its right! Sentinel height 0 ensures all leftover bars pop cleanly.",
    exampleWalkthrough:
      "For [2, 1, 5, 6, 2, 3]: 2 pops at i=1 (area 2). Stack collects [1, 2(5), 3(6)]. At i=4 (height 2): pops 6 (width 4-2-1=1 -> 6), then pops 5 (width 4-1-1=2 -> 10!).",
  },
  16: {
    intuition:
      "Ask: 'What was my VERY LAST step before stepping onto stair n?' Either a 1-step hop from stair n - 1 OR a 2-step hop from stair n - 2! So ways(n) = ways(n - 1) + ways(n - 2) — pure Fibonacci!",
    logicSteps: [
      "Handle base cases: if (n <= 2) return n (1 -> 1 way, 2 -> 2 ways).",
      "Keep just TWO rolling state variables: a = 1 (ways for step 1) and b = 2 (ways for step 2).",
      "Iterate i = 3..n: compute next = a + b, shift a = b, b = next.",
      "Return b.",
    ],
    whyItWorks:
      "Every valid path to n splits cleanly into disjoint endings (+1 vs +2) without double-counting, and rolling two integers drops memory from O(n) to O(1).",
    exampleWalkthrough:
      "For n = 5: ways(1)=1, ways(2)=2 -> ways(3)=1+2=3 -> ways(4)=2+3=5 -> ways(5)=3+5=8.",
  },
  17: {
    intuition:
      "At house i, you have TWO clean choices: SKIP house i (keeping best haul rob1 up through house i-1), OR ROB house i (forced to add nums[i] onto best haul rob2 ending at i-2!). Take the max.",
    logicSteps: [
      "Initialize rob2 = 0 (best at i-2) and rob1 = 0 (best at i-1).",
      "For each cash amount x in nums: compute cur = Math.max(rob1, rob2 + x).",
      "Shift rolling window forward: rob2 = rob1; rob1 = cur;.",
      "Return rob1 after the final house.",
    ],
    whyItWorks:
      "Even if skipping 2 houses in a row (e.g. [2, 1, 1, 2]) is optimal, rob1 preserves dp[i-1] = dp[i-2] gracefully while avoiding the naive alternating odd/even bug.",
    exampleWalkthrough:
      "For [2, 1, 1, 2]: step 2 -> cur=2; step 1 -> max(2, 0+1)=2; step 1 -> max(2, 2+1)=3; step 2 -> max(3, 2+2)=4!",
  },
  18: {
    intuition:
      "Greedy 'pick largest coin first' fails (e.g. coins=[1,3,4], amount=6 -> 4+1+1 takes 3 coins whereas 3+3 takes 2!). Instead solve EVERY smaller sum a = 1..amount bottom-up assuming optimal sub-answers dp[a - c] are already known!",
    logicSteps: [
      "Set INF = amount + 1 (unreachable sentinel larger than max possible coin count amount).",
      "Create dp = Array(amount + 1).fill(INF) with base dp[0] = 0 (0 coins make sum 0).",
      "For a = 1..amount: try every coin c <= a, taking dp[a] = Math.min(dp[a], 1 + dp[a - c]).",
      "If dp[amount] > amount return -1; otherwise return dp[amount].",
    ],
    whyItWorks:
      "Trying every possible final coin c on top of an already-optimal smaller change dp[a - c] explores all effective combinations in polynomial O(amount * coins) time without exponential branching.",
    exampleWalkthrough:
      "For coins=[1,3,4], amount=6: dp[0]=0, dp[1]=1, dp[2]=2, dp[3]=1, dp[4]=1, dp[5]=2 -> at a=6, trying coin 3 picks 1 + dp[3] = 2 (beating coin 4 -> 1 + dp[2] = 3)!",
  },
  19: {
    intuition:
      "Think of building greedy card piles (Patience Sorting): tails[len] holds the SMALLEST ending value possible for an increasing subsequence of length len + 1. Keeping tails as small as possible maximizes room for future numbers to append!",
    logicSteps: [
      "Create empty tails = [] (always sorted strictly ascending!).",
      "For each x in nums: binary search tails for the first index lo where tails[lo] >= x (lower_bound).",
      "Assign tails[lo] = x (extends length if lo === tails.length, OR greedily improves an existing tail without shrinking length!).",
      "Return tails.length.",
    ],
    whyItWorks:
      "Replacing a larger tail 5 with 3 never changes achievable lengths achieved so far while letting 4 attach later! Using >= x rather than > x enforces strictly increasing elements.",
    exampleWalkthrough:
      "For [10, 9, 2, 5, 3, 7]: tails: [10] -> [9] -> [2] -> [2, 5] -> [2, 3] -> [2, 3, 7] => length 3!",
  },
  20: {
    intuition:
      "Aligning word1[0..i-1] and word2[0..j-1] reduces at their final characters: if word1[i-1] === word2[j-1], zero cost! Otherwise we pay 1 + min across Delete from word1 (dp[i-1][j]), Insert into word1 (dp[i][j-1]), or Replace (dp[i-1][j-1]).",
    logicSteps: [
      "Initialize row dp = [0, 1, 2, ..., n] (converting empty string '' into word2[0..j-1] costs j insertions).",
      "For i = 1..m: create next[0] = i (deleting all i chars from word1).",
      "For j = 1..n: if chars match set next[j] = dp[j-1]; else next[j] = 1 + min(dp[j], next[j-1], dp[j-1]).",
      "Roll dp = next and return dp[n].",
    ],
    whyItWorks:
      "Rolling a 1D slice preserves all three required neighbor states (top = dp[j], left = next[j-1], diag = dp[j-1]), cutting space from O(m*n) down to O(n).",
    exampleWalkthrough:
      'Converting "cat" -> "cut": c==c (0 edits) -> a vs u needs 1 replace -> t==t carries 0 extra edits -> final distance = 1!',
  },
  21: {
    intuition:
      "If intervals sit scattered randomly, overlapping detection is messy. Sort them by start time first! Once sorted, ANY new interval overlapping the latest merged range MUST touch lastMerged[1] directly.",
    logicSteps: [
      "Sort intervals ascending by start (a[0] - b[0]).",
      "Seed res with a copy of intervals[0].",
      "For each subsequent [s, e]: inspect last = res[res.length - 1]. If s <= last[1], merge right edge cleanly via last[1] = Math.max(last[1], e).",
      "Else disjoint: push [s, e] onto res.",
    ],
    whyItWorks:
      "Sorting ensures cur.start >= last.start. So either cur.start <= last.end (guaranteed overlap!) or cur.start > last.end (impossible for cur or any later interval to overlap last!).",
    exampleWalkthrough:
      "Sorted [[1,10], [2,5], [8,12]]: start [1,10]. [2,5] overlaps (2<=10), max(10,5)=10 stays [1,10]. [8,12] overlaps (8<=10), extends to [1,12]!",
  },
  22: {
    intuition:
      "Think of every '1' grid cell as a vertex connected to its 4 orthogonal '1' neighbors. Counting islands is simply counting **Connected Components**: scan top-left to bottom-right, and each time you step onto dry '1', increment count and flood-sink the entire attached island to '0'!",
    logicSteps: [
      "Loop r = 0..R-1, c = 0..C-1.",
      "Whenever grid[r][c] === '1', increment count++, sink grid[r][c] = '0', and push [r, c] onto BFS queue.",
      "While queue non-empty: check 4 neighbors (r±1, c) and (r, c±1). If in-bounds and '1', mark '0' IMMEDIATELY upon push (preventing duplicate queue entries!).",
      "Return count.",
    ],
    whyItWorks:
      "Marking cells '0' upon discovery guarantees every land cell enters the queue strictly once (O(R * C) total) and prevents re-counting the same landmass twice.",
    exampleWalkthrough:
      "On checkerboard [[1,0],[0,1]]: (0,0) sinks itself only (diagonal (1,1) isn't orthogonal!), count=1. Later scan hits (1,1), sinks itself -> count=2!",
  },
  23: {
    intuition:
      "Every element in nums independently makes a binary decision: **Either INCLUDE me in the subset, OR EXCLUDE me**. Walking all n binary decisions naturally draws a tree with 2^n leaves — exact power set!",
    logicSteps: [
      "Maintain result list res = [] and mutable current subset path = [].",
      "Write dfs(i): base case if (i === nums.length) pushes a fresh copy [...path] onto res and returns.",
      "Branch 1 (Skip): call dfs(i + 1) without adding nums[i].",
      "Branch 2 (Pick): path.push(nums[i]), call dfs(i + 1), then backtrack cleanly via path.pop().",
    ],
    whyItWorks:
      "Cloning [...path] at the leaf snapshots that exact subset before path.pop() unwinds for sibling branches, yielding all 2^n unique subsets.",
    exampleWalkthrough:
      "For [1, 2]: dfs(0) skips 1 -> dfs(1) skips/picks 2 -> [], [2]; then picks 1 -> dfs(1) skips/picks 2 -> [1], [1, 2]!",
  },
  24: {
    intuition:
      "Think like a semester planner! Which courses can you take on Day 1? ONLY courses with **0 uncompleted prerequisites (indegree === 0)**! Whenever you complete a course u, cross it off its dependent courses (indegree[v]--); if any reaches 0, unlock it next (Kahn's Topological BFS)!",
    logicSteps: [
      "Build directed adjacency list adj[pre].push(course) and count indeg[course]++.",
      "Push all nodes starting with indeg[i] === 0 into queue q.",
      "Pop course u from q, increment taken++, and decrement indeg[v] for each dependent v. If indeg[v] === 0, enqueue v.",
      "After queue empties, return taken === numCourses (cycles lock nonzero indegrees out forever!).",
    ],
    whyItWorks:
      "A directed cycle A -> B -> A keeps both indeg[A] >= 1 and indeg[B] >= 1, so neither can ever reach 0 and enter q, proving taken < numCourses iff a cycle exists!",
    exampleWalkthrough:
      "For n=2, [[1,0],[0,1]]: indeg=[1, 1]. Initial queue is empty (taken=0 != 2) -> immediately returns false!",
  },
  25: {
    intuition:
      "Finding the median of two sorted arrays means slicing the combined elements into a LEFT half and RIGHT half of equal size where **every left element <= every right element**. Since moving the cut right in array A moves the cut left in array B by the exact same amount (i + j = half), we only binary-search i inside the SHORTER array!",
    logicSteps: [
      "Swap arrays if A.length > B.length so A is guaranteed shortest (O(log min(m, n)) + j always stays in [0..n]).",
      "Binary search cut i in 0..m with j = Math.floor((m + n + 1) / 2) - i.",
      "Compute boundary values aL = A[i-1] (-Inf if i=0), aR = A[i] (+Inf if i=m), and bL, bR symmetrically.",
      "Valid partition iff aL <= bR && bL <= aR: odd length returns max(aL, bL), even returns (max(aL, bL) + min(aR, bR)) / 2. If aL > bR, decrease hi = i - 1; else lo = i + 1.",
    ],
    whyItWorks:
      "Because both halves are internally sorted (aL <= aR and bL <= bR), checking just the TWO cross inequalities (aL <= bR and bL <= aR) proves the entire left partition precedes the entire right partition!",
    exampleWalkthrough:
      "For A=[1, 3], B=[2] -> swap A=[2], B=[1, 3], half=2: try i=1 (j=1) -> aL=2, aR=+Inf, bL=1, bR=3 -> 2<=3 & 1<=+Inf valid! Odd total -> max(2, 1) = 2!",
  },
};
