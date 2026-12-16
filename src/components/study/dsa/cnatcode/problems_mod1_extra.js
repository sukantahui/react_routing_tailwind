// CnatCode Extra Problem Bank — Module 1 Expansion (Problems #26–#35, topicIndex 5..14)
export const PROBLEMS_MOD1_EXTRA = [
  {
    id: 26,
    slug: "contains-duplicate",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 5,
    title: "Contains Duplicate",
    trackTag: "CNAT Code #26 · Hash Set Membership",
    difficulty: "Easy",
    pattern: "Hash Set Seen Tracking",
    companies: ["Amazon", "Apple", "Adobe"],
    acceptance: "62%",
    fnName: "containsDuplicate",
    compareMode: "exact",
    statement:
      "Given an integer array nums, return true if any value appears AT LEAST TWICE in the array, and return false if every element is distinct.",
    examples: [
      { input: "nums = [1, 2, 3, 1]", output: "true", explanation: "Value 1 appears at index 0 and index 3." },
      { input: "nums = [1, 2, 3, 4]", output: "false", explanation: "All elements are distinct." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: [
      "Sorting puts duplicates side by side in O(n log n) time, O(1) space — can we reach O(n) average time?",
      "Insert visited elements one-by-one into a Hash Set: if 'seen.has(x)' is already true before adding x, return true immediately!",
    ],
    approaches: {
      brute: { name: "Nested Pair Check", time: "O(n^2)", space: "O(1)", summary: "Compare every pair i < j." },
      optimal: { name: "Early-Exit Hash Set", time: "O(n)", space: "O(n)", summary: "Track seen values in Set; stop immediately upon first collision." },
      pitfall: "Sorting takes O(n log n) and mutates input order, whereas a Set detects duplicates on first encounter in O(n) expected time.",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 1]",
      columns: ["i", "x", "seen.has(x)?", "seen After"],
      steps: [
        ["0", "1", "No", "{1}"],
        ["1", "2", "No", "{1, 2}"],
        ["2", "3", "No", "{1, 2, 3}"],
        ["3", "1", "Yes! -> Return true", "{1, 2, 3}"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function containsDuplicate(nums) {
  
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
// Compare sorted adjacent elements via qsort in C O(n log n) or hash set O(n)
int cmpIntDup(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
bool containsDuplicate(int* nums, int n) {
    return false;
}`,
      python: `def contains_duplicate(nums: list[int]) -> bool:
    seen = set()
    return False`,
    },
    solution: {
      javascript: `function containsDuplicate(nums) {
  const seen = new Set();
  for (const x of nums) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
static int cmpIntDup(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
bool containsDuplicate(int* nums, int n) {
    qsort(nums, n, sizeof(int), cmpIntDup);
    for (int i = 1; i < n; i++) {
        if (nums[i] == nums[i - 1]) return true;
    }
    return false;
}`,
      python: `def contains_duplicate(nums: list[int]) -> bool:
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 1]], expected: true, inputDisplay: "nums=[1,2,3,1]" },
      { label: "Sample 2", args: [[1, 2, 3, 4]], expected: false, inputDisplay: "nums=[1,2,3,4]" },
      { label: "Multiple Dupes", args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true, inputDisplay: "nums=[1,1,1,3,3,4,3,2,4,2]" },
      { label: "Single Element", args: [[99]], expected: false, inputDisplay: "nums=[99]", hidden: true },
      { label: "Negative Dupes", args: [[-5, 0, 2, -5]], expected: true, inputDisplay: "nums=[-5,0,2,-5]", hidden: true },
      { label: "Zero Pair", args: [[0, 1, 0]], expected: true, inputDisplay: "nums=[0,1,0]", hidden: true },
    ],
    mcq: {
      question: "Why is 'new Set(nums).size !== nums.length' valid, AND what slight advantage does looping with 'if (seen.has(x)) return true' hold?",
      options: [
        "Both take O(n) worst-case, but looping returns immediately upon finding an early duplicate without scanning the remaining array!",
        "Set(nums).size runs in O(n^2)",
        "Set(nums) ignores negative integers",
        "Early-exit looping uses O(1) space always",
      ],
      answer: "Both take O(n) worst-case, but looping returns immediately upon finding an early duplicate without scanning the remaining array!",
      explanation: "If indices 0 and 1 match in a 10^5-length array, early-exit returns after 2 operations using O(1) actual slots allocated!",
    },
  },
  {
    id: 27,
    slug: "valid-anagram",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 6,
    title: "Valid Anagram",
    trackTag: "CNAT Code #27 · 26-Bucket Frequency Array",
    difficulty: "Easy",
    pattern: "Fixed-Alphabet Frequency Balance",
    companies: ["Amazon", "Spotify", "Goldman Sachs"],
    acceptance: "65%",
    fnName: "isAnagram",
    compareMode: "exact",
    statement:
      "Given two lowercase English strings s and t, return true if t is an anagram of s (rearrangement using exact same letter counts), and false otherwise.",
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true", explanation: "Both contain a:3, g:1, m:1, n:1, r:1." },
      { input: 's = "rat", t = "car"', output: "false", explanation: "t contains 'c' instead of 't'." },
    ],
    constraints: ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
    hints: [
      "First check 'if (s.length !== t.length) return false;' in O(1)!",
      "Use ONE single fixed array 'cnt = new Array(26).fill(0)': increment 'cnt[s_code]++' and decrement 'cnt[t_code]--' in the same loop, then check every count === 0.",
    ],
    approaches: {
      brute: { name: "Sort Both Strings", time: "O(n log n)", space: "O(n)", summary: "Sort chars and compare strings." },
      optimal: { name: "26-Slot Balance Array", time: "O(n)", space: "O(1)", summary: "Single fixed 26-int array cancels s increments against t decrements." },
      pitfall: "Forgetting the early length-mismatch check can pass subsets or fail fast on unequal lengths.",
    },
    dryRun: {
      title: 's = "cat", t = "act"',
      columns: ["Index", "s[i] (+1)", "t[i] (-1)", "Net Counts (a, c, t)"],
      steps: [
        ["0", "'c'", "'a'", "c:+1, a:-1"],
        ["1", "'a'", "'c'", "a:0, c:0"],
        ["2", "'t'", "'t'", "a:0, c:0, t:0 -> All zero -> true!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isAnagram(s, t) {
  
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool isAnagram(char* s, char* t) {
    int n = strlen(s), m = strlen(t);
    if (n != m) return false;
    int cnt[26] = {0};
    return true;
}`,
      python: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    cnt = [0] * 26
    return True`,
    },
    solution: {
      javascript: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - 97]++;
    cnt[t.charCodeAt(i) - 97]--;
  }
  for (let i = 0; i < 26; i++) {
    if (cnt[i] !== 0) return false;
  }
  return true;
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool isAnagram(char* s, char* t) {
    int n = strlen(s), m = strlen(t);
    if (n != m) return false;
    int cnt[26] = {0};
    for (int i = 0; i < n; i++) {
        cnt[s[i] - 'a']++;
        cnt[t[i] - 'a']--;
    }
    for (int i = 0; i < 26; i++) {
        if (cnt[i] != 0) return false;
    }
    return true;
}`,
      python: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    cnt = [0] * 26
    for ch1, ch2 in zip(s, t):
        cnt[ord(ch1) - 97] += 1
        cnt[ord(ch2) - 97] -= 1
    return all(c == 0 for c in cnt)`,
    },
    testCases: [
      { label: "Sample 1", args: ["anagram", "nagaram"], expected: true, inputDisplay: 's="anagram", t="nagaram"' },
      { label: "Sample 2", args: ["rat", "car"], expected: false, inputDisplay: 's="rat", t="car"' },
      { label: "Different Lengths", args: ["ab", "a"], expected: false, inputDisplay: 's="ab", t="a"' },
      { label: "Single Char True", args: ["z", "z"], expected: true, inputDisplay: 's="z", t="z"', hidden: true },
      { label: "Same Letters Diff Counts", args: ["aacc", "ccac"], expected: false, inputDisplay: 's="aacc", t="ccac"', hidden: true },
      { label: "Long Shuffle", args: ["listen", "silent"], expected: true, inputDisplay: 's="listen", t="silent"', hidden: true },
    ],
    mcq: {
      question: "On 'aacc' vs 'ccac', why does checking only 'Set(s) == Set(t)' FAIL?",
      options: [
        "Both share exact distinct letter set {'a', 'c'}, yet differ in character frequencies ('a':2 vs 'a':1)",
        "Because Sets sort characters alphabetically",
        "Because 'a' precedes 'c' in ASCII",
        "Because strings must have even length",
      ],
      answer: "Both share exact distinct letter set {'a', 'c'}, yet differ in character frequencies ('a':2 vs 'a':1)",
      explanation: "Anagrams require identical multi-set character counts, not merely identical unique characters!",
    },
  },
  {
    id: 28,
    slug: "majority-element-boyer-moore",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 7,
    title: "Majority Element (Boyer-Moore Voting)",
    trackTag: "CNAT Code #28 · Boyer-Moore O(1) Space",
    difficulty: "Easy",
    pattern: "Pair-Cancellation Voting",
    companies: ["Microsoft", "Amazon", "Google"],
    acceptance: "65%",
    fnName: "majorityElement",
    compareMode: "exact",
    statement:
      "Given an integer array nums of size n, return the majority element that appears strictly MORE than floor(n / 2) times (guaranteed to exist). Solve in O(n) time and O(1) auxiliary space.",
    examples: [
      { input: "nums = [3, 2, 3]", output: "3", explanation: "3 appears 2 times (> 3/2 = 1)." },
      { input: "nums = [2, 2, 1, 1, 1, 2, 2]", output: "2", explanation: "2 appears 4 times out of 7 (> 3)." },
    ],
    constraints: ["1 <= nums.length <= 5 * 10^4", "Majority element (> n/2) is guaranteed to exist."],
    hints: [
      "A Hash Map counts frequencies in O(n) space, or sorting picks 'nums[Math.floor(n / 2)]' in O(n log n) time. How can we get O(n) time AND O(1) space?",
      "If one candidate has > n/2 votes, pairing off distinct differing numbers cancels minority votes 1-for-1 and STILL leaves the majority candidate standing at the end!",
    ],
    approaches: {
      brute: { name: "Hash Map Count / Sorting", time: "O(n) or O(n log n)", space: "O(n) / O(1)", summary: "Uses extra memory or log n sort." },
      optimal: { name: "Boyer-Moore Majority Vote", time: "O(n)", space: "O(1)", summary: "Maintain single candidate + vote counter resetting whenever count hits 0." },
      pitfall: "Without the (> n/2) existence guarantee, a second O(n) verification pass is required to confirm candidate actually exceeds floor(n / 2).",
    },
    dryRun: {
      title: "nums = [2, 2, 1, 1, 1, 2, 2]",
      columns: ["x", "candidate", "count After", "Note"],
      steps: [
        ["2", "2", "1", "count was 0 -> elect 2"],
        ["2", "2", "2", "matches -> +1"],
        ["1", "2", "1", "differs -> cancel -1"],
        ["1", "2", "0", "differs -> cancel to 0"],
        ["1", "1", "1", "count was 0 -> elect 1"],
        ["2", "1", "0", "differs -> cancel to 0"],
        ["2", "2", "1", "count was 0 -> elect 2! Return 2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function majorityElement(nums) {
  
}`,
      c: `int majorityElement(int* nums, int n) {
    int cand = 0, count = 0;
    for (int i = 0; i < n; i++) {
        if (count == 0) cand = nums[i];
        count += (nums[i] == cand) ? 1 : -1;
    }
    return cand;
}`,
      python: `def majority_element(nums: list[int]) -> int:
    cand = count = 0
    return cand`,
    },
    solution: {
      javascript: `function majorityElement(nums) {
  let cand = 0;
  let count = 0;
  for (const x of nums) {
    if (count === 0) cand = x;
    count += x === cand ? 1 : -1;
  }
  return cand;
}`,
      c: `int majorityElement(int* nums, int n) {
    int cand = 0, count = 0;
    for (int i = 0; i < n; i++) {
        if (count == 0) cand = nums[i];
        count += (nums[i] == cand) ? 1 : -1;
    }
    return cand;
}`,
      python: `def majority_element(nums: list[int]) -> int:
    cand = count = 0
    for x in nums:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    return cand`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 2, 3]], expected: 3, inputDisplay: "nums=[3,2,3]" },
      { label: "Sample 2", args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2, inputDisplay: "nums=[2,2,1,1,1,2,2]" },
      { label: "Single Element", args: [[7]], expected: 7, inputDisplay: "nums=[7]" },
      { label: "Negatives", args: [[-1, -1, 2147483647]], expected: -1, inputDisplay: "nums=[-1,-1,2147483647]", hidden: true },
      { label: "Backloaded Majority", args: [[1, 2, 3, 4, 4, 4, 4]], expected: 4, inputDisplay: "nums=[1,2,3,4,4,4,4]", hidden: true },
      { label: "Alternating", args: [[5, 9, 5, 9, 5]], expected: 5, inputDisplay: "nums=[5,9,5,9,5]", hidden: true },
    ],
    mcq: {
      question: "Why does Boyer-Moore Voting ALWAYS end holding the true majority element?",
      options: [
        "Every count decrement pairs one candidate copy against one different number; since majority exceeds n/2, minority elements cannot cancel all majority occurrences!",
        "Because majority element must sit at index n-1",
        "Because sorting happens automatically",
        "Because negative numbers cancel positives to zero",
      ],
      answer: "Every count decrement pairs one candidate copy against one different number; since majority exceeds n/2, minority elements cannot cancel all majority occurrences!",
      explanation: "Count resets only over balanced prefix slices where 'cand' appeared at most 50% of that prefix — leaving strict majority > 50% guaranteed inside the remainder!",
    },
  },
  {
    id: 29,
    slug: "missing-number",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 8,
    title: "Missing Number (XOR / Gauss Formula)",
    trackTag: "CNAT Code #29 · XOR Cancellation O(1) Space",
    difficulty: "Easy",
    pattern: "Bitwise XOR Symmetry",
    companies: ["Microsoft", "Amazon", "Nvidia"],
    acceptance: "68%",
    fnName: "missingNumber",
    compareMode: "exact",
    statement:
      "Given an array nums containing n distinct numbers chosen from the range [0, n], return the ONLY number in [0, n] missing from the array in O(n) time and O(1) space.",
    examples: [
      { input: "nums = [3, 0, 1]", output: "2", explanation: "n = 3 -> range [0, 1, 2, 3] is missing 2." },
      { input: "nums = [0, 1]", output: "2", explanation: "n = 2 -> missing n itself (2)!" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 10^4", "All numbers in nums are unique in [0, n]."],
    hints: [
      "Sum approach: expected sum 'n*(n+1)/2' minus actual sum works nicely — though XOR avoids integer overflow in fixed-width 32-bit C integers!",
      "Recall 'a ^ a == 0' and 'a ^ 0 == a'! Start 'ans = n', and XOR 'ans ^= i ^ nums[i]' for every 'i = 0..n-1'!",
    ],
    approaches: {
      brute: { name: "Hash Set / Sorting", time: "O(n) or O(n log n)", space: "O(n)", summary: "Checks presence per integer 0..n." },
      optimal: { name: "XOR Folding (or Gauss Sum)", time: "O(n)", space: "O(1)", summary: "All paired numbers 0..n cancel cleanly via x ^ x = 0 leaving the lone missing integer." },
      pitfall: "In C, computing 'n * (n + 1)' cleanly overflows signed 32-bit 'int' if 'n >= 65536'; XOR NEVER overflows!",
    },
    dryRun: {
      title: "nums = [3, 0, 1] (n = 3)",
      columns: ["i", "nums[i]", "Expression Folded", "xor State"],
      steps: [
        ["init", "-", "ans = n = 3", "3"],
        ["0", "3", "3 ^ (0 ^ 3)", "0"],
        ["1", "0", "0 ^ (1 ^ 0)", "1"],
        ["2", "1", "1 ^ (2 ^ 1)", "2! Return 2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function missingNumber(nums) {
  
}`,
      c: `int missingNumber(int* nums, int n) {
    int ans = n;
    for (int i = 0; i < n; i++) ans ^= i ^ nums[i];
    return ans;
}`,
      python: `def missing_number(nums: list[int]) -> int:
    ans = len(nums)
    return ans`,
    },
    solution: {
      javascript: `function missingNumber(nums) {
  let ans = nums.length;
  for (let i = 0; i < nums.length; i++) {
    ans ^= i ^ nums[i];
  }
  return ans;
}`,
      c: `int missingNumber(int* nums, int n) {
    int ans = n;
    for (int i = 0; i < n; i++) {
        ans ^= i ^ nums[i];
    }
    return ans;
}`,
      python: `def missing_number(nums: list[int]) -> int:
    ans = len(nums)
    for i, x in enumerate(nums):
        ans ^= i ^ x
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 0, 1]], expected: 2, inputDisplay: "nums=[3,0,1]" },
      { label: "Missing N Itself", args: [[0, 1]], expected: 2, inputDisplay: "nums=[0,1]" },
      { label: "Missing Zero", args: [[1, 2, 3]], expected: 0, inputDisplay: "nums=[1,2,3]" },
      { label: "Unsorted Larger", args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8, inputDisplay: "nums=[9,6,4,2,3,5,7,0,1]", hidden: true },
      { label: "Single Zero", args: [[0]], expected: 1, inputDisplay: "nums=[0]", hidden: true },
      { label: "Single One", args: [[1]], expected: 0, inputDisplay: "nums=[1]", hidden: true },
    ],
    mcq: {
      question: "Why can XOR folding beat 'n * (n + 1) / 2' in 32-bit C/Java systems?",
      options: [
        "XOR never suffers intermediate multiplication overflow when n >= 65536 (unlike n*(n+1) exceeding 2^31 - 1)",
        "XOR runs in O(log n) time",
        "XOR works even when multiple numbers are missing",
        "Gauss sum gives wrong result when 0 is missing",
      ],
      answer: "XOR never suffers intermediate multiplication overflow when n >= 65536 (unlike n*(n+1) exceeding 2^31 - 1)",
      explanation: "Using '65536 * 65537' overflows a signed 32-bit int cleanly; bitwise XOR operates independently per bit without carry/overflow!",
    },
  },
  {
    id: 30,
    slug: "group-anagrams",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 9,
    title: "Group Anagrams",
    trackTag: "CNAT Code #30 · Canonical Signature Bucketing",
    difficulty: "Medium",
    pattern: "Frequency Key Hashing",
    companies: ["Amazon", "Meta", "Bloomberg"],
    acceptance: "69%",
    fnName: "groupAnagrams",
    compareMode: "unordered-nested",
    statement:
      "Given an array of lowercase strings strs, group all anagrams together into sublists. You may return the grouped sublists (and words within each group) in any order.",
    examples: [
      {
        input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
        output: '[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]',
        explanation: "Anagrams share exact character counts (e.g., a:1, e:1, t:1).",
      },
      { input: 'strs = [""]', output: '[[""]]', explanation: "Empty string forms a group of size 1." },
    ],
    constraints: ["1 <= strs.length <= 10^4", "0 <= strs[i].length <= 100"],
    hints: [
      "Two strings are anagrams iff sorting their characters produces identical strings ('O(k log k)' per word) OR their 26-letter frequency signatures match ('O(k)' per word!).",
      "Build key '#count0#count1...#count25' (the '#' delimiter prevents counts like 1 & 12 from colliding with 11 & 2!) and append word to groups.get(key).",
    ],
    approaches: {
      brute: { name: "Pairwise Anagram Compare", time: "O(n^2 * k)", space: "O(nk)", summary: "Check every word pair via isAnagram." },
      optimal: { name: "26-Char Count Key + HashMap", time: "O(n * k)", space: "O(n * k)", summary: "Bucket each string directly by its delimited 26-count signature string." },
      pitfall: "Concatenating counts WITHOUT a separator ('111') collides 'abbbbbbbbbbb' (a:1, b:11) with 'aaaaaaaaaaab' (a:11, b:1)!",
    },
    dryRun: {
      title: 'strs = ["eat", "tea", "tan"]',
      columns: ["Word", "Signature Key", "Bucket Map After"],
      steps: [
        ['"eat"', '"a1e1t1" / "#1..#1..#1"', '{ key1: ["eat"] }'],
        ['"tea"', "same key1!", '{ key1: ["eat", "tea"] }'],
        ['"tan"', 'key2 ("a1n1t1")', '{ key1: ["eat","tea"], key2: ["tan"] }'],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
  
}`,
      c: `// Hash canonical sorted copy OR 26-count signature string per word -> bucket linked nodes!`,
      python: `from collections import defaultdict
def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    return list(groups.values())`,
    },
    solution: {
      javascript: `function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const cnt = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
      cnt[s.charCodeAt(i) - 97]++;
    }
    const key = cnt.join("#");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return Array.from(map.values());
}`,
      c: `// Pair each string index with its sorted canonical key (or 26-int signature), qsort pairs by key, emit contiguous equal-key slices!`,
      python: `from collections import defaultdict
def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for s in strs:
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        groups[tuple(cnt)].append(s)
    return list(groups.values())`,
    },
    testCases: [
      { label: "Sample 1", args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]], inputDisplay: '["eat","tea","tan","ate","nat","bat"]' },
      { label: "Empty String", args: [[""]], expected: [[""]], inputDisplay: '[""]' },
      { label: "Duplicate Empty Strings", args: [["", ""]], expected: [["", ""]], inputDisplay: '["",""]' },
      { label: "Delimiter Ambiguity Check", args: [["bdddddddddd", "bbbbbbbbbbc"]], expected: [["bdddddddddd"], ["bbbbbbbbbbc"]], inputDisplay: "10x d + b vs 10x b + c", hidden: true },
      { label: "All Unique", args: [["cat", "dog", "bird"]], expected: [["cat"], ["dog"], ["bird"]], inputDisplay: '["cat","dog","bird"]', hidden: true },
      { label: "Single Word", args: [["solo"]], expected: [["solo"]], inputDisplay: '["solo"]', hidden: true },
    ],
    mcq: {
      question: "Why MUST 'cnt.join('#')' include '#' delimiter (instead of 'cnt.join('')') when encoding 26-letter counts?",
      options: [
        "Without delimiters, counts (a:1, b:10) and (a:11, b:0) both produce string '110...', falsely merging distinct words!",
        "Because join('') throws TypeError on integers",
        "Because Map requires '#' prefix characters",
        "To sort groups lexicographically",
      ],
      answer: "Without delimiters, counts (a:1, b:10) and (a:11, b:0) both produce string '110...', falsely merging distinct words!",
      explanation: "'[1, 10]' -> ''1#10'' stays distinct from '[11, 0]' -> ''11#0'' cleanly!",
    },
  },
  {
    id: 31,
    slug: "top-k-frequent-elements",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 10,
    title: "Top K Frequent Elements (Bucket Sort O(n))",
    trackTag: "CNAT Code #31 · Frequency Bucket Indexing",
    difficulty: "Medium",
    pattern: "Frequency Map + Frequency Buckets",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "63%",
    fnName: "topKFrequent",
    compareMode: "unordered-flat",
    statement:
      "Given integer array nums and integer k, return the k MOST frequent elements in any order. Aim strictly for O(n) linear time (faster than O(n log n) sorting) using Bucket Sort by frequency!",
    examples: [
      { input: "nums = [1, 1, 1, 2, 2, 3], k = 2", output: "[1, 2]", explanation: "1 repeats 3x, 2 repeats 2x -> top 2 are [1, 2]." },
      { input: "nums = [1], k = 1", output: "[1]", explanation: "Single element is most frequent." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "1 <= k <= number of unique elements", "Answer is unique."],
    hints: [
      "What is the MAXIMUM possible frequency any number can ever reach inside an array of length 'n'? Simply 'n'!",
      "Build 'freqMap' ('O(n)'), then drop each '[num, count]' into 'buckets[count].push(num)' where 'buckets' has indices '0..n'. Sweep 'buckets' backward from 'n' down to '1' collecting k items cleanly in O(n)!",
    ],
    approaches: {
      brute: { name: "Sort Entries by Frequency", time: "O(n log n)", space: "O(n)", summary: "Fails strict O(n) / O(n log k) better bound." },
      optimal: { name: "Frequency-Indexed Bucket Array", time: "O(n)", space: "O(n)", summary: "Index an array of size n + 1 by occurrence count, then scan from n down to 1." },
      pitfall: "Forgetting that multiple distinct values can share identical frequency count -> each bucket MUST hold a LIST ('Array'), not a single integer!",
    },
    dryRun: {
      title: "nums = [1,1,1,2,2,3], k = 2",
      columns: ["Stage", "Data Built"],
      steps: [
        ["1. Count Freq", "{ 1: 3, 2: 2, 3: 1 }"],
        ["2. Fill Buckets[0..6]", "b[1]=[3], b[2]=[2], b[3]=[1]"],
        ["3. Sweep n->1", "i=3 adds [1], i=2 adds [2] -> len == 2 -> Return [1, 2]!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
  
}`,
      c: `// Hash table count -> Bucket array of linked lists indexed 1..n -> walk n down to 1!`,
      python: `from collections import Counter
def top_k_frequent(nums: list[int], k: int) -> list[int]:
    cnt = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    return []`,
    },
    solution: {
      javascript: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, count] of freq.entries()) {
    buckets[count].push(val);
  }
  const res = [];
  for (let c = buckets.length - 1; c >= 1 && res.length < k; c--) {
    for (const v of buckets[c]) {
      res.push(v);
      if (res.length === k) break;
    }
  }
  return res;
}`,
      c: `// Count frequencies via hash table, create bucket heads[n+1], push each unique key into buckets[freq], collect k from freq = n down to 1.`,
      python: `from collections import Counter
def top_k_frequent(nums: list[int], k: int) -> list[int]:
    cnt = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for val, f in cnt.items():
        buckets[f].append(val)
    res = []
    for c in range(len(buckets) - 1, 0, -1):
        for v in buckets[c]:
            res.append(v)
            if len(res) == k:
                return res
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], inputDisplay: "nums=[1,1,1,2,2,3], k=2" },
      { label: "Single Item", args: [[1], 1], expected: [1], inputDisplay: "nums=[1], k=1" },
      { label: "Negative Numbers", args: [[4, 1, -1, 2, -1, 2, 3], 2], expected: [-1, 2], inputDisplay: "nums=[4,1,-1,2,-1,2,3], k=2" },
      { label: "K Equals Unique", args: [[5, 6, 7], 3], expected: [5, 6, 7], inputDisplay: "nums=[5,6,7], k=3", hidden: true },
      { label: "Large Gaps", args: [[100, 100, 100, 5, 5, 9, 9, 9, 9], 2], expected: [9, 100], inputDisplay: "nums=[100x3, 5x2, 9x4], k=2", hidden: true },
      { label: "All Same", args: [[8, 8, 8, 8], 1], expected: [8], inputDisplay: "nums=[8,8,8,8], k=1", hidden: true },
    ],
    mcq: {
      question: "Why is the Bucket Sort array sized strictly to 'nums.length + 1' regardless of 'nums[i]' magnitude (even if values are 10^9)?",
      options: [
        "Buckets are indexed by FREQUENCY count (bounded between 1 and nums.length), NEVER by raw element values!",
        "Because all input values are <= nums.length",
        "Because Map compresses keys modulo n",
        "Because negative numbers are dropped",
      ],
      answer: "Buckets are indexed by FREQUENCY count (bounded between 1 and nums.length), NEVER by raw element values!",
      explanation: "No single element can repeat more than 'nums.length' times, bounding the bucket array tightly to O(n) slots!",
    },
  },
  {
    id: 32,
    slug: "longest-consecutive-sequence",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 11,
    title: "Longest Consecutive Sequence",
    trackTag: "CNAT Code #32 · Hash Set Sequence-Start O(n)",
    difficulty: "Medium",
    pattern: "Hash Set Sequence-Head Guard",
    companies: ["Google", "Meta", "Microsoft"],
    acceptance: "47%",
    fnName: "longestConsecutive",
    compareMode: "exact",
    statement:
      "Given an unsorted array of integers nums, return the length of the longest sequence of consecutive integer values (e.g. 1, 2, 3, 4 — values need NOT be contiguous in original array). Must run in O(n) time!",
    examples: [
      { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4", explanation: "Consecutive sequence [1, 2, 3, 4] has length 4." },
      { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9", explanation: "0 through 8 has length 9 (duplicate 0 collapses cleanly!)." },
    ],
    constraints: ["0 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: [
      "Sorting takes O(n log n). Put all numbers into a Hash Set for O(1) lookup.",
      "CRITICAL O(n) guard: ONLY start counting forward ('x, x+1, x+2...') if '!set.has(x - 1)'! And iterate over 'for (const x of set)' (NOT 'nums') to avoid re-scanning duplicates!",
    ],
    approaches: {
      brute: { name: "Sort Array First", time: "O(n log n)", space: "O(1)", summary: "Fails strict O(n) interview requirement." },
      optimal: { name: "Hash Set Sequence Start Check", time: "O(n)", space: "O(n)", summary: "Walk upward ONLY from sequence heads where (x - 1) is absent." },
      pitfall: "Running 'for (x of nums)' without checking '!set.has(x - 1)' turns into O(n^2) when '[n, n-1, ..., 1]' walks every tail!",
    },
    dryRun: {
      title: "nums = [100, 4, 200, 1, 3, 2]",
      columns: ["Set Element x", "Has x - 1?", "Walk Forward?", "Streak / best"],
      steps: [
        ["100", "99 in set? No!", "Start: 100 (101? No)", "len=1, best=1"],
        ["4", "3 in set? Yes -> SKIP!", "-", "best=1"],
        ["200", "199? No!", "Start: 200 (201? No)", "len=1, best=1"],
        ["1", "0 in set? No!", "Walk 1 -> 2 -> 3 -> 4 (5? No)", "len=4, best=4!"],
        ["3, 2", "2, 1 in set? Yes -> SKIP!", "-", "best=4"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function longestConsecutive(nums) {
  
}`,
      c: `// Put unique numbers in Hash Set, only count while loop from elements where !has(x - 1)!`,
      python: `def longest_consecutive(nums: list[int]) -> int:
    s = set(nums)
    best = 0
    return best`,
    },
    solution: {
      javascript: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (!set.has(x - 1)) {
      let cur = x;
      let streak = 1;
      while (set.has(cur + 1)) {
        cur++;
        streak++;
      }
      if (streak > best) best = streak;
    }
  }
  return best;
}`,
      c: `#include <stdlib.h>
static int cmpLcs(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
int longestConsecutive(int* nums, int n) {
    if (n == 0) return 0;
    qsort(nums, n, sizeof(int), cmpLcs);
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        if (nums[i] == nums[i - 1]) continue;
        if (nums[i] == nums[i - 1] + 1) cur++;
        else cur = 1;
        if (cur > best) best = cur;
    }
    return best;
}`,
      python: `def longest_consecutive(nums: list[int]) -> int:
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            cur = x
            while cur + 1 in s:
                cur += 1
            best = max(best, cur - x + 1)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[100, 4, 200, 1, 3, 2]], expected: 4, inputDisplay: "[100,4,200,1,3,2]" },
      { label: "Duplicates + 0..8", args: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9, inputDisplay: "[0..8 with dupe 0]" },
      { label: "Empty Array", args: [[]], expected: 0, inputDisplay: "[]" },
      { label: "Negative Bridge", args: [[-2, -3, -1, 0, 1, 10]], expected: 5, inputDisplay: "[-2,-3,-1,0,1,10]", hidden: true },
      { label: "All Same", args: [[5, 5, 5]], expected: 1, inputDisplay: "[5,5,5]", hidden: true },
      { label: "Two Streaks", args: [[9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]], expected: 7, inputDisplay: "3..9 (7) vs -1..1 (3)", hidden: true },
    ],
    mcq: {
      question: "Why does the '!set.has(x - 1)' check make 'longestConsecutive' run in O(n) total time despite the nested 'while' loop?",
      options: [
        "Each consecutive run is ONLY entered from its smallest member, so the inner 'while' visits every number in the Set AT MOST ONCE globally!",
        "Because set lookups run in O(log n)",
        "Because negative integers skip the while loop",
        "Because max streak is capped at 10",
      ],
      answer: "Each consecutive run is ONLY entered from its smallest member, so the inner 'while' visits every number in the Set AT MOST ONCE globally!",
      explanation: "Also iterating 'for (const x of set)' ensures duplicates like '[1, 1, 1, 2, 3]' don't repeatedly re-walk '1 -> 2 -> 3'!",
    },
  },
  {
    id: 33,
    slug: "rotate-array-triple-reverse",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 12,
    title: "Rotate Array Right by K Steps (O(1) Space)",
    trackTag: "CNAT Code #33 · Triple In-Place Reversal",
    difficulty: "Medium",
    pattern: "In-Place Triple Reversal",
    companies: ["Microsoft", "Amazon", "Apple"],
    acceptance: "41%",
    fnName: "rotateArray",
    compareMode: "exact",
    statement:
      "Given an integer array nums, rotate the array RIGHT by k steps cleanly in O(1) extra space (and return nums). Remember k can exceed nums.length!",
    examples: [
      { input: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3", output: "[5, 6, 7, 1, 2, 3, 4]", explanation: "Last 3 elements [5,6,7] move to front preserving order." },
      { input: "nums = [-1, -100, 3, 99], k = 2", output: "[3, 99, -1, -100]", explanation: "Rotated right by 2 steps." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "0 <= k <= 10^5"],
    hints: [
      "First ALWAYS normalize 'k = k % nums.length' (otherwise k > n fails or loops needlessly!).",
      "Magical 3-Reverse Trick ('O(n) time, O(1) space'): (1) Reverse WHOLE array '[0..n-1]', (2) Reverse FIRST 'k' elements '[0..k-1]', (3) Reverse REMAINING '[k..n-1]'!",
    ],
    approaches: {
      brute: { name: "Extra Copy / One-Step Loop", time: "O(n) / O(n*k)", space: "O(n) / O(1)", summary: "Copies to temp array or shifts O(n*k) slowly." },
      optimal: { name: "Triple In-Place Reverse", time: "O(n)", space: "O(1)", summary: "Three clean pointer-swap reverses with zero extra buffer." },
      pitfall: "Forgetting 'k = k % n' crashes slice indices when 'k >= n' (e.g., '[1, 2], k = 5')!",
    },
    dryRun: {
      title: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3",
      columns: ["Step", "Range Reversed", "Array After"],
      steps: [
        ["k %= 7", "-", "k = 3"],
        ["1. Reverse All", "[0..6]", "[7, 6, 5, 4, 3, 2, 1]"],
        ["2. Reverse Front k", "[0..2]", "[5, 6, 7, 4, 3, 2, 1]"],
        ["3. Reverse Back", "[3..6]", "[5, 6, 7, 1, 2, 3, 4]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function rotateArray(nums, k) {
  
}`,
      c: `void rev(int* a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
void rotateArray(int* nums, int n, int k) {
    k %= n;
    // Call rev 3 times!
}`,
      python: `def rotate_array(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    k %= n
    return nums`,
    },
    solution: {
      javascript: `function rotateArray(nums, k) {
  const n = nums.length;
  k = k % n;
  if (k === 0) return nums;
  function rev(l, r) {
    while (l < r) {
      const tmp = nums[l];
      nums[l] = nums[r];
      nums[r] = tmp;
      l++;
      r--;
    }
  }
  rev(0, n - 1);
  rev(0, k - 1);
  rev(k, n - 1);
  return nums;
}`,
      c: `static void rev(int* a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
void rotateArray(int* nums, int n, int k) {
    if (n == 0) return;
    k %= n;
    if (k == 0) return;
    rev(nums, 0, n - 1);
    rev(nums, 0, k - 1);
    rev(nums, k, n - 1);
}`,
      python: `def rotate_array(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    k %= n
    def rev(l: int, r: int) -> None:
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1; r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)
    return nums`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4], inputDisplay: "nums=[1..7], k=3" },
      { label: "Sample 2", args: [[-1, -100, 3, 99], 2], expected: [3, 99, -1, -100], inputDisplay: "nums=[-1,-100,3,99], k=2" },
      { label: "k Exceeds Length", args: [[1, 2], 5], expected: [2, 1], inputDisplay: "nums=[1,2], k=5" },
      { label: "k Zero", args: [[4, 5, 6], 0], expected: [4, 5, 6], inputDisplay: "nums=[4,5,6], k=0", hidden: true },
      { label: "Full Multiple", args: [[10, 20, 30], 6], expected: [10, 20, 30], inputDisplay: "nums=[10,20,30], k=6", hidden: true },
      { label: "Single Item", args: [[42], 100], expected: [42], inputDisplay: "nums=[42], k=100", hidden: true },
    ],
    mcq: {
      question: "How would you modify the 3-step reversal order to rotate LEFT by k steps instead of RIGHT?",
      options: [
        "Reverse [0..k-1], reverse [k..n-1], then reverse whole [0..n-1] (or simply rotate RIGHT by n - (k % n)!)",
        "Reverse whole array twice",
        "Skip k = k % n",
        "Reverse only odd indices",
      ],
      answer: "Reverse [0..k-1], reverse [k..n-1], then reverse whole [0..n-1] (or simply rotate RIGHT by n - (k % n)!)",
      explanation: "Double reversal flips order inside both blocks, moving the front k prefix cleanly to the back!",
    },
  },
  {
    id: 34,
    slug: "sort-colors-dutch-national-flag",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 13,
    title: "Sort Colors (Dutch National Flag)",
    trackTag: "CNAT Code #34 · Single-Pass 3-Way Partition",
    difficulty: "Medium",
    pattern: "Dutch National Flag (3 Pointers)",
    companies: ["Microsoft", "Meta", "Nvidia"],
    acceptance: "64%",
    fnName: "sortColors",
    compareMode: "exact",
    statement:
      "Given an array nums containing only 0s (red), 1s (white), and 2s (blue), sort them IN-PLACE in a SINGLE pass O(n) time and O(1) space without calling built-in sort() (return nums).",
    examples: [
      { input: "nums = [2, 0, 2, 1, 1, 0]", output: "[0, 0, 1, 1, 2, 2]", explanation: "Grouped 0s, then 1s, then 2s in one sweep." },
      { input: "nums = [2, 0, 1]", output: "[0, 1, 2]", explanation: "Single-pass pointer swaps order cleanly." },
    ],
    constraints: ["1 <= nums.length <= 300", "nums[i] is 0, 1, or 2."],
    hints: [
      "Keep THREE zones via pointers 'low', 'mid', 'high': '[0..low-1] == 0', '[low..mid-1] == 1', '[mid..high] == unknown', '[high+1..n-1] == 2'.",
      "SUBTLE TRAP: when swapping 'nums[mid]' with 'nums[high]' ('val === 2'), decrement 'high--' BUT DO NOT increment 'mid++' because the element arriving from 'high' hasn't been inspected yet!",
    ],
    approaches: {
      brute: { name: "Two-Pass Count 0/1/2", time: "O(n) (2 passes)", space: "O(1)", summary: "Counts frequencies then overwrites." },
      optimal: { name: "Dutch National Flag (1 Pass)", time: "O(n) (1 pass)", space: "O(1)", summary: "Three-pointer invariant maintains 0/1/2 zones strictly in one sweep." },
      pitfall: "Incrementing 'mid++' after swapping 'nums[mid] === 2' with 'nums[high]' leaves a swapped-in '0' stuck inside the middle zone!",
    },
    dryRun: {
      title: "nums = [2, 0, 1]",
      columns: ["low", "mid", "high", "nums[mid]", "Swap Action", "Array"],
      steps: [
        ["0", "0", "2", "2", "swap(0, 2), high-- (keep mid=0!)", "[1, 0, 2]"],
        ["0", "0", "1", "1", "mid++", "[1, 0, 2]"],
        ["0", "1", "1", "0", "swap(low=0, mid=1), low++, mid++", "[0, 1, 2] -> mid > high done!"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortColors(nums) {
  
}`,
      c: `void sortColors(int* nums, int n) {
    int lo = 0, mid = 0, hi = n - 1;
    while (mid <= hi) {
        // Handle 0, 1, and 2 cleanly
    }
}`,
      python: `def sort_colors(nums: list[int]) -> list[int]:
    lo = mid = 0
    hi = len(nums) - 1
    return nums`,
    },
    solution: {
      javascript: `function sortColors(nums) {
  let lo = 0, mid = 0, hi = nums.length - 1;
  while (mid <= hi) {
    if (nums[mid] === 0) {
      [nums[lo], nums[mid]] = [nums[mid], nums[lo]];
      lo++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[hi]] = [nums[hi], nums[mid]];
      hi--;
    }
  }
  return nums;
}`,
      c: `void sortColors(int* nums, int n) {
    int lo = 0, mid = 0, hi = n - 1;
    while (mid <= hi) {
        if (nums[mid] == 0) {
            int t = nums[lo]; nums[lo++] = nums[mid]; nums[mid++] = t;
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            int t = nums[mid]; nums[mid] = nums[hi]; nums[hi--] = t;
        }
    }
}`,
      python: `def sort_colors(nums: list[int]) -> list[int]:
    lo, mid, hi = 0, 0, len(nums) - 1
    while mid <= hi:
        if nums[mid] == 0:
            nums[lo], nums[mid] = nums[mid], nums[lo]
            lo += 1; mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[hi] = nums[hi], nums[mid]
            hi -= 1
    return nums`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2], inputDisplay: "[2,0,2,1,1,0]" },
      { label: "Sample 2", args: [[2, 0, 1]], expected: [0, 1, 2], inputDisplay: "[2,0,1]" },
      { label: "Already Sorted", args: [[0, 1, 2]], expected: [0, 1, 2], inputDisplay: "[0,1,2]" },
      { label: "Single Item", args: [[1]], expected: [1], inputDisplay: "[1]", hidden: true },
      { label: "Reverse All", args: [[2, 2, 1, 1, 0, 0]], expected: [0, 0, 1, 1, 2, 2], inputDisplay: "[2,2,1,1,0,0]", hidden: true },
      { label: "Missing Middle", args: [[2, 0, 2, 0]], expected: [0, 0, 2, 2], inputDisplay: "[2,0,2,0]", hidden: true },
    ],
    mcq: {
      question: "When 'nums[mid] === 2', why do we decrement 'hi--' WITHOUT incrementing 'mid++', unlike 'nums[mid] === 0' ('lo++, mid++')?",
      options: [
        "Values strictly left of 'mid' are ALREADY verified as '0' or '1', whereas 'nums[hi]' swapped in from the right was UNINSPECTED (could be a 0!)",
        "Because 2 is larger than 1",
        "Because lo stays at index 0 always",
        "To sort in descending order",
      ],
      answer: "Values strictly left of 'mid' are ALREADY verified as '0' or '1', whereas 'nums[hi]' swapped in from the right was UNINSPECTED (could be a 0!)",
      explanation: "Left of mid holds clean '1's (at 'lo'), so swapping with 'lo' only brings an already-known '1' to 'mid'. Swapping with 'hi' brings an unknown element needing inspection!",
    },
  },
  {
    id: 35,
    slug: "first-missing-positive",
    moduleSlug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    topicIndex: 14,
    title: "First Missing Positive (Cyclic In-Place Hashing)",
    trackTag: "CNAT Code #35 · Hard In-Place Index Placement",
    difficulty: "Hard",
    pattern: "Cyclic Sort (Index-Value Alignment)",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "40%",
    fnName: "firstMissingPositive",
    compareMode: "exact",
    statement:
      "Given an unsorted integer array nums (which may include <= 0, duplicates, or huge values), return the SMALLEST missing positive integer strictly >= 1 in O(n) time and O(1) auxiliary space!",
    examples: [
      { input: "nums = [3, 4, -1, 1]", output: "2", explanation: "1, 3, 4 sit cleanly in range; smallest missing positive is 2." },
      { input: "nums = [7, 8, 9, 11, 12]", output: "1", explanation: "Even positive 1 is missing." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "-2^31 <= nums[i] <= 2^31 - 1"],
    hints: [
      "Pigeonhole insight: for an array of length 'n', the smallest missing positive MUST lie inside '[1 .. n + 1]'!",
      "Place each value 'v' inside '[1..n]' into its home seat 'targetIdx = v - 1' using 'while (v >= 1 && v <= n && nums[v - 1] !== v)' swap! After rearrangement, return the first 'i + 1' where 'nums[i] !== i + 1'!",
    ],
    approaches: {
      brute: { name: "Hash Set 1..n+1", time: "O(n)", space: "O(n)", summary: "Fails strict O(1) space constraint." },
      optimal: { name: "Cyclic Seat Placement", time: "O(n)", space: "O(1)", summary: "Use the input array itself as a 1-indexed hash table via while-swaps." },
      pitfall: "Checking 'nums[i] !== i + 1' instead of 'nums[nums[i] - 1] !== nums[i]' loops INFINITELY on duplicates like '[1, 1]'!",
    },
    dryRun: {
      title: "nums = [3, 4, -1, 1]",
      columns: ["i", "Swap Action", "Array State"],
      steps: [
        ["0", "3->idx2, then -1 ignores", "[-1, 4, 3, 1]"],
        ["1", "4->idx3 (1 comes here!), then 1->idx0", "[1, -1, 3, 4]"],
        ["2, 3", "3 at idx2, 4 at idx3 -> fine", "[1, -1, 3, 4]"],
        ["Scan", "idx0=1 ok, idx1=-1 != 2 -> STOP!", "Return 2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function firstMissingPositive(nums) {
  
}`,
      c: `int firstMissingPositive(int* nums, int n) {
    for (int i = 0; i < n; i++) {
        // Place nums[i] in [1..n] into seat nums[i] - 1 cleanly!
    }
    return n + 1;
}`,
      python: `def first_missing_positive(nums: list[int]) -> int:
    n = len(nums)
    return n + 1`,
    },
    solution: {
      javascript: `function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const target = nums[i] - 1;
      const tmp = nums[i];
      nums[i] = nums[target];
      nums[target] = tmp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}`,
      c: `int firstMissingPositive(int* nums, int n) {
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            int tIdx = nums[i] - 1;
            int tmp = nums[i];
            nums[i] = nums[tIdx];
            nums[tIdx] = tmp;
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
      python: `def first_missing_positive(nums: list[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            t = nums[i] - 1
            nums[i], nums[t] = nums[t], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 4, -1, 1]], expected: 2, inputDisplay: "[3,4,-1,1]" },
      { label: "Sample 2", args: [[7, 8, 9, 11, 12]], expected: 1, inputDisplay: "[7,8,9,11,12]" },
      { label: "Complete 1..3 -> 4", args: [[1, 2, 0]], expected: 3, inputDisplay: "[1,2,0]" },
      { label: "Duplicates Guard", args: [[1, 1]], expected: 2, inputDisplay: "[1,1]", hidden: true },
      { label: "Perfect 1..4", args: [[4, 2, 1, 3]], expected: 5, inputDisplay: "[4,2,1,3]", hidden: true },
      { label: "All Negative", args: [[-5, -2, -1]], expected: 1, inputDisplay: "[-5,-2,-1]", hidden: true },
    ],
    mcq: {
      question: "In the cyclic swap condition, what happens on '[1, 1]' if you check 'nums[i] !== i + 1' instead of 'nums[nums[i] - 1] !== nums[i]'?",
      options: [
        "At i = 1 (nums[1] = 1 != 2), it infinitely swaps index 1 with index 0 ('1 <-> 1') causing Time Limit Exceeded / Infinite Loop!",
        "It returns 1 instead of 2",
        "It skips index 0",
        "It works identically without issues",
      ],
      answer: "At i = 1 (nums[1] = 1 != 2), it infinitely swaps index 1 with index 0 ('1 <-> 1') causing Time Limit Exceeded / Infinite Loop!",
      explanation: "Checking whether the DESTINATION seat already holds 'nums[i]' breaks duplicate swaps cleanly AND guarantees each swap places one value permanently into its home index (O(n) total swaps)!",
    },
  },
];
