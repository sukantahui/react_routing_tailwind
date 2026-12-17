import React, { useState } from "react";
import {
  Compass, Layers, Cpu, Zap, ShieldAlert, GitBranch, CheckCircle2, ArrowRight
} from "lucide-react";

// Lab A: Taxonomy & Decision Tree Selector (Topics 0, 1, 2, 3, 19, 20)
export const TaxonomyNavigatorWidget = () => {
  const [goalIdx, setGoalIdx] = useState(0);
  const scenarios = [
    {
      label: "Arithmetic Sum w/ Criteria",
      category: "Conditional Aggregation",
      primary: "=SUMIFS(tbl[Sales], tbl[Branch], \"Barrackpore\", tbl[Qtr], \"Q1\")",
      avoid: "Nested IF + Array SUM / Manual Filter",
      reason: "SUMIFS computes multi-condition sums natively in C++ without creating volatile array intermediaries."
    },
    {
      label: "Skewness / Percentiles",
      category: "Statistical Distribution",
      primary: "=PERCENTILE.INC(Scores, 0.90)  &  =STDEV.S(Scores)",
      avoid: "Manual AVERAGE deviations or deprecated STDEV()",
      reason: "Modern .INC / .S functions clarify sample vs population boundaries and match IEEE statistical rigor."
    },
    {
      label: "Left + Error-Safe Lookup",
      category: "Modern Lookup & Reference",
      primary: "=XLOOKUP(ID, tbl[EmpID], tbl[Name], \"Not Found\")",
      avoid: "IFERROR(VLOOKUP(...), ...) or volatile INDIRECT",
      reason: "XLOOKUP defaults to exact match, looks left/right seamlessly, and traps missing IDs natively."
    },
    {
      label: "Unique Sorted Distinct List",
      category: "Dynamic Array Transformation",
      primary: "=SORT(UNIQUE(tbl[Category]))",
      avoid: "Manual Remove Duplicates / COUNTIF helper columns",
      reason: "Automatically expands or shrinks spill range as raw table rows change."
    },
    {
      label: "Dynamic Range Anchor",
      category: "Non-Volatile Reference",
      primary: "=SUM(INDEX(B:B, 2):INDEX(B:B, COUNTA(B:B)))",
      avoid: "=SUM(OFFSET(B2, 0, 0, COUNTA(B:B)-1, 1))",
      reason: "INDEX:INDEX creates dynamic slices with ZERO volatility overhead across edits."
    }
  ];
  const cur = scenarios[goalIdx];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Compass size={16} /> Interactive Function Taxonomy &amp; Selection Decision Simulator
        </div>
        <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
          {cur.category}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {scenarios.map((sc, i) => (
          <button
            key={sc.label}
            onClick={() => setGoalIdx(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              goalIdx === i
                ? "bg-sky-500/20 border-sky-400 text-sky-200"
                : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-emerald-950/25 border border-emerald-500/35 rounded-xl p-3.5 space-y-1">
          <div className="text-[11px] font-sans font-bold text-emerald-400 uppercase">Recommended Optimal Formula</div>
          <div className="text-emerald-200 font-bold break-all">{cur.primary}</div>
        </div>
        <div className="bg-rose-950/25 border border-rose-500/35 rounded-xl p-3.5 space-y-1">
          <div className="text-[11px] font-sans font-bold text-rose-400 uppercase">Anti-Pattern to Avoid</div>
          <div className="text-rose-200 break-all">{cur.avoid}</div>
        </div>
      </div>

      <div className="text-xs text-slate-300 bg-slate-900/70 rounded-xl p-3 border border-slate-800">
        <span className="font-bold text-amber-300">Architectural Rationale: </span>{cur.reason}
      </div>
    </div>
  );
};

// Lab B: Excel Technology Decision Engine (Formulas vs Pivot vs PQ vs DAX vs VBA vs Office Scripts vs Python)
export const EngineComparisonWidget = () => {
  const [rows, setRows] = useState("medium"); // small | medium | huge
  const [need, setNeed] = useState("etl"); // adhoc | etl | model | desktop | cloud | ml

  let rec = { engine: "Dynamic Array Formulas", why: "Sub-50k rows with real-time grid reactivity.", avoid: "Heavy VBA loops" };
  if (need === "adhoc") {
    rec = {
      engine: "Pivot Table + Slicers",
      why: "Interactive cross-tab drilldown with zero formula authoring debt—fastest executive summary.",
      avoid: "Hundreds of fragile manual SUMIFS grids"
    };
  } else if (need === "etl") {
    rec = {
      engine: "Power Query (M Code)",
      why: "Multi-file CSV/SQL ingestion, unpivoting, trimming, and schema merges before loading into Excel cleanly.",
      avoid: "30-column helper formulas parsing messy strings"
    };
  } else if (need === "model" || rows === "huge") {
    rec = {
      engine: "Power Pivot + DAX (VertiPaq)",
      why: "Compresses 1M+ rows into star-schema tables with Time-Intelligence (SAMEPERIODLASTYEAR, CALCULATE).",
      avoid: "Cross-sheet VLOOKUPs on 500,000+ rows"
    };
  } else if (need === "desktop") {
    rec = {
      engine: "VBA Macros (COM Automation)",
      why: "Automates Windows folder exports, batch PDF printing, legacy COM/ADODB connectors, and UserForms.",
      avoid: "Using VBA strictly to replicate native SUMIFS/XLOOKUP!"
    };
  } else if (need === "cloud") {
    rec = {
      engine: "Office Scripts (TypeScript) + Power Automate",
      why: "Runs unattended in Excel Online / SharePoint on a cloud schedule without opening desktop Excel.",
      avoid: "Desktop-only .xlsm VBA (blocked in Excel for Web)"
    };
  } else if (need === "ml") {
    rec = {
      engine: "Python in Excel (=PY + pandas/scikit-learn)",
      why: "Executes regex cleaning, k-means clustering, statistical regressions, and seaborn plots cleanly inside Excel cells.",
      avoid: "Implementing matrix algebra or regex via 15 nested grid formulas"
    };
  }

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm border-b border-slate-800 pb-3">
        <Layers size={16} /> Enterprise Platform Decision Engine: Formula vs Feature Selector
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="space-y-1.5">
          <div className="text-slate-400 font-semibold uppercase tracking-wider text-[11px]">Dataset Scale</div>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["small", "< 10k rows"],
              ["medium", "10k – 200k rows"],
              ["huge", "1M+ rows (Big Data)"]
            ].map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setRows(k)}
                className={`px-2.5 py-1 rounded-lg border font-mono ${rows === k ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-slate-400 font-semibold uppercase tracking-wider text-[11px]">Primary Workflow Problem</div>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["adhoc", "Executive Slicing (Pivot)"],
              ["etl", "CSV/API ETL (Power Query)"],
              ["model", "Star Schema KPIs (DAX)"],
              ["desktop", "Desktop Batch PDF/COM (VBA)"],
              ["cloud", "Cloud Scheduled Web (Scripts)"],
              ["ml", "Stats / ML / Regex (Python)"]
            ].map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setNeed(k)}
                className={`px-2.5 py-1 rounded-lg border ${need === k ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-emerald-500/35 rounded-xl p-4 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-emerald-300 font-extrabold text-sm">Optimal Choice: {rec.engine}</span>
          <span className="text-rose-300 font-mono text-[11px]">Avoid: {rec.avoid}</span>
        </div>
        <p className="text-slate-300 leading-relaxed">{rec.why}</p>
      </div>
    </div>
  );
};

// Lab C: Dynamic Array vs Legacy Spill Comparator (Topics 4, 13, 18)
export const DynamicArrayEngineWidget = () => {
  const [filterDept, setFilterDept] = useState("Analytics");
  const rows = [
    { emp: "Ananya", dept: "Analytics", sal: 62000 },
    { emp: "Rohan", dept: "Accounts", sal: 54000 },
    { emp: "Kabir", dept: "Analytics", sal: 78000 },
    { emp: "Meera", dept: "Analytics", sal: 69000 },
  ];
  const matched = rows.filter((r) => r.dept === filterDept).sort((a, b) => b.sal - a.sal);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm">
          <Zap size={16} /> Dynamic Array Spill vs Legacy CSE Architecture
        </div>
        <div className="flex gap-1.5">
          {["Analytics", "Accounts"].map((d) => (
            <button
              key={d}
              onClick={() => setFilterDept(d)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border ${filterDept === d ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}
            >
              Dept: {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-emerald-500/35 rounded-xl p-3.5 space-y-2">
          <div className="text-emerald-400 font-bold font-sans text-xs">Modern 365 Spill Formula (1 Cell Only!)</div>
          <div className="text-sky-300">=SORT(FILTER(A2:C5, B2:B5=&quot;{filterDept}&quot;), 3, -1)</div>
          <div className="border-t border-slate-800 pt-2 space-y-1 text-emerald-200">
            {matched.map((m, i) => (
              <div key={m.emp}>F{2 + i} (Spill #{i + 1}): {m.emp} | ₹{m.sal.toLocaleString("en-IN")}</div>
            ))}
          </div>
        </div>
        <div className="bg-slate-900 border border-amber-500/35 rounded-xl p-3.5 space-y-2">
          <div className="text-amber-300 font-bold font-sans text-xs">Legacy Pre-365 Equivalent (Avoid!)</div>
          <div className="text-rose-300 break-all">
            {`{=IFERROR(INDEX($A$2:$A$5,SMALL(IF($B$2:$B$5="${filterDept}",ROW($B$2:$B$5)-1),ROW(1:1))),"")}`}
          </div>
          <div className="text-[11px] font-sans text-slate-400 pt-1">
            Requires Ctrl+Shift+Enter, manual drag-down guesses (risks missing tail records or trailing blanks), and triggers O(n^2) array overhead.
          </div>
        </div>
      </div>
    </div>
  );
};

// Lab D: Volatility & Calculation Cost Profiler (Topics 11, 12, 22)
export const VolatilityProfilerWidget = () => {
  const [pattern, setPattern] = useState("volatile");
  const isVol = pattern === "volatile";

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
          <Cpu size={16} /> Calculation Engine &amp; Volatility Profiler
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPattern("volatile")}
            className={`px-3 py-1 rounded-lg text-xs font-mono border ${isVol ? "bg-rose-500/20 border-rose-400 text-rose-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}
          >
            Volatile (OFFSET / INDIRECT)
          </button>
          <button
            onClick={() => setPattern("nonvolatile")}
            className={`px-3 py-1 rounded-lg text-xs font-mono border ${!isVol ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}
          >
            Non-Volatile (INDEX:INDEX)
          </button>
        </div>
      </div>

      <div className={`rounded-xl p-4 border font-mono text-xs space-y-2 ${isVol ? "bg-rose-950/25 border-rose-500/40" : "bg-emerald-950/25 border-emerald-500/40"}`}>
        <div className="text-white font-bold">
          {isVol
            ? "=SUM(OFFSET($B$2, 0, 0, COUNTA($B:$B)-1, 1))"
            : "=SUM(INDEX($B:$B, 2):INDEX($B:$B, COUNTA($B:$B)))"}
        </div>
        <div className={isVol ? "text-rose-300" : "text-emerald-300"}>
          {isVol
            ? "Dependency Graph Trigger: EVERY edit anywhere in the workbook marks this cell AND all downstream dependents dirty (~18,000 extra recalc evaluations/edit!)."
            : "Dependency Graph Trigger: Recalculates ONLY when cells inside Column B actually change (0% idle recalculation overhead!)."}
        </div>
      </div>
    </div>
  );
};

// Lab E: Refactoring, Error Containment & Auditing Lab (Topics 14, 15, 16, 17, 21)
export const RefactorAuditWidget = () => {
  const [stage, setStage] = useState("modern");
  const views = {
    legacy: {
      title: "Spaghetti Nested Formula (Anti-Pattern)",
      code: '=IFERROR(IF((C2-D2)/C2>0.3,"High",IF((C2-D2)/C2>0.15,"Med","Low")),"Err")',
      notes: [
        "1. Evaluates `(C2-D2)/C2` TWICE (wasted CPU + drift risk if edited once).",
        "2. `IFERROR` blindly swallows `#NAME?` / `#REF!` structural bugs along with `#DIV/0!`!",
        "3. Deep indentation is hard for auditors to verify."
      ]
    },
    modern: {
      title: "Production-Grade Refactored Architecture (LET + IFS + Targeted IFERROR/Guard)",
      code: '=LET(\n  rev, C2, cost, D2,\n  margin, IF(rev<=0, NA(), (rev - cost)/rev),\n  IF(ISNA(margin), "Zero Rev", IFS(margin>0.3,"High", margin>0.15,"Med", TRUE,"Low"))\n)',
      notes: [
        "1. `LET()` names `rev`, `cost`, `margin` once—computed exactly ONE time.",
        "2. Targets `rev<=0` cleanly instead of hiding real `#REF!` / `#NAME?` typos.",
        "3. Self-documenting readability for corporate peer review."
      ]
    }
  };
  const cur = views[stage];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm">
          <GitBranch size={16} /> Formula Refactoring &amp; Error Containment Inspector
        </div>
        <div className="flex gap-2">
          <button onClick={() => setStage("legacy")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${stage === "legacy" ? "bg-rose-500/20 border-rose-400 text-rose-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Before (Spaghetti)</button>
          <button onClick={() => setStage("modern")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${stage === "modern" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}>After (LET + Guarded)</button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className={`text-xs font-bold ${stage === "legacy" ? "text-rose-300" : "text-emerald-300"}`}>{cur.title}</div>
        <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-sky-300 whitespace-pre-wrap overflow-x-auto">
          {cur.code}
        </pre>
        <ul className="space-y-1 text-xs text-slate-300">
          {cur.notes.map((n) => (
            <li key={n} className="flex items-start gap-1.5">
              <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-sky-400" />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const ARCH_WIDGET_BY_INDEX = {
  0: TaxonomyNavigatorWidget,
  1: TaxonomyNavigatorWidget,
  2: TaxonomyNavigatorWidget,
  3: TaxonomyNavigatorWidget,
  4: DynamicArrayEngineWidget,
  5: EngineComparisonWidget,
  6: EngineComparisonWidget,
  7: EngineComparisonWidget,
  8: EngineComparisonWidget,
  9: EngineComparisonWidget,
  10: EngineComparisonWidget,
  11: VolatilityProfilerWidget,
  12: VolatilityProfilerWidget,
  13: DynamicArrayEngineWidget,
  14: RefactorAuditWidget,
  15: RefactorAuditWidget,
  16: RefactorAuditWidget,
  17: RefactorAuditWidget,
  18: DynamicArrayEngineWidget,
  19: TaxonomyNavigatorWidget,
  20: TaxonomyNavigatorWidget,
  21: RefactorAuditWidget,
  22: VolatilityProfilerWidget,
};
