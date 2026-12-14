import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import { GitBranch, AlertTriangle } from "lucide-react";

const SLUG = "000_000_how-to-calculate-time-complexity-easy-guide";

const CASES = [
  {
    id: "ifelse",
    title: "1. Inside if / else Branches",
    answer: "O(n²) — Worst Branch Wins!",
    code: `if (mode == 1) {
  for (int i = 0; i < n; i++) print(a[i]);   // Branch A: O(n)
} else {
  for (i = 0; i < n; i++)
    for (j = 0; j < n; j++) grid(i, j);      // Branch B: O(n²)
}`,
    why: "Either Branch A runs OR Branch B runs — never both! Since Time Complexity promises an upper bound for ANY valid input, take the slower branch: max(n, n²) = O(n²).",
  },
  {
    id: "early-break",
    title: "2. Loop with Early break / return (Linear Search)",
    answer: "Best Case O(1) · Worst Case O(n)",
    code: `for (int i = 0; i < n; i++) {
  if (arr[i] == target) return i; // Found immediately? Or missing?
}
return -1;`,
    why: "Best Case: target sits at arr[0] -> loop stops on step #1 -> O(1). Worst Case: target isn't in arr[] at all -> checks all n slots -> O(n). Unless stated otherwise, Big-O quotes the Worst Case: O(n).",
  },
  {
    id: "two-vars-add",
    title: "3. Two Separate Loops Over Different Arrays A[n] & B[m]",
    answer: "O(n + m) — Do NOT Drop m!",
    code: `for (int i = 0; i < n; i++) sumA += A[i];   // Runs n times
for (int j = 0; j < m; j++) sumB += B[j];   // Runs m times`,
    why: "Suppose n = 5 and m = 1,000,000! Since n and m are independent inputs, neither is guaranteed smaller than the other. Keep BOTH letters: O(n + m).",
  },
  {
    id: "two-vars-mult",
    title: "4. Loop Over m Nested Inside Loop Over n",
    answer: "O(n · m) — Multiply Distinct Dimensions",
    code: `for (int i = 0; i < n; i++) {          // n rows
  for (int j = 0; j < m; j++) {        // m columns
    sum += matrix[i][j];
  }
}`,
    why: "Walking an n × m rectangle visits n rows times m columns = n · m cells. Only becomes O(n²) if you know m == n!",
  },
  {
    id: "twopointer",
    title: "5. Trap: while Loop Nested Inside for (Two Pointers)",
    answer: "O(n) — NOT O(n²)!",
    code: `int l = 0;
for (int r = 0; r < n; r++) {
  sum += arr[r];
  while (sum > limit) {
    sum -= arr[l++]; // l ONLY moves right! Never resets to 0!
  }
}`,
    why: "Even though `while` is written inside `for`, look at pointer `l`: `l` starts at 0 and increments at most `n` total times across the ENTIRE program! r moves `n` steps + l moves at most `n` steps = max `2n` steps = O(n)!",
  },
];

export default function Topic2() {
  const [caseId, setCaseId] = useState("ifelse");
  const active = CASES.find((c) => c.id === caseId) || CASES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={2} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={2}
        moduleLabel="Module 0.0 · Branches, Break & Multi-Variable Rules"
        title={
          <>
            Handling <span className="text-cyan-400">if-else, Early Breaks</span> &amp; Multiple Variables
          </>
        }
        subtitle="Real functions rarely have only one lonely for-loop. Here is how to handle if-else choices, best vs worst breaks, separate sizes (n and m), and the famous sliding-window trap."
        badges={["if-else = max()", "O(n + m) vs O(n·m)", "Best vs Worst", "Two Pointers = O(n)"]}
      />

      <TeacherDeskSection
        metaphorTitle="Two Doors, Only One Walked — Wait, Which Door Is Longer?"
        metaphorBody="When you reach an if-else fork, you only walk through ONE branch per call. To safely estimate worst-case time complexity, assume traffic forces you down the SLOWER door! And when a program takes two arrays A[n] and B[m], never erase m — they might have completely different sizes!"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, why can't we write O(n) when scanning array A[n] followed by array B[m]? Isn't n + n just O(n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Only if BOTH arrays have length n! What if A has 3 students (n = 3) and B has all 50,000 voters in Barrackpore (m = 50,000)? Saying O(n) would claim only 3 steps when it actually took 50,000! Different inputs stay separate: O(n + m).",
          },
        ]}
      />

      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
          <GitBranch className="w-6 h-6" /> 5 Real-World Code Situations (Click to Inspect)
        </h2>

        <div className="flex flex-wrap gap-2">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                caseId === c.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-white">{active.title}</h3>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-extrabold">
              {active.answer}
            </span>
          </div>
          <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-200 overflow-x-auto leading-relaxed">
            {active.code}
          </pre>
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{active.why}</span>
          </div>
        </div>
      </section>

      <ComplexityTopicFooter />
    </div>
  );
}
