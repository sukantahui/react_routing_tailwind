import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/OptimizationCaseStudiesDemo.c?raw";

const SLUG = "000_003_specialized-and-theoretical-complexity-types";

const UPGRADES = [
  {
    id: "fib",
    title: "Case 1: Fibonacci F(N)",
    steps: [
      { gen: "v1 · Naive Recursion", time: "O(1.618ⁿ)", space: "O(N) stack", n50: "~125 sec (10^10 calls)", tip: "Recomputes identical subproblems exponentially!" },
      { gen: "v2 · 1D Memo / Tabulation", time: "O(N)", space: "O(N) array", n50: "50 steps (< 1 µs)", tip: "Cache every state once in `dp[N+1]`." },
      { gen: "v3 · Rolling 2-Var DP", time: "O(N)", space: "O(1) scalars", n50: "50 steps, 32 B RAM", tip: "Only last 2 values (`a`, `b`) ever needed!" },
      { gen: "v4 · 2×2 Matrix Power", time: "O(log N)", space: "O(1) scalars", n50: "6 steps (handles N=10¹⁸!)", tip: "Binary Exponentiation over `[[1,1],[1,0]]`!" },
    ],
  },
  {
    id: "twosum",
    title: "Case 2: Two-Sum (Unsorted)",
    steps: [
      { gen: "v1 · Nested Pair Loops", time: "O(N²)", space: "O(1)", n50: "10¹⁰ ops at N=10⁵ (TLE!)", tip: "Checks every `(i, j)` pair blindly." },
      { gen: "v2 · Sort + Two Pointers", time: "O(N log N)", space: "O(1) / O(log N)", n50: "~1.7×10⁶ ops (~5ms)", tip: "Sorts once, then narrows `l++` / `r--`." },
      { gen: "v3 · Hash Map Complement", time: "O(N) avg", space: "O(N) map", n50: "~10⁵ ops (~1ms)", tip: "Trades O(N) RAM for O(1) complement lookup!" },
    ],
  },
  {
    id: "rangesum",
    title: "Case 3: Range Sum Queries [L..R]",
    steps: [
      { gen: "v1 · Loop Per Query", time: "O(Q · N)", space: "O(1)", n50: "10¹⁰ ops at N,Q=10⁵ (TLE)", tip: "Re-adds same middle elements Q times!" },
      { gen: "v2 · Static Prefix Sum", time: "O(N + Q)", space: "O(N)", n50: "2×10⁵ ops (~1ms!)", tip: "`pref[R+1] - pref[L]` answers any static range in O(1)!" },
      { gen: "v3 · Fenwick / SegTree (Mutable)", time: "O((N+Q) log N)", space: "O(N)", n50: "~3.4×10⁶ ops (~6ms)", tip: "Supports BOTH point updates AND range queries fast!" },
    ],
  },
];

export default function Topic3() {
  const [caseId, setCaseId] = useState("fib");
  const activeCase = UPGRADES.find((u) => u.id === caseId) || UPGRADES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={3} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={3}
        moduleLabel="Module 0.3 · Optimization Playbook"
        title={
          <>
            Complexity Upgrades:{" "}
            <span className="text-emerald-400">O(2ⁿ) &amp; O(n²) → O(n log n), O(n) &amp; O(log n)</span>
          </>
        }
        subtitle="Real algorithms evolve through complexity breakthroughs — watch side-by-side refactorings across Fibonacci, Two-Sum, and Range Queries using DP, Hashing, Two Pointers, Prefix Sums, and Matrix Power."
        badges={["Space-Time Trade-offs", "Prefix Sums", "Monotonic Stack", "Binary Search Answer"]}
      />

      <TeacherDeskSection
        metaphorTitle="From Carrying Buckets One-by-One to Laying a Pipeline"
        metaphorBody="When optimizing slow code, look for TWO smells: (1) Repeating identical work (`Fibonacci` / `Range Sum` -> fix with Memoization, Prefix Sums, or Monotonic Stacks), and (2) Brute-forcing unsorted searches inside an inner loop (fix with Hashing O(1) or Sorting + Binary Search / Two Pointers O(log N))."
        dialogue={[
          {
            speaker: "Debangshu",
            text: "Sir, when I optimize from O(N²) to O(N) using a Hash Map or Prefix Sum, does memory ALWAYS go up to O(N)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Often yes — that classic pattern is a **Space-Time Trade-Off**! Yet sometimes clever structure gives you BOTH: Boyer-Moore Majority Vote, Kadane's Max Subarray, and Two-Pointer Trapping Rain Water hit `O(N)` Time AND `O(1)` Auxiliary Space simultaneously!",
          },
        ]}
      />

      {/* Interactive Generational Optimization Viewer */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
            Interactive Generational Complexity Upgrade Explorer
          </h2>
          <div className="flex flex-wrap gap-2">
            {UPGRADES.map((u) => (
              <button
                key={u.id}
                onClick={() => setCaseId(u.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  caseId === u.id
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                    : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                }`}
              >
                {u.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeCase.steps.map((st, idx) => (
            <div
              key={st.gen}
              className={`rounded-xl border p-4 space-y-2 ${
                idx === activeCase.steps.length - 1
                  ? "bg-emerald-950/30 border-emerald-500/50"
                  : "bg-slate-950 border-slate-800"
              }`}
            >
              <div className="text-xs font-mono font-bold text-cyan-300">{st.gen}</div>
              <div className="text-lg font-mono font-extrabold text-white">Time: {st.time}</div>
              <div className="text-xs font-mono text-indigo-300">Space: {st.space}</div>
              <div className="text-xs font-mono text-amber-300">Scale: {st.n50}</div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">{st.tip}</p>
            </div>
          ))}
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="OptimizationCaseStudiesDemo.c"
        questions={questions}
        faqTitle="Topic 3 Mastery Quiz: Optimization Case Studies & Complexity Upgrades (30 Questions)"
        faqSubtitle="DP, Prefix Sums, Difference Arrays, Monotonic Stacks/Deques, Bit Tries, and Systems Profiling"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.3.3: Optimization Case Studies"
      />
    </div>
  );
}
