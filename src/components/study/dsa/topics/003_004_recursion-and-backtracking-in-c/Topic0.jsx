import React, { useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { Layers, SkipBack, SkipForward, RotateCcw } from "lucide-react";

const C_CODE = `#include <stdio.h>

// Standard Recursion: builds N stack frames before multiplying on unwind
long long factStack(int n) {
    if (n <= 1) return 1; // Mandatory Base Case!
    return n * factStack(n - 1);
}

// Tail Recursion: accumulator passes answer downward (O(1) stack with -O2!)
long long factTail(int n, long long acc) {
    if (n <= 1) return acc;
    return factTail(n - 1, n * acc);
}

int main(void) {
    printf("Standard 5! = %lld\\n", factStack(5));
    printf("Tail     5! = %lld\\n", factTail(5, 1));
    return 0;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "What causes a Segmentation Fault (Stack Overflow) in a C recursive function?",
    shortAnswer: "Missing base case or recursive call failing to shrink parameters strictly toward the base case.",
    explanation: "Each nested call pushes parameters + return address onto the fixed ~1–8 MB C Call Stack until stack memory exhausts.",
  },
  {
    level: "moderate",
    question: "Why can an optimizing C compiler (`gcc -O2`) execute `factTail(n, acc)` in O(1) stack space?",
    shortAnswer: "Because the recursive call is the VERY LAST operation (Tail Call), allowing gcc to reuse the existing stack frame via a jump.",
    explanation: "Standard `n * fact(n - 1)` MUST keep `n` saved on the stack waiting for return multiplication, whereas tail recursion passes `n * acc` directly downward.",
  },
  {
    level: "moderate",
    question: "What is the Call Stack space complexity of `factStack(n)` vs naive `fib(n)`?",
    shortAnswer: "Both use O(n) stack space — max depth at any moment is n, even though naive `fib(n)` makes O(2^n) total calls.",
    explanation: "Finished left-branch frames pop before right branches execute, capping peak live stack frames at O(n).",
  },
];

const NOTE = `RECURSION TOPIC 0: CALL STACK MECHANICS IN C
- Two mandatory laws: (1) Base Case halts recursion, (2) Progress Step shrinks problem toward Base Case.
- Memory Cost: Space Complexity = Max Depth of Call Stack (NOT total calls!).
- Standard vs Tail Recursion: 'return n * f(n-1)' waits to multiply on unwind; 'return f(n-1, n*acc)' enables Tail-Call Optimization (O(1) stack).`;

export default function Topic0() {
  const [nVal, setNVal] = useState(4);
  const [step, setStep] = useState(0);

  // Build exact stack push + unwind timeline for fact(nVal)
  const timeline = [];
  for (let i = nVal; i >= 1; i--) {
    const frames = [];
    for (let k = nVal; k >= i; k--) frames.push({ arg: k, waiting: k > i ? `${k} * fact(${k - 1})` : k === 1 ? "BASE: return 1" : "calling..." });
    timeline.push({
      phase: i === 1 ? "BASE HIT" : "PUSH",
      desc: i === 1 ? `Reached base case fact(1) -> returns 1 upward!` : `Called fact(${i}): pushed stack frame n=${i}`,
      frames,
      retVal: i === 1 ? 1 : null,
    });
  }
  let prod = 1;
  for (let i = 2; i <= nVal; i++) {
    prod *= i;
    const frames = [];
    for (let k = nVal; k >= i; k--) frames.push({ arg: k, waiting: k === i ? `returns ${prod}` : `${k} * fact(${k - 1})` });
    timeline.push({
      phase: "UNWIND",
      desc: `Unwinding frame n=${i}: ${i} * ${prod / i} = ${prod}`,
      frames,
      retVal: prod,
    });
  }

  const cur = timeline[Math.min(step, timeline.length - 1)];

  return (
    <RecursionLayout
      topicNumber={0}
      badgeText="CALL STACK FRAMES · UNWIND · TAIL RECURSION"
      title="Recursion Mechanics &"
      highlightWord="C Call Stack Frames"
      subtitle="Visualize how every recursive call pushes a fresh Stack Frame (local variables + return address) and unwinds bottom-up in LIFO order."
      rules={[
        { title: "Base Case + Progress", detail: "Every valid recursion requires a reachable Base Case AND strictly smaller subproblem arguments." },
        { title: "Space = Max Tree Depth", detail: "Stack frames pop when calls return, so memory equals max active chain depth, never total tree nodes!" },
        { title: "Pre vs Post Work", detail: "Code BEFORE the recursive call runs going DOWN; code AFTER the call runs UNWINDING UP." },
      ]}
      codeTitle="call_stack_and_tail_recursion.c"
      cCode={C_CODE}
      faqTitle="Topic 0 Mastery Check"
      faqSubtitle="Verify Stack Frames, Space Complexity, and Tail Call Optimization"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 0: Call Stack Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic0_CallStack.txt"
      teacherTopic="Recursion Call Stack Mechanics"
      mentorAdvice="Always draw vertical Stack Boxes on paper when tracing recursion! Whatever sits after the recursive line stays frozen inside the frame until every child call returns."
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" /> Interactive Factorial Call Stack Simulator (`fact({nVal})`)
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {[3, 4, 5].map((nv) => (
              <button
                key={nv}
                type="button"
                onClick={() => { setNVal(nv); setStep(0); }}
                className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${nVal === nv ? "bg-sky-600 border-sky-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                n = {nv}
              </button>
            ))}
            <button type="button" onClick={() => setStep(0)} className="p-1.5 rounded-lg bg-slate-800 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))} className="px-3 py-1 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={step >= timeline.length - 1} onClick={() => setStep((s) => Math.min(timeline.length - 1, s + 1))} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-sky-300">{step + 1}/{timeline.length}</span>
          </div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs font-mono text-amber-300">
          [{cur.phase}] {cur.desc}
        </div>

        <div className="flex flex-col-reverse gap-2 bg-slate-950 border border-slate-800 rounded-2xl p-5 min-h-[210px]">
          {cur.frames.map((f, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border font-mono text-xs flex items-center justify-between ${
                idx === cur.frames.length - 1
                  ? "bg-sky-950/70 border-sky-400 text-white font-bold"
                  : "bg-slate-900 border-slate-800 text-slate-300"
              }`}
            >
              <span>Frame fact(n = {f.arg})</span>
              <span className="text-emerald-300">{f.waiting}</span>
            </div>
          ))}
        </div>
      </section>
    </RecursionLayout>
  );
}
