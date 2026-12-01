import React, { useState, useMemo } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
  ALL_GROWTH_CLASSES,
  formatOps,
  formatDuration,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/GrowthHierarchyDemo.c?raw";

const SLUG = "000_002_all-time-complexity-growth-classes";

const CURVE_SUBSET = [
  { id: "O1", label: "O(1)", fn: () => 1, color: "#10b981" },
  { id: "Ologn", label: "O(log₂ n)", fn: (n) => Math.log2(n), color: "#38bdf8" },
  { id: "Osqrtn", label: "O(√n)", fn: (n) => Math.sqrt(n), color: "#60a5fa" },
  { id: "On", label: "O(n)", fn: (n) => n, color: "#818cf8" },
  { id: "Onlogn", label: "O(n log₂ n)", fn: (n) => n * Math.log2(n), color: "#a78bfa" },
  { id: "On2", label: "O(n²)", fn: (n) => n * n, color: "#f59e0b" },
  { id: "O2n", label: "O(2ⁿ)", fn: (n) => Math.pow(2, n), color: "#f43f5e" },
  { id: "Onfact", label: "O(n!)", fn: (n) => { let p=1; for(let i=2;i<=n;i++) p*=i; return p; }, color: "#ef4444" },
];

export default function Topic0() {
  const [nBudget, setNBudget] = useState(20);
  const [selectedClass, setSelectedClass] = useState(ALL_GROWTH_CLASSES[0].id);

  const svgCurves = useMemo(() => {
    const W = 680;
    const H = 260;
    const padL = 48;
    const padB = 30;
    const padT = 18;
    const padR = 90;
    const maxN = 16;
    const maxLogY = 12; // log10(10^12) capped visually

    return CURVE_SUBSET.map((c) => {
      const pts = [];
      for (let n = 1; n <= maxN; n++) {
        const yRaw = Math.max(1, c.fn(n));
        const logY = Math.min(maxLogY, Math.log10(yRaw));
        const x = padL + ((n - 1) / (maxN - 1)) * (W - padL - padR);
        const y = H - padB - (logY / maxLogY) * (H - padT - padB);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      const last = pts[pts.length - 1].split(",");
      return { ...c, points: pts.join(" "), labelX: Number(last[0]) + 6, labelY: Number(last[1]) + 4 };
    });
  }, []);

  const activeTier = ALL_GROWTH_CLASSES.find((x) => x.id === selectedClass) || ALL_GROWTH_CLASSES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={0} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={0}
        moduleLabel="Module 0.2 · Complete Complexity Atlas"
        title={
          <>
            All <span className="text-cyan-400">13 Complexity Classes</span>: Master Hierarchy &amp; 1-Second Budget Lab
          </>
        }
        subtitle="Compare every major algorithmic growth curve from O(1) Constant and O(α(n)) Inverse Ackermann all the way up to O(2ⁿ) Exponential, O(n!) Factorial, and O(nⁿ) Super-Exponential."
        badges={["13 Growth Tiers", "SVG Growth Chart", "1-Sec Budget Calculator", "Interview Constraints"]}
      />

      <TeacherDeskSection
        metaphorTitle="From Walking Across a Room to Crossing Galaxies"
        metaphorBody="At N = 10 elements, even O(n!) feels fast in C. At N = 50, O(1) and O(log n) take nanoseconds, O(n log n) takes a microsecond, O(n²) takes 25 microseconds... while O(2⁵⁰) takes 13 days, and O(50!) takes trillions of universe lifetimes! Knowing this ladder lets you look at any problem constraint `N` and immediately see which algorithms survive."
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, why do competitive programming questions always give bounds like `N <= 20` or `N <= 100,000`?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Those bounds are giant clues! A single C core executes roughly 10^8 simple steps per second. If `N <= 12`, O(N!) fits; if `N <= 22`, O(2^N) fits; if `N <= 500`, O(N³) fits; if `N <= 10^5`, you MUST find an O(N log N) or O(N) solution!",
          },
        ]}
      />

      {/* Interactive SVG Log-Scale Growth Curve */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
            Growth Hierarchy Curve (Log₁₀ Scale for N = 1 to 16)
          </h2>
          <p className="text-xs text-slate-400">
            Notice how even on a logarithmic vertical scale (every tick = 10x slower!), O(n!) and O(2ⁿ) shoot straight off the ceiling while O(log n) barely lifts off the floor.
          </p>
        </div>

        <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-x-auto">
          <svg viewBox="0 0 680 260" className="w-full min-w-[540px] h-64">
            {[0, 3, 6, 9, 12].map((exp) => {
              const y = 230 - (exp / 12) * 212;
              return (
                <g key={exp}>
                  <line x1={48} y1={y} x2={590} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={8} y={y + 4} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                    10^{exp}
                  </text>
                </g>
              );
            })}
            <text x={50} y={250} fill="#94a3b8" fontSize="10" fontFamily="monospace">N = 1</text>
            <text x={305} y={250} fill="#94a3b8" fontSize="10" fontFamily="monospace">N = 8</text>
            <text x={570} y={250} fill="#94a3b8" fontSize="10" fontFamily="monospace">N = 16</text>

            {svgCurves.map((c) => (
              <g key={c.id}>
                <polyline
                  fill="none"
                  stroke={c.color}
                  strokeWidth="2.5"
                  points={c.points}
                />
                <text
                  x={c.labelX}
                  y={Math.max(14, Math.min(234, c.labelY))}
                  fill={c.color}
                  fontSize="10.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {c.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* Live 13-Tier Interactive Step & Time Calculator */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
              All 13 Complexity Types: Interactive Step &amp; Runtime Calculator
            </h2>
            <p className="text-xs text-slate-400">
              Pick any N (`10` to `1,000,000`) to inspect exact operation count &amp; wall-clock time at 10⁸ ops/sec. Click any row for deep details.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[5, 10, 15, 20, 30, 100, 1000, 100000].map((v) => (
              <button
                key={v}
                onClick={() => setNBudget(v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  nBudget === v
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
                }`}
              >
                N={v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 px-3">Complexity</th>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Ops at N={nBudget.toLocaleString()}</th>
                <th className="py-2 px-3">Est. Time (@10⁸/s)</th>
                <th className="py-2 px-3">1-Sec Max N</th>
              </tr>
            </thead>
            <tbody>
              {ALL_GROWTH_CLASSES.map((c) => {
                const ops = c.evalOps(nBudget);
                const selected = selectedClass === c.id;
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedClass(c.id)}
                    className={`border-b border-slate-900 cursor-pointer transition ${
                      selected ? "bg-slate-800/70" : "hover:bg-slate-950/60"
                    }`}
                  >
                    <td className="py-2 px-3 font-bold" style={{ color: c.color }}>
                      {c.notation}
                    </td>
                    <td className="py-2 px-3 text-slate-200">{c.name}</td>
                    <td className="py-2 px-3 text-cyan-200">{formatOps(ops)}</td>
                    <td className="py-2 px-3 text-amber-200">{formatDuration(ops)}</td>
                    <td className="py-2 px-3 text-slate-300">{c.maxN1Sec}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold border ${activeTier.badgeCls}`}>
              {activeTier.notation} · {activeTier.name}
            </span>
            <span className="text-xs font-mono text-slate-400">Scaling: {activeTier.scaling}</span>
          </div>
          <p className="text-sm text-slate-200">
            <strong className="text-cyan-300">Why it occurs:</strong> {activeTier.why}
          </p>
          <p className="text-xs sm:text-sm text-emerald-300 font-mono">
            <strong>Classic Algorithms:</strong> {activeTier.examples}
          </p>
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="GrowthHierarchyDemo.c"
        questions={questions}
        faqTitle="Topic 0 Mastery Quiz: Complete Complexity Hierarchy (30 Questions)"
        faqSubtitle="Comparing all 13 asymptotic growth curves, 1-second N limits, and constraint reading"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.2.0: Complete Complexity Hierarchy"
      />
    </div>
  );
}
