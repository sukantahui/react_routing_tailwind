import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import { Layers, ArrowUpRight } from "lucide-react";

const SLUG = "000_000_how-to-calculate-time-complexity-easy-guide";

const REC_EXAMPLES = [
  {
    id: "fact",
    title: "1. Factorial / Countdown (Single Call, n - 1)",
    bigO: "O(n)",
    badgeCls: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    code: `int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1); // 1 call shrinking by -1
}`,
    levels: [
      "Box 1: fact(4) -> 1 step + calls fact(3)",
      "Box 2: fact(3) -> 1 step + calls fact(2)",
      "Box 3: fact(2) -> 1 step + calls fact(1)",
      "Box 4: fact(1) -> base case returns 1",
    ],
    formula: "Total Boxes = n  |  Work per Box = 1  =>  n × 1 = O(n)",
    simpleWhy: "Just like a normal for-loop walking from n down to 1! One straight chain of n boxes = O(n).",
  },
  {
    id: "bsearch",
    title: "2. Recursive Binary Search (Single Call, n / 2)",
    bigO: "O(log n)",
    badgeCls: "bg-sky-500/20 text-sky-300 border-sky-400/40",
    code: `int bsearch(int a[], int l, int r, int key) {
  if (l > r) return -1;
  int mid = (l + r) / 2;
  if (a[mid] == key) return mid;
  return key < a[mid] ? bsearch(a, l, mid - 1, key)
                      : bsearch(a, mid + 1, r, key);
}`,
    levels: [
      "Box 1: searches 16 elements -> checks mid -> drops HALF!",
      "Box 2: searches 8 elements -> checks mid -> drops HALF!",
      "Box 3: searches 4 elements -> checks mid -> drops HALF!",
      "Box 4: searches 2 -> 1 element -> stops!",
    ],
    formula: "Total Boxes = log₂(n)  |  Work per Box = 1  =>  O(log n)",
    simpleWhy: "It picks ONLY ONE side (left OR right), never both! Every step cuts the array in half, taking log₂(n) boxes.",
  },
  {
    id: "mergesort",
    title: "3. Merge Sort (2 Half-Calls + Merge Loop)",
    bigO: "O(n log n)",
    badgeCls: "bg-violet-500/20 text-violet-300 border-violet-400/40",
    code: `void mergeSort(int a[], int l, int r) {
  if (l >= r) return;
  int m = (l + r) / 2;
  mergeSort(a, l, m);     // Left half
  mergeSort(a, m + 1, r); // Right half
  merge(a, l, m, r);      // Merges both halves -> n work on that level
}`,
    levels: [
      "Level 0: 1 array of size n           -> merges total n elements",
      "Level 1: 2 arrays of size n/2        -> merges total n elements",
      "Level 2: 4 arrays of size n/4        -> merges total n elements",
      "... stops after log₂(n) halving levels!",
    ],
    formula: "Number of Levels = log₂(n)  |  Work at EACH Level = n  =>  O(n log n)",
    simpleWhy: "You slice a loaf of n bread crumbs log₂(n) times, and gluing all pieces at each row adds up to n steps per row -> n × log₂(n)!",
  },
  {
    id: "fib-hanoi",
    title: "4. Naive Fibonacci / Tower of Hanoi (2 Calls, n - 1)",
    bigO: "O(2ⁿ)",
    badgeCls: "bg-rose-500/20 text-rose-300 border-rose-400/40",
    code: `void hanoi(int n, char s, char a, char d) {
  if (n == 1) { move(1, s, d); return; }
  hanoi(n - 1, s, d, a); // Branch 1
  move(n, s, d);
  hanoi(n - 1, a, s, d); // Branch 2 -> DOUBLES boxes every level!
}`,
    levels: [
      "Level 0: 1 call (hanoi(n))",
      "Level 1: 2 calls (n - 1)",
      "Level 2: 4 calls (n - 2)",
      "Level k: 2^k calls -> total 2^n - 1 moves!",
    ],
    formula: "1 + 2 + 4 + ... + 2^(n-1) = 2ⁿ - 1 boxes  =>  O(2ⁿ)",
    simpleWhy: "Every call spawns TWO nearly equal children! Count doubles at each depth (1 -> 2 -> 4 -> 8 -> 16...), exploding exponentially to O(2ⁿ).",
  },
];

export default function Topic3() {
  const [exId, setExId] = useState("mergesort");
  const active = REC_EXAMPLES.find((e) => e.id === exId) || REC_EXAMPLES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={3} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={3}
        moduleLabel="Module 0.0 · Recursion Complexity Made Easy"
        title={
          <>
            Calculating Recursion Complexity:{" "}
            <span className="text-cyan-400">Count Call Boxes × Work</span>
          </>
        }
        subtitle="Don't panic when a function calls itself! Every recursive algorithm obeys one dead-simple formula: Total Time = (Total Call Boxes Created) × (Work Inside One Box)."
        badges={["Total Boxes × Work", "O(n) Chain", "O(log n) Binary", "O(n log n) Split", "O(2ⁿ) Hanoi"]}
      />

      <TeacherDeskSection
        metaphorTitle="Photocopying Sticky Notes on Your Desk"
        metaphorBody="To calculate recursive time complexity without solving complicated recurrences first, imagine each function call opens ONE sticky-note box on your desk. Count how many boxes get created in total (1 per step -> n boxes; halving -> log n boxes; splitting in 2 with n-1 -> doubles every row to 2ⁿ boxes!), and multiply by the loop inside each box!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Wait Sir — Binary Search makes a recursive call AND Merge Sort makes recursive calls. Why is Binary Search O(log n) while Merge Sort is O(n log n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Look at how much work stays per level! Binary Search throws HALF the array in the trash at every step, doing ONLY 1 comparison per level -> 1 × log n = O(log n). Merge Sort keeps BOTH halves and merges all n items at every level -> n × log n = O(n log n)!",
          },
        ]}
      />

      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <Layers className="w-6 h-6" /> 4 Classic Recursive Archetypes (Box-by-Box Trace)
          </h2>
          <Link
            to="/tools/tower-of-hanoi"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold hover:bg-amber-500/25"
          >
            Watch O(2ⁿ - 1) Live in Tower of Hanoi Tool <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {REC_EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setExId(ex.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                exId === ex.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-4">
            <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-cyan-200 overflow-x-auto leading-relaxed">
              {active.code}
            </pre>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Complexity:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-mono font-extrabold border ${active.badgeCls}`}>
                {active.bigO}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-4">
            <div className="text-xs font-mono uppercase text-amber-300 font-bold">Call Box Breakdown</div>
            <div className="space-y-2">
              {active.levels.map((lvl, idx) => (
                <div key={idx} className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200">
                  {lvl}
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 font-mono text-xs sm:text-sm text-emerald-300 font-bold">
              {active.formula}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{active.simpleWhy}</p>
          </div>
        </div>
      </section>

      <ComplexityTopicFooter />
    </div>
  );
}
