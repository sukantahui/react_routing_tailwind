import React from "react";
import QuizEngine from "../../../QuizEngine";
import Teacher from "../../../../../common/TeacherSukantaHui";
import questions from "./topic10_files/topic10_quiz.json";

export default function Topic10() {
  return (
    <div className="space-y-8 text-slate-200 max-w-5xl mx-auto pb-16">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/60 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
          <span>Topic 10 • Comprehensive Mastery Assessment</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Short Questions: Multilayer Perceptron Mastery Exam
        </h1>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl">
          Every attempt draws <strong className="text-white">50 randomized questions</strong> at{" "}
          <strong className="text-cyan-300">70% pass mark</strong> directly from a curated{" "}
          <strong className="text-white">110-MCQ bank</strong> spanning MLP non-linear composition, architecture budgets &amp; bottleneck detection, Input/Hidden/Output layers, multiple hidden neuron polytopes, activation chains, vectorized forward passes, fused LogSumExp loss + L2, multi-class spiral classifiers, worked arithmetic traces, and early-stopping pipelines.
        </p>
      </div>

      <QuizEngine
        questions={questions}
        testId="ml_007_007_multilayer_perceptron_master_quiz"
        title="Multilayer Perceptron Master Quiz (110-Question Pool)"
        questionLimit={50}
        passPercent={70}
      />

      <Teacher
        note="Trace parameter shapes (B, D) @ (D, H) explicitly, guard against rank-2 bottlenecks and silent 1D-2D outer broadcasts, and master every forward trace before diving into Backpropagation (007_008)!"
      />
    </div>
  );
}
