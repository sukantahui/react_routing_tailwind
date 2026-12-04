import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_6 = `#include <stdio.h>

void insertionRange(int a[], int l, int r) {
    for (int i = l + 1; i <= r; i++) {
        int key = a[i], j = i - 1;
        while (j >= l && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
}

void shellSortKnuth(int a[], int n) {
    int gap = 1;
    while (gap < n / 3) gap = gap * 3 + 1; // Knuth sequence: 1, 4, 13, 40... -> O(N^1.5)
    while (gap >= 1) {
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) { a[j] = a[j - gap]; j -= gap; }
            a[j] = tmp;
        }
        gap /= 3;
    }
}

int main(void) {
    int arr[] = {35, 12, 43, 8, 51, 2, 19, 27, 4, 10};
    shellSortKnuth(arr, 10);
    for (int i = 0; i < 10; i++) printf("%d ", arr[i]);
    printf("\\nSorted with Knuth gaps (3k+1) in O(N^1.5) worst case!\\n");
    return 0;
}`;

const NOTE_TEXT_6 = `CHAPTER 6: SHELL SORT, TIMSORT & INTROSORT (PRODUCTION HYBRIDS)
=================================================================
1. Shell Sort (Diminishing Gap Insertion):
   - Naive gaps (N/2, N/4, ...): O(N^2) worst case (powers of 2 skip odd indices).
   - Knuth sequence (3*h + 1 -> 1, 4, 13, 40...): Proven O(N^1.5) worst case, O(1) space.

2. TimSort (Python sorted(), Java Object Arrays, V8 JS):
   - Scans input once for natural ascending/descending runs -> O(N) Best Case!
   - Extends short runs via Insertion Sort, merges runs stably using a size invariant stack.
   - Avg & Worst: Theta(N log N), Space: O(N), Stable: YES.

3. IntroSort (C++ std::sort):
   - Starts with Quick Sort (fast cache locality).
   - Tracks recursion depth: if depth > 2 * floor(log2 N), switches to Heap Sort!
     -> Guarantees strictly O(N log N) Worst-Case!
   - Switches to Insertion Sort for small partitions (N <= 16).
   - Space: O(log N), Stable: NO.
`;

export default function Topic6() {
  const [n, setN] = useState(100000);
  const [scenario, setScenario] = useState("sorted"); // 'sorted' | 'random' | 'adversarial'

  const depthLimit = 2 * Math.floor(Math.log2(n));

  const comparison = useMemo(() => {
    if (scenario === "sorted") {
      return {
        timsort: `~${n.toLocaleString()} ops (1 single natural run! → Ω(N))`,
        introsort: `~${Math.round(n * Math.log2(n)).toLocaleString()} ops (Θ(N log N))`,
        shell: `~${Math.round(n * Math.log2(n)).toLocaleString()} ops (Θ(N log N))`,
      };
    }
    if (scenario === "adversarial") {
      return {
        timsort: `~${Math.round(n * Math.log2(n)).toLocaleString()} ops (Θ(N log N) guaranteed)`,
        introsort: `Depth hits ${depthLimit} → Heap fallback saves it at Θ(N log N)!`,
        shell: `~${Math.round(Math.pow(n, 1.5)).toLocaleString()} ops (Knuth O(N^1.5))`,
      };
    }
    return {
      timsort: `~${Math.round(n * Math.log2(n)).toLocaleString()} ops (Stable Merge Runs)`,
      introsort: `~${Math.round(0.95 * n * Math.log2(n)).toLocaleString()} ops (Fastest Cache Scan!)`,
      shell: `~${Math.round(Math.pow(n, 1.28)).toLocaleString()} ops (O(1) RAM, tiny code)`,
    };
  }, [n, scenario, depthLimit]);

  const rows = SORT_ALGORITHMS_MASTER.filter((r) => ["shell", "timsort", "introsort"].includes(r.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={6}
        title="Shell Sort, TimSort & IntroSort: Why Real Languages Use Hybrids"
        subtitle="Why C++ std::sort blends 3 algorithms (IntroSort), why Python/Java love natural runs (TimSort), and how Knuth gaps fix Shell Sort's O(N²) worst case."
        badges={[
          "Python/Java: TimSort (Ω(N) Best)",
          "C++ std::sort: IntroSort (No O(N²))",
          "Shell Knuth: O(N^1.5) Worst / O(1) RAM",
        ]}
      />

      <SortCompNav currentIndex={6} />

      <ChapterPlainEnglishBanner
        emoji="🏎️"
        title="Hybrid Cars for Data: Combining Two Engines to Eliminate Every Weakness"
        story="Pure Quick Sort is a Formula-1 car that crashes on icy adversarial roads (O(N²)). Pure Heap Sort never crashes, but feels sluggish on straightaways. So C++ IntroSort drives Quick Sort by default — and if recursion depth crosses 2·log₂(N) danger lines, it automatically shifts into Heap Sort safety gear! Meanwhile, Python's TimSort checks first if the road is already paved in ordered runs, cruising already-sorted data in O(N)!"
        takeHome="Real-world libraries combine algorithms so you get O(N) on lucky runs (TimSort) or O(N log N) worst-case safety + Insertion Sort speed for small slices!"
      />

      {/* INTERACTIVE HYBRID RUNTIME SIMULATOR */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Production Runtime Decision Lab
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Inspect How Hybrids Handle Sorted, Random &amp; Adversarial Inputs
            </h2>
          </div>

          <div className="flex gap-2 text-xs font-mono">
            {[1000, 10000, 100000].map((v) => (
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

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {[
            { id: "sorted", label: "Pre-Sorted / Real-World Runs" },
            { id: "random", label: "Uniform Random Data" },
            { id: "adversarial", label: "Anti-QuickSort Adversarial Input" },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => setScenario(s.id)}
              className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                scenario === s.id
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs font-bold text-emerald-300">TimSort (Python / Java Objects)</div>
            <div className="text-xs text-slate-200 pt-1">{comparison.timsort}</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs font-bold text-cyan-300">IntroSort (Depth Guard = {depthLimit})</div>
            <div className="text-xs text-slate-200 pt-1">{comparison.introsort}</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs font-bold text-amber-300">Shell Sort (Knuth Gaps)</div>
            <div className="text-xs text-slate-200 pt-1">{comparison.shell}</div>
          </div>
        </div>
      </section>

      <AlgorithmCaseMatrix title="Shell Sort, TimSort & IntroSort Complexity" rows={rows} />

      <SortChapterFooterBlocks
        currentIndex={6}
        questions={CHAPTER_QUESTIONS[6]}
        faqTitle="Chapter 6 Questions: Shell Sort, TimSort & IntroSort"
        demoCode={DEMO_CODE_6}
        codeTitle="C Lab: Shell Sort with Knuth Gap Sequence (3h + 1)"
        noteText={NOTE_TEXT_6}
        noteTitle="Chapter 6 Study Note: Hybrid Sorting"
        topicName="Shell Sort, TimSort & IntroSort Complexity"
        noteCardTitle="Sukanta Hui's Architecture Rule: Know What Your Standard Library Calls!"
        mentorAdvice={`"Never guess what sort() does behind the scenes: Python sorted() guarantees O(N) on already sorted data and stability (TimSort). C++ std::sort() is blazing fast in-place O(N log N) worst-case (IntroSort) but NOT stable — call std::stable_sort() if tie order matters!"`}
      />
    </div>
  );
}
