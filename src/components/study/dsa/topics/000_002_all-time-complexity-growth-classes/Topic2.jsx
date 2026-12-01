import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/LinearQuasilinearDemo.c?raw";

const SLUG = "000_002_all-time-complexity-growth-classes";

const CLASSES = [
  {
    badge: "O(n) · Linear",
    title: "Touches Every Element O(1) Times",
    cls: "border-indigo-500/40 bg-indigo-950/20 text-indigo-300",
    code: "for (int i = 0; i < n; i++) sum += arr[i];",
    ex: "Kadane's Max Subarray, Two-Pointer scan, Graph BFS/DFS O(V+E), Linear Search, KMP String Match, Counting Sort (when K = O(n)).",
    explain: "Doubling N strictly doubles work (2x). Notice bottom-up Build Heap is ALSO O(n), even though students confuse it with O(n log n)!",
  },
  {
    badge: "O(n log log n) · Near-Linear",
    title: "Prime Sieve Sweet Spot",
    cls: "border-cyan-500/40 bg-cyan-950/20 text-cyan-300",
    code: "for(p=2; p*p<=n; p++) if(!comp[p]) for(m=p*p; m<=n; m+=p) comp[m]=1;",
    ex: "Sieve of Eratosthenes for all primes <= N.",
    explain: "Because inner marking skips multiples of composite numbers, work shrinks from Harmonic O(n log n) to Prime Harmonic ∑(n/p) = O(n log log n)!",
  },
  {
    badge: "O(n log n) · Linearithmic",
    title: "N Elements Across log₂(N) Levels",
    cls: "border-violet-500/40 bg-violet-950/20 text-violet-300",
    code: "mergeSort(l, mid); mergeSort(mid+1, r); merge(l, mid, r);",
    ex: "Merge Sort, Heap Sort, Quick Sort (avg), Harmonic Sieve loop (j += i), FFT Convolution, Kruskal MST.",
    explain: "Every comparison-based sorting algorithm must spend at least Ω(n log n) worst-case comparisons because log2(n!) = Θ(n log n).",
  },
  {
    badge: "O(n √n) · N-Root-N",
    title: "Batching Linear + Square Root",
    cls: "border-purple-500/40 bg-purple-950/20 text-purple-300",
    code: "sortQueriesByBlock(L / BLOCK_SIZE, R); // Mo's Algorithm",
    ex: "Mo's Offline Range Queries (N ≈ Q), Block Sqrt DP, Factoring every number 1..N.",
    explain: "Safe up to N ≈ 200,000 inside 1 second (~8.9 × 10^7 ops). Sits cleanly between O(n log n) and O(n²).",
  },
];

export default function Topic2() {
  const [nScale, setNScale] = useState(100000);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={2} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={2}
        moduleLabel="Module 0.2 · Linear & Quasilinear Tiers"
        title={
          <>
            Linear &amp; Quasilinear Complexities:{" "}
            <span className="text-indigo-400">O(n), O(n log log n), O(n log n) &amp; O(n√n)</span>
          </>
        }
        subtitle="The workhorse tier of real-world systems, databases, compilers, and interview solutions — processing 100,000+ elements cleanly in milliseconds."
        badges={["O(n)", "O(n log log n)", "O(n log n)", "O(n√n)"]}
      />

      <TeacherDeskSection
        metaphorTitle="Conveyor Belt vs Post-Office ZIP Sorting"
        metaphorBody="Scanning every item once on a factory belt is O(n). Sorting mail by splitting bins in half recursively (`Merge Sort` / `Quick Sort`) pays O(n log n) — only ~17 passes for 100,000 letters! Even better, checking off prime multiples on a calendar grid (`Sieve of Eratosthenes`) is O(n log log n): just ~4.3 touches per cell even at N = 100,000!"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, why does Merge Sort take O(n log n) instead of O(n²)? It feels like dividing forever should cost a lot!",
          },
          {
            speaker: "Sukanta Sir",
            text: "Each halving cuts array length by 2! You can only cut 1,000,000 in half TWENTY times (`log2(10^6) ≈ 20`) before hitting size 1. Across those 20 levels, merging touches N items per level -> `20 * N` instead of `N * N` (`1,000,000 * N`)! That's a 50,000x speedup!",
          },
        ]}
      />

      {/* Live Comparison at N */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-indigo-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-indigo-300">
            Operation Count Comparison Across Linear &amp; Quasilinear Classes
          </h2>
          <div className="flex flex-wrap gap-2">
            {[1000, 10000, 100000, 1000000].map((v) => (
              <button
                key={v}
                onClick={() => setNScale(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  nScale === v
                    ? "bg-indigo-500/20 border-indigo-400 text-indigo-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                N = {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-indigo-300">O(N)</div>
            <div className="text-xl font-extrabold text-white mt-1">{nScale.toLocaleString()}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-cyan-300">O(N log log N)</div>
            <div className="text-xl font-extrabold text-white mt-1">
              {Math.round(nScale * Math.log2(Math.log2(nScale))).toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-violet-300">O(N log₂ N)</div>
            <div className="text-xl font-extrabold text-white mt-1">
              {Math.round(nScale * Math.log2(nScale)).toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-purple-300">O(N √N)</div>
            <div className="text-xl font-extrabold text-white mt-1">
              {Math.round(nScale * Math.sqrt(nScale)).toLocaleString()}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {CLASSES.map((c) => (
          <div key={c.badge} className={`rounded-2xl border p-6 space-y-3 ${c.cls}`}>
            <div className="text-xs font-mono uppercase font-bold">{c.badge}</div>
            <h3 className="text-lg font-bold text-white">{c.title}</h3>
            <pre className="text-xs font-mono text-cyan-200 bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto">
              {c.code}
            </pre>
            <p className="text-sm text-slate-300 leading-relaxed">{c.explain}</p>
            <p className="text-xs font-mono text-slate-400">
              <strong className="text-slate-200">Algorithms:</strong> {c.ex}
            </p>
          </div>
        ))}
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="LinearQuasilinearDemo.c"
        questions={questions}
        faqTitle="Topic 2 Mastery Quiz: Linear & Quasilinear Complexities (30 Questions)"
        faqSubtitle="O(n), O(n log log n), O(n log n), and O(n sqrt(n)) proofs and algorithm choices"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.2.2: Linear & Quasilinear Complexities"
      />
    </div>
  );
}
