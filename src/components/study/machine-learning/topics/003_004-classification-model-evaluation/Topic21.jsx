"use client";

import React from "react";
import QuizEngine from "../../../QuizEngine";
import questions from "./topic21_files/topic21_quiz.json";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic21() {
  return (
    <div className="space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pt-4 pb-16 px-4 sm:px-6">
      {/* HERO BANNER */}
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl space-y-4 relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full shadow-inner">
            🤖 Machine Learning • 003 • 004-classification-model-evaluation
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
            Comprehensive Module Evaluation
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full">
            220-Question Curated Master Bank
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-300 via-sky-200 to-purple-200 bg-clip-text text-transparent">
          Classification Model Evaluation: Master Assessment &amp; Certification
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
          Comprehensive evaluation covering all 21 classification evaluation topics with 10 domain-authentic questions per topic plus 10 integrated synthesis scenarios (220 total). Master Confusion Matrices, Precision/Recall/F1, Sensitivity/Specificity, Imbalance Paradoxes, and Logistic Regression vs KNN tie-breakers with instant explanations and honor roll certification.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-indigo-400 font-bold">✓</span>
            <span><strong>10 Qs / Topic:</strong> 21 Topic Areas</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>10 Qs:</strong> Mixed Synthesis</span>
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
          title="Classification Model Evaluation Master Evaluation"
          questions={questions}
          testId="ml_003_004_classification_model_evaluation_master_quiz"
          questionLimit={50}
          passPercent={70}
          certificateHeader="Coder & AccoTax"
          certificateSubtitle="Barrackpore Machine Learning & Data Science Academy · www.codernaccotax.co.in"
          certificateTitle="Classification Model Evaluation Master Certificate"
          leaderboardTitle="Classification Model Evaluation Leaderboard"
        />
      </section>

      {/* TEACHER GUIDANCE */}
      <Teacher
        note={
          "Congratulations on attempting the master evaluation for Classification Model Evaluation! " +
          "Carefully review every question and explanation. Take the test in 25, 50, or full size, verify your score on the leaderboard, and lock in your conceptual foundation before proceeding."
        }
      />
    </div>
  );
}
