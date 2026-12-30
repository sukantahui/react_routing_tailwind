import React, { useState } from "react";
import { RbLayout, RbTreeSvg } from "./rbShared";
import { RefreshCw } from "lucide-react";

const C_CODE = `// Red-Black Insertion Fixup Loop: inspect UNCLE (parent's sibling)!
while (z != *root && z->parent->color == RED) {
    RBNode *gp = z->parent->parent;
    if (z->parent == gp->left) {
        RBNode *uncle = gp->right;
        if (uncle != NULL && uncle->color == RED) {
            // Case 1: RED UNCLE -> Recolor ONLY (Zero Rotations!)
            z->parent->color = BLACK;
            uncle->color = BLACK;
            gp->color = RED;
            z = gp; // Push Red violation upward!
        } else {
            // Case 2/3: BLACK UNCLE (or NULL) -> Rotate + Recolor (Finishes!)
            if (z == z->parent->right) { z = z->parent; leftRotate(root, z); }
            z->parent->color = BLACK;
            gp->color = RED;
            rightRotate(root, gp);
        }
    } else { /* Symmetric right-side cases */ }
}
(*root)->color = BLACK; // Rule 2 invariant`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "Every newly inserted Red-Black node always starts painted RED (never BLACK). Why?",
    shortAnswer: "Inserting RED preserves Black-Height (`Rule 5`) globally, so the only possible problem is a local Red-Red violation (`Rule 4`) fixed via Uncle checks!",
    explanation: "Inserting a BLACK node would immediately break Black-Height across paths in the tree.",
  },
  {
    level: "moderate",
    question: "When inserting creates a Red-Red conflict and the UNCLE is RED, what happens?",
    shortAnswer: "Case 1 (Zero rotations!): flip Parent & Uncle to BLACK, flip Grandparent to RED, and move `z = grandparent` to check higher.",
    explanation: "Rotations are ONLY performed when the Uncle is BLACK (or NULL sentinel).",
  },
];

const NOTE = `RED-BLACK INSERTION RULES (ALWAYS INSERT AS RED!)
- Case 1 (Uncle is RED): Paint Parent = BLACK, Uncle = BLACK, Grandparent = RED. Move check up to Grandparent. (0 Rotations!)
- Case 2 (Uncle is BLACK, Triangle shape): Rotate z upward to form a straight line -> becomes Case 3.
- Case 3 (Uncle is BLACK, Line shape): Rotate Grandparent opposite side + Swap Parent & Grandparent colors -> Loop terminates! (At most 2 rotations total!)`;

const SCENES = {
  redUncle_before: {
    label: "1A. Red Uncle (Before Fixup)",
    note: "Inserted 5 (RED) under 10 (RED). Check Uncle(30): it is RED -> Case 1 triggers (NO rotations needed!).",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK", tag: "GP" },
      { x: 180, y: 120, val: 10, color: "RED", violation: true, tag: "Parent (R)" },
      { x: 420, y: 120, val: 30, color: "RED", tag: "Uncle (R)" },
      { x: 115, y: 195, val: 5, color: "RED", violation: true, tag: "New Z (R)" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120], [180, 120, 115, 195, true],
    ],
  },
  redUncle_after: {
    label: "1B. Red Uncle (After Recolor)",
    note: "Fixed! Parent(10) & Uncle(30) become BLACK; GP(20) flipped RED -> then repainted BLACK because GP is Tree Root!",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK", tag: "Root->BLACK" },
      { x: 180, y: 120, val: 10, color: "BLACK" },
      { x: 420, y: 120, val: 30, color: "BLACK" },
      { x: 115, y: 195, val: 5, color: "RED" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120], [180, 120, 115, 195],
    ],
  },
  blackUncle_before: {
    label: "2A. Black/NIL Uncle (Before Rotate)",
    note: "Inserted 5 (RED) under 10 (RED). Uncle is NULL (BLACK)! Line LL shape -> RightRotate(GP=20) + Swap colors of 10 & 20.",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK", tag: "GP" },
      { x: 180, y: 120, val: 10, color: "RED", violation: true, tag: "Parent (R)" },
      { x: 420, y: 120, nil: true, color: "BLACK", tag: "Uncle=NIL(B)" },
      { x: 115, y: 195, val: 5, color: "RED", violation: true, tag: "New Z (R)" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120], [180, 120, 115, 195, true],
    ],
  },
  blackUncle_after: {
    label: "2B. Black Uncle (After Rotate + Recolor)",
    note: "Balanced! 10 rotated up to BLACK; 5 (RED) and 20 (RED) sit symmetrically on left/right with equal Black-Height!",
    nodes: [
      { x: 300, y: 45, val: 10, color: "BLACK", tag: "New Root(B)" },
      { x: 180, y: 125, val: 5, color: "RED" },
      { x: 420, y: 125, val: 20, color: "RED" },
    ],
    edges: [
      [300, 45, 180, 125], [300, 45, 420, 125],
    ],
  },
};

export default function Topic1() {
  const [scene, setScene] = useState("redUncle_before");
  const cur = SCENES[scene];

  return (
    <RbLayout
      topicNumber={1}
      badgeText="INSERTION FIXUP · RED UNCLE RECOLOR · BLACK UNCLE ROTATE"
      title="Red-Black Insertion:"
      highlightWord="Recolor (Red Uncle) vs Rotate (Black Uncle)"
      subtitle="Master the two insertion repair paths: recoloring up the tree when your Uncle is RED, or performing at most two rotations when your Uncle is BLACK/NIL."
      rules={[
        { title: "Insert RED Always", detail: "Preserves Black-Height so fixup only checks adjacent Red-Red parent-child pairs." },
        { title: "Red Uncle -> 0 Rotations", detail: "Recolor Parent & Uncle BLACK, Grandparent RED, and advance `z = gp` upward." },
        { title: "Black Uncle -> <= 2 Rotations", detail: "Fix triangle via child rotation, then rotate Grandparent + recolor and stop!" },
      ]}
      codeTitle="red_black_insert_fixup.c"
      cCode={C_CODE}
      faqTitle="Topic 1 Mastery Check"
      faqSubtitle="Verify Red Uncle recoloring and Black/NIL Uncle rotation counts"
      questions={QUESTIONS}
      noteTitle="Red-Black Topic 1: Insertion Fixup Study Note"
      noteText={NOTE}
      noteFileName="RBTree_Topic1_InsertFixup.txt"
      teacherTopic="Red-Black Tree Insertion Cases"
      mentorAdvice="Always look at the UNCLE node first (`grandparent->otherChild`)! Remember NULL counts as a BLACK uncle!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-rose-500/30 p-6 space-y-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-rose-400" /> Interactive Insertion Fixup Transitions
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.keys(SCENES).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setScene(k)}
                className={`px-3 py-1.5 rounded-xl border font-bold cursor-pointer ${
                  scene === k ? "bg-rose-600 border-rose-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                {SCENES[k].label}
              </button>
            ))}
          </div>
        </div>
        <RbTreeSvg nodes={cur.nodes} edges={cur.edges} note={cur.note} />
      </section>
    </RbLayout>
  );
}
