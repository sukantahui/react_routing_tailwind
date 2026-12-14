import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/EasyComplexityDemo.c?raw";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";

const SLUG = "000_000_how-to-calculate-time-complexity-easy-guide";

const CLASSIC_ALGORITHMS = [
  {
    name: "1. Read Array Element arr[i] / Swap Two Variables",
    clue: "Direct RAM address jump — no loops!",
    bigO: "O(1)",
    badgeCls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
    why: "Takes 1 direct calculation regardless of whether array holds 10 or 10 million elements.",
  },
  {
    name: "2. Linear Search",
    clue: "1 loop scanning elements one by one until target found.",
    bigO: "O(n)",
    badgeCls: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    why: "Worst case checks all n slots (Best case if at index 0 is O(1)).",
  },
  {
    name: "3. Binary Search (Sorted Array)",
    clue: "Cuts search range in HALF (`mid`) on every comparison.",
    bigO: "O(log n)",
    badgeCls: "bg-sky-500/20 text-sky-300 border-sky-400/40",
    why: "At n = 1,000,000 it needs at most ~20 guesses instead of 1,000,000!",
  },
  {
    name: "4. Prime Check (i * i <= n)",
    clue: "Loop quits once i reaches square root of n.",
    bigO: "O(√n)",
    badgeCls: "bg-blue-500/20 text-blue-300 border-blue-400/40",
    why: "Factors pair up around √n; checking past √n repeats pairs unnecessarily.",
  },
  {
    name: "5. Bubble / Selection / Insertion Sort",
    clue: "Outer pass loop `n` × Inner shrink/swap loop.",
    bigO: "O(n²)",
    badgeCls: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    why: "Worst case needs ~n² / 2 comparisons (triangle loop -> drop 1/2 -> O(n²)).",
  },
  {
    name: "6. Merge Sort",
    clue: "Halves array (`log n` levels) × linear `merge()` (`n` per level).",
    bigO: "O(n log n)",
    badgeCls: "bg-violet-500/20 text-violet-300 border-violet-400/40",
    why: "Always balances left and right splits evenly, keeping worst case O(n log n).",
  },
  {
    name: "7. Quick Sort",
    clue: "Average split is balanced; bad sorted-pivot skews splits.",
    bigO: "Avg O(n log n) · Worst O(n²)",
    badgeCls: "bg-indigo-500/20 text-indigo-300 border-indigo-400/40",
    why: "Fast in practice (O(n log n)), unless pivot always picks min/max leaving n levels (O(n²)).",
  },
  {
    name: "8. Graph BFS / DFS Traversal",
    clue: "Visits every Vertex once and inspects every Edge once (adj list).",
    bigO: "O(V + E)",
    badgeCls: "bg-teal-500/20 text-teal-300 border-teal-400/40",
    why: "Two independent graph counts (Vertices V + Edges E) add together linearly.",
  },
  {
    name: "9. Naive Fibonacci / Generating All Subsets / Tower of Hanoi",
    clue: "Each call splits into TWO (`2×`) decisions at depth `n`.",
    bigO: "O(2ⁿ)",
    badgeCls: "bg-rose-500/20 text-rose-300 border-rose-400/40",
    why: "Every extra item/disk doubles total work (2^20 = 1M; 2^30 = 1B).",
  },
  {
    name: "10. Printing All Permutations / Naive Traveling Salesman",
    clue: "n choices first, then n-1, then n-2 ... down to 1.",
    bigO: "O(n!)",
    badgeCls: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/40",
    why: "Factorial n × (n-1) × ... × 1 explodes past 10 billion at just n = 13!",
  },
];

export default function Topic4() {
  const [quizMode, setQuizMode] = useState(false);
  const [revealedCards, setRevealedCards] = useState({});

  const toggleReveal = (idx) =>
    setRevealedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={4} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={4}
        moduleLabel="Module 0.0 · 10 Algorithms Cheat Sheet & Practice Quiz"
        title={
          <>
            10 Classic Algorithms:{" "}
            <span className="text-cyan-400">Spot the Complexity in 30 Seconds</span>
          </>
        }
        subtitle="See how the 3 simple rules solve EVERY standard sorting, searching, graph, and recursion algorithm instantly — then test yourself with Flashcard Self-Check Mode and 15 practice MCQs!"
        badges={["10 Algorithms", "Flashcard Mode", "Runnable C Lab", "15 Easy MCQs"]}
      />

      <TeacherDeskSection
        metaphorTitle="From Slow Line-Counting to Instant Pattern Vision"
        metaphorBody="When you first learn arithmetic, you count on your fingers; later, you instantly recognize 7 × 8 = 56. Time complexity works the exact same way! Once you trace a few loops with our 3-Step Method, looking at Binary Search or Merge Sort tells you its Big-O in under 5 seconds."
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, I can now calculate loops in a few seconds! Do you have a one-page list of the 10 famous algorithms I should recognize right away before coding?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Yes! Switch on Self-Check Flashcard Mode below, cover the answers, read ONLY the clue column, and see how many of the 10 you nail on your first try!",
          },
        ]}
      />

      {/* 10 Classic Algorithms Table with Self-Check Mode */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-6 md:p-8 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6" /> Master 10-Algorithm Cheat Card
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Toggle Flashcard Mode to hide complexity answers and quiz your intuition row by row.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuizMode((q) => !q);
              setRevealedCards({});
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
              quizMode
                ? "bg-amber-500/20 border-amber-400 text-amber-200"
                : "bg-slate-950 border-slate-700 text-slate-300 hover:border-cyan-400/50"
            }`}
          >
            {quizMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {quizMode ? "Flashcard Quiz Active (Click Rows)" : "Enable Flashcard Quiz Mode"}
          </button>
        </div>

        <div className="space-y-3">
          {CLASSIC_ALGORITHMS.map((alg, idx) => {
            const hidden = quizMode && !revealedCards[idx];
            return (
              <div
                key={idx}
                onClick={() => quizMode && toggleReveal(idx)}
                className={`rounded-2xl bg-slate-950 border border-slate-800 p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center ${
                  quizMode ? "cursor-pointer hover:border-cyan-500/40" : ""
                }`}
              >
                <div className="lg:col-span-4 space-y-1">
                  <div className="text-sm font-bold text-white">{alg.name}</div>
                  <div className="text-xs text-cyan-300/90 font-mono">Clue: {alg.clue}</div>
                </div>

                <div className="lg:col-span-3 flex lg:justify-center">
                  {hidden ? (
                    <span className="px-3 py-1 rounded-full bg-slate-900 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
                      Click to Reveal
                    </span>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold border ${alg.badgeCls}`}>
                      {alg.bigO}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {hidden ? "Think about how the input shrinks or loops before clicking..." : alg.why}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="EasyComplexityDemo.c"
        questions={questions}
        faqTitle="Module 0.0 Mastery Check: Easy Complexity Calculation Quiz (15 Questions)"
        faqSubtitle="Test your step-counting, loop patterns, branches, and recursion intuition"
        noteText={noteText}
        noteTitle="Module 0.0 Printable 30-Second Complexity Cheat Sheet"
      />
    </div>
  );
}
