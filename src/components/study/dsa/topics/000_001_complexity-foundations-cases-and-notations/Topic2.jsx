import React, { useState, useMemo } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "./complexityShared";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/AsymptoticProofsDemo.c?raw";

const SLUG = "000_001_complexity-foundations-cases-and-notations";

const NOTATIONS = [
  {
    sym: "O(g(n))",
    name: "Big-O",
    analogy: "<= (At Most)",
    math: "0 <= f(n) <= c·g(n)  for all n >= n0",
    limit: "lim f(n)/g(n) < ∞",
    example: "3n + 7 = O(n) AND 3n + 7 = O(n²)",
    cls: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  },
  {
    sym: "Ω(g(n))",
    name: "Big-Omega",
    analogy: ">= (At Least)",
    math: "0 <= c·g(n) <= f(n)  for all n >= n0",
    limit: "lim f(n)/g(n) > 0",
    example: "n² + 5n = Ω(n²) AND n² + 5n = Ω(n)",
    cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  },
  {
    sym: "Θ(g(n))",
    name: "Big-Theta",
    analogy: "== (Tight Sandwich)",
    math: "c1·g(n) <= f(n) <= c2·g(n)  for all n >= n0",
    limit: "0 < lim f(n)/g(n) < ∞",
    example: "3n² + 5n + 10 = Θ(n²)",
    cls: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300",
  },
  {
    sym: "o(g(n))",
    name: "Little-o",
    analogy: "< (Strictly Smaller)",
    math: "For EVERY c > 0, f(n) < c·g(n) eventually",
    limit: "lim f(n)/g(n) = 0",
    example: "100n = o(n²),  but 2n² ≠ o(n²)",
    cls: "border-violet-500/40 bg-violet-500/10 text-violet-300",
  },
  {
    sym: "ω(g(n))",
    name: "Little-omega",
    analogy: "> (Strictly Larger)",
    math: "For EVERY c > 0, f(n) > c·g(n) eventually",
    limit: "lim f(n)/g(n) = ∞",
    example: "n² = ω(n log n),  but 5n ≠ ω(n)",
    cls: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  },
];

export default function Topic2() {
  const [cUpper, setCUpper] = useState(4);
  const [cLower, setCLower] = useState(3);

  const rows = useMemo(() => {
    const out = [];
    for (let n = 1; n <= 12; n++) {
      const fn = 3 * n * n + 5 * n + 10;
      const lo = cLower * n * n;
      const hi = cUpper * n * n;
      out.push({ n, fn, lo, hi, ok: lo <= fn && fn <= hi });
    }
    return out;
  }, [cUpper, cLower]);

  const firstN0 = rows.find((r) => r.ok && rows.filter((x) => x.n >= r.n).every((x) => x.ok))?.n;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={2} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={2}
        moduleLabel="Module 0.1 · Asymptotic Operators"
        title={
          <>
            All 5 Asymptotic Notations:{" "}
            <span className="text-cyan-400">O, Ω, Θ, o, ω</span>
          </>
        }
        subtitle="Master the exact mathematical language that turns messy instruction counts like 3n² + 5n + 10 into clean, proof-backed complexity bounds."
        badges={["Big-O ≤", "Big-Ω ≥", "Big-Θ ==", "Little-o <", "Little-ω >"]}
      />

      <TeacherDeskSection
        metaphorTitle="Speedometer & Speed Limit Analogy"
        metaphorBody="If f(n) is a car's speed curve, Big-O(g(n)) says 'from kilometer n0 onward, your speed NEVER crosses an upper guardrail c·g(n)'. Big-Omega says 'you ALWAYS drive at least as fast as a lower floor c·g(n)'. Big-Theta sandwiches you cleanly between BOTH guardrails! Little-o means the ceiling pulls infinitely far ahead of you."
        dialogue={[
          {
            speaker: "Debangshu",
            text: "Sir, is `10n = O(n²)` wrong or right? My friend says linear functions are O(n), not O(n²).",
          },
          {
            speaker: "Sukanta Sir",
            text: "Mathematically `10n = O(n²)` IS 100% TRUE because Big-O means 'at most' (<=), just like `10 <= 100` is true! What your friend really meant is `10n = Θ(n)` (tight bound) and `10n = o(n²)` (strictly smaller than quadratic).",
          },
        ]}
      />

      {/* 5 Notations Grid */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {NOTATIONS.map((item) => (
          <div
            key={item.name}
            className={`rounded-2xl border p-5 space-y-2.5 ${item.cls}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono font-extrabold">{item.sym}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950/70 border border-slate-700">
                {item.analogy}
              </span>
            </div>
            <div className="text-sm font-bold text-white">{item.name}</div>
            <div className="text-xs font-mono text-slate-200 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
              {item.math}
            </div>
            <div className="text-xs font-mono text-slate-300">
              <strong>Limit Test:</strong> {item.limit}
            </div>
            <div className="text-xs text-slate-200">
              <strong>Example:</strong> {item.example}
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Sandwich Proof Playground */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
              Interactive Proof Explorer: Sandwiching f(n) = 3n² + 5n + 10
            </h2>
            <p className="text-xs text-slate-400">
              Adjust c1 (lower Ω multiplier) and c2 (upper O multiplier) to watch where{" "}
              <code>c1·n² &lt;= f(n) &lt;= c2·n²</code> locks in at threshold <code>n0</code>!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <label className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-emerald-300">c1 = {cLower}</span>
              <input
                type="range"
                min={1}
                max={4}
                step={0.5}
                value={cLower}
                onChange={(e) => setCLower(Number(e.target.value))}
                className="w-24 accent-emerald-400"
              />
            </label>
            <label className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-sky-300">c2 = {cUpper}</span>
              <input
                type="range"
                min={3}
                max={10}
                step={1}
                value={cUpper}
                onChange={(e) => setCUpper(Number(e.target.value))}
                className="w-24 accent-sky-400"
              />
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 px-3">n</th>
                <th className="py-2 px-3 text-emerald-300">c1·n² ({cLower}n²)</th>
                <th className="py-2 px-3 text-white">f(n) = 3n²+5n+10</th>
                <th className="py-2 px-3 text-sky-300">c2·n² ({cUpper}n²)</th>
                <th className="py-2 px-3">Sandwich Valid?</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.n} className="border-b border-slate-900">
                  <td className="py-1.5 px-3 font-bold text-slate-300">{r.n}</td>
                  <td className="py-1.5 px-3 text-emerald-300">{r.lo}</td>
                  <td className="py-1.5 px-3 text-white font-bold">{r.fn}</td>
                  <td className="py-1.5 px-3 text-sky-300">{r.hi}</td>
                  <td className="py-1.5 px-3">
                    {r.ok ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        YES
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                        NO (Before n0)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-xs font-mono px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-200">
          {firstN0
            ? `Sandwich proven inside n <= 12: Threshold n0 = ${firstN0} with c1 = ${cLower}, c2 = ${cUpper} => Θ(n²)!`
            : "Try increasing c2 (or setting c1 <= 3) so the upper curve overtakes 3n² + 5n + 10 before n = 12!"}
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="AsymptoticProofsDemo.c"
        questions={questions}
        faqTitle="Topic 2 Mastery Quiz: Asymptotic Notations (30 Questions)"
        faqSubtitle="Formal proofs, calculus limits, loose vs tight bounds, and asymptotic identities"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.1.2: All 5 Asymptotic Notations"
      />
    </div>
  );
}
