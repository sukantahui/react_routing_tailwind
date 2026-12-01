import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/RecurrenceAmortizedDemo.c?raw";

const SLUG = "000_003_specialized-and-theoretical-complexity-types";

const RECURRENCES = [
  {
    eq: "T(n) = T(n/2) + O(1)",
    algo: "Binary Search, AVL Lookup",
    watershed: "n^(log₂ 1) = n⁰ = 1",
    rule: "Master Case 2 (f(n) == W(n))",
    result: "Θ(log n)",
  },
  {
    eq: "T(n) = 2T(n/2) + O(1)",
    algo: "Sum Tree / Heap Build Intuition",
    watershed: "n^(log₂ 2) = n¹ = n",
    rule: "Master Case 1 (Leaves win)",
    result: "Θ(n)",
  },
  {
    eq: "T(n) = 2T(n/2) + O(n)",
    algo: "Merge Sort, Avg QuickSort",
    watershed: "n^(log₂ 2) = n",
    rule: "Master Case 2 (Balanced levels)",
    result: "Θ(n log n)",
  },
  {
    eq: "T(n) = 3T(n/2) + O(n)",
    algo: "Karatsuba Integer Multiply",
    watershed: "n^(log₂ 3) ≈ n^1.585",
    rule: "Master Case 1 (Leaves win)",
    result: "Θ(n^1.585)",
  },
  {
    eq: "T(n) = 2T(n/2) + O(n²)",
    algo: "Root-heavy Combine",
    watershed: "n^(log₂ 2) = n < n²",
    rule: "Master Case 3 (Root wins)",
    result: "Θ(n²)",
  },
  {
    eq: "T(n) = T(n-1) + O(n)",
    algo: "QuickSort Worst Case / Selection",
    watershed: "N/A (Subtraction!)",
    rule: "Unroll: n + (n-1) + ... + 1",
    result: "Θ(n²)",
  },
  {
    eq: "T(n) = 2T(n-1) + O(1)",
    algo: "Tower of Hanoi",
    watershed: "N/A (Subtraction!)",
    rule: "Branch factor 2 across depth n",
    result: "Θ(2ⁿ)",
  },
];

export default function Topic1() {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const active = RECURRENCES[selectedIdx];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={1} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={1}
        moduleLabel="Module 0.3 · Recurrence & Amortized"
        title={
          <>
            Recurrence (<span className="text-cyan-400">Master Theorem</span>) &amp;{" "}
            <span className="text-amber-400">Amortized</span> Complexities
          </>
        }
        subtitle="Master all 3 Master Theorem cases (and where Master Theorem fails on subtraction recurrences!) alongside the 3 classic Amortized proof techniques: Aggregate, Banker's Accounting, and Potential Energy."
        badges={["Master Theorem", "Recursion Trees", "Aggregate", "Accounting", "Potential Φ"]}
      />

      <TeacherDeskSection
        metaphorTitle="Leaf Explosion vs Root Combining (Tug-of-War)"
        metaphorBody="Every recursive divide-and-conquer function `T(n) = a·T(n/b) + f(n)` is a tug-of-war between two forces: the bottom LEAF nodes multiplying as `n^(log_b a)` vs the top ROOT combine cost `f(n)`. Case 1: leaves win. Case 3: root wins. Case 2: exact tie across all `log n` levels, so multiply by `log n`!"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, can I use Master Theorem on `T(n) = T(n - 1) + n` with `a = 1`?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Careful! Master Theorem ONLY handles DIVISION `n / b` (because dividing shrinks to 1 in `log_b n` steps). Subtraction `n - 1` takes `n` steps! Unrolling `T(n - 1) + n` gives `n + (n - 1) + ... + 1 = Θ(n²)`, and `2·T(n - 1) + 1` explodes to `Θ(2ⁿ)`!",
          },
        ]}
      />

      {/* Interactive Recurrence Inspector */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
          Interactive Recurrence Classification Cheat Table
        </h2>
        <div className="flex flex-wrap gap-2">
          {RECURRENCES.map((r, i) => (
            <button
              key={r.eq}
              onClick={() => setSelectedIdx(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                selectedIdx === i
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {r.eq}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div>
            <div className="text-slate-400">Algorithm Example</div>
            <div className="text-sm font-bold text-white mt-1">{active.algo}</div>
          </div>
          <div>
            <div className="text-slate-400">Watershed W(n)</div>
            <div className="text-sm font-bold text-sky-300 mt-1">{active.watershed}</div>
          </div>
          <div>
            <div className="text-slate-400">Classification Rule</div>
            <div className="text-sm font-bold text-amber-300 mt-1">{active.rule}</div>
          </div>
          <div>
            <div className="text-slate-400">Tight Complexity</div>
            <div className="text-xl font-extrabold text-emerald-300 mt-0.5">{active.result}</div>
          </div>
        </div>
      </section>

      {/* 3 Amortized Techniques */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-5 space-y-2">
          <h3 className="font-bold text-emerald-300">1. Aggregate Method</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Compute worst-case total cost <code className="font-mono">T(M)</code> of M operations combined, then divide by M.
            Ex: Binary counter M increments flip <code className="font-mono">&lt; 2M</code> bits total → <code className="font-mono">2M/M = O(1)</code>!
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-amber-500/30 p-5 space-y-2">
          <h3 className="font-bold text-amber-300">2. Accounting (Banker&apos;s) Method</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Charge every cheap op extra virtual coins (credit). Never let total banked credit go negative!
            Ex: Charge ₹3 per <code>pushBack</code>: spend ₹1, bank ₹2 so every <code>realloc</code> copy is prepaid!
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-violet-500/30 p-5 space-y-2">
          <h3 className="font-bold text-violet-300">3. Potential (Physicist&apos;s) Method</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Track global state energy <code className="font-mono">Φ(D)</code>: amortized cost = <code className="font-mono">c_i + Φ(D_i) - Φ(D_&#123;i-1&#125;)</code>.
            Cleanly proves Two-Stack Queue O(1) and Splay Trees O(log N)!
          </p>
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="RecurrenceAmortizedDemo.c"
        questions={questions}
        faqTitle="Topic 1 Mastery Quiz: Recurrence & Amortized Analysis (30 Questions)"
        faqSubtitle="Master Theorem 3 cases, gaps, subtraction recurrences, and Aggregate/Accounting/Potential methods"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.3.1: Recurrence & Amortized Analysis"
      />
    </div>
  );
}
