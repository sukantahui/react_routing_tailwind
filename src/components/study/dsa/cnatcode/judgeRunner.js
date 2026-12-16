// In-browser deterministic JavaScript test-case judge for DSA CNAT Code Arena

/**
 * Deep clone JSON-safe values so user code mutations on input arrays do not
 * corrupt expected output calculation or subsequent re-runs.
 */
export function deepClone(val) {
  if (val === null || typeof val !== "object") return val;
  if (Array.isArray(val)) return val.map(deepClone);
  const out = {};
  for (const k of Object.keys(val)) {
    out[k] = deepClone(val[k]);
  }
  return out;
}

/**
 * Normalize nested array/object comparisons (supports optional order-insensitive
 * array-of-arrays comparison like 3Sum or Subsets).
 */
export function normalizeForCompare(val, mode = "exact") {
  if (mode === "unordered-nested" && Array.isArray(val)) {
    const innerNormalized = val.map((item) =>
      Array.isArray(item)
        ? [...item].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
        : item
    );
    return [...innerNormalized].sort((a, b) =>
      JSON.stringify(a).localeCompare(JSON.stringify(b))
    );
  }
  if (mode === "unordered-flat" && Array.isArray(val)) {
    return [...val].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  }
  return val;
}

export function deepEqual(a, b, mode = "exact") {
  const na = normalizeForCompare(a, mode);
  const nb = normalizeForCompare(b, mode);
  if (Object.is(na, nb)) return true;
  if (typeof na !== typeof nb || na === null || nb === null) return false;
  if (Array.isArray(na) && Array.isArray(nb)) {
    if (na.length !== nb.length) return false;
    for (let i = 0; i < na.length; i++) {
      if (!deepEqual(na[i], nb[i], "exact")) return false;
    }
    return true;
  }
  if (typeof na === "object" && typeof nb === "object") {
    const ka = Object.keys(na);
    const kb = Object.keys(nb);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => Object.prototype.hasOwnProperty.call(nb, k) && deepEqual(na[k], nb[k], "exact"));
  }
  return false;
}

export function formatValue(val) {
  if (val === undefined) return "undefined";
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

/**
 * Compile user JavaScript source and invoke named function across test cases.
 */
export function runJsJudge({
  code,
  fnName,
  testCases,
  compareMode = "exact",
}) {
  let activeLogs = [];
  const consoleBridge = {
    log: (...args) => activeLogs.push(args.map((a) => (typeof a === "string" ? a : formatValue(a))).join(" ")),
    warn: (...args) => activeLogs.push("[warn] " + args.map(String).join(" ")),
    error: (...args) => activeLogs.push("[err] " + args.map(String).join(" ")),
  };

  let runner;
  try {
    const factory = new Function(
      "__consoleProxy",
      `"use strict";
       const console = __consoleProxy;
       ${code}
       if (typeof ${fnName} !== "function") {
         throw new Error("Function '${fnName}' is not defined. Keep the required function signature.");
       }
       return ${fnName};`
    );
    runner = factory(consoleBridge);
  } catch (err) {
    return {
      compileError: err?.message || String(err),
      passedCount: 0,
      totalCount: testCases.length,
      allPassed: false,
      results: [],
    };
  }

  const results = [];
  let passedCount = 0;

  for (let idx = 0; idx < testCases.length; idx++) {
    const tc = testCases[idx];
    activeLogs = [];

    try {
      const argsCopy = deepClone(tc.args);
      const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
      const actual = runner(...argsCopy);
      const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
      const elapsedMs = Math.max(0.01, Number((t1 - t0).toFixed(2)));
      const passed = deepEqual(actual, tc.expected, compareMode);
      if (passed) passedCount++;

      results.push({
        caseIndex: idx + 1,
        label: tc.label || `Case ${idx + 1}`,
        isHidden: Boolean(tc.hidden),
        inputDisplay: tc.inputDisplay,
        expected: tc.expected,
        actual,
        passed,
        runtimeMs: elapsedMs,
        logs: [...activeLogs],
        error: null,
      });
    } catch (err) {
      results.push({
        caseIndex: idx + 1,
        label: tc.label || `Case ${idx + 1}`,
        isHidden: Boolean(tc.hidden),
        inputDisplay: tc.inputDisplay,
        expected: tc.expected,
        actual: undefined,
        passed: false,
        runtimeMs: 0,
        logs: [...activeLogs],
        error: err?.message || String(err),
      });
    }
  }

  return {
    compileError: null,
    passedCount,
    totalCount: testCases.length,
    allPassed: passedCount === testCases.length,
    results,
  };
}
