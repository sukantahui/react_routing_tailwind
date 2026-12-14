import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import { Repeat, Eye } from "lucide-react";

const SLUG = "000_000_how-to-calculate-time-complexity-easy-guide";

const LOOP_PATTERNS = [
  {
    id: "single",
    title: "1. Standard Loop (i++)",
    bigO: "O(n)",
    badgeCls: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    code: "for (int i = 0; i < n; i++) {\n  ops++;\n}",
    traceAt16: "i = 0, 1, 2, 3, ..., 15 -> 16 ticks",
    ruleClue: "Counter adds +1 each time -> n ticks -> O(n)",
    explanation:
      "Every pass increases i by 1 until reaching n. For n = 16 it ticks 16 times; for n = 1,000 it ticks 1,000 times. Straight line growth = O(n).",
  },
  {
    id: "step2",
    title: "2. Skip-Step Loop (i += 2 or i += 5)",
    bigO: "O(n)",
    badgeCls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
    code: "for (int i = 0; i < n; i += 2) {\n  ops++;\n}",
    traceAt16: "i = 0, 2, 4, 6, 8, 10, 12, 14 -> 8 ticks (n / 2)",
    ruleClue: "Adding any fixed jump (+2, +5, +100) gives n/c -> Drop 1/c -> Still O(n)!",
    explanation:
      "Even though i += 2 finishes twice as fast (n/2 steps instead of n), remember Step 3: drop constant multipliers! 0.5 * n simplifies cleanly to O(n).",
  },
  {
    id: "halving",
    title: "3. Halving Loop (i /= 2 or i *= 2)",
    bigO: "O(log n)",
    badgeCls: "bg-sky-500/20 text-sky-300 border-sky-400/40",
    code: "for (int i = n; i >= 1; i /= 2) {\n  ops++;\n}",
    traceAt16: "i = 16 -> 8 -> 4 -> 2 -> 1 -> ONLY 5 ticks!",
    ruleClue: "Multiplying or dividing loop counter (*= 2 or /= 2) ALWAYS gives O(log n)!",
    explanation:
      "Each step cuts the remaining distance in HALF! Starting at 16 takes only 5 steps. Starting at 1,000,000 takes only ~20 steps because 2^20 > 1,000,000! Anytime i multiplies or divides by a constant, think O(log n).",
  },
  {
    id: "sqrt",
    title: "4. Square-Root Loop (i * i <= n)",
    bigO: "O(√n)",
    badgeCls: "bg-blue-500/20 text-blue-300 border-blue-400/40",
    code: "for (int i = 1; i * i <= n; i++) {\n  if (n % i == 0) factors++;\n}",
    traceAt16: "i = 1, 2, 3, 4 (stops when 5*5 = 25 > 16) -> 4 ticks!",
    ruleClue: "Condition checks i * i <= n -> stops at i = √n -> O(√n)!",
    explanation:
      "Because the loop quits once i² crosses n, it stops at the square root of n! At n = 16 it stops at 4; at n = 1,000,000 it stops at 1,000. Used in Prime Checking!",
  },
  {
    id: "nested-square",
    title: "5. Nested Full Loops (j < n inside i < n)",
    bigO: "O(n²)",
    badgeCls: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    code: "for (int i = 0; i < n; i++) {\n  for (int j = 0; j < n; j++) {\n    ops++;\n  }\n}",
    traceAt16: "For each of 16 values of i, inner loop runs 16 times -> 16 × 16 = 256 ticks",
    ruleClue: "Independent nested loops multiply: O(n) × O(n) = O(n²)",
    explanation:
      "Like filling a chessboard with n rows and n columns: Row 0 does n cells, Row 1 does n cells, ..., Row n-1 does n cells. Total work = n × n = n².",
  },
  {
    id: "triangle",
    title: "6. Triangle Loop (j < i or j = i..n)",
    bigO: "O(n²)",
    badgeCls: "bg-rose-500/20 text-rose-300 border-rose-400/40",
    code: "for (int i = 0; i < n; i++) {\n  for (int j = 0; j <= i; j++) {\n    ops++;\n  }\n}",
    traceAt16: "1 + 2 + 3 + ... + 16 = (16 × 17) / 2 = 136 ticks (half a square!)",
    ruleClue: "1 + 2 + 3 + ... + n = n(n+1)/2 ≈ 0.5 n² -> STILL O(n²)!",
    explanation:
      "Careful! Beginners guess O(n) because j stops early at i. Actually it paints half a square (a triangle of area n²/2). Drop the 1/2 multiplier -> still O(n²)! (Example: Selection Sort & Bubble Sort).",
  },
  {
    id: "nlogn",
    title: "7. Outer n Loop + Inner Halving Loop",
    bigO: "O(n log n)",
    badgeCls: "bg-violet-500/20 text-violet-300 border-violet-400/40",
    code: "for (int i = 0; i < n; i++) {\n  for (int j = n; j >= 1; j /= 2) {\n    ops++;\n  }\n}",
    traceAt16: "Outer runs 16 times × Inner runs 5 times = 80 ticks",
    ruleClue: "Outer O(n) × Inner O(log n) = O(n log n)",
    explanation:
      "Nested loops multiply! Outer gives n, inner halves j each time giving log n. Together: n × log n = O(n log n) — the exact sweet spot of Merge Sort & Heap Sort!",
  },
];

export default function Topic1() {
  const [selectedId, setSelectedId] = useState("halving");
  const active = LOOP_PATTERNS.find((p) => p.id === selectedId) || LOOP_PATTERNS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={1} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={1}
        moduleLabel="Module 0.0 · Loop Pattern Cheat Sheet"
        title={
          <>
            Calculating Loop Complexity: <span className="text-cyan-400">7 Everyday Patterns</span>
          </>
        }
        subtitle="90% of exam and interview questions boil down to just 7 loop patterns! Learn how to spot each pattern in 3 seconds by looking at how the loop variable changes."
        badges={["i++ vs i+=2", "i /= 2 -> log n", "i*i <= n -> √n", "Triangle j <= i"]}
      />

      <TeacherDeskSection
        metaphorTitle="Just Watch How Fast the Loop Variable Moves!"
        metaphorBody="Don't guess blindly when you see a for-loop. Look at ONE thing only: the update expression at the end of for(...)! Walking +1 or +2 takes linear O(n) steps. Doubling or halving (*=2 or /=2) teleports logarithmically in O(log n) steps. Squaring checks (i*i <= n) stop early at O(√n)."
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Wait Sir, why is the Triangle Loop (for j = 0; j <= i) still O(n²) when j doesn't go all the way to n?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Draw it on graph paper for n = 4! Row 1 paints 1 box, Row 2 paints 2 boxes, Row 3 paints 3 boxes, Row 4 paints 4 boxes. You just drew half of a 4×4 square — area is n²/2! Drop the ÷2 constant, and half of a square still grows quadratically as O(n²)!",
          },
        ]}
      />

      {/* Interactive 7 Loop Decoder */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <Repeat className="w-6 h-6" /> Click Any Loop Pattern to Inspect Its Exact Count at n = 16
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Compare exact step traces side by side to build instant pattern recognition.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LOOP_PATTERNS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                selectedId === p.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-slate-950 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs font-mono uppercase text-slate-400 mb-2">C Code Snippet</div>
              <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-200 overflow-x-auto leading-relaxed">
                {active.code}
              </pre>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Time Complexity:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-mono font-extrabold border ${active.badgeCls}`}>
                {active.bigO}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-4">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 space-y-1">
              <div className="text-[11px] font-mono uppercase text-emerald-300 font-bold flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> Dry Run at n = 16
              </div>
              <div className="text-xs sm:text-sm font-mono text-white">{active.traceAt16}</div>
            </div>

            <div className="rounded-xl bg-amber-950/25 border border-amber-500/30 p-3.5 space-y-1">
              <div className="text-[11px] font-mono uppercase text-amber-300 font-bold">Instant Exam Clue</div>
              <div className="text-xs sm:text-sm font-semibold text-amber-200">{active.ruleClue}</div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{active.explanation}</p>
          </div>
        </div>
      </section>

      {/* Quick Glance Matrix */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">3-Second Loop Cheat Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                <th className="p-3">What You See in Code</th>
                <th className="p-3">Ticks at n = 16</th>
                <th className="p-3">Ticks at n = 1,024</th>
                <th className="p-3">Complexity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono text-slate-200">
              <tr><td className="p-3">i++; or i += 3;</td><td className="p-3">16 / 6</td><td className="p-3">1,024 / 342</td><td className="p-3 text-cyan-300 font-bold">O(n)</td></tr>
              <tr><td className="p-3">i *= 2; or i /= 2;</td><td className="p-3">5</td><td className="p-3">11</td><td className="p-3 text-sky-300 font-bold">O(log n)</td></tr>
              <tr><td className="p-3">i * i &lt;= n</td><td className="p-3">4</td><td className="p-3">32</td><td className="p-3 text-blue-300 font-bold">O(√n)</td></tr>
              <tr><td className="p-3">j &lt; i inside i &lt; n</td><td className="p-3">120</td><td className="p-3">523,776</td><td className="p-3 text-rose-300 font-bold">O(n²)</td></tr>
              <tr><td className="p-3">j /= 2 inside i &lt; n</td><td className="p-3">80</td><td className="p-3">11,264</td><td className="p-3 text-violet-300 font-bold">O(n log n)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <ComplexityTopicFooter />
    </div>
  );
}
