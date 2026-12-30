import React, { useState, useMemo } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlTreeSvg, AvlModuleNav, MiniAvlSvg, countNodes, computeDynamicH, getInorder, insertAVLWithLog } from "./avlShared";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/avl_insertion_complete_demo.c?raw";
import { Plus, RotateCcw, ChevronRight, Terminal, PenTool, Eye, EyeOff } from "lucide-react";

const BUILD_SEQUENCES = [
  { id: "seq1", label: "Classic All-4-Cases [10, 20, 30, 40, 50, 25]", keys: [10, 20, 30, 40, 50, 25] },
  { id: "seq2", label: "Zig-Zag Sequence [50, 20, 35, 10, 30, 25]", keys: [50, 20, 35, 10, 30, 25] },
  { id: "seq3", label: "Sorted Chain Stress [1, 2, 3, 4, 5, 6, 7]", keys: [1, 2, 3, 4, 5, 6, 7] },
];

export default function Topic3() {
  const [tree, setTree] = useState(() => {
    let r = null;
    for (const k of [10, 20, 30, 40, 50]) r = insertAVLWithLog(r, k).root;
    return r;
  });
  const [inputVal, setInputVal] = useState("25");
  const [logs, setLogs] = useState([
    "Built [10, 20, 30, 40, 50] with auto RR rotations. Try inserting 25 to watch RL rotation at 20!",
  ]);
  const [queueKeys, setQueueKeys] = useState([]);
  const [showAns, setShowAns] = useState(false);

  const handleInsert = (valOverride = null) => {
    const val = valOverride !== null ? valOverride : parseInt(inputVal, 10);
    if (isNaN(val)) return;
    const res = insertAVLWithLog(tree, val);
    setTree(res.root);
    const msg =
      res.events.length > 0
        ? `Insert ${val}: ${res.events.join(" | ")}`
        : `Insert ${val}: Balanced automatically (No rotation needed!)`;
    setLogs((prev) => [msg, ...prev].slice(0, 8));
    if (valOverride === null) setInputVal("");
  };

  const loadQueuePreset = (seq) => {
    setTree(null);
    setQueueKeys(seq.keys);
    setLogs([`Loaded sequence [${seq.keys.join(", ")}]. Click 'Step Next Key' to watch each insertion!`]);
  };

  const stepNextQueued = () => {
    if (queueKeys.length === 0) return;
    const [next, ...rest] = queueKeys;
    setQueueKeys(rest);
    const res = insertAVLWithLog(tree, next);
    setTree(res.root);
    const msg = res.events.length > 0 ? `Insert ${next}: ${res.events.join(" | ")}` : `Insert ${next}: No rotation needed`;
    setLogs((prev) => [msg, ...prev].slice(0, 8));
  };

  const inorder = useMemo(() => getInorder(tree), [tree]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 3
          </span>
          <span className="px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold">
            INSERTION &amp; AUTO-REBALANCING
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          AVL Insertion: <span className="text-emerald-400">Live Self-Balancing Builder</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Insert keys one-by-one and watch AVL rotations trigger automatically the instant any ancestor hits <code className="font-mono text-rose-300">|BF| = 2</code>. Proof that every AVL insertion needs <strong>at most 1 rotation event</strong>!
        </p>
        <AvlModuleNav current={3} />
      </header>

      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <h2 className="text-2xl font-bold text-white">Interactive AVL Insertion &amp; Rotation Trace</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {BUILD_SEQUENCES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => loadQueuePreset(s)}
              className="text-left p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-400/50 text-xs transition"
            >
              <div className="font-bold text-emerald-300">{s.label}</div>
              <div className="text-slate-400 mt-0.5">Step through sequence one key at a time</div>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Insert key (e.g. 25)"
            className="w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"
          />
          <button
            type="button"
            onClick={() => handleInsert(null)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Insert Key
          </button>
          {queueKeys.length > 0 && (
            <button
              type="button"
              onClick={stepNextQueued}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1"
            >
              Step Next: {queueKeys[0]} ({queueKeys.length} left) <ChevronRight className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setTree(null);
              setQueueKeys([]);
              setLogs(["Tree cleared (NULL). Insert any keys!"]);
            }}
            className="ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Tree
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <AvlTreeSvg tree={tree} showBF={true} showHeight={true} />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-emerald-300 font-mono">Rotation &amp; Event Log</div>
              <div className="space-y-1.5 font-mono text-[11px] max-h-48 overflow-y-auto">
                {logs.map((l, idx) => (
                  <div key={idx} className={`p-2 rounded-lg border ${idx === 0 ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200" : "bg-slate-900 border-slate-800 text-slate-400"}`}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1 font-mono">
              <div>Nodes: <strong className="text-white">{countNodes(tree)}</strong> | Height: <strong className="text-amber-300">{computeDynamicH(tree)}</strong></div>
              <div className="text-slate-400">Inorder: [{inorder.join(", ")}]</div>
            </div>
          </div>
        </div>

        {/* Visual 4-Case Insertion Trigger Matrix */}
        <div className="space-y-2 pt-2">
          <div className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider">
            Quick Visual Reference: All 4 Insertion Imbalance Shapes
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <MiniAvlSvg
              label="LL -> RightRotate(30)"
              nodes={[{ v: 30, x: 165, y: 35, bf: "+2", role: "danger" }, { v: 20, x: 115, y: 80, bf: "+1", role: "warn" }, { v: 10, x: 65, y: 125, bf: "0", role: "ok" }]}
              edges={[{ x1: 165, y1: 35, x2: 115, y2: 80 }, { x1: 115, y1: 80, x2: 65, y2: 125 }]}
            />
            <MiniAvlSvg
              label="RR -> LeftRotate(10)"
              nodes={[{ v: 10, x: 75, y: 35, bf: "-2", role: "danger" }, { v: 20, x: 125, y: 80, bf: "-1", role: "warn" }, { v: 30, x: 175, y: 125, bf: "0", role: "ok" }]}
              edges={[{ x1: 75, y1: 35, x2: 125, y2: 80 }, { x1: 125, y1: 80, x2: 175, y2: 125 }]}
            />
            <MiniAvlSvg
              label="LR -> L(10) + R(30)"
              nodes={[{ v: 30, x: 150, y: 35, bf: "+2", role: "danger" }, { v: 10, x: 85, y: 80, bf: "-1", role: "warn" }, { v: 20, x: 125, y: 125, bf: "0", role: "ok" }]}
              edges={[{ x1: 150, y1: 35, x2: 85, y2: 80 }, { x1: 85, y1: 80, x2: 125, y2: 125, highlight: true }]}
            />
            <MiniAvlSvg
              label="RL -> R(30) + L(10)"
              nodes={[{ v: 10, x: 90, y: 35, bf: "-2", role: "danger" }, { v: 30, x: 155, y: 80, bf: "+1", role: "warn" }, { v: 20, x: 115, y: 125, bf: "0", role: "ok" }]}
              edges={[{ x1: 90, y1: 35, x2: 155, y2: 80 }, { x1: 155, y1: 80, x2: 115, y2: 125, highlight: true }]}
            />
          </div>
        </div>
      </section>

      {/* Pen & Paper Section */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2"><PenTool className="w-6 h-6 text-amber-400" /> Exam Drill: Build [10, 20, 30, 40, 50, 25] on Paper</h2>
          <button type="button" onClick={() => setShowAns((s) => !s)} className="px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5">
            {showAns ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAns ? "Hide Step Trace" : "Show Step Trace"}
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          On paper, draw the tree after each single insertion, check BFs bottom-up, and write the rotation name right beside the arrow!
        </p>
        {showAns && (
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1">
            <div>• Insert 10, 20, 30 &rarr; RR at 10 &rarr; LeftRotate(10) &rarr; Root 20 (10, 30)</div>
            <div>• Insert 40, 50 &rarr; RR at 30 &rarr; LeftRotate(30) &rarr; 40 becomes 20-&gt;right (with 30 &amp; 50)</div>
            <div>• Insert 25 &rarr; lands at 30-&gt;left &rarr; RL at 20 (BF=-2, 40=+1) &rarr; RightRotate(40) + LeftRotate(20) &rarr; Final Root = 30!</div>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-emerald-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Complete AVL Insertion Engine</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_insertion_complete_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 3: AVL Insertion — 10 Questions" subtitle="Check rotation conditions, bottom-up unwind, and build complexity" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 3: Insertion Masterclass Study Note" downloadFileName="AVL_Topic3_Insertion_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Tree Insertion" mentorAdvice="An AVL insertion NEVER needs more than ONE single or double rotation — stop looking for rotations as soon as the lowest unbalanced ancestor is fixed!" />
      </section>
    </div>
  );
}
