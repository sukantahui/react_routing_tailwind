import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_3 = `#include <stdio.h>

long long cmpCount = 0;

int partitionLomuto(int a[], int low, int high) {
    int pivot = a[high]; // Fixed last-element pivot!
    int i = low - 1;
    for (int j = low; j < high; j++) {
        cmpCount++;
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[high]; a[high] = t;
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    while (low < high) { // Tail-recursion elimination bounds stack to O(log N) if smaller side recursed!
        int pi = partitionLomuto(a, low, high);
        if (pi - low < high - pi) {
            quickSort(a, low, pi - 1);
            low = pi + 1;
        } else {
            quickSort(a, pi + 1, high);
            high = pi - 1;
        }
    }
}

int main(void) {
    int sorted[16];
    for (int i = 0; i < 16; i++) sorted[i] = i + 1;
    quickSort(sorted, 0, 15);
    printf("Sorted input with fixed last-pivot -> worst-case comparisons = %lld (N(N-1)/2 = 120)\\n", cmpCount);
    return 0;
}`;

const NOTE_TEXT_3 = `CHAPTER 3: QUICK SORT BEST, AVERAGE & WORST-CASE COMPLEXITY
=============================================================
1. Partition Cost: Always Theta(n) to scan subarray [low..high].
2. Balanced Split (Best / Average):
   T(n) = 2*T(n/2) + Theta(n) -> Theta(N log N). Stack depth = O(log N).
   Even an asymmetric 99%-1% split gives T(n) = T(0.99n) + T(0.01n) + n = Theta(N log N)!
3. Worst-Case Trap (Fixed First/Last Pivot on Sorted/Reverse/All-Equal Input):
   T(n) = T(0) + T(n-1) + Theta(n) -> N(N-1)/2 -> Theta(N^2)!
   Stack depth = O(N) unless tail-recursion recurses strictly into smaller side.
4. Production Fixes:
   - Randomized Pivot or Median-of-3 avoids sorted-input O(N^2) trap.
   - 3-Way Dutch National Flag partition handles all-duplicate arrays in O(N).
`;

export default function Topic3() {
  const [n, setN] = useState(1024);
  const [pivotStrategy, setPivotStrategy] = useState("balanced"); // 'balanced' | 'skewed90' | 'badSorted'

  const sim = useMemo(() => {
    if (pivotStrategy === "balanced") {
      const levels = Math.round(Math.log2(n));
      return {
        recurrence: "T(n) = 2T(n/2) + Θ(n)",
        depth: `${levels} levels (O(log N))`,
        totalOps: Math.round(n * levels),
        verdict: "Θ(N log N) — Best / Expected",
        color: "text-emerald-300",
        detail: "Every partition splits remaining array cleanly in half (50% / 50%). Tree stops after log₂(N) levels.",
      };
    }
    if (pivotStrategy === "skewed90") {
      const levels = Math.round(Math.log(n) / Math.log(10 / 9));
      return {
        recurrence: "T(n) = T(0.9n) + T(0.1n) + Θ(n)",
        depth: `~${levels} levels (still O(log N)!)`,
        totalOps: Math.round(n * levels * 0.65),
        verdict: "Θ(N log N) — Still Logarithmic Depth!",
        color: "text-amber-300",
        detail: "Surprisingly, even a 90%/10% unbalanced split EVERY step shrinks at base 10/9, staying Θ(N log N)!",
      };
    }
    return {
      recurrence: "T(n) = T(n - 1) + Θ(n)",
      depth: `${n} frames! (O(N) Stack Overflow risk)`,
      totalOps: Math.round((n * (n - 1)) / 2),
      verdict: "Θ(N²) — Adversarial Pivot Trap!",
      color: "text-rose-400",
      detail: "Picking first/last element on sorted/reverse arrays only shrinks size by 1 element per pass, just like Selection Sort!",
    };
  }, [n, pivotStrategy]);

  const rows = SORT_ALGORITHMS_MASTER.filter((r) => ["quick", "rquick"].includes(r.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={3}
        title="Quick Sort: How Pivot Choice Turns Θ(N log N) Into Θ(N²)"
        subtitle="Understand Best, Average, and Worst-Case Quick Sort recurrences, recursion stack overflow traps, and 3-way partitioning on duplicates."
        badges={[
          "Best / Avg: Θ(N log N)",
          "Worst: O(N²) Fixed Pivot Trap",
          "Space: O(log N) avg / O(N) worst",
          "Stable: No",
        ]}
      />

      <SortCompNav currentIndex={3} />

      <ChapterPlainEnglishBanner
        emoji="⚖️"
        title="Picking a Team Captain: Splitting Down the Middle vs Shaving Off 1 Person at a Time"
        story="Quick Sort picks one person as 'Pivot' and puts everyone shorter on the left, taller on the right. If the pivot is near median height, the group splits in half each round (~10 rounds for 1,000 people!). But if you pick the SHORTEST person every single time (like choosing index 0 on an already sorted line!), 0 people go left and 999 stay right — forcing 1,000 slow rounds = O(N²)!"
        takeHome="Randomizing the pivot (or picking Median-of-3) makes the O(N²) trap astronomically rare in real systems."
      />

      {/* INTERACTIVE PIVOT SIMULATOR */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Interactive Recurrence &amp; Stack Depth Simulator
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Compare Partition Split Ratios on N = {n.toLocaleString()} Items
            </h2>
          </div>

          <div className="flex gap-2 text-xs font-mono">
            {[256, 1024, 4096, 10000].map((v) => (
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
            { id: "balanced", label: "50% / 50% Balanced Split (Best)" },
            { id: "skewed90", label: "90% / 10% Constant Skew (Avg)" },
            { id: "badSorted", label: "0 / (N-1) Fixed Pivot on Sorted (Worst!)" },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPivotStrategy(p.id)}
              className={`px-3.5 py-2 rounded-lg border cursor-pointer transition ${
                pivotStrategy === p.id
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[10px] uppercase text-slate-500">Recurrence</div>
            <div className="text-sm font-bold text-cyan-300 mt-1">{sim.recurrence}</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[10px] uppercase text-slate-500">Max Recursion Depth</div>
            <div className="text-sm font-bold text-amber-300 mt-1">{sim.depth}</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[10px] uppercase text-slate-500">Approx Comparisons</div>
            <div className={`text-lg font-black mt-1 ${sim.color}`}>
              {sim.totalOps.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[10px] uppercase text-slate-500">Asymptotic Class</div>
            <div className={`text-sm font-bold mt-1 ${sim.color}`}>{sim.verdict}</div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          {sim.detail}
        </p>
      </section>

      <AlgorithmCaseMatrix title="Fixed Pivot vs Randomized Quick Sort" rows={rows} />

      <SortChapterFooterBlocks
        currentIndex={3}
        questions={CHAPTER_QUESTIONS[3]}
        faqTitle="Chapter 3 Questions: Quick Sort Pivots & Stack Space"
        demoCode={DEMO_CODE_3}
        codeTitle="C Lab: Demonstrating Worst-Case Partition & Tail-Recursion Stack Bounding"
        noteText={NOTE_TEXT_3}
        noteTitle="Chapter 3 Study Note: Quick Sort"
        topicName="Quick Sort Best, Average & Worst-Case Complexity"
        noteCardTitle="Sukanta Hui's Interview Secret: All-Equal Arrays Break Naive Lomuto Quick Sort!"
        mentorAdvice={`"Even if you shuffle or pick a middle pivot, what happens if an array has 100,000 identical 7s? Standard Lomuto partitioning scans <= pivot and creates a 0 vs 99,999 worst-case O(N²) split! Always know Hoare partition or 3-Way Dutch National Flag Quick Sort for duplicate-heavy inputs."`}
      />
    </div>
  );
}
