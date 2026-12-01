import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/build_heap_on_demo.c?raw";

const PRESET_ARRAYS = {
  worst15: {
    label: "Worst-Case Ascending (N = 15)",
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  },
  small7: {
    label: "Classic Dry-Run (N = 7)",
    data: [1, 2, 3, 4, 5, 6, 7],
  },
  mixed11: {
    label: "Incomplete Tree (N = 11)",
    data: [14, 29, 7, 42, 18, 53, 9, 61, 33, 25, 70],
  },
};

function computeNodeHeight(index, n) {
  let h = 0;
  let curr = index;
  while (2 * curr + 1 < n) {
    curr = 2 * curr + 1;
    h += 1;
  }
  return h;
}

function computeTopDownSwaps(initialArr) {
  const arr = [...initialArr];
  let swaps = 0;
  let comparisons = 0;
  for (let k = 1; k < arr.length; k++) {
    let curr = k;
    while (curr > 0) {
      const parent = Math.floor((curr - 1) / 2);
      comparisons += 1;
      if (arr[curr] > arr[parent]) {
        const tmp = arr[curr];
        arr[curr] = arr[parent];
        arr[parent] = tmp;
        swaps += 1;
        curr = parent;
      } else {
        break;
      }
    }
  }
  return { swaps, comparisons };
}

function buildFloydTrace(initialArr) {
  const n = initialArr.length;
  const arr = [...initialArr];
  const lastInternal = Math.floor(n / 2) - 1;
  const maxHeight = n > 0 ? Math.floor(Math.log2(n)) : 0;

  const createEmptyLevelMap = () => {
    const map = {};
    for (let h = 0; h <= maxHeight; h++) {
      map[h] = { nodes: 0, swaps: 0, comparisons: 0, maxBudget: 0 };
    }
    for (let idx = 0; idx < n; idx++) {
      const h = computeNodeHeight(idx, n);
      map[h].nodes += 1;
      map[h].maxBudget += h;
    }
    return map;
  };

  const cloneLevelMap = (src) => {
    const out = {};
    Object.keys(src).forEach((k) => {
      out[k] = { ...src[k] };
    });
    return out;
  };

  const levelWork = createEmptyLevelMap();
  const settledSet = new Set();
  for (let leaf = Math.floor(n / 2); leaf < n; leaf++) {
    settledSet.add(leaf);
  }

  let totalSwaps = 0;
  let totalComparisons = 0;
  const steps = [];

  steps.push({
    array: [...arr],
    phase: "skip-leaves",
    rootStart: null,
    activeIdx: null,
    compareIndices: [],
    swappedPair: null,
    settledIndices: Array.from(settledSet),
    totalSwaps,
    totalComparisons,
    levelWork: cloneLevelMap(levelWork),
    message:
      n <= 1
        ? `Array size N = ${n}. Trivially a valid Max-Heap with 0 swaps.`
        : `Skipping ${n - Math.floor(n / 2)} leaves at indices [${Math.floor(n / 2)}..${n - 1}] (height 0 → 0 swaps). Starting backward sweep at i = floor(${n}/2) - 1 = ${lastInternal}.`,
  });

  for (let startIdx = lastInternal; startIdx >= 0; startIdx--) {
    const startHeight = computeNodeHeight(startIdx, n);
    let curr = startIdx;

    steps.push({
      array: [...arr],
      phase: "select-node",
      rootStart: startIdx,
      activeIdx: curr,
      compareIndices: [],
      swappedPair: null,
      settledIndices: Array.from(settledSet),
      totalSwaps,
      totalComparisons,
      levelWork: cloneLevelMap(levelWork),
      message: `Backward loop selects i = ${startIdx} (value ${arr[startIdx]}, height h = ${startHeight}). Its left & right subtrees are already valid Max-Heaps.`,
    });

    while (true) {
      const left = 2 * curr + 1;
      const right = 2 * curr + 2;
      let largest = curr;
      const compared = [];

      if (left < n) {
        compared.push(left);
        totalComparisons += 1;
        levelWork[startHeight].comparisons += 1;
        if (arr[left] > arr[largest]) {
          largest = left;
        }
      }

      if (right < n) {
        compared.push(right);
        totalComparisons += 1;
        levelWork[startHeight].comparisons += 1;
        if (arr[right] > arr[largest]) {
          largest = right;
        }
      }

      if (largest === curr) {
        settledSet.add(startIdx);
        steps.push({
          array: [...arr],
          phase: "settled",
          rootStart: startIdx,
          activeIdx: curr,
          compareIndices: compared,
          swappedPair: null,
          settledIndices: Array.from(settledSet),
          totalSwaps,
          totalComparisons,
          levelWork: cloneLevelMap(levelWork),
          message:
            compared.length === 0
              ? `Index ${curr} has no children; subtree at i = ${startIdx} is a valid Max-Heap.`
              : `Node[${curr}] = ${arr[curr]} is already ≥ its children (${compared.map((c) => `idx ${c}:${arr[c]}`).join(", ")}). Subtree rooted at ${startIdx} is now heapified!`,
        });
        break;
      }

      const prevVal = arr[curr];
      const childVal = arr[largest];
      arr[curr] = childVal;
      arr[largest] = prevVal;
      totalSwaps += 1;
      levelWork[startHeight].swaps += 1;

      steps.push({
        array: [...arr],
        phase: "swap",
        rootStart: startIdx,
        activeIdx: largest,
        compareIndices: compared,
        swappedPair: [curr, largest],
        settledIndices: Array.from(settledSet),
        totalSwaps,
        totalComparisons,
        levelWork: cloneLevelMap(levelWork),
        message: `Swapped index ${curr} (${prevVal}) with larger child index ${largest} (${childVal}). Element ${prevVal} sifts down to index ${largest}.`,
      });

      curr = largest;
      if (2 * curr + 1 >= n) {
        settledSet.add(startIdx);
        steps.push({
          array: [...arr],
          phase: "settled",
          rootStart: startIdx,
          activeIdx: curr,
          compareIndices: [],
          swappedPair: null,
          settledIndices: Array.from(settledSet),
          totalSwaps,
          totalComparisons,
          levelWork: cloneLevelMap(levelWork),
          message: `Element ${arr[curr]} reached leaf index ${curr}. Subtree rooted at i = ${startIdx} is now a valid Max-Heap!`,
        });
        break;
      }
    }
  }

  steps.push({
    array: [...arr],
    phase: "complete",
    rootStart: null,
    activeIdx: 0,
    compareIndices: [],
    swappedPair: null,
    settledIndices: Array.from({ length: n }, (_, idx) => idx),
    totalSwaps,
    totalComparisons,
    levelWork: cloneLevelMap(levelWork),
    message: `Floyd's Build-Heap complete! Valid Max-Heap built in ${totalSwaps} swaps (≤ N = ${n}) and ${totalComparisons} comparisons (≤ 2N = ${2 * n}).`,
  });

  return steps;
}

function getTreeCoordinates(n) {
  const width = 760;
  const height = 270;
  const maxDepth = n > 0 ? Math.floor(Math.log2(n)) : 0;
  const topPad = 34;
  const bottomPad = 32;
  const usableHeight = Math.max(height - topPad - bottomPad, 1);

  return Array.from({ length: n }, (_, i) => {
    const level = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, level) - 1;
    const posInLevel = i - levelStart;
    const nodesInLevel = Math.pow(2, level);
    const x = ((posInLevel + 0.5) / nodesInLevel) * (width - 40) + 20;
    const y =
      maxDepth === 0 ? height / 2 : topPad + (level / maxDepth) * usableHeight;
    return { x, y, level };
  });
}

export default function Topic2() {
  const sectionRefs = useRef([]);

  const [baseArray, setBaseArray] = useState(PRESET_ARRAYS.worst15.data);
  const [presetKey, setPresetKey] = useState("worst15");
  const [customInput, setCustomInput] = useState("");
  const [inputError, setInputError] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const trace = useMemo(() => buildFloydTrace(baseArray), [baseArray]);
  const topDownBaseline = useMemo(() => computeTopDownSwaps(baseArray), [baseArray]);
  const coords = useMemo(() => getTreeCoordinates(baseArray.length), [baseArray.length]);

  const currentStep = trace[Math.min(stepIndex, trace.length - 1)];
  const n = baseArray.length;
  const firstLeafIndex = Math.floor(n / 2);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.08 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (stepIndex >= trace.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, trace.length - 1));
    }, 850);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, trace.length]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const handleSelectPreset = (key) => {
    setIsPlaying(false);
    setPresetKey(key);
    setBaseArray([...PRESET_ARRAYS[key].data]);
    setStepIndex(0);
    setInputError("");
  };

  const handleRandomize = () => {
    setIsPlaying(false);
    setPresetKey("custom");
    const len = 15;
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 90) + 10);
    setBaseArray(arr);
    setStepIndex(0);
    setInputError("");
  };

  const handleLoadCustom = () => {
    const parts = customInput
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length === 0) {
      setInputError("Enter 2 to 15 integers separated by commas or spaces.");
      return;
    }
    if (parts.length > 15) {
      setInputError("Please enter at most 15 numbers so the tree stays clear on screen.");
      return;
    }
    const parsed = parts.map((p) => Number(p));
    if (parsed.some((num) => !Number.isInteger(num))) {
      setInputError("Only valid integers are allowed (for example: 4, 10, 3, 5, 1, 8, 12).");
      return;
    }
    setIsPlaying(false);
    setPresetKey("custom");
    setBaseArray(parsed);
    setStepIndex(0);
    setInputError("");
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, trace.length - 1));
  };

  const handleStepPrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleJumpNextInternalNode = () => {
    setIsPlaying(false);
    for (let idx = stepIndex + 1; idx < trace.length; idx++) {
      if (trace[idx].phase === "select-node" || trace[idx].phase === "complete") {
        setStepIndex(idx);
        return;
      }
    }
    setStepIndex(trace.length - 1);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const levelKeys = Object.keys(currentStep.levelWork)
    .map(Number)
    .sort((a, b) => b - a);

  const swapsRatio = n > 0 ? (currentStep.totalSwaps / n).toFixed(2) : "0.00";
  const compsRatio = n > 0 ? (currentStep.totalComparisons / n).toFixed(2) : "0.00";

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Segment 2 · Topic 2</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Linear Time Build-Heap Algorithm: Mathematical summation proof of O(n) bottom-up heap construction
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Why turning an unsorted array of <span className="font-mono text-cyan-300">N</span> items into a Binary Heap takes strictly <span className="font-mono text-emerald-300">Θ(N)</span> time with Floyd&apos;s bottom-up <span className="font-mono text-sky-300">siftDown</span> instead of <span className="font-mono text-amber-300">O(N log N)</span>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-202</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Why Bottom-Up Beats Top-Down
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Analogy &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/75 border border-emerald-500/30 rounded-xl p-5 space-y-3">
                <h3 className="text-emerald-400 font-bold flex items-center gap-2 text-base">
                  <span>🏢</span> Plain-English Analogy: Fixing an Office Hierarchy from the Bottom Up
                </h3>
                <p>
                  Imagine a 15-person software office where everyone has been seated at random desks, and you must promote the strongest performer to the top so every manager outperforms both direct reports.
                </p>
                <p>
                  If you build <strong className="text-amber-300">Top-Down</strong> (hiring one person at a time and letting them climb upward), the 8 junior interns hired last sit at the bottom floor. If the best engineers happen to arrive late, each of those 8 people may climb all the way up 3 flights of stairs to the CEO&apos;s chair!
                </p>
                <p>
                  If you build <strong className="text-cyan-300">Bottom-Up</strong> (Floyd&apos;s method), you <strong className="text-emerald-300">skip all 8 interns completely</strong>—nobody reports to them, so they already satisfy the rule with zero work! Then 4 team leads look down at most 1 floor; 2 senior managers look down at most 2 floors; and only 1 director at the very top ever walks all 3 floors. The crowd at the bottom barely moves, and the few who can move far are rare!
                </p>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Barrackpore Lab Classroom Discussion
                </h3>
                <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong>{" "}
                    <em>
                      &ldquo;Sir, wait a second! In Floyd&apos;s loop we still call <code className="text-cyan-300">siftDown</code> about N/2 times, and <code className="text-cyan-300">siftDown</code> itself is O(log N). Why isn&apos;t N/2 × log N equal to O(N log N)?&rdquo;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &ldquo;Great question, Swadeep! Saying every call costs log N is an overly loose worst-case bound. Only the single root node sits at height log N. Half of all nodes are leaves at height 0, a quarter are at height 1, and an eighth are at height 2.&rdquo;
                    </em>
                  </p>
                  <p>
                    <strong className="text-sky-400">Tuhina:</strong>{" "}
                    <em>
                      &ldquo;Oh! So when we use <code className="text-emerald-300">siftDown</code>, a node&apos;s maximum swaps depend on its <strong>height</strong> (edges below it), not its <strong>depth</strong> (edges above it)!&rdquo;
                    </em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Abhronila:</strong>{" "}
                    <em>
                      &ldquo;And when we sum (N / 2^(h+1)) × h across all heights h = 1, 2, 3..., the infinite series ∑ h / 2^h converges to exactly 2, leaving total swaps bounded by N and comparisons bounded by 2N!&rdquo;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-400">Debangshu:</strong>{" "}
                    <em>
                      &ldquo;So in C, we just run <code className="text-cyan-300">for (int i = n / 2 - 1; i &gt;= 0; i--)</code>. Wait—what if someone accidentally makes <code className="text-amber-300">i</code> an unsigned <code className="text-amber-300">size_t</code>?&rdquo;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &ldquo;Then <code className="text-amber-300">i--</code> at 0 wraps around to <code className="text-amber-300">SIZE_MAX</code> and triggers an infinite loop! Always use a signed counter or guard <code className="text-emerald-300">n &lt;= 1</code> first.&rdquo;
                    </em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE BOTTOM-UP FLOYD BUILD-HEAP STEPPER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Bottom-Up Floyd Build-Heap Stepper (Max-Heap)
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Skips leaves i ≥ ⌊N/2⌋, sweeps backward from i = ⌊N/2⌋ - 1 → 0, and tracks work per height h
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
                  N = <strong className="text-white">{n}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  Leaves Skipped: <strong className="text-white">{n - firstLeafIndex}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400">
                  Step: <strong className="text-white">{stepIndex + 1}/{trace.length}</strong>
                </div>
              </div>
            </div>

            {/* Dataset Presets & Custom Input */}
            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(PRESET_ARRAYS).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => handleSelectPreset(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    presetKey === key
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={handleRandomize}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border bg-slate-950 border-slate-800 text-amber-300 hover:border-amber-500/50 transition-all"
              >
                🎲 Random (N = 15)
              </button>

              <div className="flex items-center gap-2 ml-auto">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="e.g. 3, 9, 2, 1, 4, 8, 7"
                  className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-48 sm:w-56"
                />
                <button
                  onClick={handleLoadCustom}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
                >
                  Load Array
                </button>
              </div>
            </div>

            {inputError && (
              <div className="text-xs font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2">
                ⚠️ {inputError}
              </div>
            )}

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleStepPrev}
                disabled={stepIndex === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition-all border border-slate-700"
              >
                ⏮ Prev
              </button>
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                {isPlaying ? "⏸ Pause" : "▶ Auto-Play"}
              </button>
              <button
                onClick={handleStepNext}
                disabled={stepIndex >= trace.length - 1}
                className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all"
              >
                Micro-Step ⏭
              </button>
              <button
                onClick={handleJumpNextInternalNode}
                disabled={stepIndex >= trace.length - 1}
                className="px-3.5 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all"
              >
                Next i (i--) ⤵
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(trace.length - 1);
                }}
                disabled={stepIndex >= trace.length - 1}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-slate-700"
              >
                Finish All
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800"
              >
                Reset
              </button>
            </div>

            {/* Live Status Banner */}
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5">
              <span className="text-base leading-none mt-0.5">ℹ️</span>
              <span>{currentStep.message}</span>
            </div>

            {/* SVG Binary Tree Visualization + Level Legend */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-slate-400 uppercase tracking-wider font-semibold">
                  Heap Tree View (Leaves at i ≥ {firstLeafIndex} skipped automatically)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1 text-cyan-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Active Sift Node
                  </span>
                  <span className="flex items-center gap-1 text-amber-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Swapped / Compared
                  </span>
                  <span className="flex items-center gap-1 text-emerald-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Valid Subtree / Skipped Leaf
                  </span>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 760 270"
                  className="w-full min-w-[540px] h-auto select-none"
                  role="img"
                  aria-label="Floyd Bottom-Up Build-Heap Tree Visualization"
                >
                  {/* Edges */}
                  {currentStep.array.map((_, idx) => {
                    if (idx === 0) return null;
                    const parentIdx = Math.floor((idx - 1) / 2);
                    const pCoord = coords[parentIdx];
                    const cCoord = coords[idx];
                    const isSwappedEdge =
                      currentStep.swappedPair &&
                      ((currentStep.swappedPair[0] === parentIdx &&
                        currentStep.swappedPair[1] === idx) ||
                        (currentStep.swappedPair[1] === parentIdx &&
                          currentStep.swappedPair[0] === idx));
                    return (
                      <line
                        key={`edge-${parentIdx}-${idx}`}
                        x1={pCoord.x}
                        y1={pCoord.y}
                        x2={cCoord.x}
                        y2={cCoord.y}
                        stroke={isSwappedEdge ? "#f59e0b" : "#334155"}
                        strokeWidth={isSwappedEdge ? 3 : 1.75}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {currentStep.array.map((val, idx) => {
                    const { x, y } = coords[idx];
                    const isLeaf = idx >= firstLeafIndex;
                    const isActive = currentStep.activeIdx === idx;
                    const isSwapped =
                      currentStep.swappedPair &&
                      (currentStep.swappedPair[0] === idx ||
                        currentStep.swappedPair[1] === idx);
                    const isCompared = currentStep.compareIndices.includes(idx);
                    const isSettled = currentStep.settledIndices.includes(idx);
                    const nodeH = computeNodeHeight(idx, n);

                    let fill = "#0f172a";
                    let stroke = "#475569";
                    let textColor = "#e2e8f0";

                    if (isSettled) {
                      fill = "#064e3b";
                      stroke = "#10b981";
                      textColor = "#d1fae5";
                    }
                    if (isCompared) {
                      fill = "#451a03";
                      stroke = "#f59e0b";
                      textColor = "#fef3c7";
                    }
                    if (isSwapped) {
                      fill = "#78350f";
                      stroke = "#fbbf24";
                      textColor = "#ffffff";
                    }
                    if (isActive) {
                      fill = "#164e63";
                      stroke = "#22d3ee";
                      textColor = "#ffffff";
                    }

                    return (
                      <g key={`node-${idx}`}>
                        <circle
                          cx={x}
                          cy={y}
                          r={18}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isActive || isSwapped ? 3 : 2}
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fill={textColor}
                          fontSize="12"
                          fontWeight="700"
                          fontFamily="monospace"
                        >
                          {val}
                        </text>
                        <text
                          x={x}
                          y={y + 29}
                          textAnchor="middle"
                          fill={isLeaf ? "#34d399" : "#94a3b8"}
                          fontSize="9"
                          fontFamily="monospace"
                        >
                          [{idx}] h={nodeH}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* 1D Array Representation showing Internal vs Skipped Leaves */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                <span>
                  1D Contiguous Array: <strong className="text-sky-300">[0 .. {Math.max(firstLeafIndex - 1, 0)}] Internal</strong> |{" "}
                  <strong className="text-emerald-400">[{firstLeafIndex} .. {n - 1}] Skipped Leaves</strong>
                </span>
                <span>
                  Current sweep pointer:{" "}
                  <strong className="text-cyan-300">
                    {currentStep.rootStart !== null ? `i = ${currentStep.rootStart}` : currentStep.phase === "complete" ? "Done" : "Pre-loop"}
                  </strong>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentStep.array.map((val, idx) => {
                  const isLeaf = idx >= firstLeafIndex;
                  const isActive = currentStep.activeIdx === idx;
                  const isSwapped =
                    currentStep.swappedPair &&
                    (currentStep.swappedPair[0] === idx ||
                      currentStep.swappedPair[1] === idx);
                  const isCompared = currentStep.compareIndices.includes(idx);

                  let cardStyle = "bg-slate-950 border-slate-800 text-slate-300";
                  if (isLeaf) {
                    cardStyle = "bg-emerald-950/35 border-emerald-700/50 text-emerald-200";
                  }
                  if (isCompared) {
                    cardStyle = "bg-amber-950/50 border-amber-500 text-amber-200";
                  }
                  if (isSwapped) {
                    cardStyle = "bg-amber-900/60 border-amber-400 text-white scale-105";
                  }
                  if (isActive) {
                    cardStyle = "bg-cyan-950 border-cyan-400 text-white scale-105 shadow-md shadow-cyan-950";
                  }

                  return (
                    <div
                      key={`arr-${idx}`}
                      className={`min-w-[52px] flex-1 rounded-lg border p-1.5 text-center transition-all duration-200 ${cardStyle}`}
                    >
                      <div className="text-[9px] font-mono text-slate-400">
                        [{idx}] {isLeaf ? "L" : "I"}
                      </div>
                      <div className="text-sm font-bold font-mono">{val}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Work-Per-Level Summation Proof Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
              <div className="lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-sky-300 font-mono uppercase tracking-wider">
                    Live Work Per Tree Height h (Proof Table)
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    ∑ (nodes at h) × h ≤ N
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-1.5 pr-3">Height h</th>
                        <th className="py-1.5 pr-3">Nodes</th>
                        <th className="py-1.5 pr-3">Max Swaps (nodes × h)</th>
                        <th className="py-1.5 pr-3">Actual Swaps</th>
                        <th className="py-1.5">Actual Comps</th>
                      </tr>
                    </thead>
                    <tbody>
                      {levelKeys.map((h) => {
                        const row = currentStep.levelWork[h];
                        return (
                          <tr key={`lvl-${h}`} className="border-b border-slate-900 text-slate-200">
                            <td className="py-1.5 pr-3">
                              <span className={h === 0 ? "text-emerald-400 font-bold" : "text-cyan-300 font-bold"}>
                                h = {h} {h === 0 ? "(Leaves)" : ""}
                              </span>
                            </td>
                            <td className="py-1.5 pr-3">{row.nodes}</td>
                            <td className="py-1.5 pr-3 text-slate-400">
                              {row.nodes} × {h} = <span className="text-sky-300">{row.maxBudget}</span>
                            </td>
                            <td className="py-1.5 pr-3 text-amber-300 font-bold">{row.swaps}</td>
                            <td className="py-1.5 text-cyan-300">{row.comparisons}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom-Up vs Top-Down Cost Comparison Card */}
              <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-emerald-300 font-mono uppercase tracking-wider">
                    O(N) Bound Meter
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparing Bottom-Up vs Top-Down on this exact array:
                  </p>
                </div>

                <div className="space-y-2.5 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <span className="text-slate-300">Bottom-Up Swaps:</span>
                    <span className="text-emerald-400 font-bold">
                      {currentStep.totalSwaps} ({swapsRatio}×N ≤ 1.00×N)
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <span className="text-slate-300">Bottom-Up Comps:</span>
                    <span className="text-cyan-300 font-bold">
                      {currentStep.totalComparisons} ({compsRatio}×N ≤ 2.00×N)
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 flex justify-between items-center">
                    <span className="text-amber-200">Top-Down Swaps:</span>
                    <span className="text-amber-400 font-bold">
                      {topDownBaseline.swaps} swaps (O(N log N))
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Notice how <strong className="text-emerald-300">Total Swaps</strong> never exceeds <strong className="text-white">N</strong> (in fact ≤ N - popcount(N)), proving linear <strong className="text-cyan-300">O(N)</strong> work!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: MATHEMATICAL SUMMATION PROOF */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
            <h2 className="text-2xl font-bold text-sky-300 flex items-center gap-2">
              <span>📐</span> Step-by-Step Mathematical Summation Proof of O(N)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2">
                <div className="text-xs font-mono text-cyan-400 uppercase font-bold">Step 1 · Count Nodes at Height h</div>
                <p className="leading-relaxed">
                  Define <strong>height h</strong> of a node as the longest downward path from that node to a leaf (so leaves have <code className="text-emerald-300">h = 0</code>, and the root has <code className="text-cyan-300">h = ⌊log₂ N⌋</code>). In an N-element heap, the number of nodes at height <code className="text-cyan-300">h</code> is at most:
                </p>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-300 text-center">
                  count(h) ≤ ⌈ N / 2^(h + 1) ⌉
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2">
                <div className="text-xs font-mono text-sky-400 uppercase font-bold">Step 2 · Bound Work per Node</div>
                <p className="leading-relaxed">
                  When <code className="text-sky-300">siftDown</code> starts at height <code className="text-cyan-300">h</code>, it moves downward at most <code className="text-cyan-300">h</code> edges. Each step performs at most 1 swap and 2 child comparisons:
                </p>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-sky-300 text-center">
                  Swaps(node at h) ≤ h &nbsp;|&nbsp; Comparisons ≤ 2h
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2">
                <div className="text-xs font-mono text-emerald-400 uppercase font-bold">Step 3 · Sum Across All Heights</div>
                <p className="leading-relaxed">
                  Skipping leaves (<code className="text-emerald-300">h = 0</code>), total swaps <code className="text-emerald-300">S(N)</code> satisfy:
                </p>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1">
                  <div>S(N) ≤ ∑_(h=1 to ⌊log₂ N⌋) (N / 2^(h+1)) · h</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp; = (N / 2) · ∑_(h=1 to ⌊log₂ N⌋) (h / 2^h)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp; &lt; (N / 2) · ∑_(h=1 to ∞) (h / 2^h)</div>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2">
                <div className="text-xs font-mono text-amber-400 uppercase font-bold">Step 4 · Shifting Trick (No Calculus Needed!)</div>
                <p className="leading-relaxed">
                  Let <code className="text-amber-300">G = 1/2 + 2/4 + 3/8 + 4/16 + ...</code>. Double it and subtract:
                </p>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-amber-300 space-y-1">
                  <div>2G = 1 + 2/2 + 3/4 + 4/8 + ...</div>
                  <div>2G - G = 1 + 1/2 + 1/4 + 1/8 + ... = 2</div>
                  <div className="text-emerald-300 font-bold">⇒ S(N) ≤ (N / 2) × 2 = N swaps (≤ 2N comps) ⇒ Θ(N)!</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORE MECHANICS, CORNER CASES & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Core Mechanics, Corner Cases &amp; Complexity Summary
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Leaf-Skipping Invariant
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                For 0-based indexing, any index <code className="text-cyan-300">i ≥ ⌊N/2⌋</code> has left child <code className="text-cyan-300">2i + 1 ≥ N</code>. With zero children, all leaves are already valid 1-node heaps.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>0-based last internal node: <code className="text-slate-200">(N / 2) - 1</code>.</li>
                <li>1-based last internal node: <code className="text-slate-200">N / 2</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>2️⃣</span> Why Backward Order Is Mandatory
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                <code className="text-sky-300">siftDown(i)</code> assumes both child subtrees at <code className="text-sky-300">2i + 1</code> and <code className="text-sky-300">2i + 2</code> are already valid heaps. Running the loop forward from <code className="text-amber-300">0</code> violates that precondition.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Small subtrees stabilize first near the bottom.</li>
                <li>Contiguous array layout keeps sibling reads in the same L1 cache line.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>3️⃣</span> C Corner Cases &amp; Defensive Guards
              </h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-amber-300">Unsigned Loop Underflow:</strong> Never write <code className="text-amber-200">for (size_t i = n/2 - 1; i &gt;= 0; i--)</code>—when <code className="text-amber-200">i == 0</code>, <code className="text-amber-200">i--</code> wraps to <code className="text-amber-200">SIZE_MAX</code>!
                </li>
                <li>
                  <strong className="text-amber-300">Empty / Single Element:</strong> Always guard <code className="text-cyan-300">if (arr == NULL || n &lt;= 1) return;</code>.
                </li>
                <li>
                  <strong className="text-amber-300">Signed Overflow:</strong> For huge arrays near <code className="text-slate-200">INT_MAX / 2</code>, <code className="text-slate-200">2 * i + 1</code> overflows signed <code className="text-slate-200">int</code>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>4️⃣</span> Complexity Comparison Summary
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-1.5 pr-2">Algorithm</th>
                      <th className="py-1.5 pr-2">Worst Time</th>
                      <th className="py-1.5">Aux Space</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-200">
                    <tr className="border-b border-slate-800/60">
                      <td className="py-1.5 pr-2 text-amber-300">Top-Down (N inserts)</td>
                      <td className="py-1.5 pr-2">Θ(N log N)</td>
                      <td className="py-1.5">O(1)</td>
                    </tr>
                    <tr className="border-b border-slate-800/60">
                      <td className="py-1.5 pr-2 text-emerald-300 font-bold">Floyd Bottom-Up</td>
                      <td className="py-1.5 pr-2 text-emerald-300 font-bold">Θ(N)</td>
                      <td className="py-1.5 text-emerald-300">O(1)</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-2 text-sky-300">Full Heapsort</td>
                      <td className="py-1.5 pr-2">Θ(N log N)</td>
                      <td className="py-1.5">O(1)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400">
                Exact worst-case swaps for Floyd&apos;s algorithm: <code className="text-emerald-300">N - popcount(N)</code>.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Benchmark: Bottom-Up O(N) vs Top-Down O(N log N)
          </h2>
          <p className="text-sm text-slate-400">
            Compiles cleanly with <code className="text-cyan-300">gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror</code>. Measures actual swaps/N and comparisons/N on worst-case ascending arrays up to N = 16,383.
          </p>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="build_heap_on_demo.c" />
        </section>

        {/* SECTION 7: FAQS / MASTERY MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Topic 2 Mastery Check (25 Exam & Interview Questions)"
            subtitle="Test your grasp of Floyd's O(N) Build-Heap summation proof, height vs depth, and C edge cases"
            questions={questions}
          />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 2 Note: Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)"
            note="Whenever you see a loop of N/2 calls to an O(log N) helper, never assume O(N log N) blindly—check how much work happens at each tree height. In Floyd's Build-Heap, the leaves do zero work and the root is alone at the top, collapsing the sum to linear O(N)!"
          />
        </section>
      </div>
    </>
  );
}
