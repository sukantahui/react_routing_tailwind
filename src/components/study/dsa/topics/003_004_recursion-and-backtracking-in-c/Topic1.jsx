import React, { useMemo, useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { SkipBack, SkipForward, RotateCcw, Network } from "lucide-react";

const C_CODE = `#include <stdio.h>

// Classic O(2^n) Recursion Tree: T(n) = 2*T(n-1) + 1 = 2^n - 1 moves
void hanoi(int n, char from, char aux, char to) {
    if (n == 0) return;
    hanoi(n - 1, from, to, aux);            // Step 1: Clear top n-1 onto aux peg
    printf("Move Disk %d: %c -> %c\\n", n, from, to); // Step 2: Move largest disk
    hanoi(n - 1, aux, from, to);            // Step 3: Move n-1 from aux onto target
}

int main(void) {
    hanoi(3, 'A', 'B', 'C'); // Exactly 7 moves
    return 0;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "How many exact disk moves does Tower of Hanoi require for N = 5 disks?",
    shortAnswer: "31 moves (formula: 2^N - 1).",
    explanation: "The recurrence T(n) = 2*T(n - 1) + 1 solves to 2^n - 1. For N = 5: 2^5 - 1 = 31 exact moves.",
  },
  {
    level: "moderate",
    question: "What is the auxiliary Call Stack space complexity of Tower of Hanoi for N disks?",
    shortAnswer: "O(N) auxiliary stack space (while time is O(2^N)).",
    explanation: "Total moves grow exponentially as 2^N - 1, yet the deepest chain of nested `hanoi()` frames on the Call Stack at any instant is strictly N.",
  },
];

const NOTE = `RECURSION TOPIC 1: TOWER OF HANOI & RECURRENCE TREES
- 3-Step Divide: hanoi(n-1, A, C, B) -> move disk n A->C -> hanoi(n-1, B, A, C).
- Exact Move Count: 2^n - 1 (exponential O(2^n) time, linear O(n) stack space!).`;

function buildHanoiTimeline(numDisks) {
  const pegs = { A: Array.from({ length: numDisks }, (_, i) => numDisks - i), B: [], C: [] };
  const timeline = [{ pegs: { A: [...pegs.A], B: [], C: [] }, msg: `Initial: ${numDisks} disks stacked on Peg A` }];
  const solve = (n, from, aux, to) => {
    if (n === 0) return;
    solve(n - 1, from, to, aux);
    const d = pegs[from].pop();
    pegs[to].push(d);
    timeline.push({
      pegs: { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] },
      msg: `Move Disk ${d}: Peg ${from} -> Peg ${to}`,
    });
    solve(n - 1, aux, from, to);
  };
  solve(numDisks, "A", "B", "C");
  return timeline;
}

export default function Topic1() {
  const [nDisks, setNDisks] = useState(3);
  const [stepIdx, setStepIdx] = useState(0);
  const timeline = useMemo(() => buildHanoiTimeline(nDisks), [nDisks]);
  const cur = timeline[Math.min(stepIdx, timeline.length - 1)];

  return (
    <RecursionLayout
      topicNumber={1}
      badgeText="BINARY RECURSION TREE · 2^N - 1 MOVES"
      title="Tower of Hanoi &"
      highlightWord="Recurrence Call Trees"
      subtitle="See how splitting a problem of size N into TWO subproblems of size N - 1 creates a binary recursion tree of 2^N - 1 total moves while consuming only O(N) stack height."
      rules={[
        { title: "Solve N-1 Subproblem", detail: "Treat the top N-1 disks as one abstract unit moved to Auxiliary peg first." },
        { title: "Exact Exponential Bound", detail: "Recurrence T(N) = 2T(N-1) + 1 always executes 2^N - 1 moves." },
        { title: "O(N) Space Surprise", detail: "Even with millions of moves for N=25, Call Stack never exceeds 25 frames." },
      ]}
      codeTitle="tower_of_hanoi.c"
      cCode={C_CODE}
      faqTitle="Topic 1 Mastery Check"
      faqSubtitle="Verify recurrence bounds and stack space of binary branching recursion"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 1: Tower of Hanoi Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic1_TowerOfHanoi.txt"
      teacherTopic="Tower of Hanoi & Recurrence Trees"
      mentorAdvice="Classic exam distinction: Number of tree NODES = Time Complexity (2^N), while Tree HEIGHT = Stack Space Complexity (N)!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Network className="w-5 h-5 text-sky-400" /> Interactive 3-Peg SVG Hanoi Simulator
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {[2, 3, 4].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => { setNDisks(d); setStepIdx(0); }}
                className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${nDisks === d ? "bg-sky-600 border-sky-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                {d} Disks ({(1 << d) - 1} moves)
              </button>
            ))}
            <button type="button" onClick={() => setStepIdx(0)} className="p-1.5 rounded-lg bg-slate-800 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((s) => Math.max(0, s - 1))} className="px-3 py-1 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= timeline.length - 1} onClick={() => setStepIdx((s) => Math.min(timeline.length - 1, s + 1))} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-sky-300">Move {stepIdx}/{timeline.length - 1}</span>
          </div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-emerald-300">{cur.msg}</div>

        <svg viewBox="0 0 600 220" className="w-full max-h-[250px] bg-slate-950 border border-slate-800 rounded-2xl">
          <rect x="40" y="185" width="520" height="10" rx="4" fill="#334155" />
          {["A", "B", "C"].map((pegName, pIdx) => {
            const cx = 130 + pIdx * 170;
            const disks = cur.pegs[pegName];
            return (
              <g key={pegName}>
                <rect x={cx - 4} y="55" width="8" height="130" rx="3" fill="#475569" />
                <text x={cx} y="210" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  Peg {pegName}
                </text>
                {disks.map((dSize, levelIdx) => {
                  const w = 28 + dSize * 22;
                  const y = 165 - levelIdx * 22;
                  const colors = ["#38bdf8", "#34d399", "#fbbf24", "#fb7185"];
                  return (
                    <g key={dSize}>
                      <rect x={cx - w / 2} y={y} width={w} height="18" rx="6" fill={colors[(dSize - 1) % colors.length]} />
                      <text x={cx} y={y + 13} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        {dSize}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </section>
    </RecursionLayout>
  );
}
