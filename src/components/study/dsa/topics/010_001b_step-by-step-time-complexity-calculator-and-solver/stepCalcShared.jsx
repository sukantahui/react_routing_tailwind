// ============================================================================
// stepCalcShared.jsx - Shared Navigation, Teacher Desk & Footer for
// Module 010_001b: Step-by-Step Time Complexity Calculator & Solver
// ============================================================================

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { analyzeIterativeCode, solveRecurrenceExpr } from "./complexityAnalyzerEngine";

export const STEP_CALC_SLUG = "010_001b_step-by-step-time-complexity-calculator-and-solver";

export const STEP_CALC_TOPICS = [
  "5-Step Frequency Count Method",
  "Sequential, Branches & Independent Loops",
  "Dependent Loops (Σ, √n & Harmonic)",
  "Multiplicative, Geometric & Squaring Loops",
  "Recursive Algorithms (Unrolling & Trees)",
  "12 Worked Classic Algorithm Calculations",
];

export function StepCalcNav({ currentTopicIndex }) {
  return (
    <nav className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-2.5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
        <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
          Segment 10 · Step-by-Step Time Complexity Solver Module
        </span>
        <Link
          to="/dsa/topic/010_001_asymptotic-notations-and-mathematical-bounds/0"
          className="text-xs font-mono text-slate-400 hover:text-cyan-300 underline"
        >
          ← Back to 010_001 Foundations
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {STEP_CALC_TOPICS.map((title, idx) => {
          const active = idx === currentTopicIndex;
          return (
            <Link
              key={idx}
              to={`/dsa/topic/${STEP_CALC_SLUG}/${idx}`}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                active
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                  : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {idx}. {title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function StepCalcHeader({ topicIndex, title, subtitle, badges = [] }) {
  return (
    <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
      <div className="flex flex-wrap gap-2 text-xs font-mono">
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
          SEGMENT 10 · COMPLEXITY CALCULATOR · TOPIC {topicIndex}
        </span>
        {badges.map((b, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold"
          >
            {b}
          </span>
        ))}
      </div>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
        {title}
      </h1>
      <p className="text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">{subtitle}</p>
      <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-400 pt-1">
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-cyan-300">
          Module: {STEP_CALC_SLUG}
        </span>
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-emerald-300">
          Coder &amp; AccoTax · Barrackpore Lab
        </span>
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300">
          Mentor: Sukanta Hui
        </span>
      </div>
    </header>
  );
}

export function StepCalcTeacherDesk({ metaphorTitle, metaphorBody, dialogue = [] }) {
  return (
    <section className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/30 p-6 md:p-8 shadow-xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-2xl">
          👨‍🏫
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
            Teacher&apos;s Whiteboard: How to Derive Time Complexity Step-by-Step
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Sukanta Hui &amp; Barrackpore Lab Classroom Walkthrough
          </p>
        </div>
      </div>

      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2">
        <h3 className="text-base font-bold text-emerald-300 flex items-center gap-2">
          <span>💡</span> {metaphorTitle}
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{metaphorBody}</p>
      </div>

      {dialogue.length > 0 && (
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-base font-bold text-sky-300">💬 Classroom Q&amp;A</h3>
          <div className="space-y-3 border-l-2 border-cyan-500/40 pl-4 text-xs sm:text-sm">
            {dialogue.map((d, i) => (
              <p key={i} className="leading-relaxed text-slate-200">
                <strong className={d.speaker === "Sukanta Sir" ? "text-cyan-300" : "text-emerald-300"}>
                  {d.speaker}:
                </strong>{" "}
                <em>&ldquo;{d.text}&rdquo;</em>
              </p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function StepCalcFooter({
  currentTopicIndex,
  demoCode,
  codeTitle,
  questions,
  faqTitle,
  faqSubtitle,
  noteText,
  noteTitle,
}) {
  const hasPrev = typeof currentTopicIndex === "number" && currentTopicIndex > 0;
  const hasNext =
    typeof currentTopicIndex === "number" && currentTopicIndex < STEP_CALC_TOPICS.length - 1;

  return (
    <>
      {demoCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>🛠️</span> Runnable C Step-Counter Verification Code
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title={codeTitle || "step_calc_demo.c"}
          />
        </section>
      )}
      {questions && (
        <section className="max-w-6xl mx-auto">
          <FAQTemplate
            title={faqTitle || "Mastery Practice Quiz (30 Questions)"}
            subtitle={faqSubtitle}
            questions={questions}
          />
        </section>
      )}
      {noteText && (
        <section className="max-w-6xl mx-auto">
          <PlainTextPrint content={noteText} title={noteTitle || "Step-by-Step Complexity Note"} />
        </section>
      )}

      {typeof currentTopicIndex === "number" && (
        <section className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          {hasPrev ? (
            <Link
              to={`/dsa/topic/${STEP_CALC_SLUG}/${currentTopicIndex - 1}`}
              className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-semibold text-cyan-300 hover:border-cyan-400 transition"
            >
              ← Topic {currentTopicIndex - 1}: {STEP_CALC_TOPICS[currentTopicIndex - 1]}
            </Link>
          ) : (
            <span className="text-xs font-mono text-slate-500">Module Start · Topic 0</span>
          )}
          {hasNext ? (
            <Link
              to={`/dsa/topic/${STEP_CALC_SLUG}/${currentTopicIndex + 1}`}
              className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
            >
              Topic {currentTopicIndex + 1}: {STEP_CALC_TOPICS[currentTopicIndex + 1]} →
            </Link>
          ) : (
            <Link
              to="/dsa/topic/010_002_time-complexity-loop-analysis-and-step-counting/0"
              className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
            >
              Continue to Module 010_002: Loop Step-Counting →
            </Link>
          )}
        </section>
      )}

      <section className="max-w-6xl mx-auto">
        <Teacher />
      </section>
    </>
  );
}

// ----------------------------------------------------------------------------
// INTERACTIVE GROWTH RATE GRAPH (DOMINANT TERM VS LOWER-ORDER TERMS)
// ----------------------------------------------------------------------------
const GRAPH_MODES = [
  {
    id: "classic",
    label: "1 vs n vs n² (n = 1..10)",
    title: "Growth rate of different complexity functions",
    subtitle: "Notice how n² pulls rapidly away from n and 1 as input size increases.",
    xValues: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    yTicks: [0, 30, 60, 90, 120],
    yMax: 120,
    series: [
      { id: "n2", label: "n² (Dominant Quadratic)", color: "#22c55e", fn: (n) => n * n },
      { id: "n", label: "n (Lower-Order Linear)", color: "#3b82f6", fn: (n) => n },
      { id: "c1", label: "1 (Constant Factor)", color: "#ea580c", fn: () => 1 },
    ],
  },
  {
    id: "dominance",
    label: "Term Dominance: 3n² + 50n + 1000 (n = 10..100)",
    title: "Why Lower-Order Terms (50n + 1000) Vanish Against Dominant 3n²",
    subtitle: "Total T(n) = 3n² + 50n + 1000 hugs the dominant 3n² curve while 50n and 1000 stay near the bottom.",
    xValues: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    yTicks: [0, 10000, 20000, 30000, 40000],
    yMax: 40000,
    series: [
      { id: "tot", label: "T(n) = 3n² + 50n + 1000", color: "#22d3ee", dashed: true, fn: (n) => 3 * n * n + 50 * n + 1000 },
      { id: "dom", label: "3n² (Dominant Term)", color: "#22c55e", fn: (n) => 3 * n * n },
      { id: "mid", label: "50n (Lower-Order Term)", color: "#3b82f6", fn: (n) => 50 * n },
      { id: "c", label: "1000 (Constant)", color: "#ea580c", fn: () => 1000 },
    ],
  },
  {
    id: "exp",
    label: "Polynomial vs Exponential: n² vs 2ⁿ (n = 1..8)",
    title: "Why Exponential 2ⁿ Dominates Even Quadratic n²",
    subtitle: "At n = 8, 2ⁿ hits 256 while n² is 64 and n is just 8.",
    xValues: [1, 2, 3, 4, 5, 6, 7, 8],
    yTicks: [0, 64, 128, 192, 256],
    yMax: 270,
    series: [
      { id: "e2n", label: "2ⁿ (Exponential)", color: "#f43f5e", fn: (n) => 2 ** n },
      { id: "n2", label: "n² (Quadratic)", color: "#22c55e", fn: (n) => n * n },
      { id: "n", label: "n (Linear)", color: "#3b82f6", fn: (n) => n },
      { id: "logn", label: "log₂(n) (Logarithmic)", color: "#eab308", fn: (n) => Math.log2(n) },
    ],
  },
];

export function ComplexityGrowthGraph() {
  const [modeId, setModeId] = useState("classic");
  const mode = GRAPH_MODES.find((m) => m.id === modeId) || GRAPH_MODES[0];
  const [hoverIdx, setHoverIdx] = useState(mode.xValues.length - 1);

  const safeIdx = Math.min(hoverIdx, mode.xValues.length - 1);
  const activeN = mode.xValues[safeIdx];

  const W = 720;
  const H = 290;
  const padL = 62;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const getX = (idx) =>
    padL + (idx / Math.max(1, mode.xValues.length - 1)) * plotW;
  const getY = (val) =>
    padT + plotH - (Math.min(mode.yMax, Math.max(0, val)) / mode.yMax) * plotH;

  return (
    <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white">{mode.title}</h3>
          <p className="text-xs text-slate-400">{mode.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {GRAPH_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setModeId(m.id);
                setHoverIdx(m.xValues.length - 1);
              }}
              className={`px-2.5 py-1.5 rounded-lg border cursor-pointer transition ${
                modeId === m.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px] h-72 select-none">
          {/* Y Gridlines */}
          {mode.yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="3 4"
                />
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {tick.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Vertical highlight line on selected X */}
          <line
            x1={getX(safeIdx)}
            y1={padT}
            x2={getX(safeIdx)}
            y2={H - padB}
            stroke="#334155"
            strokeDasharray="2 3"
          />

          {/* X Axis Labels */}
          {mode.xValues.map((xv, idx) => (
            <text
              key={xv}
              x={getX(idx)}
              y={H - 10}
              textAnchor="middle"
              fill={idx === safeIdx ? "#38bdf8" : "#94a3b8"}
              fontWeight={idx === safeIdx ? "bold" : "normal"}
              fontSize="11"
              fontFamily="monospace"
              className="cursor-pointer"
              onClick={() => setHoverIdx(idx)}
            >
              {xv}
            </text>
          ))}

          {/* Curves + Plotted Dots */}
          {mode.series.map((s) => {
            const pts = mode.xValues
              .map((xv, idx) => `${getX(idx).toFixed(1)},${getY(s.fn(xv)).toFixed(1)}`)
              .join(" ");
            return (
              <g key={s.id}>
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeDasharray={s.dashed ? "6 4" : undefined}
                  points={pts}
                />
                {mode.xValues.map((xv, idx) => {
                  const cx = getX(idx);
                  const cy = getY(s.fn(xv));
                  const isActive = idx === safeIdx;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={isActive ? 5.5 : 4}
                      fill={s.color}
                      stroke="#0f172a"
                      strokeWidth="1.8"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverIdx(idx)}
                      onClick={() => setHoverIdx(idx)}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Legend + Exact Readout at Active n */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4">
          {mode.series.map((s) => (
            <div key={s.id} className="flex items-center gap-1.5 text-slate-200">
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}:</span>
              <strong style={{ color: s.color }}>
                {Math.round(s.fn(activeN) * 10) / 10}
              </strong>
            </div>
          ))}
        </div>
        <div className="text-slate-400">
          Inspecting at <strong className="text-sky-300">n = {activeN}</strong> (hover/click points)
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// SMART LIVE ITERATIVE CODE TIME COMPLEXITY ANALYZER
// ----------------------------------------------------------------------------
const SMART_CODE_PRESETS = [
  {
    label: "Harmonic Loop (n log n)",
    code: "for (int i = 1; i <= n; i++) {\n  for (int j = i; j <= n; j += i) {\n    count++;\n  }\n}",
  },
  {
    label: "Geometric Decay (O(n)!)",
    code: "for (int i = n; i > 0; i /= 2) {\n  for (int j = 0; j < i; j++) {\n    sum++;\n  }\n}",
  },
  {
    label: "Constant Inner (O(n²))",
    code: "for (int i = 0; i < n; i++) {\n  for (int j = 0; j < n; j++) {\n    for (int k = 0; k < 5; k++) op++;\n  }\n}",
  },
  {
    label: "Squaring (log log n)",
    code: "for (long long i = 2; i < n; i = i * i) {\n  steps++;\n}",
  },
  {
    label: "Sqrt Check (√n)",
    code: "for (long long d = 2; d * d <= n; d++) {\n  if (n % d == 0) count++;\n}",
  },
  {
    label: "Sequential n + m",
    code: "for (int i = 0; i < n; i++) sumA += a[i];\nfor (int j = 0; j < m; j++) sumB += b[j];",
  },
  {
    label: "strlen() Loop Trap",
    code: "for (int i = 0; i < strlen(s); i++) {\n  if (s[i] == 'a') count++;\n}",
  },
];

export function SmartCodeComplexityAnalyzer({ initialCode }) {
  const [code, setCode] = useState(initialCode || SMART_CODE_PRESETS[0].code);
  const analysis = useMemo(() => analyzeIterativeCode(code), [code]);

  return (
    <section className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-cyan-500/40 p-6 md:p-8 space-y-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono font-bold uppercase text-cyan-400">
            Smart Interactive Analyzer · Real-Time C / Pseudocode Parser
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Paste or Edit Any Loop Snippet → Get Instant Step-by-Step Complexity
          </h2>
        </div>
        <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-lg font-extrabold">
          Result: {analysis.notation}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {SMART_CODE_PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setCode(p.code)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition ${
              code.trim() === p.code.trim()
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="text-xs font-mono text-slate-400 uppercase block">
            Editable Loop Code (supports n, m, i*=2, i/=2, i=i*i, j&lt;=i, j+=i, d*d&lt;=n, 1&lt;&lt;n):
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={7}
            spellCheck={false}
            className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 focus:outline-none p-4 font-mono text-xs sm:text-sm text-cyan-200 leading-relaxed"
          />

          {analysis.warnings.map((w, i) => (
            <div
              key={i}
              className="rounded-xl bg-rose-950/40 border border-rose-500/40 p-3 text-xs text-rose-200 font-mono"
            >
              ⚠ {w}
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 overflow-x-auto">
            <div className="text-xs font-mono text-slate-400 mb-2 uppercase">
              Line-by-Line Frequency &amp; Nesting Breakdown
            </div>
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-1.5 px-2">Line</th>
                  <th className="py-1.5 px-2">Depth</th>
                  <th className="py-1.5 px-2">Local Count</th>
                  <th className="py-1.5 px-2 text-emerald-300">Cumulative</th>
                </tr>
              </thead>
              <tbody>
                {analysis.lineAnalysis.map((r) => (
                  <tr key={r.lineNo} className="border-b border-slate-900">
                    <td className="py-1.5 px-2 text-slate-200 truncate max-w-[180px]" title={r.code}>
                      {r.lineNo}. {r.code.trim()}
                    </td>
                    <td className="py-1.5 px-2 text-slate-400">{r.depth}</td>
                    <td className="py-1.5 px-2 text-cyan-300">{r.freq}</td>
                    <td className="py-1.5 px-2 text-emerald-300 font-bold">{r.cumulative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 text-xs font-mono">
            <div className="text-emerald-300 font-bold">
              Dominant Term: {analysis.dominant}
              {analysis.lowerTerms.length > 0 && (
                <span className="text-sky-300 font-normal ml-2">
                  (Lower-order terms dropped: {analysis.lowerTerms.join(", ")})
                </span>
              )}
            </div>
            <ul className="space-y-1 text-slate-300 list-disc list-inside">
              {analysis.stepsLog.length > 0 ? (
                analysis.stepsLog.map((s, idx) => <li key={idx}>{s}</li>)
              ) : (
                <li>No loops detected — sequential primitive steps run in Θ(1).</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// SMART LIVE RECURRENCE EQUATION SOLVER
// ----------------------------------------------------------------------------
const RECURRENCE_PRESETS = [
  "T(n) = 2T(n/2) + n",
  "T(n) = 2T(n/2) + 1",
  "T(n) = T(n/2) + 1",
  "T(n) = 4T(n/2) + n^2",
  "T(n) = 4T(n/2) + n^3",
  "T(n) = T(n-1) + n",
  "T(n) = 2T(n-1) + 1",
  "T(n) = T(n-1) + T(n-2) + 1",
];

export function SmartRecurrenceSolver() {
  const [expr, setExpr] = useState(RECURRENCE_PRESETS[0]);
  const res = useMemo(() => solveRecurrenceExpr(expr), [expr]);

  return (
    <section className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/40 border border-violet-500/40 p-6 md:p-8 space-y-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono font-bold uppercase text-violet-300">
            Smart Recurrence Solver · Master Theorem &amp; Unrolling Engine
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Type Any Recurrence Relation T(n) → Auto-Solve Step-by-Step
          </h2>
        </div>
        {res.ok && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-lg font-extrabold">
            {res.result}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {RECURRENCE_PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => setExpr(p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition ${
              expr.replace(/\s+/g, "") === p.replace(/\s+/g, "")
                ? "bg-violet-500/20 border-violet-400 text-violet-200 font-bold"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        placeholder="e.g. T(n) = 3T(n/2) + n"
        className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-violet-400 focus:outline-none px-4 py-3 font-mono text-sm text-cyan-200"
      />

      {res.ok ? (
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
          <div className="text-xs font-mono font-bold uppercase text-amber-300">{res.method}</div>
          {res.steps.map((s, i) => (
            <div key={i} className="text-xs sm:text-sm font-mono text-slate-200">
              {s}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-rose-950/30 border border-rose-500/40 p-4 text-xs font-mono text-rose-200">
          {res.error}
        </div>
      )}
    </section>
  );
}
