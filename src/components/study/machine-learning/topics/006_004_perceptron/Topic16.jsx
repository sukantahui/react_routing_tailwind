import React from "react";
import QuizEngine from "../../../QuizEngine";
import questions from "./topic16_files/topic16_quiz.json";
import Teacher from "../../../../../common/TeacherSukantaHui";

const Topic16 = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-3xl p-7 shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-300 mb-3">
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30">
              Segment 6 · Module 006_004 · Topic 16
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
              170-Question Curated Master Bank
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            Single-Layer Perceptron — Master Short-Question &amp; MCQ Assessment
          </h1>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-5">
            Comprehensive evaluation spanning all 16 syllabus topics: Rosenblatt&apos;s Perceptron architecture, artificial
            neurons, input scaling &amp; homogeneous coordinates, normal weight vectors, affine bias offsets, Heaviside vs.
            modern activations, OvR output scoring, mistake-driven weight updates, epoch shuffling &amp; Novikoff bounds,
            hyperplane boundaries, convex-hull linear separability, XOR limits, worked forward/update traces, and
            quantitative numerical drills.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400">Coverage</div>
              <div className="text-sm font-bold text-white mt-0.5">10 Qs / Topic: 16 Topic Areas</div>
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
          title="Perceptron & Linear Binary Classification Master Assessment"
          questions={questions}
          testId="ml_006_004_perceptron_master_quiz"
          questionLimit={50}
          passPercent={70}
          certificateHeader="Coder & AccoTax"
          certificateSubtitle="Barrackpore Machine Learning & Data Science Academy · www.codernaccotax.co.in"
          certificateTitle="Certificate of Mastery in Perceptron & Linear Neural Models"
          leaderboardTitle="Top Scorers · Perceptron (006_004)"
        />

        <Teacher />
      </div>
    </div>
  );
};

export default Topic16;
