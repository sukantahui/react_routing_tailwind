import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC1_INTERVIEW_QS } from "./interviewBankPart1";
import { EXTRA_TOPIC1_QS } from "./interviewBankExtra";
import { GitBranch } from "lucide-react";

const ALL_T1 = [...TOPIC1_INTERVIEW_QS, ...EXTRA_TOPIC1_QS];

const C_CODE = `#include <stdio.h>
#include <limits.h>

typedef struct TNode { int val; struct TNode *left, *right; } TNode;

// 1. Validate BST strictly with long long bounds (no INT_MIN false failures!)
int isValidBST(TNode *root, long long minB, long long maxB) {
    if (!root) return 1;
    if (root->val <= minB || root->val >= maxB) return 0;
    return isValidBST(root->left, minB, root->val) &&
           isValidBST(root->right, root->val, maxB);
}

// 2. O(N) Tree Diameter inside single post-order height traversal
int heightAndDiam(TNode *root, int *maxDiam) {
    if (!root) return 0;
    int lh = heightAndDiam(root->left, maxDiam);
    int rh = heightAndDiam(root->right, maxDiam);
    if (lh + rh > *maxDiam) *maxDiam = lh + rh;
    return 1 + (lh > rh ? lh : rh);
}`;

const NOTE = `DSA INTERVIEW ROUND 1: TREES, BST, AVL, RED-BLACK & HEAPS
- Unique Tree Reconstruction: Needs Inorder + (Preorder OR Postorder). Pre+Post only uniquely builds FULL trees.
- O(N) Tree Diameter: Compute inside single bottom-up height pass (*diam = max(*diam, lh + rh)).
- BST Validation: Pass (min, max) bounds downward using LLONG_MIN..LLONG_MAX (never parent-only check!).
- BST 2-Child Delete: Copy Inorder Successor (min of right subtree) and delete successor recursively.
- AVL vs Red-Black: AVL <= 1.44 log2 N (lookup king); RB <= 3 delete rotations (write/OS kernel king).
- Heap Build: Bottom-up siftDown from i = N/2 - 1 down to 0 runs in strict O(N)!
- Running Median: Max-Heap left + Min-Heap right balanced within 1 element.`;

export default function Topic1() {
  return (
    <InterviewChapterLayout
      topicNumber={1}
      badgeText={`${ALL_T1.length} INTERVIEW Q&AS · TREES · BST · AVL · RB · HEAPS`}
      title="Tree & Heap Interviews:"
      highlightWord="Traversals, BST/AVL/RB, LCA & Two-Heap Streams"
      subtitle="Defend BST bounds, trace 3-case deletion, compare BST vs General BT LCA, explain why AVL insertion stops in 1 rotation while deletion cascades, and prove O(N) bottom-up Heap build."
      questions={ALL_T1}
      cCode={C_CODE}
      codeTitle="validate_bst_and_diameter_on.c"
      noteTitle="DSA Interview Sheet 1: Trees & Heaps"
      noteText={NOTE}
      noteFileName="DSA_Interview_1_TreesHeaps.txt"
      teacherTopic="Trees, BST, AVL & Heaps Interviews"
      mentorAdvice="When asked BST Validation, immediately draw Root=10 -> Right=15 -> Left=8! That 3-node counterexample proves why parent-only checks fail."
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-emerald-400" /> Whiteboard Visual: Why Parent-Only BST Check Fails vs <code className="font-mono text-sky-300">(min, max)</code> Bounds
        </h2>
        <svg viewBox="0 0 600 185" className="w-full max-h-[210px] bg-slate-950 border border-slate-800 rounded-2xl">
          <line x1="280" y1="40" x2="180" y2="105" stroke="#475569" strokeWidth="2" />
          <line x1="280" y1="40" x2="380" y2="105" stroke="#475569" strokeWidth="2" />
          <line x1="380" y1="105" x2="310" y2="155" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="4 3" />
          {[
            { x: 280, y: 40, v: "10", sub: "(-inf, +inf)" },
            { x: 180, y: 105, v: "5", sub: "(-inf, 10)" },
            { x: 380, y: 105, v: "15", sub: "(10, +inf)" },
            { x: 310, y: 155, v: "8", bad: true, sub: "MUST be (10, 15) -> FAILS!" },
          ].map((n, i) => (
            <g key={i} transform={`translate(${n.x}, ${n.y})`}>
              <circle r="18" fill={n.bad ? "#881337" : "#0f172a"} stroke={n.bad ? "#fb7185" : "#38bdf8"} strokeWidth="2" />
              <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="13" fontWeight="bold" fontFamily="monospace">
                {n.v}
              </text>
              <text x="26" y="4" fill={n.bad ? "#fda4af" : "#94a3b8"} fontSize="10" fontFamily="monospace">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
      </section>
    </InterviewChapterLayout>
  );
}
