import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/AllSpaceTypesDemo.c?raw";

const SLUG = "000_003_specialized-and-theoretical-complexity-types";

const SPACE_TIERS = [
  {
    tier: "O(1) · Constant Auxiliary",
    color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
    bytes: () => 32,
    examples: "Heap Sort, Two-Pointers, Floyd Cycle Detection, Morris Traversal, Iterative Fib, ASCII `freq[26]`.",
    why: "Uses only fixed scalar variables regardless of input N.",
  },
  {
    tier: "O(log N) · Logarithmic Call Stack",
    color: "border-sky-500/40 bg-sky-950/20 text-sky-300",
    bytes: (n) => Math.max(1, Math.ceil(Math.log2(n))) * 48,
    examples: "Recursive Binary Search, Balanced QuickSort (with smaller-first tail opt), AVL recursion, Linked-List Merge Sort.",
    why: "Peak live call-stack frames scale with balanced tree depth ~log₂(N).",
  },
  {
    tier: "O(N) · Linear Buffers / Stack",
    color: "border-indigo-500/40 bg-indigo-950/20 text-indigo-300",
    bytes: (n) => n * 4,
    examples: "Merge Sort `temp[N]`, Hash Tables, Adjacency Lists `O(V+E)`, 1D Rolling DP, Skewed DFS stack.",
    why: "Allocates array/map/stack proportional to element count N.",
  },
  {
    tier: "O(N²) · Quadratic 2D Grid / Matrix",
    color: "border-amber-500/40 bg-amber-950/20 text-amber-300",
    bytes: (n) => n * n * 4,
    examples: "2D LCS/Edit Distance DP table, Floyd-Warshall `dist[V][V]`, Adjacency Matrix.",
    why: "Hits 256 MB RAM ceiling quickly around N ≈ 8,000! Often reducible to O(N) via 2-row rolling buffer.",
  },
  {
    tier: "O(N · 2ⁿ) · Bitmask DP Table",
    color: "border-rose-500/40 bg-rose-950/20 text-rose-300",
    bytes: (n) => (n > 25 ? Infinity : n * (2 ** n) * 4),
    examples: "Held-Karp TSP `dp[1 << N][N]`, Subset Assignment DP.",
    why: "Explodes RAM cleanly once N > 22 (~369 MB at N=22, > 1.5 GB at N=24)!",
  },
];

function fmtBytes(b) {
  if (!Number.isFinite(b)) return "RAM Overflow (> TB)";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  if (b < 1024 ** 3) return `${(b / (1024 ** 2)).toFixed(2)} MB`;
  return `${(b / (1024 ** 3)).toFixed(2)} GB`;
}

export default function Topic0() {
  const [nMem, setNMem] = useState(20);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={0} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={0}
        moduleLabel="Module 0.3 · All Space Complexity Tiers"
        title={
          <>
            All <span className="text-indigo-400">Space Complexity</span> Types: Stack, Heap &amp; Memory Limits
          </>
        }
        subtitle="From 32-byte O(1) in-place pointers to gigabyte-crashing O(N²) 2D DP matrices and O(N·2ⁿ) Bitmask tables — master physical byte footprints and Space-Time trades."
        badges={["O(1) In-Place", "O(log N) Stack", "O(N) Buffers", "O(N²) Matrix", "O(N·2ⁿ) Bitmask"]}
      />

      <TeacherDeskSection
        metaphorTitle="Desk Space vs Office Building Archive"
        metaphorBody="Heap RAM (`malloc`) is like renting huge warehouse shelves (gigabytes available), whereas the CPU Call Stack is your tiny physical sticky-note pad (only 1 MB–8 MB!). That's why an O(N) iterative heap array of 200,000 ints (0.8 MB) runs smoothly, while a recursive function going 200,000 levels deep can explode the sticky-note Call Stack with SIGSEGV!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, my Edit Distance DP worked for N = 500 strings, but crashed with Memory Limit Exceeded when N = 30,000!",
          },
          {
            speaker: "Sukanta Sir",
            text: "Check the bytes! `30,000 × 30,000 × 4 bytes = 3.6 GB` — blowing right past the 256 MB limit! Notice `dp[i][j]` only looks at row `i - 1`, so swapping to two rolling rows `dp[2][30001]` slashes RAM from 3.6 GB down to just `240 KB`!",
          },
        ]}
      />

      {/* Interactive RAM Memory Calculator */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-indigo-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-indigo-300">
            RAM Footprint Across Space Complexity Tiers (32-bit `int` = 4 B)
          </h2>
          <div className="flex flex-wrap gap-2">
            {[16, 20, 22, 1000, 10000, 30000].map((v) => (
              <button
                key={v}
                onClick={() => setNMem(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  nMem === v
                    ? "bg-indigo-500/20 border-indigo-400 text-indigo-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                N = {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPACE_TIERS.map((s) => {
            const b = s.bytes(nMem);
            const tooBig = !Number.isFinite(b) || b > 256 * 1024 * 1024;
            return (
              <div key={s.tier} className={`rounded-2xl border p-5 space-y-2.5 ${s.color}`}>
                <div className="text-xs font-mono font-bold uppercase">{s.tier}</div>
                <div className={`text-2xl font-mono font-extrabold ${tooBig ? "text-rose-300" : "text-white"}`}>
                  {fmtBytes(b)} {tooBig ? "⚠ (>256MB)" : ""}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{s.why}</p>
                <p className="text-[11px] font-mono text-slate-400">
                  <strong className="text-slate-200">Examples:</strong> {s.examples}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="AllSpaceTypesDemo.c"
        questions={questions}
        faqTitle="Topic 0 Mastery Quiz: All Space Complexity Types (30 Questions)"
        faqSubtitle="O(1) to O(N·2ⁿ) space tiers, stack vs heap limits, rolling DP, and struct padding"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.3.0: All Space Complexity Types"
      />
    </div>
  );
}
