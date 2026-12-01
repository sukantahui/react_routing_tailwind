// ============================================================================
// Topic4.jsx - BST Searching & Query Operations: Lookup, Min/Max, Floor/Ceil
// Gold Standard DSA Tutorial (Coder & AccoTax, Barrackpore Lab)
// Mentor: Sukanta Hui
// ============================================================================

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/bst_searching_demo.c?raw";
import {
  Search,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  PenTool,
  Eye,
  EyeOff,
  Terminal,
  CheckCircle2,
  ArrowRight,
  Compass,
} from "lucide-react";

class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

const insertPure = (r, v) => {
  if (!r) return new Node(v);
  if (v < r.value) return new Node(r.value, insertPure(r.left, v), r.right);
  if (v > r.value) return new Node(r.value, r.left, insertPure(r.right, v));
  return r;
};

const layoutTree = (node, depth = 0, minX = 40, maxX = 720, yStep = 66) => {
  if (!node) return { nodes: [], edges: [] };
  const x = (minX + maxX) / 2;
  const y = 44 + depth * yStep;
  const nodes = [{ value: node.value, x, y }];
  const edges = [];

  if (node.left) {
    const l = layoutTree(node.left, depth + 1, minX, x, yStep);
    nodes.push(...l.nodes);
    edges.push(...l.edges, {
      fromVal: node.value,
      toVal: node.left.value,
      x1: x,
      y1: y,
      x2: l.nodes[0].x,
      y2: l.nodes[0].y,
    });
  }
  if (node.right) {
    const ri = layoutTree(node.right, depth + 1, x, maxX, yStep);
    nodes.push(...ri.nodes);
    edges.push(...ri.edges, {
      fromVal: node.value,
      toVal: node.right.value,
      x1: x,
      y1: y,
      x2: ri.nodes[0].x,
      y2: ri.nodes[0].y,
    });
  }
  return { nodes, edges };
};

function buildQueryFrames(root, mode, queryKey) {
  const frames = [];
  if (!root) return frames;

  if (mode === "search") {
    let curr = root;
    const path = [];
    const rows = [];

    while (curr) {
      path.push(curr.value);
      if (queryKey === curr.value) {
        rows.push({
          step: path.length,
          node: curr.value,
          cmp: `${queryKey} == ${curr.value}`,
          action: "FOUND! (Hit)",
        });
        frames.push({
          title: `Comparison #${path.length}: FOUND ${curr.value}!`,
          path: [...path],
          foundNode: curr.value,
          candidateNode: null,
          miss: false,
          rows: [...rows],
          cCode: `if (key == curr->data) return curr; // HIT in ${path.length} comparisons!`,
          paperAction: `Match! Circle ${curr.value}. Total comparisons = ${path.length}.`,
          explanation: `Key ${queryKey} matches ${curr.value}! Search succeeds in O(h) time.`,
        });
        return frames;
      }

      const goLeft = queryKey < curr.value;
      rows.push({
        step: path.length,
        node: curr.value,
        cmp: `${queryKey} ${goLeft ? "<" : ">"} ${curr.value}`,
        action: goLeft ? "Go LEFT" : "Go RIGHT",
      });
      frames.push({
        title: `Comparison #${path.length}: ${queryKey} ${goLeft ? "<" : ">"} ${curr.value}`,
        path: [...path],
        foundNode: null,
        candidateNode: null,
        miss: false,
        rows: [...rows],
        cCode: goLeft ? `curr = curr->left; // Discard right subtree` : `curr = curr->right; // Discard left subtree`,
        paperAction: `Row ${path.length} in trace table: at ${curr.value}, ${queryKey} is ${
          goLeft ? "smaller -> move LEFT" : "larger -> move RIGHT"
        }.`,
        explanation: `Pruned entire ${goLeft ? "right" : "left"} branch and stepped ${
          goLeft ? "left" : "right"
        }.`,
      });
      curr = goLeft ? curr.left : curr.right;
    }

    rows.push({
      step: path.length + 1,
      node: "NULL",
      cmp: "curr == NULL",
      action: "NOT FOUND (Miss)",
    });
    frames.push({
      title: `Search Miss: Key ${queryKey} Not Found (Hit NULL)`,
      path: [...path],
      foundNode: null,
      candidateNode: null,
      miss: true,
      rows: [...rows],
      cCode: `return NULL; // Terminated after ${path.length} comparisons`,
      paperAction: `Reached open NULL pointer after ${path.length} checks. Write "Not Found" below your trace table.`,
      explanation: `Visited [${path.join(" -> ")}] -> NULL. Key ${queryKey} is absent.`,
    });
    return frames;
  }

  if (mode === "min" || mode === "max") {
    let curr = root;
    const path = [];
    const rows = [];
    const isMin = mode === "min";

    while (curr) {
      path.push(curr.value);
      const next = isMin ? curr.left : curr.right;
      rows.push({
        step: path.length,
        node: curr.value,
        cmp: next ? `${isMin ? "left" : "right"} != NULL` : `${isMin ? "left" : "right"} == NULL`,
        action: next ? (isMin ? "Slide LEFT" : "Slide RIGHT") : isMin ? "MINIMUM FOUND!" : "MAXIMUM FOUND!",
      });
      frames.push({
        title: next
          ? `Slide ${isMin ? "Left" : "Right"} Past ${curr.value}`
          : `${isMin ? "Minimum" : "Maximum"} Located: ${curr.value}`,
        path: [...path],
        foundNode: next ? null : curr.value,
        candidateNode: curr.value,
        miss: false,
        rows: [...rows],
        cCode: next
          ? `curr = curr->${isMin ? "left" : "right"};`
          : `return curr; // ${isMin ? "Min" : "Max"} = ${curr.value}`,
        paperAction: next
          ? `Keep sliding ${isMin ? "down-left" : "down-right"} past ${curr.value}.`
          : `Stopped because ${curr.value}->${isMin ? "left" : "right"} is empty! Answer = ${curr.value}.`,
        explanation: next
          ? `${curr.value} still has a ${isMin ? "left" : "right"} child.`
          : `No further ${isMin ? "smaller" : "larger"} key exists.`,
      });
      curr = next;
    }
    return frames;
  }

  // FLOOR (<= queryKey) or CEIL (>= queryKey)
  const isFloor = mode === "floor";
  let curr = root;
  let best = null;
  const path = [];
  const rows = [];

  while (curr) {
    path.push(curr.value);
    if (curr.value === queryKey) {
      best = curr.value;
      rows.push({
        step: path.length,
        node: curr.value,
        cmp: `${curr.value} == ${queryKey}`,
        action: `Exact ${isFloor ? "Floor" : "Ceil"} = ${best}!`,
      });
      frames.push({
        title: `Exact Match: ${isFloor ? "Floor" : "Ceil"}(${queryKey}) = ${best}`,
        path: [...path],
        foundNode: best,
        candidateNode: best,
        miss: false,
        rows: [...rows],
        cCode: `return curr; // Exact key match`,
        paperAction: `Exact match found: answer is ${best}!`,
        explanation: `Exact match means both Floor and Ceil equal ${best}.`,
      });
      return frames;
    }

    const updatesCandidate = isFloor ? curr.value < queryKey : curr.value > queryKey;
    if (updatesCandidate) best = curr.value;
    const goRight = isFloor ? updatesCandidate : !updatesCandidate;

    rows.push({
      step: path.length,
      node: curr.value,
      cmp: `${curr.value} ${curr.value < queryKey ? "<" : ">"} ${queryKey}`,
      action: updatesCandidate
        ? `Save candidate=${best}; Go ${goRight ? "RIGHT" : "LEFT"}`
        : `Too ${isFloor ? "big" : "small"}; Go ${goRight ? "RIGHT" : "LEFT"}`,
    });

    frames.push({
      title: updatesCandidate
        ? `New ${isFloor ? "Floor" : "Ceil"} Candidate: ${best}`
        : `${curr.value} Out of Bounds -> Step ${goRight ? "RIGHT" : "LEFT"}`,
      path: [...path],
      foundNode: null,
      candidateNode: best,
      miss: false,
      rows: [...rows],
      cCode: updatesCandidate
        ? `ans = ${best}; curr = curr->${goRight ? "right" : "left"};`
        : `curr = curr->${goRight ? "right" : "left"}; // ans stays ${best ?? "NULL"}`,
      paperAction: updatesCandidate
        ? `Since ${curr.value} satisfies ${isFloor ? "<=" : ">="} ${queryKey}, jot down candidate=${best}, then search ${
            goRight ? "right" : "left"
          } for a tighter match.`
        : `${curr.value} cannot be ${isFloor ? "floor" : "ceil"}, so move ${goRight ? "right" : "left"}.`,
      explanation: `Best ${isFloor ? "Floor" : "Ceil"} seen so far = ${best ?? "None yet"}.`,
    });

    curr = goRight ? curr.right : curr.left;
  }

  frames.push({
    title: `Final ${isFloor ? "Floor" : "Ceil"}(${queryKey}) = ${best ?? "NULL (None)"}`,
    path: [...path],
    foundNode: best,
    candidateNode: best,
    miss: best === null,
    rows: [...rows],
    cCode: `return ${best ?? "NULL"};`,
    paperAction: `Reached NULL! Last recorded candidate is ${best ?? "None (NULL)"}.`,
    explanation: `Finished path in ${path.length} comparisons. Result = ${best ?? "NULL"}.`,
  });
  return frames;
}

const PAPER_SEARCH_QUIZZES = [
  {
    id: "ps1",
    question:
      "Problem 1 (GATE Style Trap): Is [925, 202, 911, 240, 912, 245, 363] a valid BST search sequence when searching for 363?",
    answer: "NO — Impossible Search Sequence!",
    reason:
      "At 911, since 363 < 911 we went LEFT. Every key visited AFTER 911 must stay strictly < 911! However, 912 appears later in the sequence (912 > 911), breaking the upper ceiling!",
  },
  {
    id: "ps2",
    question:
      "Problem 2 (Trace Table & Floor/Ceil): On BST [50, 30, 70, 20, 40, 55, 60, 80], trace Search(58), Floor(58), and Ceil(58).",
    answer: "Search(58): Miss in 4 checks [50 -> 70 -> 60 -> 55 -> NULL] | Floor(58) = 55 | Ceil(58) = 60.",
    reason:
      "At 50 (<58 -> floor=50), at 70 (>58 -> ceil=70), at 60 (>58 -> ceil=60), at 55 (<58 -> floor=55, right is NULL).",
  },
];

export default function Topic4() {
  const [treeRoot] = useState(() =>
    [50, 30, 70, 20, 40, 60, 80, 55, 58].reduce((r, v) => insertPure(r, v), null)
  );
  const [mode, setMode] = useState("search");
  const [queryInput, setQueryInput] = useState("55");
  const [frames, setFrames] = useState([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;
    if (frameIdx < frames.length - 1) {
      const t = setTimeout(() => setFrameIdx((i) => i + 1), 1000);
      return () => clearTimeout(t);
    } else {
      setIsPlaying(false);
    }
  }, [isPlaying, frameIdx, frames]);

  const startQuery = useCallback(
    (selectedMode = mode, valOverride = null) => {
      const val = valOverride !== null ? valOverride : parseInt(queryInput, 10);
      if ((selectedMode === "search" || selectedMode === "floor" || selectedMode === "ceil") && isNaN(val)) return;
      if (valOverride !== null) setQueryInput(String(valOverride));
      setMode(selectedMode);
      const seq = buildQueryFrames(treeRoot, selectedMode, isNaN(val) ? 55 : val);
      setFrames(seq);
      setFrameIdx(0);
      setIsPlaying(true);
    },
    [mode, queryInput, treeRoot]
  );

  const currentFrame = useMemo(() => {
    if (frames.length > 0 && frames[frameIdx]) return frames[frameIdx];
    return {
      title: "Ready to Search or Query",
      path: [],
      foundNode: null,
      candidateNode: null,
      miss: false,
      rows: [],
      cCode: "// Click Search, Find Min, Find Max, Floor, or Ceil!",
      paperAction: "Enter a query key or click any node to watch its live Comparison Trace Table build step-by-step.",
      explanation: "BST Search discards half the tree at every step, running in O(h) time and O(1) iterative space.",
    };
  }, [frames, frameIdx]);

  const layout = useMemo(() => layoutTree(treeRoot), [treeRoot]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      {/* 1. HERO */}
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/60 border border-purple-500/30 p-7 sm:p-10 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 font-bold">
            MODULE 2 · TREES, BST &amp; AVL · TOPIC 4 (BST SEARCHING)
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            LOOKUP · MIN/MAX · FLOOR &amp; CEIL · O(1) SPACE
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          BST Searching:{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
            Lookup, Min/Max &amp; Floor/Ceil
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Every comparison inside a BST cuts away half the tree in a single pointer jump. Master <strong>Hit vs. Miss Lookup</strong>, <strong>Iterative O(1) Space Search</strong>, <strong>Minimum &amp; Maximum</strong>, <strong>Floor &amp; Ceil</strong>, and how to write a flawless <strong>Comparison Trace Table</strong> on exam paper!
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/2"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold"
          >
            Topic 2: BST General
          </Link>
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/3"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold"
          >
            Topic 3: BST Insertion
          </Link>
          <span className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold">
            Topic 4: BST Searching (Current)
          </span>
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/5"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
          >
            Topic 5: BST Deletion <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* 2. INTERACTIVE SEARCH & QUERY VISUALIZER */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-purple-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Compass className="w-6 h-6 text-purple-400" /> Interactive BST Search &amp; Query Simulator
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Test Search Hit (`55`), Search Miss (`65`), Min, Max, Floor (`58`), and Ceil (`58`) with a live Comparison Trace Table!
            </p>
          </div>
        </div>

        {/* Mode & Query Controls */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
          <input
            type="number"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Key (e.g. 55 or 65)"
            className="w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-purple-500"
          />
          <button
            type="button"
            onClick={() => startQuery("search", null)}
            className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1"
          >
            <Search className="w-3.5 h-3.5" /> Search Key
          </button>
          <button
            type="button"
            onClick={() => startQuery("search", 65)}
            className="px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-xs font-mono"
          >
            Demo Miss (65)
          </button>
          <button
            type="button"
            onClick={() => startQuery("floor", 58)}
            className="px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/40 text-cyan-200 text-xs font-mono"
          >
            Floor(58)
          </button>
          <button
            type="button"
            onClick={() => startQuery("ceil", 58)}
            className="px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/40 text-cyan-200 text-xs font-mono"
          >
            Ceil(58)
          </button>
          <button
            type="button"
            onClick={() => startQuery("min", null)}
            className="px-3 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-200 text-xs font-mono"
          >
            Find Min
          </button>
          <button
            type="button"
            onClick={() => startQuery("max", null)}
            className="px-3 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-200 text-xs font-mono"
          >
            Find Max
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <svg viewBox="0 0 760 350" className="w-full h-auto">
              {layout.edges.map((e, i) => {
                const active =
                  currentFrame.path.includes(e.fromVal) && currentFrame.path.includes(e.toVal);
                return (
                  <line
                    key={i}
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={active ? "#c084fc" : "#334155"}
                    strokeWidth={active ? "3.2" : "2"}
                  />
                );
              })}

              {layout.nodes.map((n, i) => {
                const isFound = currentFrame.foundNode === n.value;
                const isCand = currentFrame.candidateNode === n.value;
                const onPath = currentFrame.path.includes(n.value);

                let fill = "#0f172a";
                let stroke = "#38bdf8";
                if (isFound) {
                  fill = "#064e3b";
                  stroke = "#34d399";
                } else if (isCand) {
                  fill = "#164e63";
                  stroke = "#22d3ee";
                } else if (onPath) {
                  fill = "#3b0764";
                  stroke = "#c084fc";
                }

                return (
                  <g key={i} onClick={() => startQuery("search", n.value)} className="cursor-pointer">
                    <circle cx={n.x} cy={n.y} r="21" fill={fill} stroke={stroke} strokeWidth="2.5" />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="13"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {n.value}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={frames.length === 0 || frameIdx === 0}
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIdx((i) => Math.max(0, i - 1));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  disabled={frames.length === 0}
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  disabled={frames.length === 0 || frameIdx >= frames.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIdx((i) => Math.min(frames.length - 1, i + 1));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFrames([]);
                  setFrameIdx(0);
                  setIsPlaying(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            </div>
          </div>

          {/* Right: Live Comparison Trace Table (Exam Format!) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-purple-300 text-base">{currentFrame.title}</h3>
              <p className="text-xs text-slate-300">{currentFrame.explanation}</p>
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1">
                  <PenTool className="w-3.5 h-3.5" /> On Exam Paper:
                </div>
                <p className="text-amber-100/90">{currentFrame.paperAction}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 font-mono text-[11px] text-emerald-300">
                {currentFrame.cCode}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold text-cyan-300 font-mono uppercase">
                Live Pen &amp; Paper Comparison Trace Table
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] font-mono text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-1.5 pr-2">Step</th>
                      <th className="py-1.5 pr-2">Node</th>
                      <th className="py-1.5 pr-2">Check</th>
                      <th className="py-1.5">Decision</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentFrame.rows.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-3 text-slate-500 text-center">
                          Run any query to populate trace table
                        </td>
                      </tr>
                    ) : (
                      currentFrame.rows.map((r) => (
                        <tr key={r.step} className="border-b border-slate-900 text-slate-200">
                          <td className="py-1.5 pr-2 text-slate-400">{r.step}</td>
                          <td className="py-1.5 pr-2 font-bold text-cyan-300">{r.node}</td>
                          <td className="py-1.5 pr-2">{r.cmp}</td>
                          <td className="py-1.5 text-emerald-300">{r.action}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PEN & PAPER PRACTICE */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
            <PenTool className="w-3.5 h-3.5" /> PEN &amp; PAPER EXAM DRILL
          </span>
          <h2 className="text-2xl font-bold text-white">
            Exam Search-Path &amp; Trace Table Drills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {PAPER_SEARCH_QUIZZES.map((q) => {
            const shown = Boolean(revealed[q.id]);
            return (
              <div key={q.id} className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">{q.question}</p>
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${
                      shown
                        ? "bg-emerald-600/20 border border-emerald-500/40 text-emerald-300"
                        : "bg-amber-600 hover:bg-amber-500 text-white"
                    }`}
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {shown ? "Hide" : "Show Answer"}
                  </button>
                </div>
                {shown && (
                  <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs">
                    <div className="font-mono font-bold text-emerald-300">{q.answer}</div>
                    <p className="text-slate-300 leading-relaxed">{q.reason}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. C CODE */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-purple-400 flex items-center gap-2">
            <Terminal className="w-6 h-6" /> C Implementation: Iterative Search, Min/Max &amp; Floor/Ceil
          </h2>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            bst_searching_demo.c
          </span>
        </div>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="bst_searching_demo.c" />
      </section>

      {/* 5. FAQS */}
      <section className="max-w-6xl mx-auto">
        <FAQTemplate
          title="BST Searching & Queries: 30 Mastery Questions"
          subtitle="Check your mastery of search complexity, GATE trace validity, Min/Max, and Floor/Ceil"
          questions={questions}
        />
      </section>

      {/* 6. PRINTABLE NOTE & MENTOR */}
      <section className="max-w-6xl mx-auto">
        <PlainTextPrint
          content={noteText}
          title="DSA Topic 4: BST Searching, Min/Max & Floor/Ceil Study Note"
          downloadFileName="DSA_BST_Searching_Study_Note.txt"
        />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher
          topicName="BST Searching & Query Operations"
          mentorAdvice="In written exams, always draw a 4-column Trace Table (Step | Node | Comparison | Next Direction) when tracing a BST lookup. It earns full step-marking even under strict evaluation!"
        />
      </section>
    </div>
  );
}
