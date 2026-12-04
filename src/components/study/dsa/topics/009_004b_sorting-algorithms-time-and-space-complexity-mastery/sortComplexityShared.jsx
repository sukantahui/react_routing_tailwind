import React from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { SORT_COMP_SLUG, SORT_COMP_TOPICS } from "./sortComplexityData";

export function SortCompNav({ currentIndex }) {
  return (
    <nav className="max-w-6xl mx-auto mb-8 rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <Link
          to={`/dsa/module/${SORT_COMP_SLUG}`}
          className="text-cyan-400 hover:text-cyan-300 font-semibold transition"
        >
          ← Back to Sorting Complexity Module Overview
        </Link>
        <span className="text-slate-400">
          Chapter {currentIndex + 1} of {SORT_COMP_TOPICS.length} · Time &amp; Space Analysis
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {SORT_COMP_TOPICS.map((title, idx) => (
          <Link
            key={title}
            to={`/dsa/topic/${SORT_COMP_SLUG}/${idx}`}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition ${
              idx === currentIndex
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            Ch {idx}. {title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function SortCompFooter({ currentIndex }) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < SORT_COMP_TOPICS.length - 1;

  return (
    <section className="max-w-6xl mx-auto mt-10 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
      {hasPrev ? (
        <Link
          to={`/dsa/topic/${SORT_COMP_SLUG}/${currentIndex - 1}`}
          className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-semibold text-cyan-300 hover:border-cyan-400 transition"
        >
          ← Ch {currentIndex - 1}: {SORT_COMP_TOPICS[currentIndex - 1]}
        </Link>
      ) : (
        <span className="text-xs font-mono text-slate-500">Module Start · Chapter 0</span>
      )}
      {hasNext ? (
        <Link
          to={`/dsa/topic/${SORT_COMP_SLUG}/${currentIndex + 1}`}
          className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
        >
          Ch {currentIndex + 1}: {SORT_COMP_TOPICS[currentIndex + 1]} →
        </Link>
      ) : (
        <Link
          to="/dsa/topic/010_001_asymptotic-notations-and-mathematical-bounds/0"
          className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
        >
          Continue to Segment 10: Asymptotic Notations →
        </Link>
      )}
    </section>
  );
}

export function ChapterHeader({ chapterIndex, title, subtitle, badges = [] }) {
  return (
    <header className="max-w-6xl mx-auto mb-8 text-center space-y-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
        <span>📊</span>
        <span>DSA Segment 9 · Sorting Complexity Module · Chapter {chapterIndex}</span>
      </div>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight">
        {title}
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
        {subtitle}
      </p>

      {badges.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-300 pt-1">
          {badges.map((b) => (
            <span
              key={b}
              className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-300"
            >
              {b}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

export function AlgorithmCaseMatrix({ title, rows }) {
  return (
    <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-slate-800 p-6 sm:p-7 space-y-4 shadow-xl">
      <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
        <span>📐</span>
        <span>{title}</span>
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left font-mono border border-slate-800 rounded-xl overflow-hidden">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-3">Algorithm</th>
              <th className="py-3 px-3 text-emerald-400">Best</th>
              <th className="py-3 px-3 text-amber-300">Average</th>
              <th className="py-3 px-3 text-rose-400">Worst</th>
              <th className="py-3 px-3 text-cyan-300">Aux Space</th>
              <th className="py-3 px-3">Stable</th>
              <th className="py-3 px-3 font-sans">Exact Reason / Mechanics</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-slate-200">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-slate-950/60 transition-colors">
                <td className="py-3 px-3 font-bold text-white whitespace-nowrap">{r.name}</td>
                <td className="py-3 px-3 text-emerald-300 font-bold whitespace-nowrap">{r.best}</td>
                <td className="py-3 px-3 text-amber-200 font-bold whitespace-nowrap">{r.average}</td>
                <td className="py-3 px-3 text-rose-300 font-bold whitespace-nowrap">{r.worst}</td>
                <td className="py-3 px-3 text-cyan-300 whitespace-nowrap">{r.space}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      r.stable.startsWith("Yes")
                        ? "bg-emerald-950/60 text-emerald-300 border border-emerald-700/40"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {r.stable}
                  </span>
                </td>
                <td className="py-3 px-3 font-sans text-slate-300 min-w-[260px] leading-relaxed">
                  {r.keyInsight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ChapterPlainEnglishBanner({ emoji = "💡", title, story, takeHome }) {
  return (
    <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-emerald-950/35 via-slate-900 to-slate-900 border border-emerald-500/35 p-6 space-y-3 shadow-xl">
      <div className="flex items-center gap-2.5">
        <span className="text-2xl">{emoji}</span>
        <h2 className="text-lg sm:text-xl font-bold text-emerald-300">{title}</h2>
      </div>
      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{story}</p>
      {takeHome && (
        <div className="rounded-xl bg-slate-950/80 border border-emerald-500/30 px-4 py-2.5 text-xs sm:text-sm text-emerald-200">
          <strong>Key Takeaway:</strong> {takeHome}
        </div>
      )}
    </section>
  );
}

export function SortChapterFooterBlocks({
  currentIndex,
  questions,
  faqTitle,
  demoCode,
  codeTitle,
  noteText,
  noteTitle,
  topicName,
  noteCardTitle,
  mentorAdvice,
}) {
  return (
    <>
      {demoCode && (
        <section className="max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/85 border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>💻</span>
            <span>{codeTitle || "Runnable C Implementation with Operation Counters"}</span>
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} />
        </section>
      )}

      <section className="max-w-6xl mx-auto mb-10">
        <Teacher
          topicName={topicName}
          noteTitle={noteCardTitle}
          mentorAdvice={mentorAdvice}
        />
      </section>

      {questions && (
        <section className="max-w-6xl mx-auto mb-10">
          <FAQTemplate
            title={faqTitle || "Chapter Mastery Questions"}
            subtitle="Click any question to verify exact time, space & stability proofs"
            questions={questions}
          />
        </section>
      )}

      {noteText && (
        <section className="max-w-6xl mx-auto mb-10">
          <PlainTextPrint content={noteText} title={noteTitle || "Sorting Complexity Study Note"} />
        </section>
      )}

      <SortCompFooter currentIndex={currentIndex} />
    </>
  );
}
