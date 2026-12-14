import React, { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Code2,
  BookOpen,
  Table2,
  Lightbulb,
  Clock,
  Layers,
} from "lucide-react";
import { GRAPH_ALGORITHM_LIST } from "./graphAlgorithmsData";

export default function AlgorithmRulesPanel({ algo, currentStep, steps, currentStepIdx, onJumpStep }) {
  const [tab, setTab] = useState("rules"); // 'rules' | 'code' | 'compare'

  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 flex flex-col space-y-4 shadow-2xl h-full">
      {/* Studio Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs">
        <button
          type="button"
          onClick={() => setTab("rules")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold transition cursor-pointer ${
            tab === "rules" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Rules &amp; Guide</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("code")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold transition cursor-pointer ${
            tab === "code" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Live Code &amp; Log</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("compare")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold transition cursor-pointer ${
            tab === "compare" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
          }`}
        >
          <Table2 className="w-3.5 h-3.5" />
          <span>Compare Rules</span>
        </button>
      </div>

      {/* TAB 1: RULES, PRECONDITIONS & EXPLANATION */}
      {tab === "rules" && (
        <div className="space-y-4 overflow-y-auto pr-1 max-h-[640px]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-600/50 text-cyan-300 text-[10px] font-mono font-bold uppercase">
                {algo.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300 text-[10px] font-mono font-bold">
                {algo.badge}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-white mt-2">{algo.name}</h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{algo.summary}</p>
          </div>

          {/* Mandatory Requirements Box */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="font-bold text-slate-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Graph Input Preconditions</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-[11px] font-mono">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Direction:</span>
                <span className="text-cyan-300 text-right">{algo.requirements.directedSupport}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Edge Weights:</span>
                <span className="text-amber-300 text-right">{algo.requirements.weightedSupport}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Negative Weights:</span>
                <span className="text-rose-300 text-right">{algo.requirements.negativeWeights}</span>
              </div>
            </div>
          </div>

          {/* Core Invariant */}
          <div className="rounded-2xl bg-indigo-950/40 border border-indigo-500/30 p-3.5 text-xs space-y-1">
            <div className="font-bold text-indigo-300 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" />
              <span>Core Mathematical Invariant</span>
            </div>
            <p className="text-slate-200 leading-relaxed">{algo.invariant}</p>
          </div>

          {/* Core Rules Checklist */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Algorithm Rules You Must Know
            </h3>
            <div className="space-y-2">
              {algo.rules.map((r, i) => (
                <div key={i} className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-1">
                  <div className="text-xs font-bold text-emerald-300">
                    {i + 1}. {r.title}
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{r.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Complexity + When to Use + Pitfall */}
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
              <div className="text-slate-400 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-cyan-400" /> Time
              </div>
              <div className="text-white font-bold mt-1">{algo.complexity.time}</div>
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
              <div className="text-slate-400 flex items-center justify-center gap-1">
                <Layers className="w-3 h-3 text-purple-400" /> Space
              </div>
              <div className="text-white font-bold mt-1">{algo.complexity.space}</div>
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
              <div className="text-slate-400">Structure</div>
              <div className="text-amber-300 font-bold mt-1 truncate" title={algo.complexity.structure}>
                {algo.complexity.structure}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-rose-950/40 border border-rose-500/30 p-3.5 text-xs space-y-1">
            <div className="font-bold text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Common Pitfall</span>
            </div>
            <p className="text-rose-100/90 leading-relaxed">{algo.pitfall}</p>
          </div>
        </div>
      )}

      {/* TAB 2: SYNCHRONIZED PSEUDOCODE + STEP LOG */}
      {tab === "code" && (
        <div className="space-y-4 overflow-y-auto pr-1 max-h-[640px]">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Synchronized Pseudocode (Highlights Active Line)
            </h3>
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs space-y-1">
              {algo.pseudocode.map((line, i) => {
                const lineNum = i + 1;
                const isActive = currentStep?.activeLine === lineNum;
                return (
                  <div
                    key={lineNum}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      isActive
                        ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-bold"
                        : "text-slate-400"
                    }`}
                  >
                    {line}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Execution Trace ({steps.length} Steps — Click Any Step to Jump)
            </h3>
            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {steps.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onJumpStep(idx)}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition cursor-pointer ${
                    idx === currentStepIdx
                      ? "bg-cyan-950/80 border-cyan-400/60 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div className="font-bold flex items-center justify-between gap-2">
                    <span>
                      #{idx + 1}: {st.title}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400">L{st.activeLine}</span>
                  </div>
                  <div className="text-[11px] opacity-80 truncate mt-0.5">{st.explanation}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: QUICK RULES COMPARISON MATRIX */}
      {tab === "compare" && (
        <div className="overflow-auto max-h-[640px]">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            All 8 Graph Algorithms — Rule Comparison Sheet
          </h3>
          <table className="w-full text-[11px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-950 text-slate-300 border-b border-slate-800">
                <th className="p-2">Algorithm</th>
                <th className="p-2">Directed?</th>
                <th className="p-2">Neg Weights?</th>
                <th className="p-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {GRAPH_ALGORITHM_LIST.map((item) => (
                <tr
                  key={item.id}
                  className={`border-b border-slate-800/80 ${
                    item.id === algo.id ? "bg-cyan-950/40 text-cyan-200" : "text-slate-300"
                  }`}
                >
                  <td className="p-2 font-bold">{item.shortName}</td>
                  <td className="p-2">{item.requirements.directedSupport}</td>
                  <td className="p-2">{item.requirements.negativeWeights}</td>
                  <td className="p-2 font-mono">{item.badge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
