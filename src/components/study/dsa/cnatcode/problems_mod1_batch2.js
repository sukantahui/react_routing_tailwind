// CnatCode Extra Problem Bank — Module 1 Batch 2 (Problems #36–#45, topicIndex 15..24)
export const PROBLEMS_MOD1_BATCH2 = [
  {
    id: 36,
    slug: "contains-duplicate-ii",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 15,
    title: "Contains Duplicate II (Nearby Within Distance k)",
    trackTag: "CNAT Code #36 · Index Distance Map",
    difficulty: "Easy",
    pattern: "Hash Map Last-Seen Index",
    companies: ["Meta", "Google", "Airbnb"],
    acceptance: "47%",
    fnName: "containsNearbyDuplicate",
    compareMode: "exact",
    statement:
      "Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k.",
    examples: [
      { input: "nums = [1, 2, 3, 1], k = 3", output: "true", explanation: "Duplicate 1 sits at indices 0 and 3; |3 - 0| = 3 <= 3." },
      { input: "nums = [1, 2, 3, 1, 2, 3], k = 2", output: "false", explanation: "Nearest duplicates sit distance 3 apart (> 2)." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "0 <= k <= 10^5"],
    hints: [
      "Store value -> MOST RECENT index in a Hash Map as you scan left to right.",
      "Whenever you meet value x again at index i, check if i - lastIdx.get(x) <= k; either way update lastIdx.set(x, i) so later copies check against the closest neighbor!",
    ],
    approaches: {
      brute: { name: "Check Window of Size k", time: "O(n * k)", space: "O(1)", summary: "Too slow when k reaches 10^5." },
      optimal: { name: "Last-Seen Index Hash Map", time: "O(n)", space: "O(n)", summary: "Overwriting earlier index with newer index guarantees minimum distance check." },
      pitfall: "Checking k == 0 edge case: distinct indices i != j can NEVER have distance <= 0, and updating lastIdx AFTER checking handles k == 0 automatically!",
    },
    dryRun: {
      title: "nums = [1, 0, 1, 1], k = 1",
      columns: ["i", "x", "lastIdx[x]", "i - last <= 1?", "Map After"],
      steps: [
        ["0", "1", "-", "No", "{1: 0}"],
        ["1", "0", "-", "No", "{1: 0, 0: 1}"],
        ["2", "1", "0", "2 - 0 = 2 > 1 (No)", "{1: 2, 0: 1}"],
        ["3", "1", "2", "3 - 2 = 1 <= 1 (Yes!)", "Return true"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function containsNearbyDuplicate(nums, k) {
  
}`,
      c: `#include <stdbool.h>
// Hash map storing val -> lastIndex (or sliding Set window of <= k items) in O(n).`,
      python: `def contains_nearby_duplicate(nums: list[int], k: int) -> bool:
    last = {}
    return False`,
    },
    solution: {
      javascript: `function containsNearbyDuplicate(nums, k) {
  const last = new Map();
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (last.has(x) && i - last.get(x) <= k) return true;
    last.set(x, i);
  }
  return false;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
typedef struct { int key; int idx; char used; } Slot;
bool containsNearbyDuplicate(int* nums, int n, int k) {
    int cap = n * 2 + 7;
    Slot* t = (Slot*)calloc(cap, sizeof(Slot));
    for (int i = 0; i < n; i++) {
        unsigned h = ((unsigned)nums[i] * 2654435761u) % cap;
        while (t[h].used && t[h].key != nums[i]) h = (h + 1) % cap;
        if (t[h].used && i - t[h].idx <= k) { free(t); return true; }
        t[h].used = 1; t[h].key = nums[i]; t[h].idx = i;
    }
    free(t);
    return false;
}`,
      python: `def contains_nearby_duplicate(nums: list[int], k: int) -> bool:
    last = {}
    for i, x in enumerate(nums):
        if x in last and i - last[x] <= k:
            return True
        last[x] = i
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 1], 3], expected: true, inputDisplay: "nums=[1,2,3,1], k=3" },
      { label: "Close Copy After Far Copy", args: [[1, 0, 1, 1], 1], expected: true, inputDisplay: "nums=[1,0,1,1], k=1" },
      { label: "Too Far Apart", args: [[1, 2, 3, 1, 2, 3], 2], expected: false, inputDisplay: "nums=[1,2,3,1,2,3], k=2" },
      { label: "k Zero", args: [[1, 1], 0], expected: false, inputDisplay: "nums=[1,1], k=0", hidden: true },
      { label: "Single Item", args: [[5], 10], expected: false, inputDisplay: "nums=[5], k=10", hidden: true },
      { label: "Negative Dupes", args: [[-3, 9, -3], 2], expected: true, inputDisplay: "nums=[-3,9,-3], k=2", hidden: true },
    ],
    mcq: {
      question: "On nums = [1, 0, 1, 1], k = 1, why MUST we overwrite last.set(1, 2) at index 2 even though distance 2 - 0 = 2 > 1 failed?",
      options: [
        "Because a third '1' arriving at index 3 pairs closely with index 2 (distance 3 - 2 = 1 <= 1!), which keeping old index 0 would miss!",
        "Because Map keys cannot stay smaller than 1",
        "To keep Map sorted ascending",
        "To save O(n) space",
      ],
      answer: "Because a third '1' arriving at index 3 pairs closely with index 2 (distance 3 - 2 = 1 <= 1!), which keeping old index 0 would miss!",
      explanation: "Only the latest position matters for minimizing distance 'j - i' for any future occurrence at j.",
    },
  },
  {
    id: 37,
    slug: "single-number-xor",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 16,
    title: "Single Number (Bitwise XOR Symmetry)",
    trackTag: "CNAT Code #37 · Constant-Space XOR",
    difficulty: "Easy",
    pattern: "Self-Inverse XOR Accumulation",
    companies: ["Amazon", "Apple", "Google"],
    acceptance: "74%",
    fnName: "singleNumber",
    compareMode: "exact",
    statement:
      "Given a non-empty integer array nums where EVERY element appears TWICE except for ONE lone element appearing once, find that single lone element in O(n) time and O(1) extra memory.",
    examples: [
      { input: "nums = [2, 2, 1]", output: "1", explanation: "2 ^ 2 ^ 1 = 0 ^ 1 = 1." },
      { input: "nums = [4, 1, 2, 1, 2]", output: "4", explanation: "1s cancel and 2s cancel, leaving 4." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "Every element repeats twice except one unique element."],
    hints: [
      "Using a Hash Set uses O(n) space. Think about bit-level parity: what does x ^ x equal?",
      "Since x ^ x == 0 and x ^ 0 == x (and XOR order doesn't matter), XORing ALL elements cancels every pair cleanly regardless of positions!",
    ],
    approaches: {
      brute: { name: "Hash Map Frequency", time: "O(n)", space: "O(n)", summary: "Fails O(1) space constraint." },
      optimal: { name: "Running XOR Fold", time: "O(n)", space: "O(1)", summary: "XOR every item into accumulator 'acc ^= x'." },
      pitfall: "Sorting takes O(n log n); Hash Map takes O(n) space; only XOR achieves BOTH O(n) time and O(1) space.",
    },
    dryRun: {
      title: "nums = [4, 1, 2, 1, 2]",
      columns: ["Step", "x", "Binary XOR Step", "acc"],
      steps: [
        ["0", "4", "0 ^ 4", "4 (100)"],
        ["1", "1", "4 ^ 1", "5 (101)"],
        ["2", "2", "5 ^ 2", "7 (111)"],
        ["3", "1", "7 ^ 1 (cancels first 1)", "6 (110)"],
        ["4", "2", "6 ^ 2 (cancels first 2)", "4!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function singleNumber(nums) {
  
}`,
      c: `int singleNumber(int* nums, int n) {
    int ans = 0;
    for (int i = 0; i < n; i++) ans ^= nums[i];
    return ans;
}`,
      python: `def single_number(nums: list[int]) -> int:
    ans = 0
    return ans`,
    },
    solution: {
      javascript: `function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}`,
      c: `int singleNumber(int* nums, int n) {
    int ans = 0;
    for (int i = 0; i < n; i++) ans ^= nums[i];
    return ans;
}`,
      python: `def single_number(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 2, 1]], expected: 1, inputDisplay: "nums=[2,2,1]" },
      { label: "Sample 2", args: [[4, 1, 2, 1, 2]], expected: 4, inputDisplay: "nums=[4,1,2,1,2]" },
      { label: "Single Element", args: [[99]], expected: 99, inputDisplay: "nums=[99]" },
      { label: "Negative Numbers", args: [[-7, 3, -7]], expected: 3, inputDisplay: "nums=[-7,3,-7]", hidden: true },
      { label: "Zero Lone", args: [[8, 0, 8]], expected: 0, inputDisplay: "nums=[8,0,8]", hidden: true },
      { label: "All Neg Lone", args: [[-5, -2, -5]], expected: -2, inputDisplay: "nums=[-5,-2,-5]", hidden: true },
    ],
    mcq: {
      question: "What happens if an array contains elements repeating THREE times instead of TWICE?",
      options: [
        "Plain XOR breaks because x ^ x ^ x == x (non-zero!), requiring bit-count mod 3 across all 32 bit positions instead",
        "Plain XOR still works cleanly",
        "XOR reverses bit order automatically",
        "XOR throws arithmetic overflow",
      ],
      answer: "Plain XOR breaks because x ^ x ^ x == x (non-zero!), requiring bit-count mod 3 across all 32 bit positions instead",
      explanation: "XOR is addition modulo 2 ('even cancellation'); odd triple repeats require counting each bit mod 3!",
    },
  },
  {
    id: 38,
    slug: "intersection-of-two-arrays",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 17,
    title: "Intersection of Two Arrays",
    trackTag: "CNAT Code #38 · Deduplicated Set Intersection",
    difficulty: "Easy",
    pattern: "Hash Set Deduplication",
    companies: ["Meta", "Amazon", "Bloomberg"],
    acceptance: "75%",
    fnName: "arrayIntersection",
    compareMode: "unordered-flat",
    statement:
      "Given two integer arrays nums1 and nums2, return an array of their UNIQUE common elements (each common value must appear ONLY ONCE in the result, in any order).",
    examples: [
      { input: "nums1 = [1, 2, 2, 1], nums2 = [2, 2]", output: "[2]", explanation: "2 appears in both; returned only once." },
      { input: "nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]", output: "[4, 9]", explanation: "Common distinct elements are 4 and 9." },
    ],
    constraints: ["1 <= nums1.length, nums2.length <= 1000", "0 <= nums1[i], nums2[i] <= 1000"],
    hints: [
      "Store elements of the shorter array into a Hash Set s1.",
      "Loop elements of the other array: when s1.has(x), push x into result AND delete x from s1 ('s1.delete(x)') so duplicates aren't pushed twice!",
    ],
    approaches: {
      brute: { name: "Nested Scan + Dedupe", time: "O(n * m)", space: "O(min(n,m))", summary: "Repeated linear search." },
      optimal: { name: "Set Lookup + Delete-on-Hit", time: "O(n + m)", space: "O(min(n, m))", summary: "Delete matched key from Set immediately instead of building a second Set." },
      pitfall: "Forgetting 's1.delete(x)' emits duplicate outputs like '[2, 2]' on 'nums2 = [2, 2]'!",
    },
    dryRun: {
      title: "nums1=[4,9,5], nums2=[9,4,9,8,4]",
      columns: ["Item x in nums2", "In s1={4,9,5}?", "Action / s1 After"],
      steps: [
        ["9", "Yes", "Add 9, delete 9 -> s1={4,5}"],
        ["4", "Yes", "Add 4, delete 4 -> s1={5}"],
        ["9", "No (already removed!)", "Skip duplicate!"],
        ["8, 4", "No / No", "Return [9, 4]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
function arrayIntersection(nums1, nums2) {
  
}`,
      c: `// Since 0 <= nums[i] <= 1000, a static seen[1001] array solves in O(n + m) cleanly!`,
      python: `def array_intersection(nums1: list[int], nums2: list[int]) -> list[int]:
    return list(set(nums1) & set(nums2))`,
    },
    solution: {
      javascript: `function arrayIntersection(nums1, nums2) {
  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];
  const s = new Set(nums1);
  const res = [];
  for (const x of nums2) {
    if (s.has(x)) {
      res.push(x);
      s.delete(x);
    }
  }
  return res;
}`,
      c: `int arrayIntersection(int* a, int n, int* b, int m, int* out) {
    char seen[1001] = {0};
    for (int i = 0; i < n; i++) seen[a[i]] = 1;
    int k = 0;
    for (int j = 0; j < m; j++) {
        if (seen[b[j]] == 1) {
            out[k++] = b[j];
            seen[b[j]] = 0;
        }
    }
    return k;
}`,
      python: `def array_intersection(nums1: list[int], nums2: list[int]) -> list[int]:
    return list(set(nums1) & set(nums2))`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 2, 1], [2, 2]], expected: [2], inputDisplay: "[1,2,2,1] & [2,2]" },
      { label: "Sample 2", args: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9], inputDisplay: "[4,9,5] & [9,4,9,8,4]" },
      { label: "Disjoint", args: [[1, 2], [3, 4]], expected: [], inputDisplay: "[1,2] & [3,4]" },
      { label: "Zero Common", args: [[0, 0], [0, 5]], expected: [0], inputDisplay: "[0,0] & [0,5]", hidden: true },
      { label: "Identical", args: [[7, 8, 9], [9, 8, 7]], expected: [7, 8, 9], inputDisplay: "[7,8,9] & [9,8,7]", hidden: true },
      { label: "All Same", args: [[5, 5, 5], [5]], expected: [5], inputDisplay: "[5,5,5] & [5]", hidden: true },
    ],
    mcq: {
      question: "Why do we convert the SHORTER array ('nums1.length <= nums2.length') into the Hash Set?",
      options: [
        "Minimizes Set heap memory down to O(min(n, m)) instead of O(max(n, m))",
        "Hash Sets reject arrays longer than 1000",
        "Shorter arrays guarantee sorted intersection order",
        "Because larger arrays cannot be hashed",
      ],
      answer: "Minimizes Set heap memory down to O(min(n, m)) instead of O(max(n, m))",
      explanation: "If n = 10^6 and m = 5, hashing the 5-element array saves ~200,000x memory!",
    },
  },
  {
    id: 39,
    slug: "find-pivot-index",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 18,
    title: "Find Pivot Index (Equilibrium Index)",
    trackTag: "CNAT Code #39 · Prefix Balance O(1) Space",
    difficulty: "Easy",
    pattern: "Total Sum - Left Prefix Balance",
    companies: ["Goldman Sachs", "Meta", "Microsoft"],
    acceptance: "59%",
    fnName: "pivotIndex",
    compareMode: "exact",
    statement:
      "Given an integer array nums, return the LEFTMOST pivot index where the sum of all numbers strictly to its left equals the sum of all numbers strictly to its right (edges have empty sum = 0). Return -1 if none exists.",
    examples: [
      { input: "nums = [1, 7, 3, 6, 5, 6]", output: "3", explanation: "Left sum = 1+7+3 = 11; Right sum = 5+6 = 11." },
      { input: "nums = [2, 1, -1]", output: "0", explanation: "At index 0: left empty sum = 0; right sum = 1 + (-1) = 0!" },
    ],
    constraints: ["1 <= nums.length <= 10^4", "-1000 <= nums[i] <= 1000"],
    hints: [
      "Compute 'totalSum' once first. At index 'i', if 'leftSum' holds elements strictly before 'i', what does 'rightSum' equal?",
      "'rightSum = totalSum - leftSum - nums[i]'! Check 'if (leftSum === totalSum - leftSum - nums[i]) return i;' BEFORE adding 'nums[i]' to 'leftSum'.",
    ],
    approaches: {
      brute: { name: "Left/Right Array Prefix Tables", time: "O(n)", space: "O(n)", summary: "Stores separate left[] and right[] arrays." },
      optimal: { name: "Scalar LeftSum vs TotalSum", time: "O(n)", space: "O(1)", summary: "Derive rightSum in O(1) directly from totalSum - leftSum - nums[i]." },
      pitfall: "Scanning backwards OR returning wrong rightmost index fails on ties like '[0, 0, 0]' ('must return leftmost 0!'); also index 0 & n-1 are valid pivots with empty-side sum 0.",
    },
    dryRun: {
      title: "nums = [1, 7, 3, 6, 5, 6] (totalSum = 28)",
      columns: ["i", "nums[i]", "leftSum", "rightSum = 28 - left - nums[i]", "Match?"],
      steps: [
        ["0", "1", "0", "27", "No -> left=1"],
        ["1", "7", "1", "20", "No -> left=8"],
        ["2", "3", "8", "17", "No -> left=11"],
        ["3", "6", "11", "28 - 11 - 6 = 11", "Yes! Return 3"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function pivotIndex(nums) {
  
}`,
      c: `int pivotIndex(int* nums, int n) {
    int total = 0, left = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    // Scan i = 0..n-1 checking left == total - left - nums[i]
    return -1;
}`,
      python: `def pivot_index(nums: list[int]) -> int:
    total = sum(nums)
    left = 0
    return -1`,
    },
    solution: {
      javascript: `function pivotIndex(nums) {
  let total = 0;
  for (const x of nums) total += x;
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
}`,
      c: `int pivotIndex(int* nums, int n) {
    int total = 0, left = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    for (int i = 0; i < n; i++) {
        if (left == total - left - nums[i]) return i;
        left += nums[i];
    }
    return -1;
}`,
      python: `def pivot_index(nums: list[int]) -> int:
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 7, 3, 6, 5, 6]], expected: 3, inputDisplay: "[1,7,3,6,5,6]" },
      { label: "Zero Left Edge", args: [[2, 1, -1]], expected: 0, inputDisplay: "[2,1,-1]" },
      { label: "No Pivot", args: [[1, 2, 3]], expected: -1, inputDisplay: "[1,2,3]" },
      { label: "Zero Right Edge", args: [[-1, 1, 5]], expected: 2, inputDisplay: "[-1,1,5]", hidden: true },
      { label: "Single Item", args: [[42]], expected: 0, inputDisplay: "[42]", hidden: true },
      { label: "Leftmost Tie", args: [[0, 0, 0]], expected: 0, inputDisplay: "[0,0,0]", hidden: true },
    ],
    mcq: {
      question: "Why shouldn't you use Two Pointers from left & right closing toward center ('if lSum < rSum l++ else r--') to find Pivot Index?",
      options: [
        "Arrays with negative numbers are non-monotonic ('adding negative numbers shrinks running sum'), breaking greedy two-pointer movement!",
        "Two Pointers cannot return index 0",
        "Two Pointers takes O(n^2) time",
        "Prefix sum cannot handle negative integers",
      ],
      answer: "Arrays with negative numbers are non-monotonic ('adding negative numbers shrinks running sum'), breaking greedy two-pointer movement!",
      explanation: "Total sum minus left sum evaluates every candidate index cleanly regardless of negative values!",
    },
  },
  {
    id: 40,
    slug: "ransom-note-frequency",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 19,
    title: "Ransom Note (Supply & Demand Frequency Array)",
    trackTag: "CNAT Code #40 · Character Supply Budget",
    difficulty: "Easy",
    pattern: "26-Letter Supply Array",
    companies: ["Meta", "Amazon", "Adobe"],
    acceptance: "63%",
    fnName: "canConstructRansom",
    compareMode: "exact",
    statement:
      "Given two lowercase strings ransomNote and magazine, return true if ransomNote can be constructed by cutting letters from magazine (each letter in magazine may be used AT MOST ONCE).",
    examples: [
      { input: 'ransomNote = "aa", magazine = "aab"', output: "true", explanation: "Magazine has two 'a's, enough for 'aa'." },
      { input: 'ransomNote = "aa", magazine = "ab"', output: "false", explanation: "Only one 'a' available in magazine." },
    ],
    constraints: ["1 <= ransomNote.length, magazine.length <= 10^5", "Lowercase English letters only."],
    hints: [
      "Early reject in O(1): if 'ransomNote.length > magazine.length', return false immediately!",
      "Build supply counts from 'magazine' ('cnt[ch]++'), then subtract demand across 'ransomNote' ('if (--cnt[ch] < 0) return false').",
    ],
    approaches: {
      brute: { name: "Repeated String Erase", time: "O(m * n)", space: "O(m)", summary: "Linear scan + char deletion per note char." },
      optimal: { name: "26-Bucket Supply Check", time: "O(m + n)", space: "O(1)", summary: "Single 26-int array counts available letters and exits early on first deficit." },
      pitfall: "Using a single 'Set' instead of frequency counts fails on ''aa'' vs ''ab''!",
    },
    dryRun: {
      title: 'ransomNote = "aa", magazine = "aab"',
      columns: ["Stage", "Char", "Bucket Count", "Status"],
      steps: [
        ["Supply", "a, a, b", "cnt['a']=2, cnt['b']=1", "Built budget"],
        ["Demand 0", "'a'", "--cnt['a'] -> 1 >= 0", "OK"],
        ["Demand 1", "'a'", "--cnt['a'] -> 0 >= 0", "OK -> return true"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
function canConstructRansom(ransomNote, magazine) {
  
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool canConstructRansom(char* note, char* mag) {
    int cnt[26] = {0};
    return true;
}`,
      python: `def can_construct_ransom(ransom_note: str, magazine: str) -> bool:
    return True`,
    },
    solution: {
      javascript: `function canConstructRansom(ransomNote, magazine) {
  if (ransomNote.length > magazine.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < magazine.length; i++) {
    cnt[magazine.charCodeAt(i) - 97]++;
  }
  for (let i = 0; i < ransomNote.length; i++) {
    const idx = ransomNote.charCodeAt(i) - 97;
    if (--cnt[idx] < 0) return false;
  }
  return true;
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool canConstructRansom(char* note, char* mag) {
    if (strlen(note) > strlen(mag)) return false;
    int cnt[26] = {0};
    for (int i = 0; mag[i]; i++) cnt[mag[i] - 'a']++;
    for (int i = 0; note[i]; i++) {
        if (--cnt[note[i] - 'a'] < 0) return false;
    }
    return true;
}`,
      python: `def can_construct_ransom(ransom_note: str, magazine: str) -> bool:
    if len(ransom_note) > len(magazine):
        return False
    cnt = [0] * 26
    for ch in magazine:
        cnt[ord(ch) - 97] += 1
    for ch in ransom_note:
        idx = ord(ch) - 97
        cnt[idx] -= 1
        if cnt[idx] < 0:
            return False
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["aa", "aab"], expected: true, inputDisplay: 'note="aa", mag="aab"' },
      { label: "Sample 2", args: ["aa", "ab"], expected: false, inputDisplay: 'note="aa", mag="ab"' },
      { label: "Note Longer", args: ["hello", "hi"], expected: false, inputDisplay: 'note="hello", mag="hi"' },
      { label: "Exact Anagram", args: ["coder", "decor"], expected: true, inputDisplay: 'note="coder", mag="decor"', hidden: true },
      { label: "Single Char", args: ["z", "xyz"], expected: true, inputDisplay: 'note="z", mag="xyz"', hidden: true },
      { label: "Disjoint", args: ["abc", "def"], expected: false, inputDisplay: 'note="abc", mag="def"', hidden: true },
    ],
    mcq: {
      question: "Why check 'if (ransomNote.length > magazine.length) return false;' at the very top?",
      options: [
        "By Pigeonhole Principle, magazine lacks enough total characters to even match note's length -> O(1) instant reject!",
        "Because strings longer than magazine throw index errors",
        "Because character codes exceed 26",
        "To sort magazine characters",
      ],
      answer: "By Pigeonhole Principle, magazine lacks enough total characters to even match note's length -> O(1) instant reject!",
      explanation: "If |note| > |magazine|, at least one cut-out fails cleanly before building any frequency table.",
    },
  },
  {
    id: 41,
    slug: "isomorphic-strings",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 20,
    title: "Isomorphic Strings (One-to-One Bijection)",
    trackTag: "CNAT Code #41 · Bidirectional Mapping",
    difficulty: "Easy",
    pattern: "Dual Bijection Map",
    companies: ["LinkedIn", "Google", "Amazon"],
    acceptance: "45%",
    fnName: "isIsomorphic",
    compareMode: "exact",
    statement:
      "Two equal-length strings s and t are isomorphic if every occurrence of each character in s can be mapped consistently to a character in t preserving order AND NO two distinct characters in s may map to the same character in t.",
    examples: [
      { input: 's = "egg", t = "add"', output: "true", explanation: "e <-> a and g <-> d cleanly." },
      { input: 's = "badc", t = "baba"', output: "false", explanation: "d and b would BOTH map onto 'b' (violates one-to-one bijection!)." },
    ],
    constraints: ["1 <= s.length <= 5 * 10^4", "t.length == s.length"],
    hints: [
      "A single forward map 's -> t' fails on 's='badc', t='baba'' where both 'b' and 'd' attempt to map onto 'b'!",
      "Keep TWO maps 'sToT' and 'tToS' (or compare lastSeen arrays 'lastS[c1] === lastT[c2]'!). Any conflict in EITHER direction returns false!",
    ],
    approaches: {
      brute: { name: "Single Map + Linear Value Search", time: "O(n^2)", space: "O(n)", summary: "Scanning map values breaks O(n)." },
      optimal: { name: "Bidirectional Bijection Maps", time: "O(n)", space: "O(1)", summary: "Check both s[i] -> t[i] and t[i] -> s[i] simultaneously in O(1)." },
      pitfall: "Checking ONLY one direction 's -> t' wrongly returns 'true' for 's = 'ab', t = 'aa''!",
    },
    dryRun: {
      title: 's = "badc", t = "baba"',
      columns: ["i", "s[i], t[i]", "sToT", "tToS", "Status"],
      steps: [
        ["0", "b, b", "{b:b}", "{b:b}", "OK"],
        ["1", "a, a", "{b:b, a:a}", "{b:b, a:a}", "OK"],
        ["2", "d, b", "d unused...", "b ALREADY maps to 'b' != 'd'!", "Return false!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isIsomorphic(s, t) {
  
}`,
      c: `#include <stdbool.h>
bool isIsomorphic(char* s, char* t) {
    int lastS[256] = {0}, lastT[256] = {0};
    for (int i = 0; s[i]; i++) {
        // Compare lastS[(unsigned char)s[i]] != lastT[(unsigned char)t[i]]!
    }
    return true;
}`,
      python: `def is_isomorphic(s: str, t: str) -> bool:
    s2t, t2s = {}, {}
    return True`,
    },
    solution: {
      javascript: `function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const s2t = new Map();
  const t2s = new Map();
  for (let i = 0; i < s.length; i++) {
    const a = s[i], b = t[i];
    if ((s2t.has(a) && s2t.get(a) !== b) || (t2s.has(b) && t2s.get(b) !== a)) {
      return false;
    }
    s2t.set(a, b);
    t2s.set(b, a);
  }
  return true;
}`,
      c: `#include <stdbool.h>
bool isIsomorphic(char* s, char* t) {
    int m1[256] = {0}, m2[256] = {0};
    for (int i = 0; s[i] && t[i]; i++) {
        unsigned char a = (unsigned char)s[i], b = (unsigned char)t[i];
        if (m1[a] != m2[b]) return false;
        m1[a] = i + 1;
        m2[b] = i + 1;
    }
    return true;
}`,
      python: `def is_isomorphic(s: str, t: str) -> bool:
    s2t, t2s = {}, {}
    for a, b in zip(s, t):
        if (a in s2t and s2t[a] != b) or (b in t2s and t2s[b] != a):
            return False
        s2t[a] = b
        t2s[b] = a
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["egg", "add"], expected: true, inputDisplay: 's="egg", t="add"' },
      { label: "Sample 2", args: ["foo", "bar"], expected: false, inputDisplay: 's="foo", t="bar"' },
      { label: "Non-Injective Trap", args: ["badc", "baba"], expected: false, inputDisplay: 's="badc", t="baba"' },
      { label: "Paper Title", args: ["paper", "title"], expected: true, inputDisplay: 's="paper", t="title"', hidden: true },
      { label: "Self Mapping", args: ["abc", "abc"], expected: true, inputDisplay: 's="abc", t="abc"', hidden: true },
      { label: "Many To One Fail", args: ["ab", "aa"], expected: false, inputDisplay: 's="ab", t="aa"', hidden: true },
    ],
    mcq: {
      question: "Why does comparing 'm1[s[i]] === m2[t[i]]' using last seen 'index + 1' replace two Hash Maps cleanly in C?",
      options: [
        "Characters behave isomorphically iff their last occurrence position matches identically in BOTH strings (0 encodes unseen!)",
        "Because ASCII letters never repeat more than twice",
        "Because index 0 matches ASCII null",
        "To sort string characters by ASCII",
      ],
      answer: "Characters behave isomorphically iff their last occurrence position matches identically in BOTH strings (0 encodes unseen!)",
      explanation: "Using 'i + 1' distinguishes unseen ('0') cleanly from index '0' ('1') while testing 1-to-1 correspondence in constant space!",
    },
  },
  {
    id: 42,
    slug: "word-pattern",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 21,
    title: "Word Pattern (Char-to-Word Bijection)",
    trackTag: "CNAT Code #42 · Bijection & Prototype Key Trap",
    difficulty: "Easy",
    pattern: "Char <-> Word Bijection Map",
    companies: ["Dropbox", "Uber", "Meta"],
    acceptance: "42%",
    fnName: "wordPattern",
    compareMode: "exact",
    statement:
      "Given a pattern string and space-separated string s, return true if s follows the exact same bijection pattern (every letter maps uniquely to one non-empty word and vice versa).",
    examples: [
      { input: 'pattern = "abba", s = "dog cat cat dog"', output: "true", explanation: "a <-> dog and b <-> cat uniquely." },
      { input: 'pattern = "abba", s = "dog constructor constructor dog"', output: "true", explanation: "JS trap: 'constructor' collides with Object.prototype if plain {} object is used instead of new Map()!" },
    ],
    constraints: ["1 <= pattern.length <= 300", "Words in s separated by single space."],
    hints: [
      "Split 'words = s.split(' ')' and check 'if (words.length !== pattern.length) return false;' immediately!",
      "In JavaScript, ALWAYS use 'new Map()' instead of plain '{}' objects ('{}' has inherited prototype keys like 'constructor' and 'toString' that crash bijection checks!).",
    ],
    approaches: {
      brute: { name: "Linear Search Bijection", time: "O(n^2)", space: "O(n)", summary: "Checks unique word pairings per char." },
      optimal: { name: "Two JS Maps (c2w & w2c)", time: "O(n)", space: "O(n)", summary: "Verify forward char->word and reverse word->char consistency via ES6 Map." },
      pitfall: 'In JavaScript, `const obj = {}; obj["constructor"]` is TRUTHY (`Function Object`) — breaking plain `{}` lookups on `"constructor"` word test cases!',
    },
    dryRun: {
      title: 'pattern="abba", s="dog cat cat fish"',
      columns: ["i", "char, word", "c2w", "w2c", "Decision"],
      steps: [
        ["0", "a, dog", "{a: dog}", "{dog: a}", "OK"],
        ["1", "b, cat", "{a: dog, b: cat}", "{dog: a, cat: b}", "OK"],
        ["2", "b, cat", "matches b->cat & cat->b", "same", "OK"],
        ["3", "a, fish", "a already mapped to 'dog' != 'fish'", "-", "Return false!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
function wordPattern(pattern, s) {
  
}`,
      c: `// Split s by spaces via strtok/pointers and track char -> word & word -> char mapping cleanly.`,
      python: `def word_pattern(pattern: str, s: str) -> bool:
    words = s.split()
    if len(words) != len(pattern):
        return False
    return True`,
    },
    solution: {
      javascript: `function wordPattern(pattern, s) {
  const words = s.split(" ");
  if (words.length !== pattern.length) return false;
  const c2w = new Map();
  const w2c = new Map();
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i], w = words[i];
    if ((c2w.has(c) && c2w.get(c) !== w) || (w2c.has(w) && w2c.get(w) !== c)) {
      return false;
    }
    c2w.set(c, w);
    w2c.set(w, c);
  }
  return true;
}`,
      c: `#include <stdbool.h>
#include <string.h>
// Split words carefully, check count == strlen(pattern), verify no conflicting char->word or word->char match.`,
      python: `def word_pattern(pattern: str, s: str) -> bool:
    words = s.split()
    if len(words) != len(pattern):
        return False
    c2w, w2c = {}, {}
    for c, w in zip(pattern, words):
        if (c in c2w and c2w[c] != w) or (w in w2c and w2c[w] != c):
            return False
        c2w[c] = w
        w2c[w] = c
    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["abba", "dog cat cat dog"], expected: true, inputDisplay: 'pattern="abba", s="dog cat cat dog"' },
      { label: "Sample 2", args: ["abba", "dog cat cat fish"], expected: false, inputDisplay: 'pattern="abba", s="dog cat cat fish"' },
      { label: "JS Prototype Trap", args: ["abba", "dog constructor constructor dog"], expected: true, inputDisplay: 'pattern="abba", word="constructor"' },
      { label: "Two Chars Same Word", args: ["abba", "dog dog dog dog"], expected: false, inputDisplay: 'pattern="abba", s="dog dog dog dog"', hidden: true },
      { label: "Length Mismatch", args: ["abc", "one two"], expected: false, inputDisplay: 'pattern="abc", s="one two"', hidden: true },
      { label: "Single Pair", args: ["a", "hello"], expected: true, inputDisplay: 'pattern="a", s="hello"', hidden: true },
    ],
    mcq: {
      question: "Why does using a plain JS '{}' dictionary fail on 's = 'dog constructor constructor dog'' while 'new Map()' succeeds cleanly?",
      options: [
        "'{}' inherits Object.prototype.constructor (a built-in Function), making 'if (w2c['constructor'])' falsely trigger BEFORE anything was stored!",
        "Plain '{}' cannot store spaces",
        "Map converts strings into integers automatically",
        "Strings cannot index plain JS objects",
      ],
      answer: "'{}' inherits Object.prototype.constructor (a built-in Function), making 'if (w2c['constructor'])' falsely trigger BEFORE anything was stored!",
      explanation: "Using 'new Map()' ('or Object.create(null)') eliminates Object.prototype pollution completely — a famous real-world JS interview pitfall!",
    },
  },
  {
    id: 43,
    slug: "find-disappeared-numbers",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 22,
    title: "Find All Numbers Disappeared in Array",
    trackTag: "CNAT Code #43 · Negative Sign Bit Marking",
    difficulty: "Easy",
    pattern: "In-Place Sign Negation Hashing",
    companies: ["Google", "Microsoft", "Amazon"],
    acceptance: "61%",
    fnName: "findDisappearedNumbers",
    compareMode: "exact",
    statement:
      "Given an array nums of n integers where every nums[i] is in range [1, n] (some appear twice and others appear once), return an array of ALL integers in [1, n] that do NOT appear in nums — strictly using O(1) extra space (excluding returned output list).",
    examples: [
      { input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]", output: "[5, 6]", explanation: "Out of 1..8, integers 5 and 6 never appeared." },
      { input: "nums = [1, 1]", output: "[2]", explanation: "1..2 is missing 2." },
    ],
    constraints: ["n == nums.length", "1 <= n <= 10^5", "1 <= nums[i] <= n"],
    hints: [
      "Every value 'v' in '[1..n]' maps directly to index 'v - 1' inside the input array itself!",
      "Mark presence WITHOUT losing the original number stored at 'nums[v - 1]': negate 'nums[idx]' ('nums[idx] = -Math.abs(nums[idx])'), and ALWAYS read 'idx = Math.abs(nums[i]) - 1'! Any index staying POSITIVE at the end indicates missing 'i + 1'!",
    ],
    approaches: {
      brute: { name: "Boolean Visited Array / Set", time: "O(n)", space: "O(n)", summary: "Fails O(1) extra space challenge." },
      optimal: { name: "Sign-Bit In-Place Marking", time: "O(n)", space: "O(1) aux", summary: "Use sign bit (+/-) of nums[v-1] as visited flag while preserving |nums[v-1]|." },
      pitfall: "Toggling 'nums[idx] *= -1' instead of '-Math.abs(nums[idx])' flips it BACK to positive when a number appears TWICE!",
    },
    dryRun: {
      title: "nums = [2, 2, 1] (n = 3 -> missing 3)",
      columns: ["i", "|nums[i]|", "Mark Index |x|-1", "nums After"],
      steps: [
        ["0", "2", "idx 1 -> -abs(2) = -2", "[2, -2, 1]"],
        ["1", "2", "idx 1 -> -abs(-2) = -2 (stay negative!)", "[2, -2, 1]"],
        ["2", "1", "idx 0 -> -abs(2) = -2", "[-2, -2, 1]"],
        ["Scan", "pos idx? i=2 (+1 > 0)", "Emit 2 + 1 = 3!", "Return [3]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findDisappearedNumbers(nums) {
  
}`,
      c: `#include <stdlib.h>
int* findDisappearedNumbers(int* nums, int n, int* retSize) {
    // Negate nums[abs(nums[i]) - 1] cleanly!
    *retSize = 0;
    return NULL;
}`,
      python: `def find_disappeared_numbers(nums: list[int]) -> list[int]:
    for x in nums:
        pass
    return []`,
    },
    solution: {
      javascript: `function findDisappearedNumbers(nums) {
  for (let i = 0; i < nums.length; i++) {
    const idx = Math.abs(nums[i]) - 1;
    if (nums[idx] > 0) nums[idx] = -nums[idx];
  }
  const missing = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) missing.push(i + 1);
  }
  return missing;
}`,
      c: `#include <stdlib.h>
int* findDisappearedNumbers(int* nums, int n, int* retSize) {
    for (int i = 0; i < n; i++) {
        int val = nums[i] < 0 ? -nums[i] : nums[i];
        int idx = val - 1;
        if (nums[idx] > 0) nums[idx] = -nums[idx];
    }
    int* out = (int*)malloc(n * sizeof(int));
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > 0) out[k++] = i + 1;
    }
    *retSize = k;
    return out;
}`,
      python: `def find_disappeared_numbers(nums: list[int]) -> list[int]:
    for x in nums:
        idx = abs(x) - 1
        if nums[idx] > 0:
            nums[idx] = -nums[idx]
    return [i + 1 for i, v in enumerate(nums) if v > 0]`,
    },
    testCases: [
      { label: "Sample 1", args: [[4, 3, 2, 7, 8, 2, 3, 1]], expected: [5, 6], inputDisplay: "[4,3,2,7,8,2,3,1]" },
      { label: "Sample 2", args: [[1, 1]], expected: [2], inputDisplay: "[1,1]" },
      { label: "Complete Permutation", args: [[3, 1, 2]], expected: [], inputDisplay: "[3,1,2]" },
      { label: "All Same High", args: [[4, 4, 4, 4]], expected: [1, 2, 3], inputDisplay: "[4,4,4,4]", hidden: true },
      { label: "Single Item", args: [[1]], expected: [], inputDisplay: "[1]", hidden: true },
      { label: "Missing 1", args: [[2, 3, 3]], expected: [1], inputDisplay: "[2,3,3]", hidden: true },
    ],
    mcq: {
      question: "What happens if you write 'nums[idx] *= -1' instead of 'if (nums[idx] > 0) nums[idx] = -nums[idx]'?",
      options: [
        "Even-count duplicates (appearing 2 or 4 times) negate twice back to positive, falsely reporting present integers as missing!",
        "It marks index + 1 instead of index",
        "Negative values crash Math.abs",
        "It reverses array order",
      ],
      answer: "Even-count duplicates (appearing 2 or 4 times) negate twice back to positive, falsely reporting present integers as missing!",
      explanation: "Checking 'if (nums[idx] > 0)' makes the mark idempotent regardless of multiplicity!",
    },
  },
  {
    id: 44,
    slug: "pascals-triangle",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 23,
    title: "Pascal's Triangle (2D Combinatorial Array)",
    trackTag: "CNAT Code #44 · 2D Row-Transition Matrix",
    difficulty: "Easy",
    pattern: "2D Dynamic Row Sum",
    companies: ["Amazon", "Apple", "Microsoft"],
    acceptance: "75%",
    fnName: "generatePascal",
    compareMode: "exact",
    statement:
      "Given an integer numRows, generate the first numRows rows of Pascal's Triangle where each number is the sum of the two numbers directly above it.",
    examples: [
      { input: "numRows = 5", output: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]", explanation: "Row r starts and ends with 1; inner cell j = prev[j-1] + prev[j]." },
      { input: "numRows = 1", output: "[[1]]", explanation: "Base first row." },
    ],
    constraints: ["1 <= numRows <= 30"],
    hints: [
      "Create 'res = []'. Row 'r' always has length 'r + 1' initialized with '1's ('first and last element stay 1!').",
      "For interior positions 'j = 1..r - 1', set 'row[j] = prevRow[j - 1] + prevRow[j]'.",
    ],
    approaches: {
      brute: { name: "Factorial nCr Per Cell", time: "O(n^3)", space: "O(n^2)", summary: "Overflows 64-bit factorials beyond row 20!" },
      optimal: { name: "Row-by-Row Addition", time: "O(numRows^2)", space: "O(numRows^2)", summary: "Exact integer addition directly from previous row with zero factorials." },
      pitfall: "Computing 'n! / (k! (n-k)!)' overflows integers even for 'numRows = 25' cleanly!",
    },
    dryRun: {
      title: "numRows = 4",
      columns: ["Row r", "prev", "Interior Additions", "Row Built"],
      steps: [
        ["0", "-", "-", "[1]"],
        ["1", "[1]", "-", "[1, 1]"],
        ["2", "[1, 1]", "j=1: 1+1 = 2", "[1, 2, 1]"],
        ["3", "[1, 2, 1]", "j=1: 1+2=3, j=2: 2+1=3", "[1, 3, 3, 1]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number} numRows
 * @return {number[][]}
 */
function generatePascal(numRows) {
  
}`,
      c: `// Allocate numRows rows of lengths 1..numRows; edges=1; row[j] = tri[r-1][j-1] + tri[r-1][j].`,
      python: `def generate_pascal(num_rows: int) -> list[list[int]]:
    tri = []
    return tri`,
    },
    solution: {
      javascript: `function generatePascal(numRows) {
  const res = [];
  for (let r = 0; r < numRows; r++) {
    const row = new Array(r + 1).fill(1);
    for (let j = 1; j < r; j++) {
      row[j] = res[r - 1][j - 1] + res[r - 1][j];
    }
    res.push(row);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int** generatePascal(int numRows, int* retSizes) {
    int** res = (int**)malloc(numRows * sizeof(int*));
    for (int r = 0; r < numRows; r++) {
        retSizes[r] = r + 1;
        res[r] = (int*)malloc((r + 1) * sizeof(int));
        res[r][0] = res[r][r] = 1;
        for (int j = 1; j < r; j++) res[r][j] = res[r-1][j-1] + res[r-1][j];
    }
    return res;
}`,
      python: `def generate_pascal(num_rows: int) -> list[list[int]]:
    res = []
    for r in range(num_rows):
        row = [1] * (r + 1)
        for j in range(1, r):
            row[j] = res[r - 1][j - 1] + res[r - 1][j]
        res.append(row)
    return res`,
    },
    testCases: [
      { label: "Sample 1 (5 Rows)", args: [5], expected: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]], inputDisplay: "numRows=5" },
      { label: "Single Row", args: [1], expected: [[1]], inputDisplay: "numRows=1" },
      { label: "Two Rows", args: [2], expected: [[1],[1,1]], inputDisplay: "numRows=2" },
      { label: "Three Rows", args: [3], expected: [[1],[1,1],[1,2,1]], inputDisplay: "numRows=3", hidden: true },
      { label: "Four Rows", args: [4], expected: [[1],[1,1],[1,2,1],[1,3,3,1]], inputDisplay: "numRows=4", hidden: true },
      { label: "Six Rows", args: [6], expected: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]], inputDisplay: "numRows=6", hidden: true },
    ],
    mcq: {
      question: "Why is summing 'prev[j-1] + prev[j]' vastly safer than computing 'r! / (j! * (r-j)!)' for 'numRows = 25'?",
      options: [
        "25! exceeds 64-bit integer precision (~1.55 x 10^25), causing huge precision loss or overflow whereas C(25, 12) fits comfortably in a 32-bit int!",
        "Factorials give negative numbers",
        "Factorial division rounds odd indices down",
        "Pascal's triangle has no relation to combinations",
      ],
      answer: "25! exceeds 64-bit integer precision (~1.55 x 10^25), causing huge precision loss or overflow whereas C(25, 12) fits comfortably in a 32-bit int!",
      explanation: "Intermediate numerator 25! overflows long long, whereas row-addition never exceeds final element C(n, k)!",
    },
  },
  {
    id: 45,
    slug: "plus-one-carry",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 24,
    title: "Plus One (Arbitrary-Precision Array Increment)",
    trackTag: "CNAT Code #45 · Right-to-Left Carry Propagation",
    difficulty: "Easy",
    pattern: "Digit Carry Ripple",
    companies: ["Google", "Meta", "Microsoft"],
    acceptance: "46%",
    fnName: "plusOne",
    compareMode: "exact",
    statement:
      "You are given a non-empty array of decimal digits representing a huge non-negative integer (most significant digit at index 0). Increment the integer by 1 cleanly WITHOUT converting to Number/BigInt (handle 100+ digits!) and return the resulting digit array.",
    examples: [
      { input: "digits = [1, 2, 9]", output: "[1, 3, 0]", explanation: "Trailing 9 carries 1 into tens digit 2 -> 3." },
      { input: "digits = [9, 9, 9]", output: "[1, 0, 0, 0]", explanation: "All 9s ripple past index 0 requiring a prepended leading 1!" },
    ],
    constraints: ["1 <= digits.length <= 100", "0 <= digits[i] <= 9", "No leading zero unless [0]."],
    hints: [
      "Converting '[1, 2, ..., 100 digits]' via 'Number(digits.join(''))' overflows IEEE 754 precision completely after 16 digits!",
      "Walk RIGHT-TO-LEFT from 'n - 1' down to '0': if 'digits[i] < 9', simply 'digits[i]++' and IMMEDIATELY return 'digits'! If 'digits[i] === 9', set 'digits[i] = 0' and keep carrying left. If loop finishes ('all 9s!'), return '[1, ...digits]'!",
    ],
    approaches: {
      brute: { name: "Parse Number / BigInt", time: "O(n)", space: "O(n)", summary: "Raw Number overflows beyond 53 bits ('16 digits')!" },
      optimal: { name: "Right-to-Left Early Return", time: "O(n)", space: "O(1) non-all-9s", summary: "First non-9 absorbs carry and exits cleanly." },
      pitfall: "Doing 'Number(digits.join('')) + 1' corrupts any test case exceeding 16 digits (IEEE float precision limit = '9007199254740991')!",
    },
    dryRun: {
      title: "digits = [9, 9]",
      columns: ["i", "digits[i]", "Action", "digits After"],
      steps: [
        ["1", "9", "Set to 0, continue carry", "[9, 0]"],
        ["0", "9", "Set to 0, continue carry", "[0, 0]"],
        ["done", "-", "Loop exhausted -> prepend 1!", "[1, 0, 0]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} digits
 * @return {number[]}
 */
function plusOne(digits) {
  
}`,
      c: `#include <stdlib.h>
int* plusOne(int* d, int n, int* outLen) {
    for (int i = n - 1; i >= 0; i--) {
        if (d[i] < 9) { d[i]++; *outLen = n; return d; }
        d[i] = 0;
    }
    // Allocate n + 1 with res[0] = 1 and zeros after!
    return d;
}`,
      python: `def plus_one(digits: list[int]) -> list[int]:
    for i in range(len(digits) - 1, -1, -1):
        pass
    return [1] + digits`,
    },
    solution: {
      javascript: `function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }
  return [1, ...digits];
}`,
      c: `#include <stdlib.h>
int* plusOne(int* digits, int n, int* outLen) {
    for (int i = n - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;
            *outLen = n;
            return digits;
        }
        digits[i] = 0;
    }
    int* res = (int*)calloc(n + 1, sizeof(int));
    res[0] = 1;
    *outLen = n + 1;
    return res;
}`,
      python: `def plus_one(digits: list[int]) -> list[int]:
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
    return [1] + digits`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3]], expected: [1, 2, 4], inputDisplay: "[1,2,3]" },
      { label: "Trailing 9 Carry", args: [[1, 2, 9]], expected: [1, 3, 0], inputDisplay: "[1,2,9]" },
      { label: "All Nines Overflow", args: [[9, 9, 9]], expected: [1, 0, 0, 0], inputDisplay: "[9,9,9]" },
      { label: "Zero", args: [[0]], expected: [1], inputDisplay: "[0]", hidden: true },
      { label: "30-Digit Overflow Guard", args: [[9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9]], expected: [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0], inputDisplay: "twenty 9s (exceeds 64-bit!)", hidden: true },
      { label: "Mixed Interior Nine", args: [[8, 9, 9]], expected: [9, 0, 0], inputDisplay: "[8,9,9]", hidden: true },
    ],
    mcq: {
      question: "Why MUST 'plusOne' handle arrays directly by digit rather than parsing 'Number(digits.join('')) + 1'?",
      options: [
        "JavaScript Number loses integer precision past 2^53 - 1 (~16 digits), turning trailing digits into wrong zeros on 20-digit inputs!",
        "join('') reverses digit order",
        "Number cannot represent trailing zeros",
        "Array lengths exceeding 10 throw SyntaxError",
      ],
      answer: "JavaScript Number loses integer precision past 2^53 - 1 (~16 digits), turning trailing digits into wrong zeros on 20-digit inputs!",
      explanation: "Direct carry propagation works smoothly for 100 or 1,000,000 digits cleanly in O(n)!",
    },
  },
];
