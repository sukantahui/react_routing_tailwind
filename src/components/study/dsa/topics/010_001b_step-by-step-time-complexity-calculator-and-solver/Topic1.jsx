import React, { useState } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
} from "./stepCalcShared";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/SequentialAndNestedDemo.c?raw";

const SLUG_CASES = [
  {
    id: "seq",
    label: "1. Sequential Sibling Loops",
    code: "for (i=0; i<n; i++) op++;\nfor (j=0; j<m; j++) op++;",
    rule: "SUM RULE (Add & Keep Separate Inputs)",
    steps: (n, m) => `(n=${n}, m=${m}): ${n} + ${m} = ${n + m} inner ops`,
    bigO: "Θ(n + m)  [If m == n ⇒ Θ(n)]",
    why: "Loop 1 finishes completely BEFORE Loop 2 starts. They do NOT multiply — they ADD!",
  },
  {
    id: "nested",
    label: "2. Independent Nested Loops",
    code: "for (i=0; i<n; i++)\n  for (j=0; j<m; j++) op++;",
    rule: "PRODUCT RULE (Multiply Bounds)",
    steps: (n, m) => `(n=${n}, m=${m}): ${n} × ${m} = ${n * m} inner ops`,
    bigO: "Θ(n · m)  [If m == n ⇒ Θ(n²)]",
    why: "For EVERY one of n outer trips, inner runs m times independently → multiply!",
  },
  {
    id: "constinner",
    label: "3. Nested Loop with Fixed Constant",
    code: "for (i=0; i<n; i++)\n  for (j=0; j<n; j++)\n    for (k=0; k<5; k++) op++;",
    rule: "DROP CONSTANT LOOP FACTOR",
    steps: (n) => `(n=${n}): ${n} × ${n} × (fixed 5) = ${5 * n * n} inner ops  [vs true n³ = ${n * n * n}]`,
    bigO: "Θ(n²)  (NOT Θ(n³)!)",
    why: "Loop k stops at fixed constant 5 regardless of n (even if n grows to 1,000,000!), so 5 · n² simplifies to Θ(n²)!",
  },
  {
    id: "ifelse",
    label: "4. Conditional if-else Worst Case",
    code: "if (check(arr, n))   // O(n)\n  fast();            // O(1)\nelse\n  slowSort(arr, n);  // O(n²)",
    rule: "BRANCH RULE: cond + max(if, else)",
    steps: (n) => `(n=${n}): ${n} + max(1, ${n * n}) = ${n + n * n} ops`,
    bigO: "Worst Case: Θ(n²) | Best Case: Θ(n)",
    why: "Only ONE branch executes per call, so Worst Case takes T_cond + max(T_if, T_else)!",
  },
];

export default function Topic1() {
  const [nVal, setNVal] = useState(8);
  const [mVal, setMVal] = useState(6);
  const [caseId, setCaseId] = useState("constinner");

  const active = SLUG_CASES.find((c) => c.id === caseId) || SLUG_CASES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={1} />

      <StepCalcHeader
        topicIndex={1}
        title={
          <>
            Calculating Sequential Blocks,{" "}
            <span className="text-sky-400">if-else Branches</span> &amp; Independent Nested Loops
          </>
        }
        subtitle="Apply the 3 fundamental combination laws cleanly: ADD for sequential sibling blocks, TAKE MAX for conditional branches, and MULTIPLY for independent nested loops."
        badges={["Sum Rule (+)", "Product Rule (×)", "Branch Rule (max)", "O(n+m) vs O(n·m)"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Rooms in Sequence vs Apartment Floors"
        metaphorBody="Walking through Room A (n tiles) and THEN Room B (m tiles) takes n + m steps (Sequential Sum Rule). Walking across every desk in an N-floor building where EVERY floor has M desks takes n × m checks (Nested Product Rule). And choosing between an elevator or stairs takes whichever worst branch you could get forced onto!"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, my function has THREE for (i = 0; i < n; i++) loops one after another! Is that O(n³)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Look at the braces {}! Are they nested INSIDE one another, or placed one BELOW the other as siblings? Sibling loops ADD: n + n + n = 3n = Θ(n)! Only loops nested INSIDE another loop's {} braces MULTIPLY into n³!",
          },
        ]}
      />

      {/* Interactive Sum / Product / Branch Calculator */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-sky-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-sky-300">
            Interactive Rule Simulator (Adjust n &amp; m)
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <label className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-cyan-300">n = {nVal}</span>
              <input
                type="range"
                min={2}
                max={30}
                value={nVal}
                onChange={(e) => setNVal(Number(e.target.value))}
                className="w-24 accent-cyan-400"
              />
            </label>
            <label className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-emerald-300">m = {mVal}</span>
              <input
                type="range"
                min={2}
                max={30}
                value={mVal}
                onChange={(e) => setMVal(Number(e.target.value))}
                className="w-24 accent-emerald-400"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SLUG_CASES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCaseId(c.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                caseId === c.id
                  ? "bg-sky-500/20 border-sky-400 text-sky-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <pre className="text-xs sm:text-sm font-mono text-cyan-200 bg-slate-950 p-5 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
            {active.code}
          </pre>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2.5">
            <div className="text-xs font-mono uppercase text-amber-300 font-bold">{active.rule}</div>
            <div className="text-sm font-mono text-white">
              Exact Count <strong>{active.steps(nVal, mVal)}</strong>
            </div>
            <div className="text-lg font-mono font-extrabold text-emerald-300">{active.bigO}</div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">{active.why}</p>
          </div>
        </div>
      </section>

      <StepCalcFooter
        currentTopicIndex={1}
        demoCode={demoCode}
        codeTitle="SequentialAndNestedDemo.c"
        questions={questions}
        faqTitle="Topic 1 Practice Quiz: Sum, Product & Branch Rules (30 Questions)"
        faqSubtitle="Sequential blocks, if-else worst-case branches, constant loops, break/return/continue exits"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 1: Sequential, Branches & Independent Loops"
      />
    </div>
  );
}
