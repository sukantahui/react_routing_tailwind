import React, { useState } from "react";
import {
  Award, CheckCircle2, XCircle, RotateCcw, Trophy, Zap, Compass, Layers
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";

const ARCHITECTURE_CHALLENGES = [
  {
    id: 1,
    scenario: "Daily report merges 18 regional monthly CSV files, removes spaces, unpivots Jan–Dec columns, and outputs clean totals.",
    options: ["Nested VLOOKUP + LEFT/MID formulas", "Power Query (M) ETL + SUMIFS", "Volatile INDIRECT + OFFSET", "Desktop VBA UserForm"],
    correct: 1,
    why: "Multi-file CSV combine + unpivoting is pure ETL—Power Query handles schema merges cleanly before grid formulas evaluate totals."
  },
  {
    id: 2,
    scenario: "Dynamic financial model currently freezes 12 seconds per keystroke due to =SUM(OFFSET($B$2,0,0,COUNTA($B:$B)-1,1)) copied 40 times.",
    options: ["Set Calculation Mode to Manual", "Replace OFFSET with non-volatile INDEX:INDEX or Excel Table", "Wrap OFFSET inside IFERROR", "Switch file extension to .xlsm"],
    correct: 1,
    why: "Eliminating OFFSET volatility via `=SUM(INDEX($B:$B,2):INDEX($B:$B,COUNTA($B:$B))) or SUM(tbl[Sales])` stops idle recalculation cascades."
  },
  {
    id: 3,
    scenario: "Scheduled 7:00 AM Monday SharePoint workbook job needs to reformat incoming web form rows and post Teams alerts automatically while PC is off.",
    options: ["VBA Workbook_Open macro (.xlsm)", "Office Scripts (TypeScript) + Power Automate", "RANDARRAY + TODAY()", "Nested IF formula"],
    correct: 1,
    why: "VBA does not execute headless in SharePoint/Excel Online—Office Scripts + Power Automate run unattended in the cloud."
  }
];

const MASTER_EXAM = [
  {
    id: 1,
    domain: "Volatility Audit",
    q: "Which pair contains ONLY volatile functions that force downstream dependents to recalculate on any workbook edit?",
    options: ["XLOOKUP & FILTER", "OFFSET & INDIRECT", "INDEX & XMATCH", "SUMIFS & AGGREGATE"],
    correct: 1,
    exp: "OFFSET and INDIRECT are volatile; XLOOKUP, INDEX, MATCH, SUMIFS, FILTER, and AGGREGATE are non-volatile."
  },
  {
    id: 2,
    domain: "Performance Cost",
    q: "Why does =SUMPRODUCT((A:A=\"East\")*(B:B)) degrade performance compared to =SUMIFS(B:B, A:A, \"East\")?",
    options: [
      "SUMIFS uses VBA internally",
      "Explicit array multiplication forces full 1,048,576-row memory iteration",
      "SUMPRODUCT is volatile",
      "SUMIFS uses floating-point rounding"
    ],
    correct: 1,
    exp: "SUMIFS auto-clamps to the active used range, whereas (A:A=\"East\") constructs million-element arrays per cell."
  },
  {
    id: 3,
    domain: "Error Containment",
    q: "Why is blanket =IFERROR(VLOOKUP(A2, Ref!A:D, 4, FALSE), 0) considered risky in audit-critical financial models?",
    options: [
      "IFERROR is slower than ISERROR",
      "It silently masks #REF! column deletions and #NAME? typos as 0 alongside missing keys",
      "VLOOKUP ignores FALSE inside IFERROR",
      "IFERROR causes #SPILL!"
    ],
    correct: 1,
    exp: "Prefer IFNA() or XLOOKUP(..., \"Not Found\") so missing keys recover cleanly while structural #REF! / #NAME? bugs still surface."
  },
  {
    id: 4,
    domain: "Dynamic Arrays",
    q: "What causes #SPILL! when entering =UNIQUE(tblData[Branch]) INSIDE column F of tblData?",
    options: [
      "UNIQUE does not work on text",
      "Excel Tables strictly forbid multi-cell dynamic array spilling inside table columns",
      "UNIQUE requires Ctrl+Shift+Enter",
      "tblData must be sorted first"
    ],
    correct: 1,
    exp: "Structured Excel Tables cannot contain dynamic spill arrays—place spill formulas in a standard worksheet cell outside the Table."
  },
  {
    id: 5,
    domain: "ETL Boundary",
    q: "When should you replace nested grid string formulas (LEFT/MID/TRIM/SUBSTITUTE) with Power Query?",
    options: [
      "Only when row count exceeds 1,000,000",
      "Whenever ingesting/cleaning repeatable messy imports, combining multiple files, or unpivoting wide columns",
      "Never—formulas always load faster than Power Query",
      "Only inside .xlsb binary workbooks"
    ],
    correct: 1,
    exp: "Power Query separates dirty ETL ingestion cleanly from lightweight downstream KPI formulas."
  },
  {
    id: 6,
    domain: "Scale Engine (DAX)",
    q: "A retail dataset has 3.5 million sales rows requiring Year-over-Year margin slicers. Which Excel architecture is optimal?",
    options: [
      "Split into 4 worksheets and chain INDIRECT + VLOOKUP",
      "Power Pivot Data Model (VertiPaq) + DAX Time Intelligence measures",
      "Ctrl+Shift+Enter SUMPRODUCT across 4 sheets",
      "Office Scripts loop"
    ],
    correct: 1,
    exp: "Grid worksheets cap at 1,048,576 rows; Power Pivot VertiPaq compresses tens of millions of rows in RAM with SAMEPERIODLASTYEAR."
  },
  {
    id: 7,
    domain: "Python in Excel",
    q: "What is the best-practice rule for invoking =PY() (Python in Excel) inside a corporate analytics workbook?",
    options: [
      "Use =PY() for simple addition and VLOOKUP replacement in 5,000 rows",
      "Call coarse-grained =PY() blocks once over a full Table (xl(\"tbl[#All]\")) for stats/ML/regex work",
      "Run =PY() offline in field workbooks without cloud connectivity",
      "Nest =PY() inside INDIRECT()"
    ],
    correct: 1,
    exp: "Minimize cloud roundtrip latency by keeping standard totals in native Excel and executing vectorized pandas/scikit-learn in single coarse-grained blocks."
  },
  {
    id: 8,
    domain: "Refactoring & LET",
    q: "What are the TWO key gains of refactoring =IF((C2-D2)/C2>0.2, (C2-D2)/C2, 0) to =LET(m,(C2-D2)/C2, IF(m>0.2, m, 0))?",
    options: [
      "Enables VBA and eliminates commas",
      "Computes (C2-D2)/C2 once instead of twice, and gives the ratio a self-documenting name m",
      "Converts formula into a Pivot Table",
      "Makes the cell volatile for faster updates"
    ],
    correct: 1,
    exp: "LET eliminates duplicate expression evaluation and improves audit readability cleanly."
  },
  {
    id: 9,
    domain: "Array Architecture",
    q: "Which O(n) Excel 365 function replaces quadratic O(n^2) expanding running totals `=SUM($C$2:C2)` dragged 50,000 rows?",
    options: ["OFFSET()", "SCAN(0, C2:C50001, LAMBDA(a,v,a+v))", "INDIRECT()", "AGGREGATE()"],
    correct: 1,
    exp: "SCAN traverses the range once in O(n) time from a single cell."
  },
  {
    id: 10,
    domain: "Statistical Precision",
    q: "Why should =STDEV.S() replace legacy =STDEV(), and =AGGREGATE(1, 7, rng) replace =AVERAGE(rng) on filtered tables with errors?",
    options: [
      "Explicit sample vs population clarity, and AGGREGATE option 7 ignores both hidden filtered rows and errors",
      "STDEV is deprecated because it uses 1/n instead of 1/(n-1)",
      "AGGREGATE runs in Power Query automatically",
      "AVERAGE only works on integers"
    ],
    correct: 0,
    exp: "Modern .S/.P prevent population/sample mistakes, while AGGREGATE(..., 7, ...) provides built-in filter and error immunity."
  },
  {
    id: 11,
    domain: "Auditing Shortcut",
    q: "After highlighting a sub-expression inside Excel's Formula Bar and pressing F9 to inspect its result, what key MUST you press next?",
    options: ["Enter", "Esc", "Tab", "Ctrl + S"],
    correct: 1,
    exp: "Pressing Enter permanently hardcodes the evaluated static value into your formula; always press Esc!"
  },
  {
    id: 12,
    domain: "Nesting Strategy",
    q: "Which formula replaces a 5-tier nested IF(score>=90, ...) cleanly using a data-driven slab approach?",
    options: [
      "=XLOOKUP(score, {0,40,60,75,90}, {\"F\",\"P\",\"B\",\"A\",\"A+\"}, , -1)",
      "=SWITCH(score, >=90, \"A+\")",
      "=INDIRECT(score)",
      "=AREAS(score)"
    ],
    correct: 0,
    exp: "XLOOKUP with match_mode = -1 (exact or next smaller bracket) eliminates deeply nested IF ladders."
  },
  {
    id: 13,
    domain: "Compatibility Migration",
    q: "What happens if an Excel 2016 desktop user opens and recalculates a workbook built exclusively with TEXTSPLIT() and GROUPBY()?",
    options: [
      "Excel 2016 auto-downloads those functions",
      "Formulas fail with #NAME? (often prefixed with _xlfn. in XML)",
      "Values calculate silently via VBA",
      "Excel converts them into Pivot Tables"
    ],
    correct: 1,
    exp: "Always check target audience Excel versions before deploying Excel 365-only dynamic array primitives."
  },
  {
    id: 14,
    domain: "Nested Arrays Trap",
    q: "What triggers #CALC! Nested arrays aren't supported inside BYROW(A2:D10, LAMBDA(r, ...))?",
    options: [
      "The range is empty",
      "The inner LAMBDA returns a multi-cell vector/array instead of collapsing each row to a 1x1 scalar",
      "A2:D10 has headers",
      "BYROW must run on strings only"
    ],
    correct: 1,
    exp: "Inside BYROW/BYCOL, collapse each slice to one scalar (SUM, MAX, TEXTJOIN) or use REDUCE(VSTACK(...))."
  },
  {
    id: 15,
    domain: "Lookup Speed",
    q: "On an ascending-sorted 250,000-row SKU key column, which XLOOKUP search_mode reduces exact lookups from O(n) linear scans to O(log n) binary search?",
    options: ["search_mode = 1", "search_mode = -1", "search_mode = 2", "search_mode = 0"],
    correct: 2,
    exp: "search_mode = 2 runs binary search ascending (~18 comparisons for 250k sorted rows instead of 250,000 scans)."
  }
];

export default function Topic23() {
  const [archChoices, setArchChoices] = useState({});
  const [showArchFeedback, setShowArchFeedback] = useState(false);

  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  const answeredExam = Object.keys(examAnswers).length;
  const examScore = MASTER_EXAM.reduce(
    (acc, q) => (examAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );
  const examPct = Math.round((examScore / MASTER_EXAM.length) * 100);

  const gradeBadge =
    examPct >= 85
      ? { label: "PASS — Ultra Expert Architect (>= 85%)", cls: "text-emerald-300 border-emerald-500/40 bg-emerald-500/15" }
      : examPct >= 65
      ? { label: "Near Pass — Review Volatility & Refactoring", cls: "text-amber-300 border-amber-500/40 bg-amber-500/15" }
      : { label: "Needs Study — Revisit Topics 4–18", cls: "text-rose-300 border-rose-500/40 bg-rose-500/15" };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <header className="bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 009_013 · Topic 23
            </span>
            <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
              Ultra Expert Architectural Challenge (85% Pass Target)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Excel Function Master Challenge
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Solve multi-domain spreadsheet engineering dilemmas: select the right engine across Formulas, Dynamic Arrays, Power Query, DAX, VBA, Office Scripts, and Python, then complete the 15-question Master Exam.
          </p>
        </header>

        {/* PART 1: ARCHITECTURAL SCENARIO TRIAGE */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Compass size={19} className="text-sky-400" />
              Part 1: Architectural Design Triage (3 Enterprise Scenarios)
            </h2>
            <button
              onClick={() => setShowArchFeedback((s) => !s)}
              className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
            >
              {showArchFeedback ? "Hide Architectural Verdict" : "Evaluate Triage Choices"}
            </button>
          </div>

          <div className="space-y-4">
            {ARCHITECTURE_CHALLENGES.map((ch) => (
              <div key={ch.id} className="bg-slate-950/75 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="text-sm font-semibold text-white">
                  Scenario {ch.id}: {ch.scenario}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ch.options.map((opt, oIdx) => {
                    const chosen = archChoices[ch.id] === oIdx;
                    let cls = "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600";
                    if (showArchFeedback) {
                      if (oIdx === ch.correct) cls = "border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold";
                      else if (chosen) cls = "border-rose-500 bg-rose-500/20 text-rose-200";
                    } else if (chosen) {
                      cls = "border-sky-500 bg-sky-500/20 text-sky-200 font-bold";
                    }
                    return (
                      <button
                        key={oIdx}
                        onClick={() => setArchChoices((p) => ({ ...p, [ch.id]: oIdx }))}
                        className={`px-3 py-2 rounded-lg border text-left text-xs transition ${cls}`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>
                {showArchFeedback && (
                  <div className="text-xs text-slate-300 bg-slate-900 rounded-lg p-3 border border-slate-800">
                    <span className="font-bold text-emerald-400">Justification: </span>{ch.why}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PART 2: 15-QUESTION ULTRA EXPERT MASTER EXAM */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Trophy size={20} className="text-amber-400" />
                Part 2: Ultra Expert Function Architecture Examination (15 Questions)
              </h2>
              <p className="text-xs text-slate-400">
                Attempt all 15 questions ({answeredExam}/15 answered). Target passing benchmark: 85%.
              </p>
            </div>
            {examSubmitted && (
              <div className={`px-4 py-2 rounded-xl border text-xs font-extrabold ${gradeBadge.cls}`}>
                Score: {examScore} / {MASTER_EXAM.length} ({examPct}%) — {gradeBadge.label}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {MASTER_EXAM.map((q) => {
              const userChoice = examAnswers[q.id];
              return (
                <div key={q.id} className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                      Q{q.id} · {q.domain}
                    </span>
                    {examSubmitted && (
                      userChoice === q.correct ? (
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 size={14} /> Verified
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                          <XCircle size={14} /> Review
                        </span>
                      )
                    )}
                  </div>

                  <div className="text-sm text-white font-semibold leading-relaxed">{q.q}</div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = userChoice === oIdx;
                      let btnCls = "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600";
                      if (examSubmitted) {
                        if (oIdx === q.correct) btnCls = "border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold";
                        else if (isChosen) btnCls = "border-rose-500 bg-rose-500/20 text-rose-200";
                      } else if (isChosen) {
                        btnCls = "border-sky-500 bg-sky-500/20 text-sky-200 font-bold";
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={examSubmitted}
                          onClick={() => setExamAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                          className={`px-3.5 py-2.5 rounded-xl border text-left text-xs transition ${btnCls}`}
                        >
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {examSubmitted && (
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <span className="font-bold text-emerald-400">Architectural Explanation: </span>
                      {q.exp}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!examSubmitted ? (
              <button
                onClick={() => setExamSubmitted(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25"
              >
                <Award size={18} /> Submit Master Challenge ({answeredExam}/15 Answered)
              </button>
            ) : (
              <button
                onClick={() => {
                  setExamSubmitted(false);
                  setExamAnswers({});
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-bold border border-slate-700"
              >
                <RotateCcw size={17} /> Retake Challenge
              </button>
            )}
          </div>
        </section>

        <Teacher
          note="In Topic 23's Ultra Expert Master Challenge, focus not just on whether a formula produces the right scalar today—ask whether it avoids volatility, contains missing keys cleanly with IFNA/XLOOKUP, and scales cleanly to 10x larger tables tomorrow!"
        />
      </div>
    </div>
  );
}
