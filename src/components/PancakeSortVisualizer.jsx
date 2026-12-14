import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Shuffle,
  BookOpen,
  Code2,
  Terminal,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Hand,
  Undo2,
  Copy,
  Check,
  Sliders,
  Lightbulb,
  Table2,
  ArrowRight,
  Keyboard,
} from "lucide-react";
import FAQTemplate from "../common/FAQTemplate";
import {
  PANCAKE_PRESETS,
  PANCAKE_PSEUDOCODE,
  PANCAKE_RULES,
  PANCAKE_C_CODE,
  PANCAKE_WORKED_WALKTHROUGH,
  PANCAKE_BOUND_ROWS,
  PANCAKE_FAQS,
  flipPrefix,
  isStackSorted,
  suggestNextManualFlip,
  generatePancakeSteps,
} from "./pancake-sorting/pancakeSortEngine";

export default function PancakeSortVisualizer() {
  const [presetKey, setPresetKey] = useState("classic");
  const [initialStack, setInitialStack] = useState(PANCAKE_PRESETS.classic.values);
  const [customText, setCustomText] = useState(PANCAKE_PRESETS.classic.values.join(", "));
  const [customError, setCustomError] = useState("");
  const [order, setOrder] = useState("asc"); // 'asc' (smallest top) | 'desc' (largest top)

  // Mode: 'auto' (Step-by-step Algorithm) | 'manual' (Interactive User Spatula Practice)
  const [mode, setMode] = useState("auto");

  // Auto stepper state
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(850);

  // Manual challenge state
  const [manualHistory, setManualHistory] = useState([PANCAKE_PRESETS.classic.values]);
  const [hoveredK, setHoveredK] = useState(null);
  const [manualHint, setManualHint] = useState(null);

  // Right studio tab & copy feedback
  const [rightTab, setRightTab] = useState("rules"); // 'rules' | 'trace' | 'c_code'
  const [copiedC, setCopiedC] = useState(false);

  useEffect(() => {
    document.title = "Pancake Sorting Algorithm Visualizer | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  const steps = useMemo(
    () => generatePancakeSteps(initialStack, order),
    [initialStack, order]
  );

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
    setManualHistory([initialStack]);
    setManualHint(null);
  }, [initialStack, order]);

  useEffect(() => {
    if (mode !== "auto" || !isPlaying || steps.length <= 1) return undefined;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [mode, isPlaying, stepIdx, steps.length, speedMs]);

  // Keyboard shortcuts for fast convenience in Auto Stepper mode
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (mode !== "auto") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((i) => Math.min(steps.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((i) => Math.max(0, i - 1));
      } else if (e.key === " ") {
        e.preventDefault();
        setStepIdx((i) => (i >= steps.length - 1 ? 0 : i));
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === "r") {
        setIsPlaying(false);
        setStepIdx(0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, steps.length]);

  const currentStep = steps[Math.min(stepIdx, Math.max(0, steps.length - 1))] || null;

  // Derived stack & bounds depending on Auto vs Manual mode
  const manualStack = manualHistory[manualHistory.length - 1] || initialStack;
  const manualFlips = Math.max(0, manualHistory.length - 1);
  const manualSorted = isStackSorted(manualStack, order);

  const displayStack = mode === "auto" ? currentStep?.stack || initialStack : manualStack;
  const maxVal = Math.max(1, ...displayStack);
  const minVal = Math.min(...displayStack);
  const worstCaseBound = Math.max(0, 2 * displayStack.length - 3);
  const optimalFlipsUsed = steps.length > 0 ? steps[steps.length - 1].flipsCount : 0;

  const applyNewStack = (vals, labelKey = "custom") => {
    setPresetKey(labelKey);
    setInitialStack(vals);
    setCustomText(vals.join(", "));
    setCustomError("");
  };

  const handleSelectPreset = (key) => {
    const p = PANCAKE_PRESETS[key];
    if (!p) return;
    applyNewStack([...p.values], key);
  };

  const handleRandomize = () => {
    const len = 7;
    const pool = Array.from({ length: len }, (_, i) => i + 1);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    applyNewStack(pool, "random");
  };

  const handleApplyCustom = (e) => {
    e.preventDefault();
    const nums = customText
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);

    if (nums.length < 2 || nums.length > 10 || nums.some((n) => !Number.isFinite(n) || n <= 0)) {
      setCustomError("Enter 2 to 10 positive numbers (e.g., 5, 2, 7, 1, 6, 3).");
      return;
    }
    applyNewStack(nums, "custom");
  };

  const handleManualFlip = (k) => {
    if (k === 0) return;
    const next = flipPrefix(manualStack, k);
    setManualHistory((prev) => [...prev, next]);
    setManualHint(null);
  };

  const handleRequestHint = () => {
    const suggestion = suggestNextManualFlip(manualStack, order);
    setManualHint(suggestion);
  };

  const handleCopyC = async () => {
    try {
      await navigator.clipboard?.writeText(PANCAKE_C_CODE);
      setCopiedC(true);
      setTimeout(() => setCopiedC(false), 2000);
    } catch {
      // Ignore clipboard denial
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Header */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/35 border border-amber-500/30 p-5 sm:p-7 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DSA TOOLS · PREFIX REVERSAL SORTING (&lt;= 2N - 3 FLIPS)</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Pancake Sorting <span className="text-amber-400">Algorithm Visualizer</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
                Sort a messy stack of pancakes using ONLY one legal spatula move:{" "}
                <code className="text-amber-300 font-mono">flip(k)</code> reverses the top prefix{" "}
                <code className="text-cyan-300 font-mono">[0..k]</code>. Step through the 2-flip algorithm with live before/after diffs or flip pancakes yourself!
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMode("auto");
                  setIsPlaying(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  mode === "auto"
                    ? "bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20"
                    : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                Algorithm Stepper
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("manual");
                  setIsPlaying(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  mode === "manual"
                    ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/20"
                    : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Hand className="w-3.5 h-3.5" />
                Manual Spatula Practice
              </button>
            </div>
          </div>

          {/* Presets & Stack Input Bar */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-col xl:flex-row xl:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {Object.values(PANCAKE_PRESETS).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p.id)}
                  className={`px-3 py-1.5 rounded-xl font-semibold border transition cursor-pointer ${
                    presetKey === p.id
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleRandomize}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5 text-amber-400" />
                Random
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <form onSubmit={handleApplyCustom} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="5, 2, 7, 1, 6"
                  aria-label="Custom pancake sizes"
                  className="w-40 sm:w-48 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white focus:border-amber-400 outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold cursor-pointer"
                >
                  Set Stack
                </button>
              </form>

              <button
                type="button"
                onClick={() => setOrder((o) => (o === "asc" ? "desc" : "asc"))}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 font-mono font-bold cursor-pointer"
              >
                {order === "asc" ? "Goal: Smallest Top → Largest Bottom" : "Goal: Largest Top → Smallest Bottom"}
              </button>
            </div>
          </div>

          {customError && (
            <p className="text-xs text-rose-300 font-semibold">{customError}</p>
          )}
        </header>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Playback + Interactive Pancake Plate + Array Trace */}
          <div className="lg:col-span-7 space-y-4">
            {/* Controls Bar + Scrubber */}
            <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-4 space-y-3">
              {mode === "auto" ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx(0);
                        }}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                        title="Reset to Step 1 (R)"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={stepIdx <= 0}
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx((i) => Math.max(0, i - 1));
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-white cursor-pointer"
                      >
                        <SkipBack className="w-3.5 h-3.5" /> Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (stepIdx >= steps.length - 1) setStepIdx(0);
                          setIsPlaying((p) => !p);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? "Pause" : "Play"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={stepIdx >= steps.length - 1}
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx((i) => Math.min(steps.length - 1, i + 1));
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-white cursor-pointer"
                      >
                        Next <SkipForward className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-amber-300 font-bold">
                        Step {stepIdx + 1} / {steps.length}
                      </span>
                      <Sliders className="w-3.5 h-3.5 text-slate-400 ml-1" />
                      {[
                        { label: "0.5x", ms: 1300 },
                        { label: "1x", ms: 850 },
                        { label: "2x", ms: 380 },
                      ].map((sp) => (
                        <button
                          key={sp.ms}
                          type="button"
                          onClick={() => setSpeedMs(sp.ms)}
                          className={`px-2 py-1 rounded-lg border cursor-pointer ${
                            speedMs === sp.ms
                              ? "bg-amber-500 text-slate-950 font-bold border-amber-400"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {sp.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step Progress Scrubber + Keyboard Tip */}
                  <div className="flex items-center gap-3 pt-1">
                    <input
                      type="range"
                      min={0}
                      max={Math.max(0, steps.length - 1)}
                      value={stepIdx}
                      onChange={(e) => {
                        setIsPlaying(false);
                        setStepIdx(Number(e.target.value));
                      }}
                      aria-label="Scrub through Pancake Sort steps"
                      className="flex-1 accent-amber-400 cursor-pointer"
                    />
                    <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                      <Keyboard className="w-3 h-3 text-cyan-400" />
                      ← / → Step · Space Play
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      disabled={manualHistory.length <= 1}
                      onClick={() => {
                        setManualHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
                        setManualHint(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 font-bold cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" /> Undo Flip
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setManualHistory([initialStack]);
                        setManualHint(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset Stack
                    </button>
                    {!manualSorted && (
                      <button
                        type="button"
                        onClick={handleRequestHint}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 font-bold cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" /> Hint Next Flip
                      </button>
                    )}
                  </div>
                  <div className="text-xs font-mono">
                    <span className="text-emerald-300 font-bold">Your Flips: {manualFlips}</span>
                    <span className="text-slate-400 ml-2">(Optimal: {optimalFlipsUsed})</span>
                  </div>
                </div>
              )}
            </div>

            {/* Live Explanation / Manual Hint Card */}
            {mode === "auto" && currentStep ? (
              <div className="rounded-2xl bg-gradient-to-r from-amber-950/50 to-slate-900 border border-amber-500/40 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{currentStep.title}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950 border border-amber-500/40 text-[11px] font-mono text-amber-300">
                    {currentStep.ruleApplied}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{currentStep.explanation}</p>

                {currentStep.beforePrefix && currentStep.afterPrefix && (
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      Before: [{currentStep.beforePrefix.join(", ")}]
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-950/70 border border-cyan-500/40 text-cyan-200 font-bold">
                      After flip({currentStep.spatulaIdx}): [{currentStep.afterPrefix.join(", ")}]
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div
                className={`rounded-2xl p-4 border space-y-1.5 ${
                  manualSorted
                    ? "bg-emerald-950/50 border-emerald-500/50 text-emerald-200"
                    : "bg-slate-900 border-cyan-500/30 text-slate-200"
                }`}
              >
                <div className="text-xs sm:text-sm flex items-center gap-2">
                  {manualSorted ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> : <Hand className="w-5 h-5 text-cyan-400 shrink-0" />}
                  <span>
                    {manualSorted
                      ? `Awesome! You sorted the stack in ${manualFlips} flips (Algorithm optimal = ${optimalFlipsUsed}, Worst-case bound = ${worstCaseBound}).`
                      : "Click any pancake (index k >= 1) below to slide your spatula beneath it and reverse top prefix [0..k]!"}
                  </span>
                </div>
                {manualHint && !manualSorted && (
                  <div className="text-xs text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-xl px-3 py-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 shrink-0" />
                    <span>{manualHint.reason}</span>
                  </div>
                )}
              </div>
            )}

            {/* Pancake Stack Visual Plate */}
            <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Index 0 = TOP OF STACK (Spatula enters from top)</span>
                <span>
                  Flips: <strong className="text-amber-300">{mode === "auto" ? currentStep?.flipsCount || 0 : manualFlips}</strong> / Bound {worstCaseBound}
                </span>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col items-center space-y-2 relative">
                {displayStack.map((val, idx) => {
                  const pct =
                    maxVal === minVal
                      ? 65
                      : 34 + Math.round(((val - minVal) / (maxVal - minVal)) * 58);

                  const isLockedBottom =
                    mode === "auto" && currentStep && idx >= currentStep.currSize;
                  const isTarget = mode === "auto" && currentStep?.targetIdx === idx;
                  const isManualHint = mode === "manual" && manualHint?.k === idx;
                  const activeSpatulaK =
                    mode === "auto" ? currentStep?.spatulaIdx : hoveredK;
                  const insidePrefixFlip =
                    activeSpatulaK !== null && activeSpatulaK !== undefined && idx <= activeSpatulaK;

                  return (
                    <React.Fragment key={`${idx}-${val}`}>
                      <motion.button
                        layout
                        type="button"
                        disabled={mode === "auto" || idx === 0}
                        onMouseEnter={() => mode === "manual" && idx > 0 && setHoveredK(idx)}
                        onMouseLeave={() => mode === "manual" && setHoveredK(null)}
                        onClick={() => mode === "manual" && handleManualFlip(idx)}
                        style={{ width: `${pct}%` }}
                        className={`relative h-11 rounded-full border-2 flex items-center justify-between px-4 transition-colors shadow-md ${
                          isLockedBottom
                            ? "bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 border-emerald-400 text-white"
                            : isManualHint
                            ? "bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 border-white text-slate-950 ring-2 ring-amber-300"
                            : isTarget
                            ? "bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 border-yellow-300 text-slate-950 ring-2 ring-yellow-300/40"
                            : insidePrefixFlip
                            ? "bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 border-cyan-400 text-white"
                            : "bg-gradient-to-r from-amber-900/90 via-amber-800/90 to-amber-900/90 border-amber-500/60 text-amber-100"
                        } ${mode === "manual" && idx > 0 ? "cursor-pointer hover:brightness-110" : "cursor-default"}`}
                      >
                        <span className="text-[11px] font-mono opacity-80">[{idx}]</span>
                        <span className="text-sm font-extrabold font-mono">Size {val}</span>
                        <span className="text-[10px] font-mono font-bold">
                          {isLockedBottom
                            ? "LOCKED ✓"
                            : isManualHint
                            ? `HINT: flip(${idx})`
                            : isTarget
                            ? "TARGET"
                            : mode === "manual" && idx > 0
                            ? `flip(${idx})`
                            : ""}
                        </span>
                      </motion.button>

                      {/* Spatula Divider Line directly below index k */}
                      {activeSpatulaK === idx && (
                        <div className="w-full flex items-center gap-2 py-0.5">
                          <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-cyan-300 rounded-full" />
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 font-mono text-[10px] font-extrabold shrink-0">
                            SPATULA flip(0..{idx}) ▲ REVERSE ABOVE
                          </span>
                          <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-cyan-400 to-cyan-300 rounded-full" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}

                {/* Serving Platter */}
                <div className="w-[92%] h-3 mt-2 rounded-b-2xl bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700 border-t border-slate-400/50 shadow-lg" />
              </div>

              {/* Synchronized C Array Strip */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
                <div className="text-xs font-mono text-cyan-300 font-bold">
                  Array Representation `arr[0..{displayStack.length - 1}]` (Top = Index 0):
                </div>
                <div className="flex flex-wrap gap-2">
                  {displayStack.map((val, idx) => {
                    const activeK = mode === "auto" ? currentStep?.spatulaIdx : hoveredK;
                    const inSlice = activeK !== null && activeK !== undefined && idx <= activeK;
                    return (
                      <div
                        key={idx}
                        className={`px-3 py-1.5 rounded-xl border font-mono text-xs flex flex-col items-center ${
                          inSlice
                            ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                            : "bg-slate-900 border-slate-700 text-slate-300"
                        }`}
                      >
                        <span className="text-[10px] text-slate-400">[{idx}]</span>
                        <span>{val}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Rules, Synchronized Pseudocode & C Code */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-2xl h-full">
              {/* Tabs */}
              <div className="flex gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setRightTab("rules")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "rules" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" /> Rules &amp; Guide
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab("trace")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "trace" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" /> Code &amp; Trace
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab("c_code")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "c_code" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" /> C Code
                </button>
              </div>

              {/* TAB 1: RULES & COMPLEXITY */}
              {rightTab === "rules" && (
                <div className="space-y-4 overflow-y-auto max-h-[680px] pr-1">
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Time</div>
                      <div className="text-white font-bold mt-1">O(n²)</div>
                    </div>
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Space</div>
                      <div className="text-emerald-300 font-bold mt-1">O(1) In-Place</div>
                    </div>
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Max Flips</div>
                      <div className="text-amber-300 font-bold mt-1">&lt;= 2n - 3</div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" /> Core Pancake Sorting Rules
                    </h3>
                    {PANCAKE_RULES.map((rule, idx) => (
                      <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-1">
                        <div className="text-xs font-bold text-amber-300">
                          {idx + 1}. {rule.title}
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{rule.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-indigo-950/35 border border-indigo-500/30 p-4 text-xs space-y-1.5">
                    <div className="font-bold text-indigo-300">Intuition: Selection Sort Without Swaps!</div>
                    <p className="text-slate-300 leading-relaxed">
                      Normal Selection Sort finds the maximum and performs 1 direct swap <code className="font-mono text-cyan-300">swap(arr[i], arr[max])</code>. Because a spatula can ONLY flip a top prefix <code className="font-mono text-amber-300">[0..k]</code>, Pancake Sort takes 2 flips per element (lift to Top 0, drop to Bottom) instead of 1 swap!
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: SYNCHRONIZED PSEUDOCODE & STEP LOG */}
              {rightTab === "trace" && (
                <div className="space-y-4 overflow-y-auto max-h-[680px] pr-1">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Synchronized Algorithm Pseudocode
                    </h3>
                    <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs space-y-1">
                      {PANCAKE_PSEUDOCODE.map((line, i) => {
                        const lineNum = i + 1;
                        const active = mode === "auto" && currentStep?.activeLine === lineNum;
                        return (
                          <div
                            key={lineNum}
                            className={`px-2.5 py-1 rounded-lg ${
                              active
                                ? "bg-amber-500/20 border border-amber-400/60 text-amber-200 font-bold"
                                : "text-slate-400"
                            }`}
                          >
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Execution Trace ({steps.length} Steps)
                    </h3>
                    <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                      {steps.map((st, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setMode("auto");
                            setIsPlaying(false);
                            setStepIdx(idx);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs cursor-pointer ${
                            mode === "auto" && idx === stepIdx
                              ? "bg-amber-950/70 border-amber-400/60 text-white"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          <div className="font-bold flex justify-between">
                            <span>#{idx + 1}: {st.title}</span>
                            <span className="font-mono text-amber-400">Flips: {st.flipsCount}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: C CODE */}
              {rightTab === "c_code" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-400">pancake_sort.c (ANSI C)</span>
                    <button
                      type="button"
                      onClick={handleCopyC}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
                    >
                      {copiedC ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedC ? "Copied" : "Copy C Code"}
                    </button>
                  </div>
                  <pre className="rounded-2xl bg-slate-950 border border-slate-800 p-4 text-[11px] font-mono text-cyan-200 overflow-auto max-h-[600px] leading-relaxed">
                    {PANCAKE_C_CODE}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Rich Descriptive Learning Section Below Visualizer */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Worked Paper Walkthrough */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Table2 className="w-5 h-5 text-amber-400" /> Worked Paper Example: Sorting `[3, 5, 2, 1, 4]`
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Follow every prefix flip step by step — notice how 5 settles at slot [4], then 4 at [3], then 3 at [2].
              </p>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-amber-300 border-b border-slate-800">
                  <th className="p-2.5">Round</th>
                  <th className="p-2.5">Stack State</th>
                  <th className="p-2.5">Move</th>
                  <th className="p-2.5">Explanation</th>
                </tr>
              </thead>
              <tbody>
                {PANCAKE_WORKED_WALKTHROUGH.map((row) => (
                  <tr key={row.round} className="border-b border-slate-800/80 text-slate-200">
                    <td className="p-2.5 font-mono font-bold text-cyan-300">{row.round}</td>
                    <td className="p-2.5 font-mono text-white whitespace-nowrap">{row.stack}</td>
                    <td className="p-2.5 font-mono text-emerald-300 whitespace-nowrap">{row.move}</td>
                    <td className="p-2.5 text-slate-300">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Worst-Case Flip Bounds Table */}
          <div className="lg:col-span-5 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">Flip Bounds Comparison</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Standard <code className="text-amber-300 font-mono">2n - 3</code> bound vs Gates–Papadimitriou 1979 bound vs Selection swaps.
              </p>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                  <th className="p-2.5">n</th>
                  <th className="p-2.5">2n - 3 Max</th>
                  <th className="p-2.5">(5n+5)/3</th>
                  <th className="p-2.5">Sel. Swaps</th>
                </tr>
              </thead>
              <tbody>
                {PANCAKE_BOUND_ROWS.map((r) => (
                  <tr key={r.n} className="border-b border-slate-800/80 text-slate-300">
                    <td className="p-2.5 font-mono font-bold text-white">{r.n}</td>
                    <td className="p-2.5 font-mono text-amber-300 font-bold">{r.standardMax}</td>
                    <td className="p-2.5 font-mono text-indigo-300">{r.gatesMax}</td>
                    <td className="p-2.5 font-mono text-emerald-300">{r.selectionSwaps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              In computational biology, <strong>Burnt Pancake Sorting</strong> models signed genome reversal distances between related species!
            </p>
          </div>
        </section>

        {/* Interactive Exam Check FAQs */}
        <section>
          <FAQTemplate
            title="Pancake Sorting Mastery Check (6 Exam Questions)"
            subtitle="Test your understanding of prefix reversals, flip bounds, and complexity"
            questions={PANCAKE_FAQS}
            showPrint={false}
          />
        </section>
      </div>
    </div>
  );
}
