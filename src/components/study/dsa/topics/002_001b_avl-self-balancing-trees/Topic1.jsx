import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlTreeSvg, AvlModuleNav, MiniAvlSvg, makeNode, rotateLeft, rotateRight } from "./avlShared";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/avl_single_rotations_demo.c?raw";
import { RotateCw, RotateCcw, PenTool, Terminal, Eye, EyeOff } from "lucide-react";

export default function Topic1() {
  const [mode, setMode] = useState("LL"); // "LL" or "RR"
  const [rotated, setRotated] = useState(false);
  const [showAns, setShowAns] = useState(false);

  const initialTree =
    mode === "LL"
      ? makeNode(30, makeNode(20, makeNode(10, makeNode(5)), makeNode(25)), makeNode(40))
      : makeNode(10, makeNode(5), makeNode(20, makeNode(15), makeNode(30, null, makeNode(40))));

  const displayTree = rotated ? (mode === "LL" ? rotateRight(initialTree) : rotateLeft(initialTree)) : initialTree;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 1
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            O(1) SINGLE ROTATIONS (LL &amp; RR)
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          Single Rotations: <span className="text-sky-400">LL (Right Rotate)</span> &amp; <span className="text-emerald-400">RR (Left Rotate)</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Master straight-line imbalances (<code className="font-mono text-sky-300">LL</code> and <code className="font-mono text-emerald-300">RR</code>). Watch how subtree <code className="font-mono text-amber-300">T2</code> transfers seamlessly in <code className="font-mono">O(1)</code> time while preserving Inorder sorting.
        </p>
        <AvlModuleNav current={1} />
      </header>

      {/* Interactive Single Rotation Visualizer */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white">Interactive LL vs RR Rotation Lab (Watch Subtree 25 / 15!)</h2>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => { setMode("LL"); setRotated(false); }}
              className={`px-3 py-2 rounded-xl border font-bold ${mode === "LL" ? "bg-sky-600 border-sky-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              LL Imbalance (BF = +2)
            </button>
            <button
              type="button"
              onClick={() => { setMode("RR"); setRotated(false); }}
              className={`px-3 py-2 rounded-xl border font-bold ${mode === "RR" ? "bg-emerald-600 border-emerald-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              RR Imbalance (BF = -2)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <AvlTreeSvg tree={displayTree} showBF={true} showHeight={true} successNodes={rotated ? [20] : []} highlightNodes={[mode === "LL" ? 25 : 15]} />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRotated((r) => !r)}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                {mode === "LL" ? <RotateCw className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                {rotated ? "Reset to Unbalanced" : mode === "LL" ? "Execute RightRotate(30)" : "Execute LeftRotate(10)"}
              </button>
              <span className="text-xs font-mono text-amber-300">
                {mode === "LL" ? "Notice middle child 25 moves: 20->right to 30->left!" : "Notice middle child 15 moves: 20->left to 10->right!"}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-sky-300 text-sm">{mode === "LL" ? "RightRotate(30) C Mechanics" : "LeftRotate(10) C Mechanics"}</div>
              <pre className="bg-slate-900 p-3 rounded-lg font-mono text-emerald-300 overflow-x-auto text-[11px]">
{mode === "LL" ? `x = y->left;      // 20
T2 = x->right;    // 25
x->right = y;     // 20->right = 30
y->left = T2;     // 30->left = 25
// Update y->height FIRST, then x!` : `y = x->right;     // 20
T2 = y->left;     // 15
y->left = x;      // 20->left = 10
x->right = T2;    // 10->right = 15
// Update x->height FIRST, then y!`}
              </pre>
            </div>
            <MiniAvlSvg
              label={mode === "LL" ? "LL Template (With T1, T2, T3)" : "RR Template (With T1, T2, T3)"}
              nodes={rotated ? [{ v: "x", x: 120, y: 24, role: "ok" }, { v: "y", x: 175, y: 74 }] : [{ v: "y", x: 120, y: 24, role: "danger", bf: "+2" }, { v: "x", x: 65, y: 74, bf: "+1" }]}
              edges={rotated ? [{ x1: 120, y1: 24, x2: 175, y2: 74, highlight: true }, { x1: 120, y1: 24, x2: 65, y2: 74 }, { x1: 175, y1: 74, x2: 145, y2: 122, highlight: true }, { x1: 175, y1: 74, x2: 205, y2: 122 }] : [{ x1: 120, y1: 24, x2: 65, y2: 74 }, { x1: 120, y1: 24, x2: 175, y2: 74 }, { x1: 65, y1: 74, x2: 35, y2: 122 }, { x1: 65, y1: 74, x2: 95, y2: 122 }]}
              subtrees={rotated ? [{ x: 65, y: 76, label: "T1" }, { x: 145, y: 124, label: "T2" }, { x: 205, y: 124, label: "T3" }] : [{ x: 35, y: 124, label: "T1" }, { x: 95, y: 124, label: "T2" }, { x: 175, y: 76, label: "T3" }]}
            />
          </div>
        </div>
      </section>

      {/* Pen & Paper Method */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <PenTool className="w-6 h-6 text-amber-400" /> Pen &amp; Paper Trick: &quot;Lift the Middle, Swing T2&quot;
          </h2>
          <button type="button" onClick={() => setShowAns((s) => !s)} className="px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5">
            {showAns ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAns ? "Hide Drill Answer" : "Show Drill Answer"}
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong>Exam Drill:</strong> Given LL tree Root=50 (Left=30 with children 20 &amp; 40; Right=70) where 20 gets left child 10: which node is unbalanced and where does 40 end up after rotation?
        </p>
        {showAns && (
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300">
            Node 50 has BF = 3 - 1 = +2 (LL). RightRotate(50) lifts 30 to Root, drops 50 to 30-&gt;right, and swings T2=40 to 50-&gt;left!
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-sky-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Single Right &amp; Left Rotation</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_single_rotations_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 1: Single Rotations (LL & RR) — 10 Questions" subtitle="Verify pointer rewirings, T2 movement, and height update order" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 1: Single Rotations Study Note" downloadFileName="AVL_Topic1_Single_Rotations_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Single Rotations (LL & RR)" mentorAdvice="Always remember the height update order bug: y->height MUST be updated BEFORE x->height inside rightRotate(y)!" />
      </section>
    </div>
  );
}
