// CnatCode Module 2 Track B — 16 Sliding Window Problems (011_002)
const MOD2 = "011_002_cnatcode-two-pointers-sliding-window-and-binary-search";

export const PROBLEMS_MOD2_SW = [
  {
    slug: "max-average-subarray-k",
    moduleSlug: MOD2,
    title: "Maximum Average Subarray I",
    trackTag: "CNAT Code · Fixed Sliding Window",
    difficulty: "Easy",
    pattern: "Fixed Window Sum of Size k",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "44%",
    fnName: "findMaxAverageFixed",
    compareMode: "exact",
    statement: "Given an integer array nums and an integer k, find a contiguous subarray whose length equals k that achieves the maximum average value, and return that maximum average.",
    examples: [
      { input: "nums = [1, 12, -5, -6, 50, 3], k = 4", output: "12.75", explanation: "Subarray [12, -5, -6, 50] has sum 51 and average 51 / 4 = 12.75." },
      { input: "nums = [5], k = 1", output: "5", explanation: "Single element window [5] averages 5." },
    ],
    constraints: ["1 <= k <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: [
      "Compute the sum of the first k elements first.",
      "Slide forward by adding nums[i] (entering right) and subtracting nums[i - k] (leaving left) instead of summing k items again.",
    ],
    approaches: {
      brute: { name: "Nested Loop per Window", time: "O(n * k)", space: "O(1)", summary: "Re-sums k values at every start index." },
      optimal: { name: "Fixed Window Delta Update", time: "O(n)", space: "O(1)", summary: "Maintain running window sum adding one element and dropping one element." },
      pitfall: "Initializing maxSum = 0 fails when every number in nums is negative! Always initialize maxSum = firstWindowSum.",
    },
    dryRun: {
      title: "nums = [1, 12, -5, -6, 50, 3], k = 4",
      columns: ["Window Range", "Sum Update", "sum", "maxSum"],
      steps: [
        ["[0..3]", "1 + 12 - 5 - 6", "2", "2"],
        ["[1..4]", "2 + 50 - 1", "51", "51"],
        ["[2..5]", "51 + 3 - 12", "42", "51 -> avg 12.75"],
      ],
    },
    starter: {
      javascript: `function findMaxAverageFixed(nums, k) {\n  \n}`,
      c: `double findMaxAverageFixed(int* nums, int n, int k) { return 0.0; }`,
      python: `def find_max_average_fixed(nums: list[int], k: int) -> float:\n    return 0.0`,
    },
    solution: {
      javascript: `function findMaxAverageFixed(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    if (sum > best) best = sum;
  }
  return best / k;
}`,
      c: `double findMaxAverageFixed(int* nums, int n, int k) {
    long long sum = 0;
    for (int i = 0; i < k; i++) sum += nums[i];
    long long best = sum;
    for (int i = k; i < n; i++) {
        sum += nums[i] - nums[i - k];
        if (sum > best) best = sum;
    }
    return (double)best / k;
}`,
      python: `def find_max_average_fixed(nums: list[int], k: int) -> float:
    win = sum(nums[:k])
    best = win
    for i in range(k, len(nums)):
        win += nums[i] - nums[i - k]
        if win > best:
            best = win
    return best / k`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 12, -5, -6, 50, 3], 4], expected: 12.75, inputDisplay: "nums=[1,12,-5,-6,50,3], k=4" },
      { label: "Sample 2", args: [[5], 1], expected: 5, inputDisplay: "nums=[5], k=1" },
      { label: "All Negatives", args: [[-10, -2, -4, -8], 2], expected: -3, inputDisplay: "nums=[-10,-2,-4,-8], k=2" },
      { label: "Exact Half", args: [[0, 4, 0, 3, 2], 2], expected: 2.5, inputDisplay: "nums=[0,4,0,3,2], k=2", hidden: true },
      { label: "Whole Array", args: [[2, 4, 6, 8], 4], expected: 5, inputDisplay: "nums=[2,4,6,8], k=4", hidden: true },
      { label: "Quarter Avg", args: [[-1, 0, 1, 1, 2, -2], 4], expected: 1, inputDisplay: "nums=[-1,0,1,1,2,-2], k=4", hidden: true },
    ],
    mcq: {
      question: "Why divide by k only at the end instead of dividing on every iteration?",
      options: [
        "Since k is constant, maximizing the sum maximizes the average with exact integer math",
        "Floating-point division overflows inside loops",
        "Window sums cannot be negative",
        "Dividing later reduces space complexity",
      ],
      answer: "Since k is constant, maximizing the sum maximizes the average with exact integer math",
      explanation: "Comparing integer sums eliminates repeated division and precision drift until the final return!",
    },
  },
  {
    slug: "subarrays-size-k-avg-threshold",
    moduleSlug: MOD2,
    title: "Subarrays of Size K with Average >= Threshold",
    trackTag: "CNAT Code · Fixed Sliding Window",
    difficulty: "Medium",
    pattern: "Fixed Window Sum Target",
    companies: ["LinkedIn", "Amazon", "Adobe"],
    acceptance: "68%",
    fnName: "numOfSubarraysThreshold",
    compareMode: "exact",
    statement: "Given an integer array arr and two integers k and threshold, return the total count of contiguous subarrays of length k whose average is greater than or equal to threshold.",
    examples: [
      { input: "arr = [2, 2, 2, 2, 5, 5, 5, 8], k = 3, threshold = 4", output: "3", explanation: "Subarrays [2,5,5], [5,5,5], and [5,5,8] have averages 4, 5, and 6." },
      { input: "arr = [11, 13, 17, 23, 29, 31, 7, 5, 2, 3], k = 3, threshold = 5", output: "6", explanation: "The first 6 windows of size 3 average at least 5." },
    ],
    constraints: ["1 <= arr.length <= 10^5", "1 <= k <= arr.length", "0 <= threshold <= 10^4"],
    hints: [
      "Rewriting average >= threshold avoids floating point division: sum >= k * threshold!",
      "Slide a size-k window in one pass and increment count whenever winSum >= targetSum.",
    ],
    approaches: {
      brute: { name: "Slice and Sum Per Window", time: "O(n * k)", space: "O(1)", summary: "Loops k times per index." },
      optimal: { name: "Fixed Window Integer Comparison", time: "O(n)", space: "O(1)", summary: "Maintain running integer sum vs k * threshold." },
      pitfall: "Using floating-point averages can introduce rounding surprises when target is near exact boundary; multiply k * threshold instead.",
    },
    dryRun: {
      title: "arr = [2, 2, 2, 2, 5, 5, 5, 8], k = 3, targetSum = 12",
      columns: ["Index i", "Window Ending at i", "winSum", "winSum >= 12?"],
      steps: [
        ["2", "[2, 2, 2]", "6", "No (count=0)"],
        ["5", "[2, 5, 5]", "12", "Yes! (count=1)"],
        ["6", "[5, 5, 5]", "15", "Yes! (count=2)"],
        ["7", "[5, 5, 8]", "18", "Yes! (count=3)"],
      ],
    },
    starter: {
      javascript: `function numOfSubarraysThreshold(arr, k, threshold) {\n  \n}`,
      c: `int numOfSubarraysThreshold(int* arr, int n, int k, int threshold) { return 0; }`,
      python: `def num_of_subarrays_threshold(arr: list[int], k: int, threshold: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numOfSubarraysThreshold(arr, k, threshold) {
  const target = k * threshold;
  let win = 0, count = 0;
  for (let i = 0; i < arr.length; i++) {
    win += arr[i];
    if (i >= k) win -= arr[i - k];
    if (i >= k - 1 && win >= target) count++;
  }
  return count;
}`,
      c: `int numOfSubarraysThreshold(int* arr, int n, int k, int threshold) {
    long long target = (long long)k * threshold;
    long long win = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        win += arr[i];
        if (i >= k) win -= arr[i - k];
        if (i >= k - 1 && win >= target) count++;
    }
    return count;
}`,
      python: `def num_of_subarrays_threshold(arr: list[int], k: int, threshold: int) -> int:
    target = k * threshold
    win = count = 0
    for i, val in enumerate(arr):
        win += val
        if i >= k:
            win -= arr[i - k]
        if i >= k - 1 and win >= target:
            count += 1
    return count`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 2, 2, 2, 5, 5, 5, 8], 3, 4], expected: 3, inputDisplay: "arr=[2,2,2,2,5,5,5,8], k=3, thresh=4" },
      { label: "Sample 2", args: [[11, 13, 17, 23, 29, 31, 7, 5, 2, 3], 3, 5], expected: 6, inputDisplay: "arr=[11..3], k=3, thresh=5" },
      { label: "Threshold Zero", args: [[0, 0, 0], 2, 0], expected: 2, inputDisplay: "arr=[0,0,0], k=2, thresh=0" },
      { label: "None Qualify", args: [[1, 1, 1, 1], 2, 5], expected: 0, inputDisplay: "arr=[1,1,1,1], k=2, thresh=5", hidden: true },
      { label: "k Equals N", args: [[4, 4, 4], 3, 4], expected: 1, inputDisplay: "arr=[4,4,4], k=3, thresh=4", hidden: true },
      { label: "k Equals 1", args: [[1, 5, 3, 6], 1, 4], expected: 2, inputDisplay: "arr=[1,5,3,6], k=1, thresh=4", hidden: true },
    ],
    mcq: {
      question: "When should you check if win >= target inside a single combined loop from i = 0?",
      options: ["Once i >= k - 1 (when the first full k-element window is formed)", "When i > k", "When i == 0", "Every single index including partial windows"],
      answer: "Once i >= k - 1 (when the first full k-element window is formed)",
      explanation: "Indices 0..k-1 have k items, so the first valid window completes at index k - 1!",
    },
  },
  {
    slug: "min-difference-highest-lowest-k",
    moduleSlug: MOD2,
    title: "Minimum Difference Between Highest and Lowest of K Scores",
    trackTag: "CNAT Code · Sort + Fixed Window",
    difficulty: "Easy",
    pattern: "Sort + Size-k Span Minimization",
    companies: ["Amazon", "Google", "Flipkart"],
    acceptance: "57%",
    fnName: "minimumDifferenceK",
    compareMode: "exact",
    statement: "Given a 0-indexed integer array nums representing student scores and an integer k, pick scores of any k students so that the difference between the highest and the lowest of those k scores is minimized. Return that minimum possible difference.",
    examples: [
      { input: "nums = [9, 4, 1, 7], k = 2", output: "2", explanation: "Sort -> [1, 4, 7, 9]. Picking [7, 9] yields 9 - 7 = 2." },
      { input: "nums = [90], k = 1", output: "0", explanation: "Picking 1 element gives max - min = 0." },
    ],
    constraints: ["1 <= k <= nums.length <= 1000", "0 <= nums[i] <= 10^5"],
    hints: [
      "Order does not matter when choosing a subset of k scores—only their spread matters.",
      "After sorting ascending, the closest k elements must form a contiguous block of length k!",
    ],
    approaches: {
      brute: { name: "Choose Any Subset of Size k", time: "O(C(n, k))", space: "O(k)", summary: "Exponential subset enumeration." },
      optimal: { name: "Sort + Sliding Window of Length k", time: "O(n log n)", space: "O(n)", summary: "Sort ascending and take min(sorted[i + k - 1] - sorted[i])." },
      pitfall: "In JavaScript, Array.prototype.sort() sorts strings lexicographically by default! Always pass (a, b) => a - b.",
    },
    dryRun: {
      title: "nums = [9, 4, 1, 7] -> sorted [1, 4, 7, 9], k = 2",
      columns: ["Window [i..i+k-1]", "High - Low", "Diff", "Best"],
      steps: [
        ["[1, 4]", "4 - 1", "3", "3"],
        ["[4, 7]", "7 - 4", "3", "3"],
        ["[7, 9]", "9 - 7", "2", "2 (Minimum)"],
      ],
    },
    starter: {
      javascript: `function minimumDifferenceK(nums, k) {\n  \n}`,
      c: `int minimumDifferenceK(int* nums, int n, int k) { return 0; }`,
      python: `def minimum_difference_k(nums: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minimumDifferenceK(nums, k) {
  if (k <= 1) return 0;
  const s = [...nums].sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i <= s.length - k; i++) {
    best = Math.min(best, s[i + k - 1] - s[i]);
  }
  return best;
}`,
      c: `#include <stdlib.h>
static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
int minimumDifferenceK(int* nums, int n, int k) {
    if (k <= 1) return 0;
    qsort(nums, n, sizeof(int), cmpInt);
    int best = nums[k - 1] - nums[0];
    for (int i = 1; i <= n - k; i++) {
        int diff = nums[i + k - 1] - nums[i];
        if (diff < best) best = diff;
    }
    return best;
}`,
      python: `def minimum_difference_k(nums: list[int], k: int) -> int:
    if k <= 1:
        return 0
    s = sorted(nums)
    return min(s[i + k - 1] - s[i] for i in range(len(s) - k + 1))`,
    },
    testCases: [
      { label: "Sample 1", args: [[9, 4, 1, 7], 2], expected: 2, inputDisplay: "nums=[9,4,1,7], k=2" },
      { label: "Sample 2", args: [[90], 1], expected: 0, inputDisplay: "nums=[90], k=1" },
      { label: "Duplicates", args: [[5, 5, 5, 1, 9], 3], expected: 0, inputDisplay: "nums=[5,5,5,1,9], k=3" },
      { label: "k = n", args: [[10, 2, 8, 4], 4], expected: 8, inputDisplay: "nums=[10,2,8,4], k=4", hidden: true },
      { label: "Best at Left", args: [[100, 1, 2, 3, 50], 3], expected: 2, inputDisplay: "nums=[100,1,2,3,50], k=3", hidden: true },
      { label: "Multi Digit", args: [[87, 68, 91, 86, 58], 2], expected: 1, inputDisplay: "nums=[87,68,91,86,58], k=2", hidden: true },
    ],
    mcq: {
      question: "Why must the optimal k elements be adjacent in the sorted array?",
      options: [
        "Skipping any middle element widens the gap between minimum and maximum without reducing count",
        "Sliding window requires unsorted order",
        "Adjacent elements always sum to k",
        "Duplicate scores cannot be adjacent",
      ],
      answer: "Skipping any middle element widens the gap between minimum and maximum without reducing count",
      explanation: "Replacing an outer element with a closer inner element strictly shrinks or keeps max - min equal!",
    },
  },
  {
    slug: "minimum-recolors-black-blocks",
    moduleSlug: MOD2,
    title: "Minimum Recolors to Get K Consecutive Black Blocks",
    trackTag: "CNAT Code · Fixed Window Count",
    difficulty: "Easy",
    pattern: "Fixed Window Character Count",
    companies: ["Google", "Microsoft", "Atlassian"],
    acceptance: "59%",
    fnName: "minimumRecolors",
    compareMode: "exact",
    statement: "You are given a 0-indexed string blocks of length n where each character is 'W' (white) or 'B' (black), and an integer k. In one operation you can recolor a 'W' block to 'B'. Return the minimum number of operations needed so that there is at least one contiguous block of k 'B' characters.",
    examples: [
      { input: 'blocks = "WBBWWBBWBW", k = 7', output: "3", explanation: 'Recoloring index 0, 3, 4 in "WBBWWBB" creates "BBBBBBB" in 3 steps.' },
      { input: 'blocks = "WBWBBBW", k = 2', output: "0", explanation: '"BB" already exists consecutively.' },
    ],
    constraints: ["1 <= k <= blocks.length <= 100", "blocks[i] is 'W' or 'B'."],
    hints: [
      "To make a specific substring of length k all 'B', you flip every 'W' inside that substring.",
      "Slide a fixed window of size k and count 'W' characters—the answer is the minimum count seen!",
    ],
    approaches: {
      brute: { name: "Count 'W' per Substring", time: "O(n * k)", space: "O(1)", summary: "Re-scans k chars at each offset." },
      optimal: { name: "Fixed Window White-Block Tracker", time: "O(n)", space: "O(1)", summary: "Maintain white count adding 'W' on right, subtracting 'W' leaving left." },
      pitfall: "Forgetting to check white === 0 early or forgetting i >= k - 1 boundary check skews minimum.",
    },
    dryRun: {
      title: 'blocks = "WBBWWBB", k = 4',
      columns: ["Window", "White Count", "Min Recolors"],
      steps: [
        ["WBBW", "2", "2"],
        ["BBWW", "2", "2"],
        ["BWWB", "2", "2"],
        ["WWBB", "2", "2 -> Return 2"],
      ],
    },
    starter: {
      javascript: `function minimumRecolors(blocks, k) {\n  \n}`,
      c: `int minimumRecolors(char* blocks, int k) { return 0; }`,
      python: `def minimum_recolors(blocks: str, k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minimumRecolors(blocks, k) {
  let whites = 0, best = k;
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i] === "W") whites++;
    if (i >= k && blocks[i - k] === "W") whites--;
    if (i >= k - 1 && whites < best) best = whites;
  }
  return best;
}`,
      c: `#include <string.h>
int minimumRecolors(char* blocks, int k) {
    int n = strlen(blocks), whites = 0, best = k;
    for (int i = 0; i < n; i++) {
        if (blocks[i] == 'W') whites++;
        if (i >= k && blocks[i - k] == 'W') whites--;
        if (i >= k - 1 && whites < best) best = whites;
    }
    return best;
}`,
      python: `def minimum_recolors(blocks: str, k: int) -> int:
    whites = 0
    best = k
    for i, ch in enumerate(blocks):
        if ch == "W":
            whites += 1
        if i >= k and blocks[i - k] == "W":
            whites -= 1
        if i >= k - 1 and whites < best:
            best = whites
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: ["WBBWWBBWBW", 7], expected: 3, inputDisplay: 'blocks="WBBWWBBWBW", k=7' },
      { label: "Sample 2", args: ["WBWBBBW", 2], expected: 0, inputDisplay: 'blocks="WBWBBBW", k=2' },
      { label: "All White", args: ["WWWW", 3], expected: 3, inputDisplay: 'blocks="WWWW", k=3' },
      { label: "All Black", args: ["BBBB", 4], expected: 0, inputDisplay: 'blocks="BBBB", k=4', hidden: true },
      { label: "Single Flip End", args: ["WWBBBBW", 5], expected: 1, inputDisplay: 'blocks="WWBBBBW", k=5', hidden: true },
      { label: "k = 1 With B", args: ["WWBW", 1], expected: 0, inputDisplay: 'blocks="WWBW", k=1', hidden: true },
    ],
    mcq: {
      question: "What does the sliding window count inside each size-k segment?",
      options: ["Number of 'W' characters that must be flipped to 'B'", "Number of total characters", "Distance between first and last 'B'", "Longest streak of alternating colors"],
      answer: "Number of 'W' characters that must be flipped to 'B'",
      explanation: "Each 'W' inside a size-k window costs exactly 1 recolor operation.",
    },
  },
  {
    slug: "minimum-size-subarray-sum",
    moduleSlug: MOD2,
    title: "Minimum Size Subarray Sum",
    trackTag: "CNAT Code · Variable Shrink Window",
    difficulty: "Medium",
    pattern: "Dynamic Two-Pointer Window",
    companies: ["Meta", "Amazon", "Goldman Sachs"],
    acceptance: "47%",
    fnName: "minSubArrayLenTarget",
    compareMode: "exact",
    statement: "Given an array of positive integers nums and a positive integer target, return the minimal length of a contiguous subarray whose sum is greater than or equal to target. If no such subarray exists, return 0.",
    examples: [
      { input: "target = 7, nums = [2, 3, 1, 2, 4, 3]", output: "2", explanation: "Subarray [4, 3] sums to 7 with minimal length 2." },
      { input: "target = 4, nums = [1, 4, 4]", output: "1", explanation: "[4] alone achieves sum >= 4." },
    ],
    constraints: ["1 <= target <= 10^9", "1 <= nums.length <= 10^5", "1 <= nums[i] <= 10^4"],
    hints: [
      "Expand right pointer r to grow sum until sum >= target.",
      "Once sum >= target, shrink left pointer l++ inside a while loop, updating minLen before subtracting nums[l].",
    ],
    approaches: {
      brute: { name: "All Subarrays", time: "O(n^2)", space: "O(1)", summary: "Checks every start/end pair." },
      optimal: { name: "Variable Shrinking Sliding Window", time: "O(n)", space: "O(1)", summary: "Because all numbers are positive, shrinking strictly decreases sum monotonically." },
      pitfall: "Forgetting to return 0 instead of Infinity when no subarray reaches target!",
    },
    dryRun: {
      title: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
      columns: ["l..r", "Window Values", "sum", "Action"],
      steps: [
        ["0..3", "[2, 3, 1, 2]", "8", ">=7! best=4 -> shrink l=1 (sum=6)"],
        ["1..4", "[3, 1, 2, 4]", "10", ">=7! best=4 -> shrink -> [4]=4 (stop at l=4)"],
        ["4..5", "[4, 3]", "7", ">=7! best=2 -> shrink l=5 (sum=3)"],
      ],
    },
    starter: {
      javascript: `function minSubArrayLenTarget(target, nums) {\n  \n}`,
      c: `int minSubArrayLenTarget(int target, int* nums, int n) { return 0; }`,
      python: `def min_sub_array_len_target(target: int, nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minSubArrayLenTarget(target, nums) {
  let l = 0, sum = 0, best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      best = Math.min(best, r - l + 1);
      sum -= nums[l++];
    }
  }
  return best === Infinity ? 0 : best;
}`,
      c: `int minSubArrayLenTarget(int target, int* nums, int n) {
    int l = 0, best = n + 1;
    long long sum = 0;
    for (int r = 0; r < n; r++) {
        sum += nums[r];
        while (sum >= target) {
            int len = r - l + 1;
            if (len < best) best = len;
            sum -= nums[l++];
        }
    }
    return best > n ? 0 : best;
}`,
      python: `def min_sub_array_len_target(target: int, nums: list[int]) -> int:
    l = 0
    total = 0
    best = len(nums) + 1
    for r, val in enumerate(nums):
        total += val
        while total >= target:
            best = min(best, r - l + 1)
            total -= nums[l]
            l += 1
    return 0 if best > len(nums) else best`,
    },
    testCases: [
      { label: "Sample 1", args: [7, [2, 3, 1, 2, 4, 3]], expected: 2, inputDisplay: "target=7, nums=[2,3,1,2,4,3]" },
      { label: "Sample 2", args: [4, [1, 4, 4]], expected: 1, inputDisplay: "target=4, nums=[1,4,4]" },
      { label: "Impossible", args: [11, [1, 1, 1, 1, 1]], expected: 0, inputDisplay: "target=11, nums=[1,1,1,1,1]" },
      { label: "Whole Array", args: [15, [1, 2, 3, 4, 5]], expected: 5, inputDisplay: "target=15, nums=[1,2,3,4,5]", hidden: true },
      { label: "Last Element Solo", args: [10, [1, 1, 1, 10]], expected: 1, inputDisplay: "target=10, nums=[1,1,1,10]", hidden: true },
      { label: "Exact Match", args: [6, [2, 2, 2, 3]], expected: 3, inputDisplay: "target=6, nums=[2,2,2,3]", hidden: true },
    ],
    mcq: {
      question: "Why does variable sliding window fail if nums may contain negative integers?",
      options: [
        "Shrinking the left end could actually increase the window sum instead of shrinking it",
        "Negative integers break loop indices",
        "Prefix sums cannot contain negatives",
        "Space complexity grows to O(n^2)",
      ],
      answer: "Shrinking the left end could actually increase the window sum instead of shrinking it",
      explanation: "Monotonicity (dropping left strictly shrinks sum) relies on positive elements.",
    },
  },
  {
    slug: "longest-ones-flip-k",
    moduleSlug: MOD2,
    title: "Max Consecutive Ones III (Flip At Most K Zeros)",
    trackTag: "CNAT Code · At-Most-K Zeros Window",
    difficulty: "Medium",
    pattern: "Dynamic Constraint Sliding Window",
    companies: ["Meta", "Google", "DoorDash"],
    acceptance: "64%",
    fnName: "longestOnesFlipK",
    compareMode: "exact",
    statement: "Given a binary array nums containing only 0s and 1s, and an integer k, return the maximum length of a contiguous subarray containing only 1s after flipping at most k zeros.",
    examples: [
      { input: "nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2", output: "6", explanation: "Flip zeros at index 4 and 5 -> [1,1,1,0,0,1,1,1,1,1,1] has 6 consecutive ones (index 5..10)." },
      { input: "nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3", output: "10", explanation: "Longest valid stretch spans 10 elements." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "nums[i] is 0 or 1", "0 <= k <= nums.length"],
    hints: [
      "Flipping at most k zeros simply means maintaining a window [l..r] whose zero count <= k!",
      "Expand r; while zeros > k, increment l and decrement zeros whenever nums[l] was 0.",
    ],
    approaches: {
      brute: { name: "Count Zeros Every Subarray", time: "O(n^2)", space: "O(1)", summary: "Too slow for 10^5 elements." },
      optimal: { name: "Two-Pointer Zero-Budget Window", time: "O(n)", space: "O(1)", summary: "Keep window valid with at most k zeros; track max(r - l + 1)." },
      pitfall: "Shrinking the window BEFORE checking length or shrinking even when zeros <= k misses longer windows!",
    },
    dryRun: {
      title: "nums = [1, 1, 0, 0, 1, 1], k = 1",
      columns: ["l..r", "zeros", "Valid (zeros<=1)?", "bestLen"],
      steps: [
        ["0..2", "1", "Yes ([1,1,0])", "3"],
        ["0..3", "2", "No -> shrink l to 3 (zeros=1)", "3"],
        ["3..5", "1", "Yes ([0,1,1])", "3"],
      ],
    },
    starter: {
      javascript: `function longestOnesFlipK(nums, k) {\n  \n}`,
      c: `int longestOnesFlipK(int* nums, int n, int k) { return 0; }`,
      python: `def longest_ones_flip_k(nums: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function longestOnesFlipK(nums, k) {
  let l = 0, zeros = 0, best = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === 0) zeros++;
    while (zeros > k) {
      if (nums[l++] === 0) zeros--;
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
      c: `int longestOnesFlipK(int* nums, int n, int k) {
    int l = 0, zeros = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (nums[r] == 0) zeros++;
        while (zeros > k) {
            if (nums[l++] == 0) zeros--;
        }
        int len = r - l + 1;
        if (len > best) best = len;
    }
    return best;
}`,
      python: `def longest_ones_flip_k(nums: list[int], k: int) -> int:
    l = zeros = best = 0
    for r, val in enumerate(nums):
        if val == 0:
            zeros += 1
        while zeros > k:
            if nums[l] == 0:
                zeros -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2], expected: 6, inputDisplay: "nums=[1,1,1,0,0,0,1,1,1,1,0], k=2" },
      { label: "Sample 2", args: [[0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3], expected: 10, inputDisplay: "nums=[0..1], k=3" },
      { label: "k = 0 Strict", args: [[1, 0, 1, 1, 0], 0], expected: 2, inputDisplay: "nums=[1,0,1,1,0], k=0" },
      { label: "All Zeros Flip All", args: [[0, 0, 0, 0], 4], expected: 4, inputDisplay: "nums=[0,0,0,0], k=4", hidden: true },
      { label: "All Zeros k=0", args: [[0, 0, 0], 0], expected: 0, inputDisplay: "nums=[0,0,0], k=0", hidden: true },
      { label: "Single 1", args: [[1], 0], expected: 1, inputDisplay: "nums=[1], k=0", hidden: true },
    ],
    mcq: {
      question: "How is flipping at most k zeros modeled cleanly without modifying the array?",
      options: [
        "Find the longest subarray whose count of zeros does not exceed k",
        "Count consecutive pairs of ones",
        "Prefix sum of ones divided by k",
        "Sort zeros to the back first",
      ],
      answer: "Find the longest subarray whose count of zeros does not exceed k",
      explanation: "Any subarray with <= k zeros can become all 1s cleanly by spending at most k flips!",
    },
  },
  {
    slug: "longest-repeating-character-replacement",
    moduleSlug: MOD2,
    title: "Longest Repeating Character Replacement",
    trackTag: "CNAT Code · Majority Freq Window",
    difficulty: "Medium",
    pattern: "Frequency Tracked Sliding Window",
    companies: ["Google", "Amazon", "Uber"],
    acceptance: "55%",
    fnName: "characterReplacement",
    compareMode: "exact",
    statement: "You are given an uppercase English string s and an integer k. In one operation you may change any character of s to another uppercase English letter, at most k times. Return the length of the longest substring containing the same letter after performing at most k replacements.",
    examples: [
      { input: 's = "ABAB", k = 2', output: "4", explanation: "Replace both 'A's with 'B's (or vice versa) -> 'BBBB'." },
      { input: 's = "AABABBA", k = 1', output: "4", explanation: "Substring 'AABA' (flipping B -> A) gives 'AAAA' of length 4." },
    ],
    constraints: ["1 <= s.length <= 10^5", "s consists only of uppercase letters A-Z", "0 <= k <= s.length"],
    hints: [
      "Inside any window [l..r], how many characters must be replaced to match its most frequent letter?",
      "Replacements needed = (r - l + 1) - maxFreq! While replacements needed > k, shrink l++.",
    ],
    approaches: {
      brute: { name: "Try All 26 Target Letters Separately", time: "O(26 * n)", space: "O(1)", summary: "Valid, 26 separate windows." },
      optimal: { name: "Single Pass Historical MaxFreq Window", time: "O(n)", space: "O(1)", summary: "Maintain 26-bucket frequency array and running maxFreq; never need to shrink maxFreq down." },
      pitfall: "Computing replacements without subtracting maxFreq (or misindexing ch.charCodeAt(0) - 65).",
    },
    dryRun: {
      title: 's = "AABABBA", k = 1',
      columns: ["l..r", "Substring", "maxFreq", "windowLen - maxFreq <= 1?"],
      steps: [
        ["0..3", "AABA", "3 ('A')", "4 - 3 = 1 <= 1 (best=4)"],
        ["0..4", "AABAB", "3 ('A')", "5 - 3 = 2 > 1 -> l=1"],
        ["1..4", "ABAB", "3", "4 - 3 = 1 (best=4)"],
      ],
    },
    starter: {
      javascript: `function characterReplacement(s, k) {\n  \n}`,
      c: `int characterReplacement(char* s, int k) { return 0; }`,
      python: `def character_replacement(s: str, k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function characterReplacement(s, k) {
  const freq = new Int32Array(26);
  let l = 0, maxFreq = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    const idx = s.charCodeAt(r) - 65;
    maxFreq = Math.max(maxFreq, ++freq[idx]);
    while (r - l + 1 - maxFreq > k) {
      freq[s.charCodeAt(l++) - 65]--;
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
      c: `#include <string.h>
int characterReplacement(char* s, int k) {
    int freq[26] = {0}, l = 0, maxFreq = 0, best = 0, n = strlen(s);
    for (int r = 0; r < n; r++) {
        int c = s[r] - 'A';
        if (++freq[c] > maxFreq) maxFreq = freq[c];
        while (r - l + 1 - maxFreq > k) {
            freq[s[l++] - 'A']--;
        }
        int len = r - l + 1;
        if (len > best) best = len;
    }
    return best;
}`,
      python: `def character_replacement(s: str, k: int) -> int:
    freq = [0] * 26
    l = max_freq = best = 0
    for r, ch in enumerate(s):
        idx = ord(ch) - 65
        freq[idx] += 1
        max_freq = max(max_freq, freq[idx])
        while r - l + 1 - max_freq > k:
            freq[ord(s[l]) - 65] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: ["ABAB", 2], expected: 4, inputDisplay: 's="ABAB", k=2' },
      { label: "Sample 2", args: ["AABABBA", 1], expected: 4, inputDisplay: 's="AABABBA", k=1' },
      { label: "Zero Flips", args: ["ABBBC", 0], expected: 3, inputDisplay: 's="ABBBC", k=0' },
      { label: "Single Char", args: ["Z", 5], expected: 1, inputDisplay: 's="Z", k=5', hidden: true },
      { label: "All Distinct", args: ["ABCD", 1], expected: 2, inputDisplay: 's="ABCD", k=1', hidden: true },
      { label: "All Same", args: ["AAAAA", 2], expected: 5, inputDisplay: 's="AAAAA", k=2', hidden: true },
    ],
    mcq: {
      question: "Why is it valid NOT to recompute maxFreq downward when shrinking l?",
      options: [
        "Only a strictly larger maxFreq can ever beat our existing best window length",
        "Counts never decrease in sliding window",
        "The array is sorted alphabetically",
        "Only 'A' and 'B' exist",
      ],
      answer: "Only a strictly larger maxFreq can ever beat our existing best window length",
      explanation: "Window length = maxFreq + k at maximum, so overestimating maxFreq preserves the exact global optimum!",
    },
  },
  {
    slug: "fruit-into-baskets",
    moduleSlug: MOD2,
    title: "Fruit Into Baskets (Longest Subarray At Most 2 Types)",
    trackTag: "CNAT Code · At-Most-2 Distinct Window",
    difficulty: "Medium",
    pattern: "Hash Map Sliding Window",
    companies: ["Google", "Amazon", "TikTok"],
    acceptance: "45%",
    fnName: "totalFruitBaskets",
    compareMode: "exact",
    statement: "Given an integer array fruits where fruits[i] represents the tree type at position i, you own two baskets and each basket can hold only ONE distinct fruit type (with unlimited quantity). Starting at any tree and picking 1 fruit moving right until forced to stop, return the maximum number of fruits you can collect.",
    examples: [
      { input: "fruits = [1, 2, 1]", output: "3", explanation: "All 3 trees fit into 2 baskets (types 1 and 2)." },
      { input: "fruits = [1, 2, 3, 2, 2]", output: "4", explanation: "Start at index 1 -> [2, 3, 2, 2] picks 4 fruits." },
    ],
    constraints: ["1 <= fruits.length <= 10^5", "0 <= fruits[i] < fruits.length"],
    hints: [
      "Strip away the story: this asks for the LONGEST contiguous subarray containing AT MOST 2 distinct numbers!",
      "Use a frequency Map on window [l..r]: while map.size > 2, decrement fruits[l] and delete keys hitting 0.",
    ],
    approaches: {
      brute: { name: "Restart From Every Tree", time: "O(n^2)", space: "O(1)", summary: "Walks right until 3rd type appears." },
      optimal: { name: "At-Most-2 Map Window", time: "O(n)", space: "O(1)", summary: "Map holds at most 3 keys briefly, sliding O(n) overall." },
      pitfall: "Forgetting to delete the key from the Map when its count reaches 0 leaves map.size === 3 forever!",
    },
    dryRun: {
      title: "fruits = [1, 2, 3, 2, 2]",
      columns: ["l..r", "Basket Map", "Valid (<=2)?", "best"],
      steps: [
        ["0..1", "{1:1, 2:1}", "Yes", "2"],
        ["0..2", "{1:1, 2:1, 3:1}", "Size=3 -> drop l=0 -> {2:1, 3:1}", "2"],
        ["1..4", "{2:3, 3:1}", "Yes", "4 (Maximum)"],
      ],
    },
    starter: {
      javascript: `function totalFruitBaskets(fruits) {\n  \n}`,
      c: `int totalFruitBaskets(int* fruits, int n) { return 0; }`,
      python: `def total_fruit_baskets(fruits: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function totalFruitBaskets(fruits) {
  const map = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < fruits.length; r++) {
    map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);
    while (map.size > 2) {
      const c = map.get(fruits[l]) - 1;
      if (c === 0) map.delete(fruits[l]);
      else map.set(fruits[l], c);
      l++;
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
      c: `#include <stdlib.h>
int totalFruitBaskets(int* fruits, int n) {
    int* count = (int*)calloc(n + 5, sizeof(int));
    int l = 0, distinct = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (count[fruits[r]]++ == 0) distinct++;
        while (distinct > 2) {
            if (--count[fruits[l++]] == 0) distinct--;
        }
        int len = r - l + 1;
        if (len > best) best = len;
    }
    free(count);
    return best;
}`,
      python: `def total_fruit_baskets(fruits: list[int]) -> int:
    counts = {}
    l = best = 0
    for r, f in enumerate(fruits):
        counts[f] = counts.get(f, 0) + 1
        while len(counts) > 2:
            left_f = fruits[l]
            counts[left_f] -= 1
            if counts[left_f] == 0:
                del counts[left_f]
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 1]], expected: 3, inputDisplay: "fruits=[1,2,1]" },
      { label: "Sample 2", args: [[1, 2, 3, 2, 2]], expected: 4, inputDisplay: "fruits=[1,2,3,2,2]" },
      { label: "Three Types Start", args: [[0, 1, 2, 2]], expected: 3, inputDisplay: "fruits=[0,1,2,2]" },
      { label: "One Fruit", args: [[7]], expected: 1, inputDisplay: "fruits=[7]", hidden: true },
      { label: "All Same", args: [[4, 4, 4, 4]], expected: 4, inputDisplay: "fruits=[4,4,4,4]", hidden: true },
      { label: "Alternating Long", args: [[3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4]], expected: 5, inputDisplay: "fruits=[3..4]", hidden: true },
    ],
    mcq: {
      question: "What problem is Fruit Into Baskets mathematically equivalent to?",
      options: [
        "Longest contiguous subarray with at most 2 distinct elements",
        "Longest strictly increasing subsequence",
        "Sorting fruits by frequency",
        "Minimum window containing all distinct fruits",
      ],
      answer: "Longest contiguous subarray with at most 2 distinct elements",
      explanation: "Recognizing disguised 'At Most K Distinct' window problems unlocks tons of interview variations!",
    },
  },
  {
    slug: "permutation-in-string",
    moduleSlug: MOD2,
    title: "Permutation in String",
    trackTag: "CNAT Code · Fixed Anagram Window",
    difficulty: "Medium",
    pattern: "26-Letter Frequency Matching",
    companies: ["Microsoft", "Meta", "Oracle"],
    acceptance: "45%",
    fnName: "checkPermutationInclusion",
    compareMode: "exact",
    statement: "Given two lowercase strings s1 and s2, return true if s2 contains a permutation (anagram) of s1 as one of its contiguous substrings, or false otherwise.",
    examples: [
      { input: 's1 = "ab", s2 = "eidbaooo"', output: "true", explanation: 's2 contains "ba", a permutation of "ab".' },
      { input: 's1 = "ab", s2 = "eidboaoo"', output: "false", explanation: 'No contiguous window of length 2 in s2 matches "ab" frequencies.' },
    ],
    constraints: ["1 <= s1.length, s2.length <= 10^4", "s1 and s2 contain lowercase English letters."],
    hints: [
      "A permutation has the EXACT length s1.length and identical character counts across 'a'..'z'.",
      "Track matches across all 26 buckets as a fixed window of size s1.length slides along s2!",
    ],
    approaches: {
      brute: { name: "Sort Every Substring of s2", time: "O((n - m) * m log m)", space: "O(m)", summary: "Re-sorts substring per index." },
      optimal: { name: "Sliding 26-Bucket Diff Tracker", time: "O(n)", space: "O(1)", summary: "Maintains target[26] vs win[26] and checks matches === 26 in O(1) per slide." },
      pitfall: "Forgetting to return false right away when s1.length > s2.length!",
    },
    dryRun: {
      title: 's1 = "ab" (len 2), s2 = "eidbaooo"',
      columns: ["Window in s2", "Matches/26", "Permutation?"],
      steps: [
        ['"ei"', "22", "No"],
        ['"db"', "24", "No"],
        ['"ba"', "26", "Yes! Return true"],
      ],
    },
    starter: {
      javascript: `function checkPermutationInclusion(s1, s2) {\n  \n}`,
      c: `#include <stdbool.h>\nbool checkPermutationInclusion(char* s1, char* s2) { return false; }`,
      python: `def check_permutation_inclusion(s1: str, s2: str) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function checkPermutationInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const need = new Int32Array(26), win = new Int32Array(26);
  for (let i = 0; i < s1.length; i++) {
    need[s1.charCodeAt(i) - 97]++;
    win[s2.charCodeAt(i) - 97]++;
  }
  const same = () => {
    for (let i = 0; i < 26; i++) if (need[i] !== win[i]) return false;
    return true;
  };
  if (same()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    win[s2.charCodeAt(i) - 97]++;
    win[s2.charCodeAt(i - s1.length) - 97]--;
    if (same()) return true;
  }
  return false;
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool checkPermutationInclusion(char* s1, char* s2) {
    int m = strlen(s1), n = strlen(s2);
    if (m > n) return false;
    int need[26] = {0}, win[26] = {0};
    for (int i = 0; i < m; i++) { need[s1[i] - 'a']++; win[s2[i] - 'a']++; }
    for (int i = m; i <= n; i++) {
        bool ok = true;
        for (int c = 0; c < 26; c++) if (need[c] != win[c]) { ok = false; break; }
        if (ok) return true;
        if (i < n) {
            win[s2[i] - 'a']++;
            win[s2[i - m] - 'a']--;
        }
    }
    return false;
}`,
      python: `def check_permutation_inclusion(s1: str, s2: str) -> bool:
    m, n = len(s1), len(s2)
    if m > n:
        return False
    need = [0] * 26
    win = [0] * 26
    for i in range(m):
        need[ord(s1[i]) - 97] += 1
        win[ord(s2[i]) - 97] += 1
    if need == win:
        return True
    for i in range(m, n):
        win[ord(s2[i]) - 97] += 1
        win[ord(s2[i - m]) - 97] -= 1
        if need == win:
            return True
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: ["ab", "eidbaooo"], expected: true, inputDisplay: 's1="ab", s2="eidbaooo"' },
      { label: "Sample 2", args: ["ab", "eidboaoo"], expected: false, inputDisplay: 's1="ab", s2="eidboaoo"' },
      { label: "s1 Longer", args: ["abcd", "ab"], expected: false, inputDisplay: 's1="abcd", s2="ab"' },
      { label: "End Match", args: ["adc", "dcda"], expected: true, inputDisplay: 's1="adc", s2="dcda"', hidden: true },
      { label: "Single Char", args: ["a", "a"], expected: true, inputDisplay: 's1="a", s2="a"', hidden: true },
      { label: "Repeated Chars", args: ["aab", "cbaba"], expected: true, inputDisplay: 's1="aab", s2="cbaba"', hidden: true },
    ],
    mcq: {
      question: "Checking 26 array slots on each slide gives what overall time complexity?",
      options: ["O(26 * n) = O(n)", "O(n^2)", "O(n * m)", "O(m!)"],
      answer: "O(26 * n) = O(n)",
      explanation: "Because alphabet size 26 is fixed and constant, scanning 26 ints is O(1) per character!",
    },
  },
  {
    slug: "find-all-anagrams-in-string",
    moduleSlug: MOD2,
    title: "Find All Anagrams in a String",
    trackTag: "CNAT Code · Collect Anagram Starts",
    difficulty: "Medium",
    pattern: "Fixed Window Frequency Array",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "51%",
    fnName: "findAllAnagrams",
    compareMode: "exact",
    statement: "Given two lowercase strings s and p, return an array of all start indices of p's anagrams within s in ascending order.",
    examples: [
      { input: 's = "cbaebabacd", p = "abc"', output: "[0, 6]", explanation: '"cba" at 0 and "bac" at 6 are anagrams of "abc".' },
      { input: 's = "abab", p = "ab"', output: "[0, 1, 2]", explanation: '"ab", "ba", and "ab" all match.' },
    ],
    constraints: ["1 <= s.length, p.length <= 3 * 10^4", "Lowercase English letters only."],
    hints: [
      "Same fixed window mechanics as Permutation in String, except keep collecting every valid start index instead of returning true early!",
      "Keep win of fixed length p.length and check 26-bucket equality at each step.",
    ],
    approaches: {
      brute: { name: "Sort Every Substring", time: "O(n * m log m)", space: "O(m)", summary: "Repeated sorting per offset." },
      optimal: { name: "26-Bucket Fixed Sliding Window", time: "O(n)", space: "O(1)", summary: "Single pass collecting every start index i - m + 1 where win equals need." },
      pitfall: "When i starts at index m, the left boundary of the current window is i - m + 1 (not i - m)!",
    },
    dryRun: {
      title: 's = "cbaebabacd", p = "abc"',
      columns: ["Start", "Window", "Equal Counts?", "ans"],
      steps: [
        ["0", '"cba"', "Yes", "[0]"],
        ["1..5", '"bae", "aeb", ...', "No", "[0]"],
        ["6", '"bac"', "Yes", "[0, 6]"],
      ],
    },
    starter: {
      javascript: `function findAllAnagrams(s, p) {\n  \n}`,
      c: `#include <stdlib.h>\nint* findAllAnagrams(char* s, char* p, int* returnSize) { *returnSize = 0; return NULL; }`,
      python: `def find_all_anagrams(s: str, p: str) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function findAllAnagrams(s, p) {
  const res = [], m = p.length, n = s.length;
  if (m > n) return res;
  const need = new Int32Array(26), win = new Int32Array(26);
  for (let i = 0; i < m; i++) {
    need[p.charCodeAt(i) - 97]++;
    win[s.charCodeAt(i) - 97]++;
  }
  const eq = () => {
    for (let i = 0; i < 26; i++) if (need[i] !== win[i]) return false;
    return true;
  };
  if (eq()) res.push(0);
  for (let i = m; i < n; i++) {
    win[s.charCodeAt(i) - 97]++;
    win[s.charCodeAt(i - m) - 97]--;
    if (eq()) res.push(i - m + 1);
  }
  return res;
}`,
      c: `#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
int* findAllAnagrams(char* s, char* p, int* returnSize) {
    int n = strlen(s), m = strlen(p);
    int* res = (int*)malloc(sizeof(int) * (n + 1));
    *returnSize = 0;
    if (m > n) return res;
    int need[26] = {0}, win[26] = {0};
    for (int i = 0; i < m; i++) { need[p[i] - 'a']++; win[s[i] - 'a']++; }
    for (int i = m; i <= n; i++) {
        bool ok = true;
        for (int c = 0; c < 26; c++) if (need[c] != win[c]) { ok = false; break; }
        if (ok) res[(*returnSize)++] = i - m;
        if (i < n) { win[s[i] - 'a']++; win[s[i - m] - 'a']--; }
    }
    return res;
}`,
      python: `def find_all_anagrams(s: str, p: str) -> list[int]:
    m, n = len(p), len(s)
    if m > n:
        return []
    need, win, res = [0] * 26, [0] * 26, []
    for i in range(m):
        need[ord(p[i]) - 97] += 1
        win[ord(s[i]) - 97] += 1
    if need == win:
        res.append(0)
    for i in range(m, n):
        win[ord(s[i]) - 97] += 1
        win[ord(s[i - m]) - 97] -= 1
        if need == win:
            res.append(i - m + 1)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: ["cbaebabacd", "abc"], expected: [0, 6], inputDisplay: 's="cbaebabacd", p="abc"' },
      { label: "Sample 2", args: ["abab", "ab"], expected: [0, 1, 2], inputDisplay: 's="abab", p="ab"' },
      { label: "No Match", args: ["abcdef", "xyz"], expected: [], inputDisplay: 's="abcdef", p="xyz"' },
      { label: "Pattern Longer", args: ["ab", "abcd"], expected: [], inputDisplay: 's="ab", p="abcd"', hidden: true },
      { label: "Repeated Chars", args: ["baa", "aa"], expected: [1], inputDisplay: 's="baa", p="aa"', hidden: true },
      { label: "Exact Single", args: ["z", "z"], expected: [0], inputDisplay: 's="z", p="z"', hidden: true },
    ],
    mcq: {
      question: "When s[i] enters the window after initial window setup (i >= m), what is the starting index of the current m-letter window?",
      options: ["i - m + 1", "i - m", "i", "i - m - 1"],
      answer: "i - m + 1",
      explanation: "Ending at i with length m covers indices [i - m + 1 .. i].",
    },
  },
  {
    slug: "subarray-product-less-than-k",
    moduleSlug: MOD2,
    title: "Subarray Product Less Than K",
    trackTag: "CNAT Code · Multiplicative Window Count",
    difficulty: "Medium",
    pattern: "Counting Subarrays with Product Window",
    companies: ["Yandex", "Google", "Bloomberg"],
    acceptance: "51%",
    fnName: "numSubarrayProductLessThanK",
    compareMode: "exact",
    statement: "Given an array of positive integers nums and an integer k, return the total number of non-empty contiguous subarrays where the product of all elements in the subarray is strictly less than k.",
    examples: [
      { input: "nums = [10, 5, 2, 6], k = 100", output: "8", explanation: "Valid subarrays: [10], [5], [2], [6], [10,5], [5,2], [2,6], [5,2,6]." },
      { input: "nums = [1, 2, 3], k = 0", output: "0", explanation: "All products are positive (>= 1), so none is strictly < 0." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "1 <= nums[i] <= 1000", "0 <= k <= 10^6"],
    hints: [
      "If k <= 1, no product of positive integers (>= 1) can be strictly < k, so immediately return 0!",
      "At right pointer r after shrinking while prod >= k, how many valid subarrays END at r? Exactly (r - l + 1)!",
    ],
    approaches: {
      brute: { name: "Multiply Every Subarray", time: "O(n^2)", space: "O(1)", summary: "Breaks early on overflow or >= k." },
      optimal: { name: "Window Shrink + Add r - l + 1", time: "O(n)", space: "O(1)", summary: "Add the count of newly valid suffixes ending at r in one pass." },
      pitfall: "Forgetting k <= 1 guard makes while (prod >= k) push l past r indefinitely if l <= r guard is absent!",
    },
    dryRun: {
      title: "nums = [10, 5, 2, 6], k = 100",
      columns: ["r (val)", "l after shrink", "prod", "+= (r - l + 1)"],
      steps: [
        ["0 (10)", "0", "10", "+1 = 1"],
        ["1 (5)", "0", "50", "+2 = 3"],
        ["2 (2)", "1 (drop 10)", "10", "+2 = 5"],
        ["3 (6)", "1", "60", "+3 = 8"],
      ],
    },
    starter: {
      javascript: `function numSubarrayProductLessThanK(nums, k) {\n  \n}`,
      c: `int numSubarrayProductLessThanK(int* nums, int n, int k) { return 0; }`,
      python: `def num_subarray_product_less_than_k(nums: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numSubarrayProductLessThanK(nums, k) {
  if (k <= 1) return 0;
  let l = 0, prod = 1, count = 0;
  for (let r = 0; r < nums.length; r++) {
    prod *= nums[r];
    while (prod >= k) {
      prod /= nums[l++];
    }
    count += r - l + 1;
  }
  return count;
}`,
      c: `int numSubarrayProductLessThanK(int* nums, int n, int k) {
    if (k <= 1) return 0;
    int l = 0, count = 0;
    long long prod = 1;
    for (int r = 0; r < n; r++) {
        prod *= nums[r];
        while (prod >= k) {
            prod /= nums[l++];
        }
        count += r - l + 1;
    }
    return count;
}`,
      python: `def num_subarray_product_less_than_k(nums: list[int], k: int) -> int:
    if k <= 1:
        return 0
    l = 0
    prod = 1
    count = 0
    for r, val in enumerate(nums):
        prod *= val
        while prod >= k:
            prod //= nums[l]
            l += 1
        count += r - l + 1
    return count`,
    },
    testCases: [
      { label: "Sample 1", args: [[10, 5, 2, 6], 100], expected: 8, inputDisplay: "nums=[10,5,2,6], k=100" },
      { label: "Sample 2", args: [[1, 2, 3], 0], expected: 0, inputDisplay: "nums=[1,2,3], k=0" },
      { label: "k = 1 Edge", args: [[1, 1, 1], 1], expected: 0, inputDisplay: "nums=[1,1,1], k=1" },
      { label: "All Ones k=2", args: [[1, 1, 1, 1], 2], expected: 10, inputDisplay: "nums=[1,1,1,1], k=2", hidden: true },
      { label: "Strict Boundary", args: [[2, 3, 4], 6], expected: 3, inputDisplay: "nums=[2,3,4], k=6", hidden: true },
      { label: "Single Valid", args: [[5, 20, 4], 6], expected: 2, inputDisplay: "nums=[5,20,4], k=6", hidden: true },
    ],
    mcq: {
      question: "If [l..r] has product < k, why does it contribute (r - l + 1) subarrays ending at r?",
      options: [
        "Because every positive suffix [l..r], [l+1..r], ..., [r..r] has an equal or smaller product (< k)",
        "Because every element equals r - l",
        "Because subarrays need length k",
        "To avoid counting duplicates manually",
      ],
      answer: "Because every positive suffix [l..r], [l+1..r], ..., [r..r] has an equal or smaller product (< k)",
      explanation: "With positive integers, trimming from the left never increases product, validating every suffix ending at r!",
    },
  },
  {
    slug: "maximum-points-from-cards",
    moduleSlug: MOD2,
    title: "Maximum Points You Can Obtain from Cards",
    trackTag: "CNAT Code · Complementary Window",
    difficulty: "Medium",
    pattern: "Minimize Leftover Middle Window",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "54%",
    fnName: "maxCardPoints",
    compareMode: "exact",
    statement: "Several cards are arranged in a row, each holding points cardPoints[i]. In one step you can take one card from either the very beginning OR the very end of the row, taking k cards total. Return the maximum total score you can obtain.",
    examples: [
      { input: "cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3", output: "12", explanation: "Take rightmost 3 cards (1 + 6 + 5 = 12)." },
      { input: "cardPoints = [2, 2, 2], k = 2", output: "4", explanation: "Any 2 cards give 4." },
    ],
    constraints: ["1 <= cardPoints.length <= 10^5", "1 <= cardPoints[i] <= 10^4", "1 <= k <= cardPoints.length"],
    hints: [
      "Taking k cards from the two ends leaves behind a single CONTIGUOUS middle subarray of size (n - k)!",
      "Maximize end sum = totalSum - MINIMIZE sum of middle subarray of fixed length (n - k).",
    ],
    approaches: {
      brute: { name: "DP Over Both Ends", time: "O(2^k)", space: "O(k)", summary: "Exponential branching without memoization." },
      optimal: { name: "Fixed Middle Window Complement", time: "O(n)", space: "O(1)", summary: "If n === k return totalSum; otherwise slide window of width m = n - k to find minimum sum." },
      pitfall: "Forgetting k === n edge case causes window size m = 0 logic bugs if unhandled.",
    },
    dryRun: {
      title: "cardPoints = [1, 2, 3, 4, 5, 6, 1], total = 22, k = 3 -> leave m = 4",
      columns: ["Leftover Window (m=4)", "Leftover Sum", "Kept Score (22 - sum)"],
      steps: [
        ["[1, 2, 3, 4]", "10", "12"],
        ["[2, 3, 4, 5]", "14", "8"],
        ["[3, 4, 5, 6]", "18", "4 -> Max kept is 12!"],
      ],
    },
    starter: {
      javascript: `function maxCardPoints(cardPoints, k) {\n  \n}`,
      c: `int maxCardPoints(int* cardPoints, int n, int k) { return 0; }`,
      python: `def max_card_points(card_points: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxCardPoints(cardPoints, k) {
  const n = cardPoints.length;
  let total = 0;
  for (const x of cardPoints) total += x;
  if (k === n) return total;
  const m = n - k;
  let win = 0;
  for (let i = 0; i < m; i++) win += cardPoints[i];
  let minWin = win;
  for (let i = m; i < n; i++) {
    win += cardPoints[i] - cardPoints[i - m];
    if (win < minWin) minWin = win;
  }
  return total - minWin;
}`,
      c: `int maxCardPoints(int* cardPoints, int n, int k) {
    int total = 0;
    for (int i = 0; i < n; i++) total += cardPoints[i];
    if (k == n) return total;
    int m = n - k, win = 0;
    for (int i = 0; i < m; i++) win += cardPoints[i];
    int minWin = win;
    for (int i = m; i < n; i++) {
        win += cardPoints[i] - cardPoints[i - m];
        if (win < minWin) minWin = win;
    }
    return total - minWin;
}`,
      python: `def max_card_points(card_points: list[int], k: int) -> int:
    total = sum(card_points)
    n = len(card_points)
    if k == n:
        return total
    m = n - k
    win = sum(card_points[:m])
    min_win = win
    for i in range(m, n):
        win += card_points[i] - card_points[i - m]
        if win < min_win:
            min_win = win
    return total - min_win`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5, 6, 1], 3], expected: 12, inputDisplay: "cards=[1,2,3,4,5,6,1], k=3" },
      { label: "Sample 2", args: [[2, 2, 2], 2], expected: 4, inputDisplay: "cards=[2,2,2], k=2" },
      { label: "Take All", args: [[9, 7, 7, 9, 7, 7, 9], 7], expected: 55, inputDisplay: "cards=[9..9], k=7" },
      { label: "Split Both Ends", args: [[100, 40, 17, 9, 73, 75], 3], expected: 248, inputDisplay: "cards=[100,40,17,9,73,75], k=3", hidden: true },
      { label: "Take One", args: [[5, 100, 10], 1], expected: 10, inputDisplay: "cards=[5,100,10], k=1", hidden: true },
      { label: "Balanced Ends", args: [[1, 79, 80, 1, 1, 1, 200, 1], 3], expected: 202, inputDisplay: "cards=[1,79,80,1,1,1,200,1], k=3", hidden: true },
    ],
    mcq: {
      question: "Why must the remaining untaken cards ALWAYS form one contiguous subarray?",
      options: [
        "Every pick shrinks strictly from the front or back boundary, preserving an unbroken middle slice",
        "Cards are automatically re-sorted",
        "You can skip interior cards",
        "Only middle cards have odd points",
      ],
      answer: "Every pick shrinks strictly from the front or back boundary, preserving an unbroken middle slice",
      explanation: "Taking p from left and k - p from right leaves the unbroken range [p .. n - (k - p) - 1] of length n - k!",
    },
  },
  {
    slug: "grumpy-bookstore-owner",
    moduleSlug: MOD2,
    title: "Grumpy Bookstore Owner",
    trackTag: "CNAT Code · Base + Best Extra Window",
    difficulty: "Medium",
    pattern: "Fixed Window Gain Over Baseline",
    companies: ["Amazon", "Google", "Nutanix"],
    acceptance: "64%",
    fnName: "maxSatisfiedBookstore",
    compareMode: "exact",
    statement: "There is a bookstore open for n minutes where customers[i] customers enter at minute i. Whenever grumpy[i] === 1 the owner gets grumpy, otherwise satisfied customers leave happy. Once only, the owner can use a technique to stay non-grumpy for minutes consecutive minutes. Return the maximum total satisfied customers.",
    examples: [
      { input: "customers = [1,0,1,2,1,1,7,5], grumpy = [0,1,0,1,0,1,0,1], minutes = 3", output: "16", explanation: "Baseline happy = 1+1+1+7 = 10. Window on last 3 minutes saves 1+5 = 6 -> 16." },
      { input: "customers = [1], grumpy = [0], minutes = 1", output: "1", explanation: "Owner isn't grumpy; 1 customer satisfied." },
    ],
    constraints: ["1 <= minutes <= customers.length <= 2 * 10^4", "grumpy[i] is 0 or 1"],
    hints: [
      "Separate customers[i] into two buckets: baseline (where grumpy[i] === 0, ALWAYS satisfied) and saveable (where grumpy[i] === 1).",
      "Run a fixed sliding window of width minutes across ONLY the saveable customers!",
    ],
    approaches: {
      brute: { name: "Test Every Start Minute Full Sum", time: "O(n * minutes)", space: "O(1)", summary: "Recomputes baseline + window repeatedly." },
      optimal: { name: "Baseline Pass + Fixed Saveable Window", time: "O(n)", space: "O(1)", summary: "Sum grumpy[i] === 0 once while sliding max saved grumpy[i] === 1 window." },
      pitfall: "Double-counting customers inside the secret-technique window who already had grumpy[i] === 0!",
    },
    dryRun: {
      title: "cust=[1,0,1,2,1,1,7,5], grumpy=[0,1,0,1,0,1,0,1], minutes=3",
      columns: ["Minute i", "Always Happy", "Saved if grumpy==1", "Best Extra"],
      steps: [
        ["0..2", "2 (idx 0,2)", "0", "0"],
        ["3..5", "+1 (idx 4)", "2 + 1 = 3", "3"],
        ["5..7", "+7 (idx 6) -> base=10", "1 + 5 = 6", "6 -> Total 16"],
      ],
    },
    starter: {
      javascript: `function maxSatisfiedBookstore(customers, grumpy, minutes) {\n  \n}`,
      c: `int maxSatisfiedBookstore(int* customers, int n, int* grumpy, int m, int minutes) { return 0; }`,
      python: `def max_satisfied_bookstore(customers: list[int], grumpy: list[int], minutes: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxSatisfiedBookstore(customers, grumpy, minutes) {
  let base = 0, extra = 0, bestExtra = 0;
  for (let i = 0; i < customers.length; i++) {
    if (grumpy[i] === 0) base += customers[i];
    else extra += customers[i];
    if (i >= minutes && grumpy[i - minutes] === 1) {
      extra -= customers[i - minutes];
    }
    if (extra > bestExtra) bestExtra = extra;
  }
  return base + bestExtra;
}`,
      c: `int maxSatisfiedBookstore(int* customers, int n, int* grumpy, int m, int minutes) {
    (void)m;
    int base = 0, extra = 0, bestExtra = 0;
    for (int i = 0; i < n; i++) {
        if (grumpy[i] == 0) base += customers[i];
        else extra += customers[i];
        if (i >= minutes && grumpy[i - minutes] == 1) {
            extra -= customers[i - minutes];
        }
        if (extra > bestExtra) bestExtra = extra;
    }
    return base + bestExtra;
}`,
      python: `def max_satisfied_bookstore(customers: list[int], grumpy: list[int], minutes: int) -> int:
    base = extra = best_extra = 0
    for i, c in enumerate(customers):
        if grumpy[i] == 0:
            base += c
        else:
            extra += c
        if i >= minutes and grumpy[i - minutes] == 1:
            extra -= customers[i - minutes]
        if extra > best_extra:
            best_extra = extra
    return base + best_extra`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 0, 1, 2, 1, 1, 7, 5], [0, 1, 0, 1, 0, 1, 0, 1], 3], expected: 16, inputDisplay: "cust=[1..5], grumpy=[0..1], min=3" },
      { label: "Sample 2", args: [[1], [0], 1], expected: 1, inputDisplay: "cust=[1], grumpy=[0], min=1" },
      { label: "Never Grumpy", args: [[4, 10, 10], [0, 0, 0], 2], expected: 24, inputDisplay: "cust=[4,10,10], grumpy=[0,0,0], min=2" },
      { label: "Always Grumpy Full", args: [[4, 10, 10], [1, 1, 1], 3], expected: 24, inputDisplay: "cust=[4,10,10], grumpy=[1,1,1], min=3", hidden: true },
      { label: "Save Big Middle", args: [[2, 6, 6, 9], [0, 0, 1, 1], 1], expected: 17, inputDisplay: "cust=[2,6,6,9], grumpy=[0,0,1,1], min=1", hidden: true },
      { label: "Zero Window Save", args: [[3, 8, 8, 7, 1], [1, 1, 1, 1, 1], 2], expected: 16, inputDisplay: "cust=[3,8,8,7,1], grumpy=[1..1], min=2", hidden: true },
    ],
    mcq: {
      question: "How do we avoid double-counting customers who arrived when grumpy[i] === 0?",
      options: [
        "Count grumpy[i] === 0 only in baseline, and let the sliding window add/subtract ONLY grumpy[i] === 1 minutes",
        "Divide customers by 2 inside the window",
        "Multiply window customers by grumpy[i]",
        "Skip minutes where grumpy[i] === 1",
      ],
      answer: "Count grumpy[i] === 0 only in baseline, and let the sliding window add/subtract ONLY grumpy[i] === 1 minutes",
      explanation: "Non-grumpy minutes are satisfied no matter where the window sits; only grumpy === 1 converts!",
    },
  },
  {
    slug: "binary-subarrays-sum-goal",
    moduleSlug: MOD2,
    title: "Binary Subarrays With Sum",
    trackTag: "CNAT Code · AtMost(goal) - AtMost(goal-1)",
    difficulty: "Medium",
    pattern: "Exact-K via At-Most-K Window Difference",
    companies: ["Google", "Microsoft", "Uber"],
    acceptance: "64%",
    fnName: "numBinarySubarraysWithSum",
    compareMode: "exact",
    statement: "Given a binary array nums (elements are 0 or 1) and an integer goal, return the total count of non-empty contiguous subarrays whose sum equals goal.",
    examples: [
      { input: "nums = [1, 0, 1, 0, 1], goal = 2", output: "4", explanation: "Valid slices: [1,0,1], [1,0,1,0], [0,1,0,1], [1,0,1]." },
      { input: "nums = [0, 0, 0, 0, 0], goal = 0", output: "15", explanation: "Every non-empty slice sums to 0 (5 * 6 / 2 = 15)." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "nums[i] is 0 or 1", "0 <= goal <= nums.length"],
    hints: [
      "Zeroes inside nums break naive 'exact goal' shrinking because dropping a 0 does not change the sum!",
      "Convert EXACT(goal) into AT_MOST(goal) - AT_MOST(goal - 1): both are effortlessly O(n) / O(1) sliding windows!",
    ],
    approaches: {
      brute: { name: "Prefix Sum + HashMap", time: "O(n)", space: "O(n)", summary: "Works in O(n) space." },
      optimal: { name: "AtMost(goal) - AtMost(goal - 1)", time: "O(n)", space: "O(1)", summary: "Zero hash map needed using monotonic at-most window." },
      pitfall: "Passing goal - 1 when goal === 0 gives -1; make sure atMost(-1) returns 0 right away!",
    },
    dryRun: {
      title: "nums = [1, 0, 1, 0, 1], goal = 2",
      columns: ["Helper Call", "Sum Budget", "Valid Subarray Count"],
      steps: [
        ["atMost(2)", "<= 2", "14 subarrays"],
        ["atMost(1)", "<= 1", "10 subarrays"],
        ["Exact(2)", "14 - 10", "4 subarrays"],
      ],
    },
    starter: {
      javascript: `function numBinarySubarraysWithSum(nums, goal) {\n  \n}`,
      c: `int numBinarySubarraysWithSum(int* nums, int n, int goal) { return 0; }`,
      python: `def num_binary_subarrays_with_sum(nums: list[int], goal: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numBinarySubarraysWithSum(nums, goal) {
  const atMost = (k) => {
    if (k < 0) return 0;
    let l = 0, sum = 0, cnt = 0;
    for (let r = 0; r < nums.length; r++) {
      sum += nums[r];
      while (sum > k) sum -= nums[l++];
      cnt += r - l + 1;
    }
    return cnt;
  };
  return atMost(goal) - atMost(goal - 1);
}`,
      c: `static int atMost(int* nums, int n, int k) {
    if (k < 0) return 0;
    int l = 0, sum = 0, cnt = 0;
    for (int r = 0; r < n; r++) {
        sum += nums[r];
        while (sum > k) sum -= nums[l++];
        cnt += r - l + 1;
    }
    return cnt;
}
int numBinarySubarraysWithSum(int* nums, int n, int goal) {
    return atMost(nums, n, goal) - atMost(nums, n, goal - 1);
}`,
      python: `def num_binary_subarrays_with_sum(nums: list[int], goal: int) -> int:
    def at_most(k):
        if k < 0:
            return 0
        l = s = cnt = 0
        for r, val in enumerate(nums):
            s += val
            while s > k:
                s -= nums[l]
                l += 1
            cnt += r - l + 1
        return cnt
    return at_most(goal) - at_most(goal - 1)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 0, 1, 0, 1], 2], expected: 4, inputDisplay: "nums=[1,0,1,0,1], goal=2" },
      { label: "Sample 2", args: [[0, 0, 0, 0, 0], 0], expected: 15, inputDisplay: "nums=[0,0,0,0,0], goal=0" },
      { label: "Goal Exceeds Ones", args: [[1, 0, 1], 3], expected: 0, inputDisplay: "nums=[1,0,1], goal=3" },
      { label: "Goal One", args: [[0, 1, 0], 1], expected: 4, inputDisplay: "nums=[0,1,0], goal=1", hidden: true },
      { label: "Goal Zero Mixed", args: [[1, 0, 0, 1], 0], expected: 3, inputDisplay: "nums=[1,0,0,1], goal=0", hidden: true },
      { label: "Single One", args: [[1], 1], expected: 1, inputDisplay: "nums=[1], goal=1", hidden: true },
    ],
    mcq: {
      question: "Why does Exact(k) = AtMost(k) - AtMost(k - 1) save extra memory here?",
      options: [
        "Each AtMost(k) runs in O(1) space without storing a prefix-sum HashMap",
        "Because binary arrays have no subarrays of sum k - 1",
        "It replaces the loop with binary search",
        "It sorts zeros before counting",
      ],
      answer: "Each AtMost(k) runs in O(1) space without storing a prefix-sum HashMap",
      explanation: "With non-negative elements, AtMost(k) is monotonic and slides cleanly in constant space!",
    },
  },
  {
    slug: "count-number-of-nice-subarrays",
    moduleSlug: MOD2,
    title: "Count Number of Nice Subarrays",
    trackTag: "CNAT Code · AtMost(k) Odds Trick",
    difficulty: "Medium",
    pattern: "Parity Reduction + At-Most-K Window",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "71%",
    fnName: "numberOfNiceSubarrays",
    compareMode: "exact",
    statement: "Given an integer array nums and an integer k, a contiguous subarray is called 'nice' if it contains EXACTLY k odd numbers inside it. Return the total count of nice subarrays.",
    examples: [
      { input: "nums = [1, 1, 2, 1, 1], k = 3", output: "2", explanation: "Valid subarrays: [1,1,2,1] and [1,2,1,1]." },
      { input: "nums = [2, 4, 6], k = 1", output: "0", explanation: "No odd numbers exist." },
    ],
    constraints: ["1 <= nums.length <= 50000", "1 <= nums[i] <= 10^5", "1 <= k <= nums.length"],
    hints: [
      "Replace every even number mentally with 0 and every odd number with 1 (val & 1)!",
      "This instantly turns into Binary Subarrays With Sum = k -> compute atMost(k) - atMost(k - 1)!",
    ],
    approaches: {
      brute: { name: "Count Odds Per Slice", time: "O(n^2)", space: "O(1)", summary: "Nested scanning." },
      optimal: { name: "atMostOdds(k) - atMostOdds(k - 1)", time: "O(n)", space: "O(1)", summary: "Treat odd % 2 as 1, even % 2 as 0." },
      pitfall: "Writing a single shrinking loop for exact k misses leading/trailing even extensions!",
    },
    dryRun: {
      title: "nums = [2, 2, 2, 1, 2, 2, 1, 2, 2, 2], k = 2 -> parity [0,0,0,1,0,0,1,0,0,0]",
      columns: ["Call", "Result"],
      steps: [
        ["atMostOdds(2)", "All 55 non-empty slices (since total odds=2)"],
        ["atMostOdds(1)", "39 slices with 0 or 1 odd"],
        ["Difference", "55 - 39 = 16 nice subarrays!"],
      ],
    },
    starter: {
      javascript: `function numberOfNiceSubarrays(nums, k) {\n  \n}`,
      c: `int numberOfNiceSubarrays(int* nums, int n, int k) { return 0; }`,
      python: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numberOfNiceSubarrays(nums, k) {
  const atMost = (limit) => {
    let l = 0, odds = 0, cnt = 0;
    for (let r = 0; r < nums.length; r++) {
      odds += nums[r] & 1;
      while (odds > limit) odds -= nums[l++] & 1;
      cnt += r - l + 1;
    }
    return cnt;
  };
  return atMost(k) - atMost(k - 1);
}`,
      c: `static int atMostOdds(int* nums, int n, int limit) {
    if (limit < 0) return 0;
    int l = 0, odds = 0, cnt = 0;
    for (int r = 0; r < n; r++) {
        odds += (nums[r] & 1);
        while (odds > limit) odds -= (nums[l++] & 1);
        cnt += r - l + 1;
    }
    return cnt;
}
int numberOfNiceSubarrays(int* nums, int n, int k) {
    return atMostOdds(nums, n, k) - atMostOdds(nums, n, k - 1);
}`,
      python: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:
    def at_most(limit):
        l = odds = cnt = 0
        for r, val in enumerate(nums):
            odds += val & 1
            while odds > limit:
                odds -= nums[l] & 1
                l += 1
            cnt += r - l + 1
        return cnt
    return at_most(k) - at_most(k - 1)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 2, 1, 1], 3], expected: 2, inputDisplay: "nums=[1,1,2,1,1], k=3" },
      { label: "Sample 2", args: [[2, 4, 6], 1], expected: 0, inputDisplay: "nums=[2,4,6], k=1" },
      { label: "Even Padding Long", args: [[2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2], expected: 16, inputDisplay: "nums=[2..2], k=2" },
      { label: "All Odds k=1", args: [[1, 3, 5], 1], expected: 3, inputDisplay: "nums=[1,3,5], k=1", hidden: true },
      { label: "Exact Single", args: [[7], 1], expected: 1, inputDisplay: "nums=[7], k=1", hidden: true },
      { label: "Too Few Odds", args: [[1, 2, 3], 5], expected: 0, inputDisplay: "nums=[1,2,3], k=5", hidden: true },
    ],
    mcq: {
      question: "How does mapping nums[i] -> (nums[i] & 1) simplify Nice Subarrays?",
      options: [
        "Every subarray's sum becomes its exact count of odd integers, reusing Binary Subarrays With Sum",
        "Even numbers become negative",
        "Bitwise AND sorts odd elements",
        "It halves array length",
      ],
      answer: "Every subarray's sum becomes its exact count of odd integers, reusing Binary Subarrays With Sum",
      explanation: "Binary parity transformation directly maps counting k odds into summing to k!",
    },
  },
  {
    slug: "minimum-window-substring",
    moduleSlug: MOD2,
    title: "Minimum Window Substring",
    trackTag: "CNAT Code · Hard Window Need/Have",
    difficulty: "Hard",
    pattern: "Need-vs-Have Shrinking Window",
    companies: ["Meta", "Google", "Amazon", "Uber"],
    acceptance: "44%",
    fnName: "minWindowSubstring",
    compareMode: "exact",
    statement: "Given two strings s and t of lengths m and n respectively, return the minimum-length contiguous substring of s such that every character in t (including duplicates) is included in the substring. If no such substring exists, return the empty string \"\".",
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: 'Shortest window covering A, B, and C is "BANC".' },
      { input: 's = "a", t = "aa"', output: '""', explanation: "Both 'a's from t must appear inside the substring." },
    ],
    constraints: ["1 <= s.length, t.length <= 10^5", "s and t consist of uppercase and lowercase English letters."],
    hints: [
      "Maintain ASCII[128] array of needed counts for t, plus a single counter remaining = t.length (or distinct satisfied count).",
      "Expand r decrementing remaining when needed char count > 0; whenever remaining === 0, record best window and shrink l++ greedily!",
    ],
    approaches: {
      brute: { name: "Check Every Substring Frequency", time: "O(m^2 * 128)", space: "O(128)", summary: "Enumerates all pairs." },
      optimal: { name: "ASCII Need Counter + Greedy Shrink", time: "O(m + n)", space: "O(1)", summary: "Fixed 128-int need table handles duplicate requirements cleanly in linear time." },
      pitfall: "Decreasing remaining even when an extra duplicate of a needed character appears breaks validity!",
    },
    dryRun: {
      title: 's = "ADOBECODEBANC", t = "ABC"',
      columns: ["l..r", "Substring", "Missing Count", "Best Recorded"],
      steps: [
        ["0..5", '"ADOBEC"', "0 -> shrink", '"ADOBEC" (len 6)'],
        ["1..10", '"DOBECODEBA"', "0 -> shrink to 5", '"CODEBA" (len 6)'],
        ["9..12", '"BANC"', "0 -> shrink to 9", '"BANC" (len 4)'],
      ],
    },
    starter: {
      javascript: `function minWindowSubstring(s, t) {\n  \n}`,
      c: `char* minWindowSubstring(char* s, char* t) { return ""; }`,
      python: `def min_window_substring(s: str, t: str) -> str:\n    return ""`,
    },
    solution: {
      javascript: `function minWindowSubstring(s, t) {
  if (t.length > s.length) return "";
  const need = new Int32Array(128);
  for (let i = 0; i < t.length; i++) need[t.charCodeAt(i)]++;
  let l = 0, req = t.length, bestStart = 0, bestLen = Infinity;
  for (let r = 0; r < s.length; r++) {
    const code = s.charCodeAt(r);
    if (need[code] > 0) req--;
    need[code]--;
    while (req === 0) {
      if (r - l + 1 < bestLen) {
        bestLen = r - l + 1;
        bestStart = l;
      }
      const leftCode = s.charCodeAt(l++);
      need[leftCode]++;
      if (need[leftCode] > 0) req++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* minWindowSubstring(char* s, char* t) {
    int sn = strlen(s), tn = strlen(t);
    if (tn > sn) { char* e = (char*)calloc(1, 1); return e; }
    int need[128] = {0};
    for (int i = 0; i < tn; i++) need[(unsigned char)t[i]]++;
    int l = 0, req = tn, bestStart = 0, bestLen = sn + 1;
    for (int r = 0; r < sn; r++) {
        unsigned char rc = (unsigned char)s[r];
        if (need[rc] > 0) req--;
        need[rc]--;
        while (req == 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
            unsigned char lc = (unsigned char)s[l++];
            need[lc]++;
            if (need[lc] > 0) req++;
        }
    }
    if (bestLen > sn) { char* e = (char*)calloc(1, 1); return e; }
    char* res = (char*)malloc(bestLen + 1);
    memcpy(res, s + bestStart, bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
      python: `def min_window_substring(s: str, t: str) -> str:
    if len(t) > len(s):
        return ""
    need = [0] * 128
    for ch in t:
        need[ord(ch)] += 1
    l = 0
    req = len(t)
    best_start, best_len = 0, len(s) + 1
    for r, ch in enumerate(s):
        code = ord(ch)
        if need[code] > 0:
            req -= 1
        need[code] -= 1
        while req == 0:
            if r - l + 1 < best_len:
                best_len = r - l + 1
                best_start = l
            lcode = ord(s[l])
            need[lcode] += 1
            if need[lcode] > 0:
                req += 1
            l += 1
    return "" if best_len > len(s) else s[best_start:best_start + best_len]`,
    },
    testCases: [
      { label: "Sample 1", args: ["ADOBECODEBANC", "ABC"], expected: "BANC", inputDisplay: 's="ADOBECODEBANC", t="ABC"' },
      { label: "Sample 2", args: ["a", "aa"], expected: "", inputDisplay: 's="a", t="aa"' },
      { label: "Exact Whole", args: ["a", "a"], expected: "a", inputDisplay: 's="a", t="a"' },
      { label: "Duplicate Required", args: ["aaflslflsldkalskaaa", "aaa"], expected: "aaa", inputDisplay: 's="aafl...aaa", t="aaa"', hidden: true },
      { label: "Mixed Case", args: ["aAbBcC", "Ac"], expected: "AbBc", inputDisplay: 's="aAbBcC", t="Ac"', hidden: true },
      { label: "Impossible Char", args: ["ab", "z"], expected: "", inputDisplay: 's="ab", t="z"', hidden: true },
    ],
    mcq: {
      question: "When shrinking left character lc increments need[lc], why do we increment missing req ONLY when need[lc] > 0?",
      options: [
        "Negative need[lc] meant surplus extra copies still remain in [l..r], so removing one surplus copy keeps t covered",
        "Negative counts mean lowercase characters",
        "We only track distinct characters once",
        "req only counts the first character of t",
      ],
      answer: "Negative need[lc] meant surplus extra copies still remain in [l..r], so removing one surplus copy keeps t covered",
      explanation: "need[ch] starts positive for t's requirements, drops below 0 for surplus occurrences, and crossing > 0 signals a missing required char!",
    },
  },
];
