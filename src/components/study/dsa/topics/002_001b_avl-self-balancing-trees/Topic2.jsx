import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlTreeSvg, AvlModuleNav, MiniAvlSvg, makeNode, rotateLeft, rotateRight } from "./avlShared";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/avl_double_rotations_demo.c?raw";
import { ChevronLeft, ChevronRight, PenTool, Terminal, Eye, EyeOff } from "lucide-react";

export default function Topic2() {
  const [caseType, setCaseType] = useState("LR"); // "LR" or "RL"
  const [step, setStep] = useState(0); // 0 = ZigZag Unbalanced, 1 = Step 1 Straightened, 2 = Step 2 Balanced
  const [showAns, setShowAns] = useState(false);

  // Build 3 exact visual frames for LR or RL (including middle subtrees 15 & 25!)
  const frames =
    caseType === "LR"
      ? [
          {
            title: "Frame 0: LR Zig-Zag Imbalance Detected at 30 (BF = +2, child 10 has BF = -1)",
            tree: makeNode(30, makeNode(10, makeNode(5), makeNode(20, makeNode(15), makeNode(25))), makeNode(40)),
            danger: [30],
            highlight: [10, 20],
            success: [],
            explain: "Notice the bent path 30 -> left(10) -> right(20). Opposite BF signs (+2 and -1) demand Double LR Rotation!",
          },
          {
            title: "Frame 1 (Step 1): LeftRotate(10) -> Straightens Zig-Zag into Straight LL Line!",
            tree: makeNode(30, rotateLeft(makeNode(10, makeNode(5), makeNode(20, makeNode(15), makeNode(25)))), makeNode(40)),
            danger: [30],
            highlight: [20, 10, 15],
            success: [],
            explain: "LeftRotate(10) lifted 20 above 10 (and moved 15 to 10->right). Now 30->20->10 is a clean straight LL line!",
          },
          {
            title: "Frame 2 (Step 2): RightRotate(30) -> 20 Rises to Root, Subtree 25 Moves to 30->left!",
            tree: rotateRight(
              makeNode(30, rotateLeft(makeNode(10, makeNode(5), makeNode(20, makeNode(15), makeNode(25)))), makeNode(40))
            ),
            danger: [],
            highlight: [15, 25],
            success: [20],
            explain: "Done! 20 is now Root (BF=0), 10 & 30 are children, and 20's original children (15 & 25) sit cleanly as 10->right & 30->left!",
          },
        ]
      : [
          {
            title: "Frame 0: RL Zig-Zag Imbalance Detected at 10 (BF = -2, child 30 has BF = +1)",
            tree: makeNode(10, makeNode(5), makeNode(30, makeNode(20, makeNode(15), makeNode(25)), makeNode(40))),
            danger: [10],
            highlight: [30, 20],
            success: [],
            explain: "Notice the bent path 10 -> right(30) -> left(20). Opposite BF signs (-2 and +1) require Double RL Rotation!",
          },
          {
            title: "Frame 1 (Step 1): RightRotate(30) -> Straightens Zig-Zag into Straight RR Line!",
            tree: makeNode(10, makeNode(5), rotateRight(makeNode(30, makeNode(20, makeNode(15), makeNode(25)), makeNode(40)))),
            danger: [10],
            highlight: [20, 30, 25],
            success: [],
            explain: "RightRotate(30) lifted 20 above 30 (and moved 25 to 30->left). Now 10->20->30 is a straight RR line!",
          },
          {
            title: "Frame 2 (Step 2): LeftRotate(10) -> 20 Rises to Root, Subtree 15 Moves to 10->right!",
            tree: rotateLeft(
              makeNode(10, makeNode(5), rotateRight(makeNode(30, makeNode(20, makeNode(15), makeNode(25)), makeNode(40))))
            ),
            danger: [],
            highlight: [15, 25],
            success: [20],
            explain: "Done! 20 is Root (BF=0), 10 & 30 are balanced children, and 15 & 25 split cleanly!",
          },
        ];

  const cur = frames[step];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/60 border border-purple-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 2
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
            DOUBLE ROTATIONS (LR &amp; RL)
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          Double Rotations: <span className="text-purple-400">LR (Left-Right)</span> &amp; <span className="text-amber-400">RL (Right-Left)</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          When keys form a bent zig-zag (<code className="font-mono text-purple-300">LR</code> or <code className="font-mono text-amber-300">RL</code>), a single rotation fails. Learn the exact 2-step decomposition and the exam-paper <strong>&quot;Middle Value Rises to Root&quot;</strong> shortcut.
        </p>
        <AvlModuleNav current={2} />
      </header>

      {/* Interactive 3-Frame Double Rotation Stepper */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white">Interactive 2-Step LR &amp; RL Animation Studio</h2>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => { setCaseType("LR"); setStep(0); }}
              className={`px-3 py-2 rounded-xl border font-bold ${caseType === "LR" ? "bg-purple-600 border-purple-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              LR Zig-Zag (30 &rarr; 10 &rarr; 20)
            </button>
            <button
              type="button"
              onClick={() => { setCaseType("RL"); setStep(0); }}
              className={`px-3 py-2 rounded-xl border font-bold ${caseType === "RL" ? "bg-amber-600 border-amber-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              RL Zig-Zag (10 &rarr; 30 &rarr; 20)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <AvlTreeSvg tree={cur.tree} dangerNodes={cur.danger} highlightNodes={cur.highlight} successNodes={cur.success} showBF={true} />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev Step
                </button>
                <button
                  type="button"
                  disabled={step === 2}
                  onClick={() => setStep((s) => Math.min(2, s + 1))}
                  className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1"
                >
                  Next Step <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs font-mono text-slate-400">Step {step + 1} / 3</span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-purple-300 text-sm">{cur.title}</div>
              <p className="text-slate-300 leading-relaxed">{cur.explain}</p>
            </div>
          <div className="bg-amber-950/30 border border-amber-500/30 rounded-2xl p-4 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5" /> Exam Paper Shortcut
              </div>
              <p className="text-amber-100/90 leading-relaxed">
                Look at the 3 zig-zag nodes ({caseType === "LR" ? "30, 10, 20" : "10, 30, 20"}). Sort them mentally: middle value <strong>20</strong> ALWAYS rises to the top, with <strong>10</strong> on left, <strong>30</strong> on right, and 20&apos;s two children split between 10&apos;s right and 30&apos;s left!
              </p>
            </div>
          </div>
        </div>

        {/* Visual 3-Step Strip At A Glance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <MiniAvlSvg
            label={caseType === "LR" ? "Step 0: Bent LR (+2, -1)" : "Step 0: Bent RL (-2, +1)"}
            nodes={caseType === "LR"
              ? [{ v: 30, x: 145, y: 35, bf: "+2", role: "danger" }, { v: 10, x: 80, y: 80, bf: "-1", role: "warn" }, { v: 20, x: 120, y: 125, bf: "0", role: "warn" }]
              : [{ v: 10, x: 95, y: 35, bf: "-2", role: "danger" }, { v: 30, x: 160, y: 80, bf: "+1", role: "warn" }, { v: 20, x: 120, y: 125, bf: "0", role: "warn" }]}
            edges={caseType === "LR"
              ? [{ x1: 145, y1: 35, x2: 80, y2: 80 }, { x1: 80, y1: 80, x2: 120, y2: 125, highlight: true }]
              : [{ x1: 95, y1: 35, x2: 160, y2: 80 }, { x1: 160, y1: 80, x2: 120, y2: 125, highlight: true }]}
          />
          <MiniAvlSvg
            label={caseType === "LR" ? "Step 1: LeftRotate(10) -> LL" : "Step 1: RightRotate(30) -> RR"}
            nodes={caseType === "LR"
              ? [{ v: 30, x: 155, y: 35, bf: "+2", role: "danger" }, { v: 20, x: 110, y: 80, bf: "+1", role: "warn" }, { v: 10, x: 65, y: 125, bf: "0", role: "ok" }]
              : [{ v: 10, x: 85, y: 35, bf: "-2", role: "danger" }, { v: 20, x: 130, y: 80, bf: "-1", role: "warn" }, { v: 30, x: 175, y: 125, bf: "0", role: "ok" }]}
            edges={caseType === "LR"
              ? [{ x1: 155, y1: 35, x2: 110, y2: 80 }, { x1: 110, y1: 80, x2: 65, y2: 125, highlight: true }]
              : [{ x1: 85, y1: 35, x2: 130, y2: 80 }, { x1: 130, y1: 80, x2: 175, y2: 125, highlight: true }]}
          />
          <MiniAvlSvg
            label="Step 2: Rotate Root -> Balanced!"
            nodes={[
              { v: 20, x: 120, y: 40, bf: "0", role: "ok" },
              { v: 10, x: 65, y: 105, bf: "0", role: "ok" },
              { v: 30, x: 175, y: 105, bf: "0", role: "ok" },
            ]}
            edges={[
              { x1: 120, y1: 40, x2: 65, y2: 105, highlight: true },
              { x1: 120, y1: 40, x2: 175, y2: 105, highlight: true },
            ]}
          />
        </div>
      </section>

      {/* Pen & Paper Exam Drill */}
      <section className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2"><PenTool className="w-6 h-6 text-amber-400" /> Practice on Paper: Month Names / Number Zig-Zag</h2>
          <button type="button" onClick={() => setShowAns((s) => !s)} className="px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5">
            {showAns ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAns ? "Hide Answer" : "Show Answer"}
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Insert keys <strong>60, 20, 40</strong> into an empty AVL tree, followed by <strong>10, 30, 35</strong>. Identify where the RL / LR rotation triggers!
        </p>
        {showAns && (
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1">
            <div>1) After [60, 20, 40]: LR Imbalance at 60 (60 &rarr; 20 &rarr; 40)! Middle 40 rises: Root=40, L=20, R=60.</div>
            <div>2) After adding [10, 30, 35]: node 40 now has L=20 (L=10, R=30-&gt;35, height 3) and R=60 (height 1) &rarr; BF(40)=+2, BF(20)=-1 &rarr; LR at 40! LeftRotate(20) + RightRotate(40) lifts 30 to Root (with 35 moving to 40-&gt;left)!</div>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-purple-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: LR &amp; RL Double Rotations</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_double_rotations_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 2: Double Rotations (LR & RL) — 10 Questions" subtitle="Master zig-zag detection and two-step pointer splitting" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 2: Double Rotations Study Note" downloadFileName="AVL_Topic2_Double_Rotations_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Double Rotations (LR & RL)" mentorAdvice="Whenever parent BF and child BF have opposite signs (+2/-1 or -2/+1), NEVER try a single rotation — straighten the child first!" />
      </section>
    </div>
  );
}
