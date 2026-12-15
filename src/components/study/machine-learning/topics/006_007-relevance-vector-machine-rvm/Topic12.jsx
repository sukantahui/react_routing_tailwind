import React from "react";
import QuizEngine from "../../../QuizEngine";
import questions from "./topic12_files/topic12_quiz.json";
import Teacher from "../../../../../common/TeacherSukantaHui";

const Topic12 = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-gradient-to-br from-slate-900 via-cyan-950/35 to-slate-900 border border-cyan-500/30 rounded-3xl p-7 shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300 mb-3">
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30">
              Segment 6 · Module 006_007 · Topic 12
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
              130-Question Curated Master Bank
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            Relevance Vector Machine (RVM) — Master Short-Question &amp; MCQ Assessment
          </h1>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-5">
            Comprehensive evaluation across all 12 syllabus topics covering Tipping&apos;s Sparse Bayesian framework,
            Aleatoric vs. Epistemic uncertainty, ARD weight precision pruning &amp; Occam determinant `log|C|`, core
            Relevance Vector prototypes, Laplace IRLS binary classification with MacKay probit calibration, conjugate
            Gaussian regression with error bars, non-Mercer basis compatibility, O(N^3) &amp; Bishop OOD caveats, and
            worked RVM vs. SVM selection audits.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400">Coverage</div>
              <div className="text-sm font-bold text-white mt-0.5">10 Qs / Topic: 12 Topic Areas</div>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400">Synthesis</div>
              <div className="text-sm font-bold text-white mt-0.5">10 Qs: Mixed Synthesis</div>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400">Assessment Mode</div>
              <div className="text-sm font-bold text-cyan-300 mt-0.5">50 Random Qs · 70% Pass Benchmark</div>
            </div>
          </div>
        </div>

        <QuizEngine
          title="Relevance Vector Machine (RVM) Master Assessment"
          questions={questions}
          testId="ml_006_007_relevance_vector_machine_rvm_master_quiz"
          questionLimit={50}
          passPercent={70}
          certificateHeader="Coder & AccoTax"
          certificateSubtitle="Barrackpore Machine Learning & Data Science Academy · www.codernaccotax.co.in"
          certificateTitle="Certificate of Mastery in Relevance Vector Machines (RVM)"
          leaderboardTitle="Top Scorers · Relevance Vector Machines (006_007)"
        />

        <Teacher />
      </div>
    </div>
  );
};

export default Topic12;
