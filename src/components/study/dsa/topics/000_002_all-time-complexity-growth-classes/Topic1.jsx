import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
  logStar,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/SublinearClassesDemo.c?raw";

const SLUG = "000_002_all-time-complexity-growth-classes";

const SUBLINEAR_TYPES = [
  {
    badge: "O(1) · Constant",
    title: "Fixed Instructions Regardless of N",
    border: "border-emerald-500/40 bg-emerald-950/20",
    heading: "text-emerald-300",
    code: "int val = arr[idx]; // 1 address calc + 1 read",
    examples: "Array index access, Stack push/pop, Hash lookup (avg), Bit parity (n & 1).",
    detail: "Whether array length N is 5 or 500,000,000, RAM computes `base + idx * 4` in 1 step.",
  },
  {
    badge: "O(α(n)) / O(log* n) · Inverse Ackermann",
    title: "Practically Constant (<= 5 in Whole Universe!)",
    border: "border-teal-500/40 bg-teal-950/20",
    heading: "text-teal-300",
    code: "int find(int x) { return p[x]==x ? x : (p[x]=find(p[x])); }",
    examples: "Disjoint Set Union (Path Compression + Union by Rank).",
    detail: "Counts repeated logs until reaching <= 1. Even for N = 2^65536 (far bigger than atoms in cosmos!), log*(N) = 5.",
  },
  {
    badge: "O(log log n) · Double Logarithmic",
    title: "Squares Step Size or Takes √N Every Step",
    border: "border-cyan-500/40 bg-cyan-950/20",
    heading: "text-cyan-300",
    code: "for (long long i = 2; i < n; i = i * i) ops++;",
    examples: "Interpolation Search (uniform keys), Van Emde Boas Tree (O(log log U)), Prime Sieve inner term.",
    detail: "Going `2 -> 4 -> 16 -> 256 -> 65536 -> 4.29e9` hits 4 billion in just 5 loop iterations!",
  },
  {
    badge: "O(log n) · Logarithmic",
    title: "Halves Search Space Per Step (+1 Step When N Doubles)",
    border: "border-sky-500/40 bg-sky-950/20",
    heading: "text-sky-300",
    code: "while (l <= r) { int m = l + (r-l)/2; ... }",
    examples: "Binary Search, AVL / RB Tree search, Binary Heap push/pop, Binary Exponentiation.",
    detail: "Handles N = 1,000,000 in ~20 probes and N = 1,000,000,000,000,000,000 (10^18) in ~60 probes!",
  },
  {
    badge: "O(√n) · Square Root",
    title: "Stops at √N via Divisor Pairs or Block Buckets",
    border: "border-blue-500/40 bg-blue-950/20",
    heading: "text-blue-300",
    code: "for (long long d = 2; d <= n / d; d++) if (n % d == 0) ...",
    examples: "Primality Trial Division, All-Divisor Enumeration, Jump Search, Sqrt Decomposition.",
    detail: "If `N = a * b`, one factor MUST be <= √N. Testing primality for N = 10^14 checks just 10^7 divisors (< 0.1s) instead of 10^14 (~11 days)!",
  },
];

export default function Topic1() {
  const [nExp, setNExp] = useState(1000000);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={1} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={1}
        moduleLabel="Module 0.2 · Sublinear Tiers"
        title={
          <>
            Constant &amp; Sublinear Complexities:{" "}
            <span className="text-emerald-400">O(1), O(α(n)), O(log log n), O(log n) &amp; O(√n)</span>
          </>
        }
        subtitle="The elite fast tier of Computer Science — why arrays hit O(1), Union-Find stays under 5 steps for cosmic N, Binary Search handles 10¹⁸ in 60 steps, and trial division stops at √n."
        badges={["O(1)", "O(α(n))", "O(log log n)", "O(log n)", "O(√n)"]}
      />

      <TeacherDeskSection
        metaphorTitle="Dictionary Lookup vs Stepping Over Every Page"
        metaphorBody="Looking up page 432 directly by page number is O(1). Guessing near 'S' in a uniform phonebook is O(log log N). Opening the dictionary in half repeatedly is O(log N). Splitting a 1,000-page dictionary into 32 chapters of ~32 pages and scanning chapter headers then pages is O(√N). All four finish BEFORE a linear O(N) reader even reaches chapter 2!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, in `for (i = 2; i < n; i = i * i)`, `i` is multiplying — why isn't it O(log n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Multiply by a CONSTANT (`i *= 2`) gives `2^k = n -> k = log2(n)`. Here `i` SQUARES itself (`2^(2^k) = n`), so taking logs TWICE gives `k = log2(log2 n) = O(log log n)`! For n = 4 billion, `i` jumps 2 -> 4 -> 16 -> 256 -> 65536 -> 4e9 in just 5 steps!",
          },
        ]}
      />

      {/* Interactive Sublinear Comparison Lab */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
            Sublinear Step Counter Comparison
          </h2>
          <div className="flex flex-wrap gap-2">
            {[16, 1024, 1000000, 1000000000, 1000000000000].map((v) => (
              <button
                key={v}
                onClick={() => setNExp(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  nExp === v
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                N = {v >= 1e9 ? `10^${Math.round(Math.log10(v))}` : v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-emerald-300">O(1)</div>
            <div className="text-2xl font-extrabold text-white mt-1">1</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-teal-300">O(log* N)</div>
            <div className="text-2xl font-extrabold text-white mt-1">{logStar(nExp)}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-cyan-300">O(log log N)</div>
            <div className="text-2xl font-extrabold text-white mt-1">
              {Math.log2(Math.log2(nExp)).toFixed(1)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-sky-300">O(log₂ N)</div>
            <div className="text-2xl font-extrabold text-white mt-1">
              {Math.log2(nExp).toFixed(1)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-blue-300">O(√N)</div>
            <div className="text-2xl font-extrabold text-white mt-1">
              {Math.round(Math.sqrt(nExp)).toLocaleString()}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Cards for Each Sublinear Type */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {SUBLINEAR_TYPES.map((item) => (
          <div key={item.badge} className={`rounded-2xl border p-6 space-y-3 ${item.border}`}>
            <div className={`text-xs font-mono uppercase font-bold ${item.heading}`}>
              {item.badge}
            </div>
            <h3 className="text-lg font-bold text-white">{item.title}</h3>
            <pre className="text-xs font-mono text-cyan-200 bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto">
              {item.code}
            </pre>
            <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
            <p className="text-xs font-mono text-slate-400">
              <strong className="text-slate-200">Examples:</strong> {item.examples}
            </p>
          </div>
        ))}
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="SublinearClassesDemo.c"
        questions={questions}
        faqTitle="Topic 1 Mastery Quiz: Constant & Sublinear Complexities (30 Questions)"
        faqSubtitle="O(1), O(alpha(n)), O(log log n), O(log n), and O(sqrt(n)) algorithms and derivations"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.2.1: Constant & Sublinear Complexities"
      />
    </div>
  );
}
