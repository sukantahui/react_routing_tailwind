import React, { useState, useMemo } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import {
  AvlTreeSvg,
  AvlModuleNav,
  MiniAvlSvg,
  buildMinimalFibonacciAVL,
  computeDynamicH,
  countNodes,
  getBF,
  insertRawBST,
  makeNode,
} from "./avlShared";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/avl_fundamentals_bf_demo.c?raw";
import { Scale, PenTool, Eye, EyeOff, Terminal, CheckCircle2, XCircle } from "lucide-react";

const PRESETS = [
  {
    id: "bal",
    label: "Perfect AVL (7 Nodes)",
    note: "Every node has BF = 0. Ideal log2 height!",
    build: () => [50, 30, 70, 20, 40, 60, 80].reduce((r, v) => insertRawBST(r, v), null),
  },
  {
    id: "fib4",
    label: "Fibonacci Min-AVL (h=4, 7 Nodes)",
    note: "Every internal node has BF = +1. Smallest possible valid AVL of height 4!",
    build: () => buildMinimalFibonacciAVL(4),
  },
  {
    id: "fib5",
    label: "Fibonacci Min-AVL (h=5, 12 Nodes)",
    note: "N(5) = N(4) + N(3) + 1 = 7 + 4 + 1 = 12 nodes.",
    build: () => buildMinimalFibonacciAVL(5),
  },
  {
    id: "unbal_left",
    label: "Unbalanced BST (LL Violation)",
    note: "Root 50 has Left Height = 2, Right Height = 0 -> BF = +2 (NOT AVL!).",
    build: () => [50, 30, 20].reduce((r, v) => insertRawBST(r, v), null),
  },
  {
    id: "unbal_deep",
    label: "Subtree Violation at Node 30",
    note: "Root 50 has BF = +1 (OK), BUT child 30 has BF = +2! Check EVERY node.",
    build: () => makeNode(50, [30, 20, 10].reduce((r, v) => insertRawBST(r, v), null), makeNode(70)),
  },
];

function isValidAVL(node) {
  if (!node) return true;
  if (Math.abs(getBF(node)) > 1) return false;
  return isValidAVL(node.left) && isValidAVL(node.right);
}

export default function Topic0() {
  const [presetId, setPresetId] = useState("fib4");
  const [showHeight, setShowHeight] = useState(true);
  const [showFibAns, setShowFibAns] = useState(false);

  const preset = useMemo(() => PRESETS.find((p) => p.id === presetId) || PRESETS[0], [presetId]);
  const tree = useMemo(() => preset.build(), [preset]);
  const avlOk = useMemo(() => isValidAVL(tree), [tree]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/60 border border-teal-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 0
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            BALANCE FACTOR · FIBONACCI HEIGHT PROOF
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          AVL Fundamentals, <span className="text-teal-400">Balance Factor</span> &amp; Height Bounds
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Plain BSTs degrade into slow <code className="text-rose-300 font-mono">O(N)</code> chains when sorted data arrives. Invented by <strong>Adelson-Velsky &amp; Landis (1962)</strong>, AVL Trees enforce <code className="text-teal-300 font-mono">|BF| &lt;= 1</code> at every node, mathematically guaranteeing <code className="text-emerald-300 font-mono">O(log N)</code> height forever.
        </p>
        <AvlModuleNav current={0} />
      </header>

      {/* Interactive BF & Fibonacci Lab */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-teal-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Scale className="w-6 h-6 text-teal-400" /> Interactive Balance Factor &amp; AVL Detector
          </h2>
          <label className="flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={showHeight} onChange={(e) => setShowHeight(e.target.checked)} className="accent-teal-400" />
            Show Subtree Heights (h=...)
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`text-left p-3 rounded-xl border text-xs transition ${
                presetId === p.id ? "bg-teal-950/60 border-teal-400 text-white font-bold" : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <AvlTreeSvg tree={tree} showBF={true} showHeight={showHeight} />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className={`p-4 rounded-2xl border space-y-2 ${avlOk ? "bg-emerald-950/30 border-emerald-500/40" : "bg-rose-950/30 border-rose-500/40"}`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {avlOk ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <XCircle className="w-5 h-5 text-rose-400" />}
                <span className={avlOk ? "text-emerald-300" : "text-rose-300"}>{avlOk ? "VALID AVL TREE" : "AVL VIOLATION DETECTED!"}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">{preset.note}</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 font-mono">
              <div className="text-teal-300 font-bold">Formula: BF(N) = H(Left) - H(Right)</div>
              <div className="flex justify-between"><span>Nodes (N):</span><strong className="text-white">{countNodes(tree)}</strong></div>
              <div className="flex justify-between"><span>Height (h):</span><strong className="text-amber-300">{computeDynamicH(tree)}</strong></div>
              <div className="text-slate-400 text-[11px] pt-1">
                Fibonacci Lower Bound: N(h) = N(h-1) + N(h-2) + 1
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pen & Paper Exam Section */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <PenTool className="w-6 h-6 text-amber-400" /> Pen &amp; Paper Bottom-Up BF Calculation + Exam Question
          </h2>
          <button
            type="button"
            onClick={() => setShowFibAns((s) => !s)}
            className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            {showFibAns ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showFibAns ? "Hide Exam Proof" : "Show Exam Proof"}
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong>3-Step Pencil Rule:</strong> (1) Write <code className="font-mono text-emerald-300">H=1, BF=0</code> next to every leaf. (2) Move upward row-by-row: parent <code className="font-mono">H = 1 + max(HL, HR)</code>. (3) Subtract <code className="font-mono">BF = HL - HR</code> (use <code className="font-mono">0</code> for missing child).<br />
          <strong>Exam Drill:</strong> Calculate the minimum &amp; maximum nodes in an AVL tree of height <strong>h = 5</strong> (1-based).
        </p>
        {showFibAns && (
          <div className="space-y-4">
            <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-4 text-xs font-mono text-emerald-300 space-y-1">
              <div>Min Nodes Recurrence: N(h) = N(h-1) + N(h-2) + 1</div>
              <div>N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=7+4+1 = 12 nodes! | Max Full Nodes (h=5): 2^5 - 1 = 31.</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <MiniAvlSvg label="N(1) = 1 node" nodes={[{ v: 10, x: 120, y: 70, bf: "0", role: "ok" }]} />
              <MiniAvlSvg
                label="N(2) = 2 nodes"
                nodes={[{ v: 20, x: 120, y: 45, bf: "+1", role: "warn" }, { v: 10, x: 75, y: 100, bf: "0", role: "ok" }]}
                edges={[{ x1: 120, y1: 45, x2: 75, y2: 100 }]}
              />
              <MiniAvlSvg
                label="N(3) = 4 nodes"
                nodes={[
                  { v: 30, x: 120, y: 35, bf: "+1", role: "warn" },
                  { v: 20, x: 70, y: 80, bf: "+1", role: "warn" },
                  { v: 40, x: 170, y: 80, bf: "0", role: "ok" },
                  { v: 10, x: 40, y: 128, bf: "0", role: "ok" },
                ]}
                edges={[
                  { x1: 120, y1: 35, x2: 70, y2: 80 },
                  { x1: 120, y1: 35, x2: 170, y2: 80 },
                  { x1: 70, y1: 80, x2: 40, y2: 128 },
                ]}
              />
              <MiniAvlSvg
                label="N(4) = 7 nodes"
                nodes={[
                  { v: 50, x: 120, y: 30, bf: "+1", role: "warn" },
                  { v: 30, x: 70, y: 72, bf: "+1", role: "warn" },
                  { v: 60, x: 170, y: 72, bf: "+1", role: "warn" },
                  { v: 20, x: 42, y: 112, bf: "+1", role: "warn" },
                  { v: 40, x: 96, y: 112, bf: "0", role: "ok" },
                  { v: 70, x: 196, y: 112, bf: "0", role: "ok" },
                  { v: 10, x: 25, y: 142, bf: "0", role: "ok" },
                ]}
                edges={[
                  { x1: 120, y1: 30, x2: 70, y2: 72 },
                  { x1: 120, y1: 30, x2: 170, y2: 72 },
                  { x1: 70, y1: 72, x2: 42, y2: 112 },
                  { x1: 70, y1: 72, x2: 96, y2: 112 },
                  { x1: 170, y1: 72, x2: 196, y2: 112 },
                  { x1: 42, y1: 112, x2: 25, y2: 142 },
                ]}
              />
            </div>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-teal-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Height Caching &amp; Fibonacci AVL</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_fundamentals_bf_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 0: AVL Fundamentals & BF Mastery (10 Questions)" subtitle="Test BF calculations, height conventions, and Fibonacci bounds" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 0: Fundamentals & Balance Factor Note" downloadFileName="AVL_Topic0_Fundamentals_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Fundamentals & Balance Factor" mentorAdvice="Always compute heights bottom-up from leaves when checking an AVL tree on paper. Never mix NULL=0 and Leaf=0 in the same proof!" />
      </section>
    </div>
  );
}
