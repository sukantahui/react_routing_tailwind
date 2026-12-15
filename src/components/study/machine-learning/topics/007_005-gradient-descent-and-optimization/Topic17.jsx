import React from "react";
import QuizEngine from "../../../QuizEngine";
import Teacher from "../../../../../common/TeacherSukantaHui";
import questions from "./topic17_files/topic17_quiz.json";

export default function Topic17() {
  return (
    <div className="space-y-8 text-slate-200 max-w-5xl mx-auto pb-16">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/60 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
          <span>Topic 17 • Comprehensive Mastery Assessment</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Short Questions: Gradient Descent &amp; Optimization Mastery Exam
        </h1>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl">
          Every exam attempt draws <strong className="text-white">50 randomized questions</strong> at{" "}
          <strong className="text-cyan-300">70% pass mark</strong> directly from a curated{" "}
          <strong className="text-white">180-MCQ bank</strong> spanning landscape geometry, losses, L2 objectives, gradients, learning rate stability, weight updates, BGD / SGD / Mini-Batch dynamics, convergence proofs, worked arithmetic, and finite-difference debugging.
        </p>
      </div>

      <QuizEngine
        questions={questions}
        testId="ml_007_005_gradient_descent_optimization_master_quiz"
        title="Gradient Descent & Optimization Master Quiz (180-Question Pool)"
        questionLimit={50}
        passPercent={70}
      />

      <Teacher
        note="Treat any missed worked calculation or 2/L stability question cleanly: trace Step 1 residuals (y_hat - y) and check Hessian curvature 2*c before trusting memorized rules!"
      />
    </div>
  );
}
