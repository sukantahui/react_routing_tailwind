"use client";

import React, { useState, useEffect, useRef } from "react";
import ExcelFileLoader from "../../../../../common/ExcelFileLoader";
import sampleWorkbookUrl from "./excel_files/hlookup_master_practice.xlsx?url";
import FAQTemplate from "../../../../../common/FAQTemplate";
import questions from "./topic6_files/topic6_questions";
import Teacher from "../../../../../common/TeacherSukantaHui";

const FY_HEADERS = ["Financial Metric", "FY 2021", "FY 2022", "FY 2023", "FY 2024", "FY 2025", "FY 2026"];
const FY_ROWS = [
  ["Gross Sales Revenue", "₹45,00,000", "₹52,00,000", "₹61,00,000", "₹74,00,000", "₹89,00,000", "₹1,05,00,000"],
  ["Cost of Goods Sold (COGS)", "₹21,00,000", "₹24,00,000", "₹28,00,000", "₹33,00,000", "₹39,00,000", "₹46,00,000"],
  ["Gross Profit Margin", "₹24,00,000", "₹28,00,000", "₹33,00,000", "₹41,00,000", "₹50,00,000", "₹59,00,000"],
  ["Operating Expenses (OPEX)", "₹8,00,000", "₹9,50,000", "₹11,00,000", "₹13,00,000", "₹15,50,000", "₹18,00,000"],
  ["EBITDA Earnings", "₹16,00,000", "₹18,50,000", "₹22,00,000", "₹28,00,000", "₹34,50,000", "₹41,00,000"],
  ["Depreciation & Amortization", "₹2,00,000", "₹2,20,000", "₹2,50,000", "₹2,80,000", "₹3,10,000", "₹3,50,000"],
  ["Net Tax Expense (18%)", "₹2,52,000", "₹2,93,400", "₹3,51,000", "₹4,53,600", "₹5,65,200", "₹6,75,000"],
  ["Net Profit After Tax (PAT)", "₹11,48,000", "₹13,36,600", "₹15,99,000", "₹20,66,400", "₹25,74,800", "₹30,75,000"],
];

const SLAB_UNITS = [0, 10, 25, 50, 100, 250];
const SLAB_DISCOUNTS = ["0%", "5%", "10%", "15%", "22%", "30%"];
const SLAB_TIERS = ["Standard Fee", "Reduced Fee", "Free Local", "Free State", "Priority Air", "VIP Express"];

const PRACTICE_DRILLS = [
  {
    title: "Exact Match Financial Year Lookup",
    difficulty: "Beginner",
    category: "Static row_index_num",
    scenario: "From horizontal P&L table A3:G11 (headers in Row 3: FY 2021..FY 2026), extract EBITDA Earnings (5th metric below headers = Row 6 of table) for FY 2024.",
    grid: "Table = $A$3:$G$11 | Lookup Key = 'FY 2024' | Row Index = 6",
    formula: '=HLOOKUP("FY 2024", $A$3:$G$11, 6, FALSE)',
    explanation: "Excel scans Row 3 horizontally left-to-right, locates 'FY 2024' in Column E, and counts down to the 6th row of the selection -> ₹28,00,000.",
    sheetRef: "1_FY_PNL_Exact",
  },
  {
    title: "Row-Insertion Immune Dynamic HLOOKUP + MATCH",
    difficulty: "Intermediate",
    category: "Dynamic Row Coordinate",
    scenario: "Hardcoding row_index_num=6 breaks if someone inserts a new expense row! Dynamically compute row_index_num using MATCH() on Column A labels in A3:A11.",
    grid: "Year Cell = B16 ('FY 2025') | Metric Cell = C16 ('Operating Expenses (OPEX)')",
    formula: '=HLOOKUP(B16, $A$3:$G$11, MATCH(C16, $A$3:$A$11, 0), FALSE)',
    explanation: "MATCH('Operating Expenses (OPEX)', $A$3:$A$11, 0) resolves dynamically to 5. Even if new rows are inserted inside $A$3:$G$11, MATCH recalculates the exact vertical offset automatically.",
    sheetRef: "1_FY_PNL_Exact",
  },
  {
    title: "Drag-Down Summary Card via ROWS($A$1:A2)",
    difficulty: "Intermediate",
    category: "Auto-Incrementing Rows",
    scenario: "Pull rows 2 through 9 vertically into a single-column FY 2024 summary without manually editing row_index_num in each formula.",
    grid: "Target Year = $B$14 ('FY 2024') | Drag formula downward from Row 2",
    formula: '=HLOOKUP($B$14, $A$3:$G$11, ROWS($A$1:A2), FALSE)',
    explanation: "As the formula is dragged down 1 cell at a time, ROWS($A$1:A2) increments from 2 -> 3 -> 4 -> ..., fetching every metric in sequence cleanly.",
    sheetRef: "1_FY_PNL_Exact",
  },
  {
    title: "Wholesale Tier Discount Using Approximate Match (TRUE)",
    difficulty: "Intermediate",
    category: "Sorted Horizontal Slab",
    scenario: "Using horizontal threshold row B3:G3 (0, 10, 25, 50, 100, 250), compute the wholesale discount % for an order batch of 37 units in cell B10.",
    grid: "Lookup = B10 (37) | Sorted Table = $B$3:$G$6 | Row 2 = Discount %",
    formula: '=HLOOKUP(B10, $B$3:$G$6, 2, TRUE)',
    explanation: "With TRUE (approximate match), HLOOKUP scans ascending values left-to-right and stops at 25 (largest value <= 37), returning 10%.",
    sheetRef: "2_Grade_Discount_Approx",
  },
  {
    title: "Wildcard Partial Column-Header Lookup",
    difficulty: "Intermediate",
    category: "Text Pattern Match",
    scenario: "Branch columns are titled 'Barrackpore HQ', 'Kolkata Salt Lake', 'Shyamnagar Hub'. Retrieve 'Target Achieved %' (Row 6) by typing just 'Kolkata*'.",
    grid: "Table = $A$3:$F$8 | Query Cell A12 = 'Kolkata*' | Exact Mode = FALSE",
    formula: '=HLOOKUP("Kolkata*", $A$3:$F$8, 6, FALSE)',
    explanation: "Wildcard characters (* and ?) work cleanly in HLOOKUP ONLY when range_lookup is set to FALSE / 0.",
    sheetRef: "3_Branch_Quarterly_Matrix",
  },
  {
    title: "Clean Fallback Wrapper with IFERROR",
    difficulty: "Beginner",
    category: "Error Resilience",
    scenario: "A user enters 'FY 2029' (not yet audited in P&L table A3:G11). Prevent raw #N/A from breaking downstream reports.",
    grid: "Lookup Cell = B17 ('FY 2029') | Fallback = 'Not Found'",
    formula: '=IFERROR(HLOOKUP(B17, $A$3:$G$11, 4, FALSE), "Not Found")',
    explanation: "When HLOOKUP cannot find 'FY 2029', IFERROR intercepts #N/A cleanly and displays 'Not Found'.",
    sheetRef: "1_FY_PNL_Exact",
  },
];

export default function Topic6() {
  const sectionsRef = useRef([]);
  const [selectedYearIdx, setSelectedYearIdx] = useState(4); // FY 2024
  const [selectedRowIdx, setSelectedRowIdx] = useState(5); // EBITDA (index 4 in FY_ROWS -> row_index_num 6)
  const [approxUnits, setApproxUnits] = useState(37);
  const [openDrillIdx, setOpenDrillIdx] = useState(0);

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

  const handleDownload = () => {
    if (!sampleWorkbookUrl) return;
    const link = document.createElement("a");
    link.href = sampleWorkbookUrl;
    link.download = "hlookup_master_practice.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Approximate match simulator evaluation
  let approxMatchCol = 0;
  for (let i = 0; i < SLAB_UNITS.length; i++) {
    if (SLAB_UNITS[i] <= Number(approxUnits || 0)) approxMatchCol = i;
  }

  const targetRowObj = FY_ROWS[selectedRowIdx - 1];
  const simYearLabel = FY_HEADERS[selectedYearIdx];
  const simResult = targetRowObj[selectedYearIdx];
  const simMetricName = targetRowObj[0];

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-sky-500/30 selection:text-sky-200">
      <style>{`
        @keyframes fadeInSlide {
          from { transform: translateY(18px); }
          to { transform: translateY(0); }
        }
        .reveal-section {
          animation: fadeInSlide 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="max-w-5xl mx-auto space-y-10">
        {/* =========================================================================
            SECTION 1: HERO HEADER & OVERVIEW
        ========================================================================= */}
        <header
          ref={(el) => (sectionsRef.current[0] = el)}
          className="reveal-section rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950 border border-slate-800 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-sky-950/80 border border-sky-700/60 text-sky-300 text-xs font-bold uppercase tracking-wider shadow-inner">
              Lookup &amp; Relational Retrieval · Module 002_005 · Topic 6
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs font-semibold">
              Horizontal Matrix Architecture
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-xs font-semibold">
              Exact (FALSE) &amp; Slab (TRUE) Modes
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent leading-tight">
            HLOOKUP for Horizontal Datasets and Row Index Navigation
          </h1>

          <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed max-w-4xl">
            Master <code className="text-sky-300 font-mono font-bold">=HLOOKUP()</code> (Horizontal Lookup) to query wide financial timelines (FY 2021–2026), quarterly branch scorecards, and horizontal commission/discount tiers where headers run across Row 1 of your table array.
          </p>

          <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-slate-300">
              <span className="text-sky-400 text-base">✓</span>
              <span><strong>Horizontal Scan:</strong> Matches Top Row Left-to-Right</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <span className="text-emerald-400 text-base">✓</span>
              <span><strong>Vertical Return:</strong> Counts Down by <code className="text-emerald-300">row_index_num</code></span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <span className="text-indigo-400 text-base">✓</span>
              <span><strong>Pro Resilience:</strong> Dynamic <code className="text-indigo-300">MATCH()</code> + <code className="text-indigo-300">IFERROR()</code></span>
            </div>
          </div>
        </header>

        {/* =========================================================================
            SECTION 2: FORMULA & 4-ARGUMENT SYNTAX ANATOMY CARD
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[1] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all duration-300 space-y-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 text-base font-mono">⚡</span>
            HLOOKUP 4-Parameter Syntax &amp; Argument Anatomy
          </h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/90 font-mono text-sm sm:text-base text-sky-300 overflow-x-auto shadow-inner">
            =HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Argument</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Exact Mechanics &amp; Constraints</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-sky-300 font-mono font-bold">1. lookup_value</td>
                  <td className="py-3 px-4 text-teal-400 font-mono">Value / Cell</td>
                  <td className="py-3 px-4 text-amber-400 font-semibold">Required</td>
                  <td className="py-3 px-4 text-slate-300">The key searched horizontally across the <strong>FIRST (top) row</strong> of <code className="font-mono text-sky-300">table_array</code> (e.g., <code className="font-mono">&quot;FY 2024&quot;</code> or cell <code className="font-mono">B14</code>). Supports <code className="font-mono">*</code> and <code className="font-mono">?</code> wildcards when <code className="font-mono">FALSE</code>.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-sky-300 font-mono font-bold">2. table_array</td>
                  <td className="py-3 px-4 text-teal-400 font-mono">Range / Table</td>
                  <td className="py-3 px-4 text-amber-400 font-semibold">Required</td>
                  <td className="py-3 px-4 text-slate-300">Rectangular dataset where the top row holds lookup headers (e.g., <code className="font-mono text-emerald-300">$A$3:$G$11</code>). Always lock with <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-xs">F4</kbd> before dragging!</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-sky-300 font-mono font-bold">3. row_index_num</td>
                  <td className="py-3 px-4 text-teal-400 font-mono">Integer &ge; 1</td>
                  <td className="py-3 px-4 text-amber-400 font-semibold">Required</td>
                  <td className="py-3 px-4 text-slate-300">1-based row offset <strong>inside <code className="font-mono">table_array</code></strong> (Row 1 = header row itself; Row 2 = first data row). <code className="text-rose-300">&lt; 1</code> throws <code className="font-mono">#VALUE!</code>; <code className="text-rose-300">&gt; total rows</code> throws <code className="font-mono">#REF!</code>.</td>
                </tr>
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-sky-300 font-mono font-bold">4. [range_lookup]</td>
                  <td className="py-3 px-4 text-teal-400 font-mono">TRUE / FALSE</td>
                  <td className="py-3 px-4 text-emerald-400 font-semibold">Optional (Def: TRUE)</td>
                  <td className="py-3 px-4 text-slate-300"><code className="font-mono text-emerald-300">FALSE / 0</code> forces Exact Match (unsorted safe). <code className="font-mono text-amber-300">TRUE / 1</code> performs Approximate Match (largest value &le; key) and <strong>REQUIRES top row sorted ascending left-to-right!</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-700/50 flex items-start gap-3">
            <span className="text-amber-400 text-lg">⚠️</span>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              <strong className="text-amber-200">Critical Default Trap: </strong>
              Just like VLOOKUP, omitting the 4th argument defaults to <code className="font-mono text-amber-300 font-bold">TRUE</code> (approximate match). On unsorted FY labels or branch names, omitting <code className="font-mono">FALSE</code> silently returns wrong columns! Always pass <code className="font-mono text-emerald-300 font-bold">FALSE</code> (or <code className="font-mono">0</code>) for IDs, years, and names.
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: INTERACTIVE HLOOKUP SIMULATOR (EXACT + APPROXIMATE)
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[2] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/70 border border-sky-500/30 space-y-6 shadow-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 text-base font-mono">🔬</span>
                Interactive HLOOKUP Matrix Tracer (Exact &amp; Slab Modes)
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Click any <strong>Fiscal Year Header</strong> (Step 1: Horizontal scan) and select a <strong>Metric Row</strong> (Step 2: Vertical row_index_num drop) to watch Excel trace the intersection live.
              </p>
            </div>
          </div>

          {/* Interactive Exact Match Grid */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
                Live Dataset 1: Horizontal Corporate P&amp;L ($A$3:$G$11) — Exact Match (FALSE)
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Row Index:</span>
                <select
                  value={selectedRowIdx}
                  onChange={(e) => setSelectedRowIdx(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-sky-300 font-mono text-xs"
                >
                  {FY_ROWS.map((r, idx) => (
                    <option key={r[0]} value={idx + 1}>
                      row_index = {idx + 2} ({r[0]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800">
                    <th className="py-2.5 px-3 text-slate-500 w-16">Row #</th>
                    {FY_HEADERS.map((h, colIdx) => {
                      const isColMatch = colIdx === selectedYearIdx;
                      return (
                        <th key={h} className="py-2 px-3">
                          {colIdx === 0 ? (
                            <span className="text-slate-400">{h}</span>
                          ) : (
                            <button
                              onClick={() => setSelectedYearIdx(colIdx)}
                              className={`px-2.5 py-1 rounded-md border transition w-full text-left ${
                                isColMatch
                                  ? "bg-sky-500/25 border-sky-400 text-sky-200 font-bold shadow"
                                  : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                              }`}
                            >
                              {h}
                            </button>
                          )}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {FY_ROWS.map((row, rIdx) => {
                    const tableRowNum = rIdx + 2;
                    const isSelectedRow = rIdx + 1 === selectedRowIdx;
                    return (
                      <tr
                        key={row[0]}
                        onClick={() => setSelectedRowIdx(rIdx + 1)}
                        className={`cursor-pointer transition ${isSelectedRow ? "bg-emerald-950/30" : "hover:bg-slate-900/60"}`}
                      >
                        <td className={`py-2 px-3 font-bold ${isSelectedRow ? "text-amber-300" : "text-slate-500"}`}>
                          {tableRowNum}
                        </td>
                        {row.map((cell, cIdx) => {
                          const isTargetCell = isSelectedRow && cIdx === selectedYearIdx;
                          const isColPath = !isSelectedRow && cIdx === selectedYearIdx && rIdx < selectedRowIdx;
                          return (
                            <td
                              key={cIdx}
                              className={`py-2 px-3 ${
                                isTargetCell
                                  ? "bg-emerald-500/25 text-emerald-200 font-extrabold ring-1 ring-emerald-400 rounded"
                                  : isColPath
                                  ? "bg-sky-950/40 text-sky-200"
                                  : cIdx === 0
                                  ? "text-slate-200 font-semibold"
                                  : "text-slate-400"
                              }`}
                            >
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs sm:text-sm">
              <div>
                <span className="text-slate-400">Formula: </span>
                <span className="text-sky-300 font-bold">
                  =HLOOKUP(&quot;{simYearLabel}&quot;, $A$3:$G$11, {selectedRowIdx + 1}, FALSE)
                </span>
                <div className="text-[11px] text-slate-400 mt-1 font-sans">
                  Target Metric: <strong className="text-slate-200">{simMetricName}</strong> (Row {selectedRowIdx + 1} inside A3:G11)
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-base shrink-0">
                Output: {simResult}
              </div>
            </div>
          </div>

          {/* Interactive Approximate Match Slab Simulator */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">
                Live Dataset 2: Wholesale Discount Slabs ($B$3:$G$5) — Approximate Match (TRUE)
              </div>
              <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
                Units Ordered:
                <input
                  type="number"
                  min={0}
                  max={1000}
                  value={approxUnits}
                  onChange={(e) => setApproxUnits(e.target.value)}
                  className="w-20 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-amber-300 font-bold"
                />
              </label>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-center text-xs font-mono border-collapse">
                <thead className="bg-slate-950 border-b border-slate-800">
                  <tr>
                    <th className="py-2 px-3 text-left text-slate-400">Row 1: Min Units (Ascending!)</th>
                    {SLAB_UNITS.map((u, i) => (
                      <th
                        key={u}
                        className={`py-2 px-3 ${i === approxMatchCol ? "bg-amber-500/25 text-amber-200 font-bold" : "text-slate-300"}`}
                      >
                        {u}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  <tr>
                    <td className="py-2 px-3 text-left text-slate-300 font-semibold">Row 2: Wholesale Discount %</td>
                    {SLAB_DISCOUNTS.map((d, i) => (
                      <td key={d} className={`py-2 px-3 ${i === approxMatchCol ? "bg-emerald-500/25 text-emerald-200 font-bold" : "text-slate-400"}`}>
                        {d}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-left text-slate-300 font-semibold">Row 3: Shipping Tier</td>
                    {SLAB_TIERS.map((t, i) => (
                      <td key={t} className={`py-2 px-3 ${i === approxMatchCol ? "bg-sky-500/20 text-sky-200 font-bold" : "text-slate-400"}`}>
                        {t}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-950 rounded-xl p-3.5 border border-slate-800 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="text-sky-300">=HLOOKUP({approxUnits || 0}, $B$3:$G$5, 2, TRUE)</span>
              <span className="text-emerald-300 font-bold">
                Matched Bracket &ge; {SLAB_UNITS[approxMatchCol]} =&gt; {SLAB_DISCOUNTS[approxMatchCol]} ({SLAB_TIERS[approxMatchCol]})
              </span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: VISUAL SVG DIAGRAM — HOW HLOOKUP SCANS A TABLE
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[3] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 text-base font-mono">📐</span>
            Visual Flow: Horizontal Top-Row Scan + Vertical Row Drop
          </h2>

          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-x-auto">
            <svg viewBox="0 0 800 250" className="w-full max-w-3xl h-auto" xmlns="http://www.w3.org/2000/svg">
              <rect x="25" y="30" width="210" height="175" rx="12" fill="#0c1a2e" stroke="#38bdf8" strokeWidth="2" />
              <text x="130" y="62" textAnchor="middle" fill="#38bdf8" fontWeight="bold" fontSize="14">1. Top-Row Scan (Row 1)</text>
              <text x="130" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11">Key: &quot;FY 2024&quot;</text>
              <text x="130" y="114" textAnchor="middle" fill="#94a3b8" fontSize="11">Scans B3 → G3 Left-to-Right</text>
              <text x="130" y="142" textAnchor="middle" fill="#34d399" fontWeight="bold" fontSize="12">Stops at Col E (FY 2024)</text>
              <text x="130" y="182" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="bold">Must be Row 1 of table_array!</text>

              <path d="M 240 115 L 295 115" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5,4" />
              <polygon points="295,110 307,115 295,120" fill="#38bdf8" />

              <rect x="312" y="30" width="205" height="175" rx="12" fill="#06281e" stroke="#34d399" strokeWidth="2" />
              <text x="414" y="62" textAnchor="middle" fill="#34d399" fontWeight="bold" fontSize="14">2. Row Index Drop</text>
              <text x="414" y="92" textAnchor="middle" fill="#d1fae5" fontSize="11">row_index_num = 6</text>
              <text x="414" y="114" textAnchor="middle" fill="#a7f3d0" fontSize="11">(Or dynamic MATCH(C16, A3:A11, 0))</text>
              <text x="414" y="142" textAnchor="middle" fill="#fde68a" fontWeight="bold" fontSize="12">Row 3 + 5 steps = Row 8</text>
              <text x="414" y="182" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold">Vertical Displacement Inside Col E</text>

              <path d="M 522 115 L 577 115" stroke="#34d399" strokeWidth="3" strokeDasharray="5,4" />
              <polygon points="577,110 589,115 577,120" fill="#34d399" />

              <rect x="594" y="30" width="182" height="175" rx="12" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="2" />
              <text x="685" y="62" textAnchor="middle" fill="#c4b5fd" fontWeight="bold" fontSize="14">3. Return Cell E8</text>
              <text x="685" y="98" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="16">₹ 28,00,000</text>
              <text x="685" y="128" textAnchor="middle" fill="#ddd6fe" fontSize="11">EBITDA Earnings (FY 2024)</text>
              <text x="685" y="182" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="bold">Wrapped cleanly in IFERROR()</text>
            </svg>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: 8 ESSENTIAL HLOOKUP FORMULA EXAMPLES
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[4] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 text-base font-mono">📚</span>
            8 Standard HLOOKUP Examples (Beginner to Enterprise)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                tag: "Example 1 · Exact Match",
                title: "Fetch Specific Fiscal Year Metric",
                formula: '=HLOOKUP("FY 2024", $A$3:$G$11, 6, FALSE)',
                detail: "Matches 'FY 2024' in Row 3 and returns Row 6 (EBITDA Earnings) = ₹28,00,000.",
              },
              {
                tag: "Example 2 · Row-Insert Immunity",
                title: "HLOOKUP + MATCH Dynamic Row Index",
                formula: '=HLOOKUP(B16, $A$3:$G$11, MATCH(C16, $A$3:$A$11, 0), FALSE)',
                detail: "MATCH finds the row number dynamically—never breaks with #REF! when new rows are inserted.",
              },
              {
                tag: "Example 3 · Drag-Down Fill",
                title: "Auto-Incrementing row_index with ROWS()",
                formula: '=HLOOKUP($B$14, $A$3:$G$11, ROWS($A$1:A2), FALSE)',
                detail: "Evaluates to 2, 3, 4... automatically as you drag the formula down a vertical summary column.",
              },
              {
                tag: "Example 4 · Approximate TRUE Mode",
                title: "Horizontal Discount / Commission Bracket",
                formula: '=HLOOKUP(B10, $B$3:$G$6, 2, TRUE)',
                detail: "With sorted threshold headers (0, 10, 25, 50, 100), matches 37 units -> 25 bracket -> 10%.",
              },
              {
                tag: "Example 5 · Multi-Row Return (365)",
                title: "Curly Array Constant {4, 6, 9}",
                formula: '=HLOOKUP("FY 2026", $A$3:$G$11, {4,6,9}, FALSE)',
                detail: "Spills Gross Profit, EBITDA, and PAT simultaneously in Excel 365 (use CSE in legacy Excel).",
              },
              {
                tag: "Example 6 · Wildcard Match",
                title: "Partial Branch Header Lookup",
                formula: '=HLOOKUP("Kolkata*", $A$3:$F$8, 6, FALSE)',
                detail: "Matches 'Kolkata Salt Lake' using asterisk wildcard (works only when range_lookup = FALSE).",
              },
              {
                tag: "Example 7 · Clean Resilience",
                title: "Suppressing #N/A with IFERROR",
                formula: '=IFERROR(HLOOKUP(B17, $A$3:$G$11, 9, FALSE), "Audit Pending")',
                detail: "Replaces #N/A cleanly when querying un-audited fiscal years like FY 2029.",
              },
              {
                tag: "Example 8 · Modern XLOOKUP Upgrade",
                title: "Horizontal XLOOKUP Replacement (Excel 365)",
                formula: '=XLOOKUP("FY 2024", $B$3:$G$3, $B$8:$G$8, "Missing")',
                detail: "Binds return row $B$8:$G$8 directly, supports bottom-up/upward lookups (above header row!), and never needs row counting.",
              },
            ].map((ex) => (
              <div key={ex.title} className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 hover:border-sky-500/40 transition space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">{ex.tag}</div>
                <h3 className="text-sm sm:text-base font-bold text-white">{ex.title}</h3>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {ex.formula}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{ex.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 6: LIVE MULTI-SHEET PRACTICE DATASHEET & DOWNLOAD PORTAL
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[5] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 text-base font-mono">📥</span>
                HLOOKUP Multi-Sheet Practice Datasheet (.xlsx)
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Switch sheets below (<code className="text-sky-300">1_FY_PNL_Exact</code>, <code className="text-sky-300">2_Grade_Discount_Approx</code>, <code className="text-sky-300">3_Branch_Quarterly_Matrix</code>, <code className="text-sky-300">4_Practice_Challenges</code>) or download the workbook for desktop Excel.
              </p>
            </div>
            <button
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-950/40 shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download HLOOKUP Workbook (.xlsx)</span>
            </button>
          </div>

          <ExcelFileLoader
            fileModule={sampleWorkbookUrl}
            sheetName="1_FY_PNL_Exact"
            title="HLOOKUP Horizontal Datasets & Practice Exercises (4 Sheets)"
            rowsPerPage={25}
            showSheetSelector={true}
          />
        </section>

        {/* =========================================================================
            SECTION 7: REAL-WORLD BUSINESS SCENARIOS (CONCRETE HORIZONTAL TABLES)
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[6] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 text-base font-mono">🏢</span>
            Real-World Horizontal Business Scenarios
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "Kolkata Head Office Multi-Year P&L Dashboard",
                desc: "Boardroom summary pulling any selected Fiscal Year's Net Profit After Tax (PAT) from an 8-row horizontal statement.",
                headers: ["Fiscal Year", "HLOOKUP Formula Applied", "Returned PAT"],
                row: ["FY 2025", '=HLOOKUP("FY 2025", $A$3:$G$11, 9, FALSE)', "₹25,74,800"],
              },
              {
                num: "02",
                title: "Barrackpore Academy Score-to-Grade Bracket",
                desc: "Converting raw exam scores into horizontal scholarship/grade slabs sorted left-to-right: 0, 40, 60, 75, 90.",
                headers: ["Score", "Approximate Match Formula", "Grade Bracket"],
                row: ["82", '=HLOOKUP(B9, $B$2:$F$3, 2, TRUE)', "Grade A (75+)"],
              },
              {
                num: "03",
                title: "Shyamnagar Hub Regional Sales KPI Card",
                desc: "Retrieving Target Achievement % dynamically even when quarterly sales rows are reorganized.",
                headers: ["Branch Query", "Wildcard + MATCH Formula", "Achievement"],
                row: ["Shyamnagar*", '=HLOOKUP("Shyamnagar*", $A$3:$F$8, MATCH("Target Achieved %",$A$3:$A$8,0), FALSE)', "98%"],
              },
              {
                num: "04",
                title: "Ichapur Plant Quarterly Utility Tariff Matrix",
                desc: "Checking machine-hour power surcharge rate horizontally across Q1–Q4 tariff columns cleanly.",
                headers: ["Quarter", "IFERROR Protected Lookup", "Tariff / kWh"],
                row: ["Q3", '=IFERROR(HLOOKUP("Q3", $B$3:$E$6, 4, FALSE), 0)', "₹8.40"],
              },
            ].map((sc) => (
              <div key={sc.num} className="rounded-xl p-5 bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center justify-center">
                    {sc.num}
                  </span>
                  <h3 className="text-base font-bold text-white">{sc.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{sc.desc}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 border border-slate-800">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px]">
                      <tr>
                        {sc.headers.map((h) => (
                          <th key={h} className="p-2 border-b border-r border-slate-800">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 border-r border-slate-800 font-mono text-[11px] text-sky-300">{sc.row[0]}</td>
                        <td className="p-2 border-r border-slate-800 font-mono text-[11px] text-amber-300">{sc.row[1]}</td>
                        <td className="p-2 font-mono text-[11px] text-emerald-300 font-bold">{sc.row[2]}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: HANDS-ON PRACTICE DRILLS (ACCORDION)
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[7] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 text-base font-mono">🪜</span>
              Hands-On Practice Drills (Workbook Challenges)
            </h2>
            <span className="text-xs text-slate-400">Matches sheet <code className="text-sky-300">4_Practice_Challenges</code></span>
          </div>

          <div className="space-y-3">
            {PRACTICE_DRILLS.map((drill, idx) => {
              const isOpen = openDrillIdx === idx;
              return (
                <div key={drill.title} className="rounded-xl bg-slate-950/80 border border-slate-800 overflow-hidden">
                  <button
                    onClick={() => setOpenDrillIdx(isOpen ? -1 : idx)}
                    className="w-full p-4 text-left flex flex-wrap items-center justify-between gap-2 hover:bg-slate-900/60 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-xs font-bold">
                        DRILL {idx + 1}
                      </span>
                      <span className="font-bold text-sm text-white">{drill.title}</span>
                    </div>
                    <span className="text-xs text-emerald-300 font-mono">
                      {isOpen ? "Hide Solution ▲" : "Reveal Formula ▼"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-2 border-t border-slate-800/70 space-y-2.5 text-xs sm:text-sm">
                      <p className="text-slate-300">{drill.scenario}</p>
                      <div className="text-xs font-mono text-amber-300">Setup: {drill.grid}</div>
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300">
                        {drill.formula}
                      </div>
                      <p className="text-xs text-slate-400">{drill.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            SECTION 9: HLOOKUP TROUBLESHOOTING MATRIX
        ========================================================================= */}
        <section
          ref={(el) => (sectionsRef.current[8] = el)}
          className="reveal-section rounded-2xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800 space-y-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 text-base font-mono">⚠️</span>
            Common HLOOKUP Errors &amp; Troubleshooting Matrix
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Error / Symptom</th>
                  <th className="py-3 px-4">HLOOKUP Root Cause</th>
                  <th className="py-3 px-4">Verified Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                <tr className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 text-rose-300 font-mono font-bold">#N/A</td>
                  <td className="py-3 px-4">Lookup key absent in Row 1 of <code className="font-mono">table_array</code>, trailing spaces, or text-vs-number mismatch (<code className="font-mono">&quot;2024&quot;</code> vs <code className="font-mono">2024</code>).</td>
                  <td className="py-3 px-4 text-emerald-400">Trim header text, align data types, and wrap with <code className="font-mono">=IFERROR(HLOOKUP(...), &quot;Not Found&quot;)</code>.</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 text-rose-300 font-mono font-bold">#REF!</td>
                  <td className="py-3 px-4"><code className="font-mono">row_index_num</code> exceeds the height (number of rows) of <code className="font-mono">table_array</code>.</td>
                  <td className="py-3 px-4 text-emerald-400">Ensure <code className="font-mono">table_array</code> includes all return rows or compute row index via <code className="font-mono">MATCH()</code>.</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 text-rose-300 font-mono font-bold">#VALUE!</td>
                  <td className="py-3 px-4"><code className="font-mono">row_index_num &lt; 1</code> (e.g., 0 or negative) or lookup string exceeds 255 characters.</td>
                  <td className="py-3 px-4 text-emerald-400">Row 1 is minimum valid index (<code className="font-mono">&ge; 1</code>); shorten keys or switch to <code className="font-mono">INDEX-MATCH</code>.</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 text-amber-300 font-mono font-bold">Wrong Column Returned</td>
                  <td className="py-3 px-4">Omitted 4th argument (<code className="font-mono">FALSE</code>), triggering default <code className="font-mono">TRUE</code> binary search on unsorted horizontal headers!</td>
                  <td className="py-3 px-4 text-emerald-400">Always specify <code className="font-mono">FALSE</code> (or <code className="font-mono">0</code>) unless doing sorted slab tiers.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* =========================================================================
            SECTION 10: COMPREHENSIVE HLOOKUP FAQ (20 QUESTIONS)
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[9] = el)} className="reveal-section">
          <FAQTemplate
            title="HLOOKUP Horizontal Datasets & Row Index Navigation — Mastery Q&A (20 Questions)"
            questions={questions}
          />
        </div>

        {/* =========================================================================
            SECTION 11: TEACHER'S NOTE & EXAM WISDOM
        ========================================================================= */}
        <div ref={(el) => (sectionsRef.current[10] = el)} className="reveal-section">
          <Teacher
            note="HLOOKUP is the exact horizontal mirror of VLOOKUP: it ALWAYS scans Row 1 left-to-right and looks DOWNWARD by row_index_num. Always anchor table_array with F4 ($A$3:$G$11), NEVER omit FALSE on unsorted headers, pair row_index_num with MATCH() so inserting rows cannot break your model, and remember XLOOKUP when working in Excel 365 if you ever need to look UPWARD above the key row!"
          />
        </div>
      </div>
    </div>
  );
}
