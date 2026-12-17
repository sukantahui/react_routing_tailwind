import React, { useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap, BookOpen, Calculator, Table2, Sparkles, ArrowRight,
  Search, CheckCircle2, Lightbulb, Copy, Check, Users, Play
} from "lucide-react";

const ExcelFunctionsMasterReference = lazy(() => import("./ExcelFunctionsMasterReference"));

const QUICK_PATH_FILTERS = [
  { label: "HLOOKUP", search: "HLOOKUP", hint: "Horizontal Matrix & Row Index" },
  { label: "VLOOKUP", search: "VLOOKUP", hint: "Exact & Slab Vertical Lookup" },
  { label: "IF / IFS Logic", search: "IF", hint: "Decision Branching & Grading" },
  { label: "INDEX-MATCH", search: "INDEX", hint: "Two-Way Resilient Lookups" },
  { label: "XLOOKUP", search: "XLOOKUP", hint: "Modern Excel 365 Lookup" },
  { label: "Pivot Tables", search: "Pivot", hint: "Instant Summary Aggregation" },
  { label: "SUMIFS / COUNTIFS", search: "Statistical", hint: "Conditional Totals & Audits" },
  { label: "Power Query", search: "Power Query", hint: "Automated ETL Data Cleaning" },
];

// Interactive Teaching Labs with Real Data & Step-by-Step Logic
export default function ExcelTeachingWorkbench({ roadmapFolder = "excel", onApplySearch }) {
  const [roleMode, setRoleMode] = useState("teacher"); // "teacher" | "student"
  const [activeLab, setActiveLab] = useState("if_logic");
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [copiedFormula, setCopiedFormula] = useState(false);

  // Interactive cell states across demos
  const [studentScore, setStudentScore] = useState(78);
  const [hlookupColIdx, setHlookupColIdx] = useState(4); // FY 2024
  const [hlookupRowIdx, setHlookupRowIdx] = useState(4); // EBITDA row
  const [sumifsBranch, setSumifsBranch] = useState("Barrackpore");
  const [sumifsMinAmt, setSumifsMinAmt] = useState(15000);
  const [vlookupEmpId, setVlookupEmpId] = useState("EMP-102");
  const [xlookupMissing, setXlookupMissing] = useState("EMP-999");

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedFormula(true);
    setTimeout(() => setCopiedFormula(false), 1500);
  };

  // Lab 1: IF / IFS Logic evaluation
  const scNum = Number(studentScore) || 0;
  const gradeResult =
    scNum >= 90 ? "A+ (Merit)" : scNum >= 75 ? "A (Distinction)" : scNum >= 60 ? "B (First Div)" : scNum >= 40 ? "Pass" : "Needs Retest";

  // Lab 2: HLOOKUP Horizontal P&L
  const fyCols = ["FY 2021", "FY 2022", "FY 2023", "FY 2024", "FY 2025", "FY 2026"];
  const fyRows = [
    ["Gross Sales", "₹45L", "₹52L", "₹61L", "₹74L", "₹89L", "₹105L"],
    ["COGS", "₹21L", "₹24L", "₹28L", "₹33L", "₹39L", "₹46L"],
    ["OPEX", "₹8L", "₹9.5L", "₹11L", "₹13L", "₹15.5L", "₹18L"],
    ["EBITDA", "₹16L", "₹18.5L", "₹22L", "₹28L", "₹34.5L", "₹41L"],
    ["Net PAT", "₹11.5L", "₹13.4L", "₹16L", "₹20.7L", "₹25.7L", "₹30.8L"],
  ];

  // Lab 3: SUMIFS dataset
  const salesRows = [
    { id: "INV-01", branch: "Barrackpore", product: "Tally Prime", amt: 18000 },
    { id: "INV-02", branch: "Kolkata", product: "Excel Pro", amt: 12000 },
    { id: "INV-03", branch: "Barrackpore", product: "Python Batch", amt: 24000 },
    { id: "INV-04", branch: "Shyamnagar", product: "Excel Pro", amt: 16500 },
    { id: "INV-05", branch: "Barrackpore", product: "DSA Batch", amt: 9500 },
  ];
  const matchedSales = salesRows.filter(
    (r) => (sumifsBranch === "All" || r.branch === sumifsBranch) && r.amt >= Number(sumifsMinAmt || 0)
  );
  const sumifsTotal = matchedSales.reduce((acc, r) => acc + r.amt, 0);

  // Lab 4: VLOOKUP Vertical employee table
  const empTable = [
    { id: "EMP-101", name: "Ananya Sen", dept: "Analytics", pay: "₹62,000" },
    { id: "EMP-102", name: "Rohan Das", dept: "Accounts", pay: "₹54,000" },
    { id: "EMP-103", name: "Kabir Basu", dept: "BI & DAX", pay: "₹78,000" },
  ];
  const vMatch = empTable.find((e) => e.id === vlookupEmpId);

  // Lab 5: XLOOKUP left & missing demo
  const xMatch = empTable.find((e) => e.id === xlookupMissing);

  const labsMeta = {
    if_logic: {
      title: "1. IF / Nested Decision Logic",
      formula: `=IF(B2>=75, "Distinction", IF(B2>=60, "First Div", IF(B2>=40, "Pass", "Retest")))`,
      teacherTip: "Show students that Excel stops at the FIRST TRUE branch from left to right—ordering thresholds highest-to-lowest prevents B2=92 from hitting >=40 first!",
      topicPath: `/${roadmapFolder}/module/002_003_conditional-logic-with-if-and-related-functions`,
      linkLabel: "Open IF Logic Module",
    },
    hlookup_lab: {
      title: "2. HLOOKUP Horizontal Logic",
      formula: `=HLOOKUP("${fyCols[hlookupColIdx - 1]}", $A$3:$G$8, ${hlookupRowIdx + 1}, FALSE)`,
      teacherTip: "Point out row 1 vs table row_index_num: Row 1 is always the header row itself; EBITDA sits at row_index_num = 5 inside $A$3:$G$8. Compare static 5 vs MATCH().",
      topicPath: `/${roadmapFolder}/topic/002_005_lookup-functions-vlookup-hlookup-index-match-and-xlookup/6`,
      linkLabel: "Open HLOOKUP Lesson & Datasheet",
    },
    vlookup_lab: {
      title: "3. VLOOKUP Exact Match Logic",
      formula: `=VLOOKUP("${vlookupEmpId}", $A$2:$D$4, 4, FALSE)`,
      teacherTip: "Explain why Column A MUST contain Employee ID (cannot look left!) and why omitting FALSE silently triggers approximate match TRUE.",
      topicPath: `/${roadmapFolder}/topic/002_005_lookup-functions-vlookup-hlookup-index-match-and-xlookup/2`,
      linkLabel: "Open VLOOKUP Topic",
    },
    sumifs_lab: {
      title: "4. SUMIFS Multi-Condition Logic",
      formula: `=SUMIFS(D2:D6, B2:B6, "${sumifsBranch === "All" ? "*" : sumifsBranch}", D2:D6, ">=${sumifsMinAmt}")`,
      teacherTip: "Demonstrate AND logic visually: a row is summed ONLY when BOTH criteria evaluate to TRUE simultaneously.",
      topicPath: `/${roadmapFolder}/module/002_004_statistical-functions-for-data-analysis`,
      linkLabel: "Open Statistical Analysis Module",
    },
    xlookup_lab: {
      title: "5. XLOOKUP Clean Recovery Logic",
      formula: `=XLOOKUP("${xlookupMissing}", $A$2:$A$4, $C$2:$C$4, "ID Not Found")`,
      teacherTip: "Show how separating lookup_array ($A$2:$A$4) from return_array ($C$2:$C$4) removes column counting bugs and replaces IFERROR + VLOOKUP cleanly.",
      topicPath: `/${roadmapFolder}/topic/002_005_lookup-functions-vlookup-hlookup-index-match-and-xlookup/16`,
      linkLabel: "Open XLOOKUP Topic",
    },
  };

  const activeMeta = labsMeta[activeLab];

  return (
    <section className="mb-8 rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-slate-900/90 via-slate-900/75 to-slate-950/90 p-5 sm:p-6 shadow-xl space-y-5">
      {/* Top Bar: Title + Role Toggle + Master Catalog Button */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Live Data &amp; Logic Workbench
            </span>
            <span className="text-xs text-slate-400">
              Built for classroom demonstrations &amp; student self-practice
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Table2 size={20} className="text-emerald-400" />
            Teach &amp; Practice Excel with Live Data &amp; Step-by-Step Logic
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Student / Teacher Mode Toggle */}
          <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <button
              onClick={() => setRoleMode("teacher")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition ${
                roleMode === "teacher" ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "text-slate-400 hover:text-white"
              }`}
            >
              <Users size={13} /> Teacher Mode
            </button>
            <button
              onClick={() => setRoleMode("student")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition ${
                roleMode === "student" ? "bg-sky-500/20 text-sky-300 border border-sky-500/40" : "text-slate-400 hover:text-white"
              }`}
            >
              <GraduationCap size={13} /> Student Mode
            </button>
          </div>

          <button
            onClick={() => setShowCatalogModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/40 transition"
          >
            <BookOpen size={14} /> 100+ Excel Functions Reference
          </button>
        </div>
      </div>

      {/* Quick Jump Pills (Instant Roadmap Search Filter) */}
      <div className="space-y-2">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-1.5">
          <Search size={12} className="text-sky-400" />
          One-Click Curriculum Jump (Filter Roadmap Topics Instantly)
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_PATH_FILTERS.map((q) => (
            <button
              key={q.label}
              onClick={() => onApplySearch && onApplySearch(q.search)}
              title={q.hint}
              className="px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 text-xs text-slate-200 transition flex items-center gap-1.5"
            >
              <span className="font-semibold text-sky-300">{q.label}</span>
              <span className="hidden sm:inline text-[10px] text-slate-500">· {q.hint}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Formula Lab Selector */}
      <div className="flex flex-wrap gap-2 pt-1">
        {Object.entries(labsMeta).map(([key, info]) => (
          <button
            key={key}
            onClick={() => setActiveLab(key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
              activeLab === key
                ? "bg-sky-500/20 border-sky-400 text-sky-200 shadow-sm"
                : "bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Play size={11} className={activeLab === key ? "text-sky-300" : "text-slate-500"} />
            {info.title}
          </button>
        ))}
      </div>

      {/* Live Interactive Sandbox Grid + Formula Logic Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Live Interactive Data Table */}
        <div className="lg:col-span-7 bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-3">
          {activeLab === "if_logic" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300 font-bold">Live Cell B2 (Exam Score):</span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={studentScore}
                    onChange={(e) => setStudentScore(e.target.value)}
                    className="accent-sky-400"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={studentScore}
                    onChange={(e) => setStudentScore(e.target.value)}
                    className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-amber-300 font-bold"
                  />
                </div>
              </div>
              <table className="w-full text-left text-xs font-mono border border-slate-800 rounded-lg overflow-hidden">
                <thead className="bg-slate-900 text-slate-400">
                  <tr><th className="p-2">Rule Tier</th><th className="p-2">Condition Check</th><th className="p-2">Evaluated?</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {[
                    ["A+ (Merit)", "B2 >= 90", scNum >= 90],
                    ["A (Distinction)", "B2 >= 75", scNum >= 75 && scNum < 90],
                    ["B (First Div)", "B2 >= 60", scNum >= 60 && scNum < 75],
                    ["Pass", "B2 >= 40", scNum >= 40 && scNum < 60],
                    ["Retest", "Else (< 40)", scNum < 40],
                  ].map(([lbl, cond, active]) => (
                    <tr key={lbl} className={active ? "bg-emerald-950/40 text-emerald-200 font-bold" : "text-slate-500"}>
                      <td className="p-2">{lbl}</td>
                      <td className="p-2">{cond}</td>
                      <td className="p-2">{active ? "TRUE (MATCHED)" : "Skipped"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-xs font-mono text-emerald-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                Cell C2 Output =&gt; <span className="font-bold">{gradeResult}</span>
              </div>
            </>
          )}

          {activeLab === "hlookup_lab" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300 font-bold">Click Header Col &amp; Metric Row ($A$3:$G$8):</span>
                <select
                  value={hlookupRowIdx}
                  onChange={(e) => setHlookupRowIdx(Number(e.target.value))}
                  className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-amber-300"
                >
                  {fyRows.map((r, i) => (
                    <option key={r[0]} value={i + 1}>row_index = {i + 2} ({r[0]})</option>
                  ))}
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] font-mono border border-slate-800">
                  <thead className="bg-slate-900">
                    <tr>
                      <th className="p-1.5 text-slate-400">Row</th>
                      <th className="p-1.5 text-slate-400">Metric</th>
                      {fyCols.map((fy, i) => (
                        <th key={fy} className="p-1.5">
                          <button
                            onClick={() => setHlookupColIdx(i + 1)}
                            className={`px-2 py-0.5 rounded border ${hlookupColIdx === i + 1 ? "bg-sky-500/25 border-sky-400 text-sky-200 font-bold" : "border-slate-700 text-slate-400"}`}
                          >
                            {fy}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {fyRows.map((r, rIdx) => (
                      <tr key={r[0]} className={rIdx + 1 === hlookupRowIdx ? "bg-emerald-950/30" : ""}>
                        <td className="p-1.5 text-amber-300">{rIdx + 2}</td>
                        {r.map((cell, cIdx) => {
                          const hit = rIdx + 1 === hlookupRowIdx && cIdx === hlookupColIdx;
                          return (
                            <td key={cIdx} className={`p-1.5 ${hit ? "bg-emerald-500/25 text-emerald-200 font-bold" : cIdx === 0 ? "text-slate-200" : "text-slate-400"}`}>
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-xs font-mono text-emerald-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                Extracted Result =&gt; <span className="font-bold">{fyRows[hlookupRowIdx - 1][hlookupColIdx]}</span>
              </div>
            </>
          )}

          {activeLab === "vlookup_lab" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300 font-bold">Select Lookup Employee ID:</span>
                <div className="flex gap-1.5">
                  {empTable.map((e) => (
                    <button key={e.id} onClick={() => setVlookupEmpId(e.id)} className={`px-2.5 py-1 rounded text-xs font-mono border ${vlookupEmpId === e.id ? "bg-sky-500/25 border-sky-400 text-sky-200" : "border-slate-700 text-slate-400"}`}>
                      {e.id}
                    </button>
                  ))}
                </div>
              </div>
              <table className="w-full text-left text-xs font-mono border border-slate-800">
                <thead className="bg-slate-900 text-slate-400">
                  <tr><th className="p-2">Col 1: ID</th><th className="p-2">Col 2: Name</th><th className="p-2">Col 3: Dept</th><th className="p-2">Col 4: Pay</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {empTable.map((e) => (
                    <tr key={e.id} className={e.id === vlookupEmpId ? "bg-emerald-950/35 text-emerald-200 font-bold" : "text-slate-400"}>
                      <td className="p-2 text-sky-300">{e.id}</td>
                      <td className="p-2">{e.name}</td>
                      <td className="p-2">{e.dept}</td>
                      <td className="p-2 text-amber-300">{e.pay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-xs font-mono text-emerald-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                Col 4 Returned =&gt; <span className="font-bold">{vMatch?.pay}</span> ({vMatch?.name})
              </div>
            </>
          )}

          {activeLab === "sumifs_lab" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <label className="text-slate-300">
                  Branch:
                  <select value={sumifsBranch} onChange={(e) => setSumifsBranch(e.target.value)} className="ml-2 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-sky-300">
                    <option value="All">All (*)</option>
                    <option value="Barrackpore">Barrackpore</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Shyamnagar">Shyamnagar</option>
                  </select>
                </label>
                <label className="text-slate-300">
                  Min Fee &ge;:
                  <input type="number" step={1000} value={sumifsMinAmt} onChange={(e) => setSumifsMinAmt(e.target.value)} className="ml-2 w-20 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300" />
                </label>
              </div>
              <table className="w-full text-left text-xs font-mono border border-slate-800">
                <thead className="bg-slate-900 text-slate-400">
                  <tr><th className="p-2">ID</th><th className="p-2">Branch</th><th className="p-2">Course</th><th className="p-2">Fee</th><th className="p-2">Included?</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {salesRows.map((r) => {
                    const ok = (sumifsBranch === "All" || r.branch === sumifsBranch) && r.amt >= Number(sumifsMinAmt || 0);
                    return (
                      <tr key={r.id} className={ok ? "bg-emerald-950/35 text-emerald-200 font-bold" : "text-slate-500"}>
                        <td className="p-2">{r.id}</td><td className="p-2">{r.branch}</td><td className="p-2">{r.product}</td><td className="p-2">₹{r.amt.toLocaleString("en-IN")}</td><td className="p-2">{ok ? "YES" : "No"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="text-xs font-mono text-emerald-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                SUMIFS Filtered Total ({matchedSales.length} rows) =&gt; <span className="font-bold">₹{sumifsTotal.toLocaleString("en-IN")}</span>
              </div>
            </>
          )}

          {activeLab === "xlookup_lab" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300 font-bold">Test Valid vs Missing Key Fallback:</span>
                <div className="flex gap-1.5">
                  {["EMP-101", "EMP-103", "EMP-999"].map((id) => (
                    <button key={id} onClick={() => setXlookupMissing(id)} className={`px-2.5 py-1 rounded text-xs font-mono border ${xlookupMissing === id ? "bg-sky-500/25 border-sky-400 text-sky-200" : "border-slate-700 text-slate-400"}`}>
                      {id}
                    </button>
                  ))}
                </div>
              </div>
              <table className="w-full text-left text-xs font-mono border border-slate-800">
                <thead className="bg-slate-900 text-slate-400">
                  <tr><th className="p-2">ID Array (A2:A4)</th><th className="p-2">Dept Array (C2:C4)</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {empTable.map((e) => (
                    <tr key={e.id} className={e.id === xlookupMissing ? "bg-emerald-950/35 text-emerald-200 font-bold" : "text-slate-400"}>
                      <td className="p-2">{e.id}</td><td className="p-2">{e.dept}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={`text-xs font-mono bg-slate-900 p-2.5 rounded-lg border border-slate-800 font-bold ${xMatch ? "text-emerald-300" : "text-amber-300"}`}>
                Result =&gt; {xMatch ? xMatch.dept : '"ID Not Found" (Graceful 4th arg!)'}
              </div>
            </>
          )}
        </div>

        {/* Right 5 Cols: Formula Copy Box + Classroom Logic Explainer */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950/75 border border-slate-800 rounded-2xl p-4 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <Calculator size={14} /> Active Formula Logic
              </span>
              <button
                onClick={() => copyText(activeMeta.formula)}
                className="text-xs text-slate-400 hover:text-emerald-300 flex items-center gap-1"
              >
                {copiedFormula ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copiedFormula ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
              {activeMeta.formula}
            </div>

            {roleMode === "teacher" ? (
              <div className="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Lightbulb size={14} /> Teacher&apos;s Board Explanation Tip
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{activeMeta.teacherTip}</p>
                <div className="pt-2 border-t border-amber-500/20 text-[11px] text-slate-400 space-y-1">
                  <div>1. Show sample table structure first (columns vs rows).</div>
                  <div>2. Change cell values above live to prove logic branches.</div>
                  <div>3. Highlight common error traps (#N/A, #REF!, omitted FALSE).</div>
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-sky-950/25 border border-sky-500/30 space-y-2">
                <div className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> Student Practice Study Guide
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{activeMeta.teacherTip}</p>
                <div className="pt-2 border-t border-sky-500/20 text-[11px] text-slate-400">
                  Tip: Open the full lesson below to download the real <code className="text-sky-300 font-mono">.xlsx</code> workbook and test your skills on the practice sheet.
                </div>
              </div>
            )}
          </div>

          <Link
            to={activeMeta.topicPath}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition shadow-lg shadow-sky-950/40"
          >
            <span>{activeMeta.linkLabel}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Modal: 100+ Excel Functions Catalog */}
      {showCatalogModal && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center text-white text-sm">Loading Excel Functions Reference...</div>}>
          <ExcelFunctionsMasterReference isModal={true} onClose={() => setShowCatalogModal(false)} />
        </Suspense>
      )}
    </section>
  );
}
