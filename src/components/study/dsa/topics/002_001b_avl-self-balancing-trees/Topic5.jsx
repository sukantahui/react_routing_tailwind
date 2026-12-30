import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlModuleNav, AvlTreeSvg, computeDynamicH, insertAVLWithLog, insertRawBST } from "./avlShared";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/avl_vs_bst_benchmark_demo.c?raw";
import { Gauge, Terminal } from "lucide-react";

export default function Topic5() {
  const [nCount, setNCount] = useState(7);

  // Build both Skewed BST and Balanced AVL side-by-side from sorted 1..nCount
  let avlTree = null;
  let bstTree = null;
  for (let i = 1; i <= nCount; i++) {
    avlTree = insertAVLWithLog(avlTree, i * 5).root;
    if (i <= 7) bstTree = insertRawBST(bstTree, i * 5);
  }
  const avlH = computeDynamicH(avlTree);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 5
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            COMPLEXITY PROOFS · STRUCT PADDING · AVL vs RED-BLACK
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          Complexity, Memory &amp; <span className="text-indigo-400">AVL vs BST vs Red-Black</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Understand 64-bit struct alignment (<code className="font-mono text-emerald-300">24B</code> vs <code className="font-mono text-rose-300">32B</code>), compare sorted-input stress tests interactively, and learn when real systems pick <strong>AVL</strong> vs <strong>Red-Black Trees</strong>.
        </p>
        <AvlModuleNav current={5} />
      </header>

      {/* Interactive Height Race: Sorted Input 1..N */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Gauge className="w-6 h-6 text-indigo-400" /> Sorted Input Stress Race: AVL vs Unbalanced BST
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono">
            {[7, 15, 25].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNCount(n)}
                className={`px-3 py-1.5 rounded-xl border font-bold ${nCount === n ? "bg-indigo-600 border-indigo-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300"}`}
              >
                Insert {n} Sorted Keys
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-rose-950/30 border border-rose-500/30 rounded-2xl p-4">
            <div className="text-rose-300 font-bold">Unbalanced BST (Worst Case)</div>
            <div className="text-2xl font-extrabold text-white mt-1">Height = {nCount}</div>
            <div className="text-slate-400 mt-1">Degrades to linear O(N) chain</div>
          </div>
          <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4">
            <div className="text-emerald-300 font-bold">AVL Tree (Auto-Rotated)</div>
            <div className="text-2xl font-extrabold text-white mt-1">Height = {avlH}</div>
            <div className="text-slate-400 mt-1">Logarithmic O(log N) guaranteed!</div>
          </div>
          <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-4">
            <div className="text-indigo-300 font-bold">Speedup Factor</div>
            <div className="text-2xl font-extrabold text-white mt-1">{(nCount / avlH).toFixed(1)}x Fewer Steps</div>
            <div className="text-slate-400 mt-1">For N=1,000,000: ~35,000x faster!</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-slate-950 border border-rose-500/30 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-mono font-bold text-rose-300">
              Unbalanced Sorted BST (First 7 Keys &rarr; Height 7 Skewed Chain!)
            </div>
            <AvlTreeSvg tree={bstTree} showBF={true} heightPx={320} />
          </div>
          <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-mono font-bold text-emerald-300">
              AVL Self-Balanced ({nCount} Sorted Keys &rarr; Height {avlH} Log Tree!)
            </div>
            <AvlTreeSvg tree={avlTree} showBF={true} heightPx={320} />
          </div>
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-2xl font-bold text-white">Engineering Decision Matrix: Plain BST vs AVL vs Red-Black</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse border border-slate-800">
            <thead className="bg-slate-950 text-indigo-300">
              <tr>
                <th className="p-3 border border-slate-800">Feature</th>
                <th className="p-3 border border-slate-800">Plain BST</th>
                <th className="p-3 border border-slate-800">AVL Tree</th>
                <th className="p-3 border border-slate-800">Red-Black Tree</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr><td className="p-3 border border-slate-800 font-bold">Max Height</td><td className="p-3 border border-slate-800 text-rose-400">N (Skewed)</td><td className="p-3 border border-slate-800 text-emerald-400">1.44 log2(N)</td><td className="p-3 border border-slate-800 text-cyan-300">2.00 log2(N)</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">Search Speed</td><td className="p-3 border border-slate-800">O(N) worst</td><td className="p-3 border border-slate-800 text-emerald-400">Fastest O(log N)</td><td className="p-3 border border-slate-800">O(log N)</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">Rotations on Delete</td><td className="p-3 border border-slate-800">0</td><td className="p-3 border border-slate-800 text-amber-300">O(log N) max</td><td className="p-3 border border-slate-800 text-emerald-400">At most 3 (O(1))</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">Real-World Usage</td><td className="p-3 border border-slate-800">Teaching</td><td className="p-3 border border-slate-800">Read-heavy Indexes</td><td className="p-3 border border-slate-800">C++ std::map, Linux CFS</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-indigo-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Struct Padding &amp; 1,023 Sorted Keys Benchmark</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_vs_bst_benchmark_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 5: Complexity & Architecture — 8 Questions" subtitle="Check struct padding, asymptotic bounds, and Red-Black tradeoffs" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 5: Complexity & Struct Padding Note" downloadFileName="AVL_Topic5_Complexity_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Complexity & Architecture" mentorAdvice="Always pack `int key` and `int height` adjacent inside your C struct — placing a pointer between them wastes 8 bytes per node on 64-bit CPUs!" />
      </section>
    </div>
  );
}
