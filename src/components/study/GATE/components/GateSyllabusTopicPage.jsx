import React from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import GateQuestionSetEngine from "./GateQuestionSetEngine";

export const GATE_SEGMENT1_MODULES = [
  { slug: "001_001_c-programming-gate-question-sets", label: "1. C Programming (40 Sets)" },
  { slug: "001_002_data-structures-gate-question-sets", label: "2. Data Structures (40 Sets)" },
  { slug: "001_003_algorithms-gate-question-sets", label: "3. Algorithms (40 Sets)" },
  { slug: "001_004_engineering-math-gate-question-sets", label: "4. Engg Mathematics (40 Sets)" },
  { slug: "001_005_digital-logic-gate-question-sets", label: "5. Digital Logic (20 Sets)" },
  { slug: "001_006_coa-gate-question-sets", label: "6. COA (20 Sets)" },
  { slug: "001_007_toc-gate-question-sets", label: "7. TOC" },
  { slug: "001_008_compiler-design-gate-question-sets", label: "8. Compiler Design" },
  { slug: "001_009_operating-systems-gate-question-sets", label: "9. Operating Systems" },
  { slug: "001_010_dbms-gate-question-sets", label: "10. DBMS" },
  { slug: "001_011_computer-networks-gate-question-sets", label: "11. Computer Networks" },
  { slug: "001_012_general-aptitude-gate-question-sets", label: "12. General Aptitude" },
];

export default function GateSyllabusTopicPage({ data }) {
  const {
    meta,
    syllabusChecklist = [],
    keyTraps = [],
    questions = [],
    noteText = "",
    setIndex = 0,
    totalSets = 1,
    setTitles = [],
  } = data;

  const hasPrevSet = setIndex > 0;
  const hasNextSet = setIndex < totalSets - 1;
  const modIdx = GATE_SEGMENT1_MODULES.findIndex((m) => m.slug === meta.slug);
  const nextMod =
    modIdx >= 0 && modIdx < GATE_SEGMENT1_MODULES.length - 1
      ? GATE_SEGMENT1_MODULES[modIdx + 1]
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-3 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-mono font-bold uppercase">
            <span>
              GATE CSE 2027 · Segment 1 · {meta.segmentLabel}
              {totalSets > 1 ? ` · Set ${setIndex + 1} of ${totalSets}` : ""}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {meta.subtitle}
          </p>
        </header>

        {/* Segment 1 Subject Switcher */}
        <nav className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <Link
              to="/gate/roadmap"
              className="text-cyan-400 hover:text-cyan-300 font-semibold transition"
            >
              ← Back to GATE CSE 2027 Roadmap
            </Link>
            <span className="text-slate-400">
              Official Weightage: <strong className="text-emerald-300">{meta.weightage}</strong>
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {GATE_SEGMENT1_MODULES.map((m) => (
              <Link
                key={m.slug}
                to={`/gate/topic/${m.slug}/0`}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
                  m.slug === meta.slug
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {m.label}
              </Link>
            ))}
          </div>

          {/* 20 Question Set Switcher when module has multiple sets */}
          {totalSets > 1 && (
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="text-[11px] font-mono uppercase text-emerald-400 font-bold">
                Question Sets in This Module ({totalSets} Sets Available):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: totalSets }, (_, idx) => (
                  <Link
                    key={idx}
                    to={`/gate/topic/${meta.slug}/${idx}`}
                    title={setTitles[idx] || `Set ${idx + 1}`}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
                      idx === setIndex
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    Set {idx + 1}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Syllabus Scope & Common GATE Traps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-cyan-300 font-mono uppercase">
              Syllabus Scope for Set {setIndex + 1}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside">
              {syllabusChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-amber-950/25 border border-amber-500/35 p-5 space-y-3">
            <h2 className="text-base font-bold text-amber-300 font-mono uppercase">
              High-Frequency GATE Examiner Traps
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-amber-100/90 list-disc list-inside">
              {keyTraps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Interactive MCQ / MSQ / NAT Question Bank */}
        <GateQuestionSetEngine
          key={`${meta.slug}-${setIndex}`}
          questions={questions}
          title={`${meta.title} (${questions.length} Questions · Answers & Explanations)`}
          suggestedMinutes={meta.suggestedMinutes || 15}
        />

        {/* Prev / Next Set Footer */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          {hasPrevSet ? (
            <Link
              to={`/gate/topic/${meta.slug}/${setIndex - 1}`}
              className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-semibold text-cyan-300 hover:border-cyan-400 transition"
            >
              ← Set {setIndex}: {setTitles[setIndex - 1] || `Question Set ${setIndex}`}
            </Link>
          ) : (
            <span className="text-xs font-mono text-slate-500">Module Start · Question Set 1</span>
          )}
          {hasNextSet ? (
            <Link
              to={`/gate/topic/${meta.slug}/${setIndex + 1}`}
              className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
            >
              Next: Set {setIndex + 2} — {setTitles[setIndex + 1] || `Question Set ${setIndex + 2}`} →
            </Link>
          ) : nextMod ? (
            <Link
              to={`/gate/topic/${nextMod.slug}/0`}
              className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
            >
              Next Subject: {nextMod.label} →
            </Link>
          ) : (
            <Link
              to="/gate/roadmap"
              className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
            >
              View Full GATE Roadmap →
            </Link>
          )}
        </section>

        {noteText && (
          <PlainTextPrint
            content={noteText}
            title={`${meta.title} — Printable GATE Revision Sheet`}
          />
        )}

        <Teacher
          topicName={meta.title}
          noteTitle={`Sukanta Hui's GATE Strategy Note: ${meta.segmentLabel}`}
          mentorAdvice={
            meta.mentorAdvice ||
            "Always dry-run C code line-by-line on paper tracking stack frames vs static/data segment vs heap, and verify MCQ negative marking rules (−1/3 and −2/3) versus MSQ/NAT zero negative marking!"
          }
        />
      </div>
    </div>
  );
}
