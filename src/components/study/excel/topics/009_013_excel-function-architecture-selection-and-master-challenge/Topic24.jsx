import React, { useState, useEffect } from "react";
import {
  Download, CheckCircle2, RotateCcw, Award, FileSpreadsheet, Layers, ShieldCheck, Printer
} from "lucide-react";
import ExcelFileLoader from "../../../../../common/ExcelFileLoader";
import sampleWorkbookUrl from "./excel_files/009_013_function_architecture_capstone.xlsx?url";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";

const CAPSTONE_RUBRIC = [
  { id: "cap1", label: "Correctness & Parity", desc: "All 4 Enterprise KPI outputs (Kolkata Net Revenue ₹5,88,000; Top Order ORD-5002; Sorted Unique Branches; Guarded Margin) match verified values." },
  { id: "cap2", label: "Zero Volatile Formulas", desc: "No OFFSET(), INDIRECT(), or redundant TODAY() chains inside dashboard summary formulas (verified on 3_Performance_Volatility)." },
  { id: "cap3", label: "Clean Engine Boundaries", desc: "Raw multi-file ETL delegated to Power Query, million-row models to DAX, cloud schedules to Office Scripts, stats to =PY()." },
  { id: "cap4", label: "Readability & LET Variables", desc: "Repeated sub-expressions bound once via LET(), formatted with Alt+Enter, referencing structured Excel Tables." },
  { id: "cap5", label: "Targeted Error Containment", desc: "Missing lookup keys use XLOOKUP fallback or IFNA() instead of blanket IFERROR(..., 0) masking structural #REF! errors." },
  { id: "cap6", label: "Audit & Compatibility Sign-Off", desc: "Validated with Ctrl+`, Go To Special -> Constants, F9 + Esc inspection, and target Excel version check." }
];

const ARCHITECTURE_CHARTER = `CODER & ACCOTAX — ENTERPRISE EXCEL FUNCTION ARCHITECTURE CAPSTONE CHARTER
Module 009_013 | Final Function Engineering Standards
============================================================================

1. SOLUTION ENGINE DECISION MATRIX:
   - Interactive Cross-Tabs (< 300k rows)  -> Pivot Table + Slicers (or GROUPBY in 365)
   - Multi-File Cleaning / Unpivot ETL      -> Power Query (M Code) BEFORE worksheet grid
   - Relational Models (> 300k rows, YoY)   -> Power Pivot (VertiPaq) + DAX Measures
   - Headless SharePoint/OneDrive Schedules -> Office Scripts (TypeScript) + Power Automate
   - Desktop File/PDF/COM Orchestration     -> Thin VBA Macros (NO cell-by-cell math UDFs)
   - Statistical ML / Regex / Pandas        -> Coarse-grained =PY() blocks over full Tables

2. FORMULA ENGINEERING GOLDEN RULES:
   - NEVER embed OFFSET() or INDIRECT() in production dashboards (use INDEX:INDEX or CHOOSE).
   - NEVER place full-column ranges (A:A) inside array multiplication or SUMPRODUCT.
   - ALWAYS share one XMATCH() helper column when retrieving 3+ attributes from the same lookup key.
   - ALWAYS bind repeated expressions once inside LET() with descriptive names and Alt+Enter formatting.
   - ALWAYS use targeted IFNA() / XLOOKUP fallback rather than blanket IFERROR() on financial math.
   - ALWAYS press Esc (never Enter!) after pressing F9 to inspect sub-expressions.

3. CAPSTONE DELIVERABLES (Sheet 4_Enterprise_Capstone_Data):
   - KPI 1: =SUMIFS(I3:I10, B3:B10, "Kolkata HQ")                     -> 588000
   - KPI 2: =XLOOKUP(MAX(I3:I10), I3:I10, A3:A10)                      -> ORD-5002
   - KPI 3: =SORT(UNIQUE(B3:B10))                                      -> Spilled Branch Directory
   - KPI 4: =LET(g,SUM(H3:H10), n,SUM(I3:I10), ROUND(n/g,4))           -> 0.8659
`;

export default function Topic24() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("excel_009_013_capstone_rubric");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("excel_009_013_capstone_rubric", JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }));
  const doneCount = CAPSTONE_RUBRIC.filter((r) => checked[r.id]).length;
  const pct = Math.round((doneCount / CAPSTONE_RUBRIC.length) * 100);

  const handleDownloadWorkbook = () => {
    if (!sampleWorkbookUrl) return;
    const link = document.createElement("a");
    link.href = sampleWorkbookUrl;
    link.download = "009_013_function_architecture_capstone.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCharter = () => {
    const blob = new Blob([ARCHITECTURE_CHARTER], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Enterprise_Excel_Architecture_Charter.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <header className="bg-gradient-to-r from-slate-900 via-emerald-950/45 to-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 009_013 · Topic 24
            </span>
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full">
              Final Function Engineering Capstone
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Final Function Engineering Capstone
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Download the multi-domain enterprise workbook, solve all four capstone engineering deliverables using optimal non-volatile Excel 365 architecture, and audit your workbook against the 6-pillar corporate sign-off rubric.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 print:hidden">
            <button
              onClick={handleDownloadWorkbook}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25"
            >
              <Download size={17} /> Download Capstone Workbook (.xlsx)
            </button>
            <button
              onClick={handleDownloadCharter}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/25"
            >
              <FileSpreadsheet size={17} /> Download Governance Charter (.txt)
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-bold border border-slate-700"
            >
              <Printer size={17} /> Print Capstone Spec
            </button>
          </div>
        </header>

        {/* CAPSTONE ARCHITECTURE DELIVERABLES */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers size={19} className="text-sky-400" />
            Capstone Enterprise Deliverables (Sheet: 4_Enterprise_Capstone_Data)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              {
                kpi: "Deliverable 1 · Regional Conditional Total",
                task: "Compute total Net Revenue (INR) for branch 'Kolkata HQ' across Q1–Q4 cleanly without volatile ranges.",
                solution: '=SUMIFS(I3:I10, B3:B10, "Kolkata HQ")',
                expected: "₹5,88,000"
              },
              {
                kpi: "Deliverable 2 · Highest Revenue Order Left-Lookup",
                task: "Return the OrderID (Col A) achieving the highest Net Revenue (Col I) without column index fragility.",
                solution: "=XLOOKUP(MAX(I3:I10), I3:I10, A3:A10)",
                expected: "ORD-5002"
              },
              {
                kpi: "Deliverable 3 · Live Dynamic Branch Directory",
                task: "Spill an alphabetically sorted unique list of all regional branches from a single cell.",
                solution: "=SORT(UNIQUE(B3:B10))",
                expected: "4 spilled rows"
              },
              {
                kpi: "Deliverable 4 · Single-Pass LET Realization Ratio",
                task: "Bind total Gross Sales and total Net Revenue once in LET() and return overall Net/Gross realization ratio rounded to 4 decimals.",
                solution: "=LET(g,SUM(H3:H10), n,SUM(I3:I10), IF(g=0,0,ROUND(n/g,4)))",
                expected: "0.8659"
              }
            ].map((d) => (
              <div key={d.kpi} className="bg-slate-950/75 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-sky-300 text-xs uppercase tracking-wider">{d.kpi}</div>
                <p className="text-slate-300 leading-relaxed">{d.task}</p>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-emerald-300">
                  {d.solution}
                </div>
                <div className="text-[11px] font-mono text-amber-300">Expected Audit Output: {d.expected}</div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE CAPSTONE WORKBOOK */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-white">Live Capstone Enterprise Dataset &amp; Reference Workbook</h2>
            <p className="text-xs text-slate-400">Inspect Sheet 4 (4_Enterprise_Capstone_Data) or review Architecture, Refactoring &amp; Volatility tabs.</p>
          </div>
          <ExcelFileLoader
            fileModule={sampleWorkbookUrl}
            sheetName="4_Enterprise_Capstone_Data"
            title="Capstone Multi-Domain Workbook (4 Sheets)"
            rowsPerPage={20}
            showSheetSelector={true}
          />
        </section>

        {/* GRADING & SIGN-OFF RUBRIC */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck size={20} className="text-emerald-400" />
                Enterprise Architecture Sign-Off Rubric ({doneCount}/{CAPSTONE_RUBRIC.length} Verified)
              </h2>
              <p className="text-xs text-slate-400">Checklist progress saves locally in your browser.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold font-mono">
                {pct}% Complete
              </span>
              <button
                onClick={() => setChecked({})}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CAPSTONE_RUBRIC.map((item) => {
              const isDone = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition ${
                    isDone
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-100"
                      : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <CheckCircle2
                    size={18}
                    className={`mt-0.5 shrink-0 ${isDone ? "text-emerald-400" : "text-slate-600"}`}
                  />
                  <div>
                    <div className="text-xs font-bold text-white">{item.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <Teacher
          note="Congratulations on completing Segment 10 and the Final Function Engineering Capstone! True Excel mastery means delivering fast, transparent, zero-volatility workbooks backed by repeatable Power Query ETL, DAX modeling, and clean LET/XLOOKUP/LAMBDA engineering."
        />

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6">
          <PlainTextPrint
            content={ARCHITECTURE_CHARTER}
            title="Enterprise_Excel_Function_Architecture_Charter"
            buttonText="Print Corporate Architecture Charter"
          />
        </div>
      </div>
    </div>
  );
}
