import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/monotonic_stack_demo.c?raw";

const DEFAULT_ARRAY = [4, 5, 2, 10, 8];

const PRESETS = [
  { label: "Classic [4, 5, 2, 10, 8]", values: [4, 5, 2, 10, 8] },
  { label: "Delayed Pop [13, 7, 6, 12]", values: [13, 7, 6, 12] },
  { label: "Duplicates [5, 5, 10, 10]", values: [5, 5, 10, 10] },
  { label: "Decreasing [9, 7, 5, 3, 1]", values: [9, 7, 5, 3, 1] },
  { label: "Increasing [1, 2, 3, 4, 5]", values: [1, 2, 3, 4, 5] },
];

function createInitialSimState(arr) {
  return {
    arr: [...arr],
    i: 0,
    phase: arr.length === 0 ? "done" : "main",
    stack: [],
    nge: arr.map(() => null),
    pushes: 0,
    pops: 0,
    lastAction: {
      type: "init",
      poppedIdx: null,
      pushedIdx: null,
      compareIdx: null,
      ngeVal: null,
      activeLine: "none",
    },
    message:
      arr.length === 0
        ? "Empty array: nothing to process."
        : `Ready to scan [${arr.join(", ")}] left-to-right. Click "Next Step" to inspect index 0 (value ${arr[0]}).`,
  };
}

function computeNextSimState(prev) {
  if (prev.phase === "done") return prev;

  const { arr, i, stack, nge, pushes, pops } = prev;

  if (prev.phase === "main" && i < arr.length) {
    const topIdx = stack.length > 0 ? stack[stack.length - 1] : null;

    if (topIdx !== null && arr[topIdx] < arr[i]) {
      const nextStack = stack.slice(0, -1);
      const nextNge = [...nge];
      nextNge[topIdx] = arr[i];
      return {
        ...prev,
        stack: nextStack,
        nge: nextNge,
        pops: pops + 1,
        lastAction: {
          type: "pop",
          poppedIdx: topIdx,
          pushedIdx: null,
          compareIdx: i,
          ngeVal: arr[i],
          activeLine: "while_pop",
        },
        message: `Popped index ${topIdx} (value ${arr[topIdx]}) because ${arr[topIdx]} < ${arr[i]}. Filled nge[${topIdx}] = ${arr[i]}!`,
      };
    }

    const nextStack = [...stack, i];
    const nextI = i + 1;
    const nextPhase = nextI >= arr.length ? "cleanup" : "main";
    const reason =
      topIdx === null
        ? "Stack was empty"
        : `Invariant holds (${arr[topIdx]} >= ${arr[i]})`;

    return {
      ...prev,
      i: nextI,
      phase: nextPhase,
      stack: nextStack,
      pushes: pushes + 1,
      lastAction: {
        type: "push",
        poppedIdx: null,
        pushedIdx: i,
        compareIdx: topIdx,
        ngeVal: null,
        activeLine: "push",
      },
      message: `${reason} → Pushed index ${i} (value ${arr[i]}) onto stack.${
        nextPhase === "cleanup"
          ? " Array scan finished! Next steps will assign -1 to any leftovers on the stack."
          : ""
      }`,
    };
  }

  if (prev.phase === "cleanup" || i >= arr.length) {
    if (stack.length > 0) {
      const topIdx = stack[stack.length - 1];
      const nextStack = stack.slice(0, -1);
      const nextNge = [...nge];
      nextNge[topIdx] = -1;
      const finished = nextStack.length === 0;

      return {
        ...prev,
        phase: finished ? "done" : "cleanup",
        stack: nextStack,
        nge: nextNge,
        pops: pops + 1,
        lastAction: {
          type: "cleanup_pop",
          poppedIdx: topIdx,
          pushedIdx: null,
          compareIdx: null,
          ngeVal: -1,
          activeLine: "cleanup",
        },
        message: finished
          ? `Cleanup: popped final index ${topIdx} (value ${arr[topIdx]}) → nge[${topIdx}] = -1. Done in ${
              pushes + pops + 1
            } total stack ops!`
          : `Cleanup: index ${topIdx} (value ${arr[topIdx]}) has no greater element to its right → nge[${topIdx}] = -1.`,
      };
    }
  }

  return {
    ...prev,
    phase: "done",
    lastAction: {
      type: "done",
      poppedIdx: null,
      pushedIdx: null,
      compareIdx: null,
      ngeVal: null,
      activeLine: "none",
    },
    message: `Complete! Final NGE = [${nge.join(", ")}] using ${pushes} pushes and ${pops} pops.`,
  };
}

export default function Topic4() {
  const sectionRefs = useRef([]);

  // Stepper + Snapshot History for Deterministic Step Back / Auto-Play
  const [history, setHistory] = useState(() => [createInitialSimState(DEFAULT_ARRAY)]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [customInput, setCustomInput] = useState("4, 5, 2, 10, 8");
  const [inputError, setInputError] = useState("");

  const sim = history[history.length - 1];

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
    if (sim.phase === "done") {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setHistory((prev) => {
        const current = prev[prev.length - 1];
        if (current.phase === "done") return prev;
        return [...prev, computeNextSimState(current)];
      });
    }, 850);
    return () => clearTimeout(timer);
  }, [isPlaying, sim]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const handleNextStep = () => {
    if (sim.phase === "done") return;
    setIsPlaying(false);
    setHistory((prev) => [...prev, computeNextSimState(prev[prev.length - 1])]);
  };

  const handleStepBack = () => {
    if (history.length <= 1) return;
    setIsPlaying(false);
    setHistory((prev) => prev.slice(0, -1));
  };

  const handleRunToEnd = () => {
    setIsPlaying(false);
    setHistory((prev) => {
      const nextHist = [...prev];
      let cur = nextHist[nextHist.length - 1];
      let guard = 0;
      while (cur.phase !== "done" && guard < 100) {
        cur = computeNextSimState(cur);
        nextHist.push(cur);
        guard += 1;
      }
      return nextHist;
    });
  };

  const handleReset = () => {
    setIsPlaying(false);
    setHistory([createInitialSimState(sim.arr)]);
  };

  const handleLoadPreset = (values) => {
    setIsPlaying(false);
    setInputError("");
    setCustomInput(values.join(", "));
    setHistory([createInitialSimState(values)]);
  };

  const handleApplyCustomArray = () => {
    const tokens = customInput
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (tokens.length === 0 || tokens.length > 10) {
      setInputError("Please enter between 1 and 10 integers separated by commas or spaces.");
      return;
    }

    const parsed = tokens.map((t) => Number(t));
    if (parsed.some((num) => !Number.isInteger(num) || num < -999 || num > 999)) {
      setInputError("Use integers between -999 and 999.");
      return;
    }

    setIsPlaying(false);
    setInputError("");
    setHistory([createInitialSimState(parsed)]);
  };

  // Preview of what the very next step will compare
  const stackTopIdx = sim.stack.length > 0 ? sim.stack[sim.stack.length - 1] : null;
  const totalOps = sim.pushes + sim.pops;
  const maxOps = sim.arr.length * 2;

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
            <span>DSA Module 001_003 · Topic 4</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Monotonic Stack Pattern: Finding Next Greater Element in O(n) Time
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover how keeping a simple decreasing height order inside a stack eliminates nested O(n²) scans and solves Next Greater Element in a single linear pass.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course: DSA-C-101</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: TEACHER'S DESK & PLAIN-ENGLISH ANALOGY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🏙️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Rooftop Skyline Waiting Line
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Who Waits on the Stack?</div>
                <p className="leading-relaxed">
                  Imagine buildings standing left-to-right, each looking right for the <strong>first taller building</strong>. Anyone who still has not spotted a taller neighbor waits in our <strong>Waiting Stack</strong>.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Why It Stays Decreasing</div>
                <p className="leading-relaxed">
                  When a tall building arrives, every shorter building at the top of the stack finally sees its match, records its NGE, and <strong>leaves immediately</strong>. What remains is always tall-to-short (bottom → top).
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. One Ticket In, One Ticket Out</div>
                <p className="leading-relaxed">
                  Every index enters the stack <strong>once</strong> and pops at most <strong>once</strong>. Even if one giant element pops 50 waiting items together, those 50 items can never be popped again → <strong>O(N) total time</strong>!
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
                  <em>"Sir, I see a <code className="text-amber-300 font-mono">while</code> loop inside a <code className="text-cyan-300 font-mono">for</code> loop! Doesn't a nested loop always mean O(n²)?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Great catch to question that, Swadeep! Count total tickets instead of loop nesting: each array index gets exactly <strong>1 push ticket</strong> and at most <strong>1 pop ticket</strong>. Across all n iterations, the <code className="font-mono">while</code> loop cannot execute more than n pops in total, so total work is at most 2n = O(n)!"</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Tuhina:</strong>{" "}
                  <em>"And why did we push <strong>indices</strong> like <code className="text-sky-300 font-mono">0, 1, 2</code> onto the stack instead of the numbers <code className="text-sky-300 font-mono">4, 5, 2</code>?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Because when <code className="font-mono">10</code> pops <code className="font-mono">2</code> and <code className="font-mono">5</code>, we must know <strong>where</strong> to write <code className="font-mono">nge[idx] = 10</code>! Storing indices also keeps duplicate values like <code className="font-mono">[5, 5, 10]</code> completely separate."</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Abhronila:</strong>{" "}
                  <em>"Wait—if the input has duplicates like <code className="font-mono">[5, 5, 10]</code>, should the pop test be strict <code className="text-amber-300 font-mono">&lt;</code> or <code className="text-rose-300 font-mono">&lt;=</code>?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Strict <code className="text-emerald-300 font-mono">arr[stack[top]] &lt; arr[i]</code>! An equal value is not greater, so the first <code className="font-mono">5</code> must stay on the stack until <code className="font-mono">10</code> arrives."</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Debangshu:</strong>{" "}
                  <em>"And whatever indices are still left on the stack after the <code className="font-mono">for</code> loop ends never saw anyone taller—so we pop them and assign <code className="text-amber-300 font-mono">-1</code>!"</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE MONOTONIC DECREASING STACK STEPPER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Monotonic Decreasing Stack Stepper (Next Greater Element)
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Step through each index on <code className="text-amber-300 font-mono">[4, 5, 2, 10, 8]</code> (or your own array) and watch smaller elements pop to receive their NGE in O(n) total operations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  Pushes: <strong className="text-white">{sim.pushes}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-400">
                  Pops: <strong className="text-white">{sim.pops}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-emerald-500/40 text-emerald-300">
                  Total Ops: <strong className="text-white">{totalOps}</strong> / {maxOps} (2n)
                </span>
              </div>
            </div>

            {/* Preset & Custom Input Controls */}
            <div className="flex flex-col gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 mr-1">Presets:</span>
                {PRESETS.map((preset) => {
                  const isActive =
                    preset.values.length === sim.arr.length &&
                    preset.values.every((v, idx) => v === sim.arr[idx]);
                  return (
                    <button
                      key={preset.label}
                      onClick={() => handleLoadPreset(preset.values)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition ${
                        isActive
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                          : "bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="text-xs font-mono text-slate-400" htmlFor="custom-arr-input">
                  Custom Array:
                </label>
                <input
                  id="custom-arr-input"
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="e.g. 4, 5, 2, 10, 8"
                  className="flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={handleApplyCustomArray}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-slate-200 transition"
                >
                  Load Array
                </button>
              </div>
              {inputError && <p className="text-xs font-mono text-rose-400">{inputError}</p>}
            </div>

            {/* Main Visualization Grid: Left = Arrays & Invariant Check, Right = Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Array + Output NGE Panel */}
              <div className="lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-5 overflow-x-auto">
                <div className="space-y-4 min-w-[360px]">
                  {/* Input Array Row */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Input Array <code className="text-cyan-300">arr[]</code>
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {sim.phase === "main"
                          ? `Scanning i = ${sim.i} (val = ${sim.arr[sim.i]})`
                          : sim.phase === "cleanup"
                          ? "Cleanup Phase (popping leftovers)"
                          : "Scan Complete"}
                      </span>
                    </div>

                    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${sim.arr.length}, minmax(56px, 1fr))` }}>
                      {sim.arr.map((val, idx) => {
                        const isCurr = sim.phase === "main" && idx === sim.i;
                        const isStackTop = idx === stackTopIdx;
                        const isOnStack = sim.stack.includes(idx);
                        const wasJustPopped = sim.lastAction.poppedIdx === idx;
                        const wasJustPushed = sim.lastAction.pushedIdx === idx;

                        return (
                          <div key={idx} className="flex flex-col items-center gap-1.5">
                            {/* Top Marker */}
                            <div className="h-5 flex items-center justify-center">
                              {isCurr ? (
                                <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold">
                                  i={idx}
                                </span>
                              ) : isStackTop ? (
                                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold">
                                  TOP
                                </span>
                              ) : wasJustPopped ? (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold">
                                  POP
                                </span>
                              ) : null}
                            </div>

                            {/* Cell */}
                            <div
                              className={`w-full rounded-xl border py-2.5 text-center transition-all duration-300 ${
                                isCurr
                                  ? "border-cyan-400 bg-cyan-950/60 shadow-lg shadow-cyan-950/80 scale-105"
                                  : wasJustPopped
                                  ? "border-emerald-400 bg-emerald-950/40"
                                  : wasJustPushed
                                  ? "border-sky-400 bg-sky-950/40"
                                  : isOnStack
                                  ? "border-amber-500/60 bg-amber-950/20"
                                  : "border-slate-800 bg-slate-900/70 opacity-75"
                              }`}
                            >
                              <div className="text-[10px] font-mono text-slate-400">idx {idx}</div>
                              <div className="text-lg font-extrabold text-white">{val}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Next Comparison / Invariant Check Banner */}
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 text-xs font-mono">
                    {sim.phase === "main" && sim.i < sim.arr.length ? (
                      stackTopIdx !== null ? (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-slate-300">
                            Next Check:{" "}
                            <span className="text-amber-300">arr[top={stackTopIdx}] ({sim.arr[stackTopIdx]})</span>{" "}
                            &lt;{" "}
                            <span className="text-cyan-300">arr[i={sim.i}] ({sim.arr[sim.i]})</span> ?
                          </span>
                          {sim.arr[stackTopIdx] < sim.arr[sim.i] ? (
                            <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold">
                              YES → Will POP {stackTopIdx} &amp; set NGE[{stackTopIdx}] = {sim.arr[sim.i]}
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold">
                              NO ({sim.arr[stackTopIdx]} &gt;= {sim.arr[sim.i]}) → Invariant holds, will PUSH {sim.i}
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-slate-300">Next Check: Stack is currently empty.</span>
                          <span className="px-2.5 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold">
                            Will PUSH index {sim.i} (value {sim.arr[sim.i]})
                          </span>
                        </div>
                      )
                    ) : sim.phase === "cleanup" ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-slate-300">
                          Cleanup: {sim.stack.length} leftover {sim.stack.length === 1 ? "index" : "indices"} on stack.
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold">
                          Will POP index {stackTopIdx} → NGE[{stackTopIdx}] = -1
                        </span>
                      </div>
                    ) : (
                      <div className="text-emerald-300 font-bold">
                        All {sim.arr.length} Next Greater Elements computed! Stack is empty.
                      </div>
                    )}
                  </div>

                  {/* Output NGE Array Row */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Result Array <code className="text-emerald-300">nge[]</code>
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        ? = waiting on stack · -1 = no greater element to right
                      </span>
                    </div>

                    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${sim.arr.length}, minmax(56px, 1fr))` }}>
                      {sim.nge.map((ans, idx) => {
                        const justFilled = sim.lastAction.poppedIdx === idx;
                        const isResolved = ans !== null;
                        return (
                          <div
                            key={idx}
                            className={`rounded-xl border py-2.5 text-center transition-all duration-300 ${
                              justFilled
                                ? ans === -1
                                  ? "border-amber-400 bg-amber-950/60 scale-105 shadow-md shadow-amber-950/70"
                                  : "border-emerald-400 bg-emerald-950/60 scale-105 shadow-md shadow-emerald-950/70"
                                : isResolved
                                ? ans === -1
                                  ? "border-amber-500/40 bg-slate-900"
                                  : "border-emerald-500/40 bg-emerald-950/20"
                                : "border-dashed border-slate-700 bg-slate-950/60"
                            }`}
                          >
                            <div className="text-[10px] font-mono text-slate-400">nge[{idx}]</div>
                            <div
                              className={`text-base font-extrabold font-mono ${
                                !isResolved
                                  ? "text-slate-600"
                                  : ans === -1
                                  ? "text-amber-300"
                                  : "text-emerald-300"
                              }`}
                            >
                              {isResolved ? ans : "?"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Monotonic Stack Column */}
              <div className="lg:col-span-4 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                      Monotonic Stack
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      size = {sim.stack.length}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-3">
                    Invariant (bottom → top): values strictly non-increasing (<code className="text-amber-300 font-mono">v0 &gt;= v1 &gt;= ...</code>)
                  </p>
                </div>

                {/* Vertical Stack Container */}
                <div className="flex-1 min-h-[190px] bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-end">
                  {sim.stack.length === 0 ? (
                    <div className="my-auto text-center text-xs font-mono text-slate-500 py-8">
                      [ Empty Stack ]
                    </div>
                  ) : (
                    <div className="flex flex-col-reverse gap-2">
                      {sim.stack.map((idx, pos) => {
                        const isTop = pos === sim.stack.length - 1;
                        const isBottom = pos === 0;
                        const isNewlyPushed = sim.lastAction.pushedIdx === idx;
                        return (
                          <div
                            key={`${idx}-${pos}`}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg border font-mono text-xs transition-all duration-300 ${
                              isNewlyPushed
                                ? "border-sky-400 bg-sky-950/60 text-sky-100"
                                : isTop
                                ? "border-amber-400 bg-amber-950/40 text-amber-100"
                                : "border-slate-700 bg-slate-950 text-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400">idx {idx}</span>
                              <span className="text-slate-600">→</span>
                              <span className="text-sm font-bold text-white">val {sim.arr[idx]}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {isTop && (
                                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                  TOP
                                </span>
                              )}
                              {isBottom && !isTop && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
                                  BOTTOM
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Live Stack Invariant Readout */}
                <div className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-[11px] font-mono text-slate-300">
                  Order:{" "}
                  {sim.stack.length === 0
                    ? "empty"
                    : sim.stack.map((idx) => sim.arr[idx]).join(" >= ")}
                </div>
              </div>
            </div>

            {/* Live C Code Trace Strip */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono">
              <div
                className={`p-2.5 rounded-lg border transition ${
                  sim.lastAction.activeLine === "while_pop"
                    ? "bg-emerald-950/50 border-emerald-400 text-emerald-200"
                    : "border-slate-800 text-slate-400"
                }`}
              >
                while (top &gt;= 0 &amp;&amp; arr[stack[top]] &lt; arr[i]) &#123; nge[stack[top--]] = arr[i]; &#125;
              </div>
              <div
                className={`p-2.5 rounded-lg border transition ${
                  sim.lastAction.activeLine === "push"
                    ? "bg-sky-950/50 border-sky-400 text-sky-200"
                    : "border-slate-800 text-slate-400"
                }`}
              >
                stack[++top] = i; // push current index
              </div>
              <div
                className={`p-2.5 rounded-lg border transition ${
                  sim.lastAction.activeLine === "cleanup"
                    ? "bg-amber-950/50 border-amber-400 text-amber-200"
                    : "border-slate-800 text-slate-400"
                }`}
              >
                while (top &gt;= 0) &#123; nge[stack[top--]] = -1; &#125;
              </div>
            </div>

            {/* Stepper Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleNextStep}
                disabled={sim.phase === "done"}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⏭️ Next Step
              </button>
              <button
                onClick={handleStepBack}
                disabled={history.length <= 1}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition"
              >
                ⏮️ Step Back
              </button>
              <button
                onClick={() => {
                  if (sim.phase === "done") {
                    setHistory([createInitialSimState(sim.arr)]);
                    setIsPlaying(true);
                  } else {
                    setIsPlaying((p) => !p);
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                {isPlaying ? "⏸️ Pause" : sim.phase === "done" ? "🔁 Replay" : "▶️ Auto Play"}
              </button>
              <button
                onClick={handleRunToEnd}
                disabled={sim.phase === "done"}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⏩ Finish All
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition"
              >
                Reset
              </button>
            </div>

            {/* Narration Bar */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span>💡</span>
              <span className="leading-relaxed">{sim.message}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS & BEGINNER TRAPS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics &amp; Beginner Traps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Maintaining the Stack Invariant</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Before pushing index <code className="font-mono text-cyan-300">i</code>, pop every index <code className="font-mono text-amber-300">top</code> whose value is strictly smaller than <code className="font-mono text-cyan-300">arr[i]</code>. That way, the stack always stores values in <strong>decreasing (non-increasing) order</strong> from bottom to top.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300">
                arr[stack[0]] &gt;= arr[stack[1]] &gt;= ... &gt;= arr[stack[top]]
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Why Push Indices Instead of Values?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When an element pops, we need to fill <code className="font-mono text-emerald-300">nge[popped_idx] = arr[i]</code>. Storing indices also avoids collisions on duplicates like <code className="font-mono">[5, 5, 10]</code> and lets distance problems compute <code className="font-mono">i - popped_idx</code> directly.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300">
                int idx = stack[top--];<br />
                nge[idx] = arr[i]; // exact slot!
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">3️⃣ Amortized O(n) Time &amp; O(n) Space</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Brute force takes <code className="font-mono text-rose-300">O(n²)</code> because it re-scans valleys repeatedly. With a monotonic stack, each index is pushed <strong>once</strong> and popped at most <strong>once</strong>, capping total stack operations at <code className="font-mono text-emerald-300">2n</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Best-case stack space: <code className="text-slate-200 font-mono">O(1)</code> on strictly increasing input <code className="font-mono">[1, 2, 3, 4]</code></li>
                <li>Worst-case stack space: <code className="text-slate-200 font-mono">O(n)</code> on strictly decreasing input <code className="font-mono">[9, 7, 5, 3]</code></li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Wrong short-circuit order:</strong> Writing <code className="font-mono text-rose-300">arr[stack[top]] &lt; arr[i] &amp;&amp; top &gt;= 0</code> reads <code className="font-mono">stack[-1]</code>! Always check <code className="font-mono text-emerald-300">top &gt;= 0</code> FIRST.
                </li>
                <li>
                  <strong>Using &lt;= instead of &lt;:</strong> Equal elements like <code className="font-mono">[5, 5, 10]</code> are NOT strictly greater, so use <code className="font-mono">&lt;</code>.
                </li>
                <li>
                  <strong>Skipping leftover cleanup:</strong> Elements still on the stack after the loop must be assigned <code className="font-mono text-amber-300">-1</code>.
                </li>
              </ul>
            </div>
          </div>

          {/* Complexity & Variant Quick Reference */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-emerald-400 mb-3">
              📊 Pattern Cheat Sheet: Same Idea, Different Questions
            </h3>
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="py-2 pr-4">Problem</th>
                  <th className="py-2 pr-4">Stack Order (Bottom → Top)</th>
                  <th className="py-2 pr-4">Pop Condition</th>
                  <th className="py-2">Time / Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300 font-bold">Next Greater Element</td>
                  <td className="py-2.5 pr-4">Decreasing (&gt;=)</td>
                  <td className="py-2.5 pr-4">arr[stack[top]] &lt; arr[i]</td>
                  <td className="py-2.5 text-emerald-300">O(n) / O(n)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-sky-300 font-bold">Next Smaller Element</td>
                  <td className="py-2.5 pr-4">Increasing (&lt;=)</td>
                  <td className="py-2.5 pr-4">arr[stack[top]] &gt; arr[i]</td>
                  <td className="py-2.5 text-emerald-300">O(n) / O(n)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-amber-300 font-bold">Daily Temperatures</td>
                  <td className="py-2.5 pr-4">Decreasing (&gt;=)</td>
                  <td className="py-2.5 pr-4">temp[top] &lt; temp[i] → ans = i - top</td>
                  <td className="py-2.5 text-emerald-300">O(n) / O(n)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-purple-300 font-bold">Circular Array NGE</td>
                  <td className="py-2.5 pr-4">Decreasing (&gt;=)</td>
                  <td className="py-2.5 pr-4">Loop 0..2n-1 with i % n (push if i &lt; n)</td>
                  <td className="py-2.5 text-emerald-300">O(n) / O(n)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="monotonic_stack_demo.c" />
        </section>

        {/* SECTION 6: FAQS / PRACTICE MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Monotonic Stack Pattern — Next Greater Element in O(n) Time"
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
