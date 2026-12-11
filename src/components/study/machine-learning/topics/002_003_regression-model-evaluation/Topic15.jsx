"use client";

import React from "react";
import QuizEngine from "../../../QuizEngine";
import questions from "./topic15_files/topic15_quiz.json";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic15() {
  return (
    <div className="space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pt-4 pb-16 px-4 sm:px-6">
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl space-y-4 relative overflow-hidden backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
            BCAC701B • 002 • 003 • regression-model-evaluation
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
            Comprehensive Module Evaluation
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full">
            {questions.length} Curated Evaluation Questions
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-300 via-sky-200 to-purple-200 bg-clip-text text-transparent">
          Regression Model Evaluation: Master Assessment &amp; Certification
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
          Comprehensive evaluation covering all 15 Regression Model Evaluation topics (Topics 0–14) with 10 distinct analytical, calculation, diagnostic-plot, and metric-tradeoff questions per topic. Test your mastery in focus or full-assessment mode with instant explanations and leaderboard tracking.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-indigo-400 font-bold">✓</span>
            <span><strong>10 Qs / Topic:</strong> 15 Evaluation Areas</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>Zero Boilerplate:</strong> Real Numbers</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-amber-400 font-bold">✓</span>
            <span><strong>Pass Tier:</strong> 70% Cutoff</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-purple-400 font-bold">✓</span>
            <span><strong>Certificate:</strong> Verified Honor Roll</span>
          </div>
        </div>
      </header>

      <section className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
        <QuizEngine
          title="Regression Model Evaluation Master Evaluation"
          questions={questions}
          testId="ml_002_003_regression_evaluation_master_quiz"
          questionLimit={50}
          passPercent={70}
          certificateHeader="Coder & AccoTax"
          certificateSubtitle="Barrackpore Machine Learning & Data Science Academy · www.codernaccotax.co.in"
          certificateTitle="Regression Model Evaluation Master Certificate"
          leaderboardTitle="Regression Evaluation Leaderboard"
        />
      </section>

      <Teacher
        note={
          "Congratulations on completing Regression Model Evaluation! " +
          "Keep checking Dummy Baselines, pairing MAE with RMSE, reading Residuals vs Fitted plots cleanly, and validating out-of-sample generalization before advancing to Regression Applications and Practice."
        }
      />
    </div>
  );
}
