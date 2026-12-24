"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic9_ID_Phone_Card_Masking_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic9_files/topic9_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic9() {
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
              🎨 ID &amp; Phone Masking · Topic 9
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Beginner · Bloom Level 2: Understand
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            Phone Numbers, Tax IDs (PAN/GSTIN/SSN), and Credit Card Masking Patterns
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Formatting raw numeric payloads into standard national phone codes (<code className="text-cyan-300">+91 00000-00000</code>), tax IDs (<code className="text-cyan-300">000-00-0000</code>), credit card blocks (<code className="text-cyan-300">0000-0000-0000-0000</code>), and zero-padded postal PIN codes without converting numeric data into text strings.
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
          topicLabel="Topic 9"
          topicTitle="Phone Numbers, Tax IDs (PIN/PAN/SSN/IFSC), and Credit Card Masking Patterns"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic9_ID_Phone_Card_Masking_Lab.xlsx"
          masterWorkbookUrl={sampleWorkbookUrl}
          defaultSheet="Solved_Examples"
        />

        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic9.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Phone, Tax ID, PIN & Card Masking Scenarios"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic9.examples}
        />

        {/* =========================================================================
            SECTION 4: TECHNICAL ARCHITECTURE & DIGIT MASKING ENGINE
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[3] = el)}
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-mono font-bold">⚙️</span>
              Technical Architecture: The Mandatory Zero (0) Masking Engine
            </h2>
            <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-lg border border-indigo-800">
              Format Mechanics
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-sky-300 text-sm flex items-center gap-2">
                <span>0️⃣</span> Leading Zero Preservation (00000)
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Entering numbers like PIN codes (<code className="text-amber-300">011001</code>) causes Excel to strip the leading zero automatically. Using custom format mask <code className="text-amber-300">000000</code> forces mandatory zero padding without converting the cell to text.
              </p>
              <div className="p-2.5 rounded bg-slate-900 font-mono text-[11px] text-cyan-300 border border-slate-800">
                11001 + 000000 → "011001" (Numeric Serial Preserved)
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                <span>📞</span> Literal Text &amp; Hyphen Embedding
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Symbols like hyphens (<code className="text-amber-300">-</code>), plus signs (<code className="text-amber-300">+</code>), and parentheses (<code className="text-amber-300">()</code>) pass through format masks directly alongside mandatory digit placeholders.
              </p>
              <div className="p-2.5 rounded bg-slate-900 font-mono text-[11px] text-emerald-300 border border-slate-800">
                9830123456 + +91 00000-00000 → "+91 98301-23456"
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
              Common Masking Pitfalls &amp; Diagnostic Fixes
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
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Leading zero disappears from postal PIN</td>
                  <td className="py-2.5 px-3">Excel stores numbers without leading zeros by default (011001 becomes 11001).</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Apply custom format mask 000000.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">Phone number converted to scientific notation (9.83E+09)</td>
                  <td className="py-2.5 px-3">Entering 12+ digit account or phone numbers causes default General format to apply scientific notation.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Apply explicit digit mask: 0000-0000-0000.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-rose-300">VLOOKUP fails on phone number column</td>
                  <td className="py-2.5 px-3">User entered text apostrophe ('9830123456) in lookup column while master table stores numeric integer.</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300">Use pure numeric integers in memory and format visually with custom masks.</td>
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
            title="Phone Numbers, Tax IDs &amp; Card Masking - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="Always store phone numbers, PIN codes, and tax IDs as clean numeric integers in cell memory and apply custom format masks visually. This guarantees seamless database exports and fast VLOOKUP queries!"
          />
        </div>
      </div>
    </div>
  );
}
