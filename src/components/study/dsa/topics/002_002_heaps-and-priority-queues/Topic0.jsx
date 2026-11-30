import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/heap_demo.c?raw";

// ============================================================================
// Heap Presets & Pure 0-Based Indexing Utilities
// ============================================================================
const PRESETS = {
  complete10: {
    label: "10-Node Complete (Even N)",
    values: [42, 18, 35, 7, 29, 55, 12, 64, 21, 9],
  },
  perfect7: {
    label: "7-Node Perfect",
    values: [50, 30, 40, 10, 20, 35, 15],
  },
  almost12: {
    label: "12-Node (4 Levels)",
    values: [90, 45, 72, 18, 33, 60, 25, 11, 8, 27, 51, 14],
  },
};

function buildHeapFromValues(rawValues, mode) {
  const arr = [];
  for (const val of rawValues) {
    arr.push(val);
    let idx = arr.length - 1;
    while (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      const shouldSwap = mode === "min" ? arr[idx] < arr[p] : arr[idx] > arr[p];
      if (shouldSwap) {
        const tmp = arr[p];
        arr[p] = arr[idx];
        arr[idx] = tmp;
        idx = p;
      } else {
        break;
      }
    }
  }
  return arr;
}

function siftDownHeap(arr, idx, mode) {
  const n = arr.length;
  let curr = idx;
  while (true) {
    const left = 2 * curr + 1;
    const right = 2 * curr + 2;
    let best = curr;

    if (left < n) {
      const betterLeft = mode === "min" ? arr[left] < arr[best] : arr[left] > arr[best];
      if (betterLeft) best = left;
    }
    if (right < n) {
      const betterRight = mode === "min" ? arr[right] < arr[best] : arr[right] > arr[best];
      if (betterRight) best = right;
    }
    if (best !== curr) {
      const tmp = arr[curr];
      arr[curr] = arr[best];
      arr[best] = tmp;
      curr = best;
    } else {
      break;
    }
  }
  return arr;
}

function computeTreeNodes(heap) {
  const svgWidth = 800;
  const topPad = 46;
  const levelGap = 78;

  return heap.map((value, idx) => {
    const level = Math.floor(Math.log2(idx + 1));
    const levelStart = Math.pow(2, level) - 1;
    const posInLevel = idx - levelStart;
    const slotsInLevel = Math.pow(2, level);
    const horizontalMargin = 48;
    const usableWidth = svgWidth - horizontalMargin * 2;
    const x =
      horizontalMargin + ((posInLevel + 0.5) / slotsInLevel) * usableWidth;
    const y = topPad + level * levelGap;

    return {
      idx,
      value,
      level,
      x,
      y,
      parentIdx: idx > 0 ? Math.floor((idx - 1) / 2) : null,
      leftIdx: 2 * idx + 1 < heap.length ? 2 * idx + 1 : null,
      rightIdx: 2 * idx + 2 < heap.length ? 2 * idx + 2 : null,
    };
  });
}

export default function Topic0() {
  const sectionRefs = useRef([]);

  // Interactive Tree <-> 1D Array Index Mapper State
  const [heapMode, setHeapMode] = useState("min"); // "min" | "max"
  const [activePreset, setActivePreset] = useState("complete10");
  const [heapArray, setHeapArray] = useState(() =>
    buildHeapFromValues(PRESETS.complete10.values, "min")
  );
  const [selectedIdx, setSelectedIdx] = useState(4); // Default to index 4 (shows parent, left, and out-of-bounds right!)
  const [inputVal, setInputVal] = useState("");
  const [activeTheoryTab, setActiveTheoryTab] = useState("derivation");
  const [statusMessage, setStatusMessage] = useState(
    "Click any node in the Tree or any cell in the 1D Array [0..9] to inspect its (i-1)/2 parent and 2i+1 / 2i+2 children."
  );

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

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  // Clamp selected index safely whenever heap shrinks
  const safeSelectedIdx =
    heapArray.length === 0
      ? null
      : Math.min(selectedIdx ?? 0, heapArray.length - 1);

  const treeNodes = useMemo(() => computeTreeNodes(heapArray), [heapArray]);

  const indexMetrics = useMemo(() => {
    const n = heapArray.length;
    if (n === 0 || safeSelectedIdx === null) return null;

    const i = safeSelectedIdx;
    const rawParent = Math.floor((i - 1) / 2);
    const hasParent = i > 0;
    const parentIdx = hasParent ? rawParent : null;
    const leftIdx = 2 * i + 1;
    const rightIdx = 2 * i + 2;
    const hasLeft = leftIdx < n;
    const hasRight = rightIdx < n;
    const internalBoundary = Math.floor(n / 2);
    const isLeaf = i >= internalBoundary;
    const level = Math.floor(Math.log2(i + 1));
    const isLeftChild = i > 0 && i % 2 === 1;
    const siblingIdx =
      i === 0 ? null : isLeftChild ? (i + 1 < n ? i + 1 : null) : i - 1;

    return {
      i,
      n,
      value: heapArray[i],
      level,
      hasParent,
      parentIdx,
      parentVal: hasParent ? heapArray[parentIdx] : null,
      leftIdx,
      hasLeft,
      leftVal: hasLeft ? heapArray[leftIdx] : null,
      rightIdx,
      hasRight,
      rightVal: hasRight ? heapArray[rightIdx] : null,
      internalBoundary,
      isLeaf,
      roleLabel: i === 0 ? "Root (Internal)" : isLeaf ? "Leaf Node" : "Internal Node",
      childSideLabel:
        i === 0 ? "Root (No Parent)" : isLeftChild ? "Odd index → Left Child" : "Even index → Right Child",
      siblingIdx,
    };
  }, [heapArray, safeSelectedIdx]);

  const svgHeight = useMemo(() => {
    if (heapArray.length === 0) return 140;
    const maxLevel = Math.floor(Math.log2(heapArray.length));
    return 90 + maxLevel * 78;
  }, [heapArray.length]);

  // Handlers
  const handleSelectNode = (idx, sourceLabel) => {
    setSelectedIdx(idx);
    const n = heapArray.length;
    const p = idx > 0 ? Math.floor((idx - 1) / 2) : "NONE";
    const l = 2 * idx + 1 < n ? 2 * idx + 1 : "OUT";
    const r = 2 * idx + 2 < n ? 2 * idx + 2 : "OUT";
    setStatusMessage(
      `Selected [${idx}] = ${heapArray[idx]} from ${sourceLabel} → Parent: ${p}, Left: ${l}, Right: ${r}.`
    );
  };

  const handleToggleMode = (nextMode) => {
    if (nextMode === heapMode) return;
    setHeapMode(nextMode);
    const rebuilt = buildHeapFromValues([...heapArray], nextMode);
    setHeapArray(rebuilt);
    setSelectedIdx(0);
    setStatusMessage(
      `Rebuilt heap as a ${nextMode === "min" ? "Min-Heap (parent <= child)" : "Max-Heap (parent >= child)"} using the same ${rebuilt.length} values.`
    );
  };

  const handleLoadPreset = (presetKey) => {
    setActivePreset(presetKey);
    const built = buildHeapFromValues(PRESETS[presetKey].values, heapMode);
    setHeapArray(built);
    const focusIdx = built.length > 4 ? 4 : 0;
    setSelectedIdx(focusIdx);
    setStatusMessage(
      `Loaded "${PRESETS[presetKey].label}" as a ${heapMode === "min" ? "Min-Heap" : "Max-Heap"}. Inspecting index [${focusIdx}].`
    );
  };

  const handleInsertValue = (e) => {
    if (e) e.preventDefault();
    if (heapArray.length >= 15) {
      setStatusMessage(
        "Visualizer capped at 15 nodes (Levels 0–3) so every tree slot stays crisp. Pop root or load a preset to insert more."
      );
      return;
    }
    const parsed =
      inputVal.trim() !== ""
        ? parseInt(inputVal, 10)
        : Math.floor(Math.random() * 90 + 5);
    if (Number.isNaN(parsed)) return;

    const next = [...heapArray, parsed];
    let idx = next.length - 1;
    while (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      const swapNeeded = heapMode === "min" ? next[idx] < next[p] : next[idx] > next[p];
      if (swapNeeded) {
        const tmp = next[p];
        next[p] = next[idx];
        next[idx] = tmp;
        idx = p;
      } else {
        break;
      }
    }

    setHeapArray(next);
    setSelectedIdx(idx);
    setInputVal("");
    setStatusMessage(
      `Appended ${parsed} at end of array and sifted up along (i-1)/2 links to final index [${idx}].`
    );
  };

  const handlePopRoot = () => {
    if (heapArray.length === 0) return;
    if (heapArray.length === 1) {
      setHeapArray([]);
      setSelectedIdx(null);
      setStatusMessage("Removed final element [0]. Heap array is now empty (N = 0).");
      return;
    }
    const removed = heapArray[0];
    const last = heapArray[heapArray.length - 1];
    const next = heapArray.slice(0, -1);
    next[0] = last;
    siftDownHeap(next, 0, heapMode);
    setHeapArray(next);
    setSelectedIdx(0);
    setStatusMessage(
      `Removed root ${removed}, moved last element ${last} to [0], and sifted down via 2i+1 / 2i+2.`
    );
  };

  const getNodeRoleStyle = (idx) => {
    if (indexMetrics === null) {
      return {
        fill: "#0f172a",
        stroke: "#334155",
        text: "#e2e8f0",
        ring: "border-slate-800 bg-slate-900 text-slate-300",
        badge: null,
        badgeColor: "",
      };
    }
    if (idx === indexMetrics.i) {
      return {
        fill: "#083344",
        stroke: "#22d3ee",
        text: "#ecfeff",
        ring: "border-cyan-400 bg-cyan-950/80 text-cyan-100 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-950/80 scale-105",
        badge: "NODE i",
        badgeColor: "bg-cyan-500 text-slate-950",
      };
    }
    if (indexMetrics.hasParent && idx === indexMetrics.parentIdx) {
      return {
        fill: "#451a03",
        stroke: "#f59e0b",
        text: "#fef3c7",
        ring: "border-amber-400 bg-amber-950/60 text-amber-100 ring-2 ring-amber-400/30",
        badge: "PARENT",
        badgeColor: "bg-amber-400 text-slate-950",
      };
    }
    if (indexMetrics.hasLeft && idx === indexMetrics.leftIdx) {
      return {
        fill: "#022c22",
        stroke: "#10b981",
        text: "#d1fae5",
        ring: "border-emerald-400 bg-emerald-950/60 text-emerald-100 ring-2 ring-emerald-400/30",
        badge: "LEFT",
        badgeColor: "bg-emerald-400 text-slate-950",
      };
    }
    if (indexMetrics.hasRight && idx === indexMetrics.rightIdx) {
      return {
        fill: "#0c4a6e",
        stroke: "#38bdf8",
        text: "#e0f2fe",
        ring: "border-sky-400 bg-sky-950/60 text-sky-100 ring-2 ring-sky-400/30",
        badge: "RIGHT",
        badgeColor: "bg-sky-400 text-slate-950",
      };
    }
    return {
      fill: "#0f172a",
      stroke: "#334155",
      text: "#cbd5e1",
      ring: "border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-600",
      badge: null,
      badgeColor: "",
    };
  };

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header
          ref={addRef}
          className="reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🌲</span>
            <span>DSA Module 002_002 · Topic 0</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Binary Heap Representation in 1D Arrays: Zero-based indexing math for parents and children
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            How a hierarchical Complete Binary Tree packs cleanly into a single contiguous C array{" "}
            <code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
              heap[0..N-1]
            </code>{" "}
            using zero pointers and instant{" "}
            <code className="text-amber-300 font-mono">(i - 1) / 2</code>,{" "}
            <code className="text-emerald-300 font-mono">2 * i + 1</code>, and{" "}
            <code className="text-sky-300 font-mono">2 * i + 2</code> arithmetic.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Module: Heaps, Priority Queues &amp; Huffman Coding
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Center: Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section
          ref={addRef}
          className="reveal-section max-w-6xl mx-auto mb-12 space-y-6"
        >
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Plain-English Analogy &amp; Classroom Dialogue
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Mentor: Sukanta Hui · Barrackpore Lab (Swadeep, Tuhina, Abhronila &amp; Debangshu)
                </p>
              </div>
            </div>

            {/* Plain-English Analogy */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                <span>🏢</span> Plain-English Analogy: The Gapless Apartment Directory
              </h3>
              <p>
                Suppose you manage a multi-story apartment complex built like an upside-down pyramid:
                Ground Floor (Level 0) has <strong>1 penthouse</strong> (Room 0), Floor 1 has{" "}
                <strong>2 apartments</strong> (Rooms 1 &amp; 2), Floor 2 has{" "}
                <strong>4 apartments</strong> (Rooms 3, 4, 5, 6), and every new tenant MUST move
                into the <strong>very next empty room from left to right</strong> before a new floor
                opens.
              </p>
              <p>
                Because there are never any boarded-up empty rooms in the middle, you don&apos;t need
                to store forwarding addresses (<code>left*</code> and <code>right*</code> pointers) on
                every door! If you live in Room <code className="text-cyan-300 font-mono">i</code>,
                simple mental math finds your upstairs supervisor at{" "}
                <code className="text-amber-300 font-mono">(i - 1) / 2</code> and your two
                downstairs neighbors at{" "}
                <code className="text-emerald-300 font-mono">2 * i + 1</code> and{" "}
                <code className="text-sky-300 font-mono">2 * i + 2</code>.
              </p>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &quot;Sir, in BSTs and AVL trees we allocated a struct with <code>left</code> and{" "}
                    <code>right</code> pointers for every node. Why don&apos;t we do that for a
                    Binary Heap?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Great question, Swadeep! A general BST can lean to one side and leave holes
                    everywhere, so pointers are unavoidable. A Binary Heap, however, is ALWAYS a{" "}
                    <strong>Complete Binary Tree</strong>—every level is packed left-to-right with
                    zero holes. That lets us pack all N keys into a single contiguous{" "}
                    <code>int array</code> and save 16 bytes of pointers per node on 64-bit C!&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-amber-300">Tuhina:</strong>{" "}
                  <em>
                    &quot;Wait—if we use 0-based indexing in C, why isn&apos;t the left child just{" "}
                    <code>2 * i</code> like in 1-based textbook diagrams?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Test it on the root! At <code>i = 0</code>, <code>2 * 0</code> gives{" "}
                    <code>0</code>—the root would point to itself! Because slot <code>0</code> is
                    occupied by the root, every child shifts right by 1: left becomes{" "}
                    <code>2 * i + 1</code> and right becomes <code>2 * i + 2</code>.&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-sky-300">Abhronila:</strong>{" "}
                  <em>
                    &quot;And what if we compute <code>(i - 1) / 2</code> for the root{" "}
                    <code>i = 0</code>? Does C give <code>-1</code>?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Careful! In C, integer division truncates toward zero, so{" "}
                    <code>(0 - 1) / 2</code> evaluates to <code>0</code>, NOT <code>-1</code>!
                    Always check <code>if (i &gt; 0)</code> before calling{" "}
                    <code>parentIndex(i)</code>.&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-emerald-300">Debangshu:</strong>{" "}
                  <em>
                    &quot;And how do we know instantly which array indices are leaves without checking
                    both children?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Any index where <code>2 * i + 1 &ge; N</code> has no left child—and
                    therefore no right child either! Solving that inequality gives{" "}
                    <code>i &ge; N / 2</code>. So indices <code>0 .. (N/2) - 1</code> are internal
                    nodes, and <code>N/2 .. N - 1</code> are all leaves!&quot;
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE TREE <-> 1D ARRAY INDEX MAPPER */}
        <section
          ref={addRef}
          className="reveal-section max-w-6xl mx-auto mb-12 space-y-6"
        >
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6">
            {/* Title + Mode/Stats Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🧭</span> Interactive Tree ↔ 1D Array Index Mapper
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Click ANY node in the tree levels OR any cell in [0..N-1] to highlight parent (i-1)/2, left 2*i+1, and right 2*i+2 simultaneously
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleToggleMode("min")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    heapMode === "min"
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  Min-Heap
                </button>
                <button
                  onClick={() => handleToggleMode("max")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    heapMode === "max"
                      ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  Max-Heap
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  N = <strong className="text-white">{heapArray.length}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400">
                  Bytes:{" "}
                  <strong className="text-white">{heapArray.length * 4}B</strong>{" "}
                  <span className="text-slate-500">
                    (vs {heapArray.length * 24}B ptr tree)
                  </span>
                </span>
              </div>
            </div>

            {/* Controls Row: Presets + Insert + Pop */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1">
                  Presets:
                </span>
                {Object.entries(PRESETS).map(([key, preset]) => (
                  <button
                    key={key}
                    onClick={() => handleLoadPreset(key)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      activePreset === key
                        ? "bg-sky-950/80 border-sky-500/60 text-sky-200"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleInsertValue}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="number"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Key (e.g. 15)"
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-28"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all"
                >
                  + Insert (Sift-Up)
                </button>
                <button
                  type="button"
                  onClick={handlePopRoot}
                  disabled={heapArray.length === 0}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
                >
                  Pop Root [0]
                </button>
              </form>
            </div>

            {/* Color Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono px-1">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block" />
                Selected Node (i)
              </span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                Parent: (i - 1) / 2
              </span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                Left Child: 2 * i + 1
              </span>
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="w-3 h-3 rounded-full bg-sky-400 inline-block" />
                Right Child: 2 * i + 2
              </span>
            </div>

            {/* PART A: INTERACTIVE TREE LEVELS (SVG) */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>
                  1. Logical Complete Binary Tree View (Level-Order Top → Bottom, Left → Right)
                </span>
                <span className="text-slate-500">Click any circle to inspect</span>
              </div>

              {heapArray.length === 0 ? (
                <div className="h-32 flex items-center justify-center text-sm font-mono text-slate-500">
                  Heap is empty (N = 0). Insert a value or load a preset above.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <svg
                    viewBox={`0 0 800 ${svgHeight}`}
                    className="w-full min-w-[600px] h-auto select-none"
                    role="img"
                    aria-label="Interactive Binary Heap Tree"
                  >
                    {/* Level Horizontal Guide Bands */}
                    {Array.from(
                      { length: Math.floor(Math.log2(heapArray.length)) + 1 },
                      (_, lvl) => {
                        const y = 46 + lvl * 78;
                        const startIdx = Math.pow(2, lvl) - 1;
                        return (
                          <g key={`lvl-${lvl}`}>
                            <line
                              x1="36"
                              y1={y}
                              x2="780"
                              y2={y}
                              stroke="#1e293b"
                              strokeDasharray="4 4"
                              strokeWidth="1"
                            />
                            <text
                              x="8"
                              y={y + 4}
                              fill="#64748b"
                              fontSize="10"
                              fontFamily="monospace"
                            >
                              L{lvl} [{startIdx}..]
                            </text>
                          </g>
                        );
                      }
                    )}

                    {/* Tree Edges */}
                    {treeNodes.map((node) => {
                      if (node.parentIdx === null) return null;
                      const parent = treeNodes[node.parentIdx];
                      const isParentToSelected =
                        indexMetrics &&
                        node.idx === indexMetrics.i &&
                        parent.idx === indexMetrics.parentIdx;
                      const isSelectedToLeft =
                        indexMetrics &&
                        parent.idx === indexMetrics.i &&
                        node.idx === indexMetrics.leftIdx;
                      const isSelectedToRight =
                        indexMetrics &&
                        parent.idx === indexMetrics.i &&
                        node.idx === indexMetrics.rightIdx;

                      let strokeColor = "#334155";
                      let strokeWidth = 1.8;
                      let edgeLabel = null;
                      let edgeLabelColor = "#94a3b8";

                      if (isParentToSelected) {
                        strokeColor = "#f59e0b";
                        strokeWidth = 3.5;
                        edgeLabel = "(i-1)/2";
                        edgeLabelColor = "#fbbf24";
                      } else if (isSelectedToLeft) {
                        strokeColor = "#10b981";
                        strokeWidth = 3.5;
                        edgeLabel = "2i+1";
                        edgeLabelColor = "#34d399";
                      } else if (isSelectedToRight) {
                        strokeColor = "#38bdf8";
                        strokeWidth = 3.5;
                        edgeLabel = "2i+2";
                        edgeLabelColor = "#38bdf8";
                      }

                      const midX = (parent.x + node.x) / 2;
                      const midY = (parent.y + node.y) / 2;

                      return (
                        <g key={`edge-${parent.idx}-${node.idx}`}>
                          <line
                            x1={parent.x}
                            y1={parent.y}
                            x2={node.x}
                            y2={node.y}
                            stroke={strokeColor}
                            strokeWidth={strokeWidth}
                            strokeLinecap="round"
                          />
                          {edgeLabel && (
                            <g>
                              <rect
                                x={midX - 22}
                                y={midY - 9}
                                width="44"
                                height="16"
                                rx="4"
                                fill="#020617"
                                stroke={strokeColor}
                                strokeWidth="1"
                              />
                              <text
                                x={midX}
                                y={midY + 3}
                                textAnchor="middle"
                                fill={edgeLabelColor}
                                fontSize="9.5"
                                fontWeight="bold"
                                fontFamily="monospace"
                              >
                                {edgeLabel}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}

                    {/* Tree Nodes */}
                    {treeNodes.map((node) => {
                      const style = getNodeRoleStyle(node.idx);
                      const isHighlighted = style.badge !== null;

                      return (
                        <g
                          key={`node-${node.idx}`}
                          onClick={() => handleSelectNode(node.idx, "Tree View")}
                          className="cursor-pointer"
                        >
                          {isHighlighted && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="25"
                              fill="none"
                              stroke={style.stroke}
                              strokeOpacity="0.35"
                              strokeWidth="4"
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="20"
                            fill={style.fill}
                            stroke={style.stroke}
                            strokeWidth={isHighlighted ? 2.8 : 1.8}
                          />
                          <text
                            x={node.x}
                            y={node.y + 4}
                            textAnchor="middle"
                            fill={style.text}
                            fontSize="13"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {node.value}
                          </text>
                          {/* [index] tag */}
                          <rect
                            x={node.x + 14}
                            y={node.y - 24}
                            width="24"
                            height="15"
                            rx="4"
                            fill="#0f172a"
                            stroke={style.stroke}
                            strokeWidth="1"
                          />
                          <text
                            x={node.x + 26}
                            y={node.y - 13}
                            textAnchor="middle"
                            fill="#e2e8f0"
                            fontSize="9"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            [{node.idx}]
                          </text>

                          {style.badge && (
                            <text
                              x={node.x}
                              y={node.y + 33}
                              textAnchor="middle"
                              fill={style.stroke}
                              fontSize="9.5"
                              fontWeight="bold"
                              fontFamily="monospace"
                            >
                              {style.badge}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>

            {/* PART B: CONTIGUOUS 1D ARRAY [0..N-1] VIEW */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-400">
                  2. Physical 1D Contiguous C Array{" "}
                  <code className="text-cyan-300">heap[0..{Math.max(heapArray.length - 1, 0)}]</code>
                </span>
                {heapArray.length > 0 && (
                  <span className="text-slate-400">
                    Internal: <span className="text-cyan-300">[0..{Math.max(Math.floor(heapArray.length / 2) - 1, 0)}]</span>{" "}
                    | Leaves:{" "}
                    <span className="text-emerald-300">
                      [{Math.floor(heapArray.length / 2)}..{heapArray.length - 1}]
                    </span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-stretch gap-2.5 py-2">
                {heapArray.map((val, idx) => {
                  const style = getNodeRoleStyle(idx);
                  const isLeafSlot = idx >= Math.floor(heapArray.length / 2);

                  return (
                    <button
                      type="button"
                      key={`arr-${idx}`}
                      onClick={() => handleSelectNode(idx, "1D Array")}
                      className={`relative flex flex-col items-center justify-between min-w-[68px] px-3 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${style.ring}`}
                    >
                      <span className="text-[10px] font-mono text-slate-400">
                        arr[{idx}]
                      </span>
                      <span className="text-lg font-bold font-mono my-0.5">
                        {val}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">
                        +{idx * 4}B · {isLeafSlot ? "LEAF" : "INT"}
                      </span>

                      {style.badge && (
                        <span
                          className={`mt-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold font-mono tracking-tight ${style.badgeColor}`}
                        >
                          {style.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PART C: LIVE INDEX MATH INSPECTOR */}
            {indexMetrics && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {/* Selected Info */}
                <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-4 space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
                    Selected Node i = {indexMetrics.i}
                  </div>
                  <div className="text-xl font-bold font-mono text-white">
                    heap[{indexMetrics.i}] = {indexMetrics.value}
                  </div>
                  <div className="text-xs text-slate-300 font-mono">
                    {indexMetrics.roleLabel} · Level {indexMetrics.level}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {indexMetrics.childSideLabel}
                  </div>
                </div>

                {/* Parent Math */}
                <div className="bg-slate-950 border border-amber-500/40 rounded-xl p-4 space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-amber-400 font-bold">
                    Parent = (i - 1) / 2
                  </div>
                  {indexMetrics.hasParent ? (
                    <>
                      <div className="text-sm font-mono text-amber-200">
                        ({indexMetrics.i} - 1) / 2 ={" "}
                        <strong className="text-white text-base">
                          {indexMetrics.parentIdx}
                        </strong>
                      </div>
                      <div className="text-xs font-mono text-slate-300">
                        heap[{indexMetrics.parentIdx}] = {indexMetrics.parentVal}
                      </div>
                      <div className="text-[11px] font-mono text-emerald-400">
                        Order Check: {indexMetrics.parentVal}{" "}
                        {heapMode === "min" ? "≤" : "≥"} {indexMetrics.value} ✓
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-sm font-mono text-amber-300">
                        Guard: i == 0 → NO PARENT
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Note: C expression (0 - 1) / 2 evaluates to 0, so always guard with i &gt; 0!
                      </div>
                    </>
                  )}
                </div>

                {/* Left Child Math */}
                <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-emerald-400 font-bold">
                    Left Child = 2 * i + 1
                  </div>
                  <div className="text-sm font-mono text-emerald-200">
                    2 * {indexMetrics.i} + 1 ={" "}
                    <strong className="text-white text-base">
                      {indexMetrics.leftIdx}
                    </strong>
                  </div>
                  {indexMetrics.hasLeft ? (
                    <>
                      <div className="text-xs font-mono text-slate-300">
                        heap[{indexMetrics.leftIdx}] = {indexMetrics.leftVal}
                      </div>
                      <div className="text-[11px] font-mono text-emerald-400">
                        {indexMetrics.leftIdx} &lt; N ({indexMetrics.n}) → Valid Child ✓
                      </div>
                    </>
                  ) : (
                    <div className="text-xs font-mono text-rose-400">
                      {indexMetrics.leftIdx} &ge; N ({indexMetrics.n}) → Out of Bounds (Leaf)
                    </div>
                  )}
                </div>

                {/* Right Child Math */}
                <div className="bg-slate-950 border border-sky-500/40 rounded-xl p-4 space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold">
                    Right Child = 2 * i + 2
                  </div>
                  <div className="text-sm font-mono text-sky-200">
                    2 * {indexMetrics.i} + 2 ={" "}
                    <strong className="text-white text-base">
                      {indexMetrics.rightIdx}
                    </strong>
                  </div>
                  {indexMetrics.hasRight ? (
                    <>
                      <div className="text-xs font-mono text-slate-300">
                        heap[{indexMetrics.rightIdx}] = {indexMetrics.rightVal}
                      </div>
                      <div className="text-[11px] font-mono text-sky-400">
                        {indexMetrics.rightIdx} &lt; N ({indexMetrics.n}) → Valid Child ✓
                      </div>
                    </>
                  ) : (
                    <div className="text-xs font-mono text-rose-400">
                      {indexMetrics.rightIdx} &ge; N ({indexMetrics.n}) → Out of Bounds
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Status Log */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2">
              <span className="text-base">ℹ️</span>
              <span>{statusMessage}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: MECHANICS, CORNER CASES & COMPLEXITY */}
        <section
          ref={addRef}
          className="reveal-section max-w-6xl mx-auto mb-12 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <span>⚙️</span> Deep Mechanics, Corner Cases &amp; Complexity Bounds
            </h2>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <button
                onClick={() => setActiveTheoryTab("derivation")}
                className={`px-3.5 py-2 rounded-xl border transition-all ${
                  activeTheoryTab === "derivation"
                    ? "bg-cyan-500 text-slate-950 border-cyan-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                }`}
              >
                1. Why Formulas Work
              </button>
              <button
                onClick={() => setActiveTheoryTab("corner")}
                className={`px-3.5 py-2 rounded-xl border transition-all ${
                  activeTheoryTab === "corner"
                    ? "bg-amber-400 text-slate-950 border-amber-300"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                }`}
              >
                2. Corner Cases &amp; C Traps
              </button>
              <button
                onClick={() => setActiveTheoryTab("comparison")}
                className={`px-3.5 py-2 rounded-xl border transition-all ${
                  activeTheoryTab === "comparison"
                    ? "bg-emerald-400 text-slate-950 border-emerald-300"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                }`}
              >
                3. 0-Based vs 1-Based &amp; Complexity
              </button>
            </div>
          </div>

          {activeTheoryTab === "derivation" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                  <span>📐</span> Deriving 2*i + 1 and 2*i + 2
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Suppose we want the children of node <code className="text-cyan-300 font-mono">i</code>.
                  In level-order, there are exactly <code className="text-cyan-300 font-mono">i</code>{" "}
                  nodes numbered <code className="text-slate-200 font-mono">0, 1, ..., i - 1</code>{" "}
                  ahead of node <code className="text-cyan-300 font-mono">i</code>.
                </p>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    Each of those <code className="font-mono text-amber-300">i</code> prior nodes claims{" "}
                    <strong>2 child slots</strong> ahead of <code className="font-mono">i</code>&apos;s
                    children (<code className="font-mono text-amber-300">2 * i</code> slots total).
                  </li>
                  <li>
                    The root at index <code className="font-mono text-cyan-300">0</code> is nobody&apos;s
                    child and occupies <strong>1 slot</strong>.
                  </li>
                  <li>
                    Therefore, node <code className="font-mono">i</code>&apos;s left child starts
                    immediately at <code className="font-mono text-emerald-300">1 + 2 * i = 2 * i + 1</code>,
                    and its right child sits at <code className="font-mono text-sky-300">2 * i + 2</code>!
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                  <span>🌿</span> Internal Nodes vs. Leaves (The N / 2 Split)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  A node at index <code className="font-mono text-cyan-300">i</code> is a leaf if and
                  only if its left child index exceeds the array size{" "}
                  <code className="font-mono text-cyan-300">N</code>:
                </p>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 space-y-1">
                  <div>2 * i + 1 &ge; N  ⇒  i &ge; floor(N / 2)</div>
                  <div className="text-slate-400">
                    Internal Nodes: [0 .. (N / 2) - 1]
                  </div>
                  <div className="text-slate-400">
                    Leaf Nodes:     [N / 2 .. N - 1]
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Roughly half of all elements in any binary heap are leaves! Bottom-up{" "}
                  <code>buildHeap</code> skips all leaf indices completely and starts at{" "}
                  <code>(N / 2) - 1</code>.
                </p>
              </div>
            </div>
          )}

          {activeTheoryTab === "corner" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/80 border border-amber-500/30 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                  <span>⚠️</span> Trap 1: C Integer Division (0 - 1) / 2 == 0
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  In Python, <code>(-1) // 2</code> equals <code>-1</code>. In C, integer division
                  truncates toward zero, so <code>(0 - 1) / 2</code> evaluates to{" "}
                  <strong className="text-rose-400">0</strong>! If a sift-up loop forgets{" "}
                  <code>i &gt; 0</code>, it accesses <code>heap[0]</code> forever or reads garbage
                  if negative indices occur elsewhere.
                </p>
              </div>

              <div className="bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-sky-300 flex items-center gap-2">
                  <span>⚠️</span> Trap 2: Even N Gives a Single-Child Parent
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Load the <strong>10-Node Complete</strong> preset above and click index{" "}
                  <code>[4]</code>! Because <code>N = 10</code> is even, node <code>4</code> has a
                  valid left child at <code>2*4 + 1 = 9</code>, while its right child{" "}
                  <code>2*4 + 2 = 10</code> is out of bounds. Never assume an internal node always
                  has two children!
                </p>
              </div>

              <div className="bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-rose-300 flex items-center gap-2">
                  <span>⚠️</span> Trap 3: Signed Overflow in 2 * i + 1
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  For huge arrays near <code>INT_MAX / 2</code>, computing{" "}
                  <code>int left = 2 * i + 1</code> before checking <code>left &lt; size</code>{" "}
                  causes signed integer overflow (Undefined Behavior in C). Use <code>size_t</code>{" "}
                  indices or check <code>i &lt; (size - 1) / 2 + ((size - 1) % 2)</code>.
                </p>
              </div>

              <div className="bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
                  <span>⚠️</span> Trap 4: Tiny Heaps (N = 0 and N = 1)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  When <code>N = 1</code>, <code>N / 2 == 0</code>, meaning the single root at
                  index <code>0</code> is simultaneously the Root AND a Leaf! When{" "}
                  <code>N = 0</code>, guard against accessing <code>heap[0]</code> during peek or
                  pop operations.
                </p>
              </div>
            </div>
          )}

          {activeTheoryTab === "comparison" && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
                <h3 className="text-lg font-bold text-emerald-400 mb-4">
                  0-Based [0..N-1] vs. 1-Based [1..N] Indexing Comparison
                </h3>
                <table className="w-full text-xs text-left border-collapse border border-slate-800 font-mono">
                  <thead className="bg-slate-950 text-cyan-300">
                    <tr>
                      <th className="p-3 border border-slate-800">Metric / Formula</th>
                      <th className="p-3 border border-slate-800">0-Based [0..N-1] (C Standard)</th>
                      <th className="p-3 border border-slate-800">1-Based [1..N] (Slot 0 Unused)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-white">Root Index</td>
                      <td className="p-3 text-cyan-300">0</td>
                      <td className="p-3 text-slate-400">1</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">Parent(i)</td>
                      <td className="p-3 text-amber-300">(i - 1) / 2  (guard i &gt; 0)</td>
                      <td className="p-3 text-slate-400">i / 2  (or i &gt;&gt; 1, guard i &gt; 1)</td>
                    </tr>
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-white">Left Child(i)</td>
                      <td className="p-3 text-emerald-300">2 * i + 1</td>
                      <td className="p-3 text-slate-400">2 * i  (or i &lt;&lt; 1)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">Right Child(i)</td>
                      <td className="p-3 text-sky-300">2 * i + 2</td>
                      <td className="p-3 text-slate-400">2 * i + 1  (or (i &lt;&lt; 1) | 1)</td>
                    </tr>
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-white">Last Internal Node</td>
                      <td className="p-3 text-cyan-300">(N / 2) - 1</td>
                      <td className="p-3 text-slate-400">N / 2</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">Memory Overhead</td>
                      <td className="p-3 text-emerald-400">0 wasted slots (100% dense)</td>
                      <td className="p-3 text-rose-300">1 sentinel slot wasted at [0]</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
                <h3 className="text-lg font-bold text-cyan-300 mb-4">
                  Complexity &amp; Memory Architecture Summary
                </h3>
                <table className="w-full text-xs text-left border-collapse border border-slate-800 font-mono">
                  <thead className="bg-slate-950 text-sky-300">
                    <tr>
                      <th className="p-3 border border-slate-800">Operation / Metric</th>
                      <th className="p-3 border border-slate-800">Time Complexity</th>
                      <th className="p-3 border border-slate-800">Auxiliary Space</th>
                      <th className="p-3 border border-slate-800">Hardware Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr className="bg-slate-900/40">
                      <td className="p-3 text-white">Parent / Left / Right Lookup</td>
                      <td className="p-3 text-emerald-400">O(1)</td>
                      <td className="p-3 text-emerald-400">O(1)</td>
                      <td className="p-3 font-sans text-slate-400">Pure register arithmetic; zero pointer chasing.</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white">Leaf vs. Internal Check</td>
                      <td className="p-3 text-emerald-400">O(1)</td>
                      <td className="p-3 text-emerald-400">O(1)</td>
                      <td className="p-3 font-sans text-slate-400">Single comparison: i &ge; size / 2.</td>
                    </tr>
                    <tr className="bg-slate-900/40">
                      <td className="p-3 text-white">Contiguous Storage (N ints)</td>
                      <td className="p-3 text-cyan-300">O(N) alloc</td>
                      <td className="p-3 text-cyan-300">4 * N bytes</td>
                      <td className="p-3 font-sans text-slate-400">16 ints pack per 64-byte L1 cache line (vs 24B+ per struct node).</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white">Sift-Up / Sift-Down Path</td>
                      <td className="p-3 text-amber-300">O(log N)</td>
                      <td className="p-3 text-emerald-400">O(1) iterative</td>
                      <td className="p-3 font-sans text-slate-400">At most floor(log2 N) index hops using (i-1)/2 or 2i+1.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 5: RUNNABLE C CODE IMPLEMENTATION */}
        <section
          ref={addRef}
          className="reveal-section max-w-6xl mx-auto mb-12 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable Production C Implementation (Zero Leaks)
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              Dynamic 1D Heap Array · Index Mapping Table · Heap Order Verifier
            </span>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="heap_demo.c"
          />
        </section>

        {/* SECTION 6: FAQS (25 MCQS) */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <FAQTemplate
            title="Assessment & Concept Check (25 MCQs)"
            questions={questions}
          />
        </section>

        {/* SECTION 7: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 0 Note: Binary Heap Representation in 1D Arrays (Zero-Based Indexing Math)"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
