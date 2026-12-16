import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Search, X, RotateCcw } from "lucide-react";

const DIFF_BADGE = {
  Easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  Hard: "bg-rose-500/15 text-rose-300 border-rose-500/40",
};

export default function ProblemSheetDrawer({
  problems,
  moduleSlug,
  moduleShortTitle,
  currentProblemId,
  solvedIds,
  scopeFilter,
  setScopeFilter,
  diffFilter,
  setDiffFilter,
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
  patternFilter,
  setPatternFilter,
  onClose,
  onResetProgress,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const scopedBase =
    scopeFilter === "module"
      ? problems.filter((p) => p.moduleSlug === moduleSlug)
      : problems;

  const stats = {
    All: { total: scopedBase.length, solved: scopedBase.filter((p) => solvedIds.has(p.id)).length },
    Easy: {
      total: scopedBase.filter((p) => p.difficulty === "Easy").length,
      solved: scopedBase.filter((p) => p.difficulty === "Easy" && solvedIds.has(p.id)).length,
    },
    Medium: {
      total: scopedBase.filter((p) => p.difficulty === "Medium").length,
      solved: scopedBase.filter((p) => p.difficulty === "Medium" && solvedIds.has(p.id)).length,
    },
    Hard: {
      total: scopedBase.filter((p) => p.difficulty === "Hard").length,
      solved: scopedBase.filter((p) => p.difficulty === "Hard" && solvedIds.has(p.id)).length,
    },
  };

  const q = searchQuery.trim().toLowerCase();
  const filtered = scopedBase.filter((p) => {
    if (diffFilter !== "All" && p.difficulty !== diffFilter) return false;
    const isSolved = solvedIds.has(p.id);
    if (statusFilter === "Solved" && !isSolved) return false;
    if (statusFilter === "Unsolved" && isSolved) return false;
    if (patternFilter && p.pattern !== patternFilter) return false;
    if (q && !`${p.id} ${p.title} ${p.pattern} ${p.companies.join(" ")}`.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  const overallPct = stats.All.total ? Math.round((stats.All.solved / stats.All.total) * 100) : 0;
  const ringR = 22;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - overallPct / 100);

  return (
    <section className="rounded-2xl bg-slate-900 border border-indigo-500/40 p-4 space-y-3 shadow-2xl">
      {/* Graphical Mastery Summary Bar */}
      <div className="rounded-xl bg-slate-950/90 border border-slate-800/90 p-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-4 flex items-center gap-3">
          <svg width="58" height="58" viewBox="0 0 58 58" className="shrink-0">
            <circle cx="29" cy="29" r={ringR} fill="none" stroke="#1e293b" strokeWidth="6" />
            <circle
              cx="29"
              cy="29"
              r={ringR}
              fill="none"
              stroke="#10b981"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={ringCirc}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 29 29)"
            />
            <text x="29" y="33" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {overallPct}%
            </text>
          </svg>
          <div>
            <div className="text-xs font-bold text-white">
              {stats.All.solved} / {stats.All.total} Problems Solved
            </div>
            <div className="text-[11px] text-slate-400">
              {scopeFilter === "module" ? `Pattern: ${moduleShortTitle}` : "All 5 CnatCode Patterns"}
            </div>
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-3 gap-2.5">
          {[
            { key: "Easy", bar: "bg-emerald-500", text: "text-emerald-300" },
            { key: "Medium", bar: "bg-amber-500", text: "text-amber-300" },
            { key: "Hard", bar: "bg-rose-500", text: "text-rose-300" },
          ].map(({ key, bar, text }) => {
            const pct = stats[key].total ? Math.round((stats[key].solved / stats[key].total) * 100) : 0;
            return (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className={`font-bold ${text}`}>{key}</span>
                  <span className="text-slate-300">
                    {stats[key].solved}/{stats[key].total}
                  </span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${bar} transition-all duration-300`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setScopeFilter("module")}
            className={`px-3 py-1 rounded-lg font-bold border cursor-pointer transition ${
              scopeFilter === "module"
                ? "bg-indigo-600 border-indigo-400 text-white"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
            }`}
          >
            This Pattern: {moduleShortTitle} ({problems.filter((p) => p.moduleSlug === moduleSlug).length})
          </button>
          <button
            type="button"
            onClick={() => setScopeFilter("all")}
            className={`px-3 py-1 rounded-lg font-bold border cursor-pointer transition ${
              scopeFilter === "all"
                ? "bg-indigo-600 border-indigo-400 text-white"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
            }`}
          >
            All Segment 11 ({problems.length})
          </button>

          {patternFilter && (
            <button
              type="button"
              onClick={() => setPatternFilter("")}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-semibold cursor-pointer"
            >
              Pattern: {patternFilter} <X size={12} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          {solvedIds.size > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-300 hover:border-rose-500/40 cursor-pointer"
              title="Clear solved progress checkmarks"
            >
              <RotateCcw size={12} /> Reset Progress
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            aria-label="Close Problem Sheet"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by #id, problem title, pattern, or company (e.g. Kadane, Google)..."
            className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {["All", "Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiffFilter(d)}
              className={`px-2.5 py-1 rounded-lg border font-medium cursor-pointer transition ${
                diffFilter === d
                  ? "bg-indigo-600 border-indigo-400 text-white"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {d} ({stats[d].solved}/{stats[d].total})
            </button>
          ))}
          {["All", "Solved", "Unsolved"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 rounded-lg border font-medium cursor-pointer transition ${
                statusFilter === s
                  ? "bg-emerald-600/80 border-emerald-400 text-white"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Results List */}
      <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-800 divide-y divide-slate-800/80 bg-slate-950/75">
        {filtered.map((item) => {
          const isCurrent = item.id === currentProblemId;
          const isDone = solvedIds.has(item.id);
          return (
            <Link
              key={item.id}
              to={`/dsa/topic/${item.moduleSlug}/${item.topicIndex}`}
              onClick={onClose}
              className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs hover:bg-slate-900 transition ${
                isCurrent ? "bg-indigo-950/60 border-l-2 border-l-indigo-400" : ""
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {isDone ? (
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-700 shrink-0" />
                )}
                <span className="font-mono text-slate-400 w-7 shrink-0">#{item.id}</span>
                <span className="font-semibold text-slate-100 truncate">{item.title}</span>
                <span className="hidden md:inline text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300/90">
                  {item.pattern}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 font-mono">{item.acceptance}</span>
                <span className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${DIFF_BADGE[item.difficulty]}`}>
                  {item.difficulty}
                </span>
              </div>
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <div className="p-6 text-center text-xs text-slate-400">
            No matching problems found. Try resetting filters above.
          </div>
        )}
      </div>
    </section>
  );
}
