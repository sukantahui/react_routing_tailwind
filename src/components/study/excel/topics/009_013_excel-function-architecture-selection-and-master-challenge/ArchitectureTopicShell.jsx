import React from "react";
import { Sparkles, AlertTriangle, CheckCircle2, HelpCircle, BookOpen, Download } from "lucide-react";
import ExcelFileLoader from "../../../../../common/ExcelFileLoader";
import sampleWorkbookUrl from "./excel_files/009_013_function_architecture_capstone.xlsx?url";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import { ARCH_WIDGET_BY_INDEX } from "./ArchitectureInteractiveWidgets";

/**
 * Shared topic shell for Excel Module 009_013 Function Architecture, Selection & Master Challenge (Topics 0..22)
 */
export default function ArchitectureTopicShell({ topicData }) {
  const Widget = ARCH_WIDGET_BY_INDEX[topicData.topicIndex];

  const handleDownload = () => {
    if (!sampleWorkbookUrl) return;
    const link = document.createElement("a");
    link.href = sampleWorkbookUrl;
    link.download = "009_013_function_architecture_capstone.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <header className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
                Excel Ultra Expert · Module 009_013 · Topic {topicData.topicIndex}
              </span>
              <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full">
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
        </header>

        {/* ARCHITECTURAL MODEL */}
        <section className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-lg space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">{topicData.modelTitle}</h2>
              <p className="text-xs text-slate-400">Enterprise Solution Engineering Principle</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{topicData.modelBody}</p>
        </section>

        {/* DECISION MATRIX / COMPARISON TABLE */}
        {topicData.comparisonTable && (
          <section className="bg-slate-900/80 rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-sm uppercase tracking-wider">
              <BookOpen size={16} /> Architectural Selection &amp; Formula Reference
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-mono">
                  <tr>
                    {topicData.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-3 py-2 border-b border-slate-800">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {topicData.comparisonTable.rows.map((r, rIdx) => (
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
          </section>
        )}

        {/* INTERACTIVE LAB WIDGET */}
        {Widget && <Widget />}

        {/* FORMULA PATTERNS / BEFORE & AFTER */}
        <section className="bg-slate-900/80 rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white">{topicData.patternTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <div className="bg-slate-950 border border-emerald-500/35 rounded-xl p-4 space-y-1.5">
              <div className="text-[11px] font-sans font-bold uppercase text-emerald-400">Optimal Pattern</div>
              <pre className="text-emerald-300 whitespace-pre-wrap overflow-x-auto">{topicData.optimalFormula}</pre>
            </div>
            <div className="bg-slate-950 border border-rose-500/35 rounded-xl p-4 space-y-1.5">
              <div className="text-[11px] font-sans font-bold uppercase text-rose-400">Legacy / Anti-Pattern</div>
              <pre className="text-rose-300 whitespace-pre-wrap overflow-x-auto">{topicData.antiPattern}</pre>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{topicData.patternNote}</p>
        </section>

        {/* PITFALLS & ARCHITECTURAL STANDARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
              <AlertTriangle size={16} /> Architectural Anti-Patterns &amp; Pitfalls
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
              <CheckCircle2 size={16} /> Enterprise Engineering Standards
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {topicData.standards.map((s, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* LIVE EXCEL ARCHITECTURE WORKBOOK */}
        <section className="bg-slate-900/70 rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-lg font-bold text-white">Enterprise Architecture Reference Workbook (.xlsx)</h2>
              <p className="text-xs text-slate-400">
                Explore benchmarks on sheet <code className="text-sky-300">{topicData.sheetName}</code> or switch across all 4 capstone sheets.
              </p>
            </div>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg"
            >
              <Download size={14} /> Download Capstone (.xlsx)
            </button>
          </div>
          <ExcelFileLoader
            fileModule={sampleWorkbookUrl}
            sheetName={topicData.sheetName}
            title={`Module 009_013 Benchmark Sheet: ${topicData.sheetName}`}
            rowsPerPage={15}
            showSheetSelector={true}
          />
        </section>

        {/* Q&A */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              <HelpCircle size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Architecture Review Q&amp;A ({topicData.questions.length} Scenarios)
              </h2>
              <p className="text-xs text-slate-400">
                Test decision trade-offs, performance auditing, and refactoring justification.
              </p>
            </div>
          </div>
          <FAQTemplate
            title={`Topic ${topicData.topicIndex}: Architectural Scenarios`}
            subtitle="Ultra Expert selection criteria, optimization, and governance"
            questions={topicData.questions}
          />
        </section>

        <Teacher
          note="Great Excel architects don't just know complex formulas—they know WHICH engine (Dynamic Array, Pivot Table, Power Query, DAX, VBA, Office Scripts, or Python) solves the business goal with minimum volatility and maximum clarity!"
        />

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6">
          <PlainTextPrint
            content={topicData.noteText}
            title={`009_013_topic${topicData.topicIndex}_excel_architecture`}
            buttonText={`Print Topic ${topicData.topicIndex} Brief`}
          />
        </div>

      </div>
    </div>
  );
}
