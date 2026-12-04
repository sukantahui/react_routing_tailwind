import React, { useState } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
} from "./stepCalcShared";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/DependentLoopsDemo.c?raw";

const PATTERNS = [
  {
    id: "tri",
    label: "1. Lower Triangle (j <= i)",
    code: "for (i = 1; i <= n; i++)\n  for (j = 1; j <= i; j++) op++;",
    formula: "Σ(i=1..n) i = 1 + 2 + ... + n = n(n+1)/2",
    result: "Θ(n²)",
    cellActive: (i, j) => j <= i,
  },
  {
    id: "upper",
    label: "2. Upper Triangle (j >= i)",
    code: "for (i = 1; i <= n; i++)\n  for (j = i; j <= n; j++) op++;",
    formula: "Σ(i=1..n) (n - i + 1) = n + (n-1) + ... + 1 = n(n+1)/2",
    result: "Θ(n²)",
    cellActive: (i, j) => j >= i,
  },
  {
    id: "harm",
    label: "3. Divisor Harmonic (j += i)",
    code: "for (i = 1; i <= n; i++)\n  for (j = i; j <= n; j += i) op++;",
    formula: "Σ(i=1..n) ⌊n/i⌋ = n · (1 + 1/2 + ... + 1/n) = n · H_n",
    result: "Θ(n log n)",
    cellActive: (i, j) => j >= i && j % i === 0,
  },
  {
    id: "full",
    label: "4. Full Square (Reference n²)",
    code: "for (i = 1; i <= n; i++)\n  for (j = 1; j <= n; j++) op++;",
    formula: "Σ(i=1..n) n = n · n = n²",
    result: "Θ(n²)",
    cellActive: () => true,
  },
];

export default function Topic2() {
  const [nGrid, setNGrid] = useState(10);
  const [patId, setPatId] = useState("tri");
  const pat = PATTERNS.find((p) => p.id === patId) || PATTERNS[0];

  let activeCount = 0;
  const cells = [];
  for (let i = 1; i <= nGrid; i++) {
    const row = [];
    for (let j = 1; j <= nGrid; j++) {
      const on = pat.cellActive(i, j);
      if (on) activeCount++;
      row.push({ i, j, on });
    }
    cells.push(row);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={2} />

      <StepCalcHeader
        topicIndex={2}
        title={
          <>
            Calculating Dependent Loops:{" "}
            <span className="text-emerald-400">Triangular Σ, √n &amp; Harmonic</span> Summations
          </>
        }
        subtitle="Never blindly multiply loop counts when the inner loop depends on outer i! Write the inner count c(i), sum Σ c(i), and apply exact arithmetic, square-root, and harmonic identities."
        badges={["Triangular n(n+1)/2", "Pyramid Θ(n³)", "Threshold Θ(√n)", "Harmonic Θ(n log n)"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Half a Chessboard vs Sparse Staircase vs Growing Debt"
        metaphorBody="When j only runs from 1 to i, the (i, j) matrix isn't empty or tiny — it's an exact RIGHT TRIANGLE covering half of all n² squares (Θ(n²)). When j jumps by +i, each row thins out proportionally to n/i, summing to just n log n cells! And when a single counter adds 1 + 2 + 3 + ... + k <= n, you hit n in only √(2n) = Θ(√n) steps!"
        dialogue={[
          {
            speaker: "Abhronila",
            text: "Sir, in i = 1, s = 1; while (s <= n) { i++; s += i; }, there is ONLY one loop! Why isn't it O(n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Watch what s holds after k steps! Step 1: s=1. Step 2: s=1+2. Step 3: s=1+2+3. After k steps, s = k(k+1)/2! Setting k(k+1)/2 = n gives k ≈ √(2n) = Θ(√n)! Whenever a step increment grows linearly (+i), step count shrinks to square-root!",
          },
        ]}
      />

      {/* Interactive Matrix Iteration Heatmap */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
              Visual (i, j) Matrix Heatmap: Watch Dependent Loops Light Up
            </h2>
            <p className="text-xs text-slate-400">
              Compare how many (i, j) pairs actually execute in Triangular vs Harmonic (n log n) vs Full Square (n²).
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400">n =</span>
            {[6, 8, 10, 12, 14].map((v) => (
              <button
                key={v}
                onClick={() => setNGrid(v)}
                className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
                  nGrid === v ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-300"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PATTERNS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPatId(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                patId === p.id
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <pre className="text-xs sm:text-sm font-mono text-cyan-200 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
              {pat.code}
            </pre>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 text-xs font-mono">
              <div className="text-sky-300">
                <strong>Sigma Derivation:</strong> {pat.formula}
              </div>
              <div className="text-emerald-300 text-base font-extrabold">
                Complexity = {pat.result}
              </div>
              <div className="text-amber-300">
                Active cells at n={nGrid}: <strong>{activeCount}</strong> out of {nGrid * nGrid} ({((activeCount / (nGrid * nGrid)) * 100).toFixed(0)}%)
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto flex justify-center">
            <div className="space-y-1">
              {cells.map((row, ri) => (
                <div key={ri} className="flex gap-1 items-center">
                  <span className="w-6 text-[10px] font-mono text-slate-500 text-right mr-1">
                    i={ri + 1}
                  </span>
                  {row.map((c) => (
                    <div
                      key={c.j}
                      title={`(${c.i}, ${c.j})`}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded text-[9px] font-mono flex items-center justify-center border ${
                        c.on
                          ? "bg-emerald-500/75 border-emerald-300 text-slate-950 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-700"
                      }`}
                    >
                      {c.on ? "•" : ""}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StepCalcFooter
        currentTopicIndex={2}
        demoCode={demoCode}
        codeTitle="DependentLoopsDemo.c"
        questions={questions}
        faqTitle="Topic 2 Practice Quiz: Dependent Loops & Sigma Summations (30 Questions)"
        faqSubtitle="Triangular n(n+1)/2, Pyramid n³, cumulative √n thresholds, and Harmonic Θ(n log n)"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 2: Dependent Loops & Summations"
      />
    </div>
  );
}
