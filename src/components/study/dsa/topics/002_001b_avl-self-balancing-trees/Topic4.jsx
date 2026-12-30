import React, { useState, useMemo } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlTreeSvg, AvlModuleNav, MiniAvlSvg, buildMinimalFibonacciAVL, countNodes, computeDynamicH, deleteAVLWithLog, getInorder, insertAVLWithLog } from "./avlShared";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/avl_deletion_complete_demo.c?raw";
import { Trash2, RotateCcw, Terminal, PenTool, Eye, EyeOff } from "lucide-react";

export default function Topic4() {
  const [tree, setTree] = useState(() => buildMinimalFibonacciAVL(5));
  const [targetVal, setTargetVal] = useState("120");
  const [logs, setLogs] = useState([
    "Loaded Fibonacci Min-AVL Tree (Height 5, 12 nodes). Click node 120 (or 110) to trigger CASCADING AVL Deletion rotations!",
  ]);
  const [showAns, setShowAns] = useState(false);

  const handleDelete = (valOverride = null) => {
    const val = valOverride !== null ? valOverride : parseInt(targetVal, 10);
    if (isNaN(val)) return;
    const res = deleteAVLWithLog(tree, val);
    setTree(res.root);
    setLogs((prev) => [`Delete ${val}: ${res.events.length ? res.events.join(" -> ") : "Key not found"}`, ...prev].slice(0, 8));
  };

  const resetFib = () => {
    setTree(buildMinimalFibonacciAVL(5));
    setTargetVal("120");
    setLogs(["Reset to Fibonacci Min-AVL (12 nodes). Delete 120 to watch multi-level rotation!"]);
  };

  const resetStd = () => {
    let r = null;
    for (const k of [50, 30, 70, 20, 40, 60, 80, 10]) r = insertAVLWithLog(r, k).root;
    setTree(r);
    setTargetVal("70");
    setLogs(["Loaded standard AVL tree. Try deleting 60 then 80 to see R0/R-1/L0 cases!"]);
  };

  const inorder = useMemo(() => getInorder(tree), [tree]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/60 border border-rose-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 4
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
            L0 / L+1 / L-1 · MULTI-ROTATION CASCADES
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          AVL Deletion: <span className="text-rose-400">Cascading Rebalancing</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Unlike insertion, deleting a single node in an AVL tree can trigger <strong>multiple rotations climbing back up to the Root</strong> (<code className="font-mono text-amber-300">O(log N)</code> rotations). Click any node below to watch AVL Deletion rebalance!
        </p>
        <AvlModuleNav current={4} />
      </header>

      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-rose-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white">Interactive AVL Deletion &amp; Multi-Rotation Visualizer</h2>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <button type="button" onClick={resetFib} className="px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 font-bold">
              Load Fibonacci Cascade Tree
            </button>
            <button type="button" onClick={resetStd} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200">
              Load Balanced 8-Node Tree
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
          <input
            type="number"
            value={targetVal}
            onChange={(e) => setTargetVal(e.target.value)}
            placeholder="Key to delete"
            className="w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"
          />
          <button
            type="button"
            onClick={() => handleDelete(null)}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" /> Delete Key (or Click Node)
          </button>
          <button type="button" onClick={resetFib} className="ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <AvlTreeSvg tree={tree} showBF={true} showHeight={true} onNodeClick={(val) => handleDelete(val)} />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-rose-300 font-mono">Deletion &amp; Cascade Log</div>
              <div className="space-y-1.5 font-mono text-[11px] max-h-52 overflow-y-auto">
                {logs.map((l, idx) => (
                  <div key={idx} className={`p-2 rounded-lg border ${idx === 0 ? "bg-rose-950/40 border-rose-500/40 text-rose-200" : "bg-slate-900 border-slate-800 text-slate-400"}`}>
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
      </section>

      {/* Pen & Paper Classification Table */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2"><PenTool className="w-6 h-6 text-amber-400" /> The 6 Deletion Cases (R0, R-1, R+1 / L0, L+1, L-1)</h2>
          <button type="button" onClick={() => setShowAns((s) => !s)} className="px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5">
            {showAns ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAns ? "Hide Exam Question" : "Show Exam Question"}
          </button>
        </div>

        {/* Visual Contrast: Why L0 Stops vs Why L+1 / L-1 Cascades Upward */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <MiniAvlSvg
            label="L0 / R0: BF(Child)=0 (STOPS!)"
            nodes={[
              { v: 30, x: 145, y: 35, bf: "+2", role: "danger" },
              { v: 20, x: 85, y: 80, bf: "0", role: "ok" },
              { v: 10, x: 45, y: 125, bf: "0", role: "ok" },
              { v: 25, x: 125, y: 125, bf: "0", role: "ok" },
            ]}
            edges={[
              { x1: 145, y1: 35, x2: 85, y2: 80 },
              { x1: 85, y1: 80, x2: 45, y2: 125 },
              { x1: 85, y1: 80, x2: 125, y2: 125 },
            ]}
          />
          <MiniAvlSvg
            label="L+1 / R-1: Same Sign (CASCADES)"
            nodes={[
              { v: 30, x: 145, y: 35, bf: "+2", role: "danger" },
              { v: 20, x: 85, y: 80, bf: "+1", role: "warn" },
              { v: 10, x: 45, y: 125, bf: "0", role: "ok" },
            ]}
            edges={[
              { x1: 145, y1: 35, x2: 85, y2: 80 },
              { x1: 85, y1: 80, x2: 45, y2: 125 },
            ]}
          />
          <MiniAvlSvg
            label="L-1 / R+1: Opposite (DOUBLE + CASCADE)"
            nodes={[
              { v: 30, x: 145, y: 35, bf: "+2", role: "danger" },
              { v: 10, x: 80, y: 80, bf: "-1", role: "warn" },
              { v: 20, x: 120, y: 125, bf: "0", role: "ok" },
            ]}
            edges={[
              { x1: 145, y1: 35, x2: 80, y2: 80 },
              { x1: 80, y1: 80, x2: 120, y2: 125, highlight: true },
            ]}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse border border-slate-800">
            <thead className="bg-slate-950 text-amber-300">
              <tr>
                <th className="p-2.5 border border-slate-800">Case</th>
                <th className="p-2.5 border border-slate-800">Condition</th>
                <th className="p-2.5 border border-slate-800">Rotation</th>
                <th className="p-2.5 border border-slate-800">Continues Cascading Up?</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr><td className="p-2.5 border border-slate-800 text-emerald-300">L0</td><td className="p-2.5 border border-slate-800">bf=+2, bf(left)=0</td><td className="p-2.5 border border-slate-800">RightRotate</td><td className="p-2.5 border border-slate-800 text-emerald-400">NO (Stops!)</td></tr>
              <tr><td className="p-2.5 border border-slate-800 text-rose-300">L+1</td><td className="p-2.5 border border-slate-800">bf=+2, bf(left)=+1</td><td className="p-2.5 border border-slate-800">RightRotate</td><td className="p-2.5 border border-slate-800 text-rose-400">YES (Height shrinks -1)</td></tr>
              <tr><td className="p-2.5 border border-slate-800 text-rose-300">L-1 (LR)</td><td className="p-2.5 border border-slate-800">bf=+2, bf(left)=-1</td><td className="p-2.5 border border-slate-800">LR Double</td><td className="p-2.5 border border-slate-800 text-rose-400">YES (Height shrinks -1)</td></tr>
              <tr><td className="p-2.5 border border-slate-800 text-emerald-300">R0</td><td className="p-2.5 border border-slate-800">bf=-2, bf(right)=0</td><td className="p-2.5 border border-slate-800">LeftRotate</td><td className="p-2.5 border border-slate-800 text-emerald-400">NO (Stops!)</td></tr>
              <tr><td className="p-2.5 border border-slate-800 text-rose-300">R-1</td><td className="p-2.5 border border-slate-800">bf=-2, bf(right)=-1</td><td className="p-2.5 border border-slate-800">LeftRotate</td><td className="p-2.5 border border-slate-800 text-rose-400">YES (Height shrinks -1)</td></tr>
              <tr><td className="p-2.5 border border-slate-800 text-rose-300">R+1 (RL)</td><td className="p-2.5 border border-slate-800">bf=-2, bf(right)=+1</td><td className="p-2.5 border border-slate-800">RL Double</td><td className="p-2.5 border border-slate-800 text-rose-400">YES (Height shrinks -1)</td></tr>
            </tbody>
          </table>
        </div>
        {showAns && (
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300">
            Example: On the Fibonacci Min-AVL (Height 5, 12 nodes), deleting node 120 shrinks node 110, forcing L+1 RightRotate(100) AND cascading up to RightRotate(80)! Try clicking node 120 in the visualizer above to watch it live!
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-rose-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Complete AVL Deletion with Rebalancing</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_deletion_complete_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 4: AVL Deletion — 10 Questions" subtitle="Master L0/R0 vs cascading multi-rotations" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 4: Deletion & Cascading Study Note" downloadFileName="AVL_Topic4_Deletion_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Deletion & Cascading Rebalance" mentorAdvice="On deletion exams, NEVER stop checking Balance Factors after your first rotation — always climb all the way up to the Root!" />
      </section>
    </div>
  );
}
