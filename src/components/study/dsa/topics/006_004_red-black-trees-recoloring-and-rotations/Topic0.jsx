import React, { useState } from "react";
import { RbLayout, RbTreeSvg } from "./rbShared";
import { ShieldAlert } from "lucide-react";

const C_CODE = `// 5 Red-Black Invariants verified recursively in C:
int validateRB(RBNode *node) {
    if (node == NULL) return 1; // Law 3: NIL leaves count as 1 Black node!
    if (node->color == RED) {
        if ((node->left && node->left->color == RED) ||
            (node->right && node->right->color == RED))
            return -1; // Violation of Law 4 (No consecutive RED nodes!)
    }
    int leftBH = validateRB(node->left);
    int rightBH = validateRB(node->right);
    if (leftBH < 0 || rightBH < 0 || leftBH != rightBH)
        return -1; // Violation of Law 5 (Unequal Black-Height!)
    return leftBH + (node->color == BLACK ? 1 : 0);
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "Why can a Red-Black Tree have at most height `2 * log2(N + 1)` without enforcing strict `|BF| <= 1`?",
    shortAnswer: "Law 4 forbids two consecutive RED nodes, and Law 5 equalizes BLACK count along every root-to-NIL path — so the longest path can alternate B-R-B-R (at most double the shortest all-BLACK path).",
    explanation: "Because shortest root-to-NIL path has >= bh(root) BLACK nodes, N >= 2^(bh) - 1 -> bh <= log2(N+1), capping max height h <= 2*bh <= 2*log2(N+1).",
  },
  {
    level: "basic",
    question: "What color is every NULL / NIL sentinel leaf pointer treated as in a Red-Black Tree?",
    shortAnswer: "ALWAYS BLACK (Rule 3).",
    explanation: "Treating NULL pointers as virtual BLACK leaves ensures missing uncles and child pointers behave uniformly during insertion and deletion checks.",
  },
];

const NOTE = `RED-BLACK TOPIC 0: THE 5 INVARIANTS
1. Every node is either RED or BLACK.
2. The Root is ALWAYS BLACK.
3. Every NIL (NULL) leaf is BLACK.
4. No Red Parent may have a Red Child (no consecutive REDs).
5. Every root-to-NIL path contains the EXACT same number of BLACK nodes (Black-Height).`;

const CASES = {
  valid: {
    label: "Valid RB Tree (bh = 2)",
    note: "Valid! Root(20) is BLACK; Red node(10) has Black children/NIL; every path hits 2 non-NIL Black depths.",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK" },
      { x: 180, y: 120, val: 10, color: "RED" },
      { x: 420, y: 120, val: 30, color: "BLACK" },
      { x: 120, y: 195, val: 5, color: "BLACK" },
      { x: 240, y: 195, val: 15, color: "BLACK" },
      { x: 375, y: 195, nil: true, color: "BLACK" },
      { x: 465, y: 195, nil: true, color: "BLACK" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120],
      [180, 120, 120, 195], [180, 120, 240, 195],
      [420, 120, 375, 195], [420, 120, 465, 195],
    ],
  },
  redRed: {
    label: "Broken Law 4: Red-Red Parent-Child",
    note: "INVALID! Red node(15) sits under Red parent(10) — triggers Uncle check during insertion fixup!",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK" },
      { x: 180, y: 120, val: 10, color: "RED", violation: true, tag: "RED Parent" },
      { x: 420, y: 120, val: 30, color: "BLACK" },
      { x: 240, y: 195, val: 15, color: "RED", violation: true, tag: "RED Child!" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120],
      [180, 120, 240, 195, true],
    ],
  },
  blackHeight: {
    label: "Broken Law 5: Unequal Black-Height",
    note: "INVALID! Left path 20(B)->10(B) has Black-Height 2 before NIL, while Right path 20(B)->30(R) only has Black-Height 1!",
    nodes: [
      { x: 300, y: 45, val: 20, color: "BLACK" },
      { x: 180, y: 120, val: 10, color: "BLACK", tag: "BH = 2" },
      { x: 420, y: 120, val: 30, color: "RED", violation: true, tag: "BH = 1!" },
    ],
    edges: [
      [300, 45, 180, 120], [300, 45, 420, 120, true],
    ],
  },
};

export default function Topic0() {
  const [caseKey, setCaseKey] = useState("valid");
  const cur = CASES[caseKey];

  return (
    <RbLayout
      topicNumber={0}
      badgeText="5 INVARIANTS · BLACK-HEIGHT · O(LOG N) PROOF"
      title="Red-Black Foundations:"
      highlightWord="The 5 Invariants & Black-Height"
      subtitle="Learn the five coloring laws that guarantee a balanced O(log N) search tree while allowing branches up to twice as long as each other — slashing rotation cost on writes."
      rules={[
        { title: "Root & NIL = BLACK", detail: "Root and NULL leaves are strictly BLACK, keeping boundary logic simple." },
        { title: "No Double RED", detail: "Whenever a new RED node lands under a RED parent, only that conflict must be repaired upward." },
        { title: "Equal Black-Height", detail: "Every path from a node down to NIL passes through the exact same number of BLACK nodes." },
      ]}
      codeTitle="red_black_invariant_verifier.c"
      cCode={C_CODE}
      faqTitle="Topic 0 Mastery Check"
      faqSubtitle="Verify Black-Height, NIL coloring, and O(log N) height bound"
      questions={QUESTIONS}
      noteTitle="Red-Black Topic 0: 5 Invariants Study Note"
      noteText={NOTE}
      noteFileName="RBTree_Topic0_Invariants.txt"
      teacherTopic="Red-Black Tree Invariants"
      mentorAdvice="Toggle between the Valid Tree and Broken-Invariant presets below to spot Rule 4 (Red-Red) vs Rule 5 (Black-Height mismatch) instantly!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-rose-500/30 p-6 space-y-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" /> Interactive RB Tree Invariant Checker
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.keys(CASES).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setCaseKey(k)}
                className={`px-3 py-1.5 rounded-xl border font-bold cursor-pointer ${
                  caseKey === k ? "bg-rose-600 border-rose-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                {CASES[k].label}
              </button>
            ))}
          </div>
        </div>
        <RbTreeSvg nodes={cur.nodes} edges={cur.edges} note={cur.note} />
      </section>
    </RbLayout>
  );
}
