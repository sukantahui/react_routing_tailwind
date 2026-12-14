import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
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
  Layers,
  AlertTriangle,
  Keyboard,
} from "lucide-react";
import FAQTemplate from "../common/FAQTemplate";
import {
  HANOI_PSEUDOCODE,
  HANOI_RULES,
  HANOI_C_CODE,
  HANOI_WORKED_TABLE,
  HANOI_GROWTH_ROWS,
  HANOI_FAQS,
  createInitialPegs,
  getAuxPeg,
  isValidHanoiMove,
  applyHanoiMove,
  isHanoiSolved,
  suggestNextHanoiMove,
  generateHanoiSteps,
} from "./tower-of-hanoi/hanoiEngine";

const DISK_PALETTES = [
  "from-cyan-400 to-sky-500 border-cyan-200 text-slate-950",
  "from-emerald-400 to-teal-500 border-emerald-200 text-slate-950",
  "from-amber-400 to-orange-500 border-amber-200 text-slate-950",
  "from-indigo-400 to-violet-500 border-indigo-200 text-white",
  "from-rose-400 to-pink-500 border-rose-200 text-white",
  "from-lime-400 to-green-500 border-lime-200 text-slate-950",
  "from-fuchsia-400 to-purple-600 border-fuchsia-200 text-white",
];

export default function TowerOfHanoiVisualizer() {
  const [diskCount, setDiskCount] = useState(3);
  const [srcPeg, setSrcPeg] = useState("A");
  const [dstPeg, setDstPeg] = useState("C");

  // Mode: 'auto' | 'manual'
  const [mode, setMode] = useState("auto");

  // Auto Stepper state
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(750);

  // Manual Disk Play state
  const [manualHistory, setManualHistory] = useState(() => [createInitialPegs(3, "A")]);
  const [liftedPeg, setLiftedPeg] = useState(null);
  const [manualRuleAlert, setManualRuleAlert] = useState("");
  const [manualHint, setManualHint] = useState(null);

  // Right panel tabs & copy state
  const [rightTab, setRightTab] = useState("rules"); // 'rules' | 'stack' | 'c_code'
  const [copiedC, setCopiedC] = useState(false);

  useEffect(() => {
    document.title = "Tower of Hanoi Algorithm Visualizer | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  const auxPeg = useMemo(() => getAuxPeg(srcPeg, dstPeg), [srcPeg, dstPeg]);

  const steps = useMemo(
    () => generateHanoiSteps(diskCount, srcPeg, dstPeg),
    [diskCount, srcPeg, dstPeg]
  );

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
    setManualHistory([createInitialPegs(diskCount, srcPeg)]);
    setLiftedPeg(null);
    setManualRuleAlert("");
    setManualHint(null);
  }, [diskCount, srcPeg, dstPeg]);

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

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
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
  const optimalTotalMoves = Math.pow(2, diskCount) - 1;

  const manualPegs = manualHistory[manualHistory.length - 1];
  const manualMoves = Math.max(0, manualHistory.length - 1);
  const manualSolved = isHanoiSolved(manualPegs, diskCount, dstPeg);

  const displayPegs = mode === "auto" ? currentStep?.pegs || createInitialPegs(diskCount, srcPeg) : manualPegs;

  const handlePegClickManual = (pegName) => {
    if (mode !== "manual" || manualSolved) return;
    setManualRuleAlert("");

    if (!liftedPeg) {
      if (manualPegs[pegName].length === 0) {
        setManualRuleAlert(`Peg ${pegName} is empty — click a peg containing at least one disk.`);
        return;
      }
      setLiftedPeg(pegName);
      return;
    }

    if (liftedPeg === pegName) {
      setLiftedPeg(null);
      return;
    }

    const check = isValidHanoiMove(manualPegs, liftedPeg, pegName);
    if (!check.ok) {
      setManualRuleAlert(check.reason);
      setLiftedPeg(null);
      return;
    }

    const { nextPegs } = applyHanoiMove(manualPegs, liftedPeg, pegName);
    setManualHistory((prev) => [...prev, nextPegs]);
    setLiftedPeg(null);
    setManualHint(null);
  };

  const handleRequestHint = () => {
    const suggestion = suggestNextHanoiMove(manualPegs, diskCount, dstPeg);
    setManualHint(suggestion);
    setManualRuleAlert("");
  };

  const handleChangeSrc = (newSrc) => {
    setSrcPeg(newSrc);
    if (newSrc === dstPeg) {
      setDstPeg(["A", "B", "C"].find((p) => p !== newSrc) || "C");
    }
  };

  const handleChangeDst = (newDst) => {
    setDstPeg(newDst);
    if (newDst === srcPeg) {
      setSrcPeg(["A", "B", "C"].find((p) => p !== newDst) || "A");
    }
  };

  const handleCopyC = async () => {
    try {
      await navigator.clipboard?.writeText(HANOI_C_CODE);
      setCopiedC(true);
      setTimeout(() => setCopiedC(false), 2000);
    } catch {
      // Ignore clipboard denial
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/50 border border-indigo-500/30 p-5 sm:p-7 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DSA TOOLS · RECURSION STUDIO (2^N - 1 MOVES)</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Tower of Hanoi <span className="text-cyan-400">Algorithm Visualizer</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
                Move all disks from Source Peg to Target Peg following the strict{" "}
                <strong className="text-amber-300">Larger-Never-On-Smaller</strong> rule. Inspect live recursion call stack frames step by step or solve the tower manually!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMode("auto");
                  setIsPlaying(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  mode === "auto"
                    ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-500/20"
                    : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                Recursive Stepper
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
                Manual Disk Play
              </button>
            </div>
          </div>

          {/* Disk & Peg Config Strip */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-mono font-bold">Disks (n):</span>
              {[2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setDiskCount(n)}
                  className={`px-3 py-1.5 rounded-xl font-mono font-bold border transition cursor-pointer ${
                    diskCount === n
                      ? "bg-cyan-500 text-slate-950 border-cyan-400"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {n} ({Math.pow(2, n) - 1})
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono">
              <label className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5">
                <span className="text-slate-400">Source:</span>
                <select
                  value={srcPeg}
                  onChange={(e) => handleChangeSrc(e.target.value)}
                  className="bg-transparent text-cyan-300 font-bold outline-none cursor-pointer"
                  aria-label="Source Peg"
                >
                  {["A", "B", "C"].map((p) => (
                    <option key={p} value={p} className="bg-slate-900">Peg {p}</option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5">
                <span className="text-slate-400">Target:</span>
                <select
                  value={dstPeg}
                  onChange={(e) => handleChangeDst(e.target.value)}
                  className="bg-transparent text-emerald-300 font-bold outline-none cursor-pointer"
                  aria-label="Target Peg"
                >
                  {["A", "B", "C"].map((p) => (
                    <option key={p} value={p} className="bg-slate-900">Peg {p}</option>
                  ))}
                </select>
              </label>

              <span className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-300">
                Aux: Peg {auxPeg}
              </span>
            </div>
          </div>
        </header>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left 7 cols: Controls + Peg Canvas */}
          <div className="lg:col-span-7 space-y-4">
            {/* Playback / Manual Bar */}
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
                        title="Reset (R)"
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
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold cursor-pointer"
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
                      <span className="text-cyan-300 font-bold">
                        Move {currentStep?.moveNum ?? 0} / {optimalTotalMoves}
                      </span>
                      <Sliders className="w-3.5 h-3.5 text-slate-400 ml-1" />
                      {[
                        { label: "0.5x", ms: 1200 },
                        { label: "1x", ms: 750 },
                        { label: "2x", ms: 340 },
                        { label: "4x", ms: 140 },
                      ].map((sp) => (
                        <button
                          key={sp.ms}
                          type="button"
                          onClick={() => setSpeedMs(sp.ms)}
                          className={`px-2 py-1 rounded-lg border cursor-pointer ${
                            speedMs === sp.ms
                              ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {sp.label}
                        </button>
                      ))}
                    </div>
                  </div>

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
                      aria-label="Scrub through Tower of Hanoi moves"
                      className="flex-1 accent-cyan-400 cursor-pointer"
                    />
                    <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                      <Keyboard className="w-3 h-3 text-cyan-400" />
                      ← / → Move · Space Play
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={manualHistory.length <= 1}
                      onClick={() => {
                        setManualHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
                        setLiftedPeg(null);
                        setManualRuleAlert("");
                        setManualHint(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 font-bold cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" /> Undo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setManualHistory([createInitialPegs(diskCount, srcPeg)]);
                        setLiftedPeg(null);
                        setManualRuleAlert("");
                        setManualHint(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                    {!manualSolved && (
                      <button
                        type="button"
                        onClick={handleRequestHint}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 font-bold cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" /> Hint Next Move
                      </button>
                    )}
                  </div>
                  <div className="font-mono">
                    <span className="text-emerald-300 font-bold">Your Moves: {manualMoves}</span>
                    <span className="text-slate-400 ml-2">(Optimal = {optimalTotalMoves})</span>
                  </div>
                </div>
              )}
            </div>

            {/* Live Explanation / Manual Rule Alert Card */}
            {mode === "auto" && currentStep ? (
              <div className="min-h-[86px] rounded-2xl bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-500/40 p-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{currentStep.title}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950 border border-cyan-500/40 text-[11px] font-mono text-cyan-300">
                    {currentStep.ruleApplied}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{currentStep.explanation}</p>
              </div>
            ) : (
              <div
                className={`min-h-[86px] rounded-2xl p-4 border space-y-1.5 ${
                  manualRuleAlert
                    ? "bg-rose-950/60 border-rose-500/50 text-rose-200"
                    : manualSolved
                    ? "bg-emerald-950/50 border-emerald-500/50 text-emerald-200"
                    : "bg-slate-900 border-cyan-500/30 text-slate-200"
                }`}
              >
                <div className="text-xs sm:text-sm flex items-center gap-2">
                  {manualRuleAlert ? (
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                  ) : manualSolved ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Hand className="w-5 h-5 text-cyan-400 shrink-0" />
                  )}
                  <span>
                    {manualRuleAlert
                      ? manualRuleAlert
                      : manualSolved
                      ? `Tower Solved on Peg ${dstPeg} in ${manualMoves} moves (Optimal = ${optimalTotalMoves})!`
                      : liftedPeg
                      ? `Lifted top Disk ${manualPegs[liftedPeg][manualPegs[liftedPeg].length - 1]} from Peg ${liftedPeg} — click destination Peg!`
                      : `Click Peg ${srcPeg} (or any non-empty peg) to lift its topmost disk, then click Target Peg.`}
                  </span>
                </div>
                {manualHint && !manualSolved && (
                  <div className="text-xs text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-xl px-3 py-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 shrink-0" />
                    <span>{manualHint.reason}</span>
                  </div>
                )}
              </div>
            )}

            {/* 3-Peg Interactive Visual Stage */}
            <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-3 shadow-2xl">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-6">
                <div className="grid grid-cols-3 gap-3 sm:gap-5 items-end min-h-[280px]">
                  {["A", "B", "C"].map((pegName) => {
                    const stack = displayPegs[pegName] || [];
                    const role =
                      pegName === srcPeg ? "SOURCE" : pegName === dstPeg ? "TARGET" : "AUX";
                    const isAutoFrom = mode === "auto" && currentStep?.fromPeg === pegName;
                    const isAutoTo = mode === "auto" && currentStep?.toPeg === pegName;
                    const isLifted = mode === "manual" && liftedPeg === pegName;
                    const isHintFrom = mode === "manual" && manualHint?.from === pegName;
                    const isHintTo = mode === "manual" && manualHint?.to === pegName;

                    return (
                      <button
                        key={pegName}
                        type="button"
                        onClick={() => handlePegClickManual(pegName)}
                        className={`relative flex flex-col items-center justify-end h-[265px] rounded-2xl p-2 border transition ${
                          mode === "manual" ? "cursor-pointer hover:bg-slate-900/70" : "cursor-default"
                        } ${
                          isLifted || isHintFrom
                            ? "border-amber-400 bg-amber-950/20"
                            : isAutoTo || isHintTo
                            ? "border-emerald-400 bg-emerald-950/20"
                            : isAutoFrom
                            ? "border-rose-400/60 bg-rose-950/15"
                            : "border-slate-800/80 bg-slate-900/20"
                        }`}
                      >
                        {/* Top Role / Move Badge */}
                        <div className="absolute top-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono">
                          <span
                            className={`px-2 py-0.5 rounded font-bold ${
                              role === "SOURCE"
                                ? "bg-cyan-500/20 text-cyan-300"
                                : role === "TARGET"
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {role}
                          </span>
                          {(isAutoFrom || isAutoTo || isHintFrom || isHintTo) && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-950 text-white font-bold">
                              {isAutoFrom || isHintFrom ? "FROM ▲" : "TO ▼"}
                            </span>
                          )}
                        </div>

                        {/* Vertical Rod */}
                        <div className="relative w-full flex-1 flex flex-col-reverse items-center pt-8 pb-2">
                          <div className="absolute top-7 bottom-2 w-2.5 rounded-t-full bg-gradient-to-b from-slate-500 via-slate-600 to-slate-700 shadow-inner pointer-events-none" />

                          {/* Disks bottom-to-top */}
                          <div className="relative z-10 w-full flex flex-col-reverse items-center gap-1.5">
                            {stack.map((diskSize, idx) => {
                              const isTopDisk = idx === stack.length - 1;
                              const widthPct = 28 + Math.round((diskSize / Math.max(1, diskCount)) * 64);
                              const palette = DISK_PALETTES[(diskSize - 1) % DISK_PALETTES.length];
                              const isMovedDisk =
                                mode === "auto" && isAutoTo && isTopDisk && currentStep?.movedDisk === diskSize;
                              const isManuallyLifted = isLifted && isTopDisk;

                              return (
                                <motion.div
                                  key={diskSize}
                                  style={{ width: `${widthPct}%` }}
                                  initial={isMovedDisk ? { y: -16, opacity: 0.75 } : false}
                                  animate={{ y: isManuallyLifted ? -18 : 0, opacity: 1 }}
                                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                                  className={`h-7 rounded-lg border-2 bg-gradient-to-r ${palette} flex items-center justify-center font-mono text-xs font-extrabold shadow-md ${
                                    isMovedDisk || isManuallyLifted ? "ring-2 ring-white shadow-cyan-400/40" : ""
                                  }`}
                                >
                                  D{diskSize}
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Base Pedestal */}
                        <div className="w-full h-3 rounded-lg bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700 border-t border-slate-400/40" />
                        <span className="mt-1.5 text-xs font-mono font-bold text-slate-200">Peg {pegName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact State Strip */}
              <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                {["A", "B", "C"].map((peg) => (
                  <div key={peg} className="rounded-xl bg-slate-950 border border-slate-800 py-2 px-2">
                    <span className="text-cyan-300 font-bold">{peg}: </span>
                    <span className="text-slate-300">[{displayPegs[peg].join(", ") || "empty"}]</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Rules, Live Call Stack, Pseudocode & C Code */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-2xl h-full">
              <div className="flex gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setRightTab("rules")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "rules" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" /> Rules &amp; Math
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab("stack")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "stack" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" /> Stack &amp; Trace
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab("c_code")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold cursor-pointer ${
                    rightTab === "c_code" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" /> C Code
                </button>
              </div>

              {rightTab === "rules" && (
                <div className="space-y-4 overflow-y-auto max-h-[650px] pr-1">
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Time</div>
                      <div className="text-rose-300 font-bold mt-1">O(2^n)</div>
                    </div>
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Aux Space</div>
                      <div className="text-emerald-300 font-bold mt-1">O(n) Stack</div>
                    </div>
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
                      <div className="text-slate-400">Exact Moves</div>
                      <div className="text-cyan-300 font-bold mt-1">2^n - 1</div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" /> Tower of Hanoi Golden Rules
                    </h3>
                    {HANOI_RULES.map((rule, idx) => (
                      <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-1">
                        <div className="text-xs font-bold text-cyan-300">
                          {idx + 1}. {rule.title}
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{rule.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-indigo-950/35 border border-indigo-500/30 p-4 text-xs space-y-1.5">
                    <div className="font-bold text-indigo-300">3-Step Recursive Strategy</div>
                    <p className="text-slate-300 leading-relaxed">
                      To move <code className="text-cyan-300 font-mono">n</code> disks from <code className="font-mono">Src</code> to <code className="font-mono">Dst</code>: (1) Recursively shift top <code className="font-mono">n-1</code> to <code className="font-mono">Aux</code>, (2) Move giant disk <code className="font-mono">n</code> cleanly to <code className="font-mono">Dst</code>, (3) Shift those <code className="font-mono">n-1</code> from <code className="font-mono">Aux</code> onto <code className="font-mono">Dst</code>!
                    </p>
                  </div>
                </div>
              )}

              {rightTab === "stack" && (
                <div className="space-y-4 overflow-y-auto max-h-[650px] pr-1">
                  {/* Active Recursion Call Stack Frames */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-2 font-bold">
                      Active Recursion Call Stack (Depth = {currentStep?.callStack?.length || 1} / Max {diskCount})
                    </h3>
                    <div className="space-y-1.5">
                      {(currentStep?.callStack || []).map((frame, fIdx) => (
                        <div
                          key={fIdx}
                          className={`px-3 py-1.5 rounded-xl border font-mono text-[11px] ${
                            fIdx === (currentStep?.callStack?.length || 1) - 1
                              ? "bg-amber-950/60 border-amber-400 text-amber-200 font-bold"
                              : "bg-slate-950 border-slate-800 text-slate-300"
                          }`}
                        >
                          {frame}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Synchronized Pseudocode */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Synchronized Pseudocode
                    </h3>
                    <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3 font-mono text-[11px] space-y-1">
                      {HANOI_PSEUDOCODE.map((line, i) => {
                        const lineNum = i + 1;
                        const active = mode === "auto" && currentStep?.activeLine === lineNum;
                        return (
                          <div
                            key={lineNum}
                            className={`px-2 py-1 rounded-lg ${
                              active
                                ? "bg-cyan-500/20 border border-cyan-400/60 text-cyan-200 font-bold"
                                : "text-slate-400"
                            }`}
                          >
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clickable Move List */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Move History ({steps.length} States)
                    </h3>
                    <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                      {steps.map((st, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setMode("auto");
                            setIsPlaying(false);
                            setStepIdx(idx);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-xl border text-[11px] cursor-pointer ${
                            mode === "auto" && idx === stepIdx
                              ? "bg-cyan-950/80 border-cyan-400 text-white font-bold"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {st.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {rightTab === "c_code" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-400">tower_of_hanoi.c (ANSI C)</span>
                    <button
                      type="button"
                      onClick={handleCopyC}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
                    >
                      {copiedC ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedC ? "Copied" : "Copy C Code"}
                    </button>
                  </div>
                  <pre className="rounded-2xl bg-slate-950 border border-slate-800 p-4 text-[11px] font-mono text-cyan-200 overflow-auto max-h-[580px] leading-relaxed">
                    {HANOI_C_CODE}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Educational Tables */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Table2 className="w-5 h-5 text-cyan-400" /> Complete Worked Trace for n = 3 (A → C)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Every single disk transition across the minimum 2³ - 1 = 7 legal moves.
              </p>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                  <th className="p-2.5">Move</th>
                  <th className="p-2.5">Disk</th>
                  <th className="p-2.5">Action</th>
                  <th className="p-2.5">Pegs State</th>
                  <th className="p-2.5">Recursive Context</th>
                </tr>
              </thead>
              <tbody>
                {HANOI_WORKED_TABLE.map((row) => (
                  <tr key={row.move} className="border-b border-slate-800/80 text-slate-200">
                    <td className="p-2.5 font-mono font-bold text-amber-300">{row.move}</td>
                    <td className="p-2.5 font-mono">{row.disk}</td>
                    <td className="p-2.5 font-mono text-emerald-300 font-bold">{row.action}</td>
                    <td className="p-2.5 font-mono text-[11px] text-slate-300 whitespace-nowrap">{row.pegs}</td>
                    <td className="p-2.5 text-slate-400">{row.phase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">Exponential Growth (2^n - 1)</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Why <code className="text-rose-300 font-mono">O(2^n)</code> time explodes while Call Stack stays <code className="text-emerald-300 font-mono">O(n)</code>!
              </p>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-amber-300 border-b border-slate-800">
                  <th className="p-2.5">n</th>
                  <th className="p-2.5">Min Moves</th>
                  <th className="p-2.5">Stack Depth</th>
                  <th className="p-2.5">At 1 Move/s</th>
                </tr>
              </thead>
              <tbody>
                {HANOI_GROWTH_ROWS.map((r) => (
                  <tr key={r.n} className="border-b border-slate-800/80 text-slate-300">
                    <td className="p-2.5 font-mono font-bold text-white">{r.n}</td>
                    <td className="p-2.5 font-mono text-cyan-300">{r.moves}</td>
                    <td className="p-2.5 font-mono text-emerald-300">{r.stackDepth}</td>
                    <td className="p-2.5 text-rose-200">{r.durationAt1Sec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <FAQTemplate
            title="Tower of Hanoi Mastery Check (6 Exam Questions)"
            subtitle="Test recurrence proofs, O(n) stack space, and parity move rules"
            questions={HANOI_FAQS}
            showPrint={false}
          />
        </section>
      </div>
    </div>
  );
}
