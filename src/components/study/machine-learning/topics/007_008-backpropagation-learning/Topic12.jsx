import React from "react";
import QuizEngine from "../../../QuizEngine";
import Teacher from "../../../../../common/TeacherSukantaHui";
import questions from "./topic12_files/topic12_quiz.json";

export default function Topic12() {
  return (
    <div className="space-y-10 pb-12 max-w-6xl mx-auto text-slate-800 dark:text-slate-100">
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 shadow-xl border border-indigo-800/60">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold mb-4">
          Topic 12 of 13 • Comprehensive Master Assessment • {questions.length} Curated Questions
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
          Short Questions &amp; Backpropagation Mastery Exam
        </h1>
        <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl">
          Test complete command of Reverse-Mode Automatic Differentiation, terminal loss deltas, error propagation, chain rule fan-outs, batch matrix gradients, synchronous updates, and both Worked Examples. Each assessment draws 50 random questions at a 70% pass threshold from all {questions.length} curated problems.
        </p>
      </section>

      <QuizEngine
        questions={questions}
        title="Backpropagation Learning — Master Quiz"
        testId="ml_007_008_backpropagation_learning_master_quiz"
        questionLimit={50}
        passPercent={70}
      />

      <Teacher
        note="Trace Worked Example 1 (dW2=+1.0, delta1=+1.5, dW1=+3.0) and Worked Example 2 (eta=0.1 -> L=0.03125, -93.75% drop) slowly if any numerical question pauses you—remembering Frozen Snapshot Updates and Sigmoid+BCE delta cancellation covers over half of exam traps!"
      />
    </div>
  );
}
