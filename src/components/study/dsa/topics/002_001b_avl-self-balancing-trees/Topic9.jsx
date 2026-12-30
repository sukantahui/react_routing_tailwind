import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlModuleNav, AvlTreeSvg, insertRawBST, makeNode } from "./avlShared";
import questions from "./topic9_files/topic9_questions";
import noteText from "./topic9_files/topic9_note.txt?raw";
import demoCode from "./topic9_files/avl_bug_audit_demo.c?raw";
import { Bug, CheckCircle2, ShieldAlert, Terminal, AlertTriangle } from "lucide-react";

const BUG_CASES = [
  {
    id: "bug1",
    title: "Bug 1: Wrong Rotation Height Update Order (y before z)",
    symptom: "Parent `y` reads stale pre-rotation height from lowered child `z`, corrupting all future `getBF()` checks up to root!",
    buggy: `y->right = z;
z->left = T3;
updateHeight(y); // BUG! z still holds old height=3!
updateHeight(z); // Too late — y stays permanently stale!`,
    fixed: `y->right = z;
z->left = T3;
updateHeight(z); // Child z updated FIRST (now h=1 or h=2)
updateHeight(y); // Parent y reads exact fresh height!`,
    tree: makeNode(20, makeNode(10), makeNode(30, makeNode(25), makeNode(40))),
    danger: [30],
    explain: "Notice after RightRotate(30): 20 becomes root and 30 becomes child. Calling updateHeight(20) first forces 20 to store the WRONG height!",
  },
  {
    id: "bug2",
    title: "Bug 2: Using Insertion Key Rule During Deletion",
    symptom: "Checking `key < node->left->key` during `deleteNode` triggers wrong rotation or crashes when deleting in subtree!",
    buggy: `if (bf > 1 && key < node->left->key) // BUG IN DELETE!
    return rotateRight(node);`,
    fixed: `if (bf > 1) {
    if (getBF(node->left) >= 0) return rotateRight(node); // L0 / L+1
    node->left = rotateLeft(node->left);                  // L-1 (LR)
    return rotateRight(node);
}`,
    tree: makeNode(30, makeNode(10, null, makeNode(20)), null),
    danger: [30],
    explain: "Deletion removes a key instead of adding one! Always inspect child's `getBF(node->left)` (>=0 vs <0), never the deleted `key`.",
  },
  {
    id: "bug3",
    title: "Bug 3: Mixing NULL=0 with Leaf=0 Height Convention",
    symptom: "A node with 1 leaf child computes `h(left)=0 - h(right)=0 = 0`, silently disabling ALL rotations!",
    buggy: `int h(Node *n) {
    if (!n) return 0;                   // Mixed 1-based NULL=0
    if (!n->left && !n->right) return 0;// BUG: 0-based Leaf=0!
    return 1 + max(h(n->left), h(n->right));
}`,
    fixed: `int h(Node *n) {
    return n ? n->height : 0; // Pure 1-based: NULL=0, Leaf=1!
}
// OR pure 0-based everywhere: NULL=-1, Leaf=0`,
    tree: [50, 30, 10].reduce((r, v) => insertRawBST(r, v), null),
    danger: [50],
    explain: "With mixed NULL=0 and Leaf=0, node 30 reports h=1, and 50 skips LL rebalancing leaving an invalid `BF=+2` chain!",
  },
  {
    id: "bug4",
    title: "Bug 4: Recomputing Height Recursively Inside getBF()",
    symptom: "Tree stays balanced, yet inserts degrade from O(log N) to O(N log N) — timing out on 100k keys!",
    buggy: `int h(Node *n) {
    if (!n) return 0;
    return 1 + max(h(n->left), h(n->right)); // O(N) scan!
}`,
    fixed: `int h(Node *n) {
    return n ? n->height : 0; // Instant O(1) cached lookup!
}`,
    tree: makeNode(40, makeNode(20, makeNode(10), makeNode(30)), makeNode(60)),
    danger: [],
    explain: "Storing `int height` on every struct guarantees `getBF()` reads cached heights in strict O(1) time per ancestor.",
  },
];

export default function Topic9() {
  const [activeBugId, setActiveBugId] = useState("bug1");
  const curBug = BUG_CASES.find((b) => b.id === activeBugId) || BUG_CASES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/50 border border-amber-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 9
          </span>
          <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 font-bold">
            BUG HUNTER · HEIGHT CONVENTIONS · STRICT INVARIANT AUDIT
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          AVL Bug Hunter, <span className="text-amber-400">Height Conventions</span> &amp; Invariant Audit
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Most student AVL submissions look correct on small inputs yet silently fail on skewed or deletion stress tests. Audit the 4 classic C bugs side-by-side and compare <strong>1-Based vs 0-Based</strong> height conventions cleanly.
        </p>
        <AvlModuleNav current={9} />
      </header>

      {/* Interactive Bug Hunter Lab */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-rose-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Bug className="w-6 h-6 text-rose-400" /> Interactive AVL Bug Hunter Lab (Spot &amp; Fix)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {BUG_CASES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveBugId(b.id)}
              className={`text-left p-3 rounded-xl border text-xs transition cursor-pointer ${
                activeBugId === b.id
                  ? "bg-rose-950/60 border-rose-400 text-white font-bold"
                  : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {b.title}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-rose-950/30 border border-rose-500/30 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-rose-200">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">{curBug.title}:</strong> {curBug.symptom}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="rounded-2xl bg-slate-950 border border-rose-500/40 p-4 space-y-1.5">
              <div className="font-bold text-rose-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> Buggy Code (Fails Silently)
              </div>
              <pre className="font-mono text-rose-200 overflow-x-auto leading-relaxed">{curBug.buggy}</pre>
            </div>
            <div className="rounded-2xl bg-slate-950 border border-emerald-500/40 p-4 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Fixed Production Code
              </div>
              <pre className="font-mono text-emerald-200 overflow-x-auto leading-relaxed">{curBug.fixed}</pre>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <AvlTreeSvg tree={curBug.tree} dangerNodes={curBug.danger} showBF={true} showHeight={true} heightPx={260} />
            <p className="text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded-xl p-3">{curBug.explain}</p>
          </div>
        </div>
      </section>

      {/* 1-Based vs 0-Based Height Conventions Comparison */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-2xl font-bold text-white">Textbook Convention Matrix: 1-Based vs 0-Based Heights</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse border border-slate-800">
            <thead className="bg-slate-950 text-amber-300">
              <tr>
                <th className="p-3 border border-slate-800">Property</th>
                <th className="p-3 border border-slate-800">1-Based (This Module / Weiss / Code)</th>
                <th className="p-3 border border-slate-800">0-Based (CLRS / Gate Theory)</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr><td className="p-3 border border-slate-800 font-bold">height(NULL)</td><td className="p-3 border border-slate-800 text-emerald-300">0</td><td className="p-3 border border-slate-800 text-cyan-300">-1</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">height(Leaf)</td><td className="p-3 border border-slate-800 text-emerald-300">1</td><td className="p-3 border border-slate-800 text-cyan-300">0</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">Single Left Child BF</td><td className="p-3 border border-slate-800">1 - 0 = +1</td><td className="p-3 border border-slate-800">0 - (-1) = +1 (Identical!)</td></tr>
              <tr><td className="p-3 border border-slate-800 font-bold">Init in malloc(node)</td><td className="p-3 border border-slate-800">node-&gt;height = 1;</td><td className="p-3 border border-slate-800">node-&gt;height = 0;</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-amber-400 flex items-center gap-2">
          <Terminal className="w-6 h-6" /> C Code: Strict AVL Invariant Verifier (`auditAVLInvariant`)
        </h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_bug_audit_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 9: AVL Bug Diagnostics & Conventions — 6 Questions" subtitle="Check rotation update order, convention safety, and O(N) vs O(log N) pitfalls" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 9: Bug Hunter & Height Conventions Note" downloadFileName="AVL_Topic9_Bug_Audit_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Bug Diagnostics & Height Audit" mentorAdvice="Write an `auditAVLInvariant()` function in every C lab assignment — checking strict ordering, cached height equality, and `|BF| <= 1` catches 100% of pointer bugs instantly!" />
      </section>
    </div>
  );
}
