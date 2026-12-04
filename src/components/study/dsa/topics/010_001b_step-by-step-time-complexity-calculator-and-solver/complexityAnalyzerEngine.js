// ============================================================================
// complexityAnalyzerEngine.js - Fast Deterministic Static Time Complexity Engine
// Parses iterative C / Java / JS / pseudocode loops AND recursive recurrences
// step-by-step in < 1 ms with zero network calls.
// ============================================================================

const GROWTH_ORDER = {
  "1": 0,
  "log log n": 1,
  "log n": 2,
  "(log n)^2": 2.5,
  "sqrt(n)": 3,
  "n": 4,
  "m": 4,
  "n + m": 4.2,
  "n log log n": 4.5,
  "n log n": 5,
  "n sqrt(n)": 5.5,
  "n^2": 6,
  "n * m": 6.1,
  "n^3": 7,
  "n^4": 8,
  "2^n": 9,
  "n!": 10,
};

function termRank(t) {
  if (GROWTH_ORDER[t] !== undefined) return GROWTH_ORDER[t];
  const m = t.match(/^n\^(\d+(?:\.\d+)?)$/);
  if (m) return 4 + Number(m[1]);
  return 4;
}

function classifySingleLoop(header) {
  const clean = header.replace(/\s+/g, " ").trim();

  // Extract for(init; cond; step) OR while(cond)
  let init = "", cond = "", step = "";
  const forMatch = clean.match(/^for\s*\(([^;]*);([^;]*);([^)]*)\)/);
  if (forMatch) {
    init = forMatch[1].trim();
    cond = forMatch[2].trim();
    step = forMatch[3].trim();
  } else {
    const whileMatch = clean.match(/^while\s*\((.+)\)/);
    if (whileMatch) cond = whileMatch[1].trim();
  }

  // Extract loop variable name if possible
  const varMatch =
    init.match(/([a-zA-Z_]\w*)\s*=/) ||
    step.match(/([a-zA-Z_]\w*)\s*(\+\+|--|\*=|\/=|\+=|-=|=)/) ||
    cond.match(/([a-zA-Z_]\w*)\s*(<=|>=|<|>|!=)/);
  const v = varMatch ? varMatch[1] : "i";

  // 1. Fixed constant bound check e.g. k < 10 or i <= 25
  const constBound = cond.match(/[<=>!]+\s*(\d+)\s*$/);
  const isZeroStart = /=\s*0\b|=\s*1\b|=\s*2\b/.test(init);
  if (constBound && isZeroStart && (/(\+\+|--|\+=\s*1)/.test(step) || step === "")) {
    const limitVal = Number(constBound[1]);
    return {
      varName: v,
      kind: "constant",
      term: "1",
      freqDesc: `${limitVal} (fixed constant)`,
      reason: `Loop variable ${v} runs up to fixed constant ${limitVal} regardless of n → O(1).`,
    };
  }

  // 2. Squaring / root-squaring step: i = i * i or i *= i
  const sqRe = new RegExp(`(${v}\\s*=\\s*${v}\\s*\\*\\s*${v}|${v}\\s*\\*=\\s*${v}|pow\\s*\\(\\s*${v}\\s*,\\s*2\\s*\\))`);
  if (sqRe.test(step)) {
    return {
      varName: v,
      kind: "loglog",
      term: "log log n",
      freqDesc: "log₂(log₂ n)",
      reason: `${v} squares each iteration (2 → 4 → 16 → 2^(2^k)), reaching n in O(log log n) steps.`,
    };
  }

  // 3. Bitmask 2^n upper bound: (1 << n) or pow(2, n)
  if (/1\s*<<\s*n|pow\s*\(\s*2\s*,\s*n\s*\)/i.test(cond)) {
    if (/\*=|<<=/.test(step) || /\+\s*=?\s*i/.test(step)) {
      return {
        varName: v,
        kind: "linear",
        term: "n",
        freqDesc: "log₂(2ⁿ) = n",
        reason: `Upper bound is 2ⁿ while ${v} doubles each step → log₂(2ⁿ) = Θ(n)!`,
      };
    }
    return {
      varName: v,
      kind: "exponential",
      term: "2^n",
      freqDesc: "2ⁿ",
      reason: `Stepping +1 up to 1 << n (2ⁿ) iterates across all 2ⁿ masks → Θ(2ⁿ)!`,
    };
  }

  // 4. Multiplicative / Dividing step: *= 2, /= 2, <<= 1, >>= 1, i = i * 2, i = i / 2
  if (/\*=|\/=|<<=|>>=|=\s*[a-zA-Z_]\w*\s*[*\/]\s*\d+/.test(step)) {
    const isDiv = /\/=|>>=|\/\s*\d+/.test(step);
    return {
      varName: v,
      kind: isDiv ? "divlog" : "multlog",
      term: "log n",
      freqDesc: "log₂(n)",
      reason: `${v} ${isDiv ? "divides" : "multiplies"} by a constant factor every iteration → O(log n).`,
    };
  }

  // 5. Square-root bound: i * i <= n or i <= n / i or i <= sqrt(n)
  if (/[a-zA-Z_]\w*\s*\*\s*[a-zA-Z_]\w*\s*<=?|sqrt\s*\(/.test(cond) || new RegExp(`${v}\\s*<=\\s*n\\s*\\/\\s*${v}`).test(cond)) {
    return {
      varName: v,
      kind: "sqrt",
      term: "sqrt(n)",
      freqDesc: "√n",
      reason: `Condition ${cond} halts once ${v} passes √n → Θ(√n).`,
    };
  }

  // 6. Harmonic jump by outer variable: j += i (where i != j)
  const addOther = step.match(/^([a-zA-Z_]\w*)\s*\+=\s*([a-zA-Z_]\w*)$/);
  if (addOther && addOther[1] !== addOther[2]) {
    return {
      varName: v,
      kind: "harmonic",
      term: "harmonic",
      stepVar: addOther[2],
      freqDesc: `⌊n / ${addOther[2]}⌋`,
      reason: `${v} jumps by outer variable +${addOther[2]}, giving n/${addOther[2]} iterations (Harmonic Σ n/i = Θ(n log n))!`,
    };
  }

  // 7. Dependent linear bound vs outer variable (e.g. j < i or j <= i or j = i; j < n)
  const depOuter = cond.match(/^[a-zA-Z_]\w*\s*<=?\s*([a-zA-Z_]\w*)\s*$/) || init.match(/=\s*([a-zA-Z_]\w*)\s*$/);
  const depVar = depOuter ? depOuter[1] : null;
  const usesM = /\bm\b/.test(cond) && !/\bn\b/.test(cond);
  if (usesM) {
    return {
      varName: v,
      kind: "linearM",
      term: "m",
      freqDesc: "m",
      reason: `Loop depends on secondary input dimension m → Θ(m).`,
    };
  }

  if (cond.includes("i * i") || cond.includes("i*i")) {
    return {
      varName: v,
      kind: "poly2",
      term: "n^2",
      freqDesc: "i²",
      reason: `Inner bound scales as i², summing 1² + 2² + ... + n² = Θ(n³) inside an n-loop.`,
    };
  }

  if (depVar && depVar !== v && depVar !== "n" && depVar !== "N" && depVar !== "m" && depVar !== "0" && depVar !== "1") {
    return {
      varName: v,
      kind: "triangular",
      term: "n",
      depVar,
      freqDesc: depVar,
      reason: `Bound depends directly on outer loop variable ${depVar} (forming triangular/geometric series).`,
    };
  }

  return {
    varName: v,
    kind: "linear",
    term: "n",
    freqDesc: "n",
    reason: `Loop variable ${v} advances linearly toward n → Θ(n).`,
  };
}

function combineNestedLoops(loops) {
  if (loops.length === 0) return { term: "1", explain: "No enclosing loops (O(1) statement)." };
  if (loops.length === 1) {
    const l = loops[0];
    return { term: l.term, explain: `${l.freqDesc} → Θ(${l.term})` };
  }

  // Special 2-loop interactions:
  if (loops.length === 2) {
    const [a, b] = loops;
    // Decaying or growing geometric series inside log loop: j < i while i *= 2 or i /= 2
    if ((a.kind === "divlog" || a.kind === "multlog") && b.kind === "triangular") {
      return {
        term: "n",
        explain: `Outer ${a.freqDesc} paired with dependent inner bound ${b.depVar}: geometric sum n + n/2 + n/4 + ... ≤ 2n → Θ(n) (NOT Θ(n log n)!)`,
      };
    }
    // Harmonic divisor jump: j += i inside i=1..n
    if (a.kind === "linear" && b.kind === "harmonic") {
      return {
        term: "n log n",
        explain: `Outer n paired with +${b.stepVar} jumps: Σ (n / ${b.stepVar}) = n·(1 + 1/2 + ... + 1/n) → Θ(n log n)!`,
      };
    }
    // Outer n + inner i^2
    if (a.kind === "linear" && b.kind === "poly2") {
      return {
        term: "n^3",
        explain: `Σ(i=1..n) i² = n(n+1)(2n+1)/6 → Θ(n³)!`,
      };
    }
    // Outer sqrt(n) + inner j <= i -> (sqrt(n))^2 / 2 = n
    if (a.kind === "sqrt" && b.kind === "triangular") {
      return {
        term: "n",
        explain: `Outer √n with triangular j ≤ ${b.depVar}: Σ(i=1..√n) i ≈ (√n)² / 2 → Θ(n)!`,
      };
    }
    // Outer log log n + inner n
    if ((a.kind === "loglog" && b.kind === "linear") || (a.kind === "linear" && b.kind === "loglog")) {
      return {
        term: "n log log n",
        explain: `Product of n and log(log n) → Θ(n log log n)!`,
      };
    }
    // Both log
    if ((a.kind === "multlog" || a.kind === "divlog") && (b.kind === "multlog" || b.kind === "divlog")) {
      return {
        term: "(log n)^2",
        explain: `Two nested logarithmic loops multiply: log(n) × log(n) → Θ((log n)²)`,
      };
    }
    // One linear, one log -> n log n
    if (
      ((a.kind === "linear" || a.kind === "triangular") && (b.kind === "multlog" || b.kind === "divlog")) ||
      ((a.kind === "multlog" || a.kind === "divlog") && b.kind === "linear")
    ) {
      return {
        term: "n log n",
        explain: `Linear loop × fixed inner log loop → Θ(n log n)`,
      };
    }
    // Linear x LinearM -> n * m
    if ((a.kind === "linear" && b.kind === "linearM") || (a.kind === "linearM" && b.kind === "linear")) {
      return {
        term: "n * m",
        explain: `Independent variables n and m nested → Θ(n · m)`,
      };
    }
  }

  // Generic multiplicative aggregation across arbitrary nesting depth
  let nPow = 0;
  let mPow = 0;
  let sqrtPow = 0;
  let logPow = 0;
  let logLogPow = 0;
  let exp2N = false;

  for (const l of loops) {
    if (l.kind === "constant") continue;
    if (l.kind === "linear" || l.kind === "triangular") nPow++;
    else if (l.kind === "linearM") mPow++;
    else if (l.kind === "sqrt") sqrtPow++;
    else if (l.kind === "multlog" || l.kind === "divlog") logPow++;
    else if (l.kind === "loglog") logLogPow++;
    else if (l.kind === "harmonic") { nPow++; logPow++; }
    else if (l.kind === "exponential") exp2N = true;
  }

  // Convert sqrt^2 -> n
  nPow += Math.floor(sqrtPow / 2);
  sqrtPow = sqrtPow % 2;

  const parts = [];
  if (exp2N) parts.push("2^n");
  if (nPow === 1) parts.push("n");
  else if (nPow > 1) parts.push(`n^${nPow}`);
  if (mPow === 1) parts.push("m");
  else if (mPow > 1) parts.push(`m^${mPow}`);
  if (sqrtPow === 1) parts.push("sqrt(n)");
  if (logPow === 1) parts.push("log n");
  else if (logPow > 1) parts.push(`(log n)^${logPow}`);
  if (logLogPow === 1) parts.push("log log n");

  const term = parts.length ? parts.join(" ") : "1";
  const normalized = term.replace("n log n", "n log n").replace("n^2 ", "n^2 ");
  return {
    term: normalized,
    explain: `Nested product across ${loops.map((l) => l.freqDesc).join(" × ")} → Θ(${normalized})`,
  };
}

export function analyzeIterativeCode(source) {
  const normalizedSource = source
    .replace(/\{([^\n])/g, "{\n$1")
    .replace(/([^\n\s])\s*\}/g, "$1\n}")
    .replace(/\}\s*\}/g, "}\n}")
    .replace(/(\)\s*)(?=(?:for|while)\s*\()/g, ")\n");
  const lines = normalizedSource.split("\n");
  const loopStack = [];
  const lineAnalysis = [];
  const blockTerms = [];
  const stepsLog = [];
  const warnings = [];

  // Check for strlen() inside loop header
  if (/for\s*\([^;]*;[^;]*strlen\s*\(/.test(source)) {
    warnings.push(
      "Trap Detected: Calling strlen() inside a loop condition re-scans the string every iteration (adds × L cost unless hoisted!)."
    );
  }

  for (let idx = 0; idx < lines.length; idx++) {
    const raw = lines[idx];
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
      continue;
    }

    const isFor = /^for\s*\(/.test(trimmed);
    const isWhile = /^while\s*\(/.test(trimmed);
    let pushedHere = false;

    if (isFor || isWhile) {
      const info = classifySingleLoop(trimmed);
      loopStack.push({ ...info, depth: loopStack.length + 1, line: idx + 1 });
      pushedHere = true;
      stepsLog.push(`Line ${idx + 1}: Detected ${info.kind} loop (${info.freqDesc}) — ${info.reason}`);

      const combined = combineNestedLoops(loopStack);
      blockTerms.push(combined.term);
      lineAnalysis.push({
        lineNo: idx + 1,
        code: raw,
        depth: loopStack.length,
        freq: info.freqDesc,
        cumulative: `Θ(${combined.term})`,
      });
    } else {
      // Inspect helper calls on normal statement lines
      let extraTerm = null;
      if (/\b(sort|qsort|mergeSort)\s*\(/.test(trimmed)) extraTerm = "n log n";
      else if (/\bbinarySearch\s*\(/.test(trimmed)) extraTerm = "log n";
      else if (/\bstrlen\s*\(/.test(trimmed)) extraTerm = "n";

      if (loopStack.length > 0 || extraTerm) {
        const currentLoops = extraTerm
          ? [...loopStack, { kind: extraTerm === "n log n" ? "nlogn" : extraTerm === "log n" ? "multlog" : "linear", term: extraTerm, freqDesc: extraTerm }]
          : loopStack;
        const combined = extraTerm && loopStack.length === 0
          ? { term: extraTerm }
          : combineNestedLoops(loopStack);
        const effTerm = extraTerm && loopStack.length === 1 && loopStack[0].term === "n" && extraTerm === "log n"
          ? "n log n"
          : extraTerm && loopStack.length === 1 && loopStack[0].term === "n" && extraTerm === "n"
          ? "n^2"
          : combined.term;
        blockTerms.push(effTerm);
        lineAnalysis.push({
          lineNo: idx + 1,
          code: raw,
          depth: loopStack.length,
          freq: extraTerm ? `${effTerm} (helper)` : combineNestedLoops(loopStack).term,
          cumulative: `Θ(${effTerm})`,
        });
      } else {
        blockTerms.push("1");
        lineAnalysis.push({
          lineNo: idx + 1,
          code: raw,
          depth: 0,
          freq: "1",
          cumulative: "Θ(1)",
        });
      }
    }

    // Pop stack cleanly on closing braces or single-line brace-less loop bodies
    const opens = (trimmed.match(/\{/g) || []).length;
    const closes = (trimmed.match(/\}/g) || []).length;

    if (pushedHere && opens === 0 && trimmed.endsWith(";")) {
      // Single-line loop like `for(i=0;i<n;i++) sum++;`
      loopStack.pop();
    } else if (!pushedHere && closes > opens) {
      let diff = closes - opens;
      while (diff > 0 && loopStack.length > 0) {
        loopStack.pop();
        diff--;
      }
    }
  }

  // Sum rule across top-level / recorded block terms
  const uniqueTerms = [...new Set(blockTerms)];
  const hasN = uniqueTerms.includes("n");
  const hasM = uniqueTerms.includes("m");
  let dominant = "1";
  let maxScore = -1;

  for (const t of uniqueTerms) {
    const score = termRank(t);
    if (score > maxScore) {
      maxScore = score;
      dominant = t;
    }
  }

  // Preserve independent n + m when both appear at top level without n*m or higher
  if (dominant === "n" && hasN && hasM && maxScore <= 4.2) {
    dominant = "n + m";
  }

  const lowerTerms = uniqueTerms.filter((t) => t !== dominant && t !== "1");

  return {
    dominant,
    notation: `Θ(${dominant})`,
    lowerTerms,
    stepsLog,
    lineAnalysis,
    warnings,
  };
}

// ----------------------------------------------------------------------------
// SMART RECURRENCE EQUATION SOLVER (e.g. "T(n) = 2T(n/2) + n", "T(n) = T(n-1) + n")
// ----------------------------------------------------------------------------
function parseFExpr(rawF) {
  const s = rawF.replace(/\s+/g, "").toLowerCase();
  if (s === "1" || s === "c" || s === "o(1)" || s === "theta(1)") {
    return { label: "1", nPow: 0, logPow: 0 };
  }
  if (s === "logn" || s === "log(n)" || s === "log2(n)" || s === "o(logn)") {
    return { label: "log n", nPow: 0, logPow: 1 };
  }
  if (s === "sqrtn" || s === "sqrt(n)" || s === "n^0.5") {
    return { label: "√n", nPow: 0.5, logPow: 0 };
  }
  if (s === "nlogn" || s === "n*logn" || s === "o(nlogn)") {
    return { label: "n log n", nPow: 1, logPow: 1 };
  }
  if (s === "n" || s === "c*n" || s === "cn" || s === "o(n)") {
    return { label: "n", nPow: 1, logPow: 0 };
  }
  const powMatch = s.match(/^n\^(\d+(?:\.\d+)?)$/);
  if (powMatch) {
    const p = Number(powMatch[1]);
    return { label: `n^${p}`, nPow: p, logPow: 0 };
  }
  return null;
}

export function solveRecurrenceExpr(input) {
  const clean = input.replace(/\s+/g, "");

  // Pattern 1: Fibonacci-style 2-branch subtraction T(n) = T(n-1) + T(n-2) + c
  if (/T\(n-1\)\+T\(n-2\)/i.test(clean)) {
    return {
      ok: true,
      method: "Characteristic Equation (Asymmetric Branching Tree)",
      steps: [
        "1. Recurrence matches binary branching T(n) = T(n - 1) + T(n - 2) + O(1).",
        "2. Characteristic roots: r² - r - 1 = 0 ⇒ dominant root φ = (1 + √5) / 2 ≈ 1.618.",
        "3. Height of recursion tree = n (Space O(n)), total call leaves grow as φⁿ.",
      ],
      result: "Θ(1.618ⁿ)  [Loose upper bound: O(2ⁿ)]",
    };
  }

  // Pattern 2: Division Master Theorem: T(n) = a*T(n/b) + f(n)
  const divMatch = clean.match(/^T\(n\)=(\d*)\*?T\(n\/(\d+(?:\.\d+)?)\)\+(.+)$/i);
  if (divMatch) {
    const a = divMatch[1] === "" ? 1 : Number(divMatch[1]);
    const b = Number(divMatch[2]);
    const fInfo = parseFExpr(divMatch[3]);
    if (!fInfo || a < 1 || b <= 1) {
      return { ok: false, error: "Ensure a >= 1, b > 1, and f(n) is 1, log n, sqrt(n), n, n log n, or n^k." };
    }

    const wExp = Math.log(a) / Math.log(b);
    const wDisplay = Number.isInteger(Number(wExp.toFixed(4)))
      ? String(Math.round(wExp))
      : wExp.toFixed(3);
    const wTerm = wExp === 0 ? "1" : wExp === 1 ? "n" : `n^${wDisplay}`;

    const eps = 1e-6;
    if (fInfo.nPow + eps < wExp) {
      return {
        ok: true,
        method: "Master Theorem · Case 1 (Leaf-Heavy)",
        steps: [
          `1. Parameters: a = ${a}, b = ${b}, f(n) = ${fInfo.label}.`,
          `2. Watershed function: W(n) = n^(log_${b}(${a})) = ${wTerm}.`,
          `3. Since f(n) = ${fInfo.label} grows polynomially SLOWER than ${wTerm}, recursion leaves dominate.`,
        ],
        result: `Θ(${wTerm})`,
      };
    }

    if (Math.abs(fInfo.nPow - wExp) <= eps) {
      const k = fInfo.logPow;
      const newLog = k + 1;
      const logPart = newLog === 1 ? "log n" : `(log n)^${newLog}`;
      const ans = wExp === 0 ? logPart : `${wTerm} ${logPart}`.trim();
      return {
        ok: true,
        method: "Master Theorem · Case 2 (Balanced Across Tree Levels)",
        steps: [
          `1. Parameters: a = ${a}, b = ${b}, f(n) = ${fInfo.label}.`,
          `2. Watershed function: W(n) = n^(log_${b}(${a})) = ${wTerm}.`,
          `3. Exact tie (f(n) = Θ(${wTerm}${k > 0 ? " · log n" : ""})) across all log_${b}(n) levels → multiply by log n.`,
        ],
        result: `Θ(${ans})`,
      };
    }

    return {
      ok: true,
      method: "Master Theorem · Case 3 (Root-Heavy)",
      steps: [
        `1. Parameters: a = ${a}, b = ${b}, f(n) = ${fInfo.label}.`,
        `2. Watershed function: W(n) = n^(log_${b}(${a})) = ${wTerm}.`,
        `3. Since f(n) = ${fInfo.label} grows polynomially FASTER than ${wTerm} (and regularity a·f(n/b) ≤ c·f(n) holds), root work dominates.`,
      ],
      result: `Θ(${fInfo.label})`,
    };
  }

  // Pattern 3: Subtraction Recurrence: T(n) = a*T(n - c) + f(n)
  const subMatch = clean.match(/^T\(n\)=(\d*)\*?T\(n-(\d+)\)\+(.+)$/i);
  if (subMatch) {
    const a = subMatch[1] === "" ? 1 : Number(subMatch[1]);
    const c = Number(subMatch[2]);
    const fInfo = parseFExpr(subMatch[3]);
    if (!fInfo || a < 1 || c < 1) {
      return { ok: false, error: "Invalid subtraction recurrence syntax." };
    }

    if (a === 1) {
      const sumPow = fInfo.nPow + 1;
      const res =
        fInfo.nPow === 0 && fInfo.logPow === 1
          ? "n log n"
          : fInfo.nPow === 0
          ? "n"
          : sumPow === 2
          ? "n²"
          : `n^${sumPow}`;
      return {
        ok: true,
        method: "Linear Unrolling (Telescoping Summation)",
        steps: [
          `1. Single branch (a = 1) subtracting ${c} per step creates chain length n / ${c} = Θ(n).`,
          `2. Unrolling T(n) = Σ f(i) sums ${fInfo.label} across Θ(n) terms.`,
          `3. Integrating/summing ${fInfo.label} raises polynomial exponent by +1.`,
        ],
        result: `Θ(${res})`,
      };
    }

    const base = c === 1 ? `${a}` : `${a}^(1/${c})`;
    return {
      ok: true,
      method: "Exponential Recursion Tree (a ≥ 2 Branches with Subtraction)",
      steps: [
        `1. Branching factor a = ${a} multiplies active calls by ${a} on EVERY level.`,
        `2. Tree depth = n / ${c} (since size only shrinks by -${c} per level).`,
        `3. Leaves = ${a}^(n / ${c}) dominate any polynomial + ${fInfo.label}.`,
      ],
      result: c === 1 ? `Θ(${a}ⁿ)` : `Θ(${base}ⁿ)`,
    };
  }

  return {
    ok: false,
    error: "Supported formats: T(n) = a*T(n/b) + f(n), T(n) = a*T(n-c) + f(n), or T(n) = T(n-1) + T(n-2) + 1",
  };
}
