import React, { useEffect, useRef, useState } from "react";
import CProjectAnswerTemplateEnhanced from "../../../CProjectAnswerTemplateEnhanced";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import projectsData from "./topic6_files/dsa-heaps-priority-queues-projects.json";
import questions from "./topic6_files/topic6_questions";
import noteText from "./topic6_files/topic6_note.txt?raw";
import demoCode from "./topic6_files/ClassroomLabDialogueSukantaSirDemo.c?raw";

const BASE_HEAPS = {
  7: [95, 78, 84, 42, 60, 50, 72],
  15: [95, 78, 84, 42, 60, 50, 72, 18, 30, 55, 25, 40, 35, 68, 64],
  23: [
    98, 86, 90, 74, 80, 70, 82, 48, 62, 58, 66, 52, 64, 75, 68, 22, 34, 40, 50,
    38, 44, 28, 30,
  ],
};

const SCATTERED_ADDRS = [
  "0x7f10a0", "0x7f14e0", "0x7f1c20", "0x7f2190", "0x7f2840", "0x7f3010",
  "0x7f37a0", "0x7f3f00", "0x7f4420", "0x7f4b80", "0x7f5110", "0x7f59c0",
  "0x7f6030", "0x7f68d0", "0x7f7150", "0x7f79a0", "0x7f8200", "0x7f8a40",
  "0x7f91c0", "0x7f99e0", "0x7fa080", "0x7fa8c0", "0x7fb140",
];

export default function Topic6() {
  const [enhancedData, setEnhancedData] = useState(null);
  const [showDialogueLab, setShowDialogueLab] = useState(true);
  const sectionRefs = useRef([]);

  // Interactive L1 Cache & RAM Simulator State
  const [presetSize, setPresetSize] = useState(15);
  const [archBits, setArchBits] = useState(64);
  const [simHeap, setSimHeap] = useState([...BASE_HEAPS[15]]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [siftIdx, setSiftIdx] = useState(null);
  const [cacheHits, setCacheHits] = useState(0);
  const [cacheMisses, setCacheMisses] = useState(0);
  const [lastCacheLine, setLastCacheLine] = useState(0);
  const [simLog, setSimLog] = useState(
    "Click any index in the array or run 'Step Sift-Down (Root → Leaf)' to compare L1 cache lines vs. pointer hops."
  );

  useEffect(() => {
    // 1. Import all .c files from topic6_files/answers/ as raw text
    const modules = import.meta.glob("./topic6_files/answers/*.c", {
      query: "?raw",
      import: "default",
      eager: true,
    });

    // 2. Build lookup map: filename → source code string
    const fileMap = {};
    Object.keys(modules).forEach((path) => {
      const fileName = path.split("/").pop();
      fileMap[fileName] = modules[path];
    });

    // 3. Merge source code into each project object's "answer" property
    const enhancedProjects = projectsData.projects.map((proj) => {
      const filePath = proj.answerFile || "";
      const fileName = filePath.split("/").pop();
      const code = fileMap[fileName];

      if (!code) {
        console.warn(`⚠ Missing C answer file: ${fileName}`);
      }

      return {
        ...proj,
        answer: code || `// Source file "${fileName}" not found in answers folder`,
      };
    });

    setEnhancedData({
      ...projectsData,
      projects: enhancedProjects,
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.06 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [enhancedData, showDialogueLab]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const resetSimulator = (size = presetSize) => {
    setPresetSize(size);
    setSimHeap([...BASE_HEAPS[size]]);
    setActiveIdx(0);
    setSiftIdx(null);
    setCacheHits(0);
    setCacheMisses(0);
    setLastCacheLine(0);
    setSimLog(
      `Loaded ${size}-element Max-Heap (${size * 4} bytes contiguous, ${Math.ceil(
        (size * 4) / 64
      )} L1 cache line(s)).`
    );
  };

  const handleSelectNode = (idx) => {
    const cl = Math.floor(idx / 16);
    const sameLine = cl === lastCacheLine;
    setActiveIdx(idx);
    setLastCacheLine(cl);
    if (sameLine) {
      setCacheHits((h) => h + 1);
    } else {
      setCacheMisses((m) => m + 1);
    }
    const left = 2 * idx + 1;
    const right = 2 * idx + 2;
    const parent = idx > 0 ? Math.floor((idx - 1) / 2) : null;
    setSimLog(
      `Inspecting arr[${idx}]=${simHeap[idx]} in Cache Line #${cl} (${
        sameLine ? "L1 HIT (~1ns)" : "New 64B Line Fetch"
      }) | Parent=${parent !== null ? parent : "None"}, Left=${
        left < simHeap.length ? left : "None"
      }, Right=${right < simHeap.length ? right : "None"}.`
    );
  };

  const handleStepSiftDown = () => {
    const arr = [...simHeap];
    if (siftIdx === null) {
      const displaced = arr[arr.length - 1];
      arr[0] = displaced;
      arr.pop();
      setSimHeap(arr);
      setSiftIdx(0);
      setActiveIdx(0);
      setLastCacheLine(0);
      setCacheHits(1);
      setCacheMisses(0);
      setSimLog(
        `Extract-Max step 0: moved last leaf (${displaced}) to root arr[0] in CL #0. Click 'Step Sift-Down' again to compare children.`
      );
      return;
    }

    const i = siftIdx;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    let largest = i;
    if (left < arr.length && arr[left] > arr[largest]) largest = left;
    if (right < arr.length && arr[right] > arr[largest]) largest = right;

    if (largest === i) {
      setSiftIdx(null);
      setSimLog(
        `Heap invariant restored at arr[${i}]=${arr[i]}! All swaps complete.`
      );
      return;
    }

    const clParent = Math.floor(i / 16);
    const clChild = Math.floor(largest / 16);
    const isHit = clParent === clChild;
    const tmp = arr[i];
    arr[i] = arr[largest];
    arr[largest] = tmp;

    setSimHeap(arr);
    setSiftIdx(largest);
    setActiveIdx(largest);
    setLastCacheLine(clChild);
    if (isHit) {
      setCacheHits((h) => h + 1);
    } else {
      setCacheMisses((m) => m + 1);
    }

    setSimLog(
      `Swapped arr[${i}] (CL #${clParent}) ↔ arr[${largest}] (CL #${clChild}): ${
        isHit
          ? "SAME 64-byte L1 cache line (~1ns hit!)"
          : "Crossed to next cache line (array heap needed 1 line fetch vs. pointer-tree DRAM hop)."
      }`
    );
  };

  if (!enhancedData) {
    return (
      <div className="p-6 text-slate-400 flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading Heaps &amp; Priority Queues Practical Lab Projects...</span>
        </div>
      </div>
    );
  }

  const ptrNodeBytes = archBits === 64 ? 24 : 12;
  const ptrWithParentBytes = archBits === 64 ? 32 : 16;
  const arrayBytes = simHeap.length * 4;
  const ptrTreeBytes = simHeap.length * ptrNodeBytes;
  const cacheLineCount = Math.ceil(arrayBytes / 64);
  const leftChild = 2 * activeIdx + 1;
  const rightChild = 2 * activeIdx + 2;
  const parentIdx = activeIdx > 0 ? Math.floor((activeIdx - 1) / 2) : null;

  // Group array indices into 64-byte L1 cache lines (16 ints per 64B line)
  const cacheLineGroups = [];
  for (let start = 0; start < simHeap.length; start += 16) {
    cacheLineGroups.push({
      lineIndex: Math.floor(start / 16),
      items: simHeap.slice(start, start + 16).map((val, offset) => ({
        val,
        idx: start + offset,
      })),
    });
  }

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

      <div className="bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* ===================================================================== */}
        {/* COLLAPSIBLE CLASSROOM DIALOGUE & L1 CACHE LOCALITY LAB BANNER         */}
        {/* ===================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          <section
            ref={addRef}
            className="reveal-section bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl"
          >
            {/* Header Row with Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-semibold uppercase tracking-wider">
                  <span>⚡</span>
                  <span>DSA Segment 2 · Topic 6 · Barrackpore Systems Lab</span>
                </div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug">
                  Classroom Lab Dialogue: Sukanta Sir on Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 max-w-4xl">
                  Why contiguous heap arrays beat <code className="font-mono text-amber-300">struct Node *left, *right</code> trees on CPU L1 cache lines, struct padding, and teardown cost — before diving into all 25 C Lab Projects below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowDialogueLab((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0"
              >
                {showDialogueLab ? "Hide Classroom Lab ▲" : "Show Classroom Lab ▼"}
              </button>
            </div>

            {showDialogueLab && (
              <div className="mt-6 pt-6 border-t border-slate-800 space-y-8">
                {/* 1. Plain-English Analogy + Teacher's Desk Dialogue */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Analogy */}
                  <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h2 className="text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2">
                      <span>🏢</span>
                      <span>Plain-English Analogy: One Corridor vs. Scattered Houses</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Imagine delivering urgent parcels down a 4-floor apartment block. In an{" "}
                      <strong className="text-cyan-300">Array-Backed Heap</strong>, every resident lives in numbered flats side-by-side along one corridor (indices{" "}
                      <code className="font-mono text-cyan-300">0..N-1</code>). Opening one corridor door hands the CPU a{" "}
                      <strong className="text-emerald-300">64-byte L1 cache line</strong> containing{" "}
                      <strong className="text-white">16 consecutive integers at once</strong>!
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      In a <strong className="text-rose-300">Pointer-Linked Binary Tree</strong>, each node is a separate house rented via{" "}
                      <code className="font-mono text-rose-300">malloc()</code> on a different street. Each house wastes 16–24 bytes on street addresses (<code className="font-mono">left*</code>, <code className="font-mono">right*</code>) and alignment padding, and every parent-to-child hop risks a ~100 ns DRAM stall.
                    </p>
                    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-slate-300 space-y-1">
                      <div className="text-cyan-400">// 0-Based Implicit Array Math (0 pointers!)</div>
                      <div>Left(i)   = 2 * i + 1</div>
                      <div>Right(i)  = 2 * i + 2</div>
                      <div>Parent(i) = (i - 1) / 2   // when i &gt; 0</div>
                    </div>
                  </div>

                  {/* Classroom Dialogue */}
                  <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h2 className="text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2">
                      <span>💬</span>
                      <span>Teacher&apos;s Desk: Barrackpore Lab Dialogue</span>
                    </h2>
                    <div className="space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed">
                      <p>
                        <strong className="text-emerald-400">Swadeep:</strong>{" "}
                        <em>
                          &ldquo;Sir, a Binary Heap is a tree conceptually, so why don&apos;t we implement it with{" "}
                          <code className="font-mono text-rose-300">struct Node &#123; int key; Node *left, *right; &#125;</code> like we did for BST and AVL?&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                        <em>
                          &ldquo;Because a heap is always a <strong>Complete Binary Tree</strong> with zero empty holes in level order! On a 64-bit machine, a pointer node costs <strong>24 bytes</strong> (4B key + 4B struct padding + two 8B pointers) plus allocator metadata—<strong>6&times; the RAM</strong> of a 4-byte <code className="font-mono">int</code> array!&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-sky-400">Tuhina:</strong>{" "}
                        <em>
                          &ldquo;And since one L1 cache line is 64 bytes, indices <code className="font-mono text-cyan-300">0..15</code>—that&apos;s the entire top 4 levels (root, children, grandchildren, great-grandchildren)—arrive in a single ~1 ns L1 fetch!&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-amber-300">Abhronila:</strong>{" "}
                        <em>
                          &ldquo;That also explains why 4-ary heaps (Project 23) and Floyd&apos;s <code className="font-mono">O(N)</code> bottom-up build (Project 4) fly on modern CPUs—sibling children sit right next to each other in the same cache line.&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-indigo-300">Debangshu:</strong>{" "}
                        <em>
                          &ldquo;Wait—then when DO we still use pointer-linked heaps?&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                        <em>
                          &ldquo;Great question! Reach for pointer-linked structures when you must <strong>meld/merge</strong> two large heaps in <code className="font-mono">O(log N)</code> or <code className="font-mono">O(1)</code> (Binomial &amp; Fibonacci Heaps, Projects 21–22), or for sparse/irregular trees like Huffman coding trees (Project 14) after construction.&rdquo;
                        </em>
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Interactive Topic-Specific Visualizer: L1 Cache Line & RAM Simulator */}
                <div className="bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-cyan-300 flex items-center gap-2">
                        <span>🔬</span>
                        <span>Array-Backed Heap vs. Pointer-Linked Tree: L1 Cache Line &amp; RAM Simulator</span>
                      </h2>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        Inspect 64-byte cache line packing (16 ints/line), struct padding, and live Sift-Down hops
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      {[7, 15, 23].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => resetSimulator(sz)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition cursor-pointer ${
                            presetSize === sz
                              ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                              : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          N = {sz}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setArchBits((b) => (b === 64 ? 32 : 64))}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 border border-amber-500/40 text-amber-300 hover:border-amber-400 transition cursor-pointer"
                      >
                        Target: {archBits}-bit
                      </button>
                    </div>
                  </div>

                  {/* Live Metrics Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                      <div className="text-slate-400 text-[11px]">Array Heap RAM</div>
                      <div className="text-emerald-300 font-bold text-sm mt-0.5">
                        {arrayBytes} B ({cacheLineCount} CL)
                      </div>
                      <div className="text-[10px] text-slate-500">0 B pointer overhead</div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                      <div className="text-slate-400 text-[11px]">Pointer Tree ({archBits}-bit)</div>
                      <div className="text-rose-300 font-bold text-sm mt-0.5">
                        {ptrTreeBytes} B ({(ptrTreeBytes / arrayBytes).toFixed(1)}&times; RAM)
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {ptrNodeBytes}B/node ({ptrWithParentBytes}B w/ parent*)
                      </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                      <div className="text-slate-400 text-[11px]">Sim L1 Line Hits</div>
                      <div className="text-cyan-300 font-bold text-sm mt-0.5">
                        {cacheHits} Hit(s)
                      </div>
                      <div className="text-[10px] text-slate-500">~1 ns access inside 64B line</div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                      <div className="text-slate-400 text-[11px]">Line Transitions</div>
                      <div className="text-amber-300 font-bold text-sm mt-0.5">
                        {cacheMisses} Fetch(es)
                      </div>
                      <div className="text-[10px] text-slate-500">Active index: [{activeIdx}]</div>
                    </div>
                  </div>

                  {/* Side-by-Side Comparison Panels */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Contiguous Cache-Line Array View */}
                    <div className="lg:col-span-7 space-y-3">
                      <div className="text-xs font-semibold text-emerald-300 uppercase tracking-wider flex items-center justify-between">
                        <span>Array-Backed Heap (64-Byte L1 Cache Line Strips)</span>
                        <span className="font-mono text-[11px] text-slate-400">16 ints / line</span>
                      </div>

                      <div className="space-y-3">
                        {cacheLineGroups.map((group) => (
                          <div
                            key={group.lineIndex}
                            className="bg-slate-900/90 border border-emerald-500/25 rounded-xl p-3 space-y-2"
                          >
                            <div className="flex items-center justify-between text-[11px] font-mono">
                              <span className="text-emerald-300 font-semibold">
                                L1 Cache Line #{group.lineIndex} (64B block: indices {group.lineIndex * 16}..
                                {group.lineIndex * 16 + group.items.length - 1})
                              </span>
                              <span className="text-slate-500">
                                0x{(0x1000 + group.lineIndex * 64).toString(16)}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map(({ val, idx }) => {
                                const isActive = idx === activeIdx;
                                const isParent = idx === parentIdx;
                                const isLeft = idx === leftChild;
                                const isRight = idx === rightChild;

                                let boxStyle =
                                  "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600";
                                let roleTag = "";
                                if (isActive) {
                                  boxStyle =
                                    "bg-cyan-950 border-cyan-400 text-cyan-200 ring-2 ring-cyan-500/40";
                                  roleTag = "CURR";
                                } else if (isParent) {
                                  boxStyle =
                                    "bg-amber-950/60 border-amber-400/80 text-amber-200";
                                  roleTag = "P";
                                } else if (isLeft) {
                                  boxStyle =
                                    "bg-emerald-950/60 border-emerald-400/80 text-emerald-200";
                                  roleTag = "L";
                                } else if (isRight) {
                                  boxStyle =
                                    "bg-sky-950/60 border-sky-400/80 text-sky-200";
                                  roleTag = "R";
                                }

                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleSelectNode(idx)}
                                    className={`flex flex-col items-center justify-center min-w-[48px] px-2 py-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${boxStyle}`}
                                  >
                                    <span className="text-[9px] text-slate-400">
                                      [{idx}]{roleTag ? `·${roleTag}` : ""}
                                    </span>
                                    <span className="font-bold text-sm">{val}</span>
                                    <span className="text-[9px] text-slate-500">+{idx * 4}B</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pointer-Linked Node Anatomy View */}
                    <div className="lg:col-span-5 bg-slate-900/90 border border-rose-500/25 rounded-xl p-4 space-y-3">
                      <div className="text-xs font-semibold text-rose-300 uppercase tracking-wider">
                        Pointer-Linked Tree Equivalent (Node [{activeIdx}])
                      </div>

                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1.5">
                          <span>malloc() addr: {SCATTERED_ADDRS[activeIdx] || "0x7ffc00"}</span>
                          <span className="text-rose-300">{ptrNodeBytes}B struct</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div className="bg-slate-900 border border-slate-800 rounded p-2">
                            <div className="text-slate-500">int key (4B)</div>
                            <div className="text-cyan-300 font-bold">{simHeap[activeIdx]}</div>
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded p-2">
                            <div className="text-slate-500">struct padding</div>
                            <div className="text-amber-300 font-bold">
                              {archBits === 64 ? "4B wasted" : "0B"}
                            </div>
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded p-2">
                            <div className="text-slate-500">
                              *left ({archBits === 64 ? "8B" : "4B"})
                            </div>
                            <div className="text-emerald-300 truncate">
                              {leftChild < simHeap.length
                                ? `${SCATTERED_ADDRS[leftChild] || "0x7ffd10"} (${simHeap[leftChild]})`
                                : "NULL"}
                            </div>
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded p-2">
                            <div className="text-slate-500">
                              *right ({archBits === 64 ? "8B" : "4B"})
                            </div>
                            <div className="text-sky-300 truncate">
                              {rightChild < simHeap.length
                                ? `${SCATTERED_ADDRS[rightChild] || "0x7ffe80"} (${simHeap[rightChild]})`
                                : "NULL"}
                            </div>
                          </div>
                        </div>
                        <div className="text-[11px] text-rose-300/90 pt-1">
                          Each <code className="font-mono">curr-&gt;left</code> / <code className="font-mono">curr-&gt;right</code> jumps to a non-contiguous heap page (+ malloc header overhead).
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleStepSiftDown}
                          className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                        >
                          {siftIdx === null
                            ? "▶ Extract-Max & Sift-Down"
                            : "⏭ Step Sift-Down"}
                        </button>
                        <button
                          type="button"
                          onClick={() => resetSimulator(presetSize)}
                          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-slate-700 transition cursor-pointer"
                        >
                          ↺ Reset Heap
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Status Log */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 font-mono text-xs text-cyan-300">
                    {simLog}
                  </div>
                </div>

                {/* 3. Mechanics Cards (4 Cards) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-cyan-300">
                      1. Zero Pointer RAM &amp; Alignment Savings
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      On 64-bit systems, <code className="font-mono text-amber-300">struct Node &#123; int key; Node *left, *right; &#125;</code> needs 24 bytes (including 4B alignment padding) plus 8–16B allocator metadata per <code className="font-mono">malloc</code>. An <code className="font-mono">int</code> array spends just 4 bytes per element and frees in a single <code className="font-mono">O(1)</code> call.
                    </p>
                  </div>
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-emerald-300">
                      2. 64-Byte L1 Cache Line Dominance
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      One 64-byte L1 cache line fits 16 consecutive 4-byte integers. Fetching root index <code className="font-mono">0</code> automatically pulls indices <code className="font-mono">0..15</code> (all of Levels 0–3!) into L1 cache (~1 ns), eliminating pointer-chasing stalls (~100 ns DRAM).
                    </p>
                  </div>
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-sky-300">
                      3. Floyd&apos;s O(N) Build &amp; D-Ary Heaps (D = 4)
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Floyd&apos;s <code className="font-mono">build_heap()</code> (Project 4) sweeps backward from <code className="font-mono">(N / 2) - 1</code> to <code className="font-mono">0</code> over contiguous RAM, activating hardware stream prefetchers. A 4-ary heap (Project 23) puts all 4 children in one cache line and halves depth to <code className="font-mono">log_4(N)</code>.
                    </p>
                  </div>
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-amber-300">
                      4. Corner Cases &amp; C Implementation Traps
                    </h3>
                    <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                      <li>Use <code className="font-mono">size_t</code> for indices so <code className="font-mono">2 * i + 1</code> does not cause signed overflow.</li>
                      <li>In Floyd&apos;s loop with <code className="font-mono">size_t</code>, never write <code className="font-mono">i &gt;= 0</code> (infinite loop!); iterate <code className="font-mono">i = n / 2; i &gt; 0; --i</code> on <code className="font-mono">i - 1</code>.</li>
                      <li>Guard <code className="font-mono">left &lt; size</code> and <code className="font-mono">right &lt; size</code> independently; use a temp pointer on <code className="font-mono">realloc</code>.</li>
                    </ul>
                  </div>
                </div>

                {/* 4. Complexity & Memory Footprint Summary Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-900 text-cyan-300 border-b border-slate-800">
                      <tr>
                        <th className="px-4 py-2.5">Heap Architecture</th>
                        <th className="px-4 py-2.5">Peek</th>
                        <th className="px-4 py-2.5">Insert / Extract</th>
                        <th className="px-4 py-2.5">Meld (Merge)</th>
                        <th className="px-4 py-2.5">64-bit RAM / Node</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-300">
                      <tr>
                        <td className="px-4 py-2 text-emerald-300 font-semibold">Binary Array Heap (Projects 1–20)</td>
                        <td className="px-4 py-2">O(1)</td>
                        <td className="px-4 py-2">O(log N)</td>
                        <td className="px-4 py-2">O(N)</td>
                        <td className="px-4 py-2 text-emerald-300">4 B (0 ptrs, 16/CL)</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 text-cyan-300 font-semibold">4-Ary / Cache-Oblivious Heap (Proj 23, 25)</td>
                        <td className="px-4 py-2">O(1)</td>
                        <td className="px-4 py-2">O(log_4 N) / O(4 log_4 N)</td>
                        <td className="px-4 py-2">O(N)</td>
                        <td className="px-4 py-2 text-cyan-300">4 B (cache-aligned)</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 text-rose-300">Pointer-Linked Binary Tree Heap</td>
                        <td className="px-4 py-2">O(1)</td>
                        <td className="px-4 py-2">O(log N)</td>
                        <td className="px-4 py-2">O(N)</td>
                        <td className="px-4 py-2 text-rose-300">24–32 B + malloc hdr</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 text-amber-300">Binomial / Fibonacci Heap (Proj 21–22)</td>
                        <td className="px-4 py-2">O(log N) / O(1)</td>
                        <td className="px-4 py-2">O(log N) / O(1) am.</td>
                        <td className="px-4 py-2 text-emerald-300">O(log N) / O(1)</td>
                        <td className="px-4 py-2 text-amber-300">32–56 B + malloc hdr</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* ===================================================================== */}
        {/* PRESERVED 25 HEAPS & PRIORITY QUEUES LAB PROJECTS TEMPLATE            */}
        {/* ===================================================================== */}
        <CProjectAnswerTemplateEnhanced data={enhancedData} />

        {/* ===================================================================== */}
        {/* C BENCHMARK CODE, 25 MCQs, PRINTABLE NOTE & MENTOR CARD               */}
        {/* ===================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10">
          <section ref={addRef} className="reveal-section space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <span>🛠️</span>
              <span>Barrackpore Lab C Benchmark: Array Heap vs. Pointer Tree Footprint</span>
            </h2>
            <EditableCCodeBlock
              code={demoCode}
              initialCode={demoCode}
              title="ClassroomLabDialogueSukantaSirDemo.c"
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <FAQTemplate
              title="Topic 6 Mastery Check: Array Heaps vs. Pointer Trees (25 MCQs)"
              subtitle="Verify your grasp of L1 cache lines, struct padding, implicit indexing, Floyd's build_heap, and the 25 Heap Lab Projects"
              questions={questions}
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <PlainTextPrint
              content={noteText}
              title="DSA Topic 6 Note: Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <Teacher
              topicName="Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"
              mentorAdvice="Before allocating left and right pointers for a tree, check if the structure is complete. A contiguous heap array eliminates pointer RAM, packs Levels 0 to 3 into one 64-byte L1 cache line, and frees in a single O(1) call."
            />
          </section>
        </div>
      </div>
    </>
  );
}
