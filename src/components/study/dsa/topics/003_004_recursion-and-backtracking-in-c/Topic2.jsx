import React, { useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { GitBranch, SkipBack, SkipForward } from "lucide-react";

const C_CODE = `#include <stdio.h>

// Template 1: Choose / Skip Subsets (2^n leaves)
void subsets(int arr[], int n, int idx, int path[], int pLen) {
    if (idx == n) {
        printf("{ ");
        for (int i = 0; i < pLen; i++) printf("%d ", path[i]);
        printf("}\\n");
        return;
    }
    path[pLen] = arr[idx];                   // CHOOSE arr[idx]
    subsets(arr, n, idx + 1, path, pLen + 1);
    subsets(arr, n, idx + 1, path, pLen);    // BACKTRACK (SKIP) simply overwrites pLen!
}

// Template 2: Swap Permutations (n! leaves)
void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
void permute(int arr[], int start, int n) {
    if (start == n) {
        for (int i = 0; i < n; i++) printf("%d ", arr[i]);
        printf("\\n");
        return;
    }
    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]); // Try choice i
        permute(arr, start + 1, n);
        swap(&arr[start], &arr[i]); // BACKTRACK (Undo swap!)
    }
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "Why MUST `permute()` call `swap(&arr[start], &arr[i])` a second time AFTER returning from `permute(arr, start + 1, n)`?",
    shortAnswer: "Because C passes `arr` by pointer (in-place mutation); failing to undo the swap corrupts all remaining sibling branches.",
    explanation: "Backtracking restores shared mutable state cleanly before advancing the `for` loop to try the next choice.",
  },
  {
    level: "basic",
    question: "How many leaf subsets vs full permutations exist for an N-element set?",
    shortAnswer: "2^N subsets vs N! permutations.",
    explanation: "Subsets make N independent binary Choose/Skip decisions (`2^N`); Permutations arrange N distinct choices in order (`N!`).",
  },
];

const NOTE = `RECURSION TOPIC 2: BACKTRACKING DECISION TREES
- Choose -> Explore -> Undo (Backtrack) is the universal template across Subsets, Permutations & Graphs.
- Array parameters in C decay to pointers, so any swap/push done before recursion MUST be undone immediately afterward.`;

const SUBSET_STEPS = [
  { path: "[]", idx: 0, msg: "Root {}: Evaluate element 1 -> Branch LEFT (Choose 1) or RIGHT (Skip 1)." },
  { path: "[1]", idx: 1, msg: "Include 1 -> Now evaluate element 2." },
  { path: "[1, 2]", idx: 2, msg: "Include 2 -> Evaluate element 3." },
  { path: "[1, 2, 3]", idx: 3, msg: "LEAF REACHED! Print {1, 2, 3} -> Backtrack (pop 3)!" },
  { path: "[1, 2]", idx: 3, msg: "Skipped 3 -> Print {1, 2} -> Backtrack all the way back to [1], pop 2!" },
  { path: "[1, 3]", idx: 3, msg: "Skipped 2, Chose 3 -> Print {1, 3} -> Backtrack to root {}, pop 1!" },
  { path: "[2, 3]", idx: 3, msg: "Right Subtree (Skipped 1): explores {2,3}, {2}, {3}, and empty {} (8 subsets total)!" },
];

export default function Topic2() {
  const [step, setStep] = useState(0);
  const st = SUBSET_STEPS[step];

  return (
    <RecursionLayout
      topicNumber={2}
      badgeText="CHOOSE / EXPLORE / UNDO · SUBSETS (2^N) · PERMUTATIONS (N!)"
      title="Backtracking Trees:"
      highlightWord="Subsets & Permutations"
      subtitle="Master the 3-step Backtracking mantra: Make a choice, recurse deeper, and ALWAYS undo the choice when unwinding back up."
      rules={[
        { title: "Choose -> Explore -> Undo", detail: "Undo shared array/grid modifications cleanly after every recursive return." },
        { title: "Subsets vs Permutations", detail: "Subsets advance index (`idx + 1`) to avoid order duplicates; Permutations swap `start..n-1`." },
        { title: "Pass Index or Copy Length", detail: "Keeping `pLen` by value avoids explicit pop in Subset arrays!" },
      ]}
      codeTitle="subsets_and_permutations.c"
      cCode={C_CODE}
      faqTitle="Topic 2 Mastery Check"
      faqSubtitle="Verify Choose/Skip trees, state restoration, and leaf counts"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 2: Backtracking Templates Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic2_SubsetsPermutations.txt"
      teacherTopic="Subsets & Permutations Backtracking"
      mentorAdvice="Whenever your backtracking output repeats duplicate garbage or misses branches, check line 1 after the recursive call: did you forget to UNDO your modification?"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-sky-400" /> Subset Decision Tree Tracer (`[1, 2, 3]`)
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <button type="button" disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))} className="px-3 py-1 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={step >= SUBSET_STEPS.length - 1} onClick={() => setStep((s) => Math.min(SUBSET_STEPS.length - 1, s + 1))} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs flex flex-wrap justify-between gap-2">
          <span className="text-emerald-300 font-bold">Current Path: {st.path}</span>
          <span className="text-amber-300">{st.msg}</span>
        </div>

        <svg viewBox="0 0 640 220" className="w-full max-h-[240px] bg-slate-950 border border-slate-800 rounded-2xl">
          {[
            [320, 30, 170, 90], [320, 30, 470, 90],
            [170, 90, 95, 150], [170, 90, 245, 150],
            [470, 90, 395, 150], [470, 90, 545, 150],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth="2" />
          ))}
          {[
            { x: 320, y: 30, t: "{}" },
            { x: 170, y: 90, t: "{1}" }, { x: 470, y: 90, t: "skip 1" },
            { x: 95, y: 150, t: "{1,2}" }, { x: 245, y: 150, t: "{1}" },
            { x: 395, y: 150, t: "{2}" }, { x: 545, y: 150, t: "{}" },
          ].map((n, i) => (
            <g key={i} transform={`translate(${n.x}, ${n.y})`}>
              <rect x="-32" y="-14" width="64" height="28" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
              <text textAnchor="middle" dominantBaseline="central" fill="#e2e8f0" fontSize="11" fontFamily="monospace" fontWeight="bold">{n.t}</text>
            </g>
          ))}
          <text x="320" y="198" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            Level 3 adds Choose/Skip(3) yielding 8 Leaf Subsets: &#123;1,2,3&#125;, &#123;1,2&#125;, &#123;1,3&#125;, &#123;1&#125;, &#123;2,3&#125;, &#123;2&#125;, &#123;3&#125;, &#123;&#125;
          </text>
        </svg>
      </section>
    </RecursionLayout>
  );
}
