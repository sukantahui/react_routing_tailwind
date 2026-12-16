// CNAT Code DSA Problem Bank — Part 2 (Modules 3 & 4: Problems #11–#20)
export const PROBLEMS_PART_2 = [
  // =========================================================================
  // MODULE 3: Stacks, Queues & Monotonic Patterns (011_003)
  // =========================================================================
  {
    id: 11,
    slug: "valid-parentheses",
    moduleSlug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    topicIndex: 0,
    title: "Valid Parentheses",
    trackTag: "CNAT Code #11 · LIFO Matching Stack",
    difficulty: "Easy",
    pattern: "Matching Bracket Stack",
    companies: ["Amazon", "Meta", "Bloomberg"],
    acceptance: "41%",
    fnName: "isValidParens",
    compareMode: "exact",
    statement:
      "Given string s containing just characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid: every open bracket must be closed by the same type of bracket in strictly correct LIFO nesting order.",
    examples: [
      { input: 's = "({[]})"', output: "true", explanation: "Brackets nest and close in exact reverse order." },
      { input: 's = "([)]"', output: "false", explanation: "Wrong closing order: '(' was opened most recently behind '['." },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists only of ()[]{}"],
    hints: [
      "Push expected CLOSING brackets onto the stack when encountering an opening bracket (or push openers and map closer -> opener).",
      "Before popping on a closer, verify the stack isn't empty; after the loop ends, verify the stack is completely empty!",
    ],
    approaches: {
      brute: { name: "Repeated Pair Removal", time: "O(n^2)", space: "O(n)", summary: "Repeatedly erase '()', '[]', '{}' until unchanged." },
      optimal: { name: "Single-Pass Char Stack", time: "O(n)", space: "O(n)", summary: "Push openers and verify exact LIFO top match on every closer." },
      pitfall: 'Forgetting the final `stack.length === 0` check wrongly accepts unclosed strings like `"((("`!',
    },
    dryRun: {
      title: 's = "([)]"',
      columns: ["Index", "ch", "Stack Before", "Action", "Stack After"],
      steps: [
        ["0", "(", "[]", "Push expected ')'", "[')']"],
        ["1", "[", "[')']", "Push expected ']'", "[')', ']']"],
        ["2", ")", "[')', ']']", "Pop ']' != ')' -> Mismatch!", "Return false"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValidParens(s) {
  
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool isValidParens(char* s) {
    int n = strlen(s);
    char stk[10005];
    int top = -1;
    // Complete stack check
    return top == -1;
}`,
      python: `def is_valid_parens(s: str) -> bool:
    stk = []
    return len(stk) == 0`,
    },
    solution: {
      javascript: `function isValidParens(s) {
  const match = { ")": "(", "]": "[", "}": "{" };
  const stk = [];
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stk.push(ch);
    } else {
      if (stk.length === 0 || stk.pop() !== match[ch]) return false;
    }
  }
  return stk.length === 0;
}`,
      c: `#include <stdbool.h>
#include <string.h>
bool isValidParens(char* s) {
    char stk[10005];
    int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(') stk[++top] = ')';
        else if (c == '[') stk[++top] = ']';
        else if (c == '{') stk[++top] = '}';
        else {
            if (top < 0 || stk[top--] != c) return false;
        }
    }
    return top == -1;
}`,
      python: `def is_valid_parens(s: str) -> bool:
    match = {")": "(", "]": "[", "}": "{"}
    stk = []
    for ch in s:
        if ch in "([{":
            stk.append(ch)
        elif not stk or stk.pop() != match.get(ch):
            return False
    return len(stk) == 0`,
    },
    testCases: [
      { label: "Sample 1", args: ["({[]})"], expected: true, inputDisplay: 's="({[]})"' },
      { label: "Crossed Order", args: ["([)]"], expected: false, inputDisplay: 's="([)]"' },
      { label: "Sequential Pairs", args: ["()[]{}"], expected: true, inputDisplay: 's="()[]{}"' },
      { label: "Only Closer", args: ["]"], expected: false, inputDisplay: 's="]"', hidden: true },
      { label: "Unclosed Leftover", args: ["((("], expected: false, inputDisplay: 's="((("', hidden: true },
      { label: "Empty String", args: [""], expected: true, inputDisplay: 's=""', hidden: true },
    ],
    mcq: {
      question: "Why can't simple integer counters ('round++' / 'round--') solve multi-type bracket validation cleanly?",
      options: [
        "Counters accept invalid interleaved strings like '([)]' because counts match 0 even when nesting crosses!",
        "Integer counters take O(n^2) memory",
        "Counters cannot detect ')' before '('",
        "Because strings in C are null-terminated",
      ],
      answer: "Counters accept invalid interleaved strings like '([)]' because counts match 0 even when nesting crosses!",
      explanation: "A single counter only tracks nesting depth for ONE bracket type; LIFO stack enforces exact most-recently-opened ordering across (), [], {}.",
    },
  },
  {
    id: 12,
    slug: "min-stack-operations",
    moduleSlug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    topicIndex: 1,
    title: "Min Stack Operations (O(1) Running Minimum)",
    trackTag: "CNAT Code #12 · Auxiliary Running Min Stack",
    difficulty: "Medium",
    pattern: "Pair / Shadow Min Stack",
    companies: ["Amazon", "Bloomberg", "Uber"],
    acceptance: "55%",
    fnName: "evalMinStack",
    compareMode: "exact",
    statement:
      "Simulate a stack supporting push(x), pop(), top(), and getMin() strictly in O(1) time per operation. Given a sequence of operation pairs like [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']], return an array of outputs produced by 'top' and 'getMin' queries.",
    examples: [
      {
        input: "ops = [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']]",
        output: "[-3, 0, -2]",
        explanation: "After popping -3, minimum restores cleanly to -2 in O(1) time!",
      },
      {
        input: "ops = [['push', 1], ['push', 1], ['getMin'], ['pop'], ['getMin']]",
        output: "[1, 1]",
        explanation: "Duplicate minimum elements must keep 1 intact when one copy pops.",
      },
    ],
    constraints: ["1 <= ops.length <= 3 * 10^4", "pop, top, getMin only called on non-empty stacks."],
    hints: [
      "Store '[value, minUpToHere]' pairs on the stack, OR maintain a parallel 'minStk' tracking 'Math.min(x, minStkTop)'!",
      "If using a separate minStk that pushes conditionally, use '<=' (not '<') so duplicate minimums push onto both stacks.",
    ],
    approaches: {
      brute: { name: "Scan Stack on getMin", time: "O(n) per query", space: "O(n)", summary: "Fails O(1) getMin requirement." },
      optimal: { name: "Parallel Shadow Min Stack", time: "O(1) per op", space: "O(n)", summary: "Each frame records running minimum at its depth." },
      pitfall: "Pushing to minStk strictly when 'x < minTop' (missing equality '<=') pops the only copy when duplicates occur!",
    },
    dryRun: {
      title: "Push -2, 0, -3 -> getMin -> pop -> top -> getMin",
      columns: ["Op", "valStk", "minStk", "Emitted Output"],
      steps: [
        ["push(-2)", "[-2]", "[-2]", "-"],
        ["push(0)", "[-2, 0]", "[-2, -2]", "-"],
        ["push(-3)", "[-2, 0, -3]", "[-2, -2, -3]", "-"],
        ["getMin()", "same", "same", "-3"],
        ["pop()", "[-2, 0]", "[-2, -2]", "-"],
        ["top() -> getMin()", "[-2, 0]", "[-2, -2]", "0, -2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {Array} ops - [["push", val] | ["pop"] | ["top"] | ["getMin"]]
 * @return {number[]}
 */
function evalMinStack(ops) {
  
}`,
      c: `typedef struct { int val; int minSoFar; } MinFrame;
// Keep an array of MinFrame so every push stores min(val, top.minSoFar).`,
      python: `def eval_min_stack(ops: list) -> list[int]:
    stk = []
    out = []
    return out`,
    },
    solution: {
      javascript: `function evalMinStack(ops) {
  const stk = [];
  const mins = [];
  const out = [];
  for (const op of ops) {
    if (op[0] === "push") {
      const v = op[1];
      stk.push(v);
      mins.push(mins.length === 0 ? v : Math.min(v, mins[mins.length - 1]));
    } else if (op[0] === "pop") {
      stk.pop();
      mins.pop();
    } else if (op[0] === "top") {
      out.push(stk[stk.length - 1]);
    } else if (op[0] === "getMin") {
      out.push(mins[mins.length - 1]);
    }
  }
  return out;
}`,
      c: `typedef struct { int val; int curMin; } Node;
// On push(v): stack[++top] = {v, top < 0 ? v : (v < stack[top].curMin ? v : stack[top].curMin)};`,
      python: `def eval_min_stack(ops: list) -> list[int]:
    stk, mins, out = [], [], []
    for op in ops:
        if op[0] == "push":
            v = op[1]
            stk.append(v)
            mins.append(v if not mins else min(v, mins[-1]))
        elif op[0] == "pop":
            stk.pop()
            mins.pop()
        elif op[0] == "top":
            out.append(stk[-1])
        elif op[0] == "getMin":
            out.append(mins[-1])
    return out`,
    },
    testCases: [
      {
        label: "Sample 1",
        args: [[["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]]],
        expected: [-3, 0, -2],
        inputDisplay: "ops=[push -2, 0, -3, getMin, pop, top, getMin]",
      },
      {
        label: "Duplicate Minimums",
        args: [[["push", 1], ["push", 1], ["getMin"], ["pop"], ["getMin"]]],
        expected: [1, 1],
        inputDisplay: "ops=[push 1, push 1, getMin, pop, getMin]",
      },
      {
        label: "Strictly Increasing",
        args: [[["push", 5], ["push", 10], ["push", 15], ["getMin"], ["pop"], ["top"], ["getMin"]]],
        expected: [5, 10, 5],
        inputDisplay: "ops=[5, 10, 15...]",
      },
      {
        label: "Strictly Decreasing",
        args: [[["push", 9], ["push", 6], ["push", 3], ["pop"], ["getMin"]]],
        expected: [6],
        inputDisplay: "ops=[push 9, 6, 3, pop, getMin]",
        hidden: true,
      },
      {
        label: "Zero and Negatives",
        args: [[["push", 0], ["push", -5], ["getMin"], ["pop"], ["getMin"]]],
        expected: [-5, 0],
        inputDisplay: "ops=[push 0, -5, getMin, pop, getMin]",
        hidden: true,
      },
      {
        label: "Push Pop Refill",
        args: [[["push", 8], ["pop"], ["push", 4], ["top"], ["getMin"]]],
        expected: [4, 4],
        inputDisplay: "ops=[push 8, pop, push 4, top, getMin]",
        hidden: true,
      },
    ],
    mcq: {
      question: "Why MUST each stack frame (or shadow stack entry) remember the minimum up to THAT depth?",
      options: [
        "When the current global minimum pops later, the previous minimum is restored instantly in O(1) without rescanning",
        "Because arrays in JS cannot sort negative integers",
        "Because getMin removes the element from the stack",
        "To sort the stack ascending",
      ],
      answer: "When the current global minimum pops later, the previous minimum is restored instantly in O(1) without rescanning",
      explanation: "A single scalar 'minVar' gets corrupted when that minimum is popped; per-depth tracking restores the previous minimum instantaneously.",
    },
  },
  {
    id: 13,
    slug: "evaluate-reverse-polish-notation",
    moduleSlug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    topicIndex: 2,
    title: "Evaluate Reverse Polish Notation (Postfix)",
    trackTag: "CNAT Code #13 · Postfix Stack Evaluator",
    difficulty: "Medium",
    pattern: "Expression Operand Stack",
    companies: ["LinkedIn", "Amazon", "Google"],
    acceptance: "53%",
    fnName: "evalRPN",
    compareMode: "exact",
    statement:
      "Evaluate an arithmetic expression in Reverse Polish Notation given as an array of string tokens ('+', '-', '*', '/', or integer strings). Integer division truncates toward ZERO (e.g. -3 / 2 => -1, NOT -2!).",
    examples: [
      { input: 'tokens = ["2", "1", "+", "3", "*"]', output: "9", explanation: "((2 + 1) * 3) = 9." },
      { input: 'tokens = ["4", "13", "5", "/", "+"]', output: "6", explanation: "(4 + trunc(13 / 5)) = 4 + 2 = 6." },
      { input: 'tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]', output: "22", explanation: "Truncate division toward zero: Math.trunc(a / b)." },
    ],
    constraints: ["1 <= tokens.length <= 10^4", "Expression is guaranteed valid; no division by zero."],
    hints: [
      "Pop 'b = stk.pop()' first, then 'a = stk.pop()', because 'a' came earlier ('a - b' and 'a / b', NOT 'b - a'!).",
      "Use 'Math.trunc(a / b)' (NOT 'Math.floor(a / b)') so negative division truncates toward 0 cleanly.",
    ],
    approaches: {
      brute: { name: "Recursive AST Build", time: "O(n)", space: "O(n)", summary: "More overhead than linear stack scan." },
      optimal: { name: "Operand Stack Sweep", time: "O(n)", space: "O(n)", summary: "Push numbers; pop two operands per operator checking operand order a op b." },
      pitfall: "In JS/Python, 'Math.floor(-3 / 2)' returns '-2', whereas C / Standard Postfix spec requires truncating toward 0 ('-1')!",
    },
    dryRun: {
      title: 'tokens = ["4", "13", "5", "/", "+"]',
      columns: ["Token", "Action", "Stack After"],
      steps: [
        ['"4"', "Push 4", "[4]"],
        ['"13"', "Push 13", "[4, 13]"],
        ['"5"', "Push 5", "[4, 13, 5]"],
        ['"/"', "Pop b=5, a=13 -> trunc(13/5)=2", "[4, 2]"],
        ['"+"', "Pop b=2, a=4 -> 4+2=6", "[6] -> Return 6"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string[]} tokens
 * @return {number}
 */
function evalRPN(tokens) {
  
}`,
      c: `#include <stdlib.h>
int evalRPN(char** tokens, int n) {
    // C's integer '/' already truncates toward zero!
    int stk[10005], top = -1;
    return stk[0];
}`,
      python: `def eval_rpn(tokens: list[str]) -> int:
    stk = []
    # Note: int(a / b) truncates toward 0 in Python (unlike a // b!)
    return stk[-1]`,
    },
    solution: {
      javascript: `function evalRPN(tokens) {
  const stk = [];
  for (const t of tokens) {
    if (t === "+" || t === "-" || t === "*" || t === "/") {
      const b = stk.pop();
      const a = stk.pop();
      if (t === "+") stk.push(a + b);
      else if (t === "-") stk.push(a - b);
      else if (t === "*") stk.push(a * b);
      else stk.push(Math.trunc(a / b));
    } else {
      stk.push(Number(t));
    }
  }
  return stk[0];
}`,
      c: `#include <stdlib.h>
int evalRPN(char** tokens, int n) {
    int stk[10005], top = -1;
    for (int i = 0; i < n; i++) {
        char* t = tokens[i];
        if ((t[0]=='+'||t[0]=='-'||t[0]=='*'||t[0]=='/') && t[1]=='\\0') {
            int b = stk[top--], a = stk[top--];
            if (t[0]=='+') stk[++top] = a + b;
            else if (t[0]=='-') stk[++top] = a - b;
            else if (t[0]=='*') stk[++top] = a * b;
            else stk[++top] = a / b;
        } else stk[++top] = atoi(t);
    }
    return stk[0];
}`,
      python: `def eval_rpn(tokens: list[str]) -> int:
    stk = []
    for t in tokens:
        if t in {"+", "-", "*", "/"}:
            b, a = stk.pop(), stk.pop()
            if t == "+": stk.append(a + b)
            elif t == "-": stk.append(a - b)
            elif t == "*": stk.append(a * b)
            else: stk.append(int(a / b))
        else:
            stk.append(int(t))
    return stk[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: [["2", "1", "+", "3", "*"]], expected: 9, inputDisplay: '["2","1","+","3","*"]' },
      { label: "Sample 2", args: [["4", "13", "5", "/", "+"]], expected: 6, inputDisplay: '["4","13","5","/","+"]' },
      { label: "Complex Negative Trunc", args: [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]], expected: 22, inputDisplay: '["10","6","9","3","+","-11","*","/","*","17","+","5","+"]' },
      { label: "Negative Subtraction Order", args: [["5", "2", "-"]], expected: 3, inputDisplay: '["5","2","-"]', hidden: true },
      { label: "Trunc Toward Zero Neg", args: [["-3", "2", "/"]], expected: -1, inputDisplay: '["-3","2","/"]', hidden: true },
      { label: "Single Token", args: [["42"]], expected: 42, inputDisplay: '["42"]', hidden: true },
    ],
    mcq: {
      question: "In JS & Python, why must '-3 / 2' use 'Math.trunc(-3 / 2)' ('int(-3 / 2)' in Python) instead of 'Math.floor(-3 / 2)' ('-3 // 2')?",
      options: [
        "Floor rounds toward negative infinity (-2), whereas Postfix RPN requires truncation toward ZERO (-1)",
        "Floor throws DivisionByZeroError on odd integers",
        "Floor returns a string instead of integer",
        "Truncation is faster only for powers of two",
      ],
      answer: "Floor rounds toward negative infinity (-2), whereas Postfix RPN requires truncation toward ZERO (-1)",
      explanation: "Math.trunc(-1.5) gives -1 while Math.floor(-1.5) gives -2, a classic hidden-test bug!",
    },
  },
  {
    id: 14,
    slug: "daily-temperatures",
    moduleSlug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    topicIndex: 3,
    title: "Daily Temperatures (Next Greater Element)",
    trackTag: "CNAT Code #14 · Monotonic Decreasing Stack",
    difficulty: "Medium",
    pattern: "Monotonic Index Stack",
    companies: ["Meta", "Amazon", "Uber"],
    acceptance: "66%",
    fnName: "dailyTemperatures",
    compareMode: "exact",
    statement:
      "Given an array of integers temperatures representing daily temperatures, return an array answer such that answer[i] is the number of days you must wait after the i-th day to get a warmer temperature (strictly >). If no future day is warmer, answer[i] = 0.",
    examples: [
      { input: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]", output: "[1, 1, 4, 2, 1, 1, 0, 0]", explanation: "Day 2 (75) waits 4 days until Day 6 (76)." },
      { input: "temperatures = [30, 40, 50, 60]", output: "[1, 1, 1, 0]", explanation: "Every day warms immediately next day except last." },
    ],
    constraints: ["1 <= temperatures.length <= 10^5", "30 <= temperatures[i] <= 100"],
    hints: [
      "Store day INDICES (not just temperatures!) on a stack ordered in strictly non-increasing temperatures.",
      "When today's temperature exceeds temperatures[stkTop], pop idx and record 'ans[idx] = today - idx'!",
    ],
    approaches: {
      brute: { name: "Nested Lookahead", time: "O(n^2)", space: "O(1)", summary: "For each day i, scan right until warmer day found." },
      optimal: { name: "Monotonic Decreasing Index Stack", time: "O(n)", space: "O(n)", summary: "Every index pushes once and pops at most once -> amortized O(n)." },
      pitfall: "Pushing temperatures instead of indices loses day distances ('i - prevIdx').",
    },
    dryRun: {
      title: "T = [73, 74, 75, 71, 69, 72]",
      columns: ["Day i", "T[i]", "Popped While T[i] > T[top]", "ans Updated", "Stack After"],
      steps: [
        ["0", "73", "-", "-", "[0]"],
        ["1", "74", "0 (73)", "ans[0] = 1-0 = 1", "[1]"],
        ["2", "75", "1 (74)", "ans[1] = 2-1 = 1", "[2]"],
        ["3, 4", "71, 69", "none (cooler!)", "-", "[2, 3, 4]"],
        ["5", "72", "4 (69), 3 (71)", "ans[4]=1, ans[3]=2", "[2, 5]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
function dailyTemperatures(temperatures) {
  
}`,
      c: `#include <stdlib.h>
int* dailyTemperatures(int* T, int n) {
    int* ans = (int*)calloc(n, sizeof(int));
    int* stk = (int*)malloc(n * sizeof(int));
    int top = -1;
    // Monotonic stack sweep
    free(stk);
    return ans;
}`,
      python: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stk = []
    return ans`,
    },
    solution: {
      javascript: `function dailyTemperatures(temperatures) {
  const n = temperatures.length;
  const ans = new Array(n).fill(0);
  const stk = [];
  for (let i = 0; i < n; i++) {
    while (stk.length > 0 && temperatures[i] > temperatures[stk[stk.length - 1]]) {
      const prev = stk.pop();
      ans[prev] = i - prev;
    }
    stk.push(i);
  }
  return ans;
}`,
      c: `#include <stdlib.h>
void dailyTemperatures(int* T, int n, int* ans) {
    for (int i = 0; i < n; i++) ans[i] = 0;
    int* stk = (int*)malloc(n * sizeof(int));
    int top = -1;
    for (int i = 0; i < n; i++) {
        while (top >= 0 && T[i] > T[stk[top]]) {
            int prev = stk[top--];
            ans[prev] = i - prev;
        }
        stk[++top] = i;
    }
    free(stk);
}`,
      python: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stk = []
    for i, t in enumerate(temperatures):
        while stk and t > temperatures[stk[-1]]:
            prev = stk.pop()
            ans[prev] = i - prev
        stk.append(i)
    return ans`,
    },
    testCases: [
      { label: "Sample 1", args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0], inputDisplay: "[73,74,75,71,69,72,76,73]" },
      { label: "Strictly Rising", args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0], inputDisplay: "[30,40,50,60]" },
      { label: "Strictly Falling", args: [[60, 50, 40]], expected: [0, 0, 0], inputDisplay: "[60,50,40]" },
      { label: "Equal Plateaus", args: [[50, 50, 50, 55]], expected: [3, 2, 1, 0], inputDisplay: "[50,50,50,55]", hidden: true },
      { label: "Single Day", args: [[80]], expected: [0], inputDisplay: "[80]", hidden: true },
      { label: "Dip Then Peak", args: [[80, 60, 70, 90]], expected: [3, 1, 1, 0], inputDisplay: "[80,60,70,90]", hidden: true },
    ],
    mcq: {
      question: "Why is the time complexity of 'dailyTemperatures' strictly O(n) despite having a 'while' loop nested inside 'for'?",
      options: [
        "Each array index is pushed onto the stack ONCE and popped AT MOST ONCE across the entire run (at most 2n stack operations)",
        "Because temperatures <= 100 always limits loops to 100 steps",
        "Because while loop only runs when temperatures decrease",
        "Because stack overflows stop execution early",
      ],
      answer: "Each array index is pushed onto the stack ONCE and popped AT MOST ONCE across the entire run (at most 2n stack operations)",
      explanation: "Amortized push/pop accounting bounds total inner loop pops to at most n.",
    },
  },
  {
    id: 15,
    slug: "largest-rectangle-in-histogram",
    moduleSlug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    topicIndex: 4,
    title: "Largest Rectangle in Histogram",
    trackTag: "CNAT Code #15 · Hard Monotonic Stack",
    difficulty: "Hard",
    pattern: "Increasing Monotonic Stack + Sentinel",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "45%",
    fnName: "largestRectangleArea",
    compareMode: "exact",
    statement:
      "Given integer array heights representing a histogram's bar heights where each bar has width 1, return the area of the largest rectangle fitting strictly inside the histogram.",
    examples: [
      { input: "heights = [2, 1, 5, 6, 2, 3]", output: "10", explanation: "Bars of heights 5 and 6 form width 2 * min(5,6) = 10 rectangle." },
      { input: "heights = [2, 4]", output: "4", explanation: "Width 2 at height 2 = 4, or single bar height 4 = 4." },
    ],
    constraints: ["1 <= heights.length <= 10^5", "0 <= heights[i] <= 10^4"],
    hints: [
      "A rectangle using full bar heights[h] extends left & right until hitting a shorter bar ('leftSmaller' & 'rightSmaller').",
      "Maintain an increasing index stack, iterating up to i = n (with sentinel height 0 at i = n). Whenever current bar <= stack top bar, pop 'topIdx'! Its right smaller is 'i', and its left smaller is the new stack top (or -1 if empty), so width = 'stk.length ? i - stkTop - 1 : i'!",
    ],
    approaches: {
      brute: { name: "Expand Each Bar Both Sides", time: "O(n^2)", space: "O(1)", summary: "Walk left & right from every bar." },
      optimal: { name: "Monotonic Increasing Stack + Sentinel 0", time: "O(n)", space: "O(n)", summary: "Determine exact left & right smaller boundaries in one pass." },
      pitfall: "Forgetting the final sentinel bar '0' at 'i === n' leaves bars remaining on the stack unevaluated!",
    },
    dryRun: {
      title: "heights = [2, 1, 5, 6, 2, 3]",
      columns: ["i", "curH", "Popped h", "Width Formula", "Area", "best"],
      steps: [
        ["0", "2", "-", "push 0", "-", "0"],
        ["1", "1", "h[0]=2", "empty stk -> width=1", "2*1=2", "2"],
        ["2, 3", "5, 6", "-", "push 2, 3 (stk=[1,2,3])", "-", "2"],
        ["4", "2", "h[3]=6 then h[2]=5", "w=4-2-1=1 (6) -> w=4-1-1=2 (10!)", "10", "10"],
        ["6 (sentinel)", "0", "flush [1,4,5]", "widths span full ranges <= 6", "-", "10"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} heights
 * @return {number}
 */
function largestRectangleArea(heights) {
  
}`,
      c: `int largestRectangleArea(int* heights, int n) {
    int* stk = (int*)malloc((n + 1) * sizeof(int));
    int top = -1, best = 0;
    // Loop i = 0 .. n (use cur = (i == n) ? 0 : heights[i])
    free(stk);
    return best;
}`,
      python: `def largest_rectangle_area(heights: list[int]) -> int:
    stk = []
    best = 0
    return best`,
    },
    solution: {
      javascript: `function largestRectangleArea(heights) {
  const stk = [];
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const cur = i === heights.length ? 0 : heights[i];
    while (stk.length > 0 && cur < heights[stk[stk.length - 1]]) {
      const h = heights[stk.pop()];
      const leftSmaller = stk.length === 0 ? -1 : stk[stk.length - 1];
      const width = i - leftSmaller - 1;
      best = Math.max(best, h * width);
    }
    stk.push(i);
  }
  return best;
}`,
      c: `#include <stdlib.h>
int largestRectangleArea(int* heights, int n) {
    int* stk = (int*)malloc((n + 1) * sizeof(int));
    int top = -1, best = 0;
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : heights[i];
        while (top >= 0 && cur < heights[stk[top]]) {
            int h = heights[stk[top--]];
            int left = (top < 0) ? -1 : stk[top];
            int area = h * (i - left - 1);
            if (area > best) best = area;
        }
        stk[++top] = i;
    }
    free(stk);
    return best;
}`,
      python: `def largest_rectangle_area(heights: list[int]) -> int:
    stk = []
    best = 0
    for i in range(len(heights) + 1):
        cur = 0 if i == len(heights) else heights[i]
        while stk and cur < heights[stk[-1]]:
            h = heights[stk.pop()]
            left = -1 if not stk else stk[-1]
            best = max(best, h * (i - left - 1))
        stk.append(i)
    return best`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 1, 5, 6, 2, 3]], expected: 10, inputDisplay: "heights=[2,1,5,6,2,3]" },
      { label: "Sample 2", args: [[2, 4]], expected: 4, inputDisplay: "heights=[2,4]" },
      { label: "Flat Wide", args: [[3, 3, 3, 3]], expected: 12, inputDisplay: "heights=[3,3,3,3]" },
      { label: "Single Zero", args: [[0]], expected: 0, inputDisplay: "heights=[0]", hidden: true },
      { label: "Ascending Pyramid", args: [[1, 2, 3, 4, 5]], expected: 9, inputDisplay: "heights=[1,2,3,4,5]", hidden: true },
      { label: "Valley With Tall Edges", args: [[6, 2, 5, 4, 5, 1, 6]], expected: 12, inputDisplay: "heights=[6,2,5,4,5,1,6]", hidden: true },
    ],
    mcq: {
      question: "When popping bar height 'h' at index 'popIdx' triggered by right index 'i', what does 'i - newStackTop - 1' compute?",
      options: [
        "Maximum contiguous width across which height >= h holds (strictly between leftSmaller and rightSmaller boundaries)",
        "Height difference between i and popIdx",
        "Total remaining stack capacity",
        "Minimum height in the histogram",
      ],
      answer: "Maximum contiguous width across which height >= h holds (strictly between leftSmaller and rightSmaller boundaries)",
      explanation: "Right boundary is 'i' (first smaller bar right), left boundary is 'newStackTop' (first smaller bar left). Exclusive count between them is 'i - left - 1'.",
    },
  },

  // =========================================================================
  // MODULE 4: Dynamic Programming & Greedy (011_004)
  // =========================================================================
  {
    id: 16,
    slug: "climbing-stairs",
    moduleSlug: "011_004_cnatcode-dynamic-programming-and-greedy",
    topicIndex: 0,
    title: "Climbing Stairs",
    trackTag: "CNAT Code #16 · 1D State Transition DP",
    difficulty: "Easy",
    pattern: "Fibonacci State Rolling DP",
    companies: ["Amazon", "Google", "Adobe"],
    acceptance: "53%",
    fnName: "climbStairs",
    compareMode: "exact",
    statement:
      "You are climbing a staircase of n steps. Each move you can climb either 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      { input: "n = 3", output: "3", explanation: "Three ways: (1+1+1), (1+2), (2+1)." },
      { input: "n = 5", output: "8", explanation: "Fibonacci recurrence dp[5] = dp[4] + dp[3] = 5 + 3 = 8." },
    ],
    constraints: ["1 <= n <= 45"],
    hints: [
      "To arrive on step n, your very last hop MUST have come from either step (n - 1) OR step (n - 2).",
      "Replace the naive O(2^n) recursive tree with two rolling variables a, b updated bottom-up in O(n) time and O(1) space!",
    ],
    approaches: {
      brute: { name: "Naive Recursion", time: "O(2^n)", space: "O(n)", summary: "Exponential duplicate subtrees TLE for n >= 40." },
      optimal: { name: "Bottom-Up Rolling DP", time: "O(n)", space: "O(1)", summary: "Maintain only last two counts prev2, prev1." },
      pitfall: "Computing dp with recursion without memoization freezes at n = 45 (> 1 billion recursive calls!).",
    },
    dryRun: {
      title: "n = 5",
      columns: ["Step k", "prev2 = ways(k-2)", "prev1 = ways(k-1)", "cur = prev1 + prev2"],
      steps: [
        ["Base n=1", "-", "-", "1"],
        ["Base n=2", "1", "2", "2"],
        ["k = 3", "1", "2", "3"],
        ["k = 4", "2", "3", "5"],
        ["k = 5", "3", "5", "8"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  
}`,
      c: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    return b;
}`,
      python: `def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    a, b = 1, 2
    return b`,
    },
    solution: {
      javascript: `function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return b;
}`,
      c: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    return b;
}`,
      python: `def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    },
    testCases: [
      { label: "Sample 1", args: [2], expected: 2, inputDisplay: "n=2" },
      { label: "Sample 2", args: [3], expected: 3, inputDisplay: "n=3" },
      { label: "Step 5", args: [5], expected: 8, inputDisplay: "n=5" },
      { label: "Base Step 1", args: [1], expected: 1, inputDisplay: "n=1", hidden: true },
      { label: "Step 10", args: [10], expected: 89, inputDisplay: "n=10", hidden: true },
      { label: "Large Step 30", args: [30], expected: 1346269, inputDisplay: "n=30", hidden: true },
    ],
    mcq: {
      question: "Why is 'O(n)' Bottom-Up DP vastly preferred over 'return climb(n-1) + climb(n-2)' at n = 45?",
      options: [
        "Naive recursion recomputes overlapping subproblems exponentially O(2^n), whereas iterative DP stores each step once in O(n)",
        "JavaScript throws TypeError after depth 10",
        "Bottom-up recursion uses binary search",
        "Iterative loops use more stack frames",
      ],
      answer: "Naive recursion recomputes overlapping subproblems exponentially O(2^n), whereas iterative DP stores each step once in O(n)",
      explanation: "F(45) takes ~1.8 billion calls recursively vs just 43 additions in iterative DP!",
    },
  },
  {
    id: 17,
    slug: "house-robber",
    moduleSlug: "011_004_cnatcode-dynamic-programming-and-greedy",
    topicIndex: 1,
    title: "House Robber",
    trackTag: "CNAT Code #17 · Non-Adjacent Linear DP",
    difficulty: "Medium",
    pattern: "Include / Exclude 1D DP",
    companies: ["Amazon", "Google", "Airbnb"],
    acceptance: "51%",
    fnName: "robHouses",
    compareMode: "exact",
    statement:
      "Given integer array nums representing cash hidden in houses along a street, return the maximum amount you can rob tonight without robbing any two ADJACENT houses.",
    examples: [
      { input: "nums = [2, 7, 9, 3, 1]", output: "12", explanation: "Rob 2 + 9 + 1 = 12 (non-adjacent!)." },
      { input: "nums = [2, 1, 1, 2]", output: "4", explanation: "Skip TWO middle houses cleanly: rob 2 + 2 = 4!" },
    ],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    hints: [
      "Note Example 2 ('[2, 1, 1, 2] -> 4'): optimal choice is NOT simply odd-sum vs even-sum! You can skip two houses in a row.",
      "At house i: dp[i] = max(dp[i-1] [skip house i], dp[i-2] + nums[i] [rob house i]). Track just two variables robPrev2, robPrev1!",
    ],
    approaches: {
      brute: { name: "Choose/Skip DFS", time: "O(2^n)", space: "O(n)", summary: "Exponential branching." },
      optimal: { name: "Two-State Linear DP", time: "O(n)", space: "O(1)", summary: "Keep rob2 (i-2 best) and rob1 (i-1 best) rolling." },
      pitfall: "Summing only alternating indices 'evenSum' vs 'oddSum' fails on '[2, 1, 1, 2]'!",
    },
    dryRun: {
      title: "nums = [2, 1, 1, 2]",
      columns: ["House x", "rob2 (i-2)", "rob1 (i-1)", "cur = max(rob1, rob2 + x)"],
      steps: [
        ["2", "0", "0", "max(0, 2) = 2"],
        ["1", "0", "2", "max(2, 1) = 2"],
        ["1", "2", "2", "max(2, 2+1) = 3"],
        ["2", "2", "3", "max(3, 2+2) = 4"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function robHouses(nums) {
  
}`,
      c: `int robHouses(int* nums, int n) {
    int rob2 = 0, rob1 = 0;
    for (int i = 0; i < n; i++) {
        // Compute max(rob1, rob2 + nums[i])
    }
    return rob1;
}`,
      python: `def rob_houses(nums: list[int]) -> int:
    rob2, rob1 = 0, 0
    return rob1`,
    },
    solution: {
      javascript: `function robHouses(nums) {
  let rob2 = 0, rob1 = 0;
  for (const x of nums) {
    const cur = Math.max(rob1, rob2 + x);
    rob2 = rob1;
    rob1 = cur;
  }
  return rob1;
}`,
      c: `int robHouses(int* nums, int n) {
    int rob2 = 0, rob1 = 0;
    for (int i = 0; i < n; i++) {
        int take = rob2 + nums[i];
        int cur = take > rob1 ? take : rob1;
        rob2 = rob1;
        rob1 = cur;
    }
    return rob1;
}`,
      python: `def rob_houses(nums: list[int]) -> int:
    rob2, rob1 = 0, 0
    for x in nums:
        rob2, rob1 = rob1, max(rob1, rob2 + x)
    return rob1`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3, 1]], expected: 4, inputDisplay: "nums=[1,2,3,1]" },
      { label: "Sample 2", args: [[2, 7, 9, 3, 1]], expected: 12, inputDisplay: "nums=[2,7,9,3,1]" },
      { label: "Skip-Two Trap", args: [[2, 1, 1, 2]], expected: 4, inputDisplay: "nums=[2,1,1,2]" },
      { label: "Single House", args: [[9]], expected: 9, inputDisplay: "nums=[9]", hidden: true },
      { label: "Zero Street", args: [[0, 0, 0]], expected: 0, inputDisplay: "nums=[0,0,0]", hidden: true },
      { label: "Peak Inside", args: [[10, 1, 1, 10, 1, 10]], expected: 30, inputDisplay: "nums=[10,1,1,10,1,10]", hidden: true },
    ],
    mcq: {
      question: "Why does the naive Odd-Indices vs Even-Indices trick fail on 'nums = [2, 1, 1, 2]'?",
      options: [
        "Because oddSum = 3 and evenSum = 3, whereas skipping TWO middle houses [2, _, _, 2] yields optimal 4!",
        "Because house arrays must have odd length",
        "Because oddSum overflows integers",
        "Because robbing index 0 forbids index 3",
      ],
      answer: "Because oddSum = 3 and evenSum = 3, whereas skipping TWO middle houses [2, _, _, 2] yields optimal 4!",
      explanation: "Non-adjacency only prevents i and i+1 together; skipping 2+ houses is completely optimal when end houses dominate.",
    },
  },
  {
    id: 18,
    slug: "coin-change-min-coins",
    moduleSlug: "011_004_cnatcode-dynamic-programming-and-greedy",
    topicIndex: 2,
    title: "Coin Change (Minimum Coins)",
    trackTag: "CNAT Code #18 · Unbounded Knapsack DP",
    difficulty: "Medium",
    pattern: "1D Bottom-Up Min-Coin DP",
    companies: ["Amazon", "BlackRock", "Google"],
    acceptance: "45%",
    fnName: "coinChange",
    compareMode: "exact",
    statement:
      "Given an integer array coins representing coin denominations and an integer amount, return the FEWEST number of coins needed to make up amount. If amount cannot be made up by any combination of infinite coins, return -1.",
    examples: [
      { input: "coins = [1, 2, 5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1 (3 coins)." },
      { input: "coins = [1, 3, 4], amount = 6", output: "2", explanation: "Greedy (4+1+1 = 3 coins) loses! Optimal DP picks 3 + 3 = 2 coins!" },
    ],
    constraints: ["1 <= coins.length <= 12", "0 <= amount <= 10^4"],
    hints: [
      "Notice Example 2: '[1, 3, 4], amount = 6' proves Greedy largest-coin-first fails!",
      "Create 'dp = Array(amount + 1).fill(amount + 1)' with 'dp[0] = 0'. For each sum 'a = 1..amount' and coin 'c <= a', update 'dp[a] = Math.min(dp[a], 1 + dp[a - c])'.",
    ],
    approaches: {
      brute: { name: "Greedy Largest Coin", time: "O(k log k)", space: "O(1)", summary: "INCORRECT! Fails non-canonical coin sets like [1, 3, 4]." },
      optimal: { name: "Bottom-Up Unbounded DP", time: "O(amount * len)", space: "O(amount)", summary: "Compute minimum coin count for every sub-amount 0..amount." },
      pitfall: "Using Greedy biggest-first fails on '[1, 3, 4]' target '6' ('returns 3 instead of 2')!",
    },
    dryRun: {
      title: "coins = [1, 3, 4], amount = 6",
      columns: ["Target a", "Candidates 1 + dp[a - c]", "dp[a]"],
      steps: [
        ["0", "base", "0"],
        ["1", "1 + dp[0] = 1", "1"],
        ["2", "1 + dp[1] = 2", "2"],
        ["3", "min(1+dp[2], 1+dp[0]) = 1", "1"],
        ["4", "min(1+dp[3], 1+dp[1], 1+dp[0]) = 1", "1"],
        ["6", "min(1+dp[5], 1+dp[3]=2, 1+dp[2]=3) = 2", "2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
  
}`,
      c: `int coinChange(int* coins, int m, int amount) {
    int dp[10005];
    for (int i = 0; i <= amount; i++) dp[i] = amount + 1;
    dp[0] = 0;
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      python: `def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    return -1 if dp[amount] > amount else dp[amount]`,
    },
    solution: {
      javascript: `function coinChange(coins, amount) {
  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`,
      c: `int coinChange(int* coins, int m, int amount) {
    int dp[10005];
    int INF = amount + 1;
    for (int i = 0; i <= amount; i++) dp[i] = INF;
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int j = 0; j < m; j++) {
            int c = coins[j];
            if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      python: `def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] > amount else dp[amount]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 5], 11], expected: 3, inputDisplay: "coins=[1,2,5], amount=11" },
      { label: "Greedy Counterexample", args: [[1, 3, 4], 6], expected: 2, inputDisplay: "coins=[1,3,4], amount=6" },
      { label: "Impossible", args: [[2], 3], expected: -1, inputDisplay: "coins=[2], amount=3" },
      { label: "Zero Amount", args: [[1, 2, 5], 0], expected: 0, inputDisplay: "coins=[1,2,5], amount=0", hidden: true },
      { label: "Exact Single", args: [[7], 7], expected: 1, inputDisplay: "coins=[7], amount=7", hidden: true },
      { label: "Multi Coin Mix", args: [[2, 5, 10, 1], 27], expected: 4, inputDisplay: "coins=[2,5,10,1], amount=27", hidden: true },
    ],
    mcq: {
      question: "Why initialize 'dp' with 'amount + 1' instead of 'Infinity' or '-1'?",
      options: [
        "'amount + 1' safely acts as sentinel infinity without integer overflow when adding '+ 1' ('unlike INT_MAX + 1 in C!')",
        "Because max answer is always amount * coins.length",
        "Because dp[0] equals amount + 1",
        "Because JS lacks Infinity",
      ],
      answer: "'amount + 1' safely acts as sentinel infinity without integer overflow when adding '+ 1' ('unlike INT_MAX + 1 in C!')",
      explanation: "With min coin value 1, no valid way uses more than 'amount' coins, making 'amount + 1' overflow-proof in C & JS!",
    },
  },
  {
    id: 19,
    slug: "longest-increasing-subsequence",
    moduleSlug: "011_004_cnatcode-dynamic-programming-and-greedy",
    topicIndex: 3,
    title: "Longest Increasing Subsequence (LIS)",
    trackTag: "CNAT Code #19 · O(n log n) Patience Sorting",
    difficulty: "Medium",
    pattern: "Tail Array + Binary Search",
    companies: ["Google", "Microsoft", "Atlassian"],
    acceptance: "56%",
    fnName: "lengthOfLIS",
    compareMode: "exact",
    statement:
      "Given an integer array nums, return the length of the longest STRICTLY increasing subsequence (elements preserve left-to-right order but need not be contiguous).",
    examples: [
      { input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]", output: "4", explanation: "LIS is [2, 3, 7, 18] (or [2, 3, 7, 101]) -> length 4." },
      { input: "nums = [7, 7, 7, 7]", output: "1", explanation: "Strictly increasing means duplicates cannot extend!" },
    ],
    constraints: ["1 <= nums.length <= 2500", "-10^4 <= nums[i] <= 10^4"],
    hints: [
      "O(n^2) DP: 'dp[i] = max(dp[j] + 1)' over all 'j < i' with 'nums[j] < nums[i]'.",
      "O(n log n) Patience Sorting: maintain 'tails[len]' = smallest possible tail element ending an increasing subsequence of length 'len + 1'. Binary-search lower_bound ('first index >= x') and replace 'tails[pos] = x' (or push if x exceeds all tails)!",
    ],
    approaches: {
      brute: { name: "O(n^2) Nested DP", time: "O(n^2)", space: "O(n)", summary: "Good baseline checking all prior j < i." },
      optimal: { name: "Tails Array + Lower Bound Binary Search", time: "O(n log n)", space: "O(n)", summary: "Replace first tail >= x via binary search to keep tails minimally growing." },
      pitfall: "Using upper_bound ('>' instead of '>=') inserts duplicate values into 'tails', breaking STRICTLY increasing!",
    },
    dryRun: {
      title: "nums = [10, 9, 2, 5, 3, 7]",
      columns: ["x", "Action on tails[]", "tails[] After"],
      steps: [
        ["10", "append", "[10]"],
        ["9", "replace first >= 9 (idx 0)", "[9]"],
        ["2", "replace first >= 2 (idx 0)", "[2]"],
        ["5", "exceeds tails -> append", "[2, 5]"],
        ["3", "replace first >= 3 (idx 1 -> 5)", "[2, 3]"],
        ["7", "exceeds tails -> append (len=3!)", "[2, 3, 7]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function lengthOfLIS(nums) {
  
}`,
      c: `int lengthOfLIS(int* nums, int n) {
    int tails[2505], len = 0;
    return len;
}`,
      python: `from bisect import bisect_left
def length_of_lis(nums: list[int]) -> int:
    tails = []
    return len(tails)`,
    },
    solution: {
      javascript: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
}`,
      c: `int lengthOfLIS(int* nums, int n) {
    int tails[2505], len = 0;
    for (int i = 0; i < n; i++) {
        int x = nums[i], lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = x;
        if (lo == len) len++;
    }
    return len;
}`,
      python: `from bisect import bisect_left
def length_of_lis(nums: list[int]) -> int:
    tails = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)`,
    },
    testCases: [
      { label: "Sample 1", args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4, inputDisplay: "[10,9,2,5,3,7,101,18]" },
      { label: "Sample 2", args: [[0, 1, 0, 3, 2, 3]], expected: 4, inputDisplay: "[0,1,0,3,2,3]" },
      { label: "All Equal", args: [[7, 7, 7, 7]], expected: 1, inputDisplay: "[7,7,7,7]" },
      { label: "Strictly Decreasing", args: [[9, 7, 5, 3, 1]], expected: 1, inputDisplay: "[9,7,5,3,1]", hidden: true },
      { label: "Single Item", args: [[42]], expected: 1, inputDisplay: "[42]", hidden: true },
      { label: "Negatives + Pos", args: [[-2, -1, 0, -5, 4]], expected: 4, inputDisplay: "[-2,-1,0,-5,4]", hidden: true },
    ],
    mcq: {
      question: "In the O(n log n) algorithm, does the 'tails[]' array always hold the literal actual LIS elements at the end?",
      options: [
        "No! Replacing an earlier element leaves tails' LENGTH exact, even if tails itself isn't a valid subsequence in original order",
        "Yes, tails always equals the exact subsequence",
        "Only when all integers are positive",
        "Only for even-length arrays",
      ],
      answer: "No! Replacing an earlier element leaves tails' LENGTH exact, even if tails itself isn't a valid subsequence in original order",
      explanation: "For example '[3, 4, 1]': 'tails' becomes '[1, 4]' (length 2 correct!), even though 1 follows 4 in original order!",
    },
  },
  {
    id: 20,
    slug: "edit-distance-levenshtein",
    moduleSlug: "011_004_cnatcode-dynamic-programming-and-greedy",
    topicIndex: 4,
    title: "Edit Distance (Levenshtein Distance)",
    trackTag: "CNAT Code #20 · 2D String DP",
    difficulty: "Medium",
    pattern: "2D Alignment Matrix DP",
    companies: ["Google", "Meta", "Bloomberg"],
    acceptance: "57%",
    fnName: "minDistance",
    compareMode: "exact",
    statement:
      "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2 using Insert, Delete, or Replace of a single character.",
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "horse -> rorse (replace h->r) -> rose (delete r) -> ros (delete e)." },
      { input: 'word1 = "intention", word2 = "execution"', output: "5", explanation: "5 edit operations minimum." },
    ],
    constraints: ["0 <= word1.length, word2.length <= 500"],
    hints: [
      "Let dp[i][j] = min edits turning word1[0..i-1] into word2[0..j-1]. Base row/col: dp[i][0] = i (delete all) and dp[0][j] = j (insert all).",
      "If word1[i-1] === word2[j-1], free carry: dp[i][j] = dp[i-1][j-1]. Else 1 + min(dp[i-1][j] Delete, dp[i][j-1] Insert, dp[i-1][j-1] Replace).",
    ],
    approaches: {
      brute: { name: "3-Way Recursion", time: "O(3^(m+n))", space: "O(m+n)", summary: "Branches insert/delete/replace everywhere." },
      optimal: { name: "2D Tabular DP (or 1D Rolling)", time: "O(m * n)", space: "O(min(m, n))", summary: "Evaluate prefix alignment grid systematically." },
      pitfall: "Forgetting base boundaries dp[i][0] = i and dp[0][j] = j corrupts the entire matrix.",
    },
    dryRun: {
      title: 'word1 = "cat", word2 = "cut"',
      columns: ["i (word1 prefix)", "j (word2 prefix)", "Last Chars", "dp[i][j]"],
      steps: [
        ["1 ('c')", "1 ('c')", "c == c (free!)", "dp[0][0] = 0"],
        ["2 ('ca')", "2 ('cu')", "a != u (replace)", "1 + min(dp[1][2], dp[2][1], dp[1][1]=0) = 1"],
        ["3 ('cat')", "3 ('cut')", "t == t (free!)", "dp[2][2] = 1"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function minDistance(word1, word2) {
  
}`,
      c: `#include <string.h>
int minDistance(char* w1, char* w2) {
    int m = strlen(w1), n = strlen(w2);
    // Use rolling 1D DP array of size n + 1!
    return 0;
}`,
      python: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    return 0`,
    },
    solution: {
      javascript: `function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  let dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const next = new Array(n + 1);
    next[0] = i;
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        next[j] = dp[j - 1];
      } else {
        next[j] = 1 + Math.min(dp[j], next[j - 1], dp[j - 1]);
      }
    }
    dp = next;
  }
  return dp[n];
}`,
      c: `#include <string.h>
int min3(int a, int b, int c) { int m = a < b ? a : b; return m < c ? m : c; }
int minDistance(char* w1, char* w2) {
    int m = strlen(w1), n = strlen(w2);
    int dp[505], nxt[505];
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        nxt[0] = i;
        for (int j = 1; j <= n; j++) {
            nxt[j] = (w1[i-1] == w2[j-1]) ? dp[j-1] : 1 + min3(dp[j], nxt[j-1], dp[j-1]);
        }
        memcpy(dp, nxt, (n + 1) * sizeof(int));
    }
    return dp[n];
}`,
      python: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        nxt = [i] + [0] * n
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                nxt[j] = dp[j - 1]
            else:
                nxt[j] = 1 + min(dp[j], nxt[j - 1], dp[j - 1])
        dp = nxt
    return dp[n]`,
    },
    testCases: [
      { label: "Sample 1", args: ["horse", "ros"], expected: 3, inputDisplay: 'w1="horse", w2="ros"' },
      { label: "Sample 2", args: ["intention", "execution"], expected: 5, inputDisplay: 'w1="intention", w2="execution"' },
      { label: "Empty First", args: ["", "abc"], expected: 3, inputDisplay: 'w1="", w2="abc"' },
      { label: "Identical", args: ["algorithm", "algorithm"], expected: 0, inputDisplay: 'w1="algorithm", w2="algorithm"', hidden: true },
      { label: "All Delete", args: ["abcd", ""], expected: 4, inputDisplay: 'w1="abcd", w2=""', hidden: true },
      { label: "Pure Replace", args: ["abc", "def"], expected: 3, inputDisplay: 'w1="abc", w2="def"', hidden: true },
    ],
    mcq: {
      question: "In 'dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])', what does 'dp[i-1][j]' correspond to?",
      options: [
        "Deleting character word1[i-1] from word1 cleanly",
        "Inserting character word2[j-1] into word1",
        "Replacing word1[i-1] with word2[j-1]",
        "Swapping adjacent characters",
      ],
      answer: "Deleting character word1[i-1] from word1 cleanly",
      explanation: "Remaining prefixes after deleting word1[i-1] leave word1[0..i-2] matching word2[0..j-1] -> 'dp[i-1][j]'!",
    },
  },
];
