// CnatCode Module 2 Track A — 17 Two-Pointer Problems (011_002)
const MOD2 = "011_002_cnatcode-two-pointers-sliding-window-and-binary-search";

export const PROBLEMS_MOD2_TP = [
  {
    slug: "valid-palindrome-alpha",
    moduleSlug: MOD2,
    title: "Valid Palindrome (Alphanumeric Two Pointers)",
    trackTag: "CNAT Code · Two Pointers",
    difficulty: "Easy",
    pattern: "Converging Two Pointers (Skip Non-Alnum)",
    companies: ["Meta", "Microsoft", "Apple"],
    acceptance: "49%",
    fnName: "isPalindromeAlpha",
    compareMode: "exact",
    statement: "Given a string s, convert all uppercase letters to lowercase and ignore all non-alphanumeric characters (keep only a-z, A-Z, 0-9). Return true if it reads identically forward and backward in O(1) extra space.",
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: "true", explanation: "Becomes 'amanaplanacanalpanama', a palindrome." },
      { input: 's = "race a car"', output: "false", explanation: "Becomes 'raceacar' != 'racaecar'." },
    ],
    constraints: ["1 <= s.length <= 2 * 10^5", "Printable ASCII characters."],
    hints: [
      "Avoid building a filtered reversed copy if aiming for O(1) space: use pointers l = 0 and r = s.length - 1.",
      "Inside the loop, advance l++ while s[l] is not alphanumeric, decrement r-- while s[r] is not alphanumeric, then compare lowercase characters!",
    ],
    approaches: {
      brute: { name: "Regex Filter + Reverse Copy", time: "O(n)", space: "O(n)", summary: "Allocates extra strings." },
      optimal: { name: "In-Place Alnum Two Pointers", time: "O(n)", space: "O(1)", summary: "Skip punctuation on the fly comparing s[l] vs s[r] directly." },
      pitfall: "Forgetting digits '0'-'9' when writing custom alphanumeric checks fails inputs like '0P'!",
    },
    dryRun: {
      title: 's = "A man, a plan..."',
      columns: ["l", "r", "Alnum Chars", "Match?"],
      steps: [
        ["0 ('A')", "29 ('a')", "'a' vs 'a'", "Match! l++, r--"],
        ["1 (' ')", "28 ('m')", "l skips space -> 2 ('m')", "'m' vs 'm' Match!"],
        ["...", "...", "Converges l >= r cleanly", "Return true!"],
      ],
    },
    starter: { javascript: `function isPalindromeAlpha(s) {\n  \n}`, c: `#include <stdbool.h>\n#include <ctype.h>\nbool isPalindromeAlpha(char* s) { return true; }`, python: `def is_palindrome_alpha(s: str) -> bool:\n    return True` },
    solution: {
      javascript: `function isPalindromeAlpha(s) {
  const isAlnum = (ch) => /[a-zA-Z0-9]/.test(ch);
  let l = 0, r = s.length - 1;
  while (l < r) {
    while (l < r && !isAlnum(s[l])) l++;
    while (l < r && !isAlnum(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}`,
      c: `#include <stdbool.h>\n#include <ctype.h>\n#include <string.h>\nbool isPalindromeAlpha(char* s) {\n    int l = 0, r = strlen(s) - 1;\n    while (l < r) {\n        while (l < r && !isalnum((unsigned char)s[l])) l++;\n        while (l < r && !isalnum((unsigned char)s[r])) r--;\n        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;\n        l++; r--;\n    }\n    return true;\n}`,
      python: `def is_palindrome_alpha(s: str) -> bool:\n    l, r = 0, len(s) - 1\n    while l < r:\n        while l < r and not s[l].isalnum(): l += 1\n        while l < r and not s[r].isalnum(): r -= 1\n        if s[l].lower() != s[r].lower(): return False\n        l += 1; r -= 1\n    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["A man, a plan, a canal: Panama"], expected: true, inputDisplay: 's="A man, a plan, a canal: Panama"' },
      { label: "Sample 2", args: ["race a car"], expected: false, inputDisplay: 's="race a car"' },
      { label: "Only Punctuation", args: [".,!"], expected: true, inputDisplay: 's=".,!"' },
      { label: "Digits Included", args: ["0P"], expected: false, inputDisplay: 's="0P"', hidden: true },
      { label: "Numeric Palindrome", args: ["1a2a1"], expected: true, inputDisplay: 's="1a2a1"', hidden: true },
      { label: "Space Only", args: [" "], expected: true, inputDisplay: 's=" "', hidden: true },
    ],
    mcq: {
      question: "Why does '0P' return false even though 'P' alone is one letter?",
      options: ["Digits 0-9 ARE alphanumeric so '0' pairs against 'p' cleanly ('0' != 'p')", "Digits are ignored", "Uppercase P is ignored", "Single letters return false"],
      answer: "Digits 0-9 ARE alphanumeric so '0' pairs against 'p' cleanly ('0' != 'p')",
      explanation: "Alphanumeric includes both A-Z/a-z AND 0-9!",
    },
  },
  {
    slug: "valid-palindrome-one-skip",
    moduleSlug: MOD2,
    title: "Valid Palindrome II (At Most One Deletion)",
    trackTag: "CNAT Code · Branch on First Mismatch",
    difficulty: "Easy",
    pattern: "Two Pointers + 1-Skip Split",
    companies: ["Meta", "Google", "Bloomberg"],
    acceptance: "42%",
    fnName: "validPalindromeOneSkip",
    compareMode: "exact",
    statement: "Given a lowercase string s, return true if s can become a palindrome after deleting AT MOST ONE character.",
    examples: [
      { input: 's = "abca"', output: "true", explanation: "Delete 'c' (or 'b') -> 'aba' or 'aca'." },
      { input: 's = "abc"', output: "false", explanation: "Needs > 1 deletion." },
    ],
    constraints: ["1 <= s.length <= 10^5"],
    hints: [
      "Run outer pointers l = 0, r = n - 1 while s[l] === s[r].",
      "At the VERY FIRST mismatch (s[l] !== s[r]), you have exactly TWO options: skip left (isPal(l + 1, r)) OR skip right (isPal(l, r - 1)). Return isPal(l + 1, r) || isPal(l, r - 1)!",
    ],
    approaches: {
      brute: { name: "Delete Each Index i", time: "O(n^2)", space: "O(1)", summary: "Checks n deletions." },
      optimal: { name: "First-Mismatch Dual Sub-Check", time: "O(n)", space: "O(1)", summary: "Branch ONCE upon first mismatch across [l+1..r] or [l..r-1]." },
      pitfall: "Greedily choosing only one side (e.g. always skipping left when s[l+1] == s[r]) fails symmetric traps like 'aguokepatgbnvfqmgmlcupuufxoohdfpgjdmysgvhmvffcnqxjjxqncffvmhvgsymdjgpfdhooxfuupuculmgmqfvnbgtapekouga'!",
    },
    dryRun: {
      title: 's = "abca"',
      columns: ["l", "r", "Comparison", "Action"],
      steps: [
        ["0 ('a')", "3 ('a')", "Match", "l=1, r=2"],
        ["1 ('b')", "2 ('c')", "First mismatch!", "Try isPal(2,2)='c' OR isPal(1,1)='b' -> true!"],
      ],
    },
    starter: { javascript: `function validPalindromeOneSkip(s) {\n  \n}`, c: `#include <stdbool.h>\nbool validPalindromeOneSkip(char* s) { return true; }`, python: `def valid_palindrome_one_skip(s: str) -> bool:\n    return True` },
    solution: {
      javascript: `function validPalindromeOneSkip(s) {
  const isPal = (l, r) => {
    while (l < r) {
      if (s[l] !== s[r]) return false;
      l++;
      r--;
    }
    return true;
  };
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return isPal(l + 1, r) || isPal(l, r - 1);
    l++;
    r--;
  }
  return true;
}`,
      c: `#include <stdbool.h>\n#include <string.h>\nstatic bool isPal(const char* s, int l, int r) {\n    while (l < r) if (s[l++] != s[r--]) return false;\n    return true;\n}\nbool validPalindromeOneSkip(char* s) {\n    int l = 0, r = strlen(s) - 1;\n    while (l < r) {\n        if (s[l] != s[r]) return isPal(s, l + 1, r) || isPal(s, l, r - 1);\n        l++; r--;\n    }\n    return true;\n}`,
      python: `def valid_palindrome_one_skip(s: str) -> bool:\n    def pal(l, r):\n        while l < r:\n            if s[l] != s[r]: return False\n            l += 1; r -= 1\n        return True\n    l, r = 0, len(s) - 1\n    while l < r:\n        if s[l] != s[r]: return pal(l + 1, r) or pal(l, r - 1)\n        l += 1; r -= 1\n    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["abca"], expected: true, inputDisplay: 's="abca"' },
      { label: "Sample 2", args: ["aba"], expected: true, inputDisplay: 's="aba"' },
      { label: "Sample 3", args: ["abc"], expected: false, inputDisplay: 's="abc"' },
      { label: "Both Sides Match Trap", args: ["ebcbbececabbacecbbcbe"], expected: true, inputDisplay: "Long tricky one-skip", hidden: true },
      { label: "Single Char", args: ["a"], expected: true, inputDisplay: 's="a"', hidden: true },
      { label: "Two Different", args: ["xy"], expected: true, inputDisplay: 's="xy"', hidden: true },
    ],
    mcq: {
      question: "Why MUST we check BOTH isPal(l + 1, r) AND isPal(l, r - 1) instead of greedily checking only which adjacent neighbor matches?",
      options: [
        "Sometimes BOTH s[l+1] == s[r] AND s[l] == s[r-1] hold locally yet only one branch stays a palindrome deeper inside!",
        "Because s might be empty",
        "To remove two characters at once",
        "Because left side must always stay longer",
      ],
      answer: "Sometimes BOTH s[l+1] == s[r] AND s[l] == s[r-1] hold locally yet only one branch stays a palindrome deeper inside!",
      explanation: "Checking both sub-ranges still stays strictly O(n) since branching happens at most once!",
    },
  },
  {
    slug: "two-sum-sorted",
    moduleSlug: MOD2,
    title: "Two Sum II (Sorted Array, O(1) Space)",
    trackTag: "CNAT Code · Sorted Two Pointers",
    difficulty: "Medium",
    pattern: "Opposite Ends Sum Squeeze",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "62%",
    fnName: "twoSumSorted",
    compareMode: "exact",
    statement: "Given a 1-indexed problem convention sorted non-decreasing integer array numbers and target, find two numbers adding to target and return their 1-BASED indices [idx1 + 1, idx2 + 1] strictly using O(1) extra space!",
    examples: [
      { input: "numbers = [2, 7, 11, 15], target = 9", output: "[1, 2]", explanation: "2 + 7 = 9 -> 1-indexed positions [1, 2]." },
      { input: "numbers = [2, 3, 4], target = 6", output: "[1, 3]", explanation: "2 + 4 = 6 -> [1, 3]." },
    ],
    constraints: ["2 <= numbers.length <= 3 * 10^4", "Array is sorted ascending; 1-indexed answer!"],
    hints: [
      "Place l = 0 (smallest) and r = n - 1 (largest). Compute s = numbers[l] + numbers[r].",
      "If s < target increase sum via l++; if s > target decrease sum via r--; else return [l + 1, r + 1]!",
    ],
    approaches: {
      brute: { name: "Binary Search Complement", time: "O(n log n)", space: "O(1)", summary: "Slower by log n factor." },
      optimal: { name: "Sorted Opposite Ends Squeeze", time: "O(n)", space: "O(1)", summary: "Linear convergence leveraging ascending monotonicity." },
      pitfall: "Returning 0-based [l, r] instead of 1-based [l + 1, r + 1] fails every test!",
    },
    dryRun: {
      title: "numbers = [2, 7, 11, 15], target = 9",
      columns: ["l", "r", "sum", "Decision"],
      steps: [
        ["0 (2)", "3 (15)", "17 > 9", "Too big -> r--"],
        ["0 (2)", "2 (11)", "13 > 9", "Too big -> r--"],
        ["0 (2)", "1 (7)", "9 == 9", "Return [1, 2]!"],
      ],
    },
    starter: { javascript: `function twoSumSorted(numbers, target) {\n  \n}`, c: `void twoSumSorted(int* nums, int n, int target, int* out) {}`, python: `def two_sum_sorted(numbers: list[int], target: int) -> list[int]:\n    return []` },
    solution: {
      javascript: `function twoSumSorted(numbers, target) {
  let l = 0, r = numbers.length - 1;
  while (l < r) {
    const s = numbers[l] + numbers[r];
    if (s === target) return [l + 1, r + 1];
    if (s < target) l++;
    else r--;
  }
  return [];
}`,
      c: `void twoSumSorted(int* a, int n, int target, int* out) {\n    int l = 0, r = n - 1;\n    while (l < r) {\n        long s = (long)a[l] + a[r];\n        if (s == target) { out[0] = l + 1; out[1] = r + 1; return; }\n        if (s < target) l++; else r--;\n    }\n}`,
      python: `def two_sum_sorted(numbers: list[int], target: int) -> list[int]:\n    l, r = 0, len(numbers) - 1\n    while l < r:\n        s = numbers[l] + numbers[r]\n        if s == target: return [l + 1, r + 1]\n        if s < target: l += 1\n        else: r -= 1\n    return []`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 7, 11, 15], 9], expected: [1, 2], inputDisplay: "[2,7,11,15], target=9" },
      { label: "Sample 2", args: [[2, 3, 4], 6], expected: [1, 3], inputDisplay: "[2,3,4], target=6" },
      { label: "Negative Target", args: [[-1, 0], -1], expected: [1, 2], inputDisplay: "[-1,0], target=-1" },
      { label: "Duplicate Values", args: [[5, 25, 75], 100], expected: [2, 3], inputDisplay: "[5,25,75], target=100", hidden: true },
      { label: "Duplicates Pair", args: [[3, 3, 6], 6], expected: [1, 2], inputDisplay: "[3,3,6], target=6", hidden: true },
      { label: "Large Negatives", args: [[-10, -3, 0, 4, 12], 2], expected: [1, 5], inputDisplay: "[-10,-3,0,4,12], target=2", hidden: true },
    ],
    mcq: {
      question: "Why can we discard index r when numbers[l] + numbers[r] > target?",
      options: ["Every element between l and r is >= numbers[l], so pairing ANY of them with numbers[r] is also > target!", "Because target is positive", "Because r is even", "Because duplicates are absent"],
      answer: "Every element between l and r is >= numbers[l], so pairing ANY of them with numbers[r] is also > target!",
      explanation: "Monotonic ordering proves numbers[r] cannot pair with any element inside [l..r-1].",
    },
  },
  {
    slug: "reverse-string-inplace",
    moduleSlug: MOD2,
    title: "Reverse String In-Place (Character Array)",
    trackTag: "CNAT Code · Symmetric Swap",
    difficulty: "Easy",
    pattern: "In-Place Pointer Swap",
    companies: ["Apple", "Adobe", "Microsoft"],
    acceptance: "79%",
    fnName: "reverseStringArr",
    compareMode: "exact",
    statement: "Reverse an array of single-character strings s IN-PLACE using O(1) extra memory (modify s directly and return s).",
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]', explanation: "Swap (0,4) then (1,3); center 'l' stays fixed." },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]', explanation: "Even-length swaps all 3 mirror pairs." },
    ],
    constraints: ["1 <= s.length <= 10^5"],
    hints: [
      "Keep l = 0 and r = s.length - 1.",
      "While l < r, swap s[l] and s[r], then l++, r--!",
    ],
    approaches: {
      brute: { name: "Build Reversed Copy", time: "O(n)", space: "O(n)", summary: "Violates O(1) in-place constraint." },
      optimal: { name: "Two-Pointer Mirror Swap", time: "O(n)", space: "O(1)", summary: "Swap symmetric outer pairs converging to midpoint." },
      pitfall: "Swapping up to i < n (full array) reverses everything TWICE back to original!",
    },
    dryRun: {
      title: 's = ["h","e","l","l","o"]',
      columns: ["l", "r", "Swap", "s After"],
      steps: [
        ["0", "4", "h <-> o", '["o","e","l","l","h"]'],
        ["1", "3", "e <-> l", '["o","l","l","e","h"]'],
      ],
    },
    starter: { javascript: `function reverseStringArr(s) {\n  \n}`, c: `void reverseString(char* s, int n) {}`, python: `def reverse_string(s: list[str]) -> list[str]:\n    return s` },
    solution: {
      javascript: `function reverseStringArr(s) {
  let l = 0, r = s.length - 1;
  while (l < r) {
    const tmp = s[l];
    s[l] = s[r];
    s[r] = tmp;
    l++;
    r--;
  }
  return s;
}`,
      c: `void reverseString(char* s, int n) {\n    int l = 0, r = n - 1;\n    while (l < r) { char t = s[l]; s[l++] = s[r]; s[r--] = t; }\n}`,
      python: `def reverse_string(s: list[str]) -> list[str]:\n    l, r = 0, len(s) - 1\n    while l < r:\n        s[l], s[r] = s[r], s[l]\n        l += 1; r -= 1\n    return s`,
    },
    testCases: [
      { label: "Sample 1", args: [["h", "e", "l", "l", "o"]], expected: ["o", "l", "l", "e", "h"], inputDisplay: '["h","e","l","l","o"]' },
      { label: "Sample 2", args: [["H", "a", "n", "n", "a", "h"]], expected: ["h", "a", "n", "n", "a", "H"], inputDisplay: '["H","a","n","n","a","h"]' },
      { label: "Single Char", args: [["Z"]], expected: ["Z"], inputDisplay: '["Z"]' },
      { label: "Two Chars", args: [["a", "b"]], expected: ["b", "a"], inputDisplay: '["a","b"]', hidden: true },
      { label: "Digits", args: [["1", "2", "3", "4"]], expected: ["4", "3", "2", "1"], inputDisplay: '["1","2","3","4"]', hidden: true },
      { label: "Palindrome", args: [["m", "a", "d", "a", "m"]], expected: ["m", "a", "d", "a", "m"], inputDisplay: '["m","a","d","a","m"]', hidden: true },
    ],
    mcq: {
      question: "How many total character swaps occur for a string of length n = 10?",
      options: ["5 swaps (n / 2)", "10 swaps", "9 swaps", "45 swaps"],
      answer: "5 swaps (n / 2)",
      explanation: "Each swap places two characters simultaneously, needing floor(n / 2) swaps.",
    },
  },
  {
    slug: "reverse-vowels-string",
    moduleSlug: MOD2,
    title: "Reverse Vowels of a String",
    trackTag: "CNAT Code · Selective Pointer Swap",
    difficulty: "Easy",
    pattern: "Conditional Two Pointers",
    companies: ["Google", "Bloomberg", "Adobe"],
    acceptance: "55%",
    fnName: "reverseVowelsStr",
    compareMode: "exact",
    statement: "Given string s, reverse ONLY all vowels (a, e, i, o, u in BOTH lowercase and uppercase) and leave all consonants, spaces, and punctuation fixed in place.",
    examples: [
      { input: 's = "IceCreAm"', output: '"AceCreIm"', explanation: "Vowels I, e, e, A reverse to A, e, e, I." },
      { input: 's = "hello"', output: '"holle"', explanation: "e and o swap positions cleanly." },
    ],
    constraints: ["1 <= s.length <= 3 * 10^5"],
    hints: [
      "Put 'aeiouAEIOU' inside a Set for O(1) lookup and convert s into a mutable character array (const arr = s.split('')).",
      "Advance l forward until hitting a vowel, decrement r backward until hitting a vowel, then swap arr[l] <-> arr[r]!",
    ],
    approaches: {
      brute: { name: "Collect Vowels + Second Pass", time: "O(n)", space: "O(n)", summary: "Extracts vowel list then refills." },
      optimal: { name: "Selective Two-Pointer Swap", time: "O(n)", space: "O(n) string output", summary: "Single converging swap pass skipping consonants cleanly." },
      pitfall: "Forgetting UPPERCASE vowels ('A', 'E', 'I', 'O', 'U') breaks mixed-case inputs like 'IceCreAm'!",
    },
    dryRun: {
      title: 's = "hello"',
      columns: ["l", "r", "Chars", "Action"],
      steps: [
        ["0 ('h')", "4 ('o')", "'h' consonant", "l advances to 1 ('e')"],
        ["1 ('e')", "4 ('o')", "Both vowels!", "Swap -> 'holle', l=2, r=3"],
        ["2 ('l')", "3 ('l')", "l advances past r", "Join and return 'holle'!"],
      ],
    },
    starter: { javascript: `function reverseVowelsStr(s) {\n  \n}`, c: `char* reverseVowelsStr(char* s) { return s; }`, python: `def reverse_vowels(s: str) -> str:\n    return s` },
    solution: {
      javascript: `function reverseVowelsStr(s) {
  const vowels = new Set("aeiouAEIOU");
  const arr = s.split("");
  let l = 0, r = arr.length - 1;
  while (l < r) {
    while (l < r && !vowels.has(arr[l])) l++;
    while (l < r && !vowels.has(arr[r])) r--;
    if (l < r) {
      [arr[l], arr[r]] = [arr[r], arr[l]];
      l++;
      r--;
    }
  }
  return arr.join("");
}`,
      c: `#include <string.h>\nstatic int isV(char c){return strchr("aeiouAEIOU",c)!=NULL;}\nchar* reverseVowelsStr(char* s) {\n    int l = 0, r = strlen(s) - 1;\n    while (l < r) {\n        while (l < r && !isV(s[l])) l++;\n        while (l < r && !isV(s[r])) r--;\n        if (l < r) { char t = s[l]; s[l++] = s[r]; s[r--] = t; }\n    }\n    return s;\n}`,
      python: `def reverse_vowels(s: str) -> str:\n    v = set("aeiouAEIOU")\n    a = list(s)\n    l, r = 0, len(a) - 1\n    while l < r:\n        while l < r and a[l] not in v: l += 1\n        while l < r and a[r] not in v: r -= 1\n        a[l], a[r] = a[r], a[l]\n        l += 1; r -= 1\n    return "".join(a)`,
    },
    testCases: [
      { label: "Mixed Case", args: ["IceCreAm"], expected: "AceCreIm", inputDisplay: 's="IceCreAm"' },
      { label: "Sample 2", args: ["hello"], expected: "holle", inputDisplay: 's="hello"' },
      { label: "No Vowels", args: ["bcdfg"], expected: "bcdfg", inputDisplay: 's="bcdfg"' },
      { label: "All Vowels", args: ["aeiou"], expected: "uoiea", inputDisplay: 's="aeiou"', hidden: true },
      { label: "Single Char", args: ["A"], expected: "A", inputDisplay: 's="A"', hidden: true },
      { label: "Uppercase Mix", args: ["aA"], expected: "Aa", inputDisplay: 's="aA"', hidden: true },
    ],
    mcq: {
      question: "Why MUST the outer loop use while (l < r) inside BOTH inner vowel-skip loops as well?",
      options: ["Prevents l or r from running out-of-bounds when a string has NO vowels at all (like 'bcdfg')!", "Makes swaps faster", "Handles spaces only", "Reverses consonants too"],
      answer: "Prevents l or r from running out-of-bounds when a string has NO vowels at all (like 'bcdfg')!",
      explanation: "Without l < r, !vowels.has(undefined) would loop indefinitely past string bounds!",
    },
  },
  {
    slug: "sorted-squares",
    moduleSlug: MOD2,
    title: "Squares of a Sorted Array (O(n) Ends Compare)",
    trackTag: "CNAT Code · Fill Largest-From-Back",
    difficulty: "Easy",
    pattern: "Extreme Magnitude Comparison",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "73%",
    fnName: "sortedSquares",
    compareMode: "exact",
    statement: "Given an integer array nums sorted in non-decreasing order (may contain negatives!), return an array of the squares of each number sorted in non-decreasing order strictly in O(n) time!",
    examples: [
      { input: "nums = [-4, -1, 0, 3, 10]", output: "[0, 1, 9, 16, 100]", explanation: "Largest square MUST sit at either extreme left (-4 -> 16) or extreme right (10 -> 100)." },
      { input: "nums = [-7, -3, 2, 3, 11]", output: "[4, 9, 9, 49, 121]", explanation: "Filled right-to-left avoiding O(n log n) sort." },
    ],
    constraints: ["1 <= nums.length <= 10^4", "nums is sorted non-decreasing."],
    hints: [
      "Squaring negative numbers turns the curve U-shaped: largest squared magnitudes sit at the OUTSIDE edges (l = 0 or r = n - 1), shrinking toward zero in the middle!",
      "Compare Math.abs(nums[l]) vs Math.abs(nums[r]) and fill res[k] BACKWARDS from k = n - 1 down to 0!",
    ],
    approaches: {
      brute: { name: "Square All + Sort", time: "O(n log n)", space: "O(n)", summary: "Fails strict O(n) target." },
      optimal: { name: "Reverse-Fill Extreme Two Pointers", time: "O(n)", space: "O(n) output", summary: "Pick larger square between endpoints and write backwards from n - 1." },
      pitfall: "Filling res front-to-back breaks order because smallest squares sit in the middle, whereas largest ALWAYS sit at edges!",
    },
    dryRun: {
      title: "nums = [-4, -1, 0, 3, 10]",
      columns: ["k (write)", "l", "r", "|l| vs |r|", "res[k]"],
      steps: [
        ["4", "0 (-4)", "4 (10)", "4 < 10", "100, r--"],
        ["3", "0 (-4)", "3 (3)", "4 > 3", "16, l++"],
        ["2", "1 (-1)", "3 (3)", "1 < 3", "9, r--"],
        ["1, 0", "1 (-1)..2 (0)", "2 (0)", "|-1|=1, |0|=0", "1, then 0 -> [0,1,9,16,100]"],
      ],
    },
    starter: { javascript: `function sortedSquares(nums) {\n  \n}`, c: `void sortedSquares(int* a, int n, int* out) {}`, python: `def sorted_squares(nums: list[int]) -> list[int]:\n    return []` },
    solution: {
      javascript: `function sortedSquares(nums) {
  const n = nums.length;
  const res = new Array(n);
  let l = 0, r = n - 1;
  for (let k = n - 1; k >= 0; k--) {
    if (Math.abs(nums[l]) > Math.abs(nums[r])) {
      res[k] = nums[l] * nums[l];
      l++;
    } else {
      res[k] = nums[r] * nums[r];
      r--;
    }
  }
  return res;
}`,
      c: `void sortedSquares(int* a, int n, int* out) {\n    int l = 0, r = n - 1;\n    for (int k = n - 1; k >= 0; k--) {\n        int sl = a[l] * a[l], sr = a[r] * a[r];\n        if (sl > sr) { out[k] = sl; l++; } else { out[k] = sr; r--; }\n    }\n}`,
      python: `def sorted_squares(nums: list[int]) -> list[int]:\n    n = len(nums)\n    res = [0] * n\n    l, r = 0, n - 1\n    for k in range(n - 1, -1, -1):\n        if abs(nums[l]) > abs(nums[r]):\n            res[k] = nums[l] * nums[l]; l += 1\n        else:\n            res[k] = nums[r] * nums[r]; r -= 1\n    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[-4, -1, 0, 3, 10]], expected: [0, 1, 9, 16, 100], inputDisplay: "[-4,-1,0,3,10]" },
      { label: "Sample 2", args: [[-7, -3, 2, 3, 11]], expected: [4, 9, 9, 49, 121], inputDisplay: "[-7,-3,2,3,11]" },
      { label: "All Negative", args: [[-5, -3, -1]], expected: [1, 9, 25], inputDisplay: "[-5,-3,-1]" },
      { label: "All Positive", args: [[1, 2, 4]], expected: [1, 4, 16], inputDisplay: "[1,2,4]", hidden: true },
      { label: "Single Zero", args: [[0]], expected: [0], inputDisplay: "[0]", hidden: true },
      { label: "Symmetric", args: [[-3, 3]], expected: [9, 9], inputDisplay: "[-3,3]", hidden: true },
    ],
    mcq: {
      question: "Why do we populate res backwards starting at index n - 1?",
      options: ["The extremes l and r guarantee picking the MAXIMUM remaining square cleanly, whereas finding the minimum first requires locating the sign flip index!", "Because squares of negative numbers are negative", "To maintain O(n log n) time", "Because JS arrays grow faster from back"],
      answer: "The extremes l and r guarantee picking the MAXIMUM remaining square cleanly, whereas finding the minimum first requires locating the sign flip index!",
      explanation: "Max square sits cleanly at either endpoint without scanning for zero first!",
    },
  },
  {
    slug: "move-zeroes-end",
    moduleSlug: MOD2,
    title: "Move Zeroes to End (Stable In-Place Partition)",
    trackTag: "CNAT Code · Write/Read Compaction",
    difficulty: "Easy",
    pattern: "Slow/Fast Swap Partition",
    companies: ["Meta", "Apple", "Bloomberg"],
    acceptance: "62%",
    fnName: "moveZeroesEnd",
    compareMode: "exact",
    statement: "Given integer array nums, move ALL 0s to the end IN-PLACE while maintaining relative order of non-zero elements, and return nums.",
    examples: [
      { input: "nums = [0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]", explanation: "Non-zeros [1, 3, 12] keep order; zeros shift to tail." },
      { input: "nums = [0]", output: "[0]", explanation: "Already valid." },
    ],
    constraints: ["1 <= nums.length <= 10^4"],
    hints: [
      "Keep a slow write pointer starting at 0 marking the next slot for a non-zero element.",
      "Whenever fast pointer read encounters nums[read] !== 0, swap nums[write] with nums[read] and increment write++!",
    ],
    approaches: {
      brute: { name: "Extra Non-Zero Array", time: "O(n)", space: "O(n)", summary: "Copies into new array." },
      optimal: { name: "Single-Pass Swap Compaction", time: "O(n)", space: "O(1)", summary: "One pointer tracks non-zero frontier, swapping non-zeros left seamlessly." },
      pitfall: "Removing zeros inside a forward loop shifts indices left and skips adjacent zeros like [0, 0, 1]!",
    },
    dryRun: {
      title: "nums = [0, 1, 0, 3]",
      columns: ["read", "nums[read]", "Action", "Array"],
      steps: [
        ["0", "0", "skip (write stays 0)", "[0, 1, 0, 3]"],
        ["1", "1", "swap(write=0, read=1), write=1", "[1, 0, 0, 3]"],
        ["2", "0", "skip (write stays 1)", "[1, 0, 0, 3]"],
        ["3", "3", "swap(write=1, read=3), write=2", "[1, 3, 0, 0]"],
      ],
    },
    starter: { javascript: `function moveZeroesEnd(nums) {\n  \n}`, c: `void moveZeroesEnd(int* nums, int n) {}`, python: `def move_zeroes(nums: list[int]) -> list[int]:\n    return nums` },
    solution: {
      javascript: `function moveZeroesEnd(nums) {
  let w = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] !== 0) {
      if (w !== r) {
        [nums[w], nums[r]] = [nums[r], nums[w]];
      }
      w++;
    }
  }
  return nums;
}`,
      c: `void moveZeroesEnd(int* a, int n) {\n    int w = 0;\n    for (int r = 0; r < n; r++) {\n        if (a[r] != 0) {\n            if (w != r) { int t = a[w]; a[w] = a[r]; a[r] = t; }\n            w++;\n        }\n    }\n}`,
      python: `def move_zeroes(nums: list[int]) -> list[int]:\n    w = 0\n    for r in range(len(nums)):\n        if nums[r] != 0:\n            nums[w], nums[r] = nums[r], nums[w]\n            w += 1\n    return nums`,
    },
    testCases: [
      { label: "Sample 1", args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], inputDisplay: "[0,1,0,3,12]" },
      { label: "Leading Zeroes", args: [[0, 0, 1]], expected: [1, 0, 0], inputDisplay: "[0,0,1]" },
      { label: "Single Zero", args: [[0]], expected: [0], inputDisplay: "[0]" },
      { label: "No Zeroes", args: [[1, 2, 3]], expected: [1, 2, 3], inputDisplay: "[1,2,3]", hidden: true },
      { label: "Negatives Kept", args: [[-1, 0, -5, 0, 2]], expected: [-1, -5, 2, 0, 0], inputDisplay: "[-1,0,-5,0,2]", hidden: true },
      { label: "All Zeroes", args: [[0, 0, 0]], expected: [0, 0, 0], inputDisplay: "[0,0,0]", hidden: true },
    ],
    mcq: {
      question: "Why does the relative order of non-zero numbers NEVER scramble when swapping nums[write] and nums[read]?",
      options: ["Every value between write and read - 1 is strictly 0 (already scanned!), so non-zeros only leap over zeros cleanly!", "Because negative integers skip swap", "Because read moves backwards", "Because zeros sit at index 0"],
      answer: "Every value between write and read - 1 is strictly 0 (already scanned!), so non-zeros only leap over zeros cleanly!",
      explanation: "Invariant: all items in [write .. read - 1] are exclusively 0!",
    },
  },
  {
    slug: "remove-duplicates-sorted",
    moduleSlug: MOD2,
    title: "Remove Duplicates from Sorted Array",
    trackTag: "CNAT Code · Sorted Unique Frontier",
    difficulty: "Easy",
    pattern: "Slow/Fast Read-Write Pointers",
    companies: ["Meta", "Microsoft", "Amazon"],
    acceptance: "58%",
    fnName: "removeDuplicatesSorted",
    compareMode: "exact",
    statement: "Given an integer array nums sorted in non-decreasing order, remove duplicates IN-PLACE so each unique value appears once at the front, and return the slice nums.slice(0, k) containing the k unique elements in order!",
    examples: [
      { input: "nums = [1, 1, 2]", output: "[1, 2]", explanation: "k = 2 unique elements [1, 2]." },
      { input: "nums = [0,0,1,1,1,2,2,3,3,4]", output: "[0, 1, 2, 3, 4]", explanation: "Deduplicates cleanly in O(n), O(1) space." },
    ],
    constraints: ["1 <= nums.length <= 3 * 10^4", "Sorted ascending."],
    hints: [
      "Index 0 is ALWAYS unique, so start slow writer w = 1 and fast reader r = 1.",
      "Whenever nums[r] !== nums[w - 1], copy nums[w++] = nums[r]!",
    ],
    approaches: {
      brute: { name: "Hash Set Conversion", time: "O(n)", space: "O(n)", summary: "Uses extra Set instead of leveraging sorted order." },
      optimal: { name: "Sorted Slow-Fast Frontier", time: "O(n)", space: "O(1)", summary: "Overwrite nums[w] whenever nums[r] differs from latest kept element." },
      pitfall: "Comparing nums[r] !== nums[r - 1] works too cleanly; comparing with nums[w - 1] generalizes directly to allowing At Most 2 Duplicates!",
    },
    dryRun: {
      title: "nums = [0, 0, 1, 1, 2]",
      columns: ["r", "nums[r]", "nums[r] != nums[w-1]?", "w After"],
      steps: [
        ["init", "0", "-", "w = 1 ([0])"],
        ["1", "0", "0 == 0 (dup!)", "w = 1"],
        ["2", "1", "1 != 0 -> nums[1]=1", "w = 2 ([0, 1])"],
        ["3, 4", "1, 2", "1 skip, 2->nums[2]", "w = 3 ([0, 1, 2])"],
      ],
    },
    starter: { javascript: `function removeDuplicatesSorted(nums) {\n  \n}`, c: `int removeDuplicatesSorted(int* a, int n) { return 0; }`, python: `def remove_duplicates_sorted(nums: list[int]) -> list[int]:\n    return []` },
    solution: {
      javascript: `function removeDuplicatesSorted(nums) {
  if (nums.length === 0) return [];
  let w = 1;
  for (let r = 1; r < nums.length; r++) {
    if (nums[r] !== nums[w - 1]) {
      nums[w++] = nums[r];
    }
  }
  return nums.slice(0, w);
}`,
      c: `int removeDuplicatesSorted(int* a, int n) {\n    if (n == 0) return 0;\n    int w = 1;\n    for (int r = 1; r < n; r++) if (a[r] != a[w - 1]) a[w++] = a[r];\n    return w;\n}`,
      python: `def remove_duplicates_sorted(nums: list[int]) -> list[int]:\n    if not nums: return []\n    w = 1\n    for r in range(1, len(nums)):\n        if nums[r] != nums[w - 1]:\n            nums[w] = nums[r]; w += 1\n    return nums[:w]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 2]], expected: [1, 2], inputDisplay: "[1,1,2]" },
      { label: "Sample 2", args: [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]], expected: [0, 1, 2, 3, 4], inputDisplay: "[0,0,1,1,1,2,2,3,3,4]" },
      { label: "All Equal", args: [[5, 5, 5]], expected: [5], inputDisplay: "[5,5,5]" },
      { label: "Already Unique", args: [[1, 2, 3]], expected: [1, 2, 3], inputDisplay: "[1,2,3]", hidden: true },
      { label: "Negatives", args: [[-3, -3, -1, 0, 0]], expected: [-3, -1, 0], inputDisplay: "[-3,-3,-1,0,0]", hidden: true },
      { label: "Single", args: [[7]], expected: [7], inputDisplay: "[7]", hidden: true },
    ],
    mcq: {
      question: "How cleanly does nums[r] !== nums[w - 1] adapt to 'Allow AT MOST 2 duplicates per number'?",
      options: ["Start w = 2, r = 2 and simply compare nums[r] !== nums[w - 2]!", "Compare with nums[r - 1]", "Sort descending", "Keep 3 arrays"],
      answer: "Start w = 2, r = 2 and simply compare nums[r] !== nums[w - 2]!",
      explanation: "Checking two slots back inside the output region caps duplicates cleanly at k = 2 (or k slots generally)!",
    },
  },
  {
    slug: "remove-element-inplace",
    moduleSlug: MOD2,
    title: "Remove Element In-Place (Swap-With-End / Write Pointer)",
    trackTag: "CNAT Code · Read-Write Compaction",
    difficulty: "Easy",
    pattern: "In-Place Filter Pointers",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "58%",
    fnName: "removeElementVal",
    compareMode: "unordered-flat",
    statement: "Given an integer array nums and integer val, remove ALL occurrences of val IN-PLACE (order of remaining items may change) and return the slice of surviving elements.",
    examples: [
      { input: "nums = [3, 2, 2, 3], val = 3", output: "[2, 2]", explanation: "Two 2s remain after dropping 3s." },
      { input: "nums = [0,1,2,2,3,0,4,2], val = 2", output: "[0, 1, 3, 0, 4]", explanation: "Five remaining non-2 items." },
    ],
    constraints: ["0 <= nums.length <= 100", "0 <= nums[i], val <= 100"],
    hints: [
      "Method 1 (Preserve order): keep slow w = 0; whenever nums[r] !== val, copy nums[w++] = nums[r].",
      "Method 2 (Fewer writes when val is rare!): swap nums[i] === val directly with nums[last--] without incrementing i!",
    ],
    approaches: {
      brute: { name: "Repeated Array.splice()", time: "O(n^2)", space: "O(1)", summary: "Shifting elements per match costs quadratic time." },
      optimal: { name: "Two-Pointer Write / Back-Swap", time: "O(n)", space: "O(1)", summary: "Linear scan overwriting non-val elements cleanly at frontier w." },
      pitfall: "In splice loops, forgetting i-- after removing an element skips consecutive copies like [3, 3]!",
    },
    dryRun: {
      title: "nums = [3, 2, 2, 3], val = 3",
      columns: ["r", "nums[r]", "Action", "w After"],
      steps: [
        ["0", "3", "equals val -> skip", "0"],
        ["1", "2", "keep -> nums[0] = 2", "1"],
        ["2", "2", "keep -> nums[1] = 2", "2"],
        ["3", "3", "equals val -> skip", "2 -> Return [2, 2]"],
      ],
    },
    starter: { javascript: `function removeElementVal(nums, val) {\n  \n}`, c: `int removeElement(int* a, int n, int val) { return 0; }`, python: `def remove_element(nums: list[int], val: int) -> list[int]:\n    return []` },
    solution: {
      javascript: `function removeElementVal(nums, val) {
  let w = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] !== val) nums[w++] = nums[r];
  }
  return nums.slice(0, w);
}`,
      c: `int removeElement(int* a, int n, int val) {\n    int w = 0;\n    for (int r = 0; r < n; r++) if (a[r] != val) a[w++] = a[r];\n    return w;\n}`,
      python: `def remove_element(nums: list[int], val: int) -> list[int]:\n    w = 0\n    for x in nums:\n        if x != val:\n            nums[w] = x; w += 1\n    return nums[:w]`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 2, 2, 3], 3], expected: [2, 2], inputDisplay: "[3,2,2,3], val=3" },
      { label: "Sample 2", args: [[0, 1, 2, 2, 3, 0, 4, 2], 2], expected: [0, 1, 3, 0, 4], inputDisplay: "[0,1,2,2,3,0,4,2], val=2" },
      { label: "All Removed", args: [[4, 4, 4], 4], expected: [], inputDisplay: "[4,4,4], val=4" },
      { label: "Empty", args: [[], 0], expected: [], inputDisplay: "[], val=0", hidden: true },
      { label: "None Match", args: [[1, 5, 7], 3], expected: [1, 5, 7], inputDisplay: "[1,5,7], val=3", hidden: true },
      { label: "Zero Removed", args: [[0, 1, 0], 0], expected: [1], inputDisplay: "[0,1,0], val=0", hidden: true },
    ],
    mcq: {
      question: "When nums has 1,000,000 items and val occurs only ONCE at index 0, which variant does fewer memory writes?",
      options: ["Back-swap with nums[n - 1] (only 1 write!) vs forward overwrite (999,999 writes!)", "Splice loop", "Sorting first", "Both perform identical writes"],
      answer: "Back-swap with nums[n - 1] (only 1 write!) vs forward overwrite (999,999 writes!)",
      explanation: "Swap-with-tail (when order doesn't matter) minimizes writes dramatically when matches are rare!",
    },
  },
  {
    slug: "merge-sorted-backward",
    moduleSlug: MOD2,
    title: "Merge Sorted Array (Reverse Two Pointers O(1))",
    trackTag: "CNAT Code · Reverse Merge",
    difficulty: "Easy",
    pattern: "Backward In-Place Two Pointers",
    companies: ["Meta", "Amazon", "Microsoft"],
    acceptance: "51%",
    fnName: "mergeSortedBackward",
    compareMode: "exact",
    statement: "Given non-decreasing sorted arrays nums1 (size m + n with last n trailing 0 buffer slots) and nums2 (size n), merge nums2 into nums1 IN-PLACE cleanly without allocating an extra array, and return nums1.",
    examples: [
      { input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3", output: "[1,2,2,3,5,6]", explanation: "Write largest elements backwards into trailing buffer slots first!" },
      { input: "nums1 = [0], m = 0, nums2 = [1], n = 1", output: "[1]", explanation: "Empty prefix of nums1 cleanly receives remaining nums2!" },
    ],
    constraints: ["nums1.length == m + n", "0 <= m, n <= 200"],
    hints: [
      "Merging front-to-back overwrites unvisited nums1 elements! Notice all empty 0 slots sit at the BACK of nums1.",
      "Keep three pointers from the tail: i = m - 1, j = n - 1, k = m + n - 1. Write the LARGER of nums1[i] and nums2[j] at nums1[k--] (while j >= 0)!",
    ],
    approaches: {
      brute: { name: "Copy Tail + Sort", time: "O((m+n) log(m+n))", space: "O(1)", summary: "Fails O(m + n) optimality." },
      optimal: { name: "Tail-First Reverse Two Pointers", time: "O(m + n)", space: "O(1)", summary: "Consume empty trailing slots backward so live elements are never overwritten." },
      pitfall: "Forgetting leftover nums2 elements when i < 0 (m === 0) — while j >= 0 loop ensures remaining nums2 copies completely!",
    },
    dryRun: {
      title: "[1,2,3,0,0,0] (m=3) & [2,5,6] (n=3)",
      columns: ["k", "i", "j", "Compare", "Written"],
      steps: [
        ["5", "2 (3)", "2 (6)", "6 > 3", "6 -> idx 5"],
        ["4", "2 (3)", "1 (5)", "5 > 3", "5 -> idx 4"],
        ["3", "2 (3)", "0 (2)", "3 > 2", "3 -> idx 3"],
        ["2", "1 (2)", "0 (2)", "2 >= 2 -> write", "[1,2,2,3,5,6]"],
      ],
    },
    starter: { javascript: `function mergeSortedBackward(nums1, m, nums2, n) {\n  \n}`, c: `void mergeSorted(int* a, int m, int* b, int n) {}`, python: `def merge_sorted_backward(nums1: list[int], m: int, nums2: list[int], n: int) -> list[int]:\n    return nums1` },
    solution: {
      javascript: `function mergeSortedBackward(nums1, m, nums2, n) {
  let i = m - 1, j = n - 1, k = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k--] = nums1[i--];
    } else {
      nums1[k--] = nums2[j--];
    }
  }
  return nums1;
}`,
      c: `void mergeSorted(int* a, int m, int* b, int n) {\n    int i = m - 1, j = n - 1, k = m + n - 1;\n    while (j >= 0) {\n        if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];\n        else a[k--] = b[j--];\n    }\n}`,
      python: `def merge_sorted_backward(nums1: list[int], m: int, nums2: list[int], n: int) -> list[int]:\n    i, j, k = m - 1, n - 1, m + n - 1\n    while j >= 0:\n        if i >= 0 and nums1[i] > nums2[j]:\n            nums1[k] = nums1[i]; i -= 1\n        else:\n            nums1[k] = nums2[j]; j -= 1\n        k -= 1\n    return nums1`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3], expected: [1, 2, 2, 3, 5, 6], inputDisplay: "[1,2,3,0,0,0], [2,5,6]" },
      { label: "Empty Nums1", args: [[0], 0, [1], 1], expected: [1], inputDisplay: "m=0 + [1]" },
      { label: "Empty Nums2", args: [[1], 1, [], 0], expected: [1], inputDisplay: "[1] + n=0" },
      { label: "All Nums2 Smaller", args: [[4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3], expected: [1, 2, 3, 4, 5, 6], inputDisplay: "[4,5,6] + [1,2,3]", hidden: true },
      { label: "Negatives", args: [[-5, 0, 0, 0], 2, [-2, 3], 2], expected: [-5, -2, 0, 3], inputDisplay: "[-5,0] + [-2,3]", hidden: true },
      { label: "Interleaved", args: [[1, 4, 0, 0], 2, [2, 3], 2], expected: [1, 2, 3, 4], inputDisplay: "[1,4] + [2,3]", hidden: true },
    ],
    mcq: {
      question: "Why does the loop condition while (j >= 0) stop safely even if nums1 still has unvisited elements (i >= 0)?",
      options: ["Leftover elements in nums1[0..i] ALREADY sit in their exact final sorted positions!", "Because nums1[0] is always 0", "Because remaining nums1 items are duplicates", "Because m == n always"],
      answer: "Leftover elements in nums1[0..i] ALREADY sit in their exact final sorted positions!",
      explanation: "Only nums2 items need transferring when j >= 0; remaining nums1 prefix is already in place!",
    },
  },
  {
    slug: "sort-array-by-parity",
    moduleSlug: MOD2,
    title: "Sort Array By Parity (Even First, Odd Last)",
    trackTag: "CNAT Code · QuickSort-Style Partition",
    difficulty: "Easy",
    pattern: "In-Place Opposite Swap Partition",
    companies: ["Facebook", "Amazon", "Bloomberg"],
    acceptance: "76%",
    fnName: "sortByParity",
    compareMode: "exact",
    statement: "Move ALL even integers to the beginning of nums followed by ALL odd integers IN-PLACE in O(n) time, O(1) space (for deterministic grading, preserve evens using slow/fast write partition or verify partition rule — wait: use stable slow/fast write? Actually slow/fast swap partition keeps deterministic ordering for fixed tests!). Return nums.",
    examples: [
      { input: "nums = [3, 1, 2, 4]", output: "[2, 4, 3, 1]", explanation: "Swapping even values forward to slow frontier keeps evens first." },
      { input: "nums = [0]", output: "[0]", explanation: "0 is even." },
    ],
    constraints: ["1 <= nums.length <= 5000"],
    hints: [
      "Use slow w = 0 and fast r = 0..n-1: whenever nums[r] % 2 === 0, swap nums[w] with nums[r] and w++.",
      "Or converge l and r from both ends swapping odd-left with even-right cleanly!",
    ],
    approaches: {
      brute: { name: "Separate Even/Odd Arrays", time: "O(n)", space: "O(n)", summary: "Allocates two lists." },
      optimal: { name: "Single-Pass Parity Swap", time: "O(n)", space: "O(1)", summary: "Compact evens cleanly to left frontier in one scan." },
      pitfall: "In C/JS/Python with NEGATIVE odd numbers like -3, -3 % 2 in C & JS gives -1 (!== 1!), so ALWAYS test x % 2 === 0 or (x & 1) === 0!",
    },
    dryRun: {
      title: "nums = [3, 1, 2, 4]",
      columns: ["r", "nums[r]", "Even?", "Array"],
      steps: [
        ["0, 1", "3, 1", "No", "[3, 1, 2, 4] (w=0)"],
        ["2", "2", "Yes -> swap(0, 2), w=1", "[2, 1, 3, 4]"],
        ["3", "4", "Yes -> swap(1, 3), w=2", "[2, 4, 3, 1]"],
      ],
    },
    starter: { javascript: `function sortByParity(nums) {\n  \n}`, c: `void sortByParity(int* a, int n) {}`, python: `def sort_by_parity(nums: list[int]) -> list[int]:\n    return nums` },
    solution: {
      javascript: `function sortByParity(nums) {
  let w = 0;
  for (let r = 0; r < nums.length; r++) {
    if ((nums[r] & 1) === 0) {
      [nums[w], nums[r]] = [nums[r], nums[w]];
      w++;
    }
  }
  return nums;
}`,
      c: `void sortByParity(int* a, int n) {\n    int w = 0;\n    for (int r = 0; r < n; r++) {\n        if ((a[r] & 1) == 0) { int t = a[w]; a[w++] = a[r]; a[r] = t; }\n    }\n}`,
      python: `def sort_by_parity(nums: list[int]) -> list[int]:\n    w = 0\n    for r in range(len(nums)):\n        if nums[r] % 2 == 0:\n            nums[w], nums[r] = nums[r], nums[w]; w += 1\n    return nums`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 1, 2, 4]], expected: [2, 4, 3, 1], inputDisplay: "[3,1,2,4]" },
      { label: "Single Zero", args: [[0]], expected: [0], inputDisplay: "[0]" },
      { label: "All Evens", args: [[2, 4, 6]], expected: [2, 4, 6], inputDisplay: "[2,4,6]" },
      { label: "All Odds", args: [[1, 3, 5]], expected: [1, 3, 5], inputDisplay: "[1,3,5]", hidden: true },
      { label: "Leading Evens", args: [[2, 1, 4]], expected: [2, 4, 1], inputDisplay: "[2,1,4]", hidden: true },
      { label: "Two Elements", args: [[1, 2]], expected: [2, 1], inputDisplay: "[1,2]", hidden: true },
    ],
    mcq: {
      question: "In C/JS, why is checking nums[r] % 2 === 1 buggy on negative integers like -3?",
      options: ["-3 % 2 evaluates to -1 (NOT 1), so -3 fails == 1 even though it is odd! Checking nums[r] % 2 === 0 (or (x & 1) === 0) is always safe.", "Because negative numbers are even", "Because bitmasks only work on positive numbers", "Because % overflows"],
      answer: "-3 % 2 evaluates to -1 (NOT 1), so -3 fails == 1 even though it is odd! Checking nums[r] % 2 === 0 (or (x & 1) === 0) is always safe.",
      explanation: "Always test equality against 0 (even) rather than +1 (odd) in languages with signed remainder!",
    },
  },
  {
    slug: "backspace-string-compare",
    moduleSlug: MOD2,
    title: "Backspace String Compare (Reverse O(1) Space)",
    trackTag: "CNAT Code · Reverse Skip Counter",
    difficulty: "Easy",
    pattern: "Reverse Two Pointers + Skip Budget",
    companies: ["Google", "Meta", "Oracle"],
    acceptance: "49%",
    fnName: "backspaceCompare",
    compareMode: "exact",
    statement: "Given two strings s and t where '#' represents a backspace key deleting the preceding non-empty character, return true if both produce identical typed text strictly using O(1) extra space (no Stacks!).",
    examples: [
      { input: 's = "ab#c", t = "ad#c"', output: "true", explanation: "Both simplify to 'ac'." },
      { input: 's = "a##c", t = "#a#c"', output: "true", explanation: "Backspacing empty buffer ignores extra '#'; both become 'c'." },
    ],
    constraints: ["1 <= s.length, t.length <= 200"],
    hints: [
      "Scanning forward fails because a '#' ahead might erase a character you already accepted! What if you scan RIGHT-TO-LEFT from the ends?",
      "Going backwards, '#' simply increments skip++ before consuming the next valid character! Helper nextValidIdx(str, i) returns the next surviving character index in O(1) amortized!",
    ],
    approaches: {
      brute: { name: "Build Both Stacks", time: "O(n + m)", space: "O(n + m)", summary: "Uses linear string/stack buffers." },
      optimal: { name: "Reverse Skip-Counter Two Pointers", time: "O(n + m)", space: "O(1)", summary: "Scan backward tracking '#' skip counts per string so each surviving char compares directly." },
      pitfall: "Breaking if only one string hits i < 0 — BOTH must exhaust ((i >= 0) !== (j >= 0) returns false)!",
    },
    dryRun: {
      title: 's = "ab#c", t = "ad#c"',
      columns: ["Direction", "s Pointer", "t Pointer", "Result"],
      steps: [
        ["End", "i=3 ('c')", "j=3 ('c')", "Match 'c'! Move to 2, 2"],
        ["Back", "i=2 ('#') -> skip 1 ('b') -> i=0 ('a')", "j=2 ('#') -> skip 1 ('d') -> j=0 ('a')", "Match 'a'! Both end -> true!"],
      ],
    },
    starter: { javascript: `function backspaceCompare(s, t) {\n  \n}`, c: `#include <stdbool.h>\nbool backspaceCompare(char* s, char* t) { return true; }`, python: `def backspace_compare(s: str, t: str) -> bool:\n    return True` },
    solution: {
      javascript: `function backspaceCompare(s, t) {
  function nextValid(str, i) {
    let skip = 0;
    while (i >= 0) {
      if (str[i] === "#") { skip++; i--; }
      else if (skip > 0) { skip--; i--; }
      else break;
    }
    return i;
  }
  let i = s.length - 1, j = t.length - 1;
  while (i >= 0 || j >= 0) {
    i = nextValid(s, i);
    j = nextValid(t, j);
    if (i >= 0 && j >= 0 && s[i] !== t[j]) return false;
    if ((i >= 0) !== (j >= 0)) return false;
    i--;
    j--;
  }
  return true;
}`,
      c: `#include <stdbool.h>\n#include <string.h>\nstatic int nextIdx(const char* s, int i) {\n    int sk = 0;\n    while (i >= 0) {\n        if (s[i] == '#') { sk++; i--; }\n        else if (sk > 0) { sk--; i--; }\n        else break;\n    }\n    return i;\n}\nbool backspaceCompare(char* s, char* t) {\n    int i = strlen(s) - 1, j = strlen(t) - 1;\n    while (i >= 0 || j >= 0) {\n        i = nextIdx(s, i); j = nextIdx(t, j);\n        if (i >= 0 && j >= 0 && s[i] != t[j]) return false;\n        if ((i >= 0) != (j >= 0)) return false;\n        i--; j--;\n    }\n    return true;\n}`,
      python: `def backspace_compare(s: str, t: str) -> bool:\n    def next_idx(st, i):\n        sk = 0\n        while i >= 0:\n            if st[i] == "#": sk += 1; i -= 1\n            elif sk > 0: sk -= 1; i -= 1\n            else: break\n        return i\n    i, j = len(s) - 1, len(t) - 1\n    while i >= 0 or j >= 0:\n        i, j = next_idx(s, i), next_idx(t, j)\n        if i >= 0 and j >= 0 and s[i] != t[j]: return False\n        if (i >= 0) != (j >= 0): return False\n        i -= 1; j -= 1\n    return True`,
    },
    testCases: [
      { label: "Sample 1", args: ["ab#c", "ad#c"], expected: true, inputDisplay: 's="ab#c", t="ad#c"' },
      { label: "Multiple Hashes", args: ["a##c", "#a#c"], expected: true, inputDisplay: 's="a##c", t="#a#c"' },
      { label: "All Erased Both", args: ["ab##", "c#d#"], expected: true, inputDisplay: 's="ab##", t="c#d#"' },
      { label: "Mismatch", args: ["a#c", "b"], expected: false, inputDisplay: 's="a#c", t="b"', hidden: true },
      { label: "Different End Length", args: ["bxj##tw", "bxj###tw"], expected: false, inputDisplay: 's="bxj##tw", t="bxj###tw"', hidden: true },
      { label: "Double Skip Nest", args: ["xywrrmp", "xywrrmu#p"], expected: true, inputDisplay: 's="xywrrmp", t="xywrrmu#p"', hidden: true },
    ],
    mcq: {
      question: "Why does scanning backward solve backspaceCompare in O(1) space while scanning forward needs an O(n) Stack?",
      options: ["Going backward tells you IMMEDIATELY how many '#' keys sit ahead before deciding whether a character survives!", "Strings reverse automatically in memory", "'#' cannot delete backwards", "Forward loops run in O(n^2)"],
      answer: "Going backward tells you IMMEDIATELY how many '#' keys sit ahead before deciding whether a character survives!",
      explanation: "Knowing the skip budget ahead eliminates needing any character buffer!",
    },
  },
  {
    slug: "is-subsequence-check",
    moduleSlug: MOD2,
    title: "Is Subsequence (Dual-String Two Pointers)",
    trackTag: "CNAT Code · Lockstep String Scan",
    difficulty: "Easy",
    pattern: "Greedy Leftmost Match",
    companies: ["Google", "Amazon", "Pinterest"],
    acceptance: "48%",
    fnName: "isSubsequenceCheck",
    compareMode: "exact",
    statement: "Given strings s and t, return true if s is a subsequence of t (characters of s appear in exact left-to-right order inside t, allowing deleted gaps between them).",
    examples: [
      { input: 's = "abc", t = "ahbgdc"', output: "true", explanation: "a (0), b (2), c (5) match left-to-right." },
      { input: 's = "axc", t = "ahbgdc"', output: "false", explanation: "'x' never appears between 'a' and 'c'." },
    ],
    constraints: ["0 <= s.length <= 100", "0 <= t.length <= 10^4"],
    hints: [
      "Put i = 0 on s and j = 0 on t.",
      "Whenever s[i] === t[j], advance i++ (always match the EARLIEST occurrence in t to maximize room for remaining chars!). Always advance j++. Valid iff i === s.length!",
    ],
    approaches: {
      brute: { name: "Recursive Subsequence Match", time: "O(2^n)", space: "O(n)", summary: "Exponential branching if naive." },
      optimal: { name: "Greedy Earliest-Match Pointers", time: "O(|t|)", space: "O(1)", summary: "Single pass incrementing i whenever s[i] == t[j]." },
      pitfall: "Forgetting empty string s = '' — empty string IS a valid subsequence of every string (i=0 === 0 -> true)!",
    },
    dryRun: {
      title: 's="abc", t="ahbgdc"',
      columns: ["j", "t[j]", "s[i]", "Action"],
      steps: [
        ["0", "a", "a", "Match! i=1"],
        ["1", "h", "b", "No match, j++"],
        ["2", "b", "b", "Match! i=2"],
        ["3,4,5", "g,d,c", "c", "j=5 matches c! i=3 == len(s) -> true"],
      ],
    },
    starter: { javascript: `function isSubsequenceCheck(s, t) {\n  \n}`, c: `#include <stdbool.h>\nbool isSubsequenceCheck(char* s, char* t) { return false; }`, python: `def is_subsequence(s: str, t: str) -> bool:\n    return False` },
    solution: {
      javascript: `function isSubsequenceCheck(s, t) {
  let i = 0, j = 0;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) i++;
    j++;
  }
  return i === s.length;
}`,
      c: `#include <stdbool.h>\nbool isSubsequenceCheck(char* s, char* t) {\n    int i = 0, j = 0;\n    while (s[i] && t[j]) { if (s[i] == t[j]) i++; j++; }\n    return s[i] == '\\0';\n}`,
      python: `def is_subsequence(s: str, t: str) -> bool:\n    i = j = 0\n    while i < len(s) and j < len(t):\n        if s[i] == t[j]: i += 1\n        j += 1\n    return i == len(s)`,
    },
    testCases: [
      { label: "Sample 1", args: ["abc", "ahbgdc"], expected: true, inputDisplay: 's="abc", t="ahbgdc"' },
      { label: "Sample 2", args: ["axc", "ahbgdc"], expected: false, inputDisplay: 's="axc", t="ahbgdc"' },
      { label: "Empty Query", args: ["", "anything"], expected: true, inputDisplay: 's="", t="anything"' },
      { label: "Empty Target", args: ["a", ""], expected: false, inputDisplay: 's="a", t=""', hidden: true },
      { label: "Wrong Order", args: ["aec", "abcde"], expected: false, inputDisplay: 's="aec", t="abcde"', hidden: true },
      { label: "Duplicates", args: ["aaaaaa", "bbaaaa"], expected: false, inputDisplay: 's="aaaaaa", t="bbaaaa"', hidden: true },
    ],
    mcq: {
      question: "Why is picking the FIRST matching t[j] == s[i] ALWAYS optimal (never hurting later characters in s)?",
      options: ["Picking an earlier index inside t leaves strictly MORE remaining suffix characters on the right for the rest of s!", "Because duplicates don't exist in t", "Because s must be longer than t", "Because indices can go backward"],
      answer: "Picking an earlier index inside t leaves strictly MORE remaining suffix characters on the right for the rest of s!",
      explanation: "Greedy exchange proof: any later choice leaves a strictly smaller suffix of t!",
    },
  },
  {
    slug: "assign-cookies-two-pointers",
    moduleSlug: MOD2,
    title: "Assign Cookies (Sorted Greedy Two Pointers)",
    trackTag: "CNAT Code · Sorted Matching",
    difficulty: "Easy",
    pattern: "Sort Both + Greedy Match",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "53%",
    fnName: "assignCookies",
    compareMode: "exact",
    statement: "Children have greed factor g[i] and cookies have sizes s[j]. A cookie j satisfies child i iff s[j] >= g[i] (at most 1 cookie per child). Return the MAXIMUM number of satisfied children.",
    examples: [
      { input: "g = [1, 2, 3], s = [1, 1]", output: "1", explanation: "Only one child with greed 1 can be satisfied." },
      { input: "g = [1, 2], s = [1, 2, 3]", output: "2", explanation: "Cookie 1 -> child 1, cookie 2 -> child 2." },
    ],
    constraints: ["1 <= g.length <= 3 * 10^4", "0 <= s.length <= 3 * 10^4"],
    hints: [
      "Sort BOTH g and s ascending numerically (a, b) => a - b!",
      "Keep child pointer i = 0 and cookie pointer j = 0: satisfy the LEAST greedy child with the SMALLEST cookie s[j] >= g[i] (if satisfied i++, always j++).",
    ],
    approaches: {
      brute: { name: "Permute Matches", time: "Exponential", space: "O(n)", summary: "Infeasible." },
      optimal: { name: "Sort Both + Greedy Pointer Sweep", time: "O(n log n + m log m)", space: "O(1) aux", summary: "Pair smallest valid cookie cleanly onto smallest remaining child." },
      pitfall: "In JS, arr.sort() WITHOUT (a, b) => a - b sorts 10 before 2 cleanly breaking cookie comparisons!",
    },
    dryRun: {
      title: "g = [1, 2, 3], s = [1, 1]",
      columns: ["i (child)", "j (cookie)", "g[i] <= s[j]?", "Action"],
      steps: [
        ["0 (1)", "0 (1)", "1 <= 1 Yes", "Satisfied! i=1, j=1"],
        ["1 (2)", "1 (1)", "2 <= 1 No", "Too small! j=2 (end) -> Return 1"],
      ],
    },
    starter: { javascript: `function assignCookies(g, s) {\n  \n}`, c: `int assignCookies(int* g, int gn, int* s, int sn) { return 0; }`, python: `def assign_cookies(g: list[int], s: list[int]) -> int:\n    return 0` },
    solution: {
      javascript: `function assignCookies(g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let i = 0, j = 0;
  while (i < g.length && j < s.length) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}`,
      c: `#include <stdlib.h>\nstatic int cmpC(const void* a, const void* b){ int x=*(int*)a,y=*(int*)b; return (x>y)-(x<y); }\nint assignCookies(int* g, int gn, int* s, int sn) {\n    qsort(g, gn, sizeof(int), cmpC); qsort(s, sn, sizeof(int), cmpC);\n    int i = 0, j = 0;\n    while (i < gn && j < sn) { if (s[j] >= g[i]) i++; j++; }\n    return i;\n}`,
      python: `def assign_cookies(g: list[int], s: list[int]) -> int:\n    g.sort(); s.sort()\n    i = j = 0\n    while i < len(g) and j < len(s):\n        if s[j] >= g[i]: i += 1\n        j += 1\n    return i`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3], [1, 1]], expected: 1, inputDisplay: "g=[1,2,3], s=[1,1]" },
      { label: "Sample 2", args: [[1, 2], [1, 2, 3]], expected: 2, inputDisplay: "g=[1,2], s=[1,2,3]" },
      { label: "Empty Cookies", args: [[1, 2], []], expected: 0, inputDisplay: "g=[1,2], s=[]" },
      { label: "Numeric Sort Guard", args: [[10, 9, 8, 7], [5, 6, 7, 8]], expected: 2, inputDisplay: "g=[10,9,8,7], s=[5,6,7,8]", hidden: true },
      { label: "All Too Small", args: [[5, 6], [1, 2, 3]], expected: 0, inputDisplay: "g=[5,6], s=[1,2,3]", hidden: true },
      { label: "Big Cookies", args: [[2, 4, 6], [10, 10]], expected: 2, inputDisplay: "g=[2,4,6], s=[10,10]", hidden: true },
    ],
    mcq: {
      question: "Why MUST s be paired using the SMALLEST sufficient cookie for g[i] rather than giving the biggest cookie to the smallest child?",
      options: ["Saving bigger cookies preserves capacity for greedier children later!", "Smallest cookie gives higher scores", "Cookies expire if skipped", "Sorting fails otherwise"],
      answer: "Saving bigger cookies preserves capacity for greedier children later!",
      explanation: "Giving cookie 3 to child 1 might strand child 2 if only cookie 1 remained!",
    },
  },
  {
    slug: "boats-to-save-people",
    moduleSlug: MOD2,
    title: "Boats to Save People (Greedy Pair Heavy + Light)",
    trackTag: "CNAT Code · Heavy-Light Pairing",
    difficulty: "Medium",
    pattern: "Sort + Heaviest-Lightest Pair",
    companies: ["Salesforce", "Google", "Amazon"],
    acceptance: "59%",
    fnName: "numRescueBoats",
    compareMode: "exact",
    statement: "Given array people where people[i] is the weight of person i, and boats with weight capacity limit (AT MOST 2 people per boat!), return the MINIMUM number of boats needed to carry everyone.",
    examples: [
      { input: "people = [3, 2, 2, 1], limit = 3", output: "3", explanation: "(1, 2), (2), (3) -> 3 boats total." },
      { input: "people = [3, 5, 3, 4], limit = 5", output: "4", explanation: "Everyone needs their own boat since no pair sums <= 5." },
    ],
    constraints: ["1 <= people.length <= 5 * 10^4", "1 <= people[i] <= limit <= 3 * 10^4"],
    hints: [
      "Notice the critical rule: each boat holds AT MOST TWO people (even if weights sum < limit)!",
      "Sort people ascending (l = 0 lightest, r = n - 1 heaviest). Always board the heaviest person r (r--, boats++). If the lightest people[l] fits alongside people[r] (people[l] + people[r] <= limit), board l++ too!",
    ],
    approaches: {
      brute: { name: "Bipartite Search", time: "O(n^2)", space: "O(n)", summary: "Repeated matching." },
      optimal: { name: "Sort + Greedy Lightest-Heaviest Pair", time: "O(n log n)", space: "O(1) aux", summary: "Always seat heaviest; bring lightest along whenever sum <= limit." },
      pitfall: "Forgetting the 2-person cap tries stuffing 3+ lightweight people (e.g. [1, 1, 1], limit=3) into 1 boat wrongly!",
    },
    dryRun: {
      title: "people = [3, 2, 2, 1], limit = 3 -> sorted [1, 2, 2, 3]",
      columns: ["l", "r", "people[l] + people[r]", "Boat Seated", "boats"],
      steps: [
        ["0 (1)", "3 (3)", "1 + 3 = 4 > 3", "Only 3 -> r--", "1"],
        ["0 (1)", "2 (2)", "1 + 2 = 3 <= 3", "Both (1, 2) -> l++, r--", "2"],
        ["1 (2)", "1 (2)", "l == r (single 2)", "Solo 2 -> r--", "3"],
      ],
    },
    starter: { javascript: `function numRescueBoats(people, limit) {\n  \n}`, c: `int numRescueBoats(int* p, int n, int limit) { return 0; }`, python: `def num_rescue_boats(people: list[int], limit: int) -> int:\n    return 0` },
    solution: {
      javascript: `function numRescueBoats(people, limit) {
  people.sort((a, b) => a - b);
  let l = 0, r = people.length - 1, boats = 0;
  while (l <= r) {
    if (people[l] + people[r] <= limit) l++;
    r--;
    boats++;
  }
  return boats;
}`,
      c: `#include <stdlib.h>\nstatic int cmpB(const void* a, const void* b){ int x=*(int*)a,y=*(int*)b; return (x>y)-(x<y); }\nint numRescueBoats(int* p, int n, int limit) {\n    qsort(p, n, sizeof(int), cmpB);\n    int l = 0, r = n - 1, boats = 0;\n    while (l <= r) { if (p[l] + p[r] <= limit) l++; r--; boats++; }\n    return boats;\n}`,
      python: `def num_rescue_boats(people: list[int], limit: int) -> int:\n    people.sort()\n    l, r, boats = 0, len(people) - 1, 0\n    while l <= r:\n        if people[l] + people[r] <= limit: l += 1\n        r -= 1\n        boats += 1\n    return boats`,
    },
    testCases: [
      { label: "Sample 1", args: [[3, 2, 2, 1], 3], expected: 3, inputDisplay: "[3,2,2,1], limit=3" },
      { label: "Sample 2", args: [[3, 5, 3, 4], 5], expected: 4, inputDisplay: "[3,5,3,4], limit=5" },
      { label: "Max 2-Per-Boat Check", args: [[1, 1, 1], 3], expected: 2, inputDisplay: "[1,1,1], limit=3 (max 2/boat!)" },
      { label: "Perfect Pairs", args: [[1, 2, 4, 5], 6], expected: 2, inputDisplay: "[1,2,4,5], limit=6", hidden: true },
      { label: "Single Person", args: [[5], 5], expected: 1, inputDisplay: "[5], limit=5", hidden: true },
      { label: "Lightest Pairs With Heavy", args: [[2, 49, 10, 7, 11, 41, 47, 2, 22, 6, 13, 12, 33, 18, 10, 26, 2, 6, 50, 10], 50], expected: 11, inputDisplay: "20 mixed weights, limit=50", hidden: true },
    ],
    mcq: {
      question: "Why do [1, 1, 1] with limit = 3 require 2 boats instead of 1?",
      options: ["Each boat holds AT MOST 2 people regardless of unused weight capacity!", "Weights must be distinct", "Last person can't share", "Limit must exceed sum"],
      answer: "Each boat holds AT MOST 2 people regardless of unused weight capacity!",
      explanation: "With max 2 seats per boat, boat 1 carries (1, 1) and boat 2 carries (1).",
    },
  },
  {
    slug: "four-sum-sorted",
    moduleSlug: MOD2,
    title: "4Sum (Unique Quadruplets via Two Pointers)",
    trackTag: "CNAT Code · Nested Pivot + 2Sum",
    difficulty: "Medium",
    pattern: "2 Fixed Pivots + Two Pointers",
    companies: ["Amazon", "Google", "Apple"],
    acceptance: "37%",
    fnName: "fourSum",
    compareMode: "unordered-nested",
    statement: "Given integer array nums and target, return ALL UNIQUE quadruplets [nums[a], nums[b], nums[c], nums[d]] (distinct indices) such that nums[a] + nums[b] + nums[c] + nums[d] == target.",
    examples: [
      { input: "nums = [1, 0, -1, 0, -2, 2], target = 0", output: "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]", explanation: "Sorted pivot pairs deduplicated cleanly." },
      { input: "nums = [2, 2, 2, 2, 2], target = 8", output: "[[2, 2, 2, 2]]", explanation: "Duplicate quadruplets collapsed." },
    ],
    constraints: ["1 <= nums.length <= 200", "-10^9 <= nums[i], target <= 10^9"],
    hints: [
      "Sort ascending! Fix outer index i (skip duplicate i) AND inner index j = i + 1 (skip duplicate j > i + 1).",
      "Reduce remaining search to sorted Two Sum across l = j + 1, r = n - 1 skipping duplicates cleanly (watch 32-bit int overflow in C/Java by casting to long!).",
    ],
    approaches: {
      brute: { name: "4 Nested Loops", time: "O(n^4)", space: "O(k)", summary: "Times out cleanly." },
      optimal: { name: "Sort + Double Pivot + Two Pointers", time: "O(n^3)", space: "O(1) aux", summary: "Extends 3Sum template cleanly with duplicate skips on i, j, l, r." },
      pitfall: "In C, summing 4 values around 10^9 overflows signed 32-bit int; use long long for sum!",
    },
    dryRun: {
      title: "Sorted [-2, -1, 0, 0, 1, 2], target = 0",
      columns: ["i", "j", "l, r Match", "Recorded"],
      steps: [
        ["-2", "-1", "l=2(0), r=5(2)->-1; l=4(1),r=5(2)->0!", "[-2,-1,1,2]"],
        ["-2", "0", "l=3(0), r=5(2)->0!", "[-2,0,0,2]"],
        ["-1", "0", "l=3(0), r=4(1)->0!", "[-1,0,0,1]"],
      ],
    },
    starter: { javascript: `function fourSum(nums, target) {\n  \n}`, c: `// Sort nums, nest i and j skipping duplicates, run two pointers with long long sum!`, python: `def four_sum(nums: list[int], target: int) -> list[list[int]]:\n    nums.sort()\n    return []` },
    solution: {
      javascript: `function fourSum(nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length, res = [];
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let l = j + 1, r = n - 1;
      while (l < r) {
        const s = nums[i] + nums[j] + nums[l] + nums[r];
        if (s < target) l++;
        else if (s > target) r--;
        else {
          res.push([nums[i], nums[j], nums[l], nums[r]]);
          l++; r--;
          while (l < r && nums[l] === nums[l - 1]) l++;
          while (l < r && nums[r] === nums[r + 1]) r--;
        }
      }
    }
  }
  return res;
}`,
      c: `// Sort via qsort; outer loops i and j with long long sum inside two pointers l < r.`,
      python: `def four_sum(nums: list[int], target: int) -> list[list[int]]:\n    nums.sort()\n    n, res = len(nums), []\n    for i in range(n - 3):\n        if i > 0 and nums[i] == nums[i - 1]: continue\n        for j in range(i + 1, n - 2):\n            if j > i + 1 and nums[j] == nums[j - 1]: continue\n            l, r = j + 1, n - 1\n            while l < r:\n                s = nums[i] + nums[j] + nums[l] + nums[r]\n                if s < target: l += 1\n                elif s > target: r -= 1\n                else:\n                    res.append([nums[i], nums[j], nums[l], nums[r]])\n                    l += 1; r -= 1\n                    while l < r and nums[l] == nums[l - 1]: l += 1\n                    while l < r and nums[r] == nums[r + 1]: r -= 1\n    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 0, -1, 0, -2, 2], 0], expected: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]], inputDisplay: "[1,0,-1,0,-2,2], target=0" },
      { label: "All Same", args: [[2, 2, 2, 2, 2], 8], expected: [[2, 2, 2, 2]], inputDisplay: "[2,2,2,2,2], target=8" },
      { label: "Too Short", args: [[1, 2, 3], 6], expected: [], inputDisplay: "[1,2,3], target=6" },
      { label: "Large Integers", args: [[1000000000, 1000000000, 1000000000, 1000000000], -294967296], expected: [], inputDisplay: "32-bit overflow check", hidden: true },
      { label: "Negative Target", args: [[-3, -1, 0, 2, 4, 5], 0], expected: [[-3, -1, 0, 4]], inputDisplay: "[-3,-1,0,2,4,5], target=0", hidden: true },
      { label: "Multiple Dupes", args: [[-2, -1, -1, 1, 1, 2, 2], 0], expected: [[-2, -1, 1, 2], [-1, -1, 1, 1]], inputDisplay: "[-2,-1,-1,1,1,2,2], target=0", hidden: true },
    ],
    mcq: {
      question: "Why MUST duplicate skip for inner pivot j check j > i + 1 rather than j > 1?",
      options: ["To allow nums[i] and nums[j] to hold the SAME value (e.g. both = 2) when j sits right next to i!", "Because j starts at 0", "Because 4Sum has no duplicates", "To skip target 0"],
      answer: "To allow nums[i] and nums[j] to hold the SAME value (e.g. both = 2) when j sits right next to i!",
      explanation: "Skipping at j == i + 1 would wrongly forbid [2, 2, 2, 2]!",
    },
  },
  {
    slug: "three-sum-closest",
    moduleSlug: MOD2,
    title: "3Sum Closest (Minimize Target Distance)",
    trackTag: "CNAT Code · Nearest Sum Sweep",
    difficulty: "Medium",
    pattern: "Sort + Closest Distance Update",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "46%",
    fnName: "threeSumClosest",
    compareMode: "exact",
    statement: "Given integer array nums and target, find three integers in nums whose sum is CLOSEST to target, and return that sum.",
    examples: [
      { input: "nums = [-1, 2, 1, -4], target = 1", output: "2", explanation: "(-1) + 2 + 1 = 2 has smallest distance 1 from target=1." },
      { input: "nums = [0, 0, 0], target = 1", output: "0", explanation: "Only triplet sums to 0." },
    ],
    constraints: ["3 <= nums.length <= 500", "Exactly one optimal closest sum."],
    hints: [
      "Sort nums ascending; initialize bestSum = nums[0] + nums[1] + nums[2].",
      "Fix pivot i and converge l = i + 1, r = n - 1: update bestSum = cur whenever Math.abs(cur - target) < Math.abs(bestSum - target). If cur === target, return target immediately!",
    ],
    approaches: {
      brute: { name: "3 Nested Loops", time: "O(n^3)", space: "O(1)", summary: "Checks all triples." },
      optimal: { name: "Sorted Pivot + Two Pointers", time: "O(n^2)", space: "O(1) aux", summary: "Early-exits on exact match, otherwise steers l++ or r-- closer to target." },
      pitfall: "Breaking early if nums[i] > target (copied mistakenly from 3Sum == 0) fails when target itself is negative!",
    },
    dryRun: {
      title: "Sorted [-4, -1, 1, 2], target = 1",
      columns: ["i", "l, r", "sum", "|sum - 1|", "best"],
      steps: [
        ["0 (-4)", "1(-1), 3(2)", "-3", "4", "-3"],
        ["0 (-4)", "2(1), 3(2)", "-1", "2", "-1"],
        ["1 (-1)", "2(1), 3(2)", "2", "1 < 2 -> update!", "2!"],
      ],
    },
    starter: { javascript: `function threeSumClosest(nums, target) {\n  \n}`, c: `int threeSumClosest(int* nums, int n, int target) { return 0; }`, python: `def three_sum_closest(nums: list[int], target: int) -> int:\n    return 0` },
    solution: {
      javascript: `function threeSumClosest(nums, target) {
  nums.sort((a, b) => a - b);
  let best = nums[0] + nums[1] + nums[2];
  for (let i = 0; i < nums.length - 2; i++) {
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s === target) return target;
      if (Math.abs(s - target) < Math.abs(best - target)) best = s;
      if (s < target) l++;
      else r--;
    }
  }
  return best;
}`,
      c: `#include <stdlib.h>\nstatic int cmpC3(const void* a, const void* b){ int x=*(int*)a,y=*(int*)b; return (x>y)-(x<y); }\nint threeSumClosest(int* a, int n, int target) {\n    qsort(a, n, sizeof(int), cmpC3);\n    int best = a[0] + a[1] + a[2];\n    for (int i = 0; i < n - 2; i++) {\n        int l = i + 1, r = n - 1;\n        while (l < r) {\n            int s = a[i] + a[l] + a[r];\n            if (s == target) return s;\n            if (abs(s - target) < abs(best - target)) best = s;\n            if (s < target) l++; else r--;\n        }\n    }\n    return best;\n}`,
      python: `def three_sum_closest(nums: list[int], target: int) -> int:\n    nums.sort()\n    best = nums[0] + nums[1] + nums[2]\n    for i in range(len(nums) - 2):\n        l, r = i + 1, len(nums) - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s == target: return s\n            if abs(s - target) < abs(best - target): best = s\n            if s < target: l += 1\n            else: r -= 1\n    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[-1, 2, 1, -4], 1], expected: 2, inputDisplay: "[-1,2,1,-4], target=1" },
      { label: "Sample 2", args: [[0, 0, 0], 1], expected: 0, inputDisplay: "[0,0,0], target=1" },
      { label: "Exact Hit", args: [[1, 1, 1, 0], -100], expected: 2, inputDisplay: "[1,1,1,0], target=-100" },
      { label: "All Negative Target", args: [[-5, -4, -3, -2], -11], expected: -11, inputDisplay: "[-5,-4,-3,-2], target=-11", hidden: true },
      { label: "Large Target", args: [[4, 0, 5, -5, 3, 3, 0, -4, -5], -2], expected: -2, inputDisplay: "Mixed -> exact -2", hidden: true },
      { label: "Three Items Only", args: [[10, -5, 2], 8], expected: 7, inputDisplay: "[10,-5,2], target=8", hidden: true },
    ],
    mcq: {
      question: "Why should best initialize to nums[0] + nums[1] + nums[2] instead of Infinity?",
      options: ["Avoids false Math.abs(Infinity - target) overflow or edge issues and starts with a real guaranteed 3-element sum!", "Because Infinity is smaller than -1000", "Because 3-sum is always <= 0", "Because sorting sets first 3 smallest"],
      answer: "Avoids false Math.abs(Infinity - target) overflow or edge issues and starts with a real guaranteed 3-element sum!",
      explanation: "Using an actual initial triplet avoids sentinel infinity completely!",
    },
  },
];
