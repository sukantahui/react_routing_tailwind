import React, { useState, useMemo } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
  SmartCodeComplexityAnalyzer,
} from "./stepCalcShared";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/LogAndGeometricLoopsDemo.c?raw";

const LOOP_PATTERNS = [
  {
    id: "mult",
    label: "1. Simple i *= 2",
    code: "for (int i = 1; i < n; i *= 2) op++;",
    eq: "After k steps: i = 2^k. Stop when 2^k = n ⇒ k = log₂(n)",
    bigO: "Θ(log n)",
    trace: (n) => {
      const out = [];
      for (let i = 1, k = 0; i < n; i *= 2, k++) out.push({ k, i, work: 1 });
      return out;
    },
  },
  {
    id: "geomDecay",
    label: "2. Geometric Decay (j < i while i /= 2)",
    code: "for (i = n; i > 0; i /= 2)\n  for (j = 0; j < i; j++) op++;",
    eq: "Sum: n + n/2 + n/4 + ... + 1 = 2n (Geometric Series!)",
    bigO: "Θ(n)  (NOT Θ(n log n)!)",
    trace: (n) => {
      const out = [];
      for (let i = n, k = 0; i > 0; i = Math.floor(i / 2), k++) out.push({ k, i, work: i });
      return out;
    },
  },
  {
    id: "fullNLogN",
    label: "3. Fixed Inner (j < n while i *= 2)",
    code: "for (i = 1; i < n; i *= 2)\n  for (j = 0; j < n; j++) op++;",
    eq: "Sum: n + n + ... (log₂ n times) = n · log₂(n)",
    bigO: "Θ(n log n)",
    trace: (n) => {
      const out = [];
      for (let i = 1, k = 0; i < n; i *= 2, k++) out.push({ k, i, work: n });
      return out;
    },
  },
  {
    id: "squareLogLog",
    label: "4. Squaring Step (i = i * i)",
    code: "for (long long i = 2; i < n; i = i * i) op++;",
    eq: "After k steps: i = 2^(2^k). Stop when 2^(2^k) = n ⇒ k = log₂(log₂ n)",
    bigO: "Θ(log log n)",
    trace: (n) => {
      const out = [];
      for (let i = 2, k = 0; i < n; i = i * i, k++) out.push({ k, i, work: 1 });
      return out;
    },
  },
];

export default function Topic3() {
  const [patId, setPatId] = useState("geomDecay");
  const [nVal, setNVal] = useState(64);

  const pat = LOOP_PATTERNS.find((p) => p.id === patId) || LOOP_PATTERNS[0];
  const rows = useMemo(() => pat.trace(nVal), [pat, nVal]);
  const totalWork = rows.reduce((s, r) => s + r.work, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={3} />

      <StepCalcHeader
        topicIndex={3}
        title={
          <>
            Multiplicative, Geometric &amp; Squaring Loops:{" "}
            <span className="text-sky-400">Solving i(k) = Limit</span>
          </>
        }
        subtitle="Learn the algebraic k-th iteration trick that solves i *= 2, i /= 2, i = i * i, and exposes the critical difference between decaying O(n) geometric nests and O(n log n) loops."
        badges={["i *= 2 → O(log n)", "j < i Decay → O(n)", "j < n → O(n log n)", "i = i*i → O(log log n)"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Track the Step Counter k Like Reading a Clock"
        metaphorBody="When i doesn't advance by +1, counting fingers fails. Instead write a two-column chart: Step k = 0, 1, 2, ... vs Variable Value i(k). Once you see i(k) = 2^k or i(k) = n / 2^k or i(k) = 2^(2^k), just set i(k) = stop and solve for k using logarithms!"
        dialogue={[
          {
            speaker: "Debangshu",
            text: "Sir, BOTH loops have i /= 2 outside and a for (j) inside! Why is j < n equal to O(n log n) while j < i shrinks all the way down to O(n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Write out the actual numbers for n = 64! With j < n, you execute 64 + 64 + 64 + 64 + 64 + 64 (repeated n -> n log n). With j < i, i shrinks every step: 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127 (< 2n = Θ(n)!). Always write out the first 4 terms before concluding!",
          },
        ]}
      />

      {/* Interactive k-Step Unroller */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-sky-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-sky-300">
            Interactive k-th Iteration Value &amp; Sum Solver
          </h2>
          <div className="flex flex-wrap gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400">n =</span>
            {[16, 64, 256, 1024].map((v) => (
              <button
                key={v}
                onClick={() => setNVal(v)}
                className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
                  nVal === v ? "bg-sky-500 text-slate-950" : "bg-slate-900 text-slate-300"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {LOOP_PATTERNS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPatId(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                patId === p.id
                  ? "bg-sky-500/20 border-sky-400 text-sky-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-4">
            <pre className="text-xs sm:text-sm font-mono text-cyan-200 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
              {pat.code}
            </pre>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 text-xs font-mono">
              <div className="text-sky-300">{pat.eq}</div>
              <div className="text-emerald-300 text-base font-extrabold">Result: {pat.bigO}</div>
              <div className="text-amber-300">
                Total Inner Operations at n={nVal}: <strong>{totalWork.toLocaleString()}</strong> (in {rows.length} outer steps)
              </div>
            </div>
          </div>

          <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-x-auto max-h-64">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-1.5 px-2">Step k</th>
                  <th className="py-1.5 px-2">Value of i(k)</th>
                  <th className="py-1.5 px-2">Inner Work at Step k</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.k} className="border-b border-slate-900">
                    <td className="py-1 px-2 text-slate-300">{r.k}</td>
                    <td className="py-1 px-2 text-cyan-300 font-bold">{r.i.toLocaleString()}</td>
                    <td className="py-1 px-2 text-emerald-300">{r.work.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SmartCodeComplexityAnalyzer
        initialCode={
          "for (int i = n; i > 0; i /= 2) {\n  for (int j = 0; j < i; j++) {\n    sum++;\n  }\n}"
        }
      />

      <StepCalcFooter
        currentTopicIndex={3}
        demoCode={demoCode}
        codeTitle="LogAndGeometricLoopsDemo.c"
        questions={questions}
        faqTitle="Topic 3 Practice Quiz: Multiplicative, Geometric & Squaring Loops (30 Questions)"
        faqSubtitle="Solving logarithmic, geometric decay vs O(n log n), squaring O(log log n), and fixed-point traps"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 3: Multiplicative & Geometric Loops"
      />
    </div>
  );
}
