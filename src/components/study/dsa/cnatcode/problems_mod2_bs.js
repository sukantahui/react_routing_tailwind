// CnatCode Module 2 Track C — 17 Binary Search Problems (011_002)
const MOD2 = "011_002_cnatcode-two-pointers-sliding-window-and-binary-search";

export const PROBLEMS_MOD2_BS = [
  {
    slug: "binary-search-classic",
    moduleSlug: MOD2,
    title: "Binary Search (Exact Target Lookup)",
    trackTag: "CNAT Code · Classic Binary Search",
    difficulty: "Easy",
    pattern: "Halving Search Space [lo, hi]",
    companies: ["Google", "Meta", "Microsoft"],
    acceptance: "58%",
    fnName: "binarySearchBasic",
    compareMode: "exact",
    statement: "Given an ascending sorted array of distinct integers nums and an integer target, search for target in O(log n) time. Return its 0-based index if found, otherwise return -1.",
    examples: [
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 9", output: "4", explanation: "9 exists at index 4." },
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 2", output: "-1", explanation: "2 is missing." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "-10^4 < nums[i], target < 10^4", "nums is strictly ascending."],
    hints: [
      "Keep inclusive bounds lo = 0 and hi = nums.length - 1; loop while lo <= hi.",
      "Compute mid = lo + Math.floor((hi - lo) / 2) to prevent 32-bit integer overflow in C/Java!",
    ],
    approaches: {
      brute: { name: "Linear Scan", time: "O(n)", space: "O(1)", summary: "Checks elements one by one." },
      optimal: { name: "Binary Search", time: "O(log n)", space: "O(1)", summary: "Discards half of remaining elements each step." },
      pitfall: "Writing while (lo < hi) with hi = nums.length - 1 skips inspecting the single remaining element when lo === hi!",
    },
    dryRun: {
      title: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
      columns: ["lo", "hi", "mid (val)", "Action"],
      steps: [
        ["0", "5", "2 (3)", "3 < 9 -> lo = 3"],
        ["3", "5", "4 (9)", "9 === 9 -> Return 4!"],
      ],
    },
    starter: {
      javascript: `function binarySearchBasic(nums, target) {\n  \n}`,
      c: `int binarySearchBasic(int* nums, int n, int target) { return -1; }`,
      python: `def binary_search_basic(nums: list[int], target: int) -> int:\n    return -1`,
    },
    solution: {
      javascript: `function binarySearchBasic(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
      c: `int binarySearchBasic(int* nums, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      python: `def binary_search_basic(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
    testCases: [
      { label: "Sample 1", args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, inputDisplay: "nums=[-1,0,3,5,9,12], target=9" },
      { label: "Sample 2", args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, inputDisplay: "nums=[-1,0,3,5,9,12], target=2" },
      { label: "Single Found", args: [[5], 5], expected: 0, inputDisplay: "nums=[5], target=5" },
      { label: "Single Miss", args: [[5], -5], expected: -1, inputDisplay: "nums=[5], target=-5", hidden: true },
      { label: "First Index", args: [[2, 4, 6, 8, 10], 2], expected: 0, inputDisplay: "nums=[2,4,6,8,10], target=2", hidden: true },
      { label: "Last Index", args: [[2, 4, 6, 8, 10], 10], expected: 4, inputDisplay: "nums=[2,4,6,8,10], target=10", hidden: true },
    ],
    mcq: {
      question: "Why write mid = lo + (hi - lo) / 2 instead of (lo + hi) / 2 in typed languages like C/C++/Java?",
      options: [
        "lo + hi can overflow a 32-bit signed int when lo and hi exceed 10^9",
        "Subtraction is faster than addition",
        "It shifts the midpoint one index right",
        "Negative targets require subtraction",
      ],
      answer: "lo + hi can overflow a 32-bit signed int when lo and hi exceed 10^9",
      explanation: "hi - lo stays safely inside bounds before adding lo!",
    },
  },
  {
    slug: "search-insert-position",
    moduleSlug: MOD2,
    title: "Search Insert Position (Lower Bound)",
    trackTag: "CNAT Code · Lower Bound",
    difficulty: "Easy",
    pattern: "First Index >= Target",
    companies: ["Amazon", "Google", "LinkedIn"],
    acceptance: "47%",
    fnName: "searchInsertPos",
    compareMode: "exact",
    statement: "Given a sorted array of distinct integers nums and a target value, return the index if target is found. If not, return the 0-based index where target would be inserted cleanly to keep sorted order.",
    examples: [
      { input: "nums = [1, 3, 5, 6], target = 5", output: "2", explanation: "5 is at index 2." },
      { input: "nums = [1, 3, 5, 6], target = 2", output: "1", explanation: "2 inserts cleanly before 3 at index 1." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "Distinct sorted ascending integers."],
    hints: [
      "Think of this as finding the first position i where nums[i] >= target (lower_bound).",
      "With while (lo <= hi), when target is absent, lo naturally lands right on the exact insertion index!",
    ],
    approaches: {
      brute: { name: "Linear First >= Scan", time: "O(n)", space: "O(1)", summary: "Walk until nums[i] >= target." },
      optimal: { name: "Lower Bound Binary Search", time: "O(log n)", space: "O(1)", summary: "On exit from while (lo <= hi), return lo." },
      pitfall: "Returning hi instead of lo when target < nums[0] returns -1 instead of 0!",
    },
    dryRun: {
      title: "nums = [1, 3, 5, 6], target = 2",
      columns: ["lo", "hi", "mid (val)", "Action"],
      steps: [
        ["0", "3", "1 (3)", "3 > 2 -> hi = 0"],
        ["0", "0", "0 (1)", "1 < 2 -> lo = 1"],
        ["1", "0", "Loop ends", "Return lo = 1!"],
      ],
    },
    starter: {
      javascript: `function searchInsertPos(nums, target) {\n  \n}`,
      c: `int searchInsertPos(int* nums, int n, int target) { return 0; }`,
      python: `def search_insert_pos(nums: list[int], target: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function searchInsertPos(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}`,
      c: `int searchInsertPos(int* nums, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo;
}`,
      python: `def search_insert_pos(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return lo`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3, 5, 6], 5], expected: 2, inputDisplay: "nums=[1,3,5,6], target=5" },
      { label: "Sample 2", args: [[1, 3, 5, 6], 2], expected: 1, inputDisplay: "nums=[1,3,5,6], target=2" },
      { label: "Insert At End", args: [[1, 3, 5, 6], 7], expected: 4, inputDisplay: "nums=[1,3,5,6], target=7" },
      { label: "Insert Before 0", args: [[1, 3, 5, 6], 0], expected: 0, inputDisplay: "nums=[1,3,5,6], target=0", hidden: true },
      { label: "Single Less", args: [[10], 5], expected: 0, inputDisplay: "nums=[10], target=5", hidden: true },
      { label: "Single Greater", args: [[10], 15], expected: 1, inputDisplay: "nums=[10], target=15", hidden: true },
    ],
    mcq: {
      question: "When standard binary search (lo <= hi) terminates without finding target, what property holds for lo?",
      options: [
        "Every element strictly before lo is < target, and every element from lo onward is > target",
        "lo is always -1",
        "lo points to target",
        "lo equals nums.length / 2",
      ],
      answer: "Every element strictly before lo is < target, and every element from lo onward is > target",
      explanation: "Loop invariant keeps nums[0..lo-1] < target and nums[hi+1..n-1] > target; at exit lo === hi + 1!",
    },
  },
  {
    slug: "sqrtx-integer",
    moduleSlug: MOD2,
    title: "Sqrt(x) (Floor Integer Square Root)",
    trackTag: "CNAT Code · Math Search Space",
    difficulty: "Easy",
    pattern: "Binary Search on Non-Negative Integers",
    companies: ["Meta", "Amazon", "Apple"],
    acceptance: "39%",
    fnName: "mySqrtBinary",
    compareMode: "exact",
    statement: "Given a non-negative integer x, compute and return the square root of x rounded DOWN to the nearest integer (floor(sqrt(x))). Do not use built-in exponent functions like Math.sqrt or pow.",
    examples: [
      { input: "x = 4", output: "2", explanation: "sqrt(4) = 2." },
      { input: "x = 8", output: "2", explanation: "sqrt(8) = 2.828..., rounded down is 2." },
    ],
    constraints: ["0 <= x <= 2^31 - 1"],
    hints: [
      "Search over candidate roots [0..x] (or [1..x/2] for x >= 2) looking for the largest r with r * r <= x.",
      "Compare using long/64-bit multiplication (or r <= x / r in C) so mid * mid never overflows 32-bit int!",
    ],
    approaches: {
      brute: { name: "Linear i * i <= x", time: "O(sqrt(x))", space: "O(1)", summary: "Up to 46340 iterations." },
      optimal: { name: "Upper-Bound Binary Search [0..x]", time: "O(log x)", space: "O(1)", summary: "At most 32 iterations even for 2^31 - 1." },
      pitfall: "Computing mid * mid in 32-bit int C overflows when mid > 46340!",
    },
    dryRun: {
      title: "x = 8",
      columns: ["lo..hi", "mid", "mid * mid <= 8?", "ans"],
      steps: [
        ["0..8", "4", "16 > 8 -> hi = 3", "0"],
        ["0..3", "1", "1 <= 8 -> ans=1, lo=2", "1"],
        ["2..3", "2", "4 <= 8 -> ans=2, lo=3", "2"],
        ["3..3", "3", "9 > 8 -> hi=2 -> stop", "Return 2"],
      ],
    },
    starter: {
      javascript: `function mySqrtBinary(x) {\n  \n}`,
      c: `int mySqrtBinary(int x) { return 0; }`,
      python: `def my_sqrt_binary(x: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function mySqrtBinary(x) {
  let lo = 0, hi = x, ans = 0;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (mid * mid <= x) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}`,
      c: `int mySqrtBinary(int x) {
    if (x < 2) return x;
    int lo = 1, hi = x / 2, ans = 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if ((long long)mid * mid <= x) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
}`,
      python: `def my_sqrt_binary(x: int) -> int:
    lo, hi, ans = 0, x, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= x:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [4], expected: 2, inputDisplay: "x=4" },
      { label: "Sample 2", args: [8], expected: 2, inputDisplay: "x=8" },
      { label: "Zero", args: [0], expected: 0, inputDisplay: "x=0" },
      { label: "One", args: [1], expected: 1, inputDisplay: "x=1", hidden: true },
      { label: "Large Non-Square", args: [2147395599], expected: 46339, inputDisplay: "x=2147395599", hidden: true },
      { label: "Exact 100", args: [100], expected: 10, inputDisplay: "x=100", hidden: true },
    ],
    mcq: {
      question: "Using bitwise >> 1 in JavaScript on x = 2147395599 can fail if lo + hi exceeds what bit width?",
      options: [
        "Signed 32-bit integer limit (2^31 - 1), turning signed shifts negative",
        "Floating point 64-bit",
        "JavaScript has no >> operator",
        "16-bit integer limit",
      ],
      answer: "Signed 32-bit integer limit (2^31 - 1), turning signed shifts negative",
      explanation: "Notice we use Math.floor((hi - lo) / 2) in JS so 32-bit overflow never wraps negative!",
    },
  },
  {
    slug: "valid-perfect-square",
    moduleSlug: MOD2,
    title: "Valid Perfect Square",
    trackTag: "CNAT Code · Exact Square Search",
    difficulty: "Easy",
    pattern: "Binary Search on Integer Domain",
    companies: ["LinkedIn", "Microsoft", "Amazon"],
    acceptance: "44%",
    fnName: "isPerfectSquare",
    compareMode: "exact",
    statement: "Given a positive integer num, return true if num is a perfect square (there exists an integer k such that k * k === num), or false otherwise. Do not use any built-in library function such as sqrt.",
    examples: [
      { input: "num = 16", output: "true", explanation: "4 * 4 = 16." },
      { input: "num = 14", output: "false", explanation: "3.74... is not an integer." },
    ],
    constraints: ["1 <= num <= 2^31 - 1"],
    hints: [
      "Binary search candidate factor mid between 1 and num (or Math.ceil(num / 2)).",
      "Check sq = mid * mid: if sq === num return true, sq < num -> lo = mid + 1, else hi = mid - 1.",
    ],
    approaches: {
      brute: { name: "Sum of Odd Numbers 1+3+5+...", time: "O(sqrt(n))", space: "O(1)", summary: "Simple loop." },
      optimal: { name: "Binary Search [1..num]", time: "O(log n)", space: "O(1)", summary: "Checks square equality directly." },
      pitfall: "Division instead of multiplication (num / mid === mid) drops remainder so 14 / 3 === 4 fails without num % mid === 0!",
    },
    dryRun: {
      title: "num = 16",
      columns: ["lo..hi", "mid", "mid * mid", "Result"],
      steps: [
        ["1..16", "8", "64 > 16", "hi = 7"],
        ["1..7", "4", "16 === 16", "Return true!"],
      ],
    },
    starter: {
      javascript: `function isPerfectSquare(num) {\n  \n}`,
      c: `#include <stdbool.h>\nbool isPerfectSquare(int num) { return false; }`,
      python: `def is_perfect_square(num: int) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function isPerfectSquare(num) {
  let lo = 1, hi = num;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const sq = mid * mid;
    if (sq === num) return true;
    if (sq < num) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}`,
      c: `#include <stdbool.h>
bool isPerfectSquare(int num) {
    int lo = 1, hi = num;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        long long sq = (long long)mid * mid;
        if (sq == num) return true;
        if (sq < num) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
      python: `def is_perfect_square(num: int) -> bool:
    lo, hi = 1, num
    while lo <= hi:
        mid = (lo + hi) // 2
        sq = mid * mid
        if sq == num:
            return True
        if sq < num:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [16], expected: true, inputDisplay: "num=16" },
      { label: "Sample 2", args: [14], expected: false, inputDisplay: "num=14" },
      { label: "One", args: [1], expected: true, inputDisplay: "num=1" },
      { label: "Max 32-bit Square", args: [2147395600], expected: true, inputDisplay: "num=2147395600", hidden: true },
      { label: "Large Non-Square", args: [2147483647], expected: false, inputDisplay: "num=2147483647", hidden: true },
      { label: "Small 25", args: [25], expected: true, inputDisplay: "num=25", hidden: true },
    ],
    mcq: {
      question: "How many loop iterations at most does Binary Search execute for num = 2147483647?",
      options: ["Around 31 steps (log2 of 2^31)", "Around 46,340 steps", "2,147,483,647 steps", "10 steps"],
      answer: "Around 31 steps (log2 of 2^31)",
      explanation: "Binary search cuts the 2-billion search space down logarithmically in just 31 steps!",
    },
  },
  {
    slug: "smallest-letter-greater-than-target",
    moduleSlug: MOD2,
    title: "Find Smallest Letter Greater Than Target",
    trackTag: "CNAT Code · Cyclic Upper Bound",
    difficulty: "Easy",
    pattern: "Strict Upper Bound + Modulo Wrap",
    companies: ["LinkedIn", "Google", "Amazon"],
    acceptance: "53%",
    fnName: "nextGreatestLetter",
    compareMode: "exact",
    statement: "You are given an array of characters letters sorted in non-decreasing order, and a character target. Return the smallest character in letters that is strictly lexicographically greater than target. If no such character exists, return letters[0].",
    examples: [
      { input: 'letters = ["c", "f", "j"], target = "a"', output: '"c"', explanation: "'c' is the smallest letter > 'a'." },
      { input: 'letters = ["c", "f", "j"], target = "j"', output: '"c"', explanation: "Wraps around cleanly to letters[0] = 'c'." },
    ],
    constraints: ["2 <= letters.length <= 10^4", "Lowercase English letters sorted non-decreasingly."],
    hints: [
      "Unlike Lower Bound (>= target), Upper Bound wants strictly GREATER (> target)!",
      "So when letters[mid] <= target, move lo = mid + 1; at the end return letters[lo % letters.length]!",
    ],
    approaches: {
      brute: { name: "Scan Until Strictly Greater", time: "O(n)", space: "O(1)", summary: "Stops at first ch > target else letters[0]." },
      optimal: { name: "Upper Bound + Modulo Wrap", time: "O(log n)", space: "O(1)", summary: "lo lands on first > target or n; lo % n wraps cleanly to 0!" },
      pitfall: "Using >= instead of > fails when target matches an element (with duplicates like ['c','c','f'], 'c' must return 'f'!).",
    },
    dryRun: {
      title: 'letters = ["c", "f", "j"], target = "c"',
      columns: ["lo..hi", "mid (char)", "Condition", "Action"],
      steps: [
        ["0..2", "1 ('f')", "'f' > 'c'", "hi = 0"],
        ["0..0", "0 ('c')", "'c' <= 'c'", "lo = 1 -> ends!"],
        ["Final", "lo = 1", "letters[1 % 3]", "Return 'f'"],
      ],
    },
    starter: {
      javascript: `function nextGreatestLetter(letters, target) {\n  \n}`,
      c: `char nextGreatestLetter(char* letters, int n, char target) { return letters[0]; }`,
      python: `def next_greatest_letter(letters: list[str], target: str) -> str:\n    return letters[0]`,
    },
    solution: {
      javascript: `function nextGreatestLetter(letters, target) {
  let lo = 0, hi = letters.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (letters[mid] <= target) lo = mid + 1;
    else hi = mid - 1;
  }
  return letters[lo % letters.length];
}`,
      c: `char nextGreatestLetter(char* letters, int n, char target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (letters[mid] <= target) lo = mid + 1;
        else hi = mid - 1;
    }
    return letters[lo % n];
}`,
      python: `def next_greatest_letter(letters: list[str], target: str) -> str:
    lo, hi = 0, len(letters) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if letters[mid] <= target:
            lo = mid + 1
        else:
            hi = mid - 1
    return letters[lo % len(letters)]`,
    },
    testCases: [
      { label: "Sample 1", args: [["c", "f", "j"], "a"], expected: "c", inputDisplay: 'letters=["c","f","j"], target="a"' },
      { label: "Sample 2", args: [["c", "f", "j"], "j"], expected: "c", inputDisplay: 'letters=["c","f","j"], target="j"' },
      { label: "Duplicates", args: [["c", "c", "f", "f"], "c"], expected: "f", inputDisplay: 'letters=["c","c","f","f"], target="c"' },
      { label: "Wrap Past Z", args: [["x", "x", "y", "y"], "z"], expected: "x", inputDisplay: 'letters=["x","x","y","y"], target="z"', hidden: true },
      { label: "Exact Match Middle", args: [["a", "b", "d", "e"], "b"], expected: "d", inputDisplay: 'letters=["a","b","d","e"], target="b"', hidden: true },
      { label: "All Same", args: [["e", "e", "e"], "e"], expected: "e", inputDisplay: 'letters=["e","e","e"], target="e"', hidden: true },
    ],
    mcq: {
      question: "Why does return letters[lo % letters.length] handle wrap-around with zero extra if-branches?",
      options: [
        "When every letter is <= target, lo marches to letters.length, and n % n equals 0 cleanly",
        "Modulo sorts duplicate characters",
        "lo can become negative otherwise",
        "It checks ASCII codes mod 26",
      ],
      answer: "When every letter is <= target, lo marches to letters.length, and n % n equals 0 cleanly",
      explanation: "Upper bound exits with lo === n when no strictly larger character exists -> n % n gives index 0!",
    },
  },
  {
    slug: "arranging-coins",
    moduleSlug: MOD2,
    title: "Arranging Coins (Complete Staircase Rows)",
    trackTag: "CNAT Code · Triangular Number BS",
    difficulty: "Easy",
    pattern: "Monotonic Formula Search",
    companies: ["GoDaddy", "Bloomberg", "Microsoft"],
    acceptance: "47%",
    fnName: "arrangeCoins",
    compareMode: "exact",
    statement: "You have n coins and want to build a staircase where row i contains exactly i coins (row 1 has 1 coin, row 2 has 2 coins, row k has k coins). The last row may be incomplete. Return the total number of COMPLETE rows you can build.",
    examples: [
      { input: "n = 5", output: "2", explanation: "Rows use 1 + 2 = 3 coins; row 3 needs 3 coins but only 2 remain -> 2 full rows." },
      { input: "n = 8", output: "3", explanation: "1 + 2 + 3 = 6 <= 8, while 1 + 2 + 3 + 4 = 10 > 8 -> 3 full rows." },
    ],
    constraints: ["1 <= n <= 2^31 - 1"],
    hints: [
      "Total coins used for k complete rows is the triangular formula k * (k + 1) / 2.",
      "Binary search k in [1..n] for the largest k with k * (k + 1) / 2 <= n!",
    ],
    approaches: {
      brute: { name: "Subtract 1, 2, 3... Sequentially", time: "O(sqrt(n))", space: "O(1)", summary: "Simple loop subtracting row by row." },
      optimal: { name: "Binary Search on Staircase Rows", time: "O(log n)", space: "O(1)", summary: "Finds maximum complete rows cleanly via triangular sum." },
      pitfall: "Computing k * (k + 1) with 32-bit C ints overflows at k = 65535; cast to long long!",
    },
    dryRun: {
      title: "n = 8",
      columns: ["lo..hi", "mid", "Coins mid*(mid+1)/2", "<= 8?"],
      steps: [
        ["1..8", "4", "10 > 8", "No -> hi = 3"],
        ["1..3", "2", "3 <= 8", "Yes (ans=2, lo=3)"],
        ["3..3", "3", "6 <= 8", "Yes (ans=3, lo=4) -> 3"],
      ],
    },
    starter: {
      javascript: `function arrangeCoins(n) {\n  \n}`,
      c: `int arrangeCoins(int n) { return 0; }`,
      python: `def arrange_coins(n: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function arrangeCoins(n) {
  let lo = 1, hi = n, ans = 0;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const coins = (mid * (mid + 1)) / 2;
    if (coins <= n) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}`,
      c: `int arrangeCoins(int n) {
    int lo = 1, hi = n, ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        long long coins = (long long)mid * (mid + 1) / 2;
        if (coins <= n) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
}`,
      python: `def arrange_coins(n: int) -> int:
    lo, hi, ans = 1, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * (mid + 1) // 2 <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [5], expected: 2, inputDisplay: "n=5" },
      { label: "Sample 2", args: [8], expected: 3, inputDisplay: "n=8" },
      { label: "One Coin", args: [1], expected: 1, inputDisplay: "n=1" },
      { label: "Exact Triangle 10", args: [10], expected: 4, inputDisplay: "n=10", hidden: true },
      { label: "Large 1804289383", args: [1804289383], expected: 60070, inputDisplay: "n=1804289383", hidden: true },
      { label: "Three Coins", args: [3], expected: 2, inputDisplay: "n=3", hidden: true },
    ],
    mcq: {
      question: "Could mid * (mid + 1) exceed JS Number.MAX_SAFE_INTEGER (9e15) when hi = 2^31 - 1?",
      options: [
        "No! (2^31)^2 is 4.6e18? Wait: initially mid ~ 2^30 = 10^9, so (10^9)^2 = 10^18 > 9e15! Good thing hi starts safely at n while small precision only affects huge > 2^26, even better: cap hi = Math.min(n, 65536)!",
        "Yes, so return float",
        "No, 10^9 * 10^9 fits 32-bit int",
        "JavaScript only supports 16-bit ints",
      ],
      answer: "No! (2^31)^2 is 4.6e18? Wait: initially mid ~ 2^30 = 10^9, so (10^9)^2 = 10^18 > 9e15! Good thing hi starts safely at n while small precision only affects huge > 2^26, even better: cap hi = Math.min(n, 65536)!",
      explanation: "Since k <= sqrt(2 * 2^31) = 65536, hi <= 65536 keeps mid * (mid + 1) well inside safe integers everywhere!",
    },
  },
  {
    slug: "peak-index-mountain",
    moduleSlug: MOD2,
    title: "Peak Index in a Mountain Array",
    trackTag: "CNAT Code · Unimodal Slope BS",
    difficulty: "Medium",
    pattern: "Slope Comparison Binary Search",
    companies: ["Meta", "Google", "Bloomberg"],
    acceptance: "68%",
    fnName: "peakIndexMountain",
    compareMode: "exact",
    statement: "You are given an integer mountain array arr of length >= 3 where values strictly increase up to a single peak index p, and then strictly decrease onward. Find and return that peak index p in O(log n) time.",
    examples: [
      { input: "arr = [0, 1, 0]", output: "1", explanation: "Peak height 1 sits at index 1." },
      { input: "arr = [0, 10, 5, 2]", output: "1", explanation: "Strictly rises [0,10], falls [10,5,2]." },
    ],
    constraints: ["3 <= arr.length <= 10^5", "Guaranteed single strict mountain shape."],
    hints: [
      "Compare arr[mid] against its right neighbor arr[mid + 1]!",
      "If arr[mid] < arr[mid + 1], we are climbing the ascending left slope so peak MUST lie strictly right (lo = mid + 1); else peak is mid or left of it (hi = mid).",
    ],
    approaches: {
      brute: { name: "Linear Maximum Scan", time: "O(n)", space: "O(1)", summary: "Fails strict O(log n) constraint." },
      optimal: { name: "Mid-Slope Halving", time: "O(log n)", space: "O(1)", summary: "while (lo < hi) converges lo === hi directly onto peak index." },
      pitfall: "Setting hi = mid - 1 when arr[mid] > arr[mid + 1] discards mid even if mid ITSELF is the peak!",
    },
    dryRun: {
      title: "arr = [0, 2, 5, 9, 4, 1]",
      columns: ["lo..hi", "mid", "arr[mid] vs arr[mid+1]", "Move"],
      steps: [
        ["0..5", "2", "5 < 9 (climbing)", "lo = 3"],
        ["3..5", "4", "4 > 1 (falling)", "hi = 4"],
        ["3..4", "3", "9 > 4 (falling)", "hi = 3 -> lo===hi===3!"],
      ],
    },
    starter: {
      javascript: `function peakIndexMountain(arr) {\n  \n}`,
      c: `int peakIndexMountain(int* arr, int n) { return 0; }`,
      python: `def peak_index_mountain(arr: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function peakIndexMountain(arr) {
  let lo = 0, hi = arr.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] < arr[mid + 1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
      c: `int peakIndexMountain(int* arr, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < arr[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
      python: `def peak_index_mountain(arr: list[int]) -> int:
    lo, hi = 0, len(arr) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] < arr[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    },
    testCases: [
      { label: "Sample 1", args: [[0, 1, 0]], expected: 1, inputDisplay: "arr=[0,1,0]" },
      { label: "Sample 2", args: [[0, 10, 5, 2]], expected: 1, inputDisplay: "arr=[0,10,5,2]" },
      { label: "Right Peak", args: [[1, 3, 5, 7, 9, 4]], expected: 4, inputDisplay: "arr=[1,3,5,7,9,4]" },
      { label: "Center Peak", args: [[0, 2, 5, 9, 4, 1]], expected: 3, inputDisplay: "arr=[0,2,5,9,4,1]", hidden: true },
      { label: "Steep Left", args: [[1, 100, 90, 80, 70, 60]], expected: 1, inputDisplay: "arr=[1,100,90,80,70,60]", hidden: true },
      { label: "Long Tail", args: [[2, 4, 6, 8, 10, 12, 11]], expected: 5, inputDisplay: "arr=[2..11]", hidden: true },
    ],
    mcq: {
      question: "Inside while (lo < hi), is accessing arr[mid + 1] ever out of bounds?",
      options: [
        "No—because mid = floor((lo + hi)/2) is strictly < hi whenever lo < hi, so mid + 1 <= arr.length - 1",
        "Yes, if arr has length 3",
        "Only on sorted descending arrays",
        "Only when target is missing",
      ],
      answer: "No—because mid = floor((lo + hi)/2) is strictly < hi whenever lo < hi, so mid + 1 <= arr.length - 1",
      explanation: "Floor rounding ensures mid <= hi - 1, making mid + 1 strictly within valid bounds!",
    },
  },
  {
    slug: "first-and-last-position-sorted",
    moduleSlug: MOD2,
    title: "Find First and Last Position in Sorted Array",
    trackTag: "CNAT Code · Dual Boundary BS",
    difficulty: "Medium",
    pattern: "Leftmost + Rightmost Binary Search",
    companies: ["Meta", "Google", "LinkedIn"],
    acceptance: "45%",
    fnName: "searchRangeBounds",
    compareMode: "exact",
    statement: "Given a non-decreasing integer array nums and an integer target, return [firstIndex, lastIndex] representing the starting and ending positions of target in O(log n) runtime. If target is absent, return [-1, -1].",
    examples: [
      { input: "nums = [5, 7, 7, 8, 8, 10], target = 8", output: "[3, 4]", explanation: "8 spans indices 3 through 4." },
      { input: "nums = [5, 7, 7, 8, 8, 10], target = 6", output: "[-1, -1]", explanation: "6 does not appear." },
    ],
    constraints: ["0 <= nums.length <= 10^5", "Sorted non-decreasingly."],
    hints: [
      "Run TWO separate binary searches instead of scanning linearly once you hit target (scanning degrades to O(n) on all-duplicates!).",
      "First pass: when nums[mid] === target, save ans = mid and keep pushing LEFT (hi = mid - 1); second pass pushes RIGHT (lo = mid + 1)!",
    ],
    approaches: {
      brute: { name: "Expand Outward From First Hit", time: "O(n) worst-case", space: "O(1)", summary: "Fails O(log n) when every item === target." },
      optimal: { name: "Two Dedicated Boundary Binary Searches", time: "O(log n)", space: "O(1)", summary: "findLeft() + findRight() parameterized by findFirst boolean." },
      pitfall: "Forgetting empty array nums = [] returning [-1, -1] cleanly.",
    },
    dryRun: {
      title: "nums = [5, 7, 7, 8, 8, 10], target = 8",
      columns: ["Search Mode", "When nums[mid]===8", "Recorded Bound"],
      steps: [
        ["Leftmost", "Save mid, shrink hi = mid - 1", "3"],
        ["Rightmost", "Save mid, grow lo = mid + 1", "4 -> [3, 4]"],
      ],
    },
    starter: {
      javascript: `function searchRangeBounds(nums, target) {\n  \n}`,
      c: `#include <stdlib.h>\nint* searchRangeBounds(int* nums, int n, int target, int* returnSize) { *returnSize = 2; return NULL; }`,
      python: `def search_range_bounds(nums: list[int], target: int) -> list[int]:\n    return [-1, -1]`,
    },
    solution: {
      javascript: `function searchRangeBounds(nums, target) {
  const findBound = (isFirst) => {
    let lo = 0, hi = nums.length - 1, ans = -1;
    while (lo <= hi) {
      const mid = lo + ((hi - lo) >> 1);
      if (nums[mid] === target) {
        ans = mid;
        if (isFirst) hi = mid - 1;
        else lo = mid + 1;
      } else if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return ans;
  };
  return [findBound(true), findBound(false)];
}`,
      c: `#include <stdlib.h>
static int findBound(int* nums, int n, int target, int isFirst) {
    int lo = 0, hi = n - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (isFirst) hi = mid - 1;
            else lo = mid + 1;
        } else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return ans;
}
int* searchRangeBounds(int* nums, int n, int target, int* returnSize) {
    *returnSize = 2;
    int* res = (int*)malloc(sizeof(int) * 2);
    res[0] = findBound(nums, n, target, 1);
    res[1] = findBound(nums, n, target, 0);
    return res;
}`,
      python: `def search_range_bounds(nums: list[int], target: int) -> list[int]:
    def find_bound(is_first):
        lo, hi, ans = 0, len(nums) - 1, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                ans = mid
                if is_first:
                    hi = mid - 1
                else:
                    lo = mid + 1
            elif nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return ans
    return [find_bound(True), find_bound(False)]`,
    },
    testCases: [
      { label: "Sample 1", args: [[5, 7, 7, 8, 8, 10], 8], expected: [3, 4], inputDisplay: "nums=[5,7,7,8,8,10], target=8" },
      { label: "Sample 2", args: [[5, 7, 7, 8, 8, 10], 6], expected: [-1, -1], inputDisplay: "nums=[5,7,7,8,8,10], target=6" },
      { label: "Empty Array", args: [[], 0], expected: [-1, -1], inputDisplay: "nums=[], target=0" },
      { label: "All Same", args: [[2, 2, 2, 2, 2], 2], expected: [0, 4], inputDisplay: "nums=[2,2,2,2,2], target=2", hidden: true },
      { label: "Single Occurrence", args: [[1, 3, 5, 7], 5], expected: [2, 2], inputDisplay: "nums=[1,3,5,7], target=5", hidden: true },
      { label: "One Element Match", args: [[9], 9], expected: [0, 0], inputDisplay: "nums=[9], target=9", hidden: true },
    ],
    mcq: {
      question: "After finding target once at mid, why NOT just walk left and right with while loops?",
      options: [
        "If all n elements equal target, linear expansion takes O(n) time instead of O(log n)",
        "Array indices might be unsorted",
        "It uses O(n) extra memory",
        "It misses odd occurrences",
      ],
      answer: "If all n elements equal target, linear expansion takes O(n) time instead of O(log n)",
      explanation: "Binary searching both bounds separately locks worst-case runtime at O(log n) even on duplicate-heavy inputs!",
    },
  },
  {
    slug: "find-min-rotated-sorted",
    moduleSlug: MOD2,
    title: "Find Minimum in Rotated Sorted Array",
    trackTag: "CNAT Code · Rotated Pivot Search",
    difficulty: "Medium",
    pattern: "Pivot Halving vs nums[hi]",
    companies: ["Amazon", "Microsoft", "Meta"],
    acceptance: "51%",
    fnName: "findMinRotated",
    compareMode: "exact",
    statement: "Suppose an array of distinct integers sorted in ascending order was rotated cleanly between 1 and n times (for example [0,1,2,4,5,6,7] rotated to [4,5,6,7,0,1,2]). Return the minimum element of this array in O(log n) time.",
    examples: [
      { input: "nums = [3, 4, 5, 1, 2]", output: "1", explanation: "Original sorted array rotated 3 times; minimum is 1." },
      { input: "nums = [4, 5, 6, 7, 0, 1, 2]", output: "0", explanation: "Pivot drop happens at 7 -> 0." },
    ],
    constraints: ["1 <= nums.length <= 5000", "All integers are unique."],
    hints: [
      "Compare nums[mid] with the RIGHT endpoint nums[hi] (not nums[lo]!).",
      "If nums[mid] > nums[hi], the wrap-around drop (and minimum) MUST sit strictly to the right (lo = mid + 1); else hi = mid!",
    ],
    approaches: {
      brute: { name: "Linear Minimum", time: "O(n)", space: "O(1)", summary: "Fails O(log n) bound." },
      optimal: { name: "Compare Mid to Rightmost Element", time: "O(log n)", space: "O(1)", summary: "while (lo < hi) converges lo onto the exact global minimum." },
      pitfall: "Comparing nums[mid] vs nums[lo] is ambiguous on unrotated segments where minimum sits at lo!",
    },
    dryRun: {
      title: "nums = [4, 5, 6, 7, 0, 1, 2]",
      columns: ["lo..hi", "mid (val)", "Compare vs nums[hi]", "Action"],
      steps: [
        ["0..6", "3 (7)", "7 > nums[6]=2", "lo = 4"],
        ["4..6", "5 (1)", "1 <= nums[6]=2", "hi = 5"],
        ["4..5", "4 (0)", "0 <= nums[5]=1", "hi = 4 -> Return nums[4] = 0!"],
      ],
    },
    starter: {
      javascript: `function findMinRotated(nums) {\n  \n}`,
      c: `int findMinRotated(int* nums, int n) { return nums[0]; }`,
      python: `def find_min_rotated(nums: list[int]) -> int:\n    return nums[0]`,
    },
    solution: {
      javascript: `function findMinRotated(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}`,
      c: `int findMinRotated(int* nums, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > nums[hi]) lo = mid + 1;
        else hi = mid;
    }
    return nums[lo];
}`,
      python: `def find_min_rotated(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 4, 5, 1, 2]], expected: 1, inputDisplay: "nums=[3,4,5,1,2]" },
      { label: "Sample 2", args: [[4, 5, 6, 7, 0, 1, 2]], expected: 0, inputDisplay: "nums=[4,5,6,7,0,1,2]" },
      { label: "Already Sorted", args: [[11, 13, 15, 17]], expected: 11, inputDisplay: "nums=[11,13,15,17]" },
      { label: "Two Swapped", args: [[2, 1]], expected: 1, inputDisplay: "nums=[2,1]", hidden: true },
      { label: "Single Item", args: [[42]], expected: 42, inputDisplay: "nums=[42]", hidden: true },
      { label: "Last Element Min", args: [[2, 3, 4, 5, 1]], expected: 1, inputDisplay: "nums=[2,3,4,5,1]", hidden: true },
    ],
    mcq: {
      question: "Why does nums[mid] <= nums[hi] guarantee the minimum cannot lie strictly right of mid?",
      options: [
        "If nums[mid] <= nums[hi] with distinct rotated sorted elements, [mid..hi] is strictly ascending so mid is its smallest",
        "Because nums[hi] is always negative",
        "The array is always even length",
        "Because lo is always the maximum",
      ],
      answer: "If nums[mid] <= nums[hi] with distinct rotated sorted elements, [mid..hi] is strictly ascending so mid is its smallest",
      explanation: "With no drop inside [mid..hi], everything right of mid is strictly greater than nums[mid]!",
    },
  },
  {
    slug: "find-peak-element",
    moduleSlug: MOD2,
    title: "Find Peak Element",
    trackTag: "CNAT Code · Local Maximum BS",
    difficulty: "Medium",
    pattern: "Climb Rising Slope O(log n)",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "46%",
    fnName: "findPeakElement",
    compareMode: "exact",
    statement: "A peak element is strictly greater than its immediate neighbors (imagining nums[-1] = nums[n] = -Infinity). Given a 0-indexed array nums where adjacent elements differ and each test guarantees a unique peak position, return the peak element's index in O(log n) time.",
    examples: [
      { input: "nums = [1, 2, 3, 1]", output: "2", explanation: "3 at index 2 is greater than both 2 and 1." },
      { input: "nums = [1, 10, 5, 2]", output: "1", explanation: "10 at index 1 is strictly taller than 1 and 5." },
    ],
    constraints: ["1 <= nums.length <= 1000", "nums[i] !== nums[i + 1] for all valid i."],
    hints: [
      "Think of water running uphill: wherever nums[mid] < nums[mid + 1], the right side goes higher—there MUST be a peak somewhere to the right!",
      "Notice this is the exact same while (lo < hi) template as Peak Index in Mountain Array, safely handling arrays where boundaries drop off to -Infinity!",
    ],
    approaches: {
      brute: { name: "Linear Neighbor Check", time: "O(n)", space: "O(1)", summary: "Fails strict O(log n) target." },
      optimal: { name: "Rising Slope Halving", time: "O(log n)", space: "O(1)", summary: "Stepping toward the larger neighbor guarantees reaching a peak at convergence." },
      pitfall: "Running out of bounds checking mid - 1 and mid + 1 unnecessarily; comparing ONLY mid vs mid + 1 while lo < hi stays 100% in bounds!",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 1]",
      columns: ["lo..hi", "mid", "nums[mid] < nums[mid+1]?", "Next"],
      steps: [
        ["0..3", "1", "2 < 3 -> True", "lo = 2"],
        ["2..3", "2", "3 < 1 -> False", "hi = 2 -> Stop at index 2!"],
      ],
    },
    starter: {
      javascript: `function findPeakElement(nums) {\n  \n}`,
      c: `int findPeakElement(int* nums, int n) { return 0; }`,
      python: `def find_peak_element(nums: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function findPeakElement(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] < nums[mid + 1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
      c: `int findPeakElement(int* nums, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
      python: `def find_peak_element(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 1]], expected: 2, inputDisplay: "nums=[1,2,3,1]" },
      { label: "Sample 2", args: [[1, 10, 5, 2]], expected: 1, inputDisplay: "nums=[1,10,5,2]" },
      { label: "Single Item", args: [[42]], expected: 0, inputDisplay: "nums=[42]" },
      { label: "Strictly Rising", args: [[1, 2, 3, 4, 5]], expected: 4, inputDisplay: "nums=[1,2,3,4,5]", hidden: true },
      { label: "Strictly Falling", args: [[9, 7, 5, 3, 1]], expected: 0, inputDisplay: "nums=[9,7,5,3,1]", hidden: true },
      { label: "Two Elements", args: [[3, 9]], expected: 1, inputDisplay: "nums=[3,9]", hidden: true },
    ],
    mcq: {
      question: "Why does following the upward side (nums[mid] < nums[mid + 1]) guarantee a peak exists there even with non-mountain valleys?",
      options: [
        "Because nums[n] = -Infinity forces any rising sequence to eventually drop down before hitting the end",
        "All elements are sorted descending",
        "Peaks only exist in odd indices",
        "mid + 1 is always larger than mid - 1",
      ],
      answer: "Because nums[n] = -Infinity forces any rising sequence to eventually drop down before hitting the end",
      explanation: "Either values keep rising all the way to index n - 1 (making n - 1 a peak!) or drop earlier, creating a peak!",
    },
  },
  {
    slug: "single-element-sorted-array",
    moduleSlug: MOD2,
    title: "Single Element in a Sorted Array",
    trackTag: "CNAT Code · Index Parity Binary Search",
    difficulty: "Medium",
    pattern: "Even-Odd Pair Alignment (mid ^ 1)",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "59%",
    fnName: "singleNonDuplicate",
    compareMode: "exact",
    statement: "You are given a sorted array consisting strictly of integers where every element appears exactly TWICE except for ONE single element appearing once. Find and return that single element in O(log n) time and O(1) space.",
    examples: [
      { input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]", output: "2", explanation: "Pairs before 2 start at even indices (0,1); pairs after 2 flip to odd-even!" },
      { input: "nums = [3, 3, 7, 7, 10, 11, 11]", output: "10", explanation: "10 breaks the pair parity alignment." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "Array length is always odd."],
    hints: [
      "Before the single element, every pair occupies (even, odd) indices: (0,1), (2,3), (4,5)...",
      "Check pairs cleanly with bitwise XOR partner = mid ^ 1 (or snap mid even: if mid % 2 === 1 mid--). If nums[mid] === nums[mid + 1], the single element MUST be right (lo = mid + 2)!",
    ],
    approaches: {
      brute: { name: "XOR All Elements", time: "O(n)", space: "O(1)", summary: "Linear pass, misses O(log n) goal." },
      optimal: { name: "Even-Index Binary Search", time: "O(log n)", space: "O(1)", summary: "Force mid even; if it pairs with mid+1 then left half is clean -> lo = mid + 2, else hi = mid." },
      pitfall: "Forgetting to decrement odd mid by 1 before checking nums[mid] === nums[mid + 1] throws off parity!",
    },
    dryRun: {
      title: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
      columns: ["lo..hi", "Even mid", "nums[mid] == nums[mid+1]?", "Next"],
      steps: [
        ["0..8", "4", "nums[4]=3 == nums[5]=4? No", "hi = 4"],
        ["0..4", "2", "nums[2]=2 == nums[3]=3? No", "hi = 2"],
        ["0..2", "0", "nums[0]=1 == nums[1]=1? Yes", "lo = 2 -> nums[2] = 2!"],
      ],
    },
    starter: {
      javascript: `function singleNonDuplicate(nums) {\n  \n}`,
      c: `int singleNonDuplicate(int* nums, int n) { return nums[0]; }`,
      python: `def single_non_duplicate(nums: list[int]) -> int:\n    return nums[0]`,
    },
    solution: {
      javascript: `function singleNonDuplicate(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    let mid = lo + ((hi - lo) >> 1);
    if (mid & 1) mid--;
    if (nums[mid] === nums[mid + 1]) lo = mid + 2;
    else hi = mid;
  }
  return nums[lo];
}`,
      c: `int singleNonDuplicate(int* nums, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid & 1) mid--;
        if (nums[mid] == nums[mid + 1]) lo = mid + 2;
        else hi = mid;
    }
    return nums[lo];
}`,
      python: `def single_non_duplicate(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 2, 3, 3, 4, 4, 8, 8]], expected: 2, inputDisplay: "nums=[1,1,2,3,3,4,4,8,8]" },
      { label: "Sample 2", args: [[3, 3, 7, 7, 10, 11, 11]], expected: 10, inputDisplay: "nums=[3,3,7,7,10,11,11]" },
      { label: "Single Item", args: [[99]], expected: 99, inputDisplay: "nums=[99]" },
      { label: "At First Index", args: [[0, 1, 1, 2, 2]], expected: 0, inputDisplay: "nums=[0,1,1,2,2]", hidden: true },
      { label: "At Last Index", args: [[1, 1, 2, 2, 5]], expected: 5, inputDisplay: "nums=[1,1,2,2,5]", hidden: true },
      { label: "Negative Numbers", args: [[-5, -5, -3, -1, -1]], expected: -3, inputDisplay: "nums=[-5,-5,-3,-1,-1]", hidden: true },
    ],
    mcq: {
      question: "Why jump lo = mid + 2 instead of mid + 1 when even-indexed nums[mid] equals nums[mid + 1]?",
      options: [
        "Both mid and mid + 1 form a verified complete pair, so the unique item lies at mid + 2 or later",
        "To skip odd target values",
        "Because duplicates occur 3 times",
        "To prevent hi from shrinking",
      ],
      answer: "Both mid and mid + 1 form a verified complete pair, so the unique item lies at mid + 2 or later",
      explanation: "Skipping both matched pair indices maintains an odd-length valid remaining search range [lo..hi]!",
    },
  },
  {
    slug: "search-2d-matrix",
    moduleSlug: MOD2,
    title: "Search a 2D Matrix",
    trackTag: "CNAT Code · Virtual 1D Matrix Search",
    difficulty: "Medium",
    pattern: "2D Index Mapping row=mid/cols, col=mid%cols",
    companies: ["Amazon", "Microsoft", "Meta"],
    acceptance: "51%",
    fnName: "searchSortedMatrix",
    compareMode: "exact",
    statement: "You are given an m x n integer matrix where each row is sorted non-decreasingly, AND the first integer of each row is strictly greater than the last integer of the previous row. Return true if target is inside matrix in O(log(m * n)) time, else false.",
    examples: [
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", output: "true", explanation: "3 is at matrix[0][1]." },
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13", output: "false", explanation: "13 is absent." },
    ],
    constraints: ["1 <= m, n <= 100", "Strictly sorted row-major order overall."],
    hints: [
      "Reading top-to-bottom, left-to-right yields ONE sorted flat array of length m * n!",
      "Binary search lo = 0, hi = m * n - 1, decoding any virtual index mid directly into matrix[Math.floor(mid / cols)][mid % cols]!",
    ],
    approaches: {
      brute: { name: "Linear Scan All Cells", time: "O(m * n)", space: "O(1)", summary: "Fails log requirement." },
      optimal: { name: "Single Binary Search Over Virtual 1D Array", time: "O(log(m * n))", space: "O(1)", summary: "No flattening copy needed using / cols and % cols." },
      pitfall: "Dividing and taking modulo by rows instead of cols (mid / rows crashes on rectangular matrices)!",
    },
    dryRun: {
      title: "3x4 matrix, target = 16 -> total 12 cells (lo=0..11)",
      columns: ["lo..hi", "mid", "(mid/4, mid%4)", "Val vs 16"],
      steps: [
        ["0..11", "5", "(1, 1)", "11 < 16 -> lo = 6"],
        ["6..11", "8", "(2, 0)", "23 > 16 -> hi = 7"],
        ["6..7", "6", "(1, 2)", "16 === 16 -> Return true!"],
      ],
    },
    starter: {
      javascript: `function searchSortedMatrix(matrix, target) {\n  \n}`,
      c: `#include <stdbool.h>\nbool searchSortedMatrix(int** matrix, int rows, int* cols, int target) { return false; }`,
      python: `def search_sorted_matrix(matrix: list[list[int]], target: int) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function searchSortedMatrix(matrix, target) {
  const rows = matrix.length, cols = matrix[0].length;
  let lo = 0, hi = rows * cols - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}`,
      c: `#include <stdbool.h>
bool searchSortedMatrix(int** matrix, int rows, int* cols, int target) {
    int n = cols[0];
    int lo = 0, hi = rows * n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int val = matrix[mid / n][mid % n];
        if (val == target) return true;
        if (val < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
      python: `def search_sorted_matrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        val = matrix[mid // cols][mid % cols]
        if val == target:
            return True
        if val < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], expected: true, inputDisplay: "matrix=3x4, target=3" },
      { label: "Sample 2", args: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], expected: false, inputDisplay: "matrix=3x4, target=13" },
      { label: "1x1 Hit", args: [[[5]], 5], expected: true, inputDisplay: "matrix=[[5]], target=5" },
      { label: "Last Corner", args: [[[1, 2], [3, 4], [5, 6]], 6], expected: true, inputDisplay: "matrix=3x2, target=6", hidden: true },
      { label: "Single Row", args: [[[2, 4, 6, 8]], 4], expected: true, inputDisplay: "matrix=[[2,4,6,8]], target=4", hidden: true },
      { label: "Below Min", args: [[[10, 20], [30, 40]], 1], expected: false, inputDisplay: "matrix=2x2, target=1", hidden: true },
    ],
    mcq: {
      question: "For an m rows by n columns matrix, what maps flat index mid to (row, col)?",
      options: [
        "row = Math.floor(mid / n), col = mid % n",
        "row = mid % m, col = Math.floor(mid / m)",
        "row = mid % n, col = Math.floor(mid / n)",
        "row = mid - n, col = mid + n",
      ],
      answer: "row = Math.floor(mid / n), col = mid % n",
      explanation: "Each complete row consumes n (column count) elements!",
    },
  },
  {
    slug: "koko-eating-bananas",
    moduleSlug: MOD2,
    title: "Koko Eating Bananas (Minimum Eating Speed)",
    trackTag: "CNAT Code · Binary Search on Answer",
    difficulty: "Medium",
    pattern: "BS on Answer [1..max(piles)]",
    companies: ["Google", "Meta", "DoorDash"],
    acceptance: "49%",
    fnName: "minEatingSpeedKoko",
    compareMode: "exact",
    statement: "Koko loves bananas. There are n piles where piles[i] is the number of bananas in pile i, and the guards return in h hours. Koko chooses an eating speed k (bananas/hour): each hour she eats up to k bananas from one pile (if fewer than k remain, she finishes that pile and rests the remainder of the hour). Return the minimum integer k allowing her to finish all piles within h hours.",
    examples: [
      { input: "piles = [3, 6, 7, 11], h = 8", output: "4", explanation: "At k=4: 1 + 2 + 2 + 3 = 8 hours." },
      { input: "piles = [30, 11, 23, 4, 20], h = 5", output: "30", explanation: "With only 5 hours for 5 piles, speed must equal max pile (30)." },
    ],
    constraints: ["1 <= piles.length <= 10^4", "piles.length <= h <= 10^9", "1 <= piles[i] <= 10^9"],
    hints: [
      "Speed range is lo = 1 up to hi = max(piles). Higher speed ALWAYS takes <= hours (monotonic!).",
      "For a candidate speed mid, hours needed = sum over piles of Math.ceil(pile / mid). If hours <= h, try smaller speed (ans = mid, hi = mid - 1)!",
    ],
    approaches: {
      brute: { name: "Increment Speed k = 1, 2, 3...", time: "O(max(pile) * n)", space: "O(1)", summary: "TLE up to 10^13." },
      optimal: { name: "Binary Search on Answer [1..maxPile]", time: "O(n log(maxPile))", space: "O(1)", summary: "Evaluates feasibility in O(n) across O(log M) binary search steps." },
      pitfall: "In C, integer division pile / mid floors instead of ceiling! Use (pile + mid - 1) / mid with long long accumulator.",
    },
    dryRun: {
      title: "piles = [3, 6, 7, 11], h = 8, maxPile = 11",
      columns: ["lo..hi", "mid", "Hours Sum", "<= 8?"],
      steps: [
        ["1..11", "6", "1+1+2+2 = 6", "Yes (ans=6, hi=5)"],
        ["1..5", "3", "1+2+3+4 = 10", "No (lo=4)"],
        ["4..5", "4", "1+2+2+3 = 8", "Yes (ans=4, hi=3 -> Stop 4!)"],
      ],
    },
    starter: {
      javascript: `function minEatingSpeedKoko(piles, h) {\n  \n}`,
      c: `int minEatingSpeedKoko(int* piles, int n, int h) { return 0; }`,
      python: `def min_eating_speed_koko(piles: list[int], h: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minEatingSpeedKoko(piles, h) {
  let lo = 1, hi = Math.max(...piles), ans = hi;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
}`,
      c: `int minEatingSpeedKoko(int* piles, int n, int h) {
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) if (piles[i] > hi) hi = piles[i];
    int ans = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int i = 0; i < n; i++) {
            hours += (piles[i] + mid - 1) / mid;
        }
        if (hours <= h) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}`,
      python: `def min_eating_speed_koko(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 6, 7, 11], 8], expected: 4, inputDisplay: "piles=[3,6,7,11], h=8" },
      { label: "Sample 2", args: [[30, 11, 23, 4, 20], 5], expected: 30, inputDisplay: "piles=[30,11,23,4,20], h=5" },
      { label: "Sample 3 Tight", args: [[30, 11, 23, 4, 20], 6], expected: 23, inputDisplay: "piles=[30,11,23,4,20], h=6" },
      { label: "Single Huge Pile", args: [[1000000000], 2], expected: 500000000, inputDisplay: "piles=[1e9], h=2", hidden: true },
      { label: "Lots Of Time", args: [[1, 1, 1, 1], 100], expected: 1, inputDisplay: "piles=[1,1,1,1], h=100", hidden: true },
      { label: "Balanced Piles", args: [[5, 5, 5, 5], 8], expected: 3, inputDisplay: "piles=[5,5,5,5], h=8", hidden: true },
    ],
    mcq: {
      question: "Why is lo = 1 and hi = max(piles) always a valid search interval?",
      options: [
        "Eating at speed 1 is slowest possible, while speed max(piles) finishes 1 pile/hour in exactly piles.length <= h hours",
        "Because average pile speed might exceed max",
        "Speed 0 finishes infinite bananas",
        "All piles must divide evenly by h",
      ],
      answer: "Eating at speed 1 is slowest possible, while speed max(piles) finishes 1 pile/hour in exactly piles.length <= h hours",
      explanation: "Speed above max(piles) never reduces hours below n, bounding the search domain cleanly!",
    },
  },
  {
    slug: "capacity-to-ship-packages-d-days",
    moduleSlug: MOD2,
    title: "Capacity To Ship Packages Within D Days",
    trackTag: "CNAT Code · Partition Capacity BS",
    difficulty: "Medium",
    pattern: "Greedy Simulation + BS on Capacity",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "70%",
    fnName: "shipWithinDays",
    compareMode: "exact",
    statement: "A conveyor belt has packages with weights weights[i] that MUST be shipped in order within days days. Each day the ship loads packages sequentially without exceeding its maximum weight capacity. Return the LEAST ship weight capacity needed to ship every package within days days.",
    examples: [
      { input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5", output: "15", explanation: "Split cleanly as [1..5], [6,7], [8], [9], [10] -> max load 15." },
      { input: "weights = [3,2,2,4,1,4], days = 3", output: "6", explanation: "[3,2], [2,4], [1,4] ships in 3 days at capacity 6." },
    ],
    constraints: ["1 <= days <= weights.length <= 5 * 10^4", "1 <= weights[i] <= 500"],
    hints: [
      "What is the tightest lower bound lo? Max single package weight (you cannot split a package)! Tightest hi? Sum of all weights (ship everything in 1 day)!",
      "Write canShip(cap): greedily pack items until curLoad + w > cap, then start day++ with load = w. Minimize valid cap!",
    ],
    approaches: {
      brute: { name: "Linear Search Capacity or Partition DP", time: "O(n^2 * days)", space: "O(n)", summary: "Slow." },
      optimal: { name: "Binary Search [max(weights) .. sum(weights)]", time: "O(n log(sum))", space: "O(1)", summary: "Monotonic capacity feasibility test takes O(n)." },
      pitfall: "Setting lo = 1 instead of max(weights) lets an impossible tiny capacity trigger extra days or get accepted erroneously!",
    },
    dryRun: {
      title: "weights = [3, 2, 2, 4, 1, 4], days = 3 -> lo=4, hi=16",
      columns: ["lo..hi", "mid", "Days Used", "<= 3?"],
      steps: [
        ["4..16", "10", "[3,2,2,1? stop] -> 2 days", "Yes (ans=10, hi=9)"],
        ["4..9", "6", "[3,2], [2,4], [1,4] -> 3 days", "Yes (ans=6, hi=5)"],
        ["4..5", "4..5", "4 days", "No -> Return 6!"],
      ],
    },
    starter: {
      javascript: `function shipWithinDays(weights, days) {\n  \n}`,
      c: `int shipWithinDays(int* weights, int n, int days) { return 0; }`,
      python: `def ship_within_days(weights: list[int], days: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function shipWithinDays(weights, days) {
  let lo = 0, hi = 0;
  for (const w of weights) {
    if (w > lo) lo = w;
    hi += w;
  }
  const feasible = (cap) => {
    let used = 1, cur = 0;
    for (const w of weights) {
      if (cur + w > cap) { used++; cur = 0; }
      cur += w;
    }
    return used <= days;
  };
  let ans = hi;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (feasible(mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
      c: `int shipWithinDays(int* weights, int n, int days) {
    int lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        if (weights[i] > lo) lo = weights[i];
        hi += weights[i];
    }
    int ans = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int used = 1, cur = 0;
        for (int i = 0; i < n; i++) {
            if (cur + weights[i] > mid) { used++; cur = 0; }
            cur += weights[i];
        }
        if (used <= days) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}`,
      python: `def ship_within_days(weights: list[int], days: int) -> int:
    lo, hi = max(weights), sum(weights)
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        used, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                used += 1
                cur = 0
            cur += w
        if used <= days:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], expected: 15, inputDisplay: "weights=[1..10], days=5" },
      { label: "Sample 2", args: [[3, 2, 2, 4, 1, 4], 3], expected: 6, inputDisplay: "weights=[3,2,2,4,1,4], days=3" },
      { label: "Tight 1 Day", args: [[10, 20, 30], 1], expected: 60, inputDisplay: "weights=[10,20,30], days=1" },
      { label: "Every Day Solo", args: [[1, 2, 3, 1, 1], 4], expected: 3, inputDisplay: "weights=[1,2,3,1,1], days=4", hidden: true },
      { label: "Equal Weights", args: [[5, 5, 5, 5], 2], expected: 10, inputDisplay: "weights=[5,5,5,5], days=2", hidden: true },
      { label: "Single Heavy Package", args: [[1, 1, 1, 100, 1], 5], expected: 100, inputDisplay: "weights=[1,1,1,100,1], days=5", hidden: true },
    ],
    mcq: {
      question: "Why can greedy day-by-day packing validate a candidate capacity accurately?",
      options: [
        "Packages must keep their conveyor order, so filling each day as full as possible without exceeding cap never uses MORE days than optimal",
        "Because packages are sorted ascending",
        "Because days always divides weights evenly",
        "Capacity equals average load",
      ],
      answer: "Packages must keep their conveyor order, so filling each day as full as possible without exceeding cap never uses MORE days than optimal",
      explanation: "With fixed order and positive weights, packing each day greedily minimizes total days required!",
    },
  },
  {
    slug: "split-array-largest-sum",
    moduleSlug: MOD2,
    title: "Split Array Largest Sum (Painters / Book Allocation)",
    trackTag: "CNAT Code · Classic Allocation BS",
    difficulty: "Hard",
    pattern: "Minimize Largest Contiguous Partition Sum",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "56%",
    fnName: "splitArrayLargestSum",
    compareMode: "exact",
    statement: "Given a non-negative integer array nums and an integer k, split nums into k non-empty contiguous subarrays so that the LARGEST sum among those k subarrays is MINIMIZED. Return that minimized largest sum.",
    examples: [
      { input: "nums = [7, 2, 5, 10, 8], k = 2", output: "18", explanation: "Best split is [7, 2, 5] (14) and [10, 8] (18) -> max sum 18." },
      { input: "nums = [1, 2, 3, 4, 5], k = 2", output: "9", explanation: "[1, 2, 3, 4] (10) vs [1, 2, 3] (6) + [4, 5] (9) -> max sum 9." },
    ],
    constraints: ["1 <= nums.length <= 1000", "0 <= nums[i] <= 10^6", "1 <= k <= min(50, nums.length)"],
    hints: [
      "Surprise! This famous Book Allocation / Painter Partition problem is IDENTICAL in logic to Capacity To Ship Packages Within D Days!",
      "Search [max(nums) .. sum(nums)] asking: can we slice nums greedily into <= k chunks where every chunk sum <= mid?",
    ],
    approaches: {
      brute: { name: "2D Dynamic Programming O(n^2 * k)", time: "O(n^2 * k)", space: "O(n * k)", summary: "Works but slower and heavier memory." },
      optimal: { name: "Greedy Feasibility + Binary Search", time: "O(n log(sum))", space: "O(1)", summary: "Finds smallest feasible subarray-sum ceiling cleanly." },
      pitfall: "Forgetting 0 elements edge case when lo = max(nums) handles zeros smoothly as long as parts <= k check succeeds.",
    },
    dryRun: {
      title: "nums = [7, 2, 5, 10, 8], k = 2 -> lo=10, hi=32",
      columns: ["lo..hi", "mid", "Chunks Used", "<= 2?"],
      steps: [
        ["10..32", "21", "[7,2,5]=14, [10,8]=18 -> 2 chunks", "Yes (ans=21, hi=20)"],
        ["10..20", "15", "[7,2,5], [10], [8] -> 3 chunks", "No (lo=16)"],
        ["16..20", "18", "[7,2,5], [10,8] -> 2 chunks", "Yes (ans=18!)"],
      ],
    },
    starter: {
      javascript: `function splitArrayLargestSum(nums, k) {\n  \n}`,
      c: `int splitArrayLargestSum(int* nums, int n, int k) { return 0; }`,
      python: `def split_array_largest_sum(nums: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function splitArrayLargestSum(nums, k) {
  let lo = 0, hi = 0;
  for (const x of nums) {
    if (x > lo) lo = x;
    hi += x;
  }
  let ans = hi;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let parts = 1, cur = 0;
    for (const x of nums) {
      if (cur + x > mid) { parts++; cur = 0; }
      cur += x;
    }
    if (parts <= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
      c: `int splitArrayLargestSum(int* nums, int n, int k) {
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > lo) lo = nums[i];
        hi += nums[i];
    }
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int parts = 1;
        long long cur = 0;
        for (int i = 0; i < n; i++) {
            if (cur + nums[i] > mid) { parts++; cur = 0; }
            cur += nums[i];
        }
        if (parts <= k) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return (int)ans;
}`,
      python: `def split_array_largest_sum(nums: list[int], k: int) -> int:
    lo, hi = max(nums), sum(nums)
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        parts, cur = 1, 0
        for x in nums:
            if cur + x > mid:
                parts += 1
                cur = 0
            cur += x
        if parts <= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[7, 2, 5, 10, 8], 2], expected: 18, inputDisplay: "nums=[7,2,5,10,8], k=2" },
      { label: "Sample 2", args: [[1, 2, 3, 4, 5], 2], expected: 9, inputDisplay: "nums=[1,2,3,4,5], k=2" },
      { label: "Split Every Item", args: [[1, 4, 4], 3], expected: 4, inputDisplay: "nums=[1,4,4], k=3" },
      { label: "Single Chunk", args: [[10, 20, 30], 1], expected: 60, inputDisplay: "nums=[10,20,30], k=1", hidden: true },
      { label: "Book Pages Classic", args: [[12, 34, 67, 90], 2], expected: 113, inputDisplay: "nums=[12,34,67,90], k=2", hidden: true },
      { label: "Zeros Present", args: [[0, 0, 5, 0], 2], expected: 5, inputDisplay: "nums=[0,0,5,0], k=2", hidden: true },
    ],
    mcq: {
      question: "If greedy partitioning produces FEWER than k chunks under cap = mid (parts < k), is mid still feasible for k non-empty chunks?",
      options: [
        "Yes! Any chunk with 2+ elements can simply be split into smaller chunks without raising the max sum",
        "No, parts must match k strictly inside feasibility",
        "Only if array elements are distinct",
        "You must drop excess zeros",
      ],
      answer: "Yes! Any chunk with 2+ elements can simply be split into smaller chunks without raising the max sum",
      explanation: "Because k <= n, splitting fewer chunks down to k non-empty subarrays never exceeds max chunk cap mid!",
    },
  },
  {
    slug: "magnetic-force-between-two-balls",
    moduleSlug: MOD2,
    title: "Magnetic Force Between Two Balls (Aggressive Cows)",
    trackTag: "CNAT Code · Maximize Min Distance BS",
    difficulty: "Medium",
    pattern: "Sort + Greedy Placement Upper BS",
    companies: ["Google", "Amazon", "Salesforce"],
    acceptance: "71%",
    fnName: "maxMagneticForce",
    compareMode: "exact",
    statement: "You have n empty baskets at integer positions position[i] and m magnetic balls. Place all m balls in distinct baskets such that the MINIMUM distance |pos[a] - pos[b]| between any two balls is as LARGE as possible. Return that maximum possible minimum distance.",
    examples: [
      { input: "position = [1, 2, 3, 4, 7], m = 3", output: "3", explanation: "Place balls at baskets 1, 4, and 7 -> min gap = 3." },
      { input: "position = [5, 4, 3, 2, 1, 1000000000], m = 2", output: "999999999", explanation: "Place at 1 and 1000000000." },
    ],
    constraints: ["2 <= m <= position.length <= 10^5", "Positions are distinct integers (unsorted initially!)."],
    hints: [
      "Sort position ascending first! Unlike minimum capacity problems, here we MAXIMIZE a minimum spacing gap!",
      "Search gap d in [1 .. pos[last] - pos[0]]: can you greedily place a ball whenever pos[i] - lastPos >= d and reach >= m balls? If YES, try LARGER gap (ans = mid, lo = mid + 1)!",
    ],
    approaches: {
      brute: { name: "Try All C(n, m) Placements", time: "Exponential", space: "O(1)", summary: "Infeasible." },
      optimal: { name: "Sort + Maximize Gap Binary Search", time: "O(n log n + n log(range))", space: "O(n)", summary: "Upper binary search checking greedy placement count >= m." },
      pitfall: "Forgetting to sort position first breaks greedy gap calculation completely!",
    },
    dryRun: {
      title: "pos = [1, 2, 3, 4, 7], m = 3 -> gap [1..6]",
      columns: ["lo..hi", "mid gap", "Placed Baskets", "Placed >= 3?"],
      steps: [
        ["1..6", "3", "1 -> 4 -> 7 (3 balls)", "Yes (ans=3, lo=4)"],
        ["4..6", "5", "1 -> 7 (2 balls)", "No (hi=4)"],
        ["4..4", "4", "1 -> 7 (2 balls)", "No -> Return 3!"],
      ],
    },
    starter: {
      javascript: `function maxMagneticForce(position, m) {\n  \n}`,
      c: `int maxMagneticForce(int* position, int n, int m) { return 0; }`,
      python: `def max_magnetic_force(position: list[int], m: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxMagneticForce(position, m) {
  const pos = [...position].sort((a, b) => a - b);
  let lo = 1, hi = pos[pos.length - 1] - pos[0], ans = 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let balls = 1, last = pos[0];
    for (let i = 1; i < pos.length; i++) {
      if (pos[i] - last >= mid) {
        balls++;
        last = pos[i];
      }
    }
    if (balls >= m) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}`,
      c: `#include <stdlib.h>
static int cmpP(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
int maxMagneticForce(int* position, int n, int m) {
    qsort(position, n, sizeof(int), cmpP);
    int lo = 1, hi = position[n - 1] - position[0], ans = 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int balls = 1, last = position[0];
        for (int i = 1; i < n; i++) {
            if (position[i] - last >= mid) { balls++; last = position[i]; }
        }
        if (balls >= m) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}`,
      python: `def max_magnetic_force(position: list[int], m: int) -> int:
    pos = sorted(position)
    lo, hi = 1, pos[-1] - pos[0]
    ans = 1
    while lo <= hi:
        mid = (lo + hi) // 2
        balls, last = 1, pos[0]
        for p in pos[1:]:
            if p - last >= mid:
                balls += 1
                last = p
        if balls >= m:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 7], 3], expected: 3, inputDisplay: "pos=[1,2,3,4,7], m=3" },
      { label: "Sample 2", args: [[5, 4, 3, 2, 1, 1000000000], 2], expected: 999999999, inputDisplay: "pos=[5..1e9], m=2" },
      { label: "Unsorted Input", args: [[79, 74, 57, 22], 4], expected: 5, inputDisplay: "pos=[79,74,57,22], m=4" },
      { label: "Fill Every Basket", args: [[2, 4, 6, 8], 4], expected: 2, inputDisplay: "pos=[2,4,6,8], m=4", hidden: true },
      { label: "Even Spread 1..9", args: [[1, 3, 5, 7, 9], 3], expected: 4, inputDisplay: "pos=[1,3,5,7,9], m=3", hidden: true },
      { label: "Two Close Baskets", args: [[10, 12], 2], expected: 2, inputDisplay: "pos=[10,12], m=2", hidden: true },
    ],
    mcq: {
      question: "How does maximizing minimum distance differ from minimizing ship capacity in binary search direction?",
      options: [
        "When mid is feasible here, we record ans and search RIGHT (lo = mid + 1) for an even larger gap!",
        "When feasible, we search left (hi = mid - 1)",
        "Binary search cannot maximize values",
        "It places balls starting from the end",
      ],
      answer: "When mid is feasible here, we record ans and search RIGHT (lo = mid + 1) for an even larger gap!",
      explanation: "Upper-bound binary search maximizes feasible distance by pushing lo upward on valid checks!",
    },
  },
  {
    slug: "find-k-closest-elements",
    moduleSlug: MOD2,
    title: "Find K Closest Elements (Window Start BS)",
    trackTag: "CNAT Code · Binary Search Window Start",
    difficulty: "Medium",
    pattern: "BS Left Bound of Fixed Window [mid..mid+k]",
    companies: ["Meta", "Google", "Uber"],
    acceptance: "48%",
    fnName: "findClosestElements",
    compareMode: "exact",
    statement: "Given a sorted ascending integer array arr, two integers k and x, return the k closest integers to x in the array. The result should also be sorted ascending. An integer a is closer to x than b if |a - x| < |b - x|, or |a - x| === |b - x| and a < b.",
    examples: [
      { input: "arr = [1, 2, 3, 4, 5], k = 4, x = 3", output: "[1, 2, 3, 4]", explanation: "|1-3| == |5-3| == 2, tie breaks smaller -> 1 wins over 5." },
      { input: "arr = [1, 2, 3, 4, 5], k = 4, x = -1", output: "[1, 2, 3, 4]", explanation: "-1 is smaller than everything, picking leftmost 4." },
    ],
    constraints: ["1 <= k <= arr.length <= 10^4", "arr is sorted non-decreasingly."],
    hints: [
      "The answer is ALWAYS a contiguous subarray of length k starting at some index lo in [0 .. n - k]!",
      "Compare candidate window [mid..mid+k-1] against shifted window [mid+1..mid+k]: look only at the two differing endpoints arr[mid] and arr[mid + k]!",
    ],
    approaches: {
      brute: { name: "Two-Pointer Shrink From Ends", time: "O(n - k)", space: "O(1)", summary: "Linear shrinkage." },
      optimal: { name: "Binary Search Window Start Index [0..n-k]", time: "O(log(n - k) + k)", space: "O(1)", summary: "Do NOT take abs(): compare x - arr[mid] > arr[mid + k] - x!" },
      pitfall: "Taking Math.abs(x - arr[mid]) vs Math.abs(arr[mid + k] - x) fails when duplicates equal x (e.g. [1,1,2,2,2,2,3], x=3)!",
    },
    dryRun: {
      title: "arr = [1, 2, 3, 4, 5], k = 4, x = 3 -> lo=0, hi=1",
      columns: ["lo..hi", "mid", "x - arr[mid] vs arr[mid+k] - x", "Move"],
      steps: [
        ["0..1", "0", "3 - 1 (2) vs 5 - 3 (2) -> equal", "hi = 0 -> stop!"],
        ["Final", "lo = 0", "Slice [0..4]", "[1, 2, 3, 4]"],
      ],
    },
    starter: {
      javascript: `function findClosestElements(arr, k, x) {\n  \n}`,
      c: `#include <stdlib.h>\nint* findClosestElements(int* arr, int n, int k, int x, int* returnSize) { *returnSize = k; return NULL; }`,
      python: `def find_closest_elements(arr: list[int], k: int, x: int) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function findClosestElements(arr, k, x) {
  let lo = 0, hi = arr.length - k;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;
    else hi = mid;
  }
  return arr.slice(lo, lo + k);
}`,
      c: `#include <stdlib.h>
int* findClosestElements(int* arr, int n, int k, int x, int* returnSize) {
    int lo = 0, hi = n - k;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;
        else hi = mid;
    }
    *returnSize = k;
    int* res = (int*)malloc(sizeof(int) * k);
    for (int i = 0; i < k; i++) res[i] = arr[lo + i];
    return res;
}`,
      python: `def find_closest_elements(arr: list[int], k: int, x: int) -> list[int]:
    lo, hi = 0, len(arr) - k
    while lo < hi:
        mid = (lo + hi) // 2
        if x - arr[mid] > arr[mid + k] - x:
            lo = mid + 1
        else:
            hi = mid
    return arr[lo:lo + k]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5], 4, 3], expected: [1, 2, 3, 4], inputDisplay: "arr=[1,2,3,4,5], k=4, x=3" },
      { label: "Sample 2", args: [[1, 2, 3, 4, 5], 4, -1], expected: [1, 2, 3, 4], inputDisplay: "arr=[1,2,3,4,5], k=4, x=-1" },
      { label: "Duplicate Trap", args: [[1, 1, 2, 2, 2, 2, 2, 3, 3], 3, 3], expected: [2, 3, 3], inputDisplay: "arr=[1..3], k=3, x=3" },
      { label: "x Beyond Right", args: [[1, 2, 3, 4, 5], 2, 99], expected: [4, 5], inputDisplay: "arr=[1..5], k=2, x=99", hidden: true },
      { label: "Single Item", args: [[10], 1, 3], expected: [10], inputDisplay: "arr=[10], k=1, x=3", hidden: true },
      { label: "Tie Break Smaller", args: [[1, 3, 5, 7], 2, 4], expected: [3, 5], inputDisplay: "arr=[1,3,5,7], k=2, x=4", hidden: true },
    ],
    mcq: {
      question: "Why compare signed (x - arr[mid]) vs (arr[mid + k] - x) WITHOUT Math.abs()?",
      options: [
        "If x sits left of arr[mid], x - arr[mid] <= 0 while arr[mid+k] - x > 0 so it immediately keeps left; with duplicates equal to x, abs would tie ambiguously",
        "Because arr is descending",
        "Math.abs is O(n)",
        "Only positive arrays allow abs",
      ],
      answer: "If x sits left of arr[mid], x - arr[mid] <= 0 while arr[mid+k] - x > 0 so it immediately keeps left; with duplicates equal to x, abs would tie ambiguously",
      explanation: "Signed distances distinguish whether x is left of mid, inside [mid..mid+k], or right of mid+k cleanly!",
    },
  },
];
