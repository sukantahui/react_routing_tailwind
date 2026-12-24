// ============================================================================
// complexityVisualizerEngine.js
// Pure simulation & mathematical engine for TimeComplexityVisualizer
// ============================================================================

export const COMPLEXITY_CLASSES = [
  {
    id: "O(1)",
    label: "O(1)",
    name: "Constant Time",
    color: "#10b981", // emerald-500
    badgeCls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    rating: "Optimal",
    formulaText: "f(n) = 1",
    example: "Hash lookup, array index arr[i], stack push/pop",
    calc: () => 1,
  },
  {
    id: "O(log n)",
    label: "O(log n)",
    name: "Logarithmic Time",
    color: "#06b6d4", // cyan-500
    badgeCls: "bg-cyan-500/15 text-cyan-300 border-cyan-500/40",
    rating: "Excellent",
    formulaText: "f(n) = log₂(n)",
    example: "Binary Search, Balanced BST search, Heap insert",
    calc: (n) => Math.max(1, Math.ceil(Math.log2(Math.max(1, n)))),
  },
  {
    id: "O(sqrt(n))",
    label: "O(√n)",
    name: "Square Root Time",
    color: "#14b8a6", // teal-500
    badgeCls: "bg-teal-500/15 text-teal-300 border-teal-500/40",
    rating: "Very Fast",
    formulaText: "f(n) = √n",
    example: "Trial division primality test, Jump Search",
    calc: (n) => Math.max(1, Math.floor(Math.sqrt(Math.max(1, n)))),
  },
  {
    id: "O(n)",
    label: "O(n)",
    name: "Linear Time",
    color: "#3b82f6", // blue-500
    badgeCls: "bg-blue-500/15 text-blue-300 border-blue-500/40",
    rating: "Good",
    formulaText: "f(n) = n",
    example: "Linear Search, Single loop traversal, Two Pointers",
    calc: (n) => Math.max(1, n),
  },
  {
    id: "O(n log n)",
    label: "O(n log n)",
    name: "Linearithmic Time",
    color: "#8b5cf6", // violet-500
    badgeCls: "bg-violet-500/15 text-violet-300 border-violet-500/40",
    rating: "Efficient",
    formulaText: "f(n) = n · log₂(n)",
    example: "Merge Sort, Quick Sort (avg), Heap Sort",
    calc: (n) => Math.max(1, Math.round(n * Math.max(1, Math.log2(Math.max(1, n))))),
  },
  {
    id: "O(n^2)",
    label: "O(n²)",
    name: "Quadratic Time",
    color: "#f59e0b", // amber-500
    badgeCls: "bg-amber-500/15 text-amber-300 border-amber-500/40",
    rating: "Slow for n>10⁴",
    formulaText: "f(n) = n²",
    example: "Bubble/Selection/Insertion Sort, All-Pairs Nested Loops",
    calc: (n) => n * n,
  },
  {
    id: "O(2^n)",
    label: "O(2ⁿ)",
    name: "Exponential Time",
    color: "#f43f5e", // rose-500
    badgeCls: "bg-rose-500/15 text-rose-300 border-rose-500/40",
    rating: "TLE > n=25",
    formulaText: "f(n) = 2ⁿ",
    example: "Naive Fibonacci, Power Set / Subset Recursion",
    calc: (n) => (n > 50 ? Infinity : Math.pow(2, n)),
  },
  {
    id: "O(n!)",
    label: "O(n!)",
    name: "Factorial Time",
    color: "#ec4899", // pink-500
    badgeCls: "bg-pink-500/15 text-pink-300 border-pink-500/40",
    rating: "Catastrophic",
    formulaText: "f(n) = n!",
    example: "Brute-force Traveling Salesperson, All Permutations",
    calc: (n) => {
      if (n > 18) return Infinity;
      let res = 1;
      for (let i = 2; i <= n; i++) res *= i;
      return res;
    },
  },
];

export function formatOperationCount(val) {
  if (!Number.isFinite(val)) return "∞ (Overflow)";
  if (val >= 1e12) return `${(val / 1e12).toFixed(2)}T`;
  if (val >= 1e9) return `${(val / 1e9).toFixed(2)}B`;
  if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M`;
  if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
  return Math.round(val).toLocaleString();
}

export function estimateCpuTime(ops) {
  // Assume ~10^8 simple operations per second in a standard judge / C program
  if (!Number.isFinite(ops)) return { text: "Universe Heat Death", status: "tle" };
  const sec = ops / 1e8;
  if (sec < 0.00001) return { text: "< 10 µs", status: "fast" };
  if (sec < 0.001) return { text: `${(sec * 1e6).toFixed(0)} µs`, status: "fast" };
  if (sec < 1.0) return { text: `${(sec * 1000).toFixed(1)} ms`, status: "fast" };
  if (sec < 60) return { text: `${sec.toFixed(2)} s`, status: "tle" };
  if (sec < 3600) return { text: `${(sec / 60).toFixed(1)} min`, status: "tle" };
  if (sec < 86400) return { text: `${(sec / 3600).toFixed(1)} hr`, status: "tle" };
  return { text: `${(sec / 86400).toFixed(1)} days`, status: "tle" };
}

// ============================================================================
// Pattern Step-by-Step Visual Simulations
// ============================================================================

export const VISUAL_PATTERNS = [
  {
    id: "constant",
    title: "Constant Index Lookup",
    complexity: "O(1)",
    subtitle: "Fixed 1 step — never depends on array size N",
    minN: 4,
    maxN: 16,
    defaultN: 8,
    visualType: "array",
    code: [
      "int getMiddle(int arr[], int n) {",
      "    int mid = n / 2;         // 1 op",
      "    return arr[mid];         // 1 direct RAM offset",
      "}",
    ],
  },
  {
    id: "logarithmic",
    title: "Binary Search / Halving",
    complexity: "O(log n)",
    subtitle: "Search space shrinks by half (÷ 2) on every single step",
    minN: 4,
    maxN: 16,
    defaultN: 12,
    visualType: "binary",
    code: [
      "int binarySearch(int arr[], int n, int target) {",
      "    int low = 0, high = n - 1;",
      "    while (low <= high) {            // <= ceil(log2 n) times",
      "        int mid = (low + high) / 2;  // Halves range!",
      "        if (arr[mid] == target) return mid;",
      "        else if (arr[mid] < target) low = mid + 1;",
      "        else high = mid - 1;",
      "    }",
      "    return -1;",
      "}",
    ],
  },
  {
    id: "sqrt",
    title: "Square Root Divisor Check",
    complexity: "O(√n)",
    subtitle: "Loop stops early once i × i exceeds N",
    minN: 4,
    maxN: 25,
    defaultN: 16,
    visualType: "array",
    code: [
      "bool isPrime(int n) {",
      "    for (int i = 2; i * i <= n; i++) { // Runs up to floor(√n)",
      "        if (n % i == 0) return false;",
      "    }",
      "    return true;",
      "}",
    ],
  },
  {
    id: "linear",
    title: "Single Linear Scan",
    complexity: "O(n)",
    subtitle: "Visits each element exactly once from 0 to N - 1",
    minN: 4,
    maxN: 16,
    defaultN: 8,
    visualType: "array",
    code: [
      "int arraySum(int arr[], int n) {",
      "    int sum = 0;",
      "    for (int i = 0; i < n; i++) {  // Runs n times",
      "        sum += arr[i];             // O(1) work per step",
      "    }",
      "    return sum;",
      "}",
    ],
  },
  {
    id: "nlogn",
    title: "Divide & Conquer Tree (Merge Work)",
    complexity: "O(n log n)",
    subtitle: "log₂(N) recursion levels, each level merges N elements total",
    minN: 4,
    maxN: 16,
    defaultN: 8,
    visualType: "levels",
    code: [
      "void mergeSort(int arr[], int l, int r) {",
      "    if (l >= r) return;",
      "    int mid = (l + r) / 2;         // Split into 2 halves",
      "    mergeSort(arr, l, mid);        // T(n/2)",
      "    mergeSort(arr, mid + 1, r);    // T(n/2)",
      "    merge(arr, l, mid, r);         // O(n) total per level",
      "}",
    ],
  },
  {
    id: "quadratic",
    title: "Full Nested Matrix Loop",
    complexity: "O(n²)",
    subtitle: "Fills the full N × N geometric grid: N rows × N columns",
    minN: 3,
    maxN: 8,
    defaultN: 5,
    visualType: "grid",
    code: [
      "void printAllPairs(int n) {",
      "    for (int i = 0; i < n; i++) {      // Outer: n times",
      "        for (int j = 0; j < n; j++) {  // Inner: n times each",
      "            visit(i, j);               // Total = n * n ops",
      "        }",
      "    }",
      "}",
    ],
  },
  {
    id: "triangular",
    title: "Triangular Nested Loop (j <= i)",
    complexity: "O(n²) [½ n²]",
    subtitle: "Fills lower triangle: 1+2+...+N = N(N+1)/2 ≈ ½N² → still O(n²)",
    minN: 3,
    maxN: 8,
    defaultN: 5,
    visualType: "grid",
    code: [
      "void triangularPairs(int n) {",
      "    for (int i = 0; i < n; i++) {       // Outer: i = 0..n-1",
      "        for (int j = 0; j <= i; j++) {  // Inner depends on i!",
      "            visit(i, j);                // Sum = n(n+1)/2",
      "        }",
      "    }",
      "}",
    ],
  },
  {
    id: "exponential",
    title: "Naive Fibonacci Recursion Tree",
    complexity: "O(2ⁿ)",
    subtitle: "Each call branches into 2 sub-calls — duplicate work explodes!",
    minN: 3,
    maxN: 6,
    defaultN: 4,
    visualType: "tree",
    code: [
      "int fib(int n) {",
      "    if (n <= 1) return n;          // Base case leaf",
      "    return fib(n - 1)              // Left recursive branch",
      "         + fib(n - 2);             // Right recursive branch",
      "}",
    ],
  },
];

export function generatePatternFrames(patternId, n) {
  const frames = [];

  if (patternId === "constant") {
    const mid = Math.floor(n / 2);
    frames.push({
      activeLine: 0,
      ops: 0,
      vars: { n },
      cells: Array.from({ length: n }, (_, idx) => ({ idx, state: "idle" })),
      explanation: `Call getMiddle(arr, n=${n}). Array size is ${n}, but we do not loop.`,
    });
    frames.push({
      activeLine: 1,
      ops: 1,
      vars: { n, mid },
      cells: Array.from({ length: n }, (_, idx) => ({
        idx,
        state: idx === mid ? "active" : "idle",
      })),
      explanation: `Compute mid = ${n} / 2 = ${mid} in 1 arithmetic step.`,
    });
    frames.push({
      activeLine: 2,
      ops: 2,
      vars: { n, mid },
      cells: Array.from({ length: n }, (_, idx) => ({
        idx,
        state: idx === mid ? "done" : "idle",
      })),
      explanation: `Direct memory lookup arr[${mid}] completes immediately! Even if N were 1,000,000, this stays O(1).`,
    });
    return frames;
  }

  if (patternId === "logarithmic") {
    let low = 0;
    let high = n - 1;
    // Pick target near right edge (~75%) so it demonstrates several halving steps cleanly
    const targetIdx = Math.min(n - 1, Math.floor(n * 0.8));
    let ops = 0;

    frames.push({
      activeLine: 1,
      ops: 0,
      low,
      high,
      mid: null,
      targetIdx,
      eliminated: [],
      vars: { low, high, targetIdx },
      explanation: `Binary Search on sorted array of N=${n} elements looking for target at index ${targetIdx}.`,
    });

    const eliminatedSet = new Set();
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      ops += 1;
      frames.push({
        activeLine: 3,
        ops,
        low,
        high,
        mid,
        targetIdx,
        eliminated: Array.from(eliminatedSet),
        vars: { low, mid, high, rangeSize: high - low + 1 },
        explanation: `Step ${ops}: Inspect mid = floor((${low}+${high})/2) = ${mid} inside active window [${low}..${high}] (${high - low + 1} items).`,
      });

      if (mid === targetIdx) {
        frames.push({
          activeLine: 4,
          ops,
          low,
          high,
          mid,
          targetIdx,
          found: true,
          eliminated: Array.from(eliminatedSet),
          vars: { low, mid, high },
          explanation: `Found target at mid=${mid} in just ${ops} comparisons! Total work <= ceil(log2(${n})) = ${Math.ceil(Math.log2(n))}.`,
        });
        break;
      } else if (mid < targetIdx) {
        for (let x = low; x <= mid; x++) eliminatedSet.add(x);
        low = mid + 1;
        frames.push({
          activeLine: 5,
          ops,
          low,
          high,
          mid,
          targetIdx,
          eliminated: Array.from(eliminatedSet),
          vars: { low, high, discarded: `${mid + 1} left items eliminated` },
          explanation: `arr[mid] < target → Discard entire left half! New active window shrinks to [${low}..${high}].`,
        });
      } else {
        for (let x = mid; x <= high; x++) eliminatedSet.add(x);
        high = mid - 1;
        frames.push({
          activeLine: 6,
          ops,
          low,
          high,
          mid,
          targetIdx,
          eliminated: Array.from(eliminatedSet),
          vars: { low, high },
          explanation: `arr[mid] > target → Discard entire right half! New active window shrinks to [${low}..${high}].`,
        });
      }
    }
    return frames;
  }

  if (patternId === "sqrt") {
    const limit = Math.floor(Math.sqrt(n));
    let ops = 0;
    frames.push({
      activeLine: 0,
      ops: 0,
      vars: { n, limit: `√${n} ≈ ${limit}` },
      cells: Array.from({ length: n }, (_, idx) => ({ idx: idx + 1, state: "idle" })),
      explanation: `Checking divisors from i = 2 up to i*i <= ${n} (only up to i = ${limit}).`,
    });

    const visited = new Set();
    for (let i = 2; i * i <= n; i++) {
      ops += 1;
      visited.add(i);
      frames.push({
        activeLine: 1,
        ops,
        vars: { i, "i*i": i * i, n },
        cells: Array.from({ length: n }, (_, idx) => {
          const val = idx + 1;
          if (val === i) return { idx: val, state: "active" };
          if (visited.has(val)) return { idx: val, state: "done" };
          return { idx: val, state: "idle" };
        }),
        explanation: `Iteration i=${i} (i²=${i * i} <= ${n}). Notice indices > ${limit} are never touched!`,
      });
    }

    frames.push({
      activeLine: 4,
      ops,
      vars: { stopAt: limit + 1, totalChecked: ops },
      cells: Array.from({ length: n }, (_, idx) => {
        const val = idx + 1;
        return { idx: val, state: visited.has(val) ? "done" : "idle" };
      }),
      explanation: `Loop stops because ${limit + 1}² = ${(limit + 1) * (limit + 1)} > ${n}. Only ${ops} checks out of N=${n} → O(√n)!`,
    });
    return frames;
  }

  if (patternId === "linear") {
    frames.push({
      activeLine: 1,
      ops: 0,
      vars: { n, i: "-" },
      cells: Array.from({ length: n }, (_, idx) => ({ idx, state: "idle" })),
      explanation: `Start single loop across N=${n} elements.`,
    });
    for (let i = 0; i < n; i++) {
      frames.push({
        activeLine: 3,
        ops: i + 1,
        vars: { i, n, progress: `${i + 1}/${n}` },
        cells: Array.from({ length: n }, (_, idx) => ({
          idx,
          state: idx < i ? "done" : idx === i ? "active" : "idle",
        })),
        explanation: `Step ${i + 1} of ${n}: Visiting arr[${i}] once (1 O(1) addition).`,
      });
    }
    frames.push({
      activeLine: 5,
      ops: n,
      vars: { n, totalOps: n },
      cells: Array.from({ length: n }, (_, idx) => ({ idx, state: "done" })),
      explanation: `Completed all ${n} elements in exactly N=${n} loop steps → O(n).`,
    });
    return frames;
  }

  if (patternId === "nlogn") {
    // Show recursion depth levels 0 .. log2(n) where each level processes n items across 2^level chunks
    const depthCount = Math.max(2, Math.ceil(Math.log2(n)));
    let totalOps = 0;
    const levelsMeta = [];
    for (let lvl = 0; lvl <= depthCount; lvl++) {
      const numGroups = Math.min(n, Math.pow(2, lvl));
      const chunkSize = Math.max(1, Math.round(n / numGroups));
      levelsMeta.push({ lvl, numGroups, chunkSize });
    }

    frames.push({
      activeLine: 0,
      ops: 0,
      currentLevel: -1,
      levelsMeta,
      n,
      vars: { n, depth: depthCount },
      explanation: `Merge Sort divides array of size N=${n} over log₂(${n}) = ${depthCount} levels.`,
    });

    // Divide down levels
    for (let lvl = 0; lvl <= depthCount; lvl++) {
      const g = levelsMeta[lvl].numGroups;
      frames.push({
        activeLine: 2,
        ops: totalOps,
        currentLevel: lvl,
        phase: "divide",
        levelsMeta,
        n,
        vars: { level: lvl, subarrays: g, sizeEach: levelsMeta[lvl].chunkSize },
        explanation: `Divide Level ${lvl}: Split into ${g} subproblem(s) of size ~${levelsMeta[lvl].chunkSize}.`,
      });
    }

    // Merge up levels
    for (let lvl = depthCount - 1; lvl >= 0; lvl--) {
      totalOps += n;
      frames.push({
        activeLine: 5,
        ops: totalOps,
        currentLevel: lvl,
        phase: "merge",
        levelsMeta,
        n,
        vars: { mergeLevel: lvl, workAtLevel: n, cumulativeOps: totalOps },
        explanation: `Merge Level ${lvl}: Merging ${levelsMeta[lvl].numGroups} groups touches all N=${n} elements → +${n} ops (Total: ${totalOps}).`,
      });
    }

    frames.push({
      activeLine: 5,
      ops: totalOps,
      currentLevel: 0,
      phase: "complete",
      levelsMeta,
      n,
      vars: { levels: depthCount, workPerLevel: n, totalWork: `${depthCount} × ${n} = ${totalOps}` },
      explanation: `Total work = (${depthCount} levels) × (N=${n} merge work/level) = ${totalOps} ops → O(n log n)!`,
    });
    return frames;
  }

  if (patternId === "quadratic" || patternId === "triangular") {
    const isTriangular = patternId === "triangular";
    const visited = new Set();
    let ops = 0;
    const expected = isTriangular ? (n * (n + 1)) / 2 : n * n;

    frames.push({
      activeLine: 1,
      ops: 0,
      gridSize: n,
      currentCell: null,
      visited: [],
      isTriangular,
      vars: { n, expectedFormula: isTriangular ? `${n}×(${n}+1)/2 = ${expected}` : `${n}×${n} = ${expected}` },
      explanation: isTriangular
        ? `Triangular loop (j <= i) on N=${n}: fills lower-left half of ${n}×${n} matrix (${expected} cells).`
        : `Full nested loop on N=${n}: outer loop runs ${n} times × inner loop ${n} times = ${expected} cells.`,
    });

    for (let i = 0; i < n; i++) {
      const jLimit = isTriangular ? i : n - 1;
      for (let j = 0; j <= jLimit; j++) {
        ops += 1;
        const key = `${i},${j}`;
        visited.add(key);
        frames.push({
          activeLine: 3,
          ops,
          gridSize: n,
          currentCell: key,
          visited: Array.from(visited),
          isTriangular,
          vars: { i, j, opsSoFar: ops, matrixArea: `${n}×${n}=${n * n}` },
          explanation: `Cell (${i}, ${j}): Operation #${ops}. ${
            isTriangular
              ? `Row i=${i} runs ${i + 1} times (j = 0..${i}).`
              : `Full row i=${i}, col j=${j} out of ${n * n} cells.`
          }`,
        });
      }
    }

    frames.push({
      activeLine: 5,
      ops,
      gridSize: n,
      currentCell: null,
      visited: Array.from(visited),
      isTriangular,
      vars: { totalOps: ops, areaRatio: `${((ops / (n * n)) * 100).toFixed(0)}% of N² square` },
      explanation: isTriangular
        ? `Done! ${ops} cells filled (${Math.round((ops / (n * n)) * 100)}% of the N² square). Dropping constant ½ gives O(n²).`
        : `Done! All ${ops} = ${n}² cells executed → classic O(n²) quadratic growth.`,
    });
    return frames;
  }

  if (patternId === "exponential") {
    // Build full binary recursion tree for fib(n)
    const nodes = [];
    const seenArgs = new Map();
    let nodeIdCounter = 0;

    function buildFibTree(arg, depth, parentId, xMin, xMax) {
      const id = `t_${nodeIdCounter++}`;
      const x = (xMin + xMax) / 2;
      const y = 38 + depth * 56;
      const count = (seenArgs.get(arg) || 0) + 1;
      seenArgs.set(arg, count);
      const isDuplicate = count > 1;
      const isBase = arg <= 1;

      const node = {
        id,
        arg,
        depth,
        parentId,
        x,
        y,
        isDuplicate,
        isBase,
      };
      nodes.push(node);

      if (!isBase) {
        const mid = (xMin + xMax) / 2;
        buildFibTree(arg - 1, depth + 1, id, xMin, mid);
        buildFibTree(arg - 2, depth + 1, id, mid, xMax);
      }
    }

    buildFibTree(n, 0, null, 24, 576);

    frames.push({
      activeLine: 0,
      ops: 0,
      treeNodes: nodes,
      revealedCount: 0,
      activeNodeId: null,
      maxDepth: Math.max(...nodes.map((nd) => nd.depth)),
      vars: { n, totalCalls: nodes.length, theoreticalUpper: `<= 2^${n}=${Math.pow(2, n)}` },
      explanation: `Call fib(${n}): watch how every non-base call spawns 2 branches and recomputes subproblems!`,
    });

    nodes.forEach((nd, idx) => {
      const duplicatesSoFar = nodes.slice(0, idx + 1).filter((x) => x.isDuplicate).length;
      frames.push({
        activeLine: nd.isBase ? 1 : 2,
        ops: idx + 1,
        treeNodes: nodes,
        revealedCount: idx + 1,
        activeNodeId: nd.id,
        maxDepth: Math.max(...nodes.map((x) => x.depth)),
        vars: {
          currentCall: `fib(${nd.arg})`,
          callsSoFar: idx + 1,
          redundantCalls: duplicatesSoFar,
        },
        explanation: nd.isBase
          ? `Call #${idx + 1}: fib(${nd.arg}) hits base case -> returns ${nd.arg}.`
          : `Call #${idx + 1}: fib(${nd.arg})${nd.isDuplicate ? " (REDUNDANT recalculation!)" : ""} branches into fib(${nd.arg - 1}) + fib(${nd.arg - 2}).`,
      });
    });

    const totalDup = nodes.filter((x) => x.isDuplicate).length;
    frames.push({
      activeLine: 3,
      ops: nodes.length,
      treeNodes: nodes,
      revealedCount: nodes.length,
      activeNodeId: null,
      maxDepth: Math.max(...nodes.map((x) => x.depth)),
      vars: { totalCalls: nodes.length, redundantCalls: totalDup, depth: n },
      explanation: `fib(${n}) required ${nodes.length} calls (${totalDup} were duplicate recomputations!). Memoization reduces this to just ${n + 1} calls O(n).`,
    });
    return frames;
  }

  return frames;
}

// ============================================================================
// Side-by-Side Race Presets
// ============================================================================

export const RACE_MATCHUPS = [
  {
    id: "linear-vs-binary",
    label: "Linear Search O(n) vs Binary Search O(log n)",
    leftName: "Linear Search",
    leftComplexity: "O(n)",
    leftColor: "from-amber-500 to-orange-500",
    rightName: "Binary Search",
    rightComplexity: "O(log n)",
    rightColor: "from-emerald-500 to-cyan-500",
    calcLeft: (n) => n,
    calcRight: (n) => Math.max(1, Math.ceil(Math.log2(n))),
  },
  {
    id: "bubble-vs-merge",
    label: "Bubble Sort O(n²) vs Merge Sort O(n log n)",
    leftName: "Bubble Sort",
    leftComplexity: "O(n²)",
    leftColor: "from-rose-500 to-amber-500",
    rightName: "Merge Sort",
    rightComplexity: "O(n log n)",
    rightColor: "from-cyan-500 to-indigo-500",
    calcLeft: (n) => n * n,
    calcRight: (n) => Math.max(1, Math.round(n * Math.log2(n))),
  },
  {
    id: "naive-fib-vs-dp",
    label: "Naive Fib O(2ⁿ) vs DP Fib O(n)",
    leftName: "Naive Recursion",
    leftComplexity: "O(2ⁿ)",
    leftColor: "from-pink-600 to-rose-500",
    rightName: "Dynamic Programming",
    rightComplexity: "O(n)",
    rightColor: "from-emerald-500 to-teal-400",
    maxRaceN: 20,
    calcLeft: (n) => Math.pow(2, Math.min(20, n)),
    calcRight: (n) => Math.min(20, n),
  },
];

export const COMPLEXITY_FAQS = [
  {
    question: "Why does Big-O ignore constants like O(2n) or O(½n²)?",
    answer:
      "Big-O measures the asymptotic growth rate as input size N approaches infinity. Multiplying by 2 or ½ shifts CPU time by a constant factor, whereas changing from N² to N log N changes the curve shape completely at large N.",
  },
  {
    question: "Why is Binary Search O(log n) instead of O(n)?",
    answer:
      "In each comparison, Binary Search discards half of the remaining sorted elements. Asking how many times you can halve N until 1 element remains gives k steps where 2^k = N, so k = log₂(N).",
  },
  {
    question: "Why is a triangular loop j <= i still O(n²) even though it runs half as many times?",
    answer:
      "Sum from i=0 to n-1 of (i+1) equals n(n+1)/2 = ½n² + ½n. Dropping lower-order terms (½n) and constant coefficient (½) leaves Θ(n²).",
  },
  {
    question: "When will an O(n²) algorithm cause TLE (Time Limit Exceeded)?",
    answer:
      "Standard online judges execute roughly 10⁸ simple operations per second. At N = 100,000, N² = 10¹⁰ operations (~100 seconds → TLE), while N log₂ N ≈ 1.7×10⁶ operations (~17 milliseconds → Accepted).",
  },
];
