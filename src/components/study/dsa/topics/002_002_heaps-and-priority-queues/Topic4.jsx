import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/huffman_coding_demo.c?raw";

const PRESETS = [
  {
    id: "clrs",
    label: "CLRS Classic (6 symbols)",
    sourceText: null,
    entries: [
      { ch: "a", freq: 5 },
      { ch: "b", freq: 9 },
      { ch: "c", freq: 12 },
      { ch: "d", freq: 13 },
      { ch: "e", freq: 16 },
      { ch: "f", freq: 45 },
    ],
  },
  {
    id: "mississippi",
    label: "\"MISSISSIPPI\"",
    sourceText: "MISSISSIPPI",
    entries: null,
  },
  {
    id: "abracadabra",
    label: "\"ABRACADABRA\"",
    sourceText: "ABRACADABRA",
    entries: null,
  },
  {
    id: "single",
    label: "Corner Case: \"AAAA\"",
    sourceText: "AAAA",
    entries: null,
  },
];

function countFrequencies(text) {
  const map = new Map();
  for (const ch of text) {
    map.set(ch, (map.get(ch) || 0) + 1);
  }
  return Array.from(map.entries())
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .map(([ch, freq]) => ({ ch, freq }));
}

function formatCharLabel(ch) {
  if (ch === " ") return "SPC";
  if (ch === "\n") return "\\n";
  if (ch === "\t") return "\\t";
  return ch;
}

// 0-indexed binary Min-Heap operations mirroring the C implementation
function heapCompare(a, b) {
  if (a.freq !== b.freq) return a.freq - b.freq;
  return a.order - b.order;
}

function minHeapify(arr, idx) {
  let smallest = idx;
  const left = 2 * idx + 1;
  const right = 2 * idx + 2;
  if (left < arr.length && heapCompare(arr[left], arr[smallest]) < 0) {
    smallest = left;
  }
  if (right < arr.length && heapCompare(arr[right], arr[smallest]) < 0) {
    smallest = right;
  }
  if (smallest !== idx) {
    [arr[idx], arr[smallest]] = [arr[smallest], arr[idx]];
    minHeapify(arr, smallest);
  }
}

function buildMinHeap(arr) {
  const copy = [...arr];
  for (let i = Math.floor(copy.length / 2) - 1; i >= 0; i--) {
    minHeapify(copy, i);
  }
  return copy;
}

function extractMin(arr) {
  if (arr.length === 0) return null;
  const minNode = arr[0];
  const last = arr.pop();
  if (arr.length > 0) {
    arr[0] = last;
    minHeapify(arr, 0);
  }
  return minNode;
}

function insertMinHeap(arr, node) {
  arr.push(node);
  let i = arr.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heapCompare(arr[parent], arr[i]) <= 0) break;
    [arr[parent], arr[i]] = [arr[i], arr[parent]];
    i = parent;
  }
}

function findNextTwoIds(heapArr) {
  if (heapArr.length < 2) return [];
  const sim = [...heapArr];
  const first = extractMin(sim);
  const second = extractMin(sim);
  return [first.id, second.id];
}

function buildHuffmanSnapshots(entries) {
  let nextId = 1;
  const initialLeaves = entries.map((e, idx) => ({
    id: nextId++,
    order: idx,
    ch: e.ch,
    freq: e.freq,
    isLeaf: true,
    left: null,
    right: null,
  }));

  let heap = buildMinHeap(initialLeaves);
  const snapshots = [
    {
      step: 0,
      heap: [...heap],
      nextTwoIds: findNextTwoIds(heap),
      justMergedIds: [],
      justCreatedId: null,
      narration:
        heap.length === 1
          ? `Single-symbol corner case: Min-Heap has 1 leaf ('${formatCharLabel(
              heap[0].ch
            )}': ${heap[0].freq}). No merges needed — assign 1-bit code "0".`
          : `Initialized Min-Heap with ${heap.length} symbol leaves. Ready to extract the two smallest frequencies.`,
    },
  ];

  let mergeNum = 1;
  let orderCounter = initialLeaves.length;

  while (heap.length > 1) {
    const working = [...heap];
    const left = extractMin(working);
    const right = extractMin(working);
    const parent = {
      id: nextId++,
      order: orderCounter++,
      ch: "*",
      freq: left.freq + right.freq,
      isLeaf: false,
      left,
      right,
    };
    insertMinHeap(working, parent);
    heap = working;

    const lDesc = left.isLeaf
      ? `'${formatCharLabel(left.ch)}':${left.freq}`
      : `(*:${left.freq})`;
    const rDesc = right.isLeaf
      ? `'${formatCharLabel(right.ch)}':${right.freq}`
      : `(*:${right.freq})`;

    snapshots.push({
      step: mergeNum,
      heap: [...heap],
      nextTwoIds: findNextTwoIds(heap),
      justMergedIds: [left.id, right.id],
      justCreatedId: parent.id,
      narration: `Merge #${mergeNum}: Extracted ${lDesc} & ${rDesc} → Created internal node (*:${parent.freq}) → Re-inserted into Min-Heap (size = ${heap.length}).`,
    });
    mergeNum++;
  }

  return snapshots;
}

function extractCodes(root) {
  if (!root) return [];
  const list = [];
  function dfs(node, code, nodePath) {
    if (!node) return;
    const nextPath = [...nodePath, node.id];
    if (node.isLeaf) {
      const finalCode = code.length === 0 ? "0" : code;
      list.push({
        id: node.id,
        ch: node.ch,
        freq: node.freq,
        code: finalCode,
        nodePath: nextPath,
      });
      return;
    }
    dfs(node.left, code + "0", nextPath);
    dfs(node.right, code + "1", nextPath);
  }
  dfs(root, "", []);
  return list.sort((a, b) => a.code.length - b.code.length || b.freq - a.freq);
}

// Compute SVG layout for all trees currently in the forest
function layoutForest(trees) {
  const nodes = [];
  const edges = [];
  let cursorSlot = 0;
  let maxDepth = 0;

  const X_UNIT = 66;
  const Y_UNIT = 76;
  const TOP_PAD = 36;
  const LEFT_PAD = 44;

  function place(node, depth, treeIdx) {
    if (!node) return null;
    if (depth > maxDepth) maxDepth = depth;

    if (node.isLeaf) {
      const x = LEFT_PAD + cursorSlot * X_UNIT;
      const y = TOP_PAD + depth * Y_UNIT;
      cursorSlot += 1;
      const placed = { ...node, x, y, depth, treeIdx };
      nodes.push(placed);
      return placed;
    }

    const leftPlaced = place(node.left, depth + 1, treeIdx);
    const rightPlaced = place(node.right, depth + 1, treeIdx);
    const x = (leftPlaced.x + rightPlaced.x) / 2;
    const y = TOP_PAD + depth * Y_UNIT;
    const placed = { ...node, x, y, depth, treeIdx };
    nodes.push(placed);

    edges.push({
      fromId: placed.id,
      toId: leftPlaced.id,
      x1: x,
      y1: y,
      x2: leftPlaced.x,
      y2: leftPlaced.y,
      bit: "0",
    });
    edges.push({
      fromId: placed.id,
      toId: rightPlaced.id,
      x1: x,
      y1: y,
      x2: rightPlaced.x,
      y2: rightPlaced.y,
      bit: "1",
    });

    return placed;
  }

  // Sort forest visually by frequency ascending so layout stays intuitive
  const sortedTrees = [...trees].sort((a, b) => heapCompare(a, b));
  sortedTrees.forEach((tree, tIdx) => {
    place(tree, 0, tIdx);
    if (tIdx < sortedTrees.length - 1) {
      cursorSlot += 0.45; // breathing room between disjoint subtrees
    }
  });

  const width = Math.max(660, LEFT_PAD * 2 + Math.max(0, cursorSlot - 1) * X_UNIT);
  const height = Math.max(210, TOP_PAD + maxDepth * Y_UNIT + 52);

  return { nodes, edges, width, height };
}

export default function Topic4() {
  const sectionRefs = useRef([]);

  // Visualizer state
  const [selectedPresetId, setSelectedPresetId] = useState("clrs");
  const [customText, setCustomText] = useState("BARRACKPORE");
  const [activeEntries, setActiveEntries] = useState(PRESETS[0].entries);
  const [activeSourceText, setActiveSourceText] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [highlightedSymbolId, setHighlightedSymbolId] = useState(null);
  const [customError, setCustomError] = useState("");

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

  const snapshots = useMemo(
    () => buildHuffmanSnapshots(activeEntries),
    [activeEntries]
  );

  const safeStepIdx = Math.min(stepIdx, snapshots.length - 1);
  const currentSnap = snapshots[safeStepIdx];
  const isComplete = currentSnap.heap.length === 1;
  const totalMerges = snapshots.length - 1;

  const forestLayout = useMemo(
    () => layoutForest(currentSnap.heap),
    [currentSnap]
  );

  const generatedCodes = useMemo(() => {
    if (!isComplete) return [];
    return extractCodes(currentSnap.heap[0]);
  }, [isComplete, currentSnap]);

  const highlightedPathSet = useMemo(() => {
    if (!highlightedSymbolId || !isComplete) return new Set();
    const match = generatedCodes.find((c) => c.id === highlightedSymbolId);
    return match ? new Set(match.nodePath) : new Set();
  }, [highlightedSymbolId, isComplete, generatedCodes]);

  // Compression metrics
  const metrics = useMemo(() => {
    const totalChars = activeEntries.reduce((sum, e) => sum + e.freq, 0);
    const uniqueCount = activeEntries.length;
    const fixedBitWidth = uniqueCount <= 1 ? 1 : Math.ceil(Math.log2(uniqueCount));
    const fixedTotalBits = totalChars * fixedBitWidth;
    const asciiTotalBits = totalChars * 8;
    const huffmanTotalBits = isComplete
      ? generatedCodes.reduce((sum, c) => sum + c.freq * c.code.length, 0)
      : 0;
    const avgBitsPerChar =
      isComplete && totalChars > 0 ? (huffmanTotalBits / totalChars).toFixed(2) : "—";
    const savedVsFixed =
      isComplete && fixedTotalBits > 0
        ? (((fixedTotalBits - huffmanTotalBits) / fixedTotalBits) * 100).toFixed(1)
        : "0.0";
    const savedVsAscii =
      isComplete && asciiTotalBits > 0
        ? (((asciiTotalBits - huffmanTotalBits) / asciiTotalBits) * 100).toFixed(1)
        : "0.0";

    return {
      totalChars,
      uniqueCount,
      fixedBitWidth,
      fixedTotalBits,
      asciiTotalBits,
      huffmanTotalBits,
      avgBitsPerChar,
      savedVsFixed,
      savedVsAscii,
    };
  }, [activeEntries, isComplete, generatedCodes]);

  const codeByChar = useMemo(() => {
    const map = new Map();
    generatedCodes.forEach((c) => map.set(c.ch, c.code));
    return map;
  }, [generatedCodes]);

  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setCustomError("");
    setHighlightedSymbolId(null);
    setStepIdx(0);
    if (preset.entries) {
      setActiveEntries(preset.entries);
      setActiveSourceText(null);
    } else {
      setActiveEntries(countFrequencies(preset.sourceText));
      setActiveSourceText(preset.sourceText);
    }
  };

  const handleLoadCustomText = () => {
    const trimmed = customText;
    if (!trimmed || trimmed.length === 0) {
      setCustomError("Please type at least 1 character to count frequencies.");
      return;
    }
    if (trimmed.length > 64) {
      setCustomError("Please keep custom text at 64 characters or fewer for clear tree layout.");
      return;
    }
    setCustomError("");
    setSelectedPresetId("custom");
    setActiveSourceText(trimmed);
    setActiveEntries(countFrequencies(trimmed));
    setHighlightedSymbolId(null);
    setStepIdx(0);
  };

  const handleMergeStep = () => {
    if (safeStepIdx < snapshots.length - 1) {
      setStepIdx(safeStepIdx + 1);
      setHighlightedSymbolId(null);
    }
  };

  const handleStepBack = () => {
    if (safeStepIdx > 0) {
      setStepIdx(safeStepIdx - 1);
      setHighlightedSymbolId(null);
    }
  };

  const handleFinishAll = () => {
    setStepIdx(snapshots.length - 1);
    setHighlightedSymbolId(null);
  };

  const handleReset = () => {
    setStepIdx(0);
    setHighlightedSymbolId(null);
  };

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
            <span>DSA Module 002_002 · Topic 4</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Huffman Coding Tree Construction: Frequency Counting, Min-Heap Extraction &amp; Prefix Code Generation
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Turn skewed character counts into optimal variable-length binary codes using a Min-Heap, guarantee unambiguous decoding with the Prefix-Free property, and measure real bit savings.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course: DSA-C-204
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                📮
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Telegraph Operator's Envelope Trick
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            {/* 3-card Plain-English Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Don't Pay 8 Bits for Everything</div>
                <p className="leading-relaxed">
                  ASCII gives every letter an equal 8-bit box, whether it appears 45 times (<code className="text-emerald-300 font-mono">'f'</code>) or 5 times (<code className="text-amber-300 font-mono">'a'</code>). Just like Samuel Morse gave <code className="font-mono">'E'</code> a single dot (<code className="font-mono">.</code>) and <code className="font-mono">'Q'</code> a long pattern, common letters deserve tiny 1-bit or 2-bit codes!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Pair the Least-Used Letters First</div>
                <p className="leading-relaxed">
                  A <strong>Min-Heap</strong> acts like an automatic sorting tray that always hands you the two lightest weights. Merge those two lightest nodes under a joint sum, drop the new bundle back in, and repeat—pushing rare letters down to deeper branches!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Leaves-Only = Zero Delimiters</div>
                <p className="leading-relaxed">
                  In Morse code, operators pause between letters so <code className="font-mono">.-</code> isn't confused with <code className="font-mono">ET</code>. Huffman puts characters <strong>only at tree leaves</strong>: once a path reaches a leaf, the symbol ends—no spaces needed!
                </p>
              </div>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    "Sir, if <code className="text-cyan-300 font-mono">'f'</code> gets <code className="font-mono">0</code> and <code className="text-cyan-300 font-mono">'c'</code> gets <code className="font-mono">100</code>, how does the computer split a mashed-up stream like <code className="text-amber-300 font-mono">0100111</code> without commas between bits?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Trace it from the root! Read <code className="font-mono">0</code> → you immediately hit leaf <code className="font-mono">'f'</code>, emit it, and jump back to the root. Next read <code className="font-mono">1 → 0 → 0</code> → leaf <code className="font-mono">'c'</code>! Because no leaf is ever an ancestor of another leaf, no codeword can ever masquerade as the start of a longer one."
                  </em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>
                    "And why do we keep extracting from a <strong>Min-Heap</strong> instead of just calling <code className="font-mono">qsort()</code> on an array at every step?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Re-sorting at every step costs O(k² log k). A Min-Heap extracts the two minimums and inserts their combined parent in O(log k) per merge, finishing all k − 1 merges in <strong>O(k log k)</strong>!"
                  </em>
                </p>
                <p>
                  <strong className="text-amber-400">Abhronila &amp; Debangshu:</strong>{" "}
                  <em>
                    "Wait—we spotted two C traps too! If we compress <code className="font-mono">"AAAA"</code> (just 1 unique symbol), the merge loop runs 0 times so DFS depth is 0—we must give it code <code className="font-mono">"0"</code>! And when counting frequencies in <code className="font-mono">freq[256]</code>, we must cast <code className="font-mono">(unsigned char)</code> so bytes ≥ 128 don't become negative indices!"
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE HUFFMAN COMPRESSION STEPPER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header + Live Counters */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🌲</span> Interactive Huffman Compression Stepper
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Count frequencies → Extract 2 smallest from Min-Heap → Build Prefix Tree &amp; inspect bit savings
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  Merge Step:{" "}
                  <strong className="text-white">
                    {safeStepIdx} / {totalMerges}
                  </strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400">
                  Heap Size: <strong className="text-white">{currentSnap.heap.length}</strong>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-lg border font-semibold ${
                    isComplete
                      ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
                      : "bg-amber-950/50 border-amber-500/40 text-amber-300"
                  }`}
                >
                  {isComplete ? "Tree Complete ✓" : "Building Tree..."}
                </div>
              </div>
            </div>

            {/* Dataset Presets & Custom Frequency Counter */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">
                  Datasets:
                </span>
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPreset(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                      selectedPresetId === p.id
                        ? "bg-cyan-600 text-slate-950 border-cyan-400 shadow"
                        : "bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500/50"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Type custom text (e.g. DATA STRUCTURES)"
                  className="flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={handleLoadCustomText}
                  className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition-all"
                >
                  Count Frequencies &amp; Load
                </button>
              </div>
              {customError && (
                <p className="text-xs text-rose-400 font-mono">{customError}</p>
              )}
            </div>

            {/* Primary Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleMergeStep}
                disabled={isComplete}
                className={`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md ${
                  isComplete
                    ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                    : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-950/60"
                }`}
              >
                <span>🔀</span>
                <span>Merge Two Smallest</span>
              </button>

              <button
                onClick={handleStepBack}
                disabled={safeStepIdx === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 font-semibold text-sm border border-slate-700 transition-all"
              >
                ⏮ Step Back
              </button>

              <button
                onClick={handleFinishAll}
                disabled={isComplete}
                className="px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed text-cyan-300 font-semibold text-sm border border-cyan-700/60 transition-all"
              >
                ⏭ Auto-Finish Tree
              </button>

              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-sm border border-slate-700 transition-all"
              >
                Reset
              </button>
            </div>

            {/* Step Narration Bar */}
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5">
              <span className="text-base leading-none mt-0.5">ℹ️</span>
              <span>{currentSnap.narration}</span>
            </div>

            {/* Stage 1 & 2 Side-by-Side: Frequency Table + Live Min-Heap Queue */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Frequency Table */}
              <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Stage 1: Character Frequencies
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    N = {metrics.totalChars}, k = {metrics.uniqueCount}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeEntries.map((entry) => (
                    <div
                      key={entry.ch}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs flex items-center gap-1.5"
                    >
                      <span className="text-emerald-300 font-bold">
                        '{formatCharLabel(entry.ch)}'
                      </span>
                      <span className="text-slate-500">:</span>
                      <span className="text-cyan-300 font-semibold">{entry.freq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Min-Heap Array */}
              <div className="lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Stage 2: Live Min-Heap Array (0-Indexed)
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] font-mono">
                    <span className="text-amber-300">■ Next 2 to Extract</span>
                    <span className="text-emerald-300">■ Just Merged</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {currentSnap.heap.map((node, idx) => {
                    const isNextPick = currentSnap.nextTwoIds.includes(node.id);
                    const isJustCreated = currentSnap.justCreatedId === node.id;
                    return (
                      <div
                        key={node.id}
                        className={`px-3 py-2 rounded-xl border font-mono text-xs flex flex-col items-center min-w-[68px] transition-all ${
                          isNextPick
                            ? "bg-amber-950/50 border-amber-400 text-amber-200 shadow-md shadow-amber-950/50"
                            : isJustCreated
                            ? "bg-emerald-950/50 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-950/50"
                            : "bg-slate-900 border-slate-800 text-slate-300"
                        }`}
                      >
                        <span className="text-[10px] text-slate-400">idx[{idx}]</span>
                        <span className="font-bold text-sm">
                          {node.isLeaf ? `'${formatCharLabel(node.ch)}'` : "(*)"}
                        </span>
                        <span className="text-[11px] text-cyan-300">freq: {node.freq}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive SVG Huffman Tree / Forest */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {isComplete
                    ? "Completed Huffman Binary Tree (Hover/Click a leaf or code row to trace path)"
                    : "Min-Heap Forest (Each merge joins the 2 lightest trees under a new internal parent)"}
                </h3>
                <div className="flex items-center gap-4 text-[11px] font-mono">
                  <span className="text-cyan-400">Left Edge = 0</span>
                  <span className="text-amber-400">Right Edge = 1</span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg bg-slate-950 border border-slate-900">
                <svg
                  viewBox={`0 0 ${forestLayout.width} ${forestLayout.height}`}
                  className="w-full min-w-[540px] h-auto max-h-[420px]"
                  role="img"
                  aria-label="Huffman Coding Tree Visualization"
                >
                  {/* Edges */}
                  {forestLayout.edges.map((edge) => {
                    const isHighlighted =
                      highlightedPathSet.has(edge.fromId) &&
                      highlightedPathSet.has(edge.toId);
                    const mx = (edge.x1 + edge.x2) / 2;
                    const my = (edge.y1 + edge.y2) / 2;
                    const strokeColor = isHighlighted
                      ? "#34d399"
                      : edge.bit === "0"
                      ? "#22d3ee"
                      : "#fbbf24";

                    return (
                      <g key={`${edge.fromId}-${edge.toId}`}>
                        <line
                          x1={edge.x1}
                          y1={edge.y1}
                          x2={edge.x2}
                          y2={edge.y2}
                          stroke={strokeColor}
                          strokeWidth={isHighlighted ? 3.2 : 1.8}
                          strokeOpacity={
                            highlightedPathSet.size > 0 && !isHighlighted ? 0.25 : 0.85
                          }
                        />
                        <circle
                          cx={mx}
                          cy={my}
                          r={10}
                          fill="#020617"
                          stroke={strokeColor}
                          strokeWidth={1.2}
                          opacity={
                            highlightedPathSet.size > 0 && !isHighlighted ? 0.35 : 1
                          }
                        />
                        <text
                          x={mx}
                          y={my + 3.5}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="monospace"
                          fill={strokeColor}
                          opacity={
                            highlightedPathSet.size > 0 && !isHighlighted ? 0.35 : 1
                          }
                        >
                          {edge.bit}
                        </text>
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {forestLayout.nodes.map((node) => {
                    const isNextPick = currentSnap.nextTwoIds.includes(node.id);
                    const isJustCreated = currentSnap.justCreatedId === node.id;
                    const isInHighlightPath = highlightedPathSet.has(node.id);
                    const dimmed =
                      highlightedPathSet.size > 0 && !isInHighlightPath;

                    let fill = node.isLeaf ? "#064e3b" : "#0f172a";
                    let stroke = node.isLeaf ? "#34d399" : "#38bdf8";

                    if (isNextPick) {
                      fill = "#451a03";
                      stroke = "#fbbf24";
                    } else if (isJustCreated) {
                      fill = "#065f46";
                      stroke = "#22d3ee";
                    }
                    if (isInHighlightPath) {
                      fill = "#047857";
                      stroke = "#6ee7b7";
                    }

                    return (
                      <g
                        key={node.id}
                        opacity={dimmed ? 0.3 : 1}
                        onMouseEnter={() => {
                          if (node.isLeaf && isComplete) setHighlightedSymbolId(node.id);
                        }}
                        onMouseLeave={() => {
                          if (node.isLeaf && isComplete) setHighlightedSymbolId(null);
                        }}
                        onClick={() => {
                          if (node.isLeaf && isComplete) {
                            setHighlightedSymbolId((prev) =>
                              prev === node.id ? null : node.id
                            );
                          }
                        }}
                        style={{ cursor: node.isLeaf && isComplete ? "pointer" : "default" }}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.isLeaf ? 22 : 19}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isInHighlightPath || isNextPick ? 2.8 : 2}
                        />
                        {node.isLeaf ? (
                          <>
                            <text
                              x={node.x}
                              y={node.y - 2}
                              textAnchor="middle"
                              fontSize="12"
                              fontWeight="700"
                              fontFamily="monospace"
                              fill="#ecfeff"
                            >
                              {formatCharLabel(node.ch)}
                            </text>
                            <text
                              x={node.x}
                              y={node.y + 12}
                              textAnchor="middle"
                              fontSize="10"
                              fontFamily="monospace"
                              fill="#a7f3d0"
                            >
                              {node.freq}
                            </text>
                          </>
                        ) : (
                          <text
                            x={node.x}
                            y={node.y + 4}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="700"
                            fontFamily="monospace"
                            fill="#bae6fd"
                          >
                            {node.freq}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Stage 3: Resulting Prefix Codes & Bit Savings */}
            {isComplete ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Code Table */}
                <div className="lg:col-span-7 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-4 overflow-x-auto space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Stage 3: Generated Prefix-Free Binary Codes
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      Hover any row to trace tree path
                    </span>
                  </div>
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-2 pr-3">Symbol</th>
                        <th className="py-2 pr-3">Freq</th>
                        <th className="py-2 pr-3">Huffman Code</th>
                        <th className="py-2 pr-3">Len</th>
                        <th className="py-2">Subtotal Bits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {generatedCodes.map((row) => {
                        const isActive = highlightedSymbolId === row.id;
                        return (
                          <tr
                            key={row.id}
                            onMouseEnter={() => setHighlightedSymbolId(row.id)}
                            onMouseLeave={() => setHighlightedSymbolId(null)}
                            className={`transition-colors cursor-pointer ${
                              isActive ? "bg-emerald-950/50" : "hover:bg-slate-900/70"
                            }`}
                          >
                            <td className="py-2 pr-3 font-bold text-emerald-300">
                              '{formatCharLabel(row.ch)}'
                            </td>
                            <td className="py-2 pr-3 text-slate-300">{row.freq}</td>
                            <td className="py-2 pr-3">
                              <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-300 font-bold">
                                {row.code}
                              </span>
                            </td>
                            <td className="py-2 pr-3 text-sky-300">{row.code.length} b</td>
                            <td className="py-2 text-amber-300">
                              {row.freq} × {row.code.length} = {row.freq * row.code.length}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Bit Savings Comparison */}
                <div className="lg:col-span-5 bg-slate-950/90 border border-cyan-500/30 rounded-xl p-4 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Compression &amp; Bit Savings Summary
                  </h3>

                  <div className="space-y-3 text-xs font-mono">
                    {/* 8-bit ASCII */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-300">
                        <span>8-bit ASCII Fixed</span>
                        <span>{metrics.asciiTotalBits} bits</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div className="h-full bg-rose-500/80 w-full rounded-full" />
                      </div>
                    </div>

                    {/* Fixed-width ceil(log2 k) */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-300">
                        <span>{metrics.fixedBitWidth}-bit Fixed ({metrics.uniqueCount} sym)</span>
                        <span>{metrics.fixedTotalBits} bits</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-amber-500/85 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((metrics.fixedTotalBits / metrics.asciiTotalBits) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Huffman Variable */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-emerald-300 font-bold">
                        <span>Huffman Variable-Length</span>
                        <span>{metrics.huffmanTotalBits} bits</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(
                                4,
                                Math.round((metrics.huffmanTotalBits / metrics.asciiTotalBits) * 100)
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 font-mono text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-[10px] text-slate-400">Avg Bits / Char</div>
                      <div className="text-base font-bold text-cyan-300">
                        {metrics.avgBitsPerChar}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                      <div className="text-[10px] text-emerald-300/80">Saved vs Fixed / ASCII</div>
                      <div className="text-sm font-bold text-emerald-300">
                        {metrics.savedVsFixed}% / {metrics.savedVsAscii}%
                      </div>
                    </div>
                  </div>

                  {activeSourceText && (
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="text-[10px] font-mono uppercase text-sky-400">
                        Encoded Bitstream for "{activeSourceText}":
                      </div>
                      <div className="flex flex-wrap gap-1 font-mono text-[11px] break-all">
                        {Array.from(activeSourceText).map((ch, idx) => (
                          <span
                            key={idx}
                            title={`'${formatCharLabel(ch)}' → ${codeByChar.get(ch)}`}
                            className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300"
                          >
                            {codeByChar.get(ch)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-slate-950/70 border border-amber-500/30 rounded-xl p-4 text-xs sm:text-sm font-mono text-amber-300 flex items-center justify-between gap-4">
                <span>
                  ⏳ {totalMerges - safeStepIdx} merge{totalMerges - safeStepIdx === 1 ? "" : "s"} remaining. Click <strong>Merge Two Smallest</strong> until heap size reaches 1 to generate prefix codes and bit savings.
                </span>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: MECHANICS, CORNER CASES & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Three-Stage Mechanics, Corner Cases &amp; Complexity Bounds
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">
                1️⃣ Stage 1: Frequency Counting (<code className="font-mono">freq[256]</code>)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                A single linear pass counts occurrences of every byte in <strong>O(N)</strong> time. Using a flat 256-slot array gives O(1) increments with zero hash collisions.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300">
                freq[(unsigned char)text[i]]++;
              </div>
              <p className="text-xs text-slate-400">
                Only symbols with <code className="font-mono text-sky-300">freq &gt; 0</code> become leaf nodes in the Min-Heap.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">
                2️⃣ Stage 2: Min-Heap Greedy Merges
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                With <strong>k</strong> distinct symbols, bottom-up <code className="font-mono text-sky-300">buildMinHeap</code> runs in <strong>O(k)</strong>. The loop runs <strong>k − 1</strong> times:
              </p>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li>Extract 2 smallest nodes: <code className="font-mono">left</code> &amp; <code className="font-mono">right</code> (2 × O(log k)).</li>
                <li>Create internal parent with weight <code className="font-mono">left-&gt;freq + right-&gt;freq</code>.</li>
                <li>Re-insert parent (1 × O(log k)); heap size shrinks by 1 each step.</li>
                <li>Final tree always contains exact <strong>2k − 1</strong> nodes (k leaves, k − 1 internal).</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">
                3️⃣ Stage 3: Prefix Code Generation &amp; Decoding
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                A single <strong>O(k)</strong> DFS records <code className="font-mono text-cyan-300">'0'</code> for left edges and <code className="font-mono text-amber-300">'1'</code> for right edges.
              </p>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li><strong>Instantaneous Decoding:</strong> Walk from root bit-by-bit; when <code className="font-mono">curr-&gt;isLeaf</code> is true, emit symbol and reset to <code className="font-mono">root</code>.</li>
                <li><strong>Kraft-McMillan Equality:</strong> For k ≥ 2, <code className="font-mono">Σ 2^(-len_i) = 1</code>.</li>
                <li><strong>Non-Uniqueness:</strong> Swapping 0/1 branches or tie-breaking yields equally optimal bit totals.</li>
              </ul>
            </div>

            {/* Card 4: Corner Cases */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">
                4️⃣ Critical Corner Cases &amp; C Traps
              </h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Single Unique Character (<code className="font-mono text-amber-300">"AAAA"</code>):</strong> Merge loop runs 0 times! Guard <code className="font-mono">if (depth == 0)</code> to emit <code className="font-mono">"0"</code> instead of an empty 0-bit code.
                </li>
                <li>
                  <strong>Signed <code className="font-mono">char</code> UB:</strong> Always cast <code className="font-mono">(unsigned char)</code> before indexing <code className="font-mono">freq[256]</code>.
                </li>
                <li>
                  <strong>Sentinel Character Clash:</strong> Use an explicit <code className="font-mono">isLeaf</code> flag instead of <code className="font-mono">ch != '*'</code> so <code className="font-mono">'*'</code> or <code className="font-mono">'$'</code> can be compressed safely.
                </li>
                <li>
                  <strong>Post-Order Cleanup:</strong> Free children before parent in <code className="font-mono">freeHuffmanTree()</code> to prevent Use-After-Free bugs.
                </li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-base font-bold text-cyan-300 mb-3">
              Asymptotic Complexity &amp; Structural Summary (N = Input Length, k = Unique Symbols ≤ 256)
            </h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Pipeline Phase</th>
                  <th className="py-2 pr-4">Time Complexity</th>
                  <th className="py-2 pr-4">Auxiliary Space</th>
                  <th className="py-2">Key Invariant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300">Frequency Counting</td>
                  <td className="py-2.5 pr-4 text-emerald-400">O(N)</td>
                  <td className="py-2.5 pr-4">O(256) = O(1)</td>
                  <td className="py-2.5">Direct lookup via (unsigned char) index</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-sky-300">Build Initial Min-Heap</td>
                  <td className="py-2.5 pr-4 text-emerald-400">O(k)</td>
                  <td className="py-2.5 pr-4">O(k) pointers</td>
                  <td className="py-2.5">Heap capacity never exceeds k</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-amber-300">k − 1 Greedy Merges</td>
                  <td className="py-2.5 pr-4">O(k log k)</td>
                  <td className="py-2.5 pr-4">O(2k − 1) nodes</td>
                  <td className="py-2.5">2 extractMin + 1 insertMin per merge</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-emerald-300">DFS Prefix Code Gen</td>
                  <td className="py-2.5 pr-4">O(k)</td>
                  <td className="py-2.5 pr-4">O(h), h ≤ k − 1</td>
                  <td className="py-2.5">Worst-case height k − 1 on Fibonacci weights</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300">Encode / Decode</td>
                  <td className="py-2.5 pr-4">O(N) / O(B bits)</td>
                  <td className="py-2.5 pr-4">O(B) bitstream</td>
                  <td className="py-2.5">Lossless prefix-free tree walk</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE C DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable Production C Implementation
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="huffman_coding_demo.c"
          />
        </section>

        {/* SECTION 6: FAQS / MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            filename="huffman_coding_note.txt"
            title="DSA Topic Note: Huffman Coding Tree Construction & Prefix Code Generation"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
