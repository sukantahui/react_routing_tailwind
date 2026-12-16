import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import {
  Play,
  Pause,
  Send,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Code2,
  Lightbulb,
  BookOpen,
  Layers,
  ListFilter,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Copy,
  Check,
  Terminal,
  Trophy,
  AlertTriangle,
  HelpCircle,
  Brain,
  FileCode2,
  ArrowRight,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Columns2,
  Zap,
} from "lucide-react";
import {
  CNATCODE_PROBLEMS,
  CNATCODE_MODULES,
  getProblemsForModule,
  getProblemByRoute,
} from "./problemsIndex";
import { runJsJudge, formatValue } from "./judgeRunner";
import ProblemSheetDrawer from "./ProblemSheetDrawer";
import GraphicalDataView from "./GraphicalDataView";

const SOLVED_KEY = "dsa-cnatcode-solved-v1";
const CODE_STORAGE_PREFIX = "dsa-cnatcode-code-v1";

const DIFF_BADGE = {
  Easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  Hard: "bg-rose-500/15 text-rose-300 border-rose-500/40",
};

const LANG_META = {
  javascript: { label: "JavaScript (Live Judge)", monaco: "javascript", live: true },
  c: { label: "C (Reference)", monaco: "c", live: false },
  python: { label: "Python (Reference)", monaco: "python", live: false },
};

function readSolvedSet() {
  try {
    const raw = localStorage.getItem(SOLVED_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export default function CnatCodeArena({ moduleSlug, topicIndex = 0 }) {
  const navigate = useNavigate();

  const problem = useMemo(
    () => getProblemByRoute(moduleSlug, topicIndex),
    [moduleSlug, topicIndex]
  );
  const moduleProblems = useMemo(
    () => getProblemsForModule(problem.moduleSlug),
    [problem.moduleSlug]
  );
  const activeMod = useMemo(
    () => CNATCODE_MODULES.find((m) => m.slug === problem.moduleSlug) || CNATCODE_MODULES[0],
    [problem.moduleSlug]
  );

  const posInMod = moduleProblems.findIndex((p) => p.id === problem.id);
  const prevProblem = posInMod > 0 ? moduleProblems[posInMod - 1] : null;
  const nextProblem =
    posInMod >= 0 && posInMod < moduleProblems.length - 1 ? moduleProblems[posInMod + 1] : null;

  const [solvedIds, setSolvedIds] = useState(readSolvedSet);
  const [showExplorer, setShowExplorer] = useState(false);
  const [scopeFilter, setScopeFilter] = useState("module");
  const [searchQuery, setSearchQuery] = useState("");
  const [diffFilter, setDiffFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [patternFilter, setPatternFilter] = useState("");

  // Workspace layout & focus ergonomics
  const [focusMode, setFocusMode] = useState(false);
  const [wideEditor, setWideEditor] = useState(true); // true -> 5/7 split, false -> 6/6 split
  const [editorFontSize, setEditorFontSize] = useState(14);

  // Left pane tabs: "description" | "howto" | "dryrun" | "solutions" | "quiz"
  const [leftTab, setLeftTab] = useState("description");
  const [solutionLang, setSolutionLang] = useState("javascript");
  const [revealedHints, setRevealedHints] = useState([]);
  const [dryRunStep, setDryRunStep] = useState(0);
  const [autoPlayDryRun, setAutoPlayDryRun] = useState(false);
  const [selectedMcq, setSelectedMcq] = useState(null);

  // Right pane IDE & console
  const [lang, setLang] = useState("javascript");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const [consoleTab, setConsoleTab] = useState("cases"); // "cases" | "result"
  const [activeCaseTab, setActiveCaseTab] = useState(0); // 0..2 or "custom"
  const [customArgsText, setCustomArgsText] = useState("");
  const [customError, setCustomError] = useState(null);
  const [judgeOutput, setJudgeOutput] = useState(null);
  const [activeResultCase, setActiveResultCase] = useState(0);

  // Keep latest execute reference for keyboard shortcuts cleanly
  const shortcutRef = useRef(null);

  useEffect(() => {
    setLeftTab("description");
    setRevealedHints([]);
    setDryRunStep(0);
    setAutoPlayDryRun(false);
    setSelectedMcq(null);
    setJudgeOutput(null);
    setConsoleTab("cases");
    setActiveCaseTab(0);
    setCustomError(null);
    setCustomArgsText(JSON.stringify(problem.testCases[0]?.args || []));
  }, [problem]);

  useEffect(() => {
    const key = `${CODE_STORAGE_PREFIX}:${problem.slug}:${lang}`;
    try {
      const saved = localStorage.getItem(key);
      setCode(saved !== null ? saved : problem.starter[lang] || "");
    } catch {
      setCode(problem.starter[lang] || "");
    }
  }, [problem, lang]);

  // Dry run auto-play timer
  useEffect(() => {
    if (!autoPlayDryRun || leftTab !== "dryrun") return;
    const maxStep = problem.dryRun.steps.length - 1;
    if (dryRunStep >= maxStep) {
      setAutoPlayDryRun(false);
      return;
    }
    const timer = setTimeout(() => {
      setDryRunStep((s) => Math.min(maxStep, s + 1));
    }, 1100);
    return () => clearTimeout(timer);
  }, [autoPlayDryRun, leftTab, dryRunStep, problem]);

  const handleCodeChange = (nextVal) => {
    const val = nextVal ?? "";
    setCode(val);
    try {
      localStorage.setItem(`${CODE_STORAGE_PREFIX}:${problem.slug}:${lang}`, val);
    } catch {
      // Ignore quota errors
    }
  };

  const resetStarter = () => {
    handleCodeChange(problem.starter[lang] || "");
    setJudgeOutput(null);
  };

  const loadOptimalSolution = (targetLang = lang) => {
    if (targetLang !== lang) setLang(targetLang);
    const opt = problem.solution[targetLang] || problem.starter[targetLang] || "";
    const key = `${CODE_STORAGE_PREFIX}:${problem.slug}:${targetLang}`;
    setCode(opt);
    try {
      localStorage.setItem(key, opt);
    } catch {
      // Ignore quota errors
    }
  };

  const copyCode = (textToCopy = code) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const executeJudge = useCallback(
    (mode) => {
      if (lang !== "javascript") {
        setLang("javascript");
        return;
      }

      let casesToRun;
      if (mode === "custom") {
        try {
          const parsed = JSON.parse(customArgsText);
          if (!Array.isArray(parsed)) {
            setCustomError("Custom input must be a JSON array of arguments, e.g. [[2,7,11,15], 9]");
            return;
          }
          setCustomError(null);
          const refRes = runJsJudge({
            code: problem.solution.javascript,
            fnName: problem.fnName,
            testCases: [{ label: "Custom Case", args: parsed, expected: null, inputDisplay: customArgsText }],
            compareMode: problem.compareMode,
          });
          const refExpected = refRes.results[0]?.actual;
          casesToRun = [{ label: "Custom Input", args: parsed, expected: refExpected, inputDisplay: customArgsText }];
        } catch (e) {
          setCustomError(`Invalid JSON arguments: ${e.message}`);
          return;
        }
      } else if (mode === "sample") {
        casesToRun = problem.testCases.filter((tc) => !tc.hidden);
      } else {
        casesToRun = problem.testCases;
      }

      const res = runJsJudge({
        code,
        fnName: problem.fnName,
        testCases: casesToRun,
        compareMode: problem.compareMode,
      });

      setJudgeOutput({ mode, ...res });
      setConsoleTab("result");
      setActiveResultCase(0);

      if (mode === "submit" && res.allPassed) {
        const updated = new Set(solvedIds);
        updated.add(problem.id);
        setSolvedIds(updated);
        try {
          localStorage.setItem(SOLVED_KEY, JSON.stringify([...updated]));
        } catch {
          // Ignore storage error
        }
      }
    },
    [lang, customArgsText, problem, code, solvedIds]
  );

  shortcutRef.current = executeJudge;

  // Global keyboard shortcuts (Ctrl+Enter -> Run Sample, Ctrl+Shift+Enter -> Submit All, Esc -> Exit Focus/Sheet)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (showExplorer) setShowExplorer(false);
        else if (focusMode) setFocusMode(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (e.shiftKey) {
          shortcutRef.current?.("submit");
        } else {
          shortcutRef.current?.(activeCaseTab === "custom" ? "custom" : "sample");
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusMode, showExplorer, activeCaseTab]);

  // Smart next unsolved recommendation (prefers remaining unsolved in current module first, then full Segment 11)
  const nextUnsolved = useMemo(() => {
    const inModAfter = moduleProblems.slice(posInMod + 1).find((p) => !solvedIds.has(p.id));
    if (inModAfter) return inModAfter;
    const inModAny = moduleProblems.find((p) => p.id !== problem.id && !solvedIds.has(p.id));
    if (inModAny) return inModAny;
    return CNATCODE_PROBLEMS.find((p) => p.id !== problem.id && !solvedIds.has(p.id)) || null;
  }, [moduleProblems, posInMod, problem.id, solvedIds]);

  const handleResetProgress = () => {
    setSolvedIds(new Set());
    try {
      localStorage.removeItem(SOLVED_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const sampleCases = problem.testCases.filter((tc) => !tc.hidden);
  const solvedModCount = moduleProblems.filter((p) => solvedIds.has(p.id)).length;
  const solvedTotalCount = solvedIds.size;
  const totalCount = CNATCODE_PROBLEMS.length;
  const modPct = Math.round((solvedModCount / Math.max(1, moduleProblems.length)) * 100);
  const guide = problem.guide;

  const wrapperClass = focusMode
    ? "fixed inset-0 z-50 bg-slate-950 p-3 sm:p-5 overflow-y-auto space-y-3 text-slate-100"
    : "space-y-3 text-slate-100";

  const editorHeight = focusMode ? "440px" : "390px";
  const leftCols = wideEditor ? "xl:col-span-5" : "xl:col-span-6";
  const rightCols = wideEditor ? "xl:col-span-7" : "xl:col-span-6";

  return (
    <div className={wrapperClass}>
      {/* SLEEK COMPACT HEADER BAR (keeps split-pane workspace above the fold) */}
      <header className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 px-4 py-3.5 shadow-xl space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-bold">
                CNATCODE ARENA
              </span>
              <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                {activeMod.shortTitle}
              </span>
              <span className={`px-2 py-0.5 rounded-full border font-bold ${DIFF_BADGE[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPatternFilter(problem.pattern);
                  setScopeFilter("all");
                  setShowExplorer(true);
                }}
                className="px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25 transition cursor-pointer"
                title="Click to filter all CnatCode problems sharing this pattern"
              >
                Pattern: {problem.pattern}
              </button>
              {solvedIds.has(problem.id) && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold">
                  <CheckCircle2 size={11} /> Solved
                </span>
              )}
            </div>

            <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <Code2 className="text-indigo-400 shrink-0" size={20} />
              <span className="truncate">
                #{problem.id}. {problem.title}
              </span>
            </h1>
          </div>

          {/* Right Compact Progress + Ergonomics Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
              <Trophy size={15} className="text-amber-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200 leading-tight">
                  Pattern: {solvedModCount}/{moduleProblems.length} ({modPct}%) · Total {solvedTotalCount}/{totalCount}
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${modPct}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWideEditor((v) => !v)}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-300 cursor-pointer"
              title="Toggle 50/50 vs Wide-Code split"
            >
              <Columns2 size={14} /> {wideEditor ? "40/60" : "50/50"}
            </button>

            <button
              type="button"
              onClick={() => setFocusMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                focusMode
                  ? "bg-amber-600/25 border-amber-400 text-amber-200"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
              }`}
              title="Toggle Full-Screen Focus Workspace (Esc to exit)"
            >
              {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span className="hidden sm:inline">{focusMode ? "Exit Focus" : "Focus"}</span>
            </button>
          </div>
        </div>

        {/* Sleek Sequential & Explorer Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {prevProblem ? (
              <Link
                to={`/dsa/topic/${prevProblem.moduleSlug}/${prevProblem.topicIndex}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-indigo-400 text-slate-200 font-semibold transition"
              >
                <ChevronLeft size={14} /> Prev (#{prevProblem.id})
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/40 border border-slate-800/50 text-slate-600 cursor-not-allowed">
                <ChevronLeft size={14} /> Prev
              </span>
            )}

            <span className="px-2.5 py-1 rounded-lg bg-slate-950/60 border border-slate-800/80 font-mono text-slate-300">
              {posInMod + 1} / {moduleProblems.length} in Pattern
            </span>

            {nextProblem ? (
              <Link
                to={`/dsa/topic/${nextProblem.moduleSlug}/${nextProblem.topicIndex}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-indigo-400 text-slate-200 font-semibold transition"
              >
                Next (#{nextProblem.id}) <ChevronRight size={14} />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/40 border border-slate-800/50 text-slate-600 cursor-not-allowed">
                Next <ChevronRight size={14} />
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {nextUnsolved && (
              <button
                type="button"
                onClick={() => navigate(`/dsa/topic/${nextUnsolved.moduleSlug}/${nextUnsolved.topicIndex}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600/20 border border-emerald-500/40 hover:bg-emerald-600/35 text-emerald-200 font-bold cursor-pointer transition"
                title="Jump to next unsolved challenge"
              >
                <Zap size={13} className="text-emerald-300" />
                Next Unsolved (#{nextUnsolved.id})
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowExplorer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold border transition cursor-pointer ${
                showExplorer
                  ? "bg-indigo-600 border-indigo-400 text-white"
                  : "bg-slate-800/90 border-slate-700 text-slate-200 hover:border-indigo-400"
              }`}
            >
              <ListFilter size={13} />
              {showExplorer ? "Hide Problem Sheet" : `Problem Sheet (${moduleProblems.length} / ${totalCount})`}
            </button>
          </div>
        </div>
      </header>

      {/* FILTERABLE PROBLEM SHEET DRAWER */}
      {showExplorer && (
        <ProblemSheetDrawer
          problems={CNATCODE_PROBLEMS}
          moduleSlug={problem.moduleSlug}
          moduleShortTitle={activeMod.shortTitle}
          currentProblemId={problem.id}
          solvedIds={solvedIds}
          scopeFilter={scopeFilter}
          setScopeFilter={setScopeFilter}
          diffFilter={diffFilter}
          setDiffFilter={setDiffFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          patternFilter={patternFilter}
          setPatternFilter={setPatternFilter}
          onClose={() => setShowExplorer(false)}
          onResetProgress={handleResetProgress}
        />
      )}

      {/* SPLIT-PANE WORKSPACE */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT PANE */}
        <section className={`${leftCols} rounded-2xl bg-slate-900/95 border border-slate-800 overflow-hidden shadow-xl flex flex-col`}>
          <div className="flex flex-wrap gap-1 px-3 pt-2.5 pb-2 border-b border-slate-800 bg-slate-950/60">
            {[
              { id: "description", label: "Description", icon: BookOpen },
              { id: "howto", label: "How to Solve", icon: Brain },
              { id: "dryrun", label: "Dry Run", icon: Layers },
              { id: "solutions", label: "Solutions", icon: FileCode2 },
              { id: "quiz", label: "Quiz", icon: HelpCircle },
            ].map((t) => {
              const Icon = t.icon;
              const active = leftTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeftTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-indigo-600/25 text-indigo-200 border border-indigo-400/50"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  <Icon size={13} />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 sm:p-5 space-y-4 xl:max-h-[790px] overflow-y-auto">
            {leftTab === "description" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {problem.companies.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-0.5 rounded bg-slate-800/70 text-slate-300 border border-slate-700/70">
                        {c}
                      </span>
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400 font-mono">
                    Acceptance: {problem.acceptance}
                  </span>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                  {problem.statement}
                </p>

                <GraphicalDataView problem={problem} dryRunStep={dryRunStep} />

                <div className="space-y-3">
                  {problem.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1 text-xs">
                      <div className="font-bold text-slate-300">Example {i + 1}:</div>
                      <div className="font-mono text-sky-300">
                        <span className="text-slate-400">Input: </span>{ex.input}
                      </div>
                      <div className="font-mono text-emerald-300">
                        <span className="text-slate-400">Output: </span>{ex.output}
                      </div>
                      {ex.explanation && (
                        <div className="text-slate-400 leading-relaxed pt-0.5">
                          <span className="text-slate-300 font-medium">Explanation: </span>{ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Constraints
                  </h3>
                  <ul className="space-y-1 text-xs font-mono text-amber-200/90 list-disc list-inside">
                    {problem.constraints.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Lightbulb size={13} className="text-amber-400" />
                    Progressive Hints
                  </div>
                  {problem.hints.map((hint, idx) => {
                    const open = revealedHints.includes(idx);
                    return (
                      <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedHints((prev) =>
                              prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                            )
                          }
                          className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-slate-900/70 transition cursor-pointer"
                        >
                          <span>Hint {idx + 1} ({idx === 0 ? "Intuition Nudge" : "Optimal Strategy"})</span>
                          <span>{open ? "Hide" : "Reveal"}</span>
                        </button>
                        {open && (
                          <div className="px-3 pb-3 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/70">
                            {hint}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setLeftTab("howto")}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-indigo-950/50 hover:bg-indigo-900/50 border border-indigo-500/40 text-xs font-bold text-indigo-200 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Brain size={15} className="text-indigo-400" />
                    Read Step-by-Step Solving Logic &amp; Proof
                  </span>
                  <ArrowRight size={14} />
                </button>
              </>
            )}

            {leftTab === "howto" && guide && (
              <div className="space-y-4">
                <div className="rounded-xl bg-indigo-950/35 border border-indigo-500/40 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                    <Brain size={14} /> Core Breakthrough (How to Think About It)
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-100 leading-relaxed">
                    {guide.intuition}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    Step-by-Step Algorithm Logic
                  </div>
                  <ol className="space-y-2">
                    {guide.logicSteps.map((st, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl bg-slate-950/80 border border-slate-800 p-3 text-xs text-slate-200 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl bg-emerald-950/25 border border-emerald-500/40 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck size={14} /> Why This Logic Always Works
                  </div>
                  <p className="text-xs text-emerald-100/90 leading-relaxed">{guide.whyItWorks}</p>
                </div>

                <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Worked Walkthrough on Concrete Input
                  </div>
                  <p className="text-xs font-mono text-slate-200 leading-relaxed">
                    {guide.exampleWalkthrough}
                  </p>
                </div>

                {guide.recurrence && (
                  <div className="rounded-xl bg-cyan-950/25 border border-cyan-500/40 p-3.5 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      State Transition / Key Invariant
                    </div>
                    <p className="text-xs font-mono text-cyan-100 leading-relaxed">
                      {guide.recurrence}
                    </p>
                  </div>
                )}

                {guide.discussion && (
                  <div className="rounded-xl bg-violet-950/25 border border-violet-500/40 p-3.5 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                      Design Discussion &amp; Alternative Approaches
                    </div>
                    <p className="text-xs text-violet-100/90 leading-relaxed">
                      {guide.discussion}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-rose-300">Naive Brute Force</div>
                    <div className="text-xs font-bold text-white">{problem.approaches.brute.name}</div>
                    <div className="text-[11px] font-mono text-slate-300">
                      Time: <span className="text-rose-300">{problem.approaches.brute.time}</span> · Space:{" "}
                      <span className="text-amber-300">{problem.approaches.brute.space}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{problem.approaches.brute.summary}</p>
                  </div>

                  <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/40 p-3 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-emerald-300">Optimal Interview Target</div>
                    <div className="text-xs font-bold text-white">{problem.approaches.optimal.name}</div>
                    <div className="text-[11px] font-mono text-slate-300">
                      Time: <span className="text-emerald-300">{problem.approaches.optimal.time}</span> · Space:{" "}
                      <span className="text-cyan-300">{problem.approaches.optimal.space}</span>
                    </div>
                    <p className="text-[11px] text-slate-300">{problem.approaches.optimal.summary}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-950/25 border border-amber-500/40 p-3 space-y-1 text-xs">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle size={14} /> Common Interview Trap
                  </div>
                  <p className="text-amber-100/90 leading-relaxed">{problem.approaches.pitfall}</p>
                </div>
              </div>
            )}

            {leftTab === "dryrun" && (
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-cyan-300 uppercase">Step-by-Step State Table</div>
                      <div className="text-xs font-mono text-slate-300 mt-0.5">{problem.dryRun.title}</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (!autoPlayDryRun && dryRunStep >= problem.dryRun.steps.length - 1) {
                            setDryRunStep(0);
                          }
                          setAutoPlayDryRun((v) => !v);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          autoPlayDryRun
                            ? "bg-amber-600/25 border-amber-400 text-amber-200"
                            : "bg-indigo-600/25 border-indigo-400 text-indigo-200 hover:bg-indigo-600/40"
                        }`}
                      >
                        {autoPlayDryRun ? <Pause size={12} /> : <Play size={12} />}
                        {autoPlayDryRun ? "Pause" : "Auto-Play"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlayDryRun(false);
                          setDryRunStep((s) => Math.max(0, s - 1));
                        }}
                        disabled={dryRunStep === 0}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span className="text-xs font-mono px-1.5 text-slate-300">
                        {dryRunStep + 1}/{problem.dryRun.steps.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlayDryRun(false);
                          setDryRunStep((s) => Math.min(problem.dryRun.steps.length - 1, s + 1));
                        }}
                        disabled={dryRunStep >= problem.dryRun.steps.length - 1}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Step Progress Strip */}
                  <div className="flex gap-1">
                    {problem.dryRun.steps.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setAutoPlayDryRun(false);
                          setDryRunStep(idx);
                        }}
                        className={`h-1.5 flex-1 rounded-full transition cursor-pointer ${
                          idx === dryRunStep
                            ? "bg-cyan-400"
                            : idx < dryRunStep
                            ? "bg-indigo-500/70"
                            : "bg-slate-800"
                        }`}
                        title={`Jump to step ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <GraphicalDataView problem={problem} dryRunStep={dryRunStep} />

                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 font-mono">
                      <tr>
                        {problem.dryRun.columns.map((col, idx) => (
                          <th key={idx} className="px-2.5 py-2 border-b border-slate-800">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {problem.dryRun.steps.map((row, rIdx) => {
                        const isCur = rIdx === dryRunStep;
                        const isDone = rIdx < dryRunStep;
                        return (
                          <tr
                            key={rIdx}
                            onClick={() => {
                              setAutoPlayDryRun(false);
                              setDryRunStep(rIdx);
                            }}
                            className={`cursor-pointer transition ${
                              isCur
                                ? "bg-indigo-600/25 text-white font-semibold"
                                : isDone
                                ? "bg-slate-900/60 text-slate-300"
                                : "bg-slate-950/30 text-slate-500"
                            }`}
                          >
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-2.5 py-2 font-mono">{cell}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {leftTab === "solutions" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {["javascript", "c", "python"].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setSolutionLang(k)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          solutionLang === k
                            ? "bg-indigo-600 border-indigo-400 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                        }`}
                      >
                        {k === "javascript" ? "JavaScript" : k === "c" ? "C Reference" : "Python"}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => copyCode(problem.solution[solutionLang])}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer"
                    >
                      <Copy size={12} /> Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => loadOptimalSolution(solutionLang)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      <Sparkles size={12} /> Load into IDE
                    </button>
                  </div>
                </div>

                <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs font-mono text-emerald-200 overflow-x-auto leading-relaxed">
                  {problem.solution[solutionLang]}
                </pre>

                <div className="text-[11px] text-slate-400 font-mono">
                  Optimal Complexity: Time {problem.approaches.optimal.time} · Space {problem.approaches.optimal.space}
                </div>
              </div>
            )}

            {leftTab === "quiz" && (
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Interview Trap Concept Check
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed">{problem.mcq.question}</p>
                <div className="space-y-2">
                  {problem.mcq.options.map((opt, idx) => {
                    const picked = selectedMcq === opt;
                    const correct = opt === problem.mcq.answer;
                    let cls = "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600";
                    if (selectedMcq !== null) {
                      if (correct) cls = "bg-emerald-950/50 border-emerald-500 text-emerald-200";
                      else if (picked) cls = "bg-rose-950/50 border-rose-500 text-rose-200";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedMcq(opt)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs leading-relaxed transition cursor-pointer ${cls}`}
                      >
                        <span className="font-mono font-bold mr-2">
                          ({String.fromCharCode(65 + idx)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedMcq !== null && (
                  <div className="rounded-xl bg-slate-950 border border-indigo-500/40 p-3 text-xs text-slate-300 leading-relaxed">
                    <span className="font-bold text-indigo-300">Why: </span>
                    {problem.mcq.explanation}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANE: Monaco IDE + Judge */}
        <section className={`${rightCols} rounded-2xl bg-slate-900/95 border border-slate-800 overflow-hidden shadow-xl flex flex-col`}>
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-800 bg-slate-950/70">
            <div className="flex flex-wrap items-center gap-1.5">
              {Object.entries(LANG_META).map(([k, meta]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLang(k)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    lang === k
                      ? "bg-indigo-600 border-indigo-400 text-white"
                      : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {meta.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-900 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setEditorFontSize((s) => Math.max(12, s - 1))}
                  className="px-1.5 py-1 hover:bg-slate-800 text-slate-300 cursor-pointer"
                  title="Decrease editor font size"
                >
                  A-
                </button>
                <span className="px-1.5 text-slate-400 border-x border-slate-700">{editorFontSize}</span>
                <button
                  type="button"
                  onClick={() => setEditorFontSize((s) => Math.min(18, s + 1))}
                  className="px-1.5 py-1 hover:bg-slate-800 text-slate-300 cursor-pointer"
                  title="Increase editor font size"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={() => loadOptimalSolution(lang)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-semibold border border-slate-700 cursor-pointer"
                title="Load verified reference solution"
              >
                <Sparkles size={12} /> Solution
              </button>
              <button
                type="button"
                onClick={resetStarter}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 cursor-pointer"
                title="Reset editor to starter stub"
              >
                <RotateCcw size={12} /> Reset
              </button>
              <button
                type="button"
                onClick={() => copyCode(code)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {!LANG_META[lang].live && (
            <div className="px-4 py-2 bg-amber-950/35 border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
              <span>
                <strong>Reference Mode:</strong> Study C/Python code here, then switch to{" "}
                <strong>JavaScript (Live Judge)</strong> to run automated tests.
              </span>
              <button
                type="button"
                onClick={() => setLang("javascript")}
                className="px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-200 font-bold hover:bg-amber-500/30 cursor-pointer"
              >
                Switch to JS Judge
              </button>
            </div>
          )}

          <div className="border-b border-slate-800">
            <Editor
              height={editorHeight}
              language={LANG_META[lang].monaco}
              theme="vs-dark"
              value={code}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                fontSize: editorFontSize,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                tabSize: 2,
                automaticLayout: true,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-950/90 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setConsoleTab("cases")}
                className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer ${
                  consoleTab === "cases" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Terminal size={13} /> Testcases
              </button>
              <button
                type="button"
                onClick={() => setConsoleTab("result")}
                className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer ${
                  consoleTab === "result" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Test Result
                {judgeOutput && !judgeOutput.compileError && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      judgeOutput.allPassed ? "bg-emerald-400" : "bg-rose-400"
                    }`}
                  />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => executeJudge(activeCaseTab === "custom" ? "custom" : "sample")}
                disabled={!LANG_META[lang].live}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 text-xs font-bold border border-slate-600 cursor-pointer transition"
                title="Run visible sample cases (Ctrl + Enter)"
              >
                <Play size={13} className="text-sky-400" />
                <span>{activeCaseTab === "custom" ? "Run Custom" : `Run Sample (${sampleCases.length})`}</span>
                <kbd className="hidden sm:inline text-[10px] px-1 py-0.2 rounded bg-slate-900 border border-slate-700 text-slate-400 font-mono">
                  Ctrl+↵
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => executeJudge("submit")}
                disabled={!LANG_META[lang].live}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold shadow-lg cursor-pointer transition"
                title="Submit against all sample & hidden edge cases (Ctrl + Shift + Enter)"
              >
                <Send size={13} />
                <span>Submit All ({problem.testCases.length})</span>
                <kbd className="hidden sm:inline text-[10px] px-1 py-0.2 rounded bg-emerald-700/70 border border-emerald-400/40 text-emerald-100 font-mono">
                  Ctrl+⇧+↵
                </kbd>
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-950/60 min-h-[210px] space-y-3 text-xs">
            {consoleTab === "cases" && (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {sampleCases.map((tc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveCaseTab(idx)}
                      className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                        activeCaseTab === idx
                          ? "bg-indigo-600/30 border-indigo-400 text-white font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {tc.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setActiveCaseTab("custom")}
                    className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                      activeCaseTab === "custom"
                        ? "bg-amber-600/30 border-amber-400 text-amber-200 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    + Custom Input
                  </button>
                </div>

                {activeCaseTab === "custom" ? (
                  <div className="space-y-2">
                    <div className="text-slate-400">
                      Enter function arguments array for{" "}
                      <code className="text-cyan-300 font-mono">{problem.fnName}(...)</code> as JSON:
                    </div>
                    <textarea
                      rows={3}
                      value={customArgsText}
                      onChange={(e) => setCustomArgsText(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 p-2.5 font-mono text-xs text-slate-100 focus:outline-none focus:border-indigo-400"
                    />
                    {customError && <div className="text-rose-400 font-mono">{customError}</div>}
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-2 font-mono">
                    <div>
                      <span className="text-slate-400">Input: </span>
                      <span className="text-sky-300">{sampleCases[activeCaseTab]?.inputDisplay}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Expected Output: </span>
                      <span className="text-emerald-300">{formatValue(sampleCases[activeCaseTab]?.expected)}</span>
                    </div>
                  </div>
                )}
              </>
            )}

            {consoleTab === "result" && (
              <>
                {!judgeOutput ? (
                  <div className="py-8 text-center text-slate-500">
                    Press <strong>Ctrl + Enter</strong> or click <strong>Run Sample</strong> to test your solution.
                  </div>
                ) : judgeOutput.compileError ? (
                  <div className="rounded-xl bg-rose-950/40 border border-rose-500/50 p-3.5 space-y-1">
                    <div className="font-bold text-rose-300 flex items-center gap-1.5">
                      <XCircle size={15} /> Syntax / Compilation Error
                    </div>
                    <pre className="text-rose-200 font-mono whitespace-pre-wrap pt-1">
                      {judgeOutput.compileError}
                    </pre>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 border ${
                        judgeOutput.allPassed
                          ? "bg-emerald-950/35 border-emerald-500/50 text-emerald-200"
                          : "bg-rose-950/35 border-rose-500/50 text-rose-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        {judgeOutput.allPassed ? (
                          <CheckCircle2 size={16} className="text-emerald-400" />
                        ) : (
                          <XCircle size={16} className="text-rose-400" />
                        )}
                        {judgeOutput.allPassed
                          ? judgeOutput.mode === "submit"
                            ? `Accepted! All ${judgeOutput.totalCount} Tests Passed`
                            : `Sample Tests Passed (${judgeOutput.passedCount}/${judgeOutput.totalCount})`
                          : `Wrong Answer / Error (${judgeOutput.passedCount}/${judgeOutput.totalCount} Passed)`}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] opacity-80">
                          Time: {problem.approaches.optimal.time} · Space: {problem.approaches.optimal.space}
                        </span>
                        {judgeOutput.allPassed && judgeOutput.mode === "submit" && nextUnsolved && (
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/dsa/topic/${nextUnsolved.moduleSlug}/${nextUnsolved.topicIndex}`)
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Next Unsolved #{nextUnsolved.id} <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {judgeOutput.results.map((r, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveResultCase(idx)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                            activeResultCase === idx
                              ? "border-indigo-400 bg-slate-800 text-white font-bold"
                              : "border-slate-800 bg-slate-900/80 text-slate-300"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${r.passed ? "bg-emerald-400" : "bg-rose-400"}`}
                          />
                          {r.label}
                          {r.isHidden ? " (Hidden)" : ""}
                        </button>
                      ))}
                    </div>

                    {judgeOutput.results[activeResultCase] && (
                      <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-2 font-mono">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>{judgeOutput.results[activeResultCase].label}</span>
                          <span>Runtime: {judgeOutput.results[activeResultCase].runtimeMs} ms</span>
                        </div>
                        <div>
                          <span className="text-slate-400">Input: </span>
                          <span className="text-sky-300">{judgeOutput.results[activeResultCase].inputDisplay}</span>
                        </div>
                        {judgeOutput.results[activeResultCase].error ? (
                          <div className="text-rose-300">
                            Runtime Error: {judgeOutput.results[activeResultCase].error}
                          </div>
                        ) : (
                          <>
                            <div>
                              <span className="text-slate-400">Your Output: </span>
                              <span
                                className={
                                  judgeOutput.results[activeResultCase].passed ? "text-emerald-300" : "text-rose-300"
                                }
                              >
                                {formatValue(judgeOutput.results[activeResultCase].actual)}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-400">Expected: </span>
                              <span className="text-emerald-300">
                                {formatValue(judgeOutput.results[activeResultCase].expected)}
                              </span>
                            </div>
                          </>
                        )}
                        {judgeOutput.results[activeResultCase].logs.length > 0 && (
                          <div className="pt-1 border-t border-slate-800">
                            <div className="text-slate-400 mb-0.5">stdout:</div>
                            <pre className="text-amber-200 whitespace-pre-wrap">
                              {judgeOutput.results[activeResultCase].logs.join("\n")}
                            </pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
