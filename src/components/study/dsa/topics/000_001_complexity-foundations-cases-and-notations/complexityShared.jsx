// ============================================================================
// complexityShared.jsx - Shared Complexity Atlas Engine, Data & Reusable UI
// Used across Special Segment: Master Complexity Atlas (Modules 000_001..003)
// ============================================================================

import React from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";

// ----------------------------------------------------------------------------
// 1. MODULE NAVIGATION METADATA
// ----------------------------------------------------------------------------
export const SPECIAL_COMPLEXITY_MODULES = [
  {
    slug: "000_000_how-to-calculate-time-complexity-easy-guide",
    shortName: "0.0 Easy Calculation Guide",
    topics: [
      "Golden 3-Rule Step Counting (O(1) & O(n))",
      "Loops Cheat Sheet (Single, Nested, Halving, √n)",
      "If-Else, Break, Two Variables & Two Pointers",
      "Recursive Code (Factorial, MergeSort, Fib & Hanoi)",
      "10 Everyday Algorithms Solved + Quick Quiz",
    ],
  },
  {
    slug: "000_001_complexity-foundations-cases-and-notations",
    shortName: "0.1 Foundations & Cases",
    topics: [
      "Time vs Space (Total vs Auxiliary)",
      "Best, Average, Worst & Amortized",
      "Asymptotic Notations (O, Ω, Θ, o, ω)",
      "Complexity Rules & Edge-Case Traps",
    ],
  },
  {
    slug: "000_002_all-time-complexity-growth-classes",
    shortName: "0.2 All Growth Classes",
    topics: [
      "Master Complexity Hierarchy & Graph",
      "Constant & Sublinear: O(1) to O(√n)",
      "Linear & Linearithmic: O(n) to O(n√n)",
      "Polynomial: O(n²), O(n³) & O(nᵏ)",
      "Exponential, Factorial & O(nⁿ)",
    ],
  },
  {
    slug: "000_003_specialized-and-theoretical-complexity-types",
    shortName: "0.3 Space, Amortized & P/NP",
    topics: [
      "All Space Complexities & Call Stack",
      "Recurrence & Amortized Complexities",
      "P, NP, NP-Complete, NP-Hard & FPT",
      "Optimization Case Studies & Lab",
    ],
  },
];

// ----------------------------------------------------------------------------
// 2. MATHEMATICAL HELPERS FOR ALL COMPLEXITY CLASSES
// ----------------------------------------------------------------------------
export function logStar(n) {
  if (n <= 1) return 0;
  let steps = 0;
  let cur = n;
  while (cur > 1) {
    cur = Math.log2(cur);
    steps++;
    if (steps > 10) break;
  }
  return steps;
}

export function factorialApprox(n) {
  if (n <= 1) return 1;
  if (n > 170) return Infinity;
  let prod = 1;
  for (let i = 2; i <= n; i++) prod *= i;
  return prod;
}

export const ALL_GROWTH_CLASSES = [
  {
    id: "O1",
    notation: "O(1)",
    name: "Constant",
    tier: "Instant",
    color: "#10b981",
    badgeCls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    scaling: "1x (stays constant when N doubles)",
    maxN1Sec: "Unlimited (∞)",
    evalOps: () => 1,
    examples: "Array access arr[i], Hash lookup (avg), Stack push/pop, Bitwise even/odd, Pointer swap",
    why: "Fixed number of machine instructions independent of input size N.",
  },
  {
    id: "Oalpha",
    notation: "O(α(n)) / O(log* n)",
    name: "Inverse Ackermann / Iterated Log",
    tier: "Practically Constant",
    color: "#34d399",
    badgeCls: "bg-teal-500/15 text-teal-300 border-teal-500/40",
    scaling: "<= 5 operations for N <= 2^65536",
    maxN1Sec: "> 10^10000",
    evalOps: (n) => Math.max(1, logStar(n)),
    examples: "Disjoint Set Union (Union by Rank + Path Compression)",
    why: "Applies repeated logarithms until reaching <= 1; grows slower than any conceivable cosmic input.",
  },
  {
    id: "Ologlogn",
    notation: "O(log log n)",
    name: "Double Logarithmic",
    tier: "Ultra-Fast",
    color: "#06b6d4",
    badgeCls: "bg-cyan-500/15 text-cyan-300 border-cyan-500/40",
    scaling: "Adds < 1 step when N squares (N -> N^2)",
    maxN1Sec: "> 10^18",
    evalOps: (n) => (n <= 2 ? 1 : Math.log2(Math.log2(n))),
    examples: "Interpolation Search (uniform keys), Van Emde Boas Tree ops, Sieve inner sum",
    why: "Repeatedly takes square root of search space rather than halving.",
  },
  {
    id: "Ologn",
    notation: "O(log n)",
    name: "Logarithmic",
    tier: "Very Fast",
    color: "#38bdf8",
    badgeCls: "bg-sky-500/15 text-sky-300 border-sky-500/40",
    scaling: "+1 step when N doubles (N -> 2N)",
    maxN1Sec: "> 10^18",
    evalOps: (n) => (n <= 1 ? 1 : Math.log2(n)),
    examples: "Binary Search, AVL/RB Tree lookup, Binary Heap push/pop, Fast Power (a^b mod m)",
    why: "Divides remaining problem size by a constant factor (e.g., 2) on every step.",
  },
  {
    id: "Osqrtn",
    notation: "O(√n)",
    name: "Sublinear / Square Root",
    tier: "Fast Sublinear",
    color: "#60a5fa",
    badgeCls: "bg-blue-500/15 text-blue-300 border-blue-500/40",
    scaling: "1.41x when N doubles; 10x when N becomes 100N",
    maxN1Sec: "~10^16",
    evalOps: (n) => Math.sqrt(Math.max(1, n)),
    examples: "Primality Trial Division (i*i <= n), Jump Search, Integer Factorization, Sqrt Decomposition",
    why: "Factors pair up around √n, or data splits into √n blocks of size √n.",
  },
  {
    id: "On",
    notation: "O(n)",
    name: "Linear",
    tier: "Scalable",
    color: "#818cf8",
    badgeCls: "bg-indigo-500/15 text-indigo-300 border-indigo-500/40",
    scaling: "2x when N doubles",
    maxN1Sec: "~10^8",
    evalOps: (n) => n,
    examples: "Linear Search, Kadane's Max Subarray, Two-Pointer scan, BFS/DFS (V+E), Counting Sort (k=O(n))",
    why: "Visits every element a small constant number of times in a single pass.",
  },
  {
    id: "Onlogn",
    notation: "O(n log n)",
    name: "Linearithmic (Quasilinear)",
    tier: "Production Gold Standard",
    color: "#a78bfa",
    badgeCls: "bg-violet-500/15 text-violet-300 border-violet-500/40",
    scaling: "~2.1x to 2.2x when N doubles",
    maxN1Sec: "~5 × 10^6",
    evalOps: (n) => (n <= 1 ? 1 : n * Math.log2(n)),
    examples: "Merge Sort, Heap Sort, Quick Sort (avg), FFT intuition, Comparison-Sort lower bound",
    why: "Processes N items across log2(N) divide-and-conquer levels (or N log2 N comparisons).",
  },
  {
    id: "Onsqrtn",
    notation: "O(n √n)",
    name: "N-Root-N (1.5 Power)",
    tier: "Moderate",
    color: "#c084fc",
    badgeCls: "bg-purple-500/15 text-purple-300 border-purple-500/40",
    scaling: "~2.83x when N doubles",
    maxN1Sec: "~2 × 10^5",
    evalOps: (n) => n * Math.sqrt(Math.max(1, n)),
    examples: "Mo's Offline Query Algorithm (N ≈ Q), Block Sqrt DP / Factorization over 1..N",
    why: "Combines a linear scan/query batch with √n block boundaries.",
  },
  {
    id: "On2",
    notation: "O(n²)",
    name: "Quadratic",
    tier: "Slow for Large N",
    color: "#f59e0b",
    badgeCls: "bg-amber-500/15 text-amber-300 border-amber-500/40",
    scaling: "4x when N doubles",
    maxN1Sec: "~10,000",
    evalOps: (n) => n * n,
    examples: "Bubble/Selection/Insertion Sort, All-Pairs Nested Loops, 2D Grid DP, Naive String Match",
    why: "Pairs every element with up to every other element in dependent or 2D loops.",
  },
  {
    id: "On3",
    notation: "O(n³)",
    name: "Cubic",
    tier: "Small Graphs / Matrices",
    color: "#fb923c",
    badgeCls: "bg-orange-500/15 text-orange-300 border-orange-500/40",
    scaling: "8x when N doubles",
    maxN1Sec: "~450",
    evalOps: (n) => n * n * n,
    examples: "Naive Matrix Multiply, Floyd-Warshall All-Pairs Shortest Path, Interval DP (MCM)",
    why: "Three nested loops or N choices at each (i, j) pair.",
  },
  {
    id: "O2n",
    notation: "O(2ⁿ)",
    name: "Exponential",
    tier: "Intractable (> 30)",
    color: "#f43f5e",
    badgeCls: "bg-rose-500/15 text-rose-300 border-rose-500/40",
    scaling: "Squares! (O(2^n) -> O(2^(2n))) when N doubles; 2x per +1 item",
    maxN1Sec: "~26",
    evalOps: (n) => (n > 1000 ? Infinity : Math.pow(2, n)),
    examples: "Power Set (all subsets), Naive Fibonacci (1.618^n), Tower of Hanoi, 0/1 Knapsack Brute Force",
    why: "Two independent choices (include/exclude) branch recursively for each of N elements.",
  },
  {
    id: "Onfact",
    notation: "O(n!)",
    name: "Factorial",
    tier: "Severe Explosion (> 12)",
    color: "#ef4444",
    badgeCls: "bg-red-500/15 text-red-300 border-red-500/40",
    scaling: "Multiplies by (N+1) for EVERY single +1 element",
    maxN1Sec: "~11",
    evalOps: (n) => factorialApprox(n),
    examples: "Generating All Permutations, Brute-Force Traveling Salesperson (TSP), Unpruned N-Queens",
    why: "n choices for slot 1, (n-1) for slot 2, ... down to 1.",
  },
  {
    id: "Onn",
    notation: "O(nⁿ)",
    name: "Super-Exponential",
    tier: "Extreme Explosion (> 9)",
    color: "#dc2626",
    badgeCls: "bg-red-700/20 text-red-300 border-red-500/50",
    scaling: "Fastest classical combinatorial blow-up",
    maxN1Sec: "~8",
    evalOps: (n) => (n > 140 ? Infinity : Math.pow(n, n)),
    examples: "Enumerating all functions f: {1..n}->{1..n}, unrestricted N-slot N-color brute assignments",
    why: "Each of N positions independently accepts all N values without pruning.",
  },
];

export function formatOps(ops) {
  if (!Number.isFinite(ops) || ops > 1e300) return "∞ (Overflow)";
  if (ops < 1000) return Math.round(ops).toLocaleString();
  if (ops < 1e9) return Math.round(ops).toLocaleString();
  return ops.toExponential(2);
}

export function formatDuration(ops, opsPerSec = 1e8) {
  if (!Number.isFinite(ops) || ops > 1e300) return "Beyond Cosmic Time (> 10^290 yrs)";
  const sec = ops / opsPerSec;
  if (sec < 1e-6) return `${(sec * 1e9).toFixed(1)} ns`;
  if (sec < 1e-3) return `${(sec * 1e6).toFixed(1)} µs`;
  if (sec < 1) return `${(sec * 1e3).toFixed(2)} ms`;
  if (sec < 60) return `${sec.toFixed(2)} sec`;
  const min = sec / 60;
  if (min < 60) return `${min.toFixed(1)} min`;
  const hr = min / 60;
  if (hr < 24) return `${hr.toFixed(1)} hrs`;
  const days = hr / 24;
  if (days < 365.25) return `${days.toFixed(1)} days`;
  const yrs = days / 365.25;
  if (yrs < 1e6) return `${yrs.toFixed(1)} years`;
  if (yrs < 1e10) return `${(yrs / 1e6).toFixed(1)} million yrs`;
  return `${yrs.toExponential(1)} years`;
}

// ----------------------------------------------------------------------------
// 3. SHARED NAVIGATION & LAYOUT COMPONENTS (KEEPS TOPICS DRY)
// ----------------------------------------------------------------------------
export function ComplexityAtlasNav({ currentSlug, currentTopicIndex }) {
  const activeMod =
    SPECIAL_COMPLEXITY_MODULES.find((m) => m.slug === currentSlug) || SPECIAL_COMPLEXITY_MODULES[0];

  return (
    <nav className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
          Special Complexity Segment · Switch Module
        </div>
        <div className="flex flex-wrap gap-2">
          {SPECIAL_COMPLEXITY_MODULES.map((m) => {
            const isCurr = m.slug === currentSlug;
            return (
              <Link
                key={m.slug}
                to={`/dsa/topic/${m.slug}/0`}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  isCurr
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-200"
                }`}
              >
                {m.shortName}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono uppercase text-slate-400 mr-1">
          Chapters in {activeMod.shortName}:
        </span>
        {activeMod.topics.map((title, idx) => {
          const active = idx === currentTopicIndex;
          return (
            <Link
              key={idx}
              to={`/dsa/topic/${activeMod.slug}/${idx}`}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                active
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                  : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {idx}. {title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function ComplexityHeader({ moduleSlug, topicIndex, moduleLabel, title, subtitle, badges = [] }) {
  return (
    <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
      <div className="flex flex-wrap gap-2 text-xs font-mono">
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
          SPECIAL COMPLEXITY SEGMENT · TOPIC {topicIndex}
        </span>
        <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold">
          {moduleLabel}
        </span>
        {badges.map((b, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold"
          >
            {b}
          </span>
        ))}
      </div>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
        {title}
      </h1>
      <p className="text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">{subtitle}</p>
      <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-400 pt-1">
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-cyan-300">
          Module: {moduleSlug}
        </span>
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-emerald-300">
          Coder &amp; AccoTax · Barrackpore Lab
        </span>
        <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300">
          Mentor: Sukanta Hui
        </span>
      </div>
    </header>
  );
}

export function TeacherDeskSection({ metaphorTitle, metaphorBody, dialogue = [] }) {
  return (
    <section className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/30 p-6 md:p-8 shadow-xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-2xl">
          👨‍🏫
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
            Teacher&apos;s Desk: Intuition First, Formulas Second
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Sukanta Hui &amp; Barrackpore Lab Classroom Discussion
          </p>
        </div>
      </div>

      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2.5">
        <h3 className="text-base font-bold text-emerald-300 flex items-center gap-2">
          <span>💡</span> {metaphorTitle}
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{metaphorBody}</p>
      </div>

      {dialogue.length > 0 && (
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-base font-bold text-sky-300 flex items-center gap-2">
            <span>💬</span> Barrackpore Lab Q&amp;A
          </h3>
          <div className="space-y-3 border-l-2 border-cyan-500/40 pl-4 text-xs sm:text-sm">
            {dialogue.map((line, i) => (
              <p key={i} className="leading-relaxed text-slate-200">
                <strong
                  className={
                    line.speaker === "Sukanta Sir" ? "text-cyan-300" : "text-emerald-300"
                  }
                >
                  {line.speaker}:
                </strong>{" "}
                <em>&ldquo;{line.text}&rdquo;</em>
              </p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function ComplexityTopicFooter({
  demoCode,
  codeTitle,
  questions,
  faqTitle,
  faqSubtitle,
  noteText,
  noteTitle,
}) {
  return (
    <>
      {demoCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>🛠️</span> Runnable C Complexity Benchmark &amp; Verification Code
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title={codeTitle || "complexity_demo.c"}
          />
        </section>
      )}

      {questions && (
        <section className="max-w-6xl mx-auto">
          <FAQTemplate
            title={faqTitle || "Mastery Quiz (30 Questions)"}
            subtitle={faqSubtitle}
            questions={questions}
          />
        </section>
      )}

      {noteText && (
        <section className="max-w-6xl mx-auto">
          <PlainTextPrint content={noteText} title={noteTitle || "Complexity Revision Note"} />
        </section>
      )}

      <section className="max-w-6xl mx-auto">
        <Teacher />
      </section>
    </>
  );
}
