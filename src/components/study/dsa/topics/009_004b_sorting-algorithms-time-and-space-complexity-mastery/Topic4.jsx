import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_4 = `#include <stdio.h>

long long siftBuild = 0, siftExtract = 0;

void siftDown(int a[], int n, int i, long long *counter) {
    while (1) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n) { (*counter)++; if (a[l] > a[largest]) largest = l; }
        if (r < n) { (*counter)++; if (a[r] > a[largest]) largest = r; }
        if (largest == i) break;
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        i = largest;
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, n, i, &siftBuild); // O(N)!
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        siftDown(a, i, 0, &siftExtract); // O(N log N)
    }
}

int main(void) {
    int n = 64, a[64];
    for (int i = 0; i < n; i++) a[i] = i + 1;
    heapSort(a, n);
    printf("N=%d | buildMaxHeap cmps=%lld (<= 2N!) | extract cmps=%lld (O(N log N))\\n", n, siftBuild, siftExtract);
    return 0;
}`;

const NOTE_TEXT_4 = `CHAPTER 4: HEAP SORT & TREE SORT COMPLEXITY
============================================
1. Heap Sort (2 Phases):
   - Phase 1 (Bottom-Up buildMaxHeap): Half of all nodes are leaves (height 0, 0 shifts),
     1/4 are at height 1 (<=1 shift), 1/8 at height 2 (<=2 shifts)...
     Summation <= 2N -> Strictly O(N) Time!
   - Phase 2 (N - 1 Extractions): Swap root a[0] to end, iterative siftDown(O(log N)).
     Total Extraction Cost -> O(N log N) Time!
   - Total: O(N) + O(N log N) = Theta(N log N) in ALL cases (Best, Average, Worst).
   - Space: O(1) strictly In-Place (using while loop siftDown). Unstable.

2. Tree Sort:
   - Inserts all N keys into a Binary Search Tree, then runs In-Order traversal O(N).
   - Unbalanced BST on sorted input forms a skewed chain -> O(N^2) worst case!
   - Balanced AVL / Red-Black Tree guarantees Theta(N log N) worst case + O(N) space.
`;

export default function Topic4() {
  const [n, setN] = useState(1024);

  const heapLevels = useMemo(() => {
    const height = Math.floor(Math.log2(n));
    const levels = [];
    let buildCost = 0;
    for (let h = 0; h <= height; h++) {
      const nodesAtH = Math.max(1, Math.floor(n / Math.pow(2, h + 1)));
      const workAtH = nodesAtH * h;
      buildCost += workAtH;
      levels.push({ h, nodesAtH, maxShifts: h, workAtH });
    }
    const extractCost = Math.round(n * Math.log2(n));
    return { height, levels, buildCost, extractCost };
  }, [n]);

  const rows = SORT_ALGORITHMS_MASTER.filter((r) => ["heap", "tree"].includes(r.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={4}
        title="Heap Sort & Tree Sort: O(N) Heap Build vs Θ(N log N) Extraction"
        subtitle="Discover why building a Max-Heap bottom-up surprisingly costs O(N), why sorting still costs Θ(N log N), and why Heap Sort needs zero extra RAM."
        badges={[
          "Build Heap: O(N) (Not N log N!)",
          "Best / Avg / Worst: Θ(N log N)",
          "Auxiliary Space: O(1) In-Place",
          "BST Tree Sort Worst: O(N²)",
        ]}
      />

      <SortCompNav currentIndex={4} />

      <ChapterPlainEnglishBanner
        emoji="🏔️"
        title="Why Building the Pyramid Is Cheap (O(N)), While Emptying the Top Takes O(N log N)"
        story="Think of a pyramid of managers. Half the employees are at the very bottom row (leaves) — they have NOBODY below them to check (0 steps!). Only 1 CEO sits at the very top who could ever travel all the way down. That's why building a heap bottom-up takes just O(N) steps! Next, pulling the biggest boss off the top 1,000 times forces each replacement to sink down the full pyramid — that's O(N log N)."
        takeHome="Heap Sort is the ONLY standard comparison sort that gives BOTH guaranteed Θ(N log N) worst-case time AND O(1) auxiliary space!"
      />

      {/* INTERACTIVE HEAP BUILD WORK CALCULATOR */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Bottom-Up buildMaxHeap Exact Geometric Sum
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Level-by-Level Work Proof for N = {n.toLocaleString()} Nodes
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {[64, 256, 1024, 4096].map((v) => (
              <button
                key={v}
                onClick={() => setN(v)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  n === v
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                N = {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Phase 1: buildMaxHeap()</div>
            <div className="text-2xl font-black text-emerald-300 mt-1">
              ≤ {heapLevels.buildCost.toLocaleString()} shifts
            </div>
            <div className="text-[11px] text-emerald-400 mt-1">
              Ratio to N = {(heapLevels.buildCost / n).toFixed(2)}× (always ≤ 1–2× → O(N)!)
            </div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Phase 2: N Extractions</div>
            <div className="text-2xl font-black text-amber-300 mt-1">
              ~{heapLevels.extractCost.toLocaleString()} shifts
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Dominates → Θ(N log N)</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Auxiliary RAM Used</div>
            <div className="text-2xl font-black text-cyan-300 mt-1">O(1)</div>
            <div className="text-[11px] text-slate-400 mt-1">In-place iterative siftDown</div>
          </div>
        </div>

        <div className="max-h-56 overflow-y-auto space-y-1.5">
          {heapLevels.levels.map((l) => (
            <div
              key={l.h}
              className="rounded-lg bg-slate-950 border border-slate-800 px-4 py-2 flex flex-wrap justify-between text-xs font-mono"
            >
              <span className="text-cyan-300 font-bold">Height {l.h}</span>
              <span className="text-slate-300">~{l.nodesAtH.toLocaleString()} nodes × {l.maxShifts} max shifts</span>
              <span className="text-emerald-300 font-bold">= {l.workAtH.toLocaleString()} shifts</span>
            </div>
          ))}
        </div>
      </section>

      <AlgorithmCaseMatrix title="Heap Sort vs Tree Sort Complexity" rows={rows} />

      <SortChapterFooterBlocks
        currentIndex={4}
        questions={CHAPTER_QUESTIONS[4]}
        faqTitle="Chapter 4 Questions: Heap Sort & Tree Sort"
        demoCode={DEMO_CODE_4}
        codeTitle="C Lab: Proving O(N) Build-Heap + O(N log N) Extraction With O(1) Space"
        noteText={NOTE_TEXT_4}
        noteTitle="Chapter 4 Study Note: Heap & Tree Sort"
        topicName="Heap Sort & Tree Sort Time Complexity"
        noteCardTitle="Sukanta Hui's Hardware Note: Why Quick Sort Beats Heap Sort Despite Same Big-O"
        mentorAdvice={`"Both Quick Sort and Heap Sort run in Θ(N log N) average time, yet real CPU benchmarks favor Quick Sort 2–3× faster! Why? Quick Sort walks sequentially through contiguous memory (L1 cache paradise), while Heap Sort's 2*i+1 hops jump across distant cache lines."`}
      />
    </div>
  );
}
