import React, { useMemo, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import {
  AvlModuleNav,
  AvlTreeSvg,
  countNodes,
  getInorder,
  insertAVLWithLog,
  deleteAVLWithLog,
} from "./avlShared";
import questions from "./topic8_files/topic8_questions";
import noteText from "./topic8_files/topic8_note.txt?raw";
import demoCode from "./topic8_files/avl_order_statistics_demo.c?raw";
import { BarChart3, Search, Plus, Trash2, Terminal } from "lucide-react";

function traceKthSmallest(node, k) {
  const path = [];
  const log = [];
  let cur = node;
  let rem = k;
  while (cur) {
    path.push(cur.val);
    const leftSz = countNodes(cur.left);
    const rank = leftSz + 1;
    if (rem === rank) {
      log.push(`At ${cur.val}: leftSize=${leftSz} -> rank=${rank} == k(${rem}) -> FOUND ${cur.val}!`);
      return { found: cur.val, path, log };
    } else if (rem < rank) {
      log.push(`At ${cur.val}: leftSize=${leftSz} -> k(${rem}) < rank(${rank}) -> Go LEFT`);
      cur = cur.left;
    } else {
      log.push(`At ${cur.val}: leftSize=${leftSz} -> k(${rem}) > rank(${rank}) -> Go RIGHT with k=${rem - rank}`);
      rem -= rank;
      cur = cur.right;
    }
  }
  return { found: null, path, log };
}

export default function Topic8() {
  const [tree, setTree] = useState(() => {
    let r = null;
    for (const v of [50, 20, 70, 10, 30, 60, 80, 25, 40]) r = insertAVLWithLog(r, v).root;
    return r;
  });
  const [kVal, setKVal] = useState(4);
  const [newKey, setNewKey] = useState("55");

  const totalNodes = useMemo(() => countNodes(tree), [tree]);
  const inorder = useMemo(() => getInorder(tree), [tree]);
  const safeK = Math.min(Math.max(1, Number(kVal) || 1), Math.max(1, totalNodes));
  const trace = useMemo(() => traceKthSmallest(tree, safeK), [tree, safeK]);

  const handleInsert = () => {
    const v = parseInt(newKey, 10);
    if (Number.isNaN(v)) return;
    setTree((prev) => insertAVLWithLog(prev, v).root);
    setNewKey("");
  };

  const handleDeleteNode = (val) => {
    setTree((prev) => deleteAVLWithLog(prev, val).root);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 8
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            AUGMENTED ORDER-STATISTICS · O(log N) K-TH &amp; RANK
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          Augmented AVL Trees: <span className="text-sky-400">k-th Smallest, Rank</span> &amp; Range Queries
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          By storing just one extra integer <code className="font-mono text-sky-300">size = 1 + size(L) + size(R)</code> inside each node and recomputing it during rotations, AVL Trees answer <strong>k-th smallest</strong>, <strong>order rank</strong>, and <strong>range count [L, R]</strong> in <code className="font-mono text-emerald-300">O(log N)</code> time!
        </p>
        <AvlModuleNav current={8} />
      </header>

      {/* Interactive Order-Statistic AVL Simulator */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-400" /> Interactive k-th Smallest Search Path Explorer
          </h2>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-950 border border-slate-700 text-sky-300">
            Subtree Sizes (sz=...) Shown Below Every Node
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-amber-300 font-bold">Find k-th Smallest:</span>
            <input
              type="range"
              min={1}
              max={Math.max(1, totalNodes)}
              value={safeK}
              onChange={(e) => setKVal(Number(e.target.value))}
              className="accent-sky-400"
            />
            <span className="px-2.5 py-1 rounded bg-sky-950 border border-sky-500 font-mono text-sky-300 font-bold">
              k = {safeK} of {totalNodes}
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <input
              type="number"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              placeholder="Add key"
              className="w-24 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
            />
            <button
              type="button"
              onClick={handleInsert}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Insert
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <AvlTreeSvg
              tree={tree}
              highlightNodes={trace.path}
              successNodes={trace.found !== null ? [trace.found] : []}
              showBF={true}
              showSize={true}
              onNodeClick={handleDeleteNode}
            />
            <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              Tip: Click any node directly on the canvas to delete it and see all ancestor `sz=...` counts update!
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className="bg-sky-950/30 border border-sky-500/40 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-sky-300 flex items-center gap-1.5 text-sm">
                <Search className="w-4 h-4" /> Result: {safeK}-th Smallest = <span className="text-emerald-300 font-mono text-base">{trace.found ?? "Empty"}</span>
              </div>
              <div className="space-y-1.5 font-mono text-[11px]">
                {trace.log.map((line, i) => (
                  <div key={i} className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200">
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono space-y-1">
              <div className="text-amber-300 font-bold">Sorted Inorder Array Check:</div>
              <div className="text-slate-300 break-words">
                [{inorder.map((v, idx) => (
                  <span key={v} className={idx + 1 === safeK ? "text-emerald-400 font-extrabold underline" : ""}>
                    {v}{idx < inorder.length - 1 ? ", " : ""}
                  </span>
                ))}]
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-sky-400 flex items-center gap-2">
          <Terminal className="w-6 h-6" /> C Code: Order-Statistic AVL (`size`, `kthSmallest`, `getRank`, `countInRange`)
        </h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_order_statistics_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 8: Augmented Order-Statistic AVL — 6 Questions" subtitle="Test size maintenance on rotations, O(log N) rank, and range counting" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 8: Order-Statistic Trees Note" downloadFileName="AVL_Topic8_Order_Statistics_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="Augmented Order-Statistic AVL Trees" mentorAdvice="Whenever you augment any balanced BST node with a subtree property (`size`, `sum`, `min`), recompute child FIRST and parent SECOND inside every rotation!" />
      </section>
    </div>
  );
}
