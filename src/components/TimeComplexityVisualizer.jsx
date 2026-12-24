import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Sparkles,
  LineChart,
  Zap,
  Calculator,
  Gauge,
  BookOpen,
  Layers,
  GitBranch,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Trophy,
} from "lucide-react";
import FAQTemplate from "../common/FAQTemplate";
import {
  COMPLEXITY_CLASSES,
  VISUAL_PATTERNS,
  RACE_MATCHUPS,
  COMPLEXITY_FAQS,
  formatOperationCount,
  estimateCpuTime,
  generatePatternFrames,
} from "./time-complexity-visualizer/complexityVisualizerEngine";

export default function TimeComplexityVisualizer() {
  const [activeMode, setActiveMode] = useState("animator"); // 'animator' | 'curves' | 'race'

  // ---- Mode 1: Execution Animator State ----
  const [patternId, setPatternId] = useState("quadratic");
  const activePattern = useMemo(
    () => VISUAL_PATTERNS.find((p) => p.id === patternId) || VISUAL_PATTERNS[0],
    [patternId]
  );
  const [patternN, setPatternN] = useState(5);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(550);

  // Sync N default when switching patterns
  const handleSelectPattern = (nextId) => {
    const found = VISUAL_PATTERNS.find((p) => p.id === nextId);
    setPatternId(nextId);
    if (found) setPatternN(found.defaultN);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const frames = useMemo(
    () => generatePatternFrames(activePattern.id, patternN),
    [activePattern.id, patternN]
  );
  const currentFrame = frames[Math.min(stepIdx, frames.length - 1)] || frames[0];

  // Auto playback loop
  useEffect(() => {
    if (activeMode !== "animator" || !isPlaying || frames.length <= 1) return undefined;
    if (stepIdx >= frames.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(frames.length - 1, prev + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [activeMode, isPlaying, stepIdx, frames.length, speedMs]);

  // Keyboard shortcuts for animator
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (activeMode !== "animator") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((i) => Math.min(frames.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((i) => Math.max(0, i - 1));
      } else if (e.key === " ") {
        e.preventDefault();
        setStepIdx((i) => (i >= frames.length - 1 ? 0 : i));
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === "r") {
        setIsPlaying(false);
        setStepIdx(0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMode, frames.length]);

  // ---- Mode 2: Growth Curves State ----
  const [curveRangeMax, setCurveRangeMax] = useState(32); // 20 | 32 | 100 | 10000
  const [probeN, setProbeN] = useState(16);
  const [yScaleMode, setYScaleMode] = useState("linear"); // 'linear' | 'log'
  const [enabledCurves, setEnabledCurves] = useState(() =>
    Object.fromEntries(COMPLEXITY_CLASSES.map((c) => [c.id, true]))
  );

  const toggleCurve = (id) => {
    setEnabledCurves((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChangeCurveRange = (nextMax) => {
    setCurveRangeMax(nextMax);
    setProbeN(Math.max(2, Math.round(nextMax * 0.5)));
    if (nextMax >= 1000) {
      setYScaleMode("log");
    }
  };

  // ---- Mode 3: Algorithm Race Arena State ----
  const [raceId, setRaceId] = useState("linear-vs-binary");
  const activeRace = useMemo(
    () => RACE_MATCHUPS.find((r) => r.id === raceId) || RACE_MATCHUPS[0],
    [raceId]
  );
  const [raceN, setRaceN] = useState(64);
  const [raceProgress, setRaceProgress] = useState(0); // 0 .. 100 (% of slower side steps or normalized ticks)
  const [raceRunning, setRaceRunning] = useState(false);

  const effectiveRaceN = activeRace.maxRaceN
    ? Math.min(activeRace.maxRaceN, raceN)
    : raceN;
  const totalLeftOps = activeRace.calcLeft(effectiveRaceN);
  const totalRightOps = activeRace.calcRight(effectiveRaceN);
  const raceMaxOps = Math.max(1, totalLeftOps, totalRightOps);

  useEffect(() => {
    if (!raceRunning) return undefined;
    if (raceProgress >= 100) {
      setRaceRunning(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setRaceProgress((p) => Math.min(100, p + 2.5));
    }, 45);
    return () => clearTimeout(timer);
  }, [raceRunning, raceProgress]);

  const currentClockOps = Math.round((raceProgress / 100) * raceMaxOps);
  const leftDoneOps = Math.min(totalLeftOps, currentClockOps);
  const rightDoneOps = Math.min(totalRightOps, currentClockOps);
  const leftPct = Math.min(100, (leftDoneOps / totalLeftOps) * 100);
  const rightPct = Math.min(100, (rightDoneOps / totalRightOps) * 100);

  useEffect(() => {
    document.title = "Time Complexity Visualiser | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  // SVG Growth Chart dimensions & path computation
  const chartGeom = useMemo(() => {
    const W = 720;
    const H = 360;
    const padL = 56;
    const padR = 24;
    const padT = 22;
    const padB = 42;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const linearCapY = curveRangeMax <= 32 ? curveRangeMax * curveRangeMax * 0.65 : curveRangeMax * 6;
    const logCapY = Math.log10(1e10); // 10^10 top

    const mapX = (xVal) => padL + ((xVal - 1) / Math.max(1, curveRangeMax - 1)) * innerW;
    const mapY = (ops) => {
      if (!Number.isFinite(ops) || ops <= 0) return padT;
      if (yScaleMode === "log") {
        const lv = Math.log10(Math.max(1, ops));
        const clamped = Math.min(logCapY, Math.max(0, lv));
        return padT + innerH - (clamped / logCapY) * innerH;
      }
      const clamped = Math.min(linearCapY, Math.max(0, ops));
      return padT + innerH - (clamped / linearCapY) * innerH;
    };

    const sampleCount = 52;
    const paths = COMPLEXITY_CLASSES.map((c) => {
      if (!enabledCurves[c.id]) return { ...c, d: "" };
      const pts = [];
      for (let s = 0; s <= sampleCount; s++) {
        const nVal = Math.max(
          1,
          Math.round(1 + (s / sampleCount) * (curveRangeMax - 1))
        );
        const ops = c.calc(nVal);
        if (!Number.isFinite(ops)) continue;
        if (yScaleMode === "linear" && ops > linearCapY * 1.15 && pts.length > 1) {
          // Stop cleanly near top edge
          pts.push(`${mapX(nVal).toFixed(1)},${padT}`);
          break;
        }
        pts.push(`${mapX(nVal).toFixed(1)},${mapY(ops).toFixed(1)}`);
      }
      return {
        ...c,
        d: pts.length > 1 ? `M ${pts.join(" L ")}` : "",
      };
    });

    const yTicks =
      yScaleMode === "log"
        ? [1, 100, 1e4, 1e6, 1e8, 1e10].map((v) => ({
            val: v,
            y: mapY(v),
            label: v === 1 ? "1" : `10^${Math.round(Math.log10(v))}`,
          }))
        : [0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const v = Math.round(frac * linearCapY);
            return {
              val: v,
              y: padT + innerH - frac * innerH,
              label: formatOperationCount(v),
            };
          });

    const probeX = mapX(Math.min(curveRangeMax, Math.max(1, probeN)));
    const tleLineY = yScaleMode === "log" ? mapY(1e8) : null;

    return { W, H, padL, padR, padT, padB, innerW, innerH, paths, yTicks, probeX, tleLineY, mapY };
  }, [curveRangeMax, yScaleMode, enabledCurves, probeN]);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Header */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/55 border border-indigo-500/30 p-5 sm:p-7 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>INTERACTIVE ASYMPTOTIC STUDIO</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Time Complexity <span className="text-cyan-400">Visualiser</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                See Big-O complexity come alive! Watch loops fill <code className="font-mono text-cyan-300">N×N</code> grids, binary search halve arrays, Fibonacci trees explode with redundant calls, compare growth curves against the <code className="font-mono text-rose-300">10⁸ ops/sec</code> CPU wall, and race algorithms head-to-head.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/tools/time-complexity-calculator"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition shadow-lg shadow-cyan-500/20"
              >
                <Calculator className="w-3.5 h-3.5" /> Analyze Custom Code
              </Link>
              <Link
                to="/tools/big-o-calculator"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 hover:border-purple-400/50 text-xs font-bold text-slate-200 transition"
              >
                <Gauge className="w-3.5 h-3.5 text-purple-400" /> Big-O Profiler
              </Link>
              <Link
                to="/dsa/topic/000_000_how-to-calculate-time-complexity-easy-guide/0"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 hover:border-emerald-400/50 text-xs font-bold text-slate-200 transition"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Complexity Guide
              </Link>
            </div>
          </div>

          {/* 3 Primary Modes */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveMode("animator")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeMode === "animator"
                  ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-500/20"
                  : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              <Activity className="w-4 h-4" />
              1. Visual Execution Animator (Loops, Grids &amp; Recursion Tree)
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("curves")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeMode === "curves"
                  ? "bg-indigo-500 text-white border-indigo-300 shadow-lg shadow-indigo-500/20"
                  : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              <LineChart className="w-4 h-4" />
              2. Big-O Growth Curves &amp; CPU TLE Horizon
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("race")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeMode === "race"
                  ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              <Zap className="w-4 h-4" />
              3. Algorithm Race Arena (Live Speed Duel)
            </button>
          </div>
        </header>

        {/* ================================================================ */}
        {/* MODE 1: VISUAL EXECUTION ANIMATOR */}
        {/* ================================================================ */}
        {activeMode === "animator" && (
          <div className="space-y-6">
            {/* Pattern Selector */}
            <section className="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                  Select Algorithm Pattern to Animate Step-by-Step:
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Shortcuts: Space (Play/Pause) · ← / → (Step) · R (Reset)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {VISUAL_PATTERNS.map((p) => {
                  const selected = p.id === activePattern.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPattern(p.id)}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                        selected
                          ? "bg-cyan-500/15 border-cyan-400 text-white shadow-md shadow-cyan-500/10"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      <div className="text-xs font-mono font-extrabold text-cyan-300">
                        {p.complexity}
                      </div>
                      <div className="text-[11px] font-semibold mt-0.5 leading-snug line-clamp-2">
                        {p.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Main Animator Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 5 cols: Controls + Highlighted Code + Step Narration */}
              <div className="lg:col-span-5 space-y-5">
                {/* Playback & Input N Control Card */}
                <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-xs font-bold">
                        {activePattern.complexity}
                      </span>
                      <h2 className="text-lg font-extrabold text-white mt-1.5">
                        {activePattern.title}
                      </h2>
                      <p className="text-xs text-slate-400">{activePattern.subtitle}</p>
                    </div>
                  </div>

                  {/* N Slider */}
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300 flex items-center gap-1.5 font-bold">
                        <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Input Size N:
                      </span>
                      <span className="text-cyan-300 font-extrabold text-sm">
                        N = {patternN}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={activePattern.minN}
                      max={activePattern.maxN}
                      value={patternN}
                      onChange={(e) => {
                        setPatternN(Number(e.target.value));
                        setStepIdx(0);
                        setIsPlaying(false);
                      }}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>min N={activePattern.minN}</span>
                      <span>max N={activePattern.maxN}</span>
                    </div>
                  </div>

                  {/* Transport Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx((i) => Math.max(0, i - 1));
                        }}
                        disabled={stepIdx === 0}
                        aria-label="Previous step"
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-slate-500 disabled:opacity-40 text-slate-200 cursor-pointer"
                      >
                        <SkipBack className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (stepIdx >= frames.length - 1) setStepIdx(0);
                          setIsPlaying((p) => !p);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold cursor-pointer transition shadow-lg shadow-cyan-500/20"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        {isPlaying ? "Pause" : stepIdx >= frames.length - 1 ? "Replay" : "Play"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx((i) => Math.min(frames.length - 1, i + 1));
                        }}
                        disabled={stepIdx >= frames.length - 1}
                        aria-label="Next step"
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-slate-500 disabled:opacity-40 text-slate-200 cursor-pointer"
                      >
                        <SkipForward className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setStepIdx(0);
                        }}
                        aria-label="Reset animation"
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-slate-500 text-slate-300 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>

                    <select
                      value={speedMs}
                      onChange={(e) => setSpeedMs(Number(e.target.value))}
                      aria-label="Playback speed"
                      className="rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-slate-200 outline-none"
                    >
                      <option value={950}>0.5× Slow</option>
                      <option value={550}>1× Normal</option>
                      <option value={250}>2× Fast</option>
                      <option value={100}>4× Turbo</option>
                    </select>
                  </div>

                  {/* Step Scrubber */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>
                        Frame {stepIdx + 1} / {frames.length}
                      </span>
                      <span className="text-emerald-300 font-bold">
                        Executed Ops: {currentFrame?.ops ?? 0}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(0, frames.length - 1)}
                      value={stepIdx}
                      onChange={(e) => {
                        setIsPlaying(false);
                        setStepIdx(Number(e.target.value));
                      }}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Highlighted Code Trace */}
                <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-3 shadow-xl">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    Live Execution Pointer
                  </div>
                  <div className="rounded-2xl bg-[#040914] border border-slate-800 py-3 px-2 overflow-x-auto font-mono text-xs sm:text-[13px]">
                    {activePattern.code.map((line, i) => {
                      const isActive = currentFrame?.activeLine === i;
                      return (
                        <div
                          key={i}
                          className={`px-3 py-1 rounded-lg flex items-center gap-3 transition-colors ${
                            isActive
                              ? "bg-cyan-500/20 border-l-4 border-cyan-400 text-cyan-100 font-bold"
                              : "text-slate-400 border-l-4 border-transparent"
                          }`}
                        >
                          <span className="text-[11px] text-slate-600 w-4 select-none text-right">
                            {i + 1}
                          </span>
                          <span className="whitespace-pre">{line}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Step Explanation & Variables */}
                  <div className="rounded-2xl bg-slate-950 border border-emerald-500/30 p-4 space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {currentFrame?.vars &&
                        Object.entries(currentFrame.vars).map(([k, v]) => (
                          <span
                            key={k}
                            className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-[11px] text-amber-300"
                          >
                            {k}: <strong className="text-white">{String(v)}</strong>
                          </span>
                        ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {currentFrame?.explanation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 7 cols: Geometric / Grid / Halving / Recursion Tree Visual Stage */}
              <div className="lg:col-span-7 rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-5 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
                      Geometric Work Stage
                    </div>
                    <h3 className="text-lg font-extrabold text-white">
                      {activePattern.visualType === "grid"
                        ? `${patternN} × ${patternN} Loop Iteration Matrix`
                        : activePattern.visualType === "tree"
                        ? `fib(${patternN}) Call Tree Visualization`
                        : activePattern.visualType === "binary"
                        ? `Search Space Halving Strip (N = ${patternN})`
                        : activePattern.visualType === "levels"
                        ? `Divide & Conquer Level-Work Pyramid (N = ${patternN})`
                        : `1D Element Scan Stage (N = ${patternN})`}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 font-mono">
                    <div className="px-3.5 py-2 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center">
                      <div className="text-[10px] text-slate-400">STEP COUNT</div>
                      <div className="text-xl font-extrabold text-emerald-300">
                        {currentFrame?.ops ?? 0}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stage Renderers */}
                {activePattern.visualType === "array" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
                      {(currentFrame?.cells || []).map((cell) => (
                        <div
                          key={cell.idx}
                          className={`rounded-2xl p-3 border text-center transition-all duration-200 ${
                            cell.state === "active"
                              ? "bg-cyan-500/25 border-cyan-300 scale-105 shadow-lg shadow-cyan-500/25 text-white"
                              : cell.state === "done"
                              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-200"
                              : "bg-slate-950 border-slate-800 text-slate-500"
                          }`}
                        >
                          <div className="text-[10px] font-mono opacity-75">idx</div>
                          <div className="text-base font-mono font-extrabold">{cell.idx}</div>
                        </div>
                      ))}
                    </div>

                    {/* Visual Progress Bar */}
                    <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2">
                      <div className="flex justify-between text-xs font-mono text-slate-400">
                        <span>Work Ratio vs Input N={patternN}</span>
                        <span className="text-cyan-300 font-bold">
                          {currentFrame?.ops ?? 0} / {patternN} units touched
                        </span>
                      </div>
                      <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                          style={{
                            width: `${Math.min(100, ((currentFrame?.ops ?? 0) / Math.max(1, patternN)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activePattern.visualType === "binary" && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                      {Array.from({ length: patternN }, (_, idx) => {
                        const isMid = currentFrame?.mid === idx;
                        const isTarget = currentFrame?.targetIdx === idx;
                        const isEliminated = (currentFrame?.eliminated || []).includes(idx);
                        const inWindow =
                          idx >= (currentFrame?.low ?? 0) &&
                          idx <= (currentFrame?.high ?? patternN - 1);

                        return (
                          <div
                            key={idx}
                            className={`rounded-2xl p-2.5 border text-center transition-all ${
                              isMid && currentFrame?.found
                                ? "bg-emerald-500/30 border-emerald-300 scale-105 text-white shadow-lg shadow-emerald-500/30"
                                : isMid
                                ? "bg-cyan-500/25 border-cyan-300 scale-105 text-white"
                                : isEliminated
                                ? "bg-slate-950/40 border-slate-900 text-slate-600 opacity-35 line-through"
                                : inWindow
                                ? "bg-indigo-500/15 border-indigo-400/50 text-indigo-100"
                                : "bg-slate-950 border-slate-800 text-slate-500"
                            }`}
                          >
                            <div className="text-[10px] font-mono">
                              {isMid ? "MID" : isTarget ? "TARGET" : `[${idx}]`}
                            </div>
                            <div className="text-sm font-mono font-extrabold mt-0.5">
                              {(idx + 1) * 10}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono">
                      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                        <div className="text-slate-400">Active Window</div>
                        <div className="text-indigo-300 font-bold text-base mt-0.5">
                          [{currentFrame?.low ?? 0} .. {currentFrame?.high ?? patternN - 1}]
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                        <div className="text-slate-400">Eliminated</div>
                        <div className="text-rose-300 font-bold text-base mt-0.5">
                          {(currentFrame?.eliminated || []).length} / {patternN}
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                        <div className="text-slate-400">Theoretical Max</div>
                        <div className="text-cyan-300 font-bold text-base mt-0.5">
                          ⌈log₂({patternN})⌉ = {Math.ceil(Math.log2(patternN))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activePattern.visualType === "levels" && (
                  <div className="space-y-3">
                    {(currentFrame?.levelsMeta || []).map((lvlObj) => {
                      const isCurrent = currentFrame?.currentLevel === lvlObj.lvl;
                      return (
                        <div
                          key={lvlObj.lvl}
                          className={`rounded-2xl p-3 border transition-all ${
                            isCurrent
                              ? "bg-violet-500/20 border-violet-400 shadow-md"
                              : "bg-slate-950 border-slate-800"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                            <span className="font-bold text-violet-300">
                              Level {lvlObj.lvl} ({lvlObj.numGroups}{" "}
                              {lvlObj.numGroups === 1 ? "block" : "sub-blocks"})
                            </span>
                            <span className="text-emerald-300 font-bold">
                              Level Merge Cost = {patternN} ops
                            </span>
                          </div>
                          <div className="flex gap-1.5">
                            {Array.from({ length: lvlObj.numGroups }, (_, g) => (
                              <div
                                key={g}
                                className={`h-6 flex-1 rounded-lg border flex items-center justify-center text-[10px] font-mono font-bold ${
                                  isCurrent
                                    ? "bg-cyan-500/30 border-cyan-300 text-white"
                                    : "bg-slate-900 border-slate-700 text-slate-400"
                                }`}
                              >
                                {lvlObj.chunkSize}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activePattern.visualType === "grid" && (
                  <div className="space-y-4">
                    <div
                      className="grid gap-1.5 mx-auto max-w-md"
                      style={{
                        gridTemplateColumns: `repeat(${patternN}, minmax(0, 1fr))`,
                      }}
                    >
                      {Array.from({ length: patternN * patternN }, (_, flat) => {
                        const i = Math.floor(flat / patternN);
                        const j = flat % patternN;
                        const key = `${i},${j}`;
                        const isActive = currentFrame?.currentCell === key;
                        const isVisited = (currentFrame?.visited || []).includes(key);
                        const skippedInTri = currentFrame?.isTriangular && j > i;

                        return (
                          <div
                            key={key}
                            className={`aspect-square rounded-xl border flex flex-col items-center justify-center font-mono text-[11px] transition-all ${
                              isActive
                                ? "bg-amber-400 text-slate-950 border-white scale-105 font-extrabold shadow-lg shadow-amber-500/30"
                                : isVisited
                                ? "bg-amber-500/25 border-amber-400/50 text-amber-200 font-bold"
                                : skippedInTri
                                ? "bg-slate-950/30 border-slate-900/70 text-slate-700"
                                : "bg-slate-950 border-slate-800 text-slate-500"
                            }`}
                          >
                            <span>
                              {i},{j}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-slate-300">
                        Filled Cells:{" "}
                        <strong className="text-amber-300">
                          {(currentFrame?.visited || []).length}
                        </strong>{" "}
                        / {patternN * patternN} total matrix cells
                      </span>
                      <span className="text-cyan-300 font-bold">
                        {currentFrame?.isTriangular
                          ? `Area = N(N+1)/2 ≈ ½N² → Θ(N²)`
                          : `Area = N × N = N² → Θ(N²)`}
                      </span>
                    </div>
                  </div>
                )}

                {activePattern.visualType === "tree" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#040914] border border-slate-800 p-2 overflow-x-auto">
                      <svg
                        viewBox={`0 0 600 ${Math.max(220, ((currentFrame?.maxDepth || 3) + 1) * 58 + 20)}`}
                        className="w-full min-w-[460px] h-auto"
                      >
                        {/* Edges */}
                        {(currentFrame?.treeNodes || [])
                          .slice(0, currentFrame?.revealedCount || 0)
                          .map((nd) => {
                            if (!nd.parentId) return null;
                            const parent = currentFrame.treeNodes.find(
                              (p) => p.id === nd.parentId
                            );
                            if (!parent) return null;
                            return (
                              <line
                                key={`e_${nd.id}`}
                                x1={parent.x}
                                y1={parent.y}
                                x2={nd.x}
                                y2={nd.y}
                                stroke={nd.isDuplicate ? "#f43f5e" : "#334155"}
                                strokeWidth="1.8"
                                strokeDasharray={nd.isDuplicate ? "4 2" : undefined}
                              />
                            );
                          })}

                        {/* Nodes */}
                        {(currentFrame?.treeNodes || [])
                          .slice(0, currentFrame?.revealedCount || 0)
                          .map((nd) => {
                            const isActive = currentFrame?.activeNodeId === nd.id;
                            return (
                              <g key={nd.id}>
                                <circle
                                  cx={nd.x}
                                  cy={nd.y}
                                  r={isActive ? 17 : 14}
                                  fill={
                                    isActive
                                      ? "#22d3ee"
                                      : nd.isBase
                                      ? "#064e3b"
                                      : nd.isDuplicate
                                      ? "#4c0519"
                                      : "#0f172a"
                                  }
                                  stroke={
                                    isActive
                                      ? "#ffffff"
                                      : nd.isDuplicate
                                      ? "#f43f5e"
                                      : nd.isBase
                                      ? "#10b981"
                                      : "#38bdf8"
                                  }
                                  strokeWidth={isActive ? "2.5" : "1.8"}
                                />
                                <text
                                  x={nd.x}
                                  y={nd.y + 4}
                                  textAnchor="middle"
                                  fill={isActive ? "#020617" : "#f8fafc"}
                                  fontSize="10"
                                  fontFamily="monospace"
                                  fontWeight="700"
                                >
                                  f({nd.arg})
                                </text>
                              </g>
                            );
                          })}
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-slate-950 border border-slate-800 rounded-2xl p-3.5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-cyan-300">
                          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> First Compute
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-rose-300">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Redundant Re-compute
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-emerald-300">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Base Case
                        </span>
                      </div>
                      <span className="text-rose-300 font-bold">
                        Calls: {currentFrame?.revealedCount || 0} /{" "}
                        {(currentFrame?.treeNodes || []).length}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MODE 2: BIG-O GROWTH CURVES & CPU TLE HORIZON */}
        {/* ================================================================ */}
        {activeMode === "curves" && (
          <div className="space-y-6">
            {/* Curve Controls */}
            <section className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 font-bold">Max N Range:</span>
                  {[20, 32, 100, 10000].map((rng) => (
                    <button
                      key={rng}
                      type="button"
                      onClick={() => handleChangeCurveRange(rng)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer transition ${
                        curveRangeMax === rng
                          ? "bg-indigo-500 text-white border-indigo-300"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      n ≤ {rng.toLocaleString()}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 font-bold">Y-Axis Scale:</span>
                  <button
                    type="button"
                    onClick={() => setYScaleMode("linear")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                      yScaleMode === "linear"
                        ? "bg-cyan-500 text-slate-950 border-cyan-300"
                        : "bg-slate-950 border-slate-800 text-slate-300"
                    }`}
                  >
                    Linear
                  </button>
                  <button
                    type="button"
                    onClick={() => setYScaleMode("log")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                      yScaleMode === "log"
                        ? "bg-cyan-500 text-slate-950 border-cyan-300"
                        : "bg-slate-950 border-slate-800 text-slate-300"
                    }`}
                  >
                    Logarithmic (10ᵏ)
                  </button>
                </div>
              </div>

              {/* Probe N Slider */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-slate-300 font-bold">
                    Drag Probe Crosshair across Input Size N:
                  </span>
                  <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-extrabold text-sm">
                    Probe n = {probeN.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={curveRangeMax}
                  value={probeN}
                  onChange={(e) => setProbeN(Number(e.target.value))}
                  className="w-full accent-indigo-400 cursor-pointer"
                />
              </div>

              {/* Curve Toggle Pills */}
              <div className="flex flex-wrap gap-2">
                {COMPLEXITY_CLASSES.map((c) => {
                  const active = enabledCurves[c.id];
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCurve(c.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer transition ${
                        active
                          ? "bg-slate-950 border-slate-600 text-white"
                          : "bg-slate-950/40 border-slate-900 text-slate-600 line-through"
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: active ? c.color : "#334155" }}
                      />
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Interactive SVG Chart + Live Probe Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 rounded-3xl bg-slate-900/95 border border-slate-800 p-4 sm:p-5 shadow-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-indigo-300 font-bold">
                    Asymptotic Operations Curve ({yScaleMode === "log" ? "Log₁₀ Axis" : "Linear Axis"})
                  </span>
                  <span className="text-slate-400">Hover or slide n = {probeN}</span>
                </div>

                <div className="rounded-2xl bg-[#040914] border border-slate-800 p-2 overflow-x-auto">
                  <svg viewBox={`0 0 ${chartGeom.W} ${chartGeom.H}`} className="w-full h-auto">
                    {/* Horizontal grid lines */}
                    {chartGeom.yTicks.map((t, idx) => (
                      <g key={idx}>
                        <line
                          x1={chartGeom.padL}
                          y1={t.y}
                          x2={chartGeom.W - chartGeom.padR}
                          y2={t.y}
                          stroke="#1e293b"
                          strokeWidth="1"
                        />
                        <text
                          x={chartGeom.padL - 8}
                          y={t.y + 4}
                          textAnchor="end"
                          fill="#64748b"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          {t.label}
                        </text>
                      </g>
                    ))}

                    {/* 1 Second CPU TLE Threshold Line in Log Mode */}
                    {chartGeom.tleLineY !== null && (
                      <g>
                        <line
                          x1={chartGeom.padL}
                          y1={chartGeom.tleLineY}
                          x2={chartGeom.W - chartGeom.padR}
                          y2={chartGeom.tleLineY}
                          stroke="#f43f5e"
                          strokeWidth="1.5"
                          strokeDasharray="6 4"
                        />
                        <text
                          x={chartGeom.W - chartGeom.padR - 4}
                          y={chartGeom.tleLineY - 6}
                          textAnchor="end"
                          fill="#fb7185"
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          10⁸ ops (~1 sec Judge TLE Limit)
                        </text>
                      </g>
                    )}

                    {/* X-axis label */}
                    <text
                      x={chartGeom.padL + chartGeom.innerW / 2}
                      y={chartGeom.H - 8}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      Input Size (n) from 1 to {curveRangeMax.toLocaleString()}
                    </text>

                    {/* Curves */}
                    {chartGeom.paths.map((p) =>
                      p.d ? (
                        <path
                          key={p.id}
                          d={p.d}
                          fill="none"
                          stroke={p.color}
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        />
                      ) : null
                    )}

                    {/* Vertical Probe Crosshair */}
                    <line
                      x1={chartGeom.probeX}
                      y1={chartGeom.padT}
                      x2={chartGeom.probeX}
                      y2={chartGeom.H - chartGeom.padB}
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    {/* Dots on Probe Line */}
                    {chartGeom.paths.map((p) => {
                      if (!enabledCurves[p.id]) return null;
                      const ops = p.calc(probeN);
                      if (!Number.isFinite(ops)) return null;
                      const cy = chartGeom.mapY(ops);
                      if (cy <= chartGeom.padT + 1) return null;
                      return (
                        <circle
                          key={`dot_${p.id}`}
                          cx={chartGeom.probeX}
                          cy={cy}
                          r="4.2"
                          fill={p.color}
                          stroke="#020617"
                          strokeWidth="1.5"
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Right 5 cols: Exact Values at Probe n */}
              <div className="lg:col-span-5 rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-white">
                    Live Breakdown at n = {probeN.toLocaleString()}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">@ 10⁸ ops/sec</span>
                </div>

                <div className="space-y-2">
                  {COMPLEXITY_CLASSES.map((c) => {
                    const ops = c.calc(probeN);
                    const est = estimateCpuTime(ops);
                    return (
                      <div
                        key={c.id}
                        className={`rounded-2xl p-3 border flex items-center justify-between gap-2 ${
                          enabledCurves[c.id]
                            ? "bg-slate-950 border-slate-800"
                            : "bg-slate-950/30 border-slate-900 opacity-45"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: c.color }}
                          />
                          <div className="min-w-0">
                            <div className="font-mono text-xs font-extrabold text-white">
                              {c.label}{" "}
                              <span className="text-slate-400 font-normal">— {c.name}</span>
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">{c.example}</div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 font-mono">
                          <div className="text-xs font-extrabold text-cyan-300">
                            {formatOperationCount(ops)} ops
                          </div>
                          <div
                            className={`text-[10px] font-bold ${
                              est.status === "tle" ? "text-rose-400" : "text-emerald-400"
                            }`}
                          >
                            {est.text}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MODE 3: ALGORITHM RACE ARENA */}
        {/* ================================================================ */}
        {activeMode === "race" && (
          <div className="rounded-3xl bg-slate-900/95 border border-emerald-500/30 p-5 sm:p-7 space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-emerald-400" /> Algorithm Race Arena
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Watch two algorithms execute at identical CPU clock speed on the same input size N.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {RACE_MATCHUPS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setRaceId(m.id);
                      setRaceRunning(false);
                      setRaceProgress(0);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
                      raceId === m.id
                        ? "bg-emerald-500 text-slate-950 border-emerald-300"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Race N Control + Start Button */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300 font-bold">
                    Race Input Size N {activeRace.maxRaceN ? `(capped at ${activeRace.maxRaceN} for 2ⁿ)` : ""}
                  </span>
                  <span className="text-emerald-300 font-extrabold">N = {effectiveRaceN}</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={activeRace.maxRaceN || 256}
                  value={effectiveRaceN}
                  onChange={(e) => {
                    setRaceN(Number(e.target.value));
                    setRaceRunning(false);
                    setRaceProgress(0);
                  }}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (raceProgress >= 100) setRaceProgress(0);
                    setRaceRunning((r) => !r);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer transition shadow-lg shadow-emerald-500/20"
                >
                  {raceRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {raceRunning ? "Pause Race" : raceProgress >= 100 ? "Race Again" : "Start Race"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRaceRunning(false);
                    setRaceProgress(0);
                  }}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dual Race Tracks */}
            <div className="space-y-4">
              {/* Track A (Slower / Naive) */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-extrabold text-white">
                      {activeRace.leftName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 font-mono text-xs font-bold">
                      {activeRace.leftComplexity}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-slate-300">
                    <strong className="text-amber-300">{formatOperationCount(leftDoneOps)}</strong> /{" "}
                    {formatOperationCount(totalLeftOps)} ops ({leftPct.toFixed(0)}%)
                  </div>
                </div>
                <div className="h-5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full bg-gradient-to-r ${activeRace.leftColor} transition-all duration-75`}
                    style={{ width: `${leftPct}%` }}
                  />
                </div>
              </div>

              {/* Track B (Faster / Optimal) */}
              <div className="rounded-2xl bg-slate-950 border border-emerald-500/35 p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-extrabold text-white">
                      {activeRace.rightName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                      {activeRace.rightComplexity}
                    </span>
                    {rightPct >= 100 && leftPct < 100 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-extrabold">
                        <Trophy className="w-3 h-3" /> FINISHED FIRST!
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-slate-300">
                    <strong className="text-emerald-300">
                      {formatOperationCount(rightDoneOps)}
                    </strong>{" "}
                    / {formatOperationCount(totalRightOps)} ops ({rightPct.toFixed(0)}%)
                  </div>
                </div>
                <div className="h-5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full bg-gradient-to-r ${activeRace.rightColor} transition-all duration-75`}
                    style={{ width: `${rightPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Speedup Summary Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-950/60 to-cyan-950/40 border border-emerald-500/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  At <strong className="text-white">N = {effectiveRaceN}</strong>,{" "}
                  <strong className="text-emerald-300">{activeRace.rightName}</strong> performs only{" "}
                  <strong className="text-emerald-300">{formatOperationCount(totalRightOps)}</strong>{" "}
                  ops vs <strong className="text-amber-300">{formatOperationCount(totalLeftOps)}</strong>{" "}
                  ops.
                </span>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-slate-950 border border-emerald-400/50 text-emerald-300 font-mono text-sm font-extrabold">
                {Math.max(1, totalLeftOps / Math.max(1, totalRightOps)).toFixed(1)}× Faster
              </span>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* GOLDEN ASYMPTOTIC RULES + FAQ */}
        {/* ================================================================ */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Rule 1: Drop Constants
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <code className="font-mono text-cyan-200">O(2n)</code> or{" "}
              <code className="font-mono text-cyan-200">O(½n²)</code> simplifies to{" "}
              <strong className="text-white">O(n)</strong> and{" "}
              <strong className="text-white">O(n²)</strong>. Just like the triangular loop filling 50% of the N×N square, the growth curve stays quadratic.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-mono font-bold text-indigo-300 flex items-center gap-1.5">
              <GitBranch className="w-4 h-4" /> Rule 2: Keep Dominant Term
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              For <code className="font-mono text-indigo-200">T(n) = n² + 50n + 1000</code>, at large <code className="font-mono">n</code> the{" "}
              <code className="font-mono text-white">n²</code> term dominates completely → simplify to{" "}
              <strong className="text-white">O(n²)</strong>.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> Rule 3: 10⁸ Operations Rule
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Most C/C++/Java judges execute ~10⁸ simple operations per second. Use <code className="font-mono text-emerald-300">n ≤ 10⁶ → O(n log n)</code> and <code className="font-mono text-amber-300">n ≤ 10³ → O(n²)</code>.
            </p>
          </div>
        </section>

        <FAQTemplate title="Time Complexity Visualiser — Common Student Questions" faqs={COMPLEXITY_FAQS} />
      </div>
    </div>
  );
}
