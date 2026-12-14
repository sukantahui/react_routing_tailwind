import {
  analyzeIterativeCode,
  solveRecurrenceExpr,
} from "../study/dsa/topics/010_001b_step-by-step-time-complexity-calculator-and-solver/complexityAnalyzerEngine.js";

export { solveRecurrenceExpr };

/**
 * Converts simple Python indentation-based loops/ifs into brace-delimited pseudo-C
 * so the iterative loop stack analyzer handles Python naturally.
 */
function normalizePythonToBraces(source) {
  const looksPython = /\bdef\s+\w+\s*\(|\bfor\s+\w+\s+in\s+range\s*\(|:\s*($|#)/m.test(source);
  if (!looksPython) return source;

  const lines = source.split("\n");
  const out = [];
  const indentStack = [0];

  for (const raw of lines) {
    const cleaned = raw.replace(/#.*$/, "");
    if (!cleaned.trim()) continue;

    const indent = cleaned.match(/^(\s*)/)[1].length;
    while (indentStack.length > 1 && indent < indentStack[indentStack.length - 1]) {
      indentStack.pop();
      out.push("}");
    }

    let stmt = cleaned.trim();

    // Translate `for i in range(...)` variants (handles nested parens like range(len(arr)))
    const pyRange = stmt.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\s*\((.+)\)\s*:$/);
    const pyForEach = !pyRange && stmt.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+)\s*:$/);
    const pyWhile = stmt.match(/^while\s+(.+)\s*:$/);

    if (pyRange) {
      const v = pyRange[1];
      const argsStr = pyRange[2];
      // Split top-level commas only
      const args = [];
      let parenDepth = 0;
      let cur = "";
      for (const ch of argsStr) {
        if (ch === "(") parenDepth++;
        else if (ch === ")") parenDepth--;
        if (ch === "," && parenDepth === 0) {
          args.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      if (cur.trim()) args.push(cur.trim());

      if (args.length >= 3) {
        const stepNum = args[2];
        const upd = stepNum.startsWith("-") ? `${v} -= ${stepNum.slice(1)}` : `${v} += ${stepNum}`;
        stmt = `for (${v} = ${args[0]}; ${v} < ${args[1]}; ${upd}) {`;
      } else if (args.length === 2) {
        stmt = `for (${v} = ${args[0]}; ${v} < ${args[1]}; ${v}++) {`;
      } else {
        stmt = `for (${v} = 0; ${v} < ${args[0] || "n"}; ${v}++) {`;
      }
      indentStack.push(indent + 1);
    } else if (pyForEach) {
      const v = pyForEach[1];
      stmt = `for (${v} = 0; ${v} < n; ${v}++) {`;
      indentStack.push(indent + 1);
    } else if (pyWhile) {
      stmt = `while (${pyWhile[1].trim()}) {`;
      indentStack.push(indent + 1);
    } else if (stmt.endsWith(":")) {
      stmt = stmt.slice(0, -1) + " {";
      indentStack.push(indent + 1);
    } else {
      stmt = stmt.replace(/\/\//g, "/");
      if (!stmt.endsWith(";")) stmt += ";";
    }

    out.push(stmt);
  }

  while (indentStack.length > 1) {
    indentStack.pop();
    out.push("}");
  }

  return out.join("\n");
}

/**
 * Attempts to detect whether the user pasted a recursive function definition
 * and derives its recurrence T(n) + step-by-step recursion proof automatically.
 */
function detectRecursiveFunction(source) {
  // Match C / Java / JS / Python function name
  const fnMatch =
    source.match(/(?:^|\n)\s*(?:def|function|(?:public|private|static|\s)*[\w<>[\]]+\s+)\s*([a-zA-Z_]\w*)\s*\(([^)]*)\)/m);
  if (!fnMatch) return null;

  const fnName = fnMatch[1];
  const keywords = new Set(["if", "for", "while", "switch", "return", "sizeof", "main"]);
  if (keywords.has(fnName)) return null;

  const callRegex = new RegExp(`\\b${fnName}\\s*\\(([^)]*)\\)`, "g");
  const allMatches = [...source.matchAll(callRegex)];
  // Must have at least 2 occurrences (1 signature + >=1 self recursive call)
  if (allMatches.length < 2) return null;

  const selfCalls = allMatches.slice(1).map((m) => m[1].trim());
  const numCalls = selfCalls.length;
  const joinedArgs = selfCalls.join(" | ");

  const hasTernaryHalf = /\?\s*[a-zA-Z_]\w*\s*\([^)]*\)\s*:/.test(source) && /mid|\/2|>>\s*1/.test(source);
  const hasElseHalf = /\belse\b/.test(source) && /mid|\/2|>>\s*1/.test(source) && numCalls === 2;
  const effectiveDivCalls = hasTernaryHalf || hasElseHalf ? 1 : numCalls;

  // Determine inner non-recursive work f(n)
  const hasMergeOrLoop =
    /\bmerge\s*\(|\bpartition\s*\(/i.test(source) ||
    /\bfor\s*\(|\bwhile\s*\(/.test(source);
  const fnWork = hasMergeOrLoop ? "n" : "1";

  // 1. Fibonacci T(n-1) + T(n-2)
  if (
    selfCalls.length >= 2 &&
    (/-\s*1/.test(selfCalls[0]) && /-\s*2/.test(selfCalls[1]) ||
     /-\s*2/.test(selfCalls[0]) && /-\s*1/.test(selfCalls[1]))
  ) {
    const solved = solveRecurrenceExpr("T(n) = T(n-1) + T(n-2) + 1");
    return {
      mode: "recursive",
      fnName,
      recurrence: `T(n) = T(n - 1) + T(n - 2) + Θ(${fnWork})`,
      dominant: "2^n",
      bigO: "O(2ⁿ)",
      tightTheta: "Θ(1.618ⁿ)",
      auxSpace: "O(n) Call Stack",
      steps: [
        {
          step: "Step 1 · Detect Recursion",
          detail: `Function \`${fnName}\` calls itself ${numCalls} times with \`(n - 1)\` and \`(n - 2)\`.`,
        },
        {
          step: "Step 2 · Write Recurrence Equation",
          detail: `Work = call 1 + call 2 + local arithmetic ⇒ T(n) = T(n - 1) + T(n - 2) + O(1).`,
        },
        {
          step: "Step 3 · Count Recursion Tree Boxes",
          detail: solved.steps.join(" "),
        },
        {
          step: "Step 4 · Final Complexity & Space",
          detail: `Exact growth is ${solved.result}; commonly quoted as O(2ⁿ) in interviews. Max call depth = n ⇒ O(n) Auxiliary Stack Space.`,
        },
      ],
      lineAnalysis: buildRecursiveLineTable(source, fnName, effectiveDivCalls, fnWork),
      warnings: ["Tip: Adding a memo[] array (Dynamic Programming) turns O(2ⁿ) into fast O(n)!"],
    };
  }

  // 2. Halving / Divide-and-Conquer (n / 2 or mid)
  const isHalf = /\/\s*2|>>\s*1|\bmid\b/.test(joinedArgs) || (/mid/.test(source) && /bsearch|binary|mergeSort|quickSort/i.test(fnName + source));
  if (isHalf) {
    const expr = `T(n) = ${effectiveDivCalls}*T(n/2) + ${fnWork}`;
    const solved = solveRecurrenceExpr(expr);
    const bigODisplay =
      effectiveDivCalls === 1 && fnWork === "1"
        ? "O(log n)"
        : effectiveDivCalls === 2 && fnWork === "n"
        ? "O(n log n)"
        : `O(${solved.result?.replace(/^Θ\(|\)$/g, "") || "n log n"})`;

    return {
      mode: "recursive",
      fnName,
      recurrence: `T(n) = ${effectiveDivCalls === 1 ? "" : effectiveDivCalls}T(n / 2) + Θ(${fnWork})`,
      dominant: effectiveDivCalls === 1 && fnWork === "1" ? "log n" : "n log n",
      bigO: bigODisplay,
      tightTheta: solved.result || bigODisplay,
      auxSpace: "O(log n) Stack (plus merge buffer if applicable)",
      steps: [
        {
          step: "Step 1 · Detect Divide & Conquer",
          detail: `Function \`${fnName}\` splits problem size in HALF (\`n / 2\` or \`mid\`), running ${effectiveDivCalls} active branch(es) per call${
            hasTernaryHalf || hasElseHalf ? " (only 1 side taken inside if/else!)" : ""
          }.`,
        },
        {
          step: "Step 2 · Measure Per-Call Work f(n)",
          detail: hasMergeOrLoop
            ? "Each level runs a linear loop / merge() / partition() across n items ⇒ f(n) = Θ(n)."
            : "Only O(1) index/comparison math happens inside each call ⇒ f(n) = Θ(1).",
        },
        {
          step: "Step 3 · Apply Master Theorem",
          detail: `${solved.method}: ${solved.steps.join(" ")}`,
        },
        {
          step: "Step 4 · Final Complexity & Space",
          detail: `Combined time complexity is ${solved.result} (${bigODisplay}). Balanced halving reaches depth log₂(n) ⇒ O(log n) call stack.`,
        },
      ],
      lineAnalysis: buildRecursiveLineTable(source, fnName, effectiveDivCalls, fnWork),
      warnings: [],
    };
  }

  // 3. Linear subtraction recursion T(n) = a*T(n - c) + f(n)
  const subStepMatch = joinedArgs.match(/-\s*(\d+)/);
  const subStep = subStepMatch ? Number(subStepMatch[1]) : 1;
  const expr = `T(n) = ${numCalls}*T(n-${subStep}) + ${fnWork}`;
  const solved = solveRecurrenceExpr(expr);
  const rawRes = solved.ok ? solved.result : numCalls > 1 ? "Θ(2ⁿ)" : "Θ(n)";
  const cleanRes = rawRes.replace(/^Θ\(|\)$/g, "");

  return {
    mode: "recursive",
    fnName,
    recurrence: `T(n) = ${numCalls === 1 ? "" : numCalls}T(n - ${subStep}) + Θ(${fnWork})`,
    dominant: cleanRes,
    bigO: `O(${cleanRes})`,
    tightTheta: rawRes,
    auxSpace: "O(n) Call Stack Frames",
    steps: [
      {
        step: "Step 1 · Detect Recursive Self-Calls",
        detail: `Function \`${fnName}\` invokes itself ${numCalls} time(s), shrinking input linearly by -${subStep}.`,
      },
      {
        step: "Step 2 · Write Recurrence Equation",
        detail: `Each frame performs Θ(${fnWork}) local work plus ${numCalls} recursive call(s) ⇒ T(n) = ${
          numCalls === 1 ? "" : numCalls
        }T(n - ${subStep}) + Θ(${fnWork}).`,
      },
      {
        step: "Step 3 · Unroll / Count Tree Depth",
        detail: solved.ok ? solved.steps.join(" ") : "Linearly shrinks until hitting base case in n steps.",
      },
      {
        step: "Step 4 · Final Complexity & Space",
        detail: `Result = ${rawRes} (Big-O: O(${cleanRes})). Recursion chain reaches depth n ⇒ O(n) auxiliary stack memory.`,
      },
    ],
    lineAnalysis: buildRecursiveLineTable(source, fnName, numCalls, fnWork),
    warnings:
      numCalls >= 2
        ? [`Exponential Tree Alert: ${numCalls} calls per frame of (n - ${subStep}) doubles/multiplies total boxes every level!`]
        : [],
  };
}

function buildRecursiveLineTable(source, fnName, activeBranches, fnWork) {
  const lines = source.split("\n");
  const rows = [];
  const callRe = new RegExp(`\\b${fnName}\\s*\\(`);
  let insideSig = true;

  lines.forEach((raw, i) => {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("//")) return;
    let role = "Θ(1)";
    let explain = "Simple constant step";

    if (insideSig && callRe.test(trimmed)) {
      insideSig = false;
      role = "Entry";
      explain = `Recursive function \`${fnName}\` definition`;
    } else if (/^if\s*\(/.test(trimmed) && /return/.test(trimmed)) {
      role = "O(1) Base";
      explain = "Stopping Base Case condition";
    } else if (callRe.test(trimmed)) {
      role = `Branch ×${activeBranches}`;
      explain = "Recursive self-call expanding recursion tree";
    } else if (/\b(for|while)\s*\(|\b(merge|partition)\s*\(/.test(trimmed)) {
      role = `Θ(${fnWork})`;
      explain = "Per-frame work done at each recursion level";
    }

    rows.push({
      lineNo: i + 1,
      code: raw,
      depth: callRe.test(trimmed) ? 1 : 0,
      freq: role,
      cumulative: role === "Entry" ? "—" : role,
      note: explain,
    });
  });

  return rows;
}

/**
 * Inspects `while (cond) { body }` blocks so multiplicative/halving updates
 * inside the while body (`i = i / 2`, `n //= 2`, `mid = (l+r)/2`) are detected
 * cleanly alongside standard `for (...; ...; i /= 2)` loops.
 */
function enrichWhileHeadersForAnalyzer(braceSource) {
  const lines = braceSource.split("\n");
  const out = [...lines];

  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(/^while\s*\(([^)]+)\)\s*\{?/);
    if (!m) continue;

    // Gather lines inside this while block up to matching closing brace
    let depth = (lines[i].match(/\{/g) || []).length - (lines[i].match(/\}/g) || []).length;
    const bodyLines = [];
    let j = i + 1;
    while (j < lines.length && (depth > 0 || !lines[i].includes("{"))) {
      const bLine = lines[j];
      bodyLines.push(bLine);
      depth += (bLine.match(/\{/g) || []).length - (bLine.match(/\}/g) || []).length;
      if (depth <= 0) break;
      j++;
    }
    const bodyText = bodyLines.join("\n");
    const cond = m[1].trim();
    const condVarMatch = cond.match(/([a-zA-Z_]\w*)\s*(?:<=|>=|<|>|!=)/);
    const v = condVarMatch ? condVarMatch[1] : "i";

    if (new RegExp(`\\b${v}\\s*=\\s*${v}\\s*\\*\\s*${v}|\\b${v}\\s*\\*=\\s*${v}`).test(bodyText)) {
      out[i] = `for (; ${cond}; ${v} *= ${v}) {`;
    } else if (/\/\s*=\s*\d+|>>=\s*\d+|\b\w+\s*=\s*\w+\s*\/\s*\d+|\bmid\s*=/.test(bodyText)) {
      out[i] = `for (; ${cond}; ${v} /= 2) {`;
    } else if (/\*\s*=\s*\d+|<<=\s*\d+|\b\w+\s*=\s*\w+\s*\*\s*\d+/.test(bodyText)) {
      out[i] = `for (; ${cond}; ${v} *= 2) {`;
    }
  }

  return out.join("\n");
}

/**
 * Formats any code / algorithm snippet (C, Java, JS, Python, or pseudocode)
 * into a unified step-by-step analysis payload for TimeComplexityCalculator.
 */
export function analyzeAnyCode(rawSource) {
  const source = (rawSource || "").trim();
  if (!source) {
    return null;
  }

  // First check recursive function definition
  const rec = detectRecursiveFunction(source);
  if (rec) return rec;

  // Otherwise run iterative analyzer (with Python normalization + while-body step inference)
  const normalized = normalizePythonToBraces(source);
  const displayLines = normalized.split("\n");
  const analyzerSource = enrichWhileHeadersForAnalyzer(normalized);
  const res = analyzeIterativeCode(analyzerSource);

  // Detect monotonic Two-Pointer sliding window inside `for (...) { ... while (...) l++; }`
  const twoPointerDetected =
    /for\s*\([^)]+\)[\s\S]*while\s*\([^)]+\)[\s\S]*(?:l\+\+|left\+\+|start\+\+|j\+\+)/.test(normalized) &&
    !/\bl\s*=\s*0\b|\bleft\s*=\s*0\b/.test(normalized.split("for")[1] || "");

  let finalDominant = res.dominant;
  const warnings = [...res.warnings];
  const steps = [];

  if (twoPointerDetected && finalDominant === "n^2") {
    finalDominant = "n";
    warnings.push(
      "Monotonic Two-Pointer Detected: The inner `while` pointer only advances forward without resetting to 0 inside `for`, so combined moves stay ≤ 2n ⇒ O(n)!"
    );
  }

  const lineBreakdownSummary =
    res.stepsLog.length > 0
      ? res.stepsLog.join(" ")
      : "No loops or recursive calls detected — every statement runs a constant 1 time.";

  steps.push({
    step: "Step 1 · Identify Loops & Control Structures",
    detail: lineBreakdownSummary,
  });

  const nonConstTerms = res.lineAnalysis
    .map((l) => l.cumulative)
    .filter((c, i, arr) => c !== "Θ(1)" && arr.indexOf(c) === i);

  steps.push({
    step: "Step 2 · Combine Sequential & Nested Blocks",
    detail:
      nonConstTerms.length > 0
        ? `Observed block complexity terms: ${nonConstTerms.join(" , ")}. Sequential blocks ADD; nested blocks MULTIPLY.`
        : "Every statement lies at depth 0 (outside any loop) ⇒ constant work T(n) = c.",
  });

  steps.push({
    step: "Step 3 · Drop Constants & Keep Dominant Bully Term",
    detail:
      res.lowerTerms.length > 0
        ? `Keeping highest growth term \`${finalDominant}\` and dropping smaller lower-order term(s): ${res.lowerTerms.join(", ")}.`
        : `Dominant growth term is cleanly \`${finalDominant}\` after dropping any constant coefficients (+c or ×c).`,
  });

  steps.push({
    step: "Step 4 · Conclude Time & Auxiliary Space",
    detail: `Time Complexity = O(${finalDominant}) [Tight Bound: Θ(${finalDominant})]. Iterative variables reuse one stack frame unless allocating extra arrays.`,
  });

  // Heuristic Auxiliary Space check
  const allocatesN = /\bmalloc\b|\bcalloc\b|\bnew\s+(?:int|long|char|Array)|\[\s*n\s*\]|\[0\]\s*\*\s*n/.test(source) &&
    !/int\s+\w+\s*\[\s*\]/.test(source.split("\n")[0] || "");

  return {
    mode: "iterative",
    fnName: null,
    recurrence: null,
    dominant: finalDominant,
    bigO: `O(${finalDominant})`,
    tightTheta: `Θ(${finalDominant})`,
    auxSpace: allocatesN ? "O(n) Extra Array/Heap Allocation" : "O(1) Constant Auxiliary Space",
    steps,
    lineAnalysis: res.lineAnalysis.map((row) => ({
      ...row,
      code: displayLines[row.lineNo - 1] ?? row.code,
      note: row.depth === 0 ? "Runs once (outside loops)" : `Inside depth-${row.depth} loop (${row.freq})`,
    })),
    warnings,
  };
}

/**
 * Evaluates numeric operation estimate for a complexity label at n.
 */
export function evaluateScalingAtN(dominant, n) {
  const d = (dominant || "1").toLowerCase();
  if (d === "1") return 1;
  if (d.includes("log log")) return Math.max(1, Math.round(Math.log2(Math.max(2, Math.log2(Math.max(4, n))))));
  if (d === "(log n)^2") return Math.pow(Math.max(1, Math.log2(n)), 2);
  if (d === "log n") return Math.max(1, Math.ceil(Math.log2(n)));
  if (d.includes("sqrt")) return Math.max(1, Math.round(Math.sqrt(n)));
  if (d === "n + m") return 2 * n;
  if (d === "n * m") return n * n;
  if (d === "n log n") return Math.max(1, Math.round(n * Math.max(1, Math.log2(n))));
  if (d === "n^2") return n * n;
  if (d === "n^3") return n * n * n;
  if (d === "2^n") return n <= 30 ? Math.pow(2, n) : Infinity;
  return n;
}

export const CODE_PRESETS = [
  {
    id: "const",
    label: "1. Constant Add O(1)",
    code: `int sumTwo(int a, int b) {\n  int ans = a + b;\n  return ans;\n}`,
  },
  {
    id: "simple-loop",
    label: "2. Linear Sum O(n)",
    code: `int sum = 0;\nfor (int i = 0; i < n; i++) {\n  sum += arr[i];\n}`,
  },
  {
    id: "seq-loops",
    label: "3. Sequential Loops O(n)",
    code: `for (int i = 0; i < n; i++) sum += a[i];\nfor (int j = 0; j < n; j++) prod *= a[j];`,
  },
  {
    id: "binary-loop",
    label: "4. Halving Loop O(log n)",
    code: `int i = n;\nwhile (i > 1) {\n  i = i / 2;\n  steps++;\n}`,
  },
  {
    id: "prime-sqrt",
    label: "5. Prime Sqrt Check O(√n)",
    code: `for (int i = 2; i * i <= n; i++) {\n  if (n % i == 0) return 0;\n}`,
  },
  {
    id: "triangle-loop",
    label: "6. Triangle Loop O(n²)",
    code: `for (int i = 0; i < n; i++) {\n  for (int j = 0; j <= i; j++) {\n    pairs++;\n  }\n}`,
  },
  {
    id: "n-log-n-loop",
    label: "7. Linear × Log O(n log n)",
    code: `for (int i = 0; i < n; i++) {\n  for (int j = n; j >= 1; j /= 2) {\n    ops++;\n  }\n}`,
  },
  {
    id: "two-vars",
    label: "8. Two Arrays O(n + m)",
    code: `for (int i = 0; i < n; i++) totalA += A[i];\nfor (int j = 0; j < m; j++) totalB += B[j];`,
  },
  {
    id: "python-nested",
    label: "9. Python Nested O(n²)",
    code: `def count_pairs(n):\n    total = 0\n    for i in range(n):\n        for j in range(i, n):\n            total += 1\n    return total`,
  },
  {
    id: "rec-bsearch",
    label: "10. Recursive Binary Search O(log n)",
    code: `int bsearch(int a[], int l, int r, int k) {\n  if (l > r) return -1;\n  int mid = (l + r) / 2;\n  if (a[mid] == k) return mid;\n  return k < a[mid] ? bsearch(a, l, mid - 1, k) : bsearch(a, mid + 1, r, k);\n}`,
  },
  {
    id: "rec-mergesort",
    label: "11. Merge Sort Recursion O(n log n)",
    code: `void mergeSort(int a[], int l, int r) {\n  if (l >= r) return;\n  int mid = (l + r) / 2;\n  mergeSort(a, l, mid);\n  mergeSort(a, mid + 1, r);\n  merge(a, l, mid, r);\n}`,
  },
  {
    id: "rec-fib",
    label: "12. Naive Fibonacci O(2ⁿ)",
    code: `int fib(int n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}`,
  },
];
