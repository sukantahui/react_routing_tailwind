"use client";

import React from "react";
import QuizEngine from "../../../QuizEngine";
import questions from "./topic18_files/topic18_quiz.json";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic18() {
  return (
    <div className="space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pt-4 pb-16 px-4 sm:px-6">
      {/* HERO BANNER */}
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl space-y-4 relative overflow-hidden backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
            🤖 Machine Learning • 001 • 004 • exploratory-data-analysis
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
            Comprehensive Module Evaluation
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full">
            {questions.length} Curated EDA Questions
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-300 via-sky-200 to-purple-200 bg-clip-text text-transparent">
          Exploratory Data Analysis: Master Assessment &amp; Certification
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
          Comprehensive evaluation covering all 18 Exploratory Data Analysis topics (Topics 0–17) with 10 distinct conceptual, mathematical, and real-world diagnostic questions per topic. Test your mastery in focus or full-assessment mode with instant explanations and leaderboard tracking.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-indigo-400 font-bold">✓</span>
            <span><strong>10 Qs / Topic:</strong> 18 EDA Areas</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>Zero Boilerplate:</strong> Real Formulas</span>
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

      {/* QUIZ ENGINE */}
      <section className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
        <QuizEngine
          title="Exploratory Data Analysis Master Evaluation"
          questions={questions}
          testId="ml_001_004_exploratory_data_analysis_master_quiz"
          questionLimit={50}
          passPercent={70}
          certificateHeader="Coder & AccoTax"
          certificateSubtitle="Barrackpore Machine Learning & Data Science Academy · www.codernaccotax.co.in"
          certificateTitle="Exploratory Data Analysis Master Certificate"
          leaderboardTitle="Exploratory Data Analysis Leaderboard"
        />
      </section>

      {/* TEACHER GUIDANCE */}
      <Teacher
        note={
          "Congratulations on attempting the Exploratory Data Analysis Master Evaluation! " +
          "Take time to trace every mathematical derivation, Tukey fence calculation, Simpson's Paradox check, and plot rule carefully before advancing to Regression Techniques."
        }
      />
    </div>
  );
}
