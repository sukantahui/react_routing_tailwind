import React, { useState } from "react";
import { RbLayout } from "./rbShared";
import { Eye, EyeOff } from "lucide-react";

const QUESTIONS = [
  {
    level: "moderate",
    question: "A student inserts `10, 20, 30` sequentially into an initially empty Red-Black Tree. What are the final root and node colors?",
    shortAnswer: "`20` (BLACK) at root, `10` (RED) left child, `30` (RED) right child.",
    explanation: "10->B; insert 20(R) fine; insert 30(R) causes RR conflict with NULL(BLACK) uncle -> LeftRotate(10) + Swap 10/20 colors -> 20(B) with children 10(R), 30(R).",
  },
  {
    level: "basic",
    question: "If a Red-Black Tree has Black-Height `bh = 3` (excluding NIL leaf), what are the minimum and maximum possible node counts along a single root-to-NIL path?",
    shortAnswer: "Minimum `3` nodes (B-B-B); Maximum `6` nodes (B-R-B-R-B-R).",
    explanation: "Every BLACK node can hold at most one RED child between consecutive BLACK layers without creating two adjacent REDs.",
  },
];

const NOTE = `RED-BLACK EXAM BUG PATTERNS:
- Bug 1: Treating NULL uncle as RED or crashing on uncle->color without NULL check -> NULL MUST evaluate to BLACK!
- Bug 2: Forgetting *root = black after Case 1 pushes RED all the way to the root!
- Bug 3: Swapping Parent/Grandparent pointers in Triangle Case 2 without updating z = z->parent before Case 3 rotation.`;

const DRILLS = [
  {
    title: "Drill 1: Sequential Insert {10, 20, 30, 40}",
    prompt: "Trace Red-Black insertion of 40 into `20(B) -> [10(R), 30(R)]`. Does it rotate or recolor?",
    ans: "Parent is 30(R), Uncle is 10(R) -> Case 1 (Red Uncle): recolor 30->B, 10->B, 20->R -> force Root 20->B! Result: 20(B) -> [10(B), 30(B) -> right 40(R)]. Zero rotations!",
  },
  {
    title: "Drill 2: Segfault Trap on NULL Uncle",
    prompt: "What crashes `if (gp->right->color == RED)` when inserting into an incomplete left subtree?",
    ans: "When `gp->right` is `NULL` (an absent Uncle), `gp->right->color` segfaults! Always guard `uncle != NULL && uncle->color == RED`, treating `NULL` as BLACK.",
  },
  {
    title: "Drill 3: Root Color Lock",
    prompt: "After a Red-Uncle push-up flips Root to RED, why does repainting Root from RED to BLACK NEVER break Black-Height?",
    ans: "Because EVERY root-to-NIL path in the entire tree passes through Root — changing Root's color adds `+1` uniformly to every path simultaneously!",
  },
  {
    title: "Drill 4: Choosing Between AVL, Red-Black & B+ Tree",
    prompt: "Which tree belongs in: (a) OS Virtual Memory VMAs / `std::map`, (b) On-Disk SSD SQL Index, (c) Read-only static keyword table?",
    ans: "(a) Red-Black Tree (`O(1)` rotations), (b) B+ Tree (cache-line / 4KB disk block fanout), (c) AVL Tree (tightest 1.44 log2 N lookup height).",
  },
];

export default function Topic3() {
  const [open, setOpen] = useState({});

  return (
    <RbLayout
      topicNumber={3}
      badgeText="NULL SENTINEL TRAPS · TRACE DRILLS · INTERVIEW SYNTHESIS"
      title="Mastery Drills:"
      highlightWord="Red-Black Bugs & Trace Exercises"
      subtitle="Catch the three classic Red-Black C implementation traps (`NULL` uncle crash, root staying `RED`, triangle pointer order) and trace insertion sequences step-by-step."
      rules={[
        { title: "Guard uncle != NULL", detail: "Missing Uncle pointers represent BLACK NIL leaves — never dereference NULL!" },
        { title: "Always Lock Root BLACK", detail: "Rule 2 repair increments every path's Black-Height equally by +1." },
        { title: "Check Case Order", detail: "Detect Triangle vs Line BEFORE Grandparent rotation and recoloring." },
      ]}
      faqTitle="Topic 3 Mastery Check"
      faqSubtitle="Verify sequential RB insertion traces and path bounds"
      questions={QUESTIONS}
      noteTitle="Red-Black Topic 3: Bug Traps & Exam Drills Note"
      noteText={NOTE}
      noteFileName="RBTree_Topic3_ExamDrills.txt"
      teacherTopic="Red-Black Tree Bugs & Exam Drills"
      mentorAdvice="Work through Drill 1 (`10, 20, 30, 40`) on paper first before expanding the solution—watching Case 2/3 followed by Case 1 shows the whole algorithm in 4 numbers!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-rose-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white">Pen-and-Paper Red-Black Drills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DRILLS.map((d, i) => {
            const shown = !!open[i];
            return (
              <div key={i} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2.5">
                <div className="text-xs font-bold text-rose-400">{d.title}</div>
                <p className="text-xs text-slate-200 leading-relaxed">{d.prompt}</p>
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                  className="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {shown ? "Hide Solution" : "Reveal Solution"}
                </button>
                {shown && (
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                    {d.ans}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </RbLayout>
  );
}
