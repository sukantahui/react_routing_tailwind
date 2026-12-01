import React, { useEffect, useRef, useState, useMemo } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/tree_traversals_demo.c?raw";

// ============================================================================
// 7-Node Reference Binary Tree Layout & Topology
// ============================================================================
const TREE_NODES = [
  { val: 50, x: 320, y: 54, left: 30, right: 70, level: 0, role: "Root" },
  { val: 30, x: 180, y: 144, left: 20, right: 40, level: 1, role: "Internal" },
  { val: 70, x: 460, y: 144, left: 60, right: 80, level: 1, role: "Internal" },
  { val: 20, x: 110, y: 234, left: null, right: null, level: 2, role: "Leaf" },
  { val: 40, x: 250, y: 234, left: null, right: null, level: 2, role: "Leaf" },
  { val: 60, x: 390, y: 234, left: null, right: null, level: 2, role: "Leaf" },
  { val: 80, x: 530, y: 234, left: null, right: null, level: 2, role: "Leaf" },
];

const NODE_MAP = Object.fromEntries(TREE_NODES.map((n) => [n.val, n]));

const TREE_EDGES = [
  { from: 50, to: 30, dir: "L" },
  { from: 50, to: 70, dir: "R" },
  { from: 30, to: 20, dir: "L" },
  { from: 30, to: 40, dir: "R" },
  { from: 70, to: 60, dir: "L" },
  { from: 70, to: 80, dir: "R" },
];

const TRAVERSAL_META = {
  inorder: {
    label: "Inorder (L-Root-R)",
    short: "L → Root → R",
    accent: "cyan",
    expected: [20, 30, 40, 50, 60, 70, 80],
    summary: "Visits Left subtree, then Root, then Right subtree. Yields sorted ascending order on any BST.",
  },
  preorder: {
    label: "Preorder (Root-L-R)",
    short: "Root → L → R",
    accent: "sky",
    expected: [50, 30, 20, 40, 70, 60, 80],
    summary: "Visits Root first, then Left subtree, then Right subtree. Ideal for cloning or prefix serialization.",
  },
  postorder: {
    label: "Postorder (L-R-Root)",
    short: "L → R → Root",
    accent: "emerald",
    expected: [20, 40, 30, 60, 80, 70, 50],
    summary: "Visits both Left and Right subtrees before Root. Mandatory order for safe heap deallocation freeTree().",
  },
  levelorder: {
    label: "Level-Order (BFS Queue)",
    short: "Depth 0 → 1 → 2",
    accent: "amber",
    expected: [50, 30, 70, 20, 40, 60, 80],
    summary: "Scans level-by-level from left to right using a FIFO Dynamic Linked-List Queue.",
  },
};

// ============================================================================
// Deterministic Step Generators (Recursive Call Stack, Iterative Stack, BFS Queue)
// ============================================================================
function generateTraversalSteps(mode, impl) {
  const steps = [];

  if (mode === "levelorder") {
    const queue = [50];
    const output = [];

    steps.push({
      title: "Initialize Dynamic Queue",
      activeNode: 50,
      auxType: "queue",
      auxItems: queue.map((v) => ({ val: v, tag: "Root" })),
      output: [],
      message: "Allocate DynamicQueue on the heap and enqueue(root = 50). Front = 50, Rear = 50.",
      codeLine: "enqueue(q, root); // Queue: [50]",
      isDone: false,
    });

    while (queue.length > 0) {
      const curr = queue.shift();
      const node = NODE_MAP[curr];
      output.push(curr);

      steps.push({
        title: `Dequeue & Visit ${curr}`,
        activeNode: curr,
        auxType: "queue",
        auxItems: queue.map((v) => ({ val: v, tag: `L${NODE_MAP[v].level}` })),
        output: [...output],
        message: `Dequeue front QueueNode(${curr}), free its QueueNode wrapper, and append ${curr} to output.`,
        codeLine: `TreeNode *curr = dequeue(q); printf("%d ", ${curr});`,
        isDone: false,
      });

      const added = [];
      if (node.left !== null) {
        queue.push(node.left);
        added.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
        added.push(node.right);
      }

      if (added.length > 0) {
        steps.push({
          title: `Enqueue Children of ${curr}`,
          activeNode: curr,
          auxType: "queue",
          auxItems: queue.map((v) => ({ val: v, tag: `L${NODE_MAP[v].level}` })),
          output: [...output],
          message: `Node ${curr} has children [${added.join(", ")}]. Enqueue left then right at rear of DynamicQueue.`,
          codeLine: `if (curr->left) enqueue(q, ${node.left}); if (curr->right) enqueue(q, ${node.right});`,
          isDone: false,
        });
      }
    }

    steps.push({
      title: "Level-Order BFS Complete",
      activeNode: null,
      auxType: "queue",
      auxItems: [],
      output: [...output],
      message: `DynamicQueue is empty (front == NULL, rear == NULL). Call freeQueue(&q). Final output: [${output.join(", ")}].`,
      codeLine: "freeQueue(&q); // Zero heap leaks!",
      isDone: true,
    });

    return steps;
  }

  // Recursive DFS Trace (Call Stack Frames)
  if (impl === "recursive") {
    const callStack = [];
    const output = [];
    const fnName =
      mode === "preorder"
        ? "preorderRec"
        : mode === "inorder"
        ? "inorderRec"
        : "postorderRec";

    steps.push({
      title: `Ready: ${TRAVERSAL_META[mode].label} (Recursive)`,
      activeNode: null,
      auxType: "callstack",
      auxItems: [],
      output: [],
      message: `Click Step Forward to invoke ${fnName}(50) and observe CPU Call Stack frames push and unwind.`,
      codeLine: `${fnName}(root); // root = 50`,
      isDone: false,
    });

    const walk = (val) => {
      if (val === null) return;
      const node = NODE_MAP[val];
      const frame = { val, tag: `${fnName}(${val})`, phase: "Entered" };
      callStack.push(frame);

      steps.push({
        title: `Push Frame: ${fnName}(${val})`,
        activeNode: val,
        auxType: "callstack",
        auxItems: callStack.map((f) => ({ val: f.val, tag: `${f.tag} · ${f.phase}` })),
        output: [...output],
        message: `Call stack pushes activation frame for node ${val}.`,
        codeLine: `void ${fnName}(TreeNode *root /* ${val} */)`,
        isDone: false,
      });

      if (mode === "preorder") {
        output.push(val);
        frame.phase = "Printed Root";
        steps.push({
          title: `Visit Root ${val}`,
          activeNode: val,
          auxType: "callstack",
          auxItems: callStack.map((f) => ({ val: f.val, tag: `${f.tag} · ${f.phase}` })),
          output: [...output],
          message: `Preorder processes Root BEFORE children: emit ${val} to output.`,
          codeLine: `printf("%d ", root->data); // emits ${val}`,
          isDone: false,
        });
      }

      if (node.left !== null) {
        frame.phase = "Wait Left";
        walk(node.left);
      }

      if (mode === "inorder") {
        output.push(val);
        frame.phase = "Printed Root";
        steps.push({
          title: `Left Done → Visit Root ${val}`,
          activeNode: val,
          auxType: "callstack",
          auxItems: callStack.map((f) => ({ val: f.val, tag: `${f.tag} · ${f.phase}` })),
          output: [...output],
          message: `Left subtree of ${val} finished. Inorder now emits ${val} before entering right subtree.`,
          codeLine: `printf("%d ", root->data); // emits ${val}`,
          isDone: false,
        });
      }

      if (node.right !== null) {
        frame.phase = "Wait Right";
        walk(node.right);
      }

      if (mode === "postorder") {
        output.push(val);
        frame.phase = "Printed Root";
        steps.push({
          title: `L & R Done → Visit Root ${val}`,
          activeNode: val,
          auxType: "callstack",
          auxItems: callStack.map((f) => ({ val: f.val, tag: `${f.tag} · ${f.phase}` })),
          output: [...output],
          message: `Both subtrees of ${val} finished. Postorder now emits ${val} safely.`,
          codeLine: `printf("%d ", root->data); // emits ${val}`,
          isDone: false,
        });
      }

      callStack.pop();
    };

    walk(50);

    steps.push({
      title: `Recursive ${mode.toUpperCase()} Complete`,
      activeNode: null,
      auxType: "callstack",
      auxItems: [],
      output: [...output],
      message: `All Call Stack frames unwound. Final traversal output: [${output.join(", ")}].`,
      codeLine: `// Done: ${output.join(" ")}`,
      isDone: true,
    });

    return steps;
  }

  // Iterative DFS Trace (Explicit Heap Stack)
  const stack = [];
  const output = [];

  if (mode === "preorder") {
    stack.push(50);
    steps.push({
      title: "Initialize Explicit Stack",
      activeNode: 50,
      auxType: "stack",
      auxItems: stack.map((v) => ({ val: v, tag: "Node*" })),
      output: [],
      message: "Push root node 50 onto explicit heap-allocated NodeStack.",
      codeLine: "pushStack(st, root); // Stack: [50]",
      isDone: false,
    });

    while (stack.length > 0) {
      const curr = stack.pop();
      const node = NODE_MAP[curr];
      output.push(curr);

      steps.push({
        title: `Pop & Visit ${curr}`,
        activeNode: curr,
        auxType: "stack",
        auxItems: stack.map((v) => ({ val: v, tag: "Node*" })),
        output: [...output],
        message: `Pop ${curr} from top of explicit stack and emit ${curr} to output.`,
        codeLine: `TreeNode *curr = popStack(st); printf("%d ", ${curr});`,
        isDone: false,
      });

      const pushed = [];
      if (node.right !== null) {
        stack.push(node.right);
        pushed.push(`R:${node.right}`);
      }
      if (node.left !== null) {
        stack.push(node.left);
        pushed.push(`L:${node.left}`);
      }

      if (pushed.length > 0) {
        steps.push({
          title: `Push Children of ${curr} (Right then Left)`,
          activeNode: curr,
          auxType: "stack",
          auxItems: stack.map((v) => ({ val: v, tag: "Node*" })),
          output: [...output],
          message: `Push right child (${node.right}) BEFORE left child (${node.left}) so LIFO pops ${node.left} next!`,
          codeLine: `pushStack(st, curr->right); pushStack(st, curr->left);`,
          isDone: false,
        });
      }
    }
  } else if (mode === "inorder") {
    let curr = 50;
    steps.push({
      title: "Initialize Iterative Inorder",
      activeNode: 50,
      auxType: "stack",
      auxItems: [],
      output: [],
      message: "Set curr = root (50) and allocate empty explicit NodeStack.",
      codeLine: "TreeNode *curr = root;",
      isDone: false,
    });

    while (curr !== null || stack.length > 0) {
      while (curr !== null) {
        stack.push(curr);
        steps.push({
          title: `Drill Left Spine: Push ${curr}`,
          activeNode: curr,
          auxType: "stack",
          auxItems: stack.map((v) => ({ val: v, tag: "Wait Root" })),
          output: [...output],
          message: `Push ${curr} onto stack and advance curr = curr->left (${NODE_MAP[curr].left ?? "NULL"}).`,
          codeLine: `pushStack(st, ${curr}); curr = curr->left;`,
          isDone: false,
        });
        curr = NODE_MAP[curr].left;
      }

      curr = stack.pop();
      output.push(curr);
      const rightChild = NODE_MAP[curr].right;
      steps.push({
        title: `Pop & Emit ${curr}, Pivot Right`,
        activeNode: curr,
        auxType: "stack",
        auxItems: stack.map((v) => ({ val: v, tag: "Wait Root" })),
        output: [...output],
        message: `Left spine hit NULL. Pop ${curr}, emit ${curr}, and set curr = curr->right (${rightChild ?? "NULL"}).`,
        codeLine: `curr = popStack(st); printf("%d ", ${curr}); curr = curr->right;`,
        isDone: false,
      });
      curr = rightChild;
    }
  } else if (mode === "postorder") {
    let curr = 50;
    let lastVisited = null;
    steps.push({
      title: "Initialize Single-Stack Postorder",
      activeNode: 50,
      auxType: "stack",
      auxItems: [],
      output: [],
      message: "Set curr = root (50) and lastVisited = NULL.",
      codeLine: "TreeNode *curr = root, *lastVisited = NULL;",
      isDone: false,
    });

    while (curr !== null || stack.length > 0) {
      if (curr !== null) {
        stack.push(curr);
        steps.push({
          title: `Drill Left: Push ${curr}`,
          activeNode: curr,
          auxType: "stack",
          auxItems: stack.map((v) => ({ val: v, tag: "Pending" })),
          output: [...output],
          message: `Push ${curr} onto stack and move curr = curr->left (${NODE_MAP[curr].left ?? "NULL"}).`,
          codeLine: `pushStack(st, ${curr}); curr = curr->left;`,
          isDone: false,
        });
        curr = NODE_MAP[curr].left;
      } else {
        const topVal = stack[stack.length - 1];
        const topNode = NODE_MAP[topVal];
        if (topNode.right !== null && lastVisited !== topNode.right) {
          steps.push({
            title: `Peek ${topVal}: Explore Right (${topNode.right})`,
            activeNode: topVal,
            auxType: "stack",
            auxItems: stack.map((v) => ({ val: v, tag: v === topVal ? "Peek Right" : "Pending" })),
            output: [...output],
            message: `Top node ${topVal} has unvisited right child ${topNode.right} (lastVisited=${lastVisited ?? "NULL"}). Move curr = ${topNode.right}.`,
            codeLine: `curr = topNode->right; // visit ${topNode.right} before ${topVal}`,
            isDone: false,
          });
          curr = topNode.right;
        } else {
          stack.pop();
          output.push(topVal);
          lastVisited = topVal;
          steps.push({
            title: `Pop & Emit ${topVal}`,
            activeNode: topVal,
            auxType: "stack",
            auxItems: stack.map((v) => ({ val: v, tag: "Pending" })),
            output: [...output],
            message: `Top node ${topVal}'s right subtree is ${topNode.right === null ? "NULL" : `already visited (${lastVisited})`}. Pop & emit ${topVal}; lastVisited = ${topVal}.`,
            codeLine: `printf("%d ", ${topVal}); lastVisited = popStack(st);`,
            isDone: false,
          });
        }
      }
    }
  }

  steps.push({
    title: `Iterative ${mode.toUpperCase()} Complete`,
    activeNode: null,
    auxType: "stack",
    auxItems: [],
    output: [...output],
    message: `Explicit stack is empty. Call freeStack(&st). Final output: [${output.join(", ")}].`,
    codeLine: "freeStack(&st); // Zero heap leaks!",
    isDone: true,
  });

  return steps;
}

export default function Topic1() {
  const sectionRefs = useRef([]);

  // Traversal Simulator State
  const [traversalMode, setTraversalMode] = useState("inorder");
  const [implMode, setImplMode] = useState("recursive"); // "recursive" | "iterative" (for DFS modes)
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(950);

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

  const steps = useMemo(
    () => generateTraversalSteps(traversalMode, implMode),
    [traversalMode, implMode]
  );

  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeStepIdx] || steps[0];

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return undefined;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length, speedMs]);

  const handleSelectMode = (mode) => {
    setIsPlaying(false);
    setTraversalMode(mode);
    setStepIdx(0);
  };

  const handleSelectImpl = (impl) => {
    setIsPlaying(false);
    setImplMode(impl);
    setStepIdx(0);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setStepIdx((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const auxValuesSet = useMemo(
    () => new Set(currentStep.auxItems.map((item) => item.val)),
    [currentStep]
  );
  const outputIndexMap = useMemo(() => {
    const map = {};
    currentStep.output.forEach((val, idx) => {
      map[val] = idx + 1;
    });
    return map;
  }, [currentStep]);

  const meta = TRAVERSAL_META[traversalMode];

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
        @keyframes nodePulse {
          0%, 100% {
            r: 25px;
            opacity: 0.9;
          }
          50% {
            r: 30px;
            opacity: 0.35;
          }
        }
        .active-ring {
          animation: nodePulse 1.2s infinite ease-in-out;
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🌲</span>
            <span>DSA Segment 2 · Topic 1</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Recursive &amp; Iterative Traversals: Inorder, Preorder, Postorder, and Level-Order (using dynamic queue)
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Master every way to walk a binary tree in C: trace recursive call-stack frames, replace recursion with explicit heap stacks to stop stack overflows, and sweep trees floor-by-floor with a dynamic linked-list queue.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-201</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Plain-English Analogy &amp; Teacher&apos;s Desk
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Mentor: Sukanta Hui · Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            {/* Warm Plain-English Analogy */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
              <h3 className="text-cyan-400 font-bold flex items-center gap-2 text-base">
                <span>🏛️</span> The Two Ways to Inspect a Multi-Wing Museum
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Imagine you are an inspector walking through a branching museum where every hall splits into a <strong>Left Wing</strong> and a <strong>Right Wing</strong>. You need to log every room exactly once without getting lost:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-900/80 border border-sky-500/25 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-sky-300">1. Depth-First Walk (Stack of Breadcrumbs)</div>
                  <p className="text-slate-300 leading-relaxed">
                    You follow one hallway all the way to the farthest dead end before backtracking. At each fork, you drop a breadcrumb on a <strong>Stack</strong> so you remember where to turn back:
                  </p>
                  <ul className="text-slate-400 space-y-1 list-disc list-inside">
                    <li><strong className="text-sky-300">Preorder (Root-L-R):</strong> Sign the room logbook the moment you walk in, then inspect Left, then Right.</li>
                    <li><strong className="text-cyan-300">Inorder (L-Root-R):</strong> Inspect the entire Left wing first, sign this room&apos;s logbook on your way through, then inspect Right.</li>
                    <li><strong className="text-emerald-300">Postorder (L-R-Root):</strong> Wait until BOTH wings are checked and cleared before signing and locking this room behind you.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/80 border border-amber-500/25 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-amber-300">2. Level-Order Sweep (Waiting-Line Queue)</div>
                  <p className="text-slate-300 leading-relaxed">
                    Instead of diving deep into one wing, you carry a clipboard with a <strong>FIFO Waiting Line (Dynamic Queue)</strong>:
                  </p>
                  <ul className="text-slate-400 space-y-1 list-disc list-inside">
                    <li>Start at the Ground Lobby (Level 0) and write its two staircases at the back of your queue.</li>
                    <li>Visit every room on Floor 1 from left to right, adding their staircases to the back of the queue.</li>
                    <li>Only after Floor 1 is completely finished do you move down to Floor 2!</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>&ldquo;Sir, recursive Inorder, Preorder, and Postorder are only four lines of C code! Why do we bother writing longer iterative versions with an explicit stack?&rdquo;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>&ldquo;Great question, Swadeep! Every recursive call pushes an activation frame onto your thread&apos;s OS Call Stack, which is usually capped at 1 to 8 MB. If a tree is right-skewed with 500,000 nodes, recursion crashes with a stack overflow (SIGSEGV). An explicit stack allocated on the heap grows dynamically with RAM and never overflows the call stack.&rdquo;</em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>&ldquo;And when I coded iterative Preorder yesterday, my output came out Root-Right-Left until I pushed <code className="text-sky-300 font-mono">curr-&gt;right</code> BEFORE <code className="text-sky-300 font-mono">curr-&gt;left</code>! Because a stack is LIFO, the last pointer pushed is the first one popped.&rdquo;</em>
                </p>
                <p>
                  <strong className="text-amber-400">Abhronila:</strong>{" "}
                  <em>&ldquo;What about iterative Postorder, Sir? In Inorder we pop the node immediately after the left spine, so why can&apos;t we do that in Postorder?&rdquo;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>&ldquo;Because in Postorder the parent must wait for its RIGHT subtree too, Abhronila! We <code className="text-cyan-300 font-mono">peek()</code> the stack top and check a <code className="text-cyan-300 font-mono">lastVisited</code> pointer: if the right child exists and wasn&apos;t just visited, we go right first; only otherwise do we pop and print—just like how <code className="text-emerald-300 font-mono">freeTree()</code> must free children before freeing the parent.&rdquo;</em>
                </p>
                <p>
                  <strong className="text-purple-400">Debangshu:</strong>{" "}
                  <em>&ldquo;And for Level-Order BFS, if we build a dynamic linked-list queue in C, we must remember to reset <code className="text-amber-300 font-mono">q-&gt;rear = NULL</code> when the last node is dequeued—otherwise <code className="text-rose-300 font-mono">rear</code> becomes a dangling pointer!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>&ldquo;Sharp catch, Debangshu! Let&apos;s step through all four traversals visually on our 7-node tree below and watch the Stack and Queue change in real time.&rdquo;</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE 7-NODE BINARY TREE TRAVERSAL SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Simulator Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> 7-Node Binary Tree Traversal Simulator
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Switch traversal modes, toggle Recursive Call Stack vs Iterative Heap Stack, and step through every pointer state.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300">
                  Order: <strong className="text-white">{meta.short}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
                  Visited: <strong className="text-white">{currentStep.output.length}/7</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300">
                  Step: <strong className="text-white">{safeStepIdx + 1}/{steps.length}</strong>
                </span>
              </div>
            </div>

            {/* Traversal Mode Selector Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {Object.entries(TRAVERSAL_META).map(([key, info]) => {
                  const active = traversalMode === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleSelectMode(key)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
                        active
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/60"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                      }`}
                    >
                      {info.label}
                    </button>
                  );
                })}
              </div>

              {/* Recursive vs Iterative toggle for DFS modes */}
              {traversalMode !== "levelorder" ? (
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                  <button
                    onClick={() => handleSelectImpl("recursive")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      implMode === "recursive"
                        ? "bg-sky-500/20 border border-sky-400/50 text-sky-300 font-bold"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Recursive (Call Stack)
                  </button>
                  <button
                    onClick={() => handleSelectImpl("iterative")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      implMode === "iterative"
                        ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Iterative (Explicit Stack)
                  </button>
                </div>
              ) : (
                <div className="px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                  Iterative BFS · Dynamic Linked Queue
                </div>
              )}
            </div>

            {/* Description strip */}
            <div className="text-xs text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span>{meta.summary}</span>
              <span className="font-mono text-cyan-400">Target: [{meta.expected.join(", ")}]</span>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 border border-slate-800 rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleStepBack}
                  disabled={safeStepIdx === 0}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-mono border border-slate-700 transition-all"
                >
                  ⏮ Step Back
                </button>
                <button
                  onClick={handleStepForward}
                  disabled={safeStepIdx >= steps.length - 1}
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-slate-950 font-bold text-xs font-mono transition-all shadow-md"
                >
                  ⏭ Step Forward
                </button>
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                    isPlaying
                      ? "bg-amber-500/20 border-amber-400 text-amber-300"
                      : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25"
                  }`}
                >
                  {isPlaying ? "⏸ Pause" : "▶ Auto-Play"}
                </button>
                <button
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-all"
                >
                  ↺ Reset
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span>Speed:</span>
                {[
                  { label: "Slow", ms: 1450 },
                  { label: "Normal", ms: 950 },
                  { label: "Fast", ms: 480 },
                ].map((sp) => (
                  <button
                    key={sp.label}
                    onClick={() => setSpeedMs(sp.ms)}
                    className={`px-2.5 py-1 rounded border transition-all ${
                      speedMs === sp.ms
                        ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Main 2-Column Grid: 7-Node SVG Tree + Auxiliary Stack/Queue */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* SVG 7-Node Binary Tree */}
              <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1 mb-2">
                  <span>7-Node Binary Tree Topology</span>
                  <span className="text-cyan-400">{currentStep.title}</span>
                </div>

                <svg viewBox="0 0 640 285" className="w-full h-auto max-h-[300px]">
                  {/* Edges */}
                  {TREE_EDGES.map((edge) => {
                    const parent = NODE_MAP[edge.from];
                    const child = NODE_MAP[edge.to];
                    const isChildActive = currentStep.activeNode === child.val;
                    const isBothVisited =
                      outputIndexMap[parent.val] && outputIndexMap[child.val];
                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <line
                          x1={parent.x}
                          y1={parent.y}
                          x2={child.x}
                          y2={child.y}
                          stroke={
                            isChildActive
                              ? "#22d3ee"
                              : isBothVisited
                              ? "#10b981"
                              : "#334155"
                          }
                          strokeWidth={isChildActive ? 3 : 2}
                          strokeDasharray={isChildActive ? "none" : "none"}
                        />
                        <text
                          x={(parent.x + child.x) / 2 + (edge.dir === "L" ? -12 : 12)}
                          y={(parent.y + child.y) / 2 - 2}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="monospace"
                          fill="#64748b"
                        >
                          {edge.dir}
                        </text>
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {TREE_NODES.map((node) => {
                    const isActive = currentStep.activeNode === node.val;
                    const visitOrder = outputIndexMap[node.val];
                    const isVisited = Boolean(visitOrder);
                    const isInAux = auxValuesSet.has(node.val);

                    let fill = "#0f172a";
                    let stroke = "#475569";
                    let textColor = "#e2e8f0";

                    if (isActive) {
                      fill = "#083344";
                      stroke = "#22d3ee";
                      textColor = "#cffafe";
                    } else if (isVisited) {
                      fill = "#064e3b";
                      stroke = "#34d399";
                      textColor = "#d1fae5";
                    } else if (isInAux) {
                      fill = "#1e293b";
                      stroke = "#f59e0b";
                      textColor = "#fde68a";
                    }

                    return (
                      <g key={node.val}>
                        {isActive && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="26"
                            fill="none"
                            stroke="#22d3ee"
                            strokeWidth="2"
                            className="active-ring"
                          />
                        )}

                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="22"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isActive ? 3 : 2}
                        />

                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fontSize="14"
                          fontWeight="bold"
                          fontFamily="monospace"
                          fill={textColor}
                        >
                          {node.val}
                        </text>

                        {/* Visit sequence badge */}
                        {isVisited && (
                          <g>
                            <circle
                              cx={node.x + 19}
                              cy={node.y - 18}
                              r="10"
                              fill="#10b981"
                              stroke="#022c22"
                              strokeWidth="1.5"
                            />
                            <text
                              x={node.x + 19}
                              y={node.y - 14.5}
                              textAnchor="middle"
                              fontSize="9"
                              fontWeight="bold"
                              fontFamily="monospace"
                              fill="#022c22"
                            >
                              #{visitOrder}
                            </text>
                          </g>
                        )}

                        {/* Role label */}
                        <text
                          x={node.x}
                          y={node.y + 36}
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="monospace"
                          fill="#64748b"
                        >
                          L{node.level} · {node.role}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Color Legend */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-cyan-900 border border-cyan-400 inline-block" /> Active Node
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-slate-800 border border-amber-400 inline-block" /> In Stack / Queue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block" /> Emitted (#Order)
                  </span>
                </div>
              </div>

              {/* Auxiliary Stack / Call Stack / Dynamic Queue Panel */}
              <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                      {currentStep.auxType === "queue"
                        ? "Dynamic Queue (FIFO · Front → Rear)"
                        : currentStep.auxType === "callstack"
                        ? "CPU Call Stack (LIFO · Bottom → Top)"
                        : "Explicit Heap Stack (LIFO · Bottom → Top)"}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Size: {currentStep.auxItems.length}
                    </span>
                  </div>

                  {currentStep.auxItems.length === 0 ? (
                    <div className="min-h-[148px] flex items-center justify-center rounded-xl border border-dashed border-slate-800 text-xs font-mono text-slate-500">
                      {currentStep.isDone
                        ? "Auxiliary container empty & freed"
                        : "Container is currently empty"}
                    </div>
                  ) : currentStep.auxType === "queue" ? (
                    /* Queue renders horizontally Front -> Rear */
                    <div className="min-h-[148px] flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 content-start">
                      {currentStep.auxItems.map((item, idx) => (
                        <div key={`${item.val}-${idx}`} className="flex items-center gap-1.5">
                          <div className="px-3 py-2 rounded-lg bg-amber-950/40 border border-amber-500/40 text-center min-w-[64px]">
                            <div className="text-[9px] font-mono text-amber-400">
                              {idx === 0
                                ? "FRONT"
                                : idx === currentStep.auxItems.length - 1
                                ? "REAR"
                                : item.tag}
                            </div>
                            <div className="text-sm font-bold font-mono text-amber-200">
                              {item.val}
                            </div>
                          </div>
                          {idx < currentStep.auxItems.length - 1 && (
                            <span className="text-slate-600 font-mono text-xs">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Stack / Call Stack renders vertically Top-on-top */
                    <div className="min-h-[148px] flex flex-col-reverse gap-1.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                      {currentStep.auxItems.map((item, idx) => {
                        const isTop = idx === currentStep.auxItems.length - 1;
                        return (
                          <div
                            key={`${item.val}-${idx}`}
                            className={`px-3 py-2 rounded-lg border flex items-center justify-between text-xs font-mono ${
                              isTop
                                ? "bg-sky-950/60 border-sky-400 text-sky-200 font-bold"
                                : "bg-slate-950 border-slate-800 text-slate-300"
                            }`}
                          >
                            <span>
                              {isTop ? "TOP → " : `#${idx} `}
                              Node({item.val})
                            </span>
                            <span className="text-[10px] text-slate-400">{item.tag}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Live C Operation Snippet */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Active C Operation
                  </div>
                  <code className="text-xs font-mono text-cyan-300 block break-words">
                    {currentStep.codeLine}
                  </code>
                </div>
              </div>
            </div>

            {/* Output Array Strip */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold uppercase tracking-wider">
                  Traversal Output Array
                </span>
                <span className="text-slate-400">
                  {currentStep.output.length} / 7 nodes emitted
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 min-h-[42px]">
                {currentStep.output.length === 0 ? (
                  <span className="text-xs font-mono text-slate-500">
                    [ empty — step forward to begin emitting nodes ]
                  </span>
                ) : (
                  currentStep.output.map((val, idx) => (
                    <div key={`${val}-${idx}`} className="flex items-center gap-1.5">
                      <div className="px-3 py-1.5 rounded-lg bg-emerald-950/50 border border-emerald-500/40 font-mono text-sm font-bold text-emerald-200">
                        <span className="text-[10px] text-emerald-400 mr-1">[{idx}]</span>
                        {val}
                      </div>
                      {idx < currentStep.output.length - 1 && (
                        <span className="text-emerald-600 font-mono text-xs">→</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Step Narrative Banner */}
            <div className="bg-slate-950 border border-cyan-500/25 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span className="text-base leading-none">ℹ️</span>
              <span className="leading-relaxed">{currentStep.message}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Internal Mechanics: Call Stack, Explicit Stack &amp; Dynamic Queue
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-cyan-500/25 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-300 flex items-center gap-2">
                <span>1️⃣</span> Recursive DFS &amp; Activation Frames
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Every recursive call allocates a stack frame holding the current <code className="text-cyan-300 font-mono">TreeNode*</code> and return instruction pointer. Changing only where <code className="text-cyan-300 font-mono">printf()</code> appears relative to left and right calls switches between Preorder, Inorder, and Postorder.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li><strong>Preorder:</strong> Print before both calls (top-down tree cloning).</li>
                <li><strong>Inorder:</strong> Print between left and right calls (sorted BST output).</li>
                <li><strong>Postorder:</strong> Print after both calls (bottom-up height &amp; <code className="text-emerald-300 font-mono">freeTree</code>).</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-sky-500/25 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-300 flex items-center gap-2">
                <span>2️⃣</span> Iterative Preorder &amp; Inorder (Explicit Stack)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Replacing the OS Call Stack with a heap-allocated <code className="text-sky-300 font-mono">NodeStack</code> (backed by <code className="text-sky-300 font-mono">realloc</code>) removes call-stack overflow limits on deep skewed trees.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li><strong>Preorder:</strong> Pop &amp; print, then push <code className="text-sky-300 font-mono">right</code> BEFORE <code className="text-sky-300 font-mono">left</code>.</li>
                <li><strong>Inorder:</strong> Drill down the entire left spine pushing nodes; pop one, print, and pivot to <code className="text-sky-300 font-mono">curr-&gt;right</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
                <span>3️⃣</span> Single-Stack Postorder (<code className="font-mono">lastVisited</code>)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Because a parent must stay on the stack while BOTH its left and right subtrees finish, we use <code className="text-emerald-300 font-mono">peekStack()</code> plus a <code className="text-emerald-300 font-mono">lastVisited</code> pointer instead of popping prematurely.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>If <code className="text-emerald-300 font-mono">top-&gt;right != NULL &amp;&amp; lastVisited != top-&gt;right</code>, descend right first.</li>
                <li>Otherwise, both children are complete—pop, print, and record <code className="text-emerald-300 font-mono">lastVisited = top</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/25 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                <span>4️⃣</span> Level-Order BFS with Dynamic Linked Queue
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                A dynamic linked-list queue (<code className="text-amber-300 font-mono">QueueNode *front, *rear</code>) grows on demand without hard-coded array limits. Snapshotting <code className="text-amber-300 font-mono">q-&gt;size</code> at the start of each level prints levels cleanly row by row.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Each <code className="text-amber-300 font-mono">dequeue()</code> immediately calls <code className="text-amber-300 font-mono">free(temp)</code> on its wrapper node.</li>
                <li>When <code className="text-amber-300 font-mono">q-&gt;front</code> becomes <code className="text-amber-300 font-mono">NULL</code>, <code className="text-amber-300 font-mono">q-&gt;rear</code> MUST also be reset to <code className="text-amber-300 font-mono">NULL</code>.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-8">
          {/* Corner Cases */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-rose-300 flex items-center gap-2">
              <span>⚠️</span> Critical Corner Cases &amp; Memory Pitfalls in C
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-cyan-300 text-sm">1. Empty &amp; Single-Node Trees</div>
                <p className="text-slate-400 leading-relaxed">
                  Always guard <code className="text-cyan-300 font-mono">if (root == NULL) return;</code> before pushing onto a stack or enqueueing into a BFS queue. Pushing <code className="font-mono">NULL</code> leads to null-pointer dereferences.
                </p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-amber-300 text-sm">2. Skewed Tree Stack Overflow</div>
                <p className="text-slate-400 leading-relaxed">
                  A skewed tree of 500,000 nodes creates 500,000 recursive frames, overflowing the OS stack. Use iterative DFS with an explicit heap stack for untrusted tree shapes.
                </p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-emerald-300 text-sm">3. Freeing in Non-Postorder</div>
                <p className="text-slate-400 leading-relaxed">
                  Calling <code className="text-rose-300 font-mono">free(root)</code> before traversing children is a Use-After-Free bug. Only Postorder guarantees both children are freed before the parent.
                </p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-purple-300 text-sm">4. Realloc Leak &amp; Rear Dangling</div>
                <p className="text-slate-400 leading-relaxed">
                  Always save <code className="font-mono">realloc()</code> into a temporary pointer before reassigning <code className="font-mono">st-&gt;items</code>, and set <code className="font-mono">q-&gt;rear = NULL</code> when emptying a linked queue.
                </p>
              </div>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-300 flex items-center gap-2">
              <span>📊</span> Complexity &amp; Auxiliary Memory Summary
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse border border-slate-800 font-mono">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="p-3 border border-slate-800">Traversal Method</th>
                    <th className="p-3 border border-slate-800">Time</th>
                    <th className="p-3 border border-slate-800">Space (Balanced)</th>
                    <th className="p-3 border border-slate-800">Space (Skewed)</th>
                    <th className="p-3 border border-slate-800">Auxiliary Structure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr className="bg-slate-900/50">
                    <td className="p-3 font-bold text-sky-300">Preorder (Recursive / Iterative)</td>
                    <td className="p-3 text-emerald-400">O(N)</td>
                    <td className="p-3 text-cyan-300">O(log N)</td>
                    <td className="p-3 text-amber-300">O(N)</td>
                    <td className="p-3 text-slate-400">Call Stack / Explicit Stack</td>
                  </tr>
                  <tr className="bg-slate-900/25">
                    <td className="p-3 font-bold text-cyan-300">Inorder (Recursive / Iterative)</td>
                    <td className="p-3 text-emerald-400">O(N)</td>
                    <td className="p-3 text-cyan-300">O(log N)</td>
                    <td className="p-3 text-amber-300">O(N)</td>
                    <td className="p-3 text-slate-400">Call Stack / Explicit Stack</td>
                  </tr>
                  <tr className="bg-slate-900/50">
                    <td className="p-3 font-bold text-emerald-300">Postorder (Recursive / 1-Stack)</td>
                    <td className="p-3 text-emerald-400">O(N)</td>
                    <td className="p-3 text-cyan-300">O(log N)</td>
                    <td className="p-3 text-amber-300">O(N)</td>
                    <td className="p-3 text-slate-400">Stack + lastVisited pointer</td>
                  </tr>
                  <tr className="bg-slate-900/25">
                    <td className="p-3 font-bold text-amber-300">Level-Order (BFS)</td>
                    <td className="p-3 text-emerald-400">O(N)</td>
                    <td className="p-3 text-amber-300">O(N/2) = O(N)</td>
                    <td className="p-3 text-emerald-400">O(1)</td>
                    <td className="p-3 text-slate-400">Dynamic Linked-List Queue</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 6: RUNNABLE PRODUCTION C CODE IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable C Implementation (Zero Memory Leaks)
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              Recursive DFS, Explicit Stack DFS &amp; Dynamic Queue BFS
            </span>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="tree_traversals_demo.c"
          />
        </section>

        {/* SECTION 7: FAQS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            filename="topic1_tree_traversals_note.txt"
            title="DSA Printable Note: Recursive & Iterative Tree Traversals & Dynamic Queue BFS"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
