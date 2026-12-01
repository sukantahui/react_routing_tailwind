import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic8_files/topic8_questions";
import noteText from "./topic8_files/topic8_note.txt?raw";
import demoCode from "./topic8_files/TreeSerializationDeserializatiDemo.c?raw";

// ============================================================================
// Preset Tree Definitions & Helpers
// ============================================================================
const mk = (id, val, left = null, right = null) => ({ id, val, left, right });

const TREE_PRESETS = {
  balanced_asym: {
    label: "Asymmetric Tree (6 nodes)",
    badge: "Balanced + Gap",
    build: () =>
      mk(
        "n40",
        40,
        mk("n20", 20, mk("n10", 10), mk("n30", 30)),
        mk("n60", 60, null, mk("n70", 70))
      ),
  },
  zigzag: {
    label: "Single-Child Zig-Zag",
    badge: "Ambiguity Killer",
    build: () =>
      mk(
        "n10",
        10,
        mk("n20", 20, null, mk("n30", 30, mk("n40", 40), null)),
        null
      ),
  },
  neg_dup: {
    label: "Negative & Duplicate Keys",
    badge: "Sentinel Safety",
    build: () =>
      mk(
        "r1",
        -15,
        mk("l1", 25, null, mk("lr1", 25)),
        mk("r2", -15)
      ),
  },
  skewed: {
    label: "Right-Skewed Chain",
    badge: "O(N) Linear",
    build: () =>
      mk("s1", 1, null, mk("s2", 2, null, mk("s3", 3, null, mk("s4", 4)))),
  },
  single: {
    label: "Single Root Node",
    badge: "Base Case",
    build: () => mk("only", 42),
  },
  empty: {
    label: "Empty Tree (NULL)",
    badge: "0 Nodes",
    build: () => null,
  },
};

const countRealNodes = (node) => {
  if (!node) return 0;
  return 1 + countRealNodes(node.left) + countRealNodes(node.right);
};

// Build display tree where every confirmed NULL pointer becomes a '#' sentinel box
const buildDisplayTree = (node, mode = "full", parentId = "root", side = "root", depth = 0) => {
  if (!node) {
    return {
      id: `${parentId}-${side}-null`,
      isNull: true,
      label: "#",
      depth,
      side,
      left: null,
      right: null,
    };
  }

  const showLeftNull = mode === "full" || node.leftDone;
  const showRightNull = mode === "full" || node.rightDone;

  const leftChild = node.left
    ? buildDisplayTree(node.left, mode, node.id, "L", depth + 1)
    : showLeftNull
    ? {
        id: `${node.id}-L-null`,
        isNull: true,
        label: "#",
        depth: depth + 1,
        side: "L",
        left: null,
        right: null,
      }
    : {
        id: `${node.id}-L-pending`,
        isPending: true,
        label: "?",
        depth: depth + 1,
        side: "L",
        left: null,
        right: null,
      };

  const rightChild = node.right
    ? buildDisplayTree(node.right, mode, node.id, "R", depth + 1)
    : showRightNull
    ? {
        id: `${node.id}-R-null`,
        isNull: true,
        label: "#",
        depth: depth + 1,
        side: "R",
        left: null,
        right: null,
      }
    : {
        id: `${node.id}-R-pending`,
        isPending: true,
        label: "?",
        depth: depth + 1,
        side: "R",
        left: null,
        right: null,
      };

  return {
    id: node.id,
    isNull: false,
    isPending: false,
    val: node.val,
    memAddr: node.memAddr || `0x${(0x2400 + Math.abs(node.val) * 16).toString(16)}`,
    depth,
    side,
    left: leftChild,
    right: rightChild,
  };
};

// In-order X layout guarantees zero overlapping circles or '#' sentinel boxes
const layoutDisplayTree = (displayRoot, width = 840, height = 370) => {
  if (!displayRoot) return { nodes: [], edges: [], maxDepth: 0 };

  const ordered = [];
  let maxDepth = 0;

  const collect = (n) => {
    if (!n) return;
    collect(n.left);
    ordered.push(n);
    if (n.depth > maxDepth) maxDepth = n.depth;
    collect(n.right);
  };
  collect(displayRoot);

  const padX = 44;
  const usableW = width - padX * 2;
  const count = ordered.length;
  const stepX = usableW / Math.max(count, 1);

  const topPad = 42;
  const bottomPad = 42;
  const yStep = maxDepth === 0 ? 0 : Math.min(72, (height - topPad - bottomPad) / maxDepth);

  const posMap = new Map();
  ordered.forEach((n, idx) => {
    const x = count === 1 ? width / 2 : padX + (idx + 0.5) * stepX;
    const y = topPad + n.depth * yStep;
    posMap.set(n.id, { ...n, x, y });
  });

  const edges = [];
  const buildEdges = (n) => {
    if (!n) return;
    const p = posMap.get(n.id);
    if (n.left) {
      const c = posMap.get(n.left.id);
      edges.push({
        id: `${n.id}->${n.left.id}`,
        fromId: n.id,
        toId: n.left.id,
        x1: p.x,
        y1: p.y,
        x2: c.x,
        y2: c.y,
        isNullEdge: Boolean(n.left.isNull),
        isPendingEdge: Boolean(n.left.isPending),
        branch: "L",
      });
      buildEdges(n.left);
    }
    if (n.right) {
      const c = posMap.get(n.right.id);
      edges.push({
        id: `${n.id}->${n.right.id}`,
        fromId: n.id,
        toId: n.right.id,
        x1: p.x,
        y1: p.y,
        x2: c.x,
        y2: c.y,
        isNullEdge: Boolean(n.right.isNull),
        isPendingEdge: Boolean(n.right.isPending),
        branch: "R",
      });
      buildEdges(n.right);
    }
  };
  buildEdges(displayRoot);

  return {
    nodes: Array.from(posMap.values()),
    edges,
    maxDepth,
  };
};

// ============================================================================
// Step Generators: Preorder + '#' Serialize & Deserialize
// ============================================================================
const buildSerializeSteps = (root) => {
  const displayRoot = buildDisplayTree(root, "full");
  const steps = [
    {
      activeId: null,
      visitedIds: [],
      emittedTokens: [],
      lastToken: null,
      lastKind: null,
      callStack: ["serializePreorder(root, &stream)"],
      codeLine: "char *stream = serializePreorder(root);",
      message: "Initialized empty output stream. Click 'Serialize Step' to visit Root → Left → Right.",
      isComplete: false,
    },
  ];

  const tokens = [];
  const visited = [];

  const walk = (dNode, stack, parentDesc) => {
    if (dNode.isNull) {
      const nextTokens = [...tokens, "#"];
      tokens.push("#");
      const nextVisited = [...visited, dNode.id];
      visited.push(dNode.id);
      steps.push({
        activeId: dNode.id,
        visitedIds: nextVisited,
        emittedTokens: nextTokens,
        lastToken: "#",
        lastKind: "null",
        callStack: [...stack, `serialize(NULL) → emit "#"`],
        codeLine: `if (root == NULL) { sbAppendStr(sb, "#"); return; }`,
        message: `${parentDesc} is NULL. Emitted '#' sentinel marker to lock the missing branch.`,
        isComplete: false,
      });
      return;
    }

    const tok = String(dNode.val);
    const nextTokens = [...tokens, tok];
    tokens.push(tok);
    const nextVisited = [...visited, dNode.id];
    visited.push(dNode.id);
    const frame = `serialize(${dNode.val})`;
    const nextStack = [...stack, frame];

    steps.push({
      activeId: dNode.id,
      visitedIds: nextVisited,
      emittedTokens: nextTokens,
      lastToken: tok,
      lastKind: "node",
      callStack: nextStack,
      codeLine: `sbAppendInt(sb, ${dNode.val}); // then left, then right`,
      message: `Visited node ${dNode.val} (${dNode.memAddr}). Appended "${tok}" to stream; descending LEFT next.`,
      isComplete: false,
    });

    walk(dNode.left, nextStack, `Left child of ${dNode.val}`);
    walk(dNode.right, nextStack, `Right child of ${dNode.val}`);
  };

  walk(displayRoot, [], "Root pointer");

  if (steps.length > 1) {
    const last = steps[steps.length - 1];
    steps[steps.length - 1] = {
      ...last,
      isComplete: true,
      message: `${last.message} Stream complete (${tokens.length} tokens emitted)!`,
    };
  }

  return { displayRoot, steps, finalTokens: tokens };
};

const cloneWorkingTree = (node) => {
  if (!node) return null;
  return {
    id: node.id,
    val: node.val,
    memAddr: node.memAddr,
    leftDone: node.leftDone,
    rightDone: node.rightDone,
    left: cloneWorkingTree(node.left),
    right: cloneWorkingTree(node.right),
  };
};

const buildDeserializeSteps = (rawStream) => {
  const tokens = rawStream
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (tokens.length === 0) {
    return {
      tokens: [],
      steps: [
        {
          cursorIdx: -1,
          tree: null,
          activeId: null,
          activeNullId: null,
          callStack: [],
          codeLine: `// Empty input string`,
          message: "Enter a comma-separated Preorder + '#' stream (e.g., 40,20,10,#,#,30,#,#,60,#,70,#,#).",
          isError: true,
          isComplete: false,
        },
      ],
    };
  }

  const steps = [
    {
      cursorIdx: -1,
      tree: null,
      activeId: null,
      activeNullId: null,
      callStack: ["deserializePreorder(&cursor)"],
      codeLine: `const char *cursor = stream; TreeNode *root = deserialize(&cursor);`,
      message: `Stream loaded (${tokens.length} tokens). Click 'Deserialize Step' to read token [0] ("${tokens[0]}").`,
      isError: false,
      isComplete: false,
    },
  ];

  let idx = 0;
  let workingRoot = null;
  let aborted = false;

  const parseSubtree = (parentNode, side, stack, parentDesc) => {
    if (aborted) return null;

    if (idx >= tokens.length) {
      aborted = true;
      steps.push({
        cursorIdx: tokens.length - 1,
        tree: null,
        activeId: null,
        activeNullId: null,
        callStack: [...stack, "ERROR: unexpected EOF"],
        codeLine: `if (**cursor == '\\0') { *ok = false; freeTree(&node); return NULL; }`,
        message: `Stream ended unexpectedly while expecting ${parentDesc}! Partial heap nodes freed cleanly.`,
        isError: true,
        isComplete: false,
      });
      return null;
    }

    const currIdx = idx++;
    const tok = tokens[currIdx];

    if (tok === "#") {
      if (parentNode) {
        if (side === "left") parentNode.leftDone = true;
        else parentNode.rightDone = true;
      }
      const nullId = parentNode
        ? `${parentNode.id}-${side === "left" ? "L" : "R"}-null`
        : "root-root-null";

      steps.push({
        cursorIdx: currIdx,
        tree: cloneWorkingTree(workingRoot),
        activeId: null,
        activeNullId: nullId,
        callStack: [...stack, `read "#" → return NULL`],
        codeLine: `if (**cursor == '#') { advance(cursor); return NULL; }`,
        message: `Token [${currIdx}] = "#". Returned NULL for ${parentDesc}; backtracking to parent.`,
        isError: false,
        isComplete: false,
      });
      return null;
    }

    if (!/^-?\d+$/.test(tok)) {
      aborted = true;
      steps.push({
        cursorIdx: currIdx,
        tree: null,
        activeId: null,
        activeNullId: null,
        callStack: [...stack, `ERROR: invalid token "${tok}"`],
        codeLine: `// Invalid token "${tok}" rejected by strtol guard`,
        message: `Invalid token "${tok}" at index [${currIdx}]. Expected integer or '#'. Partial tree freed.`,
        isError: true,
        isComplete: false,
      });
      return null;
    }

    const num = parseInt(tok, 10);
    const node = {
      id: `rb-${currIdx}`,
      val: num,
      memAddr: `0x${(0x4100 + currIdx * 24).toString(16)}`,
      leftDone: false,
      rightDone: false,
      left: null,
      right: null,
    };

    if (!parentNode) {
      workingRoot = node;
    } else if (side === "left") {
      parentNode.left = node;
      parentNode.leftDone = true;
    } else {
      parentNode.right = node;
      parentNode.rightDone = true;
    }

    const frame = `build(${num})`;
    const nextStack = [...stack, frame];

    steps.push({
      cursorIdx: currIdx,
      tree: cloneWorkingTree(workingRoot),
      activeId: node.id,
      activeNullId: null,
      callStack: nextStack,
      codeLine: `TreeNode *n = createNode(${num}); // ${node.memAddr}`,
      message: `Token [${currIdx}] = "${tok}". Allocated TreeNode(${num}) at ${node.memAddr}, linked to ${parentDesc}. Building LEFT child next.`,
      isError: false,
      isComplete: false,
    });

    node.left = parseSubtree(node, "left", nextStack, `left child of ${num}`);
    if (!aborted) {
      node.leftDone = true;
      node.right = parseSubtree(node, "right", nextStack, `right child of ${num}`);
      if (!aborted) {
        node.rightDone = true;
      }
    }
    return node;
  };

  parseSubtree(null, "root", [], "root pointer");

  if (!aborted && idx < tokens.length) {
    steps.push({
      cursorIdx: idx,
      tree: null,
      activeId: null,
      activeNullId: null,
      callStack: [`ERROR: trailing token "${tokens[idx]}"`],
      codeLine: `if (*cursor != '\\0') { freeTree(&root); return NULL; }`,
      message: `Malformed stream: root finished at index [${idx - 1}], leaving unconsumed token "${tokens[idx]}". Freed partial tree.`,
      isError: true,
      isComplete: false,
    });
  } else if (!aborted) {
    const last = steps[steps.length - 1];
    steps[steps.length - 1] = {
      ...last,
      isComplete: true,
      message: `${last.message} Deserialization complete! All ${countRealNodes(workingRoot)} nodes reconstructed cleanly.`,
    };
  }

  return { tokens, steps };
};

// ============================================================================
// Main Topic 8 Component
// ============================================================================
export default function Topic8() {
  const sectionRefs = useRef([]);

  // Visualizer Controls
  const [presetKey, setPresetKey] = useState("balanced_asym");
  const [mode, setMode] = useState("serialize"); // "serialize" | "deserialize"
  const [serStepIdx, setSerStepIdx] = useState(0);
  const [desStepIdx, setDesStepIdx] = useState(0);
  const [streamInput, setStreamInput] = useState("40,20,10,#,#,30,#,#,60,#,70,#,#");
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Reveal Observer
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

  // Build Serialize Simulation Data
  const sourceTree = useMemo(() => TREE_PRESETS[presetKey].build(), [presetKey]);
  const serSim = useMemo(() => buildSerializeSteps(sourceTree), [sourceTree]);
  const currentSerStep = serSim.steps[Math.min(serStepIdx, serSim.steps.length - 1)];

  // Build Deserialize Simulation Data
  const desSim = useMemo(() => buildDeserializeSteps(streamInput), [streamInput]);
  const currentDesStep = desSim.steps[Math.min(desStepIdx, desSim.steps.length - 1)];

  // Compute Active SVG Layout
  const activeDisplayTree = useMemo(() => {
    if (mode === "serialize") {
      return serSim.displayRoot;
    }
    if (!currentDesStep.tree) {
      if (currentDesStep.cursorIdx >= 0 && desSim.tokens[0] === "#" && !currentDesStep.isError) {
        return buildDisplayTree(null, "full");
      }
      return null;
    }
    return buildDisplayTree(currentDesStep.tree, "partial");
  }, [mode, serSim.displayRoot, currentDesStep, desSim.tokens]);

  const svgLayout = useMemo(() => layoutDisplayTree(activeDisplayTree), [activeDisplayTree]);

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const total = mode === "serialize" ? serSim.steps.length : desSim.steps.length;
    const curr = mode === "serialize" ? serStepIdx : desStepIdx;
    if (curr >= total - 1) {
      setIsAutoPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      if (mode === "serialize") {
        setSerStepIdx((p) => Math.min(p + 1, serSim.steps.length - 1));
      } else {
        setDesStepIdx((p) => Math.min(p + 1, desSim.steps.length - 1));
      }
    }, 850);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, mode, serStepIdx, desStepIdx, serSim.steps.length, desSim.steps.length]);

  const handleSelectPreset = (key) => {
    setIsAutoPlaying(false);
    setPresetKey(key);
    setSerStepIdx(0);
    const nextTree = TREE_PRESETS[key].build();
    const nextSer = buildSerializeSteps(nextTree);
    setStreamInput(nextSer.finalTokens.join(","));
    setDesStepIdx(0);
  };

  const handleModeChange = (nextMode) => {
    setIsAutoPlaying(false);
    setMode(nextMode);
  };

  const handleSerializeStep = () => {
    setIsAutoPlaying(false);
    setSerStepIdx((p) => Math.min(p + 1, serSim.steps.length - 1));
  };

  const handleDeserializeStep = () => {
    setIsAutoPlaying(false);
    setDesStepIdx((p) => Math.min(p + 1, desSim.steps.length - 1));
  };

  const handleSendToDeserializer = () => {
    setIsAutoPlaying(false);
    setStreamInput(serSim.finalTokens.join(","));
    setDesStepIdx(0);
    setMode("deserialize");
  };

  const nodeCount = countRealNodes(sourceTree);
  const activeStep = mode === "serialize" ? currentSerStep : currentDesStep;
  const totalSteps = mode === "serialize" ? serSim.steps.length : desSim.steps.length;
  const currentStepNum = mode === "serialize" ? serStepIdx : desStepIdx;

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes pulseRing {
          0%, 100% { stroke-opacity: 1; }
          50% { stroke-opacity: 0.45; }
        }
        .active-pulse {
          animation: pulseRing 1.3s ease-in-out infinite;
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Segment 2 · Topic 8</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Tree Serialization &amp; Deserialization: Encoding binary trees to text streams and reconstructing pointer hierarchies
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Learn how to flatten scattered heap-allocated C <code className="text-cyan-300 font-mono">TreeNode</code> pointers into an unambiguous linear stream using <code className="text-amber-300 font-mono">#</code> NULL sentinels—and rebuild the exact same tree topology on any machine.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-204</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY + TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Flat-Packing a 3D Tree Into a 1D Wire
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Analogy &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                  <span>📦</span> Plain-English Analogy: Shipping a Custom LEGO Sculpture Across Cities
                </h3>
                <p className="text-sm text-slate-300">
                  Suppose you built an intricate branching LEGO sculpture on your desk in Barrackpore and want to send an exact replica to a friend in Delhi. You cannot mail the empty air between bricks, and in C, a tree&apos;s <code className="text-cyan-300 font-mono">left</code> and <code className="text-cyan-300 font-mono">right</code> links are just temporary desk coordinates (RAM addresses like <code className="text-sky-300 font-mono">0x55a8f0</code>) that make zero sense on your friend&apos;s desk!
                </p>
                <p className="text-sm text-slate-300">
                  Instead, you write a strict <strong className="text-cyan-300">Preorder packing list</strong>: starting at the top brick, record its number, pack everything on its left peg, then pack everything on its right peg—and whenever a peg is empty, drop in a <strong className="text-amber-300 font-mono">#</strong> foam spacer meaning &ldquo;nothing goes on this peg!&rdquo; Your friend in Delhi reads that single line of instructions from left to right and re-bolts fresh bricks back into the <em>exact</em> same 3D shape.
                </p>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Classroom Discussion: Swadeep, Tuhina, Abhronila &amp; Debangshu
                </h3>
                <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong>{" "}
                    <em>&ldquo;Sir, why can&apos;t we just save the Preorder numbers like <code className="text-cyan-300">10, 20, 30</code> without cluttering the file with <code className="text-amber-300">#</code> symbols?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&ldquo;Great question, Swadeep! Draw two trees on the board: Tree A has <code className="text-slate-200">10 → left(20) → left(30)</code>, while Tree B has <code className="text-slate-200">10 → left(20) → right(30)</code>. Both print <code className="text-cyan-300">10, 20, 30</code>! Without <code className="text-amber-300">#</code> markers telling us where each child is NULL, the structural blueprint is lost forever.&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-sky-300">Tuhina:</strong>{" "}
                    <em>&ldquo;Wait—I just counted the <code className="text-amber-300">#</code> markers on three different trees, and a 6-node tree always gave 7 markers, while a 4-node tree gave 5! Is it ALWAYS <code className="text-emerald-300">N + 1</code>?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&ldquo;Spot on, Tuhina! Every node owns 2 pointer slots (<code className="text-slate-200">2N</code> total). Every node except the root has 1 incoming parent edge (<code className="text-slate-200">N - 1</code> non-null pointers). Subtracting gives <code className="text-emerald-300">2N - (N - 1) = N + 1</code> NULL pointers—so every serialized stream contains exactly <code className="text-emerald-300">2N + 1</code> tokens.&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Abhronila:</strong>{" "}
                    <em>&ldquo;Then does Inorder + <code className="text-amber-300">#</code> also work to rebuild any binary tree?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&ldquo;Careful trap! Try <code className="text-slate-200">1 → right(2)</code> and <code className="text-slate-200">2 → left(1)</code>. Both give the exact same Inorder + <code className="text-amber-300">#</code> stream: <code className="text-rose-300">#, 1, #, 2, #</code>! Preorder + <code className="text-amber-300">#</code> works because the very first token is always the root of the current subtree.&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-purple-300">Debangshu:</strong>{" "}
                    <em>&ldquo;And when writing <code className="text-cyan-300">deserialize</code> in C, why did you pass <code className="text-cyan-300">const char **cursor</code> instead of a normal <code className="text-slate-200">int index</code>?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&ldquo;Because if you pass <code className="text-slate-200">index</code> by value, the left subtree&apos;s recursive calls advance their local copies and throw the new position away on return—so <code className="text-slate-200">node-&gt;right</code> would re-read the left subtree&apos;s tokens! Passing a pointer lets left and right subtrees share one forward-moving stream cursor.&rdquo;</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE PREORDER + '#' SERIALIZATION & DESERIALIZATION STEPPER */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-5">
            {/* Header & Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Preorder + &apos;#&apos; Null-Marker Serialization &amp; Deserialization Stepper
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Observe every pointer slot (including NULL &apos;#&apos; sentinels) encode into a text stream and reconstruct back into heap nodes
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => handleModeChange("serialize")}
                  className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                    mode === "serialize"
                      ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  1. Serialize (Tree → Stream)
                </button>
                <button
                  onClick={() => handleModeChange("deserialize")}
                  className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                    mode === "deserialize"
                      ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  2. Deserialize (Stream → Tree)
                </button>
              </div>
            </div>

            {/* Preset Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 mr-1">Tree Preset:</span>
              {Object.entries(TREE_PRESETS).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => handleSelectPreset(key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                    presetKey === key
                      ? "bg-cyan-600/25 border-cyan-400 text-cyan-200 font-bold"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {info.label}
                </button>
              ))}
            </div>

            {/* Mode-Specific Controls */}
            {mode === "serialize" ? (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleSerializeStep}
                    disabled={serStepIdx >= serSim.steps.length - 1}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer"
                  >
                    ⏭️ Serialize Step
                  </button>
                  <button
                    onClick={() => setIsAutoPlaying((p) => !p)}
                    className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                      isAutoPlaying
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-700/60"
                    }`}
                  >
                    {isAutoPlaying ? "⏸️ Pause" : "▶️ Auto Play"}
                  </button>
                  <button
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setSerStepIdx(serSim.steps.length - 1);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer"
                  >
                    ⏭ Serialize All
                  </button>
                  <button
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setSerStepIdx(0);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                {currentSerStep.isComplete && (
                  <button
                    onClick={handleSendToDeserializer}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-emerald-300 text-xs font-mono font-bold transition-all cursor-pointer"
                  >
                    Rebuild This Stream in Deserializer →
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-xs font-mono text-slate-400">Token Stream:</label>
                  <input
                    type="text"
                    value={streamInput}
                    onChange={(e) => {
                      setIsAutoPlaying(false);
                      setStreamInput(e.target.value);
                      setDesStepIdx(0);
                    }}
                    placeholder="e.g. 40,20,10,#,#,30,#,#,60,#,70,#,#"
                    className="flex-1 min-w-[220px] bg-slate-900 border border-slate-700 focus:border-emerald-400 focus:outline-none rounded-lg px-3 py-1.5 text-xs font-mono text-emerald-300"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleDeserializeStep}
                    disabled={desStepIdx >= desSim.steps.length - 1}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer"
                  >
                    🔨 Deserialize Step
                  </button>
                  <button
                    onClick={() => setIsAutoPlaying((p) => !p)}
                    className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                      isAutoPlaying
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/60"
                    }`}
                  >
                    {isAutoPlaying ? "⏸️ Pause" : "▶️ Auto Play"}
                  </button>
                  <button
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setDesStepIdx(desSim.steps.length - 1);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer"
                  >
                    ⚡ Rebuild All
                  </button>
                  <button
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setDesStepIdx(0);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer"
                  >
                    Reset Rebuild
                  </button>
                </div>
              </div>
            )}

            {/* Telemetry Pill Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span className="text-slate-400 block text-[10px] uppercase">Step Progress</span>
                <strong className="text-cyan-300 text-sm">
                  {currentStepNum} / {totalSteps - 1}
                </strong>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span className="text-slate-400 block text-[10px] uppercase">Invariant (N → N+1)</span>
                <strong className="text-emerald-300 text-sm">
                  {mode === "serialize"
                    ? `${nodeCount} nodes → ${nodeCount + 1} '#'`
                    : `${desSim.tokens.filter((t) => t !== "#").length} vals, ${desSim.tokens.filter((t) => t === "#").length} '#'`}
                </strong>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span className="text-slate-400 block text-[10px] uppercase">
                  {mode === "serialize" ? "Tokens Emitted" : "Stream Cursor"}
                </span>
                <strong className="text-amber-300 text-sm">
                  {mode === "serialize"
                    ? `${currentSerStep.emittedTokens.length} / ${serSim.finalTokens.length}`
                    : currentDesStep.cursorIdx < 0
                    ? "Start (-1)"
                    : `idx [${currentDesStep.cursorIdx}] = "${desSim.tokens[currentDesStep.cursorIdx] ?? ""}"`}
                </strong>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span className="text-slate-400 block text-[10px] uppercase">Active C Stack Depth</span>
                <strong className="text-sky-300 text-sm">{activeStep.callStack.length} frames</strong>
              </div>
            </div>

            {/* Live SVG Tree Canvas + Call Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* SVG Canvas */}
              <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between min-h-[370px] shadow-inner">
                {svgLayout.nodes.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-2">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-dashed border-emerald-500/40 flex items-center justify-center text-2xl">
                      🌱
                    </div>
                    <p className="text-sm font-mono text-slate-400">
                      {currentDesStep.isError
                        ? "Stream aborted — heap nodes freed (root == NULL)."
                        : "Heap is currently empty (root == NULL). Click 'Deserialize Step' to allocate nodes!"}
                    </p>
                  </div>
                ) : (
                  <svg viewBox="0 0 840 370" className="w-full h-auto max-h-[380px] select-none">
                    {/* Edges */}
                    {svgLayout.edges.map((edge) => {
                      const isTargetActive =
                        mode === "serialize"
                          ? currentSerStep.activeId === edge.toId
                          : currentDesStep.activeId === edge.toId ||
                            currentDesStep.activeNullId === edge.toId;
                      return (
                        <g key={edge.id}>
                          <line
                            x1={edge.x1}
                            y1={edge.y1}
                            x2={edge.x2}
                            y2={edge.y2}
                            stroke={
                              isTargetActive
                                ? "#22d3ee"
                                : edge.isNullEdge
                                ? "#475569"
                                : edge.isPendingEdge
                                ? "#334155"
                                : "#38bdf8"
                            }
                            strokeWidth={isTargetActive ? "2.8" : edge.isNullEdge || edge.isPendingEdge ? "1.5" : "2.2"}
                            strokeDasharray={edge.isNullEdge ? "5 4" : edge.isPendingEdge ? "2 4" : undefined}
                            opacity={edge.isPendingEdge ? 0.55 : 0.9}
                          />
                        </g>
                      );
                    })}

                    {/* Nodes & '#' Sentinel Boxes */}
                    {svgLayout.nodes.map((node) => {
                      const isActive =
                        mode === "serialize"
                          ? currentSerStep.activeId === node.id
                          : currentDesStep.activeId === node.id ||
                            currentDesStep.activeNullId === node.id;

                      const isVisited =
                        mode === "serialize" && currentSerStep.visitedIds.includes(node.id);

                      if (node.isNull) {
                        return (
                          <g key={node.id}>
                            <rect
                              x={node.x - 13}
                              y={node.y - 12}
                              width="26"
                              height="24"
                              rx="6"
                              fill={isActive ? "#78350f" : isVisited ? "#1e293b" : "#0f172a"}
                              stroke={isActive ? "#fbbf24" : isVisited ? "#f59e0b" : "#475569"}
                              strokeWidth={isActive ? "2.6" : "1.5"}
                              className={isActive ? "active-pulse" : ""}
                            />
                            <text
                              x={node.x}
                              y={node.y + 4}
                              textAnchor="middle"
                              fontSize="12"
                              fontWeight="bold"
                              fontFamily="monospace"
                              fill={isActive ? "#fde68a" : isVisited ? "#fbbf24" : "#94a3b8"}
                            >
                              #
                            </text>
                          </g>
                        );
                      }

                      if (node.isPending) {
                        return (
                          <g key={node.id} opacity="0.65">
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="12"
                              fill="#0f172a"
                              stroke="#475569"
                              strokeDasharray="3 3"
                              strokeWidth="1.4"
                            />
                            <text
                              x={node.x}
                              y={node.y + 4}
                              textAnchor="middle"
                              fontSize="11"
                              fontFamily="monospace"
                              fill="#64748b"
                            >
                              ?
                            </text>
                          </g>
                        );
                      }

                      return (
                        <g key={node.id}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="20"
                            fill={
                              isActive
                                ? "#164e63"
                                : isVisited
                                ? "#064e3b"
                                : mode === "deserialize"
                                ? "#0c4a6e"
                                : "#0f172a"
                            }
                            stroke={
                              isActive
                                ? "#22d3ee"
                                : isVisited
                                ? "#34d399"
                                : mode === "deserialize"
                                ? "#38bdf8"
                                : "#38bdf8"
                            }
                            strokeWidth={isActive ? "3.4" : "2.2"}
                            className={isActive ? "active-pulse" : ""}
                          />
                          <text
                            x={node.x}
                            y={node.y + 5}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="bold"
                            fontFamily="monospace"
                            fill="#f8fafc"
                          >
                            {node.val}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 32}
                            textAnchor="middle"
                            fontSize="8.5"
                            fontFamily="monospace"
                            fill="#64748b"
                          >
                            {node.memAddr}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                )}

                {/* Legend */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Active Node
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Encoded / Rebuilt
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.2 rounded bg-slate-900 border border-amber-500/60 text-amber-300 text-[10px]">#</span> NULL Sentinel
                    </span>
                    {mode === "deserialize" && (
                      <span className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.2 rounded-full bg-slate-900 border border-dashed border-slate-500 text-slate-400 text-[10px]">?</span> Pending Child
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side Panel: Recursion Call Stack + Active C Statement */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between">
                    <span>📚 C Recursion Call Stack</span>
                    <span className="text-[10px] text-slate-500">Top = Active</span>
                  </div>

                  <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-1">
                    {activeStep.callStack.length === 0 ? (
                      <div className="text-xs font-mono text-slate-500 p-2 bg-slate-900 rounded-lg border border-slate-800">
                        (Call stack empty)
                      </div>
                    ) : (
                      [...activeStep.callStack].reverse().map((frame, idx) => (
                        <div
                          key={`${frame}-${idx}`}
                          className={`px-3 py-2 rounded-lg font-mono text-xs border ${
                            idx === 0
                              ? "bg-cyan-950/60 border-cyan-500/60 text-cyan-200 font-bold"
                              : "bg-slate-900 border-slate-800 text-slate-400"
                          }`}
                        >
                          {idx === 0 ? "▶ " : "  "}
                          {frame}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-800 pt-3">
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Executing C Line:</div>
                  <pre className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                    {activeStep.codeLine}
                  </pre>
                </div>
              </div>
            </div>

            {/* Token Stream Strip */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-300 font-bold">
                  {mode === "serialize" ? "📤 Serialized Output Token Stream:" : "📥 Input Token Stream (Cursor Trace):"}
                </span>
                <span className="text-slate-400">
                  {mode === "serialize"
                    ? currentSerStep.emittedTokens.join(",") || "(waiting for first step)"
                    : desSim.tokens.join(",")}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 min-h-[42px]">
                {mode === "serialize" ? (
                  currentSerStep.emittedTokens.length === 0 ? (
                    <span className="text-xs font-mono text-slate-500 italic">
                      No tokens emitted yet. Click &apos;Serialize Step&apos; to append the root token.
                    </span>
                  ) : (
                    currentSerStep.emittedTokens.map((tok, i) => {
                      const isLatest = i === currentSerStep.emittedTokens.length - 1;
                      const isNull = tok === "#";
                      return (
                        <div
                          key={`${tok}-${i}`}
                          className={`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${
                            isLatest
                              ? "bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold scale-105 shadow"
                              : isNull
                              ? "bg-amber-950/40 border-amber-700/50 text-amber-300"
                              : "bg-slate-900 border-slate-700 text-slate-200"
                          }`}
                        >
                          <span className="text-[9px] text-slate-500 mr-1">[{i}]</span>
                          {tok}
                        </div>
                      );
                    })
                  )
                ) : (
                  desSim.tokens.map((tok, i) => {
                    const isCursor = i === currentDesStep.cursorIdx;
                    const isConsumed = i < currentDesStep.cursorIdx;
                    const isNull = tok === "#";
                    return (
                      <div
                        key={`${tok}-${i}`}
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${
                          isCursor
                            ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold scale-105 shadow"
                            : isConsumed
                            ? "bg-slate-900/60 border-slate-800 text-slate-500 line-through"
                            : isNull
                            ? "bg-amber-950/30 border-amber-800/40 text-amber-300"
                            : "bg-slate-900 border-slate-700 text-slate-200"
                        }`}
                      >
                        <span className="text-[9px] text-slate-500 mr-1">[{i}]</span>
                        {tok}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Step Narration Bar */}
            <div
              className={`rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 border ${
                activeStep.isError
                  ? "bg-rose-950/50 border-rose-500/50 text-rose-300"
                  : activeStep.isComplete
                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-300"
                  : "bg-slate-950 border-slate-800 text-cyan-300"
              }`}
            >
              <span className="text-base">
                {activeStep.isError ? "⚠️" : activeStep.isComplete ? "✅" : "ℹ️"}
              </span>
              <span>{activeStep.message}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Serialization &amp; Deserialization Mechanics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Why Preorder + &apos;#&apos; Is Unambiguous
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Preorder visits <strong className="text-cyan-300">Root → Left → Right</strong>. Because the very first token is always the root of the current subtree, the deserializer immediately knows which node to allocate, then delegates the next contiguous chunk of tokens to <code className="text-sky-300 font-mono">node-&gt;left</code> until all its <code className="text-amber-300 font-mono">#</code> boundaries close, before <code className="text-sky-300 font-mono">node-&gt;right</code> consumes the rest.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300">
                Stream: <span className="text-cyan-300">40</span>, <span className="text-emerald-300">[20, 10, #, #, 30, #, #]</span>, <span className="text-amber-300">[60, #, 70, #, #]</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>2️⃣</span> The N + 1 Null Sentinel Theorem
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                A binary tree with <code className="text-emerald-300 font-mono">N</code> real nodes contains <code className="text-emerald-300 font-mono">2N</code> total child pointer slots. Every node except the root has exactly one incoming parent edge (<code className="text-slate-200 font-mono">N - 1</code> non-null links), leaving exactly <code className="text-amber-300 font-mono">2N - (N - 1) = N + 1</code> NULL pointers marked as <code className="text-amber-300 font-mono">#</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside font-mono">
                <li>Empty tree (N=0): 1 &apos;#&apos; token → total 1 token</li>
                <li>Single node (N=1): 1 value + 2 &apos;#&apos; → total 3 tokens</li>
                <li>General tree (N): N values + (N+1) &apos;#&apos; → 2N + 1 tokens</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>3️⃣</span> Shared Stream Cursor in C (const char **)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                During recursive deserialization in C, passing a stream cursor by pointer (<code className="text-sky-300 font-mono">const char **cursor</code> or <code className="text-sky-300 font-mono">int *idx</code>) ensures every token consumed by the left subtree permanently advances the shared cursor before the right subtree begins reading.
              </p>
              <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
{`node->left  = deserializePreorderHelper(cursor, ok);
node->right = deserializePreorderHelper(cursor, ok);`}
              </pre>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>4️⃣</span> Alternative Encodings: BFS &amp; Range-Bounded BST
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-sky-300">Level-Order (BFS) + &apos;#&apos;</strong> uses a FIFO queue to encode level-by-level, avoiding deep C recursion stack frames on skewed trees. Meanwhile, a <strong className="text-emerald-300">BST with distinct keys</strong> can omit <code className="text-amber-300 font-mono">#</code> markers altogether in Preorder and reconstruct using recursive <code className="text-slate-200 font-mono">(min, max)</code> bounds!
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Postorder + &apos;#&apos;: reconstruct by reading right-to-left (Root → Right → Left).</li>
                <li>Inorder + &apos;#&apos;: STILL ambiguous even with distinct keys!</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & PITFALLS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-5">
          <h2 className="text-2xl font-bold text-amber-300 flex items-center gap-2">
            <span>🛡️</span> Critical Corner Cases &amp; Production Pitfalls
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-rose-300 font-mono">1. Using -1 Instead of &apos;#&apos;</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Never use <code className="text-rose-300">-1</code> as a sentinel for general integer trees. If a node holds <code className="text-slate-200">-1</code>, deserialization truncates the subtree early. Use a non-numeric token like <code className="text-amber-300">#</code>.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-rose-300 font-mono">2. Missing Delimiter Between Keys</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Writing <code className="text-slate-200">12</code> and <code className="text-slate-200">3</code> without a comma merges them into <code className="text-rose-300">123</code>, making it indistinguishable from <code className="text-slate-200">1</code> followed by <code className="text-slate-200">23</code>. Always emit delimiters (<code className="text-cyan-300">,</code>).
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-amber-300 font-mono">3. Duplicate Keys Break Pre+Inorder</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Reconstructing from <code className="text-slate-200">(Preorder + Inorder)</code> fails when duplicate keys exist because you cannot tell which copy in Inorder is the root. Preorder + <code className="text-amber-300">#</code> handles duplicates cleanly.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-amber-300 font-mono">4. Partial Tree Leaks on Bad Input</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                If a stream is truncated mid-way (e.g., <code className="text-rose-300">10,20,#</code>) or has trailing garbage, always call <code className="text-emerald-300">freeTree(&amp;node)</code> on the unwind path before returning <code className="text-slate-200">NULL</code>.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-cyan-300 font-mono">5. Empty Tree vs Single Node</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                An empty tree (<code className="text-slate-200">NULL</code>) encodes as <code className="text-amber-300">&quot;#&quot;</code>, whereas a single leaf <code className="text-slate-200">42</code> encodes as <code className="text-emerald-300">&quot;42,#,#&quot;</code>. Test both boundary cases first.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2">
              <div className="font-bold text-cyan-300 font-mono">6. Heap-Array Blowup on Skewed Trees</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Storing a 30-node skewed tree using <code className="text-slate-200">2i+1 / 2i+2</code> heap indices needs <code className="text-rose-300">O(2^30)</code> slots! Preorder + <code className="text-amber-300">#</code> stays strictly linear at <code className="text-emerald-300">61</code> tokens.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: COMPLEXITY SUMMARY TABLE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-emerald-300 flex items-center gap-2">
            <span>📊</span> Complexity &amp; Encoding Comparison Summary
          </h2>

          <div className="overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl">
            <table className="w-full text-xs sm:text-sm text-left border-collapse font-mono">
              <thead className="bg-slate-950 text-cyan-300">
                <tr>
                  <th className="p-3.5 border-b border-slate-800">Encoding Strategy</th>
                  <th className="p-3.5 border-b border-slate-800">Time</th>
                  <th className="p-3.5 border-b border-slate-800">Aux Space</th>
                  <th className="p-3.5 border-b border-slate-800">Stream Size</th>
                  <th className="p-3.5 border-b border-slate-800">Duplicate Keys?</th>
                  <th className="p-3.5 border-b border-slate-800">Any Binary Tree?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="bg-cyan-950/15">
                  <td className="p-3.5 font-bold text-cyan-300">Preorder + &apos;#&apos; Sentinel</td>
                  <td className="p-3.5 text-emerald-300">O(N)</td>
                  <td className="p-3.5 text-sky-300">O(H) stack</td>
                  <td className="p-3.5">2N + 1 tokens</td>
                  <td className="p-3.5 text-emerald-400">Yes</td>
                  <td className="p-3.5 text-emerald-400">Yes</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-sky-300">Level-Order (BFS) + &apos;#&apos;</td>
                  <td className="p-3.5 text-emerald-300">O(N)</td>
                  <td className="p-3.5 text-sky-300">O(W) queue</td>
                  <td className="p-3.5">2N + 1 tokens</td>
                  <td className="p-3.5 text-emerald-400">Yes</td>
                  <td className="p-3.5 text-emerald-400">Yes</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-amber-300">Preorder + Inorder Pair</td>
                  <td className="p-3.5 text-emerald-300">O(N)</td>
                  <td className="p-3.5 text-amber-300">O(N) lookup</td>
                  <td className="p-3.5">2N tokens</td>
                  <td className="p-3.5 text-rose-400">No (ambiguous)</td>
                  <td className="p-3.5 text-amber-300">Distinct only</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-emerald-300">BST Preorder (min/max)</td>
                  <td className="p-3.5 text-emerald-300">O(N)</td>
                  <td className="p-3.5 text-sky-300">O(H) stack</td>
                  <td className="p-3.5">N tokens</td>
                  <td className="p-3.5 text-rose-400">No (needs &lt;)</td>
                  <td className="p-3.5 text-rose-400">BST only</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-rose-300">Heap-Index Array (2i+1)</td>
                  <td className="p-3.5 text-rose-300">O(2^H)</td>
                  <td className="p-3.5 text-rose-300">O(2^H)</td>
                  <td className="p-3.5">Up to 2^N - 1</td>
                  <td className="p-3.5 text-emerald-400">Yes</td>
                  <td className="p-3.5 text-amber-300">Blows up if skewed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Note: H = tree height (O(log N) balanced, O(N) skewed); W = maximum width across any level.
          </p>
        </section>

        {/* SECTION 7: RUNNABLE PRODUCTION C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable Production C Implementation (Zero Memory Leaks)
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              Dynamic StrBuf · Preorder + &apos;#&apos; · BFS Comparison · Malformed Stream Cleanup
            </span>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="TreeSerializationDeserializatiDemo.c"
          />
        </section>

        {/* SECTION 8: PRACTICE MCQS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 9: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Printable Note: Tree Serialization & Deserialization (Preorder + '#' Sentinels)"
          />
        </section>

        {/* SECTION 10: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
