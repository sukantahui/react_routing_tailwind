import React, { useMemo, useState } from "react";
import { CHAPTER_QUESTIONS, SORT_ALGORITHMS_MASTER } from "./sortComplexityData";
import {
  AlgorithmCaseMatrix,
  ChapterHeader,
  ChapterPlainEnglishBanner,
  SortChapterFooterBlocks,
  SortCompNav,
} from "./sortComplexityShared";

const DEMO_CODE_7 = `#include <stdio.h>

/*
 * Chapter 7 Quick Decision Helper Output Printout
 */
int main(void) {
    printf("Sorting Selection Rulebook:\\n");
    printf("1. Small or nearly sorted (N <= 32)  -> Insertion Sort: O(N)\\n");
    printf("2. Strictly O(1) RAM + O(N log N)    -> Heap Sort\\n");
    printf("3. Linked List / External Disk       -> Merge Sort (O(N log N), Stable)\\n");
    printf("4. General Primitive Array (C++)     -> IntroSort / std::sort\\n");
    printf("5. General Stable Object Sort        -> TimSort (O(N) best, O(N log N) worst)\\n");
    printf("6. Bounded Integer Keys (small k)    -> Counting Sort O(N + k) or Radix O(d*(N+b))\\n");
    return 0;
}`;

const NOTE_TEXT_7 = `CHAPTER 7: MASTER SORTING COMPLEXITY CHEAT SHEET
==================================================
Alg Name       | Best       | Average    | Worst      | Space       | Stable
---------------+------------+------------+------------+-------------+-------
Bubble (opt)   | O(N)       | O(N^2)     | O(N^2)     | O(1)        | Yes
Selection      | O(N^2)     | O(N^2)     | O(N^2)     | O(1)        | No
Insertion      | O(N)       | O(N^2)     | O(N^2)     | O(1)        | Yes
Merge Sort     | O(N log N) | O(N log N) | O(N log N) | O(N)        | Yes
Quick Sort     | O(N log N) | O(N log N) | O(N^2)     | O(log N)    | No
Heap Sort      | O(N log N) | O(N log N) | O(N log N) | O(1)        | No
Counting Sort  | O(N + k)   | O(N + k)   | O(N + k)   | O(N + k)    | Yes
Radix Sort     | O(d(N+b))  | O(d(N+b))  | O(d(N+b))  | O(N + b)    | Yes
Bucket Sort    | O(N + k)   | O(N + k)   | O(N^2)     | O(N + k)    | Yes
Shell (Knuth)  | O(N log N) | O(N^1.3)   | O(N^1.5)   | O(1)        | No
TimSort        | O(N)       | O(N log N) | O(N log N) | O(N)        | Yes
IntroSort      | O(N log N) | O(N log N) | O(N log N) | O(log N)    | No
`;

const QUIZ_MODES = [
  { id: "worst", label: "Test Worst-Case Time" },
  { id: "best", label: "Test Best-Case Time" },
  { id: "space", label: "Test Auxiliary Space" },
];

const CHOICE_POOLS = {
  worst: ["O(N²)", "O(N log N)", "O(N + k)", "O(d(N + b))", "O(N^1.5)", "O(N²) (BST) / O(N log N) (AVL)", "O(N²) (negligible)"],
  best: ["Ω(N)", "Ω(N²)", "Ω(N log N)", "Ω(N + k)", "Ω(d(N + b))"],
  space: ["O(1)", "O(log N)", "O(log N) / O(N)", "O(N)", "O(N + k)", "O(N + b)"],
};

export default function Topic7() {
  const [quizAxis, setQuizAxis] = useState("worst");
  const [answers, setAnswers] = useState({});

  const quizScore = useMemo(() => {
    return SORT_ALGORITHMS_MASTER.reduce((acc, alg) => {
      const picked = answers[`${quizAxis}:${alg.id}`];
      const expected = alg[quizAxis];
      return acc + (picked === expected ? 1 : 0);
    }, 0);
  }, [answers, quizAxis]);

  const selectChoice = (algId, choice) => {
    setAnswers((prev) => ({ ...prev, [`${quizAxis}:${algId}`]: choice }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans">
      <ChapterHeader
        chapterIndex={7}
        title="Master Decision Matrix & 14-Algorithm Complexity Challenge"
        subtitle="Test your mastery across Best-Case, Worst-Case, and Space Complexity for every sorting algorithm — and keep the printable reference sheet."
        badges={[
          "14 Algorithms Tested",
          "Interactive Self-Scorer",
          "Complete Printable Table",
        ]}
      />

      <SortCompNav currentIndex={7} />

      <ChapterPlainEnglishBanner
        emoji="🎯"
        title="One-Glance Engineering Selector: Which Sort Should You Pick?"
        story="Real interviews rarely ask 'code Bubble Sort'. They ask: 'Sort 50 Million 32-bit zip codes with tight latency' (Radix Sort), or 'Sort a Singly Linked List in O(1) extra heap' (Merge Sort), or 'Ensure worst-case never exceeds O(N log N) in 64KB embedded RAM' (Heap Sort)."
        takeHome="Practice predicting Worst-Case, Best-Case, and Space across all 14 algorithms below until every choice clicks instantly!"
      />

      {/* INTERACTIVE 14-ALGORITHM CHALLENGE QUIZ */}
      <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35 border border-cyan-500/40 p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Interactive Mastery Check · Instant Feedback
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Self-Check Quiz Across All {SORT_ALGORITHMS_MASTER.length} Sorting Algorithms
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-sm font-extrabold">
              Score: {quizScore} / {SORT_ALGORITHMS_MASTER.length}
            </div>
            <button
              onClick={() => setAnswers({})}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-slate-300 hover:border-cyan-400 cursor-pointer"
            >
              Reset Quiz
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {QUIZ_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setQuizAxis(m.id)}
              className={`px-3.5 py-2 rounded-lg border cursor-pointer transition ${
                quizAxis === m.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SORT_ALGORITHMS_MASTER.map((alg) => {
            const expected = alg[quizAxis];
            const picked = answers[`${quizAxis}:${alg.id}`];
            const options = CHOICE_POOLS[quizAxis].includes(expected)
              ? CHOICE_POOLS[quizAxis]
              : [expected, ...CHOICE_POOLS[quizAxis].slice(0, 4)];
            const isCorrect = picked && picked === expected;

            return (
              <div
                key={alg.id}
                className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-white">{alg.name}</span>
                  <span className="text-[10px] font-mono text-slate-400">{alg.family}</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => selectChoice(alg.id, opt)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer transition ${
                        picked === opt
                          ? opt === expected
                            ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold"
                            : "bg-rose-500/25 border-rose-400 text-rose-200 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {picked && (
                  <div
                    className={`text-xs leading-relaxed ${
                      isCorrect ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {isCorrect ? "Correct! " : `Expected ${expected}. `}
                    <span className="text-slate-300">{alg.keyInsight}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <AlgorithmCaseMatrix
        title="Complete 14-Algorithm Master Reference Matrix"
        rows={SORT_ALGORITHMS_MASTER}
      />

      <SortChapterFooterBlocks
        currentIndex={7}
        questions={CHAPTER_QUESTIONS[7]}
        faqTitle="Chapter 7 Questions: Scenario Selection & Interview Synthesis"
        demoCode={DEMO_CODE_7}
        codeTitle="C Summary Printout: Scenario-to-Algorithm Decision Rules"
        noteText={NOTE_TEXT_7}
        noteTitle="Chapter 7 Master Printable Cheat Sheet"
        topicName="Master Sorting Complexity Decision Matrix"
        noteCardTitle="Sukanta Hui's Final Sorting Checklist Before Any Coding Interview"
        mentorAdvice={`"Always ask 4 clarifying questions before picking a sort: (1) How big is N? (2) Are keys small integers or fixed digits? (3) Is the array already mostly sorted? (4) Do equal keys need Stability or strict O(1) RAM? Answer those 4 and the optimal algorithm picks itself!"`}
      />
    </div>
  );
}
