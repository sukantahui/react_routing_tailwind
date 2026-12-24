"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic7_Date_Time_Custom_Formats_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic7_files/topic7_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic7() {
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
              🎨 Date &amp; Time · Topic 7
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Intermediate · Bloom Level 3: Apply
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            Date &amp; Time Custom Formatting: Dates, Times, Quarters, Weekdays, and Dynamic Period Labels
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Master date serial numbers, day/month/year tokens (<code className="text-cyan-300">dddd</code>, <code className="text-cyan-300">mmmm</code>, <code className="text-cyan-300">yyyy</code>), time clocks (<code className="text-cyan-300">hh:mm:ss AM/PM</code>), localized date tags (<code className="text-cyan-300">[$-409]</code>), and quarterly reporting masks. Prevent international date ambiguity and build publication-grade spreadsheets.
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
          topicLabel="Topic 7"
          topicTitle="Date & Time Custom Formatting: Dates, Times, Quarters, Weekdays, and Dynamic Period Labels"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic7_Date_Time_Custom_Formats_Lab.xlsx"
          masterWorkbookUrl={sampleWorkbookUrl}
          defaultSheet="Solved_Examples"
        />

        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic7.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Date & Time Custom Formatting Scenarios"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic7.examples}
        />

        {/* =========================================================================
            SECTION 4: DEEP DIVE TECHNICAL MECHANICS & TOKEN ARCHITECTURE
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[3] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-mono font-bold">⚙️</span>
              Technical Architecture: Date Serials &amp; Format Tokens
            </h2>
            <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-lg border border-indigo-800">
              Core Engine
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-sky-300 text-sm flex items-center gap-2">
                <span>🗓️</span> Date Integer Serial Engine
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Excel stores all dates as continuous integers counting days elapsed since <strong className="text-white">January 1, 1900</strong> (Serial 1). For example, August 27, 2026 is stored internally as integer <code className="text-amber-300">46261</code>.
              </p>
              <div className="p-2.5 rounded bg-slate-900 font-mono text-[11px] text-cyan-300 border border-slate-800">
                1 → 01-Jan-1900 | 46261 → 27-Aug-2026
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                <span>⏰</span> Time Fractional Decimal Engine
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Time is stored as decimal fractions of a 24-hour day. <code className="text-amber-300">0.5</code> represents 12:00 PM (noon), <code className="text-amber-300">0.25</code> represents 6:00 AM, and <code className="text-amber-300">0.75</code> represents 6:00 PM.
              </p>
              <div className="p-2.5 rounded bg-slate-900 font-mono text-[11px] text-emerald-300 border border-slate-800">
                46261.604167 → 27-Aug-2026 14:30:00 (02:30 PM)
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
              Common Date Formatting Pitfalls &amp; Diagnostic Fixes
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
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Month token displays as minutes</td>
                  <td className="py-2.5 px-3">Token 'm' follows hour token 'h' or 'hh' in format mask, causing Excel to interpret 'm' as minutes.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Separate date and time tokens cleanly: dd-mmm-yyyy hh:mm.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">US vs UK Date Ambiguity</td>
                  <td className="py-2.5 px-3">Using numeric 05/06/2026 causes confusion whether date is May 6 or June 5.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Use 3-letter month tokens: dd-mmm-yyyy (e.g. 05-Jun-2026).</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">PivotTable date grouping fails</td>
                  <td className="py-2.5 px-3">User entered date as text string ('27th Aug 2026') instead of true numeric serial.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Enter raw date serial and apply custom format mask.</td>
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
            title="Date &amp; Time Custom Formatting - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="Never allow ambiguous numeric dates on corporate financial reports! Always format dates with 3-letter month abbreviations (dd-mmm-yyyy) to prevent audit discrepancies between US and UK/Indian date standards."
          />
        </div>
      </div>
    </div>
  );
}
