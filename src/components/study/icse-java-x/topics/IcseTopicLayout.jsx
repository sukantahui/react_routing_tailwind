import React from "react";
import JavaFileLoader from "../../../../common/JavaFileLoader";
import FAQTemplate from "../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import Teacher from "../../../../common/TeacherSukantaHui";

/**
 * Reusable structured chapter template matching ICSE Class X styling across modules.
 */
export default function IcseTopicLayout({
  moduleSlug,
  topicIndex,
  categoryLabel = "ICSE Class X (2027 Syllabus)",
  title,
  subtitle,
  signatureProto,
  returnDesc,
  scopeDesc,
  scenarioText,
  conceptCards = [],
  comparisonRows = null,
  diagramTitle,
  diagramNodes = [],
  javaCode,
  javaTitle,
  highlightLines = [],
  questions,
  faqTitle,
  noteText,
  noteTitle,
  noteDownloadName,
  teacherNote,
}) {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-10">
      <header className="space-y-4 border-b border-slate-800 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider">
            Module {moduleSlug} · Topic {topicIndex}
          </span>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider">
            {categoryLabel}
          </span>
          <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full uppercase tracking-wider">
            CISCE 2027 Board Exam Core
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
          {title}
        </h1>
        <p className="text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl">
          {subtitle}
        </p>
      </header>

      <section className="space-y-6 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>📖</span> Concept Blueprint &amp; Board Specification
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed text-slate-300">
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800 font-mono text-xs">
            <h3 className="font-bold text-sky-400 text-sm font-sans">Syntax &amp; Key Rule</h3>
            <p className="text-amber-300 bg-slate-900 p-2.5 rounded whitespace-pre-wrap">{signatureProto}</p>
            <p><strong className="text-slate-400">Key Behaviour:</strong> <span className="text-emerald-400">{returnDesc}</span></p>
            <p><strong className="text-slate-400">Exam Scope:</strong> <span className="text-sky-300">{scopeDesc}</span></p>
          </div>
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <h3 className="font-bold text-emerald-400 text-sm">Classroom &amp; Real-World Analogy</h3>
            <p className="text-slate-200 leading-relaxed">{scenarioText}</p>
          </div>
        </div>

        {conceptCards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {conceptCards.map((c, idx) => (
              <div key={idx} className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1.5">
                <div className="text-sm font-bold text-cyan-300">{c.heading}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {comparisonRows && (
        <section className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 overflow-x-auto">
          <h2 className="text-lg font-bold text-cyan-300">{comparisonRows.title}</h2>
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-sky-300 border-b border-slate-800">
                {comparisonRows.headers.map((h, i) => (
                  <th key={i} className="p-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {comparisonRows.rows.map((r, ri) => (
                <tr key={ri} className="hover:bg-slate-900/50">
                  {r.map((cell, ci) => (
                    <td key={ci} className="p-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {diagramNodes.length > 0 && (
        <section className="bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <h3 className="text-base sm:text-lg font-bold text-sky-400">
            📊 {diagramTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {diagramNodes.map((n, i) => (
              <div key={i} className="rounded-xl bg-slate-900 border border-slate-700 p-4 space-y-1.5 font-mono">
                <div className="text-xs font-bold text-emerald-400 uppercase">{n.label}</div>
                <div className="text-sm font-bold text-white">{n.main}</div>
                <div className="text-[11px] text-slate-300 font-sans">{n.sub}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {javaCode && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>💻</span> Hands-on Executable BlueJ Java Program
          </h2>
          <JavaFileLoader
            fileModule={javaCode}
            title={javaTitle || "Demo.java"}
            highlightLines={highlightLines}
          />
        </section>
      )}

      {questions && (
        <section>
          <FAQTemplate title={faqTitle} questions={questions} />
        </section>
      )}

      {noteText && (
        <section>
          <PlainTextPrint
            content={noteText}
            title={noteTitle}
            stampEnabled={true}
            showDownload={true}
            downloadButtonText="Download Printable Note"
            downloadFileName={noteDownloadName || "icse_note.txt"}
          />
        </section>
      )}

      <section>
        <Teacher note={teacherNote} />
      </section>
    </div>
  );
}
