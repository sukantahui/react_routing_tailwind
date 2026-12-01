import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "./complexityShared";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/ComplexityTrapsDemo.c?raw";

const SLUG = "000_001_complexity-foundations-cases-and-notations";

const TRAPS = [
  {
    id: "two-vars",
    title: "Trap 1: Distinct Arrays A[N] & B[M]",
    snippet: "for(i=0; i<N; i++) ...;\nfor(j=0; j<M; j++) ...;",
    naiveWrong: "O(N)  (Wrong! Dropped M!)",
    actualTrue: "O(N + M)",
    why: "N and M are independent inputs. If M = 10^8 and N = 5, M dominates! Only merge variables when they are proven bounded by the same symbol.",
  },
  {
    id: "sliding-while",
    title: "Trap 2: `while` Inside `for` (Two Pointers)",
    snippet: "for(r=0; r<N; r++) {\n  while(sum > K) sum -= a[l++];\n}",
    naiveWrong: "O(N²)  (Wrong! Blindly multiplied loops!)",
    actualTrue: "O(N)",
    why: "`l` only moves forward (0 -> N) across the ENTIRE run! Total `while` executions across all N outer steps <= N -> O(2N) = O(N).",
  },
  {
    id: "geom-decay",
    title: "Trap 3: Shrinking Inner Loop `j < i` while `i /= 2`",
    snippet: "for(i=N; i>0; i/=2)\n  for(j=0; j<i; j++) ops++;",
    naiveWrong: "O(N log N)  (Wrong! Inner bound shrinks!)",
    actualTrue: "O(N)",
    why: "Work = N + N/2 + N/4 + ... + 1 <= 2N = Θ(N)! Compare that with `j < N` inside `i /= 2`, which IS O(N log N).",
  },
  {
    id: "string-sort",
    title: "Trap 4: Sorting N Strings of Length L",
    snippet: "qsort(words, N, sizeof(char*), cmpStr);",
    naiveWrong: "O(N log N)  (Wrong! Forgot string compare cost!)",
    actualTrue: "O(N · L · log N)",
    why: "Comparing two numbers is O(1), but `strcmp` checks up to L characters per comparison across O(N log N) comparisons!",
  },
  {
    id: "pseudo-poly",
    title: "Trap 5: Loop Bounded by Numeric Input Value W",
    snippet: "for(int x = 1; x <= W; x++) dp[x] = ...;",
    naiveWrong: "True Polynomial O(n)  (Wrong!)",
    actualTrue: "Pseudo-Polynomial O(W) = O(2^bits(W))",
    why: "W = 1,000,000,000 takes only 30 bits to store, yet the loop executes 10^9 times — exponential in the binary bit-length of W!",
  },
];

export default function Topic3() {
  const [selectedTrap, setSelectedTrap] = useState(TRAPS[0].id);
  const [revealed, setRevealed] = useState({});

  const active = TRAPS.find((t) => t.id === selectedTrap) || TRAPS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={3} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={3}
        moduleLabel="Module 0.1 · Rules & Pitfalls"
        title={
          <>
            Complexity Simplification Rules &amp;{" "}
            <span className="text-rose-400">Classic Interview Traps</span>
          </>
        }
        subtitle="Counting `for` loops blindly leads directly to wrong Big-O answers. Learn multi-variable conservation, monotonic pointer amortization, string-compare multipliers, and hidden C standard library costs."
        badges={["O(N + M)", "Monotonic while", "O(N·L log N)", "strlen() Trap"]}
      />

      <TeacherDeskSection
        metaphorTitle="Don't Count Braces — Count Total Variable Moves!"
        metaphorBody="Students often memorize 'one loop = O(N), nested loop = O(N²)'. That shortcut breaks immediately on Sliding Window, Heapify, Binary Search, Sieve of Eratosthenes, and `strlen()` loops! Always ask: HOW MANY TOTAL TIMES CAN THIS LINE EXECUTE ACROSS THE ENTIRE PROGRAM RUN?"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, in Sliding Window there is clearly a `while` loop nested inside a `for` loop! Why isn't it O(N²)?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Check the direction of `l`! Does `l` reset back to 0 when `r` moves? NO! `l` only walks rightward from 0 to N across the whole program, so that `while` body runs at most N times COMBINED — making the pair O(N)!",
          },
        ]}
      />

      {/* Interactive Spot-the-Trap Lab */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-rose-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <h2 className="text-xl sm:text-2xl font-bold text-rose-300">
          Interactive &ldquo;Spot the Real Complexity&rdquo; Trap Lab
        </h2>

        <div className="flex flex-wrap gap-2">
          {TRAPS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTrap(t.id)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition ${
                selectedTrap === t.id
                  ? "bg-rose-500/20 border-rose-400 text-rose-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
          <pre className="text-xs sm:text-sm font-mono text-cyan-200 bg-slate-900/80 p-4 rounded-lg border border-slate-800 overflow-x-auto">
            {active.snippet}
          </pre>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setRevealed((p) => ({ ...p, [active.id]: !p[active.id] }))}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-500/30 cursor-pointer"
            >
              {revealed[active.id] ? "Hide Answer" : "Reveal True Complexity"}
            </button>
            <span className="text-xs text-rose-300 font-mono">
              Common Trap Guess: {active.naiveWrong}
            </span>
          </div>

          {revealed[active.id] && (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-2">
              <div className="text-base font-mono font-extrabold text-emerald-300">
                True Complexity: {active.actualTrue}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{active.why}</p>
            </div>
          )}
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="ComplexityTrapsDemo.c"
        questions={questions}
        faqTitle="Topic 3 Mastery Quiz: Simplification Rules & Complexity Traps (30 Questions)"
        faqSubtitle="Multi-variable expressions, hidden library scans, sliding-window amortization, and loop math"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.1.3: Simplification Rules & Traps"
      />
    </div>
  );
}
