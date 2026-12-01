// ============================================================================
// Topic3.jsx - BST Insertion: Recursive & Iterative Mechanics, Order Impact & Build
// Gold Standard DSA Tutorial (Coder & AccoTax, Barrackpore Lab)
// Mentor: Sukanta Hui
// ============================================================================

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/bst_insertion_demo.c?raw";
import {
  Plus,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  PenTool,
  Eye,
  EyeOff,
  Terminal,
  CheckCircle2,
  ArrowRight,
  Layers,
} from "lucide-react";

class Node {
  constructor(value, left = null, right = null, count = 1) {
    this.value = value;
    this.left = left;
    this.right = right;
    this.count = count;
  }
}

const cloneTree = (r) =>
  r ? new Node(r.value, cloneTree(r.left), cloneTree(r.right), r.count) : null;

const insertPure = (r, val, allowCount = false) => {
  if (!r) return new Node(val);
  if (val < r.value) return new Node(r.value, insertPure(r.left, val, allowCount), r.right, r.count);
  if (val > r.value) return new Node(r.value, r.left, insertPure(r.right, val, allowCount), r.count);
  return new Node(r.value, r.left, r.right, allowCount ? r.count + 1 : r.count);
};

const getInorder = (r, out = []) => {
  if (!r) return out;
  getInorder(r.left, out);
  out.push(r.count > 1 ? `${r.value}(x${r.count})` : String(r.value));
  getInorder(r.right, out);
  return out;
};

const getHeight = (r) => (!r ? 0 : 1 + Math.max(getHeight(r.left), getHeight(r.right)));

const layoutTree = (node, depth = 0, minX = 40, maxX = 720, yStep = 64) => {
  if (!node) return { nodes: [], edges: [] };
  const x = (minX + maxX) / 2;
  const y = 44 + depth * yStep;
  const cur = { value: node.value, count: node.count, x, y };
  const nodes = [cur];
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

function generateInsertSteps(root, key, dupMode = "ignore") {
  const frames = [];
  const snap = cloneTree(root);

  if (!snap) {
    frames.push({
      title: `Tree Is Empty -> ${key} Becomes the Root!`,
      tree: new Node(key),
      path: [key],
      newNode: key,
      duplicateNode: null,
      cCode: `if (root == NULL) return createNode(${key});`,
      paperAction: `Draw circle ${key} right at the top-center of your empty page!`,
      explanation: `Since root == NULL, ${key} initializes the BST as a single root node.`,
    });
    return frames;
  }

  let curr = snap;
  const path = [];
  let dup = false;

  while (curr) {
    path.push(curr.value);
    if (key === curr.value) {
      dup = true;
      frames.push({
        title: `Duplicate Found at Node ${curr.value}!`,
        tree: snap,
        path: [...path],
        newNode: null,
        duplicateNode: curr.value,
        cCode:
          dupMode === "count"
            ? `// ${key} == curr->data -> curr->count++;`
            : `// ${key} == curr->data -> Duplicate ignored! return root;`,
        paperAction:
          dupMode === "count"
            ? `Landed on existing ${key}! Write "(x2)" next to ${key} instead of drawing a duplicate circle.`
            : `Key ${key} already exists in your drawing! Stop and ignore duplicate.`,
        explanation: `${key} matches existing node ${curr.value}. Standard BSTs keep keys unique.`,
      });
      break;
    }

    const goLeft = key < curr.value;
    frames.push({
      title: `Compare ${key} vs ${curr.value} -> Step ${goLeft ? "LEFT" : "RIGHT"}`,
      tree: snap,
      path: [...path],
      newNode: null,
      duplicateNode: null,
      cCode: goLeft
        ? `// ${key} < ${curr.value} -> root->left = insert(root->left, ${key});`
        : `// ${key} > ${curr.value} -> root->right = insert(root->right, ${key});`,
      paperAction: `Point pen at ${curr.value}. Since ${key} is ${
        goLeft ? "smaller" : "larger"
      } than ${curr.value}, move down-${goLeft ? "left" : "right"}.`,
      explanation: `${key} ${goLeft ? "<" : ">"} ${curr.value}, so descend to the ${
        goLeft ? "left" : "right"
      } branch.`,
    });

    const next = goLeft ? curr.left : curr.right;
    if (!next) {
      const updated = insertPure(snap, key, dupMode === "count");
      frames.push({
        title: `Empty Slot Found! Attach ${key} as ${curr.value}->${goLeft ? "left" : "right"}`,
        tree: updated,
        path: [...path, key],
        newNode: key,
        duplicateNode: null,
        cCode: `${curr.value}->${goLeft ? "left" : "right"} = createNode(${key});`,
        paperAction: `Hit open empty space below ${curr.value}'s ${
          goLeft ? "left" : "right"
        } side! Draw circle ${key} and connect the arrow.`,
        explanation: `Reached NULL at ${curr.value}->${goLeft ? "left" : "right"}. New leaf node ${key} is attached cleanly!`,
      });
      break;
    }
    curr = next;
  }

  if (dup && dupMode === "count") {
    frames.push({
      title: `Counter Updated on ${key}`,
      tree: insertPure(snap, key, true),
      path: [...path],
      newNode: null,
      duplicateNode: key,
      cCode: `curr->count++; // Frequency incremented cleanly`,
      paperAction: `Frequency counter on ${key} incremented.`,
      explanation: `Count stored inside existing node ${key} without corrupting BST links.`,
    });
  }

  return frames;
}

const SEQUENCE_PRESETS = [
  {
    id: "bal",
    label: "Balanced Build [50, 30, 70, 20, 40, 60, 80]",
    badge: "Height 3 · O(log N)",
    keys: [50, 30, 70, 20, 40, 60, 80],
    nextKey: 35,
  },
  {
    id: "skew",
    label: "Sorted Input [10, 20, 30, 40, 50]",
    badge: "Skewed Chain · O(N)",
    keys: [10, 20, 30, 40, 50],
    nextKey: 60,
  },
  {
    id: "zigzag",
    label: "Zig-Zag Order [50, 10, 40, 20, 30]",
    badge: "Zig-Zag Chain",
    keys: [50, 10, 40, 20],
    nextKey: 30,
  },
  {
    id: "empty",
    label: "Start Fresh From Empty Tree",
    badge: "NULL Start",
    keys: [],
    nextKey: 45,
  },
];

const PAPER_BUILD_PROBLEMS = [
  {
    id: "pb1",
    title: "Practice 1: Build BST from [45, 25, 65, 15, 35, 55, 75, 30]",
    inorder: "15, 25, 30, 35, 45, 55, 65, 75",
    height: "4 levels",
    notes:
      "45 is Root. 25 goes left, 65 right. Under 25: 15 left, 35 right. Finally 30 < 45 -> > 25 -> < 35, attaching as 35->left!",
    svgNodes: [
      { v: 45, x: 120, y: 20 },
      { v: 25, x: 65, y: 55 },
      { v: 65, x: 175, y: 55 },
      { v: 15, x: 35, y: 95 },
      { v: 35, x: 95, y: 95 },
      { v: 55, x: 148, y: 95 },
      { v: 75, x: 205, y: 95 },
      { v: 30, x: 75, y: 135, isNew: true },
    ],
    svgEdges: [
      { x1: 120, y1: 20, x2: 65, y2: 55 },
      { x1: 120, y1: 20, x2: 175, y2: 55 },
      { x1: 65, y1: 55, x2: 35, y2: 95 },
      { x1: 65, y1: 55, x2: 95, y2: 95 },
      { x1: 175, y1: 55, x2: 148, y2: 95 },
      { x1: 175, y1: 55, x2: 205, y2: 95 },
      { x1: 95, y1: 95, x2: 75, y2: 135 },
    ],
  },
  {
    id: "pb2",
    title: "Practice 2: Build BST from Sorted List [10, 20, 30, 40, 50]",
    inorder: "10, 20, 30, 40, 50",
    height: "5 levels (Right-Skewed!)",
    notes:
      "Every single key is larger than all previous keys! Each attaches to the right pointer, creating a 5-node straight right-skewed chain.",
    svgNodes: [
      { v: 10, x: 55, y: 20 },
      { v: 20, x: 90, y: 48 },
      { v: 30, x: 125, y: 76 },
      { v: 40, x: 160, y: 104 },
      { v: 50, x: 195, y: 132, isNew: true },
    ],
    svgEdges: [
      { x1: 55, y1: 20, x2: 90, y2: 48 },
      { x1: 90, y1: 48, x2: 125, y2: 76 },
      { x1: 125, y1: 76, x2: 160, y2: 104 },
      { x1: 160, y1: 104, x2: 195, y2: 132 },
    ],
  },
];

export default function Topic3() {
  const [treeRoot, setTreeRoot] = useState(() =>
    [50, 30, 70, 20, 40, 60, 80].reduce((r, v) => insertPure(r, v), null)
  );
  const [inputKey, setInputKey] = useState("35");
  const [dupMode, setDupMode] = useState("ignore");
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
      const last = frames[frames.length - 1];
      if (last?.tree) setTreeRoot(last.tree);
      setIsPlaying(false);
    }
  }, [isPlaying, frameIdx, frames]);

  const currentFrame = useMemo(() => {
    if (frames.length > 0 && frames[frameIdx]) return frames[frameIdx];
    return {
      title: "Ready to Insert a Key",
      tree: treeRoot,
      path: [],
      newNode: null,
      duplicateNode: null,
      cCode: "// Every new BST node attaches at an open NULL leaf slot!",
      paperAction: "Enter a number above and click 'Animate Insert' to trace from Root down to the NULL slot.",
      explanation: "Type any integer or choose a preset build pattern above.",
    };
  }, [frames, frameIdx, treeRoot]);

  const layout = useMemo(() => layoutTree(currentFrame.tree), [currentFrame.tree]);
  const inorderArr = useMemo(() => getInorder(currentFrame.tree), [currentFrame.tree]);

  const handleAnimateInsert = useCallback(
    (customVal = null) => {
      const val = customVal !== null ? customVal : parseInt(inputKey, 10);
      if (isNaN(val)) return;
      const seq = generateInsertSteps(treeRoot, val, dupMode);
      setFrames(seq);
      setFrameIdx(0);
      setIsPlaying(true);
    },
    [inputKey, treeRoot, dupMode]
  );

  const handleLoadPreset = (preset) => {
    const built = preset.keys.reduce((r, v) => insertPure(r, v), null);
    setTreeRoot(built);
    setInputKey(String(preset.nextKey));
    setFrames([]);
    setFrameIdx(0);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      {/* 1. HERO */}
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 p-7 sm:p-10 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            MODULE 2 · TREES, BST &amp; AVL · TOPIC 3 (BST INSERTION)
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            RECURSIVE · ITERATIVE · ORDER IMPACT
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          BST Insertion:{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
            Step-by-Step Build &amp; Order Mechanics
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Learn how every inserted value travels down from the Root to find its exact open leaf slot, why inserting the <strong>same numbers in different orders</strong> creates drastically different tree heights, and how iterative C code saves call-stack memory.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/2"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
          >
            Topic 2: BST General
          </Link>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">
            Topic 3: BST Insertion (Current)
          </span>
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/4"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
          >
            Topic 4: BST Searching <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/5"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
          >
            Topic 5: BST Deletion <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* 2. INTERACTIVE INSERTION SIMULATOR */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-emerald-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Plus className="w-6 h-6 text-emerald-400" /> Interactive Step-by-Step BST Insertion Lab
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Watch how <code className="text-emerald-300 font-mono">key &lt; curr</code> and{" "}
              <code className="text-emerald-300 font-mono">key &gt; curr</code> steer each node straight to an open leaf!
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Duplicates:</span>
            <button
              type="button"
              onClick={() => setDupMode((m) => (m === "ignore" ? "count" : "ignore"))}
              className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 font-bold"
            >
              {dupMode === "ignore" ? "Ignore Duplicates" : "Count Frequency (x2)"}
            </button>
          </div>
        </div>

        {/* Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {SEQUENCE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleLoadPreset(p)}
              className="text-left p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/50 text-xs transition"
            >
              <span className="text-[10px] font-mono text-emerald-400 font-bold">{p.badge}</span>
              <div className="font-semibold text-slate-200 mt-0.5">{p.label}</div>
            </button>
          ))}
        </div>

        {/* Input Row */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
          <input
            type="number"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="Value to insert (e.g. 35)"
            className="w-48 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-emerald-500"
          />
          <button
            type="button"
            onClick={() => handleAnimateInsert(null)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Animate Insert
          </button>
          <button
            type="button"
            onClick={() => handleAnimateInsert(Math.floor(Math.random() * 88) + 10)}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono"
          >
            + Random Key
          </button>
          <button
            type="button"
            onClick={() => handleLoadPreset(SEQUENCE_PRESETS[0])}
            className="ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {/* SVG + Step Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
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
                    stroke={active ? "#10b981" : "#334155"}
                    strokeWidth={active ? "3" : "2"}
                  />
                );
              })}

              {layout.nodes.length === 0 ? (
                <text x="380" y="175" textAnchor="middle" fill="#64748b" fontSize="15" fontFamily="monospace">
                  root == NULL (Click Animate Insert to add Root!)
                </text>
              ) : (
                layout.nodes.map((n, i) => {
                  const isNew = currentFrame.newNode === n.value;
                  const isDup = currentFrame.duplicateNode === n.value;
                  const onPath = currentFrame.path.includes(n.value);

                  let fill = "#0f172a";
                  let stroke = "#38bdf8";
                  if (isNew) {
                    fill = "#064e3b";
                    stroke = "#34d399";
                  } else if (isDup) {
                    fill = "#701a75";
                    stroke = "#e879f9";
                  } else if (onPath) {
                    fill = "#451a03";
                    stroke = "#fbbf24";
                  }

                  return (
                    <g key={i}>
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
                        {n.count > 1 ? `${n.value}(x${n.count})` : n.value}
                      </text>
                      {isNew && (
                        <text
                          x={n.x}
                          y={n.y - 26}
                          textAnchor="middle"
                          fill="#34d399"
                          fontSize="10"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          NEW LEAF
                        </text>
                      )}
                    </g>
                  );
                })
              )}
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
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  disabled={frames.length === 0 || frameIdx >= frames.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    const next = Math.min(frames.length - 1, frameIdx + 1);
                    setFrameIdx(next);
                    if (next === frames.length - 1 && frames[next]?.tree) {
                      setTreeRoot(frames[next].tree);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs font-mono text-slate-400">
                Height: <strong className="text-amber-300">{getHeight(currentFrame.tree)}</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-emerald-300 text-base">{currentFrame.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{currentFrame.explanation}</p>
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 space-y-1 text-xs">
                <div className="font-bold text-amber-300 flex items-center gap-1">
                  <PenTool className="w-3.5 h-3.5" /> On Paper:
                </div>
                <p className="text-amber-100/90">{currentFrame.paperAction}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1 text-xs font-mono">
                <div className="text-emerald-400 font-bold">C Pointer Trace:</div>
                <div className="text-emerald-200 break-words">{currentFrame.cCode}</div>
              </div>
            </div>

            <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 text-xs space-y-1">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Sorted Inorder Sequence:
              </div>
              <div className="font-mono text-slate-200">
                [{inorderArr.length > 0 ? inorderArr.join(", ") : "Empty"}]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PEN & PAPER CONSTRUCTION GUIDE */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
            <PenTool className="w-3.5 h-3.5" /> PEN &amp; PAPER CONSTRUCTION GUIDE
          </span>
          <h2 className="text-2xl font-bold text-white">
            How a Student Builds a BST From an Array on Paper
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
            1. First number becomes the <strong>Root</strong>. 2. For every subsequent number, start from Root again (<code className="font-mono">&lt;</code> go Left, <code className="font-mono">&gt;</code> go Right) until hitting an empty space. 3. Never move already drawn circles! 4. Verify node count and Inorder sequence at the end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {PAPER_BUILD_PROBLEMS.map((p) => {
            const shown = Boolean(revealed[p.id]);
            return (
              <div key={p.id} className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm text-white">{p.title}</div>
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${
                      shown
                        ? "bg-emerald-600/20 border border-emerald-500/40 text-emerald-300"
                        : "bg-amber-600 hover:bg-amber-500 text-white"
                    }`}
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {shown ? "Hide Drawing" : "Show Drawing"}
                  </button>
                </div>

                {shown && (
                  <div className="space-y-3 pt-2 border-t border-slate-800">
                    <svg viewBox="0 0 240 155" className="w-full max-w-[240px] mx-auto bg-slate-900/60 rounded-xl p-2">
                      {p.svgEdges.map((e, i) => (
                        <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#475569" strokeWidth="1.8" />
                      ))}
                      {p.svgNodes.map((n, i) => (
                        <g key={i}>
                          <circle
                            cx={n.x}
                            cy={n.y}
                            r="13"
                            fill={n.isNew ? "#064e3b" : "#0f172a"}
                            stroke={n.isNew ? "#34d399" : "#38bdf8"}
                            strokeWidth="2"
                          />
                          <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            {n.v}
                          </text>
                        </g>
                      ))}
                    </svg>
                    <div className="text-xs text-slate-300">{p.notes}</div>
                    <div className="text-[11px] font-mono text-emerald-300 bg-emerald-950/40 p-2 rounded border border-emerald-500/30">
                      Height: {p.height} | Inorder: [{p.inorder}]
                    </div>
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
          <h2 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
            <Terminal className="w-6 h-6" /> C Implementation: Recursive &amp; Iterative O(1)-Space Insertion
          </h2>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            bst_insertion_demo.c
          </span>
        </div>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="bst_insertion_demo.c" />
      </section>

      {/* 5. FAQS */}
      <section className="max-w-6xl mx-auto">
        <FAQTemplate
          title="BST Insertion: 30 Practice & Exam Questions"
          subtitle="Master recursive vs iterative insertion, input order impact, and duplicate handling"
          questions={questions}
        />
      </section>

      {/* 6. PRINTABLE NOTE & MENTOR */}
      <section className="max-w-6xl mx-auto">
        <PlainTextPrint
          content={noteText}
          title="DSA Topic 3: BST Insertion Mechanics & Build Order Study Note"
          downloadFileName="DSA_BST_Insertion_Study_Note.txt"
        />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher
          topicName="BST Insertion Mechanics"
          mentorAdvice="When building a BST on paper from a list of numbers, always place your pencil back at the ROOT for every single number. Never assume two consecutive numbers sit near each other!"
        />
      </section>
    </div>
  );
}
