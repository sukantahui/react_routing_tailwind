import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import { Calculator, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

const SLUG = "000_000_how-to-calculate-time-complexity-easy-guide";

const SIMPLE_SNIPPETS = [
  {
    id: "const",
    name: "Example 1: Add Two Numbers",
    badge: "O(1) — Constant",
    badgeCls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
    easyTakeaway:
      "Does changing n from 5 to 1,000,000 change how many lines run? NO! It always takes 3 simple steps -> O(1).",
    formula: (n) => `1 + 1 + 1 = 3 steps (no matter if n = ${n} or 10⁹)`,
    bigO: "O(1)",
    lines: [
      { code: "int a = 10;", countLabel: () => "1 step", evalCount: () => 1, note: "Simple variable assignment = 1 step." },
      { code: "int b = 20;", countLabel: () => "1 step", evalCount: () => 1, note: "Another single assignment = 1 step." },
      { code: "int sum = a + b;", countLabel: () => "1 step", evalCount: () => 1, note: "1 addition + 1 store = 1 fixed step." },
    ],
  },
  {
    id: "single-loop",
    name: "Example 2: Say Hello n Times",
    badge: "O(n) — Linear",
    badgeCls: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    easyTakeaway:
      "The loop runs once for every item from 0 to n - 1. Double n -> double steps! So we get O(n).",
    formula: (n) => `1 + ${n} + 1 = ${n + 2} steps  ->  Drop "+2"  ->  O(n)`,
    bigO: "O(n)",
    lines: [
      { code: "int total = 0;", countLabel: () => "1 step", evalCount: () => 1, note: "Setup line runs 1 time before loop starts." },
      { code: "for (int i = 0; i < n; i++) {", countLabel: (n) => `${n} times`, evalCount: (n) => n, note: (n) => `Runs once per number 0..${n - 1} (${n} passes).` },
      { code: '  total += arr[i];', countLabel: (n) => `${n} steps`, evalCount: (n) => n, note: (n) => `Runs ${n} times (inside the loop).` },
      { code: "return total;", countLabel: () => "1 step", evalCount: () => 1, note: "Final return runs 1 time." },
    ],
  },
  {
    id: "two-loops",
    name: "Example 3: Two Separate Loops (One After Another)",
    badge: "O(n) — Still Linear!",
    badgeCls: "bg-sky-500/20 text-sky-300 border-sky-400/40",
    easyTakeaway:
      "First loop takes n steps, second loop takes n steps. Total = 2n steps. In Big-O we drop multiplier 2 -> STILL O(n)!",
    formula: (n) => `${n} + ${n} + 1 = ${2 * n + 1} steps  ->  Drop "2" and "+1"  ->  O(n)`,
    bigO: "O(n)",
    lines: [
      { code: "for (int i = 0; i < n; i++) sum += a[i];", countLabel: (n) => `${n} steps`, evalCount: (n) => n, note: "Loop #1 visits n elements." },
      { code: "for (int j = 0; j < n; j++) prod *= a[j];", countLabel: (n) => `${n} steps`, evalCount: (n) => n, note: "Loop #2 ALSO visits n elements (wait until Loop #1 finishes!)." },
      { code: "printf(\"%d %d\", sum, prod);", countLabel: () => "1 step", evalCount: () => 1, note: "Prints once at the end." },
    ],
  },
  {
    id: "combo",
    name: "Example 4: Loop + Nested Pair Loop",
    badge: "O(n²) — Quadratic Drop Rule",
    badgeCls: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    easyTakeaway:
      "Steps = n² + n + 5. When n = 1,000, n² = 1,000,000 dwarfs n = 1,000! Keep ONLY the fastest-growing bully -> O(n²).",
    formula: (n) => `${n * n} + ${n} + 5 = ${n * n + n + 5} steps  ->  Keep n²  ->  O(n²)`,
    bigO: "O(n²)",
    lines: [
      { code: "int count = 0; // plus 4 quick lines", countLabel: () => "5 steps", evalCount: () => 5, note: "Small fixed setup lines = 5 steps." },
      { code: "for (int k = 0; k < n; k++) count++;", countLabel: (n) => `${n} steps`, evalCount: (n) => n, note: (n) => `Adds ${n} steps (linear term).` },
      { code: "for (i = 0; i < n; i++) for (j = 0; j < n; j++) pairs++;", countLabel: (n) => `${n * n} steps`, evalCount: (n) => n * n, note: (n) => `${n} × ${n} = ${n * n} steps (quadratic term!).` },
    ],
  },
];

export default function Topic0() {
  const [nVal, setNVal] = useState(10);
  const [snipId, setSnipId] = useState("single-loop");

  const active = SIMPLE_SNIPPETS.find((s) => s.id === snipId) || SIMPLE_SNIPPETS[0];
  const totalSteps = active.lines.reduce((acc, l) => acc + l.evalCount(nVal), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={0} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={0}
        moduleLabel="Module 0.0 · Start Here (Beginner Friendly)"
        title={
          <>
            How to Calculate <span className="text-cyan-400">Time Complexity</span> in 3 Super-Easy Steps
          </>
        }
        subtitle="Forget scary Greek symbols for 5 minutes! Time Complexity simply asks: 'If my input size n doubles, how many extra steps does my code take?' Learn the 3-Step Counting Trick on everyday C code right here."
        badges={["3-Step Recipe", "Zero Jargon", "Line-by-Line Lab", "Drop Constants Rule"]}
      />

      <TeacherDeskSection
        metaphorTitle="Pizza Delivery vs Counting Every Step on a Staircase"
        metaphorBody="Imagine walking up a staircase with n steps. Measuring Time Complexity in milliseconds is unreliable because a faster runner (faster CPU) finishes quicker! Instead, we count 'how many steps tall is the staircase as a function of n?'. Walk 3 flat steps (always 3 -> O(1)), climb 1 staircase of n steps (O(n)), or climb n staircases each with n steps (O(n²))."
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, everyone talks about O(n) and O(n²), but when I see a C program in an exam, how do I actually start calculating its time complexity?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Follow just THREE golden rules! First: count how many times each single line executes using input n. Second: add the counts together. Third: drop plain numbers like +5 or ×2, and keep ONLY the biggest bully term (like n² beats n)!",
          },
          {
            speaker: "Tuhina",
            text: "Wait — so if my code takes 2n + 5 steps, I just drop the 2 and the 5 and answer O(n)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Exactly! Whether it takes 1n + 5 steps or 2n + 1 steps, doubling n still roughly doubles your waiting time. Big-O captures that growth shape cleanly!",
          },
        ]}
      />

      {/* The Golden 3-Rule Cards */}
      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-cyan-400" />
          The 3-Step Pen-and-Paper Recipe (Memorize This!)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-5 space-y-2">
            <div className="text-xs font-mono uppercase text-cyan-300 font-bold">Step 1 · Count Each Line</div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Give every simple line (<code className="text-cyan-300 font-mono">a = 5</code>, <code className="text-cyan-300 font-mono">sum += x</code>, <code className="text-cyan-300 font-mono">return</code>) a cost of <strong>1</strong>. Multiply by how many times its loop runs!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-5 space-y-2">
            <div className="text-xs font-mono uppercase text-emerald-300 font-bold">Step 2 · Add Sequential Blocks</div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Code running <strong>one after another</strong>? Add their counts (<code className="text-emerald-300 font-mono">n + n = 2n</code>). Code <strong>nested inside</strong> a loop? Multiply them (<code className="text-amber-300 font-mono">n × n = n²</code>)!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-amber-500/30 p-5 space-y-2">
            <div className="text-xs font-mono uppercase text-amber-300 font-bold">Step 3 · Keep Biggest Bully Only</div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Drop constant multipliers (<code className="text-amber-300 font-mono">5n → n</code>) and smaller terms (<code className="text-amber-300 font-mono">n² + 10n + 4 → n²</code>). If only numbers remain (<code className="text-emerald-300 font-mono">7</code>), write <strong>O(1)</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Line-by-Line Step Counter Lab */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <Calculator className="w-6 h-6" /> Interactive Step Counter: Try Different n Values!
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Pick a code snippet and change <strong>n</strong> to see exact execution steps add up line by line.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400 pl-2">Try n =</span>
            {[5, 10, 50, 100].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setNVal(val)}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition ${
                  nVal === val ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SIMPLE_SNIPPETS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSnipId(s.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                snipId === s.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900/70 border-b border-slate-800">
            <span className="text-sm font-bold text-white">{active.name}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${active.badgeCls}`}>
              {active.badge}
            </span>
          </div>

          <div className="divide-y divide-slate-800/70">
            {active.lines.map((line, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 items-center text-xs sm:text-sm">
                <pre className="md:col-span-5 font-mono text-cyan-200 overflow-x-auto">{line.code}</pre>
                <div className="md:col-span-2 font-mono font-bold text-amber-300">
                  → {line.countLabel(nVal)}
                </div>
                <div className="md:col-span-5 text-slate-300 text-xs">
                  {typeof line.note === "function" ? line.note(nVal) : line.note}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-emerald-950/25 border-t border-emerald-500/30 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-mono text-emerald-300 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Total at n = {nVal}: {totalSteps.toLocaleString()} steps
              </div>
              <div className="text-sm font-mono font-extrabold px-3 py-1 rounded-lg bg-slate-950 border border-emerald-400/40 text-emerald-300">
                Final Answer: {active.bigO}
              </div>
            </div>
            <div className="text-xs font-mono text-slate-300 flex items-center gap-2">
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{active.formula(nVal)}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200">{active.easyTakeaway}</p>
          </div>
        </div>
      </section>

      {/* Why Drop Constants Visual Table */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-4">
        <h2 className="text-xl font-bold text-amber-300">
          Why Do We Drop &ldquo;+5&rdquo; and &ldquo;×2&rdquo; in Step 3? Look at Huge Numbers!
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Suppose your formula is <code className="text-cyan-300 font-mono">T(n) = 3n² + 50n + 100</code>. When <code className="font-mono">n</code> is tiny (<code className="font-mono">n = 2</code>), the <code className="font-mono">100</code> matters. Once <code className="font-mono">n = 10,000</code>, look how completely <code className="text-amber-300 font-mono">n²</code> takes over:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                <th className="p-3">Input n</th>
                <th className="p-3">Constant (+100)</th>
                <th className="p-3">Linear (+50n)</th>
                <th className="p-3">Quadratic (3n²)</th>
                <th className="p-3">% Controlled by n²</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono text-slate-200">
              <tr>
                <td className="p-3 font-bold">n = 10</td>
                <td className="p-3">100</td>
                <td className="p-3">500</td>
                <td className="p-3 text-amber-300">300</td>
                <td className="p-3 text-slate-400">33%</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">n = 1,000</td>
                <td className="p-3">100</td>
                <td className="p-3">50,000</td>
                <td className="p-3 text-amber-300">3,000,000</td>
                <td className="p-3 text-emerald-300 font-bold">98.3%</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">n = 100,000</td>
                <td className="p-3">100</td>
                <td className="p-3">5,000,000</td>
                <td className="p-3 text-amber-300">30,000,000,000</td>
                <td className="p-3 text-emerald-300 font-bold">99.98% → O(n²)!</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <ComplexityTopicFooter />
    </div>
  );
}
