// How-to-Solve Guides — Module 3 Track B (14 Monotonic Stack Problems keyed by slug)
export const GUIDES_MOD3_MONO = {
  "next-greater-element-one": {
    intuition: "Solve Next Greater Element globally across ALL of nums2 first using one monotonic decreasing stack, storing every resolved winner inside a HashMap for instant O(1) lookups by nums1!",
    logicSteps: [
      "Maintain a HashMap nextMap and monotonic decreasing stack st.",
      "Scan every value x in nums2: while st top < x, pop top and record nextMap.set(popped, x).",
      "Push x onto stack (remaining elements have no greater neighbor yet).",
      "Map every query element y in nums1 -> nextMap.get(y) ?? -1.",
    ],
    whyItWorks: "Stack keeps unresolved items strictly decreasing, so any larger x immediately claims all smaller elements sitting below.",
    exampleWalkthrough: "nums2=[1,3,4,2]: 3 pops 1 ({1:3}); 4 pops 3 ({1:3, 3:4}) -> queries [4,1,2] resolve to [-1, 3, -1].",
  },
  "next-greater-element-circular": {
    intuition: "Walk cleanly around the circle twice (i = 0 .. 2*n - 1 reading nums[i % n])! Only push indices during lap 1 (i < n), letting lap 2 pop unresolved wraparound indices.",
    logicSteps: [
      "Create result array res filled with -1 and empty index stack st.",
      "Loop i from 0 to 2 * n - 1 with val = nums[i % n].",
      "While st is non-empty and nums[stTop] < val, pop idx and set res[idx] = val.",
      "Push idx i onto st ONLY if i < n so duplicates aren't re-evaluated in lap 2.",
    ],
    whyItWorks: "Checking 2 * n circular elements lets the rightmost indices sweep completely around back through index n - 1.",
    exampleWalkthrough: "[1,2,1]: lap 1 resolves idx0->2, leaving idx1(2), idx2(1) on stack. Lap 2 hits val=2 popping idx2->2!",
  },
  "final-prices-discount-shop": {
    intuition: "To hunt for the FIRST cheaper-or-equal item (<=) to the right, reverse Next Greater into a monotonically INCREASING stack—any cheaper-or-equal arrival pops taller waiting prices!",
    logicSteps: [
      "Clone prices into mutable answer array res.",
      "Maintain an index stack st of waiting items in ascending price order.",
      "For each i, while res[stTop] >= prices[i], pop idx and subtract res[idx] -= prices[i].",
      "Push i onto stack and return res.",
    ],
    whyItWorks: "Cloning preserves un-discounted values while >= catches equal discounts cleanly in O(n) total pops.",
    exampleWalkthrough: "[8,4,6,2,3]: 4 discounts 8->4; 2 discounts both 6->4 and 4->2; leaving [4, 2, 4, 2, 3].",
  },
  "online-stock-span": {
    intuition: "Compress beaten days instead of keeping every individual index! Store [price, absorbedSpan] pairs: when a taller price clears shorter days, sum their spans right into today's span.",
    logicSteps: [
      "Initialize compressed stack st storing [price, span] tuples.",
      "For each daily price p, start local counter span = 1.",
      "While st top price <= p, pop it and accumulate span += popped[1].",
      "Push [p, span] onto st and append span to results.",
    ],
    whyItWorks: "Because beaten smaller prices can never stop future taller days, collapsing their counts maintains O(n) total work across all days.",
    exampleWalkthrough: "[100,80,60,70,60,75,85]: at 75 pops [60,1] and [70,2] -> span=4; at 85 pops [75,4] and [80,1] -> span=6.",
  },
  "buildings-with-ocean-view": {
    intuition: "Walk left-to-right maintaining a STRICTLY DECREASING stack of tallest ocean-facing indices! Every incoming building >= stack top eclipses that prior building permanently—pop it!",
    logicSteps: [
      "Maintain empty stack st storing indices of currently unobstructed buildings.",
      "Iterate index i from 0 to heights.length - 1.",
      "While st is non-empty and heights[stTop] <= heights[i], pop st (view blocked!).",
      "Push i onto stack; return st natively ascending at loop end.",
    ],
    whyItWorks: "Surviving indices strictly satisfy height[0] > height[1] > ... directly to the ocean with zero extra sort!",
    exampleWalkthrough: "[4,2,3,1]: push 0(4), push 1(2) -> 2(3) pops 1(2) -> push 3(1) -> [0, 2, 3].",
  },
  "car-fleet-arrival-times": {
    intuition: "Sort cars closest-to-finish FIRST! Any trailing car whose lone arrival time is <= the leader ahead MUST catch up and merge into that leader's slower fleet.",
    logicSteps: [
      "Pair each car [pos, (target - pos) / speed] using float arrival times.",
      "Sort descending by start position pos (front-most car first).",
      "Iterate sorted cars keeping monotonic stack of distinct fleet arrival times.",
      "Push time ONLY when stack empty OR time > st[last]; return stack length.",
    ],
    whyItWorks: "Since faster cars cannot pass lead fleets, a single O(n log n) front-to-back threshold test resolves all collisions cleanly.",
    exampleWalkthrough: "target=12: (10,2)->1s, (8,4)->1s catches up; (5,1)->7s new fleet; (3,3)->3s catches up; (0,1)->12s new fleet -> 3.",
  },
  "visible-people-in-queue": {
    intuition: "Scan BACKWARDS right-to-left keeping decreasing tall candidates! Person i sees every shorter person they pop PLUS one final tall blocker if anyone remains atop the stack.",
    logicSteps: [
      "Initialize result array res[n] = 0 and empty height stack st.",
      "Loop index i backwards from n - 1 down to 0 with local counter seen = 0.",
      "While st top height < heights[i], pop top and increment seen++ (i sees them, and i blocks them from earlier people!).",
      "If st is STILL non-empty afterward, increment seen++ for that immediate tall blocker; save res[i] = seen and push heights[i].",
    ],
    whyItWorks: "Stack maintains exact rightward unimpeded staircase descending away from i's eye line.",
    exampleWalkthrough: "[10,6,8,5,11,9] at i=0(10): pops 6(+1), pops 8(+1), still sees blocker 11(+1) -> total 3 visible!",
  },
  "remove-k-digits-smallest": {
    intuition: "Larger digits sitting on the LEFT inflate numeric magnitude far more than digits on the right! Pop stack digits larger than the incoming digit while deletion budget k > 0 remains.",
    logicSteps: [
      "Maintain monotonic non-decreasing digit stack st.",
      "For each digit ch: while k > 0 AND stack top > ch, pop stack and decrement k--.",
      "Avoid leading zeros by pushing ch only if stack non-empty OR ch !== '0'.",
      "If k > 0 remains (ascending tail), pop k items from stack end; return '0' if empty.",
    ],
    whyItWorks: "Replacing a larger most-significant digit with any strictly smaller digit immediately right yields a strict numeric minimum.",
    exampleWalkthrough: '"1432219", k=3: pops 4 at 3, pops 3 at 2, pops 2 at 1 -> leaves "1219".',
  },
  "remove-duplicate-letters-lex": {
    intuition: "Only pop a larger letter from stack when two safety checks hold: (1) smaller letter ch isn't already in stack, AND (2) popped letter STILL appears later (lastIdx[top] > i)!",
    logicSteps: [
      "Precompute last occurrence index last[ch] for every character across s.",
      "Keep boolean tracker inStack and char stack st.",
      "If inStack[ch] is already true, skip ch immediately.",
      "Otherwise while stack top > ch AND last[top] > i, pop top clearing inStack[top]; then push ch marking inStack[ch]=true.",
    ],
    whyItWorks: "Each distinct letter stays in its earliest strictly smallest lexicographical valid slot while keeping completeness.",
    exampleWalkthrough: '"bcabc": b,c get popped safely upon seeing "a" because both b@3 and c@4 reappear later -> "abc".',
  },
  "find-132-pattern": {
    intuition: "Walk BACKWARDS keeping decreasing potential '3' peaks! Whenever a taller peak pops smaller candidate '2's off the stack, third stores the largest '2' below a known left '3'—wait for any '1' < third!",
    logicSteps: [
      "Initialize third = -Infinity (best valid '2' element) and empty stack st.",
      "Scan i backwards from nums.length - 1 down to 0.",
      "If nums[i] < third, return true immediately (nums[i] is '1', third is '2', popping element was '3'!).",
      "While st top < nums[i], pop into third = st.pop(), then push nums[i].",
    ],
    whyItWorks: "Maximizing '2' (third) gives incoming left candidates the widest possible window below third to trigger '1 < 2 < 3'.",
    exampleWalkthrough: "[3,1,4,2] backwards: 2 pushes -> 4 pops 2 (third=2) -> 1 < 2 returns true!",
  },
  "sum-of-subarray-minimums": {
    intuition: "Count how many subarrays use arr[mid] as their minimum instead of looping subarrays! Extending strictly smaller left (<) and smaller-or-equal right (<=) avoids duplicate-minimum double counting.",
    logicSteps: [
      "Use a single-pass monotonic INCREASING stack iterating i from 0 to n (sentinel -Infinity at i === n).",
      "While stack non-empty and arr[stTop] >= cur, pop index mid.",
      "Left obstacle index is stTop (or -1 if empty); right obstacle index is i.",
      "Add arr[mid] * (mid - left) * (i - mid) modulo 10^9 + 7, then push i.",
    ],
    whyItWorks: "Left span (mid - left) x Right span (i - mid) exact counts subarrays where arr[mid] wins uniquely!",
    exampleWalkthrough: "[3,1,2,4]: 3*1*1 + 1*2*3 + 2*1*2 + 4*1*1 = 3 + 6 + 4 + 4 = 17.",
  },
  "sum-of-subarray-ranges": {
    intuition: "Break every subarray range (max - min) apart across the entire sum: total equals Total(all Subarray Maximums) minus Total(all Subarray Minimums)!",
    logicSteps: [
      "Write unified monotonic contribution helper contrib(isMax) adding nums[mid] * (mid - left) * (i - mid).",
      "For isMax=true pop whenever nums[stTop] <= cur; for isMax=false pop whenever nums[stTop] >= cur.",
      "Always include sentinel boundary i === nums.length flushing remaining indices cleanly.",
      "Return contrib(true) - contrib(false) in linear O(n) time.",
    ],
    whyItWorks: "Two independent 1D passes solve exact pairwise ranges in O(n) avoiding any O(n^2) subarray pairs.",
    exampleWalkthrough: "[1,2,3]: totalMax = 1+4+9 = 14, totalMin = 3+4+3 = 10 -> 14 - 10 = 4.",
  },
  "max-chunks-to-make-sorted-ii": {
    intuition: "Track the MAXIMUM of each sorted chunk on a monotone non-decreasing stack! When a smaller trailing number violates order, merge prior larger chunks together while preserving their highest max!",
    logicSteps: [
      "Initialize empty chunk-max stack st.",
      "For each x in arr: if stack empty OR x >= st[last], push x as an independent new chunk.",
      "Else pop mx = st.pop() (the running max of collapsed chunks).",
      "Continue popping earlier chunks strictly > x, then re-push mx; return st.length.",
    ],
    whyItWorks: "A partition point only survives if EVERY left chunk value <= EVERY right chunk value—monotone chunk-max invariant checks this cleanly.",
    exampleWalkthrough: "[2,1,3,4,4]: 2 enters, 1 merges into [2], then 3,4,4 each >= top -> [2,3,4,4] (4 chunks).",
  },
  "maximal-rectangle-binary-matrix": {
    intuition: "Collapse the 2D binary matrix row-by-row into consecutive vertical bar heights, converting every row directly into Largest Rectangle in Histogram!",
    logicSteps: [
      "Maintain column height array h[cols + 1] initialized to 0 (extra sentinel column 0 at end).",
      "For each row, set h[c] = row[c] === '1' ? h[c] + 1 : 0.",
      "Run increasing monotonic stack across h[0..cols] popping taller bars whenever h[stTop] > h[i].",
      "Compute area = poppedHeight * (st empty ? i : i - stTop - 1) and keep global maximum.",
    ],
    whyItWorks: "Running exact O(C) Histogram area per row resolves full 2D rectangle optimality in O(R * C) time and O(C) memory.",
    exampleWalkthrough: "Rows [1,0,1,0,0] -> [2,0,2,1,1] -> [3,1,3,2,2]: row 2's height-2 contiguous span [2..4] reaches 2 x 3 = 6!",
  },
};
