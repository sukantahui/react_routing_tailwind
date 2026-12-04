import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_1 = `#include <stdio.h>

void countElementarySorts(int base[], int n) {
    int a[64], cmp = 0, swaps = 0;

    // 1) Optimized Bubble Sort
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            cmp++;
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swaps++; swapped = 1;
            }
        }
        if (!swapped) break; // O(N) early exit!
    }
    printf("Bubble (opt):    comparisons=%d, swaps=%d\\n", cmp, swaps);

    // 2) Selection Sort (always N(N-1)/2 comparisons, <= N-1 swaps)
    cmp = 0; swaps = 0;
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            cmp++;
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
            swaps++;
        }
    }
    printf("Selection Sort:  comparisons=%d, swaps=%d\\n", cmp, swaps);

    // 3) Insertion Sort (O(N + inversions))
    cmp = 0; swaps = 0;
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0) {
            cmp++;
            if (a[j] > key) { a[j + 1] = a[j]; swaps++; j--; }
            else break;
        }
        a[j + 1] = key;
    }
    printf("Insertion Sort:  comparisons=%d, shifts=%d\\n", cmp, swaps);
}

int main(void) {
    int rev[] = {8, 7, 6, 5, 4, 3, 2, 1};
    countElementarySorts(rev, 8);
    return 0;
}`;

const NOTE_TEXT_1 = `CHAPTER 1: BUBBLE, SELECTION & INSERTION SORT TIME COMPLEXITY
================================================================
1. Bubble Sort:
   - Unoptimized: Always runs outer (N-1) x inner (N-1-i) = N(N-1)/2 -> Theta(N^2) ALWAYS.
   - With 'swapped' flag: Best Case (sorted) exits after Pass 1 -> Omega(N), 0 swaps.
   - Average & Worst (reverse): Theta(N^2) comparisons and N(N-1)/2 swaps.

2. Selection Sort:
   - Scans entire suffix to prove minimum -> N(N-1)/2 comparisons in ALL cases -> Theta(N^2).
   - Swaps at most (N - 1) times -> O(N) writes! Unstable (swaps leap over equal elements).

3. Insertion Sort:
   - Inner while loop stops immediately when a[j] <= key!
   - Best Case (sorted): N-1 comparisons, 0 shifts -> Omega(N).
   - Nearly Sorted (I inversions): Exact Theta(N + I).
   - Worst Case (reverse): 1 + 2 + ... + (N-1) = N(N-1)/2 -> O(N^2).
`;

function measureQuadraticSorts(n, order) {
  const base = Array.from({ length: n }, (_, i) => {
    if (order === "sorted") return i + 1;
    if (order === "reverse") return n - i;
    if (order === "nearly") return i % 5 === 4 && i > 0 ? i : i + 1;
    return ((i * 37 + 13) % n) + 1;
  });

  // Bubble (opt)
  const bArr = [...base];
  let bCmp = 0;
  let bSwaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      bCmp++;
      if (bArr[j] > bArr[j + 1]) {
        [bArr[j], bArr[j + 1]] = [bArr[j + 1], bArr[j]];
        bSwaps++;
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  // Selection
  const sArr = [...base];
  let sCmp = 0;
  let sSwaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      sCmp++;
      if (sArr[j] < sArr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [sArr[i], sArr[minIdx]] = [sArr[minIdx], sArr[i]];
      sSwaps++;
    }
  }

  // Insertion
  const iArr = [...base];
  let iCmp = 0;
  let iShifts = 0;
  for (let i = 1; i < n; i++) {
    const key = iArr[i];
    let j = i - 1;
    while (j >= 0) {
      iCmp++;
      if (iArr[j] > key) {
        iArr[j + 1] = iArr[j];
        iShifts++;
        j--;
      } else {
        break;
      }
    }
    iArr[j + 1] = key;
  }

  return {
    theoreticalMax: (n * (n - 1)) / 2,
    results: [
      { name: "Bubble Sort (early-exit flag)", cmp: bCmp, writes: bSwaps, label: "Swaps", complexityNote: order === "sorted" ? "Ω(N) — 1 pass!" : "Θ(N²)" },
      { name: "Selection Sort", cmp: sCmp, writes: sSwaps, label: "Swaps", complexityNote: "Always Θ(N²) cmps, ≤ N-1 swaps" },
      { name: "Insertion Sort", cmp: iCmp, writes: iShifts, label: "Shifts", complexityNote: order === "sorted" || order === "nearly" ? "Ω(N + I) Linear!" : "Θ(N²)" },
    ],
  };
}

export default function Topic1() {
  const [n, setN] = useState(20);
  const [order, setOrder] = useState("sorted");

  const stats = useMemo(() => measureQuadraticSorts(n, order), [n, order]);
  const rows = SORT_ALGORITHMS_MASTER.filter((r) => ["bubble", "selection", "insertion"].includes(r.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={1}
        title="Bubble, Selection & Insertion Sort: The O(N²) Family"
        subtitle="Why three algorithms with the same O(N²) worst case behave completely differently on sorted arrays, nearly sorted arrays, and write-expensive hardware."
        badges={[
          "Bubble: Ω(N) Best / O(N²) Worst",
          "Selection: Always Θ(N²) cmps, O(N) swaps",
          "Insertion: Θ(N + Inversions)",
          "Space: O(1) In-Place",
        ]}
      />

      <SortCompNav currentIndex={1} />

      <ChapterPlainEnglishBanner
        emoji="🃏"
        title="Sorting Playing Cards in Your Hand vs Scanning the Whole Table"
        story="When you sort playing cards in your hand (Insertion Sort), if they are already nearly in order, you barely move anything! When you use Selection Sort, even if the cards are ALREADY sorted, you nervously check every single remaining card just to be 100% sure nothing smaller is hiding — still doing N(N-1)/2 checks, though at least you only swap once per slot!"
        takeHome="On sorted/nearly-sorted data, Insertion Sort & Optimized Bubble run in O(N). Selection Sort NEVER gets a best-case shortcut for comparisons, ONLY for minimal swaps!"
      />

      {/* INTERACTIVE LIVE STEP COUNTER */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Live Deterministic Execution Lab · Exact Counters
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Watch Exact Comparisons &amp; Swaps on Sorted vs Reverse Data
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Array Size N:</span>
            {[10, 20, 40, 64].map((v) => (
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

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {[
            { id: "sorted", label: "Already Sorted [1,2,3...]" },
            { id: "nearly", label: "Nearly Sorted (Few Inversions)" },
            { id: "random", label: "Pseudo-Random Mix" },
            { id: "reverse", label: "Reverse Sorted [N..1] (Worst)" },
          ].map((o) => (
            <button
              key={o.id}
              onClick={() => setOrder(o.id)}
              className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                order === o.id
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {o.label}
            </button>
          ))}
          <span className="ml-auto text-slate-400 self-center">
            N(N-1)/2 = <strong className="text-amber-300">{stats.theoreticalMax}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.results.map((r) => (
            <div
              key={r.name}
              className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3"
            >
              <div className="text-sm font-bold text-white">{r.name}</div>
              <div className="grid grid-cols-2 gap-2 font-mono text-center">
                <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-500">Comparisons</div>
                  <div className="text-xl font-black text-cyan-300 mt-0.5">{r.cmp}</div>
                </div>
                <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-500">{r.label}</div>
                  <div className="text-xl font-black text-amber-300 mt-0.5">{r.writes}</div>
                </div>
              </div>
              <div className="text-xs font-mono text-emerald-300">{r.complexityNote}</div>
            </div>
          ))}
        </div>
      </section>

      <AlgorithmCaseMatrix title="Side-by-Side Complexity Breakdown" rows={rows} />

      <SortChapterFooterBlocks
        currentIndex={1}
        questions={CHAPTER_QUESTIONS[1]}
        faqTitle="Chapter 1 Questions: Bubble, Selection & Insertion Sort"
        demoCode={DEMO_CODE_1}
        codeTitle="C Lab: Counting Exact Comparisons & Swaps Across Elementary Sorts"
        noteText={NOTE_TEXT_1}
        noteTitle="Chapter 1 Study Note: Elementary Sorts"
        topicName="Bubble, Selection & Insertion Sort Time Complexity"
        noteCardTitle="Sukanta Hui's Lab Insight: Why Insertion Sort Lives Inside Modern Compilers"
        mentorAdvice={`"Don't dismiss Insertion Sort just because it says O(N²) in the textbook! For N <= 16 or nearly sorted arrays where inversions k = O(N), Insertion Sort takes O(N) with zero function calls and zero allocations. That is literally why Python TimSort and C++ IntroSort call Insertion Sort at the bottom of their recursion!"`}
      />
    </div>
  );
}
