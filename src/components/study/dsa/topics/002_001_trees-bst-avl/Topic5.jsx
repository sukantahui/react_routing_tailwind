import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ExampleDiscussionLowestCommonADemo.c?raw";

// ============================================================================
// Tree Definitions Matching ExampleDiscussionLowestCommonADemo.c
// ============================================================================
const BST_TREE = {
  value: 50,
  left: {
    value: 30,
    left: {
      value: 20,
      left: { value: 10, left: null, right: null },
      right: { value: 25, left: null, right: null },
    },
    right: {
      value: 40,
      left: { value: 35, left: null, right: null },
      right: { value: 45, left: null, right: null },
    },
  },
  right: {
    value: 70,
    left: { value: 60, left: null, right: null },
    right: { value: 80, left: null, right: null },
  },
};

const GENERAL_TREE = {
  value: 10,
  left: {
    value: 30,
    left: { value: 40, left: null, right: null },
    right: {
      value: 20,
      left: { value: 50, left: null, right: null },
      right: { value: 60, left: null, right: null },
    },
  },
  right: {
    value: 80,
    left: { value: 70, left: null, right: null },
    right: { value: 90, left: null, right: null },
  },
};

const BST_VALUES = [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45];
const GENERAL_VALUES = [10, 30, 80, 40, 20, 70, 90, 50, 60];

// Compute SVG node/edge positions cleanly
function computeTreeLayout(node, depth = 0, leftBound = 30, rightBound = 670, parentVal = null) {
  if (!node) return { nodes: [], edges: [] };
  const x = (leftBound + rightBound) / 2;
  const y = 42 + depth * 66;
  const current = { value: node.value, x, y, depth, parentVal };
  let nodes = [current];
  let edges = [];

  if (node.left) {
    const leftRes = computeTreeLayout(node.left, depth + 1, leftBound, x, node.value);
    nodes = nodes.concat(leftRes.nodes);
    edges.push({
      id: `${node.value}-L-${node.left.value}`,
      from: node.value,
      to: node.left.value,
      x1: x,
      y1: y,
      x2: leftRes.nodes[0].x,
      y2: leftRes.nodes[0].y,
    });
    edges = edges.concat(leftRes.edges);
  }

  if (node.right) {
    const rightRes = computeTreeLayout(node.right, depth + 1, x, rightBound, node.value);
    nodes = nodes.concat(rightRes.nodes);
    edges.push({
      id: `${node.value}-R-${node.right.value}`,
      from: node.value,
      to: node.right.value,
      x1: x,
      y1: y,
      x2: rightRes.nodes[0].x,
      y2: rightRes.nodes[0].y,
    });
    edges = edges.concat(rightRes.edges);
  }

  return { nodes, edges };
}

function collectSubtreeValues(node, out = []) {
  if (!node) return out;
  out.push(node.value);
  collectSubtreeValues(node.left, out);
  collectSubtreeValues(node.right, out);
  return out;
}

function containsBST(node, target) {
  let curr = node;
  while (curr) {
    if (target === curr.value) return true;
    curr = target < curr.value ? curr.left : curr.right;
  }
  return false;
}

// ============================================================================
// Step Generators for BST O(h) vs General Binary Tree O(N)
// ============================================================================
function generateBSTSteps(root, p, q) {
  const steps = [];
  const pExists = containsBST(root, p);
  const qExists = containsBST(root, q);

  if (!pExists || !qExists) {
    const missing = [!pExists ? p : null, !qExists ? q : null].filter((v) => v !== null);
    steps.push({
      curr: root ? root.value : null,
      path: [],
      pruned: [],
      decision: "MISSING_GUARD",
      lca: null,
      comparisonText: `containsBST guard caught missing key(s): ${missing.join(", ")}`,
      explanation: `Corner Case Caught! Key ${missing.join(" and ")} does not exist in this BST. Without an existence check, a naive split check could return a false node. Safely returning NULL.`,
      callStack: [`containsBST(root, ${p}) = ${pExists}`, `containsBST(root, ${q}) = ${qExists}`],
    });
    return steps;
  }

  let curr = root;
  const path = [];
  const pruned = [];

  while (curr) {
    path.push(curr.value);
    if (p < curr.value && q < curr.value) {
      const skippedRight = collectSubtreeValues(curr.right, []);
      const nextPruned = [...pruned, ...skippedRight];
      steps.push({
        curr: curr.value,
        path: [...path],
        pruned: [...pruned],
        decision: "GO_LEFT",
        lca: null,
        comparisonText: `${p} < ${curr.value} AND ${q} < ${curr.value}  ->  Go LEFT`,
        explanation: `Both targets (${p} and ${q}) are strictly smaller than ${curr.value}. By the BST invariant, the entire right subtree is pruned and we step left to ${curr.left ? curr.left.value : "NULL"}.`,
        callStack: [`curr = ${curr.value} (iterative O(1) space)`],
      });
      pruned.push(...skippedRight);
      curr = curr.left;
      void nextPruned;
    } else if (p > curr.value && q > curr.value) {
      const skippedLeft = collectSubtreeValues(curr.left, []);
      steps.push({
        curr: curr.value,
        path: [...path],
        pruned: [...pruned],
        decision: "GO_RIGHT",
        lca: null,
        comparisonText: `${p} > ${curr.value} AND ${q} > ${curr.value}  ->  Go RIGHT`,
        explanation: `Both targets (${p} and ${q}) are strictly larger than ${curr.value}. The entire left subtree is pruned in O(1) comparison and we step right to ${curr.right ? curr.right.value : "NULL"}.`,
        callStack: [`curr = ${curr.value} (iterative O(1) space)`],
      });
      pruned.push(...skippedLeft);
      curr = curr.right;
    } else {
      const isAncestorMatch = curr.value === p || curr.value === q;
      steps.push({
        curr: curr.value,
        path: [...path],
        pruned: [...pruned],
        decision: "SPLIT_LCA",
        lca: curr.value,
        comparisonText: isAncestorMatch
          ? `curr == ${curr.value} matches target -> Ancestor LCA Found!`
          : `Split at ${curr.value}: ${Math.min(p, q)} <= ${curr.value} <= ${Math.max(p, q)}`,
        explanation: isAncestorMatch
          ? `We landed directly on ${curr.value}, which equals one of our targets while the other lies inside its subtree (or equals it). A node is an ancestor of itself, so LCA(${p}, ${q}) = ${curr.value}!`
          : `Targets diverge at ${curr.value} (${Math.min(p, q)} goes left, ${Math.max(p, q)} goes right). This split point is guaranteed to be the deepest common ancestor: LCA(${p}, ${q}) = ${curr.value}!`,
        callStack: [`RETURN Node(${curr.value}) after inspecting ${path.length} node(s)`],
      });
      break;
    }
  }
  return steps;
}

function generateGeneralTreeSteps(root, p, q) {
  const steps = [];
  const visited = [];
  const returnedMap = {};
  let foundP = false;
  let foundQ = false;
  const stack = [];

  function dfs(node) {
    if (!node) return null;

    stack.push(`lca(${node.value})`);
    visited.push(node.value);

    steps.push({
      curr: node.value,
      visited: [...visited],
      returnedMap: { ...returnedMap },
      decision: "ENTER",
      lca: null,
      comparisonText: `Visit ${node.value}: No BST order -> must explore left & right`,
      explanation: `Entering node ${node.value}. Because this is an unordered binary tree, we cannot skip either branch. Recursing into left and right subtrees first.`,
      callStack: [...stack],
    });

    const leftRes = dfs(node.left);
    const rightRes = dfs(node.right);

    let matchCurrent = false;
    if (node.value === p) {
      foundP = true;
      matchCurrent = true;
    }
    if (node.value === q) {
      foundQ = true;
      matchCurrent = true;
    }

    let retVal = null;
    let decision = "RETURN_NULL";
    let explanation = `Node ${node.value}: left returned ${leftRes ?? "NULL"}, right returned ${rightRes ?? "NULL"}. Neither target found here -> return NULL.`;
    let comparisonText = `Node ${node.value}: left=${leftRes ?? "NULL"}, right=${rightRes ?? "NULL"} -> return NULL`;

    if (matchCurrent) {
      retVal = node.value;
      decision = "MATCH_BUBBLE";
      comparisonText = `Node ${node.value} matches target! (left=${leftRes ?? "NULL"}, right=${rightRes ?? "NULL"}) -> return ${node.value}`;
      explanation = `Post-order check at ${node.value}: it matches target ${node.value}! Because we already traversed both children, foundP & foundQ stay accurate even if the other target lives below ${node.value}. Returning ${node.value} upward.`;
    } else if (leftRes !== null && rightRes !== null) {
      retVal = node.value;
      decision = "BOTH_NON_NULL_LCA";
      comparisonText = `left=${leftRes} AND right=${rightRes} (both non-NULL!) -> LCA = ${node.value}`;
      explanation = `Split discovered bottom-up at ${node.value}! Left subtree reported ${leftRes} and right subtree reported ${rightRes}. Therefore ${node.value} is the Lowest Common Ancestor!`;
    } else if (leftRes !== null || rightRes !== null) {
      retVal = leftRes !== null ? leftRes : rightRes;
      decision = "BUBBLE_UP";
      comparisonText = `left=${leftRes ?? "NULL"}, right=${rightRes ?? "NULL"} -> bubble up ${retVal}`;
      explanation = `Only one subtree of ${node.value} returned a non-NULL result (${retVal}). Passing ${retVal} upward to ${node.value}'s parent.`;
    }

    returnedMap[node.value] = retVal;
    steps.push({
      curr: node.value,
      visited: [...visited],
      returnedMap: { ...returnedMap },
      decision,
      lca: decision === "BOTH_NON_NULL_LCA" ? node.value : null,
      comparisonText,
      explanation,
      callStack: [...stack],
    });

    stack.pop();
    return retVal;
  }

  const candidate = dfs(root);
  const finalValid = foundP && foundQ ? candidate : null;

  steps.push({
    curr: finalValid,
    visited: [...visited],
    returnedMap: { ...returnedMap },
    decision: finalValid !== null ? "FINAL_FOUND" : "FINAL_MISSING",
    lca: finalValid,
    comparisonText:
      finalValid !== null
        ? `Result: LCA(${p}, ${q}) = ${finalValid} (visited ${visited.length} of ${GENERAL_VALUES.length} nodes)`
        : `Result: NULL (foundP=${foundP}, foundQ=${foundQ} -> missing target key!)`,
    explanation:
      finalValid !== null
        ? `Bottom-up recursion finished! Every node was inspected (${visited.length} calls), and ${finalValid} was verified with both foundP=true and foundQ=true.`
        : `Post-order guard caught a missing target (foundP=${foundP}, foundQ=${foundQ}). Returning NULL instead of falsely reporting ${candidate ?? "NULL"}.`,
    callStack: [
      finalValid !== null
        ? `RETURN Node(${finalValid}) [O(N) time, O(h) stack]`
        : `RETURN NULL [Missing key rejected safely]`,
    ],
  });

  return steps;
}

export default function Topic5() {
  const sectionRefs = useRef([]);

  // Visualizer state
  const [treeMode, setTreeMode] = useState("bst"); // "bst" | "general"
  const [targetP, setTargetP] = useState(10);
  const [targetQ, setTargetQ] = useState(45);
  const [selectingFor, setSelectingFor] = useState("p"); // "p" | "q"
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.08 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const activeTree = treeMode === "bst" ? BST_TREE : GENERAL_TREE;
  const activeValues = treeMode === "bst" ? BST_VALUES : GENERAL_VALUES;

  const layout = useMemo(() => computeTreeLayout(activeTree), [activeTree]);

  const steps = useMemo(() => {
    return treeMode === "bst"
      ? generateBSTSteps(BST_TREE, targetP, targetQ)
      : generateGeneralTreeSteps(GENERAL_TREE, targetP, targetQ);
  }, [treeMode, targetP, targetQ]);

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 1050);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length]);

  const handleModeSwitch = (mode) => {
    setIsPlaying(false);
    setTreeMode(mode);
    setStepIdx(0);
    if (mode === "bst") {
      setTargetP(10);
      setTargetQ(45);
    } else {
      setTargetP(50);
      setTargetQ(60);
    }
  };

  const handlePreset = (pVal, qVal) => {
    setIsPlaying(false);
    setTargetP(pVal);
    setTargetQ(qVal);
    setStepIdx(0);
  };

  const handleNodeClick = (val) => {
    setIsPlaying(false);
    setStepIdx(0);
    if (selectingFor === "p") {
      setTargetP(val);
      setSelectingFor("q");
    } else {
      setTargetQ(val);
      setSelectingFor("p");
    }
  };

  const presets =
    treeMode === "bst"
      ? [
          { label: "Split at 30 (10, 45)", p: 10, q: 45 },
          { label: "Split at Root 50 (25, 60)", p: 25, q: 60 },
          { label: "Ancestor Case (30, 45)", p: 30, q: 45 },
          { label: "Same Node (25, 25)", p: 25, q: 25 },
          { label: "Missing Key (20, 999)", p: 20, q: 999 },
        ]
      : [
          { label: "Subtree Split at 20 (50, 60)", p: 50, q: 60 },
          { label: "Root Split at 10 (40, 90)", p: 40, q: 90 },
          { label: "Ancestor Case (30, 60)", p: 30, q: 60 },
          { label: "Missing Key (50, 999)", p: 50, q: 999 },
        ];

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🌿</span>
            <span>DSA Segment 2 · Topic 5</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Example &amp; Discussion: Lowest Common Ancestor (LCA) in BST vs General Binary Trees
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Why a sorted Binary Search Tree finds the Lowest Common Ancestor in a single <code className="text-cyan-300 font-mono">O(h)</code> guided descent with <code className="text-emerald-300 font-mono">O(1)</code> space, while an unordered Binary Tree relies on <code className="text-amber-300 font-mono">O(N)</code> bottom-up post-order recursion.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-205</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: Real-World Intuition &amp; Lab Discussion
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Analogy · Sukanta Hui &amp; Barrackpore Lab Batch
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                  <span>🧭</span> Plain-English Analogy: Signed Highway vs. Unmarked Village Roads
                </h3>
                <p>
                  Suppose two friends, <strong className="text-cyan-300">p</strong> and <strong className="text-emerald-300">q</strong>, live in houses inside a hierarchy. Their <strong>Lowest Common Ancestor (LCA)</strong> is the deepest junction (or manager in an org chart) from which you can still reach both of them—including the case where one friend lives directly at the junction!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-800/60 space-y-1.5">
                    <div className="text-cyan-300 font-bold">1. BST = Numbered Signposts at Every Fork</div>
                    <p className="text-slate-400">
                      At junction 50, a signpost says: <em>"Houses &lt; 50 go LEFT, Houses &gt; 50 go RIGHT."</em> If you are looking for houses 10 and 45, you know immediately both are smaller than 50, so you walk left without ever checking the right wing! The very first fork where one friend is on the left and the other is on the right (say 30) is your LCA!
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-800/60 space-y-1.5">
                    <div className="text-amber-300 font-bold">2. General Binary Tree = Unmarked Roads</div>
                    <p className="text-slate-400">
                      There are no number signposts! House 50 might sit under house 20 on the left side, while house 40 sits under 30. You have to send scouts down <strong>both</strong> left and right roads. Whenever a junction receives a "found one!" signal from <em>both</em> its left scout and right scout, that junction knows it is the meeting point (LCA)!
                    </p>
                  </div>
                </div>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Barrackpore Lab Classroom Discussion
                </h3>
                <div className="space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong> <em>"Sir, why can't we just use the short BST split comparison on every binary tree? It looks so fast and clean!"</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Great question, Swadeep! In a BST, if both p and q are smaller than curr-&gt;data, the global BST invariant guarantees neither of them can possibly exist in curr-&gt;right. In a general binary tree, values have no ordering—house 5 could easily be hiding inside the right subtree of 90. Using BST comparison there will steer you down the wrong branch."</em>
                  </p>
                  <p>
                    <strong className="text-sky-400">Tuhina:</strong> <em>"And what if one of the target nodes IS an ancestor of the other—like finding LCA(30, 45) when 45 is inside 30's subtree?"</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"By definition, every node is an ancestor of itself! In BST mode, as soon as curr hits 30, the condition (both &lt; 30 OR both &gt; 30) becomes false, so it stops right at 30. In general tree recursion, 30 returns itself upward."</em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Abhronila:</strong> <em>"Wait—what if p = 20 is in the tree, but q = 999 isn't in the tree at all? Doesn't the textbook 6-line general tree code return 20 by mistake?"</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Debangshu:</strong> <em>"Oh! Even in BST mode, at root 50, 20 &lt; 50 &lt; 999 looks like a split, so naive BST code would wrongly return 50!"</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Spot on, both of you! That is the #1 interview trap. Unless the problem guarantees both p and q exist in the tree, always verify existence—via containsBST() in a BST, or full post-order foundP &amp;&amp; foundQ flags in a general binary tree."</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE LCA FINDER (BST vs GENERAL BINARY TREE) */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header + Mode Switch */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔍</span> Interactive LCA Finder: BST Split vs. General Tree Recursion
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Pick target nodes (p, q) or click nodes directly on the tree, then step through each algorithm
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                <button
                  type="button"
                  onClick={() => handleModeSwitch("bst")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    treeMode === "bst"
                      ? "bg-cyan-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  BST Mode · O(h) Split
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch("general")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    treeMode === "general"
                      ? "bg-amber-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  General Tree · O(N) Bottom-Up
                </button>
              </div>
            </div>

            {/* Target Selectors & Presets */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="lg:col-span-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectingFor("p")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                      selectingFor === "p"
                        ? "bg-sky-500/20 border-sky-400 text-sky-300"
                        : "bg-slate-900 border-slate-700 text-slate-400"
                    }`}
                  >
                    Node p:
                  </button>
                  <select
                    value={targetP}
                    onChange={(e) => handlePreset(Number(e.target.value), targetQ)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                  >
                    {activeValues.map((v) => (
                      <option key={`p-${v}`} value={v}>
                        {v}
                      </option>
                    ))}
                    <option value={999}>999 (Missing)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectingFor("q")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                      selectingFor === "q"
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : "bg-slate-900 border-slate-700 text-slate-400"
                    }`}
                  >
                    Node q:
                  </button>
                  <select
                    value={targetQ}
                    onChange={(e) => handlePreset(targetP, Number(e.target.value))}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-400"
                  >
                    {activeValues.map((v) => (
                      <option key={`q-${v}`} value={v}>
                        {v}
                      </option>
                    ))}
                    <option value={999}>999 (Missing)</option>
                  </select>
                </div>

                <span className="text-[11px] text-slate-400 font-mono">
                  Click tree node to set <strong className={selectingFor === "p" ? "text-sky-300" : "text-emerald-300"}>{selectingFor}</strong>
                </span>
              </div>

              <div className="lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePreset(preset.p, preset.q)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition ${
                      targetP === preset.p && targetQ === preset.q
                        ? "bg-cyan-950 border-cyan-500 text-cyan-200"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tree SVG + Call Stack / Trace Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* SVG Tree Canvas */}
              <div className="lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-3 overflow-x-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2 text-[11px] font-mono text-slate-400">
                  <span>
                    {treeMode === "bst"
                      ? "BST Invariant Active: Left &lt; Node &lt; Right"
                      : "Unordered Binary Tree: Note 40 &gt; 30 on left, 20 &lt; 30 on right!"}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block"></span> p ({targetP})
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> q ({targetQ})
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> LCA
                    </span>
                  </div>
                </div>

                <svg viewBox="0 0 700 300" className="w-full min-w-[520px] h-auto select-none">
                  {/* Edges */}
                  {layout.edges.map((edge) => {
                    const isOnBSTPath =
                      treeMode === "bst" &&
                      currentStep.path?.includes(edge.from) &&
                      currentStep.path?.includes(edge.to);
                    const isPruned =
                      treeMode === "bst" &&
                      (currentStep.pruned?.includes(edge.from) ||
                        currentStep.pruned?.includes(edge.to));

                    return (
                      <line
                        key={edge.id}
                        x1={edge.x1}
                        y1={edge.y1}
                        x2={edge.x2}
                        y2={edge.y2}
                        stroke={isOnBSTPath ? "#22d3ee" : isPruned ? "#1e293b" : "#475569"}
                        strokeWidth={isOnBSTPath ? 3 : 2}
                        strokeDasharray={isPruned ? "4 4" : undefined}
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  {/* Nodes */}
                  {layout.nodes.map((node) => {
                    const isP = node.value === targetP;
                    const isQ = node.value === targetQ;
                    const isCurr = node.value === currentStep.curr;
                    const isLCA = node.value === currentStep.lca;
                    const isPruned =
                      treeMode === "bst" && currentStep.pruned?.includes(node.value);
                    const isVisited =
                      treeMode === "bst"
                        ? currentStep.path?.includes(node.value)
                        : currentStep.visited?.includes(node.value);
                    const retBadge =
                      treeMode === "general" && currentStep.returnedMap
                        ? currentStep.returnedMap[node.value]
                        : undefined;

                    let fill = "#0f172a";
                    let stroke = "#475569";
                    let textFill = "#e2e8f0";

                    if (isPruned) {
                      fill = "#020617";
                      stroke = "#1e293b";
                      textFill = "#475569";
                    } else if (isLCA) {
                      fill = "#78350f";
                      stroke = "#fbbf24";
                      textFill = "#fef3c7";
                    } else if (isCurr) {
                      fill = "#164e63";
                      stroke = "#22d3ee";
                      textFill = "#cffafe";
                    } else if (isVisited) {
                      fill = "#1e293b";
                      stroke = "#38bdf8";
                    }

                    return (
                      <g
                        key={node.value}
                        onClick={() => handleNodeClick(node.value)}
                        className="cursor-pointer"
                      >
                        {isCurr && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={26}
                            fill="none"
                            stroke="#22d3ee"
                            strokeWidth={2}
                            strokeDasharray="4 3"
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={20}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isLCA || isCurr ? 3 : 2}
                          className="transition-all duration-300"
                        />
                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fill={textFill}
                          fontSize="13"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          {node.value}
                        </text>

                        {/* p / q badges */}
                        {(isP || isQ) && (
                          <g>
                            <rect
                              x={node.x - 16}
                              y={node.y - 34}
                              width={32}
                              height={14}
                              rx={4}
                              fill={isP && isQ ? "#a855f7" : isP ? "#0284c7" : "#059669"}
                            />
                            <text
                              x={node.x}
                              y={node.y - 24}
                              textAnchor="middle"
                              fill="#ffffff"
                              fontSize="9"
                              fontWeight="bold"
                              fontFamily="monospace"
                            >
                              {isP && isQ ? "p,q" : isP ? "p" : "q"}
                            </text>
                          </g>
                        )}

                        {/* General tree post-order return bubble */}
                        {retBadge !== undefined && (
                          <g>
                            <rect
                              x={node.x + 14}
                              y={node.y + 10}
                              width={34}
                              height={15}
                              rx={4}
                              fill={retBadge !== null ? "#065f46" : "#1e293b"}
                              stroke={retBadge !== null ? "#34d399" : "#475569"}
                              strokeWidth={1}
                            />
                            <text
                              x={node.x + 31}
                              y={node.y + 21}
                              textAnchor="middle"
                              fill={retBadge !== null ? "#a7f3d0" : "#94a3b8"}
                              fontSize="9"
                              fontFamily="monospace"
                            >
                              {retBadge !== null ? `ret:${retBadge}` : "NULL"}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Step Inspector & Call Stack */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-400 font-bold">
                      Step {Math.min(stepIdx + 1, steps.length)} / {steps.length}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        currentStep.lca !== null
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          : currentStep.decision === "MISSING_GUARD" ||
                            currentStep.decision === "FINAL_MISSING"
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                          : "bg-slate-900 text-slate-300 border border-slate-700"
                      }`}
                    >
                      {currentStep.lca !== null
                        ? `LCA = ${currentStep.lca}`
                        : currentStep.decision}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-cyan-300 break-words">
                    {currentStep.comparisonText}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentStep.explanation}
                  </p>
                </div>

                {/* Call Stack / Space Register */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-bold text-sky-400 font-mono flex items-center justify-between">
                    <span>
                      {treeMode === "bst"
                        ? "Iterative Pointer (O(1) Space)"
                        : "Recursion Call Stack (O(h) Space)"}
                    </span>
                    <span className="text-slate-400">
                      {treeMode === "bst"
                        ? `Visited: ${currentStep.path?.length || 0}`
                        : `Depth: ${currentStep.callStack?.length || 0}`}
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs">
                    {(currentStep.callStack || []).map((frame, i) => (
                      <div
                        key={i}
                        className="px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 text-emerald-300"
                      >
                        {frame}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={stepIdx === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700"
              >
                ⏮ Step Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= steps.length - 1) setStepIdx(0);
                  setIsPlaying((prev) => !prev);
                }}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950"
              >
                {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "🔁 Replay" : "▶ Auto Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                }}
                disabled={stepIdx >= steps.length - 1}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700"
              >
                Step Forward ⏭
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(0);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition border border-slate-800"
              >
                Reset
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Mechanics: Four Ways to Solve LCA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> BST Split Comparison (Iterative O(1) Space)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Start at <code className="text-cyan-300 font-mono">curr = root</code>. While <code className="text-cyan-300 font-mono">curr != NULL</code>: if both keys are smaller, go left; if both are larger, go right; otherwise <code className="text-emerald-300 font-mono">curr</code> is the split point (LCA).
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Prunes half the remaining search space at each step in balanced BSTs.</li>
                <li>Uses a single <code className="font-mono">while</code> loop—zero call-stack overflow risk!</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>2️⃣</span> General Tree Bottom-Up Post-Order Recursion
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ask left subtree and right subtree for targets. If <strong>both</strong> return non-NULL, <code className="text-amber-300 font-mono">root</code> is the split point! If only one side returns non-NULL, bubble that pointer upward.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Single O(N) traversal pass—no auxiliary path arrays needed.</li>
                <li>Track <code className="font-mono">foundP</code> and <code className="font-mono">foundQ</code> in post-order to reject missing keys.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>3️⃣</span> Root-to-Node Path Array Comparison
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Record the path from root to <code className="font-mono">p</code> and from root to <code className="font-mono">q</code> in two arrays, then scan both arrays from index 0 until they diverge; the last equal node is the LCA.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Great when you also need the exact path or distance between p and q.</li>
                <li>Formula: <code className="text-sky-300 font-mono">dist(p, q) = depth(p) + depth(q) - 2 * depth(LCA)</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>4️⃣</span> Parent-Pointer Two-Pointer Trick
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When nodes store a <code className="font-mono">parent</code> pointer, walk pointers <code className="font-mono">a = p</code> and <code className="font-mono">b = q</code> upward. Whenever one hits <code className="font-mono">NULL</code>, redirect it to the other's start node—they meet at the LCA!
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Runs in O(h) time and O(1) auxiliary space even on unordered trees.</li>
                <li>Identical to the linked-list intersection algorithm.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Corner Cases */}
            <div className="lg:col-span-5 bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-300 flex items-center gap-2">
                <span>⚠️</span> Critical Corner Cases
              </h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2.5">
                <li>
                  <strong className="text-amber-300">1. Missing Target Key:</strong> If <code className="font-mono">p</code> exists but <code className="font-mono">q</code> is absent, naive BST split and short-circuit BT recursion BOTH return wrong answers! Guard with <code className="font-mono">containsBST</code> or <code className="font-mono">foundP &amp;&amp; foundQ</code>.
                </li>
                <li>
                  <strong className="text-cyan-300">2. Ancestor-of-Other:</strong> If <code className="font-mono">p</code> is an ancestor of <code className="font-mono">q</code>, the LCA is <code className="font-mono">p</code> itself. Never stop exploring <code className="font-mono">p</code>'s children before updating <code className="font-mono">foundQ</code>.
                </li>
                <li>
                  <strong className="text-emerald-300">3. Same Node (p == q):</strong> Returns <code className="font-mono">p</code> (provided <code className="font-mono">p</code> exists in the tree).
                </li>
                <li>
                  <strong className="text-sky-300">4. Skewed BST (h = N - 1):</strong> Sorted insertions degrade BST LCA from <code className="font-mono">O(log N)</code> to <code className="font-mono">O(N)</code>; prefer iterative BST LCA to avoid stack overflow.
                </li>
              </ul>
            </div>

            {/* Complexity Summary Table */}
            <div className="lg:col-span-7 bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
                <span>📊</span> Complexity Summary: BST vs. General Binary Tree
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse border border-slate-800 rounded-xl overflow-hidden font-mono">
                  <thead className="bg-slate-950 text-cyan-300">
                    <tr>
                      <th className="p-3 border border-slate-800">Method</th>
                      <th className="p-3 border border-slate-800">Time (Avg / Worst)</th>
                      <th className="p-3 border border-slate-800">Aux Space</th>
                      <th className="p-3 border border-slate-800">Tree Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-cyan-300">BST Iterative Split</td>
                      <td className="p-3 text-emerald-300">O(log N) / O(N)</td>
                      <td className="p-3 text-emerald-300">O(1)</td>
                      <td className="p-3 font-sans text-slate-400">Strict BST (unique keys)</td>
                    </tr>
                    <tr className="bg-slate-900/20">
                      <td className="p-3 font-bold text-sky-300">BST Recursive Split</td>
                      <td className="p-3 text-emerald-300">O(log N) / O(N)</td>
                      <td className="p-3 text-amber-300">O(h) stack</td>
                      <td className="p-3 font-sans text-slate-400">Strict BST (unique keys)</td>
                    </tr>
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-amber-300">General BT Post-Order</td>
                      <td className="p-3 text-amber-300">O(N) / O(N)</td>
                      <td className="p-3 text-amber-300">O(h) stack</td>
                      <td className="p-3 font-sans text-slate-400">Any Binary Tree</td>
                    </tr>
                    <tr className="bg-slate-900/20">
                      <td className="p-3 font-bold text-slate-200">Path Array Compare</td>
                      <td className="p-3 text-amber-300">O(N) / O(N)</td>
                      <td className="p-3 text-amber-300">O(h) arrays</td>
                      <td className="p-3 font-sans text-slate-400">Any Binary Tree</td>
                    </tr>
                    <tr className="bg-slate-900/40">
                      <td className="p-3 font-bold text-emerald-300">Parent 2-Pointer</td>
                      <td className="p-3 text-sky-300">O(h)</td>
                      <td className="p-3 text-emerald-300">O(1)</td>
                      <td className="p-3 font-sans text-slate-400">Nodes with parent ptr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Notice how maintaining an <strong className="text-emerald-300">AVL balanced BST</strong> keeps <code className="font-mono text-cyan-300">h = O(log N)</code> at all times—so on 1,000,000 nodes, BST LCA finishes in ~20 comparisons instead of ~1,000,000!
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable Production C Implementation
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              BST Iterative/Recursive + General BT Missing-Key-Safe LCA
            </span>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="ExampleDiscussionLowestCommonADemo.c"
          />
        </section>

        {/* SECTION 7: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Topic 5 Practice MCQs &amp; Concept Check"
            subtitle="25 carefully designed questions on BST vs General Binary Tree LCA, invariants, and corner cases"
            questions={questions}
          />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 5 Note: Lowest Common Ancestor (LCA) in BST vs General Binary Trees"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="LCA in BST vs General Binary Trees"
            note="Whenever you compare two algorithms on trees, ask first: what structural invariant does the tree guarantee? In a BST, key ordering lets you discard half the tree in O(1) work per level. In an unordered binary tree, bottom-up recursion is your sharpest tool—just never forget the missing-node guard!"
          />
        </section>
      </div>
    </>
  );
}
