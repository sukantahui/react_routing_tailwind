"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic6_Conditional_Colors_Criteria_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic6_files/topic6_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic6() {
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
              🎨 Conditional Colors · Topic 6
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Advanced · Bloom Level 4: Analyze
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            Embedded Conditional Criteria ([&gt;1000]) and Color Formatting ([Red], [Green], [ColorN])
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Building dynamic conditional color rules and custom mathematical thresholds without Conditional Formatting overhead. Master the underlying Excel format syntax, avoid common financial presentation traps, and build executive-ready spreadsheets.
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

        

        

        
        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic6.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Examples: Embedded Criteria ([>1000]) & Native Color Tokens"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic6.examples}
        />
  

        {/* =========================================================================
            SECTION 2: ARCHITECTURAL DEEP-DIVE
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[1] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all duration-200 space-y-3.5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 text-sm font-mono">⚡</span>
                High-Speed In-Cell Conditional Formatting
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Core mechanics and internal parser rules governing this formatting dimension.
              </p>
            </div>
            <span className="text-[11px] font-mono text-sky-300 bg-sky-950/60 px-2.5 py-0.5 rounded-lg border border-sky-800 shrink-0">
              Architecture
            </span>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Did you know you can embed custom logical criteria ([&gt;=1000000]) and color tags directly inside format strings? This executes at native C++ rendering speed, completely avoiding the workbook recalculation lag caused by heavy Conditional Formatting rules. Excel supports 8 primary color names ([Black], [Blue], [Cyan], [Green], [Magenta], [Red], [White], [Yellow]) and 56 index codes ([Color1] to [Color56]).
          </p>

          <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs text-sky-300 overflow-x-auto shadow-inner">
            <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 font-sans">Token Syntax Blueprint:</div>
            <div>[&gt;=1000000][Color10]₹#,##0.0,,&quot;M&quot;;[&gt;=1000][Blue]₹#,##0,&quot;K&quot;;[Red]₹#,##0</div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: STEP-BY-STEP EXCEL PROTOCOL
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[2] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm font-mono">🛠️</span>
              Step-by-Step Construction Protocol in Microsoft Excel
            </h2>
            <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-800">
              Protocol
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <div className="font-bold text-sky-300 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-sky-950 border border-sky-700 text-sky-300 flex items-center justify-center text-[10px]">1</span>
                Step 1: Select Target Range
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Highlight the numbers or financial ledger cells you wish to format.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-emerald-950 border border-emerald-700 text-emerald-300 flex items-center justify-center text-[10px]">2</span>
                Step 2: Launch Format Dialog
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Press keyboard accelerator <kbd className="px-1.5 py-0.5 bg-slate-900 border border-slate-700 rounded text-cyan-300 font-mono text-[10px]">Ctrl + 1</kbd> (or Cmd + 1).
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <div className="font-bold text-teal-300 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-teal-950 border border-teal-700 text-teal-300 flex items-center justify-center text-[10px]">3</span>
                Step 3: Select Custom Category
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Click <strong>Custom</strong> at the bottom of the Category list on the left.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <div className="font-bold text-purple-300 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-purple-950 border border-purple-700 text-purple-300 flex items-center justify-center text-[10px]">4</span>
                Step 4: Enter String &amp; OK
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Type the format code in the <strong>Type:</strong> input box and press Enter.
              </p>
            </div>
          </div>
        </section>

        <ChapterWorksheetHub
          topicLabel="Topic 6"
          topicTitle="Embedded Conditional Criteria ([>1000]) and Color Formatting ([Red], [Green], [ColorN])"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic6_Conditional_Colors_Criteria_Lab.xlsx"
          masterWorkbookUrl={sampleWorkbookUrl}
          defaultSheet="Solved_Examples"
        />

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
              Common Formatting Pitfalls &amp; Diagnostic Fixes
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
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">SUM() returns wrong total</td>
                  <td className="py-2.5 px-3">Cell format rounds numbers visually, but SUM uses exact unrounded floats.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Use ROUND() formula if mathematical truncation is required.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">#VALUE! calculation error</td>
                  <td className="py-2.5 px-3">User typed text units (e.g. &quot;50 KG&quot;) into the cell instead of using format masks.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Type raw number 50 and apply format mask 0&quot; KG&quot;.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Invalid Number Format error</td>
                  <td className="py-2.5 px-3">Mismatched brackets or unquoted literal text in the custom format string.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Enclose all literal words in quotes: #,##0&quot; Units&quot;.</td>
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
            title="Embedded Conditional Criteria ([&gt;1000]) and Color Formatting ([Red], [Green], [ColorN]) - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="For massive 100,000-row models, replace heavy Conditional Formatting rules with native format bracket colors ([Green]/[Red]) to eliminate calculation lag completely!"
          />
        </div>
      </div>
    </div>
  );
}
