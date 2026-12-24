import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Calculator,
  Sparkles,
  Play,
  RotateCcw,
  Layers,
  GitBranch,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  BookOpen,
  HardDrive,
} from "lucide-react";
import {
  CODE_PRESETS,
  analyzeAnyCode,
  solveRecurrenceExpr,
  evaluateScalingAtN,
} from "./complexity-calculator/codeComplexityEngine";

const RECURRENCE_PRESETS = [
  { label: "Merge Sort", expr: "T(n) = 2*T(n/2) + n" },
  { label: "Binary Search", expr: "T(n) = T(n/2) + 1" },
  { label: "Factorial / Linear", expr: "T(n) = T(n-1) + 1" },
  { label: "Selection / Unroll", expr: "T(n) = T(n-1) + n" },
  { label: "Tower of Hanoi", expr: "T(n) = 2*T(n-1) + 1" },
  { label: "Naive Fibonacci", expr: "T(n) = T(n-1) + T(n-2) + 1" },
];

function formatOpsCount(val) {
  if (!Number.isFinite(val)) return "∞ (> 10⁹)";
  if (val >= 1e9) return `${(val / 1e9).toFixed(2)}B`;
  if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M`;
  if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
  return String(val);
}

function verdictAt100K(dominant) {
  const ops = evaluateScalingAtN(dominant, 100000);
  if (!Number.isFinite(ops) || ops > 1e8) {
    return {
      text: "TLE Risk (>1s at N=100k)",
      cls: "bg-rose-500/20 text-rose-300 border-rose-500/40",
    };
  }
  if (ops > 1e7) {
    return {
      text: "Tight (~0.1–1s at N=100k)",
      cls: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    };
  }
  return {
    text: "Ultra Fast (<50ms at N=100k)",
    cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  };
}

export default function TimeComplexityCalculator() {
  const [activeTab, setActiveTab] = useState("code"); // 'code' | 'recurrence'
  const [selectedPresetId, setSelectedPresetId] = useState("triangle-loop");
  const [codeInput, setCodeInput] = useState(
    () => CODE_PRESETS.find((p) => p.id === "triangle-loop")?.code || CODE_PRESETS[0].code
  );
  const [testN, setTestN] = useState(1000);
  const editorRef = useRef(null);

  // Recurrence tab state
  const [recExpr, setRecExpr] = useState("T(n) = 2*T(n/2) + n");

  useEffect(() => {
    document.title = "Time Complexity Calculator (Step-by-Step) | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  const codeResult = useMemo(() => analyzeAnyCode(codeInput), [codeInput]);
  const recResult = useMemo(() => solveRecurrenceExpr(recExpr), [recExpr]);

  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setCodeInput(preset.code);
  };

  const scaleOps = codeResult ? evaluateScalingAtN(codeResult.dominant, testN) : 0;
  const judgeVerdict = codeResult ? verdictAt100K(codeResult.dominant) : null;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/30 p-5 sm:p-7 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>STEP-BY-STEP ALGORITHM COMPLEXITY ANALYZER</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Time Complexity <span className="text-cyan-400">Step-by-Step Calculator</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                Paste any C, C++, Java, JavaScript, Python, or recursive algorithm snippet — or enter a recurrence relation{" "}
                <code className="font-mono text-cyan-300">T(n)</code> — to get a clear, line-by-line complexity breakdown, loop frequency counts, and space complexity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/tools/time-complexity-visualizer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-xs font-extrabold text-slate-950 transition"
              >
                <Sparkles className="w-3.5 h-3.5" /> Time Complexity Visualiser
              </Link>
              <Link
                to="/dsa/topic/000_000_how-to-calculate-time-complexity-easy-guide/0"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 hover:border-cyan-400/50 text-xs font-bold text-slate-200 transition"
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Easy Guide Tutorial
              </Link>
              <Link
                to="/tools/big-o-calculator"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-400/50 text-xs font-bold text-slate-200 transition"
              >
                <Gauge className="w-3.5 h-3.5 text-indigo-400" /> Big-O Profiler
              </Link>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("code")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeTab === "code"
                  ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-500/20"
                  : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              <Calculator className="w-4 h-4" />
              Analyze Code / Algorithm (Step-by-Step)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("recurrence")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeTab === "recurrence"
                  ? "bg-indigo-500 text-white border-indigo-300 shadow-lg shadow-indigo-500/20"
                  : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              <GitBranch className="w-4 h-4" />
              Solve Recurrence T(n) (Master Theorem &amp; Tree)
            </button>
          </div>
        </header>

        {activeTab === "code" ? (
          <div className="space-y-6">
            {/* Presets Bar */}
            <section className="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                Load an Example Algorithm or Paste Your Own Code Below:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CODE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPreset(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition ${
                      selectedPresetId === p.id && codeInput.trim() === p.code.trim()
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Editor + Clear Step-by-Step Solution Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 5 cols: Code Input + Scaling Widget */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-3 shadow-2xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5" /> Paste Your Code / Algorithm Here
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCodeInput("");
                          setSelectedPresetId("");
                          editorRef.current?.focus();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 hover:bg-cyan-500/30 text-[11px] font-mono font-bold text-cyan-200 cursor-pointer"
                      >
                        Paste Custom Code
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCodeInput("");
                          setSelectedPresetId("");
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-600 text-[11px] font-mono text-slate-400 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Clear
                      </button>
                    </div>
                  </div>

                  <textarea
                    ref={editorRef}
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      setSelectedPresetId("");
                    }}
                    rows={12}
                    spellCheck={false}
                    aria-label="Paste algorithm or code to analyze time complexity"
                    placeholder="Paste C / Java / JS / Python loops or recursive function here..."
                    className="w-full rounded-2xl bg-slate-950 border border-slate-800 focus:border-cyan-400 outline-none p-4 font-mono text-xs sm:text-sm text-cyan-100 leading-relaxed resize-y"
                  />

                  <div className="text-[11px] text-slate-400 leading-relaxed">
                    Supports: <span className="text-slate-200">C / C++ / Java / JS</span> loops &amp; recursion,{" "}
                    <span className="text-slate-200">Python</span>{" "}
                    <code className="font-mono text-cyan-300">for i in range(...)</code>, dependent inner bounds (<code className="font-mono">j &lt;= i</code>), halving (<code className="font-mono">i /= 2</code>), sqrt (<code className="font-mono">i*i &lt;= n</code>), and recursive functions (<code className="font-mono">fib</code>, <code className="font-mono">mergeSort</code>, <code className="font-mono">bsearch</code>).
                  </div>
                </div>

                {/* Live Input N Impact Estimator */}
                {codeResult && (
                  <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                        <Gauge className="w-4 h-4" /> Step Scaling at Input Size N
                      </span>
                      <div className="flex gap-1 text-xs font-mono">
                        {[10, 100, 1000, 10000].map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setTestN(val)}
                            className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                              testN === val
                                ? "bg-amber-500 text-slate-950 font-bold border-amber-400"
                                : "bg-slate-950 border-slate-800 text-slate-400"
                            }`}
                          >
                            {val >= 1000 ? `${val / 1000}k` : val}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3">
                        <div className="text-[11px] text-slate-400 font-mono">Estimated Steps (N={testN})</div>
                        <div className="text-xl font-mono font-extrabold text-cyan-300 mt-1">
                          {formatOpsCount(scaleOps)}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3">
                        <div className="text-[11px] text-slate-400 font-mono">Judge Benchmark (N=100k)</div>
                        <div className={`mt-1.5 inline-block px-2 py-0.5 rounded-full text-[11px] font-bold border ${judgeVerdict.cls}`}>
                          {judgeVerdict.text}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 7 cols: Step-by-Step Result & Frequency Table */}
              <div className="lg:col-span-7 space-y-5">
                {!codeResult ? (
                  <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-8 text-center text-slate-400 text-sm">
                    Paste code or click one of the 12 example algorithms above to see step-by-step calculations.
                  </div>
                ) : (
                  <>
                    {/* Result Summary Card */}
                    <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950/30 border border-emerald-500/40 p-5 sm:p-6 space-y-4 shadow-2xl">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" /> Calculated Result ({codeResult.mode === "recursive" ? "Recursive Auto-Solver" : "Iterative Loop Analyzer"})
                          </div>
                          <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mt-1">
                            {codeResult.bigO}
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs">
                          <span className="px-3 py-1 rounded-full bg-slate-950 border border-cyan-500/40 text-cyan-300 font-bold">
                            Tight Bound: {codeResult.tightTheta}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-slate-950 border border-indigo-500/40 text-indigo-300 inline-flex items-center gap-1.5">
                            <HardDrive className="w-3.5 h-3.5" /> {codeResult.auxSpace}
                          </span>
                        </div>
                      </div>

                      {codeResult.recurrence && (
                        <div className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-amber-300">
                          Derived Recurrence: <strong>{codeResult.recurrence}</strong>
                        </div>
                      )}

                      {codeResult.warnings?.map((w, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-amber-950/35 border border-amber-500/40 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{w}</span>
                        </div>
                      ))}
                    </div>

                    {/* Clear Numbered Derivation Steps */}
                    <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-4">
                      <h2 className="text-base sm:text-lg font-extrabold text-cyan-300 flex items-center gap-2">
                        <Layers className="w-5 h-5" /> Step-by-Step Derivation (How We Calculated It)
                      </h2>
                      <div className="space-y-3">
                        {codeResult.steps.map((st, idx) => (
                          <div
                            key={idx}
                            className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1"
                          >
                            <div className="text-xs font-mono font-bold text-emerald-300">{st.step}</div>
                            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{st.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Line-by-Line Frequency Breakdown Table */}
                    <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-4 overflow-x-auto">
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-white">
                          Line-by-Line Cost &amp; Frequency Table
                        </h2>
                        <p className="text-xs text-slate-400">
                          Inspect how many times each exact line runs and how nesting multiplies work.
                        </p>
                      </div>

                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                            <th className="p-2.5">#</th>
                            <th className="p-2.5">Code Statement</th>
                            <th className="p-2.5">Line Role / Freq</th>
                            <th className="p-2.5">Cumulative</th>
                            <th className="p-2.5">Why</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {codeResult.lineAnalysis.map((row, idx) => (
                            <tr key={idx} className="text-slate-200 hover:bg-slate-950/60">
                              <td className="p-2.5 font-mono text-slate-400">{row.lineNo}</td>
                              <td className="p-2.5 font-mono text-cyan-100 whitespace-pre">
                                {row.code.trimEnd()}
                              </td>
                              <td className="p-2.5 font-mono text-amber-300 font-semibold whitespace-nowrap">
                                {row.freq}
                              </td>
                              <td className="p-2.5 font-mono text-emerald-300 font-bold whitespace-nowrap">
                                {row.cumulative}
                              </td>
                              <td className="p-2.5 text-slate-400">{row.note}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Recurrence Relation Solver Tab */
          <div className="rounded-3xl bg-slate-900/95 border border-indigo-500/30 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Recurrence Equation Solver (<code className="text-indigo-300 font-mono">T(n)</code>)
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Enter divide-and-conquer (<code className="font-mono">T(n) = 2*T(n/2) + n</code>) or subtraction recurrences (<code className="font-mono">T(n) = 2*T(n-1) + 1</code>) for full step-by-step Master Theorem &amp; Unrolling solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {RECURRENCE_PRESETS.map((rp) => (
                <button
                  key={rp.expr}
                  type="button"
                  onClick={() => setRecExpr(rp.expr)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer transition ${
                    recExpr === rp.expr
                      ? "bg-indigo-500/25 border-indigo-400 text-indigo-200"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {rp.label}: {rp.expr}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={recExpr}
              onChange={(e) => setRecExpr(e.target.value)}
              aria-label="Enter recurrence equation"
              className="w-full rounded-2xl bg-slate-950 border border-slate-700 focus:border-indigo-400 outline-none px-4 py-3 font-mono text-sm sm:text-base text-indigo-200"
            />

            {recResult.ok ? (
              <div className="rounded-2xl bg-slate-950 border border-indigo-500/40 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase text-indigo-300 font-bold">
                    {recResult.method}
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-lg font-extrabold">
                    {recResult.result}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {recResult.steps.map((s, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200 font-mono"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-xs sm:text-sm text-rose-200">
                {recResult.error}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
