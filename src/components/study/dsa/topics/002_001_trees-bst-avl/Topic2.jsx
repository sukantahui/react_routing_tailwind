// ============================================================================
// Topic2.jsx - Binary Search Tree (General): Architecture, Invariants & Validation
// Gold Standard DSA Tutorial (Coder & AccoTax, Barrackpore Lab)
// Mentor: Sukanta Hui
// ============================================================================

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/bst_general_validation_demo.c?raw";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  PenTool,
  Eye,
  EyeOff,
  Search,
  Terminal,
  Lightbulb,
  Layers,
  Scale,
  ArrowRight,
} from "lucide-react";

// ============================================================================
// TREE PRESETS FOR INTERACTIVE BST VALIDATOR & SKEWNESS INSPECTOR
// ============================================================================
const TREE_PRESETS = [
  {
    id: "balanced",
    label: "1. Balanced Valid BST",
    badge: "VALID · O(log N)",
    badgeColor: "text-emerald-300 bg-emerald-950/60 border-emerald-500/40",
    description:
      "Every node obeys the global range (min, max) and height stays compact at 3 levels.",
    tree: {
      val: 50,
      left: {
        val: 30,
        left: { val: 20, left: null, right: null },
        right: { val: 40, left: null, right: null },
      },
      right: {
        val: 70,
        left: { val: 60, left: null, right: null },
        right: { val: 80, left: null, right: null },
      },
    },
  },
  {
    id: "trap_left",
    label: "2. Exam Trap: Left Subtree Violation",
    badge: "INVALID BST",
    badgeColor: "text-rose-300 bg-rose-950/60 border-rose-500/40",
    description:
      "Node 60 is larger than 30 (looks fine locally!), BUT 60 sits inside Root 50's LEFT subtree where all nodes must be < 50!",
    tree: {
      val: 50,
      left: {
        val: 30,
        left: { val: 20, left: null, right: null },
        right: { val: 60, left: null, right: null },
      },
      right: {
        val: 70,
        left: null,
        right: { val: 80, left: null, right: null },
      },
    },
  },
  {
    id: "trap_right",
    label: "3. Exam Trap: Right Subtree Violation",
    badge: "INVALID BST",
    badgeColor: "text-rose-300 bg-rose-950/60 border-rose-500/40",
    description:
      "Node 45 is smaller than 70 (looks fine locally!), BUT 45 sits inside Root 50's RIGHT subtree where all nodes must be > 50!",
    tree: {
      val: 50,
      left: {
        val: 30,
        left: { val: 20, left: null, right: null },
        right: null,
      },
      right: {
        val: 70,
        left: { val: 45, left: null, right: null },
        right: { val: 80, left: null, right: null },
      },
    },
  },
  {
    id: "right_skewed",
    label: "4. Right-Skewed Chain (Sorted Input)",
    badge: "VALID · SKEWED O(N)",
    badgeColor: "text-amber-300 bg-amber-950/60 border-amber-500/40",
    description:
      "Inserting [10, 20, 30, 40, 50] in ascending order produces a valid BST whose height equals N (degrades into a linked list!).",
    tree: {
      val: 10,
      left: null,
      right: {
        val: 20,
        left: null,
        right: {
          val: 30,
          left: null,
          right: {
            val: 40,
            left: null,
            right: { val: 50, left: null, right: null },
          },
        },
      },
    },
  },
  {
    id: "left_skewed",
    label: "5. Left-Skewed Chain (Reverse Sorted)",
    badge: "VALID · SKEWED O(N)",
    badgeColor: "text-amber-300 bg-amber-950/60 border-amber-500/40",
    description:
      "Inserting [50, 40, 30, 20, 10] in descending order chains everything leftward.",
    tree: {
      val: 50,
      left: {
        val: 40,
        left: {
          val: 30,
          left: {
            val: 20,
            left: { val: 10, left: null, right: null },
            right: null,
          },
          right: null,
        },
        right: null,
      },
      right: null,
    },
  },
];

// Analyze tree bounds, inorder, height, and validity
function analyzeTree(node, minB = -Infinity, maxB = Infinity, depth = 0, minX = 40, maxX = 720) {
  if (!node) return { nodes: [], edges: [], inorder: [], height: 0, violations: [] };

  const x = (minX + maxX) / 2;
  const y = 52 + depth * 68;
  const isValidHere = node.val > minB && node.val < maxB;

  const leftRes = analyzeTree(node.left, minB, node.val, depth + 1, minX, x);
  const rightRes = analyzeTree(node.right, node.val, maxB, depth + 1, x, maxX);

  const curNode = {
    val: node.val,
    x,
    y,
    minB,
    maxB,
    isValidHere,
    rangeText: `(${minB === -Infinity ? "-∞" : minB}, ${maxB === Infinity ? "+∞" : maxB})`,
  };

  const edges = [...leftRes.edges, ...rightRes.edges];
  if (node.left && leftRes.nodes[0]) {
    edges.push({
      x1: x,
      y1: y,
      x2: leftRes.nodes[0].x,
      y2: leftRes.nodes[0].y,
      valid: leftRes.nodes[0].isValidHere,
    });
  }
  if (node.right && rightRes.nodes[0]) {
    edges.push({
      x1: x,
      y1: y,
      x2: rightRes.nodes[0].x,
      y2: rightRes.nodes[0].y,
      valid: rightRes.nodes[0].isValidHere,
    });
  }

  const violations = [
    ...(isValidHere ? [] : [{ val: node.val, range: curNode.rangeText }]),
    ...leftRes.violations,
    ...rightRes.violations,
  ];

  return {
    nodes: [curNode, ...leftRes.nodes, ...rightRes.nodes],
    edges,
    inorder: [...leftRes.inorder, node.val, ...rightRes.inorder],
    height: 1 + Math.max(leftRes.height, rightRes.height),
    violations,
  };
}

const GLOSSARY = [
  {
    id: "prop",
    term: "BST Ordering Property",
    badge: "Core Definition",
    simple: "Every key in the entire left subtree < node.key, and every key in the entire right subtree > node.key.",
    note: "Applies recursively to ALL ancestors, not just immediate parent/child pairs.",
  },
  {
    id: "inorder",
    term: "Sorted Inorder Theorem",
    badge: "Proof Tool",
    simple: "Inorder traversal (Left -> Root -> Right) of any valid BST visits nodes in strictly ascending order.",
    note: "If Inorder is NOT strictly increasing, the tree is guaranteed NOT to be a BST.",
  },
  {
    id: "bounds",
    term: "(Min, Max) Window Constraint",
    badge: "Validation Method",
    simple: "Root begins with (-∞, +∞). Going left tightens upper bound (max = parent); going right tightens lower bound (min = parent).",
    note: "Catches multi-level traps where a grandchild crosses an ancestor's limit.",
  },
  {
    id: "skewed",
    term: "Skewed (Degenerate) BST",
    badge: "Worst Case O(N)",
    simple: "A valid BST where every node has at most 1 child (like a linked list), giving height h = N.",
    note: "Caused by inserting sorted or reverse-sorted data into an unbalanced BST.",
  },
  {
    id: "balanced",
    term: "Balanced BST",
    badge: "Target O(log N)",
    simple: "A BST whose height stays close to log2(N), keeping Search, Insert, and Delete ultra-fast.",
    note: "Trees of 1,000,000 nodes need only ~20 comparisons when balanced!",
  },
  {
    id: "struct",
    term: "24-Byte C Node Struct",
    badge: "Memory Layout",
    simple: "struct BSTNode { int data; struct BSTNode *left, *right; }; occupies 24 bytes on 64-bit systems (4B int + 4B pad + 16B pointers).",
    note: "Nodes live on the heap via malloc() and connect via memory addresses.",
  },
];

const PAPER_CHECKS = [
  {
    id: "chk1",
    title: "Practice 1: Is Tree A [Root=50, L=30 (L=20, R=55), R=70] a Valid BST?",
    treeNodes: [
      { v: 50, x: 120, y: 24, ok: true },
      { v: 30, x: 65, y: 70, ok: true },
      { v: 70, x: 175, y: 70, ok: true },
      { v: 20, x: 35, y: 120, ok: true },
      { v: 55, x: 95, y: 120, ok: false },
    ],
    edges: [
      { x1: 120, y1: 24, x2: 65, y2: 70 },
      { x1: 120, y1: 24, x2: 175, y2: 70 },
      { x1: 65, y1: 70, x2: 35, y2: 120 },
      { x1: 65, y1: 70, x2: 95, y2: 120, bad: true },
    ],
    verdict: "INVALID BST",
    inorder: "20, 30, 55, 50, 70 (Drop from 55 -> 50!)",
    reason:
      "Node 55 is > 30 locally, but its allowed window from Root 50 is (30, 50). Since 55 >= 50, it violates Root 50!",
  },
  {
    id: "chk2",
    title: "Practice 2: Is Tree B [Root=40, L=20 (R=35 -> L=28), R=60] a Valid BST?",
    treeNodes: [
      { v: 40, x: 120, y: 22, ok: true },
      { v: 20, x: 65, y: 65, ok: true },
      { v: 60, x: 175, y: 65, ok: true },
      { v: 35, x: 98, y: 105, ok: true },
      { v: 28, x: 74, y: 140, ok: true },
    ],
    edges: [
      { x1: 120, y1: 22, x2: 65, y2: 65 },
      { x1: 120, y1: 22, x2: 175, y2: 65 },
      { x1: 65, y1: 65, x2: 98, y2: 105 },
      { x1: 98, y1: 105, x2: 74, y2: 140 },
    ],
    verdict: "VALID BST",
    inorder: "20, 28, 35, 40, 60 (Strictly Sorted!)",
    reason:
      "Windows: 40 (-∞,+∞), 20 (-∞,40), 35 (20,40), 28 (20,35), 60 (40,+∞). Every single node falls inside its window!",
  },
];

export default function Topic2() {
  const [selectedPresetId, setSelectedPresetId] = useState("trap_left");
  const [showBounds, setShowBounds] = useState(true);
  const [glossarySearch, setGlossarySearch] = useState("");
  const [activeGlossaryId, setActiveGlossaryId] = useState("prop");
  const [revealed, setRevealed] = useState({});

  const preset = useMemo(
    () => TREE_PRESETS.find((p) => p.id === selectedPresetId) || TREE_PRESETS[0],
    [selectedPresetId]
  );

  const analysis = useMemo(() => analyzeTree(preset.tree), [preset]);
  const isOverallValid = analysis.violations.length === 0;

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.simple.toLowerCase().includes(q) ||
        g.note.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const toggleReveal = (id) => setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      {/* 1. HERO SECTION */}
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">
            MODULE 2 · TREES, BST &amp; AVL · TOPIC 2 (BST GENERAL)
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            INVARIANTS · VALIDATION · COMPLEXITY
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Binary Search Tree (General):{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
            Core Rules &amp; Invariants
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Before inserting, searching, or deleting nodes, you must master the <strong>single global rule</strong> that gives a Binary Search Tree its logarithmic <code className="text-cyan-300 font-mono">O(log N)</code> speed — and learn why checking only immediate child nodes is the #1 exam trap!
        </p>

        {/* Navigation Strip across the 4 Dedicated BST Topics */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold">
            Topic 2: BST General (Current)
          </span>
          <Link
            to="/dsa/topic/002_001_trees-bst-avl/3"
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
          >
            Topic 3: BST Insertion <ArrowRight className="w-3.5 h-3.5" />
          </Link>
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

      {/* 2. INTERACTIVE GLOSSARY */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-sky-300 flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> Core BST Vocabulary
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Search concepts..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredGlossary.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGlossaryId(g.id)}
              className={`text-left p-4 rounded-2xl border transition-all ${
                activeGlossaryId === g.id
                  ? "bg-sky-950/40 border-sky-400/60"
                  : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
              }`}
            >
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-sky-300">
                {g.badge}
              </span>
              <div className="font-bold text-sm text-white mt-1.5">{g.term}</div>
              <p className="text-xs text-slate-400 mt-1">{g.simple}</p>
              {activeGlossaryId === g.id && (
                <p className="text-xs text-amber-300 mt-2 pt-2 border-t border-slate-800">
                  Key Takeaway: {g.note}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE VALID BST & RANGE BOUND VISUALIZER */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Scale className="w-6 h-6 text-sky-400" /> Interactive BST Invariant &amp; Range Bound Lab
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Switch presets to compare a <strong>Balanced BST</strong>, classic <strong>Exam Trap Invalid Trees</strong>, and <strong>Skewed Degenerate Chains</strong>.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={showBounds}
              onChange={(e) => setShowBounds(e.target.checked)}
              className="accent-sky-400"
            />
            Show (Min, Max) Windows on Nodes
          </label>
        </div>

        {/* Preset Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {TREE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPresetId(p.id)}
              className={`text-left p-3 rounded-xl border transition-all text-xs ${
                selectedPresetId === p.id
                  ? "bg-sky-950/60 border-sky-400 text-white"
                  : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              <span className={`inline-block text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border mb-1 ${p.badgeColor}`}>
                {p.badge}
              </span>
              <div className="font-semibold">{p.label}</div>
            </button>
          ))}
        </div>

        {/* Visualization + Diagnostics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <svg viewBox="0 0 760 390" className="w-full h-auto">
              {analysis.edges.map((e, idx) => (
                <line
                  key={idx}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.valid ? "#334155" : "#fb7185"}
                  strokeWidth={e.valid ? "2" : "3"}
                  strokeDasharray={e.valid ? undefined : "5 3"}
                />
              ))}

              {analysis.nodes.map((n, idx) => (
                <g key={idx}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="21"
                    fill={n.isValidHere ? "#0f172a" : "#881337"}
                    stroke={n.isValidHere ? "#38bdf8" : "#fb7185"}
                    strokeWidth={n.isValidHere ? "2.2" : "3.2"}
                  />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="13"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {n.val}
                  </text>
                  {showBounds && (
                    <text
                      x={n.x}
                      y={n.y - 26}
                      textAnchor="middle"
                      fill={n.isValidHere ? "#94a3b8" : "#fda4af"}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={n.isValidHere ? "normal" : "bold"}
                    >
                      {n.rangeText}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div
              className={`border rounded-2xl p-4 space-y-2 ${
                isOverallValid
                  ? "bg-emerald-950/30 border-emerald-500/40"
                  : "bg-rose-950/30 border-rose-500/40"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isOverallValid ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400" />
                )}
                <span className={isOverallValid ? "text-emerald-300" : "text-rose-300"}>
                  {isOverallValid ? "VALID BST INVARIANT" : "INVALID BST VIOLATION!"}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{preset.description}</p>
              {!isOverallValid && (
                <div className="text-xs font-mono text-rose-300 bg-slate-950/80 p-2.5 rounded-lg border border-rose-500/30">
                  Violation: Node {analysis.violations[0].val} does NOT lie inside window{" "}
                  {analysis.violations[0].range}!
                </div>
              )}
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
              <div className="font-bold text-sky-300">Live Metrics &amp; Inorder Proof</div>
              <div className="flex justify-between font-mono text-slate-300">
                <span>Total Nodes (N):</span>
                <span className="text-white font-bold">{analysis.nodes.length}</span>
              </div>
              <div className="flex justify-between font-mono text-slate-300">
                <span>Tree Height (h):</span>
                <span className="text-amber-300 font-bold">{analysis.height} levels</span>
              </div>
              <div className="pt-2 border-t border-slate-800 space-y-1">
                <div className="font-mono text-slate-400">Inorder (Left -&gt; Root -&gt; Right):</div>
                <div
                  className={`font-mono font-bold p-2 rounded bg-slate-900 ${
                    isOverallValid ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  [{analysis.inorder.join(", ")}]
                </div>
                <div className="text-[11px] text-slate-400">
                  {isOverallValid
                    ? "Strictly ascending -> Valid BST confirmed!"
                    : "NOT strictly sorted -> Immediate proof of Invalid BST!"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PEN & PAPER GUIDE: HOW TO VERIFY A VALID BST IN EXAMS */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
            <PenTool className="w-3.5 h-3.5" /> PEN &amp; PAPER EXAM GUIDE
          </span>
          <h2 className="text-2xl font-bold text-white">
            How a Student Checks &quot;Is This a Valid BST?&quot; on Paper
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
            Examiners love giving a tricky binary tree and asking: <em>&quot;Is this a valid BST? Justify.&quot;</em> Use either of these two paper techniques:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
          <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="font-bold text-emerald-300">
              Method 1: Write the Inorder List (10 Seconds)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Trace <strong>Left &rarr; Root &rarr; Right</strong> across the diagram and jot down the numbers left-to-right. Check if each number is strictly bigger than the previous. If ANY pair drops or ties, circle those two numbers — instant proof!
            </p>
          </div>
          <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="font-bold text-amber-300">
              Method 2: Write (Min, Max) Above Each Circle
            </div>
            <p className="text-slate-300 leading-relaxed">
              Write <code className="font-mono">(-∞, +∞)</code> above Root. Going left updates only the right limit; going right updates only the left limit. Any node outside its bracket fails the BST rule!
            </p>
          </div>
        </div>

        {/* Hidden-answer Paper Checks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {PAPER_CHECKS.map((p) => {
            const shown = Boolean(revealed[p.id]);
            return (
              <div
                key={p.id}
                className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-bold text-sm text-white">{p.title}</div>
                  <button
                    type="button"
                    onClick={() => toggleReveal(p.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${
                      shown
                        ? "bg-emerald-600/20 border border-emerald-500/40 text-emerald-300"
                        : "bg-amber-600 hover:bg-amber-500 text-white"
                    }`}
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {shown ? "Hide Answer" : "Show Answer"}
                  </button>
                </div>

                <svg viewBox="0 0 240 160" className="w-full max-w-[240px] mx-auto bg-slate-900/60 rounded-xl p-2">
                  {p.edges.map((e, i) => (
                    <line
                      key={i}
                      x1={e.x1}
                      y1={e.y1}
                      x2={e.x2}
                      y2={e.y2}
                      stroke={shown && e.bad ? "#fb7185" : "#475569"}
                      strokeWidth={shown && e.bad ? "2.6" : "1.8"}
                    />
                  ))}
                  {p.treeNodes.map((n, i) => (
                    <g key={i}>
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="14"
                        fill={shown && !n.ok ? "#881337" : "#0f172a"}
                        stroke={shown && !n.ok ? "#fb7185" : "#38bdf8"}
                        strokeWidth="2"
                      />
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="11"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {n.v}
                      </text>
                    </g>
                  ))}
                </svg>

                {shown && (
                  <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                    <div
                      className={`font-mono font-bold ${
                        p.verdict === "VALID BST" ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      Verdict: {p.verdict}
                    </div>
                    <div className="font-mono text-slate-300">Inorder: [{p.inorder}]</div>
                    <p className="text-slate-300 leading-relaxed">{p.reason}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. C CODE BLOCK */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-sky-400 flex items-center gap-2">
            <Terminal className="w-6 h-6" /> C Implementation: Global BST Validation &amp; Skewness Check
          </h2>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            bst_general_validation_demo.c
          </span>
        </div>
        <EditableCCodeBlock
          code={demoCode}
          initialCode={demoCode}
          title="bst_general_validation_demo.c"
        />
      </section>

      {/* 6. PRACTICE QUESTIONS */}
      <section className="max-w-6xl mx-auto">
        <FAQTemplate
          title="BST General Concepts: 30 Mastery Questions"
          subtitle="Test your grasp of BST ordering invariants, skewness, memory layout, and validation traps"
          questions={questions}
        />
      </section>

      {/* 7. PRINTABLE NOTE & TEACHER */}
      <section className="max-w-6xl mx-auto">
        <PlainTextPrint
          content={noteText}
          title="DSA Topic 2: BST General Invariants & Validation Study Note"
          downloadFileName="DSA_BST_General_Invariants_Note.txt"
        />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher
          topicName="BST General Invariants & Validation"
          mentorAdvice="Never verify a BST by comparing a parent ONLY with its direct children! Remember the global rule: everything on the left must stay strictly smaller than EVERY ancestor above whose left branch it sits."
        />
      </section>
    </div>
  );
}
