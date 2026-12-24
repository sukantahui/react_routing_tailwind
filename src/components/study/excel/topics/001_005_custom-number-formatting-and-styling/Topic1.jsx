"use client";

import React, { useEffect, useRef } from "react";
import topicWorkbookUrl from "./excel_files/Topic1_Four_Section_Syntax_Lab.xlsx?url";
import { TOPIC_EXAMPLES_BANK } from "./shared/topicExamplesBank";
import {
  ChapterWorksheetHub,
  ExamplesMatrixTable,
  InteractiveFormatSandbox,
  PracticalChallengesLab,
} from "./shared/FormatWorkbenchComponents";
import sampleWorkbookUrl from "./excel_files/001_005_custom_number_formatting_and_styling_master.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic1_files/topic1_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

export default function Topic1() {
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
              🎨 Syntax Blueprint · Topic 1
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
              Format Engineering
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-[10px] font-semibold">
              Beginner · Bloom Level 3: Apply
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-snug">
            The 4-Section Syntax Architecture: Positive ; Negative ; Zero ; Text
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-5xl">
            Mastering the four-part semicolon delimiter structure that powers all Excel custom format masks. Master the underlying Excel format syntax, avoid common financial presentation traps, and build executive-ready spreadsheets.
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
            SECTION: MASTER FORMATTING SYMBOL & TOKEN DICTIONARY
        ========================================================================= */}
        <section
          className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/70 border border-sky-900/40 shadow-lg space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 text-sm font-mono font-bold">#</span>
                Master Excel Formatting Symbols &amp; Token Dictionary
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Complete guide to all special characters used in custom number formatting, their exact rules, and how they behave.
              </p>
            </div>
            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-800 shrink-0 font-bold">
              15 Standard Symbols
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            
            <div key="0" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  #
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Digit Placeholder </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Displays significant digits only; suppresses non-significant leading and trailing zeros.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: #,##0.## | Input: 12.5 → Display: 12.5 | Input: 0.85 → Display: 0.85
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Use for standard numbers, currency, and quantities where you do not want unsightly leading zeros (e.g. displaying 45 instead of 00045).
              </p>
            </div>
            

            <div key="1" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  0
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Forced Digit Placeholder </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Displays significant digits AND forces display of zeros if the input has fewer digits than specified in the format mask.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: 00000 | Input: 45 → Display: 00045 | Format: 0.00 | Input: 12.5 → Display: 12.50
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Use for fixed-width serial numbers, Employee IDs, PIN codes, and currency cents/paise where two decimal places are strictly mandatory.
              </p>
            </div>
            

            <div key="2" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  ?
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Space Placeholder </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Leaves an invisible space for insignificant zeros on either side of the decimal point so decimals line up vertically in tables without displaying zeros.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: ???.??? | Input: 12.5 → Display: &#39; 12.5  &#39; | Input: 145.75 → Display: &#39;145.75 &#39;
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Use in financial invoices, printed balance sheets, and fraction lists (?/?) to ensure clean vertical decimal point alignment.
              </p>
            </div>
            

            <div key="3" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  .
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Decimal Point Marker</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Defines the exact boundary between whole integer positions and fractional decimal places.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: #,##0.00 | Input: 1234.5 → Display: 1,234.50
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Determines how many decimal places to round visually (e.g. .0 for 1 decimal, .00 for 2 decimals, .000 for 3 decimals).
              </p>
            </div>
            

            <div key="4" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  ,
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Thousands Group Separator &amp; Trailing Scale Operator</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> 1. Group Separator: Placed between digit tokens (e.g. #,##0), inserts standard thousands commas. 2. Scaling Operator: Placed at the end (trailing comma), divides display by 1,000 per comma.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Group: #,##0 (1,000,000) | 1 Trailing Comma: #,##0,&quot; K&quot; (1,000 → 1 K) | 2 Trailing Commas: #,##0.0,,&quot; M&quot; (15,000,000 → 15.0 M)
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Essential for financial legibility and compressing large multi-million metrics into executive dashboard KPIs.
              </p>
            </div>
            

            <div key="5" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  ;
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Section Delimiter </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Separates up to 4 formatting sections: &lt;Positive&gt; ; &lt;Negative&gt; ; &lt;Zero&gt; ; &lt;Text&gt;.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: [Green]₹#,##0;[Red](₹#,##0);&quot;-&quot;;[Blue]@
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Defines distinct visual presentation, colors, and labels based on whether a number is positive, negative, zero, or text.
              </p>
            </div>
            

            <div key="6" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  _ (Underscore)
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Invisible Width Reserver </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Skips the width of the immediately following character, creating invisible whitespace margin.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: _(₹#,##0_) | Positive numbers reserve space equal to &#39;)&#39; so they align with negative numbers (₹#,##0).
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> The foundation of Wall Street accounting presentation. Ensures positive and negative numbers line up with laser precision.
              </p>
            </div>
            

            <div key="7" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  * (Asterisk)
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Character Repeat Fill </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Repeats the immediately following character across the remaining width of the column.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: ₹* #,##0.00 → Places ₹ on far left edge, fills with spaces, and aligns 1,250.00 on far right edge.
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Standard accounting report format that prevents check-fraud alterations and creates clean tabular borders.
              </p>
            </div>
            

            <div key="8" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  @
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Text Placeholder Token</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Represents whatever text string is entered into the cell, allowing text decoration and prefixing.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: &quot;Vendor: &quot;@ → Input: &#39;Tata Motors&#39; → Display: &#39;Vendor: Tata Motors&#39;
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Applies automated labels, prefixes, or suffix tags to text cells while preserving pure string data.
              </p>
            </div>
            

            <div key="9" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  \ (Backslash)
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Literal Escape Character</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Forces the immediately following single character to display as a plain literal symbol instead of a formatting command.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: \#000 → Display: #045 | Format: \X\X\X-0000 → Display: XXX-1234
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Displays special symbols like #, ?, *, @, or X without confusing Excel&#39;s formatting engine.
              </p>
            </div>
            

            <div key="10" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  &quot; &quot; (Quotes)
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Literal Text Wrapper</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Encloses arbitrary text strings to display alongside numbers without breaking mathematical calculations.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: #,##0.00&quot; KG&quot; | Input: 45.5 → Display: 45.50 KG (SUM formula still works!)
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Attaches engineering units (KG, MT, Sq.Ft., Liters, Units, Hrs) while keeping cells 100% numeric for arithmetic.
              </p>
            </div>
            

            <div key="11" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  [Color]
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Color Identifier Tag</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Applies a font color to the specified section. Supports 8 named colors and 56 palette index numbers.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                [Black], [Blue], [Cyan], [Green], [Magenta], [Red], [White], [Yellow], [Color1] to [Color56]
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Highlights profits in green, losses in red, and alerts in magenta without calculating slow Conditional Formatting rules.
              </p>
            </div>
            

            <div key="12" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  [Condition]
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Logical Comparison Bracket</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Overrides default 4-section behavior with custom numerical conditions (e.g. [&gt;=1000000], [&lt;100]).
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: [&gt;=1000000][Color10]₹0.0,,&quot; M&quot;;[&gt;=1000][Blue]₹0,&quot; K&quot;;[Red]₹0
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Creates multi-tiered KPI thresholds, progressive tax brackets, and volume-based pricing tiers.
              </p>
            </div>
            

            <div key="13" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  [h], [m], [s]
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Elapsed Time Accumulators</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Square brackets around time tokens instruct Excel to display total cumulative elapsed duration without rolling over after 24 hours.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: [h]:mm:ss | 1.5 days → Display: 36:00:00 (Standard hh:mm displays incorrect 12:00)
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Critical for payroll timesheets, factory machine run-time logs, SLA tracking, and project durations.
              </p>
            </div>
            

            <div key="14" className="p-3 rounded-lg bg-slate-950/90 border border-slate-800/90 hover:border-sky-700/60 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 font-mono font-bold text-sm">
                  ;;;
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Stealth Invisibility Operator</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Meaning:</strong> Three consecutive semicolons suppress display of positive numbers, negative numbers, zero values, and text strings.
              </p>
              <div className="p-1.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                Format: ;;; → Cell appears completely empty on screen, but Formula Bar and calculations remain 100% active.
              </div>
              <p className="text-slate-400 text-[10px] italic">
                <strong>When to use:</strong> Hides sensitive calculation constants, dynamic dashboard button values, and Data Table header formulas.
              </p>
            </div>
            
          </div>
        </section>
  

        

        
        <InteractiveFormatSandbox presets={TOPIC_EXAMPLES_BANK.Topic1.presets} />

        <ExamplesMatrixTable
          title="20 Real-World Examples: Positive ; Negative ; Zero ; Text Architecture"
          subtitle="Compare raw stored values, click Copy on any Excel mask, verify Visual Display vs Formula Bar Reality, and inspect business logic."
          examples={TOPIC_EXAMPLES_BANK.Topic1.examples}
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
                The Semicolon Engine: 4 Quadrants of Cell State Formatting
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
            Excel&#39;s formatting parser evaluates every cell against four sequential criteria separated by semicolons: Positive Section ; Negative Section ; Zero Section ; Text Section. If you supply fewer than 4 sections, Excel applies intelligent cascading rules. Understanding this 4-section architecture allows you to create color-coded accounting ledgers, conditional alerts, and stealth-masked dashboards with a single format string.
          </p>

          <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs text-sky-300 overflow-x-auto shadow-inner">
            <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 font-sans">Token Syntax Blueprint:</div>
            <div>Format String: [Green]₹#,##0.00 ; [Red](₹#,##0.00) ; [Blue]&quot;Zero Balance&quot; ; [Magenta]@ &quot;(Note)&quot;</div>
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
          topicLabel="Topic 1"
          topicTitle="The 4-Section Syntax Architecture: Positive ; Negative ; Zero ; Text"
          topicWorkbookUrl={topicWorkbookUrl}
          topicFileName="Topic1_Four_Section_Syntax_Lab.xlsx"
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
            title="The 4-Section Syntax Architecture: Positive ; Negative ; Zero ; Text - Mastery Q&amp;A"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 7: TEACHER'S NOTE & WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[6] = el)} className="reveal-section">
          <Teacher
            note="Remember the 4-Section Mantra: Positive; Negative; Zero; Text. Whenever you want to hide a specific state, simply leave its semicolon section blank!"
          />
        </div>
      </div>
    </div>
  );
}
