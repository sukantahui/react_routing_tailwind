import React, { useEffect, useMemo, useRef, useState } from "react";
import CProjectAnswerTemplateEnhanced from "../../../CProjectAnswerTemplateEnhanced";
import TeacherSukantaHui from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import projectsData from "./topic10_files/dsa-trees-bst-avl-projects.json";
import questions from "./topic10_files/topic10_questions";
import noteText from "./topic10_files/topic10_note.txt?raw";
import demoCode from "./topic10_files/ClassroomLabDialogueSukantaSirDemo.c?raw";

// ============================================================================
// Pure AVL Tree Simulation Engine (tracks cached reads vs naive recalc visits)
// ============================================================================
const nodeHeight = (node) => (node ? node.height : 0);

const balanceFactor = (node) =>
  node ? nodeHeight(node.left) - nodeHeight(node.right) : 0;

const countSubtreeVisits = (node) => {
  if (!node) return 1; // visiting NULL base case
  return 1 + countSubtreeVisits(node.left) + countSubtreeVisits(node.right);
};

const rightRotate = (y, logEvents) => {
  const x = y.left;
  const t2 = x.right;
  const newY = {
    ...y,
    left: t2,
    height: 1 + Math.max(nodeHeight(t2), nodeHeight(y.right)),
  };
  const newX = {
    ...x,
    right: newY,
    height: 1 + Math.max(nodeHeight(x.left), newY.height),
  };
  logEvents.push(
    `RightRotate(${y.key}): updated child ${newY.key}->height=${newY.height} BEFORE parent ${newX.key}->height=${newX.height}`
  );
  return newX;
};

const leftRotate = (x, logEvents) => {
  const y = x.right;
  const t2 = y.left;
  const newX = {
    ...x,
    right: t2,
    height: 1 + Math.max(nodeHeight(x.left), nodeHeight(t2)),
  };
  const newY = {
    ...y,
    left: newX,
    height: 1 + Math.max(newX.height, nodeHeight(y.right)),
  };
  logEvents.push(
    `LeftRotate(${x.key}): updated child ${newX.key}->height=${newX.height} BEFORE parent ${newY.key}->height=${newY.height}`
  );
  return newY;
};

const insertAvlWithStats = (root, key) => {
  const stats = {
    cachedReads: 0,
    naiveVisits: 0,
    rotations: [],
    duplicate: false,
    lastKey: key,
  };

  const insertRec = (node) => {
    if (!node) {
      return { key, height: 1, left: null, right: null };
    }

    let nextLeft = node.left;
    let nextRight = node.right;

    if (key < node.key) {
      nextLeft = insertRec(node.left);
    } else if (key > node.key) {
      nextRight = insertRec(node.right);
    } else {
      stats.duplicate = true;
      return node;
    }

    // Cached reads: height(left) + height(right) for update, plus 2 for BF check
    stats.cachedReads += 4;
    // Naive dynamic recalc: visits entire left and right subtrees at this ancestor
    stats.naiveVisits +=
      countSubtreeVisits(nextLeft) + countSubtreeVisits(nextRight);

    const updated = {
      ...node,
      left: nextLeft,
      right: nextRight,
      height: 1 + Math.max(nodeHeight(nextLeft), nodeHeight(nextRight)),
    };

    const bf = balanceFactor(updated);

    // LL Case
    if (bf > 1 && key < updated.left.key) {
      stats.rotations.push(`LL imbalance at ${updated.key} (BF=${bf})`);
      return rightRotate(updated, stats.rotations);
    }
    // RR Case
    if (bf < -1 && key > updated.right.key) {
      stats.rotations.push(`RR imbalance at ${updated.key} (BF=${bf})`);
      return leftRotate(updated, stats.rotations);
    }
    // LR Case
    if (bf > 1 && key > updated.left.key) {
      stats.rotations.push(`LR imbalance at ${updated.key} (BF=${bf})`);
      const rotatedLeft = {
        ...updated,
        left: leftRotate(updated.left, stats.rotations),
      };
      return rightRotate(rotatedLeft, stats.rotations);
    }
    // RL Case
    if (bf < -1 && key < updated.right.key) {
      stats.rotations.push(`RL imbalance at ${updated.key} (BF=${bf})`);
      const rotatedRight = {
        ...updated,
        right: rightRotate(updated.right, stats.rotations),
      };
      return leftRotate(rotatedRight, stats.rotations);
    }

    return updated;
  };

  const nextRoot = insertRec(root);
  return { nextRoot, stats };
};

const computeTreeLayout = (root) => {
  const nodes = [];
  const edges = [];
  let xCounter = 0;

  const assignPositions = (node, depth) => {
    if (!node) return null;
    const leftPos = assignPositions(node.left, depth + 1);
    const xIndex = xCounter++;
    const yPos = 42 + depth * 64;
    const nodeEntry = {
      key: node.key,
      height: node.height,
      bf: balanceFactor(node),
      xIndex,
      y: yPos,
    };
    nodes.push(nodeEntry);
    const rightPos = assignPositions(node.right, depth + 1);

    if (leftPos) {
      edges.push({ from: nodeEntry, to: leftPos });
    }
    if (rightPos) {
      edges.push({ from: nodeEntry, to: rightPos });
    }
    return nodeEntry;
  };

  assignPositions(root, 0);
  const total = Math.max(nodes.length, 1);
  const width = Math.max(540, total * 68);
  const maxY = nodes.reduce((m, n) => Math.max(m, n.y), 42);
  const height = maxY + 46;

  nodes.forEach((n) => {
    n.x = ((n.xIndex + 0.5) / total) * (width - 40) + 20;
  });

  return { nodes, edges, width, height };
};

const BENCHMARK_ROWS = [
  { n: 15, h: 4, cached: 224, naive: 454, ratio: "2.0x" },
  { n: 63, h: 6, cached: 1488, naive: 8070, ratio: "5.4x" },
  { n: 255, h: 8, cached: 8128, naive: 131078, ratio: "16.1x" },
  { n: 1023, h: 10, cached: 40880, naive: 2099206, ratio: "51.4x" },
  { n: 2047, h: 11, cached: 90024, naive: 8394758, ratio: "93.3x" },
];

export default function Topic10() {
  const [enhancedData, setEnhancedData] = useState(null);
  const [showHeightLab, setShowHeightLab] = useState(true);
  const sectionRefs = useRef([]);

  // Interactive AVL Height Cache vs Recursive Recalc Simulator state
  const [avlRoot, setAvlRoot] = useState(null);
  const [insertedKeys, setInsertedKeys] = useState([]);
  const [totalCachedReads, setTotalCachedReads] = useState(0);
  const [totalNaiveVisits, setTotalNaiveVisits] = useState(0);
  const [lastStats, setLastStats] = useState(null);
  const [inputKey, setInputKey] = useState("");
  const [selectedBenchN, setSelectedBenchN] = useState(1023);

  // Preserve original project JSON + C answers loading
  useEffect(() => {
    const modules = import.meta.glob("./topic10_files/answers/*.c", {
      query: "?raw",
      import: "default",
      eager: true,
    });

    const fileMap = {};
    Object.keys(modules).forEach((path) => {
      const fileName = path.split("/").pop();
      fileMap[fileName] = modules[path];
    });

    const enhancedProjects = projectsData.projects.map((proj) => {
      const filePath = proj.answerFile || "";
      const fileName = filePath.split("/").pop();
      const code = fileMap[fileName];

      if (!code) {
        console.warn(`⚠ Missing C answer file: ${fileName}`);
      }

      return {
        ...proj,
        answer: code || `// Source file "${fileName}" not found in answers folder`,
      };
    });

    setEnhancedData({
      ...projectsData,
      projects: enhancedProjects,
    });
  }, []);

  // Initialize simulator with a balanced 7-node AVL sample
  useEffect(() => {
    loadPreset([10, 20, 30, 40, 50, 60, 70]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-reveal IntersectionObserver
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
  }, [enhancedData]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const applySingleInsert = (val) => {
    if (Number.isNaN(val)) return;
    const { nextRoot, stats } = insertAvlWithStats(avlRoot, val);
    setAvlRoot(nextRoot);
    if (!stats.duplicate) {
      setInsertedKeys((prev) => [...prev, val]);
    }
    setTotalCachedReads((prev) => prev + stats.cachedReads);
    setTotalNaiveVisits((prev) => prev + stats.naiveVisits);
    setLastStats(stats);
  };

  const loadPreset = (sequence) => {
    let curr = null;
    let cachedSum = 0;
    let naiveSum = 0;
    let finalStats = null;
    const keysAdded = [];

    sequence.forEach((k) => {
      const { nextRoot, stats } = insertAvlWithStats(curr, k);
      curr = nextRoot;
      if (!stats.duplicate) keysAdded.push(k);
      cachedSum += stats.cachedReads;
      naiveSum += stats.naiveVisits;
      finalStats = stats;
    });

    setAvlRoot(curr);
    setInsertedKeys(keysAdded);
    setTotalCachedReads(cachedSum);
    setTotalNaiveVisits(naiveSum);
    setLastStats(finalStats);
  };

  const handleInsertSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputKey.trim();
    const parsed =
      trimmed !== ""
        ? parseInt(trimmed, 10)
        : Math.floor(Math.random() * 90 + 10);
    if (Number.isNaN(parsed)) return;
    applySingleInsert(parsed);
    setInputKey("");
  };

  const handleResetTree = () => {
    setAvlRoot(null);
    setInsertedKeys([]);
    setTotalCachedReads(0);
    setTotalNaiveVisits(0);
    setLastStats(null);
    setInputKey("");
  };

  const treeLayout = useMemo(() => computeTreeLayout(avlRoot), [avlRoot]);
  const activeBench =
    BENCHMARK_ROWS.find((row) => row.n === selectedBenchN) || BENCHMARK_ROWS[3];

  if (!enhancedData) {
    return (
      <div className="p-6 text-slate-400 flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading Trees, BST &amp; AVL Practical Lab Projects...</span>
        </div>
      </div>
    );
  }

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

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* ================================================================ */}
        {/* BARRACKPORE LAB QUICK-CHECK: COLLAPSIBLE DIALOGUE & SIMULATOR    */}
        {/* ================================================================ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌳</span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                    Topic 10 · Coder &amp; AccoTax Barrackpore Lab
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-cyan-300">
                    Barrackpore Lab Quick-Check: Caching{" "}
                    <code className="font-mono text-emerald-300">
                      node-&gt;height
                    </code>{" "}
                    (O(1) BF Check) vs Recursive O(N) Height Recalculation
                  </h2>
                  <p className="text-xs text-slate-400">
                    Before solving the 25 Trees, BST &amp; AVL lab projects
                    below, see why 4 extra bytes per{" "}
                    <code className="font-mono text-slate-300">AVLNode</code>{" "}
                    prevent an O(N²) slowdown!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHeightLab((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-500 transition cursor-pointer"
              >
                {showHeightLab ? "Hide Dialogue ▲" : "Show Dialogue ▼"}
              </button>
            </div>

            {showHeightLab && (
              <div className="mt-5 pt-5 border-t border-slate-800 space-y-6">
                {/* Plain-English Analogy + Code Snippets */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                      <span>💡</span>
                      <span>
                        Plain-English Analogy: Sticky-Note Height Tags on Library Shelves
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Imagine organizing a multi-floor library in Barrackpore. If
                      every shelf carries a small{" "}
                      <strong className="text-emerald-300">
                        sticky note showing how tall its sub-section is
                      </strong>{" "}
                      (<code className="font-mono text-cyan-300">node-&gt;height</code>), checking whether the left wing is taller than the right wing takes one instant glance—<strong>O(1)</strong>!
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Without that sticky note, every time you shelve one new
                      book and walk back to the main lobby, you would have to
                      walk down{" "}
                      <strong className="text-rose-300">
                        every aisle of both wings all the way to the basement
                      </strong>{" "}
                      just to measure the shelf heights again—turning a quick
                      logarithmic task into an{" "}
                      <strong className="text-rose-300">O(N)</strong> full-building march!
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs space-y-2">
                    <div className="text-emerald-400">
                      // ✅ Cached node-&gt;height: O(1) BF Check
                    </div>
                    <div className="text-emerald-200 leading-relaxed">
                      int h(AVLNode *n) {"{ return n ? n->height : 0; }"}
                      <br />
                      int bf(AVLNode *n) {"{ return h(n->left) - h(n->right); }"}
                    </div>
                    <div className="text-rose-400 pt-1">
                      // ❌ Dynamic Recalc: O(N) per ancestor!
                    </div>
                    <div className="text-slate-400 leading-relaxed">
                      int calcH(AVLNode *n) {"{ return n ? 1 + max(calcH(n->left), calcH(n->right)) : 0; }"}
                    </div>
                  </div>
                </div>

                {/* Teacher's Desk Classroom Dialogue */}
                <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                    <span>💬</span>
                    <span>
                      Teacher&apos;s Desk: Sukanta Sir &amp; Barrackpore Lab Classroom Dialogue
                    </span>
                  </div>
                  <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4">
                    <p>
                      <strong className="text-emerald-400">Swadeep:</strong>{" "}
                      <em>
                        &ldquo;Sir, in{" "}
                        <code className="font-mono text-sky-300">answer21.c</code>
                        , why do we carry an extra{" "}
                        <code className="font-mono text-amber-300">int height</code>{" "}
                        inside every{" "}
                        <code className="font-mono">AVLNode</code> when Project 3 already taught us a recursive{" "}
                        <code className="font-mono">get_height()</code> function?&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                      <em>
                        &ldquo;Think about what happens as recursion unwinds from a newly inserted leaf on a 1,000-node AVL tree! Calling recursive{" "}
                        <code className="font-mono text-rose-300">get_height()</code>{" "}
                        at every ancestor along the path visits{" "}
                        <code className="font-mono">1 + 3 + 7 + ... + 1000</code>{" "}
                        nodes—that is{" "}
                        <strong className="text-rose-300">O(N)</strong> work for a{" "}
                        <em>single</em> insert, and{" "}
                        <strong className="text-rose-300">O(N²)</strong> to insert N keys!&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-emerald-400">Tuhina:</strong>{" "}
                      <em>
                        &ldquo;Whereas storing{" "}
                        <code className="font-mono text-emerald-300">node-&gt;height</code>{" "}
                        costs only 4 bytes per node and lets{" "}
                        <code className="font-mono">get_balance(n)</code> read{" "}
                        <code className="font-mono">n-&gt;left-&gt;height - n-&gt;right-&gt;height</code>{" "}
                        in strictly <strong className="text-emerald-300">O(1)</strong> time—so N insertions finish in{" "}
                        <strong className="text-emerald-300">O(N log N)</strong>!&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-amber-300">Abhronila:</strong>{" "}
                      <em>
                        &ldquo;Wait—when we rotate right around{" "}
                        <code className="font-mono">y</code> so{" "}
                        <code className="font-mono">x = y-&gt;left</code> becomes the new parent, what happens if I accidentally update{" "}
                        <code className="font-mono text-rose-300">x-&gt;height</code>{" "}
                        before{" "}
                        <code className="font-mono">y-&gt;height</code>?&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                      <em>
                        &ldquo;Classic bug, Abhronila! After{" "}
                        <code className="font-mono">x-&gt;right = y</code>,{" "}
                        <code className="font-mono">y</code> is now a <em>child</em> of{" "}
                        <code className="font-mono">x</code>. If you update{" "}
                        <code className="font-mono">x-&gt;height</code> first, it reads{" "}
                        <code className="font-mono">y</code>&apos;s stale pre-rotation height! Always update the lowered child (
                        <code className="font-mono text-emerald-300">y-&gt;height</code>) BEFORE the risen parent (
                        <code className="font-mono text-emerald-300">x-&gt;height</code>).&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-sky-400">Debangshu:</strong>{" "}
                      <em>
                        &ldquo;And what about{" "}
                        <code className="font-mono">height(NULL)</code>? Project 3 &amp; 21 use{" "}
                        <code className="font-mono">NULL = 0, leaf = 1</code>, while some textbooks use{" "}
                        <code className="font-mono">NULL = -1, leaf = 0</code>.&rdquo;
                      </em>
                    </p>
                    <p>
                      <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                      <em>
                        &ldquo;Both give the exact same Balance Factor because the +1 offset cancels out in{" "}
                        <code className="font-mono">height(L) - height(R)</code>—just never mix{" "}
                        <code className="font-mono">0</code> and{" "}
                        <code className="font-mono">-1</code> in the same codebase!&rdquo;
                      </em>
                    </p>
                  </div>
                </div>

                {/* Interactive Topic-Specific Simulator: AVL Height Cache vs Recursive Recalc */}
                <div className="bg-slate-950/90 border border-sky-500/30 rounded-xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-sky-300 flex items-center gap-2">
                        <span>🧪</span>
                        <span>
                          AVL Height Cache vs Recursive Recalculation Cost Simulator
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Insert keys or trigger LL/RR/LR/RL rotations to compare exact O(1) cached height reads against naive recursive subtree visits.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-300">
                        Nodes: <strong>{insertedKeys.length}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-300">
                        Height: <strong>{nodeHeight(avlRoot)}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-emerald-500/30 text-emerald-300">
                        Cached Reads: <strong>{totalCachedReads}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-rose-500/30 text-rose-300">
                        Naive Visits: <strong>{totalNaiveVisits}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center gap-2">
                    <form
                      onSubmit={handleInsertSubmit}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="number"
                        value={inputKey}
                        onChange={(e) => setInputKey(e.target.value)}
                        placeholder="Key (e.g. 25)"
                        className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer"
                      >
                        + Insert Key
                      </button>
                    </form>

                    <button
                      type="button"
                      onClick={() => loadPreset([10, 20, 30])}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-sky-300 transition cursor-pointer"
                    >
                      Preset: 10,20,30 (RR)
                    </button>
                    <button
                      type="button"
                      onClick={() => loadPreset([30, 10, 20])}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-amber-300 transition cursor-pointer"
                    >
                      Preset: 30,10,20 (LR)
                    </button>
                    <button
                      type="button"
                      onClick={() => loadPreset([10, 20, 30, 40, 50, 60, 70])}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-300 transition cursor-pointer"
                    >
                      Preset: 10..70 (7 Nodes)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        loadPreset([50, 25, 75, 10, 35, 60, 90, 5, 15, 30, 40])
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-indigo-300 transition cursor-pointer"
                    >
                      Preset: 11-Node AVL
                    </button>
                    <button
                      type="button"
                      onClick={handleResetTree}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 transition cursor-pointer"
                    >
                      Clear Tree
                    </button>
                  </div>

                  {/* Live SVG Tree Canvas */}
                  <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 overflow-x-auto">
                    {treeLayout.nodes.length === 0 ? (
                      <div className="h-36 flex items-center justify-center text-xs font-mono text-slate-500">
                        Tree is empty. Insert a key or choose a preset sequence above.
                      </div>
                    ) : (
                      <svg
                        viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`}
                        className="w-full max-h-72 mx-auto"
                      >
                        {treeLayout.edges.map((edge, idx) => (
                          <line
                            key={idx}
                            x1={edge.from.x}
                            y1={edge.from.y}
                            x2={edge.to.x}
                            y2={edge.to.y}
                            stroke="#334155"
                            strokeWidth="2"
                          />
                        ))}
                        {treeLayout.nodes.map((node) => {
                          const isLast =
                            lastStats && lastStats.lastKey === node.key;
                          const bfColor =
                            node.bf === 0
                              ? "#34d399"
                              : Math.abs(node.bf) === 1
                              ? "#38bdf8"
                              : "#fb7185";
                          return (
                            <g key={node.key}>
                              <circle
                                cx={node.x}
                                cy={node.y}
                                r="20"
                                fill={isLast ? "#083344" : "#0f172a"}
                                stroke={isLast ? "#22d3ee" : bfColor}
                                strokeWidth={isLast ? "2.5" : "2"}
                              />
                              <text
                                x={node.x}
                                y={node.y + 4}
                                textAnchor="middle"
                                fill="#f8fafc"
                                fontSize="12"
                                fontWeight="bold"
                                fontFamily="monospace"
                              >
                                {node.key}
                              </text>
                              <text
                                x={node.x}
                                y={node.y + 32}
                                textAnchor="middle"
                                fill="#94a3b8"
                                fontSize="9.5"
                                fontFamily="monospace"
                              >
                                h:{node.height} bf:{node.bf}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    )}
                  </div>

                  {/* Step Telemetry & Scale-Up Comparison */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
                    <div className="lg:col-span-7 bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-1.5 font-mono">
                      <div className="text-cyan-300 font-bold">
                        Last Operation Trace:
                      </div>
                      {!lastStats ? (
                        <div className="text-slate-500">
                          No insertions recorded yet.
                        </div>
                      ) : lastStats.duplicate ? (
                        <div className="text-amber-300">
                          Key {lastStats.lastKey} already exists → returned early (0 new nodes, heights preserved).
                        </div>
                      ) : (
                        <>
                          <div className="text-slate-300">
                            Inserted{" "}
                            <span className="text-cyan-300">
                              {lastStats.lastKey}
                            </span>{" "}
                            → Cached reads:{" "}
                            <span className="text-emerald-300">
                              {lastStats.cachedReads}
                            </span>{" "}
                            vs Naive recursive visits:{" "}
                            <span className="text-rose-300">
                              {lastStats.naiveVisits}
                            </span>
                          </div>
                          {lastStats.rotations.length > 0 ? (
                            lastStats.rotations.map((msg, idx) => (
                              <div key={idx} className="text-amber-300">
                                ↻ {msg}
                              </div>
                            ))
                          ) : (
                            <div className="text-emerald-300">
                              ✓ All ancestors stayed within |BF| &lt;= 1 (no rotation needed).
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="lg:col-span-5 bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-sky-300">
                          Scale-Up C Benchmark (Sorted 1..N)
                        </span>
                        <div className="flex gap-1">
                          {BENCHMARK_ROWS.map((row) => (
                            <button
                              key={row.n}
                              type="button"
                              onClick={() => setSelectedBenchN(row.n)}
                              className={`px-1.5 py-0.5 rounded text-[10px] font-mono border cursor-pointer ${
                                selectedBenchN === row.n
                                  ? "bg-cyan-950 border-cyan-400 text-cyan-200"
                                  : "bg-slate-950 border-slate-800 text-slate-400"
                              }`}
                            >
                              {row.n}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="font-mono text-[11px] space-y-1 text-slate-300">
                        <div>
                          Tree Height:{" "}
                          <span className="text-cyan-300">{activeBench.h}</span>{" "}
                          | Slowdown:{" "}
                          <span className="text-rose-300 font-bold">
                            {activeBench.ratio}
                          </span>
                        </div>
                        <div className="text-emerald-300">
                          Cached O(1) Reads: {activeBench.cached.toLocaleString()}
                        </div>
                        <div className="text-rose-300">
                          Naive O(N) Visits: {activeBench.naive.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ================================================================ */}
        {/* PRESERVED 25 PRACTICAL LAB PROJECTS TEMPLATE                     */}
        {/* ================================================================ */}
        <CProjectAnswerTemplateEnhanced data={enhancedData} />

        {/* ================================================================ */}
        {/* MECHANICS, CORNER CASES, COMPLEXITY, C DEMO, MCQS, NOTE, MENTOR  */}
        {/* ================================================================ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-10">
          {/* MECHANICS & CORNER CASES */}
          <section ref={addRef} className="reveal-section space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <span>⚙️</span> AVL Height-Tracking Mechanics &amp; Corner Cases
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-emerald-400">
                  1. O(1) Cached Height &amp; Bottom-Up Unwinding
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every recursive frame in{" "}
                  <code className="font-mono text-cyan-300">insert_avl()</code>{" "}
                  returns along a path of length{" "}
                  <code className="font-mono">h &lt; 1.44 log2(N + 2)</code>.
                  Because each node already caches{" "}
                  <code className="font-mono text-emerald-300">height</code>,
                  recomputing{" "}
                  <code className="font-mono">
                    1 + max(h(left), h(right))
                  </code>{" "}
                  and checking{" "}
                  <code className="font-mono">BF = h(left) - h(right)</code>{" "}
                  touches only 2 child pointers in constant O(1) time.
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-rose-400">
                  2. Why Naive Dynamic Recalc Degrades to O(N²)
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Calling recursive{" "}
                  <code className="font-mono text-rose-300">calcHeight()</code>{" "}
                  on an ancestor near the root traverses all{" "}
                  <code className="font-mono">N</code> nodes beneath it. Summing
                  subtree sizes along the ancestor chain gives{" "}
                  <code className="font-mono">1 + 3 + 7 + ... + N = O(N)</code>{" "}
                  per insertion—turning N sequential inserts into an{" "}
                  <strong className="text-rose-300">O(N²)</strong> bottleneck.
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-amber-400">
                  3. Corner Case: Child Height Before Parent on Rotation
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  In{" "}
                  <code className="font-mono text-cyan-300">
                    right_rotate(y)
                  </code>
                  ,{" "}
                  <code className="font-mono">y</code> drops below{" "}
                  <code className="font-mono">x</code>. Update{" "}
                  <code className="font-mono text-emerald-300">
                    y-&gt;height
                  </code>{" "}
                  first, then{" "}
                  <code className="font-mono text-emerald-300">
                    x-&gt;height
                  </code>
                  . Reversing those two lines reads{" "}
                  <code className="font-mono">y</code>&apos;s stale pre-rotation
                  height and corrupts ancestor Balance Factors!
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-sky-400">
                  4. Corner Case: NULL Conventions &amp; Struct Alignment
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Never mix{" "}
                  <code className="font-mono">height(NULL) = 0</code> (leaf =
                  1) with{" "}
                  <code className="font-mono">height(NULL) = -1</code> (leaf =
                  0). Group{" "}
                  <code className="font-mono text-cyan-300">
                    int key; int height;
                  </code>{" "}
                  side-by-side before{" "}
                  <code className="font-mono">left/right</code> pointers so 64-bit
                  LP64 compiles to 24 bytes with zero padding instead of 32 bytes.
                </p>
              </div>
            </div>

            {/* Complexity Comparison Table */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
              <h3 className="text-base sm:text-lg font-bold text-cyan-300 mb-4">
                Complexity &amp; Memory Tradeoff Summary
              </h3>
              <table className="w-full text-xs text-left border-collapse border border-slate-800 font-mono">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="p-3 border border-slate-800">Strategy</th>
                    <th className="p-3 border border-slate-800">BF Check</th>
                    <th className="p-3 border border-slate-800">Single Insert</th>
                    <th className="p-3 border border-slate-800">N Inserts Total</th>
                    <th className="p-3 border border-slate-800">Extra Node State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr className="bg-slate-900/40">
                    <td className="p-3 font-bold text-emerald-300">
                      Cached node-&gt;height (Standard)
                    </td>
                    <td className="p-3 text-emerald-400">O(1)</td>
                    <td className="p-3 text-emerald-400">O(log N)</td>
                    <td className="p-3 text-emerald-400">O(N log N)</td>
                    <td className="p-3">4 bytes (int height)</td>
                  </tr>
                  <tr className="bg-slate-900/20">
                    <td className="p-3 font-bold text-rose-300">
                      Dynamic recalc_height() (Naive)
                    </td>
                    <td className="p-3 text-rose-400">O(N)</td>
                    <td className="p-3 text-rose-400">O(N)</td>
                    <td className="p-3 text-rose-400">O(N²)</td>
                    <td className="p-3">0 bytes</td>
                  </tr>
                  <tr className="bg-slate-900/40">
                    <td className="p-3 font-bold text-sky-300">
                      2-Bit Balance Factor (-1, 0, +1)
                    </td>
                    <td className="p-3 text-sky-400">O(1)</td>
                    <td className="p-3 text-sky-400">O(log N)</td>
                    <td className="p-3 text-sky-400">O(N log N)</td>
                    <td className="p-3">1 byte / 2 bits (trickier rules)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* RUNNABLE C BENCHMARK */}
          <section ref={addRef} className="reveal-section space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable C Benchmark: Cached{" "}
              <code className="font-mono text-emerald-300">node-&gt;height</code>{" "}
              vs Naive Recalculation
            </h2>
            <EditableCCodeBlock
              code={demoCode}
              initialCode={demoCode}
              title="ClassroomLabDialogueSukantaSirDemo.c"
            />
          </section>

          {/* 25 DOMAIN MCQS / FAQS */}
          <section ref={addRef} className="reveal-section">
            <FAQTemplate
              questions={questions}
              title="Topic 10 Mastery Check: 30 AVL Height & Tree Lab Questions"
              subtitle="Test your understanding of cached node->height, rotation update ordering, struct padding, and the 25 Tree/BST/AVL projects"
            />
          </section>

          {/* PRINTABLE STUDY NOTE */}
          <section ref={addRef} className="reveal-section">
            <PlainTextPrint
              content={noteText}
              title="Topic 10 Printable Study Note: AVL Height Tracking vs Dynamic Recalculation"
              downloadFileName="DSA_Module2_Topic10_AVL_Height_Tracking_Note.txt"
            />
          </section>

          {/* MENTOR CARD */}
          <section ref={addRef} className="reveal-section">
            <TeacherSukantaHui
              topicName="AVL Height Tracking vs Dynamic Recalculation"
              mentorAdvice="Never pay an O(N) traversal tax for a property you can maintain in O(1) at every node. Keep your height(NULL) convention consistent, always update the lowered child's height before the risen parent's height during rotations, and free every tree node in postorder!"
            />
          </section>
        </div>
      </div>
    </>
  );
}
