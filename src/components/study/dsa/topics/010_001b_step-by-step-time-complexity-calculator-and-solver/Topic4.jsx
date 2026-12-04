import React, { useState } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
  SmartRecurrenceSolver,
} from "./stepCalcShared";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/RecursiveComplexityDemo.c?raw";

const RECURSIVE_DEMOS = [
  {
    id: "fact",
    label: "1. Linear Subtraction: T(n) = T(n-1) + 1",
    code: "int fact(int n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}",
    steps: [
      "Step 1 (Write Recurrence): Base T(1) = 1; Recursive T(n) = T(n - 1) + 1",
      "Step 2 (Expand Twice): T(n) = [T(n - 2) + 1] + 1 = T(n - 2) + 2 = T(n - 3) + 3",
      "Step 3 (General k-th Step): T(n) = T(n - k) + k",
      "Step 4 (Base-Case Plug-In): Set n - k = 1 ⇒ k = n - 1 ⇒ T(n) = 1 + (n - 1) = n ⇒ Θ(n)!",
    ],
  },
  {
    id: "bsearch",
    label: "2. Binary Halving: T(n) = T(n/2) + 1",
    code: "int bsearch(int a[], int l, int r, int k) {\n  if (l > r) return -1;\n  int m = (l + r) / 2;\n  return (a[m]==k) ? m : (k<a[m] ? bsearch(a,l,m-1,k) : bsearch(a,m+1,r,k));\n}",
    steps: [
      "Step 1 (Write Recurrence): Only ONE half recurses + O(1) work ⇒ T(n) = T(n/2) + 1",
      "Step 2 (Expand Twice): T(n) = [T(n/4) + 1] + 1 = T(n/4) + 2 = T(n/8) + 3",
      "Step 3 (General k-th Step): T(n) = T(n / 2^k) + k",
      "Step 4 (Base-Case Plug-In): Set n / 2^k = 1 ⇒ k = log₂(n) ⇒ T(n) = 1 + log₂(n) ⇒ Θ(log n)!",
    ],
  },
  {
    id: "mergesort",
    label: "3. Divide & Merge: T(n) = 2T(n/2) + n",
    code: "void mergeSort(int a[], int l, int r) {\n  if (l >= r) return;\n  int m = (l + r)/2;\n  mergeSort(a, l, m);\n  mergeSort(a, m+1, r);\n  merge(a, l, m, r); // O(n)!\n}",
    steps: [
      "Step 1 (Write Recurrence): Two half calls + O(n) merge ⇒ T(n) = 2T(n/2) + n",
      "Step 2 (Expand Twice): T(n) = 2[2T(n/4) + n/2] + n = 4T(n/4) + n + n = 8T(n/8) + 3n",
      "Step 3 (General k-th Step): T(n) = 2^k · T(n / 2^k) + k · n  (Notice EVERY tree level sums to n!)",
      "Step 4 (Base-Case Plug-In): Set n / 2^k = 1 ⇒ k = log₂(n) ⇒ n·T(1) + n·log₂(n) ⇒ Θ(n log n)!",
    ],
  },
  {
    id: "treeleaf",
    label: "4. Two-Branch O(1): T(n) = 2T(n/2) + 1",
    code: "int sumTree(int a[], int l, int r) {\n  if (l == r) return a[l];\n  int m = (l + r)/2;\n  return sumTree(a, l, m) + sumTree(a, m+1, r);\n}",
    steps: [
      "Step 1 (Write Recurrence): Two half calls + ONLY O(1) add ⇒ T(n) = 2T(n/2) + 1",
      "Step 2 (Expand Twice): T(n) = 2[2T(n/4)+1] + 1 = 4T(n/4) + 2 + 1",
      "Step 3 (General k-th Step): T(n) = 2^k · T(n / 2^k) + (1 + 2 + 4 + ... + 2^(k-1)) = 2^k·T(n/2^k) + (2^k - 1)",
      "Step 4 (Base-Case Plug-In): Set 2^k = n ⇒ T(n) = n·1 + (n - 1) = 2n - 1 ⇒ Θ(n) (NOT n log n!)",
    ],
  },
  {
    id: "hanoi",
    label: "5. Exponential Branch: T(n) = 2T(n-1) + 1",
    code: "void hanoi(int n, char src, char aux, char dst) {\n  if (n == 0) return;\n  hanoi(n-1, src, dst, aux);\n  moveDisk(src, dst);\n  hanoi(n-1, aux, src, dst);\n}",
    steps: [
      "Step 1 (Write Recurrence): TWO calls of size (n - 1) + 1 move ⇒ T(n) = 2T(n - 1) + 1",
      "Step 2 (Expand Twice): T(n) = 2[2T(n-2)+1] + 1 = 4T(n-2) + 3 = 8T(n-3) + 7",
      "Step 3 (General k-th Step): T(n) = 2^k · T(n - k) + (2^k - 1)",
      "Step 4 (Base-Case Plug-In): Set n - k = 0 ⇒ k = n ⇒ T(n) = 0 + (2^n - 1) ⇒ Θ(2ⁿ)!",
    ],
  },
];

export default function Topic4() {
  const [recId, setRecId] = useState("mergesort");
  const [stepShown, setStepShown] = useState(4);

  const active = RECURSIVE_DEMOS.find((r) => r.id === recId) || RECURSIVE_DEMOS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={4} />

      <StepCalcHeader
        topicIndex={4}
        title={
          <>
            Calculating Recursive Algorithms:{" "}
            <span className="text-violet-400">4-Step Unrolling</span> &amp; Recursion Trees
          </>
        }
        subtitle="Turn any recursive C function into its recurrence equation T(n), expand it step-by-step to k iterations, plug in the base case, and simplify cleanly to Θ(n), Θ(log n), Θ(n log n), or Θ(2ⁿ)."
        badges={["Write T(n)", "Unroll Twice", "General k-th Form", "Base-Case Solve"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Russian Matryoshka Dolls + Cost Sticky Notes"
        metaphorBody="When solving recursion by hand, NEVER trace f(4) -> f(3) -> ... chaotically in your head! Instead peel off ONE layer at a time (T(n) -> T(n-1) -> T(n-2) or T(n/2) -> T(n/4)), write how many dolls are open at depth k, and count work per depth!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, BOTH sumTree (2T(n/2) + 1) and mergeSort (2T(n/2) + n) split in half TWICE! Why does one take Θ(n) and the other Θ(n log n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Look at Step 3 of unrolling! In sumTree, level 0 costs 1, level 1 costs 2, ..., leaves cost n: 1+2+4+...+n = 2n - 1 = Θ(n)! In mergeSort, EVERY level costs a full n merge: n + n + ... across log₂(n) levels = Θ(n log n)! Look at the non-recursive + f(n) term every single time!",
          },
        ]}
      />

      {/* Interactive 4-Step Recursion Unroller */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-violet-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-violet-300">
              Interactive 4-Step Recurrence Unrolling Workbench
            </h2>
            <p className="text-xs text-slate-400">
              Select a recursive C pattern and step forward (Step 1 → Step 4) to derive its exact Θ(...) complexity!
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <button
                key={s}
                onClick={() => setStepShown(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  stepShown === s
                    ? "bg-violet-500/20 border-violet-400 text-violet-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Show Steps 1–{s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {RECURSIVE_DEMOS.map((r) => (
            <button
              key={r.id}
              onClick={() => setRecId(r.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                recId === r.id
                  ? "bg-violet-500/20 border-violet-400 text-violet-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <pre className="text-xs sm:text-sm font-mono text-cyan-200 bg-slate-950 p-5 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
            {active.code}
          </pre>

          <div className="space-y-2.5">
            {active.steps.slice(0, stepShown).map((st, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border text-xs sm:text-sm font-mono ${
                  idx === 3
                    ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-200"
                }`}
              >
                {st}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SmartRecurrenceSolver />

      <StepCalcFooter
        currentTopicIndex={4}
        demoCode={demoCode}
        codeTitle="RecursiveComplexityDemo.c"
        questions={questions}
        faqTitle="Topic 4 Practice Quiz: Recursive Time Complexity Derivation (30 Questions)"
        faqSubtitle="Translating C recursion into T(n), step unrolling, level sums, Fibonacci golden ratio, and traps"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 4: Recursive Algorithms"
      />
    </div>
  );
}
