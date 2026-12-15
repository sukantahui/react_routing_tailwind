import React from "react";
import QuizEngine from "../../../QuizEngine";
import Teacher from "../../../../../common/TeacherSukantaHui";
import questions from "./topic14_files/topic14_quiz.json";

export default function Topic14() {
  return (
    <div className="space-y-8 text-slate-200 max-w-5xl mx-auto pb-16">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/60 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
          <span>Topic 14 • Comprehensive Mastery Assessment</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Short Questions: Neural Networks Mastery Exam
        </h1>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl">
          Every attempt draws <strong className="text-white">50 randomized questions</strong> at{" "}
          <strong className="text-cyan-300">70% pass mark</strong> directly from a curated{" "}
          <strong className="text-white">150-MCQ bank</strong> spanning neurons, weights &amp; He initialization, biases, input/hidden/output layers, architectures &amp; skips, forward propagation, weighted sums, activations, predictions, worked traces, and XOR scratch implementations.
        </p>
      </div>

      <QuizEngine
        questions={questions}
        testId="ml_007_006_neural_networks_master_quiz"
        title="Introduction to Neural Networks Master Quiz (150-Question Pool)"
        questionLimit={50}
        passPercent={70}
      />

      <Teacher
        note="Double-check matrix dimensions (B, D) @ (D, H), exclude unparameterized Input layer from network depth, and trace Worked Examples 1 & 2 before jumping straight into MLP backpropagation!"
      />
    </div>
  );
}
