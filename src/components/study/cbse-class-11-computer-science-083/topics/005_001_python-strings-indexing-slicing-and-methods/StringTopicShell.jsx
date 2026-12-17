import React from "react";
import { Sparkles, Code, AlertTriangle, CheckCircle2, HelpCircle, BookOpen } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";
import { WIDGET_BY_INDEX } from "./StringInteractiveWidgets";

/**
 * Shared topic shell for CBSE Class 11 CS (083) Module 005_001 Python Strings
 */
export default function StringTopicShell({ topicData }) {
  const Widget = WIDGET_BY_INDEX[topicData.topicIndex];

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
                CBSE Class 11 CS (083) · Unit II Python
              </span>
              <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full">
                Module 005_001 · Topic {topicData.topicIndex}
              </span>
              <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
                {topicData.badge}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {topicData.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
              {topicData.subtitle}
            </p>
          </div>
        </div>

        {/* INTUITION */}
        <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-lg space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">{topicData.analogyTitle}</h2>
              <p className="text-xs text-slate-400">Core Conceptual Model &amp; CBSE Exam Perspective</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{topicData.analogyBody}</p>
        </div>

        {/* CONCEPT TABLES / KEY RULES */}
        {topicData.rulesTable && (
          <div className="bg-slate-900/80 rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-sm uppercase tracking-wider">
              <BookOpen size={16} /> Syntax &amp; Reference Summary
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-mono">
                  <tr>
                    {topicData.rulesTable.headers.map((h) => (
                      <th key={h} className="px-3 py-2 border-b border-slate-800">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {topicData.rulesTable.rows.map((r, rIdx) => (
                    <tr key={rIdx} className="bg-slate-900/50">
                      {r.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3 py-2 ${cIdx === 0 ? "font-mono font-bold text-sky-300" : cIdx === 2 ? "font-mono text-emerald-300" : "text-slate-300"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INTERACTIVE LAB WIDGET */}
        {Widget && <Widget />}

        {/* PYTHON CODE LAB */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Code size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {topicData.codeTitle}
              </h2>
              <p className="text-xs text-slate-400">{topicData.codeCaption}</p>
            </div>
          </div>

          <PythonCodeBlock
            code={topicData.pythonCode}
            initialCode={topicData.pythonCode}
            title={topicData.codeFilename}
          />
        </div>

        {/* EXAM PITFALLS & BEST PRACTICES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
              <AlertTriangle size={16} /> Common Examination Pitfalls
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {topicData.pitfalls.map((p, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold shrink-0">✗</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <CheckCircle2 size={16} /> CBSE Best Practices &amp; Idioms
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {topicData.bestPractices.map((bp, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{bp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SELF-ASSESSMENT */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              <HelpCircle size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                CBSE Output Tracing &amp; Exam Practice ({topicData.questions.length} Questions)
              </h2>
              <p className="text-xs text-slate-400">
                Inspect each answer, trace carefully, and use Ctrl+E to expand all explanations.
              </p>
            </div>
          </div>
          <FAQTemplate
            title={`Topic ${topicData.topicIndex}: Mastery Q&A`}
            subtitle="CBSE Board output prediction, conceptual reasoning, and syntax debugging"
            questions={topicData.questions}
          />
        </div>

        {/* TEACHER & PRINTABLE NOTES */}
        <div className="space-y-6">
          <Teacher />
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6">
            <PlainTextPrint
              content={topicData.noteText}
              title={`005_001_topic${topicData.topicIndex}_python_strings_notes`}
              buttonText={`Print Topic ${topicData.topicIndex} Notes`}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
