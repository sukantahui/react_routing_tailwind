import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
  formatOps,
  formatDuration,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/PolynomialClassesDemo.c?raw";

const SLUG = "000_002_all-time-complexity-growth-classes";

const POLY = [
  {
    badge: "O(n²) · Quadratic (Doubling N = 4x Slower)",
    cls: "border-amber-500/40 bg-amber-950/20 text-amber-300",
    code: "for (i=0; i<n; i++) for (j=i+1; j<n; j++) check(arr[i], arr[j]);",
    ex: "Bubble/Selection/Insertion Sort, All-Pairs comparisons, LCS 2D DP, Adjacency Matrix DFS O(V²).",
    limit: "Safe up to N ≈ 10,000 (~10⁸ ops). Notice triangular loop `n(n-1)/2` cuts work in HALF yet remains Θ(n²).",
  },
  {
    badge: "O(n³) · Cubic (Doubling N = 8x Slower)",
    cls: "border-orange-500/40 bg-orange-950/20 text-orange-300",
    code: "for(k=0;k<n;k++) for(i=0;i<n;i++) for(j=0;j<n;j++) d[i][j]=min(d[i][j], d[i][k]+d[k][j]);",
    ex: "Schoolbook Matrix Multiplication, Floyd-Warshall All-Pairs Shortest Path, Interval DP (Matrix Chain).",
    limit: "Safe up to N ≈ 450 (~9.1 × 10⁷ ops). Note loop ordering (`i-k-j`) in Matrix Multiply dramatically speeds up CPU cache hits!",
  },
  {
    badge: "O(nᵏ) · General Polynomial (Doubling N = 2ᵏx Slower)",
    cls: "border-yellow-500/40 bg-yellow-950/20 text-yellow-300",
    code: "// Fixed k-nested loops or checking every k-element subset C(N, k) ~ O(N^k)",
    ex: "Brute-force k-Sum (reducible via Sort+TwoPointers to O(N^(k-1))), Fixed k-Clique detection.",
    limit: "Mathematically inside class P (tractable) when `k` is a FIXED constant; becomes exponential if `k` scales with N!",
  },
];

export default function Topic3() {
  const [nPoly, setNPoly] = useState(500);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={3} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={3}
        moduleLabel="Module 0.2 · Polynomial Tiers"
        title={
          <>
            Polynomial Complexities:{" "}
            <span className="text-amber-400">O(n²), O(n³) &amp; O(nᵏ)</span>
          </>
        }
        subtitle="Nested loops over pairs, triples, matrices, and DP tables — fast on small inputs (N <= 500..10,000), yet quickly bottlenecking once data hits 100,000+."
        badges={["O(n²) Quadratic", "O(n³) Cubic", "O(nᵏ) Polynomial", "1-Sec Ceiling"]}
      />

      <TeacherDeskSection
        metaphorTitle="Handshakes in a Room vs 3-Person Committees"
        metaphorBody="If N students shake hands with every other student once, that's N(N-1)/2 handshakes — O(n²) quadratic! If you instead form every possible 3-student committee, that grows cubically as O(n³). Double the classroom size and handshakes jump 4x, while 3-person committees explode 8x!"
        dialogue={[
          {
            speaker: "Debangshu",
            text: "Sir, my nested loop `for (j = i + 1; j < n; j++)` only runs HALF a square! Shouldn't its complexity be O(n² / 2)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Even though dividing by 2 cuts runtime in half on your stopwatch, `1/2` is a constant multiplier! In asymptotic notation `O(0.5 · n²) = Θ(n²)` — doubling N still multiplies work by 4x!",
          },
        ]}
      />

      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-amber-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300">
            Polynomial Scaling Calculator (When 10⁸ Ops/Sec Wall Hits)
          </h2>
          <div className="flex flex-wrap gap-2">
            {[50, 100, 450, 1000, 5000, 10000].map((v) => (
              <button
                key={v}
                onClick={() => setNPoly(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  nPoly === v
                    ? "bg-amber-500/20 border-amber-400 text-amber-200"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                N = {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30">
            <div className="text-xs text-amber-300">O(N²) Quadratic</div>
            <div className="text-xl font-extrabold text-white mt-1">{formatOps(nPoly * nPoly)} ops</div>
            <div className="text-xs text-slate-400 mt-1">Est: {formatDuration(nPoly * nPoly)}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-orange-500/30">
            <div className="text-xs text-orange-300">O(N³) Cubic</div>
            <div className="text-xl font-extrabold text-white mt-1">{formatOps(nPoly ** 3)} ops</div>
            <div className="text-xs text-slate-400 mt-1">Est: {formatDuration(nPoly ** 3)}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-yellow-500/30">
            <div className="text-xs text-yellow-300">O(N⁴) Quartic (k=4)</div>
            <div className="text-xl font-extrabold text-white mt-1">{formatOps(nPoly ** 4)} ops</div>
            <div className="text-xs text-slate-400 mt-1">Est: {formatDuration(nPoly ** 4)}</div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {POLY.map((p) => (
          <div key={p.badge} className={`rounded-2xl border p-5 space-y-3 ${p.cls}`}>
            <div className="text-xs font-mono font-bold uppercase">{p.badge}</div>
            <pre className="text-xs font-mono text-cyan-200 bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto">
              {p.code}
            </pre>
            <p className="text-sm text-slate-300 leading-relaxed">{p.limit}</p>
            <p className="text-xs font-mono text-slate-400">
              <strong className="text-slate-200">Algorithms:</strong> {p.ex}
            </p>
          </div>
        ))}
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="PolynomialClassesDemo.c"
        questions={questions}
        faqTitle="Topic 3 Mastery Quiz: Polynomial Complexities (30 Questions)"
        faqSubtitle="O(n^2), O(n^3), and O(n^k) bounds, optimizations, and CPU cache loop order"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.2.3: Polynomial Complexities"
      />
    </div>
  );
}
