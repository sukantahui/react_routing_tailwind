import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_0 = `#include <stdio.h>
#include <math.h>

/*
 * Chapter 0 Benchmark Preview:
 * Compare how fast O(N^2), O(N log N), and O(N) grow as N increases.
 */
int main(void) {
    int sizes[] = {10, 100, 1000, 10000, 100000};
    printf("%-10s | %-12s | %-12s | %-12s\\n", "N", "O(N)", "O(N log2 N)", "O(N^2)");
    printf("---------------------------------------------------------\\n");
    for (int i = 0; i < 5; i++) {
        double n = sizes[i];
        double nlogn = n * log2(n);
        double n2 = n * n;
        printf("%-10.0f | %-12.0f | %-12.0f | %-12.0f\\n", n, n, nlogn, n2);
    }
    return 0;
}`;

const NOTE_TEXT_0 = `CHAPTER 0: ALL SORTING ALGORITHMS — COMPLEXITY OVERVIEW & GROWTH MATRIX
=======================================================================
1. Two Major Worlds of Sorting:
   (A) Comparison-Based Sorts (Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, TimSort, IntroSort):
       - Theoretical Worst-Case Lower Bound = Omega(N log N) because N! permutations
         require a decision tree of height >= log2(N!).
   (B) Non-Comparison Sorts (Counting, Radix, Bucket):
       - Inspect numeric values/digits directly, breaking Omega(N log N) to achieve
         O(N + k) or O(d * (N + b)) when key range k or digit count d is small.

2. Key Evaluation Axes:
   - Best Case (Omega), Average Case (Theta), Worst Case (O) Time
   - Auxiliary Memory Space (O(1) In-Place vs O(log N) Stack vs O(N) Buffer)
   - Stability: Preserves relative input order of equal keys.
`;

export default function Topic0() {
  const [simN, setSimN] = useState(1000);
  const [dist, setDist] = useState("random"); // 'sorted' | 'random' | 'reverse'
  const [filterMode, setFilterMode] = useState("all"); // 'all' | 'stable' | 'inplace' | 'fastWorst' | 'linear'

  const filteredRows = useMemo(() => {
    return SORT_ALGORITHMS_MASTER.filter((alg) => {
      if (filterMode === "stable") return alg.stable.startsWith("Yes");
      if (filterMode === "inplace") return alg.inPlace.startsWith("Yes");
      if (filterMode === "fastWorst")
        return alg.worst.includes("log N") || alg.worst.includes("+ k") || alg.worst.includes("d(");
      if (filterMode === "linear") return alg.family.startsWith("Non-Comparison");
      return true;
    });
  }, [filterMode]);

  const barRows = useMemo(() => {
    const computed = filteredRows.map((a) => ({
      ...a,
      ops: a.estimateOps(simN, dist),
    }));
    const maxOps = Math.max(1, ...computed.map((x) => x.ops));
    return computed.map((item) => ({
      ...item,
      logPct: Math.min(
        100,
        Math.max(6, Math.round((Math.log10(Math.max(10, item.ops)) / Math.log10(Math.max(10, maxOps))) * 100))
      ),
    }));
  }, [filteredRows, simN, dist]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={0}
        title="Sorting Time Complexity: The Complete Roadmap"
        subtitle="Why sorting speeds range from O(N) to O(N²), how Best/Average/Worst cases change on sorted vs reversed data, and how all 14 sorting algorithms compare."
        badges={[
          "14 Sorting Algorithms",
          "Comparison Bound: Ω(N log N)",
          "Linear Sorts: O(N + k)",
          "Interactive Cost Simulator",
        ]}
      />

      <SortCompNav currentIndex={0} />

      <ChapterPlainEnglishBanner
        emoji="🗂️"
        title="Why Do We Have 14 Different Sorting Algorithms?"
        story="Imagine organizing exam papers by roll number. If only 15 papers are nearly sorted, quickly sliding a few papers (Insertion Sort) beats setting up a whole sorting machine. If you have 1 Million papers, splitting into halves cleanly (Merge / Quick Sort) takes ~20 Million quick checks instead of 500 Billion checks! And if roll numbers are strictly 1 to 1,000, dropping each paper straight into numbered trays (Counting Sort) finishes in 1 single pass!"
        takeHome="Every sorting algorithm trades off 4 metrics: Time on Sorted vs Random vs Reversed input, Extra RAM Space, Stability (keeping tie order), and CPU Cache friendliness."
      />

      {/* INTERACTIVE OPERATION GROWTH EXPLORER */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Interactive Benchmark Simulator · Log Scale Visualizer
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Compare Exact Operation Counts Across Input Sizes &amp; Orderings
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Items (N):</span>
            {[100, 1000, 10000, 100000].map((v) => (
              <button
                key={v}
                onClick={() => setSimN(v)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  simN === v
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap gap-1.5">
            <span className="text-slate-400 self-center mr-1">Input State:</span>
            {[
              { id: "sorted", label: "Already Sorted (Best-like)" },
              { id: "random", label: "Random Mix (Average)" },
              { id: "reverse", label: "Reverse Sorted (Worst-like)" },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => setDist(d.id)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  dist === d.id
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All (14)" },
              { id: "stable", label: "Stable Only" },
              { id: "inplace", label: "In-Place" },
              { id: "fastWorst", label: "No O(N²) Worst" },
              { id: "linear", label: "Linear Non-Cmp" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id)}
                className={`px-2.5 py-1.5 rounded-lg border cursor-pointer transition ${
                  filterMode === f.id
                    ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {barRows.map((row) => {
            const isQuadraticBlowup = row.ops > simN * Math.log2(simN) * 4;
            return (
              <div
                key={row.id}
                className="rounded-xl bg-slate-950/90 border border-slate-800 px-4 py-2.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold text-white">{row.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400">{row.family}</span>
                    <span
                      className={`font-bold ${
                        isQuadraticBlowup ? "text-rose-400" : "text-emerald-300"
                      }`}
                    >
                      ~{row.ops.toLocaleString()} ops
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isQuadraticBlowup
                        ? "bg-gradient-to-r from-amber-500 to-rose-500"
                        : "bg-gradient-to-r from-cyan-500 to-emerald-400"
                    }`}
                    style={{ width: `${row.logPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AlgorithmCaseMatrix
        title="Master Complexity Table Across Filtered Algorithms"
        rows={filteredRows}
      />

      <SortChapterFooterBlocks
        currentIndex={0}
        questions={CHAPTER_QUESTIONS[0]}
        faqTitle="Chapter 0 Questions: Sorting Foundations & Lower Bounds"
        demoCode={DEMO_CODE_0}
        codeTitle="Chapter 0 C Benchmark: Growth Magnitude Table (N = 10 to 100,000)"
        noteText={NOTE_TEXT_0}
        noteTitle="Chapter 0 Study Note: Sorting Complexity Overview"
        topicName="Sorting Complexity Overview & Lower Bounds"
        noteCardTitle="Sukanta Hui's Roadmap Tip: Reading Any Sorting Complexity Table"
        mentorAdvice={`"When memorizing sorting complexities, never memorize blindly! Remember 3 anchors: (1) Nested two-loop sorts are O(N²) worst case, though Insertion & Optimized Bubble drop to O(N) on sorted data; (2) Divide-and-conquer comparison sorts hit O(N log N), differing mainly in whether Quick Sort risks O(N²) vs Merge's O(N) RAM vs Heap's O(1) RAM; (3) Counting/Radix bypass comparisons completely using indices!"`}
      />
    </div>
  );
}
