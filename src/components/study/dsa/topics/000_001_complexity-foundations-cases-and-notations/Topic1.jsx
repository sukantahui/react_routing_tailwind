import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "./complexityShared";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/ExecutionCasesDemo.c?raw";

const SLUG = "000_001_complexity-foundations-cases-and-notations";

const CASES = [
  {
    id: "best",
    title: "Best Case",
    badge: "Minimum Operations",
    color: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10",
    searchEx: "Target = arr[0] -> 1 comparison -> Θ(1)",
    sortEx: "Insertion Sort on sorted array -> N - 1 comparisons -> Θ(N)",
    meaning: "What is the absolute luckiest valid input of size N? Useful as a floor, NEVER safe alone for production SLAs.",
  },
  {
    id: "avg",
    title: "Average Case",
    badge: "Expected E[T(N)]",
    color: "text-sky-300 border-sky-500/40 bg-sky-500/10",
    searchEx: "Uniform random hit -> (1+2+...+N)/N = (N+1)/2 -> Θ(N)",
    sortEx: "Quick Sort (random pivot) -> Θ(N log N)",
    meaning: "Weighted expectation assuming a probability distribution over inputs (or internal randomness like Hash/QuickSort).",
  },
  {
    id: "worst",
    title: "Worst Case",
    badge: "Guaranteed Ceiling",
    color: "text-rose-300 border-rose-500/40 bg-rose-500/10",
    searchEx: "Target missing or at arr[N-1] -> N comparisons -> Θ(N)",
    sortEx: "Naive Quick Sort on sorted array -> N(N-1)/2 -> Θ(N²)",
    meaning: "Hard upper guarantee against the nastiest possible valid input of size N. Interviews & judges test THIS case!",
  },
  {
    id: "amortized",
    title: "Amortized",
    badge: "Sequence Guarantee",
    color: "text-amber-300 border-amber-500/40 bg-amber-500/10",
    searchEx: "Dynamic Array Push: 1 resize costs N, next N-1 cost 1 -> Avg <= 3 writes -> O(1) amortized!",
    sortEx: "DSU Path Compression + Rank -> O(α(N)) amortized per query",
    meaning: "Average cost per operation over ANY worst-case sequence of M operations — zero probability needed!",
  },
];

export default function Topic1() {
  const [pushes, setPushes] = useState(16);
  const [selectedCase, setSelectedCase] = useState("amortized");

  // Simulate dynamic array doubling trace up to `pushes`
  const trace = [];
  let cap = 1;
  let totalOps = 0;
  for (let i = 1; i <= pushes; i++) {
    let cost = 1;
    let resized = false;
    if (i - 1 === cap) {
      cost += cap;
      cap *= 2;
      resized = true;
    }
    totalOps += cost;
    trace.push({ step: i, cost, cap, resized, cumAvg: (totalOps / i).toFixed(2) });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={1} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={1}
        moduleLabel="Module 0.1 · Execution Cases"
        title={
          <>
            Best, Average, Worst &amp; <span className="text-amber-400">Amortized</span> Complexity
          </>
        }
        subtitle="Why the EXACT same C function can take 1 step on one input, N steps on another, and why occasional O(N) vector resizes still achieve O(1) amortized cost without luck or probability."
        badges={["Best Case", "Average E[T]", "Worst Case", "Amortized O(1)"]}
      />

      <TeacherDeskSection
        metaphorTitle="Bank Account & Restaurant Buffet Analogy"
        metaphorBody="Imagine loading a delivery van. Best Case is delivering to house #1 right next to the depot. Worst Case is driving to the farthest house at the end of town. Average Case assumes random customer houses. Amortized Complexity is like paying a fixed ₹3 coin per push into a piggy bank: most pushes cost ₹1 and bank ₹2 spare coins; when the rare ₹N array-doubling bill arrives, your piggy bank already has enough saved coins to pay for it cleanly!"
        dialogue={[
          {
            speaker: "Abhronila",
            text: "Wait Sir — doesn't Big-O mean Worst Case, and Big-Omega mean Best Case?",
          },
          {
            speaker: "Sukanta Sir",
            text: "One of the biggest myths in Computer Science! Best/Average/Worst are SCENARIOS (which input you feed). Big-O / Omega / Theta are MATHEMATICAL BOUNDS you can write for ANY of those scenarios. For example, Insertion Sort's Best Case is Θ(N) AND its Worst Case is Θ(N²)!",
          },
        ]}
      />

      {/* Interactive 4-Case Explorer */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
          Compare All 4 Execution Case Types Side by Side
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CASES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCase(c.id)}
              className={`text-left rounded-xl p-4 border transition cursor-pointer ${
                selectedCase === c.id
                  ? c.color
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              <div className="text-xs font-mono uppercase opacity-80">{c.badge}</div>
              <div className="text-lg font-extrabold mt-0.5">{c.title}</div>
            </button>
          ))}
        </div>

        {(() => {
          const active = CASES.find((x) => x.id === selectedCase) || CASES[0];
          return (
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <div className="text-sm text-slate-200 leading-relaxed">{active.meaning}</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-cyan-400 font-bold">Search Example: </span>
                  <span className="text-slate-300">{active.searchEx}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-emerald-400 font-bold">Sort / DS Example: </span>
                  <span className="text-slate-300">{active.sortEx}</span>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Interactive Amortized Doubling Visualizer */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-amber-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300">
              Live Amortized Spike Simulator: Dynamic Array Doubling (`cap *= 2`)
            </h2>
            <p className="text-xs text-slate-400">
              Even when push #9 costs 9 writes and push #17 costs 17 writes, watch how the running average NEVER exceeds 3.00 → O(1) Amortized!
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[8, 16, 32].map((val) => (
              <button
                key={val}
                onClick={() => setPushes(val)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  pushes === val
                    ? "bg-amber-500/20 border-amber-400 text-amber-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                N = {val} pushes
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end gap-1.5 h-36 bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-x-auto">
          {trace.map((t) => {
            const pct = Math.min(100, (t.cost / pushes) * 100 + 8);
            return (
              <div key={t.step} className="flex flex-col items-center flex-1 min-w-[20px] h-full justify-end">
                <div className="text-[10px] font-mono text-slate-400 mb-1">{t.cost}</div>
                <div
                  style={{ height: `${pct}%` }}
                  className={`w-full rounded-t ${
                    t.resized ? "bg-rose-500/80 border border-rose-300" : "bg-emerald-500/70"
                  }`}
                  title={`Push #${t.step}: cost=${t.cost}, cap=${t.cap}, avg=${t.cumAvg}`}
                />
                <div className="text-[9px] font-mono text-slate-500 mt-1">{t.step}</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-mono">
          <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
            Total Writes across {pushes} pushes = {totalOps}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-300">
            Running Amortized Cost / Push = {(totalOps / pushes).toFixed(2)} (&lt;= 3 -&gt; O(1))
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-rose-500/30 text-rose-300">
            Red Bars = O(N) Resize Spikes (power of 2 boundaries)
          </span>
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="ExecutionCasesDemo.c"
        questions={questions}
        faqTitle="Topic 1 Mastery Quiz: Execution Cases & Amortized Analysis (30 Questions)"
        faqSubtitle="Best, Average, Worst & Amortized mechanics across Search, Sort, Hashing, and Dynamic Arrays"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.1.1: Execution Cases & Amortized Analysis"
      />
    </div>
  );
}
