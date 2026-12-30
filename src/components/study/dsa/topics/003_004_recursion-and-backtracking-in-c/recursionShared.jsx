import React from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { Compass, Terminal } from "lucide-react";

const REC_CHAPTERS = [
  { idx: 0, label: "0: Call Stack & Frames" },
  { idx: 1, label: "1: Tower of Hanoi Tree" },
  { idx: 2, label: "2: Subsets & Permutations" },
  { idx: 3, label: "3: Rat in a Maze (4-Way)" },
  { idx: 4, label: "4: N-Queens & Diagonals" },
  { idx: 5, label: "5: Sudoku Pruning & Drills" },
];

export function RecursionLayout({
  topicNumber,
  badgeText,
  title,
  highlightWord,
  subtitle,
  rules = [],
  children,
  codeTitle,
  cCode,
  faqTitle,
  faqSubtitle,
  questions,
  noteTitle,
  noteText,
  noteFileName,
  teacherTopic,
  mentorAdvice,
}) {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/50 border border-sky-500/30 p-6 sm:p-9 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">
            SEGMENT 3 · RECURSION &amp; BACKTRACKING · TOPIC {topicNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold">
            {badgeText}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          {title} {highlightWord && <span className="text-sky-400">{highlightWord}</span>}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{subtitle}</p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {REC_CHAPTERS.map((ch) =>
            ch.idx === topicNumber ? (
              <span key={ch.idx} className="px-2.5 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold shadow">
                {ch.label}
              </span>
            ) : (
              <Link
                key={ch.idx}
                to={`/dsa/topic/003_004_recursion-and-backtracking-in-c/${ch.idx}`}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
              >
                {ch.label}
              </Link>
            )
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto space-y-8">
        {rules.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rules.map((r, i) => (
              <div key={i} className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>RULE {i + 1}: {r.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        )}
        {children}
      </main>

      {cCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-sky-400 flex items-center gap-2">
            <Terminal className="w-5 h-5" /> {codeTitle}
          </h2>
          <EditableCCodeBlock code={cCode} initialCode={cCode} title={codeTitle} />
        </section>
      )}

      {questions?.length > 0 && (
        <section className="max-w-6xl mx-auto">
          <FAQTemplate title={faqTitle} subtitle={faqSubtitle} questions={questions} />
        </section>
      )}

      {noteText && (
        <section className="max-w-6xl mx-auto">
          <PlainTextPrint content={noteText} title={noteTitle} downloadFileName={noteFileName} />
        </section>
      )}

      <section className="max-w-6xl mx-auto">
        <Teacher topicName={teacherTopic} mentorAdvice={mentorAdvice} />
      </section>
    </div>
  );
}
