import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/matrix_mapping_cache_demo.c?raw";

const ROWS = 3;
const COLS = 4;

const MATRIX_VALUES = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 100, 110, 120],
];

const TYPE_OPTIONS = [
  { label: "int (4 B)", name: "int", size: 4 },
  { label: "double (8 B)", name: "double", size: 8 },
  { label: "char (1 B)", name: "char", size: 1 },
];

const BASE_OPTIONS = [
  { label: "0x1000 (4096)", value: 0x1000 },
  { label: "0x2000 (8192)", value: 0x2000 },
];

export default function Topic2() {
  const sectionRefs = useRef([]);

  // Interactive 2D-to-1D Mapper State
  const [layoutMode, setLayoutMode] = useState("row"); // "row" | "col"
  const [selectedCell, setSelectedCell] = useState({ r: 1, c: 2 });
  const [elemTypeIdx, setElemTypeIdx] = useState(0); // 0=int(4B), 1=double(8B), 2=char(1B)
  const [baseAddr, setBaseAddr] = useState(0x1000);

  // Interactive L1 Cache-Line Traversal Simulator State
  // Note: Using 4 elements per mini cache line on the 12-element matrix
  // (paralleling 16 ints per 64-byte line on real hardware)
  const MINI_CACHE_LINE_ELEMS = 4;
  const [loopOrder, setLoopOrder] = useState("row_wise"); // "row_wise" | "col_wise"
  const [stepIndex, setStepIndex] = useState(-1); // -1 = idle, 0..11 = current traversal step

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

  const elemType = TYPE_OPTIONS[elemTypeIdx];

  const getFlatIndex = (r, c, mode = layoutMode) =>
    mode === "row" ? r * COLS + c : c * ROWS + r;

  // Build the 12-slot flat RAM representation
  const flatRam = Array.from({ length: ROWS * COLS }, (_, flatIdx) => {
    let r = 0;
    let c = 0;
    if (layoutMode === "row") {
      r = Math.floor(flatIdx / COLS);
      c = flatIdx % COLS;
    } else {
      c = Math.floor(flatIdx / ROWS);
      r = flatIdx % ROWS;
    }
    return {
      flatIdx,
      r,
      c,
      val: MATRIX_VALUES[r][c],
      byteOffset: flatIdx * elemType.size,
      addr: baseAddr + flatIdx * elemType.size,
      cacheLineId: Math.floor(flatIdx / MINI_CACHE_LINE_ELEMS),
    };
  });

  // Build traversal sequence based on loopOrder
  const traversalSequence = [];
  if (loopOrder === "row_wise") {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        traversalSequence.push({ r, c });
      }
    }
  } else {
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        traversalSequence.push({ r, c });
      }
    }
  }

  // Evaluate Cache Hits vs Misses up to stepIndex (or full summary)
  const evaluateTrace = (upto) => {
    const loadedLines = new Set();
    let hits = 0;
    let misses = 0;
    const events = [];
    let prevFlat = null;

    for (let i = 0; i <= upto && i < traversalSequence.length; i++) {
      const { r, c } = traversalSequence[i];
      const flat = getFlatIndex(r, c);
      const lineId = Math.floor(flat / MINI_CACHE_LINE_ELEMS);
      const isHit = loadedLines.has(lineId);
      if (isHit) {
        hits++;
      } else {
        misses++;
        loadedLines.add(lineId);
      }
      const strideElems = prevFlat === null ? 0 : Math.abs(flat - prevFlat);
      events.push({
        step: i,
        r,
        c,
        flat,
        lineId,
        isHit,
        strideBytes: strideElems * elemType.size,
        strideElems,
      });
      prevFlat = flat;
    }
    return { hits, misses, events, loadedLines };
  };

  const traceSummary = evaluateTrace(stepIndex >= 0 ? stepIndex : -1);
  const currentEvent =
    stepIndex >= 0 && traceSummary.events.length > 0
      ? traceSummary.events[traceSummary.events.length - 1]
      : null;

  const activeR = currentEvent ? currentEvent.r : selectedCell.r;
  const activeC = currentEvent ? currentEvent.c : selectedCell.c;
  const activeFlatIdx = getFlatIndex(activeR, activeC);
  const activeOffsetBytes = activeFlatIdx * elemType.size;
  const activeAddr = baseAddr + activeOffsetBytes;
  const activeHex = `0x${activeAddr.toString(16).toUpperCase()}`;
  const baseHex = `0x${baseAddr.toString(16).toUpperCase()}`;

  const handleCellClick = (r, c) => {
    setStepIndex(-1);
    setSelectedCell({ r, c });
  };

  const handleStepTraversal = () => {
    setStepIndex((prev) => {
      if (prev >= traversalSequence.length - 1) return 0;
      return prev + 1;
    });
  };

  const handleRunAllTraversal = () => {
    setStepIndex(traversalSequence.length - 1);
  };

  const handleResetMapper = () => {
    setStepIndex(-1);
    setSelectedCell({ r: 1, c: 2 });
    setLayoutMode("row");
    setLoopOrder("row_wise");
    setElemTypeIdx(0);
    setBaseAddr(0x1000);
  };

  const isMatchedLocality =
    (layoutMode === "row" && loopOrder === "row_wise") ||
    (layoutMode === "col" && loopOrder === "col_wise");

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
        {/* SECTION 1: HEADER */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Module 001_001 · Topic 2</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Multi-Dimensional Arrays: Row-Major vs Column-Major Mapping &amp; L1/L2 Cache Lines
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover how compilers flatten 2D grids onto 1D RAM, master exact byte-address formulas, and see why flipping two nested loops can speed up your C code by 10×.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course: DSA-C-101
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
                📚
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Bookshelf Unpacked onto One Long Table
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. RAM Has No Grids!</div>
                <p className="leading-relaxed">
                  Think of a 3×4 matrix like a bookcase with 3 shelves and 4 books per shelf. Physical RAM, however, is not a bookcase—it is <strong>one long straight corridor</strong> of numbered slots (<code className="text-cyan-300 font-mono">0..11</code>).
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Two Ways to Unpack</div>
                <p className="leading-relaxed">
                  <strong>Row-Major (C/Python)</strong> unpacks Shelf 0 left-to-right, then Shelf 1, then Shelf 2. <strong>Column-Major (Fortran/MATLAB)</strong> takes every 1st book from all shelves, then every 2nd book, and so on.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. The CPU's 64-Byte Tray</div>
                <p className="leading-relaxed">
                  When the CPU fetches 1 book from slow RAM, it carries a <strong>64-byte tray (1 Cache Line = 16 ints)</strong> into ultra-fast L1 Cache! Reading adjacent books is almost free; jumping shelves drops the tray!
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    "Sir, both loops visit every cell of my 2048×2048 matrix—so both are O(N²). Why did <code className="text-sky-300 font-mono">mat[r][c]</code> finish in 4 ms while <code className="text-amber-300 font-mono">mat[c][r]</code> took 45 ms?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Great catch, Swadeep! Big-O counts additions, not trips to RAM. In C's Row-Major RAM, <code className="font-mono">mat[r][c]</code> steps +4 bytes at a time—riding inside the 64-byte L1 cache line. Flipping to <code className="font-mono">mat[c][r]</code> jumps +8,192 bytes every iteration, causing a cache miss on almost every single read!"
                  </em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>
                    "Aha! And that's also why in C function parameters like <code className="text-cyan-300 font-mono">void print(int m[][4])</code>, we can leave the row count empty, but the compiler insists on knowing <code className="text-amber-300 font-mono">4</code>—because Row-Major needs the column width C to compute <code className="font-mono">r * C + c</code>!"
                  </em>
                </p>
                <p>
                  <strong className="text-amber-400">Abhronila &amp; Debangshu:</strong>{" "}
                  <em>
                    "Wait—what if we run Fortran or MATLAB? There it's Column-Major, so <code className="font-mono">c</code> should be the outer loop and <code className="font-mono">r</code> the inner loop! Matching the loop inner index to the memory layout always wins."
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE 2D-TO-1D MEMORY MAPPER & CACHE-LINE LAB */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Toolbar Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🗺️</span> 2D-to-1D Row-Major vs Column-Major Memory Mapper
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click any cell in the 3×4 matrix, toggle layout order, or step through the L1 Cache-Line traversal below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setLayoutMode("row");
                    setStepIndex(-1);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                    layoutMode === "row"
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-500/50"
                  }`}
                >
                  Row-Major (C / Python)
                </button>
                <button
                  onClick={() => {
                    setLayoutMode("col");
                    setStepIndex(-1);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                    layoutMode === "col"
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50"
                  }`}
                >
                  Column-Major (Fortran / MATLAB)
                </button>
              </div>
            </div>

            {/* Secondary Config Bar: Data Type + Base Address */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-slate-400">Element Size (w):</span>
                {TYPE_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.name}
                    onClick={() => setElemTypeIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg font-mono transition border ${
                      elemTypeIdx === idx
                        ? "bg-sky-500/20 border-sky-400 text-sky-300 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-slate-400">Base Addr:</span>
                {BASE_OPTIONS.map((b) => (
                  <button
                    key={b.value}
                    onClick={() => setBaseAddr(b.value)}
                    className={`px-2.5 py-1 rounded-lg font-mono transition border ${
                      baseAddr === b.value
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2D Matrix + Live Formula Breakdown Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Clickable 3x4 Logical Matrix */}
              <div className="lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                    Logical 2D View (R = 3, C = 4)
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Click any cell (r, c)
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <div className="inline-block min-w-full">
                    {/* Column Headers */}
                    <div className="grid grid-cols-5 gap-2 mb-2 text-center font-mono text-[11px] text-slate-400">
                      <div></div>
                      {[0, 1, 2, 3].map((c) => (
                        <div key={c} className={activeC === c ? "text-cyan-300 font-bold" : ""}>
                          Col {c}
                        </div>
                      ))}
                    </div>

                    {/* Matrix Rows */}
                    {MATRIX_VALUES.map((rowArr, r) => (
                      <div key={r} className="grid grid-cols-5 gap-2 mb-2 items-center">
                        <div
                          className={`text-right pr-2 font-mono text-[11px] ${
                            activeR === r ? "text-cyan-300 font-bold" : "text-slate-400"
                          }`}
                        >
                          Row {r}
                        </div>
                        {rowArr.map((val, c) => {
                          const isSelected = activeR === r && activeC === c;
                          const cellFlat = getFlatIndex(r, c);
                          const isSameGroup =
                            layoutMode === "row" ? activeR === r : activeC === c;

                          return (
                            <button
                              key={`${r}-${c}`}
                              onClick={() => handleCellClick(r, c)}
                              className={`relative p-2.5 rounded-xl border text-center transition-all duration-200 ${
                                isSelected
                                  ? layoutMode === "row"
                                    ? "bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105"
                                    : "bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20 scale-105"
                                  : isSameGroup
                                  ? "bg-slate-800/80 border-slate-600 text-slate-200"
                                  : "bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-300"
                              }`}
                            >
                              <div className="text-sm sm:text-base font-bold text-white">{val}</div>
                              <div className="text-[10px] font-mono text-slate-400">
                                ({r},{c}) → #{cellFlat}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-3">
                  Highlighted strip ={" "}
                  <span className={layoutMode === "row" ? "text-cyan-300" : "text-amber-300"}>
                    {layoutMode === "row"
                      ? `Row ${activeR} (contiguous in Row-Major RAM)`
                      : `Column ${activeC} (contiguous in Column-Major RAM)`}
                  </span>
                </div>
              </div>

              {/* Right: Exact Formula & Byte Address Inspector */}
              <div className="lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    Exact Address Formula Breakdown
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-white">
                    mat[{activeR}][{activeC}] = {MATRIX_VALUES[activeR][activeC]}
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-[11px] text-slate-400">
                      1. 1D Flat Index Formula ({layoutMode === "row" ? "Row-Major" : "Column-Major"}):
                    </div>
                    {layoutMode === "row" ? (
                      <div className="text-cyan-300">
                        idx = (r × C) + c = ({activeR} × {COLS}) + {activeC} ={" "}
                        <strong className="text-white text-base">{activeFlatIdx}</strong>
                      </div>
                    ) : (
                      <div className="text-amber-300">
                        idx = (c × R) + r = ({activeC} × {ROWS}) + {activeR} ={" "}
                        <strong className="text-white text-base">{activeFlatIdx}</strong>
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-[11px] text-slate-400">
                      2. Byte Offset from Base ({elemType.name} = {elemType.size}B):
                    </div>
                    <div className="text-sky-300">
                      offset = {activeFlatIdx} × {elemType.size} bytes ={" "}
                      <strong className="text-white text-base">+{activeOffsetBytes} bytes</strong>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-1">
                    <div className="text-[11px] text-emerald-300">
                      3. Physical RAM Address (Base + offset):
                    </div>
                    <div className="text-emerald-200">
                      Addr = {baseHex} + {activeOffsetBytes} ={" "}
                      <strong className="text-white text-base">{activeHex}</strong>{" "}
                      <span className="text-slate-400 text-xs">(dec {activeAddr})</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3">
                  Notice: Row-Major uses <code className="text-cyan-300 font-mono">C={COLS}</code>, while Column-Major uses <code className="text-amber-300 font-mono">R={ROWS}</code>. On the main diagonal of a square matrix, both yield the exact same index!
                </div>
              </div>
            </div>

            {/* 1D Flat Physical RAM Strip Grouped by L1 Cache Lines */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
                    <span>🧱</span> Physical 1D RAM Strip &amp; L1 Cache-Line Blocks
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                    Real x86/ARM hardware fetches 64B (16 ints) per cache line; below, each 4-slot block shows one Cache Line fetch.
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300">
                  Flat RAM[0..11]
                </span>
              </div>

              {/* 3 Cache Line Groups of 4 elements each */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[0, 1, 2].map((lineId) => {
                  const lineSlots = flatRam.filter((s) => s.cacheLineId === lineId);
                  const isLineLoaded =
                    stepIndex >= 0 && traceSummary.loadedLines.has(lineId);
                  const isLineCurrent =
                    currentEvent && currentEvent.lineId === lineId;

                  return (
                    <div
                      key={lineId}
                      className={`rounded-xl border p-3 transition-all ${
                        isLineCurrent
                          ? currentEvent.isHit
                            ? "border-emerald-400 bg-emerald-950/20"
                            : "border-rose-400 bg-rose-950/20"
                          : isLineLoaded
                          ? "border-sky-500/40 bg-slate-900/90"
                          : "border-slate-800 bg-slate-900/40"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2 text-[10px] font-mono">
                        <span className="text-slate-400 font-bold">
                          CACHE LINE #{lineId}
                        </span>
                        {isLineCurrent ? (
                          <span
                            className={`px-1.5 py-0.5 rounded font-bold ${
                              currentEvent.isHit
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-rose-500/20 text-rose-300"
                            }`}
                          >
                            {currentEvent.isHit ? "L1 HIT!" : "L1 MISS → LOAD LINE"}
                          </span>
                        ) : isLineLoaded ? (
                          <span className="text-sky-400">In L1 Cache</span>
                        ) : (
                          <span className="text-slate-500">Cold in RAM</span>
                        )}
                      </div>

                      <div className="grid grid-cols-4 gap-1.5">
                        {lineSlots.map((slot) => {
                          const isActive = slot.flatIdx === activeFlatIdx;
                          return (
                            <button
                              key={slot.flatIdx}
                              onClick={() => handleCellClick(slot.r, slot.c)}
                              className={`p-2 rounded-lg border text-center transition ${
                                isActive
                                  ? layoutMode === "row"
                                    ? "bg-cyan-500/25 border-cyan-400 scale-105"
                                    : "bg-amber-500/25 border-amber-400 scale-105"
                                  : "bg-slate-950 border-slate-800 hover:border-slate-600"
                              }`}
                            >
                              <div className="text-[9px] font-mono text-slate-400">
                                idx {slot.flatIdx}
                              </div>
                              <div className="text-xs font-bold text-white">{slot.val}</div>
                              <div className="text-[9px] font-mono text-cyan-300">
                                ({slot.r},{slot.c})
                              </div>
                              <div className="text-[9px] font-mono text-slate-500">
                                0x{slot.addr.toString(16).toUpperCase()}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* L1 Cache-Line Traversal Controls */}
              <div className="border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Loop Order:</span>
                  <button
                    onClick={() => {
                      setLoopOrder("row_wise");
                      setStepIndex(-1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition ${
                      loopOrder === "row_wise"
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    for r → for c (Row-Wise)
                  </button>
                  <button
                    onClick={() => {
                      setLoopOrder("col_wise");
                      setStepIndex(-1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition ${
                      loopOrder === "col_wise"
                        ? "bg-rose-500/20 border-rose-400 text-rose-300"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    for c → for r (Col-Wise)
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleStepTraversal}
                    className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition"
                  >
                    {stepIndex < 0
                      ? "▶ Step Traversal (1/12)"
                      : stepIndex >= traversalSequence.length - 1
                      ? "↻ Restart Stepper"
                      : `⏭ Step (${stepIndex + 2}/12)`}
                  </button>
                  <button
                    onClick={handleRunAllTraversal}
                    className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs transition"
                  >
                    ⚡ Run Full Scan
                  </button>
                  <button
                    onClick={handleResetMapper}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs transition"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Live Cache Telemetry Bar */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-cyan-300">
                  <span>📡</span>
                  <span>
                    {currentEvent ? (
                      <>
                        Visited <strong className="text-white">({currentEvent.r},{currentEvent.c})</strong> → RAM idx{" "}
                        <strong className="text-white">{currentEvent.flat}</strong> | Jump Stride:{" "}
                        <strong
                          className={
                            currentEvent.strideElems <= 1 ? "text-emerald-300" : "text-amber-300"
                          }
                        >
                          {currentEvent.step === 0
                            ? "Start"
                            : `${currentEvent.strideElems} elem (${currentEvent.strideBytes}B)`}
                        </strong>{" "}
                        |{" "}
                        <strong className={currentEvent.isHit ? "text-emerald-400" : "text-rose-400"}>
                          {currentEvent.isHit ? "L1 HIT" : "L1 MISS"}
                        </strong>
                      </>
                    ) : (
                      <>
                        Layout:{" "}
                        <strong className="text-white">
                          {layoutMode === "row" ? "Row-Major" : "Column-Major"}
                        </strong>{" "}
                        + Loop:{" "}
                        <strong className="text-white">
                          {loopOrder === "row_wise" ? "Row-Wise" : "Col-Wise"}
                        </strong>{" "}
                        →{" "}
                        <strong className={isMatchedLocality ? "text-emerald-400" : "text-rose-400"}>
                          {isMatchedLocality
                            ? "Sequential Stride (+1 elem) — High Spatial Locality!"
                            : "Strided Jump — Skips Across Cache Lines!"}
                        </strong>
                      </>
                    )}
                  </span>
                </div>

                {stepIndex >= 0 && (
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">
                      Hits: <strong>{traceSummary.hits}</strong>
                    </span>
                    <span className="text-rose-400">
                      Misses: <strong>{traceSummary.misses}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS, TRAPS & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Mapping Formulas, Cache Mechanics &amp; Beginner Traps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ 0-Based vs General Lower-Bound Formulas</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                For a matrix of <strong>R rows</strong> and <strong>C columns</strong> with element size <code className="font-mono text-sky-300">w</code> bytes:
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-1.5">
                <div>Row-Major (0-idx): Base + ((r * C) + c) * w</div>
                <div>Col-Major (0-idx): Base + ((c * R) + r) * w</div>
                <div className="text-slate-400 pt-1 border-t border-slate-800">
                  General [Lr..Ur][Lc..Uc]: replace r → (r - Lr), c → (c - Lc)
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Why L1 Cache Loves Sequential Stride</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                One L1 cache line is <strong>64 bytes</strong> (= 16 <code className="font-mono">int</code>s or 8 <code className="font-mono">double</code>s). Reading <code className="font-mono text-emerald-300">mat[r][0]</code> brings <code className="font-mono">mat[r][0..15]</code> into L1 at once!
              </p>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li><strong>Row-wise in C:</strong> 1 miss + 15 L1 hits (6.25% miss rate).</li>
                <li><strong>Col-wise in C (N=2048):</strong> +8,192B jump per step → ~100% miss rate!</li>
                <li><strong>Power-of-2 widths (1024, 2048):</strong> Cause cache-set conflict thrashing.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">3️⃣ Flat 1D Heap vs Pointer-to-Pointer (int **)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Allocating <code className="font-mono text-emerald-300">int *m = malloc(R * C * sizeof(int))</code> keeps the entire matrix in <strong>one contiguous heap block</strong> (1 dereference, 1 <code className="font-mono">free()</code>), unlike <code className="font-mono text-amber-300">int **rows</code> where each row lives at a random heap address.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Multiplying by R instead of C:</strong> Row-Major always multiplies row index <code className="font-mono text-rose-300">r</code> by <strong>column width C</strong>, never R!
                </li>
                <li>
                  <strong>Writing <code className="font-mono">void fn(int m[][])</code>:</strong> Fails to compile because C needs <code className="font-mono">C</code> to compute row strides.
                </li>
                <li>
                  <strong>Matrix Multiply <code className="font-mono">i-j-k</code> trap:</strong> Reorder to <code className="font-mono">i-k-j</code> or use <strong>Cache Blocking (Tiling)</strong> so inner loops stream linearly.
                </li>
              </ul>
            </div>
          </div>

          {/* Complexity & Cache Behavior Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-base font-bold text-cyan-300 mb-3">
              Complexity &amp; Cache-Line Performance Summary (N × N int Matrix)
            </h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Operation / Pattern</th>
                  <th className="py-2 pr-4">Big-O Time</th>
                  <th className="py-2 pr-4">Byte Stride</th>
                  <th className="py-2">L1 Cache Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300">Direct Lookup mat[r][c]</td>
                  <td className="py-2.5 pr-4 text-emerald-400">O(1)</td>
                  <td className="py-2.5 pr-4">—</td>
                  <td className="py-2.5">Single Base + offset calculation</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-emerald-300">Row-Wise Scan (in C)</td>
                  <td className="py-2.5 pr-4">O(N²)</td>
                  <td className="py-2.5 pr-4">+4 bytes</td>
                  <td className="py-2.5 text-emerald-400">15/16 hits (~6.25% miss rate, hardware prefetcher active)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-rose-300">Col-Wise Scan (in C)</td>
                  <td className="py-2.5 pr-4">O(N²)</td>
                  <td className="py-2.5 pr-4">+4N bytes</td>
                  <td className="py-2.5 text-rose-400">~100% miss rate (5×–20× slower in wall-clock time)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-sky-300">Tiled / Blocked Transpose</td>
                  <td className="py-2.5 pr-4">O(N²)</td>
                  <td className="py-2.5 pr-4">B×B tile</td>
                  <td className="py-2.5 text-sky-300">Fits inside L1 cache (32×32 ints = 4 KB)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE C DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Mapping &amp; Cache-Line Benchmark
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="matrix_mapping_cache_demo.c"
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
            title="DSA Topic Note: Multi-Dimensional Arrays — Row-Major vs Column-Major Mapping & L1/L2 Cache Lines"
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
