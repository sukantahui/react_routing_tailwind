import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_2 = `#include <stdio.h>
#include <stdlib.h>

long long mergeCalls = 0, mergeCopies = 0;

void merge(int a[], int l, int m, int r, int tmp[]) {
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        mergeCopies++;
        if (a[i] <= a[j]) tmp[k++] = a[i++]; // <= keeps stability!
        else tmp[k++] = a[j++];
    }
    while (i <= m) { mergeCopies++; tmp[k++] = a[i++]; }
    while (j <= r) { mergeCopies++; tmp[k++] = a[j++]; }
    for (int x = l; x <= r; x++) a[x] = tmp[x];
}

void mergeSort(int a[], int l, int r, int tmp[]) {
    mergeCalls++;
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m, tmp);
    mergeSort(a, m + 1, r, tmp);
    merge(a, l, m, r, tmp);
}

int main(void) {
    int n = 16;
    int a[16] = {16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1};
    int *tmp = (int *)malloc(sizeof(int) * n);
    mergeSort(a, 0, n - 1, tmp);
    printf("N=%d | recursiveCalls=%lld | mergeCopies=%lld (Theta(N log N))\\n", n, mergeCalls, mergeCopies);
    free(tmp);
    return 0;
}`;

const NOTE_TEXT_2 = `CHAPTER 2: MERGE SORT TIME & SPACE COMPLEXITY
==============================================
1. Recurrence Relation:
   T(n) = 2 * T(n/2) + Theta(n)
   Master Theorem: a = 2, b = 2 -> n^(log2 2) = n.
   Since f(n) = Theta(n) = Theta(n^1) -> Case 2 -> Theta(N log N).

2. Why All Three Cases (Best, Average, Worst) Are Identical:
   - Regardless of whether input is sorted or reversed, Merge Sort ALWAYS splits
     recursively down to size-1 chunks (log2 N levels) and merges N elements per level.
   - Total Work = (N work per level) x (log2 N levels) = Theta(N log N).

3. Space Complexity & Stability:
   - Arrays: O(N) auxiliary scratch array + O(log N) recursion stack -> O(N) space.
   - Singly Linked Lists: O(1) auxiliary heap space (pointer relinking) + O(log N) stack.
   - Stable: Yes, using left[i] <= right[j] preserves tie order.
`;

export default function Topic2() {
  const [n, setN] = useState(32);

  const levels = useMemo(() => {
    const out = [];
    const maxLvl = Math.round(Math.log2(n));
    for (let lvl = 0; lvl < maxLvl; lvl++) {
      const subarrays = Math.pow(2, lvl);
      const subSize = Math.round(n / subarrays);
      out.push({
        level: lvl,
        subarrays,
        subSize,
        levelWork: subarrays * subSize,
      });
    }
    return { maxLvl, out, totalWork: maxLvl * n };
  }, [n]);

  const rows = SORT_ALGORITHMS_MASTER.filter((r) => r.id === "merge");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={2}
        title="Merge Sort: T(n) = 2T(n/2) + Θ(n) → Always Θ(N log N)"
        subtitle="See level-by-level why halving N down to single cards takes log₂(N) levels and why every single level does exact N merge work."
        badges={[
          "Best / Avg / Worst: Θ(N log N)",
          "Master Theorem: Case 2",
          "Array Space: O(N) | Linked List: O(1) aux",
          "Stable: Yes",
        ]}
      />

      <SortCompNav currentIndex={2} />

      <ChapterPlainEnglishBanner
        emoji="🧬"
        title="Divide the Exam Papers in Half, Merge Pairs Back Up in Rounds"
        story="Suppose 32 students drop their exam sheets on the floor. You split them in half (16 + 16), split again (8s), again (4s), again (2s), until each person holds 1 sheet (a 1-sheet pile is already sorted!). Now merge back up: Round 1 zips 16 pairs (32 sheets touched). Round 2 zips 8 pairs (32 sheets touched). After 5 rounds (log₂ 32 = 5), all 32 sheets are sorted! Total work = 5 rounds × 32 sheets = 160 quick checks."
        takeHome="Merge Sort NEVER gets lucky in O(N) on sorted data, and NEVER panics into O(N²) on reversed data — it runs in predictable Θ(N log N) every single time!"
      />

      {/* INTERACTIVE RECURSION TREE INSPECTOR */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Recursion Tree Work-Per-Level Explorer
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Proof by Sight: Every Level Performs Exact N Merge Operations
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {[8, 16, 32, 64, 1024].map((v) => (
              <button
                key={v}
                onClick={() => setN(v)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  n === v
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                N = {v}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Tree Levels (log₂ N)</div>
            <div className="text-2xl font-black text-cyan-300 mt-1">{levels.maxLvl} levels</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Work Per Level</div>
            <div className="text-2xl font-black text-amber-300 mt-1">{n.toLocaleString()} ops</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
            <div className="text-[11px] uppercase text-slate-500">Total Merge Work (N log₂ N)</div>
            <div className="text-2xl font-black text-emerald-300 mt-1">{levels.totalWork.toLocaleString()} ops</div>
          </div>
        </div>

        <div className="space-y-2">
          {levels.out.map((lvl) => (
            <div
              key={lvl.level}
              className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono"
            >
              <span className="text-cyan-300 font-bold">Level {lvl.level}</span>
              <span className="text-slate-300">
                {lvl.subarrays.toLocaleString()} merges × {lvl.subSize.toLocaleString()} items each
              </span>
              <span className="text-emerald-300 font-bold">= {lvl.levelWork.toLocaleString()} total ops</span>
            </div>
          ))}
        </div>
      </section>

      <AlgorithmCaseMatrix title="Merge Sort Complexity & Memory Summary" rows={rows} />

      <SortChapterFooterBlocks
        currentIndex={2}
        questions={CHAPTER_QUESTIONS[2]}
        faqTitle="Chapter 2 Questions: Merge Sort Recurrence & Memory"
        demoCode={DEMO_CODE_2}
        codeTitle="C Lab: Merge Sort Call Counter & Single Pre-Allocated Scratch Buffer"
        noteText={NOTE_TEXT_2}
        noteTitle="Chapter 2 Study Note: Merge Sort"
        topicName="Merge Sort Time & Space Complexity"
        noteCardTitle="Sukanta Hui's Bug Alert: Never malloc Inside merge()!"
        mentorAdvice={`"A classic student mistake in C is calling malloc() inside merge() at every recursive step. Even though asymptotic space looks like O(N), repeated heap allocations thrash performance and cause fragmentation. Allocate ONE tmp[N] buffer outside mergeSort() before recursion begins and free it once!"`}
      />
    </div>
  );
}
