// CnatCode Module 3 Track A — 17 Stack & Expression Parsing Problems (011_003)
const MOD3 = "011_003_cnatcode-stacks-queues-and-monotonic-patterns";

export const PROBLEMS_MOD3_STACK = [
  {
    slug: "remove-all-adjacent-duplicates",
    moduleSlug: MOD3,
    title: "Remove All Adjacent Duplicates In String",
    trackTag: "CNAT Code · Character Stack",
    difficulty: "Easy",
    pattern: "Pairwise Top-Match Pop Stack",
    companies: ["Meta", "Amazon", "Bloomberg"],
    acceptance: "70%",
    fnName: "removeDuplicatesAdj",
    compareMode: "exact",
    statement: "You are given a lowercase string s. A duplicate removal chooses two adjacent equal letters and deletes them. Repeatedly perform duplicate removals until no adjacent equal letters remain (cascade chains are possible). Return the final surviving string.",
    examples: [
      { input: 's = "abbaca"', output: '"ca"', explanation: '"bb" disappears -> "aaca" -> "aa" disappears -> "ca".' },
      { input: 's = "azxxzy"', output: '"ay"', explanation: '"xx" disappears -> "azzy" -> "zz" disappears -> "ay".' },
    ],
    constraints: ["1 <= s.length <= 10^5", "s consists of lowercase English letters."],
    hints: [
      "Removing a middle pair (like 'bb' inside 'abbaca') immediately pushes outer neighbors ('a' and 'a') side by side!",
      "Compare incoming s[i] against the TOP of a character stack: pop if identical, else push s[i]!",
    ],
    approaches: {
      brute: { name: "Repeated String Scan & Slice", time: "O(n^2)", space: "O(n)", summary: "Restarts scan after each deletion." },
      optimal: { name: "Single-Pass LIFO Char Stack", time: "O(n)", space: "O(n)", summary: "Stack top always tracks nearest uncancelled left neighbor." },
      pitfall: "Scanning once without a stack misses chain reactions like 'a' meeting 'a' after 'bb' deletes!",
    },
    dryRun: {
      title: 's = "abbaca"',
      columns: ["Char", "Stack Top?", "Action", "Stack State"],
      steps: [
        ["'a', 'b'", "No match", "Push both", "['a', 'b']"],
        ["'b'", "'b' == 'b'", "Pop!", "['a']"],
        ["'a'", "'a' == 'a'", "Pop cascade!", "[]"],
        ["'c', 'a'", "Different", "Push both", '["c", "a"] -> "ca"'],
      ],
    },
    starter: {
      javascript: `function removeDuplicatesAdj(s) {\n  \n}`,
      c: `char* removeDuplicatesAdj(char* s) { return s; }`,
      python: `def remove_duplicates_adj(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function removeDuplicatesAdj(s) {
  const st = [];
  for (const ch of s) {
    if (st.length > 0 && st[st.length - 1] === ch) st.pop();
    else st.push(ch);
  }
  return st.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* removeDuplicatesAdj(char* s) {
    int n = strlen(s), top = 0;
    char* res = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (top > 0 && res[top - 1] == s[i]) top--;
        else res[top++] = s[i];
    }
    res[top] = '\\0';
    return res;
}`,
      python: `def remove_duplicates_adj(s: str) -> str:
    st = []
    for ch in s:
        if st and st[-1] == ch:
            st.pop()
        else:
            st.append(ch)
    return "".join(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["abbaca"], expected: "ca", inputDisplay: 's="abbaca"' },
      { label: "Sample 2", args: ["azxxzy"], expected: "ay", inputDisplay: 's="azxxzy"' },
      { label: "All Cancelled", args: ["abba"], expected: "", inputDisplay: 's="abba"' },
      { label: "Triple Leaves One", args: ["aaa"], expected: "a", inputDisplay: 's="aaa"', hidden: true },
      { label: "No Duplicates", args: ["abcde"], expected: "abcde", inputDisplay: 's="abcde"', hidden: true },
      { label: "Single Char", args: ["z"], expected: "z", inputDisplay: 's="z"', hidden: true },
    ],
    mcq: {
      question: "What happens if input has 3 identical consecutive chars 'aaa'?",
      options: [
        "Only 2 cancel as an adjacent pair, leaving 1 surviving 'a'",
        "All 3 get removed together",
        "None get removed",
        "Stack overflows",
      ],
      answer: "Only 2 cancel as an adjacent pair, leaving 1 surviving 'a'",
      explanation: "Each pop cancels a strict pair (2 chars): push 'a', pop 'a', push 3rd 'a' -> 'a' remains.",
    },
  },
  {
    slug: "remove-adjacent-duplicates-k",
    moduleSlug: MOD3,
    title: "Remove All Adjacent Duplicates in String II (Length K)",
    trackTag: "CNAT Code · Char-Count Stack",
    difficulty: "Medium",
    pattern: "Pair [Char, RunCount] Stack",
    companies: ["Bloomberg", "Google", "Meta"],
    acceptance: "59%",
    fnName: "removeDuplicatesK",
    compareMode: "exact",
    statement: "Given string s and integer k, repeatedly pick any k adjacent EQUAL characters and delete them from s until no such k-tuple remains. Return the final surviving string.",
    examples: [
      { input: 's = "deeedbbcccbdaa", k = 3', output: '"aa"', explanation: '"eee" and "ccc" vanish -> "ddbbbdaa" -> "bbb" vanishes -> "dddaa" -> "ddd" vanishes -> "aa".' },
      { input: 's = "abcd", k = 2', output: '"abcd"', explanation: "No adjacent pairs exist." },
    ],
    constraints: ["1 <= s.length <= 10^5", "2 <= k <= 10^4"],
    hints: [
      "Store [character, consecutiveCount] pairs on the stack rather than raw characters alone!",
      "If top character matches s[i], increment top's count; when top's count hits k, pop the whole group immediately!",
    ],
    approaches: {
      brute: { name: "Loop Regex/Replace Repeatedly", time: "O(n^2 / k)", space: "O(n)", summary: "Rescans string per deletion pass." },
      optimal: { name: "Run-Length Encoded Stack", time: "O(n)", space: "O(n)", summary: "Tracks exact streak count on stack top; merges surviving streaks on reveal." },
      pitfall: "Decrementing or failing to merge uncovered equal runs automatically fails when only pushing raw chars!",
    },
    dryRun: {
      title: 's = "deeedbbcccbdaa", k = 3',
      columns: ["Char", "Stack Top Pairs", "Popped Group?"],
      steps: [
        ["d, e, e, e", "[d,1], [e,3]", "Pop [e,3] -> [d,1]"],
        ["d", "[d,2]", "Merged with previous d!"],
        ["b,b,c,c,c,b,d", "Pop [c,3] -> [b,3] -> [d,3]", "Final a, a -> [a,2] -> \"aa\""],
      ],
    },
    starter: {
      javascript: `function removeDuplicatesK(s, k) {\n  \n}`,
      c: `char* removeDuplicatesK(char* s, int k) { return s; }`,
      python: `def remove_duplicates_k(s: str, k: int) -> str:\n    return s`,
    },
    solution: {
      javascript: `function removeDuplicatesK(s, k) {
  const st = [];
  for (const ch of s) {
    if (st.length > 0 && st[st.length - 1][0] === ch) {
      st[st.length - 1][1]++;
      if (st[st.length - 1][1] === k) st.pop();
    } else {
      st.push([ch, 1]);
    }
  }
  return st.map(([ch, cnt]) => ch.repeat(cnt)).join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* removeDuplicatesK(char* s, int k) {
    int n = strlen(s);
    char* chSt = (char*)malloc(n + 1);
    int* cntSt = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (top > 0 && chSt[top - 1] == s[i]) {
            if (++cntSt[top - 1] == k) top--;
        } else {
            chSt[top] = s[i];
            cntSt[top] = 1;
            top++;
        }
    }
    char* res = (char*)malloc(n + 1);
    int w = 0;
    for (int i = 0; i < top; i++) {
        for (int c = 0; c < cntSt[i]; c++) res[w++] = chSt[i];
    }
    res[w] = '\\0';
    free(chSt); free(cntSt);
    return res;
}`,
      python: `def remove_duplicates_k(s: str, k: int) -> str:
    st = []
    for ch in s:
        if st and st[-1][0] == ch:
            st[-1][1] += 1
            if st[-1][1] == k:
                st.pop()
        else:
            st.append([ch, 1])
    return "".join(ch * cnt for ch, cnt in st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["deeedbbcccbdaa", 3], expected: "aa", inputDisplay: 's="deeedbbcccbdaa", k=3' },
      { label: "Sample 2", args: ["abcd", 2], expected: "abcd", inputDisplay: 's="abcd", k=2' },
      { label: "Deep Cascade", args: ["pbbcggttciiippooaais", 2], expected: "ps", inputDisplay: 's="pbbcggttciiippooaais", k=2' },
      { label: "Modulo Excess", args: ["aaaa", 3], expected: "a", inputDisplay: 's="aaaa", k=3', hidden: true },
      { label: "Full Erase", args: ["aabbcc", 2], expected: "", inputDisplay: 's="aabbcc", k=2', hidden: true },
      { label: "No Match Run", args: ["ababa", 2], expected: "ababa", inputDisplay: 's="ababa", k=2', hidden: true },
    ],
    mcq: {
      question: "Why does storing [ch, count] automatically handle multi-step cascades like [d,1] merging with incoming 'd' after 'eee' pops?",
      options: [
        "Popping [e,3] exposes [d,1] directly on top, so incoming 'd' cleanly bumps its count to 2",
        "It pre-sorts all equal runs",
        "Counts wrap modulo k globally",
        "It allocates a 2D DP matrix",
      ],
      answer: "Popping [e,3] exposes [d,1] directly on top, so incoming 'd' cleanly bumps its count to 2",
      explanation: "Run-length tuples merge seamlessly as blocking middle runs pop away!",
    },
  },
  {
    slug: "make-string-great-case",
    moduleSlug: MOD3,
    title: "Make The String Great (Opposite-Case Stack)",
    trackTag: "CNAT Code · Case Cancellation Stack",
    difficulty: "Easy",
    pattern: "ASCII Delta 32 Stack Pop",
    companies: ["Google", "Microsoft", "Apple"],
    acceptance: "68%",
    fnName: "makeGoodString",
    compareMode: "exact",
    statement: "Given a string s of lower and upper case English letters, remove any two adjacent characters where both are the SAME letter in OPPOSITE cases (such as 'a' and 'A', or 'B' and 'b'). Keep cancelling adjacent bad pairs until the string becomes clean ('great'), then return it.",
    examples: [
      { input: 's = "abBAcC"', output: '""', explanation: '"bB" cancels -> "aAcC" -> "aA" cancels -> "cC" cancels -> "".' },
      { input: 's = "caAbBc"', output: '"cc"', explanation: '"aA" and "bB" cancel, leaving outer "cc" (same case so they stay!).' },
    ],
    constraints: ["1 <= s.length <= 100", "Lowercase and uppercase English letters only."],
    hints: [
      "Wait carefully: 'aa' and 'AA' do NOT cancel! Only opposite-case pairs like 'aA' or 'Aa' cancel.",
      "What is |'a'.charCodeAt(0) - 'A'.charCodeAt(0)| in ASCII? Exactly 32!",
    ],
    approaches: {
      brute: { name: "Repeated String Rebuild", time: "O(n^2)", space: "O(n)", summary: "Multiple scans." },
      optimal: { name: "ASCII Diff == 32 Char Stack", time: "O(n)", space: "O(n)", summary: "Check Math.abs(topCode - curCode) === 32 to pop in O(1)." },
      pitfall: "Comparing lowercased equality without checking case difference mistakenly cancels same-case 'cc'!",
    },
    dryRun: {
      title: 's = "abBAcC"',
      columns: ["Char", "Stack Top", "|Diff| == 32?", "Stack"],
      steps: [
        ["'a', 'b'", "'b'", "-", "['a', 'b']"],
        ["'B'", "'b'", "|66 - 98| = 32 -> Pop!", "['a']"],
        ["'A'", "'a'", "|65 - 97| = 32 -> Pop!", "[]"],
        ["'c', 'C'", "'c'", "Pop -> []", '""'],
      ],
    },
    starter: {
      javascript: `function makeGoodString(s) {\n  \n}`,
      c: `char* makeGoodString(char* s) { return s; }`,
      python: `def make_good_string(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function makeGoodString(s) {
  const st = [];
  for (const ch of s) {
    if (st.length > 0 && Math.abs(st[st.length - 1].charCodeAt(0) - ch.charCodeAt(0)) === 32) {
      st.pop();
    } else {
      st.push(ch);
    }
  }
  return st.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* makeGoodString(char* s) {
    int n = strlen(s), top = 0;
    char* res = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (top > 0 && abs((int)res[top - 1] - (int)s[i]) == 32) top--;
        else res[top++] = s[i];
    }
    res[top] = '\\0';
    return res;
}`,
      python: `def make_good_string(s: str) -> str:
    st = []
    for ch in s:
        if st and abs(ord(st[-1]) - ord(ch)) == 32:
            st.pop()
        else:
            st.append(ch)
    return "".join(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["abBAcC"], expected: "", inputDisplay: 's="abBAcC"' },
      { label: "Sample 2", args: ["caAbBc"], expected: "cc", inputDisplay: 's="caAbBc"' },
      { label: "Code Cascade", args: ["cCnatCodeeEd"], expected: "natCoded", inputDisplay: 's="cCnatCodeeEd"' },
      { label: "Single Char", args: ["s"], expected: "s", inputDisplay: 's="s"', hidden: true },
      { label: "Same Case Stays", args: ["aaAAbb"], expected: "bb", inputDisplay: 's="aaAAbb"', hidden: true },
      { label: "Already Great", args: ["hello"], expected: "hello", inputDisplay: 's="hello"', hidden: true },
    ],
    mcq: {
      question: "Why does |ord(a) - ord(b)| === 32 cleanly detect opposite-case identical letters across A-Z and a-z?",
      options: [
        "In ASCII every lowercase letter sits exact +32 code points above its uppercase letter, and no other letters sit 32 apart",
        "All vowels are 32 apart",
        "Lowercase starts at ASCII 32",
        "Case toggles bit 0",
      ],
      answer: "In ASCII every lowercase letter sits exact +32 code points above its uppercase letter, and no other letters sit 32 apart",
      explanation: "'a'(97) - 'A'(65) = 32 (bit 5 toggle), while 'a'(97)..'z'(122) only span 25!",
    },
  },
  {
    slug: "crawler-log-folder",
    moduleSlug: MOD3,
    title: "Crawler Log Folder (Directory Depth Stack)",
    trackTag: "CNAT Code · File Path Stack",
    difficulty: "Easy",
    pattern: "Simulated Stack Depth",
    companies: ["Microsoft", "Amazon", "Meta"],
    acceptance: "71%",
    fnName: "minOperationsFolder",
    compareMode: "exact",
    statement: "Starting at the main folder, you perform an array of filesystem logs: \"../\" moves up to parent folder (staying in main if already there), \"./\" stays in current folder, and \"x/\" opens child folder x. Return the minimum number of operations needed to navigate back to the main folder after all logs.",
    examples: [
      { input: 'logs = ["d1/", "d2/", "../", "d21/", "./"]', output: "2", explanation: "Final path depth is d1/d21 -> 2 steps back to main." },
      { input: 'logs = ["d1/", "../", "../", "../"]', output: "0", explanation: "Cannot rise above main folder root." },
    ],
    constraints: ["1 <= logs.length <= 1000", "Each entry is '../', './', or valid 'name/'."],
    hints: [
      "Because you only need steps back (current depth, not folder names), a single depth integer simulates stack size in O(1) space!",
      "\"../\" decrements depth = Math.max(0, depth - 1); \"./\" does nothing; any other \"x/\" increments depth++.",
    ],
    approaches: {
      brute: { name: "Actual String Stack", time: "O(n)", space: "O(n)", summary: "Pushes/pops directory names." },
      optimal: { name: "O(1) Depth Counter", time: "O(n)", space: "O(1)", summary: "Since parent '../' never asks folder name, stack size alone suffices!" },
      pitfall: "Letting depth dip below 0 when '../' runs at main root corrupts future counts!",
    },
    dryRun: {
      title: 'logs = ["d1/", "d2/", "../", "d21/", "./"]',
      columns: ["Op", "Action", "Stack Depth"],
      steps: [
        ['"d1/", "d2/"', "Enter child x2", "2"],
        ['"../"', "Pop up parent", "1"],
        ['"d21/", "./"', "Enter d21, stay", "2 -> Return 2"],
      ],
    },
    starter: {
      javascript: `function minOperationsFolder(logs) {\n  \n}`,
      c: `int minOperationsFolder(char** logs, int n) { return 0; }`,
      python: `def min_operations_folder(logs: list[str]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minOperationsFolder(logs) {
  let depth = 0;
  for (const op of logs) {
    if (op === "../") depth = Math.max(0, depth - 1);
    else if (op !== "./") depth++;
  }
  return depth;
}`,
      c: `#include <string.h>
int minOperationsFolder(char** logs, int n) {
    int depth = 0;
    for (int i = 0; i < n; i++) {
        if (strcmp(logs[i], "../") == 0) {
            if (depth > 0) depth--;
        } else if (strcmp(logs[i], "./") != 0) {
            depth++;
        }
    }
    return depth;
}`,
      python: `def min_operations_folder(logs: list[str]) -> int:
    depth = 0
    for op in logs:
        if op == "../":
            depth = max(0, depth - 1)
        elif op != "./":
            depth += 1
    return depth`,
    },
    testCases: [
      { label: "Sample 1", args: [["d1/", "d2/", "../", "d21/", "./"]], expected: 2, inputDisplay: 'logs=["d1/","d2/","../","d21/","./"]' },
      { label: "Clamp at Root", args: [["d1/", "../", "../", "../"]], expected: 0, inputDisplay: 'logs=["d1/","../","../","../"]' },
      { label: "Deep Nest", args: [["a/", "b/", "c/", "d/"]], expected: 4, inputDisplay: 'logs=["a/","b/","c/","d/"]' },
      { label: "Only Stay", args: [["./", "./", "./"]], expected: 0, inputDisplay: 'logs=["./","./","./"]', hidden: true },
      { label: "All Cancelled", args: [["a/", "b/", "../", "../"]], expected: 0, inputDisplay: 'logs=["a/","b/","../","../"]', hidden: true },
      { label: "Mixed Return", args: [["x/", "../", "y/", "z/", "./", "../"]], expected: 1, inputDisplay: 'logs=["x/","../","y/","z/","./","../"]', hidden: true },
    ],
    mcq: {
      question: "Why can this stack problem run in O(1) extra space without allocating an array?",
      options: [
        "Returning to root only requires stack height, not folder names",
        "Logs cannot exceed depth 10",
        "Sorting the logs gives depth directly",
        "Parent moves always happen at the end",
      ],
      answer: "Returning to root only requires stack height, not folder names",
      explanation: "Unlike Simplify Path, folder strings themselves aren't needed in the final answer!",
    },
  },
  {
    slug: "simplify-unix-path",
    moduleSlug: MOD3,
    title: "Simplify Path (Canonical Unix Directory)",
    trackTag: "CNAT Code · Token Split Stack",
    difficulty: "Medium",
    pattern: "Directory Segment Stack",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "45%",
    fnName: "simplifyUnixPath",
    compareMode: "exact",
    statement: "Given an absolute Unix-style path string, simplify it to its canonical format: starts with a single '/', consecutive slashes become '/', trailing '/' is removed (except root '/'), '.' stays current directory, and '..' pops one directory upward. Multiple dots like '...' are valid file/directory names.",
    examples: [
      { input: 'path = "/home//foo/"', output: '"/home/foo"', explanation: "Multiple slashes and trailing slash removed." },
      { input: 'path = "/a/./b/../../c/"', output: '"/c"', explanation: "a -> stay -> b -> up to a -> up to root -> c." },
    ],
    constraints: ["1 <= path.length <= 3000", "path is a valid absolute Unix path starting with '/'."],
    hints: [
      "Split path cleanly on '/' so empty tokens from '//' and trailing '/' appear as ''.",
      "For each token: skip '' and '.', pop stack on '..', and push every real segment including '...'!",
    ],
    approaches: {
      brute: { name: "Manual Character State Machine", time: "O(n)", space: "O(n)", summary: "Verbose index management." },
      optimal: { name: "Split-by-Slash Stack", time: "O(n)", space: "O(n)", summary: "Split by '/', push valid dir names onto stack, join with leading '/'." },
      pitfall: "Treating '...' (three dots) as parent jump or skipping it—only exact '..' moves up!",
    },
    dryRun: {
      title: 'path = "/a/./b/../../c/"',
      columns: ["Token", "Rule", "Stack"],
      steps: [
        ['"", "a", "."', "push a, ignore .", '["a"]'],
        ['"b", "..", ".."', "push b then pop twice", "[]"],
        ['"c", ""', "push c -> join", '"/c"'],
      ],
    },
    starter: {
      javascript: `function simplifyUnixPath(path) {\n  \n}`,
      c: `char* simplifyUnixPath(char* path) { return "/"; }`,
      python: `def simplify_unix_path(path: str) -> str:\n    return "/"`,
    },
    solution: {
      javascript: `function simplifyUnixPath(path) {
  const st = [];
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") st.pop();
    else st.push(part);
  }
  return "/" + st.join("/");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* simplifyUnixPath(char* path) {
    int n = strlen(path);
    char** st = (char**)malloc(sizeof(char*) * (n + 1));
    int top = 0, i = 0;
    while (i < n) {
        while (i < n && path[i] == '/') i++;
        int start = i;
        while (i < n && path[i] != '/') i++;
        int len = i - start;
        if (len == 0) continue;
        if (len == 1 && path[start] == '.') continue;
        if (len == 2 && path[start] == '.' && path[start + 1] == '.') {
            if (top > 0) free(st[--top]);
        } else {
            char* seg = (char*)malloc(len + 1);
            memcpy(seg, path + start, len);
            seg[len] = '\\0';
            st[top++] = seg;
        }
    }
    char* res = (char*)malloc(n + 2);
    int w = 0;
    if (top == 0) { res[w++] = '/'; }
    else {
        for (int k = 0; k < top; k++) {
            res[w++] = '/';
            int sl = strlen(st[k]);
            memcpy(res + w, st[k], sl);
            w += sl;
            free(st[k]);
        }
    }
    res[w] = '\\0';
    free(st);
    return res;
}`,
      python: `def simplify_unix_path(path: str) -> str:
    st = []
    for part in path.split("/"):
        if not part or part == ".":
            continue
        if part == "..":
            if st:
                st.pop()
        else:
            st.append(part)
    return "/" + "/".join(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["/home//foo/"], expected: "/home/foo", inputDisplay: 'path="/home//foo/"' },
      { label: "Sample 2", args: ["/a/./b/../../c/"], expected: "/c", inputDisplay: 'path="/a/./b/../../c/"' },
      { label: "Root Clamp", args: ["/../"], expected: "/", inputDisplay: 'path="/../"' },
      { label: "Three Dots Valid", args: ["/.../a/../b/c/../d/./"], expected: "/.../b/d", inputDisplay: 'path="/.../a/../b/c/../d/./"', hidden: true },
      { label: "All Root", args: ["////"], expected: "/", inputDisplay: 'path="////"', hidden: true },
      { label: "Hidden File", args: ["/home/user/.bashrc"], expected: "/home/user/.bashrc", inputDisplay: 'path="/home/user/.bashrc"', hidden: true },
    ],
    mcq: {
      question: "What does '/a/.../b' simplify to under standard Unix rules?",
      options: [
        "'/a/.../b' because three dots '...' is a normal folder name, NOT a parent shortcut",
        "'/b'",
        "'/a/b'",
        "'/'",
      ],
      answer: "'/a/.../b' because three dots '...' is a normal folder name, NOT a parent shortcut",
      explanation: "Only exact '.' and '..' carry special directory navigation behavior.",
    },
  },
  {
    slug: "baseball-game-points",
    moduleSlug: MOD3,
    title: "Baseball Game Scoreboard Stack",
    trackTag: "CNAT Code · Multi-Rule Score Stack",
    difficulty: "Easy",
    pattern: "History Stack Operations",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "77%",
    fnName: "calPointsGame",
    compareMode: "exact",
    statement: "You keep baseball scores from an array operations: integer string x records score x, '+' appends the sum of the previous TWO valid scores, 'D' appends double the previous score, and 'C' invalidates and removes the previous score. Return the sum of all surviving scores.",
    examples: [
      { input: 'operations = ["5", "2", "C", "D", "+"]', output: "30", explanation: "5 -> [5,2] -> C pops 2 -> [5] -> D appends 10 -> [5,10] -> + appends 15 -> sum 30." },
      { input: 'operations = ["5", "-2", "4", "C", "D", "9", "+", "+"]', output: "27", explanation: "Surviving stack [5, -2, -4, 9, 5, 14] sums to 27." },
    ],
    constraints: ["1 <= operations.length <= 1000", "All '+' and 'D'/'C' preconditions guaranteed valid."],
    hints: [
      "Keep a numeric stack recording valid round points cleanly.",
      "'C' pops top, 'D' reads st[last] * 2, '+' reads st[last] + st[last - 1]; sum at end!",
    ],
    approaches: {
      brute: { name: "Mutate Original Array In-Place", time: "O(n^2)", space: "O(1)", summary: "Splice shifts are slow." },
      optimal: { name: "Score Stack + Final Reduce", time: "O(n)", space: "O(n)", summary: "Each op modifies stack top in O(1)." },
      pitfall: "Adding st[-1] instead of popping on 'C', or forgetting Number() conversion for negative numbers like '-2'!",
    },
    dryRun: {
      title: 'ops = ["5", "2", "C", "D", "+"]',
      columns: ["Op", "Stack After Op"],
      steps: [
        ['"5", "2"', "[5, 2]"],
        ['"C", "D"', "[5] -> [5, 10]"],
        ['"+"', "[5, 10, 15] -> Sum = 30"],
      ],
    },
    starter: {
      javascript: `function calPointsGame(operations) {\n  \n}`,
      c: `int calPointsGame(char** operations, int n) { return 0; }`,
      python: `def cal_points_game(operations: list[str]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function calPointsGame(operations) {
  const st = [];
  for (const op of operations) {
    if (op === "C") st.pop();
    else if (op === "D") st.push(st[st.length - 1] * 2);
    else if (op === "+") st.push(st[st.length - 1] + st[st.length - 2]);
    else st.push(Number(op));
  }
  return st.reduce((a, b) => a + b, 0);
}`,
      c: `#include <stdlib.h>
int calPointsGame(char** operations, int n) {
    int* st = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0;
    for (int i = 0; i < n; i++) {
        char c = operations[i][0];
        if (c == 'C') top--;
        else if (c == 'D') { st[top] = st[top - 1] * 2; top++; }
        else if (c == '+') { st[top] = st[top - 1] + st[top - 2]; top++; }
        else st[top++] = atoi(operations[i]);
    }
    int sum = 0;
    for (int i = 0; i < top; i++) sum += st[i];
    free(st);
    return sum;
}`,
      python: `def cal_points_game(operations: list[str]) -> int:
    st = []
    for op in operations:
        if op == "C":
            st.pop()
        elif op == "D":
            st.append(st[-1] * 2)
        elif op == "+":
            st.append(st[-1] + st[-2])
        else:
            st.append(int(op))
    return sum(st)`,
    },
    testCases: [
      { label: "Sample 1", args: [["5", "2", "C", "D", "+"]], expected: 30, inputDisplay: 'ops=["5","2","C","D","+"]' },
      { label: "Sample 2", args: [["5", "-2", "4", "C", "D", "9", "+", "+"]], expected: 27, inputDisplay: 'ops=["5","-2","4","C","D","9","+","+"]' },
      { label: "Clear All", args: ["1", "C"].map ? [["1", "C"]] : [["1", "C"]], expected: 0, inputDisplay: 'ops=["1","C"]' },
      { label: "Negatives", args: [["-10", "D", "+"]], expected: -60, inputDisplay: 'ops=["-10","D","+"]', hidden: true },
      { label: "Single Value", args: [["42"]], expected: 42, inputDisplay: 'ops=["42"]', hidden: true },
      { label: "Zero Mix", args: [["0", "0", "+", "D"]], expected: 0, inputDisplay: 'ops=["0","0","+","D"]', hidden: true },
    ],
    mcq: {
      question: "Why can you NOT keep just two running variables instead of a full stack here?",
      options: [
        "Arbitrarily many 'C' cancellations expose older round scores buried deep in history",
        "'D' doubles three previous values",
        "Negative scores invert order",
        "Sum requires modulo",
      ],
      answer: "Arbitrarily many 'C' cancellations expose older round scores buried deep in history",
      explanation: "Back-to-back 'C' commands can unwind deep history before '+' needs st[-1] + st[-2]!",
    },
  },
  {
    slug: "build-array-stack-ops",
    moduleSlug: MOD3,
    title: "Build an Array With Stack Operations",
    trackTag: "CNAT Code · Stream-to-Target Builder",
    difficulty: "Medium",
    pattern: "Greedy Stream Push/Pop Emitter",
    companies: ["Google", "Amazon", "Adobe"],
    acceptance: "80%",
    fnName: "buildArrayStackOps",
    compareMode: "exact",
    statement: "You receive a strictly increasing integer array target and integer n. Reading numbers 1, 2, ..., n sequentially from a stream, emit an array of \"Push\" and \"Pop\" commands so the bottom-to-top stack builds exact target as soon as the final target element is pushed (stop reading stream early once built).",
    examples: [
      { input: "target = [1, 3], n = 3", output: '["Push", "Push", "Pop", "Push"]', explanation: "Read 1 -> Push (keep); Read 2 -> Push then Pop (discard); Read 3 -> Push (done!)." },
      { input: "target = [1, 2], n = 4", output: '["Push", "Push"]', explanation: "Stop reading once target is complete!" },
    ],
    constraints: ["1 <= target.length <= 100", "1 <= n <= 100", "target strictly ascending within 1..n."],
    hints: [
      "Iterate pointer idx through target while stream value num increments 1, 2, ...",
      "Every stream value gets \"Push\"; if num < target[idx], immediately follow with \"Pop\"; otherwise advance idx++ and stop once idx === target.length!",
    ],
    approaches: {
      brute: { name: "Simulate Unused Tail Past target[last]", time: "O(n)", space: "O(n)", summary: "Emits unneeded operations at end." },
      optimal: { name: "Stop-on-Complete Stream Pointer", time: "O(n)", space: "O(n)", summary: "Stops as soon as idx === target.length." },
      pitfall: "Continuing the loop from target[last] + 1 up to n wastes extra Push/Pop ops after target is already built!",
    },
    dryRun: {
      title: "target = [1, 3], n = 3",
      columns: ["Stream num", "Target[idx]", "Emitted Ops"],
      steps: [
        ["1", "1 (match!)", '["Push"] -> idx=1'],
        ["2", "3 (mismatch)", '["Push", "Pop"]'],
        ["3", "3 (match!)", '["Push"] -> idx=2 Stop!'],
      ],
    },
    starter: {
      javascript: `function buildArrayStackOps(target, n) {\n  \n}`,
      c: `#include <stdlib.h>\nchar** buildArrayStackOps(int* target, int targetSize, int n, int* returnSize) { *returnSize = 0; return NULL; }`,
      python: `def build_array_stack_ops(target: list[int], n: int) -> list[str]:\n    return []`,
    },
    solution: {
      javascript: `function buildArrayStackOps(target, n) {
  const ops = [];
  let idx = 0;
  for (let num = 1; num <= n && idx < target.length; num++) {
    ops.push("Push");
    if (num === target[idx]) idx++;
    else ops.push("Pop");
  }
  return ops;
}`,
      c: `#include <stdlib.h>
char** buildArrayStackOps(int* target, int targetSize, int n, int* returnSize) {
    char** ops = (char**)malloc(sizeof(char*) * (2 * n + 2));
    int w = 0, idx = 0;
    for (int num = 1; num <= n && idx < targetSize; num++) {
        ops[w++] = "Push";
        if (num == target[idx]) idx++;
        else ops[w++] = "Pop";
    }
    *returnSize = w;
    return ops;
}`,
      python: `def build_array_stack_ops(target: list[int], n: int) -> list[str]:
    ops = []
    idx = 0
    for num in range(1, n + 1):
        if idx >= len(target):
            break
        ops.append("Push")
        if num == target[idx]:
            idx += 1
        else:
            ops.append("Pop")
    return ops`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3], 3], expected: ["Push", "Push", "Pop", "Push"], inputDisplay: "target=[1,3], n=3" },
      { label: "Sample 2", args: [[1, 2], 4], expected: ["Push", "Push"], inputDisplay: "target=[1,2], n=4" },
      { label: "Skip Front", args: [[3], 5], expected: ["Push", "Pop", "Push", "Pop", "Push"], inputDisplay: "target=[3], n=5" },
      { label: "Exact Full", args: [[1, 2, 3], 3], expected: ["Push", "Push", "Push"], inputDisplay: "target=[1,2,3], n=3", hidden: true },
      { label: "Only One", args: [[1], 10], expected: ["Push"], inputDisplay: "target=[1], n=10", hidden: true },
      { label: "Gapped Pair", args: [[2, 4], 4], expected: ["Push", "Pop", "Push", "Push", "Pop", "Push"], inputDisplay: "target=[2,4], n=4", hidden: true },
    ],
    mcq: {
      question: "Why does skipping unwanted number x from the stream ALWAYS emit ['Push', 'Pop'] right away?",
      options: [
        "Every number strictly before target[idx] must enter the stack and leave before target[idx] gets stacked on top",
        "To minimize memory",
        "Because Push costs zero time",
        "To sort the stream",
      ],
      answer: "Every number strictly before target[idx] must enter the stack and leave before target[idx] gets stacked on top",
      explanation: "If you kept an unwanted integer below target[idx], LIFO ordering blocks you from popping it cleanly afterward!",
    },
  },
  {
    slug: "validate-stack-sequences",
    moduleSlug: MOD3,
    title: "Validate Stack Sequences",
    trackTag: "CNAT Code · Push/Pop Simulation",
    difficulty: "Medium",
    pattern: "Greedy Pop Simulation",
    companies: ["Amazon", "Google", "Microsoft"],
    acceptance: "68%",
    fnName: "validateStackSequences",
    compareMode: "exact",
    statement: "Given two integer arrays pushed and popped each with DISTINCT values, return true if this could have been the result of a valid sequence of push and pop operations on an initially empty stack, or false otherwise.",
    examples: [
      { input: "pushed = [1,2,3,4,5], popped = [4,5,3,2,1]", output: "true", explanation: "Push 1..4 -> Pop 4 -> Push 5 -> Pop 5,3,2,1." },
      { input: "pushed = [1,2,3,4,5], popped = [4,3,5,1,2]", output: "false", explanation: "1 cannot be popped before 2 while buried beneath 2." },
    ],
    constraints: ["1 <= pushed.length <= 1000", "pushed and popped are permutations of distinct integers."],
    hints: [
      "Since every value is distinct, there is ZERO ambiguity: if the current stack top equals popped[j], you MUST pop it right now before pushing any deeper blocker!",
      "Push each item of pushed, and run a while loop popping whenever st[last] === popped[j]!",
    ],
    approaches: {
      brute: { name: "Try Both Push & Pop Branches", time: "O(2^n)", space: "O(n)", summary: "Exponential branching unnecessarily." },
      optimal: { name: "Greedy Simulate Stack", time: "O(n)", space: "O(n)", summary: "Push each x, while top matches popped[j] pop and j++; return st.length === 0." },
      pitfall: "Checking popped[j] using 'if' instead of 'while' misses consecutive back-to-back pops like 5,3,2,1!",
    },
    dryRun: {
      title: "pushed = [1,2,3,4,5], popped = [4,5,3,2,1]",
      columns: ["Push x", "Stack After Push", "While Top==popped[j]"],
      steps: [
        ["1, 2, 3", "[1, 2, 3]", "j=0 (wants 4) -> wait"],
        ["4", "[1, 2, 3, 4]", "Pop 4 -> j=1 (wants 5)"],
        ["5", "[1, 2, 3, 5]", "Pop 5,3,2,1 -> j=5 -> Empty true!"],
      ],
    },
    starter: {
      javascript: `function validateStackSequences(pushed, popped) {\n  \n}`,
      c: `#include <stdbool.h>\nbool validateStackSequences(int* pushed, int n, int* popped, int m) { return false; }`,
      python: `def validate_stack_sequences(pushed: list[int], popped: list[int]) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function validateStackSequences(pushed, popped) {
  const st = [];
  let j = 0;
  for (const x of pushed) {
    st.push(x);
    while (st.length > 0 && st[st.length - 1] === popped[j]) {
      st.pop();
      j++;
    }
  }
  return st.length === 0;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
bool validateStackSequences(int* pushed, int n, int* popped, int m) {
    int* st = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0, j = 0;
    for (int i = 0; i < n; i++) {
        st[top++] = pushed[i];
        while (top > 0 && j < m && st[top - 1] == popped[j]) {
            top--;
            j++;
        }
    }
    free(st);
    return top == 0;
}`,
      python: `def validate_stack_sequences(pushed: list[int], popped: list[int]) -> bool:
    st = []
    j = 0
    for x in pushed:
        st.append(x)
        while st and st[-1] == popped[j]:
            st.pop()
            j += 1
    return len(st) == 0`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 4, 5], [4, 5, 3, 2, 1]], expected: true, inputDisplay: "pushed=[1..5], popped=[4,5,3,2,1]" },
      { label: "Sample 2", args: [[1, 2, 3, 4, 5], [4, 3, 5, 1, 2]], expected: false, inputDisplay: "pushed=[1..5], popped=[4,3,5,1,2]" },
      { label: "Immediate Pops", args: [[1, 2, 3], [1, 2, 3]], expected: true, inputDisplay: "pushed=[1,2,3], popped=[1,2,3]" },
      { label: "Single Item", args: [[9], [9]], expected: true, inputDisplay: "pushed=[9], popped=[9]", hidden: true },
      { label: "Three Invalid", args: [[2, 1, 0], [1, 2, 0]], expected: true, inputDisplay: "pushed=[2,1,0], popped=[1,2,0]", hidden: true },
      { label: "Classic 312 Fail", args: [[1, 2, 3], [3, 1, 2]], expected: false, inputDisplay: "pushed=[1,2,3], popped=[3,1,2]", hidden: true },
    ],
    mcq: {
      question: "Which permutation of [1, 2, 3] is IMPOSSIBLE as a stack pop order?",
      options: ["[3, 1, 2]", "[3, 2, 1]", "[2, 3, 1]", "[1, 3, 2]"],
      answer: "[3, 1, 2]",
      explanation: "To pop 3 first, 1 and 2 must both already be pushed with 2 strictly above 1—so 1 cannot exit before 2!",
    },
  },
  {
    slug: "remove-outermost-parentheses",
    moduleSlug: MOD3,
    title: "Remove Outermost Parentheses",
    trackTag: "CNAT Code · Primitive Depth Balance",
    difficulty: "Easy",
    pattern: "Balance Depth Counter (O(1) Aux Logic)",
    companies: ["Google", "Microsoft", "Flipkart"],
    acceptance: "84%",
    fnName: "removeOuterParentheses",
    compareMode: "exact",
    statement: "A valid parentheses string s decomposes uniquely into primitive non-empty valid substrings A + B + ... Remove the outermost '(' and ')' enclosing every primitive component and return the concatenated result.",
    examples: [
      { input: 's = "(()())(())"', output: '"()()()"', explanation: 'Primitives "(()())" + "(())" strip outer wrappers -> "()()" + "()".' },
      { input: 's = "()()"', output: '""', explanation: 'Each "()" strips down to empty.' },
    ],
    constraints: ["1 <= s.length <= 10^5", "s is a valid parentheses string."],
    hints: [
      "Track open nesting depth! When an opening '(' arrives: if depth > 0, it lies INSIDE a primitive, so keep it! Then increment depth++.",
      "When closing ')' arrives: first decrement depth--; if depth > 0 afterward, it wasn't closing the root level, so keep it!",
    ],
    approaches: {
      brute: { name: "Slice Primitives Manually", time: "O(n)", space: "O(n)", summary: "Slices substrings when depth hits 0." },
      optimal: { name: "Skip Depth-0 Boundary Parentheses", time: "O(n)", space: "O(n) result", summary: "Include '(' if depth++ > 0 and ')' if --depth > 0." },
      pitfall: "Incrementing depth BEFORE checking '(' accidentally skips depth 1 and breaks inner nesting!",
    },
    dryRun: {
      title: 's = "(()())(())"',
      columns: ["Char", "Depth Check", "Keep?", "Out"],
      steps: [
        ["'(' (idx 0)", "depth was 0 -> 1", "No (outer open)", '""'],
        ["'(' (idx 1)", "depth was 1 -> 2", "Yes", '"("'],
        ["')'...'('... ')'", "hits 0 at idx 5, 9", "Skips outer closes", '"()()()"'],
      ],
    },
    starter: {
      javascript: `function removeOuterParentheses(s) {\n  \n}`,
      c: `char* removeOuterParentheses(char* s) { return s; }`,
      python: `def remove_outer_parentheses(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function removeOuterParentheses(s) {
  let depth = 0, out = "";
  for (const ch of s) {
    if (ch === "(") {
      if (depth > 0) out += ch;
      depth++;
    } else {
      depth--;
      if (depth > 0) out += ch;
    }
  }
  return out;
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* removeOuterParentheses(char* s) {
    int n = strlen(s), depth = 0, w = 0;
    char* res = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') {
            if (depth > 0) res[w++] = '(';
            depth++;
        } else {
            depth--;
            if (depth > 0) res[w++] = ')';
        }
    }
    res[w] = '\\0';
    return res;
}`,
      python: `def remove_outer_parentheses(s: str) -> str:
    depth = 0
    out = []
    for ch in s:
        if ch == "(":
            if depth > 0:
                out.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth > 0:
                out.append(ch)
    return "".join(out)`,
    },
    testCases: [
      { label: "Sample 1", args: ["(()())(())"], expected: "()()()", inputDisplay: 's="(()())(())"' },
      { label: "Sample 2", args: ["()()"], expected: "", inputDisplay: 's="()()"' },
      { label: "Deep Nesting", args: ["((()))"], expected: "(())", inputDisplay: 's="((()))"' },
      { label: "Mixed Primitives", args: ["(()())(())(()(()))"], expected: "()()()()(())", inputDisplay: 's="(()())(())(()(()))"', hidden: true },
      { label: "Single Pair", args: ["()"], expected: "", inputDisplay: 's="()"', hidden: true },
      { label: "Triple Sequential", args: ["(())(())(())"], expected: "()()()", inputDisplay: 's="(())(())(())"', hidden: true },
    ],
    mcq: {
      question: "Which rule correctly decides if a '(' character belongs in the stripped output?",
      options: [
        "Include '(' only when current depth BEFORE incrementing is strictly > 0",
        "Include '(' whenever depth after incrementing is even",
        "Skip all odd-indexed parentheses",
        "Skip every second '('",
      ],
      answer: "Include '(' only when current depth BEFORE incrementing is strictly > 0",
      explanation: "Only transitions from depth 0 -> 1 are outermost primitive openers!",
    },
  },
  {
    slug: "min-add-to-make-valid-parens",
    moduleSlug: MOD3,
    title: "Minimum Add to Make Parentheses Valid",
    trackTag: "CNAT Code · Unmatched Balance Counter",
    difficulty: "Medium",
    pattern: "Open & Excess-Close Counters",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "75%",
    fnName: "minAddToMakeValid",
    compareMode: "exact",
    statement: "Given a parentheses string s consisting of '(' and ')', in one move you can insert a '(' or ')' at any position. Return the minimum number of parentheses you must insert to make s valid.",
    examples: [
      { input: 's = "())"', output: "1", explanation: 'One opening "(" repairs trailing ")".' },
      { input: 's = "()))(("', output: "4", explanation: '2 extra ")" need 2 "("; 2 trailing "(" need 2 ")".' },
    ],
    constraints: ["1 <= s.length <= 1000", "s[i] is '(' or ')'."],
    hints: [
      "Track openNeeds = number of unmatched '(' still waiting for ')', and extraClose = unmatched ')' seen when openNeeds was 0.",
      "Do NOT subtract extraClose if '(' appears LATER! A later '(' cannot retroactively pair an earlier ')'!",
    ],
    approaches: {
      brute: { name: "Explicit Stack Cancelling '()'", time: "O(n)", space: "O(n)", summary: "Stack length equals answer." },
      optimal: { name: "O(1)-Space Open/Close Imbalance", time: "O(n)", space: "O(1)", summary: "Return open + extraClose without cancelling order errors." },
      pitfall: "Computing |count('(') - count(')')| returns 0 for ')(' even though ')(' requires 2 insertions!",
    },
    dryRun: {
      title: 's = "()))(("',
      columns: ["Char", "open", "needLeft (excess ')')", "Total Fix"],
      steps: [
        ["'(' then ')'", "1 -> 0", "0", "0"],
        ["')', ')'", "0", "2 (cannot match later!)", "2"],
        ["'(', '('", "2", "2", "open + needLeft = 4"],
      ],
    },
    starter: {
      javascript: `function minAddToMakeValid(s) {\n  \n}`,
      c: `int minAddToMakeValid(char* s) { return 0; }`,
      python: `def min_add_to_make_valid(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minAddToMakeValid(s) {
  let open = 0, add = 0;
  for (const ch of s) {
    if (ch === "(") open++;
    else if (open > 0) open--;
    else add++;
  }
  return open + add;
}`,
      c: `#include <string.h>
int minAddToMakeValid(char* s) {
    int open = 0, add = 0, n = strlen(s);
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') open++;
        else if (open > 0) open--;
        else add++;
    }
    return open + add;
}`,
      python: `def min_add_to_make_valid(s: str) -> int:
    open_cnt = add = 0
    for ch in s:
        if ch == "(":
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            add += 1
    return open_cnt + add`,
    },
    testCases: [
      { label: "Sample 1", args: ["())"], expected: 1, inputDisplay: 's="())"' },
      { label: "Sample 2", args: ["()))(("], expected: 4, inputDisplay: 's="()))(("' },
      { label: "Wrong Order", args: [")("], expected: 2, inputDisplay: 's=")("' },
      { label: "All Open", args: ["((("], expected: 3, inputDisplay: 's="((("', hidden: true },
      { label: "Already Valid", args: ["(()())"], expected: 0, inputDisplay: 's="(()())"', hidden: true },
      { label: "All Close", args: ["))))"], expected: 4, inputDisplay: 's="))))"', hidden: true },
    ],
    mcq: {
      question: "Why does ')(' need 2 insertions even though there is one '(' and one ')'?",
      options: [
        "The initial ')' has no preceding '(' to close, and the final '(' has no trailing ')' to close it",
        "Parentheses cannot be adjacent",
        "Each pair needs 2 steps",
        "Open and close counts are multiplied",
      ],
      answer: "The initial ')' has no preceding '(' to close, and the final '(' has no trailing ')' to close it",
      explanation: "Order matters cleanly—tracking open > 0 handles chronological pairing without an explicit stack!",
    },
  },
  {
    slug: "min-remove-valid-parentheses",
    moduleSlug: MOD3,
    title: "Minimum Remove to Make Valid Parentheses",
    trackTag: "CNAT Code · Index Stack Filter",
    difficulty: "Medium",
    pattern: "Stack Unmatched Indices + Mark Delete",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "69%",
    fnName: "minRemoveToMakeValid",
    compareMode: "exact",
    statement: "Given a string s containing lowercase English letters, '(', and ')', remove the MINIMUM number of parentheses (any invalid ones) so the resulting parentheses string is valid. When deleting excess '(', erase unmatched openings left on the index stack so the canonical valid string is deterministic.",
    examples: [
      { input: 's = "cn(a(t)c)od)"', output: '"cn(a(t)c)od"', explanation: "The trailing unmatched ')' is deleted." },
      { input: 's = "))(("', output: '""', explanation: "All parentheses are invalid and removed." },
    ],
    constraints: ["1 <= s.length <= 10^5", "Lowercase letters and '(', ')'."],
    hints: [
      "Push indices of '(' onto a stack instead of the characters themselves!",
      "If ')' sees an empty stack, mark its index invalid (chars[i] = ''). Any indices STILL on stack after loop ends are unmatched '('—erase them too!",
    ],
    approaches: {
      brute: { name: "Try Deleting k Parens DFS", time: "Exponential", space: "O(n)", summary: "Unnecessary BFS/DFS." },
      optimal: { name: "Index Stack + Tombstone Join", time: "O(n)", space: "O(n)", summary: "Erase unmatched ')' during pass, remaining stack indices after pass." },
      pitfall: "Forgetting to empty unclosed '(' indices remaining on stack after the loop leaves invalid trailing openings!",
    },
    dryRun: {
      title: 's = "a)b(c)d"',
      columns: ["Idx", "Char", "Stack / Tombstone"],
      steps: [
        ["0, 1", "'a', ')'", "Stack empty -> blank index 1"],
        ["2..6", "'b(c)d'", "push 3, pop 3 on ')' at 5"],
        ["Build", "Skip empty tombstones", '"ab(c)d"'],
      ],
    },
    starter: {
      javascript: `function minRemoveToMakeValid(s) {\n  \n}`,
      c: `char* minRemoveToMakeValid(char* s) { return s; }`,
      python: `def min_remove_to_make_valid(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function minRemoveToMakeValid(s) {
  const arr = s.split("");
  const st = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === "(") st.push(i);
    else if (arr[i] === ")") {
      if (st.length > 0) st.pop();
      else arr[i] = "";
    }
  }
  while (st.length > 0) arr[st.pop()] = "";
  return arr.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* minRemoveToMakeValid(char* s) {
    int n = strlen(s);
    char* arr = (char*)malloc(n + 1);
    memcpy(arr, s, n + 1);
    int* st = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] == '(') st[top++] = i;
        else if (arr[i] == ')') {
            if (top > 0) top--;
            else arr[i] = 0;
        }
    }
    while (top > 0) arr[st[--top]] = 0;
    char* res = (char*)malloc(n + 1);
    int w = 0;
    for (int i = 0; i < n; i++) if (arr[i] != 0) res[w++] = arr[i];
    res[w] = '\\0';
    free(arr); free(st);
    return res;
}`,
      python: `def min_remove_to_make_valid(s: str) -> str:
    arr = list(s)
    st = []
    for i, ch in enumerate(arr):
        if ch == "(":
            st.append(i)
        elif ch == ")":
            if st:
                st.pop()
            else:
                arr[i] = ""
    for idx in st:
        arr[idx] = ""
    return "".join(arr)`,
    },
    testCases: [
      { label: "Sample 1", args: ["cn(a(t)c)od)"], expected: "cn(a(t)c)od", inputDisplay: 's="cn(a(t)c)od)"' },
      { label: "Sample 2", args: ["))(("], expected: "", inputDisplay: 's="))(("' },
      { label: "Both Invalid Types", args: ["a)b(c)d"], expected: "ab(c)d", inputDisplay: 's="a)b(c)d"' },
      { label: "Unclosed Open", args: ["(a(bc)"], expected: "a(bc)", inputDisplay: 's="(a(bc)"', hidden: true },
      { label: "Already Clean", args: ["(x)(y)"], expected: "(x)(y)", inputDisplay: 's="(x)(y)"', hidden: true },
      { label: "Letters Only", args: ["cnatcode"], expected: "cnatcode", inputDisplay: 's="cnatcode"', hidden: true },
    ],
    mcq: {
      question: "Why store integer INDICES on the stack instead of '(' characters?",
      options: [
        "Indices point to the exact unclosed '(' slots to delete at the end without touching letters inside",
        "Strings cannot hold characters in JS",
        "Indices save O(n) space",
        "It enables sorting",
      ],
      answer: "Indices point to the exact unclosed '(' slots to delete at the end without touching letters inside",
      explanation: "Every surviving index on stack identifies the exact '(' position that failed to close!",
    },
  },
  {
    slug: "score-of-parentheses",
    moduleSlug: MOD3,
    title: "Score of Parentheses",
    trackTag: "CNAT Code · Nested Score Frame Stack",
    difficulty: "Medium",
    pattern: "Frame Accumulator Stack / Depth Pow2",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "64%",
    fnName: "scoreOfParentheses",
    compareMode: "exact",
    statement: "Given a balanced parentheses string s, compute its score by rules: () has score 1, AB has score A + B (concatenation), and (A) has score 2 * A (nesting doubles enclosed score).",
    examples: [
      { input: 's = "(()(()))"', output: "6", explanation: '"()" = 1 -> "( () (()) )" = 2 * (1 + 2 * 1) = 6.' },
      { input: 's = "()()"', output: "2", explanation: "1 + 1 = 2." },
    ],
    constraints: ["2 <= s.length <= 50", "Balanced valid parentheses string."],
    hints: [
      "Think of a stack of running frame scores initialized with [0] for the outer frame!",
      "On '(' push 0 (new child score); on ')' pop cur, and add Math.max(2 * cur, 1) onto new stack top!",
    ],
    approaches: {
      brute: { name: "Recursive Substring Split", time: "O(n^2)", space: "O(n)", summary: "Scans for depth-0 split points." },
      optimal: { name: "Running Frame Score Stack (or Depth Leaf Sum)", time: "O(n)", space: "O(n)", summary: "Push 0 on '(', pop v and add max(2 * v, 1) to parent top on ')'." },
      pitfall: "Computing 2 * 0 for '()' yields 0 instead of 1 unless guarded with Math.max(2 * cur, 1)!",
    },
    dryRun: {
      title: 's = "(()(()))"',
      columns: ["Char", "Stack Top Action", "Stack State"],
      steps: [
        ["'(' (x2)", "Push 0 frames", "[0, 0, 0]"],
        ["')'", "pop 0 -> top += max(0,1)", "[0, 1]"],
        ["'((' then '))'", "adds 2 -> parent gets 2*(1+2)", "[6]"],
      ],
    },
    starter: {
      javascript: `function scoreOfParentheses(s) {\n  \n}`,
      c: `int scoreOfParentheses(char* s) { return 0; }`,
      python: `def score_of_parentheses(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function scoreOfParentheses(s) {
  const st = [0];
  for (const ch of s) {
    if (ch === "(") {
      st.push(0);
    } else {
      const inner = st.pop();
      st[st.length - 1] += Math.max(2 * inner, 1);
    }
  }
  return st[0];
}`,
      c: `#include <string.h>
int scoreOfParentheses(char* s) {
    int n = strlen(s), depth = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') depth++;
        else {
            depth--;
            if (s[i - 1] == '(') ans += (1 << depth);
        }
    }
    return ans;
}`,
      python: `def score_of_parentheses(s: str) -> int:
    st = [0]
    for ch in s:
        if ch == "(":
            st.append(0)
        else:
            inner = st.pop()
            st[-1] += max(2 * inner, 1)
    return st[0]`,
    },
    testCases: [
      { label: "Sample 1", args: ["(()(()))"], expected: 6, inputDisplay: 's="(()(()))"' },
      { label: "Sample 2", args: ["()()"], expected: 2, inputDisplay: 's="()()"' },
      { label: "Base Atom", args: ["()"], expected: 1, inputDisplay: 's="()"' },
      { label: "Nested Wrapper", args: ["(())"], expected: 2, inputDisplay: 's="(())"', hidden: true },
      { label: "Depth 4", args: ["(((())))"], expected: 8, inputDisplay: 's="(((())))"', hidden: true },
      { label: "Mixed Twin", args: ["(()())(())"], expected: 6, inputDisplay: 's="(()())(())"', hidden: true },
    ],
    mcq: {
      question: "Why does summing 2^depth ONLY at leaf pairs '()' also yield the exact same score?",
      options: [
        "Distribution of 2*(A + B) pushes every inner '()' leaf down depth levels, contributing 1 * 2^depth each",
        "Outer parentheses always double even strings",
        "Concatenation multiplies scores",
        "Only valid when depth < 3",
      ],
      answer: "Distribution of 2*(A + B) pushes every inner '()' leaf down depth levels, contributing 1 * 2^depth each",
      explanation: "By algebraic distributivity 2*(A + B) = 2A + 2B, every '()' leaf contributes 2^(nesting depth)!",
    },
  },
  {
    slug: "longest-valid-parentheses",
    moduleSlug: MOD3,
    title: "Longest Valid Parentheses (Sentinel Stack)",
    trackTag: "CNAT Code · Hard Boundary Index Stack",
    difficulty: "Hard",
    pattern: "Base Sentinel Stack [-1]",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "35%",
    fnName: "longestValidParens",
    compareMode: "exact",
    statement: "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) contiguous parentheses substring.",
    examples: [
      { input: 's = ")()())"', output: "4", explanation: 'Longest valid contiguous block is "()()" (indices 1..4).' },
      { input: 's = "(()"', output: "2", explanation: 'Longest valid substring is "()".' },
    ],
    constraints: ["0 <= s.length <= 3 * 10^4"],
    hints: [
      "Store indices on stack seeded with a boundary sentinel [-1] marking 'last unmatched obstacle position'!",
      "On '(' push index i. On ')' pop top! If stack becomes EMPTY, i was unmatched so push i as the NEW obstacle sentinel; else valid span is i - st[top]!",
    ],
    approaches: {
      brute: { name: "Verify Every Substring", time: "O(n^3)", space: "O(n)", summary: "Far too slow." },
      optimal: { name: "Sentinel Boundary Index Stack", time: "O(n)", space: "O(n)", summary: "Stack stores base boundary index before current valid stretch." },
      pitfall: "Forgetting initial -1 sentinel OR failing to push ')' when stack becomes empty miscomputes concatenated stretches like '()()'!",
    },
    dryRun: {
      title: 's = ")()())"',
      columns: ["Idx i (ch)", "Pop / Empty?", "Stack", "Span i - top"],
      steps: [
        ["0 (')')", "Pop -1 -> EMPTY -> push 0", "[0]", "0"],
        ["1 ('('), 2 (')')", "Pop 1 -> top 0", "[0]", "2 - 0 = 2"],
        ["3 ('('), 4 (')')", "Pop 3 -> top 0", "[0]", "4 - 0 = 4!"],
        ["5 (')')", "Pop 0 -> EMPTY -> push 5", "[5]", "Best = 4"],
      ],
    },
    starter: {
      javascript: `function longestValidParens(s) {\n  \n}`,
      c: `int longestValidParens(char* s) { return 0; }`,
      python: `def longest_valid_parens(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function longestValidParens(s) {
  const st = [-1];
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      st.push(i);
    } else {
      st.pop();
      if (st.length === 0) st.push(i);
      else best = Math.max(best, i - st[st.length - 1]);
    }
  }
  return best;
}`,
      c: `#include <stdlib.h>
#include <string.h>
int longestValidParens(char* s) {
    int n = strlen(s), best = 0;
    int* st = (int*)malloc(sizeof(int) * (n + 2));
    int top = 0;
    st[top++] = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') {
            st[top++] = i;
        } else {
            top--;
            if (top == 0) st[top++] = i;
            else {
                int len = i - st[top - 1];
                if (len > best) best = len;
            }
        }
    }
    free(st);
    return best;
}`,
      python: `def longest_valid_parens(s: str) -> int:
    st = [-1]
    best = 0
    for i, ch in enumerate(s):
        if ch == "(":
            st.append(i)
        else:
            st.pop()
            if not st:
                st.append(i)
            else:
                best = max(best, i - st[-1])
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [")()())"], expected: 4, inputDisplay: 's=")()())"' },
      { label: "Sample 2", args: ["(()"], expected: 2, inputDisplay: 's="(()"' },
      { label: "Empty String", args: [""], expected: 0, inputDisplay: 's=""' },
      { label: "Broken Middle", args: ["()(()"], expected: 2, inputDisplay: 's="()(()"', hidden: true },
      { label: "Bridged Pair", args: ["()(())"], expected: 6, inputDisplay: 's="()(())"', hidden: true },
      { label: "All Unmatched", args: ["))(("], expected: 0, inputDisplay: 's="))(("', hidden: true },
    ],
    mcq: {
      question: "Why does stack start with [-1], and why push i when ')' empties the stack?",
      options: [
        "st[top] always holds the index immediately BEFORE the current valid segment began, acting as length baseline",
        "-1 represents empty stack errors",
        "It turns ')' into '(' automatically",
        "To match negative test indices",
      ],
      answer: "st[top] always holds the index immediately BEFORE the current valid segment began, acting as length baseline",
      explanation: "Whether broken by start-of-string (-1), an unmatched ')', or an earlier unclosed '(', i - st[top] yields exact contiguous length!",
    },
  },
  {
    slug: "decode-string-nested",
    moduleSlug: MOD3,
    title: "Decode String (Nested Multipliers k[...])",
    trackTag: "CNAT Code · Context Frame Stack",
    difficulty: "Medium",
    pattern: "String & Multiplier Stack",
    companies: ["Google", "Meta", "Bloomberg"],
    acceptance: "60%",
    fnName: "decodeNestedString",
    compareMode: "exact",
    statement: "Given an encoded string formatted with k[encoded_string], repeat encoded_string inside square brackets exact k times (k is a positive integer, multi-digit possible, brackets may nest arbitrarily deep). Return the decoded string.",
    examples: [
      { input: 's = "3[a]2[bc]"', output: '"aaabcbc"', explanation: "3 copies of a followed by 2 copies of bc." },
      { input: 's = "3[a2[c]]"', output: '"accaccacc"', explanation: 'Inner 2[c] expands to "cc", concatenated into "acc", repeated 3 times.' },
    ],
    constraints: ["1 <= s.length <= 30", "1 <= k <= 300", "Valid k[encoded] input."],
    hints: [
      "Numbers like '12[a]' can have multiple digits! Accumulate num = num * 10 + Number(ch) across digit characters.",
      "Push [curStr, num] onto stack upon '[', reset curStr = '' and num = 0. Upon ']', pop [prevStr, repeat] and set curStr = prevStr + curStr.repeat(repeat)!",
    ],
    approaches: {
      brute: { name: "Flat Regex Innermost Loops", time: "O(maxOut * nests)", space: "O(maxOut)", summary: "Repeatedly scans for inner brackets." },
      optimal: { name: "Parent-Context Frame Stack", time: "O(outputLen)", space: "O(outputLen)", summary: "Single pass pushing/popping prefix string and repeat count on bracket boundaries." },
      pitfall: "Reading only 1 character for digits fails multi-digit counts like '10[a]'!",
    },
    dryRun: {
      title: 's = "3[a2[c]]"',
      columns: ["Char", "num / curStr", "Stack Event"],
      steps: [
        ["'3', '['", "push ('', 3)", "curStr='', num=0"],
        ["'a', '2', '['", "push ('a', 2)", "curStr='', num=0"],
        ["'c', ']'", "pop ('a',2) -> 'acc'", "[('', 3)]"],
        ["']'", "pop ('',3) -> 'accaccacc'", "Done!"],
      ],
    },
    starter: {
      javascript: `function decodeNestedString(s) {\n  \n}`,
      c: `char* decodeNestedString(char* s) { return s; }`,
      python: `def decode_nested_string(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function decodeNestedString(s) {
  const st = [];
  let cur = "", num = 0;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + Number(ch);
    } else if (ch === "[") {
      st.push([cur, num]);
      cur = "";
      num = 0;
    } else if (ch === "]") {
      const [prev, k] = st.pop();
      cur = prev + cur.repeat(k);
    } else {
      cur += ch;
    }
  }
  return cur;
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* decodeNestedString(char* s) {
    int n = strlen(s);
    char* strSt[64];
    int numSt[64], top = 0, num = 0;
    int cap = 1024;
    char* cur = (char*)calloc(cap, 1);
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch >= '0' && ch <= '9') {
            num = num * 10 + (ch - '0');
        } else if (ch == '[') {
            strSt[top] = cur;
            numSt[top] = num;
            top++;
            num = 0;
            cur = (char*)calloc(cap, 1);
        } else if (ch == ']') {
            top--;
            char* prev = strSt[top];
            int k = numSt[top];
            int pLen = strlen(prev), cLen = strlen(cur);
            int need = pLen + k * cLen + 1;
            if (need > cap) cap = need * 2;
            char* next = (char*)malloc(cap);
            memcpy(next, prev, pLen);
            for (int r = 0; r < k; r++) memcpy(next + pLen + r * cLen, cur, cLen);
            next[pLen + k * cLen] = '\\0';
            free(prev); free(cur);
            cur = next;
        } else {
            int l = strlen(cur);
            if (l + 2 >= cap) { cap *= 2; cur = (char*)realloc(cur, cap); }
            cur[l] = ch; cur[l + 1] = '\\0';
        }
    }
    return cur;
}`,
      python: `def decode_nested_string(s: str) -> str:
    st = []
    cur = ""
    num = 0
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "[":
            st.append((cur, num))
            cur, num = "", 0
        elif ch == "]":
            prev, k = st.pop()
            cur = prev + cur * k
        else:
            cur += ch
    return cur`,
    },
    testCases: [
      { label: "Sample 1", args: ["3[a]2[bc]"], expected: "aaabcbc", inputDisplay: 's="3[a]2[bc]"' },
      { label: "Sample 2", args: ["3[a2[c]]"], expected: "accaccacc", inputDisplay: 's="3[a2[c]]"' },
      { label: "Multi Digit", args: ["10[a]"], expected: "aaaaaaaaaa", inputDisplay: 's="10[a]"' },
      { label: "Suffix Tail", args: ["2[abc]3[cd]ef"], expected: "abcabccdcdcdef", inputDisplay: 's="2[abc]3[cd]ef"', hidden: true },
      { label: "No Brackets", args: ["cnat"], expected: "cnat", inputDisplay: 's="cnat"', hidden: true },
      { label: "Nested Empty Prefix", args: ["2[2[y]pq4[2[jk]e1[f]]]"], expected: "yypqjkjkefjkjkefjkjkefjkjkefyypqjkjkefjkjkefjkjkefjkjkef", inputDisplay: 's="2[2[y]pq...]"', hidden: true },
    ],
    mcq: {
      question: "What gets pushed onto the stack when encountering '['?",
      options: [
        "Both the already-built prefix curStr before '[' AND the parsed repeat integer num",
        "Only '[' character",
        "Only the first character inside '['",
        "Final string length",
      ],
      answer: "Both the already-built prefix curStr before '[' AND the parsed repeat integer num",
      explanation: "Saving parent context lets inner blocks parse cleanly in fresh curStr and glue seamlessly back on ']'!",
    },
  },
  {
    slug: "basic-calculator-two",
    moduleSlug: MOD3,
    title: "Basic Calculator II (+, -, *, / Precedence)",
    trackTag: "CNAT Code · Operator Precedence Stack",
    difficulty: "Medium",
    pattern: "Deferred Add Stack / Immediate Mul-Div",
    companies: ["Meta", "Google", "DoorDash"],
    acceptance: "45%",
    fnName: "calculateExprTwo",
    compareMode: "exact",
    statement: "Given a string s representing a valid mathematical expression with non-negative integers, '+', '-', '*', '/', and optional spaces (NO parentheses), evaluate and return its integer value. Integer division truncates toward ZERO (e.g. -3 / 2 = -1).",
    examples: [
      { input: 's = "3+2*2"', output: "7", explanation: "* has higher precedence -> 3 + 4 = 7." },
      { input: 's = " 14 - 3 / 2 "', output: "13", explanation: "3/2 = 1 -> 14 - 1 = 13." },
    ],
    constraints: ["1 <= s.length <= 3 * 10^5", "Truncate division toward zero via Math.trunc."],
    hints: [
      "Track the PREVIOUS operator op (initially '+') whenever a full number finishes or at string end!",
      "Push +num for '+', -num for '-', and IMMEDIATELY pop top * num or Math.trunc(top / num) for '*' and '/'!",
    ],
    approaches: {
      brute: { name: "Shunting-Yard Infix->Postfix", time: "O(n)", space: "O(n)", summary: "Full RPN conversion, works well too." },
      optimal: { name: "Deferred Precedence Stack", time: "O(n)", space: "O(n)", summary: "High precedence * and / compute eagerly on stack top; + and - stack signed terms to sum at end." },
      pitfall: "Using Math.floor(-3 / 2) = -2 instead of Math.trunc(-3 / 2) = -1 violates C-style toward-zero division!",
    },
    dryRun: {
      title: 's = "3+2*2"',
      columns: ["Token Finish", "Prev Op", "Stack Action", "Stack"],
      steps: [
        ["num=3 (at '+')", "'+'", "Push +3; prev='+'", "[3]"],
        ["num=2 (at '*')", "'+'", "Push +2; prev='*'", "[3, 2]"],
        ["num=2 (end)", "'*'", "Pop 2 * 2 -> Push 4", "[3, 4] -> Sum 7"],
      ],
    },
    starter: {
      javascript: `function calculateExprTwo(s) {\n  \n}`,
      c: `int calculateExprTwo(char* s) { return 0; }`,
      python: `def calculate_expr_two(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function calculateExprTwo(s) {
  const st = [];
  let num = 0, op = "+";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch >= "0" && ch <= "9") num = num * 10 + Number(ch);
    if ((ch !== " " && (ch < "0" || ch > "9")) || i === s.length - 1) {
      if (op === "+") st.push(num);
      else if (op === "-") st.push(-num);
      else if (op === "*") st.push(st.pop() * num);
      else if (op === "/") st.push(Math.trunc(st.pop() / num));
      op = ch;
      num = 0;
    }
  }
  return st.reduce((a, b) => a + b, 0);
}`,
      c: `#include <stdlib.h>
#include <string.h>
int calculateExprTwo(char* s) {
    int n = strlen(s);
    long long* st = (long long*)malloc(sizeof(long long) * (n + 1));
    int top = 0;
    long long num = 0;
    char op = '+';
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch >= '0' && ch <= '9') num = num * 10 + (ch - '0');
        if ((ch != ' ' && (ch < '0' || ch > '9')) || i == n - 1) {
            if (op == '+') st[top++] = num;
            else if (op == '-') st[top++] = -num;
            else if (op == '*') st[top - 1] *= num;
            else if (op == '/') st[top - 1] /= num;
            op = ch;
            num = 0;
        }
    }
    long long ans = 0;
    for (int i = 0; i < top; i++) ans += st[i];
    free(st);
    return (int)ans;
}`,
      python: `def calculate_expr_two(s: str) -> int:
    st = []
    num = 0
    op = "+"
    for i, ch in enumerate(s):
        if ch.isdigit():
            num = num * 10 + int(ch)
        if (not ch.isdigit() and ch != " ") or i == len(s) - 1:
            if op == "+":
                st.append(num)
            elif op == "-":
                st.append(-num)
            elif op == "*":
                st.append(st.pop() * num)
            elif op == "/":
                st.append(int(st.pop() / num))
            op = ch
            num = 0
    return sum(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["3+2*2"], expected: 7, inputDisplay: 's="3+2*2"' },
      { label: "Sample 2", args: [" 14 - 3 / 2 "], expected: 13, inputDisplay: 's=" 14 - 3 / 2 "' },
      { label: "Neg Truncate", args: ["14-3/2*2"], expected: 12, inputDisplay: 's="14-3/2*2"' },
      { label: "Chain Div", args: ["100/10/2"], expected: 5, inputDisplay: 's="100/10/2"', hidden: true },
      { label: "Trailing Spaces", args: [" 3/2 "], expected: 1, inputDisplay: 's=" 3/2 "', hidden: true },
      { label: "Single Int", args: ["2048"], expected: 2048, inputDisplay: 's="2048"', hidden: true },
    ],
    mcq: {
      question: "In Python or JS, why write int(a / b) or Math.trunc(a / b) instead of // or Math.floor?",
      options: [
        "Floor rounds -1.5 down to -2, whereas standard integer division toward zero produces -1",
        "Math.floor does not work on positive numbers",
        "// overflows integers",
        "Truncation skips spaces",
      ],
      answer: "Floor rounds -1.5 down to -2, whereas standard integer division toward zero produces -1",
      explanation: "With signed stack values like -3 / 2, Python's // yields -2 while int(-3 / 2) truncates toward 0 (-1)!",
    },
  },
  {
    slug: "basic-calculator-with-parens",
    moduleSlug: MOD3,
    title: "Basic Calculator I (+, -, Unary Minus & Parentheses)",
    trackTag: "CNAT Code · Hard Nested Sign Stack",
    difficulty: "Hard",
    pattern: "Result + Sign Scope Stack",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "44%",
    fnName: "calculateExprParens",
    compareMode: "exact",
    statement: "Given a string s representing a valid expression with integers, '+', '-', '(', ')', and spaces (note unary minus like '- (3 + 2)' IS valid!), evaluate and return the integer value without using eval().",
    examples: [
      { input: 's = "(1+(4+5+2)-3)+(6+8)"', output: "23", explanation: "(1+11-3) + 14 = 23." },
      { input: 's = "-(3 + 2)"', output: "-5", explanation: "Sign stack negates the entire enclosed group sum." },
    ],
    constraints: ["1 <= s.length <= 3 * 10^5", "Only +, -, (, ), digits, spaces."],
    hints: [
      "Keep res (running sum in current parens), sign (+1 or -1), and stack saving outer [res, sign] whenever entering '('!",
      "Flush active num into res += sign * num whenever seeing '+', '-', or ')'; on ')' restore prevSign and prevRes cleanly!",
    ],
    approaches: {
      brute: { name: "Recursive Descent Parser", time: "O(n)", space: "O(n)", summary: "Call stack holds frames." },
      optimal: { name: "Iterative [prevRes, prevSign] Stack", time: "O(n)", space: "O(n)", summary: "Zero recursion overhead; handles unary '-' seamlessly because num starts 0." },
      pitfall: "Forgetting to flush remaining trailing number AFTER the loop finishes (res + sign * num) drops the last integer!",
    },
    dryRun: {
      title: 's = "2 - (1 + 3)"',
      columns: ["Char", "res", "sign", "Stack"],
      steps: [
        ["'2', '-'", "2", "-1", "[]"],
        ["'('", "0 (reset)", "1", "[2, -1]"],
        ["'1 + 3', ')'", "4 -> 2 + (-1)*4", "-2", "[] -> Return -2"],
      ],
    },
    starter: {
      javascript: `function calculateExprParens(s) {\n  \n}`,
      c: `int calculateExprParens(char* s) { return 0; }`,
      python: `def calculate_expr_parens(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function calculateExprParens(s) {
  const st = [];
  let res = 0, num = 0, sign = 1;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + Number(ch);
    } else if (ch === "+" || ch === "-") {
      res += sign * num;
      num = 0;
      sign = ch === "+" ? 1 : -1;
    } else if (ch === "(") {
      st.push(res, sign);
      res = 0;
      sign = 1;
    } else if (ch === ")") {
      res += sign * num;
      num = 0;
      const prevSign = st.pop();
      const prevRes = st.pop();
      res = prevRes + prevSign * res;
    }
  }
  return res + sign * num;
}`,
      c: `#include <stdlib.h>
#include <string.h>
int calculateExprParens(char* s) {
    int n = strlen(s);
    long long* st = (long long*)malloc(sizeof(long long) * (2 * n + 4));
    int top = 0;
    long long res = 0, num = 0, sign = 1;
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch >= '0' && ch <= '9') {
            num = num * 10 + (ch - '0');
        } else if (ch == '+' || ch == '-') {
            res += sign * num;
            num = 0;
            sign = (ch == '+') ? 1 : -1;
        } else if (ch == '(') {
            st[top++] = res;
            st[top++] = sign;
            res = 0;
            sign = 1;
        } else if (ch == ')') {
            res += sign * num;
            num = 0;
            long long prevSign = st[--top];
            long long prevRes = st[--top];
            res = prevRes + prevSign * res;
        }
    }
    long long ans = res + sign * num;
    free(st);
    return (int)ans;
}`,
      python: `def calculate_expr_parens(s: str) -> int:
    st = []
    res = num = 0
    sign = 1
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in "+-":
            res += sign * num
            num = 0
            sign = 1 if ch == "+" else -1
        elif ch == "(":
            st.append(res)
            st.append(sign)
            res, sign = 0, 1
        elif ch == ")":
            res += sign * num
            num = 0
            res = st.pop() * res + st.pop()
    return res + sign * num`,
    },
    testCases: [
      { label: "Sample 1", args: ["(1+(4+5+2)-3)+(6+8)"], expected: 23, inputDisplay: 's="(1+(4+5+2)-3)+(6+8)"' },
      { label: "Unary Outside", args: ["-(3 + 2)"], expected: -5, inputDisplay: 's="-(3 + 2)"' },
      { label: "Nested Neg", args: ["2-(5-6)"], expected: 3, inputDisplay: 's="2-(5-6)"' },
      { label: "Unary Start", args: ["-2+1"], expected: -1, inputDisplay: 's="-2+1"', hidden: true },
      { label: "Simple Addition", args: ["1 + 1"], expected: 2, inputDisplay: 's="1 + 1"', hidden: true },
      { label: "Multi Nested", args: ["1-(2-(3-(4)))"], expected: -2, inputDisplay: 's="1-(2-(3-(4)))"', hidden: true },
    ],
    mcq: {
      question: "How does this algorithm handle unary negation like '-(3 + 2)' with no special unary branch?",
      options: [
        "Initial num is 0 so '-' sets res += 1*0 and flips sign = -1; '(' pushes [0, -1], flipping enclosed sum to -5",
        "It replaces '-' with '0-' first",
        "Unary negation requires multiplication stack",
        "Parentheses flip sign automatically",
      ],
      answer: "Initial num is 0 so '-' sets res += 1*0 and flips sign = -1; '(' pushes [0, -1], flipping enclosed sum to -5",
      explanation: "Because num starts at 0, treating unary '-' identically to binary '0 - ...' works automatically!",
    },
  },
  {
    slug: "exclusive-time-of-functions",
    moduleSlug: MOD3,
    title: "Exclusive Time of Functions (Call Stack Profiler)",
    trackTag: "CNAT Code · Execution Call-Stack Trace",
    difficulty: "Medium",
    pattern: "Call Stack + Timestamp Delta",
    companies: ["Meta", "Google", "LinkedIn"],
    acceptance: "64%",
    fnName: "exclusiveTimeFuncs",
    compareMode: "exact",
    statement: "On a single-threaded CPU executing n functions (0 to n-1), you receive chronological logs formatted \"func_id:start|end:timestamp\". Note: 'start' happens at the BEGINNING of timestamp t, whereas 'end' finishes at the END of timestamp t (so duration includes t). Return an array holding each function's exclusive CPU time (excluding nested callees).",
    examples: [
      { input: 'n = 2, logs = ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]', output: "[3, 4]", explanation: "Func 0 runs [0..1] (2 units) and [6..6] (1 unit) = 3. Func 1 runs [2..5] = 4." },
      { input: 'n = 1, logs = ["0:start:0", "0:end:0"]', output: "[1]", explanation: "Starts start of 0, ends end of 0 -> 1 unit." },
    ],
    constraints: ["1 <= n <= 100", "Every call properly nests start/end LIFO."],
    hints: [
      "Track active call-stack of function IDs plus prevTime!",
      "On 'start:t': if a parent sits on top of stack, credit (t - prevTime) to parent, push id, set prevTime = t. On 'end:t': credit (t - prevTime + 1) to popped id, and set prevTime = t + 1!",
    ],
    approaches: {
      brute: { name: "Tick Timeline Simulation", time: "O(maxT)", space: "O(maxT)", summary: "Fails when timestamp reaches 10^9!" },
      optimal: { name: "Call Stack + prevTime Pointer", time: "O(logs.length)", space: "O(logs.length)", summary: "Discrete event interval credits." },
      pitfall: "Forgetting the +1 at 'end:t' (both credit duration AND prevTime = t + 1) creates off-by-one boundary bugs!",
    },
    dryRun: {
      title: 'n=2, logs=["0:start:0", "1:start:2", "1:end:5", "0:end:6"]',
      columns: ["Log", "Call Stack Top Credit", "prevTime", "ans"],
      steps: [
        ["0:start:0", "-", "0", "[0, 0]"],
        ["1:start:2", "ans[0] += 2 - 0 = 2", "2", "[2, 0]"],
        ["1:end:5", "ans[1] += 5 - 2 + 1 = 4", "6", "[2, 4]"],
        ["0:end:6", "ans[0] += 6 - 6 + 1 = 1", "7", "[3, 4]"],
      ],
    },
    starter: {
      javascript: `function exclusiveTimeFuncs(n, logs) {\n  \n}`,
      c: `#include <stdlib.h>\nint* exclusiveTimeFuncs(int n, char** logs, int logsSize, int* returnSize) { *returnSize = n; return NULL; }`,
      python: `def exclusive_time_funcs(n: int, logs: list[str]) -> list[int]:\n    return [0] * n`,
    },
    solution: {
      javascript: `function exclusiveTimeFuncs(n, logs) {
  const res = new Array(n).fill(0);
  const st = [];
  let prev = 0;
  for (const log of logs) {
    const [idStr, type, tStr] = log.split(":");
    const id = Number(idStr), t = Number(tStr);
    if (type === "start") {
      if (st.length > 0) res[st[st.length - 1]] += t - prev;
      st.push(id);
      prev = t;
    } else {
      res[st.pop()] += t - prev + 1;
      prev = t + 1;
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
#include <stdio.h>
#include <string.h>
int* exclusiveTimeFuncs(int n, char** logs, int logsSize, int* returnSize) {
    int* res = (int*)calloc(n, sizeof(int));
    int* st = (int*)malloc(sizeof(int) * (logsSize + 1));
    int top = 0, prev = 0;
    for (int i = 0; i < logsSize; i++) {
        int id, t;
        char type[10];
        sscanf(logs[i], "%d:%[^:]:%d", &id, type, &t);
        if (type[0] == 's') {
            if (top > 0) res[st[top - 1]] += t - prev;
            st[top++] = id;
            prev = t;
        } else {
            res[st[--top]] += t - prev + 1;
            prev = t + 1;
        }
    }
    free(st);
    *returnSize = n;
    return res;
}`,
      python: `def exclusive_time_funcs(n: int, logs: list[str]) -> list[int]:
    res = [0] * n
    st = []
    prev = 0
    for log in logs:
        id_s, kind, t_s = log.split(":")
        fid, t = int(id_s), int(t_s)
        if kind == "start":
            if st:
                res[st[-1]] += t - prev
            st.append(fid)
            prev = t
        else:
            res[st.pop()] += t - prev + 1
            prev = t + 1
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [2, ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]], expected: [3, 4], inputDisplay: "n=2, nested 0 and 1" },
      { label: "Sample 2", args: [1, ["0:start:0", "0:end:0"]], expected: [1], inputDisplay: 'n=1, ["0:start:0","0:end:0"]' },
      { label: "Recursive Reentry", args: [1, ["0:start:0", "0:start:2", "0:end:5", "0:start:6", "0:end:6", "0:end:7"]], expected: [8], inputDisplay: "n=1, recursive calls" },
      { label: "Two Recursive", args: [2, ["0:start:0", "0:start:2", "0:end:5", "1:start:6", "1:end:6", "0:end:7"]], expected: [7, 1], inputDisplay: "n=2, recursive 0 + leaf 1", hidden: true },
      { label: "Sequential Calls", args: [2, ["0:start:0", "0:end:1", "1:start:2", "1:end:4"]], expected: [2, 3], inputDisplay: "n=2, sequential calls", hidden: true },
      { label: "Three Deep", args: [3, ["0:start:0", "1:start:1", "2:start:2", "2:end:2", "1:end:3", "0:end:4"]], expected: [2, 2, 1], inputDisplay: "n=3, 3-level deep call", hidden: true },
    ],
    mcq: {
      question: "On 'end:t', why set prevTime = t + 1 instead of t?",
      options: [
        "'end:t' occupies up through the END of second t, so the parent resumes at the START of second t + 1",
        "To skip idle CPU ticks",
        "Because timestamps start at 1",
        "To prevent overflow",
      ],
      answer: "'end:t' occupies up through the END of second t, so the parent resumes at the START of second t + 1",
      explanation: "'start:t' marks beginning boundary [t, ...), while 'end:t' marks inclusive end [..., t+1)!",
    },
  },
  {
    slug: "asteroid-collision",
    moduleSlug: MOD3,
    title: "Asteroid Collision (Signed Direction Stack)",
    trackTag: "CNAT Code · Collision Simulation Stack",
    difficulty: "Medium",
    pattern: "Positive Right vs Negative Left Stack",
    companies: ["Google", "Meta", "DoorDash"],
    acceptance: "45%",
    fnName: "asteroidCollision",
    compareMode: "exact",
    statement: "You have asteroids in a row: absolute value is size, sign is direction (+ moves RIGHT, - moves LEFT). Equal speed means collisions happen ONLY when a right-moving asteroid sits left of an incoming left-moving one. Larger survives, equal sizes explode both, smaller explodes. Return surviving asteroids.",
    examples: [
      { input: "asteroids = [5, 10, -5]", output: "[5, 10]", explanation: "10 destroys -5; 5 and 10 both move right never meeting." },
      { input: "asteroids = [8, -8]", output: "[]", explanation: "Equal magnitudes destroy each other." },
    ],
    constraints: ["2 <= asteroids.length <= 10^4", "asteroids[i] !== 0"],
    hints: [
      "Left-moving '-' AFTER right-moving '+' collides; right-moving '+' AFTER '-' moves AWAY from each other and NEVER collides!",
      "When incoming a < 0, keep exploding st[top] > 0 while st[top] < -a; stop on empty, st[top] < 0, st[top] === -a (both die!), or st[top] > -a!",
    ],
    approaches: {
      brute: { name: "Repeated Pair Scan", time: "O(n^2)", space: "O(n)", summary: "Repeatedly scans neighbors." },
      optimal: { name: "Directional Collision Stack", time: "O(n)", space: "O(n)", summary: "Each asteroid enters stack at most once and explodes at most once -> strict O(n)." },
      pitfall: "Colliding -8 followed by +8 ([-8, 8])—they fly apart in opposite directions and do NOT collide!",
    },
    dryRun: {
      title: "asteroids = [10, 2, -5]",
      columns: ["Incoming", "Stack Top", "Collision Outcome", "Stack"],
      steps: [
        ["10, 2", "-", "Rightward -> push", "[10, 2]"],
        ["-5", "2 (right)", "|-5| > 2 -> 2 explodes!", "[10]"],
        ["-5 (continues)", "10 (right)", "10 > |-5| -> -5 dies", "[10]"],
      ],
    },
    starter: {
      javascript: `function asteroidCollision(asteroids) {\n  \n}`,
      c: `#include <stdlib.h>\nint* asteroidCollision(int* asteroids, int n, int* returnSize) { *returnSize = 0; return NULL; }`,
      python: `def asteroid_collision(asteroids: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function asteroidCollision(asteroids) {
  const st = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && a < 0 && st.length > 0 && st[st.length - 1] > 0) {
      const top = st[st.length - 1];
      if (top < -a) {
        st.pop();
      } else if (top === -a) {
        st.pop();
        alive = false;
      } else {
        alive = false;
      }
    }
    if (alive) st.push(a);
  }
  return st;
}`,
      c: `#include <stdlib.h>
int* asteroidCollision(int* asteroids, int n, int* returnSize) {
    int* st = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        int a = asteroids[i], alive = 1;
        while (alive && a < 0 && top > 0 && st[top - 1] > 0) {
            if (st[top - 1] < -a) top--;
            else if (st[top - 1] == -a) { top--; alive = 0; }
            else alive = 0;
        }
        if (alive) st[top++] = a;
    }
    *returnSize = top;
    return st;
}`,
      python: `def asteroid_collision(asteroids: list[int]) -> list[int]:
    st = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and st and st[-1] > 0:
            if st[-1] < -a:
                st.pop()
            elif st[-1] == -a:
                st.pop()
                alive = False
            else:
                alive = False
        if alive:
            st.append(a)
    return st`,
    },
    testCases: [
      { label: "Sample 1", args: [[5, 10, -5]], expected: [5, 10], inputDisplay: "asteroids=[5,10,-5]" },
      { label: "Sample 2", args: [[8, -8]], expected: [], inputDisplay: "asteroids=[8,-8]" },
      { label: "Diverging Pair", args: [[-2, -1, 1, 2]], expected: [-2, -1, 1, 2], inputDisplay: "asteroids=[-2,-1,1,2]" },
      { label: "Chain Destroy", args: [[10, 2, -5]], expected: [10], inputDisplay: "asteroids=[10,2,-5]", hidden: true },
      { label: "Small Swept", args: [[1, 2, 3, -10]], expected: [-10], inputDisplay: "asteroids=[1,2,3,-10]", hidden: true },
      { label: "All Left", args: [[-5, -2, -9]], expected: [-5, -2, -9], inputDisplay: "asteroids=[-5,-2,-9]", hidden: true },
    ],
    mcq: {
      question: "Under which exact directional sign condition can stack top collide with incoming asteroid a?",
      options: [
        "st[top] > 0 AND a < 0 (rightward survivor ahead of incoming leftward)",
        "Any opposite signs (st[top] * a < 0)",
        "Both negative",
        "Whenever |st[top]| === |a|",
      ],
      answer: "st[top] > 0 AND a < 0 (rightward survivor ahead of incoming leftward)",
      explanation: "If st[top] < 0 and a > 0, the left one already flew past left while the right one flies right—zero intersection!",
    },
  },
  {
    slug: "clear-digits-stack",
    moduleSlug: MOD3,
    title: "Clear Digits (Delete Digit & Nearest Non-Digit)",
    trackTag: "CNAT Code · Pop-on-Digit Stack",
    difficulty: "Easy",
    pattern: "Backtracking Character Stack",
    companies: ["Google", "Amazon", "Adobe"],
    acceptance: "81%",
    fnName: "clearDigitsStr",
    compareMode: "exact",
    statement: "You are given a string s containing lowercase letters and digits. Repeatedly pick the leftmost digit, and delete BOTH that digit and the closest non-digit character strictly to its left. Return the remaining string after removing all digits.",
    examples: [
      { input: 's = "cb34"', output: '""', explanation: "'3' deletes 'b' -> \"c4\" -> '4' deletes 'c' -> \"\"." },
      { input: 's = "abc"', output: '"abc"', explanation: "No digits to trigger deletion." },
    ],
    constraints: ["1 <= s.length <= 100", "It is guaranteed possible to delete all digits."],
    hints: [
      "Push letters onto a stack; whenever a digit arrives, simply pop the top letter!",
      "At the end join all surviving letters cleanly.",
    ],
    approaches: {
      brute: { name: "Repeatedly Splice Digit Pairs", time: "O(n^2)", space: "O(n)", summary: "Mutates string multiple passes." },
      optimal: { name: "Letter Stack + Pop on Digit", time: "O(n)", space: "O(n)", summary: "Top of letter stack is ALWAYS the nearest surviving non-digit to the left!" },
      pitfall: "Trying to store digits on stack breaks chain erasures like 'cb34' where '4' deletes 'c'!",
    },
    dryRun: {
      title: 's = "cb34"',
      columns: ["Char", "Is Digit?", "Action", "Stack"],
      steps: [
        ["'c', 'b'", "No", "Push letters", "['c', 'b']"],
        ["'3'", "Yes", "Pop 'b'", "['c']"],
        ["'4'", "Yes", "Pop 'c'", '[] -> ""'],
      ],
    },
    starter: {
      javascript: `function clearDigitsStr(s) {\n  \n}`,
      c: `char* clearDigitsStr(char* s) { return s; }`,
      python: `def clear_digits_str(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function clearDigitsStr(s) {
  const st = [];
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      if (st.length > 0) st.pop();
    } else {
      st.push(ch);
    }
  }
  return st.join("");
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* clearDigitsStr(char* s) {
    int n = strlen(s), top = 0;
    char* res = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            if (top > 0) top--;
        } else {
            res[top++] = s[i];
        }
    }
    res[top] = '\\0';
    return res;
}`,
      python: `def clear_digits_str(s: str) -> str:
    st = []
    for ch in s:
        if ch.isdigit():
            if st:
                st.pop()
        else:
            st.append(ch)
    return "".join(st)`,
    },
    testCases: [
      { label: "Sample 1", args: ["cb34"], expected: "", inputDisplay: 's="cb34"' },
      { label: "Sample 2", args: ["abc"], expected: "abc", inputDisplay: 's="abc"' },
      { label: "Interleaved", args: ["a1b2c"], expected: "c", inputDisplay: 's="a1b2c"' },
      { label: "Mixed Surviving", args: ["ab1cd23"], expected: "a", inputDisplay: 's="ab1cd23"', hidden: true },
      { label: "Prefix Safe", args: ["xy9z"], expected: "xz", inputDisplay: 's="xy9z"', hidden: true },
      { label: "Double Back", args: ["abcd12"], expected: "ab", inputDisplay: 's="abcd12"', hidden: true },
    ],
    mcq: {
      question: "Why does the stack NEVER need to push digit characters?",
      options: [
        "Every digit gets cancelled immediately on arrival alongside top of letter stack",
        "Digits are converted into counts",
        "Digits only sit at the end",
        "Numbers pop two letters at once",
      ],
      answer: "Every digit gets cancelled immediately on arrival alongside top of letter stack",
      explanation: "Because leftmost digits delete immediately, no digit ever survives to be deleted by a later digit!",
    },
  },
  {
    slug: "min-swaps-balanced-brackets",
    moduleSlug: MOD3,
    title: "Minimum Swaps to Make String Balanced",
    trackTag: "CNAT Code · Peak Unmatched Stack",
    difficulty: "Medium",
    pattern: "Math.ceil(maxUnmatchedClose / 2)",
    companies: ["Meta", "Amazon", "Adobe"],
    acceptance: "77%",
    fnName: "minSwapsBalanced",
    compareMode: "exact",
    statement: "Given a 0-indexed string s of even length containing EXACTLY n/2 '[' and n/2 ']' characters, return the minimum number of arbitrary two-character swaps needed to make s balanced.",
    examples: [
      { input: 's = "][]["', output: "1", explanation: "Swap index 0 and 3 -> '[[]]'" },
      { input: 's = "]]][[["', output: "2", explanation: "Swapping ends once fixes 2 unmatched pairs simultaneously -> 2 swaps." },
    ],
    constraints: ["2 <= s.length <= 10^6", "Equal count of '[' and ']'."],
    hints: [
      "Cancel out all already-valid pairs '[]' using stack depth; only an inverted staircase ']]]...[[[' with k unmatched ']' remains!",
      "Swapping one outer ']' with an outer '[' balances TWO unmatched pairs at once -> answer is Math.ceil(maxImbalance / 2) = Math.floor((unmatched + 1) / 2)!",
    ],
    approaches: {
      brute: { name: "Simulate Greedy Swaps", time: "O(n)", space: "O(n)", summary: "Finds matching '[' from right." },
      optimal: { name: "Track Max Unmatched Close Prefix", time: "O(n)", space: "O(1)", summary: "Compute max(-balance) or remaining stack open count -> (unmatched + 1) >> 1." },
      pitfall: "Dividing unmatched by 2 without ceiling (e.g. Math.floor(1 / 2) = 0 on '][') fails odd unmatched counts!",
    },
    dryRun: {
      title: 's = "]]][[["',
      columns: ["Idx", "Unclosed '[' open", "Unmatched ']' debt", "Formula"],
      steps: [
        ["0..2 (']]]')", "0", "3", "-"],
        ["3..5 ('[[[')", "3", "still max debt = 3", "ceil(3 / 2) = 2 swaps"],
      ],
    },
    starter: {
      javascript: `function minSwapsBalanced(s) {\n  \n}`,
      c: `int minSwapsBalanced(char* s) { return 0; }`,
      python: `def min_swaps_balanced(s: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minSwapsBalanced(s) {
  let open = 0;
  for (const ch of s) {
    if (ch === "[") open++;
    else if (open > 0) open--;
  }
  return Math.floor((open + 1) / 2);
}`,
      c: `#include <string.h>
int minSwapsBalanced(char* s) {
    int open = 0, n = strlen(s);
    for (int i = 0; i < n; i++) {
        if (s[i] == '[') open++;
        else if (open > 0) open--;
    }
    return (open + 1) / 2;
}`,
      python: `def min_swaps_balanced(s: str) -> int:
    open_cnt = 0
    for ch in s:
        if ch == "[":
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
    return (open_cnt + 1) // 2`,
    },
    testCases: [
      { label: "Sample 1", args: ["][]["], expected: 1, inputDisplay: 's="][]["' },
      { label: "Sample 2", args: ["]]][[["], expected: 2, inputDisplay: 's="]]][[["' },
      { label: "Already Balanced", args: ["[]"], expected: 0, inputDisplay: 's="[]"' },
      { label: "Single Swap", args: ["]["], expected: 1, inputDisplay: 's="]["', hidden: true },
      { label: "Four Inverted", args: ["]]]][[[["], expected: 2, inputDisplay: 's="]]]][[[["', hidden: true },
      { label: "Nested Valid", args: ["[[][]]"], expected: 0, inputDisplay: 's="[[][]]"', hidden: true },
    ],
    mcq: {
      question: "Why does ONE swap fix up to TWO mismatched bracket pairs in ']]]][[[['?",
      options: [
        "Swapping outer ']'[1] with '['[-2] resolves both inner '][' and outer '][' inversions simultaneously -> 4 unmatched pairs fix in 2 swaps",
        "Each swap deletes 2 chars",
        "Swaps only move adjacent characters",
        "Equal counts mean half are sorted",
      ],
      answer: "Swapping outer ']'[1] with '['[-2] resolves both inner '][' and outer '][' inversions simultaneously -> 4 unmatched pairs fix in 2 swaps",
      explanation: "Pairing index 1 with n-2 turns ']]]][[[[' into '[][][][]' cleanly when swapped in groups of 2!",
    },
  },
  {
    slug: "check-word-valid-after-substitutions",
    moduleSlug: MOD3,
    title: "Check If Word Is Valid After Substitutions (abc)",
    trackTag: "CNAT Code · Triplet Collapse Stack",
    difficulty: "Medium",
    pattern: "3-Char Pattern Collapse Stack",
    companies: ["Google", "Amazon", "Adobe"],
    acceptance: "59%",
    fnName: "isValidSubstitutionsABC",
    compareMode: "exact",
    statement: "Given a string s containing 'a', 'b', 'c', return true if s can be built starting from empty string \"\" by repeatedly inserting the substring \"abc\" at any position. Equivalently, s collapses down to \"\" by deleting \"abc\" chunks.",
    examples: [
      { input: 's = "aabcbc"', output: "true", explanation: '"abc" inside splits "a" + "abc" + "bc" -> "abc" -> "".' },
      { input: 's = "abccba"', output: "false", explanation: 'No contiguous "abc" remains after one collapse.' },
    ],
    constraints: ["1 <= s.length <= 2 * 10^4", "Characters are strictly 'a', 'b', or 'c'."],
    hints: [
      "Every time 'c' is pushed onto the stack, inspect whether top-2 and top-1 below it are 'a' and 'b'!",
      "If stack ends with ['a', 'b', 'c'] (or check top-2 === 'a' && top-1 === 'b' BEFORE pushing 'c'), pop both and discard 'c'!",
    ],
    approaches: {
      brute: { name: 'Repeated s.replace("abc", "")', time: "O(n^2)", space: "O(n)", summary: "Rescans repeatedly." },
      optimal: { name: "Instant 'abc' Pop Stack", time: "O(n)", space: "O(n)", summary: "Pop 'b' & 'a' right when 'c' closes an ['a','b','c'] suffix." },
      pitfall: "Forgetting to check st.length === 0 at end fails inputs like 'ab'!",
    },
    dryRun: {
      title: 's = "aabcbc"',
      columns: ["Char", "Stack Top?", "Action", "Stack"],
      steps: [
        ["'a', 'a', 'b'", "-", "Push", "['a', 'a', 'b']"],
        ["'c'", "Top has 'a','b'", "Pop 'b','a', skip 'c'", "['a']"],
        ["'b', 'c'", "Top has 'a','b'", "Pop -> empty true!", "[]"],
      ],
    },
    starter: {
      javascript: `function isValidSubstitutionsABC(s) {\n  \n}`,
      c: `#include <stdbool.h>\nbool isValidSubstitutionsABC(char* s) { return false; }`,
      python: `def is_valid_substitutions_abc(s: str) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function isValidSubstitutionsABC(s) {
  const st = [];
  for (const ch of s) {
    if (ch === "c") {
      if (st.length < 2 || st[st.length - 1] !== "b" || st[st.length - 2] !== "a") {
        return false;
      }
      st.pop();
      st.pop();
    } else {
      st.push(ch);
    }
  }
  return st.length === 0;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
bool isValidSubstitutionsABC(char* s) {
    int n = strlen(s), top = 0;
    char* st = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (s[i] == 'c') {
            if (top < 2 || st[top - 1] != 'b' || st[top - 2] != 'a') {
                free(st);
                return false;
            }
            top -= 2;
        } else {
            st[top++] = s[i];
        }
    }
    free(st);
    return top == 0;
}`,
      python: `def is_valid_substitutions_abc(s: str) -> bool:
    st = []
    for ch in s:
        if ch == "c":
            if len(st) < 2 or st[-1] != "b" or st[-2] != "a":
                return False
            st.pop()
            st.pop()
        else:
            st.append(ch)
    return len(st) == 0`,
    },
    testCases: [
      { label: "Sample 1", args: ["aabcbc"], expected: true, inputDisplay: 's="aabcbc"' },
      { label: "Sample 2", args: ["abccba"], expected: false, inputDisplay: 's="abccba"' },
      { label: "Nested Multi", args: ["abcabcababcc"], expected: true, inputDisplay: 's="abcabcababcc"' },
      { label: "Incomplete Tail", args: ["ab"], expected: false, inputDisplay: 's="ab"', hidden: true },
      { label: "Wrong Order", args: ["cababc"], expected: false, inputDisplay: 's="cababc"', hidden: true },
      { label: "Exact Single", args: ["abc"], expected: true, inputDisplay: 's="abc"', hidden: true },
    ],
    mcq: {
      question: "Why can we return false immediately whenever 'c' arrives without 'a','b' right below it?",
      options: [
        "'c' MUST sit at the tail of an inserted 'abc' triplet, and nothing later can retroactively insert characters BEFORE 'c'",
        "'c' can never appear twice",
        "Strings always start with 'c'",
        "'b' must follow 'c'",
      ],
      answer: "'c' MUST sit at the tail of an inserted 'abc' triplet, and nothing later can retroactively insert characters BEFORE 'c'",
      explanation: "Like closing parentheses ')', 'c' closes the triplet cleanly—failure to see ['a', 'b'] before it cannot ever be repaired!",
    },
  },
  {
    slug: "implement-queue-using-stacks",
    moduleSlug: MOD3,
    title: "Implement Queue Using Two Stacks (Simulation)",
    trackTag: "CNAT Code · Amortized LIFO-to-FIFO",
    difficulty: "Easy",
    pattern: "In-Stack + Out-Stack Reversal",
    companies: ["Microsoft", "Amazon", "Meta"],
    acceptance: "67%",
    fnName: "simulateQueueTwoStacks",
    compareMode: "exact",
    statement: "Simulate a FIFO Queue powered strictly by TWO LIFO stacks given command arrays ops and vals (ops[i] is \"push\", \"pop\", \"peek\", or \"empty\"). Return an array collecting the return value for each command (\"push\" pushes vals[i] returning null, \"pop\" returns removed front integer, \"peek\" returns front integer, \"empty\" returns boolean).",
    examples: [
      { input: 'ops = ["push","push","peek","pop","empty"], vals = [1, 2, 0, 0, 0]', output: "[null, null, 1, 1, false]", explanation: "First pushed item 1 leaves first cleanly." },
      { input: 'ops = ["empty","push","pop","empty"], vals = [0, 5, 0, 0]', output: "[true, null, 5, true]", explanation: "Queue returns empty=true before push and after pop." },
    ],
    constraints: ["1 <= ops.length <= 100", "Amortized O(1) per operation."],
    hints: [
      "Keep TWO stacks: inStack receives all 'push' calls; outStack serves 'pop' and 'peek'!",
      "ONLY pour inStack -> outStack when outStack is COMPLETELY EMPTY! That flips order once per item -> amortized O(1)!",
    ],
    approaches: {
      brute: { name: "Flip Full Stack on Every Push", time: "O(n) per push", space: "O(n)", summary: "Moves elements twice per push." },
      optimal: { name: "Lazy Pour When outStack Empty", time: "Amortized O(1)", space: "O(n)", summary: "Each integer transfers in -> out strictly ONCE in its lifetime!" },
      pitfall: "Pouring from inStack while outStack STILL has items buries older front items underneath newer ones!",
    },
    dryRun: {
      title: 'ops = ["push","push","peek","pop","empty"], vals = [1,2,0,0,0]',
      columns: ["Op", "inStack", "outStack", "Output"],
      steps: [
        ["push 1, push 2", "[1, 2]", "[]", "null, null"],
        ["peek", "[] (lazy pour!)", "[2, 1] (top 1)", "1"],
        ["pop, empty", "[]", "[2]", "1, false"],
      ],
    },
    starter: {
      javascript: `function simulateQueueTwoStacks(ops, vals) {\n  \n}`,
      c: `#include <stdlib.h>\n// Note JS tests command trace\nint* simulateQueueTwoStacks(char** ops, int* vals, int n, int* rs) { *rs = 0; return NULL; }`,
      python: `def simulate_queue_two_stacks(ops: list[str], vals: list[int]):\n    return []`,
    },
    solution: {
      javascript: `function simulateQueueTwoStacks(ops, vals) {
  const inSt = [], outSt = [], res = [];
  const shift = () => {
    if (outSt.length === 0) {
      while (inSt.length > 0) outSt.push(inSt.pop());
    }
  };
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "push") {
      inSt.push(vals[i]);
      res.push(null);
    } else if (ops[i] === "pop") {
      shift();
      res.push(outSt.pop());
    } else if (ops[i] === "peek") {
      shift();
      res.push(outSt[outSt.length - 1]);
    } else {
      res.push(inSt.length === 0 && outSt.length === 0);
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
#include <stdbool.h>
// Equivalent two-stack logic in pure C structs:
typedef struct { int* inSt; int* outSt; int inTop; int outTop; } MyQueue;
void myQueuePush(MyQueue* q, int x) { q->inSt[q->inTop++] = x; }
static void shiftQ(MyQueue* q) {
    if (q->outTop == 0) while (q->inTop > 0) q->outSt[q->outTop++] = q->inSt[--q->inTop];
}
int myQueuePop(MyQueue* q) { shiftQ(q); return q->outSt[--q->outTop]; }
int myQueuePeek(MyQueue* q) { shiftQ(q); return q->outSt[q->outTop - 1]; }`,
      python: `def simulate_queue_two_stacks(ops: list[str], vals: list[int]):
    in_st, out_st, res = [], [], []
    def shift():
        if not out_st:
            while in_st:
                out_st.append(in_st.pop())
    for op, v in zip(ops, vals):
        if op == "push":
            in_st.append(v)
            res.append(None)
        elif op == "pop":
            shift()
            res.append(out_st.pop())
        elif op == "peek":
            shift()
            res.append(out_st[-1])
        else:
            res.append(not in_st and not out_st)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [["push", "push", "peek", "pop", "empty"], [1, 2, 0, 0, 0]], expected: [null, null, 1, 1, false], inputDisplay: "push 1,2 -> peek, pop, empty" },
      { label: "Sample 2", args: [["empty", "push", "pop", "empty"], [0, 5, 0, 0]], expected: [true, null, 5, true], inputDisplay: "empty -> push 5 -> pop -> empty" },
      { label: "Interleaved Pour", args: [["push", "push", "pop", "push", "pop", "pop"], [10, 20, 0, 30, 0, 0]], expected: [null, null, 10, null, 20, 30], inputDisplay: "push 10,20, pop, push 30, pop x2" },
      { label: "Multiple Peeks", args: [["push", "peek", "push", "peek", "pop"], [7, 0, 8, 0, 0]], expected: [null, 7, null, 7, 7], inputDisplay: "push 7, peek, push 8, peek, pop", hidden: true },
      { label: "FIFO 4 Items", args: [["push", "push", "push", "push", "pop", "pop"], [1, 2, 3, 4, 0, 0]], expected: [null, null, null, null, 1, 2], inputDisplay: "push 1..4 -> pop x2", hidden: true },
      { label: "Drain Then Refill", args: [["push", "pop", "push", "peek"], [9, 0, 4, 0]], expected: [null, 9, null, 4], inputDisplay: "push 9, pop, push 4, peek", hidden: true },
    ],
    mcq: {
      question: "Why MUST shift() only transfer inStack -> outStack when outStack is empty?",
      options: [
        "Waiting until outStack empties keeps older poured elements strictly on top of newly reversed ones AND bounds moves to O(1) amortized",
        "Because pouring breaks JS arrays",
        "So push stays O(n)",
        "Only 1 item can sit in outStack",
      ],
      answer: "Waiting until outStack empties keeps older poured elements strictly on top of newly reversed ones AND bounds moves to O(1) amortized",
      explanation: "Reversing twice yields FIFO order; lazy shifting protects order AND achieves amortized O(1) time!",
    },
  },
  {
    slug: "reverse-substrings-between-parens",
    moduleSlug: MOD3,
    title: "Reverse Substrings Between Each Pair of Parentheses",
    trackTag: "CNAT Code · Nested Segment Reversal Stack",
    difficulty: "Medium",
    pattern: "Stack Frame Save & Reverse (or Portal)",
    companies: ["Meta", "Amazon", "Adobe"],
    acceptance: "71%",
    fnName: "reverseParentheses",
    compareMode: "exact",
    statement: "You are given a balanced string s containing lowercase English letters and parentheses '(' and ')'. Reverse the characters inside each pair of matching parentheses starting from the innermost pair, and return the final string with all parentheses removed.",
    examples: [
      { input: 's = "(u(love)i)"', output: '"iloveu"', explanation: '"love" reverses to "evol" -> "(uevoli)" reverses to "iloveu".' },
      { input: 's = "(ed(et(oc))el)"', output: '"cnatcode"', wait: false },
    ].slice(0, 1).concat([
      { input: 's = "(abcd)"', output: '"dcba"', explanation: "Single paren level reverses all inside." },
    ]),
    constraints: ["0 <= s.length <= 2000", "Parentheses are guaranteed balanced."],
    hints: [
      "As '(' opens, push curStr onto stack and start fresh curStr = ''.",
      "As ')' closes, reverse curStr, then prepend the popped outer string: curStr = st.pop() + reversedCur!",
    ],
    approaches: {
      brute: { name: "Repeatedly Reverse Stack Content", time: "O(n^2)", space: "O(n)", summary: "Clean and plenty fast for n <= 2000." },
      optimal: { name: "Wormhole Portal Pairing Trick", time: "O(n)", space: "O(n)", summary: "Stack-based frame reverse is clear and passes cleanly; wormhole portal swaps direction in O(n)." },
      pitfall: "Appending curStr BEFORE reversing outer prefix mixes up inside-out order!",
    },
    dryRun: {
      title: 's = "(u(love)i)"',
      columns: ["Token", "Inner String", "Stack"],
      steps: [
        ["'(u('", 'cur="love"', '["", "u"]'],
        ["')'", 'rev("love")="evol" -> "uevol"', '[""]'],
        ["'i)'", 'rev("uevoli")="iloveu"', "[] -> \"iloveu\""],
      ],
    },
    starter: {
      javascript: `function reverseParentheses(s) {\n  \n}`,
      c: `char* reverseParentheses(char* s) { return s; }`,
      python: `def reverse_parentheses(s: str) -> str:\n    return s`,
    },
    solution: {
      javascript: `function reverseParentheses(s) {
  const st = [];
  let cur = "";
  for (const ch of s) {
    if (ch === "(") {
      st.push(cur);
      cur = "";
    } else if (ch === ")") {
      cur = st.pop() + cur.split("").reverse().join("");
    } else {
      cur += ch;
    }
  }
  return cur;
}`,
      c: `#include <stdlib.h>
#include <string.h>
static void revRange(char* a, int l, int r) {
    while (l < r) { char t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
char* reverseParentheses(char* s) {
    int n = strlen(s);
    int* st = (int*)malloc(sizeof(int) * (n + 1));
    int* pair = (int*)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') st[top++] = i;
        else if (s[i] == ')') { int j = st[--top]; pair[i] = j; pair[j] = i; }
    }
    char* res = (char*)malloc(n + 1);
    int w = 0, dir = 1;
    for (int i = 0; i < n; i += dir) {
        if (s[i] == '(' || s[i] == ')') { i = pair[i]; dir = -dir; }
        else res[w++] = s[i];
    }
    (void)revRange;
    res[w] = '\\0';
    free(st); free(pair);
    return res;
}`,
      python: `def reverse_parentheses(s: str) -> str:
    st = []
    cur = []
    for ch in s:
        if ch == "(":
            st.append(cur)
            cur = []
        elif ch == ")":
            cur.reverse()
            cur = st.pop() + cur
        else:
            cur.append(ch)
    return "".join(cur)`,
    },
    testCases: [
      { label: "Sample 1", args: ["(u(love)i)"], expected: "iloveu", inputDisplay: 's="(u(love)i)"' },
      { label: "Sample 2", args: ["(abcd)"], expected: "dcba", inputDisplay: 's="(abcd)"' },
      { label: "Three Nested", args: ["(a(b(c)d)e)"], expected: "ebcda", inputDisplay: 's="(a(b(c)d)e)"' },
      { label: "Twin Inner", args: ["(ab(cd)(ef)g)"], expected: "gefcdba", inputDisplay: 's="(ab(cd)(ef)g)"', hidden: true },
      { label: "No Parens", args: ["cnat"], expected: "cnat", inputDisplay: 's="cnat"', hidden: true },
      { label: "Empty Parens", args: ["()"], expected: "", inputDisplay: 's="()"', hidden: true },
    ],
    mcq: {
      question: "When closing ')' is encountered, what order restores the enclosing layer?",
      options: [
        "Pop the parent string from stack, reverse the completed inner curStr, and append: parent + reverse(curStr)",
        "Reverse parent string first then append curStr",
        "Keep curStr without popping until string ends",
        "Reverse the whole accumulated string",
      ],
      answer: "Pop the parent string from stack, reverse the completed inner curStr, and append: parent + reverse(curStr)",
      explanation: "Each level only reverses characters inside its own parentheses before appending to its parent prefix!",
    },
  },
];
