"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic11_Stealth_Cloaking_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic11_files/topic11_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic11() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    sectionsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="dark text-slate-100 font-sans selection:bg-sky-500/30 selection:text-sky-200">
      <style>{`
        @keyframes fadeInSlide {
          from { transform: translateY(14px); }
          to { transform: translateY(0); }
        }
        .reveal-section {
          animation: fadeInSlide 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="w-full space-y-4 sm:space-y-5">
        {/* =========================================================================
            SECTION 1: HERO HEADER & OVERVIEW
        ========================================================================= */}
        <header
          ref={(el) => (sectionsRef.current[0] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950 border border-slate-800 shadow-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            <span className="px-2 py-0.5 rounded-full bg-sky-950/80 border border-sky-700/60 text-sky-300 text-[10px] font-bold uppercase tracking-wider">
              🎨 Stealth Cloaking · Topic 11
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Advanced · Bloom Level 4: Analyze
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            The Stealth Cloaking Operator (;;;) for Hiding Cell Contents and Dashboard Security
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Invisibly cloaking sensitive assumptions, data table headers, and calculation toggles without hiding rows or columns. Master the 3-semicolon syntax (<code className="text-cyan-300">;;;</code>), suppress zero noise, implement text redactions (<code className="text-cyan-300">;;;"[REDACTED]"</code>), and build secure executive dashboards.
          </p>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-sky-400 font-bold">✓</span>
              <span><strong>Code:</strong> EXCEL-PRO-901</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-emerald-400 font-bold">✓</span>
              <span><strong>Module:</strong> Custom Formatting &amp; Presentation</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-indigo-400 font-bold">✓</span>
              <span><strong>Center:</strong> Coder &amp; AccoTax</span>
            </div>
          </div>
        </header>

        <ChapterWorksheetHub
          topicLabel="Topic 11"
          topicTitle="The Stealth Cloaking Operator (;;;) for Hiding Cell Contents and Dashboard Security"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic11_Stealth_Cloaking_Lab.xlsx"
          masterWorkbookUrl={sampleWorkbookUrl}
          defaultSheet="Solved_Examples"
        />

        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic11.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Stealth Cloaking (;;;) & Zero Suppression Scenarios"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic11.examples}
        />

        {/* =========================================================================
            SECTION 4: TECHNICAL ARCHITECTURE & THE 3-SEMICOLON ENGINE
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[3] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-mono font-bold">⚙️</span>
              Technical Architecture: The 3-Semicolon (;;;) Cloaking Engine
            </h2>
            <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-lg border border-indigo-800">
              Format Mechanics
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-sky-300 text-sm flex items-center gap-2">
                <span>1️⃣</span> Positive Section Suppressed
              </h3>
              <p className="text-slate-300 leading-relaxed">
                The 1st section before the first semicolon governs positive numbers. Leaving it empty (<code className="text-amber-300">;</code>) suppresses all positive values from visual display.
              </p>
              <div className="p-2 rounded bg-slate-900 font-mono text-[11px] text-cyan-300 border border-slate-800">
                1850000 → [Blank Display]
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                <span>2️⃣</span> Negative &amp; Zero Suppressed
              </h3>
              <p className="text-slate-300 leading-relaxed">
                The 2nd section (negatives) and 3rd section (zeros) left empty (<code className="text-amber-300">;;</code>) suppress negative deficits and zero values completely.
              </p>
              <div className="p-2 rounded bg-slate-900 font-mono text-[11px] text-emerald-300 border border-slate-800">
                -4200 / 0 → [Blank Display]
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-purple-300 text-sm flex items-center gap-2">
                <span>3️⃣</span> Text Section / Redaction
              </h3>
              <p className="text-slate-300 leading-relaxed">
                The 4th section governs text strings. Using <code className="text-amber-300">;;;</code> cloaks text completely, while <code className="text-amber-300">;;;"[REDACTED]"</code> replaces text with security stamps.
              </p>
              <div className="p-2 rounded bg-slate-900 font-mono text-[11px] text-purple-300 border border-slate-800">
                "PAN123" → "[REDACTED]"
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: COMMON MISTAKES & DIAGNOSTIC MATRIX
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[4] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 text-sm font-mono">⚠️</span>
              Common Cloaking Pitfalls &amp; Diagnostic Fixes
            </h2>
            <span className="text-[11px] font-mono text-rose-300 bg-rose-950/60 px-2.5 py-0.5 rounded-lg border border-rose-800">
              Troubleshooting
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950/50">
                  <th className="py-2.5 px-3">Symptom / Error Encountered</th>
                  <th className="py-2.5 px-3">Root Cause</th>
                  <th className="py-2.5 px-3">The Exact 5-Second Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Formula bar reveals cloaked cell value</td>
                  <td className="py-2.5 px-3">Selecting a cell formatted with ;;; reveals the raw value in the formula bar above the grid.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Check 'Hidden' property in Format Cells → Protection, then Protect Sheet.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Cloaked text string remains visible</td>
                  <td className="py-2.5 px-3">User applied only two semicolons (;;), which cloaks numbers but displays text.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Use three full semicolons: ;;; (or ;;;@ to control text section).</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">SUM() includes cloaked blank cells</td>
                  <td className="py-2.5 px-3">Users assume cloaked blank cells are empty; SUM() still adds their underlying numbers.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">This is intended behavior! Underlying numeric values remain 100% active in memory.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* =========================================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS (30 QUESTIONS)
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[5] = el)} className="reveal-section">
          <FAQTemplate
            title="The Stealth Cloaking Operator (;;;) - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="Use the stealth cloaking operator (;;;) to hide helper calculation cells, macro toggles, and sensitive parameters without breaking formula chains or hiding entire rows/columns!"
          />
        </div>
      </div>
    </div>
  );
}
