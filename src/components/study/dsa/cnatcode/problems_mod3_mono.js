// CnatCode Module 3 Track B — 14 Monotonic Stack Problems (011_003)
const MOD3 = "011_003_cnatcode-stacks-queues-and-monotonic-patterns";

export const PROBLEMS_MOD3_MONO = [
  {
    slug: "next-greater-element-one",
    moduleSlug: MOD3,
    title: "Next Greater Element I (Subset Map + Monotonic Stack)",
    trackTag: "CNAT Code · Decreasing Stack + Map",
    difficulty: "Easy",
    pattern: "Monotonic Decreasing Stack + Lookup Map",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "73%",
    fnName: "nextGreaterElementOne",
    compareMode: "exact",
    statement: "You are given two distinct integer arrays nums1 and nums2 where nums1 is a subset of nums2. For each element x in nums1, locate x in nums2 and find the FIRST element strictly to its right in nums2 that is greater than x (return -1 if none exists).",
    examples: [
      { input: "nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]", output: "[-1, 3, -1]", explanation: "For 1 -> next greater in nums2 is 3; 4 and 2 have none." },
      { input: "nums1 = [2, 4], nums2 = [1, 2, 3, 4]", output: "[3, -1]", explanation: "Next greater of 2 is 3; 4 has none." },
    ],
    constraints: ["1 <= nums1.length <= nums2.length <= 1000", "All values in nums1 and nums2 are unique."],
    hints: [
      "Compute Next Greater Element for ALL numbers in nums2 using one decreasing stack and store nextGreaterMap[popped] = cur!",
      "Look up each nums1[i] directly in the precomputed Map in O(1), defaulting to -1.",
    ],
    approaches: {
      brute: { name: "Search Index in nums2 Then Scan Right", time: "O(m * n)", space: "O(1)", summary: "Nested scans." },
      optimal: { name: "Decreasing Stack Precomputation", time: "O(m + n)", space: "O(n)", summary: "Each nums2 value enters and leaves stack once recording its exact right winner." },
      pitfall: "Scanning stack items linearly or forgetting default -1 for remaining unpopped elements.",
    },
    dryRun: {
      title: "nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]",
      columns: ["num in nums2", "Stack After Pops", "Map Entry"],
      steps: [
        ["1", "[1]", "{}"],
        ["3 (> 1)", "[3]", "{1: 3}"],
        ["4 (> 3), 2", "[4, 2]", "{1: 3, 3: 4} -> query [4,1,2] = [-1, 3, -1]"],
      ],
    },
    starter: {
      javascript: `function nextGreaterElementOne(nums1, nums2) {\n  \n}`,
      c: `#include <stdlib.h>\nint* nextGreaterElementOne(int* nums1, int n1, int* nums2, int n2, int* rs) { *rs = n1; return NULL; }`,
      python: `def next_greater_element_one(nums1: list[int], nums2: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function nextGreaterElementOne(nums1, nums2) {
  const map = new Map();
  const st = [];
  for (const x of nums2) {
    while (st.length > 0 && st[st.length - 1] < x) {
      map.set(st.pop(), x);
    }
    st.push(x);
  }
  return nums1.map((x) => (map.has(x) ? map.get(x) : -1));
}`,
      c: `#include <stdlib.h>
int* nextGreaterElementOne(int* nums1, int n1, int* nums2, int n2, int* rs) {
    int* res = (int*)malloc(sizeof(int) * n1);
    int nge[10005];
    for (int i = 0; i < 10005; i++) nge[i] = -1;
    int st[1005], top = 0;
    for (int i = 0; i < n2; i++) {
        while (top > 0 && st[top - 1] < nums2[i]) {
            nge[st[--top]] = nums2[i];
        }
        st[top++] = nums2[i];
    }
    for (int i = 0; i < n1; i++) res[i] = nge[nums1[i]];
    *rs = n1;
    return res;
}`,
      python: `def next_greater_element_one(nums1: list[int], nums2: list[int]) -> list[int]:
    nxt = {}
    st = []
    for x in nums2:
        while st and st[-1] < x:
            nxt[st.pop()] = x
        st.append(x)
    return [nxt.get(x, -1) for x in nums1]`,
    },
    testCases: [
      { label: "Sample 1", args: [[4, 1, 2], [1, 3, 4, 2]], expected: [-1, 3, -1], inputDisplay: "nums1=[4,1,2], nums2=[1,3,4,2]" },
      { label: "Sample 2", args: [[2, 4], [1, 2, 3, 4]], expected: [3, -1], inputDisplay: "nums1=[2,4], nums2=[1,2,3,4]" },
      { label: "Descending", args: [[5, 3, 1], [5, 4, 3, 2, 1]], expected: [-1, -1, -1], inputDisplay: "nums1=[5,3,1], nums2=[5,4,3,2,1]" },
      { label: "Single Item", args: [[7], [7]], expected: [-1], inputDisplay: "nums1=[7], nums2=[7]", hidden: true },
      { label: "Jump Right", args: [[1, 2], [2, 1, 5]], expected: [5, 5], inputDisplay: "nums1=[1,2], nums2=[2,1,5]", hidden: true },
      { label: "Negatives", args: [[-1, 0], [-2, -1, 0, 3]], expected: [0, 3], inputDisplay: "nums1=[-1,0], nums2=[-2,-1,0,3]", hidden: true },
    ],
    mcq: {
      question: "Why does the monotonic stack stay in STRICTLY DECREASING order from bottom to top?",
      options: [
        "Every larger number x immediately pops all smaller predecessors below it and records x as their exact first greater neighbor",
        "Numbers in nums2 are sorted descending",
        "To quickly binary search the stack",
        "Equal values pop twice",
      ],
      answer: "Every larger number x immediately pops all smaller predecessors below it and records x as their exact first greater neighbor",
      explanation: "Remaining items on stack found nothing taller yet, staying ordered from biggest down to smallest!",
    },
  },
  {
    slug: "next-greater-element-circular",
    moduleSlug: MOD3,
    title: "Next Greater Element II (Circular Array Wrap)",
    trackTag: "CNAT Code · 2x Circular Monotonic Stack",
    difficulty: "Medium",
    pattern: "Circular Double-Pass Decreasing Stack",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "65%",
    fnName: "nextGreaterCircular",
    compareMode: "exact",
    statement: "Given a CIRCULAR integer array nums (the next element after nums[n - 1] wraps back to nums[0]), return an array holding the next strictly greater number for every element in nums, or -1 if no greater number exists anywhere in the array.",
    examples: [
      { input: "nums = [1, 2, 1]", output: "[2, -1, 2]", explanation: "Last 1 wraps around to see 2! Global max 2 sees nothing greater." },
      { input: "nums = [5, 4, 3, 2, 1]", output: "[-1, 5, 5, 5, 5]", explanation: "4,3,2,1 all wrap around to 5." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "Duplicates ARE allowed."],
    hints: [
      "Simulate looping around the circle without doubling memory by running loop i = 0 .. 2*n - 1 using cur = nums[i % n]!",
      "Store INDICES (not values, because duplicates exist!) on the monotonic stack during pass 1 (i < n).",
    ],
    approaches: {
      brute: { name: "Walk Ahead Up to n Steps Each", time: "O(n^2)", space: "O(1)", summary: "Quadratic worst-case." },
      optimal: { name: "2n Modulo Index Monotonic Stack", time: "O(n)", space: "O(n)", summary: "Push indices when i < n; resolve popped indices throughout 2*n pass." },
      pitfall: "Pushing indices onto stack during the second lap (i >= n) causes duplicate work and extra checks; only pop during lap 2!",
    },
    dryRun: {
      title: "nums = [1, 2, 1] -> 2n = 6 steps",
      columns: ["i (i % 3)", "val", "Popped -> ans", "Index Stack"],
      steps: [
        ["0 (0), 1 (1)", "1, 2", "ans[0] = 2", "[1]"],
        ["2 (2)", "1", "-", "[1, 2]"],
        ["3..5 (wrap)", "1, 2", "2 pops idx 2 -> ans[2]=2!", "[1] -> [-1 for idx 1]"],
      ],
    },
    starter: {
      javascript: `function nextGreaterCircular(nums) {\n  \n}`,
      c: `#include <stdlib.h>\nint* nextGreaterCircular(int* nums, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def next_greater_circular(nums: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function nextGreaterCircular(nums) {
  const n = nums.length;
  const res = new Array(n).fill(-1);
  const st = [];
  for (let i = 0; i < 2 * n; i++) {
    const val = nums[i % n];
    while (st.length > 0 && nums[st[st.length - 1]] < val) {
      res[st.pop()] = val;
    }
    if (i < n) st.push(i);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* nextGreaterCircular(int* nums, int n, int* rs) {
    int* res = (int*)malloc(sizeof(int) * n);
    int* st = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) res[i] = -1;
    int top = 0;
    for (int i = 0; i < 2 * n; i++) {
        int val = nums[i % n];
        while (top > 0 && nums[st[top - 1]] < val) {
            res[st[--top]] = val;
        }
        if (i < n) st[top++] = i;
    }
    free(st);
    *rs = n;
    return res;
}`,
      python: `def next_greater_circular(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    st = []
    for i in range(2 * n):
        val = nums[i % n]
        while st and nums[st[-1]] < val:
            res[st.pop()] = val
        if i < n:
            st.append(i)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 1]], expected: [2, -1, 2], inputDisplay: "nums=[1,2,1]" },
      { label: "Sample 2", args: [[5, 4, 3, 2, 1]], expected: [-1, 5, 5, 5, 5], inputDisplay: "nums=[5,4,3,2,1]" },
      { label: "All Equal", args: [[3, 3, 3]], expected: [-1, -1, -1], inputDisplay: "nums=[3,3,3]" },
      { label: "Already Ascending", args: [[1, 2, 3, 4]], expected: [2, 3, 4, -1], inputDisplay: "nums=[1,2,3,4]", hidden: true },
      { label: "Single", args: [[10]], expected: [-1], inputDisplay: "nums=[10]", hidden: true },
      { label: "With Negatives", args: [[-1, -2, 0]], expected: [0, 0, -1], inputDisplay: "nums=[-1,-2,0]", hidden: true },
    ],
    mcq: {
      question: "Why iterate strictly up to 2 * n instead of 3 * n?",
      options: [
        "Every element sits at most n - 1 circular steps behind its winner, so two virtual copies resolve every possible wraparound",
        "3 * n skips index 0",
        "The global maximum appears 3 times",
        "Modulus fails past 2 * n",
      ],
      answer: "Every element sits at most n - 1 circular steps behind its winner, so two virtual copies resolve every possible wraparound",
      explanation: "Wrapping at most n indices covers the entire cyclic circle once for every index!",
    },
  },
  {
    slug: "final-prices-discount-shop",
    moduleSlug: MOD3,
    title: "Final Prices With a Special Discount (Next Smaller/Equal)",
    trackTag: "CNAT Code · Monotonic Increasing Stack",
    difficulty: "Easy",
    pattern: "Next Less-Than-or-Equal Right Neighbor",
    companies: ["Amazon", "Google", "Flipkart"],
    acceptance: "82%",
    fnName: "finalPricesDiscount",
    compareMode: "exact",
    statement: "Given shop item array prices, item i receives a discount equal to prices[j] where j is the SMALLEST index j > i satisfying prices[j] <= prices[i]. If no such j exists, discount is 0. Return the final discounted price list.",
    examples: [
      { input: "prices = [8, 4, 6, 2, 3]", output: "[4, 2, 4, 2, 3]", explanation: "8-4=4, 4-2=2, 6-2=4, 2-0=2, 3-0=3." },
      { input: "prices = [10, 1, 1, 6]", output: "[9, 0, 1, 6]", explanation: "First 1 subtracts second 1 (equal value counts!)." },
    ],
    constraints: ["1 <= prices.length <= 500", "1 <= prices[i] <= 1000"],
    hints: [
      "Flip the inequality from Next Greater: here we maintain a monotonically INCREASING stack of indices waiting for a <= discount!",
      "While res[stTop] >= prices[i], pop idx and apply res[idx] -= prices[i]!",
    ],
    approaches: {
      brute: { name: "Nested Loop Rightwards", time: "O(n^2)", space: "O(1)", summary: "Checks j > i per item." },
      optimal: { name: "Monotone Increasing Stack", time: "O(n)", space: "O(n)", summary: "First <= value pops taller earlier prices subtracting discount cleanly." },
      pitfall: "Using strict < instead of <= fails equal prices like [1, 1] (which discounts down to 0)!",
    },
    dryRun: {
      title: "prices = [8, 4, 6, 2, 3]",
      columns: ["i (price)", "Popped <= Check", "Discount Applied"],
      steps: [
        ["0 (8)", "-", "st=[0]"],
        ["1 (4)", "4 <= 8 -> pop 0", "res[0] = 8 - 4 = 4; st=[1]"],
        ["3 (2)", "2 <= 6, 2 <= 4 -> pop 2, 1", "res[2]=4, res[1]=2 -> [4,2,4,2,3]"],
      ],
    },
    starter: {
      javascript: `function finalPricesDiscount(prices) {\n  \n}`,
      c: `#include <stdlib.h>\nint* finalPricesDiscount(int* prices, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def final_prices_discount(prices: list[int]) -> list[int]:\n    return prices`,
    },
    solution: {
      javascript: `function finalPricesDiscount(prices) {
  const res = [...prices];
  const st = [];
  for (let i = 0; i < prices.length; i++) {
    while (st.length > 0 && res[st[st.length - 1]] >= prices[i]) {
      res[st.pop()] -= prices[i];
    }
    st.push(i);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* finalPricesDiscount(int* prices, int n, int* rs) {
    int* res = (int*)malloc(sizeof(int) * n);
    int* st = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) res[i] = prices[i];
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && res[st[top - 1]] >= prices[i]) {
            res[st[--top]] -= prices[i];
        }
        st[top++] = i;
    }
    free(st);
    *rs = n;
    return res;
}`,
      python: `def final_prices_discount(prices: list[int]) -> list[int]:
    res = list(prices)
    st = []
    for i, p in enumerate(prices):
        while st and res[st[-1]] >= p:
            res[st.pop()] -= p
        st.append(i)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[8, 4, 6, 2, 3]], expected: [4, 2, 4, 2, 3], inputDisplay: "prices=[8,4,6,2,3]" },
      { label: "Sample 2", args: [[10, 1, 1, 6]], expected: [9, 0, 1, 6], inputDisplay: "prices=[10,1,1,6]" },
      { label: "Strictly Rising", args: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5], inputDisplay: "prices=[1,2,3,4,5]" },
      { label: "Strictly Falling", args: [[9, 7, 5, 3]], expected: [2, 2, 2, 3], inputDisplay: "prices=[9,7,5,3]", hidden: true },
      { label: "Single Item", args: [[15]], expected: [15], inputDisplay: "prices=[15]", hidden: true },
      { label: "All Equal", args: [[5, 5, 5]], expected: [0, 0, 5], inputDisplay: "prices=[5,5,5]", hidden: true },
    ],
    mcq: {
      question: "Why copy prices into res FIRST before the monotonic stack pass?",
      options: [
        "Modifying prices[i] in-place would alter discount values checked by items sitting to the LEFT before later discounts subtract them",
        "Because JS arrays are immutable",
        "To sort prices ascending",
        "Negative discounts break indexes",
      ],
      answer: "Modifying prices[i] in-place would alter discount values checked by items sitting to the LEFT before later discounts subtract them",
      explanation: "Reading original prices[i] cleanly preserves the true un-discounted reference value for comparisons!",
    },
  },
  {
    slug: "online-stock-span",
    moduleSlug: MOD3,
    title: "Online Stock Span (Previous Greater Span Collapse)",
    trackTag: "CNAT Code · [Price, Span] Merge Stack",
    difficulty: "Medium",
    pattern: "Aggregated Weight Monotone Decreasing Stack",
    companies: ["Amazon", "Google", "Goldman Sachs"],
    acceptance: "66%",
    fnName: "evalStockSpanner",
    compareMode: "exact",
    statement: "Given daily stock quotes in array prices, compute the span of each day's stock price: the maximum number of consecutive days (starting from today and going backward) for which the stock price was LESS THAN OR EQUAL TO today's price.",
    examples: [
      { input: "prices = [100, 80, 60, 70, 60, 75, 85]", output: "[1, 1, 1, 2, 1, 4, 6]", explanation: "At 75: spans 75,60,70,60 = 4 days. At 85: spans 85,75..80 = 6 days." },
      { input: "prices = [31, 41, 48, 59, 79]", output: "[1, 2, 3, 4, 5]", explanation: "Rising daily prices expand cumulative span by 1 each day." },
    ],
    constraints: ["1 <= prices.length <= 10^4", "1 <= prices[i] <= 10^5"],
    hints: [
      "Store [price, absorbedSpan] pairs on a monotonic DECREASING stack!",
      "Today starts with span = 1; while top price <= today, pop top and add top's span directly into today's span (bypassing re-scanning popped blocks)!",
    ],
    approaches: {
      brute: { name: "Walk Backward Every Day", time: "O(n^2)", space: "O(1)", summary: "Quadratic on rising sequences." },
      optimal: { name: "Compressed [price, span] Monotone Stack", time: "O(n)", space: "O(n)", summary: "Popped days fold their span counts permanently into taller winners." },
      pitfall: "Using strictly < instead of <= misses equal previous-day prices (equal counts toward consecutive span)!",
    },
    dryRun: {
      title: "prices = [100, 80, 60, 70, 60, 75, 85]",
      columns: ["Price", "Popped <= Pairs", "Result Span", "Stack"],
      steps: [
        ["100, 80, 60", "-", "1, 1, 1", "[100,1], [80,1], [60,1]"],
        ["70", "pop [60,1]", "2", "[100,1], [80,1], [70,2]"],
        ["60 -> 75", "pop [60,1] & [70,2]", "4", "[100,1], [80,1], [75,4]"],
        ["85", "pop [75,4] & [80,1]", "6", "[100,1], [85,6]"],
      ],
    },
    starter: {
      javascript: `function evalStockSpanner(prices) {\n  \n}`,
      c: `#include <stdlib.h>\nint* evalStockSpanner(int* prices, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def eval_stock_spanner(prices: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function evalStockSpanner(prices) {
  const st = [];
  const res = [];
  for (const p of prices) {
    let span = 1;
    while (st.length > 0 && st[st.length - 1][0] <= p) {
      span += st.pop()[1];
    }
    st.push([p, span]);
    res.push(span);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* evalStockSpanner(int* prices, int n, int* rs) {
    int* res = (int*)malloc(sizeof(int) * n);
    int* pSt = (int*)malloc(sizeof(int) * n);
    int* sSt = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        int span = 1;
        while (top > 0 && pSt[top - 1] <= prices[i]) {
            span += sSt[--top];
        }
        pSt[top] = prices[i];
        sSt[top] = span;
        top++;
        res[i] = span;
    }
    free(pSt); free(sSt);
    *rs = n;
    return res;
}`,
      python: `def eval_stock_spanner(prices: list[int]) -> list[int]:
    st = []
    res = []
    for p in prices:
        span = 1
        while st and st[-1][0] <= p:
            span += st.pop()[1]
        st.append((p, span))
        res.append(span)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[100, 80, 60, 70, 60, 75, 85]], expected: [1, 1, 1, 2, 1, 4, 6], inputDisplay: "prices=[100,80,60,70,60,75,85]" },
      { label: "Sample 2", args: [[31, 41, 48, 59, 79]], expected: [1, 2, 3, 4, 5], inputDisplay: "prices=[31,41,48,59,79]" },
      { label: "Strictly Falling", args: [[50, 40, 30, 20]], expected: [1, 1, 1, 1], inputDisplay: "prices=[50,40,30,20]" },
      { label: "Equal Days", args: [[10, 10, 10]], expected: [1, 2, 3], inputDisplay: "prices=[10,10,10]", hidden: true },
      { label: "Peak Then Flat", args: [[5, 20, 10, 10, 15]], expected: [1, 2, 1, 2, 3], inputDisplay: "prices=[5,20,10,10,15]", hidden: true },
      { label: "Single Day", args: [[7]], expected: [1], inputDisplay: "prices=[7]", hidden: true },
    ],
    mcq: {
      question: "Why does summing popped top's span instead of only counting popped pops (+1) preserve the exact count?",
      options: [
        "Earlier days already popped by a previous day absorbed their days into that popped top's span field",
        "Prices double each day",
        "Popping discards duplicate peaks",
        "Stack indices cannot exceed 100",
      ],
      answer: "Earlier days already popped by a previous day absorbed their days into that popped top's span field",
      explanation: "Each element stores the cumulative width of its entire dominated valley, giving true O(1) amortized online queries!",
    },
  },
  {
    slug: "buildings-with-ocean-view",
    moduleSlug: MOD3,
    title: "Buildings With an Ocean View",
    trackTag: "CNAT Code · Monotone Skyscrapers Stack",
    difficulty: "Medium",
    pattern: "Strictly Decreasing Monotonic Stack",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "79%",
    fnName: "oceanViewBuildings",
    compareMode: "exact",
    statement: "There are n buildings in a line given by array heights, with the ocean lying to the RIGHT of the buildings. A building has an ocean view if EVERY building strictly to its right has a STRICTLY smaller height. Return sorted ascending indices of all buildings with an ocean view.",
    examples: [
      { input: "heights = [4, 2, 3, 1]", output: "[0, 2, 3]", explanation: "Building 1 (height 2) is blocked by building 2 (height 3); others see the ocean cleanly." },
      { input: "heights = [2, 2, 2, 2]", output: "[3]", explanation: "Equal heights block views behind them, leaving only index 3." },
    ],
    constraints: ["1 <= heights.length <= 10^5", "1 <= heights[i] <= 10^9"],
    hints: [
      "Left-to-right stack view: maintain a STRICTLY decreasing stack! Whenever building i has height >= stackTop, stackTop's view is BLOCKED by i—pop it!",
      "Every surviving index inside the monotonic decreasing stack sees the ocean in ascending order natively!",
    ],
    approaches: {
      brute: { name: "Check Tallest Right Suffix per Building", time: "O(n^2)", space: "O(1)", summary: "Too slow." },
      optimal: { name: "Monotone Decreasing Index Stack (or Reverse Max Sweep)", time: "O(n)", space: "O(n)", summary: "Left-to-right stack pops <= heights cleanly returning surviving stack directly in ascending order." },
      pitfall: "Popping only strict < instead of <= mistakenly allows equal-height rear buildings to share an ocean view!",
    },
    dryRun: {
      title: "heights = [4, 2, 3, 1]",
      columns: ["Index i (h)", "Popped <= h", "Ocean View Stack"],
      steps: [
        ["0 (4), 1 (2)", "-", "[0, 1]"],
        ["2 (3)", "h[1]=2 <= 3 -> pop 1!", "[0, 2]"],
        ["3 (1)", "-", "[0, 2, 3]"],
      ],
    },
    starter: {
      javascript: `function oceanViewBuildings(heights) {\n  \n}`,
      c: `#include <stdlib.h>\nint* oceanViewBuildings(int* heights, int n, int* rs) { *rs = 0; return NULL; }`,
      python: `def ocean_view_buildings(heights: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function oceanViewBuildings(heights) {
  const st = [];
  for (let i = 0; i < heights.length; i++) {
    while (st.length > 0 && heights[st[st.length - 1]] <= heights[i]) {
      st.pop();
    }
    st.push(i);
  }
  return st;
}`,
      c: `#include <stdlib.h>
int* oceanViewBuildings(int* heights, int n, int* rs) {
    int* st = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && heights[st[top - 1]] <= heights[i]) top--;
        st[top++] = i;
    }
    *rs = top;
    return st;
}`,
      python: `def ocean_view_buildings(heights: list[int]) -> list[int]:
    st = []
    for i, h in enumerate(heights):
        while st and heights[st[-1]] <= h:
            st.pop()
        st.append(i)
    return st`,
    },
    testCases: [
      { label: "Sample 1", args: [[4, 2, 3, 1]], expected: [0, 2, 3], inputDisplay: "heights=[4,2,3,1]" },
      { label: "Sample 2", args: [[2, 2, 2, 2]], expected: [3], inputDisplay: "heights=[2,2,2,2]" },
      { label: "All Clear", args: [[4, 3, 2, 1]], expected: [0, 1, 2, 3], inputDisplay: "heights=[4,3,2,1]" },
      { label: "Last Blocks All", args: [[1, 3, 2, 4]], expected: [3], inputDisplay: "heights=[1,3,2,4]", hidden: true },
      { label: "Single Building", args: [[8]], expected: [0], inputDisplay: "heights=[8]", hidden: true },
      { label: "Valley Peak", args: [[5, 1, 2, 3, 2]], expected: [0, 3, 4], inputDisplay: "heights=[5,1,2,3,2]", hidden: true },
    ],
    mcq: {
      question: "Why does the surviving stack naturally return indices in ascending order without extra sorting?",
      options: [
        "Indices were pushed left-to-right from 0 to n-1 and popping never swaps relative order",
        "Heights are already sorted",
        "Reverse pass swaps automatically",
        "Only peak buildings survive",
      ],
      answer: "Indices were pushed left-to-right from 0 to n-1 and popping never swaps relative order",
      explanation: "Monotonic left-to-right pruning produces exact ascending indices natively!",
    },
  },
  {
    slug: "car-fleet-arrival-times",
    moduleSlug: MOD3,
    title: "Car Fleet Arrival Collision Stack",
    trackTag: "CNAT Code · Sort + Monotonic Time Stack",
    difficulty: "Medium",
    pattern: "Sort Descending Start + Monotone Arrival Times",
    companies: ["Google", "Amazon", "Uber"],
    acceptance: "52%",
    fnName: "countCarFleets",
    compareMode: "exact",
    statement: "Cars travel along a single-lane highway toward destination mile target, starting at distinct position[i] moving at speed[i]. A rear car cannot pass a front car: if it catches up at or before target, it slows down and joins the front car's FLEET moving at front speed forever. Return total number of car fleets arriving at target.",
    examples: [
      { input: "target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]", output: "3", explanation: "(10,2)->1s, (8,4)->1s merge into fleet 1; (5,1)->7s, (3,3)->3s merge into fleet 2; (0,1)->12s stays fleet 3." },
      { input: "target = 100, position = [0, 2, 4], speed = [4, 2, 1]", output: "1", explanation: "All fast rear cars catch slowest lead car 4 before mile 100." },
    ],
    constraints: ["1 <= position.length <= 10^5", "Positions are distinct."],
    hints: [
      "Sort cars from CLOSEST to target back to furthest! Front car speed strictly governs everyone caught behind it.",
      "Push each car's float arrival time t = (target - pos) / speed onto a stack ONLY if st is empty OR t > st[top] (takes strictly LONGER so it cannot catch the leader ahead)!",
    ],
    approaches: {
      brute: { name: "Time-Step Simulation", time: "Unbounded", space: "O(n)", summary: "Continuous time breaks discrete ticks." },
      optimal: { name: "Position Sort + Monotonic Stack", time: "O(n log n)", space: "O(n)", summary: "Keep strictly increasing arrival times from front to back; stack length equals fleets!" },
      pitfall: "Computing integer floor (target - pos) / speed loses exact catch-up ties cleanly handled by float division!",
    },
    dryRun: {
      title: "target = 12, sorted desc pos: (10,2), (8,4), (5,1), (3,3), (0,1)",
      columns: ["Car (pos,spd)", "Time to Target", "Beats Front Stack Top?", "Fleets Stack"],
      steps: [
        ["(10, 2), (8, 4)", "1.0, 1.0", "1.0 <= 1.0 (joins!)", "[1.0]"],
        ["(5, 1), (3, 3)", "7.0, 3.0", "7.0 > 1.0 (new fleet); 3.0 <= 7.0 (joins)", "[1.0, 7.0]"],
        ["(0, 1)", "12.0", "12.0 > 7.0 (new fleet)", "[1.0, 7.0, 12.0] -> 3!"],
      ],
    },
    starter: {
      javascript: `function countCarFleets(target, position, speed) {\n  \n}`,
      c: `int countCarFleets(int target, int* position, int n, int* speed, int m) { return 0; }`,
      python: `def count_car_fleets(target: int, position: list[int], speed: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function countCarFleets(target, position, speed) {
  const cars = position.map((p, i) => [p, (target - p) / speed[i]]);
  cars.sort((a, b) => b[0] - a[0]);
  const st = [];
  for (const [, time] of cars) {
    if (st.length === 0 || time > st[st.length - 1]) {
      st.push(time);
    }
  }
  return st.length;
}`,
      c: `#include <stdlib.h>
typedef struct { int pos; double time; } Car;
static int cmpCar(const void* a, const void* b) {
    return ((const Car*)b)->pos - ((const Car*)a)->pos;
}
int countCarFleets(int target, int* position, int n, int* speed, int m) {
    (void)m;
    Car* cars = (Car*)malloc(sizeof(Car) * n);
    for (int i = 0; i < n; i++) {
        cars[i].pos = position[i];
        cars[i].time = (double)(target - position[i]) / speed[i];
    }
    qsort(cars, n, sizeof(Car), cmpCar);
    int fleets = 0;
    double lead = -1.0;
    for (int i = 0; i < n; i++) {
        if (cars[i].time > lead) { fleets++; lead = cars[i].time; }
    }
    free(cars);
    return fleets;
}`,
      python: `def count_car_fleets(target: int, position: list[int], speed: list[int]) -> int:
    cars = sorted(((p, (target - p) / s) for p, s in zip(position, speed)), reverse=True)
    st = []
    for _, t in cars:
        if not st or t > st[-1]:
            st.append(t)
    return len(st)`,
    },
    testCases: [
      { label: "Sample 1", args: [12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]], expected: 3, inputDisplay: "target=12, pos=[10,8,0,5,3]" },
      { label: "Sample 2", args: [100, [0, 2, 4], [4, 2, 1]], expected: 1, inputDisplay: "target=100, pos=[0,2,4]" },
      { label: "Single Car", args: [10, [3], [3]], expected: 1, inputDisplay: "target=10, pos=[3], spd=[3]" },
      { label: "No Merge", args: [10, [6, 8], [3, 2]], expected: 2, inputDisplay: "target=10, pos=[6,8], spd=[3,2]", hidden: true },
      { label: "Exact Target Tie", args: [10, [0, 5], [2, 1]], expected: 1, inputDisplay: "target=10, pos=[0,5], spd=[2,1]", hidden: true },
      { label: "Reversed Fast Back", args: [20, [2, 4, 6], [10, 8, 2]], expected: 1, inputDisplay: "target=20, pos=[2,4,6], spd=[10,8,2]", hidden: true },
    ],
    mcq: {
      question: "If rear car arrives in exact equal time (t === st[top]), does it start a separate fleet or join the front fleet?",
      options: [
        "Joins front fleet cleanly (exact arrival at target counts as catching up right at finish line!)",
        "Forms a brand new fleet",
        "Passes the front car",
        "Doubles arrival speed",
      ],
      answer: "Joins front fleet cleanly (exact arrival at target counts as catching up right at finish line!)",
      explanation: "Strict > check only pushes when rear arrives strictly AFTER front leader!",
    },
  },
  {
    slug: "visible-people-in-queue",
    moduleSlug: MOD3,
    title: "Number of Visible People in a Queue",
    trackTag: "CNAT Code · Hard Right-to-Left View Stack",
    difficulty: "Hard",
    pattern: "Pop Shorter (+1) + Blocker (+1) Stack",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "70%",
    fnName: "canSeePersonsCount",
    compareMode: "exact",
    statement: "There are n people standing in a queue with DISTINCT heights array heights. Person i can see person j (j > i) to their right if EVERY person strictly between i and j is shorter than BOTH height[i] and height[j]. Return an array answer where answer[i] is how many people person i sees.",
    examples: [
      { input: "heights = [10, 6, 8, 5, 11, 9]", output: "[3, 1, 2, 1, 1, 0]", explanation: "Person 0 (height 10) sees 6, 8, and 11 (5 is blocked by 8; 9 is blocked by 11!)." },
      { input: "heights = [5, 1, 2, 3, 10]", output: "[4, 1, 1, 1, 0]", explanation: "Person 0 sees rising sequence 1, 2, 3, and taller blocker 10." },
    ],
    constraints: ["1 <= heights.length <= 10^5", "All heights are distinct."],
    hints: [
      "Walk RIGHT-TO-LEFT maintaining a decreasing stack of candidate visible heights ahead!",
      "For person i: while st has someone shorter than heights[i], pop them and count++ (they're visible to i AND now completely blocked behind i!). If anyone taller STILL sits on stack after popping, add +1 for that first tall blocker!",
    ],
    approaches: {
      brute: { name: "Track Max Between Pairs", time: "O(n^2)", space: "O(1)", summary: "TLE on 10^5 people." },
      optimal: { name: "Reverse Monotonic Decreasing Stack", time: "O(n)", space: "O(n)", summary: "Popped shorter neighbors count 1 each + final remaining taller neighbor counts 1 if stack non-empty." },
      pitfall: "Forgetting the extra count++ when st.length > 0 AFTER the while loop misses the first taller person blocking the rest!",
    },
    dryRun: {
      title: "heights = [10, 6, 8, 5, 11, 9] (scan right -> left)",
      columns: ["Idx i (h)", "Popped Count", "Blocker Seen?", "ans[i]"],
      steps: [
        ["5 (9), 4 (11)", "11 pops 9 (+1)", "No", "0, 1"],
        ["3 (5), 2 (8)", "8 pops 5 (+1)", "11 remains (+1)", "1, 2"],
        ["1 (6), 0 (10)", "10 pops 6, 8 (+2)", "11 remains (+1)", "1, 3 -> [3,1,2,1,1,0]"],
      ],
    },
    starter: {
      javascript: `function canSeePersonsCount(heights) {\n  \n}`,
      c: `#include <stdlib.h>\nint* canSeePersonsCount(int* heights, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def can_see_persons_count(heights: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function canSeePersonsCount(heights) {
  const n = heights.length;
  const res = new Array(n).fill(0);
  const st = [];
  for (let i = n - 1; i >= 0; i--) {
    let seen = 0;
    while (st.length > 0 && st[st.length - 1] < heights[i]) {
      st.pop();
      seen++;
    }
    if (st.length > 0) seen++;
    res[i] = seen;
    st.push(heights[i]);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* canSeePersonsCount(int* heights, int n, int* rs) {
    int* res = (int*)calloc(n, sizeof(int));
    int* st = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        int seen = 0;
        while (top > 0 && st[top - 1] < heights[i]) {
            top--;
            seen++;
        }
        if (top > 0) seen++;
        res[i] = seen;
        st[top++] = heights[i];
    }
    free(st);
    *rs = n;
    return res;
}`,
      python: `def can_see_persons_count(heights: list[int]) -> list[int]:
    n = len(heights)
    res = [0] * n
    st = []
    for i in range(n - 1, -1, -1):
        seen = 0
        while st and st[-1] < heights[i]:
            st.pop()
            seen += 1
        if st:
            seen += 1
        res[i] = seen
        st.append(heights[i])
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[10, 6, 8, 5, 11, 9]], expected: [3, 1, 2, 1, 1, 0], inputDisplay: "heights=[10,6,8,5,11,9]" },
      { label: "Sample 2", args: [[5, 1, 2, 3, 10]], expected: [4, 1, 1, 1, 0], inputDisplay: "heights=[5,1,2,3,10]" },
      { label: "Strictly Rising", args: [[1, 2, 3, 4]], expected: [1, 1, 1, 0], inputDisplay: "heights=[1,2,3,4]" },
      { label: "Strictly Falling", args: [[9, 7, 5, 3]], expected: [1, 1, 1, 0], inputDisplay: "heights=[9,7,5,3]", hidden: true },
      { label: "Single Person", args: [[42]], expected: [0], inputDisplay: "heights=[42]", hidden: true },
      { label: "Two People", args: [[8, 3]], expected: [1, 0], inputDisplay: "heights=[8,3]", hidden: true },
    ],
    mcq: {
      question: "Why can someone strictly SHORTER popped during i's scan NEVER be visible to any person left of i?",
      options: [
        "Person i stands closer and is strictly taller than the popped person, completely blocking their shadow to everyone left",
        "Because heights strictly descend",
        "Only the tallest person sees two neighbors",
        "Queue flips after each pop",
      ],
      answer: "Person i stands closer and is strictly taller than the popped person, completely blocking their shadow to everyone left",
      explanation: "Because height[i] > popped height, everyone to i's left cannot see past i down onto anyone shorter behind i!",
    },
  },
  {
    slug: "remove-k-digits-smallest",
    moduleSlug: MOD3,
    title: "Remove K Digits (Smallest Possible Number)",
    trackTag: "CNAT Code · Monotonic Increasing Greedy Stack",
    difficulty: "Medium",
    pattern: "Pop Larger Leading Digits While k > 0",
    companies: ["Meta", "Amazon", "Microsoft"],
    acceptance: "34%",
    fnName: "removeKdigitsSmallest",
    compareMode: "exact",
    statement: "Given string num representing a non-negative integer and integer k, remove exact k digits from num so the new number is as SMALL as possible. Return the smallest integer formatted as a string with NO leading zeros (return \"0\" if empty).",
    examples: [
      { input: 'num = "1432219", k = 3', output: '"1219"', explanation: "Drop 4, 3, and 2 -> 1219 is smallest." },
      { input: 'num = "10200", k = 1', output: '"200"', explanation: 'Drop 1 -> "0200" strips leading zero to "200".' },
    ],
    constraints: ["1 <= k <= num.length <= 10^5", "Digits 0-9 only."],
    hints: [
      "Earlier digits carry exponentially larger place value! Whenever a smaller digit follows a larger digit on stack while k > 0, pop the larger digit!",
      "Two critical cleanups AFTER loop: (1) if k > 0 still remains (sorted ascending digits like '1234'), pop k from the END; (2) strip leading '0's, returning '0' if empty!",
    ],
    approaches: {
      brute: { name: "Choose n - k Combination", time: "O(C(n, k))", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Monotone Non-Decreasing Digit Stack", time: "O(n)", space: "O(n)", summary: "Greedy monotone increasing digit stack + tail trim + zero strip." },
      pitfall: "Forgetting remaining k trim (num='1234', k=2) or returning '' instead of '0' when all digits vanish!",
    },
    dryRun: {
      title: 'num = "1432219", k = 3',
      columns: ["Digit", "k Left", "Popped > Digit", "Stack"],
      steps: [
        ["1, 4", "3", "-", "['1','4']"],
        ["3", "2", "pop 4 > 3", "['1','3']"],
        ["2", "1", "pop 3 > 2", "['1','2']"],
        ["2, 1, 9", "0", "pop 2 > 1 (at 1)", '["1","2","1","9"] -> "1219"'],
      ],
    },
    starter: {
      javascript: `function removeKdigitsSmallest(num, k) {\n  \n}`,
      c: `char* removeKdigitsSmallest(char* num, int k) { return "0"; }`,
      python: `def remove_kdigits_smallest(num: str, k: int) -> str:\n    return "0"`,
    },
    solution: {
      javascript: `function removeKdigitsSmallest(num, k) {
  const st = [];
  for (const ch of num) {
    while (k > 0 && st.length > 0 && st[st.length - 1] > ch) {
      st.pop();
      k--;
    }
    if (st.length > 0 || ch !== "0") st.push(ch);
  }
  while (k > 0 && st.length > 0) {
    st.pop();
    k--;
  }
  return st.length === 0 ? "0" : st.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* removeKdigitsSmallest(char* num, int k) {
    int n = strlen(num), top = 0;
    char* st = (char*)malloc(n + 2);
    for (int i = 0; i < n; i++) {
        while (k > 0 && top > 0 && st[top - 1] > num[i]) { top--; k--; }
        if (top > 0 || num[i] != '0') st[top++] = num[i];
    }
    while (k > 0 && top > 0) { top--; k--; }
    if (top == 0) { free(st); char* z = (char*)malloc(2); z[0] = '0'; z[1] = '\\0'; return z; }
    st[top] = '\\0';
    return st;
}`,
      python: `def remove_kdigits_smallest(num: str, k: int) -> str:
    st = []
    for ch in num:
        while k > 0 and st and st[-1] > ch:
            st.pop()
            k -= 1
        if st or ch != "0":
            st.append(ch)
    while k > 0 and st:
        st.pop()
        k -= 1
    return "".join(st) if st else "0"`,
    },
    testCases: [
      { label: "Sample 1", args: ["1432219", 3], expected: "1219", inputDisplay: 'num="1432219", k=3' },
      { label: "Sample 2", args: ["10200", 1], expected: "200", inputDisplay: 'num="10200", k=1' },
      { label: "All Deleted", args: ["10", 2], expected: "0", inputDisplay: 'num="10", k=2' },
      { label: "Already Ascending", args: ["12345", 2], expected: "123", inputDisplay: 'num="12345", k=2', hidden: true },
      { label: "Trailing Zero Case", args: ["10", 1], expected: "0", inputDisplay: 'num="10", k=1', hidden: true },
      { label: "Single Drop Best", args: ["112", 1], expected: "11", inputDisplay: 'num="112", k=1', hidden: true },
    ],
    mcq: {
      question: "Look carefully at line if (st.length > 0 || ch !== '0') st.push(ch): why can dropping a leading '0' safely avoid decrementing k?",
      options: [
        "When stack is empty, '0' represents a leading zero (value 0) kept for free without consuming deletion budget k",
        "'0' never counts as a digit",
        "Leading zeros cost negative k",
        "All inputs start with '1'",
      ],
      answer: "When stack is empty, '0' represents a leading zero (value 0) kept for free without consuming deletion budget k",
      explanation: "Wait—check '10', k=1: '1' enters (st=['1']), '0' pops '1' (k=0, st now empty so '0' isn't pushed!), returning '0' seamlessly! And for '10200', k=1: '1' enters, '0' pops '1' (k=0), leading zero is skipped, then '200' finishes!",
    },
  },
  {
    slug: "remove-duplicate-letters-lex",
    moduleSlug: MOD3,
    title: "Remove Duplicate Letters (Smallest Lexicographical Order)",
    trackTag: "CNAT Code · Lexicographical Stack + Last-Seen",
    difficulty: "Medium",
    pattern: "In-Stack Set + Future Occurrence Check",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "50%",
    fnName: "removeDuplicateLettersLex",
    compareMode: "exact",
    statement: "Given a lowercase string s, remove duplicate letters so that every distinct letter appears ONCE and ONLY ONCE. Among all valid subsequences preserving original relative order, return the lexicographically SMALLEST result.",
    examples: [
      { input: 's = "bcabc"', output: '"abc"', explanation: "First b and c are skipped because another b and c still appear later." },
      { input: 's = "cbacdcbc"', output: '"acdb"', explanation: "Smallest valid distinct-letter order is 'acdb'." },
    ],
    constraints: ["1 <= s.length <= 10^4", "Lowercase English letters only."],
    hints: [
      "Precompute lastIdx[ch] for every character so you know whether top of stack has another copy waiting LATER in s!",
      "Skip incoming ch if ALREADY in stack; otherwise pop stack top while ch < top AND lastIdx[top] > i!",
    ],
    approaches: {
      brute: { name: "Backtrack Choosing Letter Positions", time: "Exponential", space: "O(n)", summary: "Slow." },
      optimal: { name: "Monotonic Stack + inStack Set + lastIndex", time: "O(n)", space: "O(1) 26 chars", summary: "Greedily pops larger earlier letters ONLY if they reappear later." },
      pitfall: "Failing to guard if (seen.has(ch)) continue BEFORE popping stack corrupts already-locked minimum prefixes!",
    },
    dryRun: {
      title: 's = "bcabc" (last: a@2, b@3, c@4)',
      columns: ["i (ch)", "Pop Larger w/ Future Copy", "Stack"],
      steps: [
        ["0 (b), 1 (c)", "-", "['b', 'c']"],
        ["2 ('a')", "c@4 > 2, b@3 > 2 -> pop both!", "['a']"],
        ["3 (b), 4 (c)", "-", '["a", "b", "c"] -> "abc"'],
      ],
    },
    starter: {
      javascript: `function removeDuplicateLettersLex(s) {\n  \n}`,
      c: `char* removeDuplicateLettersLex(char* s) { return s; }`,
      python: `def remove_duplicate_letters_lex(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function removeDuplicateLettersLex(s) {
  const last = new Int32Array(26);
  for (let i = 0; i < s.length; i++) last[s.charCodeAt(i) - 97] = i;
  const inSt = new Uint8Array(26);
  const st = [];
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i) - 97;
    if (inSt[code]) continue;
    while (st.length > 0 && st[st.length - 1] > s[i] && last[st[st.length - 1].charCodeAt(0) - 97] > i) {
      inSt[st.pop().charCodeAt(0) - 97] = 0;
    }
    st.push(s[i]);
    inSt[code] = 1;
  }
  return st.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* removeDuplicateLettersLex(char* s) {
    int n = strlen(s), last[26] = {0}, inSt[26] = {0};
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    char* st = (char*)malloc(27);
    int top = 0;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (inSt[c]) continue;
        while (top > 0 && st[top - 1] > s[i] && last[st[top - 1] - 'a'] > i) {
            inSt[st[--top] - 'a'] = 0;
        }
        st[top++] = s[i];
        inSt[c] = 1;
    }
    st[top] = '\\0';
    return st;
}`,
      python: `def remove_duplicate_letters_lex(s: str) -> str:
    last = {ch: i for i, ch in enumerate(s)}
    seen = set()
    st = []
    for i, ch in enumerate(s):
        if ch in seen:
            continue
        while st and st[-1] > ch and last[st[-1]] > i:
            seen.remove(st.pop())
        st.append(ch)
        seen.add(ch)
    return "".join(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["bcabc"], expected: "abc", inputDisplay: 's="bcabc"' },
      { label: "Sample 2", args: ["cbacdcbc"], expected: "acdb", inputDisplay: 's="cbacdcbc"' },
      { label: "Unique Only", args: ["zyx"], expected: "zyx", inputDisplay: 's="zyx"' },
      { label: "Trailing Keeper", args: ["abacb"], expected: "abc", inputDisplay: 's="abacb"', hidden: true },
      { label: "Single Char", args: ["zzzz"], expected: "z", inputDisplay: 's="zzzz"', hidden: true },
      { label: "Already Ordered", args: ["bbcaac"], expected: "bac", inputDisplay: 's="bbcaac"', hidden: true },
    ],
    mcq: {
      question: "Why check if (seen[ch]) continue BEFORE popping stack elements?",
      options: [
        "ch is already placed cleanly at its leftmost possible beneficial slot; letting it pop anything after that only ruins order or duplicates ch",
        "Duplicates do not appear in s",
        "Alphabet only accepts unique stacks",
        "Popping increments last[ch]",
      ],
      answer: "ch is already placed cleanly at its leftmost possible beneficial slot; letting it pop anything after that only ruins order or duplicates ch",
      explanation: "Skipping already-chosen letters guarantees each of the <= 26 distinct letters sits in its optimal slot cleanly!",
    },
  },
  {
    slug: "find-132-pattern",
    moduleSlug: MOD3,
    title: "132 Pattern (Monotone Reverse Stack)",
    trackTag: "CNAT Code · Reverse 3-2 Monotonic Trap",
    difficulty: "Medium",
    pattern: "Reverse Scan Decreasing Stack + Popped Max '2'",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "34%",
    fnName: "find132Pattern",
    compareMode: "exact",
    statement: "Given an integer array nums, return true if there exists a strictly ordered triplet of indices i < j < k such that nums[i] < nums[k] < nums[j] (a '132' value pattern: small '1', peak '3', middle '2').",
    examples: [
      { input: "nums = [3, 1, 4, 2]", output: "true", explanation: "[1, 4, 2] forms a 1 < 2 < 4 triplet." },
      { input: "nums = [1, 2, 3, 4]", output: "false", explanation: "Strictly increasing has no smaller '2' after peak '3'." },
    ],
    constraints: ["1 <= nums.length <= 2 * 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: [
      "Sweep BACKWARDS from n - 1 down to 0!",
      "Keep candidate '3' peaks on a monotonic decreasing stack, and let third = largest popped '2' (guaranteed < '3'!). As soon as any nums[i] < third arrives, nums[i] is '1' -> true!",
    ],
    approaches: {
      brute: { name: "PrefixMin + Scan j, k", time: "O(n^2)", space: "O(1)", summary: "Still quadratic." },
      optimal: { name: "Reverse Monotonic Stack Tracking Best '2'", time: "O(n)", space: "O(n)", summary: "Maximize valid third ('2') behind peak ('3') so finding '1' is instant." },
      pitfall: "Scanning forward makes pinning valid '2' tricky; scanning BACKWARDS lets stack pop yield largest feasible '2' monotonically!",
    },
    dryRun: {
      title: "nums = [3, 1, 4, 2] (right to left)",
      columns: ["i (val)", "Popped -> third ('2')", "val < third?", "Stack ('3's)"],
      steps: [
        ["3 (2)", "third = -Inf", "No", "[2]"],
        ["2 (4)", "pop 2 -> third = 2", "No", "[4]"],
        ["1 (1)", "third = 2", "1 < 2 -> Return true!", "[4]"],
      ],
    },
    starter: {
      javascript: `function find132Pattern(nums) {\n  \n}`,
      c: `#include <stdbool.h>\nbool find132Pattern(int* nums, int n) { return false; }`,
      python: `def find132_pattern(nums: list[int]) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function find132Pattern(nums) {
  let third = -Infinity;
  const st = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < third) return true;
    while (st.length > 0 && st[st.length - 1] < nums[i]) {
      third = st.pop();
    }
    st.push(nums[i]);
  }
  return false;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
#include <limits.h>
bool find132Pattern(int* nums, int n) {
    int third = INT_MIN;
    int* st = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (nums[i] < third) { free(st); return true; }
        while (top > 0 && st[top - 1] < nums[i]) {
            third = st[--top];
        }
        st[top++] = nums[i];
    }
    free(st);
    return false;
}`,
      python: `def find132_pattern(nums: list[int]) -> bool:
    third = float("-inf")
    st = []
    for val in reversed(nums):
        if val < third:
            return True
        while st and st[-1] < val:
            third = st.pop()
        st.append(val)
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 1, 4, 2]], expected: true, inputDisplay: "nums=[3,1,4,2]" },
      { label: "Sample 2", args: [[1, 2, 3, 4]], expected: false, inputDisplay: "nums=[1,2,3,4]" },
      { label: "Negatives 132", args: [[-1, 3, 2, 0]], expected: true, inputDisplay: "nums=[-1,3,2,0]" },
      { label: "Too Short", args: [[1, 2]], expected: false, inputDisplay: "nums=[1,2]", hidden: true },
      { label: "Equal Not Allowed", args: [[1, 3, 3, 3]], expected: false, inputDisplay: "nums=[1,3,3,3]", hidden: true },
      { label: "Delayed Peak", args: [[3, 5, 0, 3, 4]], expected: true, inputDisplay: "nums=[3,5,0,3,4]", hidden: true },
    ],
    mcq: {
      question: "Whenever third ('2') gets updated during the right-to-left loop, what guarantees a strictly larger peak ('3') sits to the left of third?",
      options: [
        "third ONLY gets assigned when popped by a strictly taller nums[i] sitting to its left—that taller nums[i] IS our '3'!",
        "Stack top equals third",
        "Array minimum sits at n-1",
        "third starts at 0",
      ],
      answer: "third ONLY gets assigned when popped by a strictly taller nums[i] sitting to its left—that taller nums[i] IS our '3'!",
      explanation: "Because third was smaller than the popping nums[i] sitting further left, a valid (3, 2) suffix pair is guaranteed locked!",
    },
  },
  {
    slug: "sum-of-subarray-minimums",
    moduleSlug: MOD3,
    title: "Sum of Subarray Minimums (Contribution Monotonic Stack)",
    trackTag: "CNAT Code · Left/Right Span Multiplication",
    difficulty: "Medium",
    pattern: "Element Contribution = val * leftCount * rightCount",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "37%",
    fnName: "sumSubarrayMins",
    compareMode: "exact",
    statement: "Given an integer array arr, compute the sum of min(b) across EVERY contiguous non-empty subarray b of arr. Since the total can be huge, return the answer modulo 10^9 + 7.",
    examples: [
      { input: "arr = [3, 1, 2, 4]", output: "17", explanation: "Subarray mins sum to 3 + 1 + 2 + 4 + 1 + 1 + 2 + 1 + 1 + 1 = 17." },
      { input: "arr = [11, 81, 94, 43, 3]", output: "444", explanation: "Contribution technique computes each element's span in O(n)." },
    ],
    constraints: ["1 <= arr.length <= 3 * 10^4", "1 <= arr[i] <= 3 * 10^4"],
    hints: [
      "Flip the question: for each arr[i], in HOW MANY subarrays is arr[i] the minimum?",
      "Use asymmetric inequalities to prevent double-counting equal minimums: extend left STRICTLY greater (prevLess), and right GREATER-OR-EQUAL (nextLessOrEqual)! Contribution = val * leftDist * rightDist!",
    ],
    approaches: {
      brute: { name: "Enumerate All Subarrays Tracking Min", time: "O(n^2)", space: "O(1)", summary: "Exceeds time limits." },
      optimal: { name: "Single-Pass Increasing Monotonic Stack", time: "O(n)", space: "O(n)", summary: "When idx pops on arr[i] <= arr[idx] (sentinel 0 at end), left boundary is new stack top and right boundary is i!" },
      pitfall: "Making BOTH left and right strict (<) double-counts duplicate minimums like [2, 2]!",
    },
    dryRun: {
      title: "arr = [3, 1, 2, 4] (1-pass + sentinel 0)",
      columns: ["Popped idx (val)", "Left Bound", "Right Bound", "Add val * L * R"],
      steps: [
        ["0 (3) popped by 1", "-1", "1", "3 * 1 * 1 = 3"],
        ["3 (4), 2 (2) at end", "...", "...", "4*1*1 + 2*1*2 = 8"],
        ["1 (1) at end", "-1", "4", "1 * 2 * 3 = 6 -> Total = 17!"],
      ],
    },
    starter: {
      javascript: `function sumSubarrayMins(arr) {\n  \n}`,
      c: `int sumSubarrayMins(int* arr, int n) { return 0; }`,
      python: `def sum_subarray_mins(arr: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function sumSubarrayMins(arr) {
  const MOD = 1e9 + 7;
  const n = arr.length;
  const st = [];
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    const cur = i === n ? -Infinity : arr[i];
    while (st.length > 0 && arr[st[st.length - 1]] >= cur) {
      const mid = st.pop();
      const left = st.length > 0 ? st[st.length - 1] : -1;
      const count = ((mid - left) * (i - mid)) % MOD;
      sum = (sum + (arr[mid] * count) % MOD) % MOD;
    }
    st.push(i);
  }
  return sum;
}`,
      c: `#include <stdlib.h>
int sumSubarrayMins(int* arr, int n) {
    long long MOD = 1000000007LL, sum = 0;
    int* st = (int*)malloc(sizeof(int) * (n + 2));
    int top = 0;
    for (int i = 0; i <= n; i++) {
        while (top > 0 && (i == n || arr[st[top - 1]] >= arr[i])) {
            int mid = st[--top];
            int left = (top > 0) ? st[top - 1] : -1;
            long long cnt = (long long)(mid - left) * (i - mid) % MOD;
            sum = (sum + (long long)arr[mid] * cnt) % MOD;
        }
        st[top++] = i;
    }
    free(st);
    return (int)sum;
}`,
      python: `def sum_subarray_mins(arr: list[int]) -> int:
    MOD = 10**9 + 7
    st = []
    ans = 0
    n = len(arr)
    for i in range(n + 1):
        while st and (i == n or arr[st[-1]] >= arr[i]):
            mid = st.pop()
            left = st[-1] if st else -1
            ans = (ans + arr[mid] * (mid - left) * (i - mid)) % MOD
        st.append(i)
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 1, 2, 4]], expected: 17, inputDisplay: "arr=[3,1,2,4]" },
      { label: "Sample 2", args: [[11, 81, 94, 43, 3]], expected: 444, inputDisplay: "arr=[11,81,94,43,3]" },
      { label: "Equal Ties", args: [[2, 2, 2]], expected: 12, inputDisplay: "arr=[2,2,2]" },
      { label: "Single Item", args: [[9]], expected: 9, inputDisplay: "arr=[9]", hidden: true },
      { label: "Rising Order", args: [[1, 2, 3]], expected: 10, inputDisplay: "arr=[1,2,3]", hidden: true },
      { label: "Falling Order", args: [[3, 2, 1]], expected: 10, inputDisplay: "arr=[3,2,1]", hidden: true },
    ],
    mcq: {
      question: "Why use >= when popping stack top mid, keeping left boundary strictly < mid while right stops at <= mid?",
      options: [
        "Breaking ties asymmetrically guarantees each subarray with duplicate minimum values gets counted ONCE (by its rightmost/leftmost winner cleanly)",
        "Equal values sum to 0",
        "To make stack sizes even",
        "Because modulo rejects negative numbers",
      ],
      answer: "Breaking ties asymmetrically guarantees each subarray with duplicate minimum values gets counted ONCE (by its rightmost/leftmost winner cleanly)",
      explanation: "With >= pop rule, left sees strictly smaller (<) while right stops at first <=, partitioning duplicate-min spans cleanly!",
    },
  },
  {
    slug: "sum-of-subarray-ranges",
    moduleSlug: MOD3,
    title: "Sum of Subarray Ranges (Max Sum - Min Sum)",
    trackTag: "CNAT Code · Twin Monotone Span Passes",
    difficulty: "Medium",
    pattern: "Total(subarrayMax) - Total(subarrayMin)",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "60%",
    fnName: "subarrayRangesSum",
    compareMode: "exact",
    statement: "Given an integer array nums, the range of a contiguous subarray is (largest element - smallest element). Return the sum of ALL subarray ranges in nums in O(n) time.",
    examples: [
      { input: "nums = [1, 2, 3]", output: "4", explanation: "6 subarrays give ranges: [1]=0,[2]=0,[3]=0,[1,2]=1,[2,3]=1,[1,2,3]=2 -> total 4." },
      { input: "nums = [4, -2, -3, 4, 1]", output: "59", explanation: "Difference between all subarray maximums and subarray minimums is 59." },
    ],
    constraints: ["1 <= nums.length <= 1000", "-10^9 <= nums[i] <= 10^9"],
    hints: [
      "Summation splits linearly: sum(max(b) - min(b)) = sum(max(b)) - sum(min(b))!",
      "Compute BOTH totalMax (decreasing stack pop on <= cur) AND totalMin (increasing stack pop on >= cur) in exact O(n) without modulo!",
    ],
    approaches: {
      brute: { name: "Running Min/Max Dual Loop", time: "O(n^2)", space: "O(1)", summary: "Passes n=1000 cleanly, fails larger n." },
      optimal: { name: "Dual O(n) Monotonic Contribution Stacks", time: "O(n)", space: "O(n)", summary: "Separate increasing stack for mins and decreasing stack for maxes." },
      pitfall: "Forgetting negative values when picking sentinel +/-Infinity or modulo clipping (ranges aren't modded here!).",
    },
    dryRun: {
      title: "nums = [1, 2, 3]",
      columns: ["Pass Type", "Contributions", "Subtotal"],
      steps: [
        ["Subarray Maximums", "1*(1*1) + 2*(2*1) + 3*(3*1)", "1 + 4 + 9 = 14"],
        ["Subarray Minimums", "1*(1*3) + 2*(1*2) + 3*(1*1)", "3 + 4 + 3 = 10"],
        ["Difference", "14 - 10", "Return 4!"],
      ],
    },
    starter: {
      javascript: `function subarrayRangesSum(nums) {\n  \n}`,
      c: `long long subarrayRangesSum(int* nums, int n) { return 0; }`,
      python: `def subarray_ranges_sum(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function subarrayRangesSum(nums) {
  const contrib = (isMax) => {
    const st = [];
    let total = 0;
    for (let i = 0; i <= nums.length; i++) {
      while (
        st.length > 0 &&
        (i === nums.length || (isMax ? nums[st[st.length - 1]] <= nums[i] : nums[st[st.length - 1]] >= nums[i]))
      ) {
        const mid = st.pop();
        const left = st.length > 0 ? st[st.length - 1] : -1;
        total += nums[mid] * (mid - left) * (i - mid);
      }
      st.push(i);
    }
    return total;
  };
  return contrib(true) - contrib(false);
}`,
      c: `#include <stdlib.h>
static long long contrib(int* nums, int n, int isMax) {
    int* st = (int*)malloc(sizeof(int) * (n + 2));
    int top = 0;
    long long total = 0;
    for (int i = 0; i <= n; i++) {
        while (top > 0 && (i == n || (isMax ? nums[st[top - 1]] <= nums[i] : nums[st[top - 1]] >= nums[i]))) {
            int mid = st[--top];
            int left = (top > 0) ? st[top - 1] : -1;
            total += (long long)nums[mid] * (mid - left) * (i - mid);
        }
        st[top++] = i;
    }
    free(st);
    return total;
}
long long subarrayRangesSum(int* nums, int n) {
    return contrib(nums, n, 1) - contrib(nums, n, 0);
}`,
      python: `def subarray_ranges_sum(nums: list[int]) -> int:
    def contrib(is_max):
        st, total, n = [], 0, len(nums)
        for i in range(n + 1):
            while st and (i == n or (nums[st[-1]] <= nums[i] if is_max else nums[st[-1]] >= nums[i])):
                mid = st.pop()
                left = st[-1] if st else -1
                total += nums[mid] * (mid - left) * (i - mid)
            st.append(i)
        return total
    return contrib(True) - contrib(False)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3]], expected: 4, inputDisplay: "nums=[1,2,3]" },
      { label: "Sample 2", args: [[4, -2, -3, 4, 1]], expected: 59, inputDisplay: "nums=[4,-2,-3,4,1]" },
      { label: "Duplicates Mix", args: [[1, 3, 3]], expected: 4, inputDisplay: "nums=[1,3,3]" },
      { label: "Single Item", args: [[100]], expected: 0, inputDisplay: "nums=[100]", hidden: true },
      { label: "All Equal", args: [[5, 5, 5, 5]], expected: 0, inputDisplay: "nums=[5,5,5,5]", hidden: true },
      { label: "Negatives Span", args: [[-5, -1]], expected: 4, inputDisplay: "nums=[-5,-1]", hidden: true },
    ],
    mcq: {
      question: "What linearity property lets us solve Subarray Ranges in O(n) reusing two independent monotonic passes?",
      options: [
        "sum(max_i - min_i) equals sum(max_i) - sum(min_i) cleanly separating max and min contributions",
        "Because max(b) always sits on the right",
        "Monotonic stacks cancel equal pairs",
        "Min sum is always 0",
      ],
      answer: "sum(max_i - min_i) equals sum(max_i) - sum(min_i) cleanly separating max and min contributions",
      explanation: "Summing maxes minus summing mins converts paired 2D optimization into two O(n) 1D scans!",
    },
  },
  {
    slug: "max-chunks-to-make-sorted-ii",
    moduleSlug: MOD3,
    title: "Max Chunks To Make Sorted II (Monotonic Max Stack)",
    trackTag: "CNAT Code · Hard Chunk-Merge Stack",
    difficulty: "Hard",
    pattern: "Chunk Maximum Monotone Non-Decreasing Stack",
    companies: ["Google", "Microsoft", "Bloomberg"],
    acceptance: "53%",
    fnName: "maxChunksToSortedHard",
    compareMode: "exact",
    statement: "Given an integer array arr (duplicates allowed), split arr into the MAXIMUM number of contiguous chunks so that sorting each chunk individually and concatenating them matches sorted arr ascending.",
    examples: [
      { input: "arr = [5, 4, 3, 2, 1]", output: "1", explanation: "Smallest 1 sits at the end so all elements form 1 single chunk." },
      { input: "arr = [2, 1, 3, 4, 4]", output: "4", explanation: "Chunks: [2,1], [3], [4], [4] -> 4 sorted chunks." },
    ],
    constraints: ["1 <= arr.length <= 2000", "0 <= arr[i] <= 10^8"],
    hints: [
      "Think of stack values as the MAXIMUM value of each independent chunk left-to-right!",
      "If incoming x >= chunkMaxTop, x can start its OWN brand new chunk (push x)! If x < chunkMaxTop, x pulls preceding larger chunks down into one merged chunk: keep chunkMax = st.pop(), pop any earlier chunks > x, then push back chunkMax!",
    ],
    approaches: {
      brute: { name: "PrefixMax vs SuffixMin Split Check", time: "O(n)", space: "O(n)", summary: "Checks prefixMax[i] <= suffixMin[i+1]; works cleanly in O(n) too!" },
      optimal: { name: "Monotonic Chunk-Max Stack", time: "O(n)", space: "O(n)", summary: "Single-pass stack directly tracking merged chunk representatives; st.length IS chunk count!" },
      pitfall: "Forgetting to preserve the merged chunk's overall maximum (re-pushing x instead of largest popped max) splits improperly!",
    },
    dryRun: {
      title: "arr = [2, 1, 3, 4, 4]",
      columns: ["Val x", "Compare vs Top", "Chunk-Max Stack"],
      steps: [
        ["2", "Empty -> new chunk", "[2]"],
        ["1", "1 < 2 -> merge keeping max 2", "[2]"],
        ["3, 4, 4", "each >= top -> new chunks", "[2, 3, 4, 4] -> len 4!"],
      ],
    },
    starter: {
      javascript: `function maxChunksToSortedHard(arr) {\n  \n}`,
      c: `int maxChunksToSortedHard(int* arr, int n) { return 1; }`,
      python: `def max_chunks_to_sorted_hard(arr: list[int]) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function maxChunksToSortedHard(arr) {
  const st = [];
  for (const x of arr) {
    if (st.length === 0 || x >= st[st.length - 1]) {
      st.push(x);
    } else {
      const mx = st.pop();
      while (st.length > 0 && st[st.length - 1] > x) st.pop();
      st.push(mx);
    }
  }
  return st.length;
}`,
      c: `#include <stdlib.h>
int maxChunksToSortedHard(int* arr, int n) {
    int* st = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        int x = arr[i];
        if (top == 0 || x >= st[top - 1]) {
            st[top++] = x;
        } else {
            int mx = st[--top];
            while (top > 0 && st[top - 1] > x) top--;
            st[top++] = mx;
        }
    }
    free(st);
    return top;
}`,
      python: `def max_chunks_to_sorted_hard(arr: list[int]) -> int:
    st = []
    for x in arr:
        if not st or x >= st[-1]:
            st.append(x)
        else:
            mx = st.pop()
            while st and st[-1] > x:
                st.pop()
            st.append(mx)
    return len(st)`,
    },
    testCases: [
      { label: "Sample 1", args: [[5, 4, 3, 2, 1]], expected: 1, inputDisplay: "arr=[5,4,3,2,1]" },
      { label: "Sample 2", args: [[2, 1, 3, 4, 4]], expected: 4, inputDisplay: "arr=[2,1,3,4,4]" },
      { label: "All Same", args: [[7, 7, 7]], expected: 3, inputDisplay: "arr=[7,7,7]" },
      { label: "Sorted Single", args: [[1, 2, 3, 4, 5]], expected: 5, inputDisplay: "arr=[1,2,3,4,5]", hidden: true },
      { label: "Two Swapped Halves", args: [[1, 1, 0, 0, 1]], expected: 2, inputDisplay: "arr=[1,1,0,0,1]", hidden: true },
      { label: "Single Item", args: [[42]], expected: 1, inputDisplay: "arr=[42]", hidden: true },
    ],
    mcq: {
      question: "When x < st[top] causes preceding chunks to merge, why push back mx = st.pop() instead of pushing x?",
      options: [
        "The merged super-chunk still contains mx as its largest value, which governs whether FUTURE elements can stay separate!",
        "x is deleted from arr",
        "Duplicate elements require sum instead of max",
        "To sort stack descending",
      ],
      answer: "The merged super-chunk still contains mx as its largest value, which governs whether FUTURE elements can stay separate!",
      explanation: "Every item later must be >= EVERY value in all prior chunks—namely >= the running chunk max mx!",
    },
  },
  {
    slug: "maximal-rectangle-binary-matrix",
    moduleSlug: MOD3,
    title: "Maximal Rectangle in Binary Matrix",
    trackTag: "CNAT Code · Hard 2D Histogram Reduction",
    difficulty: "Hard",
    pattern: "Row-by-Row Heights + Largest Histogram Stack",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "52%",
    fnName: "maximalRectangleMatrix",
    compareMode: "exact",
    statement: "Given a rows x cols binary matrix filled with '0' and '1' strings, find the largest rectangle containing ONLY '1's and return its area.",
    examples: [
      { input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]', output: "6", explanation: "Rows 1..2 cols 2..4 form a 2x3 = 6 solid '1' rectangle." },
      { input: 'matrix = [["0"]]', output: "0", explanation: "No 1s exist." },
    ],
    constraints: ["1 <= rows, cols <= 200", "Cells are string '0' or '1'."],
    hints: [
      "Treat each row r as the horizontal base of a bar chart histogram of consecutive vertical '1' heights above it!",
      "Update height[c] = cell === '1' ? height[c] + 1 : 0, then compute Largest Rectangle in Histogram across row r using a monotonic increasing stack!",
    ],
    approaches: {
      brute: { name: "Check Every Submatrix", time: "O(R^2 * C^2)", space: "O(1)", summary: "Quadruple nested loops." },
      optimal: { name: "Cumulative Column Heights + Monotonic Stack", time: "O(R * C)", space: "O(C)", summary: "Reduces 2D matrix into R separate 1D Histogram problems solved linearly!" },
      pitfall: "Forgetting to RESET heights[c] = 0 when encountering '0' breaks contiguity vertically!",
    },
    dryRun: {
      title: "Row-by-Row Heights Histogram",
      columns: ["Row", "Column Heights[]", "Best Histogram Area"],
      steps: [
        ["r=0", "[1, 0, 1, 0, 0]", "1"],
        ["r=1", "[2, 0, 2, 1, 1]", "3 (cols 2..4 width 3 x height 1)"],
        ["r=2", "[3, 1, 3, 2, 2]", "6 (cols 2..4 width 3 x height 2)"],
      ],
    },
    starter: {
      javascript: `function maximalRectangleMatrix(matrix) {\n  \n}`,
      c: `int maximalRectangleMatrix(char** matrix, int rows, int* cols) { return 0; }`,
      python: `def maximal_rectangle_matrix(matrix: list[list[str]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maximalRectangleMatrix(matrix) {
  if (!matrix.length) return 0;
  const cols = matrix[0].length;
  const h = new Array(cols + 1).fill(0);
  let best = 0;
  for (const row of matrix) {
    for (let c = 0; c < cols; c++) {
      h[c] = row[c] === "1" ? h[c] + 1 : 0;
    }
    const st = [];
    for (let i = 0; i <= cols; i++) {
      while (st.length > 0 && h[st[st.length - 1]] > h[i]) {
        const height = h[st.pop()];
        const width = st.length > 0 ? i - st[st.length - 1] - 1 : i;
        best = Math.max(best, height * width);
      }
      st.push(i);
    }
  }
  return best;
}`,
      c: `#include <stdlib.h>
int maximalRectangleMatrix(char** matrix, int rows, int* cols) {
    if (rows == 0) return 0;
    int C = cols[0], best = 0;
    int* h = (int*)calloc(C + 1, sizeof(int));
    int* st = (int*)malloc(sizeof(int) * (C + 2));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < C; c++) {
            h[c] = (matrix[r][c] == '1') ? h[c] + 1 : 0;
        }
        int top = 0;
        for (int i = 0; i <= C; i++) {
            while (top > 0 && h[st[top - 1]] > h[i]) {
                int height = h[st[--top]];
                int width = (top > 0) ? (i - st[top - 1] - 1) : i;
                int area = height * width;
                if (area > best) best = area;
            }
            st[top++] = i;
        }
    }
    free(h); free(st);
    return best;
}`,
      python: `def maximal_rectangle_matrix(matrix: list[list[str]]) -> int:
    if not matrix:
        return 0
    cols = len(matrix[0])
    h = [0] * (cols + 1)
    best = 0
    for row in matrix:
        for c in range(cols):
            h[c] = h[c] + 1 if row[c] == "1" else 0
        st = []
        for i in range(cols + 1):
            while st and h[st[-1]] > h[i]:
                height = h[st.pop()]
                width = i - st[-1] - 1 if st else i
                best = max(best, height * width)
            st.append(i)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]], expected: 6, inputDisplay: "4x5 matrix -> 2x3 = 6" },
      { label: "Sample 2", args: [[["0"]]], expected: 0, inputDisplay: 'matrix=[["0"]]' },
      { label: "Single 1", args: [[["1"]]], expected: 1, inputDisplay: 'matrix=[["1"]]' },
      { label: "All Ones 2x3", args: [[["1", "1", "1"], ["1", "1", "1"]]], expected: 6, inputDisplay: "2x3 all ones", hidden: true },
      { label: "Tall Column", args: [[["1"], ["1"], ["1"], ["0"]]], expected: 3, inputDisplay: "4x1 col of three 1s", hidden: true },
      { label: "Checkerboard", args: [[["1", "0"], ["0", "1"]]], expected: 1, inputDisplay: "2x2 checkerboard", hidden: true },
    ],
    mcq: {
      question: "Why append a trailing 0 height sentinel column (h[cols] = 0)?",
      options: [
        "A trailing height 0 guarantees every remaining increasing bar index gets popped and evaluated cleanly before the row finishes",
        "To increase matrix width by 1",
        "Because columns always end in '0'",
        "To square every area",
      ],
      answer: "A trailing height 0 guarantees every remaining increasing bar index gets popped and evaluated cleanly before the row finishes",
      explanation: "Just like 1D Largest Rectangle in Histogram, sentinel 0 flushes all surviving bars without duplicating post-loop cleanup!",
    },
  },
];
