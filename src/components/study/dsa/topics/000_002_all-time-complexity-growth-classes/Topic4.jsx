import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
  factorialApprox,
  formatOps,
  formatDuration,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/CombinatorialExplosionDemo.c?raw";

const SLUG = "000_002_all-time-complexity-growth-classes";

const EXPLOSIONS = [
  {
    badge: "O(2ⁿ) & O(φⁿ) · Exponential",
    cls: "border-rose-500/40 bg-rose-950/20 text-rose-300",
    code: "for (int mask = 0; mask < (1 << n); mask++) ... // 2^n subsets",
    ex: "Power Set (all subsets), Naive Fibonacci (1.618^n), Tower of Hanoi (2^n - 1), 0/1 Knapsack Brute Force.",
    note: "+1 element DOUBLES work! Safe up to N <= 25..26 (~1 sec). Beyond N = 30, Memoization / DP / Meet-in-the-Middle is mandatory!",
  },
  {
    badge: "O(3ⁿ) · Ternary / Submask Exponential",
    cls: "border-pink-500/40 bg-pink-950/20 text-pink-300",
    code: "for(m=0; m<(1<<n); m++) for(s=m; s; s=(s-1)&m) ... // Exact 3^n!",
    ex: "Iterating all submasks of all masks (Subset DP), assigning N tasks across 3 states without pruning.",
    note: "Safe up to N <= 15..16 (3^16 = 43M ops). Each +1 multiplies time by 3x!",
  },
  {
    badge: "O(n!) · Factorial",
    cls: "border-red-500/40 bg-red-950/20 text-red-300",
    code: "void permute(int idx, int n) { for(j=idx; j<n; j++) permute(idx+1, n); }",
    ex: "Generating all permutations, Brute-Force TSP (Traveling Salesperson), unpruned N-Queens.",
    note: "Safe up to N <= 11 (11! = 39.9M ops). Held-Karp Bitmask DP drops TSP from O(N!) to O(N² · 2ⁿ)!",
  },
  {
    badge: "O(nⁿ) · Super-Exponential",
    cls: "border-red-700/50 bg-red-950/30 text-red-200",
    code: "// N nested choices where EVERY slot allows all N values freely -> N^N",
    ex: "Enumerating all mappings f: {1..n}->{1..n}, completely unpruned N-slot N-color brute search.",
    note: "Safe only up to N <= 8 (8^8 = 16.7M; 9^9 = 387M; 10^10 = 10B ops)! Notice n^n = 2^(n log2 n) >> n!.",
  },
];

export default function Topic4() {
  const [nExp, setNExp] = useState(12);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={4} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={4}
        moduleLabel="Module 0.2 · Combinatorial Explosion"
        title={
          <>
            Exponential, Factorial &amp; Super-Exponential:{" "}
            <span className="text-rose-400">O(2ⁿ), O(3ⁿ), O(n!) &amp; O(nⁿ)</span>
          </>
        }
        subtitle="Why adding just ONE item doubles O(2ⁿ), multiplies O(n!) by (n+1), and turns N = 20 or N = 50 into centuries on the world's fastest CPUs — plus how DP & Meet-in-the-Middle tame them."
        badges={["O(2ⁿ) Subsets", "O(3ⁿ) Submasks", "O(n!) Permutations", "O(nⁿ) Functions"]}
      />

      <TeacherDeskSection
        metaphorTitle="Chessboard Wheat Legend & Safe Combination Dial"
        metaphorBody="Remember the famous Indian legend of the chessboard: putting 1 grain on square 1 and doubling on every square (`2^63`) totals 18 quintillion grains — more wheat than all harvests in human history! That's just N = 64 in O(2ⁿ). Now imagine `O(n!)`: a combination lock with N distinct buttons ordered differently (`20!` takes ~770 YEARS at 100 million guesses/second!)."
        dialogue={[
          {
            speaker: "Abhronila",
            text: "Sir, my naive `fib(50)` program hung for hours without printing anything — even though `fib(10)` was instant!",
          },
          {
            speaker: "Sukanta Sir",
            text: "Each `+1` on `fib` multiplies calls by ~1.618 (`φ^50 ≈ 1.25 × 10^10` calls!). Caching answers in a 1D array `dp[51]` eliminates duplicate calls, cutting 12 BILLION recursive calls down to 50 iterations (`< 1 microsecond`)!",
          },
        ]}
      />

      {/* Interactive Wall-Clock Explosion */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-rose-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-rose-300">
              Live Combinatorial Explosion Simulator (N = 5 to 25)
            </h2>
            <p className="text-xs text-slate-400">
              Slide N carefully from 5 to 25 and watch `2ⁿ`, `3ⁿ`, `n!`, and `nⁿ` jump from nanoseconds to centuries!
            </p>
          </div>
          <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-slate-400">N =</span>
            <input
              type="range"
              min={5}
              max={25}
              value={nExp}
              onChange={(e) => setNExp(Number(e.target.value))}
              className="w-36 accent-rose-400"
            />
            <span className="text-sm font-mono font-extrabold text-rose-300">{nExp}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30">
            <div className="text-xs text-rose-300">O(2ⁿ) Subsets</div>
            <div className="text-lg font-extrabold text-white mt-1">{formatOps(2 ** nExp)}</div>
            <div className="text-xs text-amber-300 mt-1">{formatDuration(2 ** nExp)}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-pink-500/30">
            <div className="text-xs text-pink-300">O(3ⁿ) Submasks</div>
            <div className="text-lg font-extrabold text-white mt-1">{formatOps(3 ** nExp)}</div>
            <div className="text-xs text-amber-300 mt-1">{formatDuration(3 ** nExp)}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-red-500/30">
            <div className="text-xs text-red-300">O(n!) Permutations</div>
            <div className="text-lg font-extrabold text-white mt-1">
              {formatOps(factorialApprox(nExp))}
            </div>
            <div className="text-xs text-amber-300 mt-1">
              {formatDuration(factorialApprox(nExp))}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-red-700/40">
            <div className="text-xs text-red-200">O(nⁿ) Functions</div>
            <div className="text-lg font-extrabold text-white mt-1">{formatOps(nExp ** nExp)}</div>
            <div className="text-xs text-amber-300 mt-1">{formatDuration(nExp ** nExp)}</div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {EXPLOSIONS.map((item) => (
          <div key={item.badge} className={`rounded-2xl border p-5 space-y-3 ${item.cls}`}>
            <div className="text-xs font-mono uppercase font-bold">{item.badge}</div>
            <pre className="text-xs font-mono text-cyan-200 bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto">
              {item.code}
            </pre>
            <p className="text-sm text-slate-300 leading-relaxed">{item.note}</p>
            <p className="text-xs font-mono text-slate-400">
              <strong className="text-slate-200">Algorithms:</strong> {item.ex}
            </p>
          </div>
        ))}
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="CombinatorialExplosionDemo.c"
        questions={questions}
        faqTitle="Topic 4 Mastery Quiz: Exponential, Factorial & Super-Exponential (30 Questions)"
        faqSubtitle="Power sets, naive Fibonacci, submasks, TSP factorials, N^N, and escaping via DP"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.2.4: Combinatorial Explosion Complexities"
      />
    </div>
  );
}
