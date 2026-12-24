"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic2_Digit_Placeholders_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic2_files/topic2_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic2() {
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
              🎨 Digit Placeholders · Topic 2
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Intermediate · Bloom Level 3: Apply
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            Digit Placeholders Deep-Dive: Forced Zero (0), Optional Digits (#), and Decimal Alignment (?)
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Deep-dive analysis into the three fundamental digit tokens (#, 0, ?) with exact comparative rules, when to use which, and why. Master the underlying Excel format syntax, avoid common financial presentation traps, and build executive-ready spreadsheets.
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

        

        
        {/* =========================================================================
            SECTION: DIGIT PLACEHOLDERS COMPARISON (# vs 0 vs ?)
        ========================================================================= */}
        <section
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-3.5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-mono">🔍</span>
              Deep-Dive Comparison: # vs 0 vs ?
            </h2>
            <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-lg border border-indigo-800">
              Digit Tokens
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950/50">
                  <th className="py-2 px-3">Placeholder Symbol</th>
                  <th className="py-2 px-3">Token Name</th>
                  <th className="py-2 px-3">Handling of Insignificant Leading Zeros</th>
                  <th className="py-2 px-3">Handling of Insignificant Trailing Decimals</th>
                  <th className="py-2 px-3">Ideal Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3 font-mono font-bold text-sky-400 text-sm">#</td>
                  <td className="py-2.5 px-3 font-semibold">Optional Digit</td>
                  <td className="py-2.5 px-3 text-emerald-300">Suppresses (Hides leading zeros completely)</td>
                  <td className="py-2.5 px-3 text-emerald-300">Suppresses (12.50 with #.## shows 12.5)</td>
                  <td className="py-2.5 px-3 text-slate-400">Standard numbers, pricing, currency where zeros are not wanted</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3 font-mono font-bold text-emerald-400 text-sm">0</td>
                  <td className="py-2.5 px-3 font-semibold">Forced Zero</td>
                  <td className="py-2.5 px-3 text-amber-300">Forces display (45 with 00000 shows 00045)</td>
                  <td className="py-2.5 px-3 text-amber-300">Forces display (12.5 with 0.00 shows 12.50)</td>
                  <td className="py-2.5 px-3 text-slate-400">Fixed-width IDs, PIN codes, mandatory 2 decimal cents/paise</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3 font-mono font-bold text-purple-400 text-sm">?</td>
                  <td className="py-2.5 px-3 font-semibold">Space Aligner</td>
                  <td className="py-2.5 px-3 text-purple-300">Replaces with invisible whitespace of equal width</td>
                  <td className="py-2.5 px-3 text-purple-300">Replaces with invisible whitespace of equal width</td>
                  <td className="py-2.5 px-3 text-slate-400">Financial tables, printed receipts, fractional alignment (?/?)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
  

        
        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic2.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Examples: Forced Zero (0), Optional (#), & Space Aligner (?)"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic2.examples}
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
                The Three Digit Tokens: # (Optional) vs 0 (Forced) vs ? (Space Aligner)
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
            Excel provides three distinct numeric placeholder tokens that control how numbers are drawn on screen: 1. &#39;#&#39; (Optional Digit Placeholder): Displays significant digits only and completely suppresses leading zeros. 2. &#39;0&#39; (Forced Zero Placeholder): Forces display of zeros when the number has fewer digits than placeholders (e.g. 00045). 3. &#39;?&#39; (Space Placeholder): Leaves an invisible space for insignificant zeros to ensure perfect decimal point alignment across table columns.
          </p>

          <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs text-sky-300 overflow-x-auto shadow-inner">
            <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 font-sans">Token Syntax Blueprint:</div>
            <div># = Optional Digit (123.4)  |  0 = Forced Zero (00123)  |  ? = Decimal/Fraction Align ( 12.5 )</div>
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
          topicLabel="Topic 2"
          topicTitle="Digit Placeholders Deep-Dive: Forced Zero (0), Optional (#), and Space Aligner (?)"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic2_Digit_Placeholders_Lab.xlsx"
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
            title="Digit Placeholders Deep-Dive: Forced Zero (0), Optional Digits (#), and Decimal Alignment (?) - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="Use &#39;0&#39; when leading zeros are mandatory (like Employee IDs and Invoice numbers). Use &#39;#&#39; for standard currency amounts. Use &#39;?&#39; when you want decimal points to line up perfectly across printed invoices!"
          />
        </div>
      </div>
    </div>
  );
}
