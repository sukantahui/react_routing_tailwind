// CnatCode Extra Problem Bank — Module 1 Batch 3 (Problems #46–#55, topicIndex 25..34)
export const PROBLEMS_MOD1_BATCH3 = [
  {
    id: 46,
    slug: "find-duplicate-floyd-cycle",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 25,
    title: "Find Duplicate Number (Floyd Cycle O(1) Space)",
    trackTag: "CNAT Code #46 · Tortoise & Hare Index Graph",
    difficulty: "Medium",
    pattern: "Floyd Cycle Entrance Detection",
    companies: ["Amazon", "Google", "Microsoft"],
    acceptance: "62%",
    fnName: "findDuplicateCycle",
    compareMode: "exact",
    statement:
      "Given an array nums of n + 1 integers where EVERY integer lies inside [1, n] (meaning at least ONE repeated integer exists!), find the duplicate integer WITHOUT modifying nums and using ONLY O(1) extra space!",
    examples: [
      { input: "nums = [1, 3, 4, 2, 2]", output: "2", explanation: "Repeated value is 2 (could repeat 2+ times!)." },
      { input: "nums = [3, 1, 3, 4, 2]", output: "3", explanation: "3 repeats while array stays unmodified." },
    ],
    constraints: ["1 <= n <= 10^5", "nums.length == n + 1", "Only ONE integer repeats (possibly 2, 3, or more times!)."],
    hints: [
      "Note: XOR fails when the duplicate repeats an EVEN/FOUR times (like '[2, 2, 2, 2, 2]'), AND sign-negation modifies nums!",
      "Treat index i -> nums[i] as a directed linked pointer ('i.next = nums[i]')! Index 0 has no incoming pointer ('values are >= 1'), so a duplicate value means two nodes point into the SAME cycle entry — solve cleanly with Floyd's Tortoise & Hare!",
    ],
    approaches: {
      brute: { name: "Hash Set / Sorting", time: "O(n) / O(n log n)", space: "O(n) / mutates", summary: "Violates read-only array & O(1) space rules." },
      optimal: { name: "Floyd's Slow/Fast Index Pointers", time: "O(n)", space: "O(1)", summary: "Phase 1 finds intersection inside cycle; Phase 2 resets slow = 0 and meets at duplicate entrance." },
      pitfall: "Subtracting sum 'n*(n+1)/2' fails when the duplicate repeats 3+ times replacing other numbers ('[2, 2, 2, 2]')!",
    },
    dryRun: {
      title: "nums = [1, 3, 4, 2, 2]",
      columns: ["Phase", "slow = nums[slow]", "fast", "State"],
      steps: [
        ["Init", "0", "0", "0 -> 1 -> 3 -> 2 -> 4 -> 2 (cycle 2<->4!)"],
        ["Phase 1", "slow=1->3->2->4", "fast=3->4->4 (2x speed)", "Meet inside cycle at 4 (or 2)!"],
        ["Phase 2", "slow2 = 0 -> 1 -> 3 -> 2", "slow = 4 -> 2 (from meeting 2->4->2...)", "Both land on cycle entrance = 2!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function findDuplicateCycle(nums) {
  
}`,
      c: `int findDuplicateCycle(int* nums, int nPlus1) {
    int slow = nums[0], fast = nums[nums[0]];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    slow = 0;
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
      python: `def find_duplicate_cycle(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[nums[0]]
    return slow`,
    },
    solution: {
      javascript: `function findDuplicateCycle(nums) {
  let slow = nums[0];
  let fast = nums[nums[0]];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[nums[fast]];
  }
  let ptr = 0;
  while (ptr !== slow) {
    ptr = nums[ptr];
    slow = nums[slow];
  }
  return ptr;
}`,
      c: `int findDuplicateCycle(int* nums, int nPlus1) {
    int slow = nums[0], fast = nums[nums[0]];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    int ptr = 0;
    while (ptr != slow) {
        ptr = nums[ptr];
        slow = nums[slow];
    }
    return ptr;
}`,
      python: `def find_duplicate_cycle(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[nums[0]]
    while slow != fast:
        slow = nums[slow]
        fast = nums[nums[fast]]
    ptr = 0
    while ptr != slow:
        ptr = nums[ptr]
        slow = nums[slow]
    return ptr`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3, 4, 2, 2]], expected: 2, inputDisplay: "[1,3,4,2,2]" },
      { label: "Sample 2", args: [[3, 1, 3, 4, 2]], expected: 3, inputDisplay: "[3,1,3,4,2]" },
      { label: "Repeated 4 Times", args: [[2, 2, 2, 2, 2]], expected: 2, inputDisplay: "[2,2,2,2,2]" },
      { label: "Minimal [1, 1]", args: [[1, 1]], expected: 1, inputDisplay: "[1,1]", hidden: true },
      { label: "Duplicate At Ends", args: [[4, 1, 2, 3, 4]], expected: 4, inputDisplay: "[4,1,2,3,4]", hidden: true },
      { label: "Triple Inside 1..3", args: [[1, 2, 2, 2]], expected: 2, inputDisplay: "[1,2,2,2]", hidden: true },
    ],
    mcq: {
      question: "Why do 'ptr' (starting from index 0) and 'slow' (from cycle intersection) meet EXACTLY at the duplicate value in Phase 2?",
      options: [
        "Distance from index 0 to cycle start equals a whole multiple of cycle length minus meeting offset ('L1 = k*C - offset'), so advancing 1-by-1 reaches the shared cycle entry simultaneously!",
        "Because 0 is always inside the cycle",
        "Because duplicate value is always nums[n]",
        "Because slow moves faster than ptr",
      ],
      answer: "Distance from index 0 to cycle start equals a whole multiple of cycle length minus meeting offset ('L1 = k*C - offset'), so advancing 1-by-1 reaches the shared cycle entry simultaneously!",
      explanation: "Also values are strictly 1..n, so index 0 ALWAYS sits outside every cycle ('guaranteed non-zero starting tail L1 >= 1!').",
    },
  },
  {
    id: 47,
    slug: "subarray-sums-divisible-by-k",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 26,
    title: "Subarray Sums Divisible by K",
    trackTag: "CNAT Code #47 · Positive Modulo Prefix Map",
    difficulty: "Medium",
    pattern: "Prefix Remainder Congruence",
    companies: ["Facebook", "Amazon", "Twilio"],
    acceptance: "55%",
    fnName: "subarraysDivByK",
    compareMode: "exact",
    statement:
      "Given an integer array nums (including negatives!) and an integer k, return the count of non-empty contiguous subarrays whose sum is divisible by k.",
    examples: [
      { input: "nums = [4, 5, 0, -2, -3, 1], k = 5", output: "7", explanation: "[4,5,0,-2,-3,1], [5], [5,0], [5,0,-2,-3], [0], [0,-2,-3], [-2,-3]." },
      { input: "nums = [5], k = 9", output: "0", explanation: "5 % 9 != 0." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "2 <= k <= 10^4", "-10^4 <= nums[i] <= 10^4"],
    hints: [
      "Sum(i..j) is divisible by k iff 'prefix[j] % k == prefix[i - 1] % k' (same remainder mod k!).",
      "CRITICAL NEGATIVE TRAP: in JS/C/Java, '-2 % 5 == -2' (negative!), whereas '(-2 + 5) % 5 == +3'! Always normalize remainder via 'rem = ((pref % k) + k) % k'!",
    ],
    approaches: {
      brute: { name: "Nested Modulo Check", time: "O(n^2)", space: "O(1)", summary: "Checks every subarray sum % k == 0." },
      optimal: { name: "Remainder Frequency Array[k]", time: "O(n)", space: "O(k)", summary: "Array of size k initialized with remCount[0] = 1 counts matching remainders cleanly." },
      pitfall: "In JS and C, '-1 % 5' evaluates to '-1' instead of '4' — failing any test with negative sums matching positive remainders!",
    },
    dryRun: {
      title: "nums = [-1, 2, 9], k = 2",
      columns: ["x", "pref", "Positive rem = ((pref%2)+2)%2", "Matches Added", "remCount"],
      steps: [
        ["init", "0", "-", "-", "[1, 0]"],
        ["-1", "-1", "(-1%2 + 2)%2 = 1", "+0", "[1, 1]"],
        ["2", "1", "1", "+1 ([-1,2] ? no: 2!)", "[1, 2]"],
        ["9", "10", "0", "+1 ([-1,2,9]=10!)", "[2, 2] -> total 2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarraysDivByK(nums, k) {
  
}`,
      c: `#include <stdlib.h>
int subarraysDivByK(int* nums, int n, int k) {
    int* remCnt = (int*)calloc(k, sizeof(int));
    remCnt[0] = 1;
    // Normalize remainder: rem = ((pref % k) + k) % k;
    free(remCnt);
    return 0;
}`,
      python: `def subarrays_div_by_k(nums: list[int], k: int) -> int:
    # Note: Python's % already returns positive [0..k-1] even for negatives!
    return 0`,
    },
    solution: {
      javascript: `function subarraysDivByK(nums, k) {
  const remCnt = new Array(k).fill(0);
  remCnt[0] = 1;
  let pref = 0, ans = 0;
  for (const x of nums) {
    pref += x;
    const rem = ((pref % k) + k) % k;
    ans += remCnt[rem];
    remCnt[rem]++;
  }
  return ans;
}`,
      c: `#include <stdlib.h>
int subarraysDivByK(int* nums, int n, int k) {
    int* cnt = (int*)calloc(k, sizeof(int));
    cnt[0] = 1;
    int pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        pref += nums[i];
        int rem = ((pref % k) + k) % k;
        ans += cnt[rem]++;
    }
    free(cnt);
    return ans;
}`,
      python: `def subarrays_div_by_k(nums: list[int], k: int) -> int:
    cnt = [0] * k
    cnt[0] = 1
    rem = 0
    ans = 0
    for x in nums:
        rem = (rem + x) % k
        ans += cnt[rem]
        cnt[rem] += 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[4, 5, 0, -2, -3, 1], 5], expected: 7, inputDisplay: "[4,5,0,-2,-3,1], k=5" },
      { label: "Sample 2", args: [[5], 9], expected: 0, inputDisplay: "[5], k=9" },
      { label: "Negative Mod Trap", args: [[-1, 2, 9], 2], expected: 2, inputDisplay: "[-1,2,9], k=2" },
      { label: "Negative Single Multiple", args: [[-5], 5], expected: 1, inputDisplay: "[-5], k=5", hidden: true },
      { label: "All Zeros", args: [[0, 0, 0], 3], expected: 6, inputDisplay: "[0,0,0], k=3", hidden: true },
      { label: "Negative Pair Sum", args: [[2, -2, 2, -4], 6], expected: 2, inputDisplay: "[2,-2,2,-4], k=6", hidden: true },
    ],
    mcq: {
      question: "On 'nums = [-1, 2, 9], k = 2', why does 'pref % k' WITHOUT '((pref % k) + k) % k' undercount '[2]'?",
      options: [
        "At x = -1, '-1 % 2 == -1'; at x = 2, '+1 % 2 == +1'. Without normalization they miss the match '-1 ≡ +1 (mod 2)'!",
        "Because 2 is prime",
        "Because array indexing starts at 1",
        "Because 0 cannot be remainder",
      ],
      answer: "At x = -1, '-1 % 2 == -1'; at x = 2, '+1 % 2 == +1'. Without normalization they miss the match '-1 ≡ +1 (mod 2)'!",
      explanation: "Adding 'k' then taking '% k' maps every remainder cleanly onto '[0 .. k - 1]'!",
    },
  },
  {
    id: 48,
    slug: "contiguous-binary-array-zero-one",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 27,
    title: "Contiguous Array (Equal 0s and 1s Max Length)",
    trackTag: "CNAT Code #48 · Binary 0->-1 Prefix Map",
    difficulty: "Medium",
    pattern: "Sign-Encoded Prefix Earliest Index",
    companies: ["Meta", "Google", "Bloomberg"],
    acceptance: "49%",
    fnName: "findMaxLengthBinary",
    compareMode: "exact",
    statement:
      "Given a binary array nums containing only 0s and 1s, return the maximum length of a contiguous subarray with an EQUAL number of 0s and 1s.",
    examples: [
      { input: "nums = [0, 1, 0]", output: "2", explanation: "[0, 1] or [1, 0] has one 0 and one 1 -> length 2." },
      { input: "nums = [0, 0, 1, 0, 0, 0, 1, 1]", output: "6", explanation: "Last 6 elements [1, 0, 0, 0, 1, 1] have three 0s and three 1s -> max length 6." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "nums[i] is either 0 or 1."],
    hints: [
      "Replace every 0 mentally with -1 ('balance += (nums[i] === 1 ? 1 : -1)'). Equal 0s and 1s simply means subarray sum == 0!",
      "Seed Hash Map 'firstIdx' with '0 -> -1'. Whenever 'balance' has appeared BEFORE at 'firstIdx.get(balance)', span length is 'i - firstIdx.get(balance)'. ONLY store FIRST occurrence so span stays maximally wide!",
    ],
    approaches: {
      brute: { name: "Count 0/1 Per Slice", time: "O(n^2)", space: "O(1)", summary: "Checks every pair i <= j." },
      optimal: { name: "Zero-to-MinusOne Earliest Prefix Map", time: "O(n)", space: "O(n)", summary: "Store ONLY earliest index for each balance sum; measure distance on repeat." },
      pitfall: "Overwriting 'firstIdx.set(balance, i)' on repeat shrinks the longest subarray distance!",
    },
    dryRun: {
      title: "nums = [0, 1, 0, 1]",
      columns: ["i", "bit -> delta", "balance", "In firstIdx?", "best"],
      steps: [
        ["init", "-", "0", "{0: -1}", "0"],
        ["0", "0 (-1)", "-1", "No -> {0:-1, -1:0}", "0"],
        ["1", "1 (+1)", "0", "Yes at -1 -> 1 - (-1) = 2!", "2"],
        ["2", "0 (-1)", "-1", "Yes at 0 -> 2 - 0 = 2", "2"],
        ["3", "1 (+1)", "0", "Yes at -1 -> 3 - (-1) = 4!", "4"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaxLengthBinary(nums) {
  
}`,
      c: `#include <stdlib.h>
// Since balance lies in [-n..+n], shift index by +n into an array of size 2*n + 1!`,
      python: `def find_max_length(nums: list[int]) -> int:
    first = {0: -1}
    bal = best = 0
    return best`,
    },
    solution: {
      javascript: `function findMaxLengthBinary(nums) {
  const first = new Map();
  first.set(0, -1);
  let bal = 0, best = 0;
  for (let i = 0; i < nums.length; i++) {
    bal += nums[i] === 1 ? 1 : -1;
    if (first.has(bal)) {
      best = Math.max(best, i - first.get(bal));
    } else {
      first.set(bal, i);
    }
  }
  return best;
}`,
      c: `#include <stdlib.h>
int findMaxLengthBinary(int* nums, int n) {
    int size = 2 * n + 1;
    int* first = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) first[i] = -2;
    first[n] = -1;
    int bal = 0, best = 0;
    for (int i = 0; i < n; i++) {
        bal += nums[i] == 1 ? 1 : -1;
        int idx = bal + n;
        if (first[idx] != -2) {
            int len = i - first[idx];
            if (len > best) best = len;
        } else {
            first[idx] = i;
        }
    }
    free(first);
    return best;
}`,
      python: `def find_max_length(nums: list[int]) -> int:
    first = {0: -1}
    bal = best = 0
    for i, b in enumerate(nums):
        bal += 1 if b == 1 else -1
        if bal in first:
            best = max(best, i - first[bal])
        else:
            first[bal] = i
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[0, 1]], expected: 2, inputDisplay: "[0,1]" },
      { label: "Sample 2", args: [[0, 1, 0]], expected: 2, inputDisplay: "[0,1,0]" },
      { label: "Long Tail Balance", args: [[0, 0, 1, 0, 0, 0, 1, 1]], expected: 6, inputDisplay: "[0,0,1,0,0,0,1,1]" },
      { label: "All Ones", args: [[1, 1, 1]], expected: 0, inputDisplay: "[1,1,1]", hidden: true },
      { label: "Full Alternation", args: [[0, 1, 0, 1, 1, 0]], expected: 6, inputDisplay: "[0,1,0,1,1,0]", hidden: true },
      { label: "Single Zero", args: [[0]], expected: 0, inputDisplay: "[0]", hidden: true },
    ],
    mcq: {
      question: "To maximize LENGTH of a zero-sum slice, what should happen if 'balance' is ALREADY present inside 'firstIdx'?",
      options: [
        "Measure 'i - firstIdx.get(balance)' and DO NOT overwrite the stored earliest index!",
        "Overwrite firstIdx with the latest index i",
        "Reset balance back to 0",
        "Double firstIdx count",
      ],
      answer: "Measure 'i - firstIdx.get(balance)' and DO NOT overwrite the stored earliest index!",
      explanation: "Keeping the earliest index gives maximum stretch 'i - earliestIdx' on every later re-visit!",
    },
  },
  {
    id: 49,
    slug: "maximum-product-subarray",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 28,
    title: "Maximum Product Subarray",
    trackTag: "CNAT Code #49 · Dual Max/Min Kadane Variant",
    difficulty: "Medium",
    pattern: "Track Both Running Max & Running Min",
    companies: ["LinkedIn", "Amazon", "Google"],
    acceptance: "35%",
    fnName: "maxProductSubarray",
    compareMode: "exact",
    statement:
      "Given an integer array nums (containing positives, negatives, and zeros), find the non-empty contiguous subarray with the LARGEST product and return that product.",
    examples: [
      { input: "nums = [2, 3, -2, 4]", output: "6", explanation: "[2, 3] has max product 6." },
      { input: "nums = [-2, 3, -4]", output: "24", explanation: "Whole array (-2)*3*(-4) = +24! Most negative running product turns into largest positive!" },
    ],
    constraints: ["1 <= nums.length <= 2 * 10^4", "-10 <= nums[i] <= 10"],
    hints: [
      "Unlike Kadane's Sum, multiplying two negative numbers turns a very small negative product (e.g. -6) into +24 when -4 arrives!",
      "Track BOTH 'curMax' AND 'curMin' ending at index i! When 'nums[i] < 0', 'curMax' and 'curMin' trade roles ('compute candidate = max(x, oldMax*x, oldMin*x)' and 'curMin = min(x, oldMax*x, oldMin*x)').",
    ],
    approaches: {
      brute: { name: "All Subarray Products", time: "O(n^2)", space: "O(1)", summary: "Multiplies every range [i..j]." },
      optimal: { name: "CurMax / CurMin Rolling DP", time: "O(n)", space: "O(1)", summary: "Store both extreme ending products simultaneously so negative flips recover seamlessly." },
      pitfall: "Forgetting to save 'oldCurMax' into a temp variable BEFORE overwriting 'curMax' corrupts 'curMin' on negative numbers!",
    },
    dryRun: {
      title: "nums = [-2, 3, -4]",
      columns: ["i", "x", "curMax", "curMin", "best"],
      steps: [
        ["0", "-2", "-2", "-2", "-2"],
        ["1", "3", "max(3, -6) = 3", "min(3, -6) = -6", "3"],
        ["2", "-4", "max(-4, -12, (-6)*(-4)=24) = 24", "min(-4, -12, 24) = -12", "24!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxProductSubarray(nums) {
  
}`,
      c: `int maxProductSubarray(int* nums, int n) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    return best;
}`,
      python: `def max_product_subarray(nums: list[int]) -> int:
    cur_max = cur_min = best = nums[0]
    return best`,
    },
    solution: {
      javascript: `function maxProductSubarray(nums) {
  let curMax = nums[0], curMin = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const p1 = curMax * x;
    const p2 = curMin * x;
    curMax = Math.max(x, p1, p2);
    curMin = Math.min(x, p1, p2);
    if (Object.is(curMax, -0)) curMax = 0;
    if (Object.is(curMin, -0)) curMin = 0;
    if (curMax > best) best = curMax;
  }
  return best;
}`,
      c: `int maxProductSubarray(int* nums, int n) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    for (int i = 1; i < n; i++) {
        int x = nums[i], p1 = curMax * x, p2 = curMin * x;
        curMax = x > p1 ? (x > p2 ? x : p2) : (p1 > p2 ? p1 : p2);
        curMin = x < p1 ? (x < p2 ? x : p2) : (p1 < p2 ? p1 : p2);
        if (curMax > best) best = curMax;
    }
    return best;
}`,
      python: `def max_product_subarray(nums: list[int]) -> int:
    cur_max = cur_min = best = nums[0]
    for x in nums[1:]:
        p1, p2 = cur_max * x, cur_min * x
        cur_max = max(x, p1, p2)
        cur_min = min(x, p1, p2)
        best = max(best, cur_max)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 3, -2, 4]], expected: 6, inputDisplay: "[2,3,-2,4]" },
      { label: "Double Negative Bridge", args: [[-2, 3, -4]], expected: 24, inputDisplay: "[-2,3,-4]" },
      { label: "Zero Split", args: [[-2, 0, -1]], expected: 0, inputDisplay: "[-2,0,-1]" },
      { label: "Single Negative", args: [[-5]], expected: -5, inputDisplay: "[-5]", hidden: true },
      { label: "Trailing Pair Flip", args: [[2, -5, -2, -4, 3]], expected: 24, inputDisplay: "[2,-5,-2,-4,3]", hidden: true },
      { label: "Zero At Start", args: [[0, 2]], expected: 2, inputDisplay: "[0,2]", hidden: true },
    ],
    mcq: {
      question: "Why must we cache 'p1 = curMax * x' BEFORE updating 'curMax'?",
      options: [
        "If curMax gets overwritten first, computing 'curMin = min(x, curMax * x, ...)' uses the NEW curMax instead of the previous step's value!",
        "Because JS multiplies left-to-right backwards",
        "Because curMin is only needed for zero elements",
        "To sort products descending",
      ],
      answer: "If curMax gets overwritten first, computing 'curMin = min(x, curMax * x, ...)' uses the NEW curMax instead of the previous step's value!",
      explanation: "Also normalizing '-0' prevents 'Object.is(0, -0)' false negative mismatches when multiplying negative numbers by 0!",
    },
  },
  {
    id: 50,
    slug: "insert-interval",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 29,
    title: "Insert Interval (3-Phase Linear Merge)",
    trackTag: "CNAT Code #50 · Sorted Interval Insertion",
    difficulty: "Medium",
    pattern: "Three-Phase Disjoint / Merge Sweep",
    companies: ["Google", "Meta", "LinkedIn"],
    acceptance: "42%",
    fnName: "insertInterval",
    compareMode: "exact",
    statement:
      "Given a sorted list of non-overlapping intervals and one newInterval = [newStart, newEnd], insert newInterval into the list and merge any overlapping intervals so the result stays sorted and non-overlapping in O(n) time.\n\nHow intervals interact (3 clean regions):\n1. Before: intervals ending strictly left of newStart (end < newStart) stay untouched.\n2. Overlapping: intervals where start <= newEnd merge into [min(starts), max(ends)].\n3. After: all remaining intervals starting past newEnd append untouched.",
    examples: [
      { input: "intervals = [[1,3],[6,9]], newInterval = [2,5]", output: "[[1,5],[6,9]]", explanation: "[2,5] overlaps [1,3] into [1,5]; [6,9] follows untouched." },
      { input: "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]", output: "[[1,2],[3,10],[12,16]]", explanation: "Merges across 3 intervals [3,5],[6,7],[8,10] into [3,10]." },
    ],
    constraints: ["0 <= intervals.length <= 10^4", "intervals sorted ascending and non-overlapping."],
    hints: [
      "Avoid appending + O(n log n) re-sorting: intervals are ALREADY sorted!",
      "Sweep index i through 3 clean phases: (1) Push all strictly BEFORE intervals ('intervals[i][1] < newStart'), (2) Expand 'newInterval' across all OVERLAPPING intervals ('intervals[i][0] <= newEnd'), push merged 'newInterval', (3) Push all remaining intervals cleanly in O(n)!",
    ],
    approaches: {
      brute: { name: "Append + Sort + Merge", time: "O(n log n)", space: "O(n)", summary: "Ignores existing sorted order." },
      optimal: { name: "3-Phase Sorted Linear Sweep", time: "O(n)", space: "O(n)", summary: "Zero sorting: left disjoint, middle overlap expansion, right disjoint." },
      pitfall: "Forgetting 'intervals = []' empty list edge case works cleanly ONLY if Phase 2 pushes 'newInterval' outside its 'while' loop!",
    },
    dryRun: {
      title: "[[1,3], [6,9]], new = [2,5]",
      columns: ["Phase", "i", "Check", "Action"],
      steps: [
        ["Phase 1", "0 ([1,3])", "end 3 < newStart 2? False", "Stop Phase 1"],
        ["Phase 2", "0 ([1,3])", "start 1 <= newEnd 5? True!", "Merge new = [min(1,2), max(3,5)] = [1,5]"],
        ["Phase 2", "1 ([6,9])", "start 6 <= newEnd 5? False", "Push [1,5], stop Phase 2"],
        ["Phase 3", "1 ([6,9])", "Remaining tail", "Push [6,9] -> Return [[1,5],[6,9]]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
function insertInterval(intervals, newInterval) {
  
}`,
      c: `// Push intervals ending < newStart; expand [newStart, newEnd] while next.start <= newEnd; push remaining!`,
      python: `def insert_interval(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
    res = []
    return res`,
    },
    solution: {
      javascript: `function insertInterval(intervals, newInterval) {
  const res = [];
  let i = 0;
  const n = intervals.length;
  let [ns, ne] = newInterval;
  while (i < n && intervals[i][1] < ns) {
    res.push(intervals[i++]);
  }
  while (i < n && intervals[i][0] <= ne) {
    ns = Math.min(ns, intervals[i][0]);
    ne = Math.max(ne, intervals[i][1]);
    i++;
  }
  res.push([ns, ne]);
  while (i < n) {
    res.push(intervals[i++]);
  }
  return res;
}`,
      c: `// Standard 3-while loop O(n) pass cleanly emits non-overlapping sorted ranges.`,
      python: `def insert_interval(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
    res = []
    i, n = 0, len(intervals)
    ns, ne = new_interval
    while i < n and intervals[i][1] < ns:
        res.append(intervals[i]); i += 1
    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    res.append([ns, ne])
    while i < n:
        res.append(intervals[i]); i += 1
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 3], [6, 9]], [2, 5]], expected: [[1, 5], [6, 9]], inputDisplay: "[[1,3],[6,9]] + [2,5]" },
      { label: "Multi Merge", args: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], expected: [[1, 2], [3, 10], [12, 16]], inputDisplay: "Merge across 3 ranges" },
      { label: "Empty List", args: [[], [5, 7]], expected: [[5, 7]], inputDisplay: "[] + [5,7]" },
      { label: "Insert Before All", args: [[[3, 5], [8, 10]], [0, 1]], expected: [[0, 1], [3, 5], [8, 10]], inputDisplay: "Insert [0,1] before all", hidden: true },
      { label: "Insert After All", args: [[[1, 2], [4, 5]], [7, 9]], expected: [[1, 2], [4, 5], [7, 9]], inputDisplay: "Insert [7,9] after all", hidden: true },
      { label: "Swallow Everything", args: [[[2, 3], [5, 7]], [0, 10]], expected: [[0, 10]], inputDisplay: "[0,10] covers all", hidden: true },
    ],
    mcq: {
      question: "After Phase 1 skips strictly left intervals ('end < ns'), why is 'intervals[i][0] <= ne' alone sufficient to detect overlap in Phase 2?",
      options: [
        "Every remaining interval already satisfies 'end >= ns' (since Phase 1 ended), so adding 'start <= ne' completes both halves of interval overlap ('start1 <= end2 && start2 <= end1')!",
        "Because intervals all have length 2",
        "Because ne is always larger than intervals[0][1]",
        "Because sorted lists cannot end early",
      ],
      answer: "Every remaining interval already satisfies 'end >= ns' (since Phase 1 ended), so adding 'start <= ne' completes both halves of interval overlap ('start1 <= end2 && start2 <= end1')!",
      explanation: "Two intervals [A,B] & [C,D] overlap iff A <= D and C <= B; Phase 1 already eliminated B < C!",
    },
  },
  {
    id: 51,
    slug: "spiral-matrix",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 30,
    title: "Spiral Matrix (4-Boundary Peel)",
    trackTag: "CNAT Code #51 · Shrinking Rectangular Bounds",
    difficulty: "Medium",
    pattern: "4-Wall Matrix Traversal",
    companies: ["Microsoft", "Amazon", "Apple"],
    acceptance: "51%",
    fnName: "spiralOrder",
    compareMode: "exact",
    statement:
      "Given an m x n 2D integer matrix, collect and return all elements in clockwise spiral order starting at top-left (0, 0) and peeling inward layer by layer:\n\n1. Top Row (Left -> Right): scan c from left..right along top, then move top++.\n2. Right Column (Top -> Bottom): scan r from top..bottom along right, then move right--.\n3. Bottom Row (Right -> Left): IF top <= bottom still holds, scan right..left along bottom, then bottom--.\n4. Left Column (Bottom -> Top): IF left <= right still holds, scan bottom..top along left, then left++.\n\nNotice steps 3 & 4 check boundary guards so single-row or single-column remnants never repeat!",
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[1, 2, 3, 6, 9, 8, 7, 4, 5]", explanation: "Outer ring: top [1,2,3] -> right [6,9] -> bottom [8,7] -> left [4] -> center [5]." },
      { input: "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]", output: "[1,2,3,4,8,12,11,10,9,5,6,7]", explanation: "After peeling outer 10 cells, inner 1x2 row [6, 7] stops cleanly via if (top <= bottom)!" },
    ],
    constraints: ["1 <= m, n <= 10", "-100 <= matrix[i][j] <= 100"],
    hints: [
      "Keep 4 boundaries: 'top = 0', 'bottom = R - 1', 'left = 0', 'right = C - 1'.",
      "CRITICAL RECTANGULAR GUARD: on a 1x5 or 5x1 matrix, after traversing top row ('top++') and right col ('right--'), MUST check 'if (top <= bottom)' before walking bottom left, AND 'if (left <= right)' before walking left up!",
    ],
    approaches: {
      brute: { name: "Direction Matrix + Visited Set", time: "O(R*C)", space: "O(R*C)", summary: "Uses extra visited grid." },
      optimal: { name: "Four-Boundary Tightening Loop", time: "O(R * C)", space: "O(1) aux", summary: "Tighten top, right, bottom, left inward checking boundary validity before reverse sweeps." },
      pitfall: "Forgetting 'if (top <= bottom)' & 'if (left <= right)' duplicates elements on non-square matrices like '[[1, 2, 3]]' or '[[1], [2], [3]]'!",
    },
    dryRun: {
      title: "3x3 Matrix [[1,2,3], [4,5,6], [7,8,9]]",
      columns: ["Direction", "Bounds (T, B, L, R)", "Cells Emitted", "Output So Far"],
      steps: [
        ["1. Top ->", "T=0, B=2, L=0, R=2", "[1, 2, 3], then T=1", "[1, 2, 3]"],
        ["2. Right v", "T=1, B=2, L=0, R=2", "[6, 9], then R=1", "[1, 2, 3, 6, 9]"],
        ["3. Bottom <-", "T=1<=B=2 (Valid!), R=1..L=0", "[8, 7], then B=1", "[1, 2, 3, 6, 9, 8, 7]"],
        ["4. Left ^", "L=0<=R=1 (Valid!), B=1..T=1", "[4], then L=1", "[1, 2, 3, 6, 9, 8, 7, 4]"],
        ["5. Center ->", "T=1, B=1, L=1, R=1", "[5], then T=2 > B -> STOP!", "[1, 2, 3, 6, 9, 8, 7, 4, 5]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function spiralOrder(matrix) {
  
}`,
      c: `void spiralOrder(int** m, int R, int C, int* out) {
    int top = 0, bot = R - 1, left = 0, right = C - 1, k = 0;
    // Shrink 4 boundaries with if (top <= bot) & if (left <= right) guards!
}`,
      python: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    top, bot = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res = []
    return res`,
    },
    solution: {
      javascript: `function spiralOrder(matrix) {
  let top = 0, bot = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;
  const res = [];
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) res.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bot; r++) res.push(matrix[r][right]);
    right--;
    if (top <= bot) {
      for (let c = right; c >= left; c--) res.push(matrix[bot][c]);
      bot--;
    }
    if (left <= right) {
      for (let r = bot; r >= top; r--) res.push(matrix[r][left]);
      left++;
    }
  }
  return res;
}`,
      c: `void spiralOrder(int** m, int R, int C, int* out) {
    int top = 0, bot = R - 1, left = 0, right = C - 1, k = 0;
    while (top <= bot && left <= right) {
        for (int c = left; c <= right; c++) out[k++] = m[top][c];
        top++;
        for (int r = top; r <= bot; r++) out[k++] = m[r][right];
        right--;
        if (top <= bot) { for (int c = right; c >= left; c--) out[k++] = m[bot][c]; bot--; }
        if (left <= right) { for (int r = bot; r >= top; r--) out[k++] = m[r][left]; left++; }
    }
}`,
      python: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    top, bot = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res = []
    while top <= bot and left <= right:
        for c in range(left, right + 1): res.append(matrix[top][c])
        top += 1
        for r in range(top, bot + 1): res.append(matrix[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1): res.append(matrix[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1): res.append(matrix[r][left])
            left += 1
    return res`,
    },
    testCases: [
      { label: "3x3 Square", args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5], inputDisplay: "3x3 matrix" },
      { label: "3x4 Rectangle", args: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], inputDisplay: "3x4 matrix" },
      { label: "Single Row (Guard Check)", args: [[[1, 2, 3, 4]]], expected: [1, 2, 3, 4], inputDisplay: "1x4 row" },
      { label: "Single Col (Guard Check)", args: [[[1], [2], [3]]], expected: [1, 2, 3], inputDisplay: "3x1 col", hidden: true },
      { label: "1x1 Matrix", args: [[[7]]], expected: [7], inputDisplay: "[[7]]", hidden: true },
      { label: "2x2 Square", args: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3], inputDisplay: "2x2 square", hidden: true },
    ],
    mcq: {
      question: "Why must we check 'if (top <= bot)' BEFORE the backward bottom-row sweep?",
      options: [
        "When only 1 horizontal row remained, 'top++' already consumed it — skipping 'if (top <= bot)' would sweep the same row backward again!",
        "Because rows can have negative indices",
        "Because columns shrink faster than rows",
        "To reverse clockwise direction",
      ],
      answer: "When only 1 horizontal row remained, 'top++' already consumed it — skipping 'if (top <= bot)' would sweep the same row backward again!",
      explanation: "Both reverse sweeps ('bottom right->left' and 'left bottom->top') need explicit boundary re-checks!",
    },
  },
  {
    id: 52,
    slug: "rotate-image-90",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 31,
    title: "Rotate Image 90° Clockwise (Transpose + Reverse)",
    trackTag: "CNAT Code #52 · In-Place Matrix Transform",
    difficulty: "Medium",
    pattern: "Transpose + Horizontal Flip",
    companies: ["Amazon", "Google", "Apple"],
    acceptance: "76%",
    fnName: "rotateMatrix",
    compareMode: "exact",
    statement:
      "Given an n x n 2D integer matrix representing an image, rotate the image 90 degrees CLOCKWISE IN-PLACE without allocating a second matrix (return matrix).\n\nClean 2-Step Reflection Rule (O(1) Space):\n1. Transpose across the main diagonal: swap matrix[i][j] <-> matrix[j][i] for upper triangle j > i (moves top row into left column, upside-down vertically).\n2. Reverse every row horizontally: flip left <-> right inside each row i to complete exact 90-degree clockwise rotation!",
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]", explanation: "Transpose -> [[1,4,7],[2,5,8],[3,6,9]]; reversing each row yields [[7,4,1],[8,5,2],[9,6,3]]." },
      { input: "matrix = [[5,1],[2,4]]", output: "[[2,5],[4,1]]", explanation: "Transpose [[5,2],[1,4]] -> reverse rows -> [[2,5],[4,1]]." },
    ],
    constraints: ["n == matrix.length == matrix[i].length", "1 <= n <= 20"],
    hints: [
      "90° clockwise maps '(r, c) -> (c, n - 1 - r)'. Notice how TWO elementary reflections achieve that cleanly!",
      "Step 1: Transpose ('swap matrix[i][j] with matrix[j][i]' strictly for 'j = i + 1 .. n - 1' so you don't swap twice back!). Step 2: Reverse every row ('matrix[i].reverse()').",
    ],
    approaches: {
      brute: { name: "Allocate Copy B[c][n-1-r]", time: "O(n^2)", space: "O(n^2)", summary: "Violates in-place O(1) memory." },
      optimal: { name: "Transpose + Row Reverse", time: "O(n^2)", space: "O(1)", summary: "Clean two-step reflection invariant with zero tricky 4-way corner arithmetic." },
      pitfall: "Looping inner transpose 'j = 0..n-1' instead of 'j = i + 1..n-1' swaps every cell TWICE back to original!",
    },
    dryRun: {
      title: "3x3 Matrix [[1,2,3],[4,5,6],[7,8,9]]",
      columns: ["Stage", "Operation", "Matrix State"],
      steps: [
        ["0. Input", "Original n x n grid", "[[1,2,3], [4,5,6], [7,8,9]]"],
        ["1. Transpose", "Swap (0,1)<->(1,0), (0,2)<->(2,0), (1,2)<->(2,1)", "[[1,4,7], [2,5,8], [3,6,9]]"],
        ["2. Reverse Rows", "Mirror every row left <-> right", "[[7,4,1], [8,5,2], [9,6,3]]!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
function rotateMatrix(matrix) {
  
}`,
      c: `void rotateMatrix(int** m, int n) {
    // Step 1: Transpose upper triangle (j = i + 1 .. n - 1)
    // Step 2: Reverse each row i from 0 to n - 1
}`,
      python: `def rotate_matrix(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    return matrix`,
    },
    solution: {
      javascript: `function rotateMatrix(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const tmp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = tmp;
    }
  }
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }
  return matrix;
}`,
      c: `void rotateMatrix(int** m, int n) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t;
        }
    }
    for (int i = 0; i < n; i++) {
        int l = 0, r = n - 1;
        while (l < r) { int t = m[i][l]; m[i][l++] = m[i][r]; m[i][r--] = t; }
    }
}`,
      python: `def rotate_matrix(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
    return matrix`,
    },
    testCases: [
      { label: "3x3 Matrix", args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]], inputDisplay: "[[1,2,3],[4,5,6],[7,8,9]]" },
      { label: "2x2 Matrix", args: [[[5, 1], [2, 4]]], expected: [[2, 5], [4, 1]], inputDisplay: "[[5,1],[2,4]]" },
      { label: "1x1 Matrix", args: [[[9]]], expected: [[9]], inputDisplay: "[[9]]" },
      { label: "4x4 Matrix", args: [[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]], expected: [[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]], inputDisplay: "4x4 sequential", hidden: true },
      { label: "Negatives", args: [[[-1, -2], [-3, -4]]], expected: [[-3, -1], [-4, -2]], inputDisplay: "[[-1,-2],[-3,-4]]", hidden: true },
      { label: "Symmetric Matrix", args: [[[1, 0], [0, 1]]], expected: [[0, 1], [1, 0]], inputDisplay: "2x2 identity", hidden: true },
    ],
    mcq: {
      question: "How would you rotate 90° COUNTER-CLOCKWISE instead using the same transpose building blocks?",
      options: [
        "Reverse each row FIRST then Transpose (or Transpose FIRST then Reverse each COLUMN top-to-bottom)!",
        "Transpose twice",
        "Reverse columns first then transpose",
        "Invert negative signs",
      ],
      answer: "Reverse each row FIRST then Transpose (or Transpose FIRST then Reverse each COLUMN top-to-bottom)!",
      explanation: "Transpose(r, c) = (c, r), and reversing row index (n - 1 - c, r) matches counter-clockwise coordinates '(r, c) -> (n - 1 - c, r)'!",
    },
  },
  {
    id: 53,
    slug: "set-matrix-zeroes",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 32,
    title: "Set Matrix Zeroes (O(1) In-Place Markers)",
    trackTag: "CNAT Code #53 · Border Row/Col Marker Bitset",
    difficulty: "Medium",
    pattern: "In-Place Header Row/Col Flags",
    companies: ["Meta", "Amazon", "Microsoft"],
    acceptance: "57%",
    fnName: "setZeroesMatrix",
    compareMode: "exact",
    statement:
      "Given an m x n integer matrix, if ANY cell matrix[r][c] equals 0, set its entire row r and entire column c to 0 IN-PLACE using O(1) extra space (return matrix).\n\nWhy Header Markers Work:\nInstead of creating extra rowSeen[m] and colSeen[n] arrays, store those flags inside Row 0 and Col 0 themselves (plus one boolean rowZero to separate corner overlap at matrix[0][0])!",
    examples: [
      { input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]", output: "[[1,0,1],[0,0,0],[1,0,1]]", explanation: "Zero at (1,1) zeroes row 1 and column 1." },
      { input: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]", output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]", explanation: "Corners zero top row and outer cols without polluting middle rows!" },
    ],
    constraints: ["1 <= m, n <= 200", "-2^31 <= matrix[i][j] <= 2^31 - 1"],
    hints: [
      "Using dummy value '-999999' FAILS because matrix cells can hold ANY 32-bit integer!",
      "Use Row 0 & Col 0 ITSELF as O(1) marker bitsets! Keep ONE extra boolean 'rowZero' solely for 'matrix[0][0]' overlap ('matrix[0][0]' tracks Col 0 zeroing, 'rowZero' tracks Row 0 zeroing!). Fill interior '[1..m-1][1..n-1]' BEFORE touching borders!",
    ],
    approaches: {
      brute: { name: "Row[m] + Col[n] Marker Arrays", time: "O(m*n)", space: "O(m + n)", summary: "Fails O(1) extra space challenge." },
      optimal: { name: "First-Row/Col Border Flags + rowZero", time: "O(m * n)", space: "O(1)", summary: "Store zero flags cleanly inside row 0, col 0, and one extra scalar." },
      pitfall: "Zeroing Row 0 BEFORE checking Col 0 wipes out column flags stored inside Row 0!",
    },
    dryRun: {
      title: "[[1,1,1],[1,0,1],[1,1,1]]",
      columns: ["Pass", "Operation", "State"],
      steps: [
        ["1. Mark", "(1,1)==0 -> set matrix[1][0]=0 and matrix[0][1]=0", "[[1,0,1],[0,0,1],[1,1,1]], rowZero=false"],
        ["2. Fill Interior", "r>=1, c>=1 zero if rowHead==0 || colHead==0", "row1 & col1 zeroed!"],
        ["3. Borders", "matrix[0][0]!=0 (keep col0); rowZero=false (keep row0)", "[[1,0,1],[0,0,0],[1,0,1]]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
function setZeroesMatrix(matrix) {
  
}`,
      c: `// Use matrix[r][0] & matrix[0][c] as markers plus a separate bool rowZero; apply interior (r>=1,c>=1) before borders!`,
      python: `def set_zeroes_matrix(matrix: list[list[int]]) -> list[list[int]]:
    R, C = len(matrix), len(matrix[0])
    row_zero = False
    return matrix`,
    },
    solution: {
      javascript: `function setZeroesMatrix(matrix) {
  const R = matrix.length, C = matrix[0].length;
  let rowZero = false;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (matrix[r][c] === 0) {
        matrix[0][c] = 0;
        if (r > 0) matrix[r][0] = 0;
        else rowZero = true;
      }
    }
  }
  for (let r = 1; r < R; r++) {
    for (let c = 1; c < C; c++) {
      if (matrix[0][c] === 0 || matrix[r][0] === 0) matrix[r][c] = 0;
    }
  }
  if (matrix[0][0] === 0) {
    for (let r = 0; r < R; r++) matrix[r][0] = 0;
  }
  if (rowZero) {
    for (let c = 0; c < C; c++) matrix[0][c] = 0;
  }
  return matrix;
}`,
      c: `#include <stdbool.h>
void setZeroesMatrix(int** m, int R, int C) {
    bool rowZero = false;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (m[r][c] == 0) {
                m[0][c] = 0;
                if (r > 0) m[r][0] = 0;
                else rowZero = true;
            }
        }
    }
    for (int r = 1; r < R; r++)
        for (int c = 1; c < C; c++)
            if (m[0][c] == 0 || m[r][0] == 0) m[r][c] = 0;
    if (m[0][0] == 0) for (int r = 0; r < R; r++) m[r][0] = 0;
    if (rowZero) for (int c = 0; c < C; c++) m[0][c] = 0;
}`,
      python: `def set_zeroes_matrix(matrix: list[list[int]]) -> list[list[int]]:
    R, C = len(matrix), len(matrix[0])
    row_zero = False
    for r in range(R):
        for c in range(C):
            if matrix[r][c] == 0:
                matrix[0][c] = 0
                if r > 0: matrix[r][0] = 0
                else: row_zero = True
    for r in range(1, R):
        for c in range(1, C):
            if matrix[0][c] == 0 or matrix[r][0] == 0:
                matrix[r][c] = 0
    if matrix[0][0] == 0:
        for r in range(R): matrix[r][0] = 0
    if row_zero:
        for c in range(C): matrix[0][c] = 0
    return matrix`,
    },
    testCases: [
      { label: "Center Zero", args: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], expected: [[1, 0, 1], [0, 0, 0], [1, 0, 1]], inputDisplay: "3x3 center 0" },
      { label: "Top Corners Zero", args: [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]], expected: [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], inputDisplay: "3x4 top corners 0" },
      { label: "First Row Zero Overlap", args: [[[1, 0, 3], [4, 5, 6]]], expected: [[0, 0, 0], [4, 0, 6]], inputDisplay: "rowZero=true, matrix[0][0]!=0" },
      { label: "First Col Zero", args: [[[1, 2], [0, 4]]], expected: [[0, 2], [0, 0]], inputDisplay: "[[1,2],[0,4]]", hidden: true },
      { label: "No Zeros", args: [[[5, 6], [7, 8]]], expected: [[5, 6], [7, 8]], inputDisplay: "[[5,6],[7,8]]", hidden: true },
      { label: "All Zeros", args: [[[0, 0], [0, 0]]], expected: [[0, 0], [0, 0]], inputDisplay: "[[0,0],[0,0]]", hidden: true },
    ],
    mcq: {
      question: "Why can't 'matrix[0][0]' alone represent BOTH Row 0 AND Col 0 flags?",
      options: [
        "If cell (0, 2) == 0 sets 'matrix[0][0] = 0' to mark Row 0, Col 0 would falsely get wiped even when Col 0 has no zero!",
        "Because matrix[0][0] sits outside row bounds",
        "Because 0 == -0 in matrices",
        "Because first column never needs zeroing",
      ],
      answer: "If cell (0, 2) == 0 sets 'matrix[0][0] = 0' to mark Row 0, Col 0 would falsely get wiped even when Col 0 has no zero!",
      explanation: "Separating 'rowZero' (for Row 0) from 'matrix[0][0]' (strictly Col 0) removes corner collision cleanly!",
    },
  },
  {
    id: 54,
    slug: "next-permutation",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 33,
    title: "Next Permutation (Lexicographic Next)",
    trackTag: "CNAT Code #54 · Pivot Swap + Suffix Reverse",
    difficulty: "Medium",
    pattern: "Rightmost Dip + Suffix Reversal",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "41%",
    fnName: "nextPermutation",
    compareMode: "exact",
    statement:
      "Rearrange array nums IN-PLACE into the lexicographically NEXT greater permutation using O(1) extra space (if already highest descending order, wrap around cleanly to smallest ascending order and return nums).\n\nExact 3-Step Logic:\n1. Find rightmost dip i where nums[i] < nums[i + 1] (everything right of i is strictly descending).\n2. Find rightmost tail value nums[j] > nums[i] and swap nums[i] <-> nums[j].\n3. Reverse suffix [i + 1 .. n - 1] cleanly so the new tail becomes as small as possible!",
    examples: [
      { input: "nums = [1, 3, 5, 4, 2]", output: "[1, 4, 2, 3, 5]", explanation: "Dip i=1 (3 < 5) -> swap 3 with next-larger tail 4 -> [1, 4, 5, 3, 2] -> reverse [5,3,2] -> [1, 4, 2, 3, 5]." },
      { input: "nums = [3, 2, 1]", output: "[1, 2, 3]", explanation: "No dip exists (i = -1) -> reversing whole array yields smallest permutation [1, 2, 3]." },
    ],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 100"],
    hints: [
      "Scan right-to-left to find the FIRST dip index 'i' where 'nums[i] < nums[i + 1]' (suffix '[i+1..n-1]' is strictly non-increasing!).",
      "If 'i >= 0', scan right-to-left from 'n - 1' for the smallest value 'nums[j] > nums[i]', swap '(i, j)' ('suffix stays non-increasing!'), and finally REVERSE suffix '[i + 1 .. n - 1]' to make it smallest ascending!",
    ],
    approaches: {
      brute: { name: "Generate All n! Permutations", time: "O(n * n!)", space: "O(n!)", summary: "Exponentially impossible past n=10." },
      optimal: { name: "3-Step Lexicographic Pivot", time: "O(n)", space: "O(1)", summary: "Find rightmost dip i, swap barely-larger j, reverse suffix O(n)." },
      pitfall: "Sorting suffix after swap takes O(n log n); REVERSING it directly takes O(n) because suffix is ALREADY descending!",
    },
    dryRun: {
      title: "nums = [1, 3, 5, 4, 2]",
      columns: ["Step", "Action", "Array"],
      steps: [
        ["1. Rightmost dip", "5>4>2, 3 < 5! So i = 1 (val 3)", "[1, 3, 5, 4, 2]"],
        ["2. Rightmost > 3", "j = 3 (val 4 > 3), swap(1, 3)", "[1, 4, 5, 3, 2]"],
        ["3. Reverse [2..4]", "reverse [5, 3, 2] -> [2, 3, 5]", "[1, 4, 2, 3, 5]!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function nextPermutation(nums) {
  
}`,
      c: `void nextPermutation(int* nums, int n) {
    int i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    // If i >= 0 swap with rightmost nums[j] > nums[i], then reverse [i+1..n-1]!
}`,
      python: `def next_permutation(nums: list[int]) -> list[int]:
    n = len(nums)
    i = n - 2
    return nums`,
    },
    solution: {
      javascript: `function nextPermutation(nums) {
  const n = nums.length;
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    let j = n - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let l = i + 1, r = n - 1;
  while (l < r) {
    [nums[l], nums[r]] = [nums[r], nums[l]];
    l++;
    r--;
  }
  return nums;
}`,
      c: `void nextPermutation(int* nums, int n) {
    int i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) j--;
        int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    int l = i + 1, r = n - 1;
    while (l < r) { int t = nums[l]; nums[l++] = nums[r]; nums[r--] = t; }
}`,
      python: `def next_permutation(nums: list[int]) -> list[int]:
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1:] = reversed(nums[i + 1:])
    return nums`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3]], expected: [1, 3, 2], inputDisplay: "[1,2,3]" },
      { label: "Max Wrap Around", args: [[3, 2, 1]], expected: [1, 2, 3], inputDisplay: "[3,2,1]" },
      { label: "Duplicates Suffix", args: [[1, 1, 5]], expected: [1, 5, 1], inputDisplay: "[1,1,5]" },
      { label: "Classic 13542", args: [[1, 3, 5, 4, 2]], expected: [1, 4, 2, 3, 5], inputDisplay: "[1,3,5,4,2]", hidden: true },
      { label: "Duplicate Dip Guard", args: [[1, 5, 1]], expected: [5, 1, 1], inputDisplay: "[1,5,1]", hidden: true },
      { label: "Single Item", args: [[7]], expected: [7], inputDisplay: "[7]", hidden: true },
    ],
    mcq: {
      question: "After swapping 'nums[i]' with rightmost 'nums[j] > nums[i]', why can we simply REVERSE suffix '[i + 1 .. n - 1]' instead of sorting it?",
      options: [
        "Because 'nums[i+1..n-1]' was already non-increasing, and replacing 'nums[j]' (<= left neighbors) with smaller 'nums[i]' (>= right neighbors) preserves descending order identically!",
        "Because suffixes always contain size 2",
        "Because reversing sorts random arrays",
        "Because nums[j] is always 0",
      ],
      answer: "Because 'nums[i+1..n-1]' was already non-increasing, and replacing 'nums[j]' (<= left neighbors) with smaller 'nums[i]' (>= right neighbors) preserves descending order identically!",
      explanation: "Reversed descending == ascending minimum lexicographical suffix in O(n) time!",
    },
  },
  {
    id: 55,
    slug: "candy-distribution",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 34,
    title: "Candy Distribution (Two-Pass Greedy Slope)",
    trackTag: "CNAT Code #55 · Hard Bidirectional Prefix/Suffix Pass",
    difficulty: "Hard",
    pattern: "Left-to-Right + Right-to-Left Max Pass",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "44%",
    fnName: "candyDistribution",
    compareMode: "exact",
    statement:
      "n children stand in a line with ratings[i]. Each child MUST receive at least 1 candy, AND any child with a strictly higher rating than an immediate neighbor must receive MORE candies than that neighbor. Return the MINIMUM total candies needed.",
    examples: [
      { input: "ratings = [1, 0, 2]", output: "5", explanation: "Candies = [2, 1, 2] -> sum 5." },
      { input: "ratings = [1, 2, 2]", output: "4", explanation: "Equal ratings allow drop: candies = [1, 2, 1] -> sum 4!" },
    ],
    constraints: ["n == ratings.length", "1 <= n <= 2 * 10^4", "0 <= ratings[i] <= 2 * 10^4"],
    hints: [
      "Trying to satisfy LEFT neighbors AND RIGHT neighbors simultaneously in one pass gets messy on descending peaks.",
      "Decompose cleanly into TWO single-direction greedy passes on 'candies = Array(n).fill(1)'! Pass 1 (left -> right): enforce 'if (ratings[i] > ratings[i-1]) candies[i] = candies[i-1] + 1'. Pass 2 (right -> left): enforce 'if (ratings[i] > ratings[i+1]) candies[i] = Math.max(candies[i], candies[i+1] + 1)'!",
    ],
    approaches: {
      brute: { name: "Repeated Fix Relaxation", time: "O(n^2)", space: "O(n)", summary: "Propagates downhill adjustments repeatedly." },
      optimal: { name: "Two-Pass Greedy Slope (or O(1) Valley-Peak)", time: "O(n)", space: "O(n)", summary: "Enforce left constraints forward, then max-combine right constraints backward." },
      pitfall: "Writing 'candies[i] = candies[i+1] + 1' WITHOUT 'Math.max(candies[i], ...)' in Pass 2 destroys larger requirements built during Pass 1!",
    },
    dryRun: {
      title: "ratings = [1, 3, 2, 2, 1]",
      columns: ["Stage", "Candies Array", "Note"],
      steps: [
        ["Init", "[1, 1, 1, 1, 1]", "Minimum 1 candy each"],
        ["Pass 1 (L->R)", "[1, 2, 1, 1, 1]", "Index 1 > Index 0 -> 2"],
        ["Pass 2 (R->L)", "[1, 2, 1, 2, 1]", "Idx3 > Idx4 -> max(1, 2)=2; Idx1 > Idx2 -> max(2, 1+1)=2!"],
        ["Sum", "1+2+1+2+1 = 7", "Optimal 7 candies!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} ratings
 * @return {number}
 */
function candyDistribution(ratings) {
  
}`,
      c: `int candyDistribution(int* ratings, int n) {
    // Two-pass greedy on candies[n] initialized to 1!
    return n;
}`,
      python: `def candy_distribution(ratings: list[int]) -> int:
    n = len(ratings)
    candies = [1] * n
    return sum(candies)`,
    },
    solution: {
      javascript: `function candyDistribution(ratings) {
  const n = ratings.length;
  const candies = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
  }
  let total = candies[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    }
    total += candies[i];
  }
  return total;
}`,
      c: `#include <stdlib.h>
int candyDistribution(int* r, int n) {
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) c[i] = 1;
    for (int i = 1; i < n; i++) if (r[i] > r[i-1]) c[i] = c[i-1] + 1;
    int total = c[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        if (r[i] > r[i+1] && c[i+1] + 1 > c[i]) c[i] = c[i+1] + 1;
        total += c[i];
    }
    free(c);
    return total;
}`,
      python: `def candy_distribution(ratings: list[int]) -> int:
    n = len(ratings)
    c = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            c[i] = c[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            c[i] = max(c[i], c[i + 1] + 1)
    return sum(c)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 0, 2]], expected: 5, inputDisplay: "[1,0,2]" },
      { label: "Equal Drop Trap", args: [[1, 2, 2]], expected: 4, inputDisplay: "[1,2,2]" },
      { label: "Peak Asymmetric", args: [[1, 3, 2, 2, 1]], expected: 7, inputDisplay: "[1,3,2,2,1]" },
      { label: "Strictly Rising", args: [[1, 2, 3, 4]], expected: 10, inputDisplay: "[1,2,3,4]", hidden: true },
      { label: "All Equal", args: [[5, 5, 5, 5]], expected: 4, inputDisplay: "[5,5,5,5]", hidden: true },
      { label: "Single Child", args: [[10]], expected: 1, inputDisplay: "[10]", hidden: true },
    ],
    mcq: {
      question: "On 'ratings = [1, 2, 2]', why is '[1, 2, 1]' valid (yielding 4 candies instead of 5)?",
      options: [
        "Adjacent children with EQUAL ratings (2 == 2) have NO constraint requiring equal candies — child 2 cleanly resets down to minimum 1!",
        "Because child 1 keeps minimum 1",
        "Because rating 2 is even",
        "Because equal neighbors require 0 candies",
      ],
      answer: "Adjacent children with EQUAL ratings (2 == 2) have NO constraint requiring equal candies — child 2 cleanly resets down to minimum 1!",
      explanation: "Strict inequality '>' only applies between strictly higher and lower neighbors!",
    },
  },
];
