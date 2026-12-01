// ============================================================================
// Topic2.jsx - Dedicated BST Node Deletion Masterclass
// All 8 Structural Combinations, Step-by-Step Visualizer & Pen-and-Paper Guide
// Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
// ============================================================================

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/bst_deletion_all_cases_demo.c?raw";
import {
  BookOpen,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Search,
  Scissors,
  PenTool,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  GitBranch,
  Layers,
  Terminal,
  Lightbulb,
  HelpCircle,
} from "lucide-react";

// ============================================================================
// IMMUTABLE BST ENGINE FOR STEP-BY-STEP VISUALIZER
// ============================================================================
class Node {
  constructor(value, left = null, right = null, id = null) {
    this.value = value;
    this.left = left;
    this.right = right;
    this.id = id || `n-${value}-${Math.random().toString(36).slice(2, 6)}`;
  }
}

const cloneTree = (root) => {
  if (!root) return null;
  return new Node(root.value, cloneTree(root.left), cloneTree(root.right), root.id);
};

const insertBST = (root, val) => {
  if (!root) return new Node(val);
  if (val < root.value) {
    return new Node(root.value, insertBST(root.left, val), root.right, root.id);
  }
  if (val > root.value) {
    return new Node(root.value, root.left, insertBST(root.right, val), root.id);
  }
  return root;
};

const buildBST = (values) => {
  let root = null;
  for (const v of values) root = insertBST(root, v);
  return root;
};

const getInorder = (root, out = []) => {
  if (!root) return out;
  getInorder(root.left, out);
  out.push(root.value);
  getInorder(root.right, out);
  return out;
};

const deleteSuccessorPure = (root, val) => {
  if (!root) return null;
  if (val < root.value) {
    return new Node(root.value, deleteSuccessorPure(root.left, val), root.right, root.id);
  }
  if (val > root.value) {
    return new Node(root.value, root.left, deleteSuccessorPure(root.right, val), root.id);
  }
  if (!root.left) return root.right;
  if (!root.right) return root.left;
  let succ = root.right;
  while (succ.left) succ = succ.left;
  return new Node(
    succ.value,
    root.left,
    deleteSuccessorPure(root.right, succ.value),
    root.id
  );
};

const deletePredecessorPure = (root, val) => {
  if (!root) return null;
  if (val < root.value) {
    return new Node(root.value, deletePredecessorPure(root.left, val), root.right, root.id);
  }
  if (val > root.value) {
    return new Node(root.value, root.left, deletePredecessorPure(root.right, val), root.id);
  }
  if (!root.left) return root.right;
  if (!root.right) return root.left;
  let pred = root.left;
  while (pred.right) pred = pred.right;
  return new Node(
    pred.value,
    deletePredecessorPure(root.left, pred.value),
    root.right,
    root.id
  );
};

const replaceValueOnly = (root, targetVal, newVal) => {
  if (!root) return null;
  if (root.value === targetVal) {
    return new Node(newVal, cloneTree(root.left), cloneTree(root.right), root.id);
  }
  return new Node(
    root.value,
    replaceValueOnly(root.left, targetVal, newVal),
    replaceValueOnly(root.right, targetVal, newVal),
    root.id
  );
};

const layoutTree = (node, depth = 0, minX = 40, maxX = 720, yStep = 68) => {
  if (!node) return { nodes: [], edges: [] };
  const x = (minX + maxX) / 2;
  const y = 44 + depth * yStep;
  const cur = { id: node.id, value: node.value, x, y, depth };
  const nodes = [cur];
  const edges = [];

  if (node.left) {
    const leftRes = layoutTree(node.left, depth + 1, minX, x, yStep);
    nodes.push(...leftRes.nodes);
    edges.push(...leftRes.edges, {
      fromVal: node.value,
      toVal: node.left.value,
      x1: x,
      y1: y,
      x2: leftRes.nodes[0].x,
      y2: leftRes.nodes[0].y,
      side: "L",
    });
  }
  if (node.right) {
    const rightRes = layoutTree(node.right, depth + 1, x, maxX, yStep);
    nodes.push(...rightRes.nodes);
    edges.push(...rightRes.edges, {
      fromVal: node.value,
      toVal: node.right.value,
      x1: x,
      y1: y,
      x2: rightRes.nodes[0].x,
      y2: rightRes.nodes[0].y,
      side: "R",
    });
  }
  return { nodes, edges };
};

// Generate rich step-by-step frames for ANY deletion combination
function buildDeletionFrames(root, targetVal, strategy = "successor") {
  const frames = [];
  const snapshot = cloneTree(root);

  if (!snapshot) {
    frames.push({
      title: "Combo 1: Tree Is Empty (NULL)",
      tree: null,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: null,
      badge: "COMBO 1 · EMPTY TREE",
      cAction: "if (root == NULL) return NULL;",
      paperAction: "Your page is already blank! Nothing to search or erase.",
      explanation: `Tree has 0 nodes (root == NULL). Deleting ${targetVal} returns NULL immediately.`,
    });
    return frames;
  }

  // Trace search path
  let curr = snapshot;
  let parent = null;
  const path = [];

  while (curr) {
    path.push(curr.value);
    if (targetVal === curr.value) break;

    const dir = targetVal < curr.value ? "LEFT (<)" : "RIGHT (>)";
    frames.push({
      title: `Step ${frames.length + 1}: Search Comparison at ${curr.value}`,
      tree: snapshot,
      searchPath: [...path],
      targetNode: null,
      candidateNode: null,
      promotedNode: null,
      badge: "SEARCHING",
      cAction:
        targetVal < curr.value
          ? `// ${targetVal} < ${curr.value} -> root->left = deleteNode(root->left, ${targetVal});`
          : `// ${targetVal} > ${curr.value} -> root->right = deleteNode(root->right, ${targetVal});`,
      paperAction: `Point your pencil at ${curr.value}. Since ${targetVal} is ${
        targetVal < curr.value ? "smaller" : "larger"
      } than ${curr.value}, slide down the ${dir} arrow.`,
      explanation: `Comparing target ${targetVal} against current node ${curr.value}. Stepping ${dir}.`,
    });

    parent = curr;
    curr = targetVal < curr.value ? curr.left : curr.right;
  }

  if (!curr) {
    frames.push({
      title: `Combo 1: Key ${targetVal} Not Found`,
      tree: snapshot,
      searchPath: path,
      targetNode: null,
      candidateNode: null,
      promotedNode: null,
      badge: "COMBO 1 · NOT FOUND",
      cAction: "if (root == NULL) return NULL; // Key missing",
      paperAction: `You reached an empty NULL end without finding ${targetVal}. Put down your pen — the tree stays unchanged!`,
      explanation: `Search followed path [${path.join(" -> ")}] and hit NULL. Key ${targetVal} does not exist in this BST.`,
    });
    return frames;
  }

  const hasLeft = Boolean(curr.left);
  const hasRight = Boolean(curr.right);
  const isRoot = parent === null;

  // CASE 0 CHILDREN (Combo 2 or Combo 3)
  if (!hasLeft && !hasRight) {
    const comboTitle = isRoot
      ? `Combo 2: Singleton Root Leaf (${curr.value})`
      : `Combo 3: Leaf Node (${curr.value}) — 0 Children`;

    frames.push({
      title: `Target ${curr.value} Located — 0 Children`,
      tree: snapshot,
      searchPath: path,
      targetNode: curr.value,
      candidateNode: null,
      promotedNode: null,
      badge: isRoot ? "COMBO 2 · SINGLETON ROOT" : "COMBO 3 · LEAF (0 CHILDREN)",
      cAction: "if (root->left == NULL && root->right == NULL) { free(root); return NULL; }",
      paperAction: isRoot
        ? `Target ${curr.value} is the ONLY node! Circle it and draw a big X.`
        : `Target ${curr.value} has ZERO branches below it. Put a circle/X on ${curr.value}.`,
      explanation: isRoot
        ? `Node ${curr.value} is both the root and a leaf. Deleting it will make the entire BST empty (NULL).`
        : `Node ${curr.value} has left == NULL and right == NULL. Removing it has zero effect on any other nodes.`,
    });

    const after =
      strategy === "successor"
        ? deleteSuccessorPure(snapshot, targetVal)
        : deletePredecessorPure(snapshot, targetVal);

    frames.push({
      title: isRoot ? "Tree Is Now Empty (NULL)" : `Leaf ${curr.value} Erased Cleanly`,
      tree: after,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: null,
      badge: "DONE · INVARIANT INTACT",
      cAction: isRoot
        ? "root = NULL; // Caller receives NULL"
        : `${parent.value}->${parent.left?.value === curr.value ? "left" : "right"} = NULL;`,
      paperAction: isRoot
        ? `Erase ${curr.value} and write "NULL (Empty Tree)" on your paper.`
        : `Simply erase ${curr.value} and the single connector line coming down from ${parent.value}. Done!`,
      explanation: isRoot
        ? `Root memory freed; BST now contains 0 nodes.`
        : `Parent ${parent.value}'s pointer is set to NULL. Inorder traversal remains strictly sorted.`,
    });
    return frames;
  }

  // CASE 1 CHILD (Combo 4 or Combo 5)
  if (!hasLeft || !hasRight) {
    const child = hasLeft ? curr.left : curr.right;
    const isLeftOnly = hasLeft;
    const comboLabel = isLeftOnly ? "COMBO 4 · ONLY LEFT CHILD" : "COMBO 5 · ONLY RIGHT CHILD";

    frames.push({
      title: `${isLeftOnly ? "Combo 4" : "Combo 5"}: Target ${curr.value} Has 1 Child (${child.value})`,
      tree: snapshot,
      searchPath: path,
      targetNode: curr.value,
      candidateNode: child.value,
      promotedNode: child.value,
      badge: comboLabel,
      cAction: isLeftOnly
        ? "BSTNode* temp = root->left; free(root); return temp;"
        : "BSTNode* temp = root->right; free(root); return temp;",
      paperAction: isRoot
        ? `Root ${curr.value} only has 1 branch (${child.value}). Erase ${curr.value} and declare ${child.value} as the NEW ROOT!`
        : `Node ${curr.value} has only 1 child (${child.value}). Draw a bypass arrow straight from parent ${parent.value} to ${child.value}!`,
      explanation: isRoot
        ? `Even though ${curr.value} is the Root, it has ONLY 1 child (${child.value}). No successor search needed — simply promote ${child.value} to root!`
        : `Target ${curr.value} has only a ${isLeftOnly ? "LEFT" : "RIGHT"} child (${child.value}). Parent ${parent.value} will bypass ${curr.value} and adopt ${child.value}.`,
    });

    const after =
      strategy === "successor"
        ? deleteSuccessorPure(snapshot, targetVal)
        : deletePredecessorPure(snapshot, targetVal);

    frames.push({
      title: `Bypass Complete — ${child.value} Promoted!`,
      tree: after,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: child.value,
      badge: "DONE · GRANDCHILD ADOPTED",
      cAction: isRoot
        ? `root = ${child.value};`
        : `${parent.value}->${parent.left?.value === curr.value ? "left" : "right"} = ${child.value};`,
      paperAction: `Redraw subtree starting at ${child.value} attached directly where ${curr.value} used to sit. Run 10-second Inorder check!`,
      explanation: `Node ${curr.value} freed and ${child.value}'s entire subtree shifted up one level. Sorted order preserved.`,
    });
    return frames;
  }

  // CASE 2 CHILDREN (Combos 6, 7, 8)
  if (strategy === "successor") {
    let succParent = curr;
    let succ = curr.right;
    const walkPath = [curr.value, succ.value];

    while (succ.left) {
      succParent = succ;
      succ = succ.left;
      walkPath.push(succ.value);
    }

    const isImmediate = succParent.value === curr.value;
    const hasRightChildOfSucc = Boolean(succ.right);
    const comboBadge = isImmediate
      ? "COMBO 6 · IMMEDIATE RIGHT SUCCESSOR"
      : hasRightChildOfSucc
      ? "COMBO 7 · DEEP SUCCESSOR WITH RIGHT CHILD"
      : "CASE 3 · INORDER SUCCESSOR";

    frames.push({
      title: `Target ${curr.value} Has 2 Children — Find Inorder Successor`,
      tree: snapshot,
      searchPath: path,
      targetNode: curr.value,
      candidateNode: null,
      promotedNode: null,
      badge: comboBadge,
      cAction: "BSTNode* succ = findMin(root->right); // 1 step right, all left",
      paperAction: `Node ${curr.value} has 2 branches (${curr.left.value} & ${curr.right.value}). Pencil rule: step 1 branch RIGHT to ${curr.right.value}, then slide LEFT as far as possible.`,
      explanation: `Directly erasing ${curr.value} would leave 2 disconnected subtrees. We must replace ${curr.value}'s key using Inorder Successor (smallest key in right subtree).`,
    });

    frames.push({
      title: `Inorder Successor Located: ${succ.value}`,
      tree: snapshot,
      searchPath: walkPath,
      targetNode: curr.value,
      candidateNode: succ.value,
      promotedNode: succ.right ? succ.right.value : null,
      badge: comboBadge,
      cAction: `succ = ${succ.value}; // ${
        isImmediate
          ? "Immediate right child (had no left child!)"
          : hasRightChildOfSucc
          ? `Deep successor WITH right child ${succ.right.value}!`
          : "Deep leaf successor"
      }`,
      paperAction: isImmediate
        ? `Notice ${curr.right.value} has NO left child, so ${succ.value} itself is the successor! Circle ${succ.value}.`
        : hasRightChildOfSucc
        ? `STOP AT ${succ.value} (no left child). CAREFUL EXAM TRAP: ${succ.value} still has a right child (${succ.right.value})! ${succParent.value} must adopt ${succ.right.value}!`
        : `Stopped at leaf ${succ.value}. Circle ${succ.value} as the replacement.`,
      explanation: `Walked right once to ${curr.right.value}${
        isImmediate ? " — no left child exists, so stop immediately!" : `, then slid left until left == NULL -> landed on ${succ.value}.`
      }${hasRightChildOfSucc ? ` Note that ${succ.value} has right child ${succ.right.value}!` : ""}`,
    });

    const copiedTree = replaceValueOnly(snapshot, curr.value, succ.value);
    frames.push({
      title: `Step A: Copy ${succ.value} Over ${curr.value}`,
      tree: copiedTree,
      searchPath: [],
      targetNode: succ.value,
      candidateNode: succ.value,
      promotedNode: succ.right ? succ.right.value : null,
      badge: "KEY OVERWRITTEN",
      cAction: `root->data = ${succ.value}; // Duplicate temporarily exists in right subtree`,
      paperAction: `Erase "${curr.value}" inside the target circle and write "${succ.value}" there instead. Now remove the duplicate original "${succ.value}" below!`,
      explanation: `Target value overwritten with ${succ.value}. Next, recursively delete the original ${succ.value} node from the right subtree.`,
    });

    const finalTree = deleteSuccessorPure(snapshot, targetVal);
    frames.push({
      title: `Step B: Unlink Original ${succ.value}${
        hasRightChildOfSucc ? ` & Promote ${succ.right.value}` : ""
      }`,
      tree: finalTree,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: succ.value,
      badge: "DONE · BST RESTORED",
      cAction: `root->right = deleteNode(root->right, ${succ.value});${
        hasRightChildOfSucc ? ` // Promotes ${succ.right.value}!` : ""
      }`,
      paperAction: hasRightChildOfSucc
        ? `Original ${succ.value} had 1 right child (${succ.right.value}), so ${succParent.value} adopts ${succ.right.value} directly! Check Inorder to confirm!`
        : `Original ${succ.value} was a leaf (0 children), so erase it cleanly! Check Inorder to confirm!`,
      explanation: `Deletion complete! Node ${targetVal} removed via Inorder Successor ${succ.value}. All BST inequalities hold.`,
    });
  } else {
    // PREDECESSOR STRATEGY (Combo 8)
    let predParent = curr;
    let pred = curr.left;
    const walkPath = [curr.value, pred.value];

    while (pred.right) {
      predParent = pred;
      pred = pred.right;
      walkPath.push(pred.value);
    }

    const isImmediate = predParent.value === curr.value;
    const hasLeftChildOfPred = Boolean(pred.left);

    frames.push({
      title: `Combo 8: Target ${curr.value} (2 Children) — Find Inorder Predecessor`,
      tree: snapshot,
      searchPath: path,
      targetNode: curr.value,
      candidateNode: null,
      promotedNode: null,
      badge: "COMBO 8 · PREDECESSOR STRATEGY",
      cAction: "BSTNode* pred = findMax(root->left); // 1 step left, all right",
      paperAction: `Node ${curr.value} has 2 branches. Mirror pencil rule: step 1 branch LEFT to ${curr.left.value}, then slide RIGHT as far as possible.`,
      explanation: `Using Inorder Predecessor: largest key strictly smaller than ${curr.value} inside its Left Subtree.`,
    });

    frames.push({
      title: `Inorder Predecessor Located: ${pred.value}`,
      tree: snapshot,
      searchPath: walkPath,
      targetNode: curr.value,
      candidateNode: pred.value,
      promotedNode: pred.left ? pred.left.value : null,
      badge: hasLeftChildOfPred ? "COMBO 8 · PRED HAS LEFT CHILD" : "COMBO 8 · PREDECESSOR",
      cAction: `pred = ${pred.value};${
        hasLeftChildOfPred ? ` // Note: pred->left is ${pred.left.value}` : ""
      }`,
      paperAction: isImmediate
        ? `${curr.left.value} has NO right child, so ${pred.value} itself is the predecessor!`
        : hasLeftChildOfPred
        ? `Stopped at ${pred.value} (no right child), BUT notice ${pred.value} still has left child ${pred.left.value}! ${predParent.value} must adopt ${pred.left.value}!`
        : `Stopped at leaf ${pred.value}. Circle ${pred.value} cleanly.`,
      explanation: `Walked left to ${curr.left.value}${
        isImmediate ? " — no right child exists." : ` and slid right until right == NULL -> landed on ${pred.value}.`
      }`,
    });

    const copiedTree = replaceValueOnly(snapshot, curr.value, pred.value);
    frames.push({
      title: `Step A: Copy ${pred.value} Over ${curr.value}`,
      tree: copiedTree,
      searchPath: [],
      targetNode: pred.value,
      candidateNode: pred.value,
      promotedNode: pred.left ? pred.left.value : null,
      badge: "KEY OVERWRITTEN",
      cAction: `root->data = ${pred.value};`,
      paperAction: `Cross out "${curr.value}" and write "${pred.value}". Now delete the original "${pred.value}" below!`,
      explanation: `Target updated to ${pred.value}. Now delete original ${pred.value} from the left subtree.`,
    });

    const finalTree = deletePredecessorPure(snapshot, targetVal);
    frames.push({
      title: `Step B: Unlink Original ${pred.value}${
        hasLeftChildOfPred ? ` & Promote ${pred.left.value}` : ""
      }`,
      tree: finalTree,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: pred.value,
      badge: "DONE · BST RESTORED",
      cAction: `root->left = deleteNode(root->left, ${pred.value});`,
      paperAction: hasLeftChildOfPred
        ? `Original ${pred.value} had left child ${pred.left.value}, so promote ${pred.left.value} up to ${predParent.value}. Verify Inorder!`
        : `Original ${pred.value} was a leaf — erase it! Run Inorder sanity check.`,
      explanation: `Deletion complete via Inorder Predecessor ${pred.value}. BST ordering 100% preserved.`,
    });
  }

  return frames;
}

// ============================================================================
// ALL 8 COMBINATION PRESETS FOR ONE-CLICK LEARNING
// ============================================================================
const COMBINATION_PRESETS = [
  {
    id: "combo1",
    code: "Combo 1",
    shortLabel: "Empty / Not Found",
    title: "Combo 1: Key Not Found (Search Hits NULL)",
    keys: [50, 30, 70, 20, 40, 60, 80],
    target: 99,
    strategy: "successor",
    badgeColor: "text-slate-300 bg-slate-800 border-slate-700",
    summary: "Deleting 99 traces 50 -> 70 -> 80 -> NULL. Nothing exists to free.",
  },
  {
    id: "combo2",
    code: "Combo 2",
    shortLabel: "Only Root Node",
    title: "Combo 2: Deleting the Singleton Root (N = 1)",
    keys: [50],
    target: 50,
    strategy: "successor",
    badgeColor: "text-rose-300 bg-rose-950/60 border-rose-500/40",
    summary: "Tree has only root 50. Freeing it sets root = NULL (Empty Tree).",
  },
  {
    id: "combo3",
    code: "Combo 3",
    shortLabel: "Leaf Node (0 Children)",
    title: "Combo 3: Leaf Node (Degree 0 — Left or Right Leaf)",
    keys: [50, 30, 70, 20, 40, 60, 80],
    target: 20,
    strategy: "successor",
    badgeColor: "text-emerald-300 bg-emerald-950/60 border-emerald-500/40",
    summary: "Leaf 20 has 0 children. Simply set 30->left = NULL and free(20).",
  },
  {
    id: "combo4",
    code: "Combo 4",
    shortLabel: "Only Left Child",
    title: "Combo 4: Internal/Root Node with ONLY Left Child (1 Child)",
    keys: [50, 30, 70, 20, 60],
    target: 30,
    strategy: "successor",
    badgeColor: "text-amber-300 bg-amber-950/60 border-amber-500/40",
    summary: "30 has ONLY left child 20. Parent 50 bypasses 30 and adopts 20 directly!",
  },
  {
    id: "combo5",
    code: "Combo 5",
    shortLabel: "Only Right Child",
    title: "Combo 5: Internal/Root Node with ONLY Right Child (1 Child)",
    keys: [50, 30, 70, 40, 85],
    target: 70,
    strategy: "successor",
    badgeColor: "text-amber-300 bg-amber-950/60 border-amber-500/40",
    summary: "70 has ONLY right child 85. Parent 50 bypasses 70 and adopts 85 directly!",
  },
  {
    id: "combo6",
    code: "Combo 6",
    shortLabel: "2 Children (Direct Right Succ)",
    title: "Combo 6: 2 Children Where Immediate Right Child IS Successor",
    keys: [50, 30, 70, 20, 40, 80, 90],
    target: 50,
    strategy: "successor",
    badgeColor: "text-cyan-300 bg-cyan-950/60 border-cyan-500/40",
    summary: "Deleting 50: right child 70 has NO left child, so 70 itself becomes root & 80 shifts up!",
  },
  {
    id: "combo7",
    code: "Combo 7 (Trap!)",
    shortLabel: "Deep Succ w/ Right Child",
    title: "Combo 7 (Classic Exam Trap): Deep Successor That Has a Right Child!",
    keys: [50, 30, 70, 20, 40, 60, 80, 55, 58],
    target: 50,
    strategy: "successor",
    badgeColor: "text-fuchsia-300 bg-fuchsia-950/60 border-fuchsia-500/40",
    summary: "Successor 55 has NO left child, BUT has right child 58! 60->left MUST adopt 58!",
  },
  {
    id: "combo8",
    code: "Combo 8",
    shortLabel: "Predecessor w/ Left Child",
    title: "Combo 8: 2 Children Using Inorder Predecessor (Mirror Strategy)",
    keys: [50, 30, 70, 20, 40, 35, 32, 60, 80],
    target: 50,
    strategy: "predecessor",
    badgeColor: "text-purple-300 bg-purple-950/60 border-purple-500/40",
    summary: "1 step left (30), all right (40). Predecessor 40 has left child 35 -> 30->right adopts 35!",
  },
];

// ============================================================================
// REUSABLE COMPACT BEFORE/AFTER SVG DIAGRAM FOR COMBINATION CARDS & PAPER GUIDE
// ============================================================================
function MiniTreeSVG({ nodes = [], edges = [], label = "", accent = "sky" }) {
  const accentRing =
    accent === "emerald"
      ? "border-emerald-500/30"
      : accent === "rose"
      ? "border-rose-500/30"
      : accent === "amber"
      ? "border-amber-500/30"
      : "border-slate-800";

  return (
    <div className={`bg-slate-950/90 border ${accentRing} rounded-xl p-3 flex flex-col items-center`}>
      {label && (
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          {label}
        </span>
      )}
      <svg viewBox="0 0 240 150" className="w-full max-w-[230px] h-auto">
        {edges.map((e, idx) => (
          <line
            key={idx}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke={
              e.style === "cut"
                ? "#f43f5e"
                : e.style === "new"
                ? "#10b981"
                : "#334155"
            }
            strokeWidth={e.style === "new" || e.style === "cut" ? "2.4" : "1.8"}
            strokeDasharray={e.style === "cut" ? "4 3" : undefined}
          />
        ))}
        {nodes.length === 0 ? (
          <text
            x="120"
            y="78"
            textAnchor="middle"
            fill="#64748b"
            className="text-xs font-mono"
          >
            NULL (Empty)
          </text>
        ) : (
          nodes.map((n, idx) => {
            let fill = "#0f172a";
            let stroke = "#38bdf8";
            let textFill = "#f8fafc";
            if (n.role === "delete") {
              fill = "#881337";
              stroke = "#fb7185";
            } else if (n.role === "succ") {
              fill = "#164e63";
              stroke = "#22d3ee";
            } else if (n.role === "promote") {
              fill = "#064e3b";
              stroke = "#34d399";
            } else if (n.role === "parent") {
              fill = "#451a03";
              stroke = "#fbbf24";
            }
            return (
              <g key={idx}>
                <circle cx={n.x} cy={n.y} r="15" fill={fill} stroke={stroke} strokeWidth="2.2" />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={textFill}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {n.v}
                </text>
                {n.role === "delete" && (
                  <text
                    x={n.x + 17}
                    y={n.y - 10}
                    fill="#fb7185"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    ✕
                  </text>
                )}
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// STUDENT GLOSSARY (8 KEY CONCEPTS FOR BST DELETION)
// ============================================================================
const GLOSSARY = [
  {
    id: "invariant",
    term: "BST Ordering Invariant",
    badge: "Golden Rule",
    simple: "For every node N, Left Subtree < N < Right Subtree.",
    pencilRule: "Reading Left-Root-Right (Inorder) must always stay sorted from smallest to largest.",
    cCode: "assert(max(root->left) < root->data && root->data < min(root->right));",
  },
  {
    id: "leaf",
    term: "Leaf Deletion (0 Children)",
    badge: "Case 1",
    simple: "A terminal node with both left == NULL and right == NULL.",
    pencilRule: "Put an X on the leaf and erase it along with its incoming arrow.",
    cCode: "if (!root->left && !root->right) { free(root); return NULL; }",
  },
  {
    id: "bypass",
    term: "Single-Child Bypass (Degree 1)",
    badge: "Case 2",
    simple: "Target has only ONE child (left or right). Grandparent adopts the grandchild directly.",
    pencilRule: "Erase the node and pull its single child branch straight up to its parent.",
    cCode: "BSTNode* temp = root->left ? root->left : root->right; free(root); return temp;",
  },
  {
    id: "successor",
    term: "Inorder Successor",
    badge: "1 Right -> All Left",
    simple: "The smallest key strictly larger than the deleted node (next key in sorted order).",
    pencilRule: "Stand on target -> go 1 step RIGHT -> slide ALL THE WAY LEFT until you hit a wall.",
    cCode: "BSTNode* succ = root->right; while (succ->left) succ = succ->left;",
  },
  {
    id: "predecessor",
    term: "Inorder Predecessor",
    badge: "1 Left -> All Right",
    simple: "The largest key strictly smaller than the deleted node (previous key in sorted order).",
    pencilRule: "Stand on target -> go 1 step LEFT -> slide ALL THE WAY RIGHT until you hit a wall.",
    cCode: "BSTNode* pred = root->left; while (pred->right) pred = pred->right;",
  },
  {
    id: "trap",
    term: "Deep Successor Right-Child Trap",
    badge: "Combo 7 Exam Trap",
    simple: "The Inorder Successor can NEVER have a left child, but it CAN still have a right child!",
    pencilRule: "When erasing the original Successor, check if it has a right child — promote it to Successor's parent!",
    cCode: "succParent->left = succ->right; // NOT NULL!",
  },
  {
    id: "root_edge",
    term: "Root Reassignment Edge Cases",
    badge: "Combos 2, 4, 5",
    simple: "Deleting the Root does NOT always use Case 3! A 0-child root -> NULL; 1-child root -> promote that child.",
    pencilRule: "Count the Root's branches just like any normal node before deciding!",
    cCode: "root = deleteNode(root, rootKey); // Must reassign root!",
  },
  {
    id: "sanity",
    term: "10-Second Inorder Sanity Check",
    badge: "Exam Superpower",
    simple: "Writing the sorted Inorder sequence before and after drawing guarantees zero pointer errors.",
    pencilRule: "Original sorted list minus deleted number MUST equal your new tree's Inorder traversal.",
    cCode: "// Before: [20, 30, 50, 55, 58] -> Del 50 -> After: [20, 30, 55, 58]",
  },
];

// ============================================================================
// PEN-AND-PAPER WORKED EXAMPLES & PRACTICE CARDS DATA
// ============================================================================
const PAPER_PRACTICE_PROBLEMS = [
  {
    id: "p1",
    level: "Warmup (Leaf + 1-Child)",
    question:
      "Given BST keys inserted in order [40, 20, 60, 10, 30, 50, 70, 65], delete 10 and then delete 70 on paper.",
    beforeInorder: "10, 20, 30, 40, 50, 60, 65, 70",
    afterInorder: "20, 30, 40, 50, 60, 65",
    steps: [
      "Step 1 (Delete 10): Search 40 -> 20 -> 10. Node 10 has 0 children (Combo 3 Leaf). Erase 10 cleanly; 20->left becomes NULL.",
      "Step 2 (Delete 70): Search 40 -> 60 -> 70. Node 70 has 1 left child 65 and right == NULL (Combo 4). Erase 70 and let 60->right adopt 65!",
      "Inorder Sanity Check: [20, 30, 40, 50, 60, 65] — strictly sorted! Matches 100%.",
    ],
    beforeSVG: {
      nodes: [
        { v: 40, x: 120, y: 24 },
        { v: 20, x: 65, y: 65 },
        { v: 60, x: 175, y: 65, role: "parent" },
        { v: 10, x: 35, y: 112, role: "delete" },
        { v: 30, x: 95, y: 112 },
        { v: 50, x: 145, y: 112 },
        { v: 70, x: 205, y: 112, role: "delete" },
        { v: 65, x: 185, y: 138, role: "promote" },
      ],
      edges: [
        { x1: 120, y1: 24, x2: 65, y2: 65 },
        { x1: 120, y1: 24, x2: 175, y2: 65 },
        { x1: 65, y1: 65, x2: 35, y2: 112, style: "cut" },
        { x1: 65, y1: 65, x2: 95, y2: 112 },
        { x1: 175, y1: 65, x2: 145, y2: 112 },
        { x1: 175, y1: 65, x2: 205, y2: 112, style: "cut" },
        { x1: 205, y1: 112, x2: 185, y2: 138 },
      ],
    },
    afterSVG: {
      nodes: [
        { v: 40, x: 120, y: 24 },
        { v: 20, x: 65, y: 65 },
        { v: 60, x: 175, y: 65 },
        { v: 30, x: 95, y: 112 },
        { v: 50, x: 145, y: 112 },
        { v: 65, x: 205, y: 112, role: "promote" },
      ],
      edges: [
        { x1: 120, y1: 24, x2: 65, y2: 65 },
        { x1: 120, y1: 24, x2: 175, y2: 65 },
        { x1: 65, y1: 65, x2: 95, y2: 112 },
        { x1: 175, y1: 65, x2: 145, y2: 112 },
        { x1: 175, y1: 65, x2: 205, y2: 112, style: "new" },
      ],
    },
  },
  {
    id: "p2",
    level: "Exam Trap (Combo 7)",
    question:
      "Delete Root 50 using Inorder Successor from BST [50, 30, 70, 20, 60, 80, 55, 58]. Watch node 58 carefully!",
    beforeInorder: "20, 30, 50, 55, 58, 60, 70, 80",
    afterInorder: "20, 30, 55, 58, 60, 70, 80",
    steps: [
      "Step 1: Root 50 has 2 branches (30 and 70).",
      "Step 2 (1 Right, All Left): Step right to 70 -> slide left to 60 -> slide left to 55. Stop (55->left is NULL).",
      "Step 3: Write 55 in place of Root 50.",
      "Step 4 (Trap Fix!): Original 55 is NOT a leaf — it has right child 58! Erase 55 and let 60->left adopt 58!",
    ],
    beforeSVG: {
      nodes: [
        { v: 50, x: 115, y: 20, role: "delete" },
        { v: 30, x: 55, y: 55 },
        { v: 70, x: 175, y: 55 },
        { v: 20, x: 30, y: 95 },
        { v: 60, x: 145, y: 95, role: "parent" },
        { v: 80, x: 210, y: 95 },
        { v: 55, x: 120, y: 125, role: "succ" },
        { v: 58, x: 145, y: 142, role: "promote" },
      ],
      edges: [
        { x1: 115, y1: 20, x2: 55, y2: 55 },
        { x1: 115, y1: 20, x2: 175, y2: 55 },
        { x1: 55, y1: 55, x2: 30, y2: 95 },
        { x1: 175, y1: 55, x2: 145, y2: 95 },
        { x1: 175, y1: 55, x2: 210, y2: 95 },
        { x1: 145, y1: 95, x2: 120, y2: 125, style: "cut" },
        { x1: 120, y1: 125, x2: 145, y2: 142 },
      ],
    },
    afterSVG: {
      nodes: [
        { v: 55, x: 115, y: 22, role: "succ" },
        { v: 30, x: 55, y: 58 },
        { v: 70, x: 175, y: 58 },
        { v: 20, x: 30, y: 100 },
        { v: 60, x: 145, y: 100 },
        { v: 80, x: 210, y: 100 },
        { v: 58, x: 122, y: 135, role: "promote" },
      ],
      edges: [
        { x1: 115, y1: 22, x2: 55, y2: 58 },
        { x1: 115, y1: 22, x2: 175, y2: 58 },
        { x1: 55, y1: 58, x2: 30, y2: 100 },
        { x1: 175, y1: 58, x2: 145, y2: 100 },
        { x1: 175, y1: 58, x2: 210, y2: 100 },
        { x1: 145, y1: 100, x2: 122, y2: 135, style: "new" },
      ],
    },
  },
  {
    id: "p3",
    level: "Combo 6 (Immediate Right)",
    question:
      "Delete 30 from BST [50, 30, 70, 20, 40, 45]. Notice 30's right child (40) has NO left child!",
    beforeInorder: "20, 30, 40, 45, 50, 70",
    afterInorder: "20, 40, 45, 50, 70",
    steps: [
      "Step 1: Target 30 has 2 branches (20 and 40).",
      "Step 2 (1 Right, All Left): Step right to 40. Can you go left? NO (40->left is NULL)! So 40 itself is the Successor!",
      "Step 3: Copy 40 into target 30's spot.",
      "Step 4: Original 40 had 1 right child (45). Promote 45 directly up to become the new right child of 40!",
    ],
    beforeSVG: {
      nodes: [
        { v: 50, x: 140, y: 22 },
        { v: 30, x: 80, y: 60, role: "delete" },
        { v: 70, x: 195, y: 60 },
        { v: 20, x: 42, y: 102 },
        { v: 40, x: 115, y: 102, role: "succ" },
        { v: 45, x: 142, y: 138, role: "promote" },
      ],
      edges: [
        { x1: 140, y1: 22, x2: 80, y2: 60 },
        { x1: 140, y1: 22, x2: 195, y2: 60 },
        { x1: 80, y1: 60, x2: 42, y2: 102 },
        { x1: 80, y1: 60, x2: 115, y2: 102, style: "cut" },
        { x1: 115, y1: 102, x2: 142, y2: 138 },
      ],
    },
    afterSVG: {
      nodes: [
        { v: 50, x: 140, y: 22 },
        { v: 40, x: 80, y: 60, role: "succ" },
        { v: 70, x: 195, y: 60 },
        { v: 20, x: 42, y: 105 },
        { v: 45, x: 115, y: 105, role: "promote" },
      ],
      edges: [
        { x1: 140, y1: 22, x2: 80, y2: 60 },
        { x1: 140, y1: 22, x2: 195, y2: 60 },
        { x1: 80, y1: 60, x2: 42, y2: 105 },
        { x1: 80, y1: 60, x2: 115, y2: 105, style: "new" },
      ],
    },
  },
  {
    id: "p4",
    level: "Combo 8 (Predecessor)",
    question:
      "Delete 50 using INORDER PREDECESSOR from BST [50, 30, 70, 20, 40, 35, 80].",
    beforeInorder: "20, 30, 35, 40, 50, 70, 80",
    afterInorder: "20, 30, 35, 40, 70, 80",
    steps: [
      "Step 1: Root 50 has 2 branches (30 and 70).",
      "Step 2 (1 Left, All Right): Step left to 30, then slide right to 40 (no right child -> stop!). Predecessor = 40.",
      "Step 3: Write 40 in place of Root 50.",
      "Step 4: Original 40 had 1 left child (35). Promote 35 up to become 30->right!",
    ],
    beforeSVG: {
      nodes: [
        { v: 50, x: 120, y: 20, role: "delete" },
        { v: 30, x: 65, y: 58, role: "parent" },
        { v: 70, x: 175, y: 58 },
        { v: 20, x: 32, y: 98 },
        { v: 40, x: 96, y: 98, role: "succ" },
        { v: 80, x: 205, y: 98 },
        { v: 35, x: 75, y: 135, role: "promote" },
      ],
      edges: [
        { x1: 120, y1: 20, x2: 65, y2: 58 },
        { x1: 120, y1: 20, x2: 175, y2: 58 },
        { x1: 65, y1: 58, x2: 32, y2: 98 },
        { x1: 65, y1: 58, x2: 96, y2: 98, style: "cut" },
        { x1: 175, y1: 58, x2: 205, y2: 98 },
        { x1: 96, y1: 98, x2: 75, y2: 135 },
      ],
    },
    afterSVG: {
      nodes: [
        { v: 40, x: 120, y: 22, role: "succ" },
        { v: 30, x: 65, y: 60 },
        { v: 70, x: 175, y: 60 },
        { v: 20, x: 32, y: 105 },
        { v: 35, x: 96, y: 105, role: "promote" },
        { v: 80, x: 205, y: 105 },
      ],
      edges: [
        { x1: 120, y1: 22, x2: 65, y2: 60 },
        { x1: 120, y1: 22, x2: 175, y2: 60 },
        { x1: 65, y1: 60, x2: 32, y2: 105 },
        { x1: 65, y1: 60, x2: 96, y2: 105, style: "new" },
        { x1: 175, y1: 60, x2: 205, y2: 105 },
      ],
    },
  },
];

// ============================================================================
// MAIN TOPIC 2 COMPONENT
// ============================================================================
export default function Topic5() {
  // Glossary State
  const [glossarySearch, setGlossarySearch] = useState("");
  const [activeGlossaryId, setActiveGlossaryId] = useState("invariant");

  // Visualizer State
  const [treeRoot, setTreeRoot] = useState(() =>
    buildBST([50, 30, 70, 20, 40, 60, 80, 55, 58])
  );
  const [deleteTargetInput, setDeleteTargetInput] = useState("50");
  const [insertInput, setInsertInput] = useState("");
  const [strategy, setStrategy] = useState("successor");
  const [activePresetId, setActivePresetId] = useState("combo7");
  const [frames, setFrames] = useState([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beforeSnapshotInorder, setBeforeSnapshotInorder] = useState(null);

  // Pen & Paper Tab + Practice Reveal Toggles
  const [activePaperWalkthrough, setActivePaperWalkthrough] = useState("seq");
  const [revealedSolutions, setRevealedSolutions] = useState({});

  // Autoplay engine
  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;
    if (frameIdx < frames.length - 1) {
      const t = setTimeout(() => setFrameIdx((i) => i + 1), 1250);
      return () => clearTimeout(t);
    } else {
      const last = frames[frames.length - 1];
      if (last && last.tree !== undefined) {
        setTreeRoot(last.tree);
      }
      setIsPlaying(false);
    }
  }, [isPlaying, frameIdx, frames]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.simple.toLowerCase().includes(q) ||
        g.pencilRule.toLowerCase().includes(q) ||
        g.badge.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const currentFrame = useMemo(() => {
    if (frames.length > 0 && frames[frameIdx]) return frames[frameIdx];
    return {
      title: "Interactive BST Ready",
      tree: treeRoot,
      searchPath: [],
      targetNode: null,
      candidateNode: null,
      promotedNode: null,
      badge: "READY",
      cAction: "// Click any node on the tree or pick a Preset above!",
      paperAction: "Choose one of the 8 Combinations or enter any number to trace the deletion step-by-step.",
      explanation:
        "All 8 deletion combinations are available above. Click 'Animate Deletion' to watch pointers rewire and check the Inorder sequence.",
    };
  }, [frames, frameIdx, treeRoot]);

  const activeLayout = useMemo(() => {
    return layoutTree(currentFrame.tree, 0, 40, 720, 66);
  }, [currentFrame.tree]);

  const baseInorder = useMemo(() => {
    if (frames.length > 0 && beforeSnapshotInorder) return beforeSnapshotInorder;
    return getInorder(treeRoot);
  }, [frames.length, beforeSnapshotInorder, treeRoot]);
  const liveInorder = useMemo(() => getInorder(currentFrame.tree), [currentFrame.tree]);

  const handleLoadPreset = useCallback((preset) => {
    const freshTree = buildBST(preset.keys);
    setTreeRoot(freshTree);
    setBeforeSnapshotInorder(getInorder(freshTree));
    setDeleteTargetInput(String(preset.target));
    setStrategy(preset.strategy);
    setActivePresetId(preset.id);
    const seq = buildDeletionFrames(freshTree, preset.target, preset.strategy);
    setFrames(seq);
    setFrameIdx(0);
    setIsPlaying(true);
  }, []);

  const handleAnimateDelete = useCallback(
    (customVal = null) => {
      const val = customVal !== null ? customVal : parseInt(deleteTargetInput, 10);
      if (isNaN(val)) return;
      if (customVal !== null) setDeleteTargetInput(String(customVal));
      setBeforeSnapshotInorder(getInorder(treeRoot));
      const seq = buildDeletionFrames(treeRoot, val, strategy);
      setFrames(seq);
      setFrameIdx(0);
      setIsPlaying(true);
    },
    [deleteTargetInput, treeRoot, strategy]
  );

  const handleInsertKey = useCallback(() => {
    const val = parseInt(insertInput, 10);
    if (isNaN(val)) return;
    const updated = insertBST(treeRoot, val);
    setTreeRoot(updated);
    setBeforeSnapshotInorder(null);
    setFrames([]);
    setFrameIdx(0);
    setIsPlaying(false);
    setInsertInput("");
  }, [insertInput, treeRoot]);

  const handleResetDefault = useCallback(() => {
    const fresh = buildBST([50, 30, 70, 20, 40, 60, 80, 55, 58]);
    setTreeRoot(fresh);
    setBeforeSnapshotInorder(null);
    setDeleteTargetInput("50");
    setStrategy("successor");
    setActivePresetId("combo7");
    setFrames([]);
    setFrameIdx(0);
    setIsPlaying(false);
  }, []);

  const toggleRevealSolution = (id) => {
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      {/* ================================================================== */}
      {/* 1. HERO SECTION                                                    */}
      {/* ================================================================== */}
      <header className="max-w-6xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 border border-cyan-500/30 p-7 sm:p-10 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
              MODULE 2 · TREES, BST &amp; AVL · TOPIC 5
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
              ALL 8 COMBINATIONS + PEN &amp; PAPER GUIDE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            BST Node Deletion{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Complete Masterclass
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Deleting a node from a Binary Search Tree is the single most tested tree operation in university exams and technical interviews. Master <strong>every single structural combination</strong>, watch how C pointers rewire step-by-step, and learn the foolproof <strong>4-Step Pen &amp; Paper Method</strong> that gets full marks every time.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] font-mono text-slate-400">Combinations Covered</div>
              <div className="text-xl font-bold text-cyan-400 font-mono">All 8 Cases</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] font-mono text-slate-400">Time Complexity</div>
              <div className="text-xl font-bold text-emerald-400 font-mono">O(h) / O(log N)</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] font-mono text-slate-400">Exam Method</div>
              <div className="text-xl font-bold text-amber-400 font-mono">4-Step Pencil</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] font-mono text-slate-400">Proof Check</div>
              <div className="text-xl font-bold text-purple-400 font-mono">Inorder Sort</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Link to="/dsa/topic/002_001_trees-bst-avl/2" className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold">
              Topic 2: BST General
            </Link>
            <Link to="/dsa/topic/002_001_trees-bst-avl/3" className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold">
              Topic 3: BST Insertion
            </Link>
            <Link to="/dsa/topic/002_001_trees-bst-avl/4" className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold">
              Topic 4: BST Searching
            </Link>
            <span className="px-3 py-1.5 rounded-xl bg-cyan-600 text-white text-xs font-bold">
              Topic 5: BST Deletion (Current)
            </span>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 2. INTERACTIVE 8-TERM GLOSSARY                                     */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> Essential Terms Before You Draw
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Search terms (e.g. successor, trap)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredGlossary.map((item) => {
            const selected = activeGlossaryId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveGlossaryId(item.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  selected
                    ? "bg-cyan-950/40 border-cyan-400/60 shadow-lg shadow-cyan-950/40"
                    : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-300">
                    {item.badge}
                  </span>
                </div>
                <div className="font-bold text-sm text-white mb-1">{item.term}</div>
                <p className="text-xs text-slate-400 line-clamp-2">{item.simple}</p>
              </button>
            );
          })}
        </div>

        {(() => {
          const item = GLOSSARY.find((g) => g.id === activeGlossaryId) || GLOSSARY[0];
          return (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-cyan-400 uppercase tracking-wider text-[11px]">
                  Plain Meaning
                </div>
                <p className="text-slate-200 leading-relaxed">{item.simple}</p>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                  Pen &amp; Paper Rule
                </div>
                <p className="text-slate-200 leading-relaxed">{item.pencilRule}</p>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-emerald-400 uppercase tracking-wider text-[11px]">
                  C Pointer Blueprint
                </div>
                <pre className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg font-mono text-emerald-300 overflow-x-auto">
                  {item.cCode}
                </pre>
              </div>
            </div>
          );
        })()}
      </section>

      {/* ================================================================== */}
      {/* 3. INTERACTIVE ALL-COMBINATIONS BST DELETION VISUALIZER            */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto space-y-5 bg-slate-900/70 border border-cyan-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Scissors className="w-6 h-6 text-rose-400" />
              Interactive BST Deletion Visualizer (Test Every Combination!)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Click any of the <strong>8 Combination Presets</strong> below, or click directly on any node inside the tree to watch how deletion executes step-by-step.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetDefault}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Full Tree
          </button>
        </div>

        {/* Preset Selector Bar for All 8 Combinations */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
            One-Click All 8 Possible Combinations:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {COMBINATION_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleLoadPreset(p)}
                className={`text-left p-2.5 rounded-xl border transition-all text-xs ${
                  activePresetId === p.id
                    ? "bg-cyan-950/60 border-cyan-400 text-white shadow-md"
                    : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${p.badgeColor}`}>
                    {p.code}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">del({p.target})</span>
                </div>
                <div className="font-semibold truncate">{p.shortLabel}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Controls & Strategy Toggle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
          {/* Insert custom key */}
          <div className="lg:col-span-4 flex items-center gap-2">
            <input
              type="number"
              value={insertInput}
              onChange={(e) => setInsertInput(e.target.value)}
              placeholder="Insert key (e.g. 52)"
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={handleInsertKey}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Insert
            </button>
          </div>

          {/* Delete key */}
          <div className="lg:col-span-4 flex items-center gap-2">
            <input
              type="number"
              value={deleteTargetInput}
              onChange={(e) => setDeleteTargetInput(e.target.value)}
              placeholder="Delete key"
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-rose-500"
            />
            <button
              type="button"
              onClick={() => handleAnimateDelete(null)}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Animate Delete
            </button>
          </div>

          {/* Strategy toggle */}
          <div className="lg:col-span-4 flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setStrategy("successor")}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-mono font-bold transition ${
                strategy === "successor"
                  ? "bg-cyan-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Inorder Successor
            </button>
            <button
              type="button"
              onClick={() => setStrategy("predecessor")}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-mono font-bold transition ${
                strategy === "predecessor"
                  ? "bg-purple-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Inorder Predecessor
            </button>
          </div>
        </div>

        {/* SVG Canvas + Step Explainer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Canvas */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold">
                {currentFrame.badge}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Search Path
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Target (X)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Succ / Pred
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Promoted
                </span>
              </div>
            </div>

            <svg viewBox="0 0 760 350" className="w-full h-auto bg-slate-950 rounded-xl">
              {activeLayout.edges.map((e, i) => {
                const onPath =
                  currentFrame.searchPath.includes(e.fromVal) &&
                  currentFrame.searchPath.includes(e.toVal);
                return (
                  <line
                    key={`${e.fromVal}-${e.toVal}-${i}`}
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={onPath ? "#f59e0b" : "#334155"}
                    strokeWidth={onPath ? "3" : "2"}
                  />
                );
              })}

              {activeLayout.nodes.length === 0 ? (
                <text
                  x="380"
                  y="175"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="16"
                  fontFamily="monospace"
                >
                  root == NULL (Empty BST)
                </text>
              ) : (
                activeLayout.nodes.map((n) => {
                  const isTarget = currentFrame.targetNode === n.value;
                  const isCand = currentFrame.candidateNode === n.value;
                  const isPromoted = currentFrame.promotedNode === n.value;
                  const isPath = currentFrame.searchPath.includes(n.value);

                  let fill = "#0f172a";
                  let stroke = "#38bdf8";
                  let tag = "";

                  if (isTarget) {
                    fill = "#881337";
                    stroke = "#fb7185";
                    tag = "TARGET";
                  } else if (isCand) {
                    fill = "#164e63";
                    stroke = "#22d3ee";
                    tag = strategy === "successor" ? "SUCC" : "PRED";
                  } else if (isPromoted) {
                    fill = "#064e3b";
                    stroke = "#34d399";
                    tag = "PROMOTED";
                  } else if (isPath) {
                    fill = "#451a03";
                    stroke = "#fbbf24";
                  }

                  return (
                    <g
                      key={n.id}
                      onClick={() => handleAnimateDelete(n.value)}
                      className="cursor-pointer group"
                    >
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="22"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isTarget || isCand || isPromoted ? "3.2" : "2.2"}
                      />
                      <text
                        x={n.x}
                        y={n.y + 5}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="14"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {n.value}
                      </text>
                      {tag && (
                        <text
                          x={n.x}
                          y={n.y - 27}
                          textAnchor="middle"
                          fill={stroke}
                          fontSize="10"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          {tag}
                        </text>
                      )}
                    </g>
                  );
                })
              )}
            </svg>

            {/* Playback Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={frames.length === 0 || frameIdx === 0}
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIdx((i) => Math.max(0, i - 1));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  disabled={frames.length === 0}
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold disabled:opacity-40 flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  disabled={frames.length === 0 || frameIdx >= frames.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    const next = Math.min(frames.length - 1, frameIdx + 1);
                    setFrameIdx(next);
                    if (next === frames.length - 1 && frames[next]?.tree !== undefined) {
                      setTreeRoot(frames[next].tree);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono disabled:opacity-40 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs font-mono text-slate-400">
                {frames.length > 0 ? `Step ${frameIdx + 1} / ${frames.length}` : "Click any node to delete"}
              </div>
            </div>
          </div>

          {/* Right Panel: Live Step Explanation + Paper Action + Inorder Check */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h3 className="text-base font-bold text-cyan-300">{currentFrame.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{currentFrame.explanation}</p>

              <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 space-y-1">
                <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5" /> What You Do With Pen &amp; Paper:
                </div>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  {currentFrame.paperAction}
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
                <div className="text-[11px] font-bold text-emerald-400 font-mono">
                  Exact C Pointer Operation:
                </div>
                <pre className="text-[11px] font-mono text-emerald-300 whitespace-pre-wrap">
                  {currentFrame.cAction}
                </pre>
              </div>
            </div>

            {/* Live Inorder Verification */}
            <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Live Inorder Check (Sorted Proof)
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Before:{" "}
                <span className="text-slate-200">
                  [{baseInorder.length > 0 ? baseInorder.join(", ") : "Empty"}]
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Current Frame:{" "}
                <span className="text-emerald-400 font-bold">
                  [{liveInorder.length > 0 ? liveInorder.join(", ") : "Empty"}]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. ALL 8 POSSIBLE COMBINATIONS — COMPLETE VISUAL CATALOG           */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-300 flex items-center gap-2">
            <GitBranch className="w-7 h-7" /> Every Possible Combination of BST Deletion (All 8 Cases)
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Every BST deletion you will ever see in a C lab, university exam, or interview falls into one of these 8 exact structural patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* COMBO 1 */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-200">1. Key Not Found / Empty Tree</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                root == NULL
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Tracing left/right hits <code className="text-cyan-400 font-mono">NULL</code> without matching the key (or the BST is initially empty). <strong>Zero nodes are freed</strong> and the tree structure stays unchanged.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Search del(99) -> Hits NULL"
                nodes={[
                  { v: 50, x: 120, y: 28, role: "parent" },
                  { v: 30, x: 65, y: 78 },
                  { v: 70, x: 175, y: 78, role: "parent" },
                  { v: "NULL", x: 205, y: 125, role: "delete" },
                ]}
                edges={[
                  { x1: 120, y1: 28, x2: 65, y2: 78 },
                  { x1: 120, y1: 28, x2: 175, y2: 78 },
                  { x1: 175, y1: 78, x2: 205, y2: 125, style: "cut" },
                ]}
              />
              <MiniTreeSVG
                label="Result: Unchanged"
                accent="emerald"
                nodes={[
                  { v: 50, x: 120, y: 34 },
                  { v: 30, x: 65, y: 92 },
                  { v: 70, x: 175, y: 92 },
                ]}
                edges={[
                  { x1: 120, y1: 34, x2: 65, y2: 92 },
                  { x1: 120, y1: 34, x2: 175, y2: 92 },
                ]}
              />
            </div>
          </div>

          {/* COMBO 2 */}
          <div className="bg-slate-900/80 border border-rose-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-rose-300">2. Deleting Singleton Root (N = 1)</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                Root becomes NULL
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The tree contains only 1 node (the Root itself, with 0 children). Freeing it sets <code className="text-rose-300 font-mono">root = NULL</code>. Caller <strong>must</strong> store the returned <code className="font-mono">NULL</code>!
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(50)"
                accent="rose"
                nodes={[{ v: 50, x: 120, y: 72, role: "delete" }]}
                edges={[]}
              />
              <MiniTreeSVG label="After: Empty Tree" accent="emerald" nodes={[]} edges={[]} />
            </div>
          </div>

          {/* COMBO 3 */}
          <div className="bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-emerald-300">3. Leaf Node (0 Children)</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                Left or Right Leaf
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Both <code className="font-mono text-emerald-300">left</code> and <code className="font-mono text-emerald-300">right</code> are <code className="font-mono">NULL</code>. Free the node and reset the parent's left (or right) pointer to <code className="font-mono">NULL</code>.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(20)"
                nodes={[
                  { v: 50, x: 120, y: 24 },
                  { v: 30, x: 65, y: 70, role: "parent" },
                  { v: 70, x: 175, y: 70 },
                  { v: 20, x: 35, y: 120, role: "delete" },
                  { v: 40, x: 95, y: 120 },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 70 },
                  { x1: 120, y1: 24, x2: 175, y2: 70 },
                  { x1: 65, y1: 70, x2: 35, y2: 120, style: "cut" },
                  { x1: 65, y1: 70, x2: 95, y2: 120 },
                ]}
              />
              <MiniTreeSVG
                label="After: 30->left = NULL"
                accent="emerald"
                nodes={[
                  { v: 50, x: 120, y: 24 },
                  { v: 30, x: 65, y: 70 },
                  { v: 70, x: 175, y: 70 },
                  { v: 40, x: 95, y: 120 },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 70 },
                  { x1: 120, y1: 24, x2: 175, y2: 70 },
                  { x1: 65, y1: 70, x2: 95, y2: 120 },
                ]}
              />
            </div>
          </div>

          {/* COMBO 4 */}
          <div className="bg-slate-900/80 border border-amber-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-amber-300">4. Node with ONLY Left Child (1 Child)</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                Includes Root!
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Target has <code className="font-mono text-amber-300">right == NULL</code> and non-null <code className="font-mono text-amber-300">left</code>. Parent adopts <code className="font-mono">target-&gt;left</code> directly. (Works even when Root has only 1 child!)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(30)"
                nodes={[
                  { v: 50, x: 120, y: 24, role: "parent" },
                  { v: 30, x: 65, y: 72, role: "delete" },
                  { v: 70, x: 175, y: 72 },
                  { v: 20, x: 35, y: 122, role: "promote" },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 72, style: "cut" },
                  { x1: 120, y1: 24, x2: 175, y2: 72 },
                  { x1: 65, y1: 72, x2: 35, y2: 122 },
                ]}
              />
              <MiniTreeSVG
                label="After: 50 Adopts 20"
                accent="emerald"
                nodes={[
                  { v: 50, x: 120, y: 24 },
                  { v: 20, x: 65, y: 78, role: "promote" },
                  { v: 70, x: 175, y: 78 },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 78, style: "new" },
                  { x1: 120, y1: 24, x2: 175, y2: 78 },
                ]}
              />
            </div>
          </div>

          {/* COMBO 5 */}
          <div className="bg-slate-900/80 border border-amber-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-amber-300">5. Node with ONLY Right Child (1 Child)</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                Includes Root!
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Target has <code className="font-mono text-amber-300">left == NULL</code> and non-null <code className="font-mono text-amber-300">right</code>. Parent bypasses target and adopts <code className="font-mono">target-&gt;right</code>.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(70)"
                nodes={[
                  { v: 50, x: 120, y: 24, role: "parent" },
                  { v: 30, x: 65, y: 72 },
                  { v: 70, x: 175, y: 72, role: "delete" },
                  { v: 85, x: 205, y: 122, role: "promote" },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 72 },
                  { x1: 120, y1: 24, x2: 175, y2: 72, style: "cut" },
                  { x1: 175, y1: 72, x2: 205, y2: 122 },
                ]}
              />
              <MiniTreeSVG
                label="After: 50 Adopts 85"
                accent="emerald"
                nodes={[
                  { v: 50, x: 120, y: 24 },
                  { v: 30, x: 65, y: 78 },
                  { v: 85, x: 175, y: 78, role: "promote" },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 78 },
                  { x1: 120, y1: 24, x2: 175, y2: 78, style: "new" },
                ]}
              />
            </div>
          </div>

          {/* COMBO 6 */}
          <div className="bg-slate-900/80 border border-cyan-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-cyan-300">6. 2 Children: Immediate Right Child Is Successor</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                succ == root-&gt;right
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              When <code className="font-mono text-cyan-300">target-&gt;right-&gt;left == NULL</code>, you cannot go left after stepping right once! So <code className="font-mono">target-&gt;right</code> ITSELF is the Successor and shifts up with its right subtree.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(50)"
                nodes={[
                  { v: 50, x: 115, y: 24, role: "delete" },
                  { v: 30, x: 60, y: 72 },
                  { v: 70, x: 170, y: 72, role: "succ" },
                  { v: 80, x: 205, y: 122, role: "promote" },
                ]}
                edges={[
                  { x1: 115, y1: 24, x2: 60, y2: 72 },
                  { x1: 115, y1: 24, x2: 170, y2: 72, style: "cut" },
                  { x1: 170, y1: 72, x2: 205, y2: 122 },
                ]}
              />
              <MiniTreeSVG
                label="After: 70 & 80 Rise"
                accent="emerald"
                nodes={[
                  { v: 70, x: 115, y: 28, role: "succ" },
                  { v: 30, x: 60, y: 84 },
                  { v: 80, x: 170, y: 84, role: "promote" },
                ]}
                edges={[
                  { x1: 115, y1: 28, x2: 60, y2: 84 },
                  { x1: 115, y1: 28, x2: 170, y2: 84, style: "new" },
                ]}
              />
            </div>
          </div>

          {/* COMBO 7 (CLASSIC EXAM TRAP) */}
          <div className="bg-slate-900/80 border border-fuchsia-500/40 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-fuchsia-300">7. Deep Successor Has a Right Child! (Exam Trap)</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800">
                succ-&gt;right != NULL
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Successor <strong>55</strong> has NO left child, <strong>but HAS right child 58</strong>! Students often lose 58! When erasing 55, <strong>60-&gt;left MUST adopt 58</strong>!
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(50)"
                nodes={[
                  { v: 50, x: 115, y: 20, role: "delete" },
                  { v: 30, x: 55, y: 55 },
                  { v: 70, x: 175, y: 55 },
                  { v: 60, x: 145, y: 92, role: "parent" },
                  { v: 80, x: 208, y: 92 },
                  { v: 55, x: 120, y: 122, role: "succ" },
                  { v: 58, x: 145, y: 142, role: "promote" },
                ]}
                edges={[
                  { x1: 115, y1: 20, x2: 55, y2: 55 },
                  { x1: 115, y1: 20, x2: 175, y2: 55 },
                  { x1: 175, y1: 55, x2: 145, y2: 92 },
                  { x1: 175, y1: 55, x2: 208, y2: 92 },
                  { x1: 145, y1: 92, x2: 120, y2: 122, style: "cut" },
                  { x1: 120, y1: 122, x2: 145, y2: 142 },
                ]}
              />
              <MiniTreeSVG
                label="After: 60->left = 58"
                accent="emerald"
                nodes={[
                  { v: 55, x: 115, y: 22, role: "succ" },
                  { v: 30, x: 55, y: 60 },
                  { v: 70, x: 175, y: 60 },
                  { v: 60, x: 145, y: 100 },
                  { v: 80, x: 208, y: 100 },
                  { v: 58, x: 122, y: 135, role: "promote" },
                ]}
                edges={[
                  { x1: 115, y1: 22, x2: 55, y2: 60 },
                  { x1: 115, y1: 22, x2: 175, y2: 60 },
                  { x1: 175, y1: 60, x2: 145, y2: 100 },
                  { x1: 175, y1: 60, x2: 208, y2: 100 },
                  { x1: 145, y1: 100, x2: 122, y2: 135, style: "new" },
                ]}
              />
            </div>
          </div>

          {/* COMBO 8 (PREDECESSOR STRATEGY) */}
          <div className="bg-slate-900/80 border border-purple-500/30 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-purple-300">8. 2 Children via Inorder Predecessor</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                1 Left -&gt; All Right
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mirror of Combo 7: step left once, then go right until <code className="font-mono">right == NULL</code>. Predecessor <strong>40</strong> can still have a left child (<strong>35</strong>), so <strong>30-&gt;right adopts 35</strong>!
            </p>
            <div className="grid grid-cols-2 gap-3">
              <MiniTreeSVG
                label="Before: del(50) via Pred"
                nodes={[
                  { v: 50, x: 120, y: 20, role: "delete" },
                  { v: 30, x: 65, y: 58, role: "parent" },
                  { v: 70, x: 175, y: 58 },
                  { v: 20, x: 32, y: 98 },
                  { v: 40, x: 96, y: 98, role: "succ" },
                  { v: 35, x: 75, y: 135, role: "promote" },
                ]}
                edges={[
                  { x1: 120, y1: 20, x2: 65, y2: 58 },
                  { x1: 120, y1: 20, x2: 175, y2: 58 },
                  { x1: 65, y1: 58, x2: 32, y2: 98 },
                  { x1: 65, y1: 58, x2: 96, y2: 98, style: "cut" },
                  { x1: 96, y1: 98, x2: 75, y2: 135 },
                ]}
              />
              <MiniTreeSVG
                label="After: 30->right = 35"
                accent="emerald"
                nodes={[
                  { v: 40, x: 120, y: 24, role: "succ" },
                  { v: 30, x: 65, y: 68 },
                  { v: 70, x: 175, y: 68 },
                  { v: 20, x: 32, y: 118 },
                  { v: 35, x: 96, y: 118, role: "promote" },
                ]}
                edges={[
                  { x1: 120, y1: 24, x2: 65, y2: 68 },
                  { x1: 120, y1: 24, x2: 175, y2: 68 },
                  { x1: 65, y1: 68, x2: 32, y2: 118 },
                  { x1: 65, y1: 68, x2: 96, y2: 118, style: "new" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. HOW A STUDENT DOES IT WITH PEN & PAPER (4-STEP NOTEBOOK METHOD) */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto space-y-6 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
            <PenTool className="w-3.5 h-3.5" /> EXAM &amp; NOTEBOOK GUIDE
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How a Student Should Solve BST Deletion With Pen &amp; Paper
          </h2>
          <p className="text-sm text-slate-300 max-w-3xl">
            In written exams, never guess or redraw from scratch blindly. Follow this exact <strong>4-Step Pencil Routine</strong> in your notebook — it eliminates silly pointer mistakes and includes a 10-second mathematical proof!
          </p>
        </div>

        {/* 4-Step Golden Pen & Paper Routine */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center">
              01
            </div>
            <h3 className="font-bold text-white text-sm">Trace &amp; Put an &quot;X&quot;</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Start at the Root. Ask at each circle: <em>&quot;Smaller &rarr; Left, Bigger &rarr; Right.&quot;</em> Once you land on the key, mark it with a light pencil cross <strong>✕</strong> (or draw a dashed box around it).
            </p>
          </div>

          <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center">
              02
            </div>
            <h3 className="font-bold text-white text-sm">Count Outgoing Lines</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Count ONLY the lines going <strong>downward</strong> from the crossed node:
              <br />• <strong>0 lines</strong>: Erase node + top line.
              <br />• <strong>1 line</strong>: Erase node, lift child up to parent.
              <br />• <strong>2 lines</strong>: Go to Step 03!
            </p>
          </div>

          <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center">
              03
            </div>
            <h3 className="font-bold text-white text-sm">1 Right, All the Way Left</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              For 2 children: take <strong>1 step RIGHT</strong>, then slide <strong>LEFT</strong> until you cannot go left. Circle that Successor <strong>S</strong>, write <strong>S</strong> inside the crossed circle, then erase the original <strong>S</strong> (lifting its right child if any!).
            </p>
          </div>

          <div className="bg-slate-950/85 border border-emerald-500/40 rounded-2xl p-4 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono font-bold flex items-center justify-center">
              04
            </div>
            <h3 className="font-bold text-emerald-300 text-sm">10-Sec Inorder Check!</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Write the sorted numbers of the old tree, cross out the deleted key, and read Left-Root-Right of your new drawing. If both lists match 100%, <strong>your drawing is guaranteed full marks!</strong>
            </p>
          </div>
        </div>

        {/* Sequential Pen & Paper Exam Walkthrough Tabs */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <h3 className="font-bold text-amber-300 text-base">
              Worked Notebook Walkthroughs (Just Like Solving on Exam Paper!)
            </h3>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => setActivePaperWalkthrough("seq")}
                className={`px-3 py-1.5 rounded-lg border ${
                  activePaperWalkthrough === "seq"
                    ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                    : "border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                Walkthrough A: Delete 20, then 30, then 50
              </button>
              <button
                type="button"
                onClick={() => setActivePaperWalkthrough("root_1child")}
                className={`px-3 py-1.5 rounded-lg border ${
                  activePaperWalkthrough === "root_1child"
                    ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                    : "border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                Walkthrough B: Root Has Only 1 Child!
              </button>
            </div>
          </div>

          {activePaperWalkthrough === "seq" ? (
            <div className="space-y-4 text-xs text-slate-300">
              <p>
                <strong>Exam Question:</strong> Start with BST <code className="text-cyan-300 font-mono">[50, 30, 70, 20, 40, 60, 80, 35]</code>. Perform deletions in sequence: <strong>(i) Delete 20</strong>, <strong>(ii) Delete 30</strong>, <strong>(iii) Delete 50</strong> (using Inorder Successor).
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-emerald-400 font-mono">(i) Erase 20 (Leaf · Combo 3)</div>
                  <p className="text-slate-400">
                    Node 20 has 0 branches below it. Simply erase 20 and its edge from 30. Now 30 has ONLY right child 40 (with 35 below it)!
                  </p>
                  <MiniTreeSVG
                    label="After del(20)"
                    nodes={[
                      { v: 50, x: 120, y: 20 },
                      { v: 30, x: 65, y: 58, role: "delete" },
                      { v: 70, x: 175, y: 58 },
                      { v: 40, x: 95, y: 98, role: "promote" },
                      { v: 60, x: 150, y: 98 },
                      { v: 80, x: 205, y: 98 },
                      { v: 35, x: 75, y: 136 },
                    ]}
                    edges={[
                      { x1: 120, y1: 20, x2: 65, y2: 58 },
                      { x1: 120, y1: 20, x2: 175, y2: 58 },
                      { x1: 65, y1: 58, x2: 95, y2: 98 },
                      { x1: 175, y1: 58, x2: 150, y2: 98 },
                      { x1: 175, y1: 58, x2: 205, y2: 98 },
                      { x1: 95, y1: 98, x2: 75, y2: 136 },
                    ]}
                  />
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-amber-400 font-mono">(ii) Erase 30 (1 Child · Combo 5)</div>
                  <p className="text-slate-400">
                    Since 20 was deleted, 30 now has ONLY 1 child (40)! Pull 40 (carrying 35) straight up to connect to 50-&gt;left!
                  </p>
                  <MiniTreeSVG
                    label="After del(30)"
                    nodes={[
                      { v: 50, x: 120, y: 22, role: "delete" },
                      { v: 40, x: 65, y: 65, role: "promote" },
                      { v: 70, x: 175, y: 65 },
                      { v: 35, x: 40, y: 112 },
                      { v: 60, x: 145, y: 112, role: "succ" },
                      { v: 80, x: 205, y: 112 },
                    ]}
                    edges={[
                      { x1: 120, y1: 22, x2: 65, y2: 65 },
                      { x1: 120, y1: 22, x2: 175, y2: 65 },
                      { x1: 65, y1: 65, x2: 40, y2: 112 },
                      { x1: 175, y1: 65, x2: 145, y2: 112 },
                      { x1: 175, y1: 65, x2: 205, y2: 112 },
                    ]}
                  />
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-cyan-400 font-mono">(iii) Erase 50 (2 Children)</div>
                  <p className="text-slate-400">
                    50 has 2 branches (40 &amp; 70). Go 1 step right (70), all left (60). Replace 50 with 60 and erase leaf 60. Check Inorder: 35, 40, 60, 70, 80!
                  </p>
                  <MiniTreeSVG
                    label="Final Tree After del(50)"
                    accent="emerald"
                    nodes={[
                      { v: 60, x: 120, y: 26, role: "succ" },
                      { v: 40, x: 65, y: 76 },
                      { v: 70, x: 175, y: 76 },
                      { v: 35, x: 40, y: 126 },
                      { v: 80, x: 205, y: 126 },
                    ]}
                    edges={[
                      { x1: 120, y1: 26, x2: 65, y2: 76 },
                      { x1: 120, y1: 26, x2: 175, y2: 76 },
                      { x1: 65, y1: 76, x2: 40, y2: 126 },
                      { x1: 175, y1: 76, x2: 205, y2: 126 },
                    ]}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 items-center">
              <div className="space-y-3">
                <div className="font-bold text-amber-300 text-sm">
                  Mistake Alert: Deleting the Root When Root Has Only 1 Child!
                </div>
                <p className="leading-relaxed">
                  Suppose you insert <code className="font-mono text-cyan-300">[50, 30, 20, 40]</code> into an empty BST and the exam asks you to <strong>delete 50</strong>.
                </p>
                <p className="leading-relaxed">
                  Many students memorize <em>&quot;Root deletion always means finding Inorder Successor&quot;</em> and panic when <code className="font-mono">50-&gt;right</code> is empty!
                </p>
                <p className="leading-relaxed text-emerald-300 font-semibold">
                  Pen &amp; Paper Rule: Count 50&apos;s outgoing branches first! It only has ONE branch (30). Erase 50 cleanly and promote 30 to be the NEW ROOT (still carrying 20 &amp; 40)!
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <MiniTreeSVG
                  label="Before: del(50)"
                  nodes={[
                    { v: 50, x: 120, y: 24, role: "delete" },
                    { v: 30, x: 75, y: 74, role: "promote" },
                    { v: 20, x: 42, y: 124 },
                    { v: 40, x: 108, y: 124 },
                  ]}
                  edges={[
                    { x1: 120, y1: 24, x2: 75, y2: 74, style: "cut" },
                    { x1: 75, y1: 74, x2: 42, y2: 124 },
                    { x1: 75, y1: 74, x2: 108, y2: 124 },
                  ]}
                />
                <MiniTreeSVG
                  label="After: 30 Is New Root!"
                  accent="emerald"
                  nodes={[
                    { v: 30, x: 120, y: 34, role: "promote" },
                    { v: 20, x: 68, y: 96 },
                    { v: 40, x: 172, y: 96 },
                  ]}
                  edges={[
                    { x1: 120, y1: 34, x2: 68, y2: 96 },
                    { x1: 120, y1: 34, x2: 172, y2: 96 },
                  ]}
                />
              </div>
            </div>
          )}
        </div>

        {/* Draw on Paper First Practice Problems (Hidden Solutions by Default!) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Draw On Paper First — Then Verify Your Answer
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Solutions hidden by default
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            {PAPER_PRACTICE_PROBLEMS.map((prob, index) => {
              const isShown = Boolean(revealedSolutions[prob.id]);
              return (
                <div
                  key={prob.id}
                  className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-300">
                      Practice #{index + 1} · {prob.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleRevealSolution(prob.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                        isShown
                          ? "bg-emerald-600/20 border border-emerald-500/40 text-emerald-300"
                          : "bg-amber-600 hover:bg-amber-500 text-white"
                      }`}
                    >
                      {isShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {isShown ? "Hide Visual Solution" : "Show Visual Solution"}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {prob.question}
                  </p>

                  {isShown && (
                    <div className="space-y-3 pt-2 border-t border-slate-800">
                      <div className="grid grid-cols-2 gap-3">
                        <MiniTreeSVG
                          label="Before"
                          nodes={prob.beforeSVG.nodes}
                          edges={prob.beforeSVG.edges}
                        />
                        <MiniTreeSVG
                          label="After"
                          accent="emerald"
                          nodes={prob.afterSVG.nodes}
                          edges={prob.afterSVG.edges}
                        />
                      </div>
                      <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                        {prob.steps.map((st, idx) => (
                          <li key={idx}>{st}</li>
                        ))}
                      </ul>
                      <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-2.5 text-[11px] font-mono text-emerald-300">
                        Inorder Check: [{prob.beforeInorder}] -&gt; [{prob.afterInorder}]
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. CLASSROOM LAB DIALOGUE (COMMON DOUBTS CLARIFIED)                */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-2xl font-bold text-indigo-300 flex items-center gap-2">
            <Lightbulb className="w-6 h-6" /> Barrackpore Classroom Lab Q&amp;A
          </h2>
          <span className="text-xs font-mono text-indigo-300 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-700">
            Doubt Clearing With Sukanta Sir
          </span>
        </div>

        <div className="space-y-4 text-xs sm:text-sm">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="font-bold text-sky-300">
              Student (Swadeep): &quot;Sir, in Case 3 why can the Inorder Successor NEVER have two children?&quot;
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>Sukanta Sir:</strong> &quot;Think about how you found it! Starting in the right subtree, you kept moving LEFT until you hit a wall where <code className="text-cyan-400 font-mono">left == NULL</code>. If that node had a left child, it wouldn&apos;t be the smallest value — you would have walked down one step further! So its left pointer is guaranteed <code className="font-mono">NULL</code>. It can only ever have 0 children or 1 right child.&quot;
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="font-bold text-amber-300">
              Student (Meghna): &quot;In an exam, if the question does NOT mention Inorder Successor or Predecessor, which one should I use?&quot;
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>Sukanta Sir:</strong> &quot;Both are mathematically valid! However, 90% of Indian university textbooks and competitive coding sheets default to <strong>Inorder Successor</strong> (minimum of right subtree). Simply write a 1-line note above your drawing: <em>&apos;Using Inorder Successor method&apos;</em> — examiners love that clarity and award full marks.&quot;
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="font-bold text-rose-300">
              Student (Ritaja): &quot;In C code, what happens if someone forgets <code className="font-mono">root = deleteNode(root, 50);</code> and writes just <code className="font-mono">deleteNode(root, 50);</code>?&quot;
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>Sukanta Sir:</strong> &quot;If 50 was the Root and had 0 or 1 child, <code className="font-mono">deleteNode</code> freed 50 and returned the new root (or <code className="font-mono">NULL</code>). If you ignore the return value, <code className="font-mono">main()</code>&apos;s <code className="font-mono">root</code> pointer still points to freed heap memory (a <strong>Dangling Pointer / Use-After-Free crash</strong>)! Always assign back: <code className="text-emerald-400 font-mono">root = deleteNode(root, key);</code>.&quot;
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. COMPLETE RUNNABLE C CODE (ALL COMBINATIONS)                     */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <Terminal className="w-6 h-6" /> Complete C Program: Testing All Deletion Combinations
          </h2>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            bst_deletion_all_cases_demo.c
          </span>
        </div>
        <EditableCCodeBlock
          code={demoCode}
          initialCode={demoCode}
          title="bst_deletion_all_cases_demo.c"
        />
      </section>

      {/* ================================================================== */}
      {/* 8. 20 PRACTICE FAQs WITH HIDDEN ANSWERS                            */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto">
        <FAQTemplate
          title="BST Node Deletion: 30 Practice & Exam Questions"
          subtitle="Test yourself on all 8 combinations, pointer traps, and pen-and-paper dry runs"
          questions={questions}
        />
      </section>

      {/* ================================================================== */}
      {/* 9. PRINTABLE NOTE & MENTOR CARD                                    */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto">
        <PlainTextPrint
          content={noteText}
          title="DSA Topic 5: BST Node Deletion All Combinations & Pen-and-Paper Revision Sheet"
          downloadFileName="DSA_BST_Node_Deletion_All_Combinations_Note.txt"
        />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher
          topicName="BST Node Deletion Masterclass"
          mentorAdvice="When solving BST deletion on exam paper, always follow two habits: (1) Count outgoing branches BEFORE choosing Case 1/2/3 — even for the Root, and (2) Write down the Inorder sequence before and after your final drawing. That 10-second verification catches 100% of missing child pointers like Combo 7!"
        />
      </section>
    </div>
  );
}
