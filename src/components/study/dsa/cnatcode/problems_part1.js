// CNAT Code DSA Problem Bank — Part 1 (Modules 1 & 2: Problems #1–#10)
export const PROBLEMS_PART_1 = [
  // =========================================================================
  // MODULE 1: Arrays, Hashing & Prefix Sum (011_001)
  // =========================================================================
  {
    id: 1,
    slug: "two-sum",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 0,
    title: "Two Sum",
    trackTag: "CNAT Code #1 · Classic Hash Lookup",
    difficulty: "Easy",
    pattern: "Hash Map Complement",
    companies: ["Google", "Amazon", "Meta", "Microsoft"],
    acceptance: "54%",
    fnName: "twoSum",
    compareMode: "unordered-flat",
    statement:
      "Given an array of integers nums and an integer target, return indices of the two distinct elements such that they add up to target. You may assume that each input has exactly one valid pair, and you cannot reuse the same index twice. Return the pair of indices in any order.",
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "Because nums[0] + nums[1] == 2 + 7 == 9, we return [0, 1].",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
        explanation: "nums[1] + nums[2] == 2 + 4 == 6. Notice index 0 (3) cannot pair with itself.",
      },
      {
        input: "nums = [3, 3], target = 6",
        output: "[0, 1]",
        explanation: "Duplicate values at distinct indices are allowed when check happens before insertion.",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Exactly one valid pair exists.",
    ],
    hints: [
      "Checking every pair (i, j) costs O(n^2). Instead, ask: as you stand at nums[i], what exact companion value 'need = target - nums[i]' do you wish you had already seen?",
      "Store each visited value -> index in a Hash Map AFTER checking whether 'target - nums[i]' already exists in the map. That naturally prevents reusing index i.",
    ],
    approaches: {
      brute: {
        name: "Nested Pair Scan",
        time: "O(n^2)",
        space: "O(1)",
        summary: "Test all pairs i < j checking if nums[i] + nums[j] === target.",
      },
      optimal: {
        name: "Single-Pass Hash Map",
        time: "O(n)",
        space: "O(n)",
        summary: "Look up complement (target - nums[i]) in O(1) expected time while scanning once.",
      },
      pitfall: "Inserting all elements into a map up front fails on duplicate values like nums = [3, 3], target = 6 unless you check seen indices i !== j.",
    },
    dryRun: {
      title: "nums = [2, 7, 11, 15], target = 9",
      columns: ["Step (i)", "nums[i]", "need = 9 - nums[i]", "Map State (before)", "Action / Result"],
      steps: [
        ["i = 0", "2", "7", "{}", "7 not in map -> store 2 -> 0"],
        ["i = 1", "7", "2", "{ 2: 0 }", "2 found at index 0! Return [0, 1]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Write your O(n) Hash Map solution here
  
}`,
      c: `// C Reference Stub — Hash Table (or Open Addressing) for O(n) average lookup
#include <stdio.h>
#include <stdlib.h>

// Brute O(n^2) baseline shown; replace with chained hash map for O(n)
void twoSum(int* nums, int n, int target, int* outIdx) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) {
                outIdx[0] = i;
                outIdx[1] = j;
                return;
            }
        }
    }
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        # Complete optimal lookup
        pass`,
    },
    solution: {
      javascript: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
      c: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int key; int idx; int used; } Slot;

void twoSum(int* nums, int n, int target, int* outIdx) {
    int cap = n * 2 + 7;
    Slot* tbl = (Slot*)calloc(cap, sizeof(Slot));
    for (int i = 0; i < n; i++) {
        int need = target - nums[i];
        unsigned h = ((unsigned)need * 2654435761u) % cap;
        while (tbl[h].used) {
            if (tbl[h].key == need) {
                outIdx[0] = tbl[h].idx;
                outIdx[1] = i;
                free(tbl);
                return;
            }
            h = (h + 1) % cap;
        }
        unsigned ins = ((unsigned)nums[i] * 2654435761u) % cap;
        while (tbl[ins].used && tbl[ins].key != nums[i]) ins = (ins + 1) % cap;
        tbl[ins].key = nums[i];
        tbl[ins].idx = i;
        tbl[ins].used = 1;
    }
    free(tbl);
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 7, 11, 15], 9], expected: [0, 1], inputDisplay: "nums=[2,7,11,15], target=9" },
      { label: "Sample 2", args: [[3, 2, 4], 6], expected: [1, 2], inputDisplay: "nums=[3,2,4], target=6" },
      { label: "Sample 3", args: [[3, 3], 6], expected: [0, 1], inputDisplay: "nums=[3,3], target=6" },
      { label: "Negative Values", args: [[-3, 4, 3, 90], 0], expected: [0, 2], inputDisplay: "nums=[-3,4,3,90], target=0", hidden: true },
      { label: "Target At End", args: [[1, 5, 8, 12, 19], 31], expected: [3, 4], inputDisplay: "nums=[1,5,8,12,19], target=31", hidden: true },
      { label: "Zero Sum", args: [[0, 4, 3, 0], 0], expected: [0, 3], inputDisplay: "nums=[0,4,3,0], target=0", hidden: true },
    ],
    mcq: {
      question: "Why do we check 'seen.has(target - nums[i])' BEFORE calling 'seen.set(nums[i], i)'?",
      options: [
        "To prevent an element from pairing with itself on nums = [3, 3], target = 6",
        "To make Hash Map iteration sorted in ascending order",
        "To reduce space complexity from O(n) to O(1)",
        "Because Map keys cannot store duplicate indices",
      ],
      answer: "To prevent an element from pairing with itself on nums = [3, 3], target = 6",
      explanation: "At i = 0 (value 3), need = 3 is checked before index 0 is stored, avoiding [0, 0]. At i = 1, seen already holds 3 -> 0 cleanly.",
    },
  },
  {
    id: 2,
    slug: "best-time-to-buy-and-sell-stock",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 1,
    title: "Best Time to Buy and Sell Stock",
    trackTag: "CNAT Code #2 · Greedy Running Minimum",
    difficulty: "Easy",
    pattern: "Single Pass Prefix Min",
    companies: ["Amazon", "Apple", "Bloomberg"],
    acceptance: "53%",
    fnName: "maxProfit",
    compareMode: "exact",
    statement:
      "You are given an array prices where prices[i] is the stock price on day i. Maximize profit by choosing a SINGLE day to buy one stock and choosing a different LATER day to sell. Return the maximum profit achievable; return 0 if no profit is possible.",
    examples: [
      {
        input: "prices = [7, 1, 5, 3, 6, 4]",
        output: "5",
        explanation: "Buy on day 1 (price = 1) and sell on day 4 (price = 6), profit = 6 - 1 = 5.",
      },
      {
        input: "prices = [7, 6, 4, 3, 1]",
        output: "0",
        explanation: "Strictly falling prices yield no profitable buy-before-sell transaction.",
      },
    ],
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    hints: [
      "If you decide to sell on day i, what is the best day BEFORE i to have bought?",
      "Track minPrice seen so far on the left. Update maxProfit = max(maxProfit, prices[i] - minPrice).",
    ],
    approaches: {
      brute: { name: "All Buy < Sell Pairs", time: "O(n^2)", space: "O(1)", summary: "Try every (buy, sell) pair where buy < sell." },
      optimal: { name: "Running Min Tracker", time: "O(n)", space: "O(1)", summary: "Maintain lowest historical buy price and best spread in a single pass." },
      pitfall: "Finding global max - global min fails because you cannot sell BEFORE buying (e.g., [7, 1, 5] cannot yield 7 - 1 = 6).",
    },
    dryRun: {
      title: "prices = [7, 1, 5, 3, 6, 4]",
      columns: ["Day", "Price", "minPrice", "Profit if Sell Today", "bestProfit"],
      steps: [
        ["0", "7", "7", "0", "0"],
        ["1", "1", "1", "0", "0"],
        ["2", "5", "1", "4", "4"],
        ["3", "3", "1", "2", "4"],
        ["4", "6", "1", "5", "5"],
        ["5", "4", "1", "3", "5"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  
}`,
      c: `int maxProfit(int* prices, int n) {
    if (n <= 1) return 0;
    int minPrice = prices[0], best = 0;
    // Complete loop
    return best;
}`,
      python: `def max_profit(prices: list[int]) -> int:
    min_price = float("inf")
    best = 0
    return best`,
    },
    solution: {
      javascript: `function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) minPrice = prices[i];
    else if (prices[i] - minPrice > best) best = prices[i] - minPrice;
  }
  return best;
}`,
      c: `int maxProfit(int* prices, int n) {
    int minPrice = 2147483647, best = 0;
    for (int i = 0; i < n; i++) {
        if (prices[i] < minPrice) minPrice = prices[i];
        else if (prices[i] - minPrice > best) best = prices[i] - minPrice;
    }
    return best;
}`,
      python: `def max_profit(prices: list[int]) -> int:
    min_price = float("inf")
    best = 0
    for p in prices:
        if p < min_price:
            min_price = p
        else:
            best = max(best, p - min_price)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[7, 1, 5, 3, 6, 4]], expected: 5, inputDisplay: "prices=[7,1,5,3,6,4]" },
      { label: "Sample 2 (Descending)", args: [[7, 6, 4, 3, 1]], expected: 0, inputDisplay: "prices=[7,6,4,3,1]" },
      { label: "Single Day", args: [[5]], expected: 0, inputDisplay: "prices=[5]" },
      { label: "Late Dip Best", args: [[2, 4, 1, 7]], expected: 6, inputDisplay: "prices=[2,4,1,7]", hidden: true },
      { label: "Flat Market", args: [[3, 3, 3, 3]], expected: 0, inputDisplay: "prices=[3,3,3,3]", hidden: true },
      { label: "Spike Early & Late", args: [[1, 9, 2, 10]], expected: 9, inputDisplay: "prices=[1,9,2,10]", hidden: true },
    ],
    mcq: {
      question: "Why does 'maxProfit([2, 4, 1])' return '2' instead of '4 - 1 = 3'?",
      options: [
        "Sell day must happen strictly AFTER buy day",
        "Profit arrays cannot contain negative numbers",
        "Sorting the prices changes optimal profit",
        "We can buy multiple shares on day 0",
      ],
      answer: "Sell day must happen strictly AFTER buy day",
      explanation: "Price 4 appears on day 1 before price 1 on day 2, so selling at 4 after buying at 1 is invalid.",
    },
  },
  {
    id: 3,
    slug: "maximum-subarray-kadane",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 2,
    title: "Maximum Subarray (Kadane's Algorithm)",
    trackTag: "CNAT Code #3 · Contiguous Subarray DP",
    difficulty: "Medium",
    pattern: "Kadane's Running Sum",
    companies: ["Microsoft", "LinkedIn", "Google"],
    acceptance: "51%",
    fnName: "maxSubArray",
    compareMode: "exact",
    statement:
      "Given an integer array nums (which may include negative values), find the non-empty contiguous subarray with the largest sum and return its sum.",
    examples: [
      {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] produces maximum sum 6.",
      },
      {
        input: "nums = [-5, -2, -9]",
        output: "-2",
        explanation: "Subarray must be non-empty! Single element [-2] beats -5 and -9.",
      },
    ],
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: [
      "Suppose you know the best subarray ending right before index i has sum currSum. Should you append nums[i] to it, or start a brand-new subarray at nums[i]?",
      "If currSum < 0, carrying negative baggage hurts nums[i]! Reset currSum = max(nums[i], currSum + nums[i]) and initialize best = nums[0] for all-negative arrays.",
    ],
    approaches: {
      brute: { name: "Prefix Sums / Nested Loops", time: "O(n^2)", space: "O(1)", summary: "Sum every [i..j] range keeping best max." },
      optimal: { name: "Kadane's O(n) Linear DP", time: "O(n)", space: "O(1)", summary: "Transition localMax[i] = max(nums[i], localMax[i-1] + nums[i])." },
      pitfall: "Initializing best = 0 instead of nums[0] returns wrong 0 when ALL numbers in nums are negative!",
    },
    dryRun: {
      title: "nums = [-2, 1, -3, 4, -1, 2, 1]",
      columns: ["Index", "x", "max(x, cur+x)", "best"],
      steps: [
        ["0", "-2", "-2 (init)", "-2"],
        ["1", "1", "max(1, -1) = 1", "1"],
        ["2", "-3", "max(-3, -2) = -2", "1"],
        ["3", "4", "max(4, 2) = 4", "4"],
        ["4", "-1", "max(-1, 3) = 3", "4"],
        ["5", "2", "max(2, 5) = 5", "5"],
        ["6", "1", "max(1, 6) = 6", "6"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  
}`,
      c: `int maxSubArray(int* nums, int n) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < n; i++) {
        // Kadane transition
    }
    return best;
}`,
      python: `def max_sub_array(nums: list[int]) -> int:
    cur = best = nums[0]
    return best`,
    },
    solution: {
      javascript: `function maxSubArray(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    if (cur > best) best = cur;
  }
  return best;
}`,
      c: `int maxSubArray(int* nums, int n) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < n; i++) {
        cur = (cur + nums[i] > nums[i]) ? cur + nums[i] : nums[i];
        if (cur > best) best = cur;
    }
    return best;
}`,
      python: `def max_sub_array(nums: list[int]) -> int:
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, inputDisplay: "nums=[-2,1,-3,4,-1,2,1,-5,4]" },
      { label: "All Negative", args: [[-5, -2, -9]], expected: -2, inputDisplay: "nums=[-5,-2,-9]" },
      { label: "Single Element", args: [[1]], expected: 1, inputDisplay: "nums=[1]" },
      { label: "Single Negative", args: [[-10]], expected: -10, inputDisplay: "nums=[-10]", hidden: true },
      { label: "Bridge Across Dip", args: [[5, -2, 6]], expected: 9, inputDisplay: "nums=[5,-2,6]", hidden: true },
      { label: "All Positive", args: [[1, 2, 3, 4]], expected: 10, inputDisplay: "nums=[1,2,3,4]", hidden: true },
    ],
    mcq: {
      question: "What happens if 'nums = [-8, -3, -6]' and your code initializes 'best = 0'?",
      options: [
        "Wrongly returns 0 instead of -3 because empty subarrays are forbidden",
        "Still returns -3 correctly",
        "Throws an array out-of-bounds error",
        "Runs in O(n^2) time instead of O(n)",
      ],
      answer: "Wrongly returns 0 instead of -3 because empty subarrays are forbidden",
      explanation: "Initializing cur = best = nums[0] handles all-negative inputs cleanly.",
    },
  },
  {
    id: 4,
    slug: "product-of-array-except-self",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 3,
    title: "Product of Array Except Self",
    trackTag: "CNAT Code #4 · Prefix & Suffix Products",
    difficulty: "Medium",
    pattern: "Prefix/Suffix Two-Pass",
    companies: ["Meta", "Amazon", "Asana"],
    acceptance: "66%",
    fnName: "productExceptSelf",
    compareMode: "exact",
    statement:
      "Given an integer array nums, return an array answer such that answer[i] equals the product of all elements of nums except nums[i]. Solve in O(n) time WITHOUT using the division operator (/).",
    examples: [
      { input: "nums = [1, 2, 3, 4]", output: "[24, 12, 8, 6]", explanation: "At index 1: left product (1) * right product (3*4) = 12." },
      { input: "nums = [-1, 1, 0, -3, 3]", output: "[0, 0, 9, 0, 0]", explanation: "Division would fail by / 0, whereas prefix * suffix handles zeros effortlessly!" },
    ],
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30", "Output fits in 32-bit signed integer."],
    hints: [
      "The product except nums[i] is simply (product of everything to LEFT of i) * (product of everything to RIGHT of i).",
      "Fill res[i] with running left products forward (0 -> n-1), then sweep backward (n-1 -> 0) multiplying by a running right product scalar!",
    ],
    approaches: {
      brute: { name: "Per-Index Scan", time: "O(n^2)", space: "O(1)", summary: "Multiply all j != i for each i." },
      optimal: { name: "Prefix + In-Place Suffix", time: "O(n)", space: "O(1) aux", summary: "Store prefix products in answer[], then multiply running suffix scalar backward." },
      pitfall: "Computing totalProduct / nums[i] crashes or misbehaves when nums contains zeros!",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 4]",
      columns: ["Pass", "i", "Prefix / Suffix Scalar", "res[i]"],
      steps: [
        ["Forward", "0..3", "pref = 1, 1, 2, 6", "res = [1, 1, 2, 6]"],
        ["Back i=3", "3", "suf = 1", "res[3] = 6*1 = 6; suf=4"],
        ["Back i=2", "2", "suf = 4", "res[2] = 2*4 = 8; suf=12"],
        ["Back i=1", "1", "suf = 12", "res[1] = 1*12 = 12; suf=24"],
        ["Back i=0", "0", "suf = 24", "res[0] = 1*24 = 24"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function productExceptSelf(nums) {
  
}`,
      c: `void productExceptSelf(int* nums, int n, int* out) {
    int pref = 1;
    for (int i = 0; i < n; i++) {
        out[i] = pref;
        pref *= nums[i];
    }
    // Add backward suffix pass
}`,
      python: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    return res`,
    },
    solution: {
      javascript: `function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let pref = 1;
  for (let i = 0; i < n; i++) {
    res[i] = pref;
    pref *= nums[i];
  }
  let suf = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suf;
    if (Object.is(res[i], -0)) res[i] = 0;
    suf *= nums[i];
  }
  return res;
}`,
      c: `void productExceptSelf(int* nums, int n, int* res) {
    int pref = 1;
    for (int i = 0; i < n; i++) {
        res[i] = pref;
        pref *= nums[i];
    }
    int suf = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suf;
        suf *= nums[i];
    }
}`,
      python: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    pref = 1
    for i in range(n):
        res[i] = pref
        pref *= nums[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suf
        suf *= nums[i]
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6], inputDisplay: "nums=[1,2,3,4]" },
      { label: "Single Zero", args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0], inputDisplay: "nums=[-1,1,0,-3,3]" },
      { label: "Two Zeros", args: [[0, 2, 0]], expected: [0, 0, 0], inputDisplay: "nums=[0,2,0]" },
      { label: "Two Elements", args: [[5, 9]], expected: [9, 5], inputDisplay: "nums=[5,9]", hidden: true },
      { label: "Negatives", args: [[-2, -3, 4]], expected: [-12, -8, 6], inputDisplay: "nums=[-2,-3,4]", hidden: true },
      { label: "All Ones", args: [[1, 1, 1, 1]], expected: [1, 1, 1, 1], inputDisplay: "nums=[1,1,1,1]", hidden: true },
    ],
    mcq: {
      question: "What happens in JavaScript if you multiply '-3 * 0' without normalizing '-0'?",
      options: [
        "JavaScript can produce IEEE -0, which fails Object.is(0, -0) unless converted cleanly",
        "JavaScript throws ArithmeticException",
        "It always returns 0 identically to +0 under Object.is",
        "It overflows into Infinity",
      ],
      answer: "JavaScript can produce IEEE -0, which fails Object.is(0, -0) unless converted cleanly",
      explanation: "Strict deep equality checks Object.is(0, -0) === false, so 'res[i] === 0 ? 0 : res[i]' avoids '-0' edge mismatches!",
    },
  },
  {
    id: 5,
    slug: "subarray-sum-equals-k",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 4,
    title: "Subarray Sum Equals K",
    trackTag: "CNAT Code #5 · Prefix Sum Frequency Map",
    difficulty: "Medium",
    pattern: "Prefix Sum + HashMap",
    companies: ["Meta", "Google", "Oracle"],
    acceptance: "44%",
    fnName: "subarraySum",
    compareMode: "exact",
    statement:
      "Given an integer array nums (including negative values and zeros) and an integer k, return the total number of contiguous subarrays whose sum equals k.",
    examples: [
      { input: "nums = [1, 1, 1], k = 2", output: "2", explanation: "Subarrays [0..1] and [1..2] each sum to 2." },
      { input: "nums = [1, 2, 3], k = 3", output: "2", explanation: "[1, 2] and [3] sum to 3." },
      { input: "nums = [3, 4, -7, 1, 3], k = 4", output: "3", explanation: "Negative elements prevent using two-pointer shrinking windows!" },
    ],
    constraints: ["1 <= nums.length <= 2 * 10^4", "-1000 <= nums[i] <= 1000", "-10^7 <= k <= 10^7"],
    hints: [
      "Sum(i..j) = prefix[j] - prefix[i - 1]. For Sum(i..j) == k, we need prior prefix[i - 1] == prefix[j] - k.",
      "Seed freqMap with { 0: 1 } BEFORE starting the loop so subarrays starting from index 0 are counted accurately!",
    ],
    approaches: {
      brute: { name: "Nested Subarray Sums", time: "O(n^2)", space: "O(1)", summary: "Accumulate sum starting at each index i." },
      optimal: { name: "Prefix Sum Frequency Map", time: "O(n)", space: "O(n)", summary: "Add freqMap.get(pref - k) before recording pref into freqMap." },
      pitfall: "Forgetting base '{ 0: 1 }' in the frequency map misses every subarray starting at index 0!",
    },
    dryRun: {
      title: "nums = [1, 2, 3], k = 3",
      columns: ["i", "nums[i]", "pref", "pref - 3", "Matches Added", "Map After"],
      steps: [
        ["init", "-", "0", "-", "0", "{ 0: 1 }"],
        ["0", "1", "1", "-2", "+0", "{ 0:1, 1:1 }"],
        ["1", "2", "3", "0", "+1 ([1,2])", "{ 0:1, 1:1, 3:1 }"],
        ["2", "3", "6", "3", "+1 ([3])", "{ 0:1, 1:1, 3:1, 6:1 }"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarraySum(nums, k) {
  
}`,
      c: `// Hash prefix sums in C for O(n) vs nested prefix O(n^2)
int subarraySum(int* nums, int n, int k) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        int s = 0;
        for (int j = i; j < n; j++) {
            s += nums[j];
            if (s == k) count++;
        }
    }
    return count;
}`,
      python: `def subarray_sum(nums: list[int], k: int) -> int:
    freq = {0: 1}
    return 0`,
    },
    solution: {
      javascript: `function subarraySum(nums, k) {
  const freq = new Map();
  freq.set(0, 1);
  let pref = 0;
  let count = 0;
  for (const x of nums) {
    pref += x;
    count += freq.get(pref - k) || 0;
    freq.set(pref, (freq.get(pref) || 0) + 1);
  }
  return count;
}`,
      c: `#include <stdlib.h>
int subarraySum(int* nums, int n, int k) {
    int cap = n * 4 + 17;
    int* keys = (int*)malloc(cap * sizeof(int));
    int* vals = (int*)calloc(cap, sizeof(int));
    char* used = (char*)calloc(cap, 1);
    int pref = 0, ans = 0;
    unsigned h0 = 0; used[h0] = 1; keys[h0] = 0; vals[h0] = 1;
    for (int i = 0; i < n; i++) {
        pref += nums[i];
        int need = pref - k;
        unsigned h = ((unsigned)need * 2654435761u) % cap;
        while (used[h]) {
            if (keys[h] == need) { ans += vals[h]; break; }
            h = (h + 1) % cap;
        }
        unsigned hi = ((unsigned)pref * 2654435761u) % cap;
        while (used[hi] && keys[hi] != pref) hi = (hi + 1) % cap;
        used[hi] = 1; keys[hi] = pref; vals[hi] += 1;
    }
    free(keys); free(vals); free(used);
    return ans;
}`,
      python: `def subarray_sum(nums: list[int], k: int) -> int:
    freq = {0: 1}
    pref = 0
    count = 0
    for x in nums:
        pref += x
        count += freq.get(pref - k, 0)
        freq[pref] = freq.get(pref, 0) + 1
    return count`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 1], 2], expected: 2, inputDisplay: "nums=[1,1,1], k=2" },
      { label: "Sample 2", args: [[1, 2, 3], 3], expected: 2, inputDisplay: "nums=[1,2,3], k=3" },
      { label: "Zero Subarrays", args: [[0, 0, 0], 0], expected: 6, inputDisplay: "nums=[0,0,0], k=0" },
      { label: "Negative Elements", args: [[1, -1, 0], 0], expected: 3, inputDisplay: "nums=[1,-1,0], k=0", hidden: true },
      { label: "No Match", args: [[1, 2, 3], 10], expected: 0, inputDisplay: "nums=[1,2,3], k=10", hidden: true },
      { label: "Negative Target", args: [[-1, -1, 1], -1], expected: 3, inputDisplay: "nums=[-1,-1,1], k=-1", hidden: true },
    ],
    mcq: {
      question: "Why can't a simple Sliding Window replace Prefix Sum + Hash Map on Subarray Sum Equals K?",
      options: [
        "Negative values make window sum non-monotonic when shrinking left or expanding right",
        "Sliding Window uses O(n^2) memory",
        "Prefix Sum only works for sorted arrays",
        "Hash Maps cannot handle duplicate subarray sums",
      ],
      answer: "Negative values make window sum non-monotonic when shrinking left or expanding right",
      explanation: "With negative integers, expanding right can decrease sum and shrinking left can increase sum, breaking monotonic window invariants.",
    },
  },

  // =========================================================================
  // MODULE 2: Two Pointers, Sliding Window & Binary Search (011_002)
  // =========================================================================
  {
    id: 6,
    slug: "container-with-most-water",
    moduleSlug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    topicIndex: 0,
    title: "Container With Most Water",
    trackTag: "CNAT Code #6 · Two Pointers",
    difficulty: "Medium",
    pattern: "Opposite Ends Two Pointers",
    companies: ["Amazon", "Google", "Adobe"],
    acceptance: "56%",
    fnName: "maxArea",
    compareMode: "exact",
    statement:
      "Given integer array height of length n representing vertical lines at indices 0..n-1, pick two lines i and j forming a container with the x-axis holding the maximum water area = (j - i) * min(height[i], height[j]).",
    examples: [
      { input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]", output: "49", explanation: "Lines at i=1 (h=8) and j=8 (h=7) yield width 7 * min(8,7) = 49." },
      { input: "height = [1, 1]", output: "1", explanation: "Width 1 * min(1, 1) = 1." },
    ],
    constraints: ["2 <= height.length <= 10^5", "0 <= height[i] <= 10^4"],
    hints: [
      "Start with maximum width (L = 0, R = n - 1). As pointers move inward, width strictly decreases.",
      "To improve area while width shrinks, we MUST hope for a taller limiting wall. Always move whichever pointer points to the SHORTER height!",
    ],
    approaches: {
      brute: { name: "All Pair Containers", time: "O(n^2)", space: "O(1)", summary: "Evaluate every (i, j) area." },
      optimal: { name: "Greedy Two-Pointer Squeeze", time: "O(n)", space: "O(1)", summary: "Move the shorter wall inward since keeping it can never yield a bigger area with narrower width." },
      pitfall: "Moving the taller pointer instead of the shorter pointer misses optimal pairs because the shorter wall caps water level.",
    },
    dryRun: {
      title: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
      columns: ["L", "R", "min(h[L], h[R])", "Area", "Step"],
      steps: [
        ["0 (1)", "8 (7)", "1", "8*1 = 8", "Move shorter L++"],
        ["1 (8)", "8 (7)", "7", "7*7 = 49", "best=49, Move R--"],
        ["1 (8)", "7 (3)", "3", "6*3 = 18", "Move R--"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  
}`,
      c: `int maxArea(int* height, int n) {
    int l = 0, r = n - 1, best = 0;
    return best;
}`,
      python: `def max_area(height: list[int]) -> int:
    l, r, best = 0, len(height) - 1, 0
    return best`,
    },
    solution: {
      javascript: `function maxArea(height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    const h = Math.min(height[l], height[r]);
    best = Math.max(best, (r - l) * h);
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}`,
      c: `int maxArea(int* height, int n) {
    int l = 0, r = n - 1, best = 0;
    while (l < r) {
        int h = height[l] < height[r] ? height[l] : height[r];
        int area = (r - l) * h;
        if (area > best) best = area;
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}`,
      python: `def max_area(height: list[int]) -> int:
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, inputDisplay: "height=[1,8,6,2,5,4,8,3,7]" },
      { label: "Sample 2", args: [[1, 1]], expected: 1, inputDisplay: "height=[1,1]" },
      { label: "Wide vs Tall", args: [[1, 2, 1]], expected: 2, inputDisplay: "height=[1,2,1]" },
      { label: "Equal Tall Pair", args: [[4, 3, 2, 1, 4]], expected: 16, inputDisplay: "height=[4,3,2,1,4]", hidden: true },
      { label: "Center Peaks", args: [[1, 2, 100, 100, 2, 1]], expected: 100, inputDisplay: "height=[1,2,100,100,2,1]", hidden: true },
      { label: "Zero Wall", args: [[0, 5, 0, 5]], expected: 10, inputDisplay: "height=[0,5,0,5]", hidden: true },
    ],
    mcq: {
      question: "Why is it mathematically safe to discard the shorter wall pointer L ('height[L] < height[R]')?",
      options: [
        "No pair (L, k) with k < R can beat width (R - L) * height[L], because height[L] still caps the water level",
        "Because taller walls always appear on the right half",
        "Because L must always stay odd",
        "Because R already maximizes area",
      ],
      answer: "No pair (L, k) with k < R can beat width (R - L) * height[L], because height[L] still caps the water level",
      explanation: "With smaller width (k - L < R - L) and min(height[L], height[k]) <= height[L], every pair pairing L with an interior wall k < R yields strictly smaller area.",
    },
  },
  {
    id: 7,
    slug: "three-sum",
    moduleSlug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    topicIndex: 1,
    title: "3Sum",
    trackTag: "CNAT Code #7 · Sort + Two Pointers",
    difficulty: "Medium",
    pattern: "Sorted Pivot + Two Pointers",
    companies: ["Meta", "Amazon", "Bloomberg"],
    acceptance: "35%",
    fnName: "threeSum",
    compareMode: "unordered-nested",
    statement:
      "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i, j, k are distinct indices and nums[i] + nums[j] + nums[k] == 0. The solution set must not contain duplicate triplets.",
    examples: [
      { input: "nums = [-1, 0, 1, 2, -1, -4]", output: "[[-1, -1, 2], [-1, 0, 1]]", explanation: "Sorted: [-4, -1, -1, 0, 1, 2]. Duplicates skipped across pivot i and l/r." },
      { input: "nums = [0, 1, 1]", output: "[]", explanation: "No triplet sums to 0." },
    ],
    constraints: ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
    hints: [
      "Sort nums ascending in O(n log n). If nums[i] > 0, no further positive triplets can sum to 0 — break early!",
      "Skip duplicate pivots ('if (i > 0 && nums[i] === nums[i-1]) continue'), then run two pointers l = i+1, r = n-1 skipping duplicate l values when sum === 0.",
    ],
    approaches: {
      brute: { name: "3 Nested Loops + Set", time: "O(n^3)", space: "O(k)", summary: "Try every (i,j,k) and deduplicate triplets." },
      optimal: { name: "Sort + Two Pointers", time: "O(n^2)", space: "O(1) aux", summary: "Fix pivot i and solve sorted 2Sum with duplicate skipping." },
      pitfall: "In JavaScript, 'nums.sort()' WITHOUT '(a, b) => a - b' sorts numbers lexicographically as strings ('[-1, -4]' wrong order)!",
    },
    dryRun: {
      title: "Sorted nums = [-4, -1, -1, 0, 1, 2]",
      columns: ["Pivot i", "l", "r", "Sum", "Result"],
      steps: [
        ["-4", "-1", "2", "-3 < 0", "Move l++ until l >= r -> none"],
        ["-1 (i=1)", "-1 (l=2)", "2 (r=5)", "0", "Record [-1,-1,2], move l++, r--"],
        ["-1 (i=1)", "0 (l=3)", "1 (r=4)", "0", "Record [-1,0,1], done"],
        ["-1 (i=2)", "-", "-", "Duplicate pivot!", "Skip i=2 cleanly"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums) {
  
}`,
      c: `// Remember: C qsort comparator should avoid int overflow: return (a > b) - (a < b);
#include <stdlib.h>
int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}`,
      python: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    return res`,
    },
    solution: {
      javascript: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) l++;
        while (l < r && nums[r] === nums[r + 1]) r--;
      }
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
// Sort nums with qsort(nums, n, sizeof(int), cmpInt), fix i, sweep l = i+1, r = n-1 skipping duplicates.`,
      python: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    n = len(nums)
    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
                while l < r and nums[r] == nums[r + 1]: r -= 1
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]], inputDisplay: "nums=[-1,0,1,2,-1,-4]" },
      { label: "Sample 2", args: [[0, 1, 1]], expected: [], inputDisplay: "nums=[0,1,1]" },
      { label: "All Zeros", args: [[0, 0, 0, 0]], expected: [[0, 0, 0]], inputDisplay: "nums=[0,0,0,0]" },
      { label: "All Positive", args: [[1, 2, 3, 4]], expected: [], inputDisplay: "nums=[1,2,3,4]", hidden: true },
      { label: "Multiple Dupes", args: [[-2, 0, 0, 2, 2]], expected: [[-2, 0, 2]], inputDisplay: "nums=[-2,0,0,2,2]", hidden: true },
      { label: "Two Pairs Share Pivot", args: [[-2, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1]], inputDisplay: "nums=[-2,0,1,1,2]", hidden: true },
    ],
    mcq: {
      question: "What common JS bug breaks numeric sorting on '[-10, -2, 3]' if you write 'nums.sort()' with no comparator?",
      options: [
        "JavaScript sorts strings lexicographically, placing -10 before -2 (-1 < -2 alphabetically) vs numeric order!",
        "nums.sort() reverses the array",
        "nums.sort() returns a new array without modifying nums",
        "nums.sort() runs in O(n^2) worst case always",
      ],
      answer: "JavaScript sorts strings lexicographically, placing -10 before -2 (-1 < -2 alphabetically) vs numeric order!",
      explanation: "Wait: '-10' has ''1' < '2'' alphabetically ('true' for '-10, -2'? No! Numerically -10 < -2, whereas ''10' > '2'' fails on '[-2, -10]' -> '['-10', '-2']' vs '[2, 10]' -> '[10, 2]'!). Always pass '(a, b) => a - b'.",
    },
  },
  {
    id: 8,
    slug: "longest-substring-without-repeating-characters",
    moduleSlug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    topicIndex: 2,
    title: "Longest Substring Without Repeating Characters",
    trackTag: "CNAT Code #8 · Variable Sliding Window",
    difficulty: "Medium",
    pattern: "Sliding Window + Last Index Map",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "35%",
    fnName: "lengthOfLongestSubstring",
    compareMode: "exact",
    statement: "Given a string s, find the length of the longest contiguous substring without duplicate characters.",
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'Longest unique window is "abc" of length 3.' },
      { input: 's = "pwwkew"', output: "3", explanation: '"wke" is contiguous (length 3); "pwke" is a non-contiguous subsequence.' },
    ],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols, and spaces."],
    hints: [
      "Keep two pointers [left..right]. When s[right] was seen before at prevIdx, jump left forward past it!",
      "Crucial invariant: left must NEVER move backward! Set 'left = Math.max(left, lastSeen.get(ch) + 1)'.",
    ],
    approaches: {
      brute: { name: "Check All Substrings", time: "O(n^3)", space: "O(k)", summary: "Inspect uniqueness of every [i..j]." },
      optimal: { name: "Sliding Window Jump", time: "O(n)", space: "O(min(n, alphabet))", summary: "Track last seen index per character; jump left forward on repeat." },
      pitfall: 'Writing left = lastSeen + 1 without Math.max(left, ...) moves left BACKWARD inside strings like "abba"!',
    },
    dryRun: {
      title: 's = "abba"',
      columns: ["R", "ch", "lastSeen[ch]", "left = max(L, seen+1)", "Window", "best"],
      steps: [
        ["0", "a", "-", "0", '"a"', "1"],
        ["1", "b", "-", "0", '"ab"', "2"],
        ["2", "b", "1", "max(0, 2) = 2", '"b"', "2"],
        ["3", "a", "0", "max(2, 1) = 2 (no backslide!)", '"ba"', "2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  
}`,
      c: `#include <string.h>
int lengthOfLongestSubstring(char* s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1;
    int left = 0, best = 0;
    return best;
}`,
      python: `def length_of_longest_substring(s: str) -> int:
    last = {}
    left = best = 0
    return best`,
    },
    solution: {
      javascript: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (last.has(ch) && last.get(ch) >= left) {
      left = last.get(ch) + 1;
    }
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
      c: `#include <string.h>
int lengthOfLongestSubstring(char* s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1;
    int left = 0, best = 0;
    for (int r = 0; s[r] != '\\0'; r++) {
        unsigned char ch = (unsigned char)s[r];
        if (last[ch] >= left) left = last[ch] + 1;
        last[ch] = r;
        int win = r - left + 1;
        if (win > best) best = win;
    }
    return best;
}`,
      python: `def length_of_longest_substring(s: str) -> int:
    last = {}
    left = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = r
        best = max(best, r - left + 1)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: ["abcabcbb"], expected: 3, inputDisplay: 's="abcabcbb"' },
      { label: "All Same", args: ["bbbbb"], expected: 1, inputDisplay: 's="bbbbb"' },
      { label: "ABBA Backslide Trap", args: ["abba"], expected: 2, inputDisplay: 's="abba"' },
      { label: "Empty String", args: [""], expected: 0, inputDisplay: 's=""', hidden: true },
      { label: "Sample PWWKEW", args: ["pwwkew"], expected: 3, inputDisplay: 's="pwwkew"', hidden: true },
      { label: "Unique String", args: ["dvdf"], expected: 3, inputDisplay: 's="dvdf"', hidden: true },
    ],
    mcq: {
      question: 'Why does `"abba"` fail if you write `left = lastSeen[ch] + 1` unconditionally without checking `>= left`?',
      options: [
        "At index 3 ('a'), lastSeen['a'] is 0, which resets left back to 1 and includes the duplicate 'bb' inside the window!",
        "Because 'b' overwrites 'a' in the hash map",
        "Because strings in JS are 1-indexed",
        "Because Map keys must be integers",
      ],
      answer: "At index 3 ('a'), lastSeen['a'] is 0, which resets left back to 1 and includes the duplicate 'bb' inside the window!",
      explanation: "At r=3, left is already 2. Since lastSeen['a']=0 < left, that 'a' lies OUTSIDE the active window and must be ignored.",
    },
  },
  {
    id: 9,
    slug: "search-in-rotated-sorted-array",
    moduleSlug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    topicIndex: 3,
    title: "Search in Rotated Sorted Array",
    trackTag: "CNAT Code #9 · Modified Binary Search",
    difficulty: "Medium",
    pattern: "Half-Sorted Binary Search",
    companies: ["Meta", "LinkedIn", "Microsoft"],
    acceptance: "41%",
    fnName: "searchRotated",
    compareMode: "exact",
    statement:
      "An array nums sorted in ascending order with DISTINCT values was rotated at some unknown pivot index k. Given nums and target, return target's index or -1 if absent, strictly in O(log n) runtime.",
    examples: [
      { input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", output: "4", explanation: "0 sits at index 4." },
      { input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3", output: "-1", explanation: "3 is absent." },
    ],
    constraints: ["1 <= nums.length <= 5000", "All values in nums are UNIQUE."],
    hints: [
      "Whenever you split a rotated sorted array at mid, AT LEAST ONE half ([lo..mid] or [mid..hi]) is guaranteed completely sorted!",
      "If nums[lo] <= nums[mid], left half is sorted: check if target falls in [nums[lo], nums[mid]). Otherwise right half is sorted!",
    ],
    approaches: {
      brute: { name: "Linear Search", time: "O(n)", space: "O(1)", summary: "Fails O(log n) interview requirement." },
      optimal: { name: "Single-Pass Rotated Binary Search", time: "O(log n)", space: "O(1)", summary: "Identify the sorted half at every step and check whether target belongs inside it." },
      pitfall: "Using '<' instead of '<=' in 'nums[lo] <= nums[mid]' breaks 2-element arrays like '[3, 1]' where 'lo === mid'!",
    },
    dryRun: {
      title: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
      columns: ["lo", "hi", "mid", "nums[mid]", "Sorted Half Check", "Next Search"],
      steps: [
        ["0", "6", "3", "7", "Left [4..7] sorted; 0 not in [4, 7)", "lo = mid + 1 = 4"],
        ["4", "6", "5", "1", "Left [0..1] sorted; 0 in [0, 1)", "hi = mid - 1 = 4"],
        ["4", "4", "4", "0", "nums[mid] === 0!", "Return 4"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function searchRotated(nums, target) {
  
}`,
      c: `int searchRotated(int* nums, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        // Decide sorted half
    }
    return -1;
}`,
      python: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    return -1`,
    },
    solution: {
      javascript: `function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
      c: `int searchRotated(int* nums, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
      python: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
    },
    testCases: [
      { label: "Sample 1", args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4, inputDisplay: "nums=[4,5,6,7,0,1,2], target=0" },
      { label: "Absent Target", args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1, inputDisplay: "nums=[4,5,6,7,0,1,2], target=3" },
      { label: "Two Elements [3,1] -> 1", args: [[3, 1], 1], expected: 1, inputDisplay: "nums=[3,1], target=1" },
      { label: "Single Missing", args: [[1], 0], expected: -1, inputDisplay: "nums=[1], target=0", hidden: true },
      { label: "Unrotated", args: [[1, 3, 5, 7, 9], 7], expected: 3, inputDisplay: "nums=[1,3,5,7,9], target=7", hidden: true },
      { label: "Rotated Wrap", args: [[5, 1, 3], 5], expected: 0, inputDisplay: "nums=[5,1,3], target=5", hidden: true },
    ],
    mcq: {
      question: "Why MUST the left-sorted condition be 'nums[lo] <= nums[mid]' instead of strictly '<'?",
      options: [
        "When only 2 elements remain (e.g., [3, 1], target = 1), mid === lo, so nums[lo] == nums[mid] must trigger the left-sorted branch to step right cleanly",
        "Because duplicate numbers are allowed",
        "To avoid integer overflow in lo + hi",
        "Because right half is always unsorted",
      ],
      answer: "When only 2 elements remain (e.g., [3, 1], target = 1), mid === lo, so nums[lo] == nums[mid] must trigger the left-sorted branch to step right cleanly",
      explanation: "With [3, 1], lo=0, hi=1 -> mid=0 -> nums[lo] === nums[mid]. Strict '<' would wrongly treat [mid..hi] = [3, 1] as sorted!",
    },
  },
  {
    id: 10,
    slug: "trapping-rain-water",
    moduleSlug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    topicIndex: 4,
    title: "Trapping Rain Water",
    trackTag: "CNAT Code #10 · Hard Two Pointers",
    difficulty: "Hard",
    pattern: "Two-Pointer Running Max Boundary",
    companies: ["Google", "Goldman Sachs", "Amazon"],
    acceptance: "62%",
    fnName: "trapWater",
    compareMode: "exact",
    statement:
      "Given n non-negative integers representing an elevation map where each bar has width 1, compute how much total rain water can be trapped after raining.",
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "Total trapped units above bar heights across valleys equal 6." },
      { input: "height = [4, 2, 0, 3, 2, 5]", output: "9", explanation: "Between 4 and 5: trapped = (4-2)+(4-0)+(4-3)+(4-2) = 2+4+1+2 = 9." },
    ],
    constraints: ["1 <= height.length <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    hints: [
      "Water above index i equals 'min(maxLeft(i), maxRight(i)) - height[i]'. Precomputing prefix/suffix max arrays takes O(n) space.",
      "For O(1) space: keep L = 0, R = n - 1, lMax, rMax. Whenever height[L] < height[R], the smaller side's lMax strictly bounds water at L regardless of higher peaks inside!",
    ],
    approaches: {
      brute: { name: "Left/Right Scan Per Bar", time: "O(n^2)", space: "O(1)", summary: "Find maxLeft & maxRight for each bar." },
      optimal: { name: "Two Pointers O(1) Space", time: "O(n)", space: "O(1)", summary: "Advance whichever side has smaller bar height, trapping water against its known bounding wall." },
      pitfall: "Computing total width * min wall forgets that interior elevated bars displace water.",
    },
    dryRun: {
      title: "height = [4, 2, 0, 3, 2, 5]",
      columns: ["L", "R", "lMax", "rMax", "Trapped Added", "Total"],
      steps: [
        ["0 (4)", "5 (5)", "4", "5", "h[L]<h[R] -> lMax=4, +0, L++", "0"],
        ["1 (2)", "5 (5)", "4", "5", "+ (4 - 2) = 2, L++", "2"],
        ["2 (0)", "5 (5)", "4", "5", "+ (4 - 0) = 4, L++", "6"],
        ["3 (3)", "5 (5)", "4", "5", "+ (4 - 3) = 1, L++", "7"],
        ["4 (2)", "5 (5)", "4", "5", "+ (4 - 2) = 2, L++", "9"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function trapWater(height) {
  
}`,
      c: `int trapWater(int* height, int n) {
    int l = 0, r = n - 1, lMax = 0, rMax = 0, water = 0;
    return water;
}`,
      python: `def trap_water(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    l_max = r_max = water = 0
    return water`,
    },
    solution: {
      javascript: `function trapWater(height) {
  let l = 0, r = height.length - 1;
  let lMax = 0, rMax = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      lMax = Math.max(lMax, height[l]);
      water += lMax - height[l];
      l++;
    } else {
      rMax = Math.max(rMax, height[r]);
      water += rMax - height[r];
      r--;
    }
  }
  return water;
}`,
      c: `int trapWater(int* height, int n) {
    int l = 0, r = n - 1, lMax = 0, rMax = 0, water = 0;
    while (l < r) {
        if (height[l] < height[r]) {
            if (height[l] > lMax) lMax = height[l];
            water += lMax - height[l++];
        } else {
            if (height[r] > rMax) rMax = height[r];
            water += rMax - height[r--];
        }
    }
    return water;
}`,
      python: `def trap_water(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    l_max = r_max = water = 0
    while l < r:
        if height[l] < height[r]:
            l_max = max(l_max, height[l])
            water += l_max - height[l]
            l += 1
        else:
            r_max = max(r_max, height[r])
            water += r_max - height[r]
            r -= 1
    return water`,
    },
    testCases: [
      { label: "Sample 1", args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6, inputDisplay: "height=[0,1,0,2,1,0,1,3,2,1,2,1]" },
      { label: "Sample 2", args: [[4, 2, 0, 3, 2, 5]], expected: 9, inputDisplay: "height=[4,2,0,3,2,5]" },
      { label: "Pyramid (Zero Water)", args: [[1, 2, 3, 2, 1]], expected: 0, inputDisplay: "height=[1,2,3,2,1]" },
      { label: "Flat", args: [[3, 3, 3]], expected: 0, inputDisplay: "height=[3,3,3]", hidden: true },
      { label: "Two Bars", args: [[5, 2]], expected: 0, inputDisplay: "height=[5,2]", hidden: true },
      { label: "Bowl", args: [[5, 0, 0, 5]], expected: 10, inputDisplay: "height=[5,0,0,5]", hidden: true },
    ],
    mcq: {
      question: "When 'height[L] < height[R]' in the two-pointer algorithm, why don't we need to know the maximum bar height strictly inside '(L..R)'?",
      options: [
        "Since height[R] already exceeds lMax seen on the left (guaranteed because we moved the smaller pointer), min(lMax, maxRight) is strictly lMax!",
        "Because height inside (L..R) is always 0",
        "Because rMax equals 0 initially",
        "Because water flows off the left edge",
      ],
      answer: "Since height[R] already exceeds lMax seen on the left (guaranteed because we moved the smaller pointer), min(lMax, maxRight) is strictly lMax!",
      explanation: "Because we always advance whichever side has the smaller bar, at least one wall on the right (height[R]) is taller than lMax, locking the bottleneck at lMax!",
    },
  },
];
